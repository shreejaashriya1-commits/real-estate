"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageSquare, Calendar } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const pipeline = [
  { name: "Alexander Sterling", status: "Closing", property: "The Royal Penthouse", value: "$45M", urgency: "High" },
  { name: "Eleanor Vance", status: "Negotiation", property: "Oceanfront Estate", value: "$32.5M", urgency: "Medium" },
  { name: "Marcus Thorne", status: "Viewing", property: "Alpine Chalet", value: "$18M", urgency: "Low" },
];

export function AgentPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    gsap.fromTo(".pipeline-card", 
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, stagger: 0.15, scrollTrigger: { trigger: containerRef.current, start: "top 95%" } }
    );
  }, []);

  return (
    <section ref={containerRef} id="pipeline" className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Relations</h2>
            <h3 className="text-4xl font-heading text-white">Client Pipeline</h3>
          </div>
        </div>

        <div className="bg-[#111111] border border-white/5 rounded-3xl overflow-hidden">
           <div className="grid grid-cols-5 text-[10px] font-bold uppercase tracking-widest text-[#818263] p-6 border-b border-white/10 bg-[#050505]">
              <div className="col-span-2">Client / Target Property</div>
              <div>Status</div>
              <div>Deal Value</div>
              <div className="text-right">Actions</div>
           </div>
           
           <div className="divide-y divide-white/5">
              {pipeline.map((client, idx) => (
                <div key={idx} className="pipeline-card grid grid-cols-5 items-center p-6 hover:bg-[#2c2a24]/30 transition-colors">
                   <div className="col-span-2">
                      <p className="text-sm font-bold text-white mb-1">{client.name}</p>
                      <p className="text-xs text-[#a39c89]">{client.property}</p>
                   </div>
                   <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                         client.status === 'Closing' ? 'bg-green-900/30 text-green-400 border border-green-500/20' :
                         client.status === 'Negotiation' ? 'bg-yellow-900/30 text-yellow-400 border border-yellow-500/20' :
                         'bg-[#818263]/20 text-[#dcd4c1] border border-[#818263]/30'
                      }`}>
                         {client.status}
                      </span>
                   </div>
                   <div>
                      <p className="text-sm font-medium text-white">{client.value}</p>
                   </div>
                   <div className="text-right flex justify-end gap-3">
                      <button className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors border border-white/10 text-white">
                         <MessageSquare size={14} />
                      </button>
                      <button className="p-2 bg-white/5 rounded-full hover:bg-white/20 transition-colors border border-white/10 text-white">
                         <Calendar size={14} />
                      </button>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
}
