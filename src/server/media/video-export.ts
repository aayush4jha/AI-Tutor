import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { getDb } from "@/server/db";
import { contentItems, chapters, lectureAssets } from "@/server/db/schema";
import { and, eq } from "drizzle-orm";
import { cueAnimationMs } from "@/lib/content/lecture-schema";
import { getLectureAssets, prepareLecture } from "@/server/lectures/service";
import { env } from "@/server/platform/env";
import { logger } from "@/server/platform/logger";
import { getStorage } from "@/server/platform/storage";
import { ffmpeg } from "./ffmpeg";
import { loadLectureVersion } from "./narration";
import { signRenderToken } from "./render-token";

/** Frame offsets (ms into a cue) captured while reveal animations play; afterwards the frame is held. */
const ANIMATION_OFFSETS = [0, 80, 160, 240, 320, 400, 520, 640, 800, 1000, 1300];
/** One frame per video frame (25 fps) while something moves. */
const MOTION_FRAME_MS = 40;

type Frame = { sceneIndex: number; cueInScene: number; msIntoCue: number; atMs: number };

/** Plans the minimal set of frames: animated cues get a short burst, static cues a single held frame. */
export function planFrames(prepared: ReturnType<typeof prepareLecture>): Frame[] {
  const frames: Frame[] = [];
  prepared.cues.forEach((cue, i) => {
    const scene = prepared.scenes[cue.sceneIndex]!;
    const raw = scene.cues[cue.cueInScene]!;
    const previous = scene.cues[cue.cueInScene - 1];
    const animated = cue.cueInScene === 0 || (raw.show?.length ?? 0) > 0 || Object.keys(raw.steps ?? {}).length > 0 || raw.focus !== previous?.focus;
    const start = i === 0 ? 0 : cue.startMs;
    const next = prepared.cues[i + 1]?.startMs ?? prepared.durationMs;
    // Motions (cars, tracers, area sweeps) are captured continuously at the video frame rate for their whole run.
    const motionMs = (raw.animate?.length ?? 0) > 0 ? cueAnimationMs(raw, ANIMATION_OFFSETS.at(-1)!) : 0;
    const offsets = motionMs
      ? Array.from({ length: Math.ceil(motionMs / MOTION_FRAME_MS) + 1 }, (_, k) => Math.min(k * MOTION_FRAME_MS, motionMs))
      : animated
        ? ANIMATION_OFFSETS
        : [ANIMATION_OFFSETS.at(-1)!];
    for (const offset of offsets) {
      // A single held frame is shown from the cue's start; bursts and motion frames at their own offsets.
      const atMs = start + (offsets.length > 1 ? offset : 0);
      if (atMs < next || offset === 0) frames.push({ sceneIndex: cue.sceneIndex, cueInScene: cue.cueInScene, msIntoCue: offset, atMs: Math.min(atMs, next - 1) });
    }
  });
  return frames;
}

/**
 * Exports a lecture version to MP4 (H.264 720p, AAC, embedded captions and chapters) using its rendered
 * narration. Requires the web app to be reachable at APP_URL and Chromium installed for Playwright.
 */
export async function exportLectureVideo(versionId: string) {
  const { version, item } = await loadLectureVersion(versionId);
  const { narration } = await getLectureAssets(versionId);
  if (narration?.status !== "ready" || !narration.storageKey || !narration.captionsKey) {
    throw new Error("Render the narration before exporting video.");
  }
  const prepared = prepareLecture(
    { itemId: item.id, versionId, title: version.title, body: (await import("@/lib/content/lecture-schema")).lectureBodySchema.parse(version.body) },
    { id: narration.id, durationMs: narration.durationMs ?? 0, timeline: narration.timeline ?? [], licence: narration.licence },
  );
  const [chapter] = await getDb().select({ name: chapters.name }).from(contentItems).innerJoin(chapters, eq(chapters.id, contentItems.chapterId)).where(eq(contentItems.id, item.id));
  const db = getDb();
  await db
    .insert(lectureAssets)
    .values({ contentVersionId: versionId, kind: "video", status: "processing", contentHash: narration.contentHash })
    .onConflictDoUpdate({ target: [lectureAssets.contentVersionId, lectureAssets.kind], set: { status: "processing", error: null } });

  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gurukul-video-"));
  const started = Date.now();
  try {
    const { chromium } = await import("playwright-core");
    const browser = await chromium.launch();
    const frames = planFrames(prepared);
    try {
      const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
      const brand = `${env().APP_NAME} · ${chapter?.name ?? ""}`;
      const url = `${env().APP_URL}/render/lecture/${versionId}?token=${encodeURIComponent(signRenderToken(versionId))}&brand=${encodeURIComponent(brand)}`;
      const response = await page.goto(url, { waitUntil: "networkidle" });
      if (!response?.ok()) throw new Error(`Render page returned ${response?.status()} (is the app reachable at APP_URL=${env().APP_URL}?)`);
      await page.waitForFunction(() => window.__lectureReady === true, null, { timeout: 30_000 });
      for (let i = 0; i < frames.length; i++) {
        const f = frames[i]!;
        await page.evaluate(([s, c, m]) => window.__setLectureFrame!(s!, c!, m!), [f.sceneIndex, f.cueInScene, f.msIntoCue]);
        await page.screenshot({ path: path.join(dir, `f${String(i).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 });
      }
    } finally {
      await browser.close();
    }

    await fs.writeFile(path.join(dir, "narration.m4a"), await getStorage().get(narration.storageKey));
    await fs.writeFile(path.join(dir, "captions.vtt"), await getStorage().get(narration.captionsKey));
    const out = await muxLectureVideo(dir, {
      frames: frames.map((f, i) => ({ file: `f${String(i).padStart(5, "0")}.jpg`, atMs: f.atMs })),
      durationMs: prepared.durationMs,
      title: version.title,
      chapters: prepared.chapters,
    });
    const mp4 = await fs.readFile(out);
    const key = `lectures/${versionId}/lecture-${(narration.contentHash ?? "x").slice(0, 12)}.mp4`;
    await getStorage().put(key, mp4);
    await recordVideoAsset(versionId, {
      status: "ready",
      provider: narration.provider,
      voice: narration.voice,
      licence: narration.licence,
      storageKey: key,
      captionsKey: narration.captionsKey,
      durationMs: prepared.durationMs,
      byteSize: mp4.length,
      timeline: narration.timeline,
    });
    logger.info("lecture.video_exported", { versionId, frames: frames.length, seconds: Math.round((Date.now() - started) / 1000), bytes: mp4.length });
    return { frames: frames.length, bytes: mp4.length, durationMs: prepared.durationMs };
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
}

/** Updates a version's video asset — and only that row: the version's narration asset must never change here. */
export async function recordVideoAsset(versionId: string, values: Partial<typeof lectureAssets.$inferInsert>) {
  await getDb()
    .update(lectureAssets)
    .set(values)
    .where(and(eq(lectureAssets.contentVersionId, versionId), eq(lectureAssets.kind, "video")));
}

/**
 * Muxes captured frames (each held until the next one starts), the narration (`narration.m4a`) and captions
 * (`captions.vtt`) in `dir` into an MP4 with embedded captions and chapters. The output length is set
 * explicitly: `-shortest` would end it where the last caption *starts*, cutting off the final sentence.
 */
export async function muxLectureVideo(
  dir: string,
  args: { frames: { file: string; atMs: number }[]; durationMs: number; title: string; chapters: { title: string; startMs: number }[] },
) {
  const { frames, durationMs } = args;
  const lines = ["ffconcat version 1.0"];
  frames.forEach((f, i) => {
    const end = frames[i + 1]?.atMs ?? durationMs;
    lines.push(`file '${f.file}'`, `duration ${Math.max(0.04, (end - f.atMs) / 1000).toFixed(3)}`);
  });
  lines.push(`file '${frames.at(-1)!.file}'`);
  await fs.writeFile(path.join(dir, "frames.ffconcat"), lines.join("\n"));
  const clean = (text: string) => text.replace(/[=;#\\\n]/g, " ");
  const meta = [";FFMETADATA1", `title=${clean(args.title)}`];
  args.chapters.forEach((ch, i) => {
    const end = args.chapters[i + 1]?.startMs ?? durationMs;
    meta.push("[CHAPTER]", "TIMEBASE=1/1000", `START=${Math.round(ch.startMs)}`, `END=${Math.round(end)}`, `title=${clean(ch.title)}`);
  });
  await fs.writeFile(path.join(dir, "chapters.txt"), meta.join("\n"));

  const out = path.join(dir, "lecture.mp4");
  await ffmpeg([
    "-f", "concat", "-safe", "0", "-i", path.join(dir, "frames.ffconcat"),
    "-i", path.join(dir, "narration.m4a"),
    "-i", path.join(dir, "captions.vtt"),
    "-i", path.join(dir, "chapters.txt"),
    "-map", "0:v", "-map", "1:a", "-map", "2:s", "-map_metadata", "3", "-map_chapters", "3",
    "-c:v", "libx264", "-preset", "medium", "-tune", "stillimage", "-crf", "20", "-pix_fmt", "yuv420p", "-r", "25", "-fps_mode", "cfr",
    "-c:a", "copy", "-c:s", "mov_text", "-metadata:s:s:0", "language=eng",
    "-t", (durationMs / 1000).toFixed(3), "-movflags", "+faststart", out,
  ]);
  return out;
}
