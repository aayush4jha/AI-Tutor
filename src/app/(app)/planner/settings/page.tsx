import type { Metadata } from "next";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { estimatedCalendar } from "@/lib/planning/calendar";
import { requireStudent } from "@/server/auth/current-user";
import { getPlanSettings } from "@/server/planning/service";
import { PlanSettingsForm } from "./settings-form";

export const metadata: Metadata = { title: "Plan settings" };

export default async function PlanSettingsPage() {
  const user = await requireStudent("/planner/settings");
  const { settings } = await getPlanSettings(user);
  // Every window the student might need to correct, for the programme they are on now.
  const windows = estimatedCalendar(settings.targetYear, { class11: settings.programme === "two_year", class12: settings.programme !== "dropper" })
    .filter((w) => w.kind !== "vacation")
    .map((w) => ({ ...w, value: settings.overrides[w.key] ?? { from: w.from, to: w.to } }));
  return (
    <div className="mx-auto max-w-3xl">
      <Breadcrumbs items={[{ label: "My plan", href: "/planner" }, { label: "Settings" }]} />
      <PageHeader title="Plan settings" description="Your plan is rebuilt from these whenever you save. Ticks on classes and tests you have done are kept." />
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Course and week</CardTitle>
            <CardDescription>A long-term course: three or four class days a week, never more.</CardDescription>
          </div>
        </CardHeader>
        <CardBody>
          <PlanSettingsForm settings={settings} windows={windows} />
        </CardBody>
      </Card>
    </div>
  );
}
