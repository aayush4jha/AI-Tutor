"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearSession, requireStudent } from "@/server/auth/current-user";
import { deleteAccount } from "@/server/governance/data-rights";
import { profileFromForm, saveStudentProfile } from "@/server/learning/profile";
import { type ActionResult, runAction } from "@/server/platform/action";

export async function saveProfileAction(_prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const user = await requireStudent();
  const result = await runAction(() => saveStudentProfile(user.id, profileFromForm(formData)), "Saved.");
  if (result.ok) revalidatePath("/", "layout");
  return result;
}

export async function deleteAccountAction(_prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const user = await requireStudent();
  if (formData.get("confirm") !== "DELETE") return { ok: false, error: 'Type DELETE to confirm.' };
  const result = await runAction(() => deleteAccount(user.id, String(formData.get("password") ?? "")));
  if (!result.ok) return result;
  await clearSession();
  redirect("/?deleted=1");
}
