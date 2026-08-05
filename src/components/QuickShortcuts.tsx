import { QUICK_SHORTCUTS } from "@/lib/quickShortcuts";

export function QuickShortcuts() {
  return (
    <div className="flex justify-between gap-2">
      {QUICK_SHORTCUTS.map(({ label, icon: Icon, className }) => (
        <button
          key={label}
          type="button"
          className="flex flex-col items-center gap-1.5 text-foreground/70 hover:text-foreground"
        >
          <span className={`flex h-12 w-12 items-center justify-center rounded-full ${className}`}>
            <Icon strokeWidth={2} size={22} />
          </span>
          <span className="text-caption font-medium">{label}</span>
        </button>
      ))}
    </div>
  );
}
