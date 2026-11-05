import { CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { SubmitButton } from "@/components/client/submit-button";
import { Card, CardBody } from "@/components/ui/card";
import { getConsentRequest } from "@/server/auth/accounts";
import { respondToConsentAction } from "../actions";

export const metadata: Metadata = { title: "Guardian consent" };

export default async function ConsentPage({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ result?: string }> }) {
  const { token } = await params;
  const { result } = await searchParams;
  const request = result ? null : await getConsentRequest(token);

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <Logo />
      <Card className="mt-8">
        <CardBody className="space-y-5 p-6 sm:p-8">
          {result === "grant" && (
            <Outcome icon={CheckCircle2} title="Thank you — consent recorded" tone="text-success">
              The student can now sign in and start learning. You can ask us to withdraw consent and delete the account at any time.
            </Outcome>
          )}
          {result === "decline" && (
            <Outcome icon={XCircle} title="Consent declined" tone="text-danger">
              The account will stay locked and no learning data will be collected. Nothing else is required from you.
            </Outcome>
          )}
          {(result === "invalid" || (!result && !request)) && (
            <Outcome icon={XCircle} title="This link is no longer valid" tone="text-fg-muted">
              It may have expired (links last 7 days) or already been used. The student can send a new link from their account.
            </Outcome>
          )}
          {request && (
            <>
              <div className="flex items-center gap-3">
                <ShieldCheck aria-hidden className="size-6 text-accent" />
                <h1 className="font-serif text-2xl font-semibold tracking-tight">{request.studentFirstName} would like to use our platform</h1>
              </div>
              <p className="text-fg-muted">
                {request.studentFirstName} is under 18, so Indian data-protection law (the DPDP Act, 2023) requires a parent or guardian&apos;s consent
                before we process their personal data. Here is exactly what we collect and why.
              </p>
              <ul className="space-y-2.5 text-[15px]">
                {[
                  ["Account details", "name, email, date of birth — to sign in and to apply age-appropriate protections."],
                  ["Study profile", "class, target exam and year, study hours, language — to suggest what to study next."],
                  ["Learning activity", "lessons opened, answers to practice and test questions — to show progress and find weak topics."],
                  ["Questions to the AI tutor", "the text and any photo of a problem — sent to our AI provider to generate an explanation; never names or emails."],
                ].map(([title, body]) => (
                  <li key={title} className="rounded-[10px] bg-surface-2 px-4 py-3">
                    <span className="font-medium">{title}:</span> <span className="text-fg-muted">{body}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-fg-muted">
                We never show advertising, sell data, or share learning data with other users. The student can export or delete everything from their settings.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <form action={respondToConsentAction.bind(null, token, "grant")} className="flex-1">
                  <SubmitButton className="w-full" size="lg">
                    I consent
                  </SubmitButton>
                </form>
                <form action={respondToConsentAction.bind(null, token, "decline")} className="flex-1">
                  <SubmitButton variant="secondary" className="w-full" size="lg">
                    Decline
                  </SubmitButton>
                </form>
              </div>
              <p className="text-xs text-fg-subtle">This request was sent to {request.guardianEmail}.</p>
            </>
          )}
        </CardBody>
      </Card>
    </div>
  );
}

function Outcome({ icon: Icon, title, tone, children }: { icon: typeof CheckCircle2; title: string; tone: string; children: React.ReactNode }) {
  return (
    <div className="text-center">
      <Icon aria-hidden className={`mx-auto mb-3 size-10 ${tone}`} />
      <h1 className="font-serif text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mx-auto mt-2 max-w-md text-fg-muted">{children}</p>
    </div>
  );
}
