import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import Image from "next/image";

import { FALLBACK_IMAGES, shimmerObj, toBase64 } from "@/data/image-registry";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} and our commitment to luxury real estate.`,
};

export default function AboutPage() {
  return (
    <div className="bg-[#fffaf2] min-h-screen pb-24">
      {/* Luxury Hero */}
      <div className="relative h-[60vh] w-full pt-20">
        <Image 
           src={FALLBACK_IMAGES.hero} 
           alt="About Haven Estate" 
           fill 
           sizes="100vw"
           placeholder="blur"
           blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmerObj(1920, 1080))}`}
           className="object-cover" 
           priority 
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="text-center space-y-4 px-4 mt-12 max-w-4xl mx-auto">
             <h1 className="text-5xl md:text-7xl font-heading font-semibold text-white drop-shadow-xl">Defining Ultra-Luxury Global Real Estate</h1>
             <p className="text-xl text-[#dcd4c1] max-w-2xl mx-auto drop-shadow-md">More than a brokerage. We are a private ecosystem for the world&apos;s most impressive estates.</p>
           </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 space-y-24 mt-24">
        
        {/* Heritage Section */}
        <section className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-heading font-semibold text-[#2c2a24]">A Legacy of Discretion & Excellence</h2>
            <p className="text-lg text-[#6b6658] leading-relaxed">
              Founded exclusively to serve the ultra-high-net-worth individual, {siteConfig.name} operates globally managing the acquisition and sale of estates, penthouses, and private islands.
            </p>
            <p className="text-lg text-[#6b6658] leading-relaxed">
              Our unique approach combines hyper-local, granular market expertise with an international rolodex of qualified buyers. We do not just list properties; we carefully match monumental properties to their rightful next owners.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#dcd4c1]">
               <div>
                  <h3 className="text-4xl font-heading font-bold text-[#818263]">$4.2B+</h3>
                  <p className="text-sm font-bold uppercase tracking-widest text-[#2c2a24] mt-1">Transaction Vol.</p>
               </div>
               <div>
                  <h3 className="text-4xl font-heading font-bold text-[#818263]">42</h3>
                  <p className="text-sm font-bold uppercase tracking-widest text-[#2c2a24] mt-1">Global Markets</p>
               </div>
            </div>
          </div>
          <div className="relative h-[600px] w-full border-4 border-white shadow-2xl rounded-tr-[100px] rounded-bl-[100px] overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80" alt="Legacy" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </section>
      </div>
    </div>
  );
}
