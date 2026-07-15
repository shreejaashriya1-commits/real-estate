import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Award, Globe } from "lucide-react";
import { routes } from "@/config/routes";

export const metadata: Metadata = {
  title: "Agents",
  description: "Meet our luxury real estate advisors.",
};

import { getAgents } from "@/features/agents/services";
import { createClient } from "@/lib/supabase/server";

export default async function AgentsPage() {
  const supabase = await createClient();
  let advisors: any[] = [];
  try {
     advisors = await getAgents(supabase);
  } catch (e) {
     console.error("Agents fetch error", e);
  }
  return (
    <div className="bg-[#fffaf2] min-h-screen pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8 lg:px-12 space-y-16">

        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-5xl font-heading font-semibold text-[#2c2a24]">Elite Advisors</h1>
          <p className="text-lg text-[#6b6658]">Guided by experience. Defined by discretion. Delivered with perfection. Our network of global advisors handles the world&apos;s most impressive real estate portfolios.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {advisors.map((adv) => (
            <div key={adv.name} className="group bg-white rounded-xl border border-[#dcd4c1] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col md:flex-row">

              {/* Agent Photo Pillar */}
              <div className="relative w-full md:w-2/5 h-64 md:h-auto overflow-hidden">
                <Image src={adv.image} alt={adv.name} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0 sepia-[0.2]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#dcd4c1] mb-1">{adv.position}</p>
                  <h3 className="text-2xl font-semibold font-heading">{adv.name}</h3>
                </div>
              </div>

              {/* Agent Details Panel */}
              <div className="flex-1 p-6 lg:p-8 flex flex-col">
                <p className="text-sm text-[#4a473f] line-clamp-3 mb-6 italic">&quot;{adv.bio}&quot;</p>

                <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-[#f0ebe1]">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#818263] mb-1"><Award className="size-3" /> Career Vol.</div>
                    <p className="text-lg font-heading font-bold text-[#2c2a24]">{adv.sales}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#818263] mb-1"><Globe className="size-3" /> Transacted</div>
                    <p className="text-lg font-heading font-bold text-[#2c2a24]">{adv.propertiesSold} Properties</p>
                  </div>
                </div>

                <div className="space-y-3 mb-8 text-sm font-semibold text-[#6b6658]">
                  <div className="flex justify-between border-b border-dashed border-[#dcd4c1]/50 pb-2">
                    <span className="text-[#a09e97]">Specialty</span>
                    <span className="text-[#2c2a24]">{adv.specialization}</span>
                  </div>
                  <div className="flex justify-between border-b border-dashed border-[#dcd4c1]/50 pb-2">
                    <span className="text-[#a09e97]">Experience</span>
                    <span className="text-[#2c2a24]">{adv.experience}</span>
                  </div>
                  <div className="flex justify-between pb-2">
                    <span className="text-[#a09e97]">Languages</span>
                    <span className="text-[#2c2a24]">{adv.languages.join(', ')}</span>
                  </div>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3">
                  <Link href={`#`} className="py-2.5 inline-flex justify-center items-center gap-2 border border-[#dcd4c1] text-xs uppercase tracking-wider font-bold text-[#2c2a24] hover:bg-[#fffaf2] transition-colors rounded">
                    <Mail className="size-3.5" /> Inquire
                  </Link>
                  <Link href={`${routes.agents}/${(adv.name || '').toLowerCase().replace(/ /g, '-')}`} className="py-2.5 inline-flex justify-center items-center gap-2 border border-[#2c2a24] bg-[#2c2a24] text-xs uppercase tracking-wider font-bold text-white hover:bg-[#403d35] transition-colors rounded">
                    View Profile <ArrowRight className="size-3.5" />
                  </Link>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
