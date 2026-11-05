"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireStudent } from "@/server/auth/current-user";
import { runAction } from "@/server/platform/action";
import { deleteDoubtSession, flagAssistantMessage } from "@/server/tutoring/doubts";

export async function flagAnswerAction(messageId: string, reason: string) {
  const user = await requireStudent();
  return runAction(() => flagAssistantMessage(user.id, z.uuid().parse(messageId), z.string().max(500).parse(reason)), "Thanks — a reviewer will look at this answer.");
}

export async function deleteDoubtAction(sessionId: string) {
  const user = await requireStudent();
  const result = await runAction(() => deleteDoubtSession(user.id, z.uuid().parse(sessionId)));
  if (result.ok) {
    revalidatePath("/doubts");
    redirect("/doubts");
  }
  return result;
}
