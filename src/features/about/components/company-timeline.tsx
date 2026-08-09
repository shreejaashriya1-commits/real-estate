"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: "2012", title: "Company Founded", description: "Established as an exclusive boutique brokerage for ultra-high-net-worth individuals." },
  { year: "2015", title: "Expanded Internationally", description: "Opened key outposts in London and Paris to service international luxury demand." },
  { year: "2018", title: "Entered Dubai Market", description: "Captured the growing demand for new luxury developments and branded residences." },
  { year: "2020", title: "Crossed $1B Sales", description: "Achieved record-breaking annual volume amidst a global shift in wealth management." },
  { year: "2023", title: "Luxury Portfolio Expansion", description: "Launched our Private Islands and Commercial Luxury divisions." },
  { year: "2025", title: "$12.8B Global Transactions", description: "Solidified position as the definitive leader in global luxury real estate." },
];

export function CompanyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      // Timeline line growth
      gsap.fromTo(lineRef.current, 
        { height: "0%" },
        { height: "100%", duration: 2, ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1,
          }
        }
      );

      // Milestone items reveal
      gsap.utils.toArray('.milestone').forEach((milestone: any, i) => {
        gsap.fromTo(milestone, 
          { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: {
              trigger: milestone,
              start: "top 80%",
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#818263] mb-4">Our Heritage</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Company Timeline</h3>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/10 transform md:-translate-x-1/2">
             <div ref={lineRef} className="w-full bg-[#818263] origin-top" />
          </div>

          <div className="space-y-16">
            {milestones.map((milestone, idx) => (
              <div key={idx} className={`milestone relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                 <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-[#0a0a0a] border-2 border-[#818263] transform -translate-x-1/2 mt-1 z-10 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#dcd4c1]" />
                 </div>
                 
                 <div className="ml-16 md:ml-0 md:w-1/2 px-8">
                    <div className={`flex flex-col ${idx % 2 === 0 ? 'md:items-start' : 'md:items-end md:text-right'}`}>
                       <span className="text-[#818263] font-heading text-xl font-bold mb-2 flex items-center gap-2">
                         <Clock size={16} /> {milestone.year}
                       </span>
                       <h4 className="text-2xl font-heading text-white mb-3">{milestone.title}</h4>
                       <p className="text-[#a39c89] leading-relaxed">{milestone.description}</p>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
