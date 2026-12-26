import type { Metadata } from "next";
import { STORY_SITE_URL, storyPublicPath } from "./storyHost";

export function storyCanonicalUrl(bookSlug?: string, chapterSlug?: string): string {
  const path = storyPublicPath(bookSlug, chapterSlug, true);
  return path === "/" ? `${STORY_SITE_URL}/` : `${STORY_SITE_URL}${path}`;
}

export function buildStoryMetadata(input: {
  title: string;
  description: string;
  bookSlug?: string;
  chapterSlug?: string;
}): Metadata {
  const canonical = storyCanonicalUrl(input.bookSlug, input.chapterSlug);
  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical,
      languages: {
        "zh-Hant": canonical,
        "x-default": canonical,
      },
    },
    openGraph: {
      title: input.title,
      description: input.description,
      url: canonical,
      siteName: "GENSHU · 玄樞",
      locale: "zh_TW",
      type: "website",
    },
  };
}
