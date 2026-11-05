"use client";

import { Check, Circle, SkipForward } from "lucide-react";
import { useOptimistic, useTransition } from "react";
import { setPlanItemAction } from "@/app/(app)/planner/actions";
import { cn } from "@/lib/cn";

/** Ticks a plan item done (or skips it); a second click clears it. Updates instantly, saves in the background. */
export function TickButton({ itemKey, date, status, label }: { itemKey: string; date: string; status: "done" | "skipped" | null; label: string }) {
  const [optimistic, setOptimistic] = useOptimistic(status);
  const [, start] = useTransition();
  const set = (next: "done" | "skipped" | null) =>
    start(async () => {
      setOptimistic(next);
      await setPlanItemAction({ key: itemKey, date, status: next });
    });
  return (
    <div className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={() => set(optimistic === "done" ? null : "done")}
        aria-pressed={optimistic === "done"}
        aria-label={optimistic === "done" ? `Mark “${label}” not done` : `Mark “${label}” done`}
        className={cn(
          "grid size-8 place-items-center rounded-full border transition-colors",
          optimistic === "done" ? "border-success bg-success text-white dark:text-[#0e1014]" : "border-border-strong text-fg-subtle hover:border-success hover:text-success",
        )}
      >
        {optimistic === "done" ? <Check aria-hidden className="size-4" /> : <Circle aria-hidden className="size-3.5 opacity-0" />}
      </button>
      {optimistic !== "done" && (
        <button
          type="button"
          onClick={() => set(optimistic === "skipped" ? null : "skipped")}
          aria-pressed={optimistic === "skipped"}
          aria-label={optimistic === "skipped" ? `Undo skipping “${label}”` : `Skip “${label}”`}
          className={cn("grid size-8 place-items-center rounded-full text-fg-subtle hover:bg-surface-2 hover:text-fg", optimistic === "skipped" && "bg-surface-2 text-fg")}
        >
          <SkipForward aria-hidden className="size-3.5" />
        </button>
      )}
    </div>
  );
}
