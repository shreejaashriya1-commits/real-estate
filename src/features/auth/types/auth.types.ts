import type { User, Session } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

// Extract enum and row types from the generated Database types
export type AppRole = Database["public"]["Enums"]["app_role"];
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];

export type AuthState = {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  isLoading: boolean;
  error: Error | null;
};

export type AuthContextProps = {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  role: AppRole | null;
  isLoading: boolean;
  signOut: () => Promise<void>;
};
