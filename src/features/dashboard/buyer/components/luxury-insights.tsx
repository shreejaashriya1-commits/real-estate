"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LuxuryImage } from "@/components/ui/luxury-image";
import { ArrowRight, BookOpen } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const articles = [
  { 
     category: "Market Report", 
     title: "The Resilience of the Monaco Prime Market", 
     readTime: "8 MIN READ",
     img: "https://images.unsplash.com/photo-1552554746-88005391d830?auto=format&fit=crop&q=80",
     featured: true 
  },
  { 
     category: "Design Trends", 
     title: "Biophilic Architecture in Luxury Estates", 
     readTime: "5 MIN READ",
     img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
     featured: false 
  },
  { 
     category: "Investment Guide", 
     title: "Navigating Branded Residences", 
     readTime: "12 MIN READ",
     img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
     featured: false 
  }
];

export function LuxuryInsights() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".insight-card", 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out",
          scrollTrigger: { trigger: containerRef.current, start: "top 95%" }
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const featured = articles[0];
  const standard = articles.slice(1);

  return (
    <section ref={containerRef} className="py-16 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[#818263] mb-3 flex items-center gap-2">
               <BookOpen size={14} /> Editorial
            </h2>
            <h3 className="text-4xl md:text-5xl font-heading text-white">Luxury Insights</h3>
          </div>
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a39c89] hover:text-[#dcd4c1] transition-colors pb-2 border-b border-transparent hover:border-[#dcd4c1]">
             Read Publication <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
           
           {/* Featured Article */}
           <div className="lg:col-span-8 insight-card group cursor-pointer relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all">
              <LuxuryImage fallbackType="property" src={featured.img} alt={featured.title} fill className="object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-1000 mix-blend-luminosity group-hover:mix-blend-normal" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                 <div className="flex items-center gap-4 mb-4">
                    <span className="bg-[#818263] text-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{featured.category}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1]">{featured.readTime}</span>
                 </div>
                 <h4 className="text-4xl md:text-5xl font-heading text-white mb-4 group-hover:text-[#dcd4c1] transition-colors max-w-2xl">{featured.title}</h4>
                 <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white mt-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0">
                    Read Full Report <ArrowRight size={14} />
                 </div>
              </div>
           </div>

           {/* Standard Articles Stack */}
           <div className="lg:col-span-4 flex flex-col gap-8">
              {standard.map((article, idx) => (
                 <div key={idx} className="insight-card group cursor-pointer relative flex-1 min-h-[250px] rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all">
                    <LuxuryImage fallbackType="property" src={article.img} alt={article.title} fill className="object-cover opacity-60 group-hover:scale-105 group-hover:opacity-80 transition-all duration-1000 mix-blend-luminosity" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                    
                    <div className="absolute inset-x-0 bottom-0 p-8">
                       <p className="text-[10px] font-bold uppercase tracking-widest text-[#818263] mb-2">{article.category}</p>
                       <h4 className="text-2xl font-heading text-white group-hover:text-[#dcd4c1] transition-colors">{article.title}</h4>
                    </div>
                 </div>
              ))}
           </div>

        </div>
      </div>
    </section>
  );
}
