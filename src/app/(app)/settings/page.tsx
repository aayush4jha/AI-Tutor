import { Download, LogOut } from "lucide-react";
import type { Metadata } from "next";
import { signOutAction } from "@/app/(auth)/actions";
import { ThemeToggle } from "@/components/client/theme-toggle";
import { buttonClass } from "@/components/ui/button";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { formatDate } from "@/lib/format";
import { requireStudent } from "@/server/auth/current-user";
import { DeleteAccountForm, ProfileForm } from "./settings-forms";

export const metadata: Metadata = { title: "Settings" };

const CONSENT_LABEL = { not_required: "Not required (18 or older)", pending: "Pending", granted: "Granted", revoked: "Declined" };

export default async function SettingsPage() {
  const user = await requireStudent("/settings");
  const p = user.profile;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title="Settings" />
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Your preparation</CardTitle>
            <CardDescription>Used to tailor recommendations and how the AI tutor explains things.</CardDescription>
          </div>
        </CardHeader>
        <CardBody>
          <ProfileForm profile={p} />
        </CardBody>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
        </CardHeader>
        <CardBody>
          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-[180px_1fr]">
            <dt className="text-fg-muted">Name</dt>
            <dd>{user.name}</dd>
            <dt className="text-fg-muted">Email</dt>
            <dd>{user.email}</dd>
            <dt className="text-fg-muted">Date of birth</dt>
            <dd>{formatDate(p.dateOfBirth)}</dd>
            <dt className="text-fg-muted">Guardian consent</dt>
            <dd>
              {CONSENT_LABEL[p.guardianConsentStatus]}
              {p.guardianConsentAt ? ` · ${formatDate(p.guardianConsentAt)}` : ""}
            </dd>
            <dt className="text-fg-muted">Theme</dt>
            <dd>
              <ThemeToggle />
            </dd>
          </dl>
          <form action={signOutAction} className="mt-6">
            <button type="submit" className={buttonClass("secondary", "sm")}>
              <LogOut aria-hidden className="size-4" />
              Sign out
            </button>
          </form>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Your data</CardTitle>
            <CardDescription>
              We keep your answers and activity to show your progress. We never sell data or use it for advertising. Questions sent to the AI tutor go to our
              AI provider without your name or email.
            </CardDescription>
          </div>
        </CardHeader>
        <CardBody>
          <a href="/api/me/export" className={buttonClass("secondary", "sm")} download>
            <Download aria-hidden className="size-4" />
            Download all my data (JSON)
          </a>
        </CardBody>
      </Card>
      <Card className="border-danger/30">
        <CardHeader>
          <div>
            <CardTitle className="text-danger">Delete account</CardTitle>
            <CardDescription>
              Permanently deletes your account, progress, test history, doubts and uploaded images. This cannot be undone.
            </CardDescription>
          </div>
        </CardHeader>
        <CardBody>
          <DeleteAccountForm />
        </CardBody>
      </Card>
    </div>
  );
}
