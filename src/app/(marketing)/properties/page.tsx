import type { Metadata } from "next";
import { getProperties } from "@/features/properties";
import { createClient } from "@/lib/supabase/server";
import { ClientPropertyExplorer } from "@/features/properties/components/client-property-explorer";
import { RecentlyViewedCarousel } from "@/features/properties/components/recently-viewed-carousel";

export const metadata: Metadata = {
  title: "Properties - Haven Estate",
  description: "Browse curated luxury properties and estates.",
};

export default async function PropertiesPage() {
  const supabase = await createClient();
  let properties: import("@/features/properties/types").Property[] = [];
  try {
    properties = await getProperties(supabase);
  } catch (e) {
    console.warn("API Error:", e);
  }
  const fallbackProperties = [
    {
      id: "fallback-1", title: "The Sapphire Estate", slug: "sapphire-estate", price: 14500000, 
      city: "Beverly Hills", state: "CA", bedrooms: 6, bathrooms: 8, area_sqft: 12500, type: "house",
      property_images: [{ storage_path: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80", is_cover: true }]
    },
    {
      id: "fallback-2", title: "Oceanfront Villa Horizon", slug: "oceanfront-villa", price: 22000000, 
      city: "Malibu", state: "CA", bedrooms: 5, bathrooms: 7, area_sqft: 9200, type: "villa",
      property_images: [{ storage_path: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80", is_cover: true }]
    },
    {
      id: "fallback-3", title: "The Aurora Penthouse", slug: "aurora-penthouse", price: 18250000, 
      city: "Manhattan", state: "NY", bedrooms: 4, bathrooms: 5, area_sqft: 6100, type: "apartment",
      property_images: [{ storage_path: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80", is_cover: true }]
    }
  ];

  const activeProperties = (properties.length > 0 ? properties : fallbackProperties) as import("@/features/properties/types").Property[];

  return (
    <section className="bg-black min-h-screen pt-32 pb-24 text-[#fffaf2]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-10 md:flex justify-between items-end pb-8">
          <div>
              <p className="uppercase tracking-[0.2em] font-bold text-xs text-white/50 mb-3">Exquisite Portfolio</p>
              <h1 className="font-heading text-5xl md:text-7xl font-medium text-white max-w-3xl">Extraordinary Living Spaces</h1>
          </div>
        </div>

        <ClientPropertyExplorer initialProperties={activeProperties} />
      </div>
      <RecentlyViewedCarousel />
    </section>
  );
}
