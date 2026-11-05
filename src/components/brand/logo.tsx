import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ href = "/", className }: { href?: string; className?: string }) {
  const name = process.env.APP_NAME || "GURUKUL AI";
  const [first, ...rest] = name.split(" ");
  return (
    <Link href={href} className={cn("inline-flex items-baseline gap-1.5 text-fg", className)} aria-label={`${name} home`}>
      <span aria-hidden className="relative top-[3px] grid size-7 place-items-center rounded-[8px] bg-primary font-serif text-[15px] font-bold text-primary-fg">
        {first?.[0] ?? "G"}
      </span>
      <span className="font-serif text-[19px] font-semibold tracking-tight">
        {first ? first.charAt(0) + first.slice(1).toLowerCase() : name}
      </span>
      {rest.length > 0 && <span className="text-[12px] font-semibold tracking-[0.12em] text-fg-subtle uppercase">{rest.join(" ")}</span>}
    </Link>
  );
}
