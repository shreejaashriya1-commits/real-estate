import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { routes } from "@/config/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    routes.home,
    routes.properties,
    routes.agents,
    routes.search,
    routes.about,
    routes.contact,
  ];

  return staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === routes.home ? "weekly" : "monthly",
    priority: route === routes.home ? 1 : 0.8,
  }));
}
