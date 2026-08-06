import { CloudSun } from "lucide-react";

export function WeatherCard() {
  return (
    <div className="flex items-center justify-between rounded-card border border-info/30 bg-info/5 p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card">
      <div>
        <p className="text-small font-medium text-foreground/60">Sydney weather</p>
        <p className="mt-1 text-heading font-bold">22&deg;</p>
        <p className="text-small text-foreground/60">Partly cloudy</p>
      </div>
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-warning/15 text-warning">
        <CloudSun strokeWidth={2} size={30} />
      </span>
    </div>
  );
}
