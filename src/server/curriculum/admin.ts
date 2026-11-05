import { and, asc, count, eq, inArray, isNotNull } from "drizzle-orm";
import { z } from "zod";
import { assertCan, type Actor } from "@/server/auth/permissions";
import { getDb } from "@/server/db";
import {
  chapters,
  contentItems,
  questions,
  subjects,
  syllabusVersions,
  tests,
  topicPrerequisites,
  topics,
  topicSyllabusMappings,
  units,
} from "@/server/db/schema";
import { recordAudit } from "@/server/governance/audit";
import { invalid, notFound } from "@/server/platform/errors";

export const MIN_PRACTICE_QUESTIONS = 5;

export async function getAdminCurriculum() {
  const db = getDb();
  const [subjectRows, unitRows, chapterRows, topicCounts] = await Promise.all([
    db.select().from(subjects).orderBy(asc(subjects.displayOrder)),
    db.select().from(units).orderBy(asc(units.displayOrder)),
    db.select().from(chapters).orderBy(asc(chapters.displayOrder)),
    db.select({ chapterId: topics.chapterId, n: count() }).from(topics).groupBy(topics.chapterId),
  ]);
  return subjectRows.map((s) => ({
    ...s,
    units: unitRows
      .filter((u) => u.subjectId === s.id)
      .map((u) => ({
        ...u,
        chapters: chapterRows
          .filter((c) => c.unitId === u.id)
          .map((c) => ({ ...c, topicCount: topicCounts.find((t) => t.chapterId === c.id)?.n ?? 0 })),
      })),
  }));
}

export async function getAdminChapter(chapterId: string) {
  const db = getDb();
  const [chapter] = await db
    .select({ chapter: chapters, subjectName: subjects.name, subjectSlug: subjects.slug })
    .from(chapters)
    .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
    .where(eq(chapters.id, chapterId));
  if (!chapter) throw notFound("Chapter");
  const topicRows = await db.select().from(topics).where(eq(topics.chapterId, chapterId)).orderBy(asc(topics.displayOrder));
  const ids = topicRows.map((t) => t.id);
  const prereqs = ids.length ? await db.select().from(topicPrerequisites).where(inArray(topicPrerequisites.topicId, ids)) : [];
  return { ...chapter, topics: topicRows.map((t) => ({ ...t, prerequisiteIds: prereqs.filter((p) => p.topicId === t.id).map((p) => p.prerequisiteTopicId) })) };
}

export const topicUpdateSchema = z.object({
  name: z.string().trim().min(2).max(120),
  difficulty: z.coerce.number().int().min(1).max(5),
  estimatedMinutes: z.coerce.number().int().min(5).max(600),
  availability: z.enum(["planned", "in_development", "available"]),
  prerequisiteIds: z.array(z.uuid()).max(20),
});

/** Would adding these prerequisites create a cycle? Walks the existing graph from each new prerequisite. */
async function createsCycle(topicId: string, prerequisiteIds: string[]) {
  const edges = await getDb().select().from(topicPrerequisites);
  const graph = new Map<string, string[]>();
  for (const e of edges) if (e.topicId !== topicId) graph.set(e.topicId, [...(graph.get(e.topicId) ?? []), e.prerequisiteTopicId]);
  graph.set(topicId, prerequisiteIds);
  const seen = new Set<string>();
  const stack = [...prerequisiteIds];
  while (stack.length) {
    const current = stack.pop()!;
    if (current === topicId) return true;
    if (seen.has(current)) continue;
    seen.add(current);
    stack.push(...(graph.get(current) ?? []));
  }
  return false;
}

export async function updateTopic(actor: Actor, topicId: string, raw: z.input<typeof topicUpdateSchema>) {
  assertCan(actor, "curriculum.manage");
  const input = topicUpdateSchema.parse(raw);
  const db = getDb();
  const [before] = await db.select().from(topics).where(eq(topics.id, topicId));
  if (!before) throw notFound("Topic");
  const prerequisiteIds = [...new Set(input.prerequisiteIds)];
  if (prerequisiteIds.includes(topicId)) throw invalid("A topic can't be its own prerequisite.");
  if (await createsCycle(topicId, prerequisiteIds)) throw invalid("Those prerequisites would create a cycle.");
  await db.transaction(async (tx) => {
    await tx
      .update(topics)
      .set({ name: input.name, difficulty: input.difficulty, estimatedMinutes: input.estimatedMinutes, availability: input.availability })
      .where(eq(topics.id, topicId));
    await tx.delete(topicPrerequisites).where(eq(topicPrerequisites.topicId, topicId));
    if (prerequisiteIds.length) {
      await tx.insert(topicPrerequisites).values(prerequisiteIds.map((id) => ({ topicId, prerequisiteTopicId: id })));
    }
    await recordAudit(tx, {
      actorId: actor.id,
      action: "curriculum.topic_updated",
      entityType: "topic",
      entityId: topicId,
      summary: `Updated topic "${input.name}"`,
      before: { name: before.name, difficulty: before.difficulty, estimatedMinutes: before.estimatedMinutes, availability: before.availability },
      after: { ...input, prerequisiteIds },
    });
  });
}

export async function setChapterAvailability(actor: Actor, chapterId: string, availability: "planned" | "in_development" | "available") {
  assertCan(actor, "curriculum.manage");
  const db = getDb();
  const [before] = await db.select().from(chapters).where(eq(chapters.id, chapterId));
  if (!before) throw notFound("Chapter");
  await db.transaction(async (tx) => {
    await tx.update(chapters).set({ availability }).where(eq(chapters.id, chapterId));
    await recordAudit(tx, {
      actorId: actor.id,
      action: "curriculum.chapter_availability",
      entityType: "chapter",
      entityId: chapterId,
      summary: `"${before.name}" availability: ${before.availability} → ${availability}`,
      before: { availability: before.availability },
      after: { availability },
    });
  });
}

export type AuditIssue = {
  severity: "error" | "warning";
  kind: "missing_lesson" | "missing_notes" | "thin_question_bank" | "missing_test" | "unmapped_topic" | "prerequisite" | "missing_formula_sheet";
  where: string;
  message: string;
  href: string;
};

/**
 * Curriculum audit: for chapters marked available, everything a student needs must exist; for the whole
 * syllabus, every topic must map to a current official syllabus and prerequisites must be sound.
 */
export async function runCurriculumAudit(): Promise<AuditIssue[]> {
  const db = getDb();
  const issues: AuditIssue[] = [];
  const allTopics = await db
    .select({ id: topics.id, name: topics.name, chapterId: topics.chapterId, order: topics.displayOrder, chapterName: chapters.name, chapterOrder: chapters.displayOrder, availability: chapters.availability })
    .from(topics)
    .innerJoin(chapters, eq(chapters.id, topics.chapterId));
  const currentVersions = await db.select({ id: syllabusVersions.id }).from(syllabusVersions).where(eq(syllabusVersions.isCurrent, true));
  const mapped = new Set(
    (
      await db
        .select({ topicId: topicSyllabusMappings.topicId })
        .from(topicSyllabusMappings)
        .where(inArray(topicSyllabusMappings.syllabusVersionId, currentVersions.map((v) => v.id)))
    ).map((r) => r.topicId),
  );
  for (const t of allTopics) {
    if (!mapped.has(t.id)) {
      issues.push({ severity: "warning", kind: "unmapped_topic", where: `${t.chapterName} › ${t.name}`, message: "Not mapped to any current official syllabus.", href: `/admin/curriculum/${t.chapterId}` });
    }
  }

  const available = await db.select().from(chapters).where(eq(chapters.availability, "available"));
  for (const chapter of available) {
    const href = `/admin/curriculum/${chapter.id}`;
    const chapterTopics = allTopics.filter((t) => t.chapterId === chapter.id);
    const items = await db
      .select({ kind: contentItems.kind, topicId: contentItems.topicId })
      .from(contentItems)
      .where(and(eq(contentItems.chapterId, chapter.id), isNotNull(contentItems.publishedVersionId)));
    const practice = await db
      .select({ topicId: questions.topicId, n: count() })
      .from(questions)
      .where(and(eq(questions.chapterId, chapter.id), eq(questions.usage, "practice"), isNotNull(questions.publishedVersionId)))
      .groupBy(questions.topicId);
    for (const t of chapterTopics) {
      const where = `${chapter.name} › ${t.name}`;
      if (!items.some((i) => i.topicId === t.id && i.kind === "lesson")) issues.push({ severity: "error", kind: "missing_lesson", where, message: "No published lesson.", href });
      if (!items.some((i) => i.topicId === t.id && i.kind === "concept_notes")) issues.push({ severity: "warning", kind: "missing_notes", where, message: "No published concept notes.", href });
      const n = practice.find((p) => p.topicId === t.id)?.n ?? 0;
      if (n < MIN_PRACTICE_QUESTIONS) {
        issues.push({ severity: n === 0 ? "error" : "warning", kind: "thin_question_bank", where, message: `${n} published practice question${n === 1 ? "" : "s"} (minimum ${MIN_PRACTICE_QUESTIONS}).`, href: `/admin/questions?topic=${t.id}` });
      }
    }
    if (!items.some((i) => i.kind === "formula_sheet" && i.topicId === null)) issues.push({ severity: "warning", kind: "missing_formula_sheet", where: chapter.name, message: "No published formula sheet.", href });
    const [testCount] = await db.select({ n: count() }).from(tests).where(and(eq(tests.chapterId, chapter.id), eq(tests.status, "published")));
    if (!testCount?.n) issues.push({ severity: "error", kind: "missing_test", where: chapter.name, message: "No published chapter test.", href });
  }

  const edges = await db.select().from(topicPrerequisites);
  const byId = new Map(allTopics.map((t) => [t.id, t]));
  for (const e of edges) {
    const topic = byId.get(e.topicId);
    const pre = byId.get(e.prerequisiteTopicId);
    if (!topic || !pre) continue;
    if (topic.availability === "available" && pre.availability !== "available") {
      issues.push({ severity: "warning", kind: "prerequisite", where: `${topic.chapterName} › ${topic.name}`, message: `Prerequisite "${pre.name}" is in a chapter that isn't available to students yet.`, href: `/admin/curriculum/${topic.chapterId}` });
    }
    if (pre.chapterId === topic.chapterId && pre.order > topic.order) {
      issues.push({ severity: "warning", kind: "prerequisite", where: `${topic.chapterName} › ${topic.name}`, message: `Prerequisite "${pre.name}" is taught later in the same chapter.`, href: `/admin/curriculum/${topic.chapterId}` });
    }
  }
  return issues.sort((a, b) => (a.severity === b.severity ? 0 : a.severity === "error" ? -1 : 1));
}
