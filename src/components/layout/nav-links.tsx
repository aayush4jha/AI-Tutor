"use client";

import { BarChart3, BookOpen, CalendarDays, ClipboardList, Home, MessageCircleQuestion, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

export const STUDENT_NAV = [
  { href: "/dashboard", label: "Today", icon: Home },
  { href: "/planner", label: "My plan", short: "Plan", icon: CalendarDays },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/doubts", label: "Ask a doubt", short: "Doubts", icon: MessageCircleQuestion },
  { href: "/tests", label: "Tests", icon: ClipboardList },
  { href: "/progress", label: "My progress", short: "Progress", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

/** The mobile tab bar fits five; progress and settings are reached from Today and the header. */
const MOBILE = new Set(["/dashboard", "/planner", "/learn", "/doubts", "/tests"]);

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="space-y-0.5">
      {STUDENT_NAV.map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-10 items-center gap-3 rounded-[10px] px-3 text-[14px] font-medium transition-colors",
              active ? "bg-surface text-fg shadow-card" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
            )}
          >
            <Icon aria-hidden className={cn("size-[18px]", active ? "text-accent" : "text-fg-subtle")} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="grid grid-cols-5">
        {STUDENT_NAV.filter((item) => MOBILE.has(item.href)).map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn("flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium", active ? "text-accent" : "text-fg-subtle")}
              >
                <Icon aria-hidden className="size-5" />
                {"short" in item ? item.short : item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
