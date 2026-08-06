import { MapPin } from "lucide-react";
import { AlertsSummaryCard } from "@/components/AlertsSummaryCard";
import { DashboardHeader } from "@/components/DashboardHeader";
import { JourneyCard } from "@/components/JourneyCard";
import { QuickShortcuts } from "@/components/QuickShortcuts";
import { SearchBar } from "@/components/SearchBar";
import { WeatherCard } from "@/components/WeatherCard";
import { journeys } from "@/lib/journeys";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pb-8 md:flex-row md:gap-8 md:p-8">
      <section className="flex w-full flex-col gap-6 md:max-w-md">
        <DashboardHeader />

        <SearchBar />

        <QuickShortcuts />

        <WeatherCard />

        <AlertsSummaryCard />

        <div>
          <h2 className="mb-3 text-subtitle font-semibold">Live departures</h2>
          <div className="flex flex-col gap-3">
            {journeys.map((journey) => (
              <JourneyCard key={journey.id} journey={journey} />
            ))}
          </div>
        </div>
      </section>

      <section className="hidden flex-1 md:block">
        <div className="sticky top-8 flex h-[calc(100vh-8rem)] items-center justify-center rounded-map border border-border bg-background-tertiary text-foreground/40">
          <div className="flex flex-col items-center gap-2">
            <MapPin strokeWidth={2} size={28} />
            <p className="text-small">Map view coming soon</p>
          </div>
        </div>
      </section>
    </div>
  );
}
