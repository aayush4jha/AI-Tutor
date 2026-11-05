import { FlaskConical } from "lucide-react";
import { env } from "@/server/platform/env";

export function DemoBanner() {
  if (!env().DEMO_MODE) return null;
  return (
    <div className="no-print border-b border-warning/25 bg-warning-soft px-4 py-2 text-center text-[13px] text-fg-muted">
      <FlaskConical aria-hidden className="mr-1.5 inline size-3.5 align-[-2px] text-warning" />
      Demonstration environment. Pilot content was drafted with AI and checked automatically; it has not yet been reviewed by a subject expert.
    </div>
  );
}
