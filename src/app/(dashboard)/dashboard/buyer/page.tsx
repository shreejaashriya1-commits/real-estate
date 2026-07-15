import { authServerService } from "@/features/auth/services/auth.server";
import { createClient } from "@/lib/supabase/server";
import { 
  FileText, Heart, MapPin, Search, UserCircle, 
  Calendar, Bell, ChevronRight, Eye, Star, Settings, TrendingUp
} from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";
import Image from "next/image";
import { BuyerAnalytics } from "@/features/dashboard/buyer-analytics";

export default async function BuyerDashboardPage() {
  const profile = (await authServerService.getProfile()) as { full_name?: string; id?: string; role?: string; created_at?: string } | null;
  const supabase = await createClient();
  
  const { count: activeInquiries } = await supabase.from('leads').select('*', { count: 'exact', head: true }).eq('profile_id', profile?.id || '');
  const { count: savedCount } = await supabase.from('favorites').select('*', { count: 'exact', head: true }).eq('user_id', profile?.id || '');

  // Live properties fetch
  const { data: dbProperties } = await supabase.from('properties').select('id, title, price, city, state, bedrooms, bathrooms, area_sqft, slug, property_images(storage_path)').limit(4);

  const memberSince = profile?.created_at ? new Date(profile.created_at).getFullYear() : "2026";
  const avatarName = profile?.full_name ? profile.full_name.charAt(0) : "B";

    // Emptied static fallbacks constraint

  const displayProperties = dbProperties && dbProperties.length > 0 
    ? dbProperties.map((p: { id: string; title: string; price: number; city: string; state: string; bedrooms: number; bathrooms: number; area_sqft: number; slug: string; property_images: { storage_path: string }[] }) => ({
        id: p.id,
        title: p.title,
        price: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(p.price),
        loc: `${p.city}, ${p.state}`,
        beds: p.bedrooms,
        baths: p.bathrooms,
        area: `${p.area_sqft} sq ft`,
        img: p.property_images?.[0]?.storage_path || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
        slug: p.slug
      }))
    : [];

  return (
    <div className="bg-[#fffaf2] min-h-screen pb-12">
      {/* Hero Welcome Section */}
      <section className="bg-white border-b border-[#dcd4c1] py-12 px-6 sm:px-12">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-[#2c2a24] text-white flex items-center justify-center flex-shrink-0 text-3xl font-heading shadow-xl ring-4 ring-[#f6ead4]">
            {avatarName}
          </div>
          <div className="flex-1 text-center md:text-left space-y-2">
            <h1 className="text-4xl md:text-5xl font-heading font-semibold text-[#2c2a24]">Welcome back, {profile?.full_name || "Guest"}</h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-medium text-[#818263]">
              <span className="flex items-center gap-1.5"><Star className="size-4" /> Exclusive Member</span>
              <span className="px-2 py-0.5 rounded-full bg-[#f6ead4] text-[#5c5d3f]">Since {memberSince}</span>
            </div>
          </div>
          <div className="flex gap-4 md:gap-8 justify-center items-center divide-x divide-[#dcd4c1]">
            <div className="px-4 text-center">
              <p className="text-3xl font-heading font-semibold text-[#2c2a24]">{savedCount || 0}</p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#818263]">Saved</p>
            </div>
            <div className="pl-4 md:pl-8 text-center">
              <p className="text-3xl font-heading font-semibold text-[#2c2a24]">{activeInquiries || 0}</p>
              <p className="text-xs uppercase tracking-wider font-bold text-[#818263]">Inquiries</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 sm:px-12 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Column (Left / Center) */}
          <div className="lg:col-span-2 space-y-10">
            
            {/* Statistics Grid */}
            <section className="space-y-4">
              <h2 className="text-2xl font-heading font-semibold text-[#2c2a24] border-b border-[#dcd4c1] pb-2">Portfolio Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { label: "Saved Properties", value: savedCount || 12, icon: Heart },
                  { label: "Active Inquiries", value: activeInquiries || 2, icon: FileText },
                  { label: "Viewed Properties", value: 34, icon: Eye },
                  { label: "Scheduled Tours", value: 1, icon: Calendar },
                  { label: "Property Alerts", value: 3, icon: Bell },
                  { label: "Contacted Agents", value: 2, icon: UserCircle },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-5 rounded-xl border border-[#dcd4c1] shadow-sm hover:shadow-md transition-shadow group">
                    <stat.icon className="size-5 text-[#818263] mb-3 group-hover:scale-110 transition-transform" />
                    <p className="text-2xl font-semibold text-[#2c2a24]">{stat.value}</p>
                    <p className="text-sm font-medium text-[#6b6658] mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Asset Trajectory Recharts Graph */}
            <section className="space-y-4 bg-white p-8 rounded-2xl border border-[#dcd4c1] shadow-sm">
                <div className="flex items-center justify-between border-b border-[#f0ebe1] pb-4">
                   <div>
                      <h2 className="text-2xl font-heading font-semibold text-[#2c2a24]">Market Exposure Analytics</h2>
                      <p className="text-sm font-medium text-[#6b6658] mt-1">Aggregated trend data for your saved portfolio locations.</p>
                   </div>
                   <div className="px-4 py-2 border border-[#818263] text-[#818263] font-bold text-sm uppercase rounded shadow-sm">YTD Growth +4.2%</div>
                </div>
                <BuyerAnalytics />
            </section>

            {/* Recommended Properties */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#dcd4c1] pb-2">
                <h2 className="text-2xl font-heading font-semibold text-[#2c2a24]">Curated For You</h2>
                <Link href={routes.properties} className="text-sm font-bold uppercase tracking-wider text-[#818263] hover:text-[#5c5d3f] flex items-center gap-1">
                  View All <ChevronRight className="size-4" />
                </Link>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {displayProperties.map((prop: any) => (
                  <div key={prop.id} className="group overflow-hidden rounded-2xl border border-[#dcd4c1] bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image src={prop.img.startsWith('http') ? prop.img : `https://dicvudufenegbymhzaaw.supabase.co/storage/v1/object/public/properties/${prop.img}`} alt={prop.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-1.5 rounded-full hover:bg-[#2c2a24] hover:text-white transition-colors cursor-pointer text-[#2c2a24]">
                        <Heart className="size-4" />
                      </div>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <div>
                        <h3 className="font-semibold text-lg text-[#2c2a24] line-clamp-1">{prop.title}</h3>
                        <p className="flex items-center text-sm font-medium text-[#818263] mt-1"><MapPin className="size-3 mr-1" />{prop.loc}</p>
                      </div>
                      <div className="text-xl font-heading font-semibold text-[#2c2a24] mt-3">{prop.price}</div>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#dcd4c1]/50 text-xs font-semibold text-[#6b6658]">
                        <span>{prop.beds || "-"} BEDS</span>
                        <span>{prop.baths || "-"} BATHS</span>
                        <span>{prop.area}</span>
                      </div>
                      <Link href={`${routes.properties}/${prop.slug}`} className="mt-4 block w-full py-2.5 text-center border border-[#2c2a24] text-sm font-bold text-[#2c2a24] hover:bg-[#2c2a24] hover:text-white transition-colors">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
                {displayProperties.length === 0 && (
                   <div className="col-span-2 text-center p-8 bg-white border border-dashed border-[#dcd4c1] rounded-2xl text-[#6b6658]">
                      No properties found natively at this time.
                   </div>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar (Right) */}
          <div className="space-y-8">
            
            {/* Profile Completion */}
            <div className="bg-white p-6 rounded-2xl border border-[#dcd4c1] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                 <h3 className="font-heading font-semibold text-lg text-[#2c2a24]">Profile Status</h3>
                 <span className="text-xs font-bold text-[#818263]">85% Complete</span>
              </div>
              <div className="w-full bg-[#f0ebe1] rounded-full h-2">
                <div className="bg-[#818263] h-2 rounded-full" style={{ width: "85%" }}></div>
              </div>
              <p className="text-xs font-medium text-[#6b6658]">Verify your phone number to secure premium viewing priority.</p>
              <button className="text-xs font-bold uppercase tracking-wider text-[#2c2a24] border border-[#dcd4c1] py-2 w-full rounded hover:bg-[#f6ead4] transition">Complete Profile</button>
            </div>
            
            {/* Notifications */}
            <div className="bg-white p-6 rounded-2xl border border-[#dcd4c1] shadow-sm space-y-4 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-24 h-24 bg-[#818263]/5 rounded-bl-full"></div>
               <h3 className="font-heading font-semibold text-lg text-[#2c2a24] relative z-10 flex items-center gap-2"><Bell className="size-4" /> Notifications</h3>
               <div className="space-y-3 relative z-10">
                 <div className="flex gap-3 items-start pb-3 border-b border-[#f0ebe1] last:border-0 last:pb-0">
                    <div className="w-2 h-2 rounded-full bg-[#818263] mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-semibold text-[#2c2a24]">Price Reduction Alert</p>
                      <p className="text-xs text-[#6b6658]">The Sapphire Estate dropped by 2.5%.</p>
                      <p className="text-[10px] uppercase font-bold text-[#a09e97] mt-1">1H AGO</p>
                    </div>
                 </div>
                 <div className="flex gap-3 items-start pb-3 border-b border-[#f0ebe1] last:border-0 last:pb-0">
                    <div className="w-2 h-2 rounded-full bg-[#818263] mt-1.5 flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-semibold text-[#2c2a24]">Tour Confirmed</p>
                      <p className="text-xs text-[#6b6658]">Your viewing for Aurora Penthouse is set.</p>
                      <p className="text-[10px] uppercase font-bold text-[#a09e97] mt-1">2H AGO</p>
                    </div>
                 </div>
               </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-2xl border border-[#dcd4c1] shadow-sm space-y-4">
              <h3 className="font-heading font-semibold text-lg text-[#2c2a24]">Quick Actions</h3>
              <div className="space-y-2">
                <Link href={routes.properties} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f6ead4] text-[#2c2a24] transition-colors font-medium text-sm">
                  <Search className="size-4 text-[#818263]" /> Browse Properties
                </Link>
                <Link href={routes.agents} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f6ead4] text-[#2c2a24] transition-colors font-medium text-sm">
                  <UserCircle className="size-4 text-[#818263]" /> Contact Advisor
                </Link>
                <Link href={routes.contact} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f6ead4] text-[#2c2a24] transition-colors font-medium text-sm">
                  <Calendar className="size-4 text-[#818263]" /> Schedule Viewing
                </Link>
                <Link href={routes.favorites} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f6ead4] text-[#2c2a24] transition-colors font-medium text-sm">
                  <Heart className="size-4 text-[#818263]" /> Saved Homes
                </Link>
                <Link href={routes.settings} className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#f6ead4] text-[#2c2a24] transition-colors font-medium text-sm">
                  <Settings className="size-4 text-[#818263]" /> Profile Settings
                </Link>
              </div>
            </div>

            {/* Recent Activity Timeline */}
            <div className="bg-white p-6 rounded-2xl border border-[#dcd4c1] shadow-sm space-y-6">
              <h3 className="font-heading font-semibold text-lg text-[#2c2a24]">Recent Activity</h3>
              <div className="relative pl-6 space-y-6 border-l-2 border-[#f6ead4]">
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 p-1 bg-white border-2 border-[#818263] rounded-full"><Eye className="size-3 text-[#2c2a24]" /></span>
                  <p className="text-sm font-semibold text-[#2c2a24]">Property Viewed</p>
                  <p className="text-xs text-[#6b6658]">The Sapphire Estate • 2h ago</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 p-1 bg-white border-2 border-[#818263] rounded-full"><Heart className="size-3 text-[#2c2a24]" /></span>
                  <p className="text-sm font-semibold text-[#2c2a24]">Property Saved</p>
                  <p className="text-xs text-[#6b6658]">Oceanfront Villa Horizon • 1d ago</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 p-1 bg-white border-2 border-[#818263] rounded-full"><FileText className="size-3 text-[#2c2a24]" /></span>
                  <p className="text-sm font-semibold text-[#2c2a24]">Inquiry Submitted</p>
                  <p className="text-xs text-[#6b6658]">Chateau de Lumiere • 3d ago</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 p-1 bg-white border-2 border-[#818263] rounded-full"><Calendar className="size-3 text-[#2c2a24]" /></span>
                  <p className="text-sm font-semibold text-[#2c2a24]">Tour Requested</p>
                  <p className="text-xs text-[#6b6658]">The Aurora Penthouse • 1w ago</p>
                </div>
              </div>
            </div>

            {/* Market Insights Section */}
            <div className="bg-[#2c2a24] text-[#fffaf2] p-6 rounded-2xl shadow-sm space-y-5">
              <div className="flex items-center gap-2">
                <TrendingUp className="size-5 text-[#dcd4c1]" />
                <h3 className="font-heading font-semibold text-lg text-white">Market Insights</h3>
              </div>
              <div className="space-y-4 pt-2">
                <div>
                  <p className="text-xs uppercase tracking-wider font-bold text-[#a09e97]">Avg Luxury Price</p>
                  <p className="text-xl font-heading text-white mt-1">$14.2M <span className="text-xs text-green-400">↑ 2.4%</span></p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider font-bold text-[#a09e97]">Trending Region</p>
                  <p className="text-xl font-heading text-white mt-1">Beverly Hills</p>
                </div>
                <Link href="#" className="inline-block border-b border-[#a09e97] text-sm text-[#a09e97] hover:text-white hover:border-white transition-colors pb-0.5 mt-2">
                  View full market report →
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
