import type { MetadataRoute } from "next";
import { SITE_URL, STUDIO_ROUTES } from "@/lib/seoRoutes";

function withLangAlternates(path: string) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    url,
    alternates: {
      languages: {
        "zh-Hant": url,
        "zh-TW": url,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      ...withLangAlternates("/"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      ...withLangAlternates("/home"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.92,
    },
    {
      ...withLangAlternates("/brand"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      ...withLangAlternates("/onboarding"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    ...STUDIO_ROUTES.map((route) => ({
      ...withLangAlternates(route.path),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    {
      ...withLangAlternates("/privacy"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      ...withLangAlternates("/terms"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      ...withLangAlternates("/support"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];
}
