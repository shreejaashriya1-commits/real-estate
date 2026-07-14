import { routes } from "@/config/routes";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const mainNavigation: NavItem[] = [
  { label: "Properties", href: routes.properties },
  { label: "Agents", href: routes.agents },
  { label: "Destinations", href: "/destinations" },
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
];

export const footerNavigation = {
  company: [
    { label: "About", href: routes.about },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: routes.contact },
  ],
  properties: [
    { label: "Buy", href: `${routes.properties}?type=buy` },
    { label: "Sell", href: "/list-property" },
    { label: "Rent", href: `${routes.properties}?type=rent` },
  ],
  advisors: [
    { label: "Agents", href: routes.agents },
    { label: "Partnerships", href: "/partnerships" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com/havenestate" },
    { label: "LinkedIn", href: "https://linkedin.com/company/havenestate" },
    { label: "Facebook", href: "https://facebook.com/havenestate" },
  ],
} as const;

export const dashboardNavigation: NavItem[] = [
  { label: "Overview", href: routes.dashboard },
  { label: "Favorites", href: routes.favorites },
  { label: "Inquiries", href: routes.inquiries },
  { label: "Settings", href: routes.settings },
];
