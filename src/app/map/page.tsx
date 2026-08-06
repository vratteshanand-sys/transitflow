import { MapPin } from "lucide-react";
import { LocationFinder } from "@/components/LocationFinder";

export default function MapPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pb-8 md:p-8">
      <div>
        <h1 className="text-heading font-bold">Map</h1>
        <p className="mt-1 text-body text-foreground/60">See what&apos;s moving around you.</p>
      </div>

      <LocationFinder />

      <div className="flex min-h-[50vh] flex-1 items-center justify-center rounded-map border border-border bg-background-tertiary text-foreground/40">
        <div className="flex flex-col items-center gap-2">
          <MapPin strokeWidth={2} size={28} />
          <p className="text-small">Live map view coming soon</p>
        </div>
      </div>
    </div>
  );
}
