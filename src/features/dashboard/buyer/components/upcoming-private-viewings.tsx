"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { CalendarClock, MapPin, UserCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const viewings = [
  { 
    id: 1, 
    prop: "The Sapphire Estate", 
    loc: "Beverly Hills",
    date: "OCT 14, 2026", 
    time: "2:00 PM PST",
    agent: "Sophia Sterling",
    status: "CONFIRMED",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80"
  },
  { 
    id: 2, 
    prop: "Oceanfront Horizon", 
    loc: "Malibu",
    date: "OCT 18, 2026", 
    time: "11:30 AM PST",
    agent: "Marcus Thorne",
    status: "PENDING",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80"
  }
];

export function UpcomingPrivateViewings() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".timeline-item", 
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, stagger: 0.3, ease: "power3.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="viewings" className="py-16 bg-[#050505] border-t border-white/5">
      <div className="max-w-[1000px] mx-auto px-4 md:px-12">
        <div className="text-center mb-20">
          <CalendarClock size={32} className="mx-auto text-[#818263] mb-6" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Itinerary</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Private Viewings</h3>
        </div>

        <div className="relative border-l border-[#818263]/30 ml-4 md:ml-8 space-y-16 pb-8">
           {viewings.map((viewing) => (
             <div key={viewing.id} className="timeline-item relative pl-8 md:pl-16">
                {/* Timeline Dot */}
                <div className={`absolute top-0 left-[-9px] w-4 h-4 rounded-full border-4 border-[#050505] ${viewing.status === 'CONFIRMED' ? 'bg-[#dcd4c1]' : 'bg-[#818263]'}`} />
                
                <div className="flex flex-col md:flex-row gap-8 bg-[#111111] p-6 rounded-3xl border border-white/5 hover:border-[#818263]/40 transition-colors">
                   {/* Date Column */}
                   <div className="md:w-1/4 shrink-0">
                      <p className="text-xs font-bold uppercase tracking-widest text-[#818263] mb-1">{viewing.date}</p>
                      <p className="text-2xl font-heading text-white mb-4">{viewing.time}</p>
                      <span className={`inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${viewing.status === 'CONFIRMED' ? 'bg-green-900/30 text-green-400 border border-green-500/20' : 'bg-[#818263]/20 text-[#dcd4c1] border border-[#818263]/30'}`}>
                         {viewing.status}
                      </span>
                   </div>
                   
                   {/* Details Column */}
                   <div className="md:w-2/4">
                      <h4 className="text-2xl font-heading text-white mb-2">{viewing.prop}</h4>
                      <p className="flex items-center text-xs font-bold uppercase tracking-widest text-[#a39c89] mb-6">
                         <MapPin size={12} className="mr-1.5" /> {viewing.loc}
                      </p>
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-[#2c2a24] border border-[#dcd4c1]/20 flex items-center justify-center text-white">
                            <UserCircle size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6b6658]">Advisor</p>
                            <p className="text-sm font-medium text-white">{viewing.agent}</p>
                         </div>
                      </div>
                   </div>

                   {/* Image Column */}
                   <div className="md:w-1/4 relative h-32 md:h-auto rounded-xl overflow-hidden shrink-0">
                      <LuxuryImage fallbackType="property" src={viewing.img} alt={viewing.prop} fill className="object-cover opacity-80" />
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
