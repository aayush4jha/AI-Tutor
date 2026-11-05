import { and, asc, eq } from "drizzle-orm";
import { addDays, type IsoDate, startOfWeek, weekday } from "@/lib/planning/calendar";
import { type CoursePlan, generatePlan, type PlanBlock, type PlanChapter } from "@/lib/planning/planner";
import type { SubjectSlug } from "@/lib/planning/sequence";
import { defaultSettings, type PlanSettings, planSettingsSchema } from "@/lib/planning/settings";
import { routes } from "@/lib/routes";
import { completedLessonTopicIds, topicExamMap } from "@/server/curriculum/queries";
import { getDb } from "@/server/db";
import { chapters, studyPlanProgress, studyPlans, subjects, testAttempts, tests, topics } from "@/server/db/schema";
import { invalid } from "@/server/platform/errors";

/** Today's date in India (the calendar students live by). */
export function todayInIndia(now = new Date()): IsoDate {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

/** Topic keys are "chapter/topic": topic slugs only need to be unique within a chapter. */
export const topicKey = (chapterSlug: string, topicSlug: string) => `${chapterSlug}/${topicSlug}`;

export type PlanLinks = {
  chapters: Record<string, { id: string; name: string; subject: SubjectSlug; href: string; available: boolean }>;
  topics: Record<string, { id: string; name: string; href: string; practiceHref: string; available: boolean }>;
};

/** The whole syllabus in planner form, with links to whatever content is published. */
export async function loadPlanSyllabus(): Promise<{ chapters: PlanChapter[]; links: PlanLinks }> {
  const db = getDb();
  const [chapterRows, topicRows, { map: exams }] = await Promise.all([
    db
      .select({ chapter: chapters, subjectSlug: subjects.slug })
      .from(chapters)
      .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
      .orderBy(asc(chapters.displayOrder)),
    db.select().from(topics).orderBy(asc(topics.displayOrder)),
    topicExamMap(),
  ]);
  const links: PlanLinks = { chapters: {}, topics: {} };
  const out: PlanChapter[] = [];
  for (const { chapter, subjectSlug } of chapterRows) {
    if (subjectSlug !== "physics" && subjectSlug !== "chemistry" && subjectSlug !== "mathematics") continue;
    const available = chapter.availability === "available";
    links.chapters[chapter.slug] = { id: chapter.id, name: chapter.name, subject: subjectSlug, href: routes.chapter(subjectSlug, chapter.slug), available };
    const chapterTopics = topicRows.filter((t) => t.chapterId === chapter.id);
    for (const t of chapterTopics) {
      links.topics[topicKey(chapter.slug, t.slug)] = {
        id: t.id,
        name: t.name,
        href: routes.topic(subjectSlug, chapter.slug, t.slug),
        practiceHref: routes.topicPractice(subjectSlug, chapter.slug, t.slug),
        available: available && t.availability === "available",
      };
    }
    out.push({
      slug: chapter.slug,
      name: chapter.name,
      subject: subjectSlug,
      classLevel: chapter.classLevel === 12 ? 12 : 11,
      topics: chapterTopics.map((t) => ({
        slug: topicKey(chapter.slug, t.slug),
        name: t.name,
        exams: (exams.get(t.id) ?? ["jee_main", "jee_advanced"]).map((e) => e),
      })),
    });
  }
  return { chapters: out, links };
}

type Student = { id: string; profile: { classStatus: string | null; targetYear: number | null; targetExam: string | null } };

async function storedPlan(userId: string) {
  const [row] = await getDb().select().from(studyPlans).where(eq(studyPlans.userId, userId)).limit(1);
  return row ?? null;
}

/** The student's settings: saved ones, or defaults from their profile until they save their own. */
export async function getPlanSettings(user: Student, today = todayInIndia()): Promise<{ settings: PlanSettings; saved: boolean; covered: string[] }> {
  const row = await storedPlan(user.id);
  const parsed = row ? planSettingsSchema.safeParse(row.settings) : null;
  if (row && parsed?.success) return { settings: parsed.data, saved: true, covered: row.coveredTopics };
  return { settings: defaultSettings(user.profile, today), saved: false, covered: row?.coveredTopics ?? [] };
}

export type ItemState = "done" | "skipped" | "missed" | "due" | "upcoming";

export type StudentPlan = {
  plan: CoursePlan;
  saved: boolean;
  today: IsoDate;
  links: PlanLinks;
  status: Record<string, "done" | "skipped">;
  summary: { classesDue: number; classesDone: number; testsDue: number; testsDone: number; behind: number };
};

const ACADEMIC = new Set(["class", "topic_test", "test", "practice", "revision"]);

/**
 * The student's plan with progress. A class counts as done when the student ticks it or has studied every topic
 * it covered (lesson finished or lecture watched); a test when they have submitted the test assembled for it.
 */
export async function getStudentPlan(user: Student, today = todayInIndia()): Promise<StudentPlan> {
  const [{ settings, saved, covered }, syllabus, ticks, studied, planTests] = await Promise.all([
    getPlanSettings(user, today),
    loadPlanSyllabus(),
    getDb().select().from(studyPlanProgress).where(eq(studyPlanProgress.userId, user.id)),
    completedLessonTopicIds(user.id),
    getDb()
      .select({ slug: tests.slug, status: testAttempts.status })
      .from(tests)
      .innerJoin(testAttempts, and(eq(testAttempts.testId, tests.id), eq(testAttempts.userId, user.id)))
      .where(eq(tests.ownerId, user.id)),
  ]);
  const plan = generatePlan(settings, syllabus.chapters, { coveredTopics: new Set(covered) });
  const status: Record<string, "done" | "skipped"> = {};
  for (const t of ticks) status[t.itemKey] = t.status;
  const studiedKeys = new Set(Object.entries(syllabus.links.topics).filter(([, v]) => studied.has(v.id)).map(([k]) => k));
  const submitted = new Set(planTests.filter((t) => t.status !== "in_progress").map((t) => t.slug));
  for (const day of plan.days) {
    for (const b of day.blocks) {
      if (status[b.key]) continue;
      if (b.kind === "class" && b.topicSlugs?.length && b.topicSlugs.every((k) => studiedKeys.has(k))) status[b.key] = "done";
      if (b.test && submitted.has(planTestSlug(user.id, b.key))) status[b.key] = "done";
    }
  }
  const past = plan.days.filter((d) => d.date < today).flatMap((d) => d.blocks);
  const classesDue = past.filter((b) => b.kind === "class");
  const testsDue = past.filter((b) => b.kind === "test" || b.kind === "topic_test");
  const recent = plan.days.filter((d) => d.date < today && d.date >= addDays(today, -21)).flatMap((d) => d.blocks).filter((b) => b.kind === "class");
  return {
    plan,
    saved,
    today,
    links: syllabus.links,
    status,
    summary: {
      classesDue: classesDue.length,
      classesDone: classesDue.filter((b) => status[b.key] === "done").length,
      testsDue: testsDue.length,
      testsDone: testsDue.filter((b) => status[b.key] === "done").length,
      behind: recent.filter((b) => !status[b.key]).length,
    },
  };
}

export function itemState(block: PlanBlock, status: StudentPlan["status"], today: IsoDate): ItemState {
  const s = status[block.key];
  if (s) return s;
  if (!block.trackable) return block.date < today ? "done" : "upcoming";
  if (block.date < today) return ACADEMIC.has(block.kind) ? "missed" : "done";
  return block.date === today ? "due" : "upcoming";
}

/** The slug of the test assembled for one plan item (one per student and item). */
export function planTestSlug(userId: string, itemKey: string) {
  let h = 0;
  for (const ch of itemKey) h = (Math.imul(h, 31) + ch.charCodeAt(0)) | 0;
  return `plan-${userId.slice(0, 8)}-${(h >>> 0).toString(36)}-${itemKey.replace(/[^a-z0-9]+/gi, "-").slice(0, 60).toLowerCase()}`;
}

export async function savePlanSettings(userId: string, raw: unknown) {
  const settings = planSettingsSchema.parse(raw);
  await getDb()
    .insert(studyPlans)
    .values({ userId, settings })
    .onConflictDoUpdate({ target: studyPlans.userId, set: { settings } });
  return settings;
}

export async function setPlanItemStatus(userId: string, input: { key: string; date: string; status: "done" | "skipped" | null }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date) || input.key.length > 200) throw invalid("Unknown plan item.");
  const db = getDb();
  if (input.status === null) {
    await db.delete(studyPlanProgress).where(and(eq(studyPlanProgress.userId, userId), eq(studyPlanProgress.itemKey, input.key)));
    return;
  }
  await db
    .insert(studyPlanProgress)
    .values({ userId, itemKey: input.key, itemDate: input.date, status: input.status })
    .onConflictDoUpdate({ target: [studyPlanProgress.userId, studyPlanProgress.itemKey], set: { status: input.status, itemDate: input.date } });
}

/**
 * Falling behind is normal; cramming to catch up is not. Re-planning restarts the plan next Monday, leaving out
 * every topic already covered (ticked classes and studied lessons), and spreads the rest over the time left.
 */
export async function replanFromNextWeek(user: Student, today = todayInIndia()) {
  const current = await getStudentPlan(user, today);
  const coveredByTicks = current.plan.days
    .flatMap((d) => d.blocks)
    .filter((b) => b.kind === "class" && current.status[b.key] === "done")
    .flatMap((b) => b.topicSlugs ?? []);
  const studied = await completedLessonTopicIds(user.id);
  const coveredByStudy = Object.entries(current.links.topics).filter(([, v]) => studied.has(v.id)).map(([k]) => k);
  const previous = (await storedPlan(user.id))?.coveredTopics ?? [];
  const covered = [...new Set([...previous, ...coveredByTicks, ...coveredByStudy])];
  const nextMonday = weekday(today) === 1 ? today : addDays(startOfWeek(today), 7);
  const settings = { ...current.plan.settings, startDate: nextMonday > current.plan.settings.startDate ? nextMonday : current.plan.settings.startDate };
  await getDb()
    .insert(studyPlans)
    .values({ userId: user.id, settings, coveredTopics: covered, replannedAt: new Date() })
    .onConflictDoUpdate({ target: studyPlans.userId, set: { settings, coveredTopics: covered, replannedAt: new Date() } });
  return { covered: covered.length, startDate: settings.startDate };
}
