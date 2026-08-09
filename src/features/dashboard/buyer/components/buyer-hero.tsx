"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Star, Crown, Bookmark, FileText, Eye, Sparkles } from "lucide-react";
import { LuxuryImage } from "@/components/ui/luxury-image";

interface BuyerHeroProps {
  name: string;
  memberSince: string;
  savedCount: number;
  inquiriesCount: number;
}

export function BuyerHero({ name, memberSince, savedCount, inquiriesCount }: BuyerHeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-content", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );
      gsap.fromTo(".hero-card", 
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", delay: 0.4 }
      );
      gsap.to(".parallax-bg", {
         yPercent: 30,
         ease: "none",
         scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
         }
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative pt-32 pb-24 overflow-hidden bg-black border-b border-white/5">
      <div className="absolute inset-0 z-0">
         <LuxuryImage fallbackType="property" 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80" 
            alt="Luxury Estate" 
            fill 
            className="parallax-bg object-cover opacity-40 mix-blend-luminosity"
            priority
         />
         <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 hero-content text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-[#dcd4c1] mb-6">
           <Crown size={14} className="text-[#818263]" /> Platinum Client
        </div>
        <h1 className="text-5xl md:text-6xl font-heading text-white mb-4">Welcome Back, {name}</h1>
        <p className="text-xl text-[#a39c89] max-w-2xl mx-auto italic font-light">
          "Discover extraordinary opportunities across the world's most desirable destinations."
        </p>
        <p className="text-xs uppercase tracking-widest text-[#5c5d3f] mt-4 font-bold">
          Member Since {memberSince} • Advisor: Sophia Sterling
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
           {[
             { label: "Saved Properties", value: savedCount, icon: Bookmark },
             { label: "Active Inquiries", value: inquiriesCount, icon: FileText },
             { label: "Recently Viewed", value: 12, icon: Eye },
             { label: "Exclusive Opportunities", value: 3, icon: Sparkles },
           ].map((stat, idx) => (
             <div key={idx} className="hero-card bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:bg-white/5 transition-colors group">
                <div className="flex justify-center mb-3">
                   <stat.icon size={24} className="text-[#818263] group-hover:text-[#dcd4c1] transition-colors" />
                </div>
                <div className="text-3xl font-heading text-white mb-1">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-[#a39c89]">{stat.label}</div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
