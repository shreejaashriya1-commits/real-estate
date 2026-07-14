export const PROPERTY_TYPES = [
  "estate",
  "penthouse",
  "villa",
  "townhouse",
  "waterfront",
] as const;

export const PRICE_RANGES = [
  { label: "Under $2M", min: 0, max: 2_000_000 },
  { label: "$2M – $5M", min: 2_000_000, max: 5_000_000 },
  { label: "$5M – $10M", min: 5_000_000, max: 10_000_000 },
  { label: "$10M+", min: 10_000_000, max: null },
] as const;

export const QUERY_KEYS = {
  properties: ["properties"] as const,
  property: (slug: string) => ["properties", slug] as const,
  agents: ["agents"] as const,
  agent: (slug: string) => ["agents", slug] as const,
  favorites: ["favorites"] as const,
  inquiries: ["inquiries"] as const,
} as const;
