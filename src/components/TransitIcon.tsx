import { Bike, Bus, Car, TrainFront, TramFront, Sailboat, Train, Footprints } from "lucide-react";
import type { TransitMode } from "@/lib/journeys";

const MODE_CONFIG: Record<TransitMode, { icon: typeof TrainFront; className: string }> = {
  train: { icon: TrainFront, className: "bg-transit-train/10 text-transit-train" },
  metro: { icon: Train, className: "bg-transit-metro/10 text-transit-metro" },
  bus: { icon: Bus, className: "bg-transit-bus/10 text-transit-bus" },
  "light-rail": { icon: TramFront, className: "bg-transit-light-rail/10 text-transit-light-rail" },
  ferry: { icon: Sailboat, className: "bg-transit-ferry/10 text-transit-ferry" },
  walking: { icon: Footprints, className: "bg-transit-walking/10 text-transit-walking" },
  cycling: { icon: Bike, className: "bg-transit-cycling/10 text-transit-cycling" },
  taxi: { icon: Car, className: "bg-transit-taxi/10 text-transit-taxi" },
};

export function TransitIcon({ mode }: { mode: TransitMode }) {
  const { icon: Icon, className } = MODE_CONFIG[mode];

  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${className}`}>
      <Icon strokeWidth={2} size={22} />
    </span>
  );
}
