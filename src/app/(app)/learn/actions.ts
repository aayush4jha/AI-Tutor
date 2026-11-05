"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { responseInputSchema } from "@/lib/content/question-schemas";
import { revealHint, submitPracticeAnswer } from "@/server/assessment/practice";
import { requireStudent } from "@/server/auth/current-user";
import { completeLesson, recordLessonCheck, recordSectionReached } from "@/server/learning/progress";
import { runAction } from "@/server/platform/action";

const uuid = z.uuid();

export async function recordSectionAction(itemId: string, sectionIndex: number, sectionsTotal: number) {
  const user = await requireStudent();
  return runAction(() => recordSectionReached(user.id, uuid.parse(itemId), z.number().int().min(0).parse(sectionIndex), z.number().int().min(1).max(100).parse(sectionsTotal)));
}

export async function completeLessonAction(itemId: string, sectionsTotal: number, path: string) {
  const user = await requireStudent();
  const result = await runAction(() => completeLesson(user.id, uuid.parse(itemId), z.number().int().min(1).max(100).parse(sectionsTotal)));
  if (result.ok) revalidatePath(path);
  return result;
}

export async function lessonCheckAction(itemId: string, sectionId: string, correct: boolean) {
  const user = await requireStudent();
  return runAction(() => recordLessonCheck(user.id, uuid.parse(itemId), z.string().max(80).parse(sectionId), z.boolean().parse(correct)));
}

export async function revealHintAction(topicId: string, questionId: string, index: number) {
  const user = await requireStudent();
  return runAction(() => revealHint(user.id, uuid.parse(topicId), uuid.parse(questionId), z.number().int().min(0).max(10).parse(index)));
}

const practiceSchema = z.object({
  topicId: z.uuid(),
  questionId: z.uuid(),
  response: responseInputSchema,
  timeSpentMs: z.number().min(0),
  hintsUsed: z.number().int().min(0),
});

export async function submitPracticeAction(input: z.input<typeof practiceSchema>) {
  const user = await requireStudent();
  // No revalidatePath: it would refresh the practice page under the student and hide the solution.
  // Every page is rendered dynamically, so the dashboard is fresh on the next visit anyway.
  return runAction(() => submitPracticeAnswer(user.id, practiceSchema.parse(input)));
}
