import { MessageCirclePlus, MessagesSquare } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { formatDateTime } from "@/lib/format";

export function DoubtLayout({
  sessions,
  activeId,
  children,
}: {
  sessions: { id: string; title: string; updatedAt: Date; topicName: string | null }[];
  activeId: string | null;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid grid-cols-1 max-w-6xl gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="hidden lg:block">
        <div className="sticky top-8">
          <ButtonLink href="/doubts" variant="secondary" className="mb-4 w-full justify-start">
            <MessageCirclePlus aria-hidden className="size-4" />
            New doubt
          </ButtonLink>
          <p className="mb-2 px-2 text-xs font-semibold tracking-wide text-fg-subtle uppercase">Recent</p>
          {sessions.length === 0 ? (
            <p className="px-2 text-sm text-fg-subtle">Your conversations will appear here.</p>
          ) : (
            <ul className="max-h-[70dvh] space-y-0.5 overflow-y-auto">
              {sessions.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/doubts/${s.id}`}
                    aria-current={s.id === activeId ? "page" : undefined}
                    className={cn("block rounded-[10px] px-3 py-2 hover:bg-surface-2", s.id === activeId && "bg-surface shadow-card")}
                  >
                    <span className="block truncate text-sm">{s.title}</span>
                    <span className="block truncate text-xs text-fg-subtle">
                      {s.topicName ? `${s.topicName} · ` : ""}
                      {formatDateTime(s.updatedAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
      <div className="min-w-0">
        <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
          <span className="inline-flex items-center gap-2 text-sm text-fg-muted">
            <MessagesSquare aria-hidden className="size-4" />
            {sessions.length} conversation{sessions.length === 1 ? "" : "s"}
          </span>
          <ButtonLink href="/doubts" size="sm" variant="secondary">
            New doubt
          </ButtonLink>
        </div>
        {children}
      </div>
    </div>
  );
}
