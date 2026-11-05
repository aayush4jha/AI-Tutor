import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { lectureBodySchema } from "@/lib/content/lecture-schema";
import { searchPublishedContent } from "@/server/content/search";
import { createContentDraft, publishContentVersion, reviewContentVersion, submitContentForReview, updateContentDraft } from "@/server/content/workflow";
import { getCatalog } from "@/server/curriculum/queries";
import { getDb } from "@/server/db";
import { backgroundJobs, contentItems, contentVersions, learningEvents, lectureAssets, topics } from "@/server/db/schema";
import { enqueueJob, runPendingJobs } from "@/server/jobs/queue";
import { jobHandlers } from "@/server/jobs/handlers";
import { getDashboard } from "@/server/learning/dashboard";
import {
  addBookmark,
  authorizeLectureAsset,
  deleteBookmark,
  getPublishedTopicLecture,
  listBookmarks,
  prepareLecture,
  saveLectureProgress,
} from "@/server/lectures/service";
import { renderLectureNarration, webmKeyFor } from "@/server/media/narration";
import { type SpeechSynthesizer, setSpeechSynthesizerForTesting } from "@/server/media/speech";
import { decodeToPcm, ffmpeg, SAMPLE_RATE } from "@/server/media/ffmpeg";
import { muxLectureVideo, planFrames, recordVideoAsset } from "@/server/media/video-export";
import { useMemoryStorage } from "../support/memory-storage";
import { createStudent, createTestDatabase } from "../support/test-db";

/** A scripted voice: a quiet tone lasting 120 ms per word, as 16-bit mono WAV. */
class ToneVoice implements SpeechSynthesizer {
  readonly id = "test-tone";
  readonly voice = "tone";
  readonly licence = "commercial" as const;
  calls = 0;
  async isAvailable() {
    return true;
  }
  async synthesize(text: string) {
    this.calls += 1;
    const rate = 24_000;
    const samples = Math.round((text.split(/\s+/).length * 120 * rate) / 1000);
    const data = Buffer.alloc(samples * 2);
    for (let i = 0; i < samples; i++) data.writeInt16LE(Math.round(3000 * Math.sin((2 * Math.PI * 220 * i) / rate)), i * 2);
    const header = Buffer.alloc(44);
    header.write("RIFF", 0);
    header.writeUInt32LE(36 + data.length, 4);
    header.write("WAVEfmt ", 8);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);
    header.writeUInt16LE(1, 22);
    header.writeUInt32LE(rate, 24);
    header.writeUInt32LE(rate * 2, 28);
    header.writeUInt16LE(2, 32);
    header.writeUInt16LE(16, 34);
    header.write("data", 36);
    header.writeUInt32LE(data.length, 40);
    return { audio: Buffer.concat([header, data]), extension: "wav" };
  }
}

let files: Map<string, Buffer>;
let staff: { educator: { id: string; role: "educator" }; reviewer: { id: string; role: "reviewer" } };
const voice = new ToneVoice();

async function lectureFor(slug: string) {
  const [topic] = await getDb().select().from(topics).where(eq(topics.slug, slug));
  const [item] = await getDb().select().from(contentItems).where(and(eq(contentItems.topicId, topic!.id), eq(contentItems.kind, "lecture")));
  return { topic: topic!, item: item! };
}

beforeAll(async () => {
  const { seed } = await createTestDatabase();
  files = useMemoryStorage();
  setSpeechSynthesizerForTesting(voice);
  staff = { educator: { id: seed.users.educator, role: "educator" }, reviewer: { id: seed.users.reviewer, role: "reviewer" } };
});

describe("published lectures", () => {
  it("seeds one reviewed lecture per pilot topic, searchable by what is said", async () => {
    const items = await getDb().select().from(contentItems).where(eq(contentItems.kind, "lecture"));
    expect(items).toHaveLength(8);
    expect(items.every((i) => i.publishedVersionId)).toBe(true);
    const hits = await searchPublishedContent("Galileo odd numbers falling stone ratio one three five");
    expect(hits.some((h) => h.kind === "lecture" && h.href.endsWith("/free-fall/lecture"))).toBe(true);
  });

  it("prepares a playable lecture with an estimated timeline before narration exists", async () => {
    const { topic } = await lectureFor("motion-graphs");
    const lecture = await getPublishedTopicLecture(topic.id);
    const p = lecture!.prepared;
    expect(p.narration).toBeNull();
    expect(p.cues.length).toBeGreaterThan(20);
    for (let i = 1; i < p.cues.length; i++) expect(p.cues[i]!.startMs).toBeGreaterThan(p.cues[i - 1]!.endMs);
    expect(p.durationMs).toBeGreaterThan(p.cues.at(-1)!.endMs);
    // Graph expressions are sampled on the server so the browser needs no maths library.
    const plots = p.scenes.flatMap((s) => s.items).filter((i) => i.kind === "plot");
    expect(plots.length).toBeGreaterThan(0);
    expect(plots.every((pl) => pl.kind === "plot" && pl.plot.series.every((s) => (s.points?.length ?? 0) > 1))).toBe(true);
  });
});

describe("narration rendering", () => {
  it("renders AAC + Opus audio and captions with sample-accurate cue timings", async () => {
    const { item } = await lectureFor("position-and-displacement");
    const result = await renderLectureNarration(item.publishedVersionId!);
    expect(result.reused).toBe(false);
    const [asset] = await getDb().select().from(lectureAssets).where(eq(lectureAssets.contentVersionId, item.publishedVersionId!));
    expect(asset).toMatchObject({ status: "ready", kind: "narration", provider: "test-tone" });
    const timeline = asset!.timeline!;
    const body = lectureBodySchema.parse((await getDb().select().from(contentVersions).where(eq(contentVersions.id, item.publishedVersionId!)))[0]!.body);
    expect(timeline).toHaveLength(body.scenes.flatMap((s) => s.cues).length);
    for (let i = 1; i < timeline.length; i++) expect(timeline[i]!.startMs).toBeGreaterThan(timeline[i - 1]!.endMs);
    // Each cue lasts ~120 ms per word, as the scripted voice produced.
    const first = body.scenes[0]!.cues[0]!;
    expect(Math.abs(timeline[0]!.endMs - timeline[0]!.startMs - first.narration.split(/\s+/).length * 120)).toBeLessThan(5);
    expect(asset!.durationMs!).toBeGreaterThan(timeline.at(-1)!.endMs);
    expect(files.get(asset!.storageKey!)!.subarray(4, 8).toString()).toBe("ftyp");
    expect(files.has(webmKeyFor(asset!.storageKey!))).toBe(true);
    expect(files.get(asset!.captionsKey!)!.toString().startsWith("WEBVTT")).toBe(true);
  });

  it("reuses audio for a new version whose narration is unchanged", async () => {
    const { item } = await lectureFor("position-and-displacement");
    const draft = await createContentDraft(staff.educator, item.id);
    await updateContentDraft(staff.educator, draft.id, { title: draft.title, body: draft.body, changeNote: "Board wording only" });
    const before = voice.calls;
    const result = await renderLectureNarration(draft.id);
    expect(result.reused).toBe(true);
    expect(voice.calls).toBe(before);
  });

  it("runs through the job queue, de-duplicating repeat requests", async () => {
    const { item } = await lectureFor("acceleration");
    const a = await enqueueJob("lecture.narration", { versionId: item.publishedVersionId! });
    const b = await enqueueJob("lecture.narration", { versionId: item.publishedVersionId! });
    expect(b.id).toBe(a.id);
    expect(await runPendingJobs(jobHandlers)).toBe(1);
    const [job] = await getDb().select().from(backgroundJobs).where(eq(backgroundJobs.id, a.id));
    expect(job!.status).toBe("succeeded");
  });

  it("retries failures with backoff and records the error on the asset", async () => {
    const { item } = await lectureFor("free-fall");
    setSpeechSynthesizerForTesting({ ...voice, id: "broken", voice: "x", licence: "commercial", isAvailable: async () => true, synthesize: async () => { throw new Error("voice service down"); } });
    const job = await enqueueJob("lecture.narration", { versionId: item.publishedVersionId! });
    await runPendingJobs(jobHandlers);
    const [after] = await getDb().select().from(backgroundJobs).where(eq(backgroundJobs.id, job.id));
    expect(after).toMatchObject({ status: "queued", attempts: 1 });
    expect(after!.runAfter.getTime()).toBeGreaterThan(Date.now());
    expect(after!.error).toMatch(/voice service down/);
    const [asset] = await getDb().select().from(lectureAssets).where(eq(lectureAssets.contentVersionId, item.publishedVersionId!));
    expect(asset!.status).toBe("failed");
    setSpeechSynthesizerForTesting(voice);
  });
});

describe("video export planning", () => {
  it("captures a burst of frames for reveals and one held frame for static cues, in time order", async () => {
    const { topic } = await lectureFor("position-and-displacement");
    const p = (await getPublishedTopicLecture(topic.id))!.prepared;
    const frames = planFrames(p);
    expect(frames[0]!.atMs).toBe(0);
    for (let i = 1; i < frames.length; i++) expect(frames[i]!.atMs).toBeGreaterThanOrEqual(frames[i - 1]!.atMs);
    expect(frames.at(-1)!.atMs).toBeLessThan(p.durationMs);
    const perCue = new Map<string, number>();
    for (const f of frames) {
      const key = `${f.sceneIndex}/${f.cueInScene}`;
      perCue.set(key, (perCue.get(key) ?? 0) + 1);
    }
    expect(perCue.size).toBe(p.cues.length); // every cue appears on screen
    expect(frames.length).toBeLessThan(p.cues.length * 12); // far fewer than a fixed frame rate
  });

  it("records a finished video without touching the version's narration", async () => {
    const { item } = await lectureFor("motion-graphs");
    const versionId = item.publishedVersionId!;
    await getDb()
      .insert(lectureAssets)
      .values([
        { contentVersionId: versionId, kind: "narration", status: "ready", storageKey: "lectures/v/narration-abc.m4a", durationMs: 300_000 },
        { contentVersionId: versionId, kind: "video", status: "processing" },
      ])
      .onConflictDoNothing();
    const before = await getDb().select().from(lectureAssets).where(and(eq(lectureAssets.contentVersionId, versionId), eq(lectureAssets.kind, "narration")));
    await recordVideoAsset(versionId, { status: "ready", storageKey: "lectures/v/lecture-abc.mp4", byteSize: 123 });
    const rows = await getDb().select().from(lectureAssets).where(eq(lectureAssets.contentVersionId, versionId));
    expect(rows.find((r) => r.kind === "video")).toMatchObject({ status: "ready", storageKey: "lectures/v/lecture-abc.mp4" });
    // Before the fix, the update matched every asset of the version, pointing the narration at the MP4.
    expect(rows.find((r) => r.kind === "narration")).toEqual(before[0]);
  });

  it("muxes the full narration with captions and chapters, including speech after the last caption starts", async () => {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gurukul-mux-test-"));
    try {
      for (const [file, colour] of [["a.jpg", "navy"], ["b.jpg", "teal"]]) {
        await ffmpeg(["-f", "lavfi", "-i", `color=c=${colour}:s=320x180`, "-frames:v", "1", path.join(dir, file!)]);
      }
      await ffmpeg(["-f", "lavfi", "-i", "sine=frequency=440:duration=3", "-ac", "1", "-ar", String(SAMPLE_RATE), "-c:a", "aac", path.join(dir, "narration.m4a")]);
      // As in real lectures, the last caption starts well before the audio ends.
      await fs.writeFile(path.join(dir, "captions.vtt"), "WEBVTT\n\n1\n00:00:00.200 --> 00:00:01.000\nFirst.\n\n2\n00:00:01.200 --> 00:00:02.600\nLast words.\n");
      const out = await muxLectureVideo(dir, {
        frames: [{ file: "a.jpg", atMs: 0 }, { file: "b.jpg", atMs: 1500 }],
        durationMs: 3000,
        title: "Mux test",
        chapters: [{ title: "Start", startMs: 0 }, { title: "Second = half", startMs: 1500 }],
      });
      const audioSeconds = (await decodeToPcm(await fs.readFile(out))).length / SAMPLE_RATE;
      expect(audioSeconds).toBeGreaterThan(2.9); // `-shortest` used to stop at 1.2 s, where the last caption starts
      expect(audioSeconds).toBeLessThan(3.1);
      const meta = (await ffmpeg(["-i", out, "-f", "ffmetadata", "-"])).toString();
      expect(meta.match(/\[CHAPTER\]/g)).toHaveLength(2);
      expect(meta).toContain("title=Second   half"); // metadata syntax characters are neutralised
      const streams = (await ffmpeg(["-i", out, "-map", "0:s", "-f", "webvtt", "-"])).toString();
      expect(streams).toContain("Last words.");
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });
});

describe("watching", () => {
  it("records forward-only progress, completion at the end, and counts the topic as studied", async () => {
    const student = await createStudent();
    const { topic, item } = await lectureFor("speed-and-velocity");
    const durationMs = 400_000;
    expect((await saveLectureProgress(student.id, { itemId: item.id, positionMs: 120_000, durationMs })).completed).toBe(false);
    expect((await saveLectureProgress(student.id, { itemId: item.id, positionMs: 30_000, durationMs })).furthestMs).toBe(120_000);
    expect((await saveLectureProgress(student.id, { itemId: item.id, positionMs: 390_000, durationMs })).completed).toBe(true);
    const events = await getDb().select().from(learningEvents).where(eq(learningEvents.userId, student.id));
    expect(events.map((e) => e.type).sort()).toEqual(["lecture_completed", "lecture_started"]);

    const catalog = await getCatalog(student.id);
    expect(catalog.completion.jee_main.completed).toBe(1);
    const d = await getDashboard(student.id, "jee_main_advanced");
    expect(d.chapters[0]!.topics.find((t) => t.id === topic.id)!.studied).toBe(true);
  });

  it("offers the lecture as the way to start the next topic", async () => {
    const student = await createStudent();
    const d = await getDashboard(student.id, "jee_main_advanced");
    expect(d.recommendations[0]).toMatchObject({ kind: "start_topic" });
    expect(d.recommendations[0]!.href).toMatch(/\/position-and-displacement\/lecture$/);
    expect(d.recommendations[0]!.cta).toMatch(/Watch the lecture/);
  });

  it("keeps bookmarks private to their owner", async () => {
    const owner = await createStudent();
    const other = await createStudent();
    const { item } = await lectureFor("relative-velocity");
    const mark = await addBookmark(owner.id, { itemId: item.id, positionMs: 61_000, cueId: null, note: "trains" });
    expect(await listBookmarks(other.id, item.id)).toHaveLength(0);
    await expect(deleteBookmark(other.id, mark.id)).rejects.toThrow(/not found/);
    await deleteBookmark(owner.id, mark.id);
    expect(await listBookmarks(owner.id, item.id)).toHaveLength(0);
  });

  it("serves media of published lectures to students, but drafts only to staff", async () => {
    const student = await createStudent();
    const { item } = await lectureFor("equations-of-motion");
    await renderLectureNarration(item.publishedVersionId!);
    const [published] = await getDb().select().from(lectureAssets).where(eq(lectureAssets.contentVersionId, item.publishedVersionId!));
    expect((await authorizeLectureAsset({ id: student.id, role: "student" }, published!.id)).id).toBe(published!.id);

    const draft = await createContentDraft(staff.educator, item.id);
    const body = lectureBodySchema.parse(draft.body);
    body.scenes[0]!.cues[0]!.narration = "A brand new opening line for this draft.";
    await updateContentDraft(staff.educator, draft.id, { title: draft.title, body, changeNote: "New opening" });
    await renderLectureNarration(draft.id);
    const [draftAsset] = await getDb().select().from(lectureAssets).where(eq(lectureAssets.contentVersionId, draft.id));
    await expect(authorizeLectureAsset({ id: student.id, role: "student" }, draftAsset!.id)).rejects.toThrow(/not found/);
    expect((await authorizeLectureAsset(staff.reviewer, draftAsset!.id)).id).toBe(draftAsset!.id);

    // Once reviewed and published, it becomes the student-visible version.
    await submitContentForReview(staff.educator, draft.id);
    await reviewContentVersion(staff.reviewer, draft.id, "approved", null);
    await publishContentVersion(staff.reviewer, draft.id);
    expect((await authorizeLectureAsset({ id: student.id, role: "student" }, draftAsset!.id)).id).toBe(draftAsset!.id);
  });

  it("prepares the same timeline the narration recorded", async () => {
    const { item } = await lectureFor("position-and-displacement");
    const [asset] = await getDb().select().from(lectureAssets).where(eq(lectureAssets.contentVersionId, item.publishedVersionId!));
    const [version] = await getDb().select().from(contentVersions).where(eq(contentVersions.id, item.publishedVersionId!));
    const p = prepareLecture(
      { itemId: item.id, versionId: version!.id, title: version!.title, body: lectureBodySchema.parse(version!.body) },
      { id: asset!.id, durationMs: asset!.durationMs!, timeline: asset!.timeline!, licence: asset!.licence },
    );
    expect(p.cues.map((c) => c.startMs)).toEqual(asset!.timeline!.map((t) => t.startMs));
    expect(p.captions.length).toBeGreaterThan(p.cues.length);
  });
});
