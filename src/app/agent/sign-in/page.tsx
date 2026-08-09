"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Briefcase, Globe2, Network, LineChart } from "lucide-react";
import { LoginForm } from "@/features/auth/components/login-form";

export default function AgentSignInPage() {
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
    <div ref={containerRef} className="h-screen w-full bg-[#0a0a0a] flex flex-col lg:flex-row overflow-hidden">
       {/* Left Side: Visuals */}
       <div className="lg:w-1/2 h-full relative hidden lg:flex flex-col justify-between p-12 overflow-hidden border-r border-[#818263]/20">
          {/* Conceptual Agent Dashboard Background */}
          <div className="absolute inset-0 bg-[#0a0a0a] z-0" />
          <Image src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80" alt="Executive Meeting" fill className="object-cover opacity-30 mix-blend-luminosity z-0 blur-[2px]" priority />
          <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/80 to-transparent z-0" />
          
          <div className="relative z-10 fade-in">
             <Link href="/login" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-[#dcd4c1] transition-colors">
                <ArrowLeft size={14} /> Back to Selection
             </Link>
          </div>

          <div className="relative z-10 fade-in">
             <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white mb-6 shadow-xl backdrop-blur-md">
                <Briefcase size={12} className="text-[#818263]" /> Global Advisor Portal
             </div>
             <h1 className="text-5xl font-heading text-white mb-8">Execute with Precision</h1>
             
             <div className="grid grid-cols-2 gap-6">
                {[
                  { title: "Client Book", icon: Globe2, desc: "Manage UHNW relations" },
                  { title: "Lead Flow", icon: Network, desc: "Track global inquiries" },
                  { title: "Off-Market", icon: Briefcase, desc: "Access discreet assets" },
                  { title: "Analytics", icon: LineChart, desc: "Monitor deal progress" }
                ].map((feature, i) => (
                  <div key={i} className="bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-xl">
                     <feature.icon size={20} className="text-[#818263] mb-3" />
                     <h3 className="text-sm font-bold text-white mb-1">{feature.title}</h3>
                     <p className="text-xs text-[#a39c89]">{feature.desc}</p>
                  </div>
                ))}
             </div>
          </div>
       </div>

       {/* Right Side: Form */}
       <div className="lg:w-1/2 h-full flex flex-col items-center justify-center p-8 lg:p-16 relative overflow-y-auto bg-[#050505]">
          <div className="absolute top-8 left-8 lg:hidden fade-in">
             <Link href="/login" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-white transition-colors">
                <ArrowLeft size={14} /> Back
             </Link>
          </div>

          <div className="w-full max-w-md fade-in bg-black p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl dark text-foreground">
             <div className="text-center mb-8 hidden lg:block">
                <div className="w-12 h-12 bg-[#111111] border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Briefcase className="text-[#818263]" size={20} />
                </div>
                <h2 className="text-2xl font-heading text-white">Advisor Sign In</h2>
             </div>
             <LoginForm redirectUrl="/dashboard/agent" />
          </div>
       </div>
    </div>
  );
}
