import { and, asc, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import type { ResponseInput } from "@/lib/content/question-schemas";
import { listPracticeQuestions, nextPracticeQuestion, submitPracticeAnswer } from "@/server/assessment/practice";
import {
  answerKeyOf,
  createQuestionDraft,
  loadQuestionVersions,
  publishQuestionVersion,
  reviewQuestionVersion,
  submitQuestionForReview,
  toDraft,
  updateQuestionDraft,
} from "@/server/assessment/questions";
import type { AnswerKey } from "@/server/assessment/scoring";
import {
  getAttemptAnalysis,
  getAttemptForExam,
  saveResponse,
  startAttempt,
  submitAttempt,
} from "@/server/assessment/tests";
import { getDb } from "@/server/db";
import { learnerTopicMastery, questions, testAttempts, testQuestions, tests, topics, users } from "@/server/db/schema";
import { createStudent, createTestDatabase } from "../support/test-db";

let testId: string;
let staff: { educator: { id: string; role: "educator" }; reviewer: { id: string; role: "reviewer" } };

beforeAll(async () => {
  const { seed } = await createTestDatabase();
  const [t] = await getDb().select().from(tests).where(eq(tests.slug, "phy-msl-chapter-test-1"));
  testId = t!.id;
  staff = { educator: { id: seed.users.educator, role: "educator" }, reviewer: { id: seed.users.reviewer, role: "reviewer" } };
});

function correctResponse(key: AnswerKey): ResponseInput {
  switch (key.type) {
    case "single_correct":
      return { kind: "option", label: key.correct as "A" };
    case "multiple_correct":
      return { kind: "options", labels: [...key.correct] as "A"[] };
    case "numerical":
    case "integer":
      return { kind: "value", raw: String(key.value) };
  }
}
function wrongResponse(key: AnswerKey): ResponseInput {
  switch (key.type) {
    case "single_correct":
      return { kind: "option", label: (["A", "B", "C", "D"].find((l) => l !== key.correct) ?? "A") as "A" };
    case "multiple_correct":
      return { kind: "options", labels: [(["A", "B", "C", "D"].find((l) => !key.correct.includes(l)) ?? "A") as "A"] };
    case "numerical":
    case "integer":
      return { kind: "value", raw: String(key.value + 1000) };
  }
}

async function testKeys() {
  const db = getDb();
  const rows = await db.select().from(testQuestions).where(eq(testQuestions.testId, testId)).orderBy(asc(testQuestions.displayOrder));
  const loaded = await loadQuestionVersions(db, rows.map((r) => r.questionVersionId));
  return rows.map((r) => ({ testQuestionId: r.id, questionId: r.questionId, versionId: r.questionVersionId, key: answerKeyOf(loaded.get(r.questionVersionId)!) }));
}

describe("practice", () => {
  it("checks answers on the server, records evidence and updates mastery", async () => {
    const student = await createStudent();
    const [topic] = await getDb().select().from(topics).where(eq(topics.slug, "free-fall"));
    const list = await listPracticeQuestions(student.id, topic!.id);
    expect(list).toHaveLength(6);
    expect(list[0]!.difficulty).toBeLessThanOrEqual(list[5]!.difficulty);

    for (const item of list.slice(0, 4)) {
      const [q] = await getDb().select().from(questions).where(eq(questions.id, item.questionId));
      const key = answerKeyOf((await loadQuestionVersions(getDb(), [q!.publishedVersionId!])).get(q!.publishedVersionId!)!);
      const result = await submitPracticeAnswer(student.id, {
        topicId: topic!.id,
        questionId: item.questionId,
        response: correctResponse(key),
        timeSpentMs: 30_000,
        hintsUsed: 0,
      });
      expect(result.outcome).toBe("correct");
      expect(result.solutions.length).toBeGreaterThan(0);
    }
    const [mastery] = await getDb()
      .select()
      .from(learnerTopicMastery)
      .where(and(eq(learnerTopicMastery.userId, student.id), eq(learnerTopicMastery.topicId, topic!.id)));
    expect(mastery).toMatchObject({ evidenceCount: 4, correctCount: 4 });
    expect(mastery!.level).not.toBe("not_started");

    const after = await listPracticeQuestions(student.id, topic!.id);
    expect(nextPracticeQuestion(after)?.attempts).toBe(0); // unanswered questions come first
  });

  it("rejects a question from a different topic", async () => {
    const student = await createStudent();
    const [freeFall] = await getDb().select().from(topics).where(eq(topics.slug, "free-fall"));
    const [other] = await getDb().select().from(questions).where(eq(questions.key, "phy-msl-pos-p1"));
    await expect(
      submitPracticeAnswer(student.id, { topicId: freeFall!.id, questionId: other!.id, response: { kind: "option", label: "A" }, timeSpentMs: 1000, hintsUsed: 0 }),
    ).rejects.toThrow(/not found/);
  });
});

describe("timed chapter test", () => {
  it("never sends answer keys to the exam client", async () => {
    const student = await createStudent();
    const attempt = await startAttempt(student.id, testId);
    const exam = await getAttemptForExam(student.id, attempt.id);
    const payload = JSON.stringify(exam);
    expect(payload).not.toMatch(/isCorrect|numericAnswer|solution|hints/);
  });

  it("is idempotent to start and scores every section with its own marking scheme", async () => {
    const student = await createStudent();
    const attempt = await startAttempt(student.id, testId);
    expect((await startAttempt(student.id, testId)).id).toBe(attempt.id);
    expect(attempt.maxScore).toBe(17 * 4);

    const keys = await testKeys();
    // Answer the first 12 correctly, the next 3 wrongly, skip the last 2.
    for (const [i, k] of keys.entries()) {
      if (i >= 15) continue;
      await saveResponse(student.id, attempt.id, {
        testQuestionId: k.testQuestionId,
        response: i < 12 ? correctResponse(k.key) : wrongResponse(k.key),
        markedForReview: false,
        timeDeltaMs: 60_000,
      });
    }
    const finished = await submitAttempt(student.id, attempt.id);
    expect(finished.status).toBe("submitted");
    expect(finished).toMatchObject({ correctCount: 12, incorrectCount: 3, unattemptedCount: 2, partialCount: 0 });
    expect(finished.score).toBe(12 * 4 - 3); // every section here penalises a wrong answer by 1

    const analysis = await getAttemptAnalysis(student.id, attempt.id);
    expect(analysis.summary.score).toBe(45);
    expect(analysis.sections.reduce((s, x) => s + x.score, 0)).toBe(45);
    expect(analysis.topics.length).toBeGreaterThanOrEqual(8);
    expect(analysis.questions.every((q) => q.correctAnswer.length > 0)).toBe(true);
    expect(analysis.remediation.length).toBeGreaterThan(0);

    // Submitting twice changes nothing; a new start creates attempt #2.
    expect((await submitAttempt(student.id, attempt.id)).score).toBe(45);
    expect((await startAttempt(student.id, testId)).attemptNumber).toBe(2);
  });

  it("awards JEE Advanced partial marks in the multiple-correct section", async () => {
    const student = await createStudent();
    const attempt = await startAttempt(student.id, testId);
    const keys = await testKeys();
    const multi = keys.find((k) => k.key.type === "multiple_correct" && k.key.correct.length >= 2)!;
    const key = multi.key as Extract<AnswerKey, { type: "multiple_correct" }>;
    await saveResponse(student.id, attempt.id, {
      testQuestionId: multi.testQuestionId,
      response: { kind: "options", labels: [key.correct[0] as "A"] },
      markedForReview: true,
      timeDeltaMs: 1000,
    });
    const finished = await submitAttempt(student.id, attempt.id);
    expect(finished.partialCount).toBe(1);
    expect(finished.score).toBe(1);
  });

  it("enforces the server deadline and auto-submits expired attempts", async () => {
    const student = await createStudent();
    const attempt = await startAttempt(student.id, testId);
    await getDb().update(testAttempts).set({ deadlineAt: new Date(Date.now() - 60_000) }).where(eq(testAttempts.id, attempt.id));
    const [k] = await testKeys();
    await expect(
      saveResponse(student.id, attempt.id, { testQuestionId: k!.testQuestionId, response: correctResponse(k!.key), markedForReview: false, timeDeltaMs: 1000 }),
    ).rejects.toThrow(/Time is up/);
    const exam = await getAttemptForExam(student.id, attempt.id);
    expect(exam.finished).toBe(true);
    const [row] = await getDb().select().from(testAttempts).where(eq(testAttempts.id, attempt.id));
    expect(row!.status).toBe("auto_submitted");
    expect(row!.score).toBe(0);
  });

  it("does not let one student read or write another student's attempt", async () => {
    const owner = await createStudent("Owner");
    const intruder = await createStudent("Intruder");
    const attempt = await startAttempt(owner.id, testId);
    const [k] = await testKeys();
    await expect(getAttemptForExam(intruder.id, attempt.id)).rejects.toThrow(/not found/);
    await expect(
      saveResponse(intruder.id, attempt.id, { testQuestionId: k!.testQuestionId, response: null, markedForReview: false, timeDeltaMs: 0 }),
    ).rejects.toThrow(/not found/);
    await expect(submitAttempt(intruder.id, attempt.id)).rejects.toThrow(/not found/);
    await submitAttempt(owner.id, attempt.id);
    await expect(getAttemptAnalysis(intruder.id, attempt.id)).rejects.toThrow(/not found/);
  });

  it("keeps historical scores pinned when a question is corrected and republished", async () => {
    const student = await createStudent();
    const attempt = await startAttempt(student.id, testId);
    const keys = await testKeys();
    const single = keys.find((k) => k.key.type === "single_correct")!;
    await saveResponse(student.id, attempt.id, { testQuestionId: single.testQuestionId, response: correctResponse(single.key), markedForReview: false, timeDeltaMs: 1000 });
    const before = await submitAttempt(student.id, attempt.id);

    // An educator "corrects" the answer key; a different reviewer approves; it is published.
    const draft = await createQuestionDraft(staff.educator, single.questionId);
    const loaded = (await loadQuestionVersions(getDb(), [draft.id])).get(draft.id)!;
    const edited = toDraft(loaded);
    const newCorrect = edited.options.find((o) => !o.isCorrect)!.label;
    edited.options = edited.options.map((o) => ({ ...o, isCorrect: o.label === newCorrect }));
    await updateQuestionDraft(staff.educator, draft.id, { ...edited, changeNote: "Corrected answer key" });
    await expect(reviewQuestionVersion(staff.educator, draft.id, "approved", null)).rejects.toThrow();
    await submitQuestionForReview(staff.educator, draft.id);
    await expect(reviewQuestionVersion(staff.educator, draft.id, "approved", null)).rejects.toThrow(/permission|authored/);
    await reviewQuestionVersion(staff.reviewer, draft.id, "approved", "Checked");
    await publishQuestionVersion(staff.reviewer, draft.id);

    const [q] = await getDb().select().from(questions).where(eq(questions.id, single.questionId));
    expect(q!.publishedVersionId).toBe(draft.id);
    const [tq] = await getDb().select().from(testQuestions).where(eq(testQuestions.id, single.testQuestionId));
    expect(tq!.questionVersionId).toBe(single.versionId); // test still pinned to the old version
    const analysis = await getAttemptAnalysis(student.id, attempt.id);
    expect(analysis.summary.score).toBe(before.score);
  });

  it("only lets staff with the right role publish", async () => {
    const [anyQuestion] = await getDb().select().from(questions).limit(1);
    const [studentRow] = await getDb().select().from(users).where(eq(users.role, "student")).limit(1);
    await expect(createQuestionDraft({ id: studentRow!.id, role: "student" }, anyQuestion!.id)).rejects.toThrow(/permission/);
  });
});
