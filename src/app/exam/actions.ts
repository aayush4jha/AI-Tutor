"use server";

import { z } from "zod";
import { responseInputSchema } from "@/lib/content/question-schemas";
import { saveResponse, submitAttempt } from "@/server/assessment/tests";
import { requireStudent } from "@/server/auth/current-user";
import { runAction } from "@/server/platform/action";

const saveSchema = z.object({
  testQuestionId: z.uuid(),
  response: responseInputSchema.nullable(),
  markedForReview: z.boolean(),
  timeDeltaMs: z.number().min(0),
});

export async function saveResponseAction(attemptId: string, input: z.input<typeof saveSchema>) {
  const user = await requireStudent();
  return runAction(() => saveResponse(user.id, z.uuid().parse(attemptId), saveSchema.parse(input)));
}

export async function submitAttemptAction(attemptId: string) {
  const user = await requireStudent();
  return runAction(async () => {
    const attempt = await submitAttempt(user.id, z.uuid().parse(attemptId));
    return { id: attempt.id, status: attempt.status };
  });
}
