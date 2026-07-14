import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights | Haven Estate",
  description: "Discover the latest trends, market analysis, and exclusive insights in the global luxury real estate market.",
};

import insightsData from "@/data/insights.json";

const INSIGHTS = insightsData;

export default function InsightsPage() {
  return (
    <div className="bg-[#fffaf2] min-h-screen pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12">
        <header className="mb-16 border-b border-[#dcd4c1] pb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h4 className="text-[#818263] uppercase tracking-[0.2em] text-xs font-bold mb-4">Haven Estate Intelligence</h4>
            <h1 className="font-heading text-4xl md:text-5xl text-[#2c2a24] mb-6">Market Insights</h1>
            <p className="text-[#6b6658] text-lg">
              Expert analysis, global trends, and curated perspectives shaping the future of luxury real estate.
            </p>
          </div>
          <div className="shrink-0 flex gap-4">
            <button className="text-xs font-bold uppercase tracking-widest px-6 py-3 border border-[#2c2a24] text-[#2c2a24] hover:bg-[#2c2a24] hover:text-white transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </header>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {INSIGHTS.map((insight) => (
            <article key={insight.id} className="group cursor-pointer flex flex-col">
               <Link href={`/insights/${insight.slug}`} className="absolute inset-0 z-10" aria-label={`Read ${insight.title}`} />
              <div className="relative h-64 overflow-hidden mb-6">
                <Image 
                  src={insight.image} 
                  alt={insight.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-[#818263] mb-3">
                <span>{insight.category}</span>
                <span className="w-1 h-1 rounded-full bg-[#dcd4c1]"></span>
                <span className="text-[#a09e97]">{new Date(insight.published_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              </div>
              <h2 className="font-heading text-2xl text-[#2c2a24] mb-4 group-hover:text-[#818263] transition-colors">
                {insight.title}
              </h2>
              <p className="text-[#6b6658] text-sm leading-relaxed mb-6 flex-1">
                {insight.excerpt}
              </p>
              <span className="inline-flex items-center text-sm font-semibold text-[#2c2a24] group-hover:text-[#818263] transition-colors mt-auto">
                {insight.read_time} • Read Article <ArrowUpRight className="ml-2 size-4" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
