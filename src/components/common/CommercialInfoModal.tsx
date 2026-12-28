"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AppDialog } from "@/components/common/AppDialog";
import { BrandEmblem, BrandLockup } from "@/components/common/BrandEmblem";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  DATA_SAFETY_MATRIX,
  DISCLAIMER_HIGHLIGHTS,
  LEGAL_META,
  PERMISSION_DISCLOSURES,
  SUBSCRIPTION_POLICY_ITEMS,
} from "@/lib/legal";
import {
  Compass,
  FileText,
  HelpCircle,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

export type CommercialTab = "brand" | "faq" | "privacy" | "terms";

const FAQ_ITEMS = [
  {
    q: "GENSHU · 玄樞和一般算命網站有什麼不一樣？",
    a: `我們不以宿命恐嚇，也不用模糊套話敷衍。GENSHU · 玄樞結合天文真太陽時、歷史夏令時校準、天文星曆與 ${KB_MANIFEST.dbFileCount} 部東西方經典，讓八字、紫微、占星、人類圖與塔羅等十大體系同台交叉印證，幫你把晦澀命盤讀成一本真正屬於你的「天賦出廠手冊」。`,
  },
  {
    q: "為什麼要同時看東方與西方命理的「共通」和「分歧」？",
    a: "單一門派難免有視角盲區。當東方五脈與西方五脈在某個面向上高度一致，代表那是你可以放心發揮的天生強項；而當彼此出現張力或矛盾時，往往正好映照出「外在期待」與「內在渴望」的拉扯——看懂這份張力，才是改變慣性、真正成長的起點。",
  },
  {
    q: "看不懂十神、化忌、三方四正或占星術語怎麼辦？",
    a: "完全不用擔心。全站只要帶有虛線底線的名詞，點一下就能看到「典籍原義 → 白話翻譯 → 日常怎麼用」，也可以隨時按 ⌘K 打開原典百科查詢。",
  },
  {
    q: "為什麼東西驗證以八字與紫微為主，姓名學僅佔 2% 輔參？",
    a: "GENSHU · 玄樞恪守傳統五術「一命二運三風水，四積陰德五讀書，六名七相」的主輔位階：東方陣營以八字定命（25%）搭配紫微論運（22%）佔據 84% 核心比重，西方以西洋星盤、吠陀月宿與人類圖為主軸；風水與奇門屬空間與時機輔助，而康熙五格姓名學屬於後天微調（2%），須服從八字喜用方向，絕不反客為主。",
  },
  {
    q: "如果不確定自己的出生時間（時辰），還能算嗎？",
    a: "可以安心使用。只要勾選「不確定時辰」，系統會自動降低對時辰高度敏感的紫微與奇門權重，改以八字年／月／日三柱（30%）、星盤行星相位（18%）、印度月宿（12%）與人類圖（10%）為主軸分析，姓名學仍維持 3% 輔參，並清楚標示目前的參考精準度。",
  },
  {
    q: "我的姓名與生辰資料會被外流嗎？",
    a: "不會。GENSHU · 玄樞無須註冊即可使用，你儲存的命盤檔案、親友清單與占卜筆記都只留存在你自己的裝置上，隨時可以一鍵備份或刪除，絕不提供給第三方或廣告追蹤。",
  },
  {
    q: "升級 Pro / Master 會員會獲得哪些進階內容？",
    a: "Pro 方案解鎖未來三年流年藍圖、完整六大維度十脈交叉解讀、六大人生專論、45 年人生運勢曲線、雙人深度合盤與 7 日擇吉；Master 方案則專為專業諮詢師打造，提供客戶檔案管理、工作室自訂署名 PDF 與完整命書匯出。",
  },
];

export function CommercialInfoModal({
  open,
  initialTab,
  onClose,
}: {
  open: boolean;
  initialTab: CommercialTab;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<CommercialTab>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={`${BRAND_IDENTITY.fullName}・關於我們與使用指南`}
      description={BRAND_IDENTITY.englishTagline}
      icon={<BrandEmblem size={20} variant="celadon-ground" />}
      maxWidthClass="sm:max-w-3xl"
      contentClassName="max-h-[88dvh]"
      bodyClassName="flex-1 min-h-0 flex flex-col overflow-hidden !pb-0"
    >
      <div className="px-5 pt-3 pb-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] shrink-0">
        <div className="inline-flex flex-wrap gap-1 p-1 rounded-2xl segmented-track text-xs">
          {(
            [
              ["brand", "關於GENSHU · 玄樞", Compass],
              ["faq", "常見問題 FAQ", HelpCircle],
              ["privacy", "隱私權政策", ShieldCheck],
              ["terms", "服務條款與免責", FileText],
            ] as const
          ).map(([k, lbl, Icon]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`px-3 py-1.5 rounded-xl font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                tab === k ? "btn-imperial " : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 overflow-y-auto flex-1 min-h-0 overscroll-contain space-y-4 text-[13px] leading-[1.8] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {tab === "brand" && (
            <div className="space-y-4">
              {/* 1. Brand Story */}
              <div className="rounded-xl bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/30 p-4 sm:p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--accent-gold)]/20">
                  <BrandLockup size="sm" variant="seal" />
                  <Link
                    href="/brand"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 text-[length:var(--type-meta)] font-mono tracking-[0.06em] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
                  >
                    <span>探索品牌理念</span>
                  </Link>
                </div>
                <div className="text-[length:var(--type-meta)] font-semibold tracking-[0.14em] tone-gold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {BRAND_IDENTITY.brandStory.eyebrow}
                </div>
                <h4 className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)] leading-snug">
                  {BRAND_IDENTITY.brandStory.headline}
                </h4>
                <div className="space-y-2 text-[var(--text-main)]/90 leading-[1.85]">
                  {BRAND_IDENTITY.brandStory.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="pt-2 border-t border-[var(--accent-gold)]/25 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-serif-editorial font-semibold text-xs tone-brand tracking-wider">
                    「{BRAND_IDENTITY.cisMotto}」
                  </span>
                  <span className="text-xs text-[var(--text-muted)] tracking-wider">
                    {BRAND_IDENTITY.themeNames.yang} ／ {BRAND_IDENTITY.themeNames.yin}
                  </span>
                </div>
              </div>

              {/* 2. Why "Human Operating Manual" */}
              <div className="surface-elevated rounded-xl p-4 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="text-[length:var(--type-meta)] font-semibold tone-cinnabar">
                  {BRAND_IDENTITY.coreMetaphor.label}
                </div>
                <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  {BRAND_IDENTITY.coreMetaphor.title}
                </div>
                <p className="text-[var(--text-muted)] leading-[1.8]">
                  {BRAND_IDENTITY.coreMetaphor.description}
                </p>
              </div>

              {/* 2.5 Seven Pillars of Destiny & Human Agency */}
              <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <div className="text-[length:var(--type-meta)] font-semibold tracking-[0.12em] tone-brand">
                    一命二運三風水，四積陰德五讀書，六名七相
                  </div>
                  <span className="font-display-latin text-[length:var(--type-meta)] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Classical Hierarchy × Modern Agency
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  玄樞將這句千年古訓直接落實為系統的演算法權重與閱讀結構：先看清不可改易的先天命運底盤，再善用風水與姓名微調環境，最後把決定人生上限的力量交還給修心、學習與日常狀態。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BRAND_IDENTITY.sevenPillarsOfDestiny.map((stage) => (
                    <div
                      key={stage.order}
                      className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                          {stage.label} · <span className="tone-gold">{stage.role}</span>
                        </span>
                        <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                          {stage.tier}
                        </span>
                      </div>
                      <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                        {stage.meaning}
                      </p>
                      <div className="text-[length:var(--type-meta)] tone-brand font-medium">
                        對應模組：{stage.genshuMapping}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. For Every Journey */}
              <div className="space-y-2">
                <div className="text-[length:var(--type-meta)] font-semibold tracking-[0.12em] tone-brand flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  FOR EVERY JOURNEY · 無論你此刻帶著什麼問題而來
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BRAND_IDENTITY.targetAudiences.map((ta, idx) => (
                    <div
                      key={ta.id}
                      className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
                    >
                      <div className="font-display-latin text-[length:var(--type-meta)] tracking-[0.14em] uppercase tone-gold">
                        0{idx + 1} · {ta.english}
                      </div>
                      <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {ta.label}
                      </div>
                      <p className="text-[var(--text-muted)] leading-relaxed">{ta.promise}</p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {ta.primaryModules.map((mod) => (
                          <span
                            key={mod}
                            className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Lifestyle Moments */}
              <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="text-[length:var(--type-meta)] font-semibold tracking-[0.12em] tone-gold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  MOMENTS OF CLARITY · 在生活的這些時刻，打開GENSHU · 玄樞
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BRAND_IDENTITY.lifestyleMoments.map((m, idx) => (
                    <div
                      key={m.id}
                      className="rounded-lg bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                        <span className="font-mono text-[length:var(--type-meta)] tone-brand mr-1.5">
                          0{idx + 1}
                        </span>
                        {m.title}
                      </div>
                      <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                        {m.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Four Craft Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BRAND_IDENTITY.pillars.map((p) => (
                  <div
                    key={p.id}
                    className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
                  >
                    <div className="text-[length:var(--type-meta)] font-mono tracking-wider text-[var(--text-muted)]">
                      {p.code}
                    </div>
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {p.title}
                    </div>
                    <p className="text-[var(--text-muted)] leading-relaxed">{p.summary}</p>
                    <div className="pt-1 text-[length:var(--type-meta)] font-semibold tone-jade">
                      ✓ {p.evidence}
                    </div>
                  </div>
                ))}
              </div>

              {/* 6. Transparent Calculation Craft */}
              <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="font-semibold text-xs text-[var(--text-main)]">
                  我們如何計算你的命盤（公開曆法與排盤基準）
                </div>
                <div className="space-y-2">
                  {CALCULATION_CONVENTIONS.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)] space-y-0.5"
                    >
                      <div className="font-semibold text-[length:var(--type-meta)] text-[var(--text-main)]">
                        {c.system} · <span className="tone-gold">{c.parameter}</span>
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        標準：{c.adoptedStandard}
                      </div>
                      <div className="text-xs tone-jade">依據：{c.scientificBasis}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Our Promise */}
              <div className="surface-elevated rounded-xl p-4 space-y-2 border border-[var(--border-subtle)]">
                <div className="font-semibold text-xs text-[var(--text-main)]">
                  我們的堅持
                </div>
                <ul className="space-y-1 text-[var(--text-muted)]">
                  {BRAND_IDENTITY.commercialStandards.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === "faq" &&
            FAQ_ITEMS.map((item, idx) => (
              <div key={idx} className="surface-elevated rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-sm tone-cinnabar">
                  Q{idx + 1}. {item.q}
                </div>
                <p className="text-[var(--text-main)]/92 leading-[1.8]">{item.a}</p>
              </div>
            ))}

          {tab === "privacy" && (
            <div className="space-y-3.5 surface-elevated rounded-xl p-4 sm:p-5 leading-[1.85]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif-editorial font-bold text-sm tone-gold">
                  隱私權保護政策（Privacy Policy · 雙平台合規摘要）
                </h4>
                <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                  更新：{LEGAL_META.lastUpdated}
                </span>
              </div>
              <p className="text-[var(--text-secondary)]">
                本服務嚴格採本機優先、零廣告追蹤與最小化資料處理原則，完整對應 Apple App Store 隱私權營養標示與 Google Play 資料安全聲明：
              </p>
              <div className="space-y-2">
                {DATA_SAFETY_MATRIX.slice(0, 4).map((row) => (
                  <div
                    key={row.category}
                    className="rounded-lg bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-0.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-semibold text-[length:var(--type-meta)] text-[var(--text-main)]">
                        {row.category}
                      </span>
                      <span className="text-[length:var(--type-meta)] tone-jade font-semibold">{row.sharedOrSold}</span>
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                      {row.storageAndRetention}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-1 text-[length:var(--type-meta)]">
                <div className="font-bold text-[var(--text-main)]">權限、兒童隱私與資料刪除</div>
                <p className="text-[var(--text-secondary)]">
                  • {PERMISSION_DISCLOSURES[0].permission}：{PERMISSION_DISCLOSURES[0].handling}
                </p>
                <p className="text-[var(--text-secondary)]">
                  • 兒童保護：不針對未滿 {LEGAL_META.minimumAgeGlobal} 歲（歐盟未滿 {LEGAL_META.minimumAgeEea} 歲）兒童設計，亦不主動蒐集未成年人個資。
                </p>
                <p className="text-[var(--text-secondary)]">
                  • 資料刪除：可隨時一鍵清除本機所有資料，或寄信至{" "}
                  <a href={`mailto:${LEGAL_META.privacyEmail}`} className="font-mono tone-brand hover:underline">
                    {LEGAL_META.privacyEmail}
                  </a>
                  （{LEGAL_META.deletionResponseSla}處理）。
                </p>
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <Link
                  href="/privacy"
                  onClick={onClose}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center"
                >
                  開啟完整隱私權政策專頁
                </Link>
                <Link
                  href="/privacy#data-deletion"
                  onClick={onClose}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center"
                >
                  前往一鍵清除資料工具
                </Link>
              </div>
            </div>
          )}

          {tab === "terms" && (
            <div className="space-y-3.5 surface-elevated rounded-xl p-4 sm:p-5 leading-[1.85]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif-editorial font-bold text-sm tone-gold">
                  服務條款、訂閱規範與免責聲明（Terms of Service）
                </h4>
                <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                  生效：{LEGAL_META.effectiveDate}
                </span>
              </div>
              <div className="space-y-2">
                {DISCLAIMER_HIGHLIGHTS.map((item, idx) => (
                  <p key={item.title} className="text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-main)]">
                      {idx + 1}. {item.title}：
                    </strong>
                    {item.body}
                  </p>
                ))}
              </div>
              <div className="rounded-lg bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-1.5 text-[length:var(--type-meta)]">
                <div className="font-bold text-[var(--text-main)]">
                  訂閱、自動續訂與回復購買（Apple App Store / Google Play / Web）
                </div>
                {SUBSCRIPTION_POLICY_ITEMS.slice(1, 3).map((item) => (
                  <p key={item.title} className="text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-main)]">{item.title}：</strong>
                    {item.body}
                  </p>
                ))}
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <Link
                  href="/terms"
                  onClick={onClose}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center"
                >
                  閱讀完整服務條款專頁
                </Link>
                <Link
                  href="/support"
                  onClick={onClose}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center"
                >
                  前往支援與取消教學
                </Link>
              </div>
            </div>
          )}
      </div>
    </AppDialog>
  );
}
