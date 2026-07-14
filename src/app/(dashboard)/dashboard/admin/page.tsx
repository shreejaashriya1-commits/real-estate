import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { 
  Users, Building2, DollarSign, Activity, 
  Database, ShieldCheck, Mail, ArrowUpRight, BarChart3, Clock, AlertCircle
} from "lucide-react";
import Link from "next/link";
import { authServerService } from "@/features/auth/services/auth.server";
import { AdminAnalytics } from "@/features/dashboard/admin-analytics";

export default async function AdminDashboardPage() {
  const profile = await authServerService.getProfile();
  if (!profile) redirect("/login");

  const supabase = await createClient();
  // Real DB Checks
  const { data: dbLeads, count: dbTotalLeads } = (await supabase.from('leads').select('*', { count: 'exact' }).order('created_at', { ascending: false }).limit(5)) as unknown as { data: Record<string, unknown>[], count: number };
  const { count: dbTotalProperties } = (await supabase.from('properties').select('*', { count: 'exact', head: true })) as unknown as { count: number };
  const { data: dbUsers, count: dbTotalUsers } = await supabase.from('profiles').select('*', { count: 'exact', head: false }).order('created_at', { ascending: false }).limit(5);

  const hasData = (dbTotalUsers || 0) > 0;

  // Fallbacks for dense UI presentation
  const fallbackKpis = [
    { title: "Total Users", val: "1,248", sub: "+48 this week", icon: Users },
    { title: "Active Agents", val: "142", sub: "+5 this week", icon: ShieldCheck },
    { title: "Listed Properties", val: "842", sub: "12 pending review", icon: Building2 },
    { title: "Total Leads", val: "5,190", sub: "342 this month", icon: Mail },
    { title: "Network Revenue", val: "$482M", sub: "Aggregated sum", icon: DollarSign },
  ];

  const sysHealth = [
    { label: "Database Core", status: "Healthy", ping: "12ms", icon: Database },
    { label: "Storage API", status: "Healthy", ping: "24ms", icon: Activity },
    { label: "Edge Functions", status: "Degraded", ping: "180ms", icon: AlertCircle },
  ];

  const fallbackLeads = [
    { id: "1", name: "David Chen", email: "david.c@example.com", status: "NEW" },
    { id: "2", name: "Elena Rostova", email: "elena.r@example.com", status: "CONTACTED" },
    { id: "3", name: "Mark Sterling", email: "m.sterling@example.com", status: "PENDING" },
  ];

  const fallbackUsers = [
    { id: "1", full_name: "Sarah Jenkins", role: "buyer", created_at: "2 hours ago" },
    { id: "2", full_name: "James Wilson Esq.", role: "agent", created_at: "5 hours ago" },
    { id: "3", full_name: "Amanda Chen", role: "seller", created_at: "1 day ago" },
  ];

  return (
    <div className="bg-[#fcf9f2] min-h-screen pb-20 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-[#dcd4c1] pb-6">
          <div>
            <h1 className="text-3xl font-heading font-bold text-[#2c2a24]">Platform Administration</h1>
            <p className="text-[#6b6658] mt-1 pr-4">Global overview of network users, premium properties, and revenue generation.</p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-3">
             <button className="bg-white border border-[#dcd4c1] text-[#2c2a24] px-4 py-2 rounded font-semibold text-sm hover:bg-[#fffaf2] transition">
               Export Report
             </button>
             <button className="bg-[#2c2a24] text-white px-4 py-2 rounded font-semibold text-sm hover:bg-[#403d35] transition">
               System Config
             </button>
          </div>
        </div>

        {/* Global KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {fallbackKpis.map((kpi, idx) => (
            <div key={idx} className="bg-white p-5 rounded-xl border border-[#dcd4c1] shadow-sm flex flex-col justify-between">
               <div className="flex justify-between items-start mb-2">
                 <h3 className="text-xs font-bold text-[#818263] uppercase tracking-wider">{kpi.title}</h3>
                 <kpi.icon className="size-4 text-[#818263]" />
               </div>
               <div>
                  <p className="text-2xl font-heading font-bold text-[#2c2a24]">{hasData && idx === 0 ? dbTotalUsers : hasData && idx === 2 ? dbTotalProperties : hasData && idx === 3 ? dbTotalLeads : kpi.val}</p>
                  <p className="text-[10px] uppercase font-bold text-[#a09e97] mt-1">{kpi.sub}</p>
               </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Visual Data */}
          <div className="lg:col-span-2 space-y-8">
             
             {/* Platform Analytics Wide Chart */}
             <div className="bg-white border border-[#dcd4c1] rounded-xl shadow-sm p-6 overflow-hidden">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-heading text-lg font-bold text-[#2c2a24] flex items-center gap-2">
                    <BarChart3 className="size-5 text-[#818263]" /> Traffic & Lead Volume
                  </h3>
                  <select className="bg-[#fcf9f2] border border-[#dcd4c1] text-xs font-bold px-2 py-1 rounded text-[#5c5d3f]">
                    <option>Year to Date</option>
                    <option>Last 30 Days</option>
                  </select>
               </div>
               
               <div className="h-[280px] w-full relative px-2">
                 <AdminAnalytics />
               </div>
               <div className="flex justify-center gap-6 mt-6 pt-4 border-t border-[#f0ebe1]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#6b6658]">
                    <span className="w-3 h-3 rounded bg-[#e4dfd4]"></span> Network Traffic
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#6b6658]">
                    <span className="w-3 h-3 rounded bg-[#2c2a24]"></span> Qualified Leads
                  </div>
               </div>
             </div>

             {/* Split Tables: Users & Properties */}
             <div className="grid md:grid-cols-2 gap-8">
               
               {/* Users */}
               <div className="bg-white border border-[#dcd4c1] rounded-xl shadow-sm overflow-hidden">
                 <div className="p-4 border-b border-[#dcd4c1] bg-[#fffaf2] flex justify-between items-center">
                    <h3 className="font-heading font-bold text-[#2c2a24]">Recent User Registrations</h3>
                    <Link href="#" className="text-xs font-bold text-[#818263] hover:text-[#2c2a24]">View All</Link>
                 </div>
                 <div className="p-0">
                    {(hasData && dbUsers && dbUsers.length > 0 ? dbUsers : fallbackUsers).map((u: { full_name?: string; email?: string; created_at?: string; role?: string }, i: number) => (
                      <div key={i} className="p-4 border-b border-[#f0ebe1] hover:bg-[#fffaf2] flex items-center justify-between">
                         <div>
                           <p className="text-sm font-semibold text-[#2c2a24]">{u.full_name || 'Anonymous'}</p>
                           <p className="text-xs text-[#6b6658] uppercase font-bold tracking-wider mt-0.5">{u.role || 'buyer'}</p>
                         </div>
                         <div className="text-xs text-[#a09e97] flex items-center gap-1">
                           <Clock className="size-3" /> {u.created_at || 'Just now'}
                         </div>
                      </div>
                    ))}
                 </div>
               </div>

               {/* Leads */}
               <div className="bg-white border border-[#dcd4c1] rounded-xl shadow-sm overflow-hidden">
                 <div className="p-4 border-b border-[#dcd4c1] bg-[#fffaf2] flex justify-between items-center">
                    <h3 className="font-heading font-bold text-[#2c2a24]">Recent Inquiries</h3>
                    <Link href="/inquiries" className="text-xs font-bold text-[#818263] hover:text-[#2c2a24]">View All</Link>
                 </div>
                 <div className="p-0">
                    {(hasData && dbLeads && dbLeads.length > 0 ? dbLeads : fallbackLeads).map((l: { name?: string; email?: string; status?: string; created_at?: string }, i: number) => (
                      <div key={i} className="p-4 border-b border-[#f0ebe1] hover:bg-[#fffaf2] flex items-center justify-between">
                         <div className="overflow-hidden">
                           <p className="text-sm font-semibold text-[#2c2a24] truncate">{l.name}</p>
                           <p className="text-xs text-[#6b6658] truncate mt-0.5">{l.email}</p>
                         </div>
                         <span className="text-[9px] uppercase tracking-widest font-bold bg-[#f6ead4] text-[#5c5d3f] px-2 py-1 rounded">
                           {l.status}
                         </span>
                      </div>
                    ))}
                 </div>
               </div>

             </div>

          </div>

          {/* Sidebar Area */}
          <div className="space-y-8">
            
            {/* System Health */}
            <div className="bg-[#2c2a24] rounded-xl shadow-sm p-6 text-white border border-[#403d35]">
              <h3 className="font-heading text-lg font-bold mb-6 flex items-center gap-2">
                <ShieldCheck className="size-5 text-[#dcd4c1]" /> System Health
              </h3>
              <div className="space-y-4">
                 {sysHealth.map((sys, idx) => (
                   <div key={idx} className="flex justify-between items-center pb-4 border-b border-[#403d35] last:border-0 last:pb-0">
                      <div className="flex items-center gap-3">
                         <div className={`p-2 rounded bg-opacity-20 ${sys.status === 'Healthy' ? 'bg-[#dcd4c1] text-[#f6ead4]' : 'bg-red-400 text-red-300'}`}>
                           <sys.icon className="size-4" />
                         </div>
                         <div>
                            <p className="text-sm font-semibold">{sys.label}</p>
                            <p className="text-[10px] uppercase tracking-wider text-[#a09e97] mt-0.5">{sys.status}</p>
                         </div>
                      </div>
                      <div className="text-xs font-mono text-[#a09e97]">{sys.ping}</div>
                   </div>
                 ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white border border-[#dcd4c1] rounded-xl shadow-sm p-6">
              <h3 className="font-heading text-lg font-bold text-[#2c2a24] border-b border-[#dcd4c1] pb-3 mb-4">Admin Actions</h3>
              <div className="space-y-2">
                 {['Manage All Users', 'Review Pending Listings', 'Platform Settings', 'Global SEO Config'].map((action, i) => (
                   <button key={i} className="w-full flex items-center justify-between p-3 rounded hover:bg-[#fffaf2] transition-colors border border-transparent hover:border-[#dcd4c1] text-left group">
                      <span className="text-sm font-semibold text-[#5c5d3f]">{action}</span>
                      <ArrowUpRight className="size-4 text-[#a09e97] group-hover:text-[#2c2a24] transition-colors" />
                   </button>
                 ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
