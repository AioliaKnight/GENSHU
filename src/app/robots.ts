import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seoRoutes";

const AI_SEARCH_CRAWLERS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
];

const PUBLIC_ALLOW_PATHS = ["/", "/wiki", "/tarot-app", "/llms.txt", "/llms-full.txt", "/api/mcp"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_ALLOW_PATHS,
        disallow: ["/api/", "/login", "/auth/"],
      },
      ...AI_SEARCH_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: PUBLIC_ALLOW_PATHS,
        disallow: ["/api/", "/login", "/auth/"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
