"use client";

import { AlertTriangle } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-[70dvh] place-items-center px-4">
      <div className="max-w-md text-center">
        <AlertTriangle aria-hidden className="mx-auto mb-4 size-10 text-warning" />
        <h1 className="font-serif text-3xl font-semibold tracking-tight">Something went wrong</h1>
        <p className="mt-2 text-fg-muted">
          This is on our side, not yours. Your progress is saved. Try again, and if it keeps happening, let us know the reference below.
        </p>
        {error.digest && <p className="mt-3 font-mono text-xs text-fg-subtle">Reference: {error.digest}</p>}
        <div className="mt-6 flex justify-center gap-2">
          <Button onClick={reset}>Try again</Button>
          <ButtonLink href="/dashboard" variant="secondary">
            Dashboard
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
