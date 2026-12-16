import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import {
  DISCLAIMER_HIGHLIGHTS,
  LEGAL_META,
  SUBSCRIPTION_POLICY_ITEMS,
} from "@/lib/legal";
import { SITE_URL } from "@/lib/seoRoutes";

export const metadata: Metadata = {
  title: `服務條款、訂閱規範與免責聲明（Terms of Service）｜${LEGAL_META.brandName}`,
  description:
    "GENSHU · 玄樞 服務條款、自動續訂與取消規範（符合 Apple App Store 3.1.2 與 Google Play 計費政策）、反宿命論免責聲明與智慧財產權條款。",
  alternates: { canonical: "/terms" },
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
      subtitle="歡迎使用 GENSHU · 玄樞（以下稱「本服務」）。當您瀏覽網頁、安裝 PWA 或透過 Apple App Store／Google Play 使用本服務時，即表示您已閱讀並同意本條款之規範。"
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
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Auto-Renewable Subscriptions & Store Billing Compliance */}
      <section
        id="subscriptions"
        className="scroll-mt-24 surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4"
      >
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          二、會員方案、自動續訂與取消規範（iOS / Android / Web）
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
              <p className="text-xs text-[var(--text-secondary)] leading-[1.82]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Acceptable Use & Fair Access */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-2.5">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          三、使用規範與系統安全
        </h2>
        <ul className="space-y-2 list-disc pl-5">
          <li>
            您承諾不以自動化爬蟲、惡意壓測、逆向工程或規避速率限制之方式干擾本服務排盤與原典檢索介面之正常運作。
          </li>
          <li>
            若您輸入他人之生辰資料進行雙人合盤或親友檔案收藏，請確保已取得當事人合理同意並妥善保管您個人裝置內之資料。
          </li>
          <li>
            未滿 {LEGAL_META.minimumAgeGlobal} 歲（歐盟及歐洲經濟區為未滿 {LEGAL_META.minimumAgeEea} 歲）之使用者，應於法定代理人同意並陪同下方可使用付費功能。
          </li>
        </ul>
      </section>

      {/* 4. Intellectual Property */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-2.5">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          四、智慧財產權與報告授權範圍
        </h2>
        <p>
          本服務之介面設計、品牌標誌（`GENSHU · 玄樞` 圓相太極印記與宋代名窯視覺系統）、結構化古典白話譯文、十脈交叉演算法架構與專屬排版報告均受智慧財產權法保護：
        </p>
        <ul className="space-y-1.5 list-disc pl-5">
          <li>
            <strong className="text-[var(--text-main)]">個人使用授權（Free / Pro）</strong>：您可自由下載命格分享卡、手機符印鎖屏桌布與個人命書作為非商業之個人典藏與社群分享。
          </li>
          <li>
            <strong className="text-[var(--text-main)]">專業顧問授權（Master）</strong>：有效訂閱期間內，可於一對一客戶諮詢情境交付自訂工作室署名之 PDF 命書報告；未經書面授權，不得轉售原始資料庫或重建競品服務。
          </li>
        </ul>
      </section>

      {/* 5. Limitation of Liability & Governing Law */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-2.5">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          五、服務變更、責任限制與準據法
        </h2>
        <p>
          本服務將盡力維持天文曆法計算之精準性與系統穩定，惟不對因不可抗力、電信網路中斷或使用者個人裝置故障所生之資料遺失負賠償責任（建議定期於本機匯出 JSON 備份）。本條款之解釋與適用均以{LEGAL_META.governingLaw}為準據法。
        </p>
        <div className="reading-well rounded-xl p-4 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            條款相關問題或申訴請聯繫：
            <a href={`mailto:${LEGAL_META.supportEmail}`} className="font-mono tone-brand hover:underline ml-1">
              {LEGAL_META.supportEmail}
            </a>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/privacy"
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-semibold text-[var(--text-main)] inline-flex items-center"
            >
              閱讀隱私權政策
            </Link>
            <Link
              href="/support"
              className="min-h-[38px] px-3.5 py-1.5 rounded-xl btn-imperial font-semibold inline-flex items-center"
            >
              前往支援與資料刪除
            </Link>
          </div>
        </div>
      </section>
    </LegalPageShell>
  );
}
