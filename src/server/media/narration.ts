import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { and, eq } from "drizzle-orm";
import { buildCaptions, toWebVtt } from "@/lib/lecture/captions";
import { lectureBodySchema } from "@/lib/content/lecture-schema";
import { getDb } from "@/server/db";
import { contentItems, contentVersions, type CueTiming, lectureAssets } from "@/server/db/schema";
import { notFound } from "@/server/platform/errors";
import { getStorage } from "@/server/platform/storage";
import { decodeToPcm, ffmpeg, msToSamples, SAMPLE_RATE, samplesToMs } from "./ffmpeg";
import { getSpeechSynthesizer } from "./speech";

const LEAD_MS = 400;
const CUE_GAP_MS = 450;
const SCENE_GAP_MS = 900;
const TAIL_MS = 900;

/**
 * Two renditions from one loudness-normalised source: AAC/MP4 ("faststart", plays everywhere including Safari)
 * and Opus/WebM (for Chromium builds without proprietary codecs). The player offers both.
 */
async function encodeNarration(rawPcm: Buffer): Promise<{ m4a: Buffer; webm: Buffer }> {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gurukul-audio-"));
  try {
    const input = ["-f", "s16le", "-ar", String(SAMPLE_RATE), "-ac", "1", "-i", "pipe:0", "-af", "loudnorm=I=-16:TP=-1.5:LRA=11"];
    await ffmpeg([...input, "-ar", String(SAMPLE_RATE), "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", path.join(dir, "n.m4a")], rawPcm);
    await ffmpeg([...input, "-ar", "48000", "-c:a", "libopus", "-b:a", "40k", path.join(dir, "n.webm")], rawPcm);
    return { m4a: await fs.readFile(path.join(dir, "n.m4a")), webm: await fs.readFile(path.join(dir, "n.webm")) };
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
}

/** The Opus rendition lives next to the AAC file. */
export const webmKeyFor = (storageKey: string) => storageKey.replace(/\.m4a$/, ".webm");

export async function loadLectureVersion(versionId: string) {
  const [row] = await getDb()
    .select({ version: contentVersions, item: contentItems })
    .from(contentVersions)
    .innerJoin(contentItems, eq(contentItems.id, contentVersions.itemId))
    .where(eq(contentVersions.id, versionId))
    .limit(1);
  if (!row || row.item.kind !== "lecture") throw notFound("Lecture version");
  return { ...row, body: lectureBodySchema.parse(row.version.body) };
}

export function narrationHash(voiceKey: string, cues: { id: string; narration: string }[]) {
  return createHash("sha256")
    .update(JSON.stringify({ voiceKey, cues: cues.map((c) => [c.id, c.narration]) }))
    .digest("hex");
}

async function upsertAsset(versionId: string, values: Partial<typeof lectureAssets.$inferInsert>) {
  await getDb()
    .insert(lectureAssets)
    .values({ contentVersionId: versionId, kind: "narration", ...values })
    .onConflictDoUpdate({ target: [lectureAssets.contentVersionId, lectureAssets.kind], set: { error: null, ...values } });
}

/**
 * Synthesises every cue, joins them with pauses (longer between scenes), loudness-normalises and encodes AAC,
 * and records sample-accurate cue timings plus WebVTT captions.
 */
export async function renderLectureNarration(versionId: string, options: { force?: boolean } = {}) {
  const { body } = await loadLectureVersion(versionId);
  const synth = getSpeechSynthesizer();
  if (!synth || !(await synth.isAvailable())) {
    throw new Error("No speech synthesizer is available on this server (set TTS_PROVIDER).");
  }
  const cues = body.scenes.flatMap((scene, sceneIndex) => scene.cues.map((cue, i) => ({ ...cue, sceneStart: i === 0 && sceneIndex > 0 })));
  const hash = narrationHash(`${synth.id}:${synth.voice}`, cues);
  const db = getDb();

  if (!options.force) {
    const [cached] = await db
      .select()
      .from(lectureAssets)
      .where(and(eq(lectureAssets.contentHash, hash), eq(lectureAssets.kind, "narration"), eq(lectureAssets.status, "ready")))
      .limit(1);
    if (cached) {
      await upsertAsset(versionId, {
        status: "ready",
        provider: cached.provider,
        voice: cached.voice,
        licence: cached.licence,
        contentHash: hash,
        storageKey: cached.storageKey,
        captionsKey: cached.captionsKey,
        durationMs: cached.durationMs,
        byteSize: cached.byteSize,
        timeline: cached.timeline,
      });
      return { reused: true, durationMs: cached.durationMs ?? 0 };
    }
  }

  await upsertAsset(versionId, { status: "processing", provider: synth.id, voice: synth.voice, licence: synth.licence, contentHash: hash });

  const segments: Int16Array[] = [];
  const timeline: CueTiming[] = [];
  let cursor = msToSamples(LEAD_MS);
  segments.push(new Int16Array(cursor));
  for (const cue of cues) {
    if (cue.sceneStart) {
      const extra = msToSamples(SCENE_GAP_MS - CUE_GAP_MS);
      segments.push(new Int16Array(extra));
      cursor += extra;
    }
    const pcm = await decodeToPcm((await synth.synthesize(cue.narration)).audio);
    timeline.push({ cueId: cue.id, startMs: samplesToMs(cursor), endMs: samplesToMs(cursor + pcm.length) });
    segments.push(pcm);
    cursor += pcm.length;
    const gap = msToSamples(CUE_GAP_MS);
    segments.push(new Int16Array(gap));
    cursor += gap;
  }
  const tail = msToSamples(TAIL_MS - CUE_GAP_MS);
  segments.push(new Int16Array(tail));
  cursor += tail;

  const pcm = new Int16Array(cursor);
  let offset = 0;
  for (const s of segments) {
    pcm.set(s, offset);
    offset += s.length;
  }
  const { m4a, webm } = await encodeNarration(Buffer.from(pcm.buffer, pcm.byteOffset, pcm.byteLength));
  const captions = toWebVtt(buildCaptions(cues, timeline));
  const base = `lectures/${versionId}/narration-${hash.slice(0, 12)}`;
  await getStorage().put(`${base}.m4a`, m4a);
  await getStorage().put(`${base}.webm`, webm);
  await getStorage().put(`${base}.vtt`, Buffer.from(captions, "utf8"));
  const durationMs = samplesToMs(cursor);
  await upsertAsset(versionId, {
    status: "ready",
    storageKey: `${base}.m4a`,
    captionsKey: `${base}.vtt`,
    durationMs,
    byteSize: m4a.length,
    timeline,
  });
  return { reused: false, durationMs };
}
