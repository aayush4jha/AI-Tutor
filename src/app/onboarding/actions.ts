"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/server/auth/current-user";
import { profileFromForm, saveStudentProfile } from "@/server/learning/profile";
import { type ActionResult, runAction } from "@/server/platform/action";

export async function completeOnboardingAction(_prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const user = await requireUser("/onboarding");
  const status = user.profile?.guardianConsentStatus;
  if (!user.profile || status === "pending" || status === "revoked") redirect("/consent-pending");
  const result = await runAction(() => saveStudentProfile(user.id, profileFromForm(formData), { completeOnboarding: true }));
  if (!result.ok) return result;
  redirect("/dashboard");
}
