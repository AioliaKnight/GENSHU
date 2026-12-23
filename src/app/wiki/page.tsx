import type { Metadata } from "next";
import Link from "next/link";
import { getPublicKnowledgeCatalog } from "@/lib/data/knowledgeGraphIndex";
import { WikiEncyclopediaClient } from "@/components/wiki/WikiEncyclopediaClient";
import { SITE_BRAND, SITE_URL } from "@/lib/seoRoutes";
import { WIKI_ARTICLE_GROUPS } from "@/lib/wikiArticles";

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
      <section
        aria-label="百科文章目錄"
        className="relative bg-[var(--bg-page)] text-[var(--text-main)]"
      >
        <div className="mx-auto w-full max-w-3xl px-5 pb-24 pt-4 sm:px-8">
          <div className="border-t border-[var(--border-subtle)] pt-12">
            <h2 className="font-serif-editorial text-[24px] font-medium leading-snug tracking-wide">
              百科文章目錄
            </h2>
            <p className="mt-4 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
              每一個格局、主星、宮位與星宿都有自己的一頁：定義、特徵、生活對照，以及不同流派並列的看法。挑一個你好奇的名字，慢慢讀。
            </p>
            {WIKI_ARTICLE_GROUPS.map((group) => (
              <div key={group.kind} className="mt-10">
                <h3 className="font-serif-editorial text-[18px] font-medium tracking-wide">
                  {group.label}
                  <span className="ml-2 text-[13.5px] text-[var(--text-muted)]">
                    {group.articles.length} 篇
                  </span>
                </h3>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                  {group.articles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={`/wiki/${article.slug}`}
                        className="flex min-h-[44px] items-center text-[14.5px] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-brand)]"
                      >
                        {article.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
