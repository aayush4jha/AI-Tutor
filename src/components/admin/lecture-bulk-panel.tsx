"use client";

import { AudioLines, Film } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { exportAllVideosAction, renderAllNarrationAction } from "@/app/admin/lecture-actions";
import { Button } from "@/components/ui/button";

export function LectureBulkPanel({
  total,
  narrationReady,
  videoReady,
  activeJobs,
  failedJobs,
}: {
  total: number;
  narrationReady: number;
  videoReady: number;
  activeJobs: number;
  failedJobs: number;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  useEffect(() => {
    if (!activeJobs) return;
    const t = setInterval(() => router.refresh(), 4000);
    return () => clearInterval(t);
  }, [activeJobs, router]);
  const run = (action: () => Promise<{ ok: boolean; message?: string; error?: string }>) =>
    start(async () => {
      const r = await action();
      setMessage(r.ok ? (r.message ?? null) : (r.error ?? "Failed"));
      router.refresh();
    });
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
      <span className="flex items-center gap-2">
        <AudioLines aria-hidden className="size-4 text-fg-subtle" /> Narration {narrationReady}/{total}
      </span>
      <span className="flex items-center gap-2">
        <Film aria-hidden className="size-4 text-fg-subtle" /> Video {videoReady}/{total}
      </span>
      {activeJobs > 0 && <span className="text-warning">{activeJobs} job(s) running…</span>}
      {failedJobs > 0 && <span className="text-danger">{failedJobs} failed job(s)</span>}
      <span className="ml-auto flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" disabled={pending || narrationReady === total} onClick={() => run(renderAllNarrationAction)}>
          Render missing narration
        </Button>
        <Button size="sm" variant="secondary" disabled={pending || narrationReady === 0 || videoReady === total} onClick={() => run(exportAllVideosAction)}>
          Export all videos
        </Button>
      </span>
      {message && <p className="w-full text-xs text-fg-muted">{message}</p>}
    </div>
  );
}
