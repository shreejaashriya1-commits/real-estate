import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getPropertyBySlug, getImageUrl } from "@/features/properties";
import { createClient } from "@/lib/supabase/server";
import { Bed, Bath, Maximize, MapPin, Calendar, Compass, Ruler, Home, Phone, Map, TrendingUp, GraduationCap } from "lucide-react";
import { InquiryForm } from "@/features/inquiries";
import Link from "next/link";
import { routes } from "@/config/routes";
import { ImageLightbox } from "@/features/properties/components/image-lightbox";
import { MortgageCalculator } from "@/features/properties/components/mortgage-calculator";
import { RecentlyViewedTracker } from "@/features/properties/components/recently-viewed-tracker";
import { Layers, Video } from "lucide-react";

type PropertyDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const supabase = await createClient();
    const property = await getPropertyBySlug(supabase, slug).catch(() => null);
    if (property) {
      return {
        title: `${property.title} | Haven Estate`,
        description: property.description || "Luxury property details.",
      };
    }
  } catch {}
  return { title: "Property Not Found" };
}

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { slug } = await params;
  const supabase = await createClient();
  
  let property;
  try {
    property = await getPropertyBySlug(supabase, slug);
  } catch {
    notFound(); 
  }

  if (!property) {
    notFound();
  }

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0,
  });

  const images = property.property_images || [];
  const coverImageObj = images.find((img: { is_cover?: boolean, storage_path?: string }) => img.is_cover) || images[0];
  const coverImageSource = (coverImageObj && coverImageObj.storage_path) ? (coverImageObj.storage_path.startsWith('http') ? coverImageObj.storage_path : getImageUrl(supabase, coverImageObj.storage_path)) : "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80";
  
  const galleryImages = images
    .filter((img: { storage_path?: string }) => img && img.storage_path)
    .map((img: { storage_path: string }) => img.storage_path.startsWith('http') ? img.storage_path : getImageUrl(supabase, img.storage_path));
    
  if (galleryImages.length === 0) {
    galleryImages.push(coverImageSource);
  }

  // Parse generative JSONB payload we injected via the Advanced Seeder
  let richData: { tags?: string[]; roi?: { estimate: string; history: string }; market_stats?: { demand: string; neighborhood_growth: string }; schools?: { name: string; rating: string }[]; virtual_tour_url?: string } = {};
  if (property.amenities && property.amenities.length > 0) {
     try {
       let parsed = typeof property.amenities[0] === 'string' ? JSON.parse(property.amenities[0]) : property.amenities[0];
       if (Array.isArray(parsed)) parsed = parsed[0];
       richData = parsed || {};
     } catch (e) {
       console.warn("Could not parse JSONB amenities layer", e);
     }
  }

  const tags = Array.isArray(property.amenities) && typeof property.amenities[0] === 'string' && !property.amenities[0].startsWith('{') && !property.amenities[0].startsWith('[')
      ? property.amenities // Old array of strings format
      : richData.tags || [];

  return (
    <div className="bg-[#fffaf2] min-h-screen pb-24">
      <RecentlyViewedTracker property={{
         id: property.id, slug: property.slug, title: property.title, image: coverImageSource, price: property.price, city: property.city ?? "", state: property.state ?? ""
      }} />
      {/* Property Hero injected with Fullscreen GSAP Lightbox */}
      <div className="relative h-[70vh] w-full mt-16 lg:mt-20 group">
        <Image src={coverImageSource} alt={property.title} fill sizes="100vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        
        <ImageLightbox images={galleryImages} coverImage={coverImageSource} />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* Main Left Column */}
        <div className="lg:col-span-2 space-y-16">
          
          <div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-4">
              <div>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-[#2c2a24] leading-tight">
                  {property.title}
                </h1>
                <p className="flex items-center text-sm md:text-base font-semibold uppercase tracking-widest text-[#6b6658] mt-4">
                  <MapPin className="size-5 mr-2" /> {property.address_line}, {property.city}, {property.state} {property.zip_code}
                </p>
              </div>
              <div className="text-4xl md:text-5xl font-semibold text-[#818263] whitespace-nowrap">
                {formatter.format(property.price)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 border-y border-[#dcd4c1]/40 bg-white px-8 rounded-xl shadow-sm">
            <div className="text-center space-y-2">
              <Bed className="size-6 text-[#818263] mx-auto" />
              <p className="text-2xl font-semibold text-[#2c2a24]">{property.bedrooms || "-"}</p>
              <p className="text-xs uppercase tracking-wider text-[#6b6658]">Bedrooms</p>
            </div>
            <div className="text-center space-y-2 md:border-l border-[#dcd4c1]/40">
              <Bath className="size-6 text-[#818263] mx-auto" />
              <p className="text-2xl font-semibold text-[#2c2a24]">{property.bathrooms || "-"}</p>
              <p className="text-xs uppercase tracking-wider text-[#6b6658]">Bathrooms</p>
            </div>
            <div className="text-center space-y-2 md:border-l border-[#dcd4c1]/40">
              <Maximize className="size-6 text-[#818263] mx-auto" />
              <p className="text-2xl font-semibold text-[#2c2a24]">{property.area_sqft ? property.area_sqft.toLocaleString() : "-"}</p>
              <p className="text-xs uppercase tracking-wider text-[#6b6658]">Interior Sq. Ft.</p>
            </div>
            <div className="text-center space-y-2 md:border-l border-[#dcd4c1]/40">
              <Calendar className="size-6 text-[#818263] mx-auto" />
              <p className="text-2xl font-semibold text-[#2c2a24]">{property.year_built || "2025"}</p>
              <p className="text-xs uppercase tracking-wider text-[#6b6658]">Year Built</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-heading font-semibold text-[#2c2a24] mb-6 flex items-center gap-3">
              <Compass className="text-[#818263]" /> The Overview
            </h2>
            <div className="prose prose-lg text-[#4a473f] max-w-none prose-p:leading-relaxed">
              {property.description ? property.description.split('\n').map((para: string, i: number) => (
                <p key={i}>{para}</p>
              )) : (
                <p>No description available for this property at the moment. Please contact the listing agent directly for more details and history regarding this estate.</p>
              )}
            </div>
          </div>

          {tags.length > 0 && (
            <div>
              <h2 className="text-2xl font-heading font-semibold text-[#2c2a24] mb-6 flex items-center gap-3">
                <Home className="text-[#818263]" /> Curated Amenities
              </h2>
              <div className="bg-white p-8 rounded-xl border border-[#dcd4c1] shadow-sm">
                <ul className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-8">
                  {tags.map((amenity: string, i: number) => (
                    <li key={i} className="flex items-center text-[#4a473f] font-semibold text-sm before:content-[''] before:mr-3 before:h-1.5 before:w-1.5 before:bg-[#818263] before:rounded-full">
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Dynamic Investment ROI Data (Injected by Phase 4 Seeder) */}
          {richData.roi && (
             <div>
               <h2 className="text-2xl font-heading font-semibold text-[#2c2a24] mb-6 flex items-center gap-3">
                 <TrendingUp className="text-[#818263]" /> Market Intelligence
               </h2>
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="border border-[#dcd4c1] rounded-xl p-8 bg-white shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#818263] mb-2">Projected Growth</p>
                    <p className="text-4xl font-heading font-bold text-[#2c2a24] mb-4">{richData.roi.estimate}</p>
                    <p className="text-sm font-medium text-[#6b6658]">{richData.roi.history}</p>
                 </div>
                 {richData.market_stats && (
                   <div className="border border-[#dcd4c1] rounded-xl p-8 bg-white shadow-sm space-y-4">
                      <div>
                         <p className="text-xs font-bold uppercase text-[#818263]">Neighborhood Demand</p>
                         <p className="text-xl font-semibold text-[#2c2a24] mt-1">{richData.market_stats.demand}</p>
                      </div>
                      <div>
                         <p className="text-xs font-bold uppercase text-[#818263]">Year Over Year</p>
                         <p className="text-xl font-semibold text-[#2c2a24] mt-1">{richData.market_stats.neighborhood_growth}</p>
                      </div>
                   </div>
                 )}
               </div>
             </div>
          )}

          <div>
             <h2 className="text-2xl font-heading font-semibold text-[#2c2a24] mb-6 flex items-center gap-3">
               <Ruler className="text-[#818263]" /> Estimated Financing
             </h2>
             <MortgageCalculator propertyPrice={property.price} />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
              {richData.schools && richData.schools.length > 0 && (
                <div>
                   <h2 className="text-2xl font-heading font-semibold text-[#2c2a24] mb-6 flex items-center gap-3">
                     <GraduationCap className="text-[#818263]" /> Education 
                   </h2>
                   <div className="space-y-4">
                     {richData.schools.map((school: { name: string; rating: string }, idx: number) => (
                        <div key={idx} className="flex justify-between items-center p-4 border border-[#dcd4c1] bg-white rounded-lg">
                           <span className="font-semibold text-sm text-[#2c2a24]">{school.name}</span>
                           <span className="text-xs font-bold bg-[#f6ead4] text-[#818263] px-2 py-1 rounded-full">{school.rating}</span>
                        </div>
                     ))}
                   </div>
                </div>
              )}
              
              <div>
                 <h2 className="text-2xl font-heading font-semibold text-[#2c2a24] mb-6 flex items-center gap-3">
                   <Map className="text-[#818263]" /> Geolocation Context
                 </h2>
                 <div className="bg-gray-200 h-48 w-full rounded-xl overflow-hidden relative border border-[#dcd4c1]">
                    <div className="absolute inset-0 bg-[#e4dfd4] bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] flex items-center justify-center">
                       <MapPin className="size-8 text-[#818263] mx-auto drop-shadow-md" />
                    </div>
                 </div>
              </div>
          </div>

          {/* Architectural Assets Section */}
          <div className="border border-[#dcd4c1] bg-white rounded-xl overflow-hidden mt-8 shadow-sm">
             <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#dcd4c1]">
                 <div className="p-8 flex items-center justify-center text-center flex-col group cursor-pointer hover:bg-[#fffaf2] transition duration-500 relative">
                    {richData.virtual_tour_url && <a href={richData.virtual_tour_url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10" aria-label="Virtual Tour"></a>}
                    <Video className="size-10 text-[#818263] mb-4 group-hover:scale-110 transition-transform duration-700" />
                    <h3 className="font-heading font-semibold text-xl text-[#2c2a24]">Immersive Tour</h3>
                    <p className="text-sm text-[#6b6658] mt-2">Explore the estate in 4K resolution.</p>
                 </div>
                 <div className="p-8 flex items-center justify-center text-center flex-col group cursor-pointer hover:bg-[#fffaf2] transition duration-500 relative">
                    <Layers className="size-10 text-[#818263] mb-4 group-hover:scale-110 transition-transform duration-700" />
                    <h3 className="font-heading font-semibold text-xl text-[#2c2a24]">Floor Plans</h3>
                    <p className="text-sm text-[#6b6658] mt-2">View explicit schematics for all levels.</p>
                 </div>
                 <div className="p-8 flex items-center justify-center text-center flex-col group cursor-pointer hover:bg-[#2c2a24] transition duration-500 relative">
                    <a href="/brochure-sample.pdf" download className="absolute inset-0 z-10" aria-label="Download Estate Document"></a>
                    <svg className="size-10 text-[#818263] mb-4 group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                    <h3 className="font-heading font-semibold text-xl text-[#2c2a24] group-hover:text-white transition-colors duration-500">Estate Brochure</h3>
                    <p className="text-sm text-[#6b6658] mt-2 group-hover:text-[#dcd4c1] transition-colors duration-500">Download the exclusive portfolio PDF.</p>
                 </div>
             </div>
          </div>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-8 lg:-mt-32 z-10">
          
          <div className="bg-white p-8 border border-[#dcd4c1] shadow-2xl sticky top-24 rounded-2xl">
            <div className="mb-8 pb-8 border-b border-[#dcd4c1] flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden bg-[#f0ebe1] ring-2 ring-[#dcd4c1] ring-offset-2">
                {property.profiles?.avatar_url ? (
                  <Image src={property.profiles.avatar_url.startsWith('http') ? property.profiles.avatar_url : getImageUrl(supabase, property.profiles.avatar_url)} alt="Agent" fill sizes="64px" className="object-cover" />
                ) : (
                  <Image src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80" alt="Agent" fill sizes="64px" className="object-cover" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#818263] mb-1">Listing Director</p>
                <p className="text-lg font-semibold font-heading text-[#2c2a24]">{property.profiles?.full_name || "Miles Sterling"}</p>
                <p className="text-sm text-[#6b6658] font-medium flex items-center gap-1 mt-0.5"><Phone className="size-3" /> {property.profiles?.phone || "+1 (555) 019-3829"}</p>
              </div>
            </div>

            <h3 className="text-xl font-heading font-semibold text-[#2c2a24] mb-6">Request Private Viewing</h3>
            <InquiryForm propertyId={property.id} agentId={property.agent_id} propertyTitle={property.title} />
          </div>

          <div className="bg-[#2c2a24] p-6 rounded-2xl shadow-xl text-white">
            <h4 className="font-heading font-bold text-lg mb-2">Haven White Glove Services</h4>
            <p className="text-sm text-[#a09e97] leading-relaxed mb-6">Our dedicated concierge team is available to orchestrate your private aircraft charter, security detail, and discrete viewings globally.</p>
            <Link href={routes.contact} className="text-sm font-bold text-[#dcd4c1] hover:text-white transition flex items-center gap-2">Contact Concierge &rarr;</Link>
          </div>
        </div>

      </div>
    </div>
  );
}
