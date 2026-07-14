import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HomePage } from "@/features/home";
import { getProperties } from "@/features/properties";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Luxury Real Estate",
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.name} — Luxury Real Estate`,
    description: siteConfig.description,
  },
};

export default async function MarketingHomePage() {
  const supabase = await createClient();
  const featuredDb = await getProperties(supabase, { isFeatured: true, limit: 3 });
  
  return <HomePage featuredListings={featuredDb} />;
}
