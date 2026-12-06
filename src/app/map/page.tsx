import { MapPin } from "lucide-react";
import { LocationFinder } from "@/components/LocationFinder";

export default function MapPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pb-8 md:p-8">
      <div>
        <h1 className="text-heading font-bold">Map</h1>
        <p className="mt-1 text-body text-foreground/60">Check your location and open a geographic map. Live vehicle tracking is not connected.</p>
      </div>

      <LocationFinder />

      <div className="flex min-h-[50vh] flex-1 items-center justify-center rounded-map border border-border bg-background-tertiary text-foreground/40">
        <div className="flex flex-col items-center gap-2">
          <MapPin strokeWidth={2} size={28} />
          <a href="https://www.openstreetmap.org/#map=12/-33.8688/151.2093" target="_blank" rel="noopener noreferrer" className="text-primary underline">Open Sydney in OpenStreetMap</a><p className="text-small">Opens an external map, without live departures.</p>
        </div>
      </div>
    </div>
  );
}
