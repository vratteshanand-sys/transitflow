import type { Journey } from "./journeys";

export function filterJourneys(journeys: Journey[], query: string, mode = ""): Journey[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return journeys.filter((journey) => {
    const text = `${journey.line} ${journey.mode.replaceAll("-", " ")} ${journey.platform}`.toLowerCase();
    return (!mode || journey.mode === mode) && terms.every((term) => text.includes(term));
  });
}
