"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Maximize2, Tag } from "lucide-react";
import type { Property } from "../types";
import { getImageUrl } from "../services";
import { routes } from "@/config/routes";
import { createClient } from "@/lib/supabase/client";
import { toggleFavorite } from "../actions";
import { useState, useEffect } from "react";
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
      try {
        const supabase = createClient();
        imageSource = getImageUrl(supabase, cover.storage_path);
      } catch (err) {
        console.error("Failed to initialize Supabase client for image:", err);
      }
    }
  }

  const [imgSrc, setImgSrc] = useState(imageSource);

  // If the property changes, reset image source
  useEffect(() => {
    setImgSrc(imageSource);
  }, [imageSource]);

  // Parse rich metadata for dynamic offer prices and badges
  let offerPrice: number | null = null;
  let specialBadge: string | null = null;
  
  if (property.amenities && property.amenities.length > 0) {
      try {
          // Attempt to parse stringified JSON from amenities array
          const parsedStr = typeof property.amenities === 'string' ? property.amenities : property.amenities[0];
          const parsedArr = JSON.parse(parsedStr as string);
          const parsed = Array.isArray(parsedArr) ? parsedArr[0] : parsedArr;
          
          if (parsed && typeof parsed === 'object') {
             if (parsed.offer_price) offerPrice = Number(parsed.offer_price);
             if (parsed.special_badge) specialBadge = String(parsed.special_badge);
          }
      } catch (e) {
          // Silently ignore if not JSON (legacy data)
      }
  }
  
  // If no offer price found, and price > 15M, auto-generate a 10% discount for demo effect
  if (!offerPrice && property.price > 15000000) {
      offerPrice = Math.floor(property.price * 0.9);
      specialBadge = "PRICE DROP";
  }

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

  const href = property.slug ? `${routes.properties}/${property.slug}` : routes.properties;
  
  const heightClass = featured ? "h-[500px] lg:h-[600px]" : tall ? "h-[500px]" : "h-[400px]";

  const hasOffer = offerPrice && offerPrice < property.price;
  const discountPercent = hasOffer ? Math.round(((property.price - (offerPrice as number)) / property.price) * 100) : 0;

  return (
    <Link href={href} className="group relative block w-full overflow-hidden bg-black isolation-isolate transition-all duration-700 hover:shadow-[0_30px_60px_-15px_rgba(200,180,140,0.2)] rounded-2xl md:rounded-3xl hover:-translate-y-2 border border-white/5 hover:border-white/20">
      {/* Background Media */}
      <div className={`relative w-full ${heightClass} overflow-hidden`}>
        <Image 
          src={imgSrc} 
          alt={property.title} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          placeholder="blur"
          blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmerObj(700, 475))}`}
          className="object-cover transition-all duration-1000 group-hover:scale-110" 
          onError={() => {
            if (imgSrc !== fallbackImage) setImgSrc(fallbackImage);
          }}
        />
        {/* Dynamic Gradients for absolute legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/20 transition-all duration-500 group-hover:bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-500"></div>
      </div>
      
      {/* Top Absolute UI */}
      <div className="absolute top-6 right-6 z-20 flex flex-col gap-3">
        <button onClick={handleFavoriteClick} disabled={favoriteLoading} className={`backdrop-blur-md bg-black/40 p-3 rounded-full hover:bg-[#818263] hover:border-[#818263] hover:text-white transition-all flex items-center justify-center ${favoriteLoading ? 'opacity-50' : ''} text-white border border-white/20`} aria-label="Save Property">
          <Heart className="size-5" />
        </button>
        <button onClick={handleCompareClick} className={`backdrop-blur-md p-3 rounded-full hover:bg-[#818263] hover:border-[#818263] hover:text-white transition-all flex items-center justify-center ${isCompared ? 'bg-[#818263] text-white border-[#818263]' : 'bg-black/40 text-white border border-white/20'}`} aria-label="Compare">
          <Scale className="size-5" />
        </button>
      </div>

      {/* Badges */}
      <div className="absolute top-6 left-6 z-20 flex flex-col gap-2 items-start">
         {hasOffer && discountPercent > 0 && (
           <span className="uppercase tracking-[0.2em] font-bold text-[10px] bg-red-900/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border border-red-500/30">
             <Tag size={12} /> SAVE {discountPercent}%
           </span>
         )}
         {specialBadge && (
           <span className="uppercase tracking-[0.2em] font-bold text-[10px] bg-[#818263]/90 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full shadow-lg">
             {specialBadge}
           </span>
         )}
         {property.status && property.status !== "active" && (
           <span className="uppercase tracking-[0.2em] font-bold text-[10px] bg-black/60 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full">
             {property.status.replace("_", " ")}
           </span>
         )}
         {featured && !specialBadge && (
           <span className="uppercase tracking-[0.2em] font-bold text-[10px] bg-[#dcd4c1]/90 text-[#2c2a24] backdrop-blur-md border border-transparent px-4 py-1.5 rounded-full shadow-lg">
             Exclusive
           </span>
         )}
      </div>
      
      {/* Content Block (Bottom) */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-8 flex flex-col justify-end">
        <p className="flex items-center text-xs font-semibold text-[#818263] mb-3 uppercase tracking-widest drop-shadow-md">
            {property.city}, {property.country || property.state}
        </p>
        <h3 className={`font-heading font-medium text-white line-clamp-2 leading-tight ${featured ? 'text-4xl md:text-5xl mb-6' : 'text-3xl mb-4'} drop-shadow-xl`}>
            {property.title}
        </h3>
        
        <div className="flex items-end justify-between border-t border-white/20 pt-6 mt-2 transition-all duration-500 relative">
           <div>
               <p className="text-[10px] text-white/60 uppercase tracking-[0.2em] font-bold mb-1">Listed For</p>
               <div className="flex flex-col">
                  {hasOffer && (
                     <span className="text-white/40 line-through text-sm font-medium mb-0.5">{formatter.format(property.price)}</span>
                  )}
                  <span className={`font-semibold text-[#f6ead4] drop-shadow-md ${featured ? 'text-3xl' : 'text-2xl'}`}>
                     {formatter.format(hasOffer ? offerPrice! : property.price)}
                  </span>
               </div>
           </div>
           
           <div className="flex flex-col items-end gap-3 opacity-90 group-hover:opacity-100 transition-opacity">
              <div className="flex gap-4 text-white font-medium text-sm">
                 <span className="flex items-center gap-1.5"><span className="text-[#818263] text-xs uppercase tracking-widest">Type</span> <span className="capitalize">{property.type}</span></span>
                 {property.area_sqft && <span className="flex items-center gap-1.5"><span className="text-[#818263] text-xs uppercase tracking-widest">SqFt</span> {property.area_sqft.toLocaleString()}</span>}
              </div>
              <div className="flex gap-4 text-white font-medium text-sm">
                 <span className="flex items-center gap-1.5"><span className="text-[#818263] text-xs uppercase tracking-widest">Beds</span> {property.bedrooms || "-"}</span>
                 <span className="flex items-center gap-1.5"><span className="text-[#818263] text-xs uppercase tracking-widest">Baths</span> {property.bathrooms || "-"}</span>
              </div>
           </div>

           {/* View Details CTA - Glass Overlay */}
           <div className="absolute inset-0 flex items-center justify-center translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out z-30 pointer-events-none pb-12">
               <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full flex items-center gap-2 shadow-2xl">
                 <span className="text-xs font-bold uppercase tracking-widest">View Dossier</span>
                 <Maximize2 size={14} />
               </span>
           </div>
        </div>
      </div>
    </Link>
  );
}
