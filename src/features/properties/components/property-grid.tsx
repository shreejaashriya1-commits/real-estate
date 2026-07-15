"use client";

import { useRef, Fragment } from "react";
import { PropertyCard } from "./property-card";
import type { Property } from "../types";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function PropertyGrid({ properties }: { properties: Property[] }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray(".editorial-card");
    if (cards.length === 0) return;

    gsap.from(cards, {
      y: 80,
      opacity: 0,
      duration: 1.2,
      stagger: 0.1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  }, { scope: container, dependencies: [properties.length] });

  return (
    <div ref={container} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
      {properties.map((p, i) => {
         // Create an asymmetrical editorial layout pattern for top rows
         const isFeatured = i === 0;
         const isTall = i % 5 === 2 || i % 5 === 4;
         
         return (
           <Fragment key={p.id}>
             <div 
               className={`editorial-card opacity-100 ${isFeatured ? 'md:col-span-2 lg:col-span-2' : ''}`}
             >
               <PropertyCard property={p} featured={isFeatured} tall={isTall} />
             </div>
             
             {/* Promotional Banner after the 6th property */}
             {i === 5 && (
               <div className="col-span-1 md:col-span-2 lg:col-span-3 editorial-card opacity-100 my-8">
                  <div className="relative w-full h-[400px] rounded-3xl overflow-hidden group flex items-center justify-center text-center">
                    <Image 
                      src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80"
                      alt="Summer Collection"
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors duration-500"></div>
                    
                    <div className="relative z-10 px-6 max-w-3xl flex flex-col items-center">
                       <span className="text-[#818263] text-xs font-bold uppercase tracking-[0.3em] mb-4">Limited Availability</span>
                       <h3 className="text-4xl md:text-5xl lg:text-6xl font-heading text-[#fffaf2] mb-6">Private Summer Collection</h3>
                       <p className="text-[#dcd4c1] text-lg md:text-xl mb-10 font-light">Exclusive estates with limited-time pricing across the Mediterranean and coastal Americas.</p>
                       <Link href="/properties?q=summer" className="flex items-center gap-3 bg-[#fffaf2] text-[#2c2a24] px-8 py-4 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#dcd4c1] transition-colors shadow-2xl">
                          Explore Collection <ArrowRight size={16} />
                       </Link>
                    </div>
                  </div>
               </div>
             )}
           </Fragment>
         );
      })}
    </div>
  );
}
