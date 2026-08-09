"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { LoginForm } from "@/features/auth/components/login-form";

export default function SellerSignInPage() {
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
          <Image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80" alt="Luxury Listing" fill className="object-cover opacity-50 mix-blend-luminosity" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
          
          <div className="relative z-10 fade-in text-right">
             <Link href="/login" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-white transition-colors">
                Back to Selection <ArrowLeft size={14} className="rotate-180" />
             </Link>
          </div>

          <div className="relative z-10 fade-in">
             <div className="inline-block px-3 py-1 bg-[#2c2a24] border border-[#dcd4c1]/30 rounded-full text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1] mb-6">
                Estate Owner Portal
             </div>
             <h1 className="text-5xl lg:text-6xl font-heading text-white mb-6">Maximize Global Exposure</h1>
             
             <ul className="space-y-4">
                {[
                  "Manage Premium Listings",
                  "Track Global Buyer Interest",
                  "Access Market Analytics",
                  "Secure Lead Management"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#a39c89] text-sm">
                     <CheckCircle2 size={16} className="text-[#dcd4c1]" /> {benefit}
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

          <div className="w-full max-w-md fade-in bg-[#111111] p-8 md:p-12 rounded-3xl border border-[#dcd4c1]/20 shadow-2xl relative overflow-hidden dark text-foreground">
             {/* Subtle accent line for seller */}
             <div className="absolute top-0 inset-x-0 h-1 bg-[#dcd4c1]" />
             <LoginForm redirectUrl="/dashboard/seller" />
          </div>
       </div>
    </div>
  );
}
