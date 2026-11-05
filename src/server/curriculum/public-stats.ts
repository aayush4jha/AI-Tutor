import { and, count, eq, isNotNull } from "drizzle-orm";
import { getDb } from "@/server/db";
import { chapters, contentItems, questions, subjects, syllabusVersions, tests, topics } from "@/server/db/schema";

/** Live counts for the public landing page — nothing here is hard-coded. */
export async function getPublicStats() {
  const db = getDb();
  const [versions, [chapterTotal], [topicTotal], available] = await Promise.all([
    db.select().from(syllabusVersions).where(eq(syllabusVersions.isCurrent, true)),
    db.select({ n: count() }).from(chapters),
    db.select({ n: count() }).from(topics),
    db
      .select({ id: chapters.id, name: chapters.name, slug: chapters.slug, subject: subjects.name, subjectSlug: subjects.slug })
      .from(chapters)
      .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
      .where(eq(chapters.availability, "available")),
  ]);
  const pilot = await Promise.all(
    available.map(async (c) => {
      const [[t], [lessons], [practice], [chapterTests]] = await Promise.all([
        db.select({ n: count() }).from(topics).where(eq(topics.chapterId, c.id)),
        db.select({ n: count() }).from(contentItems).where(and(eq(contentItems.chapterId, c.id), eq(contentItems.kind, "lesson"), isNotNull(contentItems.publishedVersionId))),
        db.select({ n: count() }).from(questions).where(and(eq(questions.chapterId, c.id), eq(questions.usage, "practice"), isNotNull(questions.publishedVersionId))),
        db.select({ n: count() }).from(tests).where(and(eq(tests.chapterId, c.id), eq(tests.status, "published"))),
      ]);
      return { ...c, topics: t?.n ?? 0, lessons: lessons?.n ?? 0, practice: practice?.n ?? 0, tests: chapterTests?.n ?? 0 };
    }),
  );
  return {
    syllabus: versions.map((v) => ({ exam: v.exam, year: v.year })),
    chapterTotal: chapterTotal?.n ?? 0,
    topicTotal: topicTotal?.n ?? 0,
    pilot,
  };
}
