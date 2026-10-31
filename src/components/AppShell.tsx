import { BottomNav } from "@/components/BottomNav";
import { Sidebar } from "@/components/Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-background focus:p-4">Skip to main content</a>
      <Sidebar />
      <main id="main-content" className="flex flex-1 flex-col pb-16 md:pb-0"><p className="border-b border-border bg-background-secondary px-4 py-3 text-small text-foreground/70">Demo mode: departures, fares, weather and alerts are sample data. Check official transport services before travelling.</p>{children}</main>
      <BottomNav />
    </div>
  );
}
