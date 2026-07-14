export type DBJson =
  | string
  | number
  | boolean
  | null
  | { [key: string]: DBJson }
  | DBJson[]

export type Database = {
  public: {
    Enums: {
      app_role: "user" | "agent" | "admin";
    };
    Tables: {
      profiles: {
        Row: {
          id?: string;
          auth_user_id: string;
          full_name?: string | null;
          email?: string | null;
          role?: Database["public"]["Enums"]["app_role"] | null;
          created_at?: string | null;
        };
        Insert: {
          auth_user_id: string;
          full_name?: string | null;
          email?: string | null;
          role?: Database["public"]["Enums"]["app_role"] | null;
        };
        Update: {
          full_name?: string | null;
          email?: string | null;
          role?: Database["public"]["Enums"]["app_role"] | null;
        };
      };
      [key: string]: unknown;
    };
    Functions: { [key: string]: unknown };
    Views: { [key: string]: unknown };
    CompositeTypes: { [key: string]: unknown };
  };
}

export type DatabaseWithoutInternals = Database
