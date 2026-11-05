import { Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-[70dvh] place-items-center px-4">
      <div className="text-center">
        <Compass aria-hidden className="mx-auto mb-4 size-10 text-fg-subtle" />
        <h1 className="font-serif text-3xl font-semibold tracking-tight">We couldn&apos;t find that page</h1>
        <p className="mt-2 text-fg-muted">It may have moved, or the link might be incomplete.</p>
        <ButtonLink href="/dashboard" className="mt-6">
          Go to your dashboard
        </ButtonLink>
      </div>
    </main>
  );
}
