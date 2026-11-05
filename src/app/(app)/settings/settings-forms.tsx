"use client";

import { useActionState } from "react";
import { SubmitButton } from "@/components/client/submit-button";
import { ProfileFields } from "@/components/forms/profile-fields";
import { Callout } from "@/components/ui/callout";
import { Field, Input } from "@/components/ui/field";
import { deleteAccountAction, saveProfileAction } from "./actions";

export function ProfileForm({ profile }: { profile: Parameters<typeof ProfileFields>[0]["profile"] }) {
  const [state, action] = useActionState(saveProfileAction, { ok: true, data: undefined });
  return (
    <form action={action} className="space-y-6">
      <ProfileFields profile={profile} errors={state.ok ? {} : state.fieldErrors} />
      <div className="flex items-center gap-3">
        <SubmitButton pendingLabel="Saving…">Save changes</SubmitButton>
        {state.ok && state.message && <span className="text-sm text-success">{state.message}</span>}
        {!state.ok && <span className="text-sm text-danger">{state.error}</span>}
      </div>
    </form>
  );
}

export function DeleteAccountForm() {
  const [state, action] = useActionState(deleteAccountAction, { ok: true, data: undefined });
  return (
    <form action={action} className="space-y-4">
      {!state.ok && <Callout tone="danger" title={state.error} />}
      <Field id="delete-password" label="Your password">
        <Input id="delete-password" name="password" type="password" autoComplete="current-password" required />
      </Field>
      <Field id="delete-confirm" label='Type "DELETE" to confirm'>
        <Input id="delete-confirm" name="confirm" autoComplete="off" required pattern="DELETE" />
      </Field>
      <SubmitButton variant="danger" pendingLabel="Deleting…">
        Permanently delete my account
      </SubmitButton>
    </form>
  );
}
