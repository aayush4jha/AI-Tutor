import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/server/auth/current-user";
import { env } from "@/server/platform/env";
import { SignUpForm } from "./signup-form";

export const metadata: Metadata = { title: "Create your account" };

export default async function SignUpPage() {
  if (await getCurrentUser()) redirect("/dashboard");
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold tracking-tight">Start preparing</h1>
      <p className="mt-2 mb-8 text-fg-muted">A free account gives you the full pilot chapter, practice, tests and the AI tutor.</p>
      <SignUpForm requireConsent={env().REQUIRE_GUARDIAN_CONSENT_FOR_MINORS} />
    </div>
  );
}
