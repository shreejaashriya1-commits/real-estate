"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const activeListings = [
  { id: 1, title: "The Royal Penthouse", price: "$45,000,000", loc: "Mayfair, London", views: "12.4K", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" },
  { id: 2, title: "Oceanfront Estate", price: "$32,500,000", loc: "Malibu, CA", views: "8.2K", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80" },
  { id: 3, title: "Alpine Chalet", price: "$18,000,000", loc: "Gstaad, Switzerland", views: "5.1K", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80" },
];

export function SellerListings() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(".listing-card", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, scrollTrigger: { trigger: containerRef.current, start: "top 95%" } }
    );
  }, []);

  return (
    <section ref={containerRef} id="listings" className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Portfolio</h2>
          <h3 className="text-4xl font-heading text-white">Active Premium Listings</h3>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
           {activeListings.map((prop, idx) => (
             <div key={prop.id} className={`listing-card relative w-full overflow-hidden rounded-3xl border border-white/5 break-inside-avoid ${idx === 1 ? 'h-[500px]' : 'h-[400px]'}`}>
                <LuxuryImage fallbackType="property" src={prop.img} alt={prop.title} fill className="object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                <div className="absolute top-6 right-6 bg-[#dcd4c1] text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                   Active
                </div>

                <div className="absolute inset-x-0 bottom-0 p-8">
                   <p className="flex items-center text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1] mb-2">
                      <MapPin size={12} className="mr-1.5" /> {prop.loc}
                   </p>
                   <h4 className="text-2xl font-heading text-white mb-2">{prop.title}</h4>
                   <div className="flex justify-between items-end border-t border-white/20 pt-4 mt-4">
                      <p className="text-xl text-white">{prop.price}</p>
                      <p className="text-xs font-bold text-[#818263]">{prop.views} Views</p>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
