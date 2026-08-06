import { AlertCard } from "@/components/AlertCard";
import { alerts } from "@/lib/alerts";

export default function AlertsPage() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 pb-8 md:p-8">
      <div>
        <h1 className="text-heading font-bold">Alerts</h1>
        <p className="mt-1 text-body text-foreground/60">Service disruptions on your lines.</p>
      </div>

      <div className="flex flex-col gap-3">
        {alerts.map((alert) => (
          <AlertCard key={alert.id} alert={alert} />
        ))}
      </div>
    </div>
  );
}
