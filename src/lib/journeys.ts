export type TransitMode =
  | "train"
  | "metro"
  | "bus"
  | "light-rail"
  | "ferry"
  | "walking"
  | "cycling"
  | "taxi";

export type JourneyStatus = "on-time" | "delayed" | "cancelled" | "boarding" | "arriving";

export type Journey = {
  id: string;
  mode: TransitMode;
  line: string;
  /** Minutes from now that this service departs. Negative/small values read as "boarding" in the UI. */
  departsInMinutes: number;
  durationMinutes: number;
  transfers: number;
  fare: string;
  platform: string;
  status: JourneyStatus;
  delayMinutes?: number;
};

export const journeys: Journey[] = [
  {
    id: "1",
    mode: "train",
    line: "T1 North Shore",
    departsInMinutes: 8,
    durationMinutes: 38,
    transfers: 0,
    fare: "$4.80",
    platform: "Platform 2",
    status: "on-time",
  },
  {
    id: "2",
    mode: "metro",
    line: "Metro North West",
    departsInMinutes: 15,
    durationMinutes: 39,
    transfers: 1,
    fare: "$5.20",
    platform: "Platform 1",
    status: "delayed",
    delayMinutes: 6,
  },
  {
    id: "3",
    mode: "bus",
    line: "Route 610X",
    departsInMinutes: 3,
    durationMinutes: 35,
    transfers: 0,
    fare: "$3.90",
    platform: "Stand C",
    status: "boarding",
  },
  {
    id: "4",
    mode: "light-rail",
    line: "L1 Dulwich Hill",
    departsInMinutes: 1,
    durationMinutes: 38,
    transfers: 1,
    fare: "$4.20",
    platform: "Stop 4",
    status: "arriving",
  },
];
