import { CircleDashed, CircleDot, Gauge, Medal, Sparkles, TriangleAlert } from "lucide-react";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { MASTERY_LEVEL_LABEL, type MasteryLevel } from "@/lib/learning/mastery-labels";

const STYLE: Record<MasteryLevel, { tone: BadgeTone; icon: typeof Gauge }> = {
  not_started: { tone: "neutral", icon: CircleDashed },
  insufficient_evidence: { tone: "neutral", icon: CircleDot },
  needs_work: { tone: "danger", icon: TriangleAlert },
  developing: { tone: "warning", icon: Gauge },
  proficient: { tone: "success", icon: Sparkles },
  mastered: { tone: "accent", icon: Medal },
};

/** Mastery level as icon + label (never colour alone). */
export function MasteryBadge({ level }: { level: MasteryLevel | null | undefined }) {
  const l = level ?? "not_started";
  const { tone, icon: Icon } = STYLE[l];
  return (
    <Badge tone={tone}>
      <Icon aria-hidden className="size-3.5" />
      {MASTERY_LEVEL_LABEL[l]}
    </Badge>
  );
}
