import type { Metadata } from "next";
import { Bookmark, Search, MapPin, Heart } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";
import { createClient } from "@/lib/supabase/server";
import { authServerService } from "@/features/auth/services/auth.server";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Favorites",
  robots: { index: false, follow: false },
};

export default async function FavoritesPage() {
  const profile = (await authServerService.getProfile()) as { full_name?: string; id?: string; role?: string } | null;
  const supabase = await createClient();

  const { data: favorites } = await supabase
    .from('favorites')
    .select('*, property:properties(id, title, price, city, state, bedrooms, bathrooms, area_sqft, slug, property_images(storage_path))')
    .eq('user_id', profile?.id || '');

  const displayProperties = favorites && favorites.length > 0 
    ? favorites.map((f: any) => {
        const p = f.property;
        return {
          id: p.id,
          title: p.title,
          price: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(p.price || 0),
          loc: `${p.city}, ${p.state}`,
          beds: p.bedrooms,
          baths: p.bathrooms,
          area: `${p.area_sqft} sq ft`,
          img: p.property_images?.[0]?.storage_path || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
          slug: p.slug
        }
    })
    : [];

  return (
    <div className="bg-[#fffaf2] min-h-[80vh] p-8 md:p-12">
      <div className="max-w-7xl mx-auto space-y-8">
        <h1 className="font-heading text-4xl font-semibold text-[#2c2a24]">Saved Properties</h1>
        
        {displayProperties.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-16 bg-white border border-[#dcd4c1] border-dashed rounded-3xl">
            <div className="w-16 h-16 bg-[#f6ead4] rounded-full flex items-center justify-center mb-6">
              <Bookmark className="w-8 h-8 text-[#818263]" />
            </div>
            <h1 className="font-heading text-3xl font-medium text-[#2c2a24] mb-3">No Saved Properties</h1>
            <p className="max-w-md text-[#6b6658] mb-8 leading-relaxed">
              Your portfolio is empty. Explore our exclusive collections and save the properties that match your visionary lifestyle.
            </p>
            <Link href={routes.properties} className="inline-flex items-center px-6 py-3 bg-[#2c2a24] text-white font-bold tracking-widest text-xs uppercase rounded-full hover:bg-black transition-colors">
              <Search className="w-4 h-4 mr-2" /> Browse Portfolio
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayProperties.map((prop: any) => (
              <div key={prop.id} className="group overflow-hidden rounded-2xl border border-[#dcd4c1] bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image src={prop.img.startsWith('http') ? prop.img : `https://dicvudufenegbymhzaaw.supabase.co/storage/v1/object/public/properties/${prop.img}`} alt={prop.title || "Property"} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-1.5 rounded-full hover:bg-[#2c2a24] hover:text-white transition-colors cursor-pointer text-[#2c2a24]">
                    <Heart className="size-4" fill="currentColor" />
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div>
                    <h3 className="font-semibold text-lg text-[#2c2a24] line-clamp-1">{prop.title}</h3>
                    <p className="flex items-center text-sm font-medium text-[#818263] mt-1"><MapPin className="size-3 mr-1" />{prop.loc}</p>
                  </div>
                  <div className="text-xl font-heading font-semibold text-[#2c2a24] mt-3">{prop.price}</div>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#dcd4c1]/50 text-xs font-semibold text-[#6b6658]">
                    <span>{prop.beds || "-"} BEDS</span>
                    <span>{prop.baths || "-"} BATHS</span>
                    <span>{prop.area}</span>
                  </div>
                  <Link href={`${routes.properties}/${prop.slug}`} className="mt-4 block w-full py-2.5 text-center border border-[#2c2a24] text-sm font-bold text-[#2c2a24] hover:bg-[#2c2a24] hover:text-white transition-colors">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
