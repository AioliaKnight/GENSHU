import type { Metadata } from "next";
import { getPublicKnowledgeCatalog } from "@/lib/data/knowledgeGraphIndex";
import { WikiEncyclopediaClient } from "@/components/wiki/WikiEncyclopediaClient";
import { SITE_BRAND, SITE_URL } from "@/lib/seoRoutes";

export const dynamic = "force-static";

const WIKI_CANONICAL = `${SITE_URL}/wiki`;
const WIKI_TITLE = "玄樞公開典籍知識圖譜百科 · 83 紫微格局・14 主星・12 宮位・28 星宿 | GENSHU";
const WIKI_DESC =
  "GENSHU 玄樞公開命理知識圖譜：收錄 83 條紫微斗數古典格局（成格、破格與救應）、14 主星原典、十二宮心法、六大人生專論軸線與二十八宿擇吉典籍。";

export const metadata: Metadata = {
  title: WIKI_TITLE,
  description: WIKI_DESC,
  keywords: [
    "玄樞百科",
    "紫微斗數格局",
    "十四主星原典",
    "十二宮心法",
    "二十八星宿擇吉",
    "公開命理知識圖譜",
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
