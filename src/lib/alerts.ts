export type AlertSeverity = "info" | "warning" | "error";

export type ServiceAlert = {
  id: string;
  severity: AlertSeverity;
  line: string;
  message: string;
};

export const alerts: ServiceAlert[] = [
  {
    id: "1",
    severity: "warning",
    line: "T1 North Shore Line",
    message: "Minor delays of up to 6 minutes due to a signal fault near Chatswood.",
  },
  {
    id: "2",
    severity: "info",
    line: "Metro North West",
    message: "Planned track maintenance this weekend. Replacement buses will run between stations.",
  },
  {
    id: "3",
    severity: "error",
    line: "L1 Dulwich Hill Light Rail",
    message: "Service suspended between Central and Central Park due to a track fault.",
  },
];
