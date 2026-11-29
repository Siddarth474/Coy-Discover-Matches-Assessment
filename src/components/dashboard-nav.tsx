"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, House, type LucideIcon } from "lucide-react";

const tabs: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/discover", label: "Discover", icon: Compass },
  { href: "/home", label: "Home", icon: House },
  { href: "/matches", label: "Matches", icon: Heart },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className="mx-auto grid w-full max-w-110 grid-cols-3 px-4 py-2 sm:px-8"
    >
      {tabs.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className="group flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-xs font-bold text-muted outline-none transition focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span
              className={`grid h-9 w-16 place-items-center rounded-full border-2 transition ${
                isActive
                  ? "border-border bg-primary text-foreground shadow-hard"
                  : "border-transparent bg-transparent text-muted group-hover:bg-secondary/60"
              }`}
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={2.5} />
            </span>
            <span className={isActive ? "text-foreground" : undefined}>
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
