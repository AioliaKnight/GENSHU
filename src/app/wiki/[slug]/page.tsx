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
      <nav aria-label="麵包屑導覽" className="mx-auto flex w-full max-w-3xl items-center gap-2 px-5 pt-6 text-[12.5px] text-[var(--text-muted)] sm:px-8">
        <Link href="/home" className="hover:text-[var(--text-main)] transition-colors">GENSHU · 玄樞</Link>
        <span>/</span>
        <Link href="/wiki" className="hover:text-[var(--text-main)] transition-colors">玄樞百科</Link>
        <span>/</span>
        <span className="truncate text-[var(--text-main)]">{article.name}</span>
      </nav>

      <article className="mx-auto w-full max-w-3xl px-5 pb-24 pt-10 sm:px-8">
        <p className="text-[13px] tracking-[0.18em] text-[var(--accent-brand)]">
          {article.eyebrow}
        </p>
        <h1 className="font-serif-editorial mt-3 text-[32px] font-medium leading-snug tracking-wide sm:text-[38px]">
          {article.name}
        </h1>
        {article.intro.map((paragraph) => (
          <p
            key={paragraph.slice(0, 24)}
            className="mt-5 text-[15.5px] leading-[1.95] text-[var(--text-secondary)]"
          >
            {paragraph}
          </p>
        ))}

        {article.verse ? (
          <blockquote className="mt-8 border-l-2 border-[var(--accent-brand)] pl-4">
            <p className="font-serif-editorial text-[16.5px] leading-[1.9]">
              {article.verse.text}
            </p>
            <cite className="mt-2 block text-[13.5px] not-italic text-[var(--text-muted)]">
              {article.verse.source}
            </cite>
          </blockquote>
        ) : null}

        <section aria-label="特徵" className="mt-12">
          <h2 className="font-serif-editorial text-[21px] font-medium tracking-wide">
            特徵
          </h2>
          <div className="mt-2 divide-y divide-[var(--border-subtle)]">
            {article.features.map((feature) => (
              <div key={feature.heading} className="py-5">
                <h3 className="text-[15.5px] font-medium leading-relaxed">
                  {feature.heading}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="生活對照" className="mt-12">
          <h2 className="font-serif-editorial text-[21px] font-medium tracking-wide">
            放回生活裡看
          </h2>
          {article.life.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-4 text-[15.5px] leading-[1.95] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </section>

        <section aria-label="不同流派怎麼看" className="mt-12">
          <h2 className="font-serif-editorial text-[21px] font-medium tracking-wide">
            不同流派怎麼看
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.95] text-[var(--text-secondary)]">
            同一個主題，各派有各派的依據。並列出來，你可以對照自己的經驗，挑最有感的角度往下讀。
          </p>
          <dl className="mt-6 space-y-6">
            {article.schools.map((school) => (
              <div
                key={school.name}
                className="border-l-2 border-[var(--accent-brand)] pl-4"
              >
                <dt className="text-[15px] font-medium leading-relaxed">
                  {school.name}
                </dt>
                <dd className="mt-1.5 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  {school.view}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-label="常見問題" className="mt-12">
          <h2 className="font-serif-editorial text-[21px] font-medium tracking-wide">
            常見問題
          </h2>
          <div className="mt-2 divide-y divide-[var(--border-subtle)]">
            {article.faqs.map((faq) => (
              <div key={faq.q} className="py-5">
                <h3 className="text-[15.5px] font-medium leading-relaxed">
                  {faq.q}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label="延伸閱讀" className="mt-12">
          <h2 className="font-serif-editorial text-[21px] font-medium tracking-wide">
            延伸閱讀
          </h2>
          <ul className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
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
