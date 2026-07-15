import { createClient } from "@/lib/supabase/client";
import { type SupabaseClient } from "@supabase/supabase-js";
import { getImageUrl } from "@/features/properties/services";

export interface DashboardAgent {
  id: string;
  name: string;
  image: string;
  position: string;
  experience: string;
  propertiesSold: number;
  sales: string;
  languages: string[];
  bio: string;
  specialization: string;
  social_links: { linkedin: string; instagram: string; twitter?: string };
  certifications: string[];
  testimonials: Array<{ text: string; author: string }>;
}

const FALLBACK_AVATARS = [
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
];

function parseAgentProfile(profile: any, supabaseUrlResolver: SupabaseClient, index: number = 0): DashboardAgent {
  const name = profile.full_name || "Unknown Agent";
  return {
    id: profile.id,
    name,
    image: profile.avatar_url ? getImageUrl(supabaseUrlResolver, profile.avatar_url) : FALLBACK_AVATARS[index % FALLBACK_AVATARS.length],
    position: "Senior Global Advisor",
    experience: "10+ Years",
    propertiesSold: 45,
    sales: "$150M+",
    languages: ["English", "French"],
    bio: profile.bio || "An exceptional advisor specializing in ultra-luxury global portfolios.",
    specialization: (profile.specialties && profile.specialties[0]) || "Luxury Estates",
    social_links: { linkedin: "#", instagram: "#" },
    certifications: profile.specialties || ["Licensed Real Estate Broker", "Global Luxury Specialist"],
    testimonials: [
      { text: "Executed our portfolio acquisition flawlessly.", author: "Global Investment Fund" }
    ]
  };
}

export async function getAgents(supabaseClient: SupabaseClient | null | undefined): Promise<DashboardAgent[]> {
  const supabase = supabaseClient || createClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'agent')
    .is('deleted_at', null)
    .order('full_name', { ascending: true });
    
  if (error) throw error;
  return (data || []).map((p, i) => parseAgentProfile(p, supabase, i));
}

export async function getAgentBySlug(supabaseClient: SupabaseClient | null | undefined, slug: string): Promise<DashboardAgent | null> {
  const supabase = supabaseClient || createClient();
  const rawName = decodeURIComponent(slug).replace(/-/g, ' ');
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'agent')
    .ilike('full_name', rawName)
    .is('deleted_at', null)
    .limit(1)
    .single();
    
  if (error) {
    if (error.code === 'PGRST116') return null; // No rows found
    throw error;
  }
  
  return parseAgentProfile(data, supabase);
}
