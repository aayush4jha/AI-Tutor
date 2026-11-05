import { LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { signOutAction } from "@/app/(auth)/actions";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/client/theme-toggle";
import { DemoBanner } from "@/components/layout/demo-banner";
import { BottomNav, SidebarNav } from "@/components/layout/nav-links";
import { requireStudent } from "@/server/auth/current-user";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStudent();
  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div className="min-h-dvh">
      <DemoBanner />
      <div className="mx-auto flex max-w-[1400px]">
        <aside className="no-print sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-border px-4 py-5 lg:flex">
          <Logo href="/dashboard" className="px-2" />
          <div className="mt-8 flex-1">
            <SidebarNav />
          </div>
          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex items-center gap-3 px-1">
              <span aria-hidden className="grid size-8 place-items-center rounded-full bg-surface-3 text-xs font-semibold text-fg-muted">
                {initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="truncate text-xs text-fg-subtle">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center justify-between px-1">
              <ThemeToggle />
              <form action={signOutAction}>
                <button type="submit" className="inline-flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
                  <LogOut aria-hidden className="size-3.5" />
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <header className="no-print flex h-14 items-center justify-between border-b border-border px-4 lg:hidden">
            <Logo href="/dashboard" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Link href="/settings" aria-label="Settings" className="grid size-9 place-items-center rounded-[10px] text-fg-muted hover:bg-surface-2">
                <Settings aria-hidden className="size-[18px]" />
              </Link>
            </div>
          </header>
          <main id="main" className="px-4 pt-6 pb-24 sm:px-6 lg:px-10 lg:pt-10 lg:pb-16">
            {children}
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
