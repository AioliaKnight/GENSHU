import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { SongCornerMarks } from "@/components/common/EditorialPrimitives";
import { LocalDataEraserCard } from "@/components/legal/LocalDataEraserCard";
import {
  DATA_DELETION_STEPS,
  DATA_SAFETY_MATRIX,
  LEGAL_META,
  PERMISSION_DISCLOSURES,
} from "@/lib/legal";
import { SITE_URL, langAlternates } from "@/lib/seoRoutes";

export const metadata: Metadata = {
  title: "隱私權保護政策",
  description:
    "你的出生資料預設只留在自己的裝置，不賣資料、不做廣告追蹤。這一頁寫清楚我們收集什麼、不收集什麼，以及如何隨時刪除。看不懂的地方，寫信問我們就好，真人回覆。",
  alternates: { canonical: "/privacy", languages: langAlternates("/privacy") },
  openGraph: {
    title: `隱私權保護政策｜${LEGAL_META.brandName}`,
    description:
      "本機優先儲存、零廣告追蹤、不出售個人資料，完整公開 Apple App Store 與 Google Play 資料安全明細與一鍵刪除機制。",
    url: `${SITE_URL}/privacy`,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      activePage="privacy"
      eyebrow="PRIVACY POLICY · 隱私權保護政策"
      title="隱私權保護政策與資料安全說明"
      subtitle={`本政策適用於 ${LEGAL_META.coveredProducts}（以下合稱「本服務」），採本機優先、最小化資料處理與零廣告追蹤設計，完整公開我們於 Web、PWA、iOS（App Store）與 Android（Google Play）平台對資料的處理方式、權限用途與您的自主刪除權利。`}
    >
      {/* 1. Core Privacy Highlights */}
      <section className="relative overflow-hidden surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4">
        <SongCornerMarks size="sm" />
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          一、核心隱私承諾
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              title: "免註冊即可使用",
              desc: "您無須提供電子郵件、電話或社群帳號即可排盤；生辰檔案與占卜日誌預設僅存於您的個人裝置。",
            },
            {
              title: "零廣告追蹤與數據販售",
              desc: "不嵌入任何第三方廣告 SDK、不讀取 IDFA／廣告識別碼、不跨 App 追蹤，亦絕不出售個人資料。",
            },
            {
              title: "隨時匯出與一鍵清空",
              desc: "您對本機資料保有 100% 控制權，可隨時匯出備份或於本頁直接一鍵永久清除。",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="reading-well rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1"
            >
              <div className="font-serif-editorial font-semibold text-xs sm:text-sm tone-brand">
                {item.title}
              </div>
              <p className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.78]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Data Safety Matrix (Apple Privacy Nutrition Label & Google Play Data Safety) */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4">
        <div className="space-y-1">
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
            二、資料蒐集、處理與安全對照表
          </h2>
          <p className="text-xs text-[var(--text-muted)]">
            以下分類完整對應 Apple App Store 隱私權營養標示（App Privacy）與 Google Play 資料安全聲明（Data Safety）：
          </p>
        </div>

        <div className="space-y-3">
          {DATA_SAFETY_MATRIX.map((row) => (
            <div
              key={row.category}
              className="reading-well rounded-xl p-4 border border-[var(--border-subtle)] space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
                  {row.category}
                </h3>
                <span className="text-xs px-2 py-0.5 rounded-md pill-jade font-semibold">
                  {row.sharedOrSold}
                </span>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs">
                <div>
                  <dt className="text-[var(--text-muted)] font-semibold">資料內容：</dt>
                  <dd className="text-[var(--text-secondary)]">{row.examples}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)] font-semibold">使用目的：</dt>
                  <dd className="text-[var(--text-secondary)]">{row.purpose}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)] font-semibold">儲存與留存方式：</dt>
                  <dd className="text-[var(--text-secondary)]">{row.storageAndRetention}</dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)] font-semibold">身分關聯狀態：</dt>
                  <dd className="text-[var(--text-secondary)]">{row.linkedToIdentity}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Optional Device Permissions */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          三、裝置權限說明
        </h2>
        <div className="space-y-3">
          {PERMISSION_DISCLOSURES.map((item) => (
            <div
              key={item.permission}
              className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                {item.permission}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-main)]">請求時機：</strong>
                {item.scope}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-main)]">保護機制：</strong>
                {item.handling}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Payments, Subscriptions & Security */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-3">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          四、訂閱金流、資料傳輸加密與第三方服務
        </h2>
        <ul className="space-y-2 list-disc pl-5">
          <li>
            <strong className="text-[var(--text-main)]">傳輸加密（Encryption in Transit）</strong>：所有網路傳輸全面強制採用 HTTPS / TLS 加密與嚴格安全標頭（Content-Security-Policy、HSTS、防點擊劫持）。
          </li>
          <li>
            <strong className="text-[var(--text-main)]">官方商店內購與 PCI-DSS 金流</strong>：於 iOS 採 Apple App Store 內購、於 Android 採 Google Play 計費系統，於網頁版則透過符合 PCI-DSS 國際安全標準之金流機構處理。本服務絕不接觸、經手或保存您的完整信用卡號或安全碼。
          </li>
          <li>
            <strong className="text-[var(--text-main)]">最小化第三方依賴</strong>：僅載入介面排印所需字型資源與基礎託管設施，未接入任何廣告分析、跨站再行銷像素或資料仲介服務。
          </li>
        </ul>
      </section>

      {/* 5. User Rights & Self-Service Data / Account Deletion (#data-deletion) */}
      <section
        id="data-deletion"
        className="scroll-mt-24 surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4"
      >
        <div className="space-y-1">
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
            五、您的隱私權利與資料刪除指引
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            依中華民國《個人資料保護法》、歐盟《一般資料保護規則》（GDPR）與美國《加州消費者隱私法案》（CCPA）精神，您隨時享有查閱、複製匯出、更正與刪除個人資料之權利：
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {DATA_DELETION_STEPS.map((item) => (
            <div
              key={item.step}
              className="reading-well rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="font-display-latin text-[length:var(--type-meta)] font-semibold tracking-[0.14em] tone-gold tabular-nums">
                STEP {item.step}
              </div>
              <div className="font-serif-editorial text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                {item.title}
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">{item.detail}</p>
            </div>
          ))}
        </div>

        <LocalDataEraserCard />
      </section>

      {/* 6. Children's Privacy (COPPA / GDPR-K) */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-2.5">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          六、兒童與青少年隱私保護
        </h2>
        <p>
          本服務並非針對未滿 {LEGAL_META.minimumAgeGlobal} 歲（歐盟與歐洲經濟區為未滿 {LEGAL_META.minimumAgeEea} 歲）之兒童設計，我們亦不會在知情情況下主動蒐集兒童之個人識別資料。若家長或法定監護人發現未成年人於未經同意情況下曾寄送資料予本服務，請隨時聯繫{" "}
          <a href={`mailto:${LEGAL_META.privacyEmail}`} className="tone-brand font-semibold hover:underline">
            {LEGAL_META.privacyEmail}
          </a>
          ，我們將於核實後立即刪除相關紀錄。
        </p>
      </section>

      {/* 7. Policy Updates & Contact */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-2.5">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          七、政策修訂與隱私權聯絡窗口
        </h2>
        <p>
          當法規要求或功能演進需要修訂本政策時，我們將更新本頁頂部之「最後更新日期」並於介面清楚公告。若您對本隱私權政策或資料保護有任何疑問，歡迎隨時透過以下管道聯繫：
        </p>
        <div className="reading-well rounded-xl p-4 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="space-y-1">
            <div>
              <strong className="text-[var(--text-main)]">資料保護聯絡信箱：</strong>
              <a href={`mailto:${LEGAL_META.privacyEmail}`} className="font-mono tone-brand hover:underline">
                {LEGAL_META.privacyEmail}
              </a>
            </div>
            <div>
              <strong className="text-[var(--text-main)]">一般客服信箱：</strong>
              <a href={`mailto:${LEGAL_META.supportEmail}`} className="font-mono tone-brand hover:underline">
                {LEGAL_META.supportEmail}
              </a>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/terms"
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-semibold text-[var(--text-main)] inline-flex items-center"
            >
              閱讀服務條款與訂閱規範
            </Link>
            <Link
              href="/support"
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl btn-imperial font-semibold inline-flex items-center"
            >
              前往支援中心
            </Link>
          </div>
        </div>
      </section>
    </LegalPageShell>
  );
}
