import type { MetadataRoute } from "next";
import { SITE_URL, STUDIO_ROUTES } from "@/lib/seoRoutes";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return STUDIO_ROUTES.map((route) => ({
    url: route.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
