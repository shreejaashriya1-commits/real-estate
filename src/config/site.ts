export const siteConfig = {
  name: "Haven Estate",
  tagline: "Curated luxury living, redefined.",
  description:
    "Discover exceptional residences, private estates, and architectural masterpieces with Haven Estate — your gateway to luxury real estate.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ogImage: "/og-image.jpg",
  links: {
    instagram: "https://instagram.com/havenestate",
    linkedin: "https://linkedin.com/company/havenestate",
  },
  contact: {
    email: "concierge@havenestate.com",
    phone: "+1 (555) 000-0000",
  },
} as const;
