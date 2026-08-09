import { authServerService } from "@/features/auth/services/auth.server";
import { createClient } from "@/lib/supabase/server";

import { PrivateClientHero } from "@/features/dashboard/buyer/components/private-client-hero";
import { CuratedForYou } from "@/features/dashboard/buyer/components/curated-for-you";
import { OffMarketCollection } from "@/features/dashboard/buyer/components/off-market-collection";
import { LuxuryMarketIntelligence } from "@/features/dashboard/buyer/components/luxury-market-intelligence";
import { RecentlyViewedEstates } from "@/features/dashboard/buyer/components/recently-viewed-estates";
import { YourCollection } from "@/features/dashboard/buyer/components/your-collection";
import { UpcomingPrivateViewings } from "@/features/dashboard/buyer/components/upcoming-private-viewings";
import { GlobalLuxuryDestinations } from "@/features/dashboard/buyer/components/global-luxury-destinations";
import { AIEstateConcierge } from "@/features/dashboard/buyer/components/ai-estate-concierge";
import { LuxuryInsights } from "@/features/dashboard/buyer/components/luxury-insights";

export default async function BuyerDashboardPage() {
  const profile = (await authServerService.getProfile()) as { full_name?: string; id?: string; role?: string; created_at?: string } | null;
  const supabase = await createClient();
  
  // Live properties fetch
  const { data: dbProperties } = await supabase.from('properties').select('id, title, price, city, state, bedrooms, bathrooms, area_sqft, slug, property_images(storage_path)').limit(8);
  
  // Fake favorites for now, falling back to same properties for demo if none found
  const { data: dbFavorites } = await supabase.from('properties').select('id, title, price, city, state, bedrooms, bathrooms, area_sqft, slug, property_images(storage_path)').limit(3);

  const memberSince = profile?.created_at ? new Date(profile.created_at).getFullYear() : "2026";
  const avatarName = profile?.full_name ? profile.full_name : "Guest";

  const formatProperties = (props: any[]) => props && props.length > 0 
    ? props.map((p: any) => ({
        id: p.id,
        title: p.title,
        price: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(p.price),
        loc: `${p.city}, ${p.state}`,
        beds: p.bedrooms,
        baths: p.bathrooms,
        area: `${p.area_sqft} sq ft`,
        img: p.property_images?.[0]?.storage_path || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
        slug: p.slug
      }))
    : [];

  const displayProperties = formatProperties(dbProperties || []);
  const displayFavorites = formatProperties(dbFavorites || []);

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#fffaf2]">
      <PrivateClientHero 
         name={avatarName} 
         memberSince={memberSince.toString()} 
      />
      <CuratedForYou properties={displayProperties} />
      <OffMarketCollection />
      <LuxuryMarketIntelligence />
      <RecentlyViewedEstates />
      <YourCollection savedProperties={displayFavorites} />
      <UpcomingPrivateViewings />
      <GlobalLuxuryDestinations />
      <AIEstateConcierge />
      <LuxuryInsights />
    </div>
  );
}
