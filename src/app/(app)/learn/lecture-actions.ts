"use server";

import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { requireStudent } from "@/server/auth/current-user";
import { getDb } from "@/server/db";
import { contentItems } from "@/server/db/schema";
import { recordEvent } from "@/server/learning/events";
import { addBookmark, deleteBookmark } from "@/server/lectures/service";
import { runAction } from "@/server/platform/action";
import { notFound } from "@/server/platform/errors";

export async function addBookmarkAction(input: { itemId: string; positionMs: number; cueId: string | null; note: string | null }) {
  const user = await requireStudent();
  return runAction(() => addBookmark(user.id, input));
}

export async function deleteBookmarkAction(bookmarkId: string) {
  const user = await requireStudent();
  return runAction(() => deleteBookmark(user.id, z.uuid().parse(bookmarkId)));
}

/** In-lecture questions are low-stakes checks: recorded as activity, never as mastery evidence. */
export async function lectureCheckAction(itemId: string, questionId: string, correct: boolean) {
  const user = await requireStudent();
  return runAction(async () => {
    const [item] = await getDb()
      .select()
      .from(contentItems)
      .where(and(eq(contentItems.id, z.uuid().parse(itemId)), eq(contentItems.kind, "lecture")))
      .limit(1);
    if (!item) throw notFound("Lecture");
    await recordEvent(getDb(), {
      userId: user.id,
      type: "lecture_check_answered",
      chapterId: item.chapterId,
      topicId: item.topicId,
      entityId: item.id,
      payload: { questionId: z.string().max(80).parse(questionId), correct: z.boolean().parse(correct) },
    });
  });
}
