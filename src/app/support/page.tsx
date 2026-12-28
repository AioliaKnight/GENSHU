import type { Metadata } from "next";
import Link from "next/link";
import { Mail, RefreshCw, ShieldCheck } from "lucide-react";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { SongCornerMarks, SongExhibitionPlate } from "@/components/common/EditorialPrimitives";
import { LocalDataEraserCard } from "@/components/legal/LocalDataEraserCard";
import { DATA_DELETION_STEPS, LEGAL_META, SUPPORT_FAQS } from "@/lib/legal";
import { buildSupportJsonLd, SITE_URL, langAlternates } from "@/lib/seoRoutes";

export const metadata: Metadata = {
  title: "支援中心・資料刪除與常見問題",
  description:
    "訂閱管理、回復購買、常見問題與資料刪除，都在這一頁。想清掉本機紀錄，一鍵就能完成；找不到答案，寫信給我們，真人回覆。我們希望你用得安心，想離開也一樣容易。",
  alternates: {
    canonical: "/support",
    languages: langAlternates("/support"),
  },
  openGraph: {
    title: `支援與資料刪除中心｜${LEGAL_META.brandName}`,
    description:
      "提供雙平台訂閱取消與回復購買說明、常見問題解答、客服信箱與一鍵清除本機個人資料工具。",
    url: `${SITE_URL}/support`,
    type: "website",
  },
};

export default function SupportPage() {
  const jsonLd = buildSupportJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LegalPageShell
      activePage="support"
      eyebrow="APP SUPPORT · 支援與資料刪除中心"
      title="客服支援、訂閱管理與資料刪除"
      subtitle={`無論您是在 Web、iOS 或 Android 使用 ${LEGAL_META.coveredProducts}，皆可於本頁快速查詢訂閱取消與回復購買步驟、排盤與塔羅常見問題，或直接一鍵清除本機所有個人資料。`}
    >
      {/* 0. Exhibition Plate IV — Song Celadon Seal & Paper Charter */}
      <SongExhibitionPlate
        src="/brand/support-charter-seal.jpg"
        alt="宋代汝窯青瓷印泥盒、壽山石印章與茶金細線繫結的手工宣紙契書"
        plateNo="PLATE IV · 書房約定"
        caption="本機優先・資料自主・透明訂閱之雙平台服務承諾"
        aspectClass="aspect-[16/7] sm:aspect-[24/8]"
      />

      {/* 1. Direct Contact & SLA Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tone-brand">
            <Mail className="w-4 h-4" />
            <span>一般客服與訂單協助</span>
          </div>
          <a
            href={`mailto:${LEGAL_META.supportEmail}`}
            className="block font-mono text-sm font-bold text-[var(--text-main)] hover:underline break-all"
          >
            {LEGAL_META.supportEmail}
          </a>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.75]">
            排盤疑問、訂閱異常或退費諮詢，我們將於 {LEGAL_META.supportResponseSla} 回覆。
          </p>
        </div>

        <div className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tone-gold">
            <ShieldCheck className="w-4 h-4" />
            <span>隱私權與資料刪除窗口</span>
          </div>
          <a
            href={`mailto:${LEGAL_META.privacyEmail}`}
            className="block font-mono text-sm font-bold text-[var(--text-main)] hover:underline break-all"
          >
            {LEGAL_META.privacyEmail}
          </a>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.75]">
            個人資料查閱或雲端紀錄刪除申請，將於核實身分後 {LEGAL_META.deletionResponseSla} 完成。
          </p>
        </div>

        <div className="surface-card rounded-2xl p-5 border border-[var(--border-subtle)] space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold tone-jade">
            <RefreshCw className="w-4 h-4" />
            <span>雙平台訂閱與回復購買</span>
          </div>
          <div className="text-xs font-semibold text-[var(--text-main)]">
            App Store / Google Play
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.75]">
            換機或重裝請使用原 Apple ID／Google 帳號點擊「回復購買」；取消請於到期前 24 小時至商店訂閱設定操作。
          </p>
        </div>
      </section>

      {/* 2. Self-Service Account & Data Deletion (#data-deletion) */}
      <section
        id="data-deletion"
        className="relative scroll-mt-24 surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4"
      >
        <SongCornerMarks size="sm" />
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
              帳號與個人資料刪除中心
            </h2>
          </div>
          <p className="text-[13.5px] sm:text-sm text-[var(--text-secondary)] leading-[1.78]">
            依 Apple App Store（Guideline 5.1.1(v)）與 Google Play 資料刪除規範，您可隨時透過以下三步驟完整刪除本機與任何客服／雲端聯繫紀錄：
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
              <p className="text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.78]">{item.detail}</p>
            </div>
          ))}
        </div>

        <LocalDataEraserCard />
      </section>

      {/* 3. Support FAQs */}
      <section className="surface-card rounded-2xl p-5 sm:p-6 border border-[var(--border-subtle)] space-y-4">
        <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
          常見支援問題
        </h2>
        <div className="space-y-3">
          {SUPPORT_FAQS.map((item, idx) => (
            <div
              key={item.q}
              className="reading-well rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5"
            >
              <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
                <span className="font-mono text-xs tone-brand mr-1.5 tabular-nums">Q{idx + 1}.</span>
                {item.q}
              </h3>
              <p className="text-[13.5px] sm:text-sm text-[var(--text-secondary)] leading-[1.85]">{item.a}</p>
            </div>
          ))}
        </div>
        <div className="pt-2 flex flex-wrap gap-2 text-xs">
          <Link
            href="/privacy"
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-semibold text-[var(--text-main)] inline-flex items-center"
          >
            檢視完整隱私權政策
          </Link>
          <Link
            href="/terms"
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] font-semibold text-[var(--text-main)] inline-flex items-center"
          >
            檢視服務條款與訂閱規範
          </Link>
        </div>
      </section>
      </LegalPageShell>
    </>
  );
}
