"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import Link from "next/link";
import { Globe, ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const destinations = [
  { name: "Dubai", stats: "142 Active Listings", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80", trend: "+18.4%" },
  { name: "Monaco", stats: "38 Active Listings", img: "https://images.unsplash.com/photo-1552554746-88005391d830?auto=format&fit=crop&q=80", trend: "+14.8%" },
  { name: "London", stats: "215 Active Listings", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80", trend: "+9.3%" },
  { name: "Paris", stats: "94 Active Listings", img: "https://images.unsplash.com/photo-1502602881469-4478dd900ef2?auto=format&fit=crop&q=80", trend: "+7.9%" },
  { name: "Singapore", stats: "112 Active Listings", img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80", trend: "+11.2%" },
  { name: "Miami", stats: "186 Active Listings", img: "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&q=80", trend: "+16.5%" },
];

export function GlobalLuxuryDestinations() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".dest-card", 
        { scale: 0.95, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, stagger: 0.1, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="flex flex-col items-center text-center mb-16">
          <Globe size={24} className="text-[#818263] mb-4" />
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3">Global Reach</h2>
          <h3 className="text-4xl md:text-5xl font-heading text-white">Luxury Destinations</h3>
          <p className="text-[#a39c89] mt-4 max-w-2xl">Explore our curated selection of ultra-prime properties across the world's most sought-after markets.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {destinations.map((dest, idx) => (
             <Link href="#" key={idx} className="dest-card group relative h-[350px] rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all cursor-pointer">
                <LuxuryImage fallbackType="property" src={dest.img} alt={dest.name} fill className="object-cover opacity-60 group-hover:scale-110 group-hover:opacity-80 transition-all duration-1000 mix-blend-luminosity" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                <div className="absolute top-6 right-6 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 text-white border border-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                   <span className="text-[10px] font-bold uppercase tracking-widest">Growth {dest.trend}</span>
                   <ArrowUpRight size={12} />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-8">
                   <h4 className="text-3xl font-heading text-white mb-2 group-hover:text-[#dcd4c1] transition-colors">{dest.name}</h4>
                   <p className="text-xs font-bold uppercase tracking-widest text-[#a39c89]">{dest.stats}</p>
                </div>
             </Link>
           ))}
        </div>
      </div>
    </section>
  );
}
