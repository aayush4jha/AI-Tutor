"use client";

import { AudioLines, Download, Film, Loader2, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { exportVideoAction, renderNarrationAction } from "@/app/admin/lecture-actions";
import { Badge } from "@/components/ui/badge";
import { Button, buttonClass } from "@/components/ui/button";

type Asset = {
  id: string;
  status: "queued" | "processing" | "ready" | "failed";
  provider: string | null;
  voice: string | null;
  licence: string | null;
  durationMs: number | null;
  byteSize: number | null;
  error: string | null;
  updatedAt: string;
} | null;

const signature = (a: Asset) => (a ? `${a.status}:${a.updatedAt}` : "none");

const TONE = { queued: "neutral", processing: "warning", ready: "success", failed: "danger" } as const;
const mmss = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}`;

function Status({ asset, pending }: { asset: Asset; pending: boolean }) {
  if (pending) return <Badge tone="warning">Queued</Badge>;
  if (!asset) return <Badge tone="neutral">Not rendered</Badge>;
  return (
    <Badge tone={TONE[asset.status]}>
      {asset.status === "processing" && <Loader2 aria-hidden className="size-3 animate-spin" />}
      {asset.status}
    </Badge>
  );
}

/** Narration and video status for a lecture version, with render/export controls. Polls while work is running. */
export function LectureMediaPanel({ versionId, narration, video, canRender }: { versionId: string; narration: Asset; video: Asset; canRender: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  // Signature of each asset when work was queued: it stays "pending" until the server reports a change.
  const [queuedAt, setQueuedAt] = useState<{ narration?: string; video?: string }>({});
  const [message, setMessage] = useState<string | null>(null);
  const narrationPending = queuedAt.narration === signature(narration);
  const videoPending = queuedAt.video === signature(video);
  const working = (a: Asset) => a?.status === "processing" || a?.status === "queued";
  const busy = narrationPending || videoPending || working(narration) || working(video);

  useEffect(() => {
    if (!busy) return;
    const t = setInterval(() => router.refresh(), 3000);
    return () => clearInterval(t);
  }, [busy, router]);

  return (
    <div className="space-y-4 text-sm">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 font-medium">
            <AudioLines aria-hidden className="size-4 text-fg-subtle" /> Narration
          </span>
          <Status asset={narration} pending={narrationPending} />
        </div>
        {narration?.status === "ready" && (
          <p className="text-xs text-fg-muted">
            {mmss(narration.durationMs ?? 0)} · {narration.provider} · voice {narration.voice}
            {narration.licence === "development_only" && <span className="block text-warning">Development voice — not licensed for distribution.</span>}
          </p>
        )}
        {narration?.status === "failed" && <p className="text-xs text-danger">{narration.error}</p>}
        {canRender && (
          <Button
            size="sm"
            variant="secondary"
            disabled={pending || busy}
            onClick={() =>
              start(async () => {
                const r = await renderNarrationAction(versionId, narration?.status === "ready");
                setMessage(r.ok ? (r.message ?? null) : r.error);
                if (r.ok) setQueuedAt((q) => ({ ...q, narration: signature(narration) }));
              })
            }
          >
            <RefreshCw aria-hidden className="size-3.5" />
            {narration?.status === "ready" ? "Re-render narration" : "Render narration"}
          </Button>
        )}
      </div>
      <div className="space-y-2 border-t border-border pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 font-medium">
            <Film aria-hidden className="size-4 text-fg-subtle" /> MP4 video
          </span>
          <Status asset={video} pending={videoPending} />
        </div>
        {video?.status === "ready" && (
          <a href={`/api/lectures/media/${video.id}/video?download=1`} className={buttonClass("secondary", "sm")}>
            <Download aria-hidden className="size-3.5" /> Download ({Math.round((video.byteSize ?? 0) / 1_000_000)} MB)
          </a>
        )}
        {video?.status === "failed" && <p className="text-xs text-danger">{video.error}</p>}
        {canRender && (
          <Button
            size="sm"
            variant="secondary"
            disabled={pending || busy || narration?.status !== "ready"}
            onClick={() =>
              start(async () => {
                const r = await exportVideoAction(versionId);
                setMessage(r.ok ? (r.message ?? null) : r.error);
                if (r.ok) setQueuedAt((q) => ({ ...q, video: signature(video) }));
              })
            }
          >
            <Film aria-hidden className="size-3.5" />
            {video?.status === "ready" ? "Re-export video" : "Export video"}
          </Button>
        )}
      </div>
      {message && <p className="text-xs text-fg-muted">{message}</p>}
    </div>
  );
}
