import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { Card, CardBody } from "@/components/ui/card";
import { requireUser } from "@/server/auth/current-user";
import { isStaff } from "@/server/auth/permissions";
import { OnboardingForm } from "./onboarding-form";

export const metadata: Metadata = { title: "Set up your preparation" };

export default async function OnboardingPage() {
  const user = await requireUser("/onboarding");
  if (isStaff(user.role)) redirect("/admin");
  const status = user.profile?.guardianConsentStatus;
  if (status === "pending" || status === "revoked") redirect("/consent-pending");
  if (user.profile?.onboardingCompletedAt) redirect("/dashboard");
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Logo />
      <div className="mt-10 mb-8">
        <p className="text-[13px] font-medium text-fg-subtle">Step 1 of 1 · about 2 minutes</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight">Hi {user.name.split(" ")[0]}, let&apos;s set up your preparation</h1>
        <p className="mt-2 text-fg-muted">This shapes what we suggest you study next. You can change any of it later in Settings.</p>
      </div>
      <Card>
        <CardBody className="p-6 sm:p-8">
          <OnboardingForm />
        </CardBody>
      </Card>
    </div>
  );
}
