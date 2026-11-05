import { CalendarDays, ChevronLeft, ChevronRight, Settings2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { replanAction } from "@/app/(app)/planner/actions";
import { SubmitButton } from "@/components/client/submit-button";
import { DayAgenda, PhaseTimeline, WeekStrip, weekOf } from "@/components/planner/plan-ui";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Stat } from "@/components/ui/stat";
import { addDays, type IsoDate, startOfWeek } from "@/lib/planning/calendar";
import { formatLongDay, formatPlanDate, WEEKDAY_NAMES } from "@/lib/planning/format";
import { PROGRAMME_LABEL } from "@/lib/planning/settings";
import { requireStudent } from "@/server/auth/current-user";
import { getStudentPlan } from "@/server/planning/service";

export const metadata: Metadata = { title: "My plan" };

const isDate = (v: string | undefined): v is IsoDate => !!v && /^\d{4}-\d{2}-\d{2}$/.test(v);

export default async function PlannerPage({ searchParams }: { searchParams: Promise<{ day?: string; notice?: string; saved?: string; replanned?: string }> }) {
  const user = await requireStudent("/planner");
  const params = await searchParams;
  const sp = await getStudentPlan(user);
  const { plan, today, summary } = sp;
  const s = plan.settings;
  // Before the course starts, show its first day; after it ends, its last.
  const fallback = today < plan.start ? plan.start : today > plan.end ? plan.end : today;
  const selected = isDate(params.day) && params.day >= plan.start && params.day <= plan.end ? params.day : fallback;
  const day = plan.days.find((d) => d.date === selected)!;
  const week = weekOf(plan, selected);
  const elapsed = plan.days.filter((d) => d.date < today).length;
  const keyDates = plan.windows.filter((w) => w.kind !== "vacation" && w.to >= plan.start && w.from <= plan.end);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        eyebrow={PROGRAMME_LABEL[s.programme]}
        title="My course plan"
        description={`${s.targetExam === "jee_main" ? "JEE Main" : "JEE Main + Advanced"} ${s.targetYear}: ${formatPlanDate(plan.start)} to ${formatPlanDate(plan.end)}. Classes on ${s.classDays
          .slice()
          .sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7))
          .map((d) => WEEKDAY_NAMES[d])
          .join(", ")} · ${plan.stats.classHoursPerWeek} hours of class a week.`}
        actions={
          <>
            <ButtonLink href="/planner/calendar" variant="secondary" size="sm">
              <CalendarDays aria-hidden className="size-4" /> Calendar
            </ButtonLink>
            <ButtonLink href="/planner/settings" variant="secondary" size="sm">
              <Settings2 aria-hidden className="size-4" /> Plan settings
            </ButtonLink>
          </>
        }
      />

      {params.notice && <Callout tone="info" title="This test isn't ready yet">{params.notice}</Callout>}
      {params.saved && <Callout tone="success" title="Plan updated with your settings." />}
      {params.replanned && <Callout tone="success" title={`Re-planned: the remaining syllabus now starts on ${formatPlanDate(params.replanned)} and is spread over the time left.`} />}
      {!sp.saved && (
        <Callout tone="info" title="This plan uses defaults from your profile">
          Set your class days, class time and your school&apos;s exam dates in <Link className="font-medium underline" href="/planner/settings">plan settings</Link> so the plan fits your week.
        </Callout>
      )}
      {plan.warnings.map((w) => (
        <Callout key={w.message} tone={w.level === "warning" ? "warning" : "info"} title={w.message} />
      ))}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Stat label="Classes done" value={`${summary.classesDone} / ${summary.classesDue}`} hint={summary.classesDue ? "of the classes so far" : "none due yet"} />
        <Stat label="Tests taken" value={`${summary.testsDone} / ${summary.testsDue}`} hint="topic, chapter and monthly tests so far" />
        <Stat label="Course" value={`${Math.round((elapsed / plan.days.length) * 100)}%`} hint={`${plan.stats.classes} classes · ${plan.stats.chapterTests} chapter tests · ${plan.stats.monthlyTests} monthly tests · ${plan.stats.mocks} mocks`} />
        <div className="rounded-[14px] border border-border bg-surface p-4 shadow-card">
          <p className="text-[13px] text-fg-muted">Last three weeks</p>
          {summary.behind >= 3 ? (
            <>
              <p className="mt-1 text-[15px] font-medium text-warning">{summary.behind} classes not ticked</p>
              <form action={replanAction} className="mt-2">
                <SubmitButton size="sm" variant="secondary" pendingLabel="Re-planning…">
                  Re-plan from next week
                </SubmitButton>
              </form>
            </>
          ) : (
            <p className="mt-1 text-[15px] font-medium text-success">On track</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>{selected === today ? "Today" : formatLongDay(selected)}</CardTitle>
              <CardDescription>
                {selected === today ? formatLongDay(selected) : day.label ?? "Your routine for the day"}
                {selected < plan.start && " · before your course starts"}
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <ButtonLink href={`/planner?day=${addDays(selected, -1)}`} variant="ghost" size="sm" aria-label="Previous day">
                <ChevronLeft aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href={`/planner?day=${addDays(selected, 1)}`} variant="ghost" size="sm" aria-label="Next day">
                <ChevronRight aria-hidden className="size-4" />
              </ButtonLink>
            </div>
          </CardHeader>
          <CardBody className="pt-0">
            <DayAgenda day={day} plan={sp} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>How your week works</CardTitle>
              <CardDescription>The same rhythm all year, lighter around school exams.</CardDescription>
            </div>
          </CardHeader>
          <CardBody className="space-y-3 pt-0 text-[14px] text-fg-muted">
            <p>
              <span className="font-medium text-fg">Class days:</span> {s.classesPerDay} classes of 90 minutes, then a short review and the topic test for each topic finished that day.
            </p>
            <p>
              <span className="font-medium text-fg">Other days:</span> practice on the week&apos;s topics, spaced revision (what you learnt 1, 7 and 30 days ago), and at least an hour of sport.
            </p>
            <p>
              <span className="font-medium text-fg">Weekends:</span> chapter tests after each chapter, a monthly test on the last Sunday, time for a hobby or club, and rest.
            </p>
            <p>
              <span className="font-medium text-fg">Exam season:</span> JEE classes pause for school, pre-board and board exams; you keep only a 30-minute daily formula revision.
            </p>
            <p>
              <span className="font-medium text-fg">Sleep:</span> lights out by 22:30. Eight hours of sleep is part of the plan, not a luxury.
            </p>
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Week of {formatPlanDate(startOfWeek(selected))}</CardTitle>
            <CardDescription>Pick a day to see its full routine.</CardDescription>
          </div>
          <div className="flex gap-1">
            <ButtonLink href={`/planner?day=${addDays(startOfWeek(selected), -7)}`} variant="ghost" size="sm" aria-label="Previous week">
              <ChevronLeft aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href={`/planner?day=${addDays(startOfWeek(selected), 7)}`} variant="ghost" size="sm" aria-label="Next week">
              <ChevronRight aria-hidden className="size-4" />
            </ButtonLink>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <WeekStrip days={week} selected={selected} today={today} />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>The whole course</CardTitle>
            <CardDescription>
              {plan.chapters.length} chapters · {Math.round(plan.days.length / 7)} weeks · syllabus pace {Math.round((plan.chapters.reduce((a, c) => a + c.classes, 0) / Math.max(1, plan.chapters.reduce((a, c) => a + c.ideal, 0))) * 100)}% of comfortable
            </CardDescription>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <PhaseTimeline plan={plan} today={today} />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Key dates</CardTitle>
            <CardDescription>Estimated from the usual calendar. Set your school&apos;s real dates in plan settings.</CardDescription>
          </div>
        </CardHeader>
        <CardBody className="pt-0">
          <ul className="divide-y divide-border text-[14px]">
            {keyDates.map((w) => (
              <li key={w.key} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <span className="font-medium">{w.title}</span>
                <span className="flex items-center gap-2 text-fg-muted">
                  {formatPlanDate(w.from)}
                  {w.to !== w.from && ` – ${formatPlanDate(w.to)}`}
                  {w.estimated ? <Badge tone="outline">estimated</Badge> : <Badge tone="success">your date</Badge>}
                </span>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </div>
  );
}
