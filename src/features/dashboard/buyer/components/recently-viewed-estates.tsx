"use client";

import { useRef, useEffect } from "react";
import { LuxuryImage } from "@/components/ui/luxury-image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PlayCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const recentlyViewed = [
  { id: 1, title: "Villa d'Este", loc: "Lake Como", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" },
  { id: 2, title: "The Sky Penthouse", loc: "New York", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" },
  { id: 3, title: "Modernist Masterpiece", loc: "Los Angeles", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80" },
  { id: 4, title: "Chateau Lumiere", loc: "Provence", img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80" },
];

export function RecentlyViewedEstates() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".recent-card", 
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-16 bg-[#111111] overflow-hidden">
      <div className="pl-4 md:pl-12 lg:pl-24 mb-12">
        <h2 className="text-3xl font-heading text-white mb-2">Continue Exploring</h2>
        <p className="text-sm text-[#a39c89]">Your recently viewed estates.</p>
      </div>

      {/* Netflix Style Horizontal Scroll - CSS Based for simplicity on mobile, GSAP could be used for desktop */}
      <div className="flex gap-4 overflow-x-auto pb-8 pl-4 md:pl-12 lg:pl-24 pr-12 snap-x snap-mandatory hide-scrollbar">
         {recentlyViewed.map((prop) => (
           <div key={prop.id} className="recent-card relative w-[300px] md:w-[400px] h-[220px] rounded-xl overflow-hidden shrink-0 snap-start group cursor-pointer border border-white/5 hover:border-white/20 transition-all">
              <LuxuryImage fallbackType="property" src={prop.img} alt={prop.title} fill className="object-cover opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                 <PlayCircle size={48} className="text-white/80" />
              </div>

              <div className="absolute bottom-0 left-0 p-6">
                 <p className="text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1] mb-1">{prop.loc}</p>
                 <h4 className="text-xl font-heading text-white">{prop.title}</h4>
              </div>
           </div>
         ))}
      </div>
    </section>
  );
}
