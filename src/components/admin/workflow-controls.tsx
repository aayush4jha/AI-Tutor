"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState, useTransition } from "react";
import { SubmitButton } from "@/components/client/submit-button";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { ChoiceChip, Field, Textarea } from "@/components/ui/field";
import type { ActionResult } from "@/server/platform/action";

type Result = { ok: true; data?: unknown; message?: string } | { ok: false; error: string; details?: Record<string, unknown> };

/** A button that runs a workflow server action and reports the outcome (including failed automated checks). */
export function WorkflowButton({
  label,
  pendingLabel,
  action,
  variant = "primary",
  confirm,
}: {
  label: string;
  pendingLabel: string;
  action: () => Promise<Result>;
  variant?: "primary" | "secondary" | "danger" | "accent";
  confirm?: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [result, setResult] = useState<Result | null>(null);
  const checks = result && !result.ok ? (result.details?.checks as { name: string; passed: boolean; detail?: string }[] | undefined) : undefined;
  return (
    <div className="space-y-2">
      <Button
        variant={variant}
        disabled={pending}
        onClick={() => {
          if (confirm && !window.confirm(confirm)) return;
          start(async () => {
            const r = await action();
            setResult(r);
            if (r.ok) router.refresh();
          });
        }}
      >
        {pending ? pendingLabel : label}
      </Button>
      {result && !result.ok && (
        <Callout tone="danger" title={result.error}>
          {checks && (
            <ul className="list-disc pl-5">
              {checks
                .filter((c) => !c.passed)
                .map((c) => (
                  <li key={c.name}>
                    {c.name}
                    {c.detail ? `: ${c.detail}` : ""}
                  </li>
                ))}
            </ul>
          )}
        </Callout>
      )}
      {result?.ok && result.message && <p className="text-sm text-success">{result.message}</p>}
    </div>
  );
}

export function ReviewForm({ action }: { action: (prev: ActionResult<unknown>, formData: FormData) => Promise<ActionResult<unknown>> }) {
  const [state, formAction] = useActionState(action, { ok: true, data: undefined } as ActionResult<unknown>);
  return (
    <form action={formAction} className="space-y-4">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <ChoiceChip name="decision" value="approved" label="Approve" description="Accurate, clear and ready to publish" required />
        <ChoiceChip name="decision" value="changes_requested" label="Request changes" description="Send back to the author with notes" />
      </div>
      <Field id="review-notes" label="Notes for the author" hint="Required when requesting changes. Be specific: what is wrong and where.">
        <Textarea id="review-notes" name="notes" rows={3} maxLength={2000} />
      </Field>
      {!state.ok && <Callout tone="danger" title={state.error} />}
      {state.ok && state.message && <Callout tone="success" title={state.message} />}
      <SubmitButton pendingLabel="Recording…">Record review</SubmitButton>
    </form>
  );
}
