"use server";

import { createClient } from "@/lib/supabase/server";

export async function toggleFavorite(propertyId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { success: false, error: "Must be logged in to save properties" };

  const { data: existing } = (await supabase
    .from("saved_properties")
    .select("id")
    .eq("user_id", user.id)
    .eq("property_id", propertyId)
    .single()) as { data: { id?: string } | null };

  if (existing && existing.id) {
    await supabase.from("saved_properties").delete().eq("id", existing.id);
    return { success: true, action: "removed" };
  } else {
    await supabase.from("saved_properties").insert([
      { user_id: user.id, property_id: propertyId }
    ] as never[]);
    return { success: true, action: "added" };
  }
}
