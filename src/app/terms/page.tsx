import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import {
  DISCLAIMER_HIGHLIGHTS,
  LEGAL_META,
  SUBSCRIPTION_POLICY_ITEMS,
  TERMS_ARTICLES,
} from "@/lib/legal";
import { SITE_URL, langAlternates } from "@/lib/seoRoutes";

export const metadata: Metadata = {
  title: "服務條款與訂閱規範",
  description:
    "訂閱、續訂與取消方式一次寫清楚，沒有藏在小字裡的陷阱。GENSHU 陪你自我覺察，重大決定仍請回到生活裡，慢慢想、好好選。有疑問先問我們，不用自己猜。",
  alternates: { canonical: "/terms", languages: langAlternates("/terms") },
  openGraph: {
    title: `服務條款與訂閱規範｜${LEGAL_META.brandName}`,
    description:
      "清楚說明自動續訂、取消方式、回復購買、反宿命論自我覺察定位與智慧財產權規範。",
    url: `${SITE_URL}/terms`,
    type: "website",
  },
};

export default function TermsOfServicePage() {
  return (
    <LegalPageShell
      activePage="terms"
      eyebrow="TERMS OF SERVICE · 服務條款與訂閱規範"
      title="服務條款、自動續訂規範與免責聲明"
      subtitle={`歡迎使用 ${LEGAL_META.coveredProducts}（以下合稱「本服務」）。當您瀏覽網頁、安裝 PWA 或透過 Apple App Store／Google Play 使用本服務時，即表示您已閱讀並同意本條款之規範。`}
    >
      {/* 1. Nature of Service & Non-Medical / Non-Financial Disclaimer */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          一、服務定位與重要免責聲明
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {DISCLAIMER_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="reading-well rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5"
            >
              <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
                {item.title}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.78]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          二、正式條文（版本 {LEGAL_META.termsVersion}）
        </h2>
        <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
          生效日期 {LEGAL_META.effectiveDate}，最後修訂 {LEGAL_META.lastUpdated}。{LEGAL_META.operatorNote}
        </p>
        <div className="space-y-2.5">
          {TERMS_ARTICLES.map((article) => (
            <article key={article.title} className="reading-well rounded-xl border border-[var(--border-subtle)] p-3.5 sm:p-4 space-y-1.5">
              <h3 className="font-serif-editorial text-[14.5px] font-bold text-[var(--text-main)]">{article.title}</h3>
              {article.paragraphs.map((para) => (
                <p key={para.slice(0, 24)} className="text-[13.5px] text-[var(--text-secondary)] leading-[1.82]">{para}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      {/* 2. Auto-Renewable Subscriptions & Store Billing Compliance */}
      <section
        id="subscriptions"
        className="scroll-mt-24 surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4"
      >
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          三、附則：會員方案、自動續訂與取消規範
        </h2>
        <div className="space-y-3">
          {SUBSCRIPTION_POLICY_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-1"
            >
              <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
                <span className="font-mono text-xs tone-gold mr-1.5 tabular-nums">0{idx + 1}.</span>
                {item.title}
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-2.5">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          四、聯繫與申訴
        </h2>
        <div className="reading-well rounded-xl p-4 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            條款相關問題或申訴請聯繫：
            <a href={`mailto:${LEGAL_META.supportEmail}`} className="font-mono tone-brand hover:underline ml-1">
              {LEGAL_META.supportEmail}
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/privacy" className="min-h-[40px] px-3.5 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-semibold text-[var(--text-main)] inline-flex items-center">
              閱讀隱私權政策
            </Link>
            <Link href="/support" className="min-h-[40px] px-3.5 py-1.5 rounded-xl btn-imperial font-semibold inline-flex items-center">
              前往支援與資料刪除
            </Link>
          </div>
        </div>
      </section>
    </LegalPageShell>
  );
}
