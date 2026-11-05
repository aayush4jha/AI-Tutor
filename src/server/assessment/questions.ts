import { and, asc, desc, eq, inArray, max, ne } from "drizzle-orm";
import { type QuestionDraft, type QuestionDraftInput, questionDraftSchema } from "@/lib/content/question-schemas";
import { findMathIssues } from "@/lib/markdown/math-check";
import { assertCan, type Actor } from "@/server/auth/permissions";
import { type Executor, getDb } from "@/server/db";
import { contentReviews, questionOptions, questions, questionSolutions, questionVersions } from "@/server/db/schema";
import { recordAudit } from "@/server/governance/audit";
import { env } from "@/server/platform/env";
import { conflict, forbidden, invalid, notFound } from "@/server/platform/errors";
import type { CheckResult } from "@/server/content/checks";
import type { AnswerKey } from "./scoring";

export type QuestionVersionRow = typeof questionVersions.$inferSelect;
export type LoadedQuestion = {
  version: QuestionVersionRow;
  options: { label: string; body: string; isCorrect: boolean }[];
  solutions: { kind: string; body: string }[];
};

export async function loadQuestionVersions(executor: Executor, versionIds: string[]): Promise<Map<string, LoadedQuestion>> {
  const result = new Map<string, LoadedQuestion>();
  if (versionIds.length === 0) return result;
  const versions = await executor.select().from(questionVersions).where(inArray(questionVersions.id, versionIds));
  const options = await executor
    .select()
    .from(questionOptions)
    .where(inArray(questionOptions.questionVersionId, versionIds))
    .orderBy(asc(questionOptions.displayOrder));
  const solutions = await executor
    .select()
    .from(questionSolutions)
    .where(inArray(questionSolutions.questionVersionId, versionIds))
    .orderBy(asc(questionSolutions.displayOrder));
  for (const version of versions) result.set(version.id, { version, options: [], solutions: [] });
  for (const o of options) result.get(o.questionVersionId)?.options.push({ label: o.label, body: o.body, isCorrect: o.isCorrect });
  for (const s of solutions) result.get(s.questionVersionId)?.solutions.push({ kind: s.kind, body: s.body });
  return result;
}

export function answerKeyOf(q: LoadedQuestion): AnswerKey {
  const { version, options } = q;
  switch (version.type) {
    case "single_correct": {
      const correct = options.find((o) => o.isCorrect);
      if (!correct) throw new Error(`Question version ${version.id} has no correct option`);
      return { type: "single_correct", correct: correct.label };
    }
    case "multiple_correct":
      return { type: "multiple_correct", correct: options.filter((o) => o.isCorrect).map((o) => o.label) };
    case "numerical":
      return { type: "numerical", value: version.numericAnswer!, tolerance: version.numericTolerance ?? 0 };
    case "integer":
      return { type: "integer", value: version.numericAnswer! };
  }
}

/** Human-readable correct answer, e.g. "B", "A, C" or "2.33 (±0.01) m". */
export function formatAnswer(q: LoadedQuestion): string {
  const key = answerKeyOf(q);
  const unit = q.version.answerUnit ? ` ${q.version.answerUnit}` : "";
  switch (key.type) {
    case "single_correct":
      return key.correct;
    case "multiple_correct":
      return key.correct.join(", ");
    case "numerical":
      return `${key.value}${key.tolerance ? ` (±${key.tolerance})` : ""}${unit}`;
    case "integer":
      return `${key.value}${unit}`;
  }
}

export function toDraft(q: LoadedQuestion): QuestionDraft {
  const primary = q.solutions.find((s) => s.kind === "primary");
  const alternative = q.solutions.find((s) => s.kind !== "primary");
  return {
    type: q.version.type,
    stem: q.version.stem,
    difficulty: q.version.difficulty,
    estimatedSeconds: q.version.estimatedSeconds,
    exams: q.version.exams,
    options: q.options.map((o) => ({ label: o.label as "A" | "B" | "C" | "D", body: o.body, isCorrect: o.isCorrect })),
    numericAnswer: q.version.numericAnswer,
    numericTolerance: q.version.numericTolerance,
    answerUnit: q.version.answerUnit,
    hints: q.version.hints,
    solution: primary?.body ?? "",
    alternativeSolution: alternative?.body ?? null,
    commonMistakes: q.version.commonMistakes,
    changeNote: q.version.changeNote,
  };
}

export function runQuestionChecks(input: QuestionDraftInput): CheckResult[] {
  const parsed = questionDraftSchema.safeParse(input);
  const results: CheckResult[] = [
    {
      name: "Structure and answer key valid",
      passed: parsed.success,
      detail: parsed.success ? undefined : parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`).join("; "),
    },
  ];
  if (!parsed.success) return results;
  const q = parsed.data;
  const texts: [string, string][] = [
    ["stem", q.stem],
    ["solution", q.solution],
    ...q.options.map((o) => [`option ${o.label}`, o.body] as [string, string]),
    ...q.hints.map((h, i) => [`hint ${i + 1}`, h] as [string, string]),
    ...q.commonMistakes.map((m, i) => [`mistake ${i + 1}`, m] as [string, string]),
  ];
  if (q.alternativeSolution) texts.push(["alternative solution", q.alternativeSolution]);
  const mathIssues = texts.flatMap(([where, text]) => findMathIssues(text).map((i) => `${where}: ${i.message}`));
  results.push({ name: "All equations render", passed: mathIssues.length === 0, detail: mathIssues.slice(0, 5).join("; ") || undefined });
  const bodies = q.options.map((o) => o.body.trim());
  results.push({ name: "Options are distinct", passed: new Set(bodies).size === bodies.length });
  return results;
}

/** Writes a version with its options and solutions. */
export async function insertQuestionVersion(
  tx: Executor,
  args: {
    questionId: string;
    versionNumber: number;
    draft: QuestionDraft;
    status: QuestionVersionRow["status"];
    provenance: QuestionVersionRow["provenance"];
    authorId: string | null;
  },
) {
  const { draft } = args;
  const isChoice = draft.type === "single_correct" || draft.type === "multiple_correct";
  const [version] = await tx
    .insert(questionVersions)
    .values({
      questionId: args.questionId,
      versionNumber: args.versionNumber,
      status: args.status,
      provenance: args.provenance,
      type: draft.type,
      stem: draft.stem,
      difficulty: draft.difficulty,
      estimatedSeconds: draft.estimatedSeconds,
      exams: draft.exams,
      numericAnswer: isChoice ? null : draft.numericAnswer,
      numericTolerance: draft.type === "numerical" ? draft.numericTolerance : null,
      answerUnit: isChoice ? null : draft.answerUnit,
      hints: draft.hints,
      commonMistakes: draft.commonMistakes,
      changeNote: draft.changeNote,
      authorId: args.authorId,
    })
    .returning();
  if (!version) throw new Error("question version insert returned no row");
  if (isChoice) {
    await tx.insert(questionOptions).values(
      draft.options.map((o, i) => ({ questionVersionId: version.id, label: o.label, body: o.body, isCorrect: o.isCorrect, displayOrder: i })),
    );
  }
  const solutions = [{ kind: "primary", body: draft.solution }];
  if (draft.alternativeSolution) solutions.push({ kind: "alternative", body: draft.alternativeSolution });
  await tx.insert(questionSolutions).values(solutions.map((s, i) => ({ questionVersionId: version.id, ...s, displayOrder: i })));
  return version;
}

async function loadEditable(tx: Executor, actor: Actor, versionId: string) {
  const [row] = await tx
    .select({ version: questionVersions, question: questions })
    .from(questionVersions)
    .innerJoin(questions, eq(questions.id, questionVersions.questionId))
    .where(eq(questionVersions.id, versionId))
    .limit(1);
  if (!row) throw notFound("Question version");
  return row;
}

export async function createQuestionDraft(actor: Actor, questionId: string) {
  assertCan(actor, "questions.author");
  return getDb().transaction(async (tx) => {
    const [question] = await tx.select().from(questions).where(eq(questions.id, questionId)).limit(1);
    if (!question) throw notFound("Question");
    const [base] = question.publishedVersionId
      ? await tx.select().from(questionVersions).where(eq(questionVersions.id, question.publishedVersionId))
      : await tx.select().from(questionVersions).where(eq(questionVersions.questionId, questionId)).orderBy(desc(questionVersions.versionNumber)).limit(1);
    if (!base) throw notFound("Base version");
    const loaded = (await loadQuestionVersions(tx, [base.id])).get(base.id)!;
    const [{ latest }] = (await tx
      .select({ latest: max(questionVersions.versionNumber) })
      .from(questionVersions)
      .where(eq(questionVersions.questionId, questionId))) as [{ latest: number | null }];
    const draft = await insertQuestionVersion(tx, {
      questionId,
      versionNumber: (latest ?? 0) + 1,
      draft: { ...toDraft(loaded), changeNote: null },
      status: "draft",
      provenance: base.provenance === "human" ? "human" : "ai_assisted",
      authorId: actor.id,
    });
    await recordAudit(tx, {
      actorId: actor.id,
      action: "question.draft_created",
      entityType: "question_version",
      entityId: draft.id,
      summary: `Draft v${draft.versionNumber} of question ${question.key}`,
    });
    return draft;
  });
}

export async function updateQuestionDraft(actor: Actor, versionId: string, input: QuestionDraftInput) {
  assertCan(actor, "questions.author");
  const draft = questionDraftSchema.parse(input);
  return getDb().transaction(async (tx) => {
    const { version } = await loadEditable(tx, actor, versionId);
    if (version.status !== "draft" && version.status !== "changes_requested") throw conflict("Only drafts can be edited.");
    if (version.authorId !== actor.id && actor.role !== "admin") throw forbidden("Only the draft's author can edit it.");
    const isChoice = draft.type === "single_correct" || draft.type === "multiple_correct";
    await tx
      .update(questionVersions)
      .set({
        status: "draft",
        type: draft.type,
        stem: draft.stem,
        difficulty: draft.difficulty,
        estimatedSeconds: draft.estimatedSeconds,
        exams: draft.exams,
        numericAnswer: isChoice ? null : draft.numericAnswer,
        numericTolerance: draft.type === "numerical" ? draft.numericTolerance : null,
        answerUnit: isChoice ? null : draft.answerUnit,
        hints: draft.hints,
        commonMistakes: draft.commonMistakes,
        changeNote: draft.changeNote,
      })
      .where(eq(questionVersions.id, versionId));
    await tx.delete(questionOptions).where(eq(questionOptions.questionVersionId, versionId));
    await tx.delete(questionSolutions).where(eq(questionSolutions.questionVersionId, versionId));
    if (isChoice) {
      await tx.insert(questionOptions).values(
        draft.options.map((o, i) => ({ questionVersionId: versionId, label: o.label, body: o.body, isCorrect: o.isCorrect, displayOrder: i })),
      );
    }
    const solutions = [{ kind: "primary", body: draft.solution }];
    if (draft.alternativeSolution) solutions.push({ kind: "alternative", body: draft.alternativeSolution });
    await tx.insert(questionSolutions).values(solutions.map((s, i) => ({ questionVersionId: versionId, ...s, displayOrder: i })));
  });
}

export async function submitQuestionForReview(actor: Actor, versionId: string) {
  assertCan(actor, "questions.author");
  return getDb().transaction(async (tx) => {
    const { version, question } = await loadEditable(tx, actor, versionId);
    if (version.status !== "draft" && version.status !== "changes_requested") throw conflict("This version is not a draft.");
    if (version.authorId !== actor.id && actor.role !== "admin") throw forbidden("Only the draft's author can submit it.");
    if (!version.changeNote) throw invalid("Add a change note describing what changed and why.");
    const loaded = (await loadQuestionVersions(tx, [versionId])).get(versionId)!;
    const checks = runQuestionChecks(toDraft(loaded));
    if (!checks.every((c) => c.passed)) throw invalid("Automated checks failed. Fix the issues before submitting.", { checks });
    await tx.update(questionVersions).set({ status: "in_review", submittedAt: new Date() }).where(eq(questionVersions.id, versionId));
    await recordAudit(tx, {
      actorId: actor.id,
      action: "question.submitted",
      entityType: "question_version",
      entityId: versionId,
      summary: `v${version.versionNumber} of question ${question.key} submitted for review`,
    });
    return checks;
  });
}

export async function reviewQuestionVersion(
  actor: Actor,
  versionId: string,
  decision: "approved" | "changes_requested",
  notes: string | null,
) {
  assertCan(actor, "content.review");
  return getDb().transaction(async (tx) => {
    const { version, question } = await loadEditable(tx, actor, versionId);
    if (version.status !== "in_review") throw conflict("Only versions in review can be reviewed.");
    if (env().REQUIRE_SEPARATE_REVIEWER && version.authorId === actor.id) {
      throw forbidden("You can't review a version you authored. Ask another reviewer.");
    }
    if (decision === "changes_requested" && !notes?.trim()) throw invalid("Explain what needs to change.");
    const loaded = (await loadQuestionVersions(tx, [versionId])).get(versionId)!;
    await tx
      .update(questionVersions)
      .set({ status: decision, reviewedById: actor.id, reviewedAt: new Date(), reviewNote: notes?.trim() || null })
      .where(eq(questionVersions.id, versionId));
    await tx.insert(contentReviews).values({
      targetType: "question_version",
      targetId: versionId,
      reviewerId: actor.id,
      decision,
      notes: notes?.trim() || null,
      automatedChecks: runQuestionChecks(toDraft(loaded)),
    });
    await recordAudit(tx, {
      actorId: actor.id,
      action: `question.${decision}`,
      entityType: "question_version",
      entityId: versionId,
      summary: `v${version.versionNumber} of question ${question.key} ${decision === "approved" ? "approved" : "sent back for changes"}`,
    });
  });
}

/**
 * Publishes an approved version for *new* practice and new tests. Existing tests keep their pinned version, so a
 * corrected answer key never silently rewrites a historical score.
 */
export async function publishQuestionVersion(actor: Actor, versionId: string) {
  assertCan(actor, "content.publish");
  return getDb().transaction(async (tx) => {
    const { version, question } = await loadEditable(tx, actor, versionId);
    if (version.status !== "approved") throw conflict("Only approved versions can be published.");
    await tx
      .update(questionVersions)
      .set({ status: "archived" })
      .where(and(eq(questionVersions.questionId, question.id), eq(questionVersions.status, "published"), ne(questionVersions.id, versionId)));
    await tx.update(questionVersions).set({ status: "published", publishedAt: new Date() }).where(eq(questionVersions.id, versionId));
    await tx.update(questions).set({ publishedVersionId: versionId }).where(eq(questions.id, question.id));
    await recordAudit(tx, {
      actorId: actor.id,
      action: "question.published",
      entityType: "question",
      entityId: question.id,
      summary: `Published v${version.versionNumber} of question ${question.key}`,
      before: question.publishedVersionId ? { publishedVersionId: question.publishedVersionId } : null,
      after: { publishedVersionId: versionId },
    });
  });
}

export async function discardQuestionDraft(actor: Actor, versionId: string) {
  assertCan(actor, "questions.author");
  return getDb().transaction(async (tx) => {
    const { version, question } = await loadEditable(tx, actor, versionId);
    if (version.status !== "draft" && version.status !== "changes_requested") throw conflict("Only drafts can be discarded.");
    if (version.authorId !== actor.id && actor.role !== "admin") throw forbidden("Only the draft's author can discard it.");
    await tx.delete(questionVersions).where(eq(questionVersions.id, versionId));
    await recordAudit(tx, {
      actorId: actor.id,
      action: "question.draft_discarded",
      entityType: "question",
      entityId: question.id,
      summary: `Discarded draft v${version.versionNumber} of question ${question.key}`,
    });
  });
}
