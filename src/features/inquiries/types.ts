export type LeadStatus = "new" | "contacted" | "qualified" | "negotiating" | "closed_won" | "closed_lost";
export type LeadSource = "website" | "referral" | "social_media" | "walk_in" | "phone" | "other";

export interface Lead {
  id: string;
  property_id: string | null;
  user_id: string | null;
  agent_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  status: LeadStatus;
  source: LeadSource;
  created_at: string;
  updated_at: string;
}

export type LeadInsert = Omit<Lead, "id" | "status" | "source" | "created_at" | "updated_at">;
