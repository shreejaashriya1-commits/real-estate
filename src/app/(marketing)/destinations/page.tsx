import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const DESTINATIONS = [
  {
    name: "Beverly Hills",
    propertiesCount: 14,
    image: "https://images.unsplash.com/photo-1542361345-89e58247f2d5?auto=format&fit=crop&q=80&w=1920",
    description: "The pinnacle of luxury living in Southern California.",
    investment: { yield: "4.2%", demand: "Very High", yoy: "+14.5%" }
  },
  {
    name: "Monaco",
    propertiesCount: 8,
    image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&q=80&w=1920",
    description: "Exclusive Mediterranean elegance on the French Riviera.",
    investment: { yield: "3.8%", demand: "Extreme", yoy: "+8.2%" }
  },
  {
    name: "Aspen",
    propertiesCount: 11,
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1920",
    description: "Unparalleled alpine mountain estates and ski retreats.",
    investment: { yield: "6.1%", demand: "High", yoy: "+11.4%" }
  },
  {
    name: "Miami",
    propertiesCount: 12,
    image: "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?auto=format&fit=crop&q=80&w=1920",
    description: "Vibrant coastal properties driving significant international demand.",
    investment: { yield: "7.4%", demand: "High", yoy: "+22.1%" }
  },
  {
    name: "Dubai",
    propertiesCount: 19,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1920",
    description: "The height of modern luxury and architectural marvels.",
    investment: { yield: "8.5%", demand: "Moderate", yoy: "+6.8%" }
  },
  {
    name: "Paris",
    propertiesCount: 7,
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&q=80&w=1920",
    description: "Historic mansions in the City of Light.",
    investment: { yield: "4.5%", demand: "Very High", yoy: "+9.2%" }
  }
];

export default function DestinationsPage() {
  return (
    <div className="bg-[#fffaf2] min-h-screen">
      {/* Hero */}
      <div className="relative h-[50vh] w-full flex items-center justify-center -mt-[104px]">
        <Image 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1920"
          alt="Coastal Destination"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 text-center text-white px-4 mt-20">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4 tracking-wide">
            Global Destinations
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 font-medium">
            Explore the most sought-after real estate markets around the world.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-[#dcd4c1]/40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {DESTINATIONS.map((dest, i) => (
            <div key={i} className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-lg shadow-black/5">
              <Link href={`/destinations/${dest.name.toLowerCase().replace(/ /g, '-')}`} className="absolute inset-0 z-20" aria-label={`Explore ${dest.name}`} />
              <Image 
                src={dest.image}
                alt={dest.name}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex justify-between items-end">
                  <div>
                    <h2 className="text-3xl font-heading font-bold text-white mb-2">
                      {dest.name}
                    </h2>
                    <p className="text-white/80 font-medium mb-4">{dest.description}</p>
                    
                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-white/90 bg-black/40 backdrop-blur-sm self-start px-4 py-2 rounded mb-3 border border-white/10">
                       <span className="text-green-400">Yield: {dest.investment.yield}</span>
                       <span className="w-1 h-1 rounded-full bg-white/40"></span>
                       <span>Demand: {dest.investment.demand}</span>
                       <span className="w-1 h-1 rounded-full bg-white/40"></span>
                       <span className="text-[#dcd4c1]">YOY: {dest.investment.yoy}</span>
                    </div>

                    <span className="inline-flex items-center text-sm font-semibold text-[#818263] bg-white px-3 py-1 rounded-full uppercase tracking-wider">
                      {dest.propertiesCount} Exclusives
                    </span>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors group-hover:bg-[#818263] relative z-20 pointer-events-none">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
