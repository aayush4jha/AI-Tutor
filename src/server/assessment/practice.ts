import { and, asc, eq, inArray, isNotNull, sql } from "drizzle-orm";
import type { ResponseInput } from "@/lib/content/question-schemas";
import { getDb } from "@/server/db";
import { practiceAttempts, questions, topics } from "@/server/db/schema";
import { recordEvent } from "@/server/learning/events";
import { recomputeTopicMastery } from "@/server/learning/mastery-store";
import { invalid, notFound } from "@/server/platform/errors";
import { answerKeyOf, formatAnswer, loadQuestionVersions } from "./questions";
import { evaluate, normalizeResponse } from "./scoring";

export type PracticeListItem = {
  questionId: string;
  number: number;
  difficulty: number;
  type: string;
  attempts: number;
  lastOutcome: "correct" | "partially_correct" | "incorrect" | null;
};

/** Published practice questions for a topic, with this student's history. */
export async function listPracticeQuestions(userId: string, topicId: string): Promise<PracticeListItem[]> {
  const db = getDb();
  const rows = await db
    .select({ id: questions.id, versionId: questions.publishedVersionId, key: questions.key })
    .from(questions)
    .where(and(eq(questions.topicId, topicId), eq(questions.usage, "practice"), isNotNull(questions.publishedVersionId)))
    .orderBy(asc(questions.key));
  const versions = await loadQuestionVersions(db, rows.map((r) => r.versionId!));
  const history = rows.length
    ? await db
        .select({ questionId: practiceAttempts.questionId, outcome: practiceAttempts.outcome, createdAt: practiceAttempts.createdAt })
        .from(practiceAttempts)
        .where(and(eq(practiceAttempts.userId, userId), inArray(practiceAttempts.questionId, rows.map((r) => r.id))))
        .orderBy(sql`${practiceAttempts.createdAt} desc`)
    : [];
  return rows
    .map((r) => {
      const v = versions.get(r.versionId!)!.version;
      const mine = history.filter((h) => h.questionId === r.id);
      return {
        questionId: r.id,
        number: 0,
        difficulty: v.difficulty,
        type: v.type,
        attempts: mine.length,
        lastOutcome: (mine[0]?.outcome as PracticeListItem["lastOutcome"]) ?? null,
      };
    })
    .sort((a, b) => a.difficulty - b.difficulty)
    .map((q, i) => ({ ...q, number: i + 1 }));
}

/**
 * Order in which to offer questions: never-attempted first (easiest first), then ones answered wrongly,
 * then everything else. Deterministic and explainable.
 */
export function nextPracticeQuestion(list: PracticeListItem[], afterQuestionId?: string): PracticeListItem | null {
  const rank = (q: PracticeListItem) => (q.attempts === 0 ? 0 : q.lastOutcome === "correct" ? 2 : 1);
  const candidates = list.filter((q) => q.questionId !== afterQuestionId).sort((a, b) => rank(a) - rank(b) || a.number - b.number);
  const best = candidates[0];
  return best && rank(best) < 2 ? best : null;
}

async function loadPracticeQuestion(topicId: string, questionId: string) {
  const db = getDb();
  const [q] = await db
    .select()
    .from(questions)
    .where(and(eq(questions.id, questionId), eq(questions.topicId, topicId), eq(questions.usage, "practice"), isNotNull(questions.publishedVersionId)))
    .limit(1);
  if (!q) throw notFound("Question");
  const loaded = (await loadQuestionVersions(db, [q.publishedVersionId!])).get(q.publishedVersionId!)!;
  return { question: q, loaded };
}

/** What the browser may see before answering: no answer key, no solution, hints only on request. */
export async function getPracticeQuestion(topicId: string, questionId: string) {
  const { question, loaded } = await loadPracticeQuestion(topicId, questionId);
  const v = loaded.version;
  return {
    questionId: question.id,
    versionId: v.id,
    type: v.type,
    stem: v.stem,
    difficulty: v.difficulty,
    estimatedSeconds: v.estimatedSeconds,
    exams: v.exams,
    unit: v.answerUnit,
    options: loaded.options.map((o) => ({ label: o.label, body: o.body })),
    hintCount: v.hints.length,
  };
}

export async function revealHint(userId: string, topicId: string, questionId: string, index: number) {
  const { question, loaded } = await loadPracticeQuestion(topicId, questionId);
  const hint = loaded.version.hints[index];
  if (hint === undefined) throw invalid("No more hints for this question.");
  const [topic] = await getDb().select({ chapterId: topics.chapterId }).from(topics).where(eq(topics.id, topicId));
  await recordEvent(getDb(), {
    userId,
    type: "practice_hint_revealed",
    chapterId: topic?.chapterId,
    topicId,
    entityId: question.id,
    payload: { index },
  });
  return { index, hint, remaining: loaded.version.hints.length - index - 1 };
}

export async function submitPracticeAnswer(
  userId: string,
  args: { topicId: string; questionId: string; response: ResponseInput; timeSpentMs: number; hintsUsed: number },
) {
  const { question, loaded } = await loadPracticeQuestion(args.topicId, args.questionId);
  const v = loaded.version;
  const response = normalizeResponse(args.response, v.type);
  const evaluation = evaluate(answerKeyOf(loaded), response);
  if (evaluation.outcome === "unattempted") throw invalid("Choose an answer first.");
  const timeSpentMs = Math.max(0, Math.min(Math.round(args.timeSpentMs), 60 * 60 * 1000));
  const hintsUsed = Math.max(0, Math.min(Math.round(args.hintsUsed), v.hints.length));

  const db = getDb();
  const mastery = await db.transaction(async (tx) => {
    const [topic] = await tx.select({ chapterId: topics.chapterId }).from(topics).where(eq(topics.id, args.topicId));
    await tx.insert(practiceAttempts).values({
      userId,
      questionId: question.id,
      questionVersionId: v.id,
      topicId: args.topicId,
      response,
      outcome: evaluation.outcome as "correct" | "partially_correct" | "incorrect",
      timeSpentMs,
      hintsUsed,
    });
    await recordEvent(tx, {
      userId,
      type: "practice_answered",
      chapterId: topic?.chapterId,
      topicId: args.topicId,
      entityId: question.id,
      payload: { outcome: evaluation.outcome, difficulty: v.difficulty, hintsUsed, timeSpentMs },
    });
    return recomputeTopicMastery(tx, userId, args.topicId);
  });

  const correctLabels = loaded.options.filter((o) => o.isCorrect).map((o) => o.label);
  return {
    outcome: evaluation.outcome,
    detail:
      evaluation.outcome === "partially_correct"
        ? `You chose ${evaluation.correctChosen} of the ${evaluation.correctTotal} correct options and no wrong ones.`
        : null,
    correctAnswer: formatAnswer(loaded),
    correctLabels,
    solutions: loaded.solutions,
    commonMistakes: v.commonMistakes,
    hints: v.hints,
    mastery: { level: mastery.level, estimate: mastery.estimate, intervalLow: mastery.intervalLow, intervalHigh: mastery.intervalHigh, evidenceCount: mastery.evidenceCount },
  };
}
