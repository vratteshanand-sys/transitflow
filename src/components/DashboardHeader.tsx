"use client";

import { useEffect, useState } from "react";
import { formatSydneyTime, greetingForHour, sydneyHour } from "@/lib/time";

export function DashboardHeader() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h1 suppressHydrationWarning className="text-heading font-bold">
        {greetingForHour(sydneyHour(now))}
      </h1>
      <p suppressHydrationWarning className="mt-1 text-body text-foreground/60">
        {formatSydneyTime(now)} &middot; Sydney &mdash; here&apos;s what&apos;s moving near you.
      </p>
    </div>
  );
}
