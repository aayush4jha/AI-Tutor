import { ArrowRight, BookOpenCheck, ClipboardCheck, Compass, Layers, LineChart, MessageCircleQuestion, ShieldCheck, Target } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/client/theme-toggle";
import { Markdown } from "@/components/content/markdown";
import { SubjectTag } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getCurrentUser } from "@/server/auth/current-user";
import { isStaff } from "@/server/auth/permissions";
import { getPublicStats } from "@/server/curriculum/public-stats";
import { getTopicPage } from "@/server/curriculum/queries";

export const dynamic = "force-dynamic";

const LOOP = [
  { icon: BookOpenCheck, title: "Learn", body: "Structured lessons with derivations, graphs, worked examples and quick checks — in the order a good teacher would take you." },
  { icon: ClipboardCheck, title: "Practise", body: "Topic questions checked on the server, with hints when you're stuck and full solutions after you answer." },
  { icon: Target, title: "Test", body: "Timed chapter tests with real JEE marking — negative marks and JEE Advanced partial credit included." },
  { icon: LineChart, title: "Understand", body: "Where the marks went: topic accuracy, time per question and the likely cause of each mistake." },
  { icon: Compass, title: "Next step", body: "One clear recommendation, with the reason, drawn from your own answers — not from watch time." },
];

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Reviewed before it reaches you",
    body: "Lessons and questions are versioned and go through a separate reviewer before publication. Fixes never silently change a score you already earned.",
  },
  {
    icon: Layers,
    title: "Evidence, not activity",
    body: "Mastery comes only from graded answers, and every estimate says how much evidence it rests on. Reading a lesson is progress — not proof of understanding.",
  },
  {
    icon: MessageCircleQuestion,
    title: "An AI tutor that shows its working",
    body: "It checks its arithmetic with a calculator before answering, links you to the lesson behind the idea, and says so when it isn't sure.",
  },
];

async function workedExample() {
  try {
    const page = await getTopicPage("physics", "motion-in-a-straight-line", "free-fall");
    const example = page.lesson?.body.sections.find((s) => s.kind === "example");
    return example && example.kind === "example" ? { title: example.title, problem: example.problem, solution: example.solution, lesson: page.lesson!.title } : null;
  } catch {
    return null;
  }
}

export default async function LandingPage() {
  const [user, stats, example] = await Promise.all([getCurrentUser(), getPublicStats(), workedExample()]);
  const home = user ? (isStaff(user.role) ? "/admin" : "/dashboard") : null;
  const main = stats.syllabus.find((s) => s.exam === "jee_main");
  const advanced = stats.syllabus.find((s) => s.exam === "jee_advanced");

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-bg/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-fg-muted md:flex">
            <a href="#how" className="hover:text-fg">How it works</a>
            <a href="#principles" className="hover:text-fg">Principles</a>
            <a href="#available" className="hover:text-fg">What&apos;s available</a>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle className="hidden sm:inline-flex" />
            {home ? (
              <ButtonLink href={home} size="sm">
                Open {isStaff(user!.role) ? "admin" : "dashboard"}
              </ButtonLink>
            ) : (
              <>
                <ButtonLink href="/login" variant="ghost" size="sm">
                  Sign in
                </ButtonLink>
                <ButtonLink href="/signup" size="sm">
                  Start free
                </ButtonLink>
              </>
            )}
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto grid grid-cols-1 max-w-6xl gap-12 px-5 pt-16 pb-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:pt-24">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-[13px] text-fg-muted">
              <span className="size-1.5 rounded-full bg-success" aria-hidden />
              JEE Main {main?.year ?? ""} · JEE Advanced syllabus mapped
            </p>
            <h1 className="font-serif text-[40px] leading-[1.08] font-semibold tracking-tight text-fg sm:text-[54px]">
              Your personal AI coaching institute.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
              The structure of a good classroom, the patience of a personal tutor and the honesty of a real test — for JEE Main and Advanced, from Class 11
              to exam day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={home ?? "/signup"} size="lg">
                {home ? "Continue learning" : "Start learning free"}
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="#how" variant="secondary" size="lg">
                See how it works
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-fg-subtle">No rank guarantees. No dark patterns. Your data is never sold or used for advertising.</p>
          </div>

          {example && (
            <figure className="relative rounded-[18px] border border-border bg-surface p-6 shadow-pop sm:p-7">
              <figcaption className="mb-4 flex items-center justify-between gap-3">
                <SubjectTag slug="physics" name={`Physics · ${example.lesson}`} />
                <span className="text-xs text-fg-subtle">From a published lesson</span>
              </figcaption>
              <h2 className="font-serif text-xl font-semibold tracking-tight">{example.title}</h2>
              <Markdown className="mt-3 text-[15px]" compact>
                {example.problem}
              </Markdown>
              <div className="mt-5 border-t border-border pt-4">
                <p className="mb-2 text-xs font-semibold tracking-wide text-fg-subtle uppercase">Solution</p>
                <div className="relative max-h-56 overflow-hidden">
                  <Markdown className="text-[15px]" compact>
                    {example.solution}
                  </Markdown>
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface to-transparent" />
                </div>
              </div>
            </figure>
          )}
        </section>

        <section id="how" className="border-y border-border bg-surface/60">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">One loop, every day</h2>
            <p className="mt-3 max-w-2xl text-fg-muted">
              Every activity produces evidence, and the evidence decides what you should do next. That&apos;s the difference between a library of videos and a
              coaching institute.
            </p>
            <ol className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {LOOP.map((step, i) => (
                <li key={step.title} className="relative">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-[10px] bg-accent-soft text-accent">
                      <step.icon aria-hidden className="size-[18px]" />
                    </span>
                    <span className="font-mono text-xs text-fg-subtle">0{i + 1}</span>
                  </div>
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="principles" className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-serif text-3xl font-semibold tracking-tight">Built to earn your trust</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-card">
                <p.icon aria-hidden className="size-5 text-accent" />
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="available" className="border-t border-border bg-surface/60">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="font-serif text-3xl font-semibold tracking-tight">What&apos;s available today</h2>
            <p className="mt-3 max-w-2xl text-fg-muted">
              We&apos;re opening the syllabus one reviewed chapter at a time rather than publishing everything at once. Here is exactly where things stand.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-4">
                {stats.pilot.length === 0 && <p className="text-fg-muted">No chapters are open yet.</p>}
                {stats.pilot.map((c) => (
                  <div key={c.id} className="rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-card">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <SubjectTag slug={c.subjectSlug} name={c.subject} />
                      <span className="text-xs font-medium text-success">Open now</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl font-semibold">{c.name}</h3>
                    <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                      {[
                        ["Topics", c.topics],
                        ["Lessons", c.lessons],
                        ["Practice questions", c.practice],
                        ["Chapter tests", c.tests],
                      ].map(([label, value]) => (
                        <div key={label as string}>
                          <dt className="text-[13px] text-fg-muted">{label}</dt>
                          <dd className="mt-0.5 text-2xl font-semibold">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6 shadow-card">
                <h3 className="font-semibold">The full map</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  {stats.chapterTotal} chapters and {stats.topicTotal} topics across Physics, Chemistry and Mathematics, each tagged against the official{" "}
                  {main ? `JEE Main ${main.year}` : "JEE Main"} and {advanced ? `JEE Advanced ${advanced.year}` : "JEE Advanced"} syllabi. Chapters show as{" "}
                  <em>planned</em> until their lessons, questions and tests pass review.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                  Pilot content was drafted with AI assistance and checked automatically (equations, answer keys, structure). Subject-expert review is part
                  of the publishing workflow and is shown on each lesson.
                </p>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <ButtonLink href={home ?? "/signup"} size="lg">
                {home ? "Continue learning" : "Create a free account"}
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
              {!home && (
                <Link href="/login" className="text-sm font-medium text-fg-muted hover:text-fg">
                  I already have an account
                </Link>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <Logo className="opacity-80" />
          <p>JEE Main and JEE Advanced are conducted by NTA and the IITs. This platform is independent and not affiliated with them.</p>
        </div>
      </footer>
    </div>
  );
}
