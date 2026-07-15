"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

export function StatsBar({ total, avgPrice, villas, exclusive }: { total: number, avgPrice: number, villas: number, exclusive: number }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!container.current) return;
    const counters = container.current.querySelectorAll('.stat-counter');
    
    counters.forEach((counter) => {
      const target = parseFloat(counter.getAttribute('data-target') || '0');
      const isCurrency = counter.getAttribute('data-currency') === 'true';
      
      gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        ease: "power2.out",
        snap: { innerHTML: 1 },
        onUpdate: function() {
           if (isCurrency) {
              const val = Math.round(Number(this.targets()[0].innerHTML));
              this.targets()[0].innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
           } else {
              this.targets()[0].innerHTML = Math.round(Number(this.targets()[0].innerHTML)).toLocaleString();
           }
        }
      });
    });
    
    gsap.fromTo(container.current.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power2.out" });
  }, [total, avgPrice, villas, exclusive]);

  return (
    <div ref={container} className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-[#dcd4c1] mb-12">
       <div className="flex flex-col items-center justify-center text-center">
         <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6b6658] mb-2">Properties Available</div>
         <div className="text-4xl font-heading font-medium text-[#2c2a24] stat-counter" data-target={total}>0</div>
       </div>
       <div className="flex flex-col items-center justify-center text-center">
         <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6b6658] mb-2">Average Price</div>
         <div className="text-4xl font-heading font-medium text-[#818263] stat-counter" data-target={avgPrice} data-currency="true">0</div>
       </div>
       <div className="flex flex-col items-center justify-center text-center">
         <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6b6658] mb-2">Luxury Villas</div>
         <div className="text-4xl font-heading font-medium text-[#2c2a24] stat-counter" data-target={villas}>0</div>
       </div>
       <div className="flex flex-col items-center justify-center text-center">
         <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#6b6658] mb-2">Exclusive Listings</div>
         <div className="text-4xl font-heading font-medium text-[#2c2a24] stat-counter" data-target={exclusive}>0</div>
       </div>
    </div>
  );
}
