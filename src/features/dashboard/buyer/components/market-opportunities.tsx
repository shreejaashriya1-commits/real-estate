"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingDown, Flame, Zap } from "lucide-react";
import { LuxuryImage } from "@/components/ui/luxury-image";

gsap.registerPlugin(ScrollTrigger);

const opportunities = [
  {
    id: 1,
    title: "The Sapphire Estate",
    location: "Beverly Hills, CA",
    originalPrice: "$24,500,000",
    currentPrice: "$21,900,000",
    savings: "10.6%",
    badge: "PRICE DROP",
    icon: TrendingDown,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    title: "Oceanfront Horizon",
    location: "Malibu, CA",
    originalPrice: "$18,000,000",
    currentPrice: "$16,500,000",
    savings: "8.3%",
    badge: "HOT DEAL",
    icon: Flame,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80"
  }
];

export function MarketOpportunities() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".opp-card", 
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-20 border-b border-white/5 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
           <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-2">Strategic Acquisitions</h2>
           <h3 className="text-3xl font-heading text-white flex items-center gap-3">
             Market Opportunities <Zap className="text-[#818263]" size={24} />
           </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
           {opportunities.map((opp) => (
             <div key={opp.id} className="opp-card flex flex-col sm:flex-row bg-[#111111] rounded-3xl overflow-hidden border border-white/5 hover:border-[#818263]/40 transition-all group">
                <div className="relative w-full sm:w-2/5 h-48 sm:h-auto">
                   <LuxuryImage fallbackType="property" src={opp.image} alt={opp.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute top-4 left-4 bg-red-900/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5">
                      <opp.icon size={12} /> {opp.badge}
                   </div>
                </div>
                <div className="p-6 sm:w-3/5 flex flex-col justify-center">
                   <p className="text-xs font-bold uppercase tracking-widest text-[#818263] mb-1">{opp.location}</p>
                   <h4 className="text-xl font-heading text-white mb-4">{opp.title}</h4>
                   
                   <div className="space-y-1 mb-6">
                      <div className="flex justify-between text-sm">
                         <span className="text-[#a39c89]">Original Price</span>
                         <span className="text-[#6b6658] line-through">{opp.originalPrice}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold">
                         <span className="text-[#a39c89]">Current Offer</span>
                         <span className="text-[#dcd4c1] text-lg">{opp.currentPrice}</span>
                      </div>
                   </div>
                   
                   <div className="mt-auto bg-green-900/20 border border-green-500/20 text-green-400 text-xs font-bold uppercase tracking-widest py-2 text-center rounded-lg">
                      Save {opp.savings}
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
