import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Callout } from "@/components/ui/callout";
import { getCurrentUser } from "@/server/auth/current-user";
import { isStaff } from "@/server/auth/permissions";
import { DEMO_PASSWORD, DEMO_USERS } from "@/server/db/seed/demo-users";
import { env } from "@/server/platform/env";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const user = await getCurrentUser();
  if (user) redirect(isStaff(user.role) ? "/admin" : "/dashboard");
  const { next } = await searchParams;
  const demo = env().DEMO_MODE && process.env.NODE_ENV !== "production";
  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-2 mb-8 text-fg-muted">Sign in to continue your preparation.</p>
      <LoginForm next={next} />
      {demo && (
        <Callout tone="info" title="Demo environment" className="mt-8">
          <p>
            All demo accounts use the password <code className="font-mono text-fg">{DEMO_PASSWORD}</code>
          </p>
          <ul className="mt-1.5 space-y-0.5 font-mono text-[12.5px]">
            {Object.values(DEMO_USERS).map((u) => (
              <li key={u.email}>
                {u.email} <span className="font-sans text-fg-subtle">· {u.role}</span>
              </li>
            ))}
          </ul>
        </Callout>
      )}
    </div>
  );
}
