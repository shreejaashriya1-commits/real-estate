"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { Settings, Eye } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const managedListings = [
  { id: 1, title: "The Royal Penthouse", status: "Active", views: "12.4K", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" },
  { id: 2, title: "Oceanfront Estate", status: "Under Offer", views: "8.2K", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80" },
  { id: 3, title: "Alpine Chalet", status: "Off-Market", views: "5.1K", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80" },
  { id: 4, title: "Villa Firenze", status: "Active", views: "4.8K", img: "https://images.unsplash.com/photo-1613490908592-1268b8e0a296?auto=format&fit=crop&q=80" },
];

export function AgentManagement() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(".mgmt-card", 
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, scrollTrigger: { trigger: containerRef.current, start: "top 95%" } }
    );
  }, []);

  return (
    <section ref={containerRef} id="listings" className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="mb-12">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Portfolio</h2>
          <h3 className="text-4xl font-heading text-white">Active Management</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
           {managedListings.map((prop, idx) => (
             <div key={prop.id} className="mgmt-card group relative w-full h-[450px] overflow-hidden rounded-3xl border border-white/5 cursor-pointer">
                <LuxuryImage fallbackType="property" src={prop.img} alt={prop.title} fill className="object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                   <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      prop.status === 'Active' ? 'bg-[#818263] text-white' :
                      prop.status === 'Under Offer' ? 'bg-yellow-600 text-white' :
                      'bg-[#111111] text-white border border-white/20'
                   }`}>
                      {prop.status}
                   </div>
                   <button className="bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-colors">
                      <Settings size={14} />
                   </button>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end transform transition-transform duration-500">
                   <h4 className="text-xl font-heading text-white mb-2">{prop.title}</h4>
                   <p className="flex items-center text-xs font-bold uppercase tracking-widest text-[#a39c89]">
                      <Eye size={12} className="mr-1.5" /> {prop.views} Views
                   </p>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
