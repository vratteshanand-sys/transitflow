import { TrainFront, TramFront, MapPin, Star } from "lucide-react";

export const QUICK_SHORTCUTS = [
  { label: "Train", href: "/trips?mode=train", icon: TrainFront, className: "bg-primary/15 text-primary" },
  { label: "Metro", href: "/trips?mode=metro", icon: TramFront, className: "bg-purple/15 text-purple" },
  { label: "Saved", href: "/trips#saved-trips", icon: Star, className: "bg-warning/15 text-warning" },
  { label: "Nearby", href: "/map", icon: MapPin, className: "bg-success/15 text-success" },
];
