import { and, eq, isNotNull } from "drizzle-orm";
import { getDb } from "@/server/db";
import { backgroundJobs, contentItems, lectureAssets } from "@/server/db/schema";
import { enqueueJob } from "@/server/jobs/queue";
import { webmKeyFor } from "@/server/media/narration";
import { getStorage } from "@/server/platform/storage";

/** Published lectures with their media status, for the admin overview and bulk actions. */
export async function lectureMediaOverview() {
  const db = getDb();
  const items = await db
    .select({ itemId: contentItems.id, title: contentItems.title, versionId: contentItems.publishedVersionId })
    .from(contentItems)
    .where(and(eq(contentItems.kind, "lecture"), isNotNull(contentItems.publishedVersionId)));
  const assets = items.length ? await db.select().from(lectureAssets) : [];
  const jobs = await db.select({ status: backgroundJobs.status, type: backgroundJobs.type }).from(backgroundJobs);
  const of = (versionId: string | null, kind: "narration" | "video") => assets.find((a) => a.contentVersionId === versionId && a.kind === kind) ?? null;
  const lectures = await Promise.all(
    items.map(async (i) => {
      const narration = of(i.versionId, "narration");
      // Complete = ready AND both renditions present (AAC for Safari etc., Opus for open Chromium builds).
      const narrationComplete = narration?.status === "ready" && !!narration.storageKey && (await getStorage().exists(webmKeyFor(narration.storageKey)));
      return { ...i, narration, narrationComplete, video: of(i.versionId, "video") };
    }),
  );
  return {
    lectures,
    activeJobs: jobs.filter((j) => j.status === "queued" || j.status === "running").length,
    failedJobs: jobs.filter((j) => j.status === "failed").length,
  };
}

/** Queues narration for lectures without it — including narration missing a rendition (e.g. the WebM fallback). */
export async function enqueueMissingNarration(actorId: string) {
  const { lectures } = await lectureMediaOverview();
  let n = 0;
  for (const l of lectures) {
    if (!l.versionId) continue;
    if (!l.narrationComplete) {
      await enqueueJob("lecture.narration", { versionId: l.versionId, force: l.narration?.status === "ready" }, actorId);
      n += 1;
    }
  }
  return n;
}

export async function enqueueVideoExports(actorId: string) {
  const { lectures } = await lectureMediaOverview();
  let n = 0;
  for (const l of lectures) {
    if (l.versionId && l.narration?.status === "ready" && l.video?.status !== "ready") {
      await enqueueJob("lecture.video", { versionId: l.versionId }, actorId);
      n += 1;
    }
  }
  return n;
}
