const SYDNEY_TIME_ZONE = "Australia/Sydney";

const timeFormatter = new Intl.DateTimeFormat("en-AU", {
  timeZone: SYDNEY_TIME_ZONE,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

export function formatSydneyTime(date: Date): string {
  return timeFormatter.format(date);
}

export function minutesFromNow(date: Date, from: Date): number {
  return Math.round((date.getTime() - from.getTime()) / 60000);
}

const hourFormatter = new Intl.DateTimeFormat("en-AU", {
  timeZone: SYDNEY_TIME_ZONE,
  hour: "numeric",
  hourCycle: "h23",
});

export function sydneyHour(date: Date): number {
  return Number(hourFormatter.format(date));
}

export function greetingForHour(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
