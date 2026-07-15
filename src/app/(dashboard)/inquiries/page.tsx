import type { Metadata } from "next";
import { Mail, Search, MessageSquare } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";
import { createClient } from "@/lib/supabase/server";
import { authServerService } from "@/features/auth/services/auth.server";

export const metadata: Metadata = {
  title: "Inquiries",
  robots: { index: false, follow: false },
};

export default async function InquiriesPage() {
  const profile = (await authServerService.getProfile()) as { full_name?: string; id?: string; role?: string } | null;
  const supabase = await createClient();

  const { data: leads } = await supabase
    .from('leads')
    .select('*, property:properties(title)')
    .eq(profile?.role === 'agent' ? 'agent_id' : 'user_id', profile?.id || '')
    .order('created_at', { ascending: false });

  return (
    <div className="bg-[#fffaf2] min-h-[80vh] p-8 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="font-heading text-4xl font-semibold text-[#2c2a24]">Your Inquiries</h1>
        
        {!leads || leads.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-16 bg-white border border-[#dcd4c1] border-dashed rounded-3xl">
            <div className="w-16 h-16 bg-[#f6ead4] rounded-full flex items-center justify-center mb-6">
              <Mail className="w-8 h-8 text-[#818263]" />
            </div>
            <h1 className="font-heading text-3xl font-medium text-[#2c2a24] mb-3">No Active Inquiries</h1>
            <p className="max-w-md text-[#6b6658] mb-8 leading-relaxed">
              You have not submitted any property inquiries yet.
            </p>
            <Link href={routes.properties} className="inline-flex items-center px-6 py-3 bg-[#2c2a24] text-white font-bold tracking-widest text-xs uppercase rounded-full hover:bg-black transition-colors">
              <Search className="w-4 h-4 mr-2" /> Browse Portfolio
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {leads.map((lead: any) => (
              <div key={lead.id} className="bg-white p-6 rounded-2xl border border-[#dcd4c1] shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
                 <div className="w-12 h-12 bg-[#f6ead4] rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="size-5 text-[#818263]" />
                 </div>
                 <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-heading font-semibold text-lg text-[#2c2a24]">{lead.property?.title || "General Inquiry"}</h3>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#a09e97]">{new Date(lead.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#2c2a24] mb-2">{lead.name} • {lead.email}</p>
                    <p className="text-sm text-[#6b6658] leading-relaxed line-clamp-2 md:line-clamp-none">{lead.message}</p>
                 </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
