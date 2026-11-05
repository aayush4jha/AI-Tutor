import { and, asc, eq, inArray, isNotNull, isNull } from "drizzle-orm";
import type { PlanBlock, TestScope } from "@/lib/planning/planner";
import { getDb } from "@/server/db";
import { type MarkingScheme, practiceAttempts, questions, questionVersions, tests, testQuestions, testSections } from "@/server/db/schema";
import { notFound } from "@/server/platform/errors";
import { getStudentPlan, planTestSlug, todayInIndia } from "./service";

type Student = Parameters<typeof getStudentPlan>[0];
export type OpenPlanTestResult = { testId: string } | { unavailable: string };

const KIND: Record<TestScope, "topic" | "chapter" | "part_syllabus" | "full_mock_main" | "full_mock_advanced"> = {
  topic: "topic",
  chapter: "chapter",
  monthly: "part_syllabus",
  full_syllabus: "part_syllabus",
  mock_main: "full_mock_main",
  mock_advanced: "full_mock_advanced",
};

/** How many reviewed questions a test needs before it is worth sitting, and the most it takes per subject. */
const NEEDS: Record<TestScope, { min: number; perSubject: number; perTopic?: number; usage: ("assessment" | "practice")[] }> = {
  topic: { min: 3, perSubject: 10, perTopic: 3, usage: ["assessment", "practice"] },
  chapter: { min: 10, perSubject: 25, usage: ["assessment"] },
  monthly: { min: 10, perSubject: 25, usage: ["assessment"] },
  full_syllabus: { min: 10, perSubject: 25, usage: ["assessment"] },
  mock_main: { min: 15, perSubject: 25, usage: ["assessment"] },
  mock_advanced: { min: 15, perSubject: 18, usage: ["assessment"] },
};

const MAIN_SECTIONS: { title: string; types: string[]; marking: MarkingScheme; instructions: string }[] = [
  { title: "Section A — Single correct", types: ["single_correct"], marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" }, instructions: "One correct option. +4 correct, −1 incorrect, 0 not answered." },
  { title: "Section B — Numerical value", types: ["numerical", "integer"], marking: { correct: 4, incorrect: -1, unattempted: 0, partial: "none" }, instructions: "Enter the numerical answer. +4 correct, −1 incorrect, 0 not answered." },
  { title: "Section C — Multiple correct", types: ["multiple_correct"], marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" }, instructions: "One or more correct options, with JEE Advanced partial marking." },
];
const ADVANCED_SECTIONS: typeof MAIN_SECTIONS = [
  { title: "Section 1 — Single correct", types: ["single_correct"], marking: { correct: 3, incorrect: -1, unattempted: 0, partial: "none" }, instructions: "One correct option. +3 correct, −1 incorrect." },
  { title: "Section 2 — One or more correct", types: ["multiple_correct"], marking: { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" }, instructions: "Partial marks for each correct option chosen with no wrong option; −2 for any wrong option." },
  { title: "Section 3 — Numerical value", types: ["numerical", "integer"], marking: { correct: 4, incorrect: 0, unattempted: 0, partial: "none" }, instructions: "Enter the numerical answer. +4 correct, no negative marking." },
];

/**
 * Opens the test for a plan item: the shared chapter test when one exists, the student's own test if it was
 * assembled before, or a new private test from reviewed questions. Never pads a test with unreviewed questions.
 */
export async function openPlanTest(user: Student, itemKey: string, today = todayInIndia()): Promise<OpenPlanTestResult> {
  const { plan, links } = await getStudentPlan(user, today);
  const block = plan.days.flatMap((d) => d.blocks).find((b): b is PlanBlock & { test: NonNullable<PlanBlock["test"]> } => b.key === itemKey && !!b.test);
  if (!block) throw notFound("Plan test");
  if (block.date > today) return { unavailable: `This test opens on ${block.date}. Until then, keep to the classes and practice in your plan.` };
  const db = getDb();
  const scope = block.test.scope;

  if (scope === "chapter") {
    const chapterId = links.chapters[block.test.chapterSlugs[0]!]?.id;
    const [shared] = chapterId
      ? await db.select({ id: tests.id }).from(tests).where(and(eq(tests.chapterId, chapterId), eq(tests.kind, "chapter"), eq(tests.status, "published"), isNull(tests.ownerId))).limit(1)
      : [];
    if (shared) return { testId: shared.id };
  }
  const slug = planTestSlug(user.id, itemKey);
  const [existing] = await db.select({ id: tests.id }).from(tests).where(eq(tests.slug, slug)).limit(1);
  if (existing) return { testId: existing.id };

  // Topics in scope: the block's topics, or every topic of the chapters in scope (mocks: everything taught so far).
  const chapterSlugs =
    scope === "mock_main" || scope === "mock_advanced"
      ? plan.chapters.filter((c) => c.lastClass && c.lastClass < block.date).map((c) => c.slug)
      : block.test.chapterSlugs;
  const topicKeys = scope === "topic" ? block.test.topicSlugs : Object.keys(links.topics).filter((k) => chapterSlugs.includes(k.split("/")[0]!));
  const topicIds = topicKeys.map((k) => links.topics[k]?.id).filter((id): id is string => !!id);
  const needs = NEEDS[scope];
  const pool = topicIds.length
    ? await db
        .select({ questionId: questions.id, key: questions.key, topicId: questions.topicId, subjectId: questions.subjectId, usage: questions.usage, versionId: questionVersions.id, type: questionVersions.type })
        .from(questions)
        .innerJoin(questionVersions, eq(questionVersions.id, questions.publishedVersionId))
        .where(and(inArray(questions.topicId, topicIds), isNotNull(questions.publishedVersionId), inArray(questions.usage, needs.usage)))
        .orderBy(asc(questions.key))
    : [];
  // Topic tests may use practice questions, but not ones this student has already answered.
  const practised = new Set(
    scope === "topic" && pool.length
      ? (await db.select({ id: practiceAttempts.questionId }).from(practiceAttempts).where(and(eq(practiceAttempts.userId, user.id), inArray(practiceAttempts.questionId, pool.map((q) => q.questionId))))).map((r) => r.id)
      : [],
  );
  const usable = pool.filter((q) => !practised.has(q.questionId)).sort((a, b) => (a.usage === b.usage ? 0 : a.usage === "assessment" ? -1 : 1));
  const chosen: typeof usable = [];
  const perTopic = new Map<string, number>();
  const perSubject = new Map<string, number>();
  for (const q of usable) {
    if (needs.perTopic && (perTopic.get(q.topicId) ?? 0) >= needs.perTopic) continue;
    if ((perSubject.get(q.subjectId) ?? 0) >= needs.perSubject) continue;
    chosen.push(q);
    perTopic.set(q.topicId, (perTopic.get(q.topicId) ?? 0) + 1);
    perSubject.set(q.subjectId, (perSubject.get(q.subjectId) ?? 0) + 1);
  }
  if (chosen.length < needs.min) {
    const names = scope === "topic" ? topicKeys.map((k) => links.topics[k]?.name).filter(Boolean).join(", ") : chapterSlugs.map((c) => links.chapters[c]?.name).filter(Boolean).slice(0, 4).join(", ");
    return {
      unavailable: `Reviewed questions for ${names || "this syllabus"} are still being written (${chosen.length} ready, ${needs.min} needed). This test will open here as soon as they are published; meanwhile, use the practice sets for the chapters you have studied.`,
    };
  }

  const sections = scope === "mock_advanced" ? ADVANCED_SECTIONS : MAIN_SECTIONS;
  const minutes = scope === "topic" ? Math.max(10, chosen.length * 2) : block.test.minutes;
  return db.transaction(async (tx) => {
    const [test] = await tx
      .insert(tests)
      .values({
        slug,
        title: block.title,
        description: block.detail ?? null,
        kind: KIND[scope],
        durationMinutes: minutes,
        instructions:
          scope === "topic"
            ? "A short check on today's topics. Answer from memory first; look back at your notes only after submitting."
            : "Sit this test in one go, timed, like the real exam. Analyse every wrong or skipped answer afterwards.",
        status: "published",
        maxAttempts: scope === "topic" ? null : 1,
        ownerId: user.id,
        createdById: user.id,
        publishedAt: new Date(),
      })
      .returning({ id: tests.id });
    let order = 0;
    for (const [si, section] of sections.entries()) {
      const items = chosen.filter((q) => section.types.includes(q.type));
      if (!items.length) continue;
      const [row] = await tx
        .insert(testSections)
        .values({ testId: test!.id, title: section.title, instructions: section.instructions, marking: section.marking, displayOrder: si + 1 })
        .returning({ id: testSections.id });
      for (const q of items) {
        await tx.insert(testQuestions).values({ testId: test!.id, sectionId: row!.id, questionId: q.questionId, questionVersionId: q.versionId, displayOrder: ++order });
      }
    }
    return { testId: test!.id };
  });
}
