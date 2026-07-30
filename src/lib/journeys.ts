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
  departure: string;
  arrival: string;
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
    departure: "8:24 AM",
    arrival: "9:02 AM",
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
    departure: "8:31 AM",
    arrival: "9:10 AM",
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
    departure: "8:40 AM",
    arrival: "9:15 AM",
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
    departure: "8:52 AM",
    arrival: "9:30 AM",
    durationMinutes: 38,
    transfers: 1,
    fare: "$4.20",
    platform: "Stop 4",
    status: "arriving",
  },
];
