"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { Lock, ArrowRight, TrendingUp, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const offMarket = [
  { id: 1, title: "The Royal Penthouse", loc: "Mayfair, London", price: "Price Upon Request", growth: "+14.2% YoY", score: "98/100", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" },
  { id: 2, title: "Private Island Retreat", loc: "Maldives", price: "$45,000,000", growth: "+9.5% YoY", score: "92/100", img: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80" },
];

export function OffMarketCollection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".off-market-card", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.3, ease: "power3.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-16 bg-[#050505] relative overflow-hidden border-y border-[#818263]/20">
      {/* Editorial Background Lighting */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#818263]/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
           <Lock size={24} className="text-[#818263] mb-4" />
           <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Exclusive Access</h2>
           <h3 className="text-4xl md:text-5xl font-heading text-white">Off-Market Collection</h3>
           <p className="text-[#a39c89] mt-4 max-w-2xl">Discreet listings unavailable to the public, curated specifically for your investment profile.</p>
        </div>

        <div className="space-y-12">
           {offMarket.map((prop, idx) => (
              <div key={prop.id} className={`off-market-card flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 lg:gap-16 items-center`}>
                 <div className="w-full md:w-3/5 h-[500px] relative rounded-3xl overflow-hidden group">
                    <LuxuryImage fallbackType="property" src={prop.img} alt={prop.title} fill className="object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000 mix-blend-luminosity" />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
                 </div>
                 
                 <div className="w-full md:w-2/5 space-y-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#dcd4c1]">{prop.loc}</p>
                    <h4 className="text-4xl font-heading text-white">{prop.title}</h4>
                    <p className="text-xl text-[#818263]">{prop.price}</p>
                    
                    <div className="grid grid-cols-2 gap-4 py-8 border-y border-white/10">
                       <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#a39c89] flex items-center gap-1.5 mb-2"><ShieldCheck size={12} /> Investment Score</p>
                          <p className="text-2xl text-white font-heading">{prop.score}</p>
                       </div>
                       <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#a39c89] flex items-center gap-1.5 mb-2"><TrendingUp size={12} /> Market Growth</p>
                          <p className="text-2xl text-white font-heading">{prop.growth}</p>
                       </div>
                    </div>
                    
                    <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white hover:text-[#818263] transition-colors mt-4">
                       Request Full Dossier <ArrowRight size={14} />
                    </button>
                 </div>
              </div>
           ))}
        </div>
      </div>
    </section>
  );
}
