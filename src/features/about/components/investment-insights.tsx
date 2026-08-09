"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const insights = [
  { label: "Average ROI", value: "12.8%", progress: 75, trend: "Growing" },
  { label: "Rental Yield", value: "8.4%", progress: 60, trend: "Strong" },
  { label: "Luxury Appreciation", value: "15.2%", progress: 85, trend: "Premium" },
  { label: "Market Confidence", value: "94%", progress: 94, trend: "High" },
];

export function InvestmentInsights() {
  const containerRef = useRef<HTMLDivElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".insight-card", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 85%" }
        }
      );

      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        const width = insights[i].progress;
        gsap.fromTo(bar, 
          { width: "0%" },
          { width: `${width}%`, duration: 1.5, ease: "power3.out", delay: 0.2 + i * 0.1,
            scrollTrigger: { trigger: containerRef.current, start: "top 85%" }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#818263] mb-4">Financial Metrics</h2>
            <h3 className="text-4xl md:text-5xl font-heading text-white">Investment Intelligence</h3>
          </div>
          <p className="text-[#a39c89] max-w-sm md:text-right leading-relaxed">
            Data-driven insights ensuring portfolio appreciation and yielding unparalleled returns for our clientele.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {insights.map((insight, idx) => (
            <div key={idx} className="insight-card bg-[#1a1a1a] rounded-3xl p-8 border border-white/5 hover:border-[#818263]/30 transition-colors group">
               <div className="flex justify-between items-start mb-8">
                  <div>
                    <h4 className="text-xl font-heading text-white mb-2">{insight.label}</h4>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#818263] bg-[#818263]/10 px-3 py-1 rounded-full">
                       <TrendingUp size={14} /> {insight.trend}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#dcd4c1]">
                     <span className="text-4xl font-light">{insight.value}</span>
                     <ArrowUpRight size={24} className="opacity-50 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
               </div>
               
               <div className="w-full bg-black/50 rounded-full h-2 overflow-hidden">
                  <div 
                     ref={el => { barsRef.current[idx] = el }}
                     className="bg-gradient-to-r from-[#818263] to-[#dcd4c1] h-full rounded-full w-0"
                  />
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
