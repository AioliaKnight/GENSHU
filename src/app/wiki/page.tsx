import type { Metadata } from "next";
import Link from "next/link";
import { WikiEncyclopediaClient } from "@/components/wiki/WikiEncyclopediaClient";
import { SITE_BRAND, SITE_URL, langAlternates } from "@/lib/seoRoutes";
import { WIKI_ARTICLE_GROUPS, WIKI_ARTICLES } from "@/lib/wikiArticles";
import { buildWikiEncyclopediaCatalog } from "@/lib/wikiCatalog";

export const dynamic = "force-static";

const WIKI_CANONICAL = `${SITE_URL}/wiki`;
const WIKI_TITLE = "命理百科・紫微格局、術語與全典籍檢索";
const WIKI_DESC =
  "八十三條紫微格局、十四主星、十二宮位、二十八星宿、六大專論、跨系統術語與全典籍即時檢索。成格條件、能量狀態與生活對照都寫清楚，每一頁都能分享給朋友一起討論。";

export const metadata: Metadata = {
  title: WIKI_TITLE,
  description: WIKI_DESC,
  keywords: [
    "玄樞百科",
    "紫微斗數格局",
    "十四主星原典",
    "十二宮心法",
    "二十八星宿擇吉",
    "命理術語白話",
    "公開命理知識圖譜",
    "GENSHU Wiki",
  ],
  alternates: {
    canonical: WIKI_CANONICAL,
    languages: langAlternates(WIKI_CANONICAL),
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
  const catalog = buildWikiEncyclopediaCatalog();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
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
      },
      {
        "@type": "DefinedTermSet",
        "@id": `${WIKI_CANONICAL}#termset`,
        name: "玄樞百科詞條",
        url: WIKI_CANONICAL,
        inLanguage: "zh-Hant-TW",
        hasDefinedTerm: WIKI_ARTICLES.map((article) => ({
          "@type": "DefinedTerm",
          name: article.name,
          description: article.description,
          url: `${SITE_URL}/wiki/${article.slug}`,
          inDefinedTermSet: `${WIKI_CANONICAL}#termset`,
        })),
      },
    ],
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
        className="relative bg-[var(--bg-page)] text-[var(--text-main)] px-4 pb-10 pt-2 sm:px-6 lg:px-10"
      >
        <div className="mx-auto w-full max-w-6xl surface-card rounded-xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-5">
          <div className="space-y-1.5 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif-editorial flex items-center gap-2.5 text-xl sm:text-2xl font-medium tracking-wide text-[var(--text-main)] before:h-5 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
                百科專頁索引目錄
              </h2>
              <span className="text-[11.5px] font-mono px-2.5 py-0.5 rounded-full pill-gold font-medium">
                {WIKI_ARTICLE_GROUPS.reduce((sum, g) => sum + g.articles.length, 0)} 篇獨立條目
              </span>
            </div>
            <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)] max-w-3xl">
              每一個格局、主星、宮位與星宿都有自己的一頁：定義、特徵、生活對照，以及不同流派並列的看法。挑一個你好奇的名字，慢慢讀。
            </p>
          </div>
          <div className="space-y-4">
            {WIKI_ARTICLE_GROUPS.map((group) => (
              <div
                key={group.kind}
                className="reading-well rounded-xl border border-[var(--border-subtle)] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif-editorial text-base font-medium tracking-wide text-[var(--text-main)]">
                    {group.label}
                  </h3>
                  <span className="text-[11.5px] font-mono px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] text-[var(--text-muted)]">
                    {group.articles.length} 篇
                  </span>
                </div>
                <ul className="flex flex-wrap gap-1.5 sm:gap-2">
                  {group.articles.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={`/wiki/${article.slug}`}
                        className="inline-flex min-h-[40px] items-center rounded-lg surface-card border border-[var(--border-subtle)] px-3 py-1 text-[13.5px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)] touch-manipulation"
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
