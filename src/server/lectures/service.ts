import { and, asc, eq } from "drizzle-orm";
import { z } from "zod";
import { buildCaptions } from "@/lib/lecture/captions";
import { CUE_GAP_MS, estimateCueMs, type LectureBody, lectureBodySchema } from "@/lib/content/lecture-schema";
import { samplePlotSeries } from "@/lib/plot/sample";
import { can, type Role } from "@/server/auth/permissions";
import { getDb } from "@/server/db";
import { contentItems, contentVersions, type CueTiming, lectureAssets, lectureBookmarks, lectureProgress } from "@/server/db/schema";
import { recordEvent } from "@/server/learning/events";
import { notFound } from "@/server/platform/errors";

/** A lecture counts as watched once the student has reached this share of it (credits may be skipped). */
export const COMPLETION_RATIO = 0.92;

export type PreparedLecture = ReturnType<typeof prepareLecture>;

/**
 * Everything the player and the video exporter need, with graphs pre-sampled (no maths library in the
 * browser) and a timeline from the rendered narration or, before rendering, estimated from word counts.
 */
export function prepareLecture(
  args: { itemId: string; versionId: string; title: string; body: LectureBody },
  narration: { id: string; durationMs: number; timeline: CueTiming[]; licence: string | null } | null,
) {
  const { body } = args;
  const scenes = body.scenes.map((scene) => ({
    ...scene,
    items: scene.items.map((item) =>
      item.kind === "plot"
        ? { ...item, plot: { ...item.plot, series: item.plot.series.map((s) => ({ label: s.label, dashed: s.dashed, points: samplePlotSeries(s, item.plot.xDomain) })) } }
        : item,
    ),
  }));
  const flat = body.scenes.flatMap((scene, sceneIndex) => scene.cues.map((cue, cueInScene) => ({ cue, sceneIndex, cueInScene })));

  let timeline: CueTiming[];
  let durationMs: number;
  if (narration) {
    timeline = narration.timeline;
    durationMs = narration.durationMs;
  } else {
    let t = 400;
    timeline = flat.map(({ cue }) => {
      const start = t;
      t += estimateCueMs(cue.narration);
      const timing = { cueId: cue.id, startMs: start, endMs: t };
      t += CUE_GAP_MS;
      return timing;
    });
    durationMs = t + 450;
  }
  const byId = new Map(timeline.map((x) => [x.cueId, x]));
  const cues = flat.map(({ cue, sceneIndex, cueInScene }) => ({
    id: cue.id,
    sceneIndex,
    cueInScene,
    narration: cue.narration,
    pause: !!cue.pause,
    startMs: byId.get(cue.id)?.startMs ?? 0,
    endMs: byId.get(cue.id)?.endMs ?? 0,
  }));
  return {
    itemId: args.itemId,
    versionId: args.versionId,
    title: args.title,
    summary: body.summary,
    scenes,
    cues,
    chapters: body.scenes.map((s, i) => ({ title: s.title, startMs: cues.find((c) => c.sceneIndex === i)?.startMs ?? 0 })),
    captions: buildCaptions(cues, timeline),
    durationMs,
    narration: narration ? { assetId: narration.id, licence: narration.licence } : null,
  };
}

export async function getLectureAssets(versionId: string) {
  const rows = await getDb().select().from(lectureAssets).where(eq(lectureAssets.contentVersionId, versionId));
  return { narration: rows.find((r) => r.kind === "narration") ?? null, video: rows.find((r) => r.kind === "video") ?? null };
}

/** The published lecture for a topic, prepared for the player, or null if none is published. */
export async function getPublishedTopicLecture(topicId: string) {
  const [row] = await getDb()
    .select({ item: contentItems, version: contentVersions })
    .from(contentItems)
    .innerJoin(contentVersions, eq(contentVersions.id, contentItems.publishedVersionId))
    .where(and(eq(contentItems.topicId, topicId), eq(contentItems.kind, "lecture")))
    .limit(1);
  if (!row) return null;
  const assets = await getLectureAssets(row.version.id);
  const narration = assets.narration?.status === "ready" ? assets.narration : null;
  const prepared = prepareLecture(
    { itemId: row.item.id, versionId: row.version.id, title: row.version.title, body: lectureBodySchema.parse(row.version.body) },
    narration ? { id: narration.id, durationMs: narration.durationMs ?? 0, timeline: narration.timeline ?? [], licence: narration.licence } : null,
  );
  return { prepared, assets, version: row.version };
}

export async function getLectureProgress(userId: string, itemId: string) {
  const [row] = await getDb()
    .select()
    .from(lectureProgress)
    .where(and(eq(lectureProgress.userId, userId), eq(lectureProgress.contentItemId, itemId)))
    .limit(1);
  return row ?? null;
}

async function publishedLectureItem(itemId: string) {
  const [item] = await getDb().select().from(contentItems).where(eq(contentItems.id, itemId)).limit(1);
  if (!item || item.kind !== "lecture" || !item.publishedVersionId) throw notFound("Lecture");
  return item;
}

export const progressInputSchema = z.object({
  itemId: z.uuid(),
  positionMs: z.number().int().min(0).max(4 * 60 * 60 * 1000),
  durationMs: z.number().int().min(1).max(4 * 60 * 60 * 1000),
});

/** Saves the resume position. "Furthest" only moves forward; completion is recorded once. */
export async function saveLectureProgress(userId: string, raw: z.input<typeof progressInputSchema>) {
  const input = progressInputSchema.parse(raw);
  const item = await publishedLectureItem(input.itemId);
  const db = getDb();
  return db.transaction(async (tx) => {
    const [existing] = await tx
      .select()
      .from(lectureProgress)
      .where(and(eq(lectureProgress.userId, userId), eq(lectureProgress.contentItemId, item.id)))
      .limit(1);
    const position = Math.min(input.positionMs, input.durationMs);
    const furthest = Math.max(existing?.furthestMs ?? 0, position);
    const justCompleted = !existing?.completedAt && furthest >= COMPLETION_RATIO * input.durationMs;
    const values = {
      positionMs: position,
      furthestMs: furthest,
      durationMs: input.durationMs,
      completedAt: existing?.completedAt ?? (justCompleted ? new Date() : null),
    };
    if (existing) {
      await tx.update(lectureProgress).set(values).where(and(eq(lectureProgress.userId, userId), eq(lectureProgress.contentItemId, item.id)));
    } else {
      await tx.insert(lectureProgress).values({ userId, contentItemId: item.id, ...values });
      await recordEvent(tx, { userId, type: "lecture_started", chapterId: item.chapterId, topicId: item.topicId, entityId: item.id });
    }
    if (justCompleted) {
      await recordEvent(tx, { userId, type: "lecture_completed", chapterId: item.chapterId, topicId: item.topicId, entityId: item.id });
    }
    return { completed: !!values.completedAt, furthestMs: furthest };
  });
}

export async function listBookmarks(userId: string, itemId: string) {
  return getDb()
    .select({ id: lectureBookmarks.id, positionMs: lectureBookmarks.positionMs, cueId: lectureBookmarks.cueId, note: lectureBookmarks.note })
    .from(lectureBookmarks)
    .where(and(eq(lectureBookmarks.userId, userId), eq(lectureBookmarks.contentItemId, itemId)))
    .orderBy(asc(lectureBookmarks.positionMs));
}

export const bookmarkInputSchema = z.object({
  itemId: z.uuid(),
  positionMs: z.number().int().min(0).max(4 * 60 * 60 * 1000),
  cueId: z.string().max(80).nullable(),
  note: z.string().trim().max(280).nullable(),
});

export async function addBookmark(userId: string, raw: z.input<typeof bookmarkInputSchema>) {
  const input = bookmarkInputSchema.parse(raw);
  await publishedLectureItem(input.itemId);
  const [row] = await getDb()
    .insert(lectureBookmarks)
    .values({ userId, contentItemId: input.itemId, positionMs: input.positionMs, cueId: input.cueId, note: input.note || null })
    .returning({ id: lectureBookmarks.id, positionMs: lectureBookmarks.positionMs, cueId: lectureBookmarks.cueId, note: lectureBookmarks.note });
  return row!;
}

export async function deleteBookmark(userId: string, bookmarkId: string) {
  const deleted = await getDb()
    .delete(lectureBookmarks)
    .where(and(eq(lectureBookmarks.id, bookmarkId), eq(lectureBookmarks.userId, userId)))
    .returning({ id: lectureBookmarks.id });
  if (deleted.length === 0) throw notFound("Bookmark");
}

/**
 * Media access: a published version's files are open to any signed-in user; drafts only to staff.
 */
export async function authorizeLectureAsset(user: { id: string; role: Role }, assetId: string) {
  const [row] = await getDb()
    .select({ asset: lectureAssets, publishedVersionId: contentItems.publishedVersionId })
    .from(lectureAssets)
    .innerJoin(contentVersions, eq(contentVersions.id, lectureAssets.contentVersionId))
    .innerJoin(contentItems, eq(contentItems.id, contentVersions.itemId))
    .where(eq(lectureAssets.id, assetId))
    .limit(1);
  if (!row || row.asset.status !== "ready") throw notFound("Media");
  const isPublished = row.publishedVersionId === row.asset.contentVersionId;
  if (!isPublished && !can(user, "admin.access")) throw notFound("Media");
  return row.asset;
}
