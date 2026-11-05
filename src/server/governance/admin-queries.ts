import { count, desc, eq, gte, isNotNull, sql } from "drizzle-orm";
import { getDb } from "@/server/db";
import {
  aiUsageEvents,
  auditLogs,
  contentVersions,
  questionVersions,
  tutoringMessages,
  tutoringSessions,
  users,
} from "@/server/db/schema";

export const AUDIT_PAGE_SIZE = 50;

export async function listAuditLogs(page = 1) {
  const db = getDb();
  const rows = await db
    .select({ log: auditLogs, actorName: users.name, actorEmail: users.email })
    .from(auditLogs)
    .leftJoin(users, eq(users.id, auditLogs.actorId))
    .orderBy(desc(auditLogs.createdAt))
    .limit(AUDIT_PAGE_SIZE)
    .offset((Math.max(1, page) - 1) * AUDIT_PAGE_SIZE);
  const [total] = await db.select({ n: count() }).from(auditLogs);
  return { rows, total: total?.n ?? 0, page, pageCount: Math.max(1, Math.ceil((total?.n ?? 0) / AUDIT_PAGE_SIZE)) };
}

export async function listFlaggedAnswers() {
  const db = getDb();
  const flagged = await db
    .select({ message: tutoringMessages, sessionTitle: tutoringSessions.title })
    .from(tutoringMessages)
    .innerJoin(tutoringSessions, eq(tutoringSessions.id, tutoringMessages.sessionId))
    .where(isNotNull(tutoringMessages.flaggedAt))
    .orderBy(desc(tutoringMessages.flaggedAt))
    .limit(100);
  // Show the question that prompted each flagged answer. Student identity is deliberately not shown.
  return Promise.all(
    flagged.map(async (f) => {
      const [question] = await db
        .select({ content: tutoringMessages.content })
        .from(tutoringMessages)
        .where(sql`${tutoringMessages.sessionId} = ${f.message.sessionId} and ${tutoringMessages.role} = 'user' and ${tutoringMessages.createdAt} < ${f.message.createdAt}`)
        .orderBy(desc(tutoringMessages.createdAt))
        .limit(1);
      return { ...f, question: question?.content ?? "" };
    }),
  );
}

export async function getAdminOverview() {
  const db = getDb();
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [contentByStatus, questionsByStatus, students, flagged, usage] = await Promise.all([
    db.select({ status: contentVersions.status, n: count() }).from(contentVersions).groupBy(contentVersions.status),
    db.select({ status: questionVersions.status, n: count() }).from(questionVersions).groupBy(questionVersions.status),
    db.select({ n: count() }).from(users).where(eq(users.role, "student")),
    db.select({ n: count() }).from(tutoringMessages).where(isNotNull(tutoringMessages.flaggedAt)),
    db
      .select({
        calls: count(),
        inputTokens: sql<number>`coalesce(sum(${aiUsageEvents.inputTokens}), 0)::int`,
        outputTokens: sql<number>`coalesce(sum(${aiUsageEvents.outputTokens}), 0)::int`,
        cost: sql<string>`coalesce(sum(${aiUsageEvents.estimatedCostUsd}), 0)`,
        errors: sql<number>`count(*) filter (where ${aiUsageEvents.outcome} like 'error%')::int`,
      })
      .from(aiUsageEvents)
      .where(gte(aiUsageEvents.createdAt, since)),
  ]);
  const toMap = (rows: { status: string; n: number }[]) => Object.fromEntries(rows.map((r) => [r.status, r.n]));
  return {
    content: toMap(contentByStatus),
    questions: toMap(questionsByStatus),
    students: students[0]?.n ?? 0,
    flaggedAnswers: flagged[0]?.n ?? 0,
    aiUsage7d: { calls: usage[0]?.calls ?? 0, inputTokens: usage[0]?.inputTokens ?? 0, outputTokens: usage[0]?.outputTokens ?? 0, costUsd: Number(usage[0]?.cost ?? 0), errors: usage[0]?.errors ?? 0 },
  };
}
