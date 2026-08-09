"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { BookmarkCheck, MapPin } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";

gsap.registerPlugin(ScrollTrigger);

export function YourCollection({ savedProperties }: { savedProperties: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".masonry-item", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power2.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [savedProperties]);

  return (
    <section ref={containerRef} id="collection" className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3 flex items-center gap-2">
               <BookmarkCheck size={14} /> Private Portfolio
            </h2>
            <h3 className="text-4xl md:text-5xl font-heading text-white">Your Collection</h3>
          </div>
          <p className="text-sm text-[#a39c89] max-w-sm text-right hidden md:block">
            Estates you have saved for further consideration.
          </p>
        </div>

        {savedProperties && savedProperties.length > 0 ? (
           <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {savedProperties.map((prop, idx) => (
                 <Link href={`${routes.properties}/${prop.slug}`} key={idx} className="masonry-item relative block group overflow-hidden rounded-3xl border border-white/5 break-inside-avoid">
                    {/* Randomize heights slightly for masonry effect if images don't dictate it naturally */}
                    <div className={`relative w-full ${idx % 3 === 0 ? 'h-[500px]' : idx % 2 === 0 ? 'h-[350px]' : 'h-[450px]'}`}>
                       <LuxuryImage fallbackType="property" src={prop.img.startsWith('http') ? prop.img : `https://dicvudufenegbymhzaaw.supabase.co/storage/v1/object/public/properties/${prop.img}`} alt={prop.title} fill className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    </div>
                    
                    <div className="absolute bottom-0 inset-x-0 p-8">
                       <p className="flex items-center text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1] mb-2">
                          <MapPin size={12} className="mr-1.5" /> {prop.loc}
                       </p>
                       <h4 className="text-2xl font-heading text-white mb-2">{prop.title}</h4>
                       <p className="text-lg text-[#818263]">{prop.price}</p>
                    </div>
                 </Link>
              ))}
           </div>
        ) : (
           <div className="text-center py-32 bg-[#111111] border border-white/5 rounded-3xl">
              <BookmarkCheck size={48} className="mx-auto text-[#818263] mb-6 opacity-50" />
              <h4 className="text-2xl font-heading text-white mb-4">Your collection is empty</h4>
              <p className="text-[#a39c89] max-w-md mx-auto mb-8">Save properties to curate your private portfolio and receive personalized market insights.</p>
              <Link href={routes.properties} className="inline-flex border-b border-[#dcd4c1] text-[#dcd4c1] font-bold uppercase tracking-widest text-xs pb-1 hover:text-white hover:border-white transition-colors">
                 Explore Estates
              </Link>
           </div>
        )}
      </div>
    </section>
  );
}
