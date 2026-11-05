import {
  BookMarked,
  BookOpenCheck,
  CalendarCheck,
  ClipboardList,
  Coffee,
  Dumbbell,
  FileText,
  Flag,
  ListChecks,
  type LucideIcon,
  Moon,
  NotebookPen,
  Palette,
  PencilLine,
  Presentation,
  RotateCcw,
  School,
  SearchCheck,
} from "lucide-react";
import Link from "next/link";
import { openPlanTestAction } from "@/app/(app)/planner/actions";
import { SubmitButton } from "@/components/client/submit-button";
import { Badge, SubjectTag } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { addDays, daysBetween, type IsoDate, monthKey, startOfWeek } from "@/lib/planning/calendar";
import { formatDay, formatMonthShort, formatPlanDate, WEEKDAY_SHORT } from "@/lib/planning/format";
import type { BlockKind, CoursePlan, PlanBlock, PlanDay } from "@/lib/planning/planner";
import { SUBJECT_NAME } from "@/lib/planning/sequence";
import { itemState, type PlanLinks, type StudentPlan } from "@/server/planning/service";
import { TickButton } from "./tick-button";

const ICON: Record<BlockKind, LucideIcon> = {
  school: School,
  homework: NotebookPen,
  class: Presentation,
  review: BookOpenCheck,
  topic_test: ListChecks,
  practice: PencilLine,
  revision: RotateCcw,
  test: ClipboardList,
  test_analysis: SearchCheck,
  sport: Dumbbell,
  co_curricular: Palette,
  school_exam: FileText,
  school_prep: BookMarked,
  jee_exam: Flag,
  rest: Coffee,
  plan_week: CalendarCheck,
  sleep: Moon,
};

/** Learning blocks in the accent colour, tests in the warning colour family, wellbeing in green, the rest muted. */
const TONE: Partial<Record<BlockKind, string>> = {
  class: "text-accent",
  review: "text-accent",
  practice: "text-accent",
  revision: "text-accent",
  topic_test: "text-warning",
  test: "text-warning",
  test_analysis: "text-warning",
  jee_exam: "text-danger",
  sport: "text-success",
  co_curricular: "text-success",
  rest: "text-success",
};

function blockLink(block: PlanBlock, links: PlanLinks): { href: string; label: string } | null {
  const topic = block.topicSlugs?.map((k) => links.topics[k]).find((t) => t?.available);
  if (block.kind === "class" && block.chapterSlug) {
    if (topic) return { href: topic.href, label: "Open lesson" };
    const chapter = links.chapters[block.chapterSlug];
    return chapter?.available ? { href: chapter.href, label: "Open chapter" } : null;
  }
  if (block.kind === "practice" && topic) return { href: topic.practiceHref, label: "Practise" };
  if (block.kind === "revision" && topic) return { href: `${topic.href}/notes`, label: "Notes" };
  return null;
}

function chapterAvailable(block: PlanBlock, links: PlanLinks) {
  return !block.chapterSlug || links.chapters[block.chapterSlug]?.available;
}

/** One day's routine, hour by hour, with ticks and links into the lessons, practice and tests it refers to. */
export function DayAgenda({ day, plan }: { day: PlanDay; plan: Pick<StudentPlan, "status" | "links" | "today"> }) {
  return (
    <ol className="divide-y divide-border">
      {day.blocks.map((block) => {
        const Icon = ICON[block.kind];
        const state = itemState(block, plan.status, plan.today);
        const link = blockLink(block, plan.links);
        const marker = block.start === block.end;
        return (
          <li key={block.key} className={cn("flex items-start gap-3 py-3", state === "done" && block.trackable && "opacity-60")}>
            <span className="w-[92px] shrink-0 pt-0.5 font-mono text-[12.5px] text-fg-subtle tabular-nums">{marker ? (block.kind === "sleep" ? `by ${block.start}` : "all day") : `${block.start}–${block.end}`}</span>
            <Icon aria-hidden className={cn("mt-0.5 size-[18px] shrink-0", TONE[block.kind] ?? "text-fg-subtle")} />
            <div className="min-w-0 flex-1">
              <p className={cn("text-[14.5px] leading-snug font-medium", state === "skipped" && "line-through")}>
                {block.subject && <SubjectTag slug={block.subject} name={SUBJECT_NAME[block.subject]} className="mr-2 align-[1px]" />}
                {block.subject ? block.title.replace(`${SUBJECT_NAME[block.subject]} · `, "") : block.title}
              </p>
              {block.detail && <p className="mt-0.5 text-[13px] leading-snug text-fg-muted">{block.detail}</p>}
              <div className="mt-1.5 flex flex-wrap items-center gap-2 empty:hidden">
                {state === "missed" && <Badge tone="danger">Missed</Badge>}
                {block.kind === "class" && !chapterAvailable(block, plan.links) && <Badge tone="neutral">Lesson coming soon</Badge>}
                {link && (
                  <Link href={link.href} className="text-[13px] font-medium text-accent hover:underline">
                    {link.label}
                  </Link>
                )}
                {block.test && block.date <= plan.today && state !== "done" && (
                  <form action={openPlanTestAction.bind(null, block.key, block.date)}>
                    <SubmitButton size="sm" variant="secondary" pendingLabel="Opening…">
                      Start test
                    </SubmitButton>
                  </form>
                )}
              </div>
            </div>
            {block.trackable && <TickButton itemKey={block.key} date={block.date} status={plan.status[block.key] ?? null} label={block.title} />}
          </li>
        );
      })}
    </ol>
  );
}

const DAY_TYPE_LABEL: Partial<Record<PlanDay["type"], string>> = {
  class: "Classes",
  study: "Self-study",
  weekend: "Weekend",
  school_exam: "School exams",
  board_exam: "Board exams",
  jee_exam: "JEE",
  holiday: "Holiday",
};

/** The headline items of a day: classes by subject and any test. */
function daySummary(day: PlanDay) {
  const classes = day.blocks.filter((b) => b.kind === "class");
  const tests = day.blocks.filter((b) => b.kind === "test");
  return { classes, tests };
}

/** Seven days at a glance; each day links to its full routine. */
export function WeekStrip({ days, selected, today }: { days: PlanDay[]; selected: IsoDate; today: IsoDate }) {
  return (
    <ol className="grid grid-cols-1 gap-2 sm:grid-cols-7">
      {days.map((day) => {
        const { classes, tests } = daySummary(day);
        return (
          <li key={day.date}>
            <Link
              href={`/planner?day=${day.date}`}
              aria-current={day.date === selected ? "date" : undefined}
              className={cn(
                "flex h-full flex-col gap-1.5 rounded-[12px] border p-3 text-[13px] transition-colors hover:bg-surface-2",
                day.date === selected ? "border-accent bg-accent-soft" : "border-border bg-surface",
              )}
            >
              <span className="flex items-baseline justify-between gap-2">
                <span className="font-medium">{formatDay(day.date)}</span>
                {day.date === today && <span className="text-[11px] font-semibold text-accent uppercase">Today</span>}
              </span>
              <span className="text-[12px] text-fg-subtle">{day.label ?? DAY_TYPE_LABEL[day.type]}</span>
              {classes.map((c) => (
                <span key={c.key} className="truncate text-fg-muted">
                  {c.subject ? `${SUBJECT_NAME[c.subject]}: ` : ""}
                  {c.title.split(" · ").slice(c.subject ? 1 : 0).join(" · ")}
                </span>
              ))}
              {tests.map((t) => (
                <span key={t.key} className="truncate font-medium text-warning">
                  {t.title}
                </span>
              ))}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** A month of the plan: classes per subject, tests and exam windows, each day linking to its routine. */
export function MonthGrid({ plan, month, today }: { plan: CoursePlan; month: string; today: IsoDate }) {
  const first = `${month}-01`;
  const gridStart = startOfWeek(first);
  const byDate = new Map(plan.days.map((d) => [d.date, d]));
  const cells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
  const weeks = cells.slice(35).every((d) => monthKey(d) !== month) ? cells.slice(0, 35) : cells;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] table-fixed border-collapse text-[12px]">
        <thead>
          <tr>
            {[1, 2, 3, 4, 5, 6, 0].map((wd) => (
              <th key={wd} scope="col" className="pb-2 text-left font-medium text-fg-subtle">
                {WEEKDAY_SHORT[wd]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: weeks.length / 7 }, (_, w) => (
            <tr key={w}>
              {weeks.slice(w * 7, w * 7 + 7).map((d) => {
                const day = byDate.get(d);
                const inMonth = monthKey(d) === month;
                const { classes, tests } = day ? daySummary(day) : { classes: [], tests: [] };
                const blocked = day && ["school_exam", "board_exam", "jee_exam", "holiday"].includes(day.type);
                return (
                  <td key={d} className="h-[104px] border border-border p-0 align-top">
                    {day && inMonth ? (
                      <Link
                        href={`/planner?day=${d}`}
                        className={cn("flex h-full flex-col gap-1 p-1.5 hover:bg-surface-2", blocked && "bg-surface-2", d === today && "ring-2 ring-accent ring-inset")}
                        aria-label={`${formatDay(d)}: ${day.label ?? DAY_TYPE_LABEL[day.type] ?? ""}`}
                      >
                        <span className={cn("text-[12px] font-medium", d === today && "text-accent")}>{Number(d.slice(8))}</span>
                        {day.label && <span className="line-clamp-2 text-[11px] leading-tight text-fg-muted">{day.label}</span>}
                        <span className="flex flex-wrap gap-1">
                          {classes.map((c) => (
                            <span key={c.key} title={c.title} className="rounded bg-accent-soft px-1 text-[10.5px] font-medium text-accent">
                              {c.subject ? SUBJECT_NAME[c.subject].slice(0, 4) : "Rev"}
                            </span>
                          ))}
                        </span>
                        {tests.slice(0, 2).map((t) => (
                          <span key={t.key} className="truncate text-[10.5px] font-medium text-warning" title={t.title}>
                            {t.test?.scope === "chapter" ? "Chapter test" : t.title.split(" · ")[0]}
                          </span>
                        ))}
                      </Link>
                    ) : (
                      <span className="block h-full p-1.5 text-fg-subtle/50">{inMonth ? Number(d.slice(8)) : ""}</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const PHASE_FILL: Record<string, string> = {
  class11: "bg-accent",
  class12: "bg-accent",
  teach: "bg-accent",
  consolidate11: "bg-accent/45",
  revision: "bg-accent/45",
  revision2: "bg-accent/45",
  boards: "bg-fg-subtle/45",
  main1: "bg-primary",
  main2: "bg-primary",
  advanced: "bg-accent/70",
};

/** The whole course on one line: phases to scale, month labels, and where today falls. */
export function PhaseTimeline({ plan, today }: { plan: CoursePlan; today: IsoDate }) {
  const total = Math.max(1, daysBetween(plan.start, plan.end) + 1);
  const at = (d: IsoDate) => (Math.min(Math.max(daysBetween(plan.start, d), 0), total) / total) * 100;
  const months: IsoDate[] = [];
  for (let d = `${monthKey(plan.start)}-01`; d <= plan.end; d = `${monthKey(addDays(d, 32))}-01`) if (d >= plan.start) months.push(d);
  return (
    <div>
      <div className="relative h-9 overflow-hidden rounded-[10px] bg-surface-2" role="img" aria-label="Course phases from start to finish (listed below)">
        {plan.phases.map((p) => (
          <span
            key={p.key}
            title={`${p.title}: ${formatPlanDate(p.from)} – ${formatPlanDate(p.to)}`}
            className={cn("absolute inset-y-0 border-r-2 border-surface", PHASE_FILL[p.key] ?? "bg-accent/30")}
            style={{ left: `${at(p.from)}%`, width: `${Math.max(0.6, at(addDays(p.to, 1)) - at(p.from))}%` }}
          />
        ))}
        {today >= plan.start && today <= plan.end && <span aria-hidden className="absolute inset-y-0 w-[3px] bg-fg" style={{ left: `${at(today)}%` }} />}
      </div>
      <div className="relative mt-1 h-4 text-[11px] text-fg-subtle">
        {months
          .filter((_, i) => i % Math.max(1, Math.ceil(months.length / 12)) === 0)
          .map((m) => (
            <span key={m} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${at(m)}%` }}>
              {formatMonthShort(m)}
              {m.slice(5, 7) === "01" || m === months[0] ? ` ${m.slice(2, 4)}` : ""}
            </span>
          ))}
      </div>
      <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {plan.phases.map((p) => (
          <li key={p.key} className={cn("flex gap-3 rounded-[12px] border border-border p-3", today >= p.from && today <= p.to && "border-accent")}>
            <span aria-hidden className={cn("mt-1 size-3 shrink-0 rounded-sm", PHASE_FILL[p.key] ?? "bg-accent/30")} />
            <div className="min-w-0">
              <p className="text-[14px] font-medium">
                {p.title}
                {today >= p.from && today <= p.to && <span className="ml-2 text-[11px] font-semibold text-accent uppercase">Now</span>}
              </p>
              <p className="text-[12.5px] text-fg-subtle">
                {formatPlanDate(p.from)} – {formatPlanDate(p.to)}
              </p>
              <p className="mt-1 text-[13px] text-fg-muted">{p.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const weekOf = (plan: CoursePlan, day: IsoDate) => {
  const monday = startOfWeek(day);
  return plan.days.filter((d) => d.date >= monday && d.date <= addDays(monday, 6));
};
