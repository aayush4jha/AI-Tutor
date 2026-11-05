import { and, eq } from "drizzle-orm";
import { getDb } from "@/server/db";
import { contentItems, lessonProgress } from "@/server/db/schema";
import { notFound } from "@/server/platform/errors";
import { recordEvent } from "./events";

async function lessonItem(itemId: string) {
  const [item] = await getDb().select().from(contentItems).where(eq(contentItems.id, itemId)).limit(1);
  if (!item || item.kind !== "lesson" || !item.publishedVersionId) throw notFound("Lesson");
  return item;
}

export async function getLessonProgress(userId: string, itemId: string) {
  const [row] = await getDb()
    .select()
    .from(lessonProgress)
    .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.contentItemId, itemId)))
    .limit(1);
  return row ?? null;
}

/** Records that the student reached a section. Progress only moves forward. */
export async function recordSectionReached(userId: string, itemId: string, sectionIndex: number, sectionsTotal: number) {
  const item = await lessonItem(itemId);
  const index = Math.max(0, Math.min(Math.floor(sectionIndex), sectionsTotal - 1));
  const db = getDb();
  await db.transaction(async (tx) => {
    const [existing] = await tx
      .select()
      .from(lessonProgress)
      .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.contentItemId, itemId)))
      .limit(1);
    if (!existing) {
      await tx.insert(lessonProgress).values({ userId, contentItemId: itemId, furthestSection: index, sectionsTotal });
      await recordEvent(tx, { userId, type: "lesson_opened", chapterId: item.chapterId, topicId: item.topicId, entityId: itemId });
      return;
    }
    const furthest = Math.max(existing.furthestSection, index);
    await tx
      .update(lessonProgress)
      .set({ furthestSection: furthest, sectionsTotal, lastViewedAt: new Date() })
      .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.contentItemId, itemId)));
    if (furthest > existing.furthestSection) {
      await recordEvent(tx, {
        userId,
        type: "lesson_section_reached",
        chapterId: item.chapterId,
        topicId: item.topicId,
        entityId: itemId,
        payload: { section: furthest, of: sectionsTotal },
      });
    }
  });
}

export async function completeLesson(userId: string, itemId: string, sectionsTotal: number) {
  const item = await lessonItem(itemId);
  const db = getDb();
  await db.transaction(async (tx) => {
    const now = new Date();
    await tx
      .insert(lessonProgress)
      .values({ userId, contentItemId: itemId, furthestSection: sectionsTotal - 1, sectionsTotal, completedAt: now, lastViewedAt: now })
      .onConflictDoUpdate({
        target: [lessonProgress.userId, lessonProgress.contentItemId],
        set: { furthestSection: sectionsTotal - 1, completedAt: now, lastViewedAt: now },
      });
    await recordEvent(tx, { userId, type: "lesson_completed", chapterId: item.chapterId, topicId: item.topicId, entityId: itemId });
  });
}

export async function recordLessonCheck(userId: string, itemId: string, sectionId: string, correct: boolean) {
  const item = await lessonItem(itemId);
  await recordEvent(getDb(), {
    userId,
    type: "lesson_check_answered",
    chapterId: item.chapterId,
    topicId: item.topicId,
    entityId: itemId,
    payload: { sectionId: sectionId.slice(0, 80), correct },
  });
}
