import Link from "next/link";
import type { ModuleGuide } from "@/lib/moduleGuides";

/**
 * Server-rendered topical guide below the interactive studio app.
 * One reading column, hairline rules, no nested cards.
 */
export function ModuleGuideSection({ guide }: { guide: ModuleGuide }) {
  return (
    <section
      aria-label={guide.heading}
      className="relative bg-[var(--bg-page)] text-[var(--text-main)]"
    >
      <article className="mx-auto w-full max-w-3xl px-5 pb-32 pt-4 sm:px-8">
        <div className="border-t border-[var(--border-subtle)] pt-12">
          <h2 className="font-serif-editorial text-[26px] font-medium leading-snug tracking-wide sm:text-[30px]">
            {guide.heading}
          </h2>
          {guide.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-5 text-[15.5px] leading-[1.95] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="font-serif-editorial text-[19px] font-medium tracking-wide">
            {guide.howTitle}
          </h3>
          {guide.how.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-4 text-[15.5px] leading-[1.95] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-12">
          <h3 className="font-serif-editorial text-[19px] font-medium tracking-wide">
            不同流派怎麼看
          </h3>
          <p className="mt-4 text-[15.5px] leading-[1.95] text-[var(--text-secondary)]">
            同一個主題，各派有各派的依據。並列出來，你可以對照自己的經驗，挑最有感的角度往下讀。
          </p>
          <dl className="mt-6 space-y-6">
            {guide.schools.map((school) => (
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
        </div>

        <div className="mt-12">
          <h3 className="font-serif-editorial text-[19px] font-medium tracking-wide">
            常見問題
          </h3>
          <div className="mt-2 divide-y divide-[var(--border-subtle)]">
            {guide.faqs.map((faq) => (
              <div key={faq.q} className="py-5">
                <h4 className="text-[15.5px] font-medium leading-relaxed">
                  {faq.q}
                </h4>
                <p className="mt-2 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        <nav aria-label="延伸閱讀" className="mt-10">
          <h3 className="font-serif-editorial text-[19px] font-medium tracking-wide">
            延伸閱讀
          </h3>
          <ul className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {guide.related.map((link) => (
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
    </section>
  );
}
