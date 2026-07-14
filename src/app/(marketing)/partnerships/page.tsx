import { MapPin } from "lucide-react";
import Image from "next/image";

export default function PartnershipsPage() {
  return (
    <div className="bg-[#1a1b18] text-[#fffaf2] min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-12 flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <h1 className="font-heading text-5xl font-bold leading-tight">Global Affiliations & Synergies</h1>
          <p className="text-[#dcd4c1] text-lg max-w-xl">
            We partner exclusively with leading architectural firms, private banking syndicates, and auction houses globally to broaden the reach of our listings across unmatched exclusive horizons.
          </p>
          <div className="space-y-4 pt-8">
            <h3 className="text-[#818263] font-bold tracking-widest uppercase text-sm">Target Expansion Nodes</h3>
            <div className="flex items-center gap-6">
              <span className="flex items-center text-[#f6ead4]/90"><MapPin className="w-5 h-5 mr-2 opacity-50"/> Monaco</span>
              <span className="flex items-center text-[#f6ead4]/90"><MapPin className="w-5 h-5 mr-2 opacity-50"/> Dubai</span>
              <span className="flex items-center text-[#f6ead4]/90"><MapPin className="w-5 h-5 mr-2 opacity-50"/> Singapore</span>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="aspect-[4/5] bg-[#2c2a24] overflow-hidden relative shadow-2xl">
            <Image src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80" alt="Partnerships Building" fill sizes="100vw" className="object-cover opacity-80 mix-blend-overlay" />
          </div>
        </div>
      </div>
    </div>
  );
}
