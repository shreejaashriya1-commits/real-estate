"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { TrendingUp, Building2, Eye } from "lucide-react";

export function SellerHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-reveal", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[600px] flex items-center pt-16 overflow-hidden">
       <div className="absolute inset-0 z-0">
          <LuxuryImage fallbackType="property" 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80" 
            alt="Estate Background" 
            fill 
            className="object-cover opacity-40 mix-blend-luminosity scale-105 animate-[slow-pan_30s_ease-in-out_infinite_alternate]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent" />
       </div>

       <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 md:px-12">
          <div className="hero-reveal inline-flex items-center gap-2 border border-[#dcd4c1]/30 bg-[#2c2a24]/80 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1] mb-6 backdrop-blur-md">
             Estate Owner Portal
          </div>
          
          <h1 className="hero-reveal text-5xl md:text-7xl font-heading text-white mb-8 max-w-3xl">
             Maximize Your Global Exposure.
          </h1>
          
          <div className="flex gap-6 md:gap-12 flex-wrap">
             <div className="hero-reveal bg-[#111111]/80 backdrop-blur-md border border-white/10 p-6 rounded-2xl min-w-[200px]">
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#818263] mb-2"><Building2 size={14} /> Total Portfolio Value</p>
                <p className="text-3xl font-heading text-white">$142,500,000</p>
             </div>
             <div className="hero-reveal bg-[#111111]/80 backdrop-blur-md border border-white/10 p-6 rounded-2xl min-w-[200px]">
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#818263] mb-2"><Eye size={14} /> 30-Day Global Views</p>
                <p className="text-3xl font-heading text-white">48,291</p>
             </div>
             <div className="hero-reveal bg-[#111111]/80 backdrop-blur-md border border-white/10 p-6 rounded-2xl min-w-[200px]">
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#818263] mb-2"><TrendingUp size={14} /> Qualified Leads</p>
                <p className="text-3xl font-heading text-white">12</p>
             </div>
          </div>
       </div>
    </section>
  );
}
