"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { MapPin, Bed, Bath, Square, ArrowRight, TrendingUp } from "lucide-react";
import { routes } from "@/config/routes";
import { LuxuryImage } from "@/components/ui/luxury-image";

gsap.registerPlugin(ScrollTrigger);

export function CuratedForYou({ properties }: { properties: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(".curated-header", 
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, scrollTrigger: { trigger: containerRef.current, start: "top 95%" } }
    );
  }, [properties]);

  if (!properties || properties.length === 0) return null;

  return (
    <section ref={containerRef} className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 mb-12 curated-header">
         <div className="flex justify-between items-end">
            <div>
               <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Algorithm Matched</h2>
               <h3 className="text-4xl md:text-5xl font-heading text-white">Curated For You</h3>
            </div>
            <Link href={routes.properties} className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-[#dcd4c1] transition-colors pb-2 border-b border-transparent hover:border-[#dcd4c1]">
               View All Matches <ArrowRight size={14} />
            </Link>
         </div>
      </div>

      <div className="w-full">
         <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-12 px-4 md:px-12 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {properties.map((prop, idx) => (
               <Link href={`${routes.properties}/${prop.slug}`} key={prop.id} className="group relative w-[400px] md:w-[500px] shrink-0 h-[600px] rounded-3xl overflow-hidden block snap-center">
                  <LuxuryImage 
                     src={prop.img} 
                     alt={prop.title} 
                     fill 
                     className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" 
                     fallbackType="property"
                     fallbackSeed={prop.id}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  
                  {/* Premium Badge */}
                  <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 flex items-center gap-2 text-white">
                     <TrendingUp size={14} className="text-green-400" />
                     <span className="text-[10px] font-bold uppercase tracking-widest">High ROI Match</span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end">
                     <p className="flex items-center text-xs font-bold uppercase tracking-widest text-[#dcd4c1] mb-3">
                        <MapPin size={12} className="mr-1.5" /> {prop.loc}
                     </p>
                     <h4 className="text-3xl font-heading text-white mb-4 line-clamp-1">{prop.title}</h4>
                     <div className="text-2xl font-light text-white mb-6">{prop.price}</div>
                     
                     <div className="flex gap-6 pt-6 border-t border-white/20 text-xs font-bold uppercase tracking-widest text-[#a39c89] group-hover:text-white transition-colors">
                        <span className="flex items-center gap-2"><Bed size={14} /> {prop.beds}</span>
                        <span className="flex items-center gap-2"><Bath size={14} /> {prop.baths}</span>
                        <span className="flex items-center gap-2"><Square size={14} /> {prop.area}</span>
                     </div>
                  </div>
               </Link>
            ))}
         </div>
      </div>
    </section>
  );
}
