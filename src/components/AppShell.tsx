import { BottomNav } from "@/components/BottomNav";
import { Sidebar } from "@/components/Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex flex-1 flex-col pb-16 md:pb-0">{children}</main>
      <BottomNav />
    </div>
  );
}
