"use client";

import { useRef } from "react";
import { PropertyCard } from "./property-card";
import type { Property } from "../types";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function PropertyGrid({ properties }: { properties: Property[] }) {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray(".editorial-card");
    if (cards.length === 0) return;

    gsap.from(cards, {
      y: 120,
      opacity: 0,
      duration: 1.6,
      stagger: 0.15,
      ease: "expo.out",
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
         // Create an asymmetrical editorial layout pattern
         const isFeatured = i % 7 === 0;
         const isTall = i % 7 === 2 || i % 7 === 5;
         
         return (
           <div 
             key={p.id} 
             className={`editorial-card opacity-100 ${isFeatured ? 'md:col-span-2 lg:col-span-2' : ''}`}
           >
             <PropertyCard property={p} featured={isFeatured} tall={isTall} />
           </div>
         );
      })}
    </div>
  );
}
