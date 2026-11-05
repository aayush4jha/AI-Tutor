import { and, asc, desc, eq, gte, inArray, ne, sql } from "drizzle-orm";
import { finalizeAttempt, SAVE_GRACE_MS } from "@/server/assessment/tests";
import { getCatalog, getChapterTopics } from "@/server/curriculum/queries";
import { getDb } from "@/server/db";
import { chapters, learningEvents, subjects, testAttempts, tests } from "@/server/db/schema";
import { recommendNextSteps, type TopicSnapshot } from "./recommendations";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Local calendar day key in the given IANA zone (students are in India by default). */
export function dayKey(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

export async function getStudyTopicsSnapshot(userId: string) {
  const db = getDb();
  const available = await db
    .select({ id: chapters.id, slug: chapters.slug, name: chapters.name, order: chapters.displayOrder, subjectSlug: subjects.slug, subjectOrder: subjects.displayOrder })
    .from(chapters)
    .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
    .where(eq(chapters.availability, "available"))
    .orderBy(asc(subjects.displayOrder), asc(chapters.displayOrder));
  const perChapter = await Promise.all(
    available.map(async (c) => ({ chapter: c, topics: await getChapterTopics(c.id, c.subjectSlug, c.slug, userId) })),
  );
  return perChapter;
}

/** A test whose deadline has passed is scored now rather than offered as "resume". */
async function finalizeExpiredAttempts(userId: string) {
  const db = getDb();
  const running = await db
    .select()
    .from(testAttempts)
    .where(and(eq(testAttempts.userId, userId), eq(testAttempts.status, "in_progress")));
  for (const attempt of running) {
    if (attempt.deadlineAt.getTime() + SAVE_GRACE_MS < Date.now()) {
      await db.transaction((tx) => finalizeAttempt(tx, attempt, "auto_submitted"));
    }
  }
}

export async function getDashboard(userId: string, targetExam: "jee_main" | "jee_main_advanced", timeZone = "Asia/Kolkata") {
  const db = getDb();
  await finalizeExpiredAttempts(userId);
  const now = new Date();
  const [perChapter, catalog, inProgress, recentAttempts, chapterTests, weekEvents] = await Promise.all([
    getStudyTopicsSnapshot(userId),
    getCatalog(userId),
    db
      .select({ attempt: testAttempts, title: tests.title })
      .from(testAttempts)
      .innerJoin(tests, eq(tests.id, testAttempts.testId))
      .where(and(eq(testAttempts.userId, userId), eq(testAttempts.status, "in_progress")))
      .limit(1),
    db
      .select({ attempt: testAttempts, title: tests.title })
      .from(testAttempts)
      .innerJoin(tests, eq(tests.id, testAttempts.testId))
      .where(and(eq(testAttempts.userId, userId), ne(testAttempts.status, "in_progress")))
      .orderBy(desc(testAttempts.submittedAt))
      .limit(3),
    db
      .select({ id: tests.id, title: tests.title, chapterId: tests.chapterId, chapterName: chapters.name })
      .from(tests)
      .innerJoin(chapters, eq(chapters.id, tests.chapterId))
      .where(and(eq(tests.status, "published"), eq(tests.kind, "chapter"))),
    db
      .select({ type: learningEvents.type, occurredAt: learningEvents.occurredAt, payload: learningEvents.payload })
      .from(learningEvents)
      .where(and(eq(learningEvents.userId, userId), gte(learningEvents.occurredAt, new Date(now.getTime() - 7 * DAY_MS)))),
  ]);

  const attemptCounts = chapterTests.length
    ? await db
        .select({ testId: testAttempts.testId, n: sql<number>`count(*)::int` })
        .from(testAttempts)
        .where(and(eq(testAttempts.userId, userId), inArray(testAttempts.testId, chapterTests.map((t) => t.id))))
        .groupBy(testAttempts.testId)
    : [];

  let order = 0;
  const topics: TopicSnapshot[] = perChapter.flatMap(({ chapter, topics }) =>
    topics.map((t) => ({
      id: t.id,
      name: t.name,
      href: t.href,
      chapterId: chapter.id,
      chapterName: chapter.name,
      order: ++order,
      prerequisiteIds: t.prerequisiteIds,
      hasLesson: !!t.lessonItemId,
      practiceCount: t.practiceCount,
      exams: t.exams,
      lesson: t.lesson,
      lecture: t.lecture ? { href: `${t.href}/lecture`, durationMs: t.lecture.durationMs, positionMs: t.lecture.positionMs, completed: t.lecture.completed, updatedAt: t.lecture.updatedAt } : null,
      mastery: t.mastery ? { level: t.mastery.level, estimate: t.mastery.estimate, evidenceCount: t.mastery.evidenceCount } : null,
    })),
  );

  const recommendations = recommendNextSteps({
    targetExam,
    inProgressAttempt: inProgress[0]
      ? { attemptId: inProgress[0].attempt.id, title: inProgress[0].title, deadlineAt: inProgress[0].attempt.deadlineAt }
      : null,
    topics,
    chapterTests: chapterTests.map((t) => ({
      testId: t.id,
      title: t.title,
      chapterId: t.chapterId!,
      chapterName: t.chapterName,
      attempts: attemptCounts.find((a) => a.testId === t.id)?.n ?? 0,
    })),
    now,
  });

  // Last 7 local days, oldest first.
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date(now.getTime() - (6 - i) * DAY_MS);
    return { key: dayKey(date, timeZone), label: new Intl.DateTimeFormat("en-IN", { timeZone, weekday: "short" }).format(date), active: false };
  });
  for (const e of weekEvents) {
    const d = days.find((x) => x.key === dayKey(e.occurredAt, timeZone));
    if (d) d.active = true;
  }
  const countOf = (type: string) => weekEvents.filter((e) => e.type === type).length;

  const lastLesson = perChapter
    .flatMap(({ topics }) => topics)
    .filter((t) => t.lesson)
    .sort((a, b) => b.lesson!.lastViewedAt.getTime() - a.lesson!.lastViewedAt.getTime())[0];

  return {
    recommendations,
    continueLearning: lastLesson ? { name: lastLesson.name, href: lastLesson.href, lesson: lastLesson.lesson! } : null,
    chapters: perChapter.map(({ chapter, topics }) => ({
      id: chapter.id,
      name: chapter.name,
      href: `/learn/${chapter.subjectSlug}/${chapter.slug}`,
      topics,
      lessonsCompleted: topics.filter((t) => t.studied).length,
    })),
    completion: catalog.completion,
    availableChapters: catalog.availableChapters,
    totalChapters: catalog.totalChapters,
    recentTests: recentAttempts.map((r) => ({ id: r.attempt.id, title: r.title, score: r.attempt.score ?? 0, maxScore: r.attempt.maxScore, submittedAt: r.attempt.submittedAt })),
    upcomingTests: chapterTests.filter((t) => !attemptCounts.some((a) => a.testId === t.id)).map((t) => ({ id: t.id, title: t.title, chapterName: t.chapterName })),
    week: {
      days,
      activeDays: days.filter((d) => d.active).length,
      lessonsCompleted: countOf("lesson_completed") + countOf("lecture_completed"),
      questionsAnswered: countOf("practice_answered"),
      doubtsAsked: countOf("doubt_asked"),
      testsTaken: countOf("test_submitted"),
    },
  };
}
