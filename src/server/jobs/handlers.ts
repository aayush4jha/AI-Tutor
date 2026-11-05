import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/server/db";
import { lectureAssets } from "@/server/db/schema";
import { renderLectureNarration } from "@/server/media/narration";
import type { JobHandler } from "./queue";

const payload = z.object({ versionId: z.uuid(), force: z.boolean().optional() });

async function markFailed(versionId: string, kind: "narration" | "video", error: unknown) {
  await getDb()
    .update(lectureAssets)
    .set({ status: "failed", error: (error instanceof Error ? error.message : String(error)).slice(0, 2000) })
    .where(and(eq(lectureAssets.contentVersionId, versionId), eq(lectureAssets.kind, kind)));
}

export const jobHandlers: Record<string, JobHandler> = {
  "lecture.narration": async (raw) => {
    const { versionId, force } = payload.parse(raw);
    try {
      return await renderLectureNarration(versionId, { force });
    } catch (error) {
      await markFailed(versionId, "narration", error);
      throw error;
    }
  },
  "lecture.video": async (raw) => {
    const { versionId } = payload.parse(raw);
    const { exportLectureVideo } = await import("@/server/media/video-export");
    try {
      return await exportLectureVideo(versionId);
    } catch (error) {
      await markFailed(versionId, "video", error);
      throw error;
    }
  },
};
