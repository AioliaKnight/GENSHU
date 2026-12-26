import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { isStoryHostHeader, STORY_SITE_URL } from "@/features/story/lib/storyHost";
import { SITE_URL } from "@/lib/seoRoutes";

/**
 * AI crawler policy (SEO batch D, 2026-12-23): citation yes, training no.
 *
 * GENSHU wants to be found and cited by AI search / answer engines (GEO),
 * but does not consent to its classical-text corpus and editorial content
 * being harvested as foundation-model training data. Each vendor splits
 * these roles into separate robots.txt tokens, so the policy is per-token:
 *
 * ALLOWED — search indexing & user-triggered fetching (citation surface):
 * - OAI-SearchBot    OpenAI: surfaces sites in ChatGPT search results.
 * - ChatGPT-User     OpenAI: fetches a page when a ChatGPT user asks
 *                    (OpenAI notes robots.txt rules may not apply to it).
 * - PerplexityBot    Perplexity: search indexing; vendor states it is not
 *                    used to train foundation models.
 * - Perplexity-User  Perplexity: user-triggered fetch (vendor says it
 *                    generally ignores robots.txt); listed for clarity.
 * - Claude-SearchBot Anthropic: indexing to improve Claude search results.
 * - Claude-User      Anthropic: fetches a page for a Claude user query.
 * - Applebot         Apple: Spotlight / Siri / Safari search indexing.
 *                    (Applebot-Extended below opts out of model training.)
 *
 * DISALLOWED — model training / training-corpus harvesting:
 * - GPTBot             OpenAI: content that may train foundation models.
 * - ClaudeBot          Anthropic: content that may train its models.
 *                      (Not a search bot — Claude-SearchBot is.)
 * - anthropic-ai       Legacy Anthropic token, retired per vendor; kept
 *                      disallowed conservatively in case it resurfaces.
 * - Google-Extended    Google control token (no separate crawler): opts
 *                      out of Gemini training and non-Search grounding.
 *                      Trade-off accepted: no effect on Google Search,
 *                      AI Overviews or AI Mode.
 * - Applebot-Extended  Apple control token (does not crawl): opts out of
 *                      Apple foundation-model training; search unaffected.
 * - CCBot              Common Crawl: open web corpus widely reused as
 *                      training data, so excluded under the same policy.
 *
 * Full table + sources: docs/SEO_CRAWLER_POLICY_AND_SUBMISSION.md
 */
const AI_CITATION_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
  "Applebot",
];

const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
];

// Everything public is crawlable by default; the only Allow needed is the
// /api/mcp exception carved out of the /api/ disallow.
const PRIVATE_DISALLOW = ["/api/", "/login", "/auth/"];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("host");
  if (isStoryHostHeader(host)) {
    return {
      rules: [
        {
          userAgent: "*",
          allow: "/",
          disallow: ["/api/", "/story/"],
        },
        {
          userAgent: AI_TRAINING_CRAWLERS,
          disallow: "/",
        },
      ],
      sitemap: `${STORY_SITE_URL}/sitemap.xml`,
      host: STORY_SITE_URL,
    };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/api/mcp",
        disallow: [...PRIVATE_DISALLOW, "/story", "/story/"],
      },
      {
        userAgent: AI_CITATION_CRAWLERS,
        allow: "/api/mcp",
        disallow: [...PRIVATE_DISALLOW, "/story", "/story/"],
      },
      {
        userAgent: AI_TRAINING_CRAWLERS,
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
