import { CloudSun } from "lucide-react";

export function WeatherCard() {
  return (
    <div className="flex items-center justify-between rounded-card border border-border bg-background-secondary p-4 shadow-soft">
      <div>
        <p className="text-small font-medium text-foreground/60">Sydney weather</p>
        <p className="mt-1 text-heading font-bold">22&deg;</p>
        <p className="text-small text-foreground/60">Partly cloudy</p>
      </div>
      <CloudSun strokeWidth={2} size={32} className="text-warning" />
    </div>
  );
}
