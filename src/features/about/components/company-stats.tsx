"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Globe2, Users, Building2, TrendingUp, HeartHandshake, Briefcase } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { label: "Properties Sold", value: 12.8, prefix: "$", suffix: "B+", icon: Building2 },
  { label: "Global Transactions", value: 18500, suffix: "+", icon: Briefcase },
  { label: "Luxury Clients", value: 7200, suffix: "+", icon: Users },
  { label: "Countries Served", value: 62, suffix: "+", icon: Globe2 },
  { label: "Average Deal Size", value: 4.7, prefix: "$", suffix: "M", icon: TrendingUp },
  { label: "Client Satisfaction", value: 98.7, suffix: "%", icon: HeartHandshake, isFloat: true },
];

export function CompanyStats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const countersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const ctx = gsap.context(() => {
      // Reveal animation for cards
      gsap.fromTo(".stat-card", 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );

      // Counter animation
      countersRef.current.forEach((counter, i) => {
        if (!counter) return;
        const targetValue = stats[i].value;
        const isFloat = stats[i].isFloat;
        
        gsap.to(counter, {
          innerHTML: targetValue,
          duration: 2,
          ease: "power2.out",
          snap: isFloat ? { innerHTML: 0.1 } : { innerHTML: 1 },
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
          onUpdate: function() {
            counter.innerHTML = isFloat 
              ? Number(this.targets()[0].innerHTML).toFixed(1)
              : Math.floor(Number(this.targets()[0].innerHTML)).toLocaleString();
          }
        });
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,180,140,0.05)_0%,transparent_70%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8 hover:bg-white/10 hover:border-[#818263]/50 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
                <stat.icon size={64} className="text-[#dcd4c1]" />
              </div>
              <div className="relative z-10">
                <h3 className="text-[#a39c89] text-sm uppercase tracking-widest font-semibold mb-4">{stat.label}</h3>
                <div className="flex items-baseline gap-1 text-white group-hover:text-[#dcd4c1] transition-colors">
                  {stat.prefix && <span className="text-3xl lg:text-4xl font-light">{stat.prefix}</span>}
                  <span 
                    ref={el => { countersRef.current[idx] = el }} 
                    className="text-5xl lg:text-6xl font-heading font-medium tracking-tight"
                  >
                    0
                  </span>
                  {stat.suffix && <span className="text-3xl lg:text-4xl font-light">{stat.suffix}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
