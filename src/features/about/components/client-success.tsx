"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote, RefreshCcw, Share2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const metrics = [
  { label: "Client Rating", value: "4.9/5", icon: Star },
  { label: "Repeat Clients", value: "98%", icon: RefreshCcw },
  { label: "Referral Business", value: "92%", icon: Share2 },
];

const testimonials = [
  { quote: "Their discretion and access to off-market properties is unmatched. They secured a villa in Monaco that wasn't even listed.", client: "Tech Executive", location: "Monaco" },
  { quote: "The level of market intelligence provided during our portfolio expansion into Dubai gave us absolute confidence.", client: "Private Equity Partner", location: "Dubai" },
  { quote: "Seamless, professional, and extraordinarily well-connected. Haven Estate is the gold standard for luxury acquisitions.", client: "International Investor", location: "London" }
];

export function ClientSuccess() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".metric-card", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 80%" }
        }
      );
      gsap.fromTo(".testimonial-card", 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out", delay: 0.3,
          scrollTrigger: { trigger: containerRef.current, start: "top 70%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-[#111111] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#818263] mb-4">Trust & Discretion</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Client Success</h3>
        </div>
        
        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
           {metrics.map((metric, idx) => (
             <div key={idx} className="metric-card bg-[#1a1a1a] rounded-2xl p-8 border border-white/5 text-center flex flex-col items-center justify-center">
                <div className="bg-[#818263]/10 p-4 rounded-full mb-6">
                   <metric.icon size={32} className="text-[#dcd4c1]" />
                </div>
                <div className="text-4xl font-heading text-white mb-2">{metric.value}</div>
                <div className="text-xs uppercase tracking-widest text-[#a39c89]">{metric.label}</div>
             </div>
           ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <div key={idx} className="testimonial-card relative p-8 rounded-3xl bg-gradient-to-b from-[#1a1a1a] to-black border border-white/5 hover:border-[#818263]/30 transition-colors">
               <Quote className="absolute top-6 right-6 text-white/5" size={64} />
               <div className="flex gap-1 mb-6 text-[#dcd4c1]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
               </div>
               <p className="text-[#a39c89] text-lg leading-relaxed mb-8 italic relative z-10">
                  &ldquo;{item.quote}&rdquo;
               </p>
               <div className="border-t border-white/10 pt-6">
                  <h4 className="text-white font-heading text-lg">{item.client}</h4>
                  <p className="text-xs uppercase tracking-widest text-[#818263] mt-1">{item.location}</p>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
