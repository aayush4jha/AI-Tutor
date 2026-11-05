"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/client/submit-button";
import { ProfileFields } from "@/components/forms/profile-fields";
import { Callout } from "@/components/ui/callout";
import { completeOnboardingAction } from "./actions";

export function OnboardingForm() {
  const [state, action] = useActionState(completeOnboardingAction, { ok: true, data: undefined });
  return (
    <form action={action} className="space-y-8">
      {!state.ok && <Callout tone="danger" title={state.error} />}
      <ProfileFields errors={state.ok ? {} : state.fieldErrors} />
      <SubmitButton size="lg" className="w-full sm:w-auto" pendingLabel="Saving…">
        Continue to my dashboard
      </SubmitButton>
    </form>
  );
}
