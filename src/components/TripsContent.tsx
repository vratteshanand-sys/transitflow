"use client";

import { Heart } from "lucide-react";
import { JourneyCard } from "@/components/JourneyCard";
import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { filterJourneys } from "@/lib/journeySearch";
import { journeys } from "@/lib/journeys";

import { useFavourites } from "@/lib/favourites";

export function TripsContent({ query, mode }: { query: string; mode: string }) {
  const { ids } = useFavourites();
  const results = filterJourneys(journeys, query, mode);
  const saved = journeys.filter((journey) => ids.includes(journey.id));
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pb-8 md:p-8">
      <div>
        <h1 className="text-heading font-bold">Trips</h1>
        <p className="mt-1 text-body text-foreground/60">Sample journeys saved on this device.</p>
      </div>

      <div>
        <h2 id="saved-trips" className="mb-3 text-subtitle font-semibold">Saved trips</h2>
        {saved.length > 0 ? <div className="flex flex-col gap-3">{saved.map((journey) => <JourneyCard key={journey.id} journey={journey} />)}</div> : <div className="flex flex-col items-center gap-2 rounded-card border border-dashed border-border p-8 text-center">
          <Heart strokeWidth={2} size={24} className="text-foreground/30" />
          <p className="text-body font-medium">No saved trips yet</p>
          <p className="text-small text-foreground/50">
            Tap the heart on any journey to save it here.
          </p>
        </div>}
      </div>

      <SearchBar key={query} initialQuery={query} />
      <div>
        <h2 className="mb-3 text-subtitle font-semibold">Explore demo journeys</h2>
        <p className="mb-3 text-small text-foreground/60" role="status">{results.length} sample {results.length === 1 ? 'journey' : 'journeys'}{query ? ` matching “${query}”` : ''}{mode ? ` · ${mode}` : ''}. These are not live journey-planning results.</p>
        {(query || mode) && <Link href="/trips" className="mb-3 inline-block text-primary underline">Show all sample journeys</Link>}
        {results.length === 0 && <p className="rounded-card border border-dashed border-border p-6">No matching sample routes. Try T1, metro, bus or light rail.</p>}
        <div className="flex flex-col gap-3">
          {results.map((journey) => (
            <JourneyCard key={journey.id} journey={journey} />
          ))}
        </div>
      </div>
    </div>
  );
}
