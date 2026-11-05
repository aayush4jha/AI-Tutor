import { and, eq, gt } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/server/db";
import { guardianConsentRequests, studentProfiles, users } from "@/server/db/schema";
import { recordAudit } from "@/server/governance/audit";
import { env } from "@/server/platform/env";
import { AppError, conflict, invalid } from "@/server/platform/errors";
import { getMailer } from "@/server/platform/mailer";
import { rateLimiter } from "@/server/platform/rate-limit";
import { getDummyHash, hashPassword, verifyPassword } from "./password";
import { createSession } from "./sessions";
import { generateToken, hashToken } from "./tokens";

const CONSENT_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email({ message: "Enter a valid email address." }))
  .pipe(z.string().max(254));

export const passwordSchema = z
  .string()
  .min(10, "Use at least 10 characters.")
  .max(200, "Use at most 200 characters.");

export const signUpSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: emailSchema,
  password: passwordSchema,
  dateOfBirth: z.iso.date({ message: "Enter your date of birth." }),
  guardianEmail: z.union([emailSchema, z.literal("")]).optional(),
});

export type SignUpInput = z.input<typeof signUpSchema>;

export function ageOn(dateOfBirth: string, today = new Date()): number {
  const [y, m, d] = dateOfBirth.split("-").map(Number) as [number, number, number];
  let age = today.getUTCFullYear() - y;
  const beforeBirthday = today.getUTCMonth() + 1 < m || (today.getUTCMonth() + 1 === m && today.getUTCDate() < d);
  if (beforeBirthday) age -= 1;
  return age;
}

export async function signUp(raw: SignUpInput, meta: { ip: string; userAgent?: string | null }) {
  rateLimiter.consume(`signup:${meta.ip}`, 10, 60 * 60 * 1000);
  const input = signUpSchema.parse(raw);
  const age = ageOn(input.dateOfBirth);
  if (age < 13 || age > 100) throw invalid("You must be at least 13 years old to use this service.");

  const requireConsent = age < 18 && env().REQUIRE_GUARDIAN_CONSENT_FOR_MINORS;
  const guardianEmail = input.guardianEmail || null;
  if (requireConsent) {
    if (!guardianEmail) throw invalid("Students under 18 need a parent or guardian's email address.");
    if (guardianEmail === input.email) throw invalid("Use your parent or guardian's email, not your own.");
  }

  const db = getDb();
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, input.email)).limit(1);
  if (existing) {
    throw conflict("We couldn't create an account with these details. If you already have an account, sign in instead.");
  }

  const passwordHash = await hashPassword(input.password);
  const user = await db.transaction(async (tx) => {
    const [created] = await tx
      .insert(users)
      .values({ email: input.email, name: input.name, passwordHash, role: "student" })
      .returning({ id: users.id, name: users.name });
    if (!created) throw new Error("user insert returned no row");
    await tx.insert(studentProfiles).values({
      userId: created.id,
      dateOfBirth: input.dateOfBirth,
      guardianEmail: requireConsent ? guardianEmail : null,
      guardianConsentStatus: requireConsent ? "pending" : "not_required",
    });
    await recordAudit(tx, {
      actorId: created.id,
      action: "account.created",
      entityType: "user",
      entityId: created.id,
      summary: requireConsent ? "Student account created (guardian consent pending)" : "Student account created",
    });
    return created;
  });

  if (requireConsent && guardianEmail) await issueGuardianConsent(user.id, user.name, guardianEmail);
  const session = await createSession(user.id, meta.userAgent);
  return { userId: user.id, session, consentRequired: requireConsent };
}

export async function signIn(
  raw: { email: string; password: string },
  meta: { ip: string; userAgent?: string | null },
) {
  const parsed = z.object({ email: emailSchema, password: z.string().min(1).max(200) }).safeParse(raw);
  const genericFailure = new AppError("UNAUTHENTICATED", "Incorrect email or password.");
  if (!parsed.success) throw genericFailure;
  const { email, password } = parsed.data;

  rateLimiter.consume(`signin:ip:${meta.ip}`, 50, 15 * 60 * 1000);
  rateLimiter.consume(`signin:${meta.ip}:${email}`, 10, 15 * 60 * 1000);

  const db = getDb();
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (!user) {
    await verifyPassword(password, await getDummyHash()); // equalise timing
    throw genericFailure;
  }
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok || user.disabledAt) throw genericFailure;

  rateLimiter.reset(`signin:${meta.ip}:${email}`);
  await db.update(users).set({ lastLoginAt: new Date() }).where(eq(users.id, user.id));
  const session = await createSession(user.id, meta.userAgent);
  return { userId: user.id, role: user.role, session };
}

async function issueGuardianConsent(studentUserId: string, studentName: string, guardianEmail: string) {
  const token = generateToken();
  const db = getDb();
  // Any earlier pending link stops working once a new one is issued.
  await db
    .update(guardianConsentRequests)
    .set({ expiresAt: new Date() })
    .where(and(eq(guardianConsentRequests.studentUserId, studentUserId), eq(guardianConsentRequests.status, "pending")));
  await db.insert(guardianConsentRequests).values({
    studentUserId,
    guardianEmail,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + CONSENT_TTL_MS),
  });
  const link = `${env().APP_URL}/consent/${token}`;
  await getMailer().send({
    to: guardianEmail,
    subject: `${env().APP_NAME}: please review ${studentName}'s account`,
    text: [
      `${studentName} has signed up for ${env().APP_NAME}, an online JEE preparation platform.`,
      "Because they are under 18, we need a parent or guardian's consent before they can start.",
      "",
      `Review what we collect and approve or decline here (link valid for 7 days):`,
      link,
      "",
      "If you don't recognise this request, you can ignore this email.",
    ].join("\n"),
  });
  return link;
}

export async function resendGuardianConsent(studentUserId: string) {
  rateLimiter.consume(`consent-resend:${studentUserId}`, 3, 60 * 60 * 1000);
  const db = getDb();
  const [row] = await db
    .select({ name: users.name, guardianEmail: studentProfiles.guardianEmail, status: studentProfiles.guardianConsentStatus })
    .from(users)
    .innerJoin(studentProfiles, eq(studentProfiles.userId, users.id))
    .where(eq(users.id, studentUserId))
    .limit(1);
  if (!row?.guardianEmail || row.status !== "pending") throw invalid("There is no pending consent request.");
  return issueGuardianConsent(studentUserId, row.name, row.guardianEmail);
}

/** Development helper: the newest pending consent link for a student (never exposed in production). */
export async function getDevConsentLink(studentUserId: string): Promise<string | null> {
  if (process.env.NODE_ENV === "production" || !env().DEMO_MODE) return null;
  // Tokens are stored hashed, so issue a fresh link for the developer instead of recovering the old one.
  return resendGuardianConsent(studentUserId);
}

export async function getConsentRequest(token: string) {
  const db = getDb();
  const [row] = await db
    .select({ request: guardianConsentRequests, studentName: users.name })
    .from(guardianConsentRequests)
    .innerJoin(users, eq(users.id, guardianConsentRequests.studentUserId))
    .where(and(eq(guardianConsentRequests.tokenHash, hashToken(token)), gt(guardianConsentRequests.expiresAt, new Date())))
    .limit(1);
  if (!row || row.request.status !== "pending") return null;
  return { studentFirstName: row.studentName.split(" ")[0] ?? row.studentName, guardianEmail: row.request.guardianEmail };
}

export async function respondToConsent(token: string, decision: "grant" | "decline") {
  const db = getDb();
  return db.transaction(async (tx) => {
    const [request] = await tx
      .select()
      .from(guardianConsentRequests)
      .where(and(eq(guardianConsentRequests.tokenHash, hashToken(token)), gt(guardianConsentRequests.expiresAt, new Date())))
      .limit(1);
    if (!request || request.status !== "pending") throw invalid("This link has expired or was already used.");
    const status = decision === "grant" ? "granted" : "revoked";
    const now = new Date();
    await tx.update(guardianConsentRequests).set({ status, respondedAt: now }).where(eq(guardianConsentRequests.id, request.id));
    await tx
      .update(studentProfiles)
      .set({ guardianConsentStatus: status, guardianConsentAt: now })
      .where(eq(studentProfiles.userId, request.studentUserId));
    await recordAudit(tx, {
      actorId: null,
      action: decision === "grant" ? "guardian_consent.granted" : "guardian_consent.declined",
      entityType: "user",
      entityId: request.studentUserId,
      summary: `Guardian ${decision === "grant" ? "granted" : "declined"} consent`,
    });
    return status;
  });
}
