"use client";

import { useState } from "react";
import { Heart, Share2 } from "lucide-react";
import type { Journey } from "@/lib/journeys";
import { StatusBadge } from "@/components/StatusBadge";
import { TransitIcon } from "@/components/TransitIcon";

export function JourneyCard({ journey }: { journey: Journey }) {
  const [favourited, setFavourited] = useState(false);

  return (
    <div className="rounded-card border border-border bg-background-secondary p-4 shadow-soft transition-shadow hover:shadow-card">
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
        <div className="flex items-baseline gap-2">
          <span className="text-title font-semibold">{journey.departure}</span>
          <span className="text-foreground/40">&rarr;</span>
          <span className="text-title font-semibold">{journey.arrival}</span>
        </div>
        <span className="text-small text-foreground/60">{journey.durationMinutes} min</span>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <span className="text-small font-medium text-foreground/70">{journey.fare}</span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Share journey"
            className="rounded-full p-2 text-foreground/50 hover:bg-background-tertiary hover:text-foreground"
          >
            <Share2 strokeWidth={2} size={18} />
          </button>
          <button
            type="button"
            aria-label="Favourite journey"
            onClick={() => setFavourited((current) => !current)}
            className={`rounded-full p-2 hover:bg-background-tertiary ${
              favourited ? "text-error" : "text-foreground/50 hover:text-foreground"
            }`}
          >
            <Heart strokeWidth={2} size={18} fill={favourited ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </div>
  );
}
