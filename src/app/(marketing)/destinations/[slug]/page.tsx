import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { getProperties } from "@/features/properties";
import { PropertyGrid } from "@/features/properties/components/property-grid";
import { TrendingUp, Globe, Building2, Palmtree, ChevronDown } from "lucide-react";
import Link from "next/link";
import { FALLBACK_IMAGES } from "@/data/image-registry";
import { type Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolved = await params;
  const rawCity = resolved.slug.replace(/-/g, ' ');
  const cityName = rawCity.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  return {
    title: `${cityName} Luxury Real Estate & Homes for Sale | Haven Estate`,
    description: `Explore exclusive opportunities and ultra-prime living spaces in the heart of ${cityName}.`,
  };
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const rawCity = resolvedParams.slug.replace(/-/g, ' ');
  const cityName = rawCity.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  
  let cityProperties: any[] = [];
  try {
    const supabase = await createClient();
    const allProperties = await getProperties(supabase);
    cityProperties = allProperties.filter(p => p.city.toLowerCase() === rawCity.toLowerCase());
  } catch (error) {
    console.error("Data fetching error in destination page:", error);
  }

  const heroImage = FALLBACK_IMAGES.destination;

  return (
    <div className="bg-[#fffaf2] min-h-screen">
       {/* Cinematic Hero */}
       <div className="relative h-screen w-full flex items-center justify-center pt-20">
          <Image src={heroImage} alt={cityName} fill sizes="100vw" className="object-cover" priority />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#fffaf2] via-transparent to-transparent" />
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
             <div className="inline-flex items-center gap-2 px-4 py-2 border border-white/30 backdrop-blur-md rounded-full text-white text-xs font-bold uppercase tracking-[0.2em] mb-6">
                <Globe size={14} /> Global Hub
             </div>
             <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-medium text-white drop-shadow-xl">{cityName}</h1>
             <p className="text-xl text-white/80 mt-6 font-medium max-w-2xl mx-auto">Explore exclusive opportunities and ultra-prime living spaces in the heart of {cityName}</p>
          </div>
          
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white animate-bounce">
             <ChevronDown size={32} />
          </div>
       </div>

       {/* Market Intelligence Ribbon */}
       <div className="bg-[#2c2a24] text-white py-12 border-y border-white/10">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/10">
             <div className="px-4">
                 <p className="text-white/50 text-[10px] uppercase font-bold tracking-widest mb-1">Average Yield</p>
                 <p className="text-3xl font-heading flex items-center gap-2"><TrendingUp className="text-[#818263]" size={24} /> 6.8%</p>
             </div>
             <div className="px-4">
                 <p className="text-white/50 text-[10px] uppercase font-bold tracking-widest mb-1">Market Sentiment</p>
                 <p className="text-3xl font-heading text-[#dcd4c1]">Aggressive</p>
             </div>
             <div className="px-4">
                 <p className="text-white/50 text-[10px] uppercase font-bold tracking-widest mb-1">Active Exclusives</p>
                 <p className="text-3xl font-heading">{cityProperties.length || 0}+</p>
             </div>
             <div className="px-4">
                 <p className="text-white/50 text-[10px] uppercase font-bold tracking-widest mb-1">Tax Climate</p>
                 <p className="text-3xl font-heading text-[#818263]">Favorable</p>
             </div>
          </div>
       </div>

       {/* Lifestyle & Investment Deep Dive */}
       <div className="py-24 max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl skew-y-2 group">
              <Image src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80" alt="Lifestyle" fill className="object-cover group-hover:scale-110 transition duration-[2s]" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition duration-1000" />
          </div>
          <div className="space-y-8">
              <h2 className="text-4xl lg:text-6xl font-heading font-medium text-[#2c2a24] leading-tight">The Apex of International Living.</h2>
              <div className="prose prose-lg text-[#6b6658]">
                 <p>Investing in {cityName} represents more than capital preservation; it is the acquisition of a lifestyle reserved for the global elite. The market continues to demonstrate staggering resilience supported by an influx of institutional capital and sophisticated international money.</p>
                 <p>From breathtaking penthouse panoramas to isolated compound estates, the architectural diversity is unparalleled. Favorable zoning policies and infrastructural expansions predict aggressive valuations over the upcoming decennial cycle.</p>
              </div>
              <ul className="space-y-4 pt-4 border-t border-[#dcd4c1]/50">
                 <li className="flex items-center gap-4 font-bold text-sm uppercase tracking-widest text-[#2c2a24]"><Building2 className="text-[#818263]" /> Core Financial Districts</li>
                 <li className="flex items-center gap-4 font-bold text-sm uppercase tracking-widest text-[#2c2a24]"><Palmtree className="text-[#818263]" /> Prestigious Private Enclaves</li>
              </ul>
          </div>
       </div>

       {/* Property Grid Injection */}
       <div className="py-24 bg-white border-t border-[#dcd4c1]/40">
           <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
               <div className="mb-16">
                  <p className="uppercase tracking-[0.2em] font-bold text-xs text-[#818263] mb-3">Targeted Acquisition</p>
                  <h3 className="font-heading text-4xl md:text-6xl font-medium text-[#2c2a24]">Curated {cityName} Estates</h3>
               </div>
               
               {cityProperties.length > 0 ? (
                  <PropertyGrid properties={cityProperties} />
               ) : (
                  <div className="text-center py-24 bg-[#fffaf2] rounded-3xl border border-[#dcd4c1] border-dashed">
                     <Globe className="size-16 text-[#e4dfd4] mx-auto mb-6" />
                     <h4 className="text-2xl font-heading font-medium text-[#2c2a24] mb-2">No Public Listings Available</h4>
                     <p className="text-[#6b6658] max-w-md mx-auto mb-8">Properties in this territory frequently transpose purely off-market. Engage our directors for private access.</p>
                     <Link href="/contact" className="px-6 py-3 bg-[#2c2a24] text-white font-bold tracking-widest text-xs uppercase rounded-full hover:bg-black transition">Contact Private Desk</Link>
                  </div>
               )}
           </div>
       </div>
    </div>
  )
}
