import { TripsContent } from "@/components/TripsContent";

export default async function TripsPage({ searchParams }: { searchParams: Promise<{ q?: string | string[]; mode?: string | string[] }> }) {
  const params = await searchParams;
  return <TripsContent query={typeof params.q === "string" ? params.q.slice(0, 120) : ""} mode={typeof params.mode === "string" ? params.mode : ""} />;
}
