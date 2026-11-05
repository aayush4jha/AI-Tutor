"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { startAttempt } from "@/server/assessment/tests";
import { requireStudent } from "@/server/auth/current-user";
import { runAction } from "@/server/platform/action";

export async function startTestAction(testId: string) {
  const user = await requireStudent();
  const result = await runAction(() => startAttempt(user.id, z.uuid().parse(testId)));
  if (!result.ok) redirect(`/tests/${testId}?error=${encodeURIComponent(result.error)}`);
  redirect(`/exam/${result.data.id}`);
}
