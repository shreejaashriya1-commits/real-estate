"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Property } from "../types";
import { getImageUrl } from "../services";
import { routes } from "@/config/routes";
import { createClient } from "@/lib/supabase/client";
import { toggleFavorite } from "../actions";
import { useState } from "react";
import { getRegistryImage, shimmerObj, toBase64 } from "../../../data/image-registry";
import { Scale } from "lucide-react";
import { useCompare } from "@/hooks/use-compare";

interface PropertyCardProps {
    property: Property;
    featured?: boolean;
    tall?: boolean;
}

export function PropertyCard({ property, featured = false, tall = false }: PropertyCardProps) {
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const { toggleCompare, compared } = useCompare();
  
  const isCompared = compared.some(p => p.slug === property.slug);
  const handleCompareClick = (e: React.MouseEvent) => {
     e.preventDefault();
     toggleCompare({ id: property.id, slug: property.slug, title: property.title, price: property.price, image: imageSource, city: property.city ?? "", state: property.state ?? "" });
  };

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault(); 
    setFavoriteLoading(true);
    try {
      await toggleFavorite(property.id);
    } catch (err) {
      console.error(err);
    } finally {
      setFavoriteLoading(false);
    }
  };
  
  const fallbackImage = getRegistryImage('property', property.id);
  let imageSource = fallbackImage;
  
  if (property.property_images && property.property_images.length > 0) {
    const cover = property.property_images.find(img => img.is_cover) || property.property_images[0];
    if (cover && cover.storage_path) {
      const supabase = createClient();
      imageSource = getImageUrl(supabase, cover.storage_path);
    }
  }

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

  const href = property.slug ? `${routes.properties}/${property.slug}` : routes.properties;
  
  // Calculate aspect ratio string solely affecting height
  const heightClass = featured ? "h-[500px] lg:h-[600px]" : tall ? "h-[500px]" : "h-[400px]";

  return (
    <Link href={href} className="group relative block w-full overflow-hidden bg-black isolation-isolate transition-all duration-700 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
      {/* Background Media */}
      <div className={`relative w-full ${heightClass} overflow-hidden`}>
        <Image 
          src={imageSource} 
          alt={property.title} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmerObj(700, 475))}`}
          className="object-cover transition-all duration-1000 group-hover:scale-110 group-hover:opacity-80" 
        />
        {/* Dynamic Gradients for absolute legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10 transition-opacity duration-500 group-hover:from-black/95"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#2c2a24]/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
      </div>
      
      {/* Top Absolute UI */}
      <div className="absolute top-6 right-6 z-20 flex flex-col gap-3">
        <button onClick={handleFavoriteClick} disabled={favoriteLoading} className={`backdrop-blur-md bg-white/10 p-3 rounded-full hover:bg-white hover:text-black transition flex items-center justify-center ${favoriteLoading ? 'opacity-50' : ''} text-white border border-white/20`} aria-label="Save Property">
          <Heart className="size-5" />
        </button>
        <button onClick={handleCompareClick} className={`backdrop-blur-md p-3 rounded-full hover:bg-white hover:text-black transition flex items-center justify-center ${isCompared ? 'bg-white text-black' : 'bg-white/10 text-white'} border border-white/20`} aria-label="Compare">
          <Scale className="size-5" />
        </button>
      </div>

      <div className="absolute top-6 left-6 z-20 flex gap-2">
         {property.status && property.status !== "active" && (
           <span className="uppercase tracking-[0.2em] font-bold text-[10px] backdrop-blur-md bg-black/40 border border-white/20 text-white px-4 py-1.5 rounded-full">
             {property.status.replace("_", " ")}
           </span>
         )}
         {featured && (
           <span className="uppercase tracking-[0.2em] font-bold text-[10px] backdrop-blur-md bg-[#818263]/80 border border-white/20 text-white px-4 py-1.5 rounded-full">
             Exclusive
           </span>
         )}
      </div>
      
      {/* Content Block (Bottom) */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-8 flex flex-col justify-end">
        <p className="flex items-center text-xs font-semibold text-white/80 mb-3 uppercase tracking-widest">
            {property.city}, {property.country || property.state}
        </p>
        <h3 className={`font-heading font-medium text-white line-clamp-2 leading-tight ${featured ? 'text-4xl md:text-5xl mb-6' : 'text-3xl mb-4'}`}>
            {property.title}
        </h3>
        
        <div className="flex items-end justify-between border-t border-white/20 pt-6 mt-2 opacity-90 transition-opacity duration-500 group-hover:opacity-100">
           <div>
               <p className="text-[10px] text-white/60 uppercase tracking-[0.2em] font-bold mb-1">Listed For</p>
               <span className={`font-semibold text-[#f6ead4] ${featured ? 'text-3xl' : 'text-2xl'}`}>{formatter.format(property.price)}</span>
           </div>
           <div className="flex gap-4 text-white font-medium text-sm">
              <span className="flex items-center gap-1.5"><span className="text-white/50 text-xs">Beds</span> {property.bedrooms || "-"}</span>
              <span className="flex items-center gap-1.5"><span className="text-white/50 text-xs">Baths</span> {property.bathrooms || "-"}</span>
           </div>
        </div>
      </div>
    </Link>
  );
}
