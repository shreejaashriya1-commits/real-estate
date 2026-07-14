import { createClient } from "@/lib/supabase/server";

export const authServerService = {
  async getProfile() {
    const supabase = await createClient();

    // Check user securely
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) return null;

    // Fetch profile
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("auth_user_id", user.id)
      .single();

    if (error) {
      console.error("Error fetching profile on server:", error);
      return null;
    }

    return data;
  }
};
