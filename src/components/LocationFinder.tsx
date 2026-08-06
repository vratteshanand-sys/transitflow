"use client";

import { useState } from "react";
import { LocateFixed, LoaderCircle } from "lucide-react";

type LocationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; latitude: number; longitude: number; accuracyMetres: number };

export function LocationFinder() {
  const [state, setState] = useState<LocationState>({ status: "idle" });

  function handleLocate() {
    if (!("geolocation" in navigator)) {
      setState({ status: "error", message: "Geolocation isn't supported on this device." });
      return;
    }

    setState({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          status: "success",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracyMetres: Math.round(position.coords.accuracy),
        });
      },
      (error) => {
        setState({ status: "error", message: error.message });
      },
      { enableHighAccuracy: true, timeout: 10_000 }
    );
  }

  return (
    <div className="rounded-card border border-border bg-background-secondary p-4 shadow-soft">
      <button
        type="button"
        onClick={handleLocate}
        disabled={state.status === "loading"}
        className="flex items-center gap-2 rounded-button bg-primary px-4 py-2.5 text-body font-medium text-white hover:bg-primary-hover disabled:opacity-60"
      >
        {state.status === "loading" ? (
          <LoaderCircle strokeWidth={2} size={18} className="animate-spin" />
        ) : (
          <LocateFixed strokeWidth={2} size={18} />
        )}
        Use my location
      </button>

      {state.status === "success" && (
        <p className="mt-3 text-small text-foreground/60">
          {state.latitude.toFixed(5)}, {state.longitude.toFixed(5)} &middot; accurate to ~
          {state.accuracyMetres}m
        </p>
      )}
      {state.status === "error" && (
        <p className="mt-3 text-small text-error">{state.message}</p>
      )}
    </div>
  );
}
