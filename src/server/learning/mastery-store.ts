import { and, eq, ne, sql } from "drizzle-orm";
import type { Executor } from "@/server/db";
import {
  learnerTopicMastery,
  practiceAttempts,
  questions,
  questionVersions,
  testAttempts,
  testQuestions,
  testResponses,
} from "@/server/db/schema";
import { computeMastery, type Evidence } from "./mastery";

/** Rebuilds a student's mastery for one topic from the underlying graded answers (the source of truth). */
export async function recomputeTopicMastery(tx: Executor, userId: string, topicId: string) {
  const practice = await tx
    .select({
      outcome: practiceAttempts.outcome,
      difficulty: questionVersions.difficulty,
      hintsUsed: practiceAttempts.hintsUsed,
      at: practiceAttempts.createdAt,
    })
    .from(practiceAttempts)
    .innerJoin(questionVersions, eq(questionVersions.id, practiceAttempts.questionVersionId))
    .where(and(eq(practiceAttempts.userId, userId), eq(practiceAttempts.topicId, topicId)))
    .orderBy(sql`${practiceAttempts.createdAt} desc`)
    .limit(40);

  const test = await tx
    .select({ outcome: testResponses.outcome, difficulty: questionVersions.difficulty, at: testAttempts.submittedAt })
    .from(testResponses)
    .innerJoin(testAttempts, eq(testAttempts.id, testResponses.attemptId))
    .innerJoin(testQuestions, eq(testQuestions.id, testResponses.testQuestionId))
    .innerJoin(questionVersions, eq(questionVersions.id, testQuestions.questionVersionId))
    .innerJoin(questions, eq(questions.id, testQuestions.questionId))
    .where(
      and(
        eq(testAttempts.userId, userId),
        ne(testAttempts.status, "in_progress"),
        eq(questions.topicId, topicId),
        ne(testResponses.outcome, "unattempted"),
      ),
    )
    .orderBy(sql`${testAttempts.submittedAt} desc`)
    .limit(40);

  const evidence: Evidence[] = [
    ...practice.map((p) => ({
      outcome: p.outcome as Evidence["outcome"],
      difficulty: p.difficulty,
      source: "practice" as const,
      hintsUsed: p.hintsUsed,
      at: p.at,
    })),
    ...test
      .filter((t) => t.outcome && t.at)
      .map((t) => ({ outcome: t.outcome as Evidence["outcome"], difficulty: t.difficulty, source: "test" as const, hintsUsed: 0, at: t.at! })),
  ];
  const m = computeMastery(evidence);
  const values = {
    level: m.level,
    estimate: m.estimate,
    intervalLow: m.intervalLow,
    intervalHigh: m.intervalHigh,
    evidenceCount: m.evidenceCount,
    correctCount: m.correctCount,
    lastEvidenceAt: m.lastEvidenceAt,
  };
  await tx
    .insert(learnerTopicMastery)
    .values({ userId, topicId, ...values })
    .onConflictDoUpdate({ target: [learnerTopicMastery.userId, learnerTopicMastery.topicId], set: values });
  return m;
}
