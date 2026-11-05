import { AlertTriangle, CircleAlert } from "lucide-react";
import Link from "next/link";
import { SubmitButton } from "@/components/client/submit-button";
import { Badge, SubjectTag } from "@/components/ui/badge";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Select } from "@/components/ui/field";
import { PageHeader } from "@/components/ui/page-header";
import { requirePermission } from "@/server/auth/current-user";
import { can } from "@/server/auth/permissions";
import { getAdminCurriculum, runCurriculumAudit } from "@/server/curriculum/admin";
import { setChapterAvailabilityAction } from "../actions";

export const metadata = { title: "Curriculum" };

export default async function AdminCurriculumPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await requirePermission("admin.access");
  const { error } = await searchParams;
  const canManage = can(user, "curriculum.manage");
  const [tree, issues] = await Promise.all([getAdminCurriculum(), runCurriculumAudit()]);
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Curriculum" description="The syllabus tree, chapter availability, and an automated audit for missing content, thin question banks and broken prerequisites." />
      {error && <Callout tone="danger" title={error} className="mb-6" />}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Audit ({issues.length})</CardTitle>
        </CardHeader>
        <CardBody>
          {issues.length === 0 ? (
            <p className="text-sm text-success">No issues found.</p>
          ) : (
            <ul className="max-h-80 divide-y divide-border overflow-y-auto">
              {issues.map((i, n) => (
                <li key={n} className="flex items-start gap-3 py-2.5 text-sm">
                  {i.severity === "error" ? (
                    <AlertTriangle aria-label="Blocking" className="mt-0.5 size-4 shrink-0 text-danger" />
                  ) : (
                    <CircleAlert aria-label="Warning" className="mt-0.5 size-4 shrink-0 text-warning" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="font-medium">{i.where}</span> <span className="text-fg-muted">— {i.message}</span>
                  </span>
                  <Link href={i.href} className="shrink-0 text-accent hover:underline">
                    Fix
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>
      <div className="space-y-10">
        {tree.map((s) => (
          <section key={s.id}>
            <h2 className="mb-3 flex items-center gap-2 font-serif text-2xl font-semibold">
              <SubjectTag slug={s.slug} name="" />
              {s.name}
            </h2>
            <div className="space-y-3">
              {s.units.map((u) => (
                <Card key={u.id}>
                  <CardHeader className="pb-1">
                    <CardTitle className="text-[13px] text-fg-muted">{u.name}</CardTitle>
                  </CardHeader>
                  <CardBody className="pt-1">
                    <ul className="divide-y divide-border">
                      {u.chapters.map((c) => (
                        <li key={c.id} className="flex flex-wrap items-center gap-3 py-2.5">
                          <Link href={`/admin/curriculum/${c.id}`} className="min-w-0 flex-1 text-sm font-medium hover:text-accent">
                            {c.name}
                          </Link>
                          <span className="text-xs text-fg-subtle">
                            Class {c.classLevel} · {c.topicCount} topics
                          </span>
                          {canManage ? (
                            <form action={setChapterAvailabilityAction.bind(null, c.id)} className="flex items-center gap-2">
                              <label htmlFor={`avail-${c.id}`} className="sr-only">
                                Availability of {c.name}
                              </label>
                              <Select id={`avail-${c.id}`} name="availability" defaultValue={c.availability} className="h-8 w-40 text-[13px]">
                                <option value="planned">Planned</option>
                                <option value="in_development">In preparation</option>
                                <option value="available">Open to students</option>
                              </Select>
                              <SubmitButton size="sm" variant="secondary">
                                Save
                              </SubmitButton>
                            </form>
                          ) : (
                            <Badge tone="outline">{c.availability}</Badge>
                          )}
                        </li>
                      ))}
                    </ul>
                  </CardBody>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
