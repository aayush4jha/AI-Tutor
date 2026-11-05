import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { SESSION_COOKIE, sessionCookieOptions } from "./cookies";
import { isStaff, type Permission, can } from "./permissions";
import { invalidateSession, type SessionUser, validateSessionToken } from "./sessions";

/** The signed-in user for this request, or null. Cached per request. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const result = await validateSessionToken(token);
  return result?.user ?? null;
});

export async function requireUser(next?: string): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) {
    const target = (await headers()).get("x-request-path") ?? next;
    redirect(target && target.startsWith("/") ? `/login?next=${encodeURIComponent(target)}` : "/login");
  }
  return user;
}

/** A student who may use the learning app: consent satisfied and onboarding complete. */
export async function requireStudent(next?: string): Promise<SessionUser & { profile: NonNullable<SessionUser["profile"]> }> {
  const user = await requireUser(next);
  if (isStaff(user.role)) redirect("/admin");
  if (user.role !== "student" || !user.profile) redirect("/");
  const status = user.profile.guardianConsentStatus;
  if (status === "pending" || status === "revoked") redirect("/consent-pending");
  if (!user.profile.onboardingCompletedAt) redirect("/onboarding");
  return user as SessionUser & { profile: NonNullable<SessionUser["profile"]> };
}

export async function requirePermission(permission: Permission): Promise<SessionUser> {
  const user = await requireUser("/admin");
  if (!can(user, permission)) redirect("/");
  return user;
}

export async function setSessionCookie(token: string, expiresAt: Date) {
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions(expiresAt));
}

export async function clearSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await invalidateSession(token);
  store.delete(SESSION_COOKIE);
}

export async function requestMeta() {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return { ip: forwarded || h.get("x-real-ip") || "unknown", userAgent: h.get("user-agent") };
}
