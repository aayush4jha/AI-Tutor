import { and, asc, count, eq, inArray, isNotNull, ne, sql } from "drizzle-orm";
import { lectureBodySchema } from "@/lib/content/lecture-schema";
import { estimateLectureMinutes, lessonBodySchema, markdownBodySchema } from "@/lib/content/schemas";
import { routes } from "@/lib/routes";
import { getDb } from "@/server/db";
import {
  chapters,
  contentItems,
  contentVersions,
  learnerTopicMastery,
  learningObjectives,
  lectureAssets,
  lectureProgress,
  lessonProgress,
  questions,
  subjects,
  subtopics,
  syllabusVersions,
  testAttempts,
  tests,
  topicPrerequisites,
  topics,
  topicSyllabusMappings,
  units,
  users,
} from "@/server/db/schema";
import { notFound } from "@/server/platform/errors";

export type ExamCode = "jee_main" | "jee_advanced";

async function currentSyllabusVersions() {
  return getDb().select().from(syllabusVersions).where(eq(syllabusVersions.isCurrent, true));
}

/** Topic ids per exam for the current syllabus versions. */
export async function topicExamMap(topicIds?: string[]) {
  const versions = await currentSyllabusVersions();
  const rows = await getDb()
    .select({ topicId: topicSyllabusMappings.topicId, versionId: topicSyllabusMappings.syllabusVersionId })
    .from(topicSyllabusMappings)
    .where(
      and(
        inArray(topicSyllabusMappings.syllabusVersionId, versions.map((v) => v.id)),
        topicIds ? inArray(topicSyllabusMappings.topicId, topicIds.length ? topicIds : ["00000000-0000-0000-0000-000000000000"]) : undefined,
      ),
    );
  const examOf = new Map(versions.map((v) => [v.id, v.exam as ExamCode]));
  const map = new Map<string, ExamCode[]>();
  for (const r of rows) {
    const exam = examOf.get(r.versionId);
    if (!exam) continue;
    map.set(r.topicId, [...(map.get(r.topicId) ?? []), exam]);
  }
  return { map, versions };
}

/** Topics the student has studied: lesson completed or lecture watched to the end. */
export async function completedLessonTopicIds(userId: string): Promise<Set<string>> {
  const db = getDb();
  const [lessons, lectures] = await Promise.all([
    db
      .select({ topicId: contentItems.topicId })
      .from(lessonProgress)
      .innerJoin(contentItems, eq(contentItems.id, lessonProgress.contentItemId))
      .where(and(eq(lessonProgress.userId, userId), isNotNull(lessonProgress.completedAt))),
    db
      .select({ topicId: contentItems.topicId })
      .from(lectureProgress)
      .innerJoin(contentItems, eq(contentItems.id, lectureProgress.contentItemId))
      .where(and(eq(lectureProgress.userId, userId), isNotNull(lectureProgress.completedAt))),
  ]);
  return new Set([...lessons, ...lectures].map((r) => r.topicId).filter((id): id is string => !!id));
}

export type CatalogChapter = {
  id: string;
  slug: string;
  name: string;
  classLevel: number;
  availability: "planned" | "in_development" | "available";
  exams: ExamCode[];
  topicCount: number;
  completedTopics: number;
  href: string;
};

export type Catalog = {
  subjects: {
    id: string;
    slug: string;
    name: string;
    units: { id: string; slug: string; name: string; division: string | null; chapters: CatalogChapter[] }[];
    completion: Record<ExamCode, { completed: number; total: number }>;
  }[];
  completion: Record<ExamCode, { completed: number; total: number; year: number | null }>;
  availableChapters: number;
  totalChapters: number;
};

export async function getCatalog(userId: string): Promise<Catalog> {
  const db = getDb();
  const [subjectRows, unitRows, chapterRows, topicRows, { map: examMap, versions }, completed] = await Promise.all([
    db.select().from(subjects).orderBy(asc(subjects.displayOrder)),
    db.select().from(units).orderBy(asc(units.displayOrder)),
    db.select().from(chapters).orderBy(asc(chapters.displayOrder)),
    db.select({ id: topics.id, chapterId: topics.chapterId }).from(topics),
    topicExamMap(),
    completedLessonTopicIds(userId),
  ]);
  const topicsByChapter = new Map<string, string[]>();
  for (const t of topicRows) topicsByChapter.set(t.chapterId, [...(topicsByChapter.get(t.chapterId) ?? []), t.id]);

  const emptyCompletion = () => ({ jee_main: { completed: 0, total: 0 }, jee_advanced: { completed: 0, total: 0 } });
  const overall = emptyCompletion();

  const result = subjectRows.map((s) => {
    const completion = emptyCompletion();
    const subjectUnits = unitRows
      .filter((u) => u.subjectId === s.id)
      .map((u) => ({
        id: u.id,
        slug: u.slug,
        name: u.name,
        division: u.division,
        chapters: chapterRows
          .filter((c) => c.unitId === u.id)
          .map((c): CatalogChapter => {
            const topicIds = topicsByChapter.get(c.id) ?? [];
            const exams = new Set<ExamCode>();
            for (const id of topicIds) {
              const topicExams = examMap.get(id) ?? [];
              topicExams.forEach((e) => exams.add(e));
              for (const exam of topicExams) {
                completion[exam].total += 1;
                overall[exam].total += 1;
                if (completed.has(id)) {
                  completion[exam].completed += 1;
                  overall[exam].completed += 1;
                }
              }
            }
            return {
              id: c.id,
              slug: c.slug,
              name: c.name,
              classLevel: c.classLevel,
              availability: c.availability,
              exams: [...exams].sort(),
              topicCount: topicIds.length,
              completedTopics: topicIds.filter((id) => completed.has(id)).length,
              href: routes.chapter(s.slug, c.slug),
            };
          }),
      }))
      .filter((u) => u.chapters.length > 0);
    return { id: s.id, slug: s.slug, name: s.name, units: subjectUnits, completion };
  });

  const yearOf = (exam: ExamCode) => versions.find((v) => v.exam === exam)?.year ?? null;
  return {
    subjects: result,
    completion: {
      jee_main: { ...overall.jee_main, year: yearOf("jee_main") },
      jee_advanced: { ...overall.jee_advanced, year: yearOf("jee_advanced") },
    },
    availableChapters: chapterRows.filter((c) => c.availability === "available").length,
    totalChapters: chapterRows.length,
  };
}

export async function getChapterBySlugs(subjectSlug: string, chapterSlug: string) {
  const [row] = await getDb()
    .select({ chapter: chapters, subject: subjects, unit: units })
    .from(chapters)
    .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
    .innerJoin(units, eq(units.id, chapters.unitId))
    .where(and(eq(subjects.slug, subjectSlug), eq(chapters.slug, chapterSlug)))
    .limit(1);
  if (!row) throw notFound("Chapter");
  return row;
}

export type ChapterTopic = {
  id: string;
  slug: string;
  name: string;
  order: number;
  difficulty: number;
  estimatedMinutes: number;
  availability: "planned" | "in_development" | "available";
  exams: ExamCode[];
  href: string;
  lessonItemId: string | null;
  hasNotes: boolean;
  practiceCount: number;
  prerequisiteIds: string[];
  lesson: { furthestSection: number; sectionsTotal: number; completed: boolean; lastViewedAt: Date } | null;
  /** Published lecture, if any, with this student's progress. */
  lecture: { itemId: string; durationMs: number; positionMs: number; completed: boolean; updatedAt: Date | null } | null;
  /** Lesson completed or lecture watched to the end. */
  studied: boolean;
  mastery: { level: typeof learnerTopicMastery.$inferSelect.level; estimate: number; intervalLow: number; intervalHigh: number; evidenceCount: number } | null;
};

export async function getChapterTopics(chapterId: string, subjectSlug: string, chapterSlug: string, userId: string): Promise<ChapterTopic[]> {
  const db = getDb();
  const topicRows = await db.select().from(topics).where(eq(topics.chapterId, chapterId)).orderBy(asc(topics.displayOrder));
  const ids = topicRows.map((t) => t.id);
  if (ids.length === 0) return [];
  const [items, practice, prereqs, progress, mastery, { map: examMap }, lectureRows] = await Promise.all([
    db
      .select({ id: contentItems.id, kind: contentItems.kind, topicId: contentItems.topicId })
      .from(contentItems)
      .where(and(inArray(contentItems.topicId, ids), isNotNull(contentItems.publishedVersionId))),
    db
      .select({ topicId: questions.topicId, n: count() })
      .from(questions)
      .where(and(inArray(questions.topicId, ids), eq(questions.usage, "practice"), isNotNull(questions.publishedVersionId)))
      .groupBy(questions.topicId),
    db.select().from(topicPrerequisites).where(inArray(topicPrerequisites.topicId, ids)),
    db
      .select({ progress: lessonProgress, topicId: contentItems.topicId })
      .from(lessonProgress)
      .innerJoin(contentItems, eq(contentItems.id, lessonProgress.contentItemId))
      .where(and(eq(lessonProgress.userId, userId), inArray(contentItems.topicId, ids))),
    db.select().from(learnerTopicMastery).where(and(eq(learnerTopicMastery.userId, userId), inArray(learnerTopicMastery.topicId, ids))),
    topicExamMap(ids),
    db
      .select({ itemId: contentItems.id, topicId: contentItems.topicId, body: contentVersions.body, narrationMs: lectureAssets.durationMs, progress: lectureProgress })
      .from(contentItems)
      .innerJoin(contentVersions, eq(contentVersions.id, contentItems.publishedVersionId))
      .leftJoin(lectureAssets, and(eq(lectureAssets.contentVersionId, contentVersions.id), eq(lectureAssets.kind, "narration"), eq(lectureAssets.status, "ready")))
      .leftJoin(lectureProgress, and(eq(lectureProgress.contentItemId, contentItems.id), eq(lectureProgress.userId, userId)))
      .where(and(inArray(contentItems.topicId, ids), eq(contentItems.kind, "lecture"))),
  ]);
  return topicRows.map((t) => {
    const lec = lectureRows.find((r) => r.topicId === t.id);
    const lecture = lec
      ? {
          itemId: lec.itemId,
          durationMs: lec.narrationMs ?? Math.round(estimateLectureMinutes(lectureBodySchema.parse(lec.body)) * 60_000),
          positionMs: lec.progress?.positionMs ?? 0,
          completed: !!lec.progress?.completedAt,
          updatedAt: lec.progress?.updatedAt ?? null,
        }
      : null;
    const lessonItem = items.find((i) => i.topicId === t.id && i.kind === "lesson");
    const p = progress.find((r) => r.topicId === t.id)?.progress;
    const m = mastery.find((r) => r.topicId === t.id);
    return {
      id: t.id,
      slug: t.slug,
      name: t.name,
      order: t.displayOrder,
      difficulty: t.difficulty,
      estimatedMinutes: t.estimatedMinutes,
      availability: t.availability,
      exams: examMap.get(t.id) ?? [],
      href: routes.topic(subjectSlug, chapterSlug, t.slug),
      lessonItemId: lessonItem?.id ?? null,
      hasNotes: items.some((i) => i.topicId === t.id && i.kind === "concept_notes"),
      practiceCount: practice.find((r) => r.topicId === t.id)?.n ?? 0,
      prerequisiteIds: prereqs.filter((r) => r.topicId === t.id).map((r) => r.prerequisiteTopicId),
      lesson: p ? { furthestSection: p.furthestSection, sectionsTotal: p.sectionsTotal, completed: !!p.completedAt, lastViewedAt: p.lastViewedAt } : null,
      lecture,
      studied: !!p?.completedAt || !!lecture?.completed,
      mastery: m ? { level: m.level, estimate: m.estimate, intervalLow: m.intervalLow, intervalHigh: m.intervalHigh, evidenceCount: m.evidenceCount } : null,
    };
  });
}

export async function getChapterTests(chapterId: string, userId: string) {
  const db = getDb();
  const rows = await db
    .select()
    .from(tests)
    .where(and(eq(tests.chapterId, chapterId), eq(tests.status, "published")));
  return Promise.all(
    rows.map(async (t) => {
      const attempts = await db
        .select({ id: testAttempts.id, status: testAttempts.status, score: testAttempts.score, maxScore: testAttempts.maxScore, submittedAt: testAttempts.submittedAt })
        .from(testAttempts)
        .where(and(eq(testAttempts.testId, t.id), eq(testAttempts.userId, userId)))
        .orderBy(sql`${testAttempts.createdAt} desc`);
      return { test: t, attempts };
    }),
  );
}

export async function getPublishedMaterial(chapterId: string, kind: "formula_sheet" | "concept_notes" | "revision_notes", topicId: string | null) {
  const [row] = await getDb()
    .select({ item: contentItems, version: contentVersions, reviewer: users.name })
    .from(contentItems)
    .innerJoin(contentVersions, eq(contentVersions.id, contentItems.publishedVersionId))
    .leftJoin(users, eq(users.id, contentVersions.reviewedById))
    .where(
      and(
        eq(contentItems.chapterId, chapterId),
        eq(contentItems.kind, kind),
        topicId ? eq(contentItems.topicId, topicId) : sql`${contentItems.topicId} is null`,
      ),
    )
    .limit(1);
  if (!row) return null;
  const body = markdownBodySchema.parse(row.version.body);
  return { itemId: row.item.id, title: row.version.title, markdown: body.markdown, version: row.version, reviewerName: row.reviewer };
}

export async function getTopicPage(subjectSlug: string, chapterSlug: string, topicSlug: string) {
  const { chapter, subject, unit } = await getChapterBySlugs(subjectSlug, chapterSlug);
  const db = getDb();
  const [topic] = await db
    .select()
    .from(topics)
    .where(and(eq(topics.chapterId, chapter.id), eq(topics.slug, topicSlug)))
    .limit(1);
  if (!topic) throw notFound("Topic");
  const [objectives, subs, prereqRows, siblings, lessonRow, { map: examMap }] = await Promise.all([
    db.select().from(learningObjectives).where(eq(learningObjectives.topicId, topic.id)).orderBy(asc(learningObjectives.displayOrder)),
    db.select().from(subtopics).where(eq(subtopics.topicId, topic.id)).orderBy(asc(subtopics.displayOrder)),
    db
      .select({ id: topics.id, slug: topics.slug, name: topics.name, chapterSlug: chapters.slug, subjectSlug: subjects.slug })
      .from(topicPrerequisites)
      .innerJoin(topics, eq(topics.id, topicPrerequisites.prerequisiteTopicId))
      .innerJoin(chapters, eq(chapters.id, topics.chapterId))
      .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
      .where(eq(topicPrerequisites.topicId, topic.id)),
    db.select({ slug: topics.slug, name: topics.name, order: topics.displayOrder }).from(topics).where(eq(topics.chapterId, chapter.id)).orderBy(asc(topics.displayOrder)),
    db
      .select({ item: contentItems, version: contentVersions, reviewer: users.name })
      .from(contentItems)
      .innerJoin(contentVersions, eq(contentVersions.id, contentItems.publishedVersionId))
      .leftJoin(users, eq(users.id, contentVersions.reviewedById))
      .where(and(eq(contentItems.topicId, topic.id), eq(contentItems.kind, "lesson")))
      .limit(1),
    topicExamMap([topic.id]),
  ]);
  const index = siblings.findIndex((s) => s.slug === topic.slug);
  const lesson = lessonRow[0]
    ? {
        itemId: lessonRow[0].item.id,
        title: lessonRow[0].version.title,
        body: lessonBodySchema.parse(lessonRow[0].version.body),
        versionNumber: lessonRow[0].version.versionNumber,
        provenance: lessonRow[0].version.provenance,
        reviewedAt: lessonRow[0].version.reviewedAt,
        reviewNote: lessonRow[0].version.reviewNote,
        reviewerName: lessonRow[0].reviewer,
        publishedAt: lessonRow[0].version.publishedAt,
      }
    : null;
  const prev = index > 0 ? siblings[index - 1] : undefined;
  const next = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : undefined;
  return {
    subject,
    unit,
    chapter,
    topic,
    exams: examMap.get(topic.id) ?? [],
    objectives: objectives.map((o) => o.statement),
    subtopics: subs,
    prerequisites: prereqRows.map((p) => ({ ...p, href: routes.topic(p.subjectSlug, p.chapterSlug, p.slug) })),
    lesson,
    prev: prev ? { name: prev.name, href: routes.topic(subject.slug, chapter.slug, prev.slug) } : null,
    next: next ? { name: next.name, href: routes.topic(subject.slug, chapter.slug, next.slug) } : null,
  };
}

/** Lightweight list for pickers (doubt topic selector, admin filters). */
export async function listAvailableTopics() {
  return getDb()
    .select({
      id: topics.id,
      name: topics.name,
      slug: topics.slug,
      chapterName: chapters.name,
      chapterSlug: chapters.slug,
      subjectName: subjects.name,
      subjectSlug: subjects.slug,
    })
    .from(topics)
    .innerJoin(chapters, eq(chapters.id, topics.chapterId))
    .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
    .where(ne(topics.availability, "planned"))
    .orderBy(asc(subjects.displayOrder), asc(chapters.displayOrder), asc(topics.displayOrder));
}
