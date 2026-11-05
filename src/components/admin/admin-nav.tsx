"use client";

import { BookMarked, Flag, LayoutDashboard, ListChecks, Network, ScrollText } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const ITEMS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, permission: "admin.access" },
  { href: "/admin/curriculum", label: "Curriculum", icon: Network, permission: "admin.access" },
  { href: "/admin/content", label: "Lessons & notes", icon: BookMarked, permission: "admin.access" },
  { href: "/admin/questions", label: "Question bank", icon: ListChecks, permission: "admin.access" },
  { href: "/admin/flags", label: "AI answer reports", icon: Flag, permission: "tutoring.review_flags" },
  { href: "/admin/audit", label: "Audit log", icon: ScrollText, permission: "audit.view" },
] as const;

export function AdminNav({ permissions }: { permissions: string[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Admin" className="flex gap-1 overflow-x-auto lg:flex-col">
      {ITEMS.filter((i) => permissions.includes(i.permission)).map(({ href, label, icon: Icon }) => {
        const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-9 shrink-0 items-center gap-2.5 rounded-[10px] px-3 text-[14px] font-medium",
              active ? "bg-surface text-fg shadow-card" : "text-fg-muted hover:bg-surface-2 hover:text-fg",
            )}
          >
            <Icon aria-hidden className={cn("size-4", active ? "text-accent" : "text-fg-subtle")} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
