import { authServerService } from "@/features/auth/services/auth.server";
import { createClient } from "@/lib/supabase/server";
import { 
  Building2, TrendingUp, Plus,
  DollarSign, Eye, FileText, MoreHorizontal, Star
} from "lucide-react";

type Listing = { title?: string; name?: string; status?: string; price?: number; views?: number; property_images?: { storage_path: string }[]; val?: string; vws?: string; lds?: string | number };
import Image from "next/image";
import Link from "next/link";
import { routes } from "@/config/routes";
import { SellerAnalytics } from "@/features/dashboard/seller-analytics";

export default async function SellerDashboardPage() {
  const profile = (await authServerService.getProfile()) as { full_name?: string; id?: string; role?: string } | null;
  const supabase = await createClient();
  const { data: dbProperties } = await supabase.from('properties').select('*, property_images(storage_path)').eq('agent_id', profile?.id || '').order('created_at', { ascending: false });
  const hasDbProps = dbProperties && dbProperties.length > 0;

  const kpis = [
    { title: "Total Portfolio", value: hasDbProps ? dbProperties.length : 12, sub: "+2 this month", icon: Building2 },
    { title: "Active Listings", value: hasDbProps ? dbProperties.length : 8, sub: "4 pending sales", icon: FileText },
    { title: "Revenue Estimate", value: hasDbProps ? `$${dbProperties.reduce((acc, curr: Listing) => acc + (curr.price || 0), 0).toLocaleString()}` : "$48.5M", sub: "+12.4% vs last year", icon: DollarSign },
    { title: "Total Reach", value: hasDbProps ? dbProperties.length * 943 : 24500, sub: "Views across network", icon: Eye },
  ];

  const fallbackListings = [
    { name: "Beverly Hills Estate", val: "$14,500,000", vws: "4,291", lds: "18" },
    { name: "Oceanfront Villa Horizon", val: "$22,000,000", vws: "3,104", lds: "12" },
    { name: "The Aurora Penthouse", val: "$18,250,000", vws: "2,845", lds: "9" },
    { name: "Chateau de Lumiere", val: "$11,200,000", vws: "2,109", lds: "7" },
  ];

  return (
    <div className="bg-[#fcf9f2] min-h-screen pb-16 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-10">
        
        {/* Header & Primary Action */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#dcd4c1]">
          <div>
            <h1 className="text-3xl font-heading font-bold text-[#2c2a24]">Seller Dashboard</h1>
            <p className="text-[#6b6658] mt-1">Manage listings, analyze performance, and capture leads.</p>
          </div>
          <Link href="/list-property" className="inline-flex items-center gap-2 bg-[#2c2a24] text-white px-6 py-3 rounded hover:bg-[#403d35] transition-colors font-bold tracking-wider text-sm">
            <Plus className="size-4" /> CREATE LISTING
          </Link>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-[#dcd4c1] shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 rounded-full bg-[#f6ead4] flex items-center justify-center text-[#818263]">
                  <kpi.icon className="size-5" />
                </div>
              </div>
              <h3 className="text-sm font-semibold text-[#818263] uppercase tracking-wider">{kpi.title}</h3>
              <p className="text-3xl font-heading font-bold text-[#2c2a24] mt-1">{kpi.value}</p>
              <p className="text-xs font-semibold text-[#5c5d3f] mt-2 flex items-center gap-1"><TrendingUp className="size-3" /> {kpi.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Analytics Chart Block */}
            <div className="bg-white border border-[#dcd4c1] rounded-xl shadow-sm p-6">
               <div className="flex justify-between items-center mb-6 pb-4 border-b border-[#dcd4c1]">
                  <h3 className="font-heading text-lg font-bold text-[#2c2a24]">Audience Engagement</h3>
                  <button className="text-sm font-semibold text-[#818263] border border-[#dcd4c1] px-3 py-1 rounded hover:bg-[#f6ead4] transition-colors">Last 30 Days</button>
               </div>
               <div className="h-72 w-full relative px-2">
                 <SellerAnalytics />
               </div>
            </div>

            {/* Performance Table */}
            <div className="bg-white border border-[#dcd4c1] rounded-xl shadow-sm overflow-hidden">
               <div className="p-6 border-b border-[#dcd4c1] flex justify-between items-center bg-[#fffaf2]">
                  <h3 className="font-heading text-lg font-bold text-[#2c2a24]">Listing Performance</h3>
                  <button className="text-[#818263] hover:text-[#2c2a24] transition-colors"><MoreHorizontal className="size-5"/></button>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-white text-xs uppercase tracking-wider text-[#818263]">
                       <th className="p-4 font-bold border-b border-[#dcd4c1]">Property</th>
                       <th className="p-4 font-bold border-b border-[#dcd4c1]">Status</th>
                       <th className="p-4 font-bold border-b border-[#dcd4c1]">Views</th>
                       <th className="p-4 font-bold border-b border-[#dcd4c1]">Leads</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-[#dcd4c1] bg-white">
                     {(hasDbProps ? dbProperties.slice(0,4) : fallbackListings).map((listing: Listing, i: number) => (
                       <tr key={i} className="hover:bg-[#fffaf2] transition-colors group">
                         <td className="p-4 min-w-[200px]">
                           <div className="font-semibold text-[#2c2a24] truncate">{listing.title || listing.name}</div>
                           <div className="text-sm text-[#6b6658]">{listing.price ? `$${listing.price.toLocaleString()}` : listing.val}</div>
                         </td>
                         <td className="p-4">
                           <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#d4ebd4] text-[#2e522e]">Active</span>
                         </td>
                         <td className="p-4 font-medium text-[#2c2a24]">{hasDbProps ? '842' : listing.vws}</td>
                         <td className="p-4 font-medium text-[#2c2a24]">{hasDbProps ? '3' : listing.lds}</td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            
            {/* Top Performing Listing */}
            <div className="bg-[#2c2a24] rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 flex items-center justify-between">
                 <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2"><Star className="size-5 text-[#dcd4c1]" fill="#dcd4c1" /> Top Performer</h3>
              </div>
              <div className="relative h-48 w-full group">
                 <Image src={hasDbProps && (dbProperties[0] as Listing)?.property_images?.[0] ? ((dbProperties[0] as Listing).property_images || [])[0]?.storage_path || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80"} alt="Top Performer" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#2c2a24] via-[#2c2a24]/40 to-transparent flex items-end p-5">
                    <div className="text-white">
                      <p className="font-semibold font-heading text-lg truncate w-full">{hasDbProps ? (dbProperties[0] as Listing).title : "Beverly Hills Estate"}</p>
                      <p className="text-sm font-medium text-[#dcd4c1]">{hasDbProps ? `$${((dbProperties[0] as Listing).price || 0).toLocaleString()}` : "$14,500,000"}</p>
                    </div>
                 </div>
              </div>
              <div className="grid grid-cols-2 divide-x divide-[#403d35] text-center p-4">
                <div className="px-2">
                  <p className="text-xl font-bold font-heading text-white">4,291</p>
                  <p className="text-[10px] uppercase text-[#a09e97] font-bold tracking-widest mt-1">Total Views</p>
                </div>
                <div className="px-2">
                  <p className="text-xl font-bold font-heading text-white">18</p>
                  <p className="text-[10px] uppercase text-[#a09e97] font-bold tracking-widest mt-1">Inquiries</p>
                </div>
              </div>
            </div>

            {/* Lead Pipeline */}
            <div className="bg-white border border-[#dcd4c1] rounded-xl shadow-sm p-6 space-y-6">
               <div className="flex items-center justify-between border-b border-[#dcd4c1] pb-3">
                 <h3 className="font-heading text-lg font-bold text-[#2c2a24]">Lead Pipeline</h3>
                 <span className="bg-[#f6ead4] text-[#5c5d3f] text-xs font-bold px-2 py-1 rounded">3 New</span>
               </div>
               <div className="space-y-5">
                 {[
                   { name: "Alexandra Croft", action: "Requested Tour", time: "2 hours ago", prop: "Beverly Hills Estate" },
                   { name: "Michael Vance", action: "Sent Message", time: "5 hours ago", prop: "Oceanfront Villa Horizon" },
                   { name: "Priya Sharma", action: "Saved Listing", time: "1 day ago", prop: "The Aurora Penthouse" },
                 ].map((lead, i) => (
                   <div key={i} className="flex gap-4 group cursor-pointer">
                     <div className="w-10 h-10 rounded-full bg-[#f6ead4] flex-shrink-0 flex items-center justify-center font-bold text-[#5c5d3f] group-hover:bg-[#2c2a24] group-hover:text-white transition-colors">
                       {lead.name.charAt(0)}
                     </div>
                     <div className="flex-1 min-w-0">
                       <p className="text-sm font-semibold text-[#2c2a24] truncate">{lead.name}</p>
                       <p className="text-xs text-[#6b6658] font-medium truncate">{lead.action} • {lead.prop}</p>
                       <p className="text-[10px] text-[#a09e97] mt-1 font-semibold uppercase">{lead.time}</p>
                     </div>
                   </div>
                 ))}
               </div>
               <Link href={routes.inquiries} className="block w-full text-center py-2.5 text-xs font-bold uppercase tracking-wider border border-[#dcd4c1] rounded hover:bg-[#f6ead4] text-[#2c2a24] transition-colors mt-2">
                 View All Leads
               </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
