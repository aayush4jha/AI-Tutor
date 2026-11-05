import { and, eq } from "drizzle-orm";
import type { ChapterContent, QuestionContent } from "@content/types";
import type { QuestionDraft } from "@/lib/content/question-schemas";
import { hashPassword } from "@/server/auth/password";
import { insertQuestionVersion, runQuestionChecks } from "@/server/assessment/questions";
import { allPassed, runContentChecks } from "@/server/content/checks";
import { indexPublishedVersion } from "@/server/content/search";
import type { Database, Executor } from "@/server/db";
import {
  chapters,
  contentItems,
  contentReviews,
  contentVersions,
  learningObjectives,
  questions,
  questionVersions,
  studentProfiles,
  subjects,
  subtopics,
  syllabusVersions,
  testQuestions,
  tests,
  testSections,
  topicPrerequisites,
  topics,
  topicSyllabusMappings,
  units,
  users,
} from "@/server/db/schema";
import { DEMO_PASSWORD, DEMO_USERS, SEED_REVIEW_NOTE } from "./demo-users";
import type { SyllabusFile } from "./syllabus";

type ExamCode = "jee_main" | "jee_advanced";

const SUBJECTS = [
  { slug: "physics", name: "Physics", displayOrder: 1 },
  { slug: "chemistry", name: "Chemistry", displayOrder: 2 },
  { slug: "mathematics", name: "Mathematics", displayOrder: 3 },
];

export type SeedOptions = {
  syllabus: SyllabusFile | null;
  chapters: ChapterContent[];
  /** Demo accounts (development only). */
  demoUsers: boolean;
  log?: (message: string) => void;
};

export type SeedResult = {
  users: Record<keyof typeof DEMO_USERS, string>;
  syllabusVersionIds: Record<ExamCode, string>;
};

export async function seedDatabase(db: Database, options: SeedOptions): Promise<SeedResult> {
  const log = options.log ?? (() => {});
  return db.transaction(async (tx) => {
    const userIds = await seedUsers(tx, options.demoUsers);
    log(`users: ${Object.keys(userIds).length}`);

    const subjectIds = new Map<string, string>();
    for (const s of SUBJECTS) {
      const [row] = await tx.insert(subjects).values(s).returning({ id: subjects.id });
      subjectIds.set(s.slug, row!.id);
    }

    const syllabusVersionIds = await seedSyllabusVersions(tx, options.syllabus);
    const chapterIds = options.syllabus ? await seedSyllabusTree(tx, options.syllabus, subjectIds, syllabusVersionIds) : new Map<string, string>();
    log(`syllabus chapters: ${chapterIds.size}`);

    for (const chapter of options.chapters) {
      await importChapter(tx, {
        chapter,
        subjectIds,
        chapterIds,
        syllabusVersionIds,
        authorId: userIds.educator ?? null,
        reviewerId: userIds.reviewer ?? null,
      });
      log(`imported chapter: ${chapter.subject}/${chapter.slug}`);
    }
    return { users: userIds as SeedResult["users"], syllabusVersionIds };
  });
}

async function seedUsers(tx: Executor, demo: boolean) {
  const ids: Partial<Record<keyof typeof DEMO_USERS, string>> = {};
  if (!demo) return ids;
  const passwordHash = await hashPassword(DEMO_PASSWORD);
  for (const [key, u] of Object.entries(DEMO_USERS) as [keyof typeof DEMO_USERS, (typeof DEMO_USERS)[keyof typeof DEMO_USERS]][]) {
    const [row] = await tx.insert(users).values({ ...u, passwordHash }).returning({ id: users.id });
    ids[key] = row!.id;
  }
  // The demo student is an 18-year-old dropper who has finished onboarding but has no learning history:
  // every number on their dashboard comes from what you do while testing.
  await tx.insert(studentProfiles).values({
    userId: ids.student!,
    dateOfBirth: "2007-04-12",
    classStatus: "dropper",
    targetExam: "jee_main_advanced",
    targetYear: 2027,
    prepLevel: "intermediate",
    dailyStudyHours: 6,
    preferredLanguage: "en",
    weakSubjects: ["physics"],
    guardianConsentStatus: "not_required",
    onboardingCompletedAt: new Date(),
  });
  return ids;
}

async function seedSyllabusVersions(tx: Executor, syllabus: SyllabusFile | null): Promise<Record<ExamCode, string>> {
  const out = {} as Record<ExamCode, string>;
  for (const exam of ["jee_main", "jee_advanced"] as const) {
    const year = syllabus?.syllabusYear[exam] ?? 2026;
    const source = syllabus?.sources.find((s) => s.exam === exam && s.primary) ?? syllabus?.sources.find((s) => s.exam === exam);
    const [row] = await tx
      .insert(syllabusVersions)
      .values({
        exam,
        year,
        title: `${exam === "jee_main" ? "JEE Main" : "JEE Advanced"} ${year} syllabus`,
        sourceUrl: source?.url ?? null,
        notes: syllabus ? `Imported from content/syllabus/jee-syllabus.json (retrieved ${syllabus.retrievedAt}).` : "Placeholder: no syllabus file present.",
        isCurrent: true,
      })
      .returning({ id: syllabusVersions.id });
    out[exam] = row!.id;
  }
  return out;
}

async function seedSyllabusTree(
  tx: Executor,
  syllabus: SyllabusFile,
  subjectIds: Map<string, string>,
  versionIds: Record<ExamCode, string>,
) {
  const chapterIds = new Map<string, string>();
  for (const subject of syllabus.subjects) {
    const subjectId = subjectIds.get(subject.slug);
    if (!subjectId) continue;
    let unitOrder = 0;
    let chapterOrder = 0;
    for (const unit of subject.units) {
      const [unitRow] = await tx
        .insert(units)
        .values({ subjectId, slug: unit.slug, name: unit.name, division: unit.division ?? null, displayOrder: ++unitOrder })
        .returning({ id: units.id });
      for (const chapter of unit.chapters) {
        const [chapterRow] = await tx
          .insert(chapters)
          .values({
            subjectId,
            unitId: unitRow!.id,
            slug: chapter.slug,
            name: chapter.name,
            classLevel: chapter.classLevel,
            displayOrder: ++chapterOrder,
            availability: "planned",
          })
          .returning({ id: chapters.id });
        chapterIds.set(`${subject.slug}/${chapter.slug}`, chapterRow!.id);
        let topicOrder = 0;
        for (const topic of chapter.topics) {
          const [topicRow] = await tx
            .insert(topics)
            .values({ chapterId: chapterRow!.id, slug: topic.slug, name: topic.name, displayOrder: ++topicOrder, availability: "planned" })
            .returning({ id: topics.id });
          const wording = splitOfficialText(topic.officialText);
          for (const exam of topic.exams) {
            await tx
              .insert(topicSyllabusMappings)
              .values({ topicId: topicRow!.id, syllabusVersionId: versionIds[exam], officialText: wording[exam] ?? null });
          }
        }
      }
    }
  }
  return chapterIds;
}

/**
 * The syllabus file stores wording as "JEE Main: … | JEE Advanced: …"; split it per exam.
 * "JEE Advanced (implied by): X" marks a topic the syllabus implies rather than names; it becomes "(implied by) X".
 */
export function splitOfficialText(text: string | undefined): Partial<Record<ExamCode, string>> {
  const out: Partial<Record<ExamCode, string>> = {};
  for (const part of (text ?? "").split(" | ")) {
    const match = /^JEE (Main|Advanced)( \(implied by\))?:\s*(.+)$/.exec(part.trim());
    if (match) out[match[1] === "Main" ? "jee_main" : "jee_advanced"] = `${match[2] ? "(implied by) " : ""}${match[3]!.trim()}`;
  }
  return out;
}

function toDraft(q: QuestionContent): QuestionDraft {
  const base = {
    stem: q.stem,
    difficulty: q.difficulty,
    estimatedSeconds: q.estimatedSeconds,
    exams: q.exams,
    hints: q.hints,
    solution: q.solution,
    alternativeSolution: q.alternativeSolution ?? null,
    commonMistakes: q.commonMistakes ?? [],
    changeNote: "Initial version (pilot content).",
  };
  switch (q.type) {
    case "single_correct":
      return { ...base, type: q.type, options: q.options.map((o) => ({ label: o.id, body: o.text, isCorrect: o.id === q.correct })), numericAnswer: null, numericTolerance: null, answerUnit: null };
    case "multiple_correct":
      return { ...base, type: q.type, options: q.options.map((o) => ({ label: o.id, body: o.text, isCorrect: q.correct.includes(o.id) })), numericAnswer: null, numericTolerance: null, answerUnit: null };
    case "numerical":
      return { ...base, type: q.type, options: [], numericAnswer: q.answer, numericTolerance: q.tolerance, answerUnit: q.unit ?? null };
    case "integer":
      return { ...base, type: q.type, options: [], numericAnswer: q.answer, numericTolerance: null, answerUnit: q.unit ?? null };
  }
}

export async function importChapter(
  tx: Executor,
  args: {
    chapter: ChapterContent;
    subjectIds: Map<string, string>;
    chapterIds: Map<string, string>;
    syllabusVersionIds: Record<ExamCode, string>;
    authorId: string | null;
    reviewerId: string | null;
  },
) {
  const { chapter, syllabusVersionIds, authorId, reviewerId } = args;
  const subjectId = args.subjectIds.get(chapter.subject);
  if (!subjectId) throw new Error(`Unknown subject ${chapter.subject}`);

  // Locate (or create) the chapter in the syllabus tree, then replace its syllabus-only topics with authored ones.
  let chapterId = args.chapterIds.get(`${chapter.subject}/${chapter.slug}`);
  if (!chapterId) {
    const [unit] = await tx
      .insert(units)
      .values({ subjectId, slug: chapter.unit, name: chapter.unit.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()), displayOrder: 1 })
      .onConflictDoNothing()
      .returning({ id: units.id });
    const unitId = unit?.id ?? (await tx.select({ id: units.id }).from(units).where(and(eq(units.subjectId, subjectId), eq(units.slug, chapter.unit))))[0]!.id;
    const [row] = await tx
      .insert(chapters)
      .values({ subjectId, unitId, slug: chapter.slug, name: chapter.name, classLevel: chapter.classLevel, displayOrder: 1 })
      .returning({ id: chapters.id });
    chapterId = row!.id;
  }
  await tx.delete(topics).where(eq(topics.chapterId, chapterId));
  await tx
    .update(chapters)
    .set({ name: chapter.name, description: chapter.description, classLevel: chapter.classLevel, availability: "available" })
    .where(eq(chapters.id, chapterId));

  const publish = async (
    kind: "lesson" | "concept_notes" | "formula_sheet" | "lecture",
    topicId: string | null,
    slug: string,
    title: string,
    body: unknown,
  ) => {
    const checks = runContentChecks(kind, title, body);
    if (!allPassed(checks)) throw new Error(`Seed content failed checks (${slug}): ${JSON.stringify(checks.filter((c) => !c.passed))}`);
    const [item] = await tx.insert(contentItems).values({ kind, chapterId: chapterId!, topicId, slug, title }).returning();
    const now = new Date();
    const [version] = await tx
      .insert(contentVersions)
      .values({
        itemId: item!.id,
        versionNumber: 1,
        status: "published",
        provenance: "ai_generated",
        title,
        body,
        changeNote: "Initial version (pilot content).",
        authorId,
        submittedAt: now,
        reviewedById: reviewerId,
        reviewedAt: now,
        reviewNote: SEED_REVIEW_NOTE,
        publishedAt: now,
      })
      .returning();
    await tx.update(contentItems).set({ publishedVersionId: version!.id }).where(eq(contentItems.id, item!.id));
    await tx.insert(contentReviews).values({
      targetType: "content_version",
      targetId: version!.id,
      reviewerId,
      decision: "approved",
      notes: SEED_REVIEW_NOTE,
      automatedChecks: checks,
    });
    await indexPublishedVersion(tx, { versionId: version!.id, itemId: item!.id, chapterId: chapterId!, topicId, kind, title, body });
  };

  const topicIds = new Map<string, string>();
  const subtopicIds = new Map<string, string>();
  for (const [index, topic] of chapter.topics.entries()) {
    const [row] = await tx
      .insert(topics)
      .values({
        chapterId,
        slug: topic.slug,
        name: topic.name,
        displayOrder: index + 1,
        difficulty: topic.difficulty,
        estimatedMinutes: topic.estimatedMinutes,
        misconceptions: topic.misconceptions,
        keyFormulas: topic.keyFormulas,
        availability: "available",
      })
      .returning({ id: topics.id });
    const topicId = row!.id;
    topicIds.set(topic.slug, topicId);
    for (const exam of topic.exams) {
      await tx.insert(topicSyllabusMappings).values({ topicId, syllabusVersionId: syllabusVersionIds[exam], officialText: topic.officialText[exam] ?? null });
    }
    for (const [i, st] of topic.subtopics.entries()) {
      const [s] = await tx.insert(subtopics).values({ topicId, slug: st.slug, name: st.name, displayOrder: i + 1 }).returning({ id: subtopics.id });
      subtopicIds.set(`${topic.slug}/${st.slug}`, s!.id);
    }
    await tx.insert(learningObjectives).values(topic.objectives.map((statement, i) => ({ topicId, statement, displayOrder: i + 1 })));
    await publish("lesson", topicId, `${topic.slug}-lesson`, topic.lesson.title, { overview: topic.lesson.overview, sections: topic.lesson.sections });
    await publish("concept_notes", topicId, `${topic.slug}-notes`, `${topic.name}: concept notes`, { markdown: topic.notes });
  }
  for (const topic of chapter.topics) {
    for (const pre of topic.prerequisites) {
      await tx.insert(topicPrerequisites).values({ topicId: topicIds.get(topic.slug)!, prerequisiteTopicId: topicIds.get(pre)! });
    }
  }
  await publish("formula_sheet", null, `${chapter.slug}-formulas`, `${chapter.name}: formula sheet`, { markdown: chapter.formulaSheet });
  for (const [topicSlug, lecture] of Object.entries(chapter.lectures ?? {})) {
    const topicId = topicIds.get(topicSlug);
    if (!topicId) throw new Error(`Lecture for unknown topic ${topicSlug}`);
    await publish("lecture", topicId, `${topicSlug}-lecture`, lecture.title, { summary: lecture.summary, scenes: lecture.scenes });
  }

  const insertQuestion = async (q: QuestionContent, topicSlug: string, usage: "practice" | "assessment") => {
    const draft = toDraft(q);
    const checks = runQuestionChecks(draft);
    if (!checks.every((c) => c.passed)) throw new Error(`Seed question ${q.key} failed checks: ${JSON.stringify(checks.filter((c) => !c.passed))}`);
    const [question] = await tx
      .insert(questions)
      .values({
        key: q.key,
        subjectId,
        chapterId: chapterId!,
        topicId: topicIds.get(topicSlug)!,
        subtopicId: q.subtopic ? (subtopicIds.get(`${topicSlug}/${q.subtopic}`) ?? null) : null,
        usage,
        source: "original",
        createdById: authorId,
      })
      .returning({ id: questions.id });
    const version = await insertQuestionVersion(tx, {
      questionId: question!.id,
      versionNumber: 1,
      draft,
      status: "published",
      provenance: "ai_generated",
      authorId,
    });
    const now = new Date();
    await tx.update(questions).set({ publishedVersionId: version.id }).where(eq(questions.id, question!.id));
    await tx
      .update(questionVersions)
      .set({ submittedAt: now, reviewedById: reviewerId, reviewedAt: now, reviewNote: SEED_REVIEW_NOTE, publishedAt: now })
      .where(eq(questionVersions.id, version.id));
    await tx.insert(contentReviews).values({ targetType: "question_version", targetId: version.id, reviewerId, decision: "approved", notes: SEED_REVIEW_NOTE, automatedChecks: checks });
    return { questionId: question!.id, versionId: version.id };
  };

  for (const topic of chapter.topics) {
    for (const q of topic.practice) await insertQuestion(q, topic.slug, "practice");
  }

  const test = chapter.chapterTest;
  const [testRow] = await tx
    .insert(tests)
    .values({
      slug: test.slug,
      title: test.title,
      description: test.description,
      kind: "chapter",
      subjectId,
      chapterId,
      durationMinutes: test.durationMinutes,
      instructions: test.instructions,
      status: "published",
      createdById: authorId,
      publishedAt: new Date(),
    })
    .returning({ id: tests.id });
  let order = 0;
  for (const [si, section] of test.sections.entries()) {
    const [sectionRow] = await tx
      .insert(testSections)
      .values({ testId: testRow!.id, title: section.title, instructions: section.instructions, marking: section.marking, displayOrder: si + 1 })
      .returning({ id: testSections.id });
    for (const q of section.questions) {
      const { questionId, versionId } = await insertQuestion(q, q.topic!, "assessment");
      await tx.insert(testQuestions).values({ testId: testRow!.id, sectionId: sectionRow!.id, questionId, questionVersionId: versionId, displayOrder: ++order });
    }
  }
}
