import { Bike, Bus, Car, TrainFront, TramFront, Sailboat, Train, Footprints } from "lucide-react";
import type { TransitMode } from "@/lib/journeys";

export const MODE_CONFIG: Record<
  TransitMode,
  { icon: typeof TrainFront; className: string; borderClassName: string }
> = {
  train: {
    icon: TrainFront,
    className: "bg-transit-train/15 text-transit-train",
    borderClassName: "border-l-transit-train",
  },
  metro: {
    icon: Train,
    className: "bg-transit-metro/15 text-transit-metro",
    borderClassName: "border-l-transit-metro",
  },
  bus: {
    icon: Bus,
    className: "bg-transit-bus/15 text-transit-bus",
    borderClassName: "border-l-transit-bus",
  },
  "light-rail": {
    icon: TramFront,
    className: "bg-transit-light-rail/15 text-transit-light-rail",
    borderClassName: "border-l-transit-light-rail",
  },
  ferry: {
    icon: Sailboat,
    className: "bg-transit-ferry/15 text-transit-ferry",
    borderClassName: "border-l-transit-ferry",
  },
  walking: {
    icon: Footprints,
    className: "bg-transit-walking/15 text-transit-walking",
    borderClassName: "border-l-transit-walking",
  },
  cycling: {
    icon: Bike,
    className: "bg-transit-cycling/15 text-transit-cycling",
    borderClassName: "border-l-transit-cycling",
  },
  taxi: {
    icon: Car,
    className: "bg-transit-taxi/15 text-transit-taxi",
    borderClassName: "border-l-transit-taxi",
  },
};

export function TransitIcon({ mode }: { mode: TransitMode }) {
  const { icon: Icon, className } = MODE_CONFIG[mode];

  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform group-hover:scale-105 ${className}`}
    >
      <Icon strokeWidth={2} size={22} />
    </span>
  );
}
