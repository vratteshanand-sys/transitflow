"use client";

import Link from "next/link";
import { useState } from "react";
import { Heart, Moon, ShieldCheck } from "lucide-react";
import { useFavourites } from "@/lib/favourites";
import { journeys } from "@/lib/journeys";

export default function ProfilePage() {
  const { ids, clear } = useFavourites();
  const [confirmClear, setConfirmClear] = useState(false);
  const [message, setMessage] = useState("");
  const savedCount = journeys.filter((journey) => ids.includes(journey.id)).length;
  return <div className="flex flex-1 flex-col gap-6 p-4 pb-8 md:p-8">
    <div><h1 className="text-heading font-bold">Your device</h1><p className="mt-1 text-body text-foreground/60">Local preferences and saved journeys. No signed-in account is connected.</p></div>
    <section className="rounded-card border border-border bg-background-secondary p-5"><h2 className="flex items-center gap-2 text-subtitle font-semibold"><Heart size={20} aria-hidden="true" />Saved journeys</h2><p className="mt-3">{savedCount} sample {savedCount === 1 ? 'journey' : 'journeys'} saved on this browser.</p><Link href="/trips#saved-trips" className="mt-3 inline-block text-primary underline">Manage saved journeys</Link></section>
    <section className="rounded-card border border-border bg-background-secondary p-5"><h2 className="flex items-center gap-2 text-subtitle font-semibold"><Moon size={20} aria-hidden="true" />Appearance</h2><p className="mt-3 text-foreground/70">TransitFlow follows your device’s light or dark appearance. Change it in your device settings.</p></section>
    <section className="rounded-card border border-border bg-background-secondary p-5"><h2 className="flex items-center gap-2 text-subtitle font-semibold"><ShieldCheck size={20} aria-hidden="true" />Privacy and storage</h2><p className="mt-3 text-foreground/70">Saved routes stay in this browser. There is no cloud backup or recorded travel history. Clearing browser data also removes these saves.</p>
      {confirmClear ? <div className="mt-4"><p>Remove all saved journeys from this browser?</p><div className="mt-3 flex gap-4"><button type="button" className="rounded-button border border-border p-3 text-error" onClick={() => { const ok = clear(); setMessage(ok ? 'Saved journeys cleared.' : 'Storage is unavailable; saved journeys could not be cleared.'); setConfirmClear(false); }}>Remove saved journeys</button><button type="button" className="p-3 text-primary" onClick={() => setConfirmClear(false)}>Keep them</button></div></div> : <button type="button" disabled={!ids.length} onClick={() => setConfirmClear(true)} className="mt-4 rounded-button border border-border p-3 text-error disabled:opacity-50">Clear saved journeys</button>}
      <p className="mt-3 text-small" role="status">{message}</p>
    </section>
  </div>;
}
