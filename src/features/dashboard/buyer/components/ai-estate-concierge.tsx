"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, ArrowRight, Home, Building2, Map } from "lucide-react";
import { LuxuryImage } from "@/components/ui/luxury-image";

gsap.registerPlugin(ScrollTrigger);

export function AIEstateConcierge() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".ai-element", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="concierge" className="py-16 bg-[#050505] relative overflow-hidden border-y border-[#818263]/20">
      {/* Premium Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#dcd4c1]/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
           
           <div className="order-2 lg:order-1 relative h-[600px] rounded-[3rem] overflow-hidden border border-white/10 ai-element">
              <LuxuryImage fallbackType="property" src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80" alt="Concierge Architecture" fill className="object-cover opacity-80 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent" />
              
              {/* Glass UI Overlays */}
              <div className="absolute bottom-12 left-12 right-12 bg-black/60 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
                 <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-[#818263]/20 flex items-center justify-center">
                       <Sparkles size={16} className="text-[#dcd4c1]" />
                    </div>
                    <div>
                       <p className="text-[10px] font-bold uppercase tracking-widest text-[#818263]">AI Analysis Complete</p>
                       <p className="text-sm font-medium text-white">Portfolio Optimization Ready</p>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-gradient-to-r from-[#818263] to-[#dcd4c1] w-3/4" />
                    </div>
                    <p className="text-xs text-[#a39c89]">Aligning with Dubai market trends...</p>
                 </div>
              </div>
           </div>

           <div className="order-1 lg:order-2">
              <div className="ai-element inline-flex items-center gap-2 border border-[#818263]/30 bg-[#818263]/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#dcd4c1] mb-6">
                 <Sparkles size={14} /> Haven Intelligence
              </div>
              <h3 className="ai-element text-5xl md:text-6xl font-heading text-white mb-6">Your Personal Estate AI</h3>
              <p className="ai-element text-lg text-[#a39c89] leading-relaxed mb-10">
                 Our proprietary intelligence engine analyzes global market conditions, your saved portfolio, and investment goals to deliver bespoke acquisition targets.
              </p>
              
              <div className="space-y-6 mb-12">
                 {[
                   { icon: Home, title: "Algorithmic Matching", desc: "Properties selected based on your architectural preferences." },
                   { icon: Building2, title: "Investment Scoring", desc: "Predictive modeling for short and long-term yield." },
                   { icon: Map, title: "Market Timing", desc: "Data-driven insights on when and where to acquire." }
                 ].map((item, idx) => (
                    <div key={idx} className="ai-element flex items-start gap-4">
                       <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 bg-[#111111]">
                          <item.icon size={20} className="text-[#818263]" />
                       </div>
                       <div>
                          <h4 className="text-white font-bold mb-1">{item.title}</h4>
                          <p className="text-sm text-[#a39c89]">{item.desc}</p>
                       </div>
                    </div>
                 ))}
              </div>

              <button className="ai-element flex items-center gap-2 bg-[#dcd4c1] text-black font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full hover:bg-white transition-colors">
                 Generate Investment Report <ArrowRight size={16} />
              </button>
           </div>
        </div>
      </div>
    </section>
  );
}
