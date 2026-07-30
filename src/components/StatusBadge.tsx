import type { JourneyStatus } from "@/lib/journeys";

const STATUS_STYLES: Record<JourneyStatus, { label: string; className: string }> = {
  "on-time": { label: "On time", className: "bg-success/10 text-success" },
  delayed: { label: "Delayed", className: "bg-warning/10 text-warning" },
  cancelled: { label: "Cancelled", className: "bg-error/10 text-error" },
  boarding: { label: "Boarding", className: "bg-primary/10 text-primary" },
  arriving: { label: "Arriving", className: "bg-purple/10 text-purple" },
};

export function StatusBadge({
  status,
  delayMinutes,
}: {
  status: JourneyStatus;
  delayMinutes?: number;
}) {
  const { label, className } = STATUS_STYLES[status];
  const text = status === "delayed" && delayMinutes ? `Delayed ${delayMinutes} min` : label;

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-caption font-medium ${className}`}
    >
      {text}
    </span>
  );
}
