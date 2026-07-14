import { Suspense } from "react";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <DashboardSidebar />
      <main id="main-content" className="flex-1 bg-background p-6 md:p-10">
        <Suspense fallback={<div className="flex h-full items-center justify-center p-8"><p className="text-muted-foreground animate-pulse">Loading dashboard...</p></div>}>
          {children}
        </Suspense>
      </main>
    </div>
  );
}
