import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_BRAND, WIKI_ARTICLE_CONTENT_LASTMOD, SITE_URL, langAlternates } from "@/lib/seoRoutes";
import { WIKI_ARTICLES, getWikiArticleBySlug } from "@/lib/wikiArticles";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";

export const dynamic = "force-static";
export const dynamicParams = false;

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
      <nav aria-label="麵包屑導覽" className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 pt-5 text-[12.5px] text-[var(--text-muted)] sm:px-6">
        <Link href="/home" className="hover:text-[var(--text-main)] transition-colors">GENSHU · 玄樞</Link>
        <span>/</span>
        <Link href="/wiki" className="hover:text-[var(--text-main)] transition-colors">玄樞百科</Link>
        <span>/</span>
        <span className="truncate text-[var(--text-main)] font-medium">{article.name}</span>
      </nav>

      <article className="mx-auto w-full max-w-3xl px-4 pb-10 pt-4 sm:px-6 space-y-5">
        <header className="antique-frame archival-corner-frame rounded-2xl p-5 sm:p-6 space-y-3.5">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full pill-brand text-[11.5px] font-medium tracking-[0.14em]">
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
            <blockquote className="reading-well rounded-xl border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--accent-brand)] px-4 py-3">
              <p className="font-serif-editorial text-[15.5px] font-medium leading-[1.85] text-[var(--text-main)]">
                {article.verse.text}
              </p>
              <cite className="mt-1.5 block text-[12.5px] not-italic text-[var(--text-muted)]">
                {article.verse.source}
              </cite>
            </blockquote>
          ) : null}
        </header>

        <section aria-label="特徵" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3">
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

        <section aria-label="生活對照" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3">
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

        <section aria-label="不同流派怎麼看" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3.5">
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

        <section aria-label="常見問題" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3">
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

        <nav aria-label="延伸閱讀" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3">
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
          <p className="mt-8 text-center text-[13.5px] leading-relaxed text-[var(--text-muted)]">
            看完命盤，關掉頁面，好好生活。
          </p>
        </nav>
      </article>
    </div>
  );
}
