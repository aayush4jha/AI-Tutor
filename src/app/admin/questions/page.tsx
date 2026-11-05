import Link from "next/link";
import { VersionStatus } from "@/components/admin/status-badge";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/field";
import { PageHeader } from "@/components/ui/page-header";
import { QUESTION_TYPE_LABEL, type QuestionType } from "@/lib/content/question-schemas";
import { listQuestions } from "@/server/assessment/admin-queries";
import { requirePermission } from "@/server/auth/current-user";
import { listAvailableTopics } from "@/server/curriculum/queries";

export const metadata = { title: "Question bank" };

type Search = { topic?: string; usage?: string; type?: string; q?: string; status?: string; page?: string };

export default async function AdminQuestionsPage({ searchParams }: { searchParams: Promise<Search> }) {
  await requirePermission("admin.access");
  const sp = await searchParams;
  const topicId = sp.topic && /^[0-9a-f-]{36}$/i.test(sp.topic) ? sp.topic : undefined;
  const [result, topics] = await Promise.all([
    listQuestions({ topicId, usage: sp.usage, type: sp.type, q: sp.q?.slice(0, 100), status: sp.status, page: Number(sp.page) || 1 }),
    listAvailableTopics(),
  ]);
  const query = (page: number) => {
    const p = new URLSearchParams(Object.entries({ ...sp, page: String(page) }).filter(([, v]) => v) as [string, string][]);
    return `?${p.toString()}`;
  };
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Question bank" description={`${result.total} questions. Every edit is a new version; tests keep the version students actually answered.`} />
      <form className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_200px_150px_160px_150px_auto]">
        <label className="sr-only" htmlFor="q">Search</label>
        <Input id="q" name="q" placeholder="Search key or text…" defaultValue={sp.q} className="h-10" />
        <label className="sr-only" htmlFor="topic">Topic</label>
        <Select id="topic" name="topic" defaultValue={topicId ?? ""} className="h-10 text-sm">
          <option value="">All topics</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </Select>
        <label className="sr-only" htmlFor="usage">Usage</label>
        <Select id="usage" name="usage" defaultValue={sp.usage ?? ""} className="h-10 text-sm">
          <option value="">Practice + tests</option>
          <option value="practice">Practice</option>
          <option value="assessment">Tests</option>
        </Select>
        <label className="sr-only" htmlFor="type">Type</label>
        <Select id="type" name="type" defaultValue={sp.type ?? ""} className="h-10 text-sm">
          <option value="">All types</option>
          {Object.entries(QUESTION_TYPE_LABEL).map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </Select>
        <label className="sr-only" htmlFor="status">Workflow</label>
        <Select id="status" name="status" defaultValue={sp.status ?? ""} className="h-10 text-sm">
          <option value="">Any status</option>
          <option value="in_review">In review</option>
          <option value="draft">Has a draft</option>
        </Select>
        <button type="submit" className={buttonClass("secondary", "md")}>Filter</button>
      </form>
      <Card>
        <CardBody className="overflow-x-auto p-0">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="border-b border-border text-left text-[13px] text-fg-subtle">
              <tr>
                <th className="px-5 py-3 font-medium">Question</th>
                <th className="px-3 py-3 font-medium">Topic</th>
                <th className="px-3 py-3 font-medium">Type</th>
                <th className="px-3 py-3 font-medium">Diff.</th>
                <th className="px-3 py-3 font-medium">Usage</th>
                <th className="px-3 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {result.rows.map((r) => (
                <tr key={r.id} className="hover:bg-surface-2/60">
                  <td className="max-w-md px-5 py-3">
                    <Link href={`/admin/questions/${r.id}`} className="font-mono text-[12.5px] text-accent hover:underline">
                      {r.key}
                    </Link>
                    <p className="mt-0.5 line-clamp-1 text-[13px] text-fg-muted">{r.stem?.replace(/\$+/g, "").slice(0, 140)}</p>
                  </td>
                  <td className="px-3 py-3 text-fg-muted">{r.topicName}</td>
                  <td className="px-3 py-3 text-fg-muted">{r.type ? QUESTION_TYPE_LABEL[r.type as QuestionType] : "—"}</td>
                  <td className="px-3 py-3 tabular-nums">{r.difficulty ?? "—"}</td>
                  <td className="px-3 py-3">
                    <Badge tone="outline">{r.usage === "practice" ? "Practice" : "Test"}</Badge>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      {r.publishedVersion ? <Badge tone="success">v{r.publishedVersion} live</Badge> : <Badge>Unpublished</Badge>}
                      {r.pending > 0 && <VersionStatus status="in_review" />}
                      {r.drafts > 0 && <VersionStatus status="draft" />}
                    </div>
                  </td>
                </tr>
              ))}
              {result.rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-fg-muted">No questions match these filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </CardBody>
      </Card>
      {result.pageCount > 1 && (
        <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-sm">
          <span className="text-fg-muted">
            Page {result.page} of {result.pageCount}
          </span>
          <div className="flex gap-2">
            {result.page > 1 && <Link className={buttonClass("secondary", "sm")} href={query(result.page - 1)}>Previous</Link>}
            {result.page < result.pageCount && <Link className={buttonClass("secondary", "sm")} href={query(result.page + 1)}>Next</Link>}
          </div>
        </nav>
      )}
    </div>
  );
}
