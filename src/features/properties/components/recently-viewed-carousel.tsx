"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { CompactProperty } from "./recently-viewed-tracker";
import { routes } from "@/config/routes";

export function RecentlyViewedCarousel() {
   const [recent, setRecent] = useState<CompactProperty[]>([]);
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
      setMounted(true);
      const load = () => {
         try {
             const raw = localStorage.getItem("haven_recent");
             if (raw) setRecent(JSON.parse(raw));
         } catch(e) {}
      };
      load();
      window.addEventListener("haven-recent-update", load);
      return () => window.removeEventListener("haven-recent-update", load);
   }, []);

   if (!mounted || recent.length === 0) return null;

   const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

   return (
       <div className="mt-32 pt-16 border-t border-[#dcd4c1] max-w-7xl mx-auto px-4 md:px-8">
           <div className="flex justify-between items-end mb-10">
               <div>
                  <h2 className="text-3xl font-heading font-semibold text-[#2c2a24] flex items-center gap-3">
                     <Clock className="text-[#818263]" /> Recently Viewed
                  </h2>
                  <p className="text-[#6b6658] mt-2 font-medium">Continue where you left off. Revisit your personalized curation.</p>
               </div>
               {recent.length > 4 && (
                   <div className="text-xs uppercase tracking-widest font-bold text-[#818263]">Displaying The Latest {Math.min(recent.length, 4)} Properties</div>
               )}
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               {recent.slice(0, 4).map((prop) => (
                   <Link key={prop.slug} href={`${routes.properties}/${prop.slug}`} className="group relative block rounded-2xl overflow-hidden shadow-lg h-80">
                       <Image src={prop.image} alt={prop.title} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition duration-700" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition" />
                       <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end">
                          <p className="text-[10px] font-bold tracking-widest uppercase text-white/70 mb-1">{prop.city}, {prop.state}</p>
                          <h3 className="text-lg font-heading font-medium text-white line-clamp-1 mb-2">{prop.title}</h3>
                          <div className="flex items-end justify-between border-t border-white/20 pt-3">
                              <span className="text-xl font-bold text-[#f6ead4]">{formatter.format(prop.price)}</span>
                              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md group-hover:bg-[#818263] transition"><ArrowRight size={14} className="text-white" /></div>
                          </div>
                       </div>
                   </Link>
               ))}
           </div>
       </div>
   )
}
