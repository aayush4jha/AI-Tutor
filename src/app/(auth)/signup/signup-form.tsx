"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { SubmitButton } from "@/components/client/submit-button";
import { Callout } from "@/components/ui/callout";
import { Field, Input } from "@/components/ui/field";
import { signUpAction } from "../actions";

function ageFrom(dob: string) {
  const [y, m, d] = dob.split("-").map(Number);
  if (!y || !m || !d) return null;
  const now = new Date();
  let age = now.getFullYear() - y;
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) age -= 1;
  return age;
}

export function SignUpForm({ requireConsent }: { requireConsent: boolean }) {
  const [state, action] = useActionState(signUpAction, { ok: true, data: undefined });
  const [dob, setDob] = useState("");
  const age = ageFrom(dob);
  const minor = requireConsent && age !== null && age < 18;
  const errors = state.ok ? {} : (state.fieldErrors ?? {});
  return (
    <form action={action} className="space-y-5" noValidate>
      {!state.ok && <Callout tone="danger" title={state.error} />}
      <Field id="name" label="Full name" error={errors.name}>
        <Input id="name" name="name" autoComplete="name" required aria-invalid={!!errors.name} />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <Input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} />
      </Field>
      <Field id="password" label="Password" hint="At least 10 characters. A short sentence works well." error={errors.password}>
        <Input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required aria-invalid={!!errors.password} />
      </Field>
      <Field id="dateOfBirth" label="Date of birth" hint="We ask because students under 18 need a parent or guardian's consent." error={errors.dateOfBirth}>
        <Input id="dateOfBirth" name="dateOfBirth" type="date" required value={dob} onChange={(e) => setDob(e.target.value)} max={new Date().toISOString().slice(0, 10)} />
      </Field>
      {minor && (
        <Field
          id="guardianEmail"
          label="Parent or guardian's email"
          hint="We'll email them a link to review what we collect and approve your account. You can start once they approve."
          error={errors.guardianEmail}
        >
          <Input id="guardianEmail" name="guardianEmail" type="email" required />
        </Field>
      )}
      <SubmitButton className="w-full" size="lg" pendingLabel="Creating account…">
        Create account
      </SubmitButton>
      <p className="text-center text-[13px] leading-relaxed text-fg-subtle">
        We store only what we need to teach you. No advertising, no selling data. You can export or delete your data at any time from Settings.
      </p>
      <p className="text-center text-sm text-fg-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
