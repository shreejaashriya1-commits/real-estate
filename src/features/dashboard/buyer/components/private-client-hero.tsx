"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { LuxuryImage } from "@/components/ui/luxury-image";
import Link from "next/link";
import { routes } from "@/config/routes";
import { ChevronDown, Calendar, Search, MessageSquare } from "lucide-react";

interface HeroProps {
  name: string;
  memberSince: string;
}

export function PrivateClientHero({ name, memberSince }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-reveal", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power3.out", delay: 0.2 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
       {/* Cinematic Background */}
       <div className="absolute inset-0 z-0">
          <LuxuryImage fallbackType="property" 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80" 
            alt="Luxury Estate Hero" 
            fill 
            className="object-cover opacity-60 mix-blend-luminosity scale-105 animate-[slow-pan_20s_ease-in-out_infinite_alternate]" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/40 to-[#0a0a0a]" />
       </div>

       <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="hero-reveal inline-block border border-[#818263]/30 bg-[#818263]/10 backdrop-blur-md px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest text-[#dcd4c1] mb-8">
             Private Client Portal
          </div>
          
          <h1 className="hero-reveal text-6xl md:text-8xl font-heading text-white mb-6 tracking-tight">
             Welcome Back,<br />{name}
          </h1>
          
          <p className="hero-reveal text-lg md:text-xl text-[#a39c89] max-w-2xl mx-auto font-light mb-12">
             Member Since {memberSince} &nbsp;|&nbsp; Dedicated Advisor: Sophia Sterling
          </p>
          
          <div className="hero-reveal flex flex-wrap justify-center gap-4">
             <Link href={routes.properties} className="flex items-center gap-2 bg-[#818263] text-black font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full hover:bg-[#dcd4c1] transition-colors">
                <Search size={16} /> Explore Estates
             </Link>
             <button className="flex items-center gap-2 bg-transparent border border-[#dcd4c1] text-[#dcd4c1] font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full hover:bg-white hover:text-black transition-colors backdrop-blur-md">
                <Calendar size={16} /> Book Viewing
             </button>
             <button className="flex items-center gap-2 bg-transparent border border-white/20 text-white font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full hover:border-white transition-colors backdrop-blur-md">
                <MessageSquare size={16} /> Concierge
             </button>
          </div>
       </div>

       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#818263] animate-bounce">
          <ChevronDown size={32} />
       </div>
    </section>
  );
}
