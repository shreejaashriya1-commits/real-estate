import { createClient } from "@/lib/supabase/client";
import { type LoginInput, type RegisterInput } from "../schemas/auth.schemas";

/**
 * Client-side authentication service wrapping Supabase auth functions.
 */
export const authService = {
  /**
   * Register a new user with email and password.
   * Supabase auto-triggers `handle_new_user` in DB to create the profile.
   */
  async signUp(input: RegisterInput) {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: input.email,
      password: input.password,
      options: {
        data: {
          full_name: input.fullName,
          role: input.role === "seller" ? "agent" : "user",
        },
        // We handle email confirmation manually if needed, but typically 
        // rely on Next.js absolute URL for redirectTo.
        emailRedirectTo: `${window.location.origin}/api/auth/callback`,
      },
    });

    if (error) throw error;
    return data;
  },

  /**
   * Login with email and password.
   */
  async signIn(input: LoginInput) {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: input.email,
      password: input.password,
    });

    if (error) throw error;
    return data;
  },

  /**
   * Sign out the current user.
   */
  async signOut() {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  /**
   * Send password reset email.
   */
  async resetPasswordForEmail(email: string) {
    const supabase = createClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    if (error) throw error;
  },

  /**
   * Update the user's password (used on reset-password page after clicking the email link).
   */
  async updatePassword(password: string) {
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({
      password,
    });

    if (error) throw error;
  },

  /**
   * Fetch the current authenticated user's profile from the public.profiles table.
   */
  async getProfile() {
    const supabase = createClient();
    
    // Check user securely via getUser
    const { data: { user }, error: sessionError } = await supabase.auth.getUser();
    if (sessionError || !user) return null;

    // Fetch profile
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("auth_user_id", user.id)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return null;
    }

    return data;
  }
};
