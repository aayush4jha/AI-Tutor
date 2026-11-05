import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { formatDateTime } from "@/lib/format";
import { requirePermission } from "@/server/auth/current-user";
import { listAuditLogs } from "@/server/governance/admin-queries";

export const metadata = { title: "Audit log" };

export default async function AuditPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  await requirePermission("audit.view");
  const page = Math.max(1, Number((await searchParams).page) || 1);
  const { rows, pageCount, total } = await listAuditLogs(page);
  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Audit log" description={`${total} recorded changes. Append-only: entries are never edited or deleted.`} />
      <Card>
        <CardBody className="overflow-x-auto p-0">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="border-b border-border text-left text-[13px] text-fg-subtle">
              <tr>
                <th className="px-5 py-3 font-medium">When</th>
                <th className="px-3 py-3 font-medium">Who</th>
                <th className="px-3 py-3 font-medium">Action</th>
                <th className="px-3 py-3 font-medium">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map(({ log, actorName }) => (
                <tr key={log.id} className="align-top">
                  <td className="px-5 py-3 whitespace-nowrap text-fg-muted">{formatDateTime(log.createdAt)}</td>
                  <td className="px-3 py-3">{actorName ?? <span className="text-fg-subtle">System / guardian / deleted user</span>}</td>
                  <td className="px-3 py-3 font-mono text-[12px]">{log.action}</td>
                  <td className="px-3 py-3">
                    {log.summary}
                    {(log.before !== null || log.after !== null) && (
                      <details className="mt-1">
                        <summary className="cursor-pointer text-xs text-accent">Details</summary>
                        <pre className="mt-1 max-w-xl overflow-x-auto rounded-[8px] bg-surface-2 p-2 text-[11px]">{JSON.stringify({ before: log.before, after: log.after }, null, 2)}</pre>
                      </details>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
      {pageCount > 1 && (
        <nav aria-label="Pagination" className="mt-4 flex justify-end gap-2">
          {page > 1 && <Link className={buttonClass("secondary", "sm")} href={`?page=${page - 1}`}>Newer</Link>}
          {page < pageCount && <Link className={buttonClass("secondary", "sm")} href={`?page=${page + 1}`}>Older</Link>}
        </nav>
      )}
    </div>
  );
}
