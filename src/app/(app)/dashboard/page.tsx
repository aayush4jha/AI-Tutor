import { ArrowRight, BookOpen, ClipboardList, Lightbulb, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MasteryBadge } from "@/components/content/mastery-badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Meter } from "@/components/ui/meter";
import { Stat } from "@/components/ui/stat";
import { cn } from "@/lib/cn";
import { formatDate, pct, plural } from "@/lib/format";
import { DayAgenda } from "@/components/planner/plan-ui";
import { formatPlanDate } from "@/lib/planning/format";
import { requireStudent } from "@/server/auth/current-user";
import { getDashboard } from "@/server/learning/dashboard";
import { getStudentPlan } from "@/server/planning/service";

export const metadata: Metadata = { title: "Today" };

function greeting() {
  const hour = Number(new Intl.DateTimeFormat("en-IN", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()));
  return hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
}

const CLASS_LABEL: Record<string, string> = { class_11: "Class 11", class_12: "Class 12", dropper: "12th pass" };

export default async function DashboardPage() {
  const user = await requireStudent("/dashboard");
  const target = (user.profile.targetExam ?? "jee_main_advanced") as "jee_main" | "jee_main_advanced";
  const [d, sp] = await Promise.all([getDashboard(user.id, target), getStudentPlan(user)]);
  const todayPlan = sp.plan.days.find((day) => day.date === sp.today);
  const shown = todayPlan && { ...todayPlan, blocks: todayPlan.blocks.filter((b) => b.trackable).slice(0, 7) };
  const [primary, ...others] = d.recommendations;
  const showAdvanced = target === "jee_main_advanced";

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-8">
        <h1 className="font-serif text-[30px] font-semibold tracking-tight">
          {greeting()}, {user.name.split(" ")[0]}
        </h1>
        <p className="mt-1 text-fg-muted">
          {target === "jee_main" ? "JEE Main" : "JEE Main + Advanced"} {user.profile.targetYear} · {CLASS_LABEL[user.profile.classStatus ?? ""] ?? ""} ·{" "}
          {user.profile.dailyStudyHours} h/day
        </p>
      </header>

      <Card className="mb-6">
        <CardHeader>
          <div>
            <CardTitle>Today&apos;s plan</CardTitle>
            <CardDescription>
              {shown ? (todayPlan.label ?? "From your course plan") : sp.today < sp.plan.start ? `Your course starts on ${formatPlanDate(sp.plan.start)}.` : "Your course plan has ended."}
            </CardDescription>
          </div>
          <ButtonLink href="/planner" variant="secondary" size="sm">
            Open my plan
            <ArrowRight aria-hidden className="size-4" />
          </ButtonLink>
        </CardHeader>
        {shown && shown.blocks.length > 0 && (
          <CardBody className="pt-0">
            <DayAgenda day={shown} plan={sp} />
          </CardBody>
        )}
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {primary && (
            <section aria-labelledby="next-step" className="rounded-[18px] border border-border bg-surface p-6 shadow-card sm:p-7">
              <p id="next-step" className="flex items-center gap-2 text-[13px] font-medium text-accent">
                <Lightbulb aria-hidden className="size-4" />
                Your next step
              </p>
              <h2 className="mt-3 font-serif text-2xl font-semibold tracking-tight">{primary.title}</h2>
              <p className="mt-2 max-w-xl text-fg-muted">{primary.reason}</p>
              <ButtonLink href={primary.href} size="lg" className="mt-5">
                {primary.cta}
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              {others.length > 0 && (
                <div className="mt-7 border-t border-border pt-5">
                  <p className="mb-3 text-[13px] font-medium text-fg-subtle">Also worth doing</p>
                  <ul className="space-y-2">
                    {others.map((r) => (
                      <li key={r.href}>
                        <Link href={r.href} className="group flex items-start justify-between gap-4 rounded-[12px] border border-border px-4 py-3 hover:border-border-strong hover:bg-surface-2">
                          <span>
                            <span className="block text-sm font-medium">{r.title}</span>
                            <span className="mt-0.5 block text-[13px] text-fg-muted">{r.reason}</span>
                          </span>
                          <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-fg-subtle group-hover:text-fg" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {d.chapters.map((chapter) => (
            <Card key={chapter.id}>
              <CardHeader>
                <div>
                  <CardTitle>{chapter.name}</CardTitle>
                  <CardDescription>
                    {chapter.lessonsCompleted} of {plural(chapter.topics.length, "lesson")} completed
                  </CardDescription>
                </div>
                <ButtonLink href={chapter.href} variant="secondary" size="sm">
                  Open chapter
                </ButtonLink>
              </CardHeader>
              <CardBody>
                <Meter value={chapter.lessonsCompleted} max={chapter.topics.length} label={`${chapter.name}: lessons completed`} />
                <ul className="mt-5 divide-y divide-border">
                  {chapter.topics.map((t) => (
                    <li key={t.id} className="flex items-center justify-between gap-3 py-2.5">
                      <Link href={t.href} className="min-w-0 truncate text-sm hover:text-accent">
                        {t.name}
                      </Link>
                      <span className="flex shrink-0 items-center gap-2">
                        {t.mastery && t.mastery.evidenceCount > 0 && (
                          <span className="hidden text-xs text-fg-subtle sm:inline">{plural(t.mastery.evidenceCount, "answer")}</span>
                        )}
                        <MasteryBadge level={t.mastery?.level} />
                      </span>
                    </li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>This week</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="flex items-end justify-between gap-1.5" aria-label={`Studied on ${d.week.activeDays} of the last 7 days`} role="img">
                {d.week.days.map((day) => (
                  <div key={day.key} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className={cn("h-8 w-full max-w-7 rounded-[6px]", day.active ? "bg-accent" : "bg-surface-3")} />
                    <span className="text-[11px] text-fg-subtle">{day.label.slice(0, 2)}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm text-fg-muted">
                Studied on <span className="font-medium text-fg">{d.week.activeDays}</span> of the last 7 days
              </p>
              <div className="mt-5 grid grid-cols-3 gap-4 border-t border-border pt-4">
                <Stat label="Lessons" value={d.week.lessonsCompleted} />
                <Stat label="Questions" value={d.week.questionsAnswered} />
                <Stat label="Doubts" value={d.week.doubtsAsked} />
              </div>
            </CardBody>
          </Card>

          {d.continueLearning && (
            <Card>
              <CardBody className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-accent-soft text-accent">
                  <PlayCircle aria-hidden className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] text-fg-muted">{d.continueLearning.lesson.completed ? "Last studied" : "Continue where you left off"}</p>
                  <Link href={d.continueLearning.href} className="block truncate font-medium hover:text-accent">
                    {d.continueLearning.name}
                  </Link>
                  {!d.continueLearning.lesson.completed && (
                    <Meter
                      className="mt-2"
                      size="sm"
                      value={d.continueLearning.lesson.furthestSection + 1}
                      max={d.continueLearning.lesson.sectionsTotal}
                      label="Lesson progress"
                    />
                  )}
                </div>
              </CardBody>
            </Card>
          )}

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Syllabus covered</CardTitle>
                <CardDescription>Topics whose lesson you&apos;ve completed.</CardDescription>
              </div>
            </CardHeader>
            <CardBody className="space-y-4">
              {(["jee_main", ...(showAdvanced ? (["jee_advanced"] as const) : [])] as const).map((exam) => {
                const c = d.completion[exam];
                return (
                  <div key={exam}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="font-medium">
                        {exam === "jee_main" ? "JEE Main" : "JEE Advanced"} {c.year}
                      </span>
                      <span className="text-fg-muted" style={{ fontVariantNumeric: "tabular-nums" }}>
                        {c.completed} / {c.total} · {pct(c.total ? c.completed / c.total : 0, 1)}
                      </span>
                    </div>
                    <Meter value={c.completed} max={c.total} label={`${exam === "jee_main" ? "JEE Main" : "JEE Advanced"} syllabus covered`} />
                  </div>
                );
              })}
              <p className="text-[13px] text-fg-subtle">
                {d.availableChapters} of {d.totalChapters} chapters are open so far; the rest are mapped and being prepared.
              </p>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tests</CardTitle>
            </CardHeader>
            <CardBody className="pt-2">
              {d.recentTests.length === 0 && d.upcomingTests.length === 0 ? (
                <EmptyState icon={ClipboardList} title="No tests yet" className="py-6" />
              ) : (
                <ul className="space-y-2">
                  {d.recentTests.map((t) => (
                    <li key={t.id}>
                      <Link href={`/tests/attempts/${t.id}`} className="flex items-center justify-between gap-3 rounded-[10px] px-2 py-2 hover:bg-surface-2">
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium">{t.title}</span>
                          <span className="text-xs text-fg-subtle">{formatDate(t.submittedAt)}</span>
                        </span>
                        <span className="shrink-0 text-sm font-semibold">
                          {t.score}
                          <span className="font-normal text-fg-subtle"> / {t.maxScore}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  {d.upcomingTests.map((t) => (
                    <li key={t.id}>
                      <Link href={`/tests/${t.id}`} className="flex items-center justify-between gap-3 rounded-[10px] px-2 py-2 hover:bg-surface-2">
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium">{t.title}</span>
                          <span className="text-xs text-fg-subtle">Not attempted · {t.chapterName}</span>
                        </span>
                        <BookOpen aria-hidden className="size-4 shrink-0 text-fg-subtle" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
