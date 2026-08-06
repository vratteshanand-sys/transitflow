import { AlertTriangle, Info, OctagonAlert } from "lucide-react";
import type { ServiceAlert } from "@/lib/alerts";

const SEVERITY_CONFIG = {
  info: { icon: Info, className: "border-info/30 bg-info/5 text-info" },
  warning: { icon: AlertTriangle, className: "border-warning/30 bg-warning/5 text-warning" },
  error: { icon: OctagonAlert, className: "border-error/30 bg-error/5 text-error" },
} as const;

export function AlertCard({ alert }: { alert: ServiceAlert }) {
  const { icon: Icon, className } = SEVERITY_CONFIG[alert.severity];

  return (
    <div
      className={`flex gap-3 rounded-card border p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card ${className}`}
    >
      <Icon strokeWidth={2} size={20} className="mt-0.5 shrink-0" />
      <div>
        <p className="text-body font-semibold text-foreground">{alert.line}</p>
        <p className="mt-0.5 text-small text-foreground/70">{alert.message}</p>
      </div>
    </div>
  );
}
