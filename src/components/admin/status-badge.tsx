import { Badge, type BadgeTone } from "@/components/ui/badge";

const STATUS: Record<string, { label: string; tone: BadgeTone }> = {
  draft: { label: "Draft", tone: "neutral" },
  in_review: { label: "In review", tone: "warning" },
  changes_requested: { label: "Changes requested", tone: "danger" },
  approved: { label: "Approved", tone: "accent" },
  published: { label: "Published", tone: "success" },
  archived: { label: "Archived", tone: "outline" },
};

export function VersionStatus({ status }: { status: string }) {
  const s = STATUS[status] ?? { label: status, tone: "neutral" as const };
  return <Badge tone={s.tone}>{s.label}</Badge>;
}

const PROVENANCE: Record<string, string> = { human: "Human", ai_assisted: "AI-assisted", ai_generated: "AI-drafted" };
export const provenanceLabel = (p: string) => PROVENANCE[p] ?? p;
