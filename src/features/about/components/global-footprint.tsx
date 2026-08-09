"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const regions = [
  { name: "North America", listings: "1,850", volume: "$5.2B", clients: "2,400" },
  { name: "Europe", listings: "1,240", volume: "$3.4B", clients: "1,900" },
  { name: "Middle East", listings: "920", volume: "$4.1B", clients: "1,350" },
  { name: "Asia Pacific", listings: "1,100", volume: "$2.9B", clients: "1,550" },
];

export function GlobalFootprint() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".region-card", 
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.2)",
          scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#0a0a0a] border-y border-white/5 relative">
      <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-luminosity pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#818263] mb-4">International Presence</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Global Footprint</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map((region, idx) => (
            <div key={idx} className="region-card bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/5 transition-colors">
               <div className="flex items-center gap-3 mb-8">
                  <div className="bg-[#818263]/20 p-2 rounded-full">
                     <MapPin size={20} className="text-[#dcd4c1]" />
                  </div>
                  <h4 className="text-xl font-heading text-white">{region.name}</h4>
               </div>
               
               <div className="space-y-6">
                  <div>
                     <p className="text-xs uppercase tracking-widest text-[#a39c89] mb-1">Listings</p>
                     <p className="text-2xl font-light text-white">{region.listings}</p>
                  </div>
                  <div>
                     <p className="text-xs uppercase tracking-widest text-[#a39c89] mb-1">Sales Volume</p>
                     <p className="text-2xl font-light text-[#dcd4c1]">{region.volume}</p>
                  </div>
                  <div>
                     <p className="text-xs uppercase tracking-widest text-[#a39c89] mb-1">Luxury Clients</p>
                     <p className="text-2xl font-light text-white">{region.clients}</p>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
