"use server";

import { redirect } from "next/navigation";
import { signIn, signUp } from "@/server/auth/accounts";
import { clearSession, requestMeta, setSessionCookie } from "@/server/auth/current-user";
import { isStaff } from "@/server/auth/permissions";
import { type ActionResult, runAction } from "@/server/platform/action";

/** Only same-site relative paths are allowed as post-login destinations (no open redirects). */
function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : null;
}

export async function signUpAction(_prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const meta = await requestMeta();
  const result = await runAction(() =>
    signUp(
      {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
        dateOfBirth: String(formData.get("dateOfBirth") ?? ""),
        guardianEmail: String(formData.get("guardianEmail") ?? ""),
      },
      meta,
    ),
  );
  if (!result.ok) return result;
  await setSessionCookie(result.data.session.token, result.data.session.expiresAt);
  redirect(result.data.consentRequired ? "/consent-pending" : "/onboarding");
}

export async function signInAction(_prev: ActionResult<unknown>, formData: FormData): Promise<ActionResult<unknown>> {
  const meta = await requestMeta();
  const result = await runAction(() =>
    signIn({ email: String(formData.get("email") ?? ""), password: String(formData.get("password") ?? "") }, meta),
  );
  if (!result.ok) return result;
  await setSessionCookie(result.data.session.token, result.data.session.expiresAt);
  redirect(safeNext(formData.get("next")) ?? (isStaff(result.data.role) ? "/admin" : "/dashboard"));
}

export async function signOutAction() {
  await clearSession();
  redirect("/");
}
