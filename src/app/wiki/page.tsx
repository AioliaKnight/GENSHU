import type { Metadata } from "next";
import { getPublicKnowledgeCatalog } from "@/lib/data/knowledgeGraphIndex";
import { WikiEncyclopediaClient } from "@/components/wiki/WikiEncyclopediaClient";
import { SITE_BRAND, SITE_URL } from "@/lib/seoRoutes";

export const dynamic = "force-static";

const WIKI_CANONICAL = `${SITE_URL}/wiki`;
const WIKI_TITLE = "玄樞典籍百科 · 紫微格局・主星・宮位・星宿 | GENSHU";
const WIKI_DESC =
  "玄樞典籍百科：83 條紫微格局、14 主星、十二宮與二十八宿，附白話解說。";

export const metadata: Metadata = {
  title: WIKI_TITLE,
  description: WIKI_DESC,
  keywords: [
    "玄樞百科",
    "紫微斗數格局",
    "十四主星原典",
    "十二宮心法",
    "二十八星宿擇吉",
    "命理百科",
    "GENSHU Wiki",
  ],
  alternates: {
    canonical: WIKI_CANONICAL,
    languages: {
      "zh-Hant": WIKI_CANONICAL,
      "zh-TW": WIKI_CANONICAL,
      "x-default": WIKI_CANONICAL,
    },
  },
  openGraph: {
    type: "website",
    url: WIKI_CANONICAL,
    siteName: SITE_BRAND,
    locale: "zh_TW",
    title: WIKI_TITLE,
    description: WIKI_DESC,
  },
};

export default function WikiPage() {
  const catalog = getPublicKnowledgeCatalog();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${WIKI_CANONICAL}#collection`,
    url: WIKI_CANONICAL,
    name: WIKI_TITLE,
    description: WIKI_DESC,
    inLanguage: "zh-Hant-TW",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_BRAND,
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WikiEncyclopediaClient catalog={catalog} />
    </>
  );
}
