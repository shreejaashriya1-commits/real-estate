"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { Heart, MapPin, Bed, Bath, Square, ChevronRight } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";

gsap.registerPlugin(ScrollTrigger);

export function RecommendedProperties({ properties }: { properties: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".prop-card", 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  if (!properties || properties.length === 0) return null;

  return (
    <section ref={containerRef} className="py-20 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
           <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-2">Curated Collection</h2>
              <h3 className="text-3xl font-heading text-white">Recommended For You</h3>
           </div>
           <Link href={routes.properties} className="text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-white flex items-center gap-1 transition-colors">
              Explore All <ChevronRight size={14} />
           </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((prop, idx) => (
            <div key={prop.id} className="prop-card group bg-[#111111] rounded-2xl overflow-hidden border border-white/5 hover:border-[#818263]/30 transition-all duration-300 flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <LuxuryImage fallbackType="property" 
                   src={prop.img.startsWith('http') ? prop.img : `https://dicvudufenegbymhzaaw.supabase.co/storage/v1/object/public/properties/${prop.img}`}
                   alt={prop.title}
                   fill
                   className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent opacity-80" />
                <button className="absolute top-4 right-4 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10 hover:bg-white/10 text-white transition-colors">
                   <Heart size={16} />
                </button>
              </div>
              
              <div className="p-6 flex flex-col flex-1 relative -mt-12 z-10">
                 <p className="flex items-center text-xs font-bold uppercase tracking-widest text-[#dcd4c1] mb-2">
                    <MapPin size={12} className="mr-1" /> {prop.loc}
                 </p>
                 <h4 className="text-lg font-heading text-white mb-4 line-clamp-1 group-hover:text-[#818263] transition-colors">{prop.title}</h4>
                 <div className="text-2xl font-light text-white mb-6">{prop.price}</div>
                 
                 <div className="grid grid-cols-3 gap-2 mt-auto pt-4 border-t border-white/5 text-[10px] font-bold uppercase tracking-widest text-[#a39c89]">
                    <div className="flex items-center gap-1.5"><Bed size={12} /> {prop.beds} Beds</div>
                    <div className="flex items-center gap-1.5"><Bath size={12} /> {prop.baths} Baths</div>
                    <div className="flex items-center gap-1.5"><Square size={12} /> {prop.area}</div>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
