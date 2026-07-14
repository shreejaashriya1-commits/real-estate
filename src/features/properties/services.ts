import { createClient } from "@/lib/supabase/client";
import { type SupabaseClient } from "@supabase/supabase-js";
import type { Property } from "./types";

interface PropertyFilters {
  isFeatured?: boolean;
  city?: string;
  type?: string;
  status?: string;
  limit?: number;
}

// Note: For SSR, you should pass a server Supabase client to this function, 
// or create a server-side variation.
export async function getProperties(supabaseClient: SupabaseClient | null | undefined, filters?: PropertyFilters) {
  const supabase = supabaseClient || createClient();
  let query = supabase.from('properties').select('*, property_images(id, storage_path, is_cover)').is('deleted_at', null);

  if (filters?.status) {
    query = query.eq('status', filters.status);
  } else {
    query = query.eq('status', 'active');
  }
  
  if (filters?.isFeatured !== undefined) query = query.eq('is_featured', filters.isFeatured);
  if (filters?.city) query = query.ilike('city', `%${filters.city}%`);
  if (filters?.type) query = query.eq('type', filters.type);
  if (filters?.limit) query = query.limit(filters.limit);
  
  const { data, error } = await query.order('created_at', { ascending: false });
  if (error) throw error;
  return data as Property[];
}

export async function getPropertyBySlug(supabaseClient: SupabaseClient | null | undefined, slug: string) {
  const supabase = supabaseClient || createClient();
  const { data, error } = await supabase
    .from('properties')
    .select('*, profiles(full_name, avatar_url, phone), property_images(id, storage_path, is_cover)')
    .eq('slug', slug)
    .is('deleted_at', null)
    .single();
    
  if (error) throw error;
  return data as Property;
}

export function getImageUrl(supabaseClient: SupabaseClient | null | undefined, storagePath: string) {
  if (storagePath.startsWith("http")) return storagePath;
  const supabase = supabaseClient || createClient();
  const { data } = supabase.storage.from('property-images').getPublicUrl(storagePath);
  return data.publicUrl;
}
