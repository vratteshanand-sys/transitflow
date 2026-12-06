"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

export function SearchBar({ initialQuery = "" }: { initialQuery?: string }) {
  const [value, setValue] = useState(initialQuery);
  return (
    <form action="/trips" method="get" role="search" aria-label="Search sample journeys" className="flex items-center gap-2 rounded-input border border-border bg-background-secondary px-4 py-3 shadow-soft">
      <label htmlFor="journey-search" className="sr-only">Search sample journeys by line or transport mode</label>
      <input id="journey-search" name="q" value={value} onChange={(event) => setValue(event.target.value)} type="search" maxLength={120} placeholder="Search demo routes: T1, metro, bus…" className="min-w-0 w-full bg-transparent text-body placeholder:text-foreground/40 focus:outline-none" />
      {value && <button type="button" aria-label="Clear search" onClick={() => setValue("")} className="shrink-0 rounded-full p-2 hover:bg-background-tertiary"><X size={18} aria-hidden="true" /></button>}
      <button type="submit" aria-label="Search journeys" className="shrink-0 rounded-full p-2 text-primary hover:bg-background-tertiary"><Search size={20} aria-hidden="true" /></button>
    </form>
  );
}
