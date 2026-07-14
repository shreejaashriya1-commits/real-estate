import { createClient } from "@/lib/supabase/client";
import type { LeadInsert } from "./types";

export async function submitInquiry(lead: LeadInsert) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('leads')
    .insert([{
      ...lead,
      source: 'website'
    }] as never)
    .select()
    .single();

  if (error) throw error;
  return data;
}
