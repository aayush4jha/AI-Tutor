import {
  addDays,
  type CalendarWindow,
  daysBetween,
  eachDay,
  estimatedCalendar,
  inRange,
  type IsoDate,
  isoDate,
  lastWeekdayOfMonth,
  monthKey,
  startOfWeek,
  weekday,
} from "./calendar";
import { SUBJECT_NAME, SUBJECTS, type SubjectSlug, TEACHING_ORDER } from "./sequence";
import { attendsSchool, type PlanSettings } from "./settings";

// ── Inputs ──────────────────────────────────────────────────────────────────

export type PlanTopic = { slug: string; name: string; exams: ("jee_main" | "jee_advanced")[] };
export type PlanChapter = { slug: string; name: string; subject: SubjectSlug; classLevel: 11 | 12; topics: PlanTopic[] };

// ── Outputs ─────────────────────────────────────────────────────────────────

export type BlockKind =
  | "school"
  | "homework"
  | "class"
  | "review"
  | "topic_test"
  | "practice"
  | "revision"
  | "test"
  | "test_analysis"
  | "sport"
  | "co_curricular"
  | "school_exam"
  | "school_prep"
  | "jee_exam"
  | "rest"
  | "plan_week"
  | "sleep";

export type TestScope = "topic" | "chapter" | "monthly" | "full_syllabus" | "mock_main" | "mock_advanced";

export type PlanBlock = {
  /** Stable across regenerations of the same settings: progress is stored against it. */
  key: string;
  date: IsoDate;
  start: string;
  end: string;
  kind: BlockKind;
  title: string;
  detail?: string;
  subject?: SubjectSlug;
  chapterSlug?: string;
  topicSlugs?: string[];
  /** Ticked off by the student (school, sleep and similar are shown but not tracked). */
  trackable: boolean;
  test?: { scope: TestScope; minutes: number; chapterSlugs: string[]; topicSlugs: string[] };
};

export type DayType = "class" | "study" | "weekend" | "school_exam" | "board_exam" | "jee_exam" | "holiday";
export type PlanDay = { date: IsoDate; type: DayType; label?: string; blocks: PlanBlock[] };
export type PlanPhase = { key: string; title: string; from: IsoDate; to: IsoDate; summary: string };
export type PlanWarning = { level: "info" | "warning"; message: string };

export type ChapterSchedule = {
  slug: string;
  name: string;
  subject: SubjectSlug;
  classLevel: 11 | 12;
  depth: "full" | "recap";
  classes: number;
  /** Classes the chapter would get at a comfortable pace (one per topic plus a problem-solving class). */
  ideal: number;
  firstClass: IsoDate | null;
  lastClass: IsoDate | null;
  testDate: IsoDate | null;
};

export type CoursePlan = {
  settings: PlanSettings;
  start: IsoDate;
  end: IsoDate;
  phases: PlanPhase[];
  windows: CalendarWindow[];
  days: PlanDay[];
  chapters: ChapterSchedule[];
  warnings: PlanWarning[];
  stats: { classes: number; topicTests: number; chapterTests: number; monthlyTests: number; mocks: number; classHoursPerWeek: number };
};

// ── Constants ───────────────────────────────────────────────────────────────

const CLASS_MINUTES = 90;
const BREAK_MINUTES = 15;
/**
 * A comfortable pace: three 90-minute classes for every four topics (topics vary a lot in size), plus one
 * problem-solving class per chapter. Below 65% of that the plan is flagged as compressed.
 */
const COMFORTABLE = 0.75;
const COMPRESSED = 0.65;
/** Class 11 recap in the one-year course: two classes for every five topics. */
const RECAP = 0.4;

const addMinutes = (hhmm: string, minutes: number) => {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h! * 60 + m! + minutes;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

// ── Phases ──────────────────────────────────────────────────────────────────

type PhaseSpec = PlanPhase & {
  /** What class slots are used for in this phase. */
  use: "teach" | "consolidate" | "revision" | "board_prep" | "final" | "none";
  classLevels?: (11 | 12)[];
  recapLevels?: (11 | 12)[];
  /** Weekly Class 11 revision class while Class 12 is taught (two-year course). */
  weeklyRevisionOf?: 11;
};

function windowOf(windows: CalendarWindow[], key: string) {
  return windows.find((w) => w.key === key);
}

function phasesFor(settings: PlanSettings, windows: CalendarWindow[]): PhaseSpec[] {
  const y = settings.targetYear;
  const main1 = windowOf(windows, "jee-main-1")!;
  const main2 = windowOf(windows, "jee-main-2")!;
  const advanced = windowOf(windows, "jee-advanced")!;
  const end = settings.targetExam === "jee_main_advanced" ? advanced.to : main2.to;
  // Students in school finish new chapters by November (pre-boards follow); droppers can teach until mid-December.
  const teachEnd = settings.programme === "dropper" ? isoDate(y - 1, 12, 15) : isoDate(y - 1, 11, 30);
  const p = (spec: PhaseSpec) => spec;
  const out: PhaseSpec[] = [];
  if (settings.programme === "two_year") {
    const annual = windowOf(windows, "class11-annual")!;
    out.push(
      p({ key: "class11", title: "Class 11 syllabus", from: settings.startDate, to: annual.to, use: "teach", classLevels: [11], summary: "Class 11 chapters in the same order as school, so coaching and school support each other." }),
      p({ key: "consolidate11", title: "Class 11 consolidation", from: addDays(annual.to, 1), to: isoDate(y - 1, 3, 31), use: "consolidate", summary: "Revision classes across Class 11 and a full Class 11 test before Class 12 begins." }),
      p({ key: "class12", title: "Class 12 syllabus", from: isoDate(y - 1, 4, 1), to: teachEnd, use: "teach", classLevels: [12], weeklyRevisionOf: 11, summary: "Class 12 chapters in school order, with a weekly Class 11 revision class so nothing fades." }),
    );
  } else if (settings.programme === "one_year") {
    out.push(
      p({ key: "teach", title: "Class 12 syllabus + Class 11 recap", from: settings.startDate, to: teachEnd, use: "teach", classLevels: [12], recapLevels: [11], summary: "Class 12 at full depth in school order, with a faster recap of Class 11 chapters." }),
    );
  } else {
    out.push(
      p({ key: "teach", title: "Full syllabus", from: settings.startDate, to: teachEnd, use: "teach", classLevels: [11, 12], summary: "Every chapter, Class 11 first, with no school or board exams in the way." }),
    );
  }
  out.push(
    p({ key: "revision", title: "Revision and mock tests", from: addDays(teachEnd, 1), to: addDays(main1.from, -1), use: "revision", summary: "Revision classes across the whole syllabus and full mock tests in JEE Main pattern." }),
    p({ key: "main1", title: "JEE Main · session 1", from: main1.from, to: main1.to, use: "none", summary: "Exam window. Light revision only; rest well before your shift." }),
  );
  if (settings.programme === "dropper") {
    out.push(p({ key: "revision2", title: "Second revision cycle", from: addDays(main1.to, 1), to: addDays(main2.from, -1), use: "revision", summary: "A second pass over weak chapters, guided by session 1 and the mocks." }));
  } else {
    const boards = windowOf(windows, "class12-boards")!;
    // Boards and JEE Main session 2 can overlap by a few days; the session 2 phase takes over.
    const boardsEnd = boards.to < main2.from ? boards.to : addDays(main2.from, -1);
    out.push(
      p({ key: "boards", title: "Board exams", from: addDays(main1.to, 1), to: boardsEnd, use: "board_prep", summary: "Board preparation comes first. One JEE class a week before the boards begin, none during them." }),
    );
  }
  out.push(
    p({ key: "main2", title: "JEE Main · session 2", from: main2.from, to: main2.to, use: "none", summary: "Exam window for session 2." }),
  );
  if (settings.targetExam === "jee_main_advanced") {
    out.push(p({ key: "advanced", title: "JEE Advanced preparation", from: addDays(main2.to, 1), to: end, use: "final", summary: "Advanced-level problem classes and full Advanced mock tests (Paper 1 + Paper 2)." }));
  }
  // Drop phases entirely before the start date; trim the one the start date falls in.
  return out
    .filter((ph) => ph.to >= settings.startDate && ph.from <= end)
    .map((ph) => ({ ...ph, from: ph.from < settings.startDate ? settings.startDate : ph.from, to: ph.to > end ? end : ph.to }));
}

// ── Allocation ──────────────────────────────────────────────────────────────

type Slot = { date: IsoDate; index: number; start: string; end: string };
type Lecture = {
  subject: SubjectSlug;
  chapter: PlanChapter;
  depth: "full" | "recap";
  n: number;
  of: number;
  topics: PlanTopic[];
  /** Topics whose last lecture this is: their topic test follows this class. */
  completes: PlanTopic[];
  problemClass: boolean;
};

/** Splits a chapter's classes into lectures over its topics plus, when there is room, a problem-solving class. */
function lecturesFor(chapter: PlanChapter, depth: "full" | "recap", classes: number): Lecture[] {
  const lectures = classes >= 2 ? classes - 1 : 1;
  const n = chapter.topics.length;
  const out: Lecture[] = [];
  for (let i = 0; i < lectures; i++) {
    const from = Math.min(n - 1, Math.floor((i * n) / lectures));
    const to = Math.max(from + 1, Math.floor(((i + 1) * n) / lectures));
    out.push({ subject: chapter.subject, chapter, depth, n: i + 1, of: classes, topics: chapter.topics.slice(from, to), completes: [], problemClass: false });
  }
  // A topic spread over several lectures is tested after the last of them.
  const last = new Map<string, Lecture>();
  for (const lec of out) for (const t of lec.topics) last.set(t.slug, lec);
  for (const t of chapter.topics) last.get(t.slug)?.completes.push(t);
  if (classes >= 2) out.push({ subject: chapter.subject, chapter, depth, n: classes, of: classes, topics: [], completes: [], problemClass: true });
  return out;
}

/** Distributes `capacity` classes over chapters in proportion to their ideal share (largest remainder). */
function apportion(ideals: number[], capacity: number): number[] {
  const total = ideals.reduce((a, b) => a + b, 0);
  if (total <= capacity) return [...ideals];
  const raw = ideals.map((i) => (i * capacity) / total);
  const out = raw.map((r) => Math.max(1, Math.floor(r)));
  let left = capacity - out.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => ({ i, frac: r - Math.floor(r) })).sort((a, b) => b.frac - a.frac);
  for (let k = 0; left > 0 && k < order.length; k++, left--) out[order[k]!.i]! += 1;
  return out;
}

/**
 * Interleaves lanes (subject streams) into slots so every subject advances at the same relative rate, and
 * avoids the same subject twice on one day when another is available.
 */
function interleave(lanes: { key: string; lectures: Lecture[] }[], slots: Slot[]): Map<Slot, Lecture> {
  const out = new Map<Slot, Lecture>();
  const done = new Map(lanes.map((l) => [l.key, 0]));
  let lastDate = "";
  let todaySubjects = new Set<string>();
  for (const slot of slots) {
    if (slot.date !== lastDate) {
      lastDate = slot.date;
      todaySubjects = new Set();
    }
    const open = lanes.filter((l) => done.get(l.key)! < l.lectures.length);
    if (open.length === 0) break;
    const progress = (l: (typeof lanes)[number]) => done.get(l.key)! / l.lectures.length;
    open.sort((a, b) => progress(a) - progress(b) || lanes.indexOf(a) - lanes.indexOf(b));
    const pick = open.find((l) => !todaySubjects.has(l.lectures[done.get(l.key)!]!.subject)) ?? open[0]!;
    const lecture = pick.lectures[done.get(pick.key)!]!;
    out.set(slot, lecture);
    todaySubjects.add(lecture.subject);
    done.set(pick.key, done.get(pick.key)! + 1);
  }
  return out;
}

// ── The generator ───────────────────────────────────────────────────────────

export type GenerateOptions = {
  /** Topics already covered (re-planning after falling behind): left out of new classes. */
  coveredTopics?: ReadonlySet<string>;
};

export function generatePlan(settings: PlanSettings, syllabus: PlanChapter[], options: GenerateOptions = {}): CoursePlan {
  const school = attendsSchool(settings.programme);
  const windows = estimatedCalendar(settings.targetYear, {
    class11: settings.programme === "two_year",
    class12: settings.programme !== "dropper",
  })
    .filter((w) => school || w.kind !== "vacation")
    .map((w) => (settings.overrides[w.key] ? { ...w, ...settings.overrides[w.key], estimated: false } : w));
  const phases = phasesFor(settings, windows);
  if (settings.programme === "two_year" && !phases.some((p) => p.key === "class11")) {
    // Joining after Class 11: its chapters are recapped alongside Class 12.
    const class12 = phases.find((p) => p.key === "class12");
    if (class12) class12.recapLevels = [11];
  }
  const start = settings.startDate;
  const end = phases.at(-1)?.to ?? start;
  const warnings: PlanWarning[] = [];
  const windowOn = (d: IsoDate) => windows.find((w) => inRange(d, w.from, w.to) && w.kind !== "vacation");
  const vacationOn = (d: IsoDate) => windows.some((w) => w.kind === "vacation" && inRange(d, w.from, w.to));
  const phaseOn = (d: IsoDate) => phases.find((p) => inRange(d, p.from, p.to));

  // The syllabus for this student: Advanced-only topics are left out for JEE Main-only students.
  const covered = options.coveredTopics ?? new Set<string>();
  const relevant = syllabus
    .map((c) => ({ ...c, topics: c.topics.filter((t) => (settings.targetExam === "jee_main" ? t.exams.includes("jee_main") : true) && !covered.has(t.slug)) }))
    .filter((c) => c.topics.length > 0);
  const bySlug = new Map(relevant.map((c) => [c.slug, c]));
  const ordered = (subject: SubjectSlug, level: 11 | 12) => {
    const listed = TEACHING_ORDER[subject][level].map((slug) => bySlug.get(slug)).filter((c): c is PlanChapter => !!c);
    const extra = relevant.filter((c) => c.subject === subject && c.classLevel === level && !TEACHING_ORDER[subject][level].includes(c.slug));
    return [...listed, ...extra];
  };

  // Class slots per phase.
  const classDays = new Set(settings.classDays);
  const slotsIn = (phase: PhaseSpec): Slot[] => {
    const slots: Slot[] = [];
    let weekOfLastBoardClass = "";
    for (const d of eachDay(phase.from, phase.to)) {
      if (!classDays.has(weekday(d)) || windowOn(d)) continue;
      if (phase.use === "board_prep") {
        if (startOfWeek(d) === weekOfLastBoardClass) continue;
        weekOfLastBoardClass = startOfWeek(d);
      }
      let t = settings.classStart;
      const perDay = phase.use === "board_prep" ? 1 : settings.classesPerDay;
      for (let i = 0; i < perDay; i++) {
        slots.push({ date: d, index: i, start: t, end: addMinutes(t, CLASS_MINUTES) });
        t = addMinutes(t, CLASS_MINUTES + BREAK_MINUTES);
      }
    }
    return slots;
  };

  const chapterSchedules = new Map<string, ChapterSchedule>();
  const classBlocks: PlanBlock[] = [];
  /** Every topic taught on a day (for practice and spaced revision) and the topics finished that day (topic tests). */
  const taughtOn = new Map<IsoDate, PlanTopic[]>();
  const finishedOn = new Map<IsoDate, PlanTopic[]>();
  /** Lectures a phase could not fit move to the next teaching phase, ahead of its own chapters. */
  let carry: Lecture[] = [];
  const append = <T,>(map: Map<IsoDate, T[]>, d: IsoDate, items: T[]) => map.set(d, [...(map.get(d) ?? []), ...items]);
  const addClass = (slot: Slot, title: string, extra: Partial<PlanBlock>, key: string) => {
    classBlocks.push({ key, date: slot.date, start: slot.start, end: slot.end, kind: "class", title, trackable: true, ...extra });
  };

  // Class 11 revision classes cycle subject by subject through the Class 11 chapters.
  const class11Cycle = (() => {
    const lanes = SUBJECTS.map((subject) => ordered(subject, 11));
    const out: PlanChapter[] = [];
    for (let i = 0; lanes.some((l) => l.length > Math.floor(i / 3)); i++) {
      const lane = lanes[i % 3]!;
      const chapter = lane[Math.floor(i / 3)];
      if (chapter) out.push(chapter);
    }
    return out;
  })();

  for (const phase of phases) {
    const slots = slotsIn(phase);
    if (phase.use === "teach") {
      // One lane per subject (and a second for Class 11 recap in the one-year course).
      const lanes: { subject: SubjectSlug; carried: Lecture[]; chapters: { chapter: PlanChapter; depth: "full" | "recap" }[] }[] = [];
      for (const subject of SUBJECTS) {
        lanes.push({
          subject,
          carried: carry.filter((l) => l.subject === subject),
          chapters: (phase.classLevels ?? []).flatMap((level) => ordered(subject, level).map((chapter) => ({ chapter, depth: "full" as const }))),
        });
        const recap = (phase.recapLevels ?? []).flatMap((level) => ordered(subject, level).map((chapter) => ({ chapter, depth: "recap" as const })));
        if (recap.length) lanes.push({ subject, carried: [], chapters: recap });
      }
      const carriedCount = carry.length;
      carry = [];
      // The first class of each week is a Class 11 revision class while Class 12 is taught (two-year course).
      const reserved = new Set<Slot>();
      if (phase.weeklyRevisionOf) {
        const weeks = new Set<string>();
        for (const slot of slots) {
          if (!weeks.has(startOfWeek(slot.date))) {
            weeks.add(startOfWeek(slot.date));
            reserved.add(slot);
          }
        }
      }
      const teachingSlots = slots.filter((s) => !reserved.has(s));
      const fresh = lanes.flatMap((l) => l.chapters);
      const ideals = fresh.map(({ chapter, depth }) => Math.ceil(chapter.topics.length * (depth === "recap" ? RECAP : COMFORTABLE)) + 1);
      const capacity = Math.max(0, teachingSlots.length - carriedCount);
      const idealTotal = ideals.reduce((a, b) => a + b, 0);
      const fitted = apportion(ideals, capacity);
      const pace = idealTotal ? Math.min(1, capacity / idealTotal) : 1;
      if (fresh.length > 0 && pace < COMPRESSED) {
        warnings.push({
          level: "warning",
          message: `${phase.title} is compressed: ${capacity} classes for material that needs about ${idealTotal} at a comfortable pace. Expect more self-study, or add a class day.`,
        });
      } else if (fresh.length > 0 && pace < 1) {
        warnings.push({ level: "info", message: `${phase.title}: ${capacity} classes for about ${idealTotal} at a comfortable pace, so some chapters move a little faster.` });
      }
      let k = 0;
      const laneLectures = lanes.map((lane, li) => ({
        key: `${phase.key}:${li}`,
        lectures: [
          ...lane.carried,
          ...lane.chapters.flatMap(({ chapter, depth }) => {
            const classes = fitted[k]!;
            const ideal = ideals[k]!;
            k += 1;
            chapterSchedules.set(chapter.slug, { slug: chapter.slug, name: chapter.name, subject: chapter.subject, classLevel: chapter.classLevel, depth, classes, ideal, firstClass: null, lastClass: null, testDate: null });
            return lecturesFor(chapter, depth, classes);
          }),
        ],
      }));
      const assigned = interleave(laneLectures, teachingSlots);
      const used = new Set(assigned.values());
      carry = laneLectures.flatMap((l) => l.lectures).filter((lec) => !used.has(lec));
      for (const slot of teachingSlots) {
        const lec = assigned.get(slot);
        if (!lec) {
          // Capacity above the comfortable pace becomes revision and doubt classes.
          addClass(slot, "Revision and doubt class", { detail: "Catch up, ask doubts, and solve mixed problems from recent chapters" }, `class:${phase.key}:spare:${slot.date}:${slot.index}`);
          continue;
        }
        const sched = chapterSchedules.get(lec.chapter.slug)!;
        sched.firstClass ??= slot.date;
        sched.lastClass = slot.date;
        addClass(
          slot,
          `${SUBJECT_NAME[lec.subject]} · ${lec.chapter.name}${lec.of > 1 ? ` (${lec.n}/${lec.of})` : ""}`,
          {
            detail: `${lec.depth === "recap" ? "Class 11 recap — " : ""}${lec.problemClass ? "Problem-solving class: JEE Main and Advanced questions on the whole chapter" : lec.topics.map((t) => t.name).join(" · ")}`,
            subject: lec.subject,
            chapterSlug: lec.chapter.slug,
            topicSlugs: lec.topics.map((t) => t.slug),
          },
          `class:${lec.chapter.slug}:${lec.n}`,
        );
        append(taughtOn, slot.date, lec.topics);
        append(finishedOn, slot.date, lec.completes);
      }
      [...reserved].forEach((slot, i) => {
        const chapter = class11Cycle.length ? class11Cycle[i % class11Cycle.length]! : null;
        addClass(
          slot,
          chapter ? `Class 11 revision · ${SUBJECT_NAME[chapter.subject]} · ${chapter.name}` : "Revision class",
          { detail: "Key ideas, formulas and mixed problems, so Class 11 stays fresh", subject: chapter?.subject, chapterSlug: chapter?.slug },
          `class:${phase.key}:rev11:${slot.date}`,
        );
      });
    } else if (phase.use !== "none") {
      // Revision classes rotate through the chapters taught so far (the whole syllabus in later phases).
      const pool = phase.use === "consolidate" ? SUBJECTS.flatMap((s) => ordered(s, 11)) : SUBJECTS.flatMap((s) => [...ordered(s, 11), ...ordered(s, 12)]);
      const perSubject = SUBJECTS.map((s) => pool.filter((c) => c.subject === s));
      const label = phase.use === "final" ? "Advanced problem-solving" : phase.use === "board_prep" ? "JEE revision class" : phase.use === "consolidate" ? "Class 11 revision" : "Revision class";
      const perSubjectSlots = Math.max(1, Math.floor(slots.length / 3));
      slots.forEach((slot, i) => {
        const lane = perSubject[i % 3]!;
        if (!lane.length) return;
        // Group chapters when there are more chapters than classes for the subject.
        const perClass = Math.max(1, Math.ceil(lane.length / perSubjectSlots));
        const round = Math.floor(i / 3);
        const picks = [...new Set(Array.from({ length: perClass }, (_, j) => lane[(round * perClass + j) % lane.length]!))];
        addClass(
          slot,
          `${label} · ${SUBJECT_NAME[lane[0]!.subject]} · ${picks.map((c) => c.name).join(", ")}`,
          {
            detail: phase.use === "final" ? "JEE Advanced-level problems: multi-concept, multiple-correct and paragraph questions" : "Concepts, formulas and mixed problems",
            subject: lane[0]!.subject,
            chapterSlug: picks[0]!.slug,
          },
          `class:${phase.key}:${slot.date}:${slot.index}`,
        );
      });
    }
  }
  if (carry.length) {
    const names = [...new Set(carry.map((l) => l.chapter.name))];
    warnings.push({
      level: "warning",
      message: `${carry.length} classes (${names.slice(0, 3).join(", ")}${names.length > 3 ? "…" : ""}) do not fit before revision begins. Add a class day, start earlier, or aim for JEE ${settings.targetYear + 1}.`,
    });
  }

  // ── Tests ─────────────────────────────────────────────────────────────────
  const tests: PlanBlock[] = [];
  const testTaken = new Set<IsoDate>();
  const freeForTest = (d: IsoDate) => !windowOn(d) && d >= start && d <= end;
  const testBlock = (date: IsoDate, startAt: string, scope: TestScope, minutes: number, title: string, chapterSlugs: string[], topicSlugs: string[], key: string, detail?: string) => {
    tests.push({ key, date, start: startAt, end: addMinutes(startAt, minutes), kind: "test", title, detail, trackable: true, test: { scope, minutes, chapterSlugs, topicSlugs } });
    if (minutes >= 60) {
      tests.push({ key: `${key}:analysis`, date, start: addMinutes(startAt, minutes + 60), end: addMinutes(startAt, minutes + 120), kind: "test_analysis", title: "Analyse the test", detail: "Go through every wrong or skipped question and log why (concept, calculation, time).", trackable: true });
    }
    testTaken.add(date);
  };

  // Monthly tests: last free Sunday of each month in teaching phases, cumulative over the chapters finished so far.
  const teachingPhases = phases.filter((p) => p.use === "teach" || p.use === "consolidate");
  const monthly = new Set<IsoDate>();
  for (const phase of teachingPhases) {
    for (let m = monthKey(phase.from); m <= monthKey(phase.to); m = monthKey(addDays(`${m}-28`, 7))) {
      let sunday = lastWeekdayOfMonth(`${m}-01`, 0);
      while (sunday >= `${m}-01` && !freeForTest(sunday)) sunday = addDays(sunday, -7);
      if (sunday < `${m}-01` || !inRange(sunday, phase.from, phase.to)) continue;
      const done = [...chapterSchedules.values()].filter((c) => c.lastClass && c.lastClass < sunday);
      if (done.length === 0) continue;
      const minutes = done.length >= 6 ? 180 : 90;
      testBlock(
        sunday,
        "09:00",
        "monthly",
        minutes,
        `Monthly test · ${new Date(`${m}-01T00:00:00Z`).toLocaleString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" })}`,
        done.map((c) => c.slug),
        [],
        `monthly:${m}`,
        `JEE Main pattern on everything taught so far (${done.length} chapter${done.length === 1 ? "" : "s"}), weighted to this month's chapters.`,
      );
      monthly.add(sunday);
    }
  }
  // A full Class 11 test closes the consolidation phase of the two-year course.
  const consolidation = phases.find((p) => p.key === "consolidate11");
  if (consolidation) {
    let sunday = lastWeekdayOfMonth(consolidation.to, 0);
    while (sunday > consolidation.from && (!freeForTest(sunday) || testTaken.has(sunday))) sunday = addDays(sunday, -7);
    if (sunday > consolidation.from) {
      testBlock(sunday, "09:00", "full_syllabus", 180, "Class 11 full-syllabus test", [...chapterSchedules.values()].filter((c) => c.classLevel === 11).map((c) => c.slug), [], "full-syllabus:class11", "JEE Main pattern, all Class 11 chapters.");
    }
  }
  // Mocks: weekly in revision phases (twice a week in the last four weeks before a JEE session), Advanced mocks at the end.
  for (const phase of phases.filter((p) => p.use === "revision" || p.use === "final" || p.use === "board_prep")) {
    const examStart = phase.use === "final" ? phase.to : addDays(phase.to, 1);
    for (const d of eachDay(phase.from, phase.to)) {
      if (!freeForTest(d) || testTaken.has(d)) continue;
      const sunday = weekday(d) === 0;
      // In the last six weeks before an exam, a second mock on the first free weekday (Tue–Thu) of the week.
      const midweek = [2, 3, 4].find((wd) => !classDays.has(wd));
      const lateMidweek = midweek !== undefined && weekday(d) === midweek && daysBetween(d, examStart) <= 42;
      const alternateSunday = phase.use === "board_prep" ? sunday && Math.floor(daysBetween(phase.from, d) / 7) % 2 === 0 : sunday;
      if (!(alternateSunday || (phase.use !== "board_prep" && lateMidweek))) continue;
      if (phase.use === "final") {
        testBlock(d, "09:00", "mock_advanced", 180, "JEE Advanced mock · Paper 1", [], [], `mock-advanced:${d}:1`);
        tests.push({ key: `mock-advanced:${d}:2`, date: d, start: "14:30", end: "17:30", kind: "test", title: "JEE Advanced mock · Paper 2", trackable: true, test: { scope: "mock_advanced", minutes: 180, chapterSlugs: [], topicSlugs: [] } });
      } else {
        const at = sunday || !school || vacationOn(d) ? "09:00" : "15:30";
        testBlock(d, at, "mock_main", 180, "Full mock test · JEE Main pattern", [], [], `mock-main:${d}`, "75 questions · 3 hours · +4/−1");
      }
    }
  }

  // Chapter tests come last, on free non-class days (at most two a day, one per subject), so they never crowd out
  // monthly tests or mocks. When several chapters of a subject are waiting (a fast stretch of the course), they
  // are tested together, up to three at a time, rather than queueing for weeks.
  const pending = [...chapterSchedules.values()].filter((c) => c.lastClass).sort((a, b) => a.lastClass!.localeCompare(b.lastClass!));
  const firstDue = pending[0]?.lastClass;
  if (firstDue) {
    for (let d = addDays(firstDue, 1); d <= end && pending.length; d = addDays(d, 1)) {
      if (!freeForTest(d) || classDays.has(weekday(d)) || testTaken.has(d)) continue;
      const due = pending.filter((c) => c.lastClass! < d);
      const subjects = [...new Set(due.map((c) => c.subject))].slice(0, 2);
      subjects.forEach((subject, i) => {
        const group = due.filter((c) => c.subject === subject).slice(0, 3);
        for (const c of group) {
          c.testDate = d;
          pending.splice(pending.indexOf(c), 1);
        }
        const at = weekday(d) === 0 || !school || vacationOn(d) ? (i === 0 ? "09:00" : "14:30") : addMinutes(settings.school.end, i === 0 ? 120 : 300);
        const minutes = group.length === 1 ? 60 : 90;
        testBlock(
          d,
          at,
          "chapter",
          minutes,
          `Chapter test · ${group.map((c) => c.name).join(", ")}`,
          group.map((c) => c.slug),
          [],
          `chapter-test:${group.map((c) => c.slug).join("+")}`,
          `${SUBJECT_NAME[subject]} · ${group.length === 1 ? "25" : "30"} questions in JEE Main pattern · ${minutes === 60 ? "1 hour" : "90 minutes"}`,
        );
      });
    }
  }
  // ── Days ──────────────────────────────────────────────────────────────────
  const classesOn = new Map<IsoDate, PlanBlock[]>();
  for (const b of classBlocks) classesOn.set(b.date, [...(classesOn.get(b.date) ?? []), b]);
  const testsOn = new Map<IsoDate, PlanBlock[]>();
  for (const b of tests) testsOn.set(b.date, [...(testsOn.get(b.date) ?? []), b]);
  const taughtBetween = (from: IsoDate, to: IsoDate) => [...eachDay(from, to)].flatMap((d) => taughtOn.get(d) ?? []);
  const dueForRevision = (d: IsoDate) => [1, 7, 30].flatMap((ago) => taughtOn.get(addDays(d, -ago)) ?? []);
  const upcomingSchoolExam = (d: IsoDate) => windows.find((w) => (w.kind === "school_exam" || w.kind === "board_exam") && daysBetween(d, w.from) > 0 && daysBetween(d, w.from) <= 10);

  const days: PlanDay[] = [];
  for (const d of eachDay(start, end)) {
    const blocks: PlanBlock[] = [];
    const add = (startAt: string, minutes: number, kind: BlockKind, title: string, trackable: boolean, extra: Partial<PlanBlock> = {}) =>
      blocks.push({ key: `${kind}:${d}:${startAt}`, date: d, start: startAt, end: addMinutes(startAt, minutes), kind, title, trackable, ...extra });
    const win = windowOn(d);
    const wd = weekday(d);
    const inSchool = school && !vacationOn(d) && wd !== 0;
    const classes = classesOn.get(d) ?? [];
    const dayTests = testsOn.get(d) ?? [];
    const phase = phaseOn(d);
    let type: DayType;

    if (win?.kind === "jee_exam") {
      type = "jee_exam";
      add("08:00", 0, "jee_exam", `${win.title}: your shift and centre are on the admit card`, false);
      add("17:00", 90, "revision", "Light revision: formula sheets and your mistake log only", true);
      add("19:00", 60, "sport", "Walk and unwind", false);
    } else if (win?.kind === "school_exam" || win?.kind === "board_exam") {
      type = win.kind === "board_exam" ? "board_exam" : "school_exam";
      add("09:00", 0, "school_exam", `${win.title}: follow your date sheet`, false);
      add("15:00", 120, "school_prep", "Prepare for the next paper", true);
      add("17:15", 30, "sport", "Walk or stretch", false);
      add("17:45", 105, "school_prep", "Prepare for the next paper: practice answers and diagrams", true);
      add("20:00", 30, "revision", "JEE keep-warm: one formula sheet (30 min)", true);
    } else if (win?.kind === "holiday") {
      type = "holiday";
      add("10:00", 60, "revision", "Light revision (optional)", true);
      add("17:00", 90, "sport", "Outdoor time with friends or family", false);
      add("12:00", 0, "rest", `${win.title}: rest and family time`, false);
    } else if (classes.length) {
      type = "class";
      if (inSchool) add(settings.school.start, minutesBetween(settings.school.start, settings.school.end), "school", "School", false);
      if (inSchool) add(addMinutes(settings.school.end, 45), 60, "homework", "School homework", true);
      if (!inSchool) add("07:00", 45, "sport", "Morning exercise or a sport", true);
      blocks.push(...classes, ...dayTests);
      const after = addMinutes(classes.at(-1)!.end, 45);
      add(after, 45, "review", "Review today's classes: rewrite notes, list doubts", true);
      const topics = finishedOn.get(d) ?? [];
      if (topics.length) {
        add(addMinutes(after, 45), 20, "topic_test", `Topic test${topics.length > 1 ? "s" : ""}: ${topics.map((t) => t.name).join(" · ")}`, true, {
          topicSlugs: topics.map((t) => t.slug),
          test: { scope: "topic", minutes: 20, chapterSlugs: [], topicSlugs: topics.map((t) => t.slug) },
        });
      }
      if (!inSchool) {
        add("14:30", 120, "practice", "Practice: problems from today's classes", true, { topicSlugs: (taughtOn.get(d) ?? []).map((t) => t.slug) });
        add("17:00", 60, "sport", "Sport or outdoor play", true);
      }
    } else if (wd === 0 || (!inSchool && wd === 6)) {
      type = "weekend";
      if (dayTests.length) blocks.push(...dayTests);
      else add("09:30", 120, "revision", "Weekly revision: this week's topics and last month's", true, { topicSlugs: taughtBetween(addDays(d, -6), d).map((t) => t.slug) });
      add("15:30", 120, "co_curricular", "Co-curricular: music, art, a club, coding, volunteering — your choice", true);
      add("18:00", 60, "sport", "Sport or outdoor play", true);
      add("20:30", 30, "plan_week", "Plan the week: check this plan and pack for tomorrow", true);
    } else if (dayTests.length) {
      type = "study";
      if (inSchool) add(settings.school.start, minutesBetween(settings.school.start, settings.school.end), "school", "School", false);
      blocks.push(...dayTests);
      add("20:00", 30, "sport", "Walk or stretch", false);
    } else {
      type = "study";
      const exam = upcomingSchoolExam(d);
      const fromWeek = taughtBetween(addDays(d, -7), d);
      if (inSchool) add(settings.school.start, minutesBetween(settings.school.start, settings.school.end), "school", "School", false);
      const base = inSchool ? addMinutes(settings.school.end, 45) : "09:30";
      add(base, 60, "homework", inSchool ? "School homework" : "Self-study: today's practice set", true);
      add(addMinutes(base, 105), 60, "sport", "Sport or outdoor play (at least an hour)", true);
      if (exam) {
        add(addMinutes(base, 195), 90, "school_prep", `Prepare for ${exam.title.toLowerCase()} (starting ${exam.from})`, true);
      } else {
        add(addMinutes(base, 195), 90, "practice", fromWeek.length ? "Practice: problems from this week's classes" : "Practice: mixed problems", true, { topicSlugs: fromWeek.map((t) => t.slug) });
      }
      const due = dueForRevision(d);
      add(addMinutes(base, 315), 45, "revision", due.length ? `Spaced revision: ${due.slice(0, 3).map((t) => t.name).join(" · ")}${due.length > 3 ? "…" : ""}` : "Revision: formula sheet and mistake log", true, {
        topicSlugs: due.map((t) => t.slug),
      });
      if (wd === 6) add(addMinutes(base, 375), 60, "co_curricular", "Hobby or club time", true);
    }
    if (type !== "jee_exam") add("22:30", 0, "sleep", "Lights out — 8 hours of sleep", false);
    blocks.sort((a, b) => a.start.localeCompare(b.start));
    days.push({ date: d, type, label: win?.title ?? (phase && d === phase.from ? phase.title : undefined), blocks });
  }

  const sched = [...chapterSchedules.values()];
  const count = (scope: TestScope) => tests.filter((t) => t.test?.scope === scope).length;
  const weeklyClassHours = (settings.classDays.length * settings.classesPerDay * CLASS_MINUTES) / 60;
  if (daysBetween(start, phases.find((p) => p.key === "revision")?.from ?? end) < 120) {
    warnings.push({ level: "warning", message: `There are fewer than four months of teaching before revision begins: this is close to a crash course. Consider aiming for JEE ${settings.targetYear + 1}.` });
  }
  return {
    settings,
    start,
    end,
    phases: phases.map(({ key, title, from, to, summary }) => ({ key, title, from, to, summary })),
    windows,
    days,
    chapters: sched,
    warnings,
    stats: {
      classes: classBlocks.length,
      topicTests: days.reduce((n, d) => n + d.blocks.filter((b) => b.kind === "topic_test").length, 0),
      chapterTests: count("chapter"),
      monthlyTests: count("monthly"),
      mocks: count("mock_main") + tests.filter((t) => t.test?.scope === "mock_advanced" && t.key.endsWith(":1")).length,
      classHoursPerWeek: weeklyClassHours,
    },
  };
}

function minutesBetween(a: string, b: string) {
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  return m(b) - m(a);
}
