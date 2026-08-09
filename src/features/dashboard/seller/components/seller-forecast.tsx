"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calculator, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function SellerForecast() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(".forecast-card", 
      { scale: 0.95, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, stagger: 0.2, scrollTrigger: { trigger: containerRef.current, start: "top 95%" } }
    );
  }, []);

  return (
    <section ref={containerRef} id="market" className="py-16 bg-[#111111] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Intelligence</h2>
            <h3 className="text-4xl font-heading text-white">Revenue Forecasting</h3>
          </div>
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-[#dcd4c1] transition-colors pb-2 border-b border-transparent hover:border-[#dcd4c1]">
             Download Report <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
           <div className="forecast-card bg-[#0a0a0a] border border-[#dcd4c1]/10 p-10 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#818263]/10 blur-[50px] rounded-full" />
              <Calculator size={24} className="text-[#818263] mb-6" />
              <p className="text-sm text-[#a39c89] mb-2">Estimated Net Revenue</p>
              <h4 className="text-5xl font-heading text-white mb-8">$134,250,000</h4>
              
              <div className="space-y-4">
                 <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#6b6658]">Gross Value</span>
                    <span className="text-sm font-medium text-white">$142,500,000</span>
                 </div>
                 <div className="flex justify-between items-center border-b border-white/5 pb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#6b6658]">Avg. Market Time</span>
                    <span className="text-sm font-medium text-white">45 Days</span>
                 </div>
              </div>
           </div>

           <div className="forecast-card bg-[#0a0a0a] border border-[#dcd4c1]/10 p-10 rounded-3xl">
              <h4 className="text-xl font-heading text-white mb-6">Closing Timeline Prediction</h4>
              
              <div className="space-y-6">
                 {[
                   { prop: "The Royal Penthouse", prob: "85%", date: "Nov 2026", color: "bg-green-500" },
                   { prop: "Oceanfront Estate", prob: "60%", date: "Jan 2027", color: "bg-yellow-500" },
                   { prop: "Alpine Chalet", prob: "45%", date: "Mar 2027", color: "bg-orange-500" }
                 ].map((item, idx) => (
                    <div key={idx}>
                       <div className="flex justify-between text-sm mb-2">
                          <span className="text-white">{item.prop}</span>
                          <span className="text-[#818263] font-bold">{item.date}</span>
                       </div>
                       <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden flex items-center relative">
                          <div className={`h-full ${item.color}`} style={{ width: item.prob }} />
                          <span className="absolute right-0 text-[10px] text-white pr-2">{item.prob} Probability</span>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
