import { eq } from "drizzle-orm";
import type { ChapterContent } from "@content/types";
import type { Database } from "@/server/db";
import { chapters, subjects, syllabusVersions, users } from "@/server/db/schema";
import { DEMO_USERS } from "./demo-users";
import { importChapter } from "./index";

/**
 * Adds newly authored chapters to an existing database (no reset, so student data stays): every authored chapter
 * whose syllabus chapter is still "planned" is imported exactly as the seed would. Chapters already available are
 * left alone; edit those through the content review workflow instead.
 */
export async function syncAuthoredChapters(db: Database, authored: ChapterContent[], log: (line: string) => void = () => {}) {
  return db.transaction(async (tx) => {
    const subjectRows = await tx.select().from(subjects);
    const subjectIds = new Map(subjectRows.map((s) => [s.slug, s.id]));
    const chapterRows = await tx.select({ id: chapters.id, slug: chapters.slug, subjectId: chapters.subjectId, availability: chapters.availability }).from(chapters);
    const slugOf = new Map(subjectRows.map((s) => [s.id, s.slug]));
    const chapterIds = new Map(chapterRows.map((c) => [`${slugOf.get(c.subjectId)}/${c.slug}`, c.id]));
    const available = new Set(chapterRows.filter((c) => c.availability === "available").map((c) => `${slugOf.get(c.subjectId)}/${c.slug}`));
    const versions = await tx.select().from(syllabusVersions).where(eq(syllabusVersions.isCurrent, true));
    const syllabusVersionIds = Object.fromEntries(versions.map((v) => [v.exam, v.id])) as Record<"jee_main" | "jee_advanced", string>;
    const people = await tx.select({ id: users.id, email: users.email }).from(users);
    const idOf = (email: string) => people.find((p) => p.email === email)?.id ?? null;
    const added: string[] = [];
    for (const chapter of authored) {
      const key = `${chapter.subject}/${chapter.slug}`;
      if (available.has(key)) continue;
      await importChapter(tx, {
        chapter,
        subjectIds,
        chapterIds,
        syllabusVersionIds,
        authorId: idOf(DEMO_USERS.educator.email),
        reviewerId: idOf(DEMO_USERS.reviewer.email),
      });
      added.push(key);
      log(`added ${key}`);
    }
    return added;
  });
}
