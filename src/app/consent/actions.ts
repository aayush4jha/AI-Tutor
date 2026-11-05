"use server";

import { redirect } from "next/navigation";
import { resendGuardianConsent, respondToConsent } from "@/server/auth/accounts";
import { getCurrentUser } from "@/server/auth/current-user";
import { runAction } from "@/server/platform/action";

export async function respondToConsentAction(token: string, decision: "grant" | "decline") {
  const result = await runAction(() => respondToConsent(token, decision));
  redirect(`/consent/${token}?result=${result.ok ? decision : "invalid"}`);
}

export async function resendConsentAction() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const result = await runAction(() => resendGuardianConsent(user.id));
  redirect(`/consent-pending?resent=${result.ok ? "1" : "0"}`);
}
