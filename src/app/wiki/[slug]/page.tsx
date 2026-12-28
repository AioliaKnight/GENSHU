import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { SITE_BRAND, WIKI_ARTICLE_CONTENT_LASTMOD, SITE_URL, langAlternates } from "@/lib/seoRoutes";
import {
  WIKI_ARTICLES,
  getWikiArticleBySlug,
  getWikiArticleNeighbors,
} from "@/lib/wikiArticles";

export const dynamic = "force-static";
export const dynamicParams = false;

const TOC_ITEMS = [
  { href: "#intro", label: "定義" },
  { href: "#features", label: "核心特徵" },
  { href: "#life", label: "生活對照" },
  { href: "#schools", label: "流派看法" },
  { href: "#faq", label: "常見問題" },
  { href: "#related", label: "延伸閱讀" },
] as const;

export function generateStaticParams(): Array<{ slug: string }> {
  return WIKI_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getWikiArticleBySlug(slug);
  if (!article) return {};
  const canonical = `${SITE_URL}/wiki/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical,
      languages: langAlternates(canonical),
    },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: SITE_BRAND,
      locale: "zh_TW",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function WikiArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getWikiArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const canonical = `${SITE_URL}/wiki/${article.slug}`;
  const neighbors = getWikiArticleNeighbors(article.slug);
  const studioHref =
    article.kind === "mansion" ? "/timing" : "/ziwei";
  const studioLabel =
    article.kind === "mansion" ? "專屬擇吉日曆" : "紫微斗數命盤";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonical}#article`,
        url: canonical,
        headline: article.title,
        description: article.description,
        inLanguage: "zh-Hant-TW",
        datePublished: WIKI_ARTICLE_CONTENT_LASTMOD.toISOString(),
        dateModified: WIKI_ARTICLE_CONTENT_LASTMOD.toISOString(),
        author: { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: SITE_BRAND, url: SITE_URL },
        publisher: { "@type": "Organization", "@id": `${SITE_URL}#organization`, name: SITE_BRAND, url: SITE_URL },
        isPartOf: { "@type": "WebSite", name: SITE_BRAND, url: SITE_URL },
        mainEntityOfPage: canonical,
      },
      {
        "@type": "DefinedTerm",
        "@id": `${canonical}#term`,
        name: article.name,
        description: article.description,
        url: canonical,
        inDefinedTermSet: `${SITE_URL}/wiki#termset`,
        inLanguage: "zh-Hant-TW",
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GENSHU", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "玄樞百科",
            item: `${SITE_URL}/wiki`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.name,
            item: canonical,
          },
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PublicSiteMasthead currentPath="/wiki" />
      <main id="main-content">
      <nav aria-label="麵包屑導覽" className="mx-auto flex w-full max-w-3xl flex-wrap items-center gap-2 px-4 pt-5 text-[12.5px] text-[var(--text-muted)] sm:px-6">
        <Link href="/home" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors touch-manipulation">GENSHU · 玄樞</Link>
        <span>/</span>
        <Link href="/wiki" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors touch-manipulation">玄樞百科</Link>
        <span>/</span>
        <span className="truncate text-[var(--text-main)] font-medium">{article.name}</span>
      </nav>

      <article className="mx-auto w-full max-w-3xl px-4 pb-10 pt-4 sm:px-6 space-y-5">
        <nav aria-label="本頁目錄" className="flex flex-wrap gap-1.5">
          {TOC_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[40px] items-center rounded-lg surface-card border border-[var(--border-subtle)] px-3 text-[13px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)] touch-manipulation"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <header id="intro" className="antique-frame archival-corner-frame rounded-2xl p-5 sm:p-6 space-y-3.5 scroll-mt-24">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full pill-brand text-[length:var(--type-meta)] font-medium tracking-[0.14em]">
            {article.eyebrow}
          </span>
          <h1 className="font-serif-editorial text-[28px] font-medium leading-snug tracking-wide sm:text-[34px]">
            {article.name}
          </h1>
          <div className="space-y-3">
            {article.intro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-[15px] leading-[1.88] text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
          {article.verse ? (
            <ClassicalProseBlock
              canon={article.verse.text}
              citation={article.verse.source}
            />
          ) : null}
          <Link
            href={studioHref}
            className="inline-flex min-h-[40px] items-center text-[13.5px] font-medium tone-brand hover:underline touch-manipulation"
          >
            前往{studioLabel}
          </Link>
        </header>

        <section id="features" aria-label="特徵" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3 scroll-mt-24">
          <h2 className="font-serif-editorial flex items-center gap-2.5 text-[19px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
            核心特徵
          </h2>
          <div className="divide-y divide-[var(--border-subtle)]">
            {article.features.map((feature) => (
              <div key={feature.heading} className="py-3.5 first:pt-1 last:pb-0">
                <h3 className="font-serif-editorial text-[15.5px] font-medium leading-relaxed text-[var(--text-main)]">
                  {feature.heading}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="life" aria-label="生活對照" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3 scroll-mt-24">
          <h2 className="font-serif-editorial flex items-center gap-2.5 text-[19px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-gold)] before:content-['']">
            放回生活裡看
          </h2>
          <div className="space-y-3">
            {article.life.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-[14.5px] leading-[1.88] text-[var(--text-secondary)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section id="schools" aria-label="不同流派怎麼看" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3.5 scroll-mt-24">
          <h2 className="font-serif-editorial flex items-center gap-2.5 text-[19px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
            不同流派怎麼看
          </h2>
          <p className="text-[14px] leading-[1.8] text-[var(--text-muted)]">
            同一個主題，各派有各派的依據。並列出來，你可以對照自己的經驗，挑最有感的角度往下讀。
          </p>
          <dl className="space-y-3">
            {article.schools.map((school) => (
              <div
                key={school.name}
                className="reading-well rounded-xl border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--accent-brand)] px-4 py-3"
              >
                <dt className="font-serif-editorial text-[14.5px] font-medium leading-relaxed text-[var(--text-main)]">
                  {school.name}
                </dt>
                <dd className="mt-1 text-[14.5px] leading-[1.82] text-[var(--text-secondary)]">
                  {school.view}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="faq" aria-label="常見問題" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3 scroll-mt-24">
          <h2 className="font-serif-editorial flex items-center gap-2.5 text-[19px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-gold)] before:content-['']">
            常見問題
          </h2>
          <div className="space-y-2.5">
            {article.faqs.map((faq) => (
              <div key={faq.q} className="reading-well rounded-xl border border-[var(--border-subtle)] p-3.5 sm:p-4">
                <h3 className="font-serif-editorial text-[15px] font-medium leading-relaxed text-[var(--text-main)]">
                  {faq.q}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.82] text-[var(--text-secondary)]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <nav id="related" aria-label="延伸閱讀" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3 scroll-mt-24">
          <h2 className="font-serif-editorial flex items-center gap-2.5 text-[19px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
            延伸閱讀
          </h2>
          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {article.related.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-[52px] items-center justify-between gap-4 py-3 transition-colors hover:text-[var(--accent-brand)]"
                >
                  <span className="min-w-0">
                    <span className="block text-[15px] font-medium leading-relaxed">
                      {link.label}
                    </span>
                    <span className="block text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                      {link.note}
                    </span>
                  </span>
                  <span aria-hidden="true" className="shrink-0 text-[var(--accent-brand)]">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="前後篇" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {neighbors.prev ? (
            <Link
              href={`/wiki/${neighbors.prev.slug}`}
              className="surface-card rounded-xl border border-[var(--border-subtle)] p-4 min-h-[40px] hover:border-[var(--accent-brand)]/50"
            >
              <span className="block text-[12px] text-[var(--text-muted)]">上一篇</span>
              <span className="block text-[15px] font-medium text-[var(--text-main)]">{neighbors.prev.name}</span>
            </Link>
          ) : null}
          {neighbors.next ? (
            <Link
              href={`/wiki/${neighbors.next.slug}`}
              className="surface-card rounded-xl border border-[var(--border-subtle)] p-4 min-h-[40px] hover:border-[var(--accent-brand)]/50"
            >
              <span className="block text-[12px] text-[var(--text-muted)]">下一篇</span>
              <span className="block text-[15px] font-medium text-[var(--text-main)]">{neighbors.next.name}</span>
            </Link>
          ) : null}
        </nav>

        <p className="mt-4 text-center text-[13.5px] leading-relaxed text-[var(--text-muted)]">
          看完命盤，關掉頁面，好好生活。
        </p>
      </article>
      </main>
    </div>
  );
}
