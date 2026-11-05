"use client";

import Link from "next/link";
import { useActionState } from "react";
import { SubmitButton } from "@/components/client/submit-button";
import { Callout } from "@/components/ui/callout";
import { Field, Input } from "@/components/ui/field";
import { signInAction } from "../actions";

export function LoginForm({ next }: { next?: string }) {
  const [state, action] = useActionState(signInAction, { ok: true, data: undefined });
  return (
    <form action={action} className="space-y-5" noValidate>
      {!state.ok && <Callout tone="danger" title={state.error} />}
      <input type="hidden" name="next" value={next ?? ""} />
      <Field id="email" label="Email">
        <Input id="email" name="email" type="email" autoComplete="email" required autoFocus />
      </Field>
      <Field id="password" label="Password">
        <Input id="password" name="password" type="password" autoComplete="current-password" required />
      </Field>
      <SubmitButton className="w-full" size="lg" pendingLabel="Signing in…">
        Sign in
      </SubmitButton>
      <p className="text-center text-sm text-fg-muted">
        New here?{" "}
        <Link href="/signup" className="font-medium text-accent hover:underline">
          Create a free account
        </Link>
      </p>
    </form>
  );
}
