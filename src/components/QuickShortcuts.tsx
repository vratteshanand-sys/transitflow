import Link from "next/link";
import { QUICK_SHORTCUTS } from "@/lib/quickShortcuts";

export function QuickShortcuts() {
  return (
    <div className="flex justify-between gap-2">
      {QUICK_SHORTCUTS.map(({ label, href, icon: Icon, className }) => (
        <Link
          key={label}
          href={href}
          className="group flex flex-col items-center gap-1.5 text-foreground/70 hover:text-foreground"
        >
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-full transition-transform group-hover:-translate-y-0.5 group-hover:scale-105 group-active:scale-95 ${className}`}
          >
            <Icon strokeWidth={2} size={22} />
          </span>
          <span className="text-caption font-medium">{label}</span>
        </Link>
      ))}
    </div>
  );
}
