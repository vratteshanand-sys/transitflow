"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/nav";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-background-secondary p-4 md:flex">
      <div className="flex items-center gap-2 px-2 py-3">
        <Image src="/icon.svg" alt="TransitFlow" width={36} height={36} className="rounded-xl" />
        <span className="text-title font-semibold">TransitFlow</span>
      </div>

      <nav className="mt-4 flex flex-col gap-1">
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-button px-3 py-2.5 text-body font-medium transition-colors ${
                active
                  ? "bg-primary/10 text-primary"
                  : "text-foreground/70 hover:bg-background-tertiary hover:text-foreground"
              }`}
            >
              <Icon strokeWidth={2} size={20} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-button border border-border p-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background-tertiary text-small font-semibold">
          VA
        </span>
        <div className="text-small">
          <p className="font-medium">Vrattesh</p>
          <p className="text-foreground/50">Macquarie Uni</p>
        </div>
      </div>
    </aside>
  );
}
