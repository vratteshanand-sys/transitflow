import { NAV_ITEMS } from "@/lib/nav";

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-around border-t border-border bg-background-secondary/95 py-2 backdrop-blur md:hidden">
      {NAV_ITEMS.map(({ label, href, icon: Icon }, index) => (
        <a
          key={label}
          href={href}
          aria-current={index === 0 ? "page" : undefined}
          className={`flex flex-col items-center gap-0.5 rounded-button px-3 py-1.5 text-caption font-medium ${
            index === 0 ? "text-primary" : "text-foreground/50"
          }`}
        >
          <Icon strokeWidth={2} size={22} />
          {label}
        </a>
      ))}
    </nav>
  );
}
