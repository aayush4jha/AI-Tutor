import { AlertTriangle, BookMarked, Flag, ListChecks, Users } from "lucide-react";
import Link from "next/link";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Stat } from "@/components/ui/stat";
import { requirePermission } from "@/server/auth/current-user";
import { runCurriculumAudit } from "@/server/curriculum/admin";
import { getAdminOverview } from "@/server/governance/admin-queries";
import { isAiConfigured } from "@/server/tutoring/doubts";

export default async function AdminOverviewPage() {
  const user = await requirePermission("admin.access");
  const [o, issues] = await Promise.all([getAdminOverview(), runCurriculumAudit()]);
  const errors = issues.filter((i) => i.severity === "error").length;
  const queue = [
    { label: "Lessons & notes awaiting review", value: o.content.in_review ?? 0, href: "/admin/content?status=in_review", icon: BookMarked },
    { label: "Questions awaiting review", value: o.questions.in_review ?? 0, href: "/admin/questions?status=in_review", icon: ListChecks },
    { label: "Approved, not yet published", value: (o.content.approved ?? 0) + (o.questions.approved ?? 0), href: "/admin/content?status=approved", icon: BookMarked },
    { label: "Reported AI answers", value: o.flaggedAnswers, href: "/admin/flags", icon: Flag },
  ];
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title={`Welcome, ${user.name.split(" ")[0]}`} description="Review queues, curriculum health and AI usage at a glance." />
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {queue.map((q) => (
          <Link key={q.label} href={q.href} className="rounded-[var(--radius-card)] border border-border bg-surface p-5 shadow-card hover:border-border-strong">
            <q.icon aria-hidden className="mb-3 size-5 text-fg-subtle" />
            <Stat label={q.label} value={q.value} />
          </Link>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Curriculum health</CardTitle>
              <CardDescription>Automated audit of open chapters and syllabus mapping.</CardDescription>
            </div>
            <Link href="/admin/curriculum" className="text-sm text-accent hover:underline">
              Open audit
            </Link>
          </CardHeader>
          <CardBody>
            <div className="flex gap-8">
              <Stat label="Blocking issues" value={<span className={errors ? "text-danger" : ""}>{errors}</span>} />
              <Stat label="Warnings" value={issues.length - errors} />
            </div>
            {issues.slice(0, 4).map((i, n) => (
              <p key={n} className="mt-3 flex gap-2 text-sm text-fg-muted">
                <AlertTriangle aria-hidden className={i.severity === "error" ? "mt-0.5 size-4 shrink-0 text-danger" : "mt-0.5 size-4 shrink-0 text-warning"} />
                <span>
                  <span className="text-fg">{i.where}</span> — {i.message}
                </span>
              </p>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>AI tutor · last 7 days</CardTitle>
              <CardDescription>{isAiConfigured() ? "Provider configured." : "No AI provider key configured — the tutor is disabled for students."}</CardDescription>
            </div>
          </CardHeader>
          <CardBody className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            <Stat label="Answers" value={o.aiUsage7d.calls} />
            <Stat label="Errors" value={o.aiUsage7d.errors} />
            <Stat label="Tokens" value={`${Math.round((o.aiUsage7d.inputTokens + o.aiUsage7d.outputTokens) / 1000)}K`} />
            <Stat label="Est. cost" value={`$${o.aiUsage7d.costUsd.toFixed(2)}`} hint="List-price estimate" />
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Students</CardTitle>
          </CardHeader>
          <CardBody className="flex items-center gap-4">
            <Users aria-hidden className="size-8 text-fg-subtle" />
            <Stat label="Registered students" value={o.students} hint="Individual student records are not browsable here by design." />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
