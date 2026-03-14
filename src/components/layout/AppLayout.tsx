import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { BottomNav } from "./BottomNav";

export function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex w-full min-h-screen relative">
      {/* Animated gradient background (red-blue-white) */}
      <div className="fixed inset-0 -z-10 pointer-events-none animate-gradient-rbw" />

      <Sidebar open={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex flex-col flex-1 min-h-screen">
        <TopBar onMenuClick={() => setIsSidebarOpen(true)} />

        <main className="flex-1 px-4 py-6 pb-24 md:pb-6 overflow-y-auto">
          <Outlet />
        </main>

        <BottomNav />

        {/* Footer - desktop only */}
        <footer className="hidden md:block text-center py-3 text-xs text-muted-foreground border-t border-border/50">
          © 2026 ReportCrime Uganda • Your Safety Companion
        </footer>
      </div>
    </div>
  );
}
