import type { Executor } from "@/server/db";
import { auditLogs } from "@/server/db/schema";

export type AuditEntry = {
  actorId: string | null;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  before?: unknown;
  after?: unknown;
};

/** Append-only record of consequential changes. Call inside the same transaction as the change. */
export async function recordAudit(executor: Executor, entry: AuditEntry) {
  await executor.insert(auditLogs).values({
    actorId: entry.actorId,
    action: entry.action,
    entityType: entry.entityType,
    entityId: entry.entityId,
    summary: entry.summary,
    before: entry.before ?? null,
    after: entry.after ?? null,
  });
}
