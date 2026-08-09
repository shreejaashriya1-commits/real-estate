"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import Image from "next/image";
import { Key, Home, Briefcase, ChevronRight } from "lucide-react";

export default function RoleSelectionPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".role-header", 
        { y: -30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );
      gsap.fromTo(".role-card", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out", delay: 0.3 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="h-[100dvh] w-full bg-[#0a0a0a] flex flex-col items-center justify-center relative px-4 overflow-hidden">
       <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80" alt="Background" fill className="object-cover opacity-20 mix-blend-luminosity blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/95 to-[#0a0a0a]" />
       </div>

       <div className="relative z-10 w-full max-w-6xl h-full flex flex-col justify-center overflow-y-auto py-12">
          <div className="role-header text-center mb-16 shrink-0 mt-8">
             <div className="inline-flex items-center gap-2 border border-[#818263]/30 bg-[#818263]/10 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#dcd4c1] mb-6">
                Haven Estate Authentication
             </div>
             <h1 className="text-4xl md:text-6xl font-heading text-white mb-4">Select Your Portal</h1>
             <p className="text-[#a39c89] text-lg max-w-2xl mx-auto">Access your dedicated luxury environment.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
             {/* Buyer */}
             <Link href="/buyer/sign-in" className="role-card group block relative rounded-3xl overflow-hidden border border-white/10 hover:border-[#818263] transition-all duration-500 bg-[#111111]/80 backdrop-blur-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
                <Image src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" alt="Buyer" fill className="object-cover opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-700" />
                
                <div className="relative z-20 p-8 h-[400px] flex flex-col">
                   <div className="bg-black/50 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center border border-white/10 mb-auto">
                      <Key className="text-[#dcd4c1]" size={20} />
                   </div>
                   <div>
                      <h2 className="text-3xl font-heading text-white mb-2 group-hover:text-[#dcd4c1] transition-colors">Private Client</h2>
                      <p className="text-sm text-[#a39c89] mb-6">Access your global portfolio, saved estates, and private viewing itinerary.</p>
                      <div className="flex items-center text-xs font-bold uppercase tracking-widest text-[#818263] group-hover:text-white transition-colors">
                         Sign In <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                   </div>
                </div>
             </Link>

             {/* Seller */}
             <Link href="/seller/sign-in" className="role-card group block relative rounded-3xl overflow-hidden border border-white/10 hover:border-[#818263] transition-all duration-500 bg-[#111111]/80 backdrop-blur-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
                <Image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80" alt="Seller" fill className="object-cover opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-700" />
                
                <div className="relative z-20 p-8 h-[400px] flex flex-col">
                   <div className="bg-black/50 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center border border-white/10 mb-auto">
                      <Home className="text-[#dcd4c1]" size={20} />
                   </div>
                   <div>
                      <h2 className="text-3xl font-heading text-white mb-2 group-hover:text-[#dcd4c1] transition-colors">Estate Owner</h2>
                      <p className="text-sm text-[#a39c89] mb-6">Manage your luxury listings, track global exposure, and analyze market data.</p>
                      <div className="flex items-center text-xs font-bold uppercase tracking-widest text-[#818263] group-hover:text-white transition-colors">
                         Sign In <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                   </div>
                </div>
             </Link>

             {/* Agent */}
             <Link href="/agent/sign-in" className="role-card group block relative rounded-3xl overflow-hidden border border-white/10 hover:border-[#818263] transition-all duration-500 bg-[#111111]/80 backdrop-blur-xl">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
                <Image src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80" alt="Agent" fill className="object-cover opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-700" />
                
                <div className="relative z-20 p-8 h-[400px] flex flex-col">
                   <div className="bg-black/50 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center border border-white/10 mb-auto">
                      <Briefcase className="text-[#dcd4c1]" size={20} />
                   </div>
                   <div>
                      <h2 className="text-3xl font-heading text-white mb-2 group-hover:text-[#dcd4c1] transition-colors">Global Advisor</h2>
                      <p className="text-sm text-[#a39c89] mb-6">Access your client book, manage leads, and oversee off-market transactions.</p>
                      <div className="flex items-center text-xs font-bold uppercase tracking-widest text-[#818263] group-hover:text-white transition-colors">
                         Sign In <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                   </div>
                </div>
             </Link>
          </div>
       </div>
    </div>
  );
}
