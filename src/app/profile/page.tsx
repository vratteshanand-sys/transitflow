import { ChevronRight, Heart, MapPinned, Moon, Settings, TrendingUp } from "lucide-react";

const MENU_ITEMS = [
  { label: "Favourite routes", icon: Heart },
  { label: "Saved stations", icon: MapPinned },
  { label: "Travel statistics", icon: TrendingUp },
  { label: "Dark mode", icon: Moon },
  { label: "Settings", icon: Settings },
];

export default function ProfilePage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pb-8 md:p-8">
      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-title font-semibold text-primary">
          VA
        </span>
        <div>
          <p className="text-title font-semibold">Vrattesh</p>
          <p className="text-small text-foreground/50">Macquarie Uni &middot; Sydney</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-card border border-border bg-background-secondary">
        {MENU_ITEMS.map(({ label, icon: Icon }, index) => (
          <button
            key={label}
            type="button"
            className={`flex w-full items-center gap-3 px-4 py-3.5 text-left text-body hover:bg-background-tertiary ${
              index !== MENU_ITEMS.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <Icon strokeWidth={2} size={20} className="text-foreground/50" />
            <span className="flex-1 font-medium">{label}</span>
            <ChevronRight strokeWidth={2} size={18} className="text-foreground/30" />
          </button>
        ))}
      </div>
    </div>
  );
}
