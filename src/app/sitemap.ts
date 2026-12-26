import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { TAROT_78_DECK } from "@/features/tarot/core";
import { listPublishedChapters, listStoryBooks } from "@/features/story/lib/storyRepository";
import { isStoryHostHeader, STORY_SITE_URL } from "@/features/story/lib/storyHost";
import {
  CORE_PUBLIC_ROUTES,
  LEGAL_CONTENT_LASTMOD,
  SITE_RELEASE_LASTMOD,
  SITE_URL,
  STANDALONE_CHILD_APPS,
  STUDIO_ROUTES,
  TAROT_CARD_CONTENT_LASTMOD,
  WIKI_ARTICLE_CONTENT_LASTMOD,
  langAlternates,
} from "@/lib/seoRoutes";
import { WIKI_ARTICLES } from "@/lib/wikiArticles";

function withLangAlternates(path: string) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    url,
    alternates: { languages: langAlternates(url) },
  };
}

function storyHostSitemap(): MetadataRoute.Sitemap {
  const books = listStoryBooks();
  const entries: MetadataRoute.Sitemap = [
    {
      url: `${STORY_SITE_URL}/`,
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
  for (const book of books) {
    entries.push({
      url: `${STORY_SITE_URL}/${book.slug}`,
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.9,
    });
    for (const chapter of listPublishedChapters(book.slug)) {
      entries.push({
        url: `${STORY_SITE_URL}/${book.slug}/${chapter.chapterSlug}`,
        lastModified: chapter.publishedAt || SITE_RELEASE_LASTMOD,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }
  return entries;
}

// /home is intentionally absent: PWA app launcher, noindex,follow (batch D).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("host");
  if (isStoryHostHeader(host)) {
    return storyHostSitemap();
  }
  return [
    {
      ...withLangAlternates("/"),
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      ...withLangAlternates("/brand"),
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      ...withLangAlternates("/onboarding"),
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.88,
    },
    {
      ...withLangAlternates("/wiki"),
      lastModified: WIKI_ARTICLE_CONTENT_LASTMOD,
      changeFrequency: "weekly",
      priority: 0.86,
    },
    ...CORE_PUBLIC_ROUTES.map((route) => ({
      ...withLangAlternates(route.path),
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...STANDALONE_CHILD_APPS.map((app) => ({
      ...withLangAlternates(app.path),
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: app.changeFrequency,
      priority: app.priority,
    })),
    ...STUDIO_ROUTES.map((route) => ({
      ...withLangAlternates(route.path),
      lastModified: SITE_RELEASE_LASTMOD,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...WIKI_ARTICLES.map((article) => ({
      ...withLangAlternates(`/wiki/${article.slug}`),
      lastModified: WIKI_ARTICLE_CONTENT_LASTMOD,
      changeFrequency: "monthly" as const,
      priority: article.kind === "pattern" ? 0.72 : 0.76,
    })),
    ...TAROT_78_DECK.map((card) => ({
      ...withLangAlternates(`/tarot-app/cards/${card.id}`),
      lastModified: TAROT_CARD_CONTENT_LASTMOD,
      changeFrequency: "monthly" as const,
      priority: card.suit === "major" ? 0.84 : 0.78,
    })),
    {
      ...withLangAlternates("/privacy"),
      lastModified: LEGAL_CONTENT_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      ...withLangAlternates("/terms"),
      lastModified: LEGAL_CONTENT_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      ...withLangAlternates("/support"),
      lastModified: LEGAL_CONTENT_LASTMOD,
      changeFrequency: "monthly",
      priority: 0.65,
    },
  ];
}
