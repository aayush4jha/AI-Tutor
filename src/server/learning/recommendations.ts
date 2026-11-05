import type { MasteryLevel } from "./mastery";

export type TopicSnapshot = {
  id: string;
  name: string;
  href: string;
  chapterId: string;
  chapterName: string;
  /** Position in the curriculum (chapter order, then topic order). */
  order: number;
  prerequisiteIds: string[];
  hasLesson: boolean;
  practiceCount: number;
  exams: ("jee_main" | "jee_advanced")[];
  lesson: { furthestSection: number; sectionsTotal: number; completed: boolean; lastViewedAt: Date } | null;
  /** Published lecture and progress (absent when the topic has no lecture). */
  lecture?: { href: string; durationMs: number; positionMs: number; completed: boolean; updatedAt: Date | null } | null;
  mastery: { level: MasteryLevel; estimate: number; evidenceCount: number } | null;
};

/** Studied = lesson completed or lecture watched to the end. */
const studied = (t: TopicSnapshot) => !!t.lesson?.completed || !!t.lecture?.completed;
const started = (t: TopicSnapshot) => !!t.lesson || (t.lecture?.positionMs ?? 0) > 0;
const minutes = (ms: number) => `${Math.max(1, Math.round(ms / 60000))} min`;
const clock = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}`;

export type ChapterTestSnapshot = {
  testId: string;
  title: string;
  chapterId: string;
  chapterName: string;
  attempts: number;
};

export type RecommendationSnapshot = {
  targetExam: "jee_main" | "jee_main_advanced";
  inProgressAttempt: { attemptId: string; title: string; deadlineAt: Date } | null;
  topics: TopicSnapshot[];
  chapterTests: ChapterTestSnapshot[];
  now: Date;
};

export type Recommendation = {
  kind: "resume_test" | "continue_lesson" | "repair_weak_topic" | "practise_topic" | "start_topic" | "take_chapter_test" | "explore";
  title: string;
  reason: string;
  href: string;
  cta: string;
  priority: number;
  topicId?: string;
};

const pct = (x: number) => `${Math.round(x * 100)}%`;
const LEVEL_RANK: Record<MasteryLevel, number> = {
  not_started: 0,
  insufficient_evidence: 1,
  needs_work: 0,
  developing: 2,
  proficient: 3,
  mastered: 4,
};

/**
 * Deterministic, explainable next steps. Each rule produces at most a few candidates with a reason a student can
 * check against their own data; the top three distinct targets are returned.
 */
export function recommendNextSteps(s: RecommendationSnapshot): Recommendation[] {
  const out: Recommendation[] = [];
  const topics = s.topics
    .filter((t) => t.hasLesson && (s.targetExam === "jee_main_advanced" || t.exams.includes("jee_main")))
    .sort((a, b) => a.order - b.order);
  const byId = new Map(topics.map((t) => [t.id, t]));

  // 1. A timed test is running: nothing matters more.
  if (s.inProgressAttempt) {
    const minutesLeft = Math.max(0, Math.round((s.inProgressAttempt.deadlineAt.getTime() - s.now.getTime()) / 60000));
    out.push({
      kind: "resume_test",
      title: `Resume: ${s.inProgressAttempt.title}`,
      reason: `Your test is still running on the server — about ${minutesLeft} minute${minutesLeft === 1 ? "" : "s"} left.`,
      href: `/exam/${s.inProgressAttempt.attemptId}`,
      cta: "Resume test",
      priority: 100,
    });
  }

  // 2. Weak topics, weakest first. Re-teach if the lesson isn't finished, otherwise targeted practice.
  const weak = topics
    .filter((t) => t.mastery?.level === "needs_work")
    .sort((a, b) => (a.mastery!.estimate ?? 0) - (b.mastery!.estimate ?? 0));
  for (const t of weak.slice(0, 2)) {
    const m = t.mastery!;
    const dependents = topics.filter((d) => d.prerequisiteIds.includes(t.id) && !studied(d)).map((d) => d.name);
    const unlock = dependents.length ? ` It is a prerequisite for ${dependents.slice(0, 2).join(" and ")}.` : "";
    const lessonDone = studied(t);
    out.push({
      kind: "repair_weak_topic",
      title: `${lessonDone ? "Practise" : "Revisit"}: ${t.name}`,
      reason: `Estimated accuracy is about ${pct(m.estimate)} across your last ${m.evidenceCount} answers.${unlock}`,
      href: lessonDone ? `${t.href}/practice` : t.href,
      cta: lessonDone ? "Targeted practice" : "Revisit the lesson",
      priority: 85,
      topicId: t.id,
    });
  }

  // 3. Continue the most recent unfinished lesson or lecture.
  const inProgress = topics
    .filter((t) => !studied(t))
    .flatMap((t) => [
      ...(t.lesson && !t.lesson.completed ? [{ t, kind: "lesson" as const, at: t.lesson.lastViewedAt }] : []),
      ...(t.lecture && t.lecture.positionMs > 0 && !t.lecture.completed && t.lecture.updatedAt ? [{ t, kind: "lecture" as const, at: t.lecture.updatedAt }] : []),
    ])
    .sort((a, b) => b.at.getTime() - a.at.getTime());
  const current = inProgress[0];
  if (current?.kind === "lesson" && current.t.lesson) {
    const l = current.t.lesson;
    out.push({
      kind: "continue_lesson",
      title: `Continue: ${current.t.name}`,
      reason: `You reached section ${Math.min(l.furthestSection + 1, l.sectionsTotal)} of ${l.sectionsTotal}.`,
      href: current.t.href,
      cta: "Continue lesson",
      priority: 80,
      topicId: current.t.id,
    });
  } else if (current?.kind === "lecture" && current.t.lecture) {
    const l = current.t.lecture;
    out.push({
      kind: "continue_lesson",
      title: `Continue: ${current.t.name}`,
      reason: `You're ${clock(l.positionMs)} into the ${minutes(l.durationMs)} lecture.`,
      href: l.href,
      cta: "Resume lecture",
      priority: 80,
      topicId: current.t.id,
    });
  }

  // 4. Lesson finished but too little practice to know whether it stuck.
  for (const t of topics) {
    if (!studied(t) || t.practiceCount === 0) continue;
    const level = t.mastery?.level ?? "not_started";
    if (level === "not_started" || level === "insufficient_evidence") {
      const n = t.mastery?.evidenceCount ?? 0;
      out.push({
        kind: "practise_topic",
        title: `Practise: ${t.name}`,
        reason:
          n === 0
            ? "You've studied this topic but haven't answered any questions on it yet. Practice is how we (and you) find out what stuck."
            : `You've answered ${n} question${n === 1 ? "" : "s"} — at least 4 are needed before your mastery can be estimated.`,
        href: `${t.href}/practice`,
        cta: "Start practice",
        priority: 70,
        topicId: t.id,
      });
      break;
    }
  }

  // 5. Chapter test once every topic in the chapter is at least developing.
  for (const test of s.chapterTests) {
    const chapterTopics = topics.filter((t) => t.chapterId === test.chapterId);
    if (chapterTopics.length === 0 || test.attempts > 0) continue;
    const ready = chapterTopics.every((t) => studied(t) && LEVEL_RANK[t.mastery?.level ?? "not_started"] >= LEVEL_RANK.developing);
    if (ready) {
      out.push({
        kind: "take_chapter_test",
        title: test.title,
        reason: `Every topic in ${test.chapterName} is at least "developing". A timed test shows what holds up under exam conditions.`,
        href: `/tests/${test.testId}`,
        cta: "View test",
        priority: 75,
      });
    }
  }

  // 6. Next new topic in sequence whose prerequisites are complete.
  const next = topics.find(
    (t) =>
      !started(t) &&
      t.prerequisiteIds.every((id) => {
        const pre = byId.get(id);
        return !pre || (studied(pre) && pre.mastery?.level !== "needs_work");
      }),
  );
  if (next) {
    const pres = next.prerequisiteIds.map((id) => byId.get(id)?.name).filter(Boolean);
    out.push({
      kind: "start_topic",
      title: `Start: ${next.name}`,
      reason: pres.length
        ? `Next in ${next.chapterName}. You've completed its prerequisite${pres.length > 1 ? "s" : ""}: ${pres.join(", ")}.`
        : `It's where ${next.chapterName} begins and has no prerequisites.`,
      href: next.lecture ? next.lecture.href : next.href,
      cta: next.lecture ? `Watch the lecture · ${minutes(next.lecture.durationMs)}` : "Start lesson",
      priority: 60,
      topicId: next.id,
    });
  }

  if (out.length === 0) {
    out.push({
      kind: "explore",
      title: "Browse the syllabus",
      reason: "You've worked through everything currently available. New chapters are added as they pass review.",
      href: "/learn",
      cta: "Open syllabus",
      priority: 10,
    });
  }

  const seen = new Set<string>();
  return out
    .sort((a, b) => b.priority - a.priority)
    .filter((r) => {
      const key = r.topicId ?? r.href;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3);
}
