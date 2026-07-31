"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-around border-t border-border bg-background-secondary/95 py-2 backdrop-blur md:hidden">
      {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={label}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 rounded-button px-3 py-1.5 text-caption font-medium ${
              active ? "text-primary" : "text-foreground/50"
            }`}
          >
            <Icon strokeWidth={2} size={22} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
