import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import type { PlanBlock } from "@/lib/planning/planner";
import { getTestOverview, listPublishedTests } from "@/server/assessment/tests";
import { getDb } from "@/server/db";
import { chapters, contentItems, studyPlans, tests, topics, users } from "@/server/db/schema";
import { deleteAccount, exportUserData } from "@/server/governance/data-rights";
import { completeLesson } from "@/server/learning/progress";
import { openPlanTest } from "@/server/planning/plan-tests";
import { getPlanSettings, getStudentPlan, replanFromNextWeek, savePlanSettings, setPlanItemStatus } from "@/server/planning/service";
import { createStudent, createTestDatabase } from "../support/test-db";

beforeAll(async () => {
  await createTestDatabase({ syllabus: true });
});

/** A two-year JEE 2029 course with Class 11 starting on 1 April 2027 (Physics opens with the pilot chapter's neighbour). */
const SETTINGS = {
  programme: "two_year",
  targetYear: 2029,
  targetExam: "jee_main_advanced",
  startDate: "2027-04-01",
  classDays: [1, 3, 5, 6],
  classStart: "16:30",
  classesPerDay: 2,
  school: { start: "07:30", end: "14:00" },
  overrides: {},
} as const;

const blocks = (plan: Awaited<ReturnType<typeof getStudentPlan>>) => plan.plan.days.flatMap((d) => d.blocks);
const pilot = (b: PlanBlock) => b.chapterSlug === "motion-in-a-straight-line" || !!b.topicSlugs?.some((k) => k.startsWith("motion-in-a-straight-line/"));

async function student() {
  const s = await createStudent();
  await savePlanSettings(s.id, SETTINGS);
  return s;
}

describe("study plan", () => {
  it("starts from profile defaults, then follows saved settings (3–4 class days only)", async () => {
    const s = await createStudent();
    const before = await getPlanSettings(s, "2026-11-04");
    expect(before.saved).toBe(false);
    expect(before.settings).toMatchObject({ programme: "one_year", targetYear: 2027 }); // a Class 12 student in the fixtures
    await expect(savePlanSettings(s.id, { ...SETTINGS, classDays: [1, 3] })).rejects.toThrow();
    await savePlanSettings(s.id, SETTINGS);
    const after = await getPlanSettings(s);
    expect(after.saved).toBe(true);
    expect(after.settings.programme).toBe("two_year");
  });

  it("links classes to published lessons and flags chapters still being written", async () => {
    const s = await student();
    const sp = await getStudentPlan(s, "2027-05-01");
    const pilotClass = blocks(sp).find((b) => b.kind === "class" && b.chapterSlug === "motion-in-a-straight-line");
    expect(pilotClass).toBeDefined();
    expect(sp.links.chapters["motion-in-a-straight-line"]!.available).toBe(true);
    expect(sp.links.chapters["laws-of-motion"]!.available).toBe(false);
    expect(sp.plan.chapters).toHaveLength(93);
  });

  it("records ticks, and counts a class done once its topics have been studied", async () => {
    const s = await student();
    const today = "2027-06-30";
    let sp = await getStudentPlan(s, today);
    const firstClass = blocks(sp).find((b) => b.kind === "class" && b.date < today)!;
    await setPlanItemStatus(s.id, { key: firstClass.key, date: firstClass.date, status: "done" });
    sp = await getStudentPlan(s, today);
    expect(sp.status[firstClass.key]).toBe("done");
    expect(sp.summary.classesDone).toBe(1);
    await setPlanItemStatus(s.id, { key: firstClass.key, date: firstClass.date, status: null });
    expect((await getStudentPlan(s, today)).status[firstClass.key]).toBeUndefined();

    // Studying the lessons of a pilot class marks that class done without a tick.
    const pilotClass = blocks(sp).find((b) => b.kind === "class" && pilot(b) && (b.topicSlugs?.length ?? 0) > 0)!;
    for (const key of pilotClass.topicSlugs!) {
      const [topic] = await getDb().select().from(topics).where(eq(topics.slug, key.split("/")[1]!));
      const [lesson] = await getDb().select().from(contentItems).where(and(eq(contentItems.topicId, topic!.id), eq(contentItems.kind, "lesson")));
      await completeLesson(s.id, lesson!.id, 9);
    }
    expect((await getStudentPlan(s, today)).status[pilotClass.key]).toBe("done");
  });

  it("assembles a private topic test from reviewed questions, and reuses it", async () => {
    const s = await student();
    const sp = await getStudentPlan(s, "2027-12-31");
    const topicTest = blocks(sp).find((b) => b.kind === "topic_test" && pilot(b))!;
    const opened = await openPlanTest(s, topicTest.key, topicTest.date);
    expect("testId" in opened).toBe(true);
    const testId = (opened as { testId: string }).testId;
    const overview = await getTestOverview(s.id, testId);
    expect(overview.questionCount).toBeGreaterThanOrEqual(3);
    expect(overview.test.ownerId).toBe(s.id);
    expect(await openPlanTest(s, topicTest.key, topicTest.date)).toEqual({ testId });

    // Private to its owner.
    const other = await createStudent();
    await expect(getTestOverview(other.id, testId)).rejects.toThrow(/not found/i);
    expect((await listPublishedTests(other.id)).some((t) => t.test.id === testId)).toBe(false);
    expect((await listPublishedTests(s.id)).some((t) => t.test.id === testId)).toBe(true);
  });

  it("uses the shared chapter test where one exists, and says plainly when questions aren't written yet", async () => {
    const s = await student();
    const sp = await getStudentPlan(s, "2028-12-31");
    const all = blocks(sp);
    const chapterTest = all.find((b) => b.test?.scope === "chapter" && b.test.chapterSlugs.includes("motion-in-a-straight-line"))!;
    const [shared] = await getDb()
      .select({ id: tests.id })
      .from(tests)
      .innerJoin(chapters, eq(chapters.id, tests.chapterId))
      .where(eq(chapters.slug, "motion-in-a-straight-line"));
    expect(await openPlanTest(s, chapterTest.key, chapterTest.date)).toEqual({ testId: shared!.id });

    const unwritten = all.find((b) => b.kind === "topic_test" && b.topicSlugs?.every((k) => k.startsWith("laws-of-motion/")))!;
    const r = await openPlanTest(s, unwritten.key, unwritten.date);
    expect(r).toMatchObject({ unavailable: expect.stringMatching(/still being written/) });

    const future = all.find((b) => b.test?.scope === "monthly" && b.date > "2028-12-31") ?? all.find((b) => b.test && b.date > "2028-06-30")!;
    expect(await openPlanTest(s, future.key, "2028-06-30")).toMatchObject({ unavailable: expect.stringMatching(/opens on/) });
  });

  it("re-plans from next week without the topics already covered", async () => {
    const s = await student();
    const today = "2027-05-19"; // a Wednesday
    const before = await getStudentPlan(s, today);
    const taught = blocks(before).filter((b) => b.kind === "class" && b.date < today && b.topicSlugs?.length);
    for (const b of taught) await setPlanItemStatus(s.id, { key: b.key, date: b.date, status: "done" });
    const r = await replanFromNextWeek(s, today);
    expect(r.startDate).toBe("2027-05-24");
    const after = await getStudentPlan(s, today);
    expect(after.plan.start).toBe("2027-05-24");
    const coveredKeys = new Set(taught.flatMap((b) => b.topicSlugs!));
    expect(blocks(after).some((b) => b.kind === "class" && b.topicSlugs?.some((k) => coveredKeys.has(k)))).toBe(false);
  });

  it("is part of the student's data: exported, and deleted with the account", async () => {
    const s = await student();
    await setPlanItemStatus(s.id, { key: "class:units-and-measurements:1", date: "2027-04-02", status: "done" });
    const exported = await exportUserData(s.id);
    expect(exported.studyPlan).toMatchObject({ userId: s.id });
    expect(exported.studyPlanProgress).toHaveLength(1);
    await deleteAccount(s.id, "correct horse battery");
    expect(await getDb().select().from(users).where(eq(users.id, s.id))).toHaveLength(0);
    expect(await getDb().select().from(studyPlans).where(eq(studyPlans.userId, s.id))).toHaveLength(0);
  });
});
