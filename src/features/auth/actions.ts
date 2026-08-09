"use server";

import { createClient } from "@supabase/supabase-js";
import { RegisterInput } from "./schemas/auth.schemas";

export async function adminSignUpRoute(input: RegisterInput) {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
    }
    if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY");
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    const adminAuthClient = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { data, error } = await adminAuthClient.auth.admin.createUser({
      email: input.email,
      password: input.password,
      email_confirm: true,
      user_metadata: {
        full_name: input.fullName,
        role: input.role === "seller" ? "agent" : "user",
      },
    });

    if (error) {
      return { error: error.message };
    }

    return { success: true };
  } catch (e: any) {
    return { error: e.message || "An unexpected error occurred." };
  }
}
