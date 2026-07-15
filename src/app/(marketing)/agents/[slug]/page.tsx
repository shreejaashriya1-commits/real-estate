import { MapPin, Phone, Mail, Award, Globe, Quote, Briefcase, ExternalLink, Users } from "lucide-react";
import Image from "next/image";
import { getAgentBySlug } from "@/features/agents/services";
import { createClient } from "@/lib/supabase/server";
import { type Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { routes } from "@/config/routes";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolved = await params;
  const supabase = await createClient();
  const agent = await getAgentBySlug(supabase, resolved.slug);
  
  if (!agent) return { title: "Agent Not Found | Haven Estate" };
  
  return {
    title: `${agent.name} - ${agent.position} | Haven Estate`,
    description: agent.bio.substring(0, 160) + "...",
  };
}

export default async function AgentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const supabase = await createClient();
  const agent = await getAgentBySlug(supabase, resolvedParams.slug);

  if (!agent) {
     return notFound();
  }
  
  return (
    <div className="bg-[#fdfaf5] min-h-screen pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
          
        {/* Top Profile Card Header */}
        <div className="flex flex-col md:flex-row gap-12 bg-white rounded-3xl p-8 lg:p-12 shadow-2xl border border-[#dcd4c1] mb-12 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-[#f6ead4] rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
           <div className="md:w-1/3 relative z-10 shrink-0">
             <div className="aspect-[3/4] bg-[#e4dfd4] rounded-2xl overflow-hidden shadow-lg relative">
               <Image src={agent.image} alt={agent.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" priority />
             </div>
           </div>
           
           <div className="md:w-2/3 flex flex-col justify-center relative z-10">
             <div className="mb-6">
                <h1 className="text-5xl lg:text-6xl font-heading font-medium text-[#2c2a24] mb-3">{agent.name}</h1>
                <p className="text-xl text-[#818263] font-bold tracking-widest uppercase">{agent.position}</p>
             </div>
             
             <div className="flex flex-wrap gap-4 mb-8">
               <span className="px-4 py-2 bg-[#f6ead4] text-[#818263] text-xs font-bold uppercase tracking-widest rounded-full">{agent.experience}</span>
               <span className="px-4 py-2 bg-[#f6ead4] text-[#818263] text-xs font-bold uppercase tracking-widest rounded-full">{agent.propertiesSold} ESTATES SOLD</span>
               <span className="px-4 py-2 bg-[#f6ead4] text-[#818263] text-xs font-bold uppercase tracking-widest rounded-full">{agent.sales} VOLUME</span>
             </div>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#4a473f] text-sm font-semibold mb-8">
                 <a href="tel:+18005550199" className="flex items-center gap-3 hover:text-[#818263] transition"><Phone size={18} className="text-[#818263]" /> +1 (800) 555-0199</a>
                 <a href={`mailto:${agent.name.toLowerCase().replace(/ /g, '.')}@havenestate.com`} className="flex items-center gap-3 hover:text-[#818263] transition"><Mail size={18} className="text-[#818263]" /> {agent.name.toLowerCase().split(' ')[0]}@havenestate.com</a>
                 <div className="flex items-center gap-3"><MapPin size={18} className="text-[#818263]" /> Beverly Hills, CA</div>
                 <div className="flex items-center gap-3"><Globe size={18} className="text-[#818263]" /> {agent.languages.join(", ")}</div>
             </div>
             
             <div className="flex gap-4 pt-6 border-t border-[#dcd4c1]/60">
                 <a href={agent.social_links.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#2c2a24] rounded-full text-white hover:bg-black transition"><Users size={20} /></a>
                 <a href={agent.social_links.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-[#2c2a24] rounded-full text-white hover:bg-black transition"><ExternalLink size={20} /></a>
             </div>
           </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
               <section>
                   <h2 className="text-3xl font-heading font-medium text-[#2c2a24] mb-6 border-b border-[#dcd4c1] pb-4">Professional Biography</h2>
                   <div className="prose prose-lg text-[#6b6658] prose-p:leading-relaxed max-w-none">
                      {agent.bio.split('\n').map((para: string, idx: number) => (
                          <p key={idx}>{para}</p>
                      ))}
                   </div>
               </section>
               
               <section>
                   <h2 className="text-3xl font-heading font-medium text-[#2c2a24] mb-6 border-b border-[#dcd4c1] pb-4">Featured Testimonials</h2>
                   <div className="space-y-6">
                      {agent.testimonials.map((t: { text: string; author: string }, i: number) => (
                         <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-[#dcd4c1] relative">
                             <Quote size={40} className="absolute top-6 right-6 text-[#f6ead4] opacity-50" />
                             <p className="text-[#4a473f] italic leading-relaxed relative z-10">&quot;{t.text}&quot;</p>
                             <p className="mt-4 font-bold text-sm tracking-widest uppercase text-[#818263]">- {t.author}</p>
                         </div>
                      ))}
                   </div>
               </section>
            </div>
            
            <div className="space-y-10">
               <section className="bg-[#2c2a24] text-white p-8 rounded-2xl shadow-xl">
                   <h3 className="text-xl font-heading font-medium mb-6 flex items-center gap-3"><Award className="text-[#818263]" /> Credentials</h3>
                   <ul className="space-y-4">
                      {agent.certifications.map((c: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-3 text-sm font-semibold text-[#dcd4c1]">
                             <div className="w-1.5 h-1.5 bg-[#818263] rounded-full shrink-0" />
                             {c}
                          </li>
                      ))}
                   </ul>
               </section>
               
               <section className="bg-white p-8 rounded-2xl shadow-sm border border-[#dcd4c1]">
                   <h3 className="text-xl font-heading font-medium mb-6 text-[#2c2a24] flex items-center gap-3"><Briefcase className="text-[#818263]" /> Specialization</h3>
                   <p className="text-[#6b6658] font-bold text-lg">{agent.specialization}</p>
                   <div className="mt-8 pt-6 border-t border-[#dcd4c1]/60">
                       <Link href={`${routes.properties}?type=${agent.specialization.toLowerCase()}`} className="text-xs font-bold uppercase tracking-widest text-[#2c2a24] hover:text-[#818263] transition flex justify-between items-center group">
                           Explore Portfolio 
                           <span className="group-hover:translate-x-1 transition">&rarr;</span>
                       </Link>
                   </div>
               </section>
            </div>
        </div>
      </div>
    </div>
  );
}
