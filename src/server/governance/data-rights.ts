import { eq, inArray } from "drizzle-orm";
import { verifyPassword } from "@/server/auth/password";
import { getDb } from "@/server/db";
import {
  learnerTopicMastery,
  learningEvents,
  lectureBookmarks,
  lectureProgress,
  lessonProgress,
  practiceAttempts,
  studentProfiles,
  studyPlanProgress,
  studyPlans,
  testAttempts,
  testResponses,
  tutoringMessages,
  tutoringSessions,
  uploads,
  users,
} from "@/server/db/schema";
import { AppError } from "@/server/platform/errors";
import { logger } from "@/server/platform/logger";
import { getStorage } from "@/server/platform/storage";
import { recordAudit } from "./audit";

/** Everything we hold about a student, in a portable JSON document (DPDP right to access). */
export async function exportUserData(userId: string) {
  const db = getDb();
  const [user] = await db
    .select({ id: users.id, email: users.email, name: users.name, role: users.role, createdAt: users.createdAt, lastLoginAt: users.lastLoginAt })
    .from(users)
    .where(eq(users.id, userId));
  const sessions = await db.select().from(tutoringSessions).where(eq(tutoringSessions.userId, userId));
  const attempts = await db.select().from(testAttempts).where(eq(testAttempts.userId, userId));
  return {
    exportedAt: new Date().toISOString(),
    account: user,
    profile: (await db.select().from(studentProfiles).where(eq(studentProfiles.userId, userId)))[0] ?? null,
    lessonProgress: await db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId)),
    lectureProgress: await db.select().from(lectureProgress).where(eq(lectureProgress.userId, userId)),
    lectureBookmarks: await db.select().from(lectureBookmarks).where(eq(lectureBookmarks.userId, userId)),
    studyPlan: (await db.select().from(studyPlans).where(eq(studyPlans.userId, userId)))[0] ?? null,
    studyPlanProgress: await db.select().from(studyPlanProgress).where(eq(studyPlanProgress.userId, userId)),
    practiceAttempts: await db.select().from(practiceAttempts).where(eq(practiceAttempts.userId, userId)),
    testAttempts: attempts,
    testResponses: attempts.length
      ? await db.select().from(testResponses).where(inArray(testResponses.attemptId, attempts.map((a) => a.id)))
      : [],
    topicMastery: await db.select().from(learnerTopicMastery).where(eq(learnerTopicMastery.userId, userId)),
    doubtSessions: sessions,
    doubtMessages: sessions.length
      ? (await db.select().from(tutoringMessages).where(inArray(tutoringMessages.sessionId, sessions.map((s) => s.id)))).map(
          ({ modelInput: _modelInput, ...m }) => m,
        )
      : [],
    learningEvents: await db.select().from(learningEvents).where(eq(learningEvents.userId, userId)),
    uploads: await db
      .select({ id: uploads.id, purpose: uploads.purpose, mimeType: uploads.mimeType, byteSize: uploads.byteSize, createdAt: uploads.createdAt })
      .from(uploads)
      .where(eq(uploads.userId, userId)),
  };
}

/** Permanently deletes the account and all personal data (DPDP right to erasure). */
export async function deleteAccount(userId: string, password: string) {
  const db = getDb();
  const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    throw new AppError("VALIDATION", "That password is incorrect.");
  }
  const files = await db.select({ key: uploads.storageKey }).from(uploads).where(eq(uploads.userId, userId));
  await db.transaction(async (tx) => {
    // Cascades remove profile, sessions, lesson and lecture progress, bookmarks, study plan, attempts, doubts, events and uploads.
    await tx.delete(users).where(eq(users.id, userId));
    await recordAudit(tx, {
      actorId: null,
      action: "account.deleted",
      entityType: "user",
      entityId: userId,
      summary: "Account and personal data deleted at the user's request",
    });
  });
  for (const f of files) {
    await getStorage()
      .delete(f.key)
      .catch((error) => logger.error("storage.delete_failed", { error }));
  }
}
