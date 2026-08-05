import Link from "next/link";
import { ChevronRight, TriangleAlert } from "lucide-react";
import { alerts } from "@/lib/alerts";

export function AlertsSummaryCard() {
  return (
    <Link
      href="/alerts"
      className="flex items-center justify-between rounded-card border border-warning/30 bg-warning/5 p-4 shadow-soft hover:bg-warning/10"
    >
      <div className="flex items-center gap-3">
        <TriangleAlert strokeWidth={2} size={22} className="text-warning" />
        <div>
          <p className="text-body font-semibold">{alerts.length} active alerts</p>
          <p className="text-small text-foreground/60">Current service disruptions</p>
        </div>
      </div>
      <ChevronRight strokeWidth={2} size={18} className="text-foreground/30" />
    </Link>
  );
}
