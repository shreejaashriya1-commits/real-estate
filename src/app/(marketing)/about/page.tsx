import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Image from "next/image";

import { FALLBACK_IMAGES, shimmerObj, toBase64 } from "@/data/image-registry";
import { CompanyStats } from "@/features/about/components/company-stats";
import { SalesAnalytics } from "@/features/about/components/sales-analytics";
import { GlobalFootprint } from "@/features/about/components/global-footprint";
import { InvestmentInsights } from "@/features/about/components/investment-insights";
import { CompanyTimeline } from "@/features/about/components/company-timeline";
import { ClientSuccess } from "@/features/about/components/client-success";
import { MarketInsights } from "@/features/about/components/market-insights";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} and our commitment to luxury real estate.`,
};

export default function AboutPage() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white">
      {/* Luxury Hero */}
      <div className="relative h-[60vh] w-full pt-20">
        <Image 
           src={FALLBACK_IMAGES.hero} 
           alt="About Haven Estate" 
           fill 
           sizes="100vw"
           placeholder="blur"
           blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmerObj(1920, 1080))}`}
           className="object-cover" 
           priority 
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="text-center space-y-4 px-4 mt-12 max-w-4xl mx-auto">
             <h1 className="text-5xl md:text-7xl font-heading font-semibold text-white drop-shadow-xl">Defining Ultra-Luxury Global Real Estate</h1>
             <p className="text-xl text-[#dcd4c1] max-w-2xl mx-auto drop-shadow-md">More than a brokerage. We are a private ecosystem for the world&apos;s most impressive estates.</p>
           </div>
        </div>
      </div>


      {/* Sections assembled in requested order */}
      <CompanyStats />
      <SalesAnalytics />
      <GlobalFootprint />
      <InvestmentInsights />
      <CompanyTimeline />
      <ClientSuccess />
      <MarketInsights />
    </div>
  );
}
