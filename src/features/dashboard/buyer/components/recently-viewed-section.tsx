"use client";

import { Eye, Search } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";

export function RecentlyViewedSection() {
  // Simulating empty state as requested, since recently viewed data isn't tracked yet
  const isEmpty = true;

  return (
    <section className="py-20 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl font-heading text-white mb-12">Recently Viewed</h3>
        
        {isEmpty ? (
          <div className="bg-[#111111] border border-white/5 rounded-3xl p-16 text-center flex flex-col items-center justify-center">
             <div className="bg-black p-6 rounded-full border border-white/5 mb-6">
                <Eye size={40} className="text-[#818263] opacity-50" />
             </div>
             <h4 className="text-2xl font-heading text-white mb-3">Your viewing history is empty</h4>
             <p className="text-[#a39c89] mb-8 max-w-md mx-auto">
               You have not explored any estates yet. Discover the world's most impressive properties curated for you.
             </p>
             <Link href={routes.properties} className="inline-flex items-center gap-2 bg-[#818263] text-black font-bold uppercase tracking-widest text-xs px-8 py-4 rounded-full hover:bg-[#dcd4c1] transition-colors">
                <Search size={16} /> Explore Properties
             </Link>
          </div>
        ) : (
          <div>{/* Cards would go here */}</div>
        )}
      </div>
    </section>
  );
}
