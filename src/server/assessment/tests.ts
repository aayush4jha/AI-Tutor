import { and, asc, count, desc, eq, inArray, isNull, or } from "drizzle-orm";
import type { ResponseInput } from "@/lib/content/question-schemas";
import { routes } from "@/lib/routes";
import { type Executor, getDb } from "@/server/db";
import {
  chapters,
  contentItems,
  type MarkingScheme,
  questions,
  type QuestionResponse,
  subjects,
  testAttempts,
  testQuestions,
  testResponses,
  tests,
  testSections,
  topics,
} from "@/server/db/schema";
import { recordEvent } from "@/server/learning/events";
import { recomputeTopicMastery } from "@/server/learning/mastery-store";
import { AppError, conflict, invalid, notFound } from "@/server/platform/errors";
import { answerKeyOf, formatAnswer, type LoadedQuestion, loadQuestionVersions } from "./questions";
import { evaluate, marksFor, normalizeResponse, type Outcome } from "./scoring";

/** Saves arriving this long after the deadline are still accepted (network latency). */
export const SAVE_GRACE_MS = 5_000;
const MAX_TIME_DELTA_MS = 10 * 60 * 1000;

type Attempt = typeof testAttempts.$inferSelect;

/** Published shared tests are open to every student; a plan test only to the student it was assembled for. */
function visibleTo(test: typeof tests.$inferSelect, userId: string) {
  return test.status === "published" && (test.ownerId === null || test.ownerId === userId);
}

export async function listPublishedTests(userId: string) {
  const db = getDb();
  const rows = await db
    .select({ test: tests, chapterName: chapters.name, subjectName: subjects.name })
    .from(tests)
    .leftJoin(chapters, eq(chapters.id, tests.chapterId))
    .leftJoin(subjects, eq(subjects.id, tests.subjectId))
    // Shared tests, plus the student's own plan tests (topic and monthly tests assembled for them).
    .where(and(eq(tests.status, "published"), or(isNull(tests.ownerId), eq(tests.ownerId, userId))))
    .orderBy(asc(tests.title));
  return Promise.all(
    rows.map(async (r) => {
      const [{ n }] = (await db.select({ n: count() }).from(testQuestions).where(eq(testQuestions.testId, r.test.id))) as [{ n: number }];
      const attempts = await db
        .select()
        .from(testAttempts)
        .where(and(eq(testAttempts.testId, r.test.id), eq(testAttempts.userId, userId)))
        .orderBy(desc(testAttempts.createdAt));
      return { ...r, questionCount: n, attempts };
    }),
  );
}

async function loadTestStructure(executor: Executor, testId: string) {
  const [test] = await executor.select().from(tests).where(eq(tests.id, testId)).limit(1);
  if (!test) throw notFound("Test");
  const sections = await executor.select().from(testSections).where(eq(testSections.testId, testId)).orderBy(asc(testSections.displayOrder));
  const items = await executor
    .select({ tq: testQuestions, topicId: questions.topicId, topicName: topics.name, topicSlug: topics.slug })
    .from(testQuestions)
    .innerJoin(questions, eq(questions.id, testQuestions.questionId))
    .innerJoin(topics, eq(topics.id, questions.topicId))
    .where(eq(testQuestions.testId, testId))
    .orderBy(asc(testQuestions.displayOrder));
  const versions = await loadQuestionVersions(executor, items.map((i) => i.tq.questionVersionId));
  return { test, sections, items, versions };
}

export async function getTestOverview(userId: string, testId: string) {
  const db = getDb();
  const { test, sections, items } = await loadTestStructure(db, testId);
  if (!visibleTo(test, userId)) throw notFound("Test");
  const attempts = await db
    .select()
    .from(testAttempts)
    .where(and(eq(testAttempts.testId, testId), eq(testAttempts.userId, userId)))
    .orderBy(desc(testAttempts.createdAt));
  const sectionSummaries = sections.map((s) => {
    const n = items.filter((i) => i.tq.sectionId === s.id).length;
    return { id: s.id, title: s.title, instructions: s.instructions, marking: s.marking, questionCount: n, maxMarks: n * s.marking.correct };
  });
  return {
    test,
    sections: sectionSummaries,
    questionCount: items.length,
    maxScore: sectionSummaries.reduce((sum, s) => sum + s.maxMarks, 0),
    attempts,
    attemptsRemaining: test.maxAttempts === null ? null : Math.max(0, test.maxAttempts - attempts.length),
  };
}

/** Starts a timed attempt, or returns the one already running. */
export async function startAttempt(userId: string, testId: string): Promise<Attempt> {
  const db = getDb();
  const existing = await db
    .select()
    .from(testAttempts)
    .where(and(eq(testAttempts.userId, userId), eq(testAttempts.testId, testId), eq(testAttempts.status, "in_progress")))
    .limit(1);
  if (existing[0]) {
    if (existing[0].deadlineAt.getTime() + SAVE_GRACE_MS > Date.now()) return existing[0];
    await db.transaction((tx) => finalizeAttempt(tx, existing[0]!, "auto_submitted"));
  }
  return db.transaction(async (tx) => {
    const { test, sections, items } = await loadTestStructure(tx, testId);
    if (!visibleTo(test, userId)) throw notFound("Test");
    if (items.length === 0) throw conflict("This test has no questions yet.");
    const previous = await tx.select({ n: count() }).from(testAttempts).where(and(eq(testAttempts.userId, userId), eq(testAttempts.testId, testId)));
    const attemptCount = previous[0]?.n ?? 0;
    if (test.maxAttempts !== null && attemptCount >= test.maxAttempts) throw conflict("You have used all attempts for this test.");
    const marking = new Map(sections.map((s) => [s.id, s.marking]));
    const maxScore = items.reduce((sum, i) => sum + (marking.get(i.tq.sectionId)?.correct ?? 0), 0);
    const now = new Date();
    const [attempt] = await tx
      .insert(testAttempts)
      .values({
        testId,
        userId,
        attemptNumber: attemptCount + 1,
        status: "in_progress",
        startedAt: now,
        deadlineAt: new Date(now.getTime() + test.durationMinutes * 60_000),
        maxScore,
      })
      .returning();
    await recordEvent(tx, { userId, type: "test_started", chapterId: test.chapterId, entityId: attempt!.id, payload: { testId } });
    return attempt!;
  });
}

async function ownedAttempt(executor: Executor, userId: string, attemptId: string): Promise<Attempt> {
  const [attempt] = await executor
    .select()
    .from(testAttempts)
    .where(and(eq(testAttempts.id, attemptId), eq(testAttempts.userId, userId)))
    .limit(1);
  // Same response for "doesn't exist" and "belongs to someone else".
  if (!attempt) throw notFound("Attempt");
  return attempt;
}

/** Exam view: question content without answer keys, plus saved responses and server time. */
export async function getAttemptForExam(userId: string, attemptId: string) {
  const db = getDb();
  let attempt = await ownedAttempt(db, userId, attemptId);
  if (attempt.status === "in_progress" && attempt.deadlineAt.getTime() + SAVE_GRACE_MS < Date.now()) {
    await db.transaction((tx) => finalizeAttempt(tx, attempt, "auto_submitted"));
    attempt = await ownedAttempt(db, userId, attemptId);
  }
  if (attempt.status !== "in_progress") return { finished: true as const, attemptId };

  const { test, sections, items, versions } = await loadTestStructure(db, attempt.testId);
  const saved = await db.select().from(testResponses).where(eq(testResponses.attemptId, attemptId));
  return {
    finished: false as const,
    attempt: { id: attempt.id, deadlineAt: attempt.deadlineAt.toISOString(), startedAt: attempt.startedAt.toISOString() },
    serverNow: new Date().toISOString(),
    test: { id: test.id, title: test.title },
    sections: sections.map((s) => ({ id: s.id, title: s.title, marking: s.marking })),
    questions: items.map((i, index) => {
      const q = versions.get(i.tq.questionVersionId)!;
      const r = saved.find((s) => s.testQuestionId === i.tq.id);
      return {
        id: i.tq.id,
        number: index + 1,
        sectionId: i.tq.sectionId,
        type: q.version.type,
        stem: q.version.stem,
        unit: q.version.answerUnit,
        options: q.options.map((o) => ({ label: o.label, body: o.body })),
        response: r?.response ?? null,
        markedForReview: r?.markedForReview ?? false,
        visited: r?.visited ?? false,
        timeSpentMs: r?.timeSpentMs ?? 0,
      };
    }),
  };
}

export async function saveResponse(
  userId: string,
  attemptId: string,
  input: { testQuestionId: string; response: ResponseInput | null; markedForReview: boolean; timeDeltaMs: number },
) {
  const db = getDb();
  return db.transaction(async (tx) => {
    const attempt = await ownedAttempt(tx, userId, attemptId);
    if (attempt.status !== "in_progress") throw conflict("This test has already been submitted.");
    if (Date.now() > attempt.deadlineAt.getTime() + SAVE_GRACE_MS) {
      await finalizeAttempt(tx, attempt, "auto_submitted");
      throw new AppError("CONFLICT", "Time is up — your test was submitted automatically.", { finished: true });
    }
    const [tq] = await tx
      .select()
      .from(testQuestions)
      .where(and(eq(testQuestions.id, input.testQuestionId), eq(testQuestions.testId, attempt.testId)))
      .limit(1);
    if (!tq) throw invalid("That question is not part of this test.");
    const loaded = (await loadQuestionVersions(tx, [tq.questionVersionId])).get(tq.questionVersionId)!;
    const response: QuestionResponse | null = input.response ? normalizeResponse(input.response, loaded.version.type) : null;
    const delta = Math.max(0, Math.min(Math.round(input.timeDeltaMs), MAX_TIME_DELTA_MS));
    const [existing] = await tx
      .select()
      .from(testResponses)
      .where(and(eq(testResponses.attemptId, attemptId), eq(testResponses.testQuestionId, tq.id)))
      .limit(1);
    const values = { response, markedForReview: input.markedForReview, visited: true, lastSavedAt: new Date() };
    if (existing) {
      await tx
        .update(testResponses)
        .set({ ...values, timeSpentMs: existing.timeSpentMs + delta })
        .where(and(eq(testResponses.attemptId, attemptId), eq(testResponses.testQuestionId, tq.id)));
    } else {
      await tx.insert(testResponses).values({ attemptId, testQuestionId: tq.id, ...values, timeSpentMs: delta });
    }
    return { savedAt: values.lastSavedAt.toISOString() };
  });
}

export async function submitAttempt(userId: string, attemptId: string) {
  const db = getDb();
  return db.transaction(async (tx) => {
    const attempt = await ownedAttempt(tx, userId, attemptId);
    if (attempt.status !== "in_progress") return attempt; // idempotent
    const late = Date.now() > attempt.deadlineAt.getTime() + SAVE_GRACE_MS;
    return finalizeAttempt(tx, attempt, late ? "auto_submitted" : "submitted");
  });
}

/** Scores every question against its pinned version and the section's marking scheme. */
export async function finalizeAttempt(tx: Executor, attempt: Attempt, status: "submitted" | "auto_submitted") {
  // Lock the row so concurrent submit/auto-submit can't double-score.
  const [locked] = await tx.select().from(testAttempts).where(eq(testAttempts.id, attempt.id)).for("update");
  if (!locked || locked.status !== "in_progress") return locked ?? attempt;

  const { test, sections, items, versions } = await loadTestStructure(tx, attempt.testId);
  const marking = new Map(sections.map((s) => [s.id, s.marking]));
  const saved = await tx.select().from(testResponses).where(eq(testResponses.attemptId, attempt.id));
  const counts: Record<Outcome, number> = { correct: 0, partially_correct: 0, incorrect: 0, unattempted: 0 };
  let score = 0;
  const topicIds = new Set<string>();

  for (const item of items) {
    const loaded = versions.get(item.tq.questionVersionId)!;
    const response = saved.find((s) => s.testQuestionId === item.tq.id);
    const { outcome, marks } = marksFor(evaluate(answerKeyOf(loaded), response?.response ?? null), marking.get(item.tq.sectionId)!);
    counts[outcome] += 1;
    score += marks;
    topicIds.add(item.topicId);
    if (response) {
      await tx
        .update(testResponses)
        .set({ outcome, marksAwarded: marks })
        .where(and(eq(testResponses.attemptId, attempt.id), eq(testResponses.testQuestionId, item.tq.id)));
    } else {
      await tx.insert(testResponses).values({ attemptId: attempt.id, testQuestionId: item.tq.id, outcome, marksAwarded: marks });
    }
  }

  const submittedAt = new Date(Math.min(Date.now(), attempt.deadlineAt.getTime() + SAVE_GRACE_MS));
  const [finished] = await tx
    .update(testAttempts)
    .set({
      status,
      submittedAt,
      score,
      correctCount: counts.correct,
      partialCount: counts.partially_correct,
      incorrectCount: counts.incorrect,
      unattemptedCount: counts.unattempted,
    })
    .where(eq(testAttempts.id, attempt.id))
    .returning();
  for (const topicId of topicIds) await recomputeTopicMastery(tx, attempt.userId, topicId);
  await recordEvent(tx, {
    userId: attempt.userId,
    type: "test_submitted",
    chapterId: test.chapterId,
    entityId: attempt.id,
    payload: { testId: test.id, score, maxScore: attempt.maxScore, auto: status === "auto_submitted" },
  });
  return finished!;
}

export type MistakeCategory = "on_track" | "slow_correct" | "partial" | "rushed_error" | "concept_or_method" | "unattempted";

export const MISTAKE_CATEGORY_LABEL: Record<MistakeCategory, string> = {
  on_track: "Correct, on pace",
  slow_correct: "Correct but slow",
  partial: "Partially correct",
  rushed_error: "Likely rushed or careless",
  concept_or_method: "Likely concept or method gap",
  unattempted: "Not attempted",
};

/**
 * Heuristic categories, presented to students as "likely" causes. Thresholds relative to the question's
 * expected solving time.
 */
export function categorize(outcome: Outcome, timeSpentMs: number, estimatedSeconds: number): MistakeCategory {
  const ratio = timeSpentMs / (estimatedSeconds * 1000);
  if (outcome === "unattempted") return "unattempted";
  if (outcome === "partially_correct") return "partial";
  if (outcome === "correct") return ratio > 1.5 ? "slow_correct" : "on_track";
  return ratio < 0.35 ? "rushed_error" : "concept_or_method";
}

function describeResponse(q: LoadedQuestion, response: QuestionResponse | null | undefined): string | null {
  if (!response) return null;
  if (response.kind === "option") return response.label;
  if (response.kind === "options") return response.labels.join(", ");
  return `${response.raw}${q.version.answerUnit ? ` ${q.version.answerUnit}` : ""}`;
}

export async function getAttemptAnalysis(userId: string, attemptId: string) {
  const db = getDb();
  const attempt = await ownedAttempt(db, userId, attemptId);
  if (attempt.status === "in_progress") {
    if (attempt.deadlineAt.getTime() + SAVE_GRACE_MS < Date.now()) {
      await db.transaction((tx) => finalizeAttempt(tx, attempt, "auto_submitted"));
      return getAttemptAnalysis(userId, attemptId);
    }
    throw conflict("This test is still in progress.");
  }
  const { test, sections, items, versions } = await loadTestStructure(db, attempt.testId);
  const responses = await db.select().from(testResponses).where(eq(testResponses.attemptId, attemptId));
  const [chapterRow] = test.chapterId
    ? await db
        .select({ slug: chapters.slug, subjectSlug: subjects.slug, name: chapters.name })
        .from(chapters)
        .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
        .where(eq(chapters.id, test.chapterId))
    : [];

  const questionRows = items.map((item, index) => {
    const q = versions.get(item.tq.questionVersionId)!;
    const r = responses.find((x) => x.testQuestionId === item.tq.id);
    const outcome = (r?.outcome ?? "unattempted") as Outcome;
    const timeSpentMs = r?.timeSpentMs ?? 0;
    return {
      number: index + 1,
      questionId: item.tq.questionId,
      sectionId: item.tq.sectionId,
      topicId: item.topicId,
      topicName: item.topicName,
      topicSlug: item.topicSlug,
      type: q.version.type,
      difficulty: q.version.difficulty,
      estimatedSeconds: q.version.estimatedSeconds,
      stem: q.version.stem,
      options: q.options,
      solutions: q.solutions,
      commonMistakes: q.version.commonMistakes,
      yourAnswer: describeResponse(q, r?.response),
      correctAnswer: formatAnswer(q),
      outcome,
      marks: r?.marksAwarded ?? 0,
      timeSpentMs,
      category: categorize(outcome, timeSpentMs, q.version.estimatedSeconds),
    };
  });

  const sectionRows = sections.map((s) => {
    const rows = questionRows.filter((q) => q.sectionId === s.id);
    return {
      id: s.id,
      title: s.title,
      marking: s.marking as MarkingScheme,
      score: rows.reduce((sum, q) => sum + q.marks, 0),
      maxScore: rows.length * s.marking.correct,
      correct: rows.filter((q) => q.outcome === "correct").length,
      attempted: rows.filter((q) => q.outcome !== "unattempted").length,
      total: rows.length,
    };
  });

  const topicMap = new Map<string, { topicId: string; name: string; slug: string; total: number; attempted: number; correct: number; marks: number; maxMarks: number }>();
  for (const q of questionRows) {
    const entry = topicMap.get(q.topicId) ?? { topicId: q.topicId, name: q.topicName, slug: q.topicSlug, total: 0, attempted: 0, correct: 0, marks: 0, maxMarks: 0 };
    entry.total += 1;
    if (q.outcome !== "unattempted") entry.attempted += 1;
    if (q.outcome === "correct") entry.correct += 1;
    entry.marks += q.marks;
    entry.maxMarks += sections.find((s) => s.id === q.sectionId)!.marking.correct;
    topicMap.set(q.topicId, entry);
  }
  const topicRows = [...topicMap.values()].map((t) => {
    const href = chapterRow ? routes.topic(chapterRow.subjectSlug, chapterRow.slug, t.slug) : null;
    return { ...t, accuracy: t.attempted ? t.correct / t.attempted : null, lessonHref: href, practiceHref: href ? `${href}/practice` : null };
  });

  const remediation = topicRows
    .filter((t) => t.correct < t.total)
    .sort((a, b) => a.marks / a.maxMarks - b.marks / b.maxMarks)
    .slice(0, 3)
    .map((t) => ({
      ...t,
      reason:
        t.attempted === 0
          ? `You skipped all ${t.total} question${t.total > 1 ? "s" : ""} on this topic.`
          : `${t.correct} of ${t.total} correct (${t.marks} of ${t.maxMarks} marks).`,
    }));

  const categories = questionRows.reduce(
    (acc, q) => ({ ...acc, [q.category]: (acc[q.category] ?? 0) + 1 }),
    {} as Partial<Record<MistakeCategory, number>>,
  );

  const previous = await db
    .select({ id: testAttempts.id, score: testAttempts.score, attemptNumber: testAttempts.attemptNumber })
    .from(testAttempts)
    .where(and(eq(testAttempts.userId, userId), eq(testAttempts.testId, test.id), inArray(testAttempts.status, ["submitted", "auto_submitted"])))
    .orderBy(asc(testAttempts.attemptNumber));
  const prior = previous.filter((p) => p.attemptNumber < attempt.attemptNumber).at(-1) ?? null;

  const attempted = questionRows.filter((q) => q.outcome !== "unattempted").length;
  const totalTimeMs = questionRows.reduce((sum, q) => sum + q.timeSpentMs, 0);
  return {
    attempt,
    test,
    chapter: chapterRow ?? null,
    summary: {
      score: attempt.score ?? 0,
      maxScore: attempt.maxScore,
      correct: attempt.correctCount ?? 0,
      partial: attempt.partialCount ?? 0,
      incorrect: attempt.incorrectCount ?? 0,
      unattempted: attempt.unattemptedCount ?? 0,
      attempted,
      accuracy: attempted ? (attempt.correctCount ?? 0) / attempted : null,
      totalTimeMs,
      durationMs: (attempt.submittedAt ?? new Date()).getTime() - attempt.startedAt.getTime(),
      negativeMarks: questionRows.filter((q) => q.marks < 0).reduce((sum, q) => sum + q.marks, 0),
    },
    sections: sectionRows,
    topics: topicRows,
    questions: questionRows,
    categories,
    remediation,
    previousAttempt: prior ? { id: prior.id, score: prior.score ?? 0, attemptNumber: prior.attemptNumber } : null,
  };
}

/** Lesson item ids for the chapter test's topics (used to link remediation). */
export async function lessonItemsForTopics(topicIds: string[]) {
  if (topicIds.length === 0) return [];
  return getDb()
    .select({ id: contentItems.id, topicId: contentItems.topicId })
    .from(contentItems)
    .where(and(inArray(contentItems.topicId, topicIds), eq(contentItems.kind, "lesson")));
}
