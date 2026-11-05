import { describe, expect, it } from "vitest";
import { recommendNextSteps, type RecommendationSnapshot, type TopicSnapshot } from "./recommendations";

const now = new Date("2026-10-28T10:00:00Z");
const topic = (n: number, extra: Partial<TopicSnapshot> = {}): TopicSnapshot => ({
  id: `t${n}`,
  name: `Topic ${n}`,
  href: `/learn/physics/ch/t${n}`,
  chapterId: "ch",
  chapterName: "Chapter",
  order: n,
  prerequisiteIds: n > 1 ? [`t${n - 1}`] : [],
  hasLesson: true,
  practiceCount: 6,
  exams: ["jee_main", "jee_advanced"],
  lesson: null,
  mastery: null,
  ...extra,
});
const done = (level: NonNullable<TopicSnapshot["mastery"]>["level"], estimate = 0.7, evidenceCount = 6) => ({
  lesson: { furthestSection: 8, sectionsTotal: 9, completed: true, lastViewedAt: now },
  mastery: { level, estimate, evidenceCount },
});
const snapshot = (topics: TopicSnapshot[], extra: Partial<RecommendationSnapshot> = {}): RecommendationSnapshot => ({
  targetExam: "jee_main_advanced",
  inProgressAttempt: null,
  topics,
  chapterTests: [{ testId: "test1", title: "Chapter Test", chapterId: "ch", chapterName: "Chapter", attempts: 0 }],
  now,
  ...extra,
});

describe("recommendNextSteps", () => {
  it("starts a new student at the first topic with no prerequisites", () => {
    const [first] = recommendNextSteps(snapshot([topic(1), topic(2)]));
    expect(first).toMatchObject({ kind: "start_topic", topicId: "t1" });
    expect(first!.reason).toMatch(/no prerequisites/);
  });

  it("puts a running test above everything else", () => {
    const recs = recommendNextSteps(
      snapshot([topic(1)], { inProgressAttempt: { attemptId: "a1", title: "Chapter Test", deadlineAt: new Date(now.getTime() + 12 * 60000) } }),
    );
    expect(recs[0]).toMatchObject({ kind: "resume_test", href: "/exam/a1" });
    expect(recs[0]!.reason).toMatch(/12 minutes/);
  });

  it("does not unlock a topic whose prerequisite needs work, and recommends repairing it", () => {
    const recs = recommendNextSteps(snapshot([topic(1, done("needs_work", 0.35, 6)), topic(2)]));
    expect(recs[0]).toMatchObject({ kind: "repair_weak_topic", topicId: "t1", href: "/learn/physics/ch/t1/practice" });
    expect(recs[0]!.reason).toMatch(/35%.*6 answers.*prerequisite for Topic 2/);
    expect(recs.some((r) => r.kind === "start_topic" && r.topicId === "t2")).toBe(false);
  });

  it("asks for practice when a lesson is finished but there is no evidence yet", () => {
    const recs = recommendNextSteps(snapshot([topic(1, { lesson: done("developing").lesson, mastery: null }), topic(2)]));
    expect(recs.map((r) => r.kind)).toContain("practise_topic");
  });

  it("continues an unfinished lesson", () => {
    const recs = recommendNextSteps(
      snapshot([topic(1, { lesson: { furthestSection: 3, sectionsTotal: 9, completed: false, lastViewedAt: now } })]),
    );
    expect(recs[0]).toMatchObject({ kind: "continue_lesson", topicId: "t1" });
    expect(recs[0]!.reason).toMatch(/section 4 of 9/);
  });

  it("suggests the chapter test once every topic is at least developing", () => {
    const recs = recommendNextSteps(snapshot([topic(1, done("proficient")), topic(2, done("developing"))]));
    expect(recs[0]).toMatchObject({ kind: "take_chapter_test", href: "/tests/test1" });
  });

  it("skips Advanced-only topics for a JEE Main-only target", () => {
    const recs = recommendNextSteps(
      snapshot([topic(1, { exams: ["jee_advanced"], prerequisiteIds: [] })], { targetExam: "jee_main" }),
    );
    expect(recs[0]!.kind).toBe("explore");
  });

  it("returns at most three distinct recommendations", () => {
    const recs = recommendNextSteps(
      snapshot([topic(1, done("needs_work", 0.3)), topic(2, done("needs_work", 0.4)), topic(3, { lesson: { furthestSection: 1, sectionsTotal: 5, completed: false, lastViewedAt: now } }), topic(4)]),
    );
    expect(recs.length).toBeLessThanOrEqual(3);
    expect(new Set(recs.map((r) => r.topicId ?? r.href)).size).toBe(recs.length);
  });
});
