import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { MonthGrid } from "@/components/planner/plan-ui";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { addDays, monthKey } from "@/lib/planning/calendar";
import { formatMonth } from "@/lib/planning/format";
import { requireStudent } from "@/server/auth/current-user";
import { getStudentPlan } from "@/server/planning/service";

export const metadata: Metadata = { title: "Plan calendar" };

export default async function PlanCalendarPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const user = await requireStudent("/planner/calendar");
  const { month: requested } = await searchParams;
  const { plan, today } = await getStudentPlan(user);
  const first = monthKey(plan.start);
  const last = monthKey(plan.end);
  const fallback = monthKey(today < plan.start ? plan.start : today > plan.end ? plan.end : today);
  const month = requested && /^\d{4}-\d{2}$/.test(requested) && requested >= first && requested <= last ? requested : fallback;
  const prev = monthKey(addDays(`${month}-01`, -1));
  const next = monthKey(addDays(`${month}-01`, 32));
  const windows = plan.windows.filter((w) => w.kind !== "vacation" && monthKey(w.from) <= month && monthKey(w.to) >= month);

  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs items={[{ label: "My plan", href: "/planner" }, { label: "Calendar" }]} />
      <PageHeader
        title={formatMonth(month)}
        description="Classes by subject, tests, exams and holidays. Pick a day to see its full routine."
        actions={
          <>
            <ButtonLink href={`/planner/calendar?month=${prev}`} variant="secondary" size="sm" aria-disabled={month <= first} aria-label="Previous month">
              <ChevronLeft aria-hidden className="size-4" /> {formatMonth(prev)}
            </ButtonLink>
            <ButtonLink href={`/planner/calendar?month=${next}`} variant="secondary" size="sm" aria-disabled={month >= last} aria-label="Next month">
              {formatMonth(next)} <ChevronRight aria-hidden className="size-4" />
            </ButtonLink>
          </>
        }
      />
      {windows.length > 0 && (
        <p className="mb-4 text-[14px] text-fg-muted">
          This month: {windows.map((w) => `${w.title}${w.estimated ? " (estimated)" : ""}`).join(" · ")}
        </p>
      )}
      <Card>
        <CardBody>
          <MonthGrid plan={plan} month={month} today={today} />
        </CardBody>
      </Card>
    </div>
  );
}
