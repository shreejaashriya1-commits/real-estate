import { Suspense } from "react";
import { PortalHeader } from "@/components/layout/portal-header";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a]">
      <PortalHeader />
      <main id="main-content" className="flex-1 w-full">
        <Suspense fallback={<div className="flex h-screen items-center justify-center bg-[#0a0a0a]"><p className="text-[#a39c89] text-xs font-bold uppercase tracking-widest animate-pulse">Loading portal...</p></div>}>
          {children}
        </Suspense>
      </main>
    </div>
  );
}
