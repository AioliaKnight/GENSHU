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
      <article className="mx-auto w-full max-w-3xl px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-2 sm:px-6 md:pb-10">
        <details className="group surface-card rounded-2xl border border-[var(--border-subtle)] px-5 py-3.5 sm:px-6">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="space-y-1">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full pill-brand text-[length:var(--type-meta)] font-medium tracking-[0.12em]">延伸閱讀</span>
              <span className="font-serif-editorial block text-[17px] font-medium leading-snug tracking-wide text-[var(--text-main)]">{guide.heading}</span>
            </span>
            <span aria-hidden="true" className="w-7 h-7 rounded-lg surface-elevated border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0 text-[var(--accent-brand)] transition-transform group-open:rotate-45">＋</span>
          </summary>
          <div className="pt-2">
          {guide.intro.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-4 text-[15px] leading-[1.85] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
          <h3 className="font-serif-editorial flex items-center gap-2.5 text-[16.5px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
            {guide.howTitle}
          </h3>
          {guide.how.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="mt-3.5 text-[15px] leading-[1.85] text-[var(--text-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
          <h3 className="font-serif-editorial flex items-center gap-2.5 text-[16.5px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
            不同流派怎麼看
          </h3>
          <p className="mt-3.5 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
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
                <dd className="mt-1.5 text-[15px] leading-[1.8] text-[var(--text-secondary)]">
                  {school.view}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-7 border-t border-[var(--border-subtle)] pt-6">
          <h3 className="font-serif-editorial flex items-center gap-2.5 text-[16.5px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
            常見問題
          </h3>
          <div className="mt-2 divide-y divide-[var(--border-subtle)]">
            {guide.faqs.map((faq) => (
              <div key={faq.q} className="py-4">
                <h4 className="text-[15.5px] font-medium leading-relaxed">
                  {faq.q}
                </h4>
                <p className="mt-2 text-[15px] leading-[1.8] text-[var(--text-secondary)]">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        <nav aria-label="延伸閱讀" className="mt-7 border-t border-[var(--border-subtle)] pt-6">
          <h3 className="font-serif-editorial flex items-center gap-2.5 text-[16.5px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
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
        </details>
      </article>
    </section>
  );
}
