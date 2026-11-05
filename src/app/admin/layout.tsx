import { LogOut } from "lucide-react";
import type { Metadata } from "next";
import { signOutAction } from "@/app/(auth)/actions";
import { Logo } from "@/components/brand/logo";
import { AdminNav } from "@/components/admin/admin-nav";
import { ThemeToggle } from "@/components/client/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { requirePermission } from "@/server/auth/current-user";
import { can, type Permission } from "@/server/auth/permissions";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin" } };

const ALL: Permission[] = ["admin.access", "curriculum.manage", "content.author", "content.review", "content.publish", "questions.author", "tutoring.review_flags", "audit.view"];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requirePermission("admin.access");
  const permissions = ALL.filter((p) => can(user, p));
  return (
    <div className="mx-auto flex min-h-dvh max-w-[1400px] flex-col lg:flex-row">
      <aside className="border-b border-border px-4 py-4 lg:sticky lg:top-0 lg:h-dvh lg:w-60 lg:shrink-0 lg:border-r lg:border-b-0 lg:py-5">
        <div className="mb-4 flex items-center justify-between lg:mb-8 lg:block">
          <Logo href="/admin" className="px-2" />
          <Badge tone="accent" className="lg:mt-3 lg:ml-2">
            {user.role}
          </Badge>
        </div>
        <AdminNav permissions={permissions} />
        <div className="mt-4 hidden items-center justify-between border-t border-border px-1 pt-4 lg:mt-auto lg:flex">
          <ThemeToggle />
          <form action={signOutAction}>
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              <LogOut aria-hidden className="size-3.5" />
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</main>
    </div>
  );
}
