"use client";

import { useState } from "react";
import { Mic, Search, X } from "lucide-react";

export function SearchBar() {
  const [value, setValue] = useState("");

  return (
    <div className="flex items-center gap-2 rounded-input border border-border bg-background-secondary px-4 py-3 shadow-soft">
      <Search strokeWidth={2} size={20} className="shrink-0 text-foreground/40" />
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        type="text"
        placeholder="Get me to Macquarie University by 9 AM"
        className="w-full bg-transparent text-body placeholder:text-foreground/40 focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setValue("")}
          className="shrink-0 rounded-full p-1 text-foreground/40 hover:bg-background-tertiary hover:text-foreground"
        >
          <X strokeWidth={2} size={18} />
        </button>
      ) : (
        <button
          type="button"
          aria-label="Search by voice"
          className="shrink-0 rounded-full p-1 text-foreground/40 hover:bg-background-tertiary hover:text-foreground"
        >
          <Mic strokeWidth={2} size={18} />
        </button>
      )}
    </div>
  );
}
