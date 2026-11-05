import { MailCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { signOutAction } from "@/app/(auth)/actions";
import { Logo } from "@/components/brand/logo";
import { SubmitButton } from "@/components/client/submit-button";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody } from "@/components/ui/card";
import { getDevConsentLink } from "@/server/auth/accounts";
import { requireUser } from "@/server/auth/current-user";
import { resendConsentAction } from "../consent/actions";

export const metadata: Metadata = { title: "Waiting for guardian consent" };

export default async function ConsentPendingPage({ searchParams }: { searchParams: Promise<{ resent?: string; dev?: string }> }) {
  const user = await requireUser("/consent-pending");
  const status = user.profile?.guardianConsentStatus;
  if (status !== "pending" && status !== "revoked") redirect("/onboarding");
  const { resent, dev } = await searchParams;
  const devLink = dev === "1" ? await getDevConsentLink(user.id) : null;
  const canShowDev = process.env.NODE_ENV !== "production";

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <Logo />
      <Card className="mt-8">
        <CardBody className="space-y-4 p-6 text-center sm:p-8">
          <MailCheck aria-hidden className="mx-auto size-10 text-accent" />
          {status === "pending" ? (
            <>
              <h1 className="font-serif text-2xl font-semibold tracking-tight">We&apos;ve emailed your parent or guardian</h1>
              <p className="text-fg-muted">
                Because you&apos;re under 18, a parent or guardian needs to approve your account first. We sent a link to{" "}
                <span className="font-medium text-fg">{user.profile?.guardianEmail}</span>. Once they approve, sign in again and you can start straight away.
              </p>
              {resent === "1" && <Callout tone="success" title="A new link has been sent." />}
              {resent === "0" && <Callout tone="warning" title="Couldn't resend right now. Please wait a little and try again." />}
              <form action={resendConsentAction}>
                <SubmitButton variant="secondary">Resend the email</SubmitButton>
              </form>
            </>
          ) : (
            <>
              <h1 className="font-serif text-2xl font-semibold tracking-tight">Your guardian declined consent</h1>
              <p className="text-fg-muted">Your account is locked and no learning data is being collected. Talk to your parent or guardian if you think this was a mistake.</p>
            </>
          )}
          <form action={signOutAction}>
            <button type="submit" className="text-sm text-fg-muted underline underline-offset-4 hover:text-fg">
              Sign out
            </button>
          </form>
        </CardBody>
      </Card>
      {canShowDev && status === "pending" && (
        <Callout tone="info" title="Development only" className="mt-6">
          Emails are printed to the server log in development.{" "}
          {devLink ? (
            <>
              Guardian link: <Link className="break-all text-accent underline" href={devLink.replace(/^https?:\/\/[^/]+/, "")}>{devLink}</Link>
            </>
          ) : (
            <Link className="text-accent underline" href="/consent-pending?dev=1">
              Generate a guardian link here
            </Link>
          )}
        </Callout>
      )}
    </div>
  );
}
