"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crown, Zap, Anchor, LineChart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const insights = [
  { title: "Top Performing Market", value: "Dubai", description: "Led global transaction volume in 2024.", icon: Crown },
  { title: "Fastest Growth", value: "Monaco", description: "35% YOY increase in ultra-prime requests.", icon: Zap },
  { title: "Highest ROI", value: "London", description: "Consistent double-digit rental yields in Mayfair.", icon: LineChart },
  { title: "Most Sought Asset", value: "Waterfront Villas", description: "Premium demand outstripping supply globally.", icon: Anchor },
];

export function MarketInsights() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".insight-panel", 
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.7, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 75%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#818263] mb-4">Strategic Overview</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Market Insights</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {insights.map((insight, idx) => (
            <div key={idx} className="insight-panel group flex items-start gap-6 p-8 rounded-3xl bg-[#1a1a1a] border border-white/5 hover:bg-white/5 transition-colors">
               <div className="bg-black p-4 rounded-2xl border border-white/10 group-hover:border-[#818263]/50 transition-colors shrink-0">
                  <insight.icon size={32} className="text-[#dcd4c1]" />
               </div>
               <div>
                  <p className="text-xs uppercase tracking-widest text-[#818263] mb-2">{insight.title}</p>
                  <h4 className="text-3xl font-heading text-white mb-3">{insight.value}</h4>
                  <p className="text-[#a39c89] leading-relaxed">{insight.description}</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
