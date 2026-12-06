"use client";

import { useMemo, useSyncExternalStore } from "react";
const KEY = "transitflow:favourites";
const EVENT = "transitflow:favourites-changed";
function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(EVENT, listener);
  return () => { window.removeEventListener("storage", listener); window.removeEventListener(EVENT, listener); };
}
function snapshot() {
  try { return window.localStorage.getItem(KEY) ?? "[]"; } catch { return "[]"; }
}
export function useFavourites() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]");
  const ids = useMemo<string[]>(() => {
    try { const value: unknown = JSON.parse(raw); return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : []; }
    catch { return []; }
  }, [raw]);
  function toggle(id: string) {
    // Read the latest snapshot so rapid toggles cannot overwrite another card's save.
    let current: string[] = [];
    try { const value: unknown = JSON.parse(snapshot()); if (Array.isArray(value)) current = value.filter((entry): entry is string => typeof entry === "string"); } catch { /* Replace corrupt storage. */ }
    const next = current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id];
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT));
      return true;
    } catch { return false; }
  }
  function clear() {
    try {
      window.localStorage.removeItem(KEY);
      window.dispatchEvent(new Event(EVENT));
      return true;
    } catch { return false; }
  }
  return { ids, toggle, clear };
}
