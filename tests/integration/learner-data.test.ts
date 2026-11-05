import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { getCatalog } from "@/server/curriculum/queries";
import { getDb } from "@/server/db";
import { contentItems, lectureBookmarks, lectureProgress, lessonProgress, studentProfiles, testAttempts, tests, topics, users } from "@/server/db/schema";
import { startAttempt } from "@/server/assessment/tests";
import { deleteAccount, exportUserData } from "@/server/governance/data-rights";
import { getDashboard } from "@/server/learning/dashboard";
import { completeLesson, recordSectionReached } from "@/server/learning/progress";
import { addBookmark, saveLectureProgress } from "@/server/lectures/service";
import { createStudent, createTestDatabase } from "../support/test-db";

beforeAll(async () => {
  await createTestDatabase();
});

async function itemFor(slug: string, kind: "lesson" | "lecture") {
  const [topic] = await getDb().select().from(topics).where(eq(topics.slug, slug));
  const [item] = await getDb().select().from(contentItems).where(and(eq(contentItems.topicId, topic!.id), eq(contentItems.kind, kind)));
  return item!;
}
const lessonFor = (slug: string) => itemFor(slug, "lesson");

async function watchLecture(userId: string, slug: string) {
  const lecture = await itemFor(slug, "lecture");
  await saveLectureProgress(userId, { itemId: lecture.id, positionMs: 60_000, durationMs: 400_000 });
  await addBookmark(userId, { itemId: lecture.id, positionMs: 30_000, cueId: null, note: "revisit" });
}

describe("dashboard", () => {
  it("starts a new student at the first topic, with no invented progress", async () => {
    const student = await createStudent();
    const d = await getDashboard(student.id, "jee_main_advanced");
    expect(d.recommendations[0]).toMatchObject({ kind: "start_topic", title: "Start: Position, Path Length and Displacement" });
    expect(d.week.activeDays).toBe(0);
    expect(d.recentTests).toHaveLength(0);
    expect(d.continueLearning).toBeNull();
    expect(d.chapters[0]!.topics.every((t) => t.mastery === null)).toBe(true);
  });

  it("follows the student's progress: continue → practise → next topic", async () => {
    const student = await createStudent();
    const item = await lessonFor("position-and-displacement");
    await recordSectionReached(student.id, item.id, 3, 8);
    let d = await getDashboard(student.id, "jee_main_advanced");
    expect(d.recommendations[0]).toMatchObject({ kind: "continue_lesson" });
    expect(d.recommendations[0]!.reason).toContain("section 4 of 8");

    await completeLesson(student.id, item.id, 8);
    d = await getDashboard(student.id, "jee_main_advanced");
    expect(d.recommendations.map((r) => r.kind)).toEqual(expect.arrayContaining(["practise_topic", "start_topic"]));
    expect(d.week.lessonsCompleted).toBe(1);
    expect(d.week.activeDays).toBe(1);

    const catalog = await getCatalog(student.id);
    expect(catalog.completion.jee_main.completed).toBe(1);
  });

  it("scores an abandoned test once its deadline passes instead of offering to resume it", async () => {
    const student = await createStudent();
    const [test] = await getDb().select().from(tests).limit(1);
    const attempt = await startAttempt(student.id, test!.id);
    let d = await getDashboard(student.id, "jee_main_advanced");
    expect(d.recommendations[0]).toMatchObject({ kind: "resume_test" });
    await getDb().update(testAttempts).set({ deadlineAt: new Date(Date.now() - 60_000) }).where(eq(testAttempts.id, attempt.id));
    d = await getDashboard(student.id, "jee_main_advanced");
    expect(d.recommendations.some((r) => r.kind === "resume_test")).toBe(false);
    expect(d.recentTests[0]).toMatchObject({ id: attempt.id, score: 0 });
  });

  it("never moves lesson progress backwards", async () => {
    const student = await createStudent();
    const item = await lessonFor("acceleration");
    await recordSectionReached(student.id, item.id, 5, 9);
    await recordSectionReached(student.id, item.id, 2, 9);
    const [row] = await getDb().select().from(lessonProgress).where(eq(lessonProgress.userId, student.id));
    expect(row!.furthestSection).toBe(5);
  });
});

describe("data rights", () => {
  it("exports only the requesting student's data, without internal prompts", async () => {
    const a = await createStudent("Student A");
    const b = await createStudent("Student B");
    await completeLesson(a.id, (await lessonFor("free-fall")).id, 9);
    await completeLesson(b.id, (await lessonFor("free-fall")).id, 9);
    await watchLecture(a.id, "free-fall");
    await watchLecture(b.id, "free-fall");
    const exported = await exportUserData(a.id);
    expect(exported.account?.id).toBe(a.id);
    expect(exported.lessonProgress.every((p) => p.userId === a.id)).toBe(true);
    expect(exported.lectureProgress).toMatchObject([{ userId: a.id, positionMs: 60_000 }]);
    expect(exported.lectureBookmarks).toMatchObject([{ userId: a.id, note: "revisit" }]);
    expect(JSON.stringify(exported)).not.toContain(b.id);
    expect(JSON.stringify(exported)).not.toContain("password");
  });

  it("deletes the account and cascades personal data after re-entering the password", async () => {
    const s = await createStudent();
    await completeLesson(s.id, (await lessonFor("motion-graphs")).id, 9);
    await watchLecture(s.id, "motion-graphs");
    await expect(deleteAccount(s.id, "wrong password")).rejects.toThrow(/incorrect/);
    await deleteAccount(s.id, "correct horse battery");
    expect(await getDb().select().from(users).where(eq(users.id, s.id))).toHaveLength(0);
    expect(await getDb().select().from(studentProfiles).where(eq(studentProfiles.userId, s.id))).toHaveLength(0);
    expect(await getDb().select().from(lessonProgress).where(eq(lessonProgress.userId, s.id))).toHaveLength(0);
    expect(await getDb().select().from(lectureProgress).where(eq(lectureProgress.userId, s.id))).toHaveLength(0);
    expect(await getDb().select().from(lectureBookmarks).where(eq(lectureBookmarks.userId, s.id))).toHaveLength(0);
  });
});
