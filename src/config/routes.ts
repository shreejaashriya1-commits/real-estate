export const routes = {
  home: "/",
  properties: "/properties",
  propertyDetail: (slug: string) => `/properties/${slug}`,
  agents: "/agents",
  agentDetail: (slug: string) => `/agents/${slug}`,
  search: "/search",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  dashboard: "/dashboard",
  favorites: "/favorites",
  inquiries: "/inquiries",
  settings: "/settings",
} as const;

export type AppRoute = (typeof routes)[keyof typeof routes];
