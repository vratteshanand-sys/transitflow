import Link from "next/link";
import { ChevronRight, TriangleAlert } from "lucide-react";
import { alerts } from "@/lib/alerts";

export function AlertsSummaryCard() {
  return (
    <Link
      href="/alerts"
      className="group flex items-center justify-between rounded-card border border-warning/30 bg-warning/5 p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:bg-warning/10 hover:shadow-card"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-warning/15 text-warning transition-transform group-hover:scale-105">
          <TriangleAlert strokeWidth={2} size={20} />
        </span>
        <div>
          <p className="text-body font-semibold">{alerts.length} active alerts</p>
          <p className="text-small text-foreground/60">Current service disruptions</p>
        </div>
      </div>
      <ChevronRight strokeWidth={2} size={18} className="text-foreground/30" />
    </Link>
  );
}
