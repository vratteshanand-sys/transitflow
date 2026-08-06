"use client";

import { useEffect, useState } from "react";
import { Heart, Share2 } from "lucide-react";
import type { Journey } from "@/lib/journeys";
import { StatusBadge } from "@/components/StatusBadge";
import { MODE_CONFIG, TransitIcon } from "@/components/TransitIcon";
import { formatSydneyTime, minutesFromNow } from "@/lib/time";

const TICK_MS = 30_000;

export function JourneyCard({ journey }: { journey: Journey }) {
  const [favourited, setFavourited] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [times] = useState(() => {
    const mountTime = new Date();
    return {
      departure: new Date(mountTime.getTime() + journey.departsInMinutes * 60_000),
      arrival: new Date(
        mountTime.getTime() + (journey.departsInMinutes + journey.durationMinutes) * 60_000
      ),
    };
  });

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), TICK_MS);
    return () => clearInterval(id);
  }, []);

  const isDelayed = journey.status === "delayed" && Boolean(journey.delayMinutes);
  const actualDeparture = isDelayed
    ? new Date(times.departure.getTime() + (journey.delayMinutes ?? 0) * 60_000)
    : times.departure;
  const minutesUntilDeparture = minutesFromNow(actualDeparture, now);

  return (
    <div
      className={`group rounded-card border border-l-4 border-border bg-background-secondary p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card ${MODE_CONFIG[journey.mode].borderClassName}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex gap-3">
          <TransitIcon mode={journey.mode} />
          <div>
            <p className="text-body font-semibold">{journey.line}</p>
            <p className="text-small text-foreground/60">
              {journey.platform} &middot; {journey.transfers === 0
                ? "Direct"
                : `${journey.transfers} transfer${journey.transfers > 1 ? "s" : ""}`}
            </p>
          </div>
        </div>
        <StatusBadge status={journey.status} delayMinutes={journey.delayMinutes} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div suppressHydrationWarning className="flex items-baseline gap-2">
          {isDelayed ? (
            <>
              <span className="text-body text-foreground/40 line-through">
                {formatSydneyTime(times.departure)}
              </span>
              <span className="text-title font-semibold text-warning">
                {formatSydneyTime(actualDeparture)}
              </span>
            </>
          ) : (
            <span className="text-title font-semibold">{formatSydneyTime(times.departure)}</span>
          )}
          <span className="text-foreground/40">&rarr;</span>
          <span className="text-title font-semibold">{formatSydneyTime(times.arrival)}</span>
        </div>
        <span className="text-small text-foreground/60">{journey.durationMinutes} min</span>
      </div>

      <p suppressHydrationWarning className="mt-1 text-caption text-foreground/50">
        {minutesUntilDeparture <= 0 ? "Departing now" : `Departs in ${minutesUntilDeparture} min`}{" "}
        &middot; Sydney time
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <span className="text-small font-medium text-foreground/70">{journey.fare}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Share journey"
            className="rounded-full p-2 text-foreground/50 transition-transform hover:bg-background-tertiary hover:text-foreground active:scale-90"
          >
            <Share2 strokeWidth={2} size={18} />
          </button>
          <button
            type="button"
            aria-label="Favourite journey"
            onClick={() => setFavourited((current) => !current)}
            className={`rounded-full p-2 transition-transform hover:bg-background-tertiary active:scale-90 ${
              favourited ? "text-error" : "text-foreground/50 hover:text-foreground"
            }`}
          >
            <Heart
              strokeWidth={2}
              size={18}
              fill={favourited ? "currentColor" : "none"}
              className={favourited ? "scale-110 transition-transform" : "transition-transform"}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
