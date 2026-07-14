export type ListingStatus = "draft" | "active" | "under_contract" | "sold" | "archived";
export type PropertyType = "house" | "apartment" | "condo" | "townhouse" | "villa" | "land" | "commercial" | "industrial";

export interface PropertyImage {
  id: string;
  storage_path: string;
  is_cover: boolean;
}

export interface Property {
  id: string;
  agent_id: string;
  category_id: string | null;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  status: ListingStatus;
  type: PropertyType;
  address_line: string;
  city: string;
  state: string;
  zip_code: string | null;
  country: string;
  latitude: number | null;
  longitude: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area_sqft: number | null;
  year_built: number | null;
  amenities: string[];
  is_featured: boolean;
  published_at: string | null;
  deleted_at: string | null;
  created_at: string;
  updated_at: string;
  property_images?: PropertyImage[];
  profiles?: {
    full_name: string;
    avatar_url: string;
    phone: string;
  };
}
