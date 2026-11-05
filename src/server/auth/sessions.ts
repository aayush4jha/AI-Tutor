import { eq } from "drizzle-orm";
import { getDb } from "@/server/db";
import { sessions, studentProfiles, users } from "@/server/db/schema";
import { generateToken, hashToken } from "./tokens";
import type { Role } from "./permissions";

export const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const RENEW_THRESHOLD_MS = 15 * 24 * 60 * 60 * 1000;

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  role: Role;
  profile: typeof studentProfiles.$inferSelect | null;
};

export async function createSession(userId: string, userAgent?: string | null) {
  const token = generateToken();
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await getDb()
    .insert(sessions)
    .values({ id: hashToken(token), userId, expiresAt, userAgent: userAgent?.slice(0, 300) ?? null });
  return { token, expiresAt };
}

/** Returns the session's user, renewing the expiry when it is past half its lifetime. */
export async function validateSessionToken(token: string): Promise<{ user: SessionUser; expiresAt: Date } | null> {
  const db = getDb();
  const sessionId = hashToken(token);
  const [row] = await db
    .select({ session: sessions, user: users, profile: studentProfiles })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .leftJoin(studentProfiles, eq(studentProfiles.userId, users.id))
    .where(eq(sessions.id, sessionId))
    .limit(1);
  if (!row) return null;

  const now = Date.now();
  if (row.session.expiresAt.getTime() <= now || row.user.disabledAt) {
    await db.delete(sessions).where(eq(sessions.id, sessionId));
    return null;
  }
  let expiresAt = row.session.expiresAt;
  if (expiresAt.getTime() - now < RENEW_THRESHOLD_MS) {
    expiresAt = new Date(now + SESSION_TTL_MS);
    await db.update(sessions).set({ expiresAt }).where(eq(sessions.id, sessionId));
  }
  const { id, email, name, role } = row.user;
  return { user: { id, email, name, role, profile: row.profile }, expiresAt };
}

export async function invalidateSession(token: string) {
  await getDb().delete(sessions).where(eq(sessions.id, hashToken(token)));
}

export async function invalidateUserSessions(userId: string) {
  await getDb().delete(sessions).where(eq(sessions.userId, userId));
}
