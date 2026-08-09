"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { LoginForm } from "@/features/auth/components/login-form";

export default function BuyerSignInPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".fade-in", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="h-[100dvh] w-full bg-[#0a0a0a] flex flex-col lg:flex-row overflow-hidden">
       {/* Left Side: Visuals */}
       <div className="lg:w-1/2 h-full relative hidden lg:flex flex-col justify-between p-12 overflow-hidden border-r border-white/10">
          <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" alt="Luxury Property" fill className="object-cover opacity-50 mix-blend-luminosity" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
          
          <div className="relative z-10 fade-in">
             <Link href="/login" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-white transition-colors">
                <ArrowLeft size={14} /> Back to Selection
             </Link>
          </div>

          <div className="relative z-10 fade-in">
             <div className="inline-block px-3 py-1 bg-[#818263]/20 border border-[#818263]/50 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1] mb-6">
                Private Client Portal
             </div>
             <h1 className="text-5xl lg:text-6xl font-heading text-white mb-6">Discover Extraordinary Living</h1>
             
             <ul className="space-y-4">
                {[
                  "Curate and Save Estates",
                  "Compare Global Properties",
                  "Schedule Private Viewings",
                  "Personalized Market Recommendations"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#a39c89] text-sm">
                     <CheckCircle2 size={16} className="text-[#818263]" /> {benefit}
                  </li>
                ))}
             </ul>
          </div>
       </div>

       {/* Right Side: Form */}
       <div className="lg:w-1/2 h-full flex flex-col items-center justify-center p-8 lg:p-16 relative overflow-y-auto">
          <div className="absolute top-8 left-8 lg:hidden fade-in">
             <Link href="/login" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-white transition-colors">
                <ArrowLeft size={14} /> Back
             </Link>
          </div>

          <div className="w-full max-w-md fade-in bg-[#111111] p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl dark text-foreground">
             <LoginForm redirectUrl="/dashboard/buyer" />
          </div>
       </div>
    </div>
  );
}
