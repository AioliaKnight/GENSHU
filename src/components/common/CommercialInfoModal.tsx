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
    a: `不恐嚇、不寫套話。依真太陽時與 ${KB_MANIFEST.dbFileCount} 部典籍，十套系統並排對照，把命盤翻成白話。`,
  },
  {
    q: "為什麼要同時看東方與西方命理的「共通」和「分歧」？",
    a: "一致處多半是你的強項；分歧處常映照外在期待與內在渴望的拉扯。看懂它，才知道先改哪裡。",
  },
  {
    q: "看不懂十神、化忌、三方四正或占星術語怎麼辦？",
    a: "點虛線底線的名詞，就有白話解釋；也可按 ⌘K 查百科。",
  },
  {
    q: "為什麼以八字與紫微為主，姓名學只是輔助？",
    a: "依「一命二運三風水，四積陰德五讀書，六名七相」分主輔：八字與紫微是主軸，星盤、人類圖對照，風水、奇門輔助時機與空間，姓名學只作後天微調。",
  },
  {
    q: "不確定出生時辰，還能算嗎？",
    a: "可以。勾選「不確定時辰」，改以八字三柱、星盤相位等不受時辰影響的項目為主，並標示參考範圍。",
  },
  {
    q: "我的姓名與生辰資料會被外流嗎？",
    a: "不會。免註冊可用，檔案與筆記預設只留你的裝置，可備份或刪除，不給第三方、不追蹤。",
  },
  {
    q: "升級 Pro / Master 會員會獲得哪些進階內容？",
    a: "Pro 解鎖三年流年、六大專論、45 年曲線、深度合盤與擇吉；Master 再加客戶檔案、署名與命書匯出。",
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
      title={`${BRAND_IDENTITY.fullName}・關於與指南`}
      description={BRAND_IDENTITY.englishTagline}
      icon={<BrandEmblem size={20} variant="celadon-ground" />}
      maxWidthClass="sm:max-w-3xl"
      contentClassName="max-h-[88dvh]"
      bodyClassName="flex-1 min-h-0 flex flex-col overflow-hidden !pb-0"
    >
      <div className="px-5 pt-3 pb-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] shrink-0">
        <div className="inline-flex flex-wrap gap-1 p-1 rounded-[3px] segmented-track text-xs">
          {(
            [
              ["brand", "關於GENSHU · 玄樞", Compass],
              ["faq", "常見問題", HelpCircle],
              ["privacy", "隱私權政策", ShieldCheck],
              ["terms", "服務條款與免責", FileText],
            ] as const
          ).map(([k, lbl, Icon]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`px-3 py-1.5 rounded-[3px] font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                tab === k ? "btn-imperial " : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 overflow-y-auto flex-1 min-h-0 overscroll-contain space-y-4 text-xs leading-relaxed pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {tab === "brand" && (
            <div className="space-y-4">
              {/* 1. Brand Story */}
              <div className="rounded-[3px] bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/30 p-4 sm:p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--accent-gold)]/20">
                  <BrandLockup size="sm" variant="seal" />
                  <Link
                    href="/brand"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 text-[11.5px] font-mono tracking-[0.06em] text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
                  >
                    <span>探索品牌理念</span>
                  </Link>
                </div>
                <div className="text-[11.5px] font-bold tracking-[0.14em] tone-gold flex items-center gap-1.5">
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
                  <span className="font-serif-editorial font-bold text-xs tone-brand tracking-wider">
                    「{BRAND_IDENTITY.cisMotto}」
                  </span>
                  <span className="text-xs text-[var(--text-muted)] tracking-wider">
                    {BRAND_IDENTITY.themeNames.yang} ／ {BRAND_IDENTITY.themeNames.yin}
                  </span>
                </div>
              </div>

              {/* 2. Why "Human Operating Manual" */}
              <div className="surface-elevated rounded-[3px] p-4 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="text-[11.5px] font-bold tone-cinnabar">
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
              <div className="surface-elevated rounded-[3px] p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <div className="text-[11.5px] font-bold tracking-[0.12em] tone-brand">
                    一命二運三風水，四積陰德五讀書，六名七相
                  </div>
                  <span className="font-display-latin text-[11.5px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Classical Hierarchy × Modern Agency
                  </span>
                </div>
                <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                  先看先天底盤，再用風水與姓名微調環境，最後把力量交還修心、學習與日常。
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {BRAND_IDENTITY.sevenPillarsOfDestiny.map((stage) => (
                    <div
                      key={stage.order}
                      className="rounded-[4px] bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                          {stage.label} · <span className="tone-gold">{stage.role}</span>
                        </span>
                        <span className="text-[11.5px] px-1.5 py-0.5 rounded surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                          {stage.tier}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                        {stage.meaning}
                      </p>
                      <div className="text-[11.5px] tone-brand font-medium">
                        {stage.genshuMapping}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. For Every Journey */}
              <div className="space-y-2">
                <div className="text-[11.5px] font-bold tracking-[0.12em] tone-brand flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  無論你帶著什麼問題而來
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BRAND_IDENTITY.targetAudiences.map((ta, idx) => (
                    <div
                      key={ta.id}
                      className="surface-elevated rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
                    >
                      <div className="font-display-latin text-[11.5px] tracking-[0.14em] uppercase tone-gold">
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
                            className="text-[11.5px] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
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
              <div className="surface-elevated rounded-[3px] p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="text-[11.5px] font-bold tracking-[0.12em] tone-gold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  在這些時刻，打開玄樞
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BRAND_IDENTITY.lifestyleMoments.map((m, idx) => (
                    <div
                      key={m.id}
                      className="rounded-[4px] bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                        <span className="font-mono text-[11.5px] tone-brand mr-1.5">
                          0{idx + 1}
                        </span>
                        {m.title}
                      </div>
                      <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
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
                    className="surface-elevated rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
                  >
                    <div className="text-[11.5px] font-mono tracking-wider text-[var(--text-muted)]">
                      {p.code}
                    </div>
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {p.title}
                    </div>
                    <p className="text-[var(--text-muted)] leading-relaxed">{p.summary}</p>
                    <div className="pt-1 text-[11.5px] font-semibold tone-jade">
                      ✓ {p.evidence}
                    </div>
                  </div>
                ))}
              </div>

              {/* 6. Transparent Calculation Craft */}
              <div className="surface-elevated rounded-[3px] p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="font-bold text-xs text-[var(--text-main)]">
                  命盤怎麼算
                </div>
                <div className="space-y-2">
                  {CALCULATION_CONVENTIONS.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-[4px] bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)] space-y-0.5"
                    >
                      <div className="font-bold text-[11.5px] text-[var(--text-main)]">
                        {c.system} · <span className="tone-gold">{c.parameter}</span>
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)]">
                        {c.adoptedStandard}
                      </div>
                      <div className="text-xs tone-jade">依據：{c.scientificBasis}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Our Promise */}
              <div className="surface-elevated rounded-[3px] p-4 space-y-2 border border-[var(--border-subtle)]">
                <div className="font-bold text-xs text-[var(--text-main)]">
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
              <div key={idx} className="surface-elevated rounded-[3px] p-4 space-y-1.5">
                <div className="font-bold text-sm tone-cinnabar">
                  Q{idx + 1}. {item.q}
                </div>
                <p className="text-[var(--text-main)]/92 leading-[1.8]">{item.a}</p>
              </div>
            ))}

          {tab === "privacy" && (
            <div className="space-y-3.5 surface-elevated rounded-[3px] p-4 sm:p-5 leading-[1.85]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif-editorial font-bold text-sm tone-gold">
                  隱私權政策摘要
                </h4>
                <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                  更新：{LEGAL_META.lastUpdated}
                </span>
              </div>
              <p className="text-[var(--text-secondary)]">
                資料預設只留本機，無廣告追蹤：
              </p>
              <div className="space-y-2">
                {DATA_SAFETY_MATRIX.slice(0, 4).map((row) => (
                  <div
                    key={row.category}
                    className="rounded-[4px] bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-0.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-bold text-[11.5px] text-[var(--text-main)]">
                        {row.category}
                      </span>
                      <span className="text-[11.5px] tone-jade font-semibold">{row.sharedOrSold}</span>
                    </div>
                    <div className="text-[11.5px] text-[var(--text-secondary)]">
                      {row.storageAndRetention}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-[4px] bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-1 text-[11.5px]">
                <div className="font-bold text-[var(--text-main)]">權限、兒童隱私與資料刪除</div>
                <p className="text-[var(--text-secondary)]">
                  • {PERMISSION_DISCLOSURES[0].permission}：{PERMISSION_DISCLOSURES[0].handling}
                </p>
                <p className="text-[var(--text-secondary)]">
                  • 兒童保護：不針對未滿 {LEGAL_META.minimumAgeGlobal} 歲兒童設計，歐盟為未滿 {LEGAL_META.minimumAgeEea} 歲；不主動蒐集未成年人個資。
                </p>
                <p className="text-[var(--text-secondary)]">
                  • 資料刪除：可隨時一鍵清除本機所有資料，或寄信至{" "}
                  <a href={`mailto:${LEGAL_META.privacyEmail}`} className="font-mono tone-brand hover:underline">
                    {LEGAL_META.privacyEmail}
                  </a>
                  ，{LEGAL_META.deletionResponseSla}處理。
                </p>
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <Link
                  href="/privacy"
                  onClick={onClose}
                  className="min-h-[36px] px-3.5 py-1.5 rounded-[3px] btn-imperial text-xs font-semibold inline-flex items-center"
                >
                  完整隱私權政策
                </Link>
                <Link
                  href="/privacy#data-deletion"
                  onClick={onClose}
                  className="min-h-[36px] px-3.5 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center"
                >
                  清除資料
                </Link>
              </div>
            </div>
          )}

          {tab === "terms" && (
            <div className="space-y-3.5 surface-elevated rounded-[3px] p-4 sm:p-5 leading-[1.85]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif-editorial font-bold text-sm tone-gold">
                  服務條款與免責聲明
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
              <div className="rounded-[4px] bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-1.5 text-[11.5px]">
                <div className="font-bold text-[var(--text-main)]">
                  訂閱與回復購買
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
                  className="min-h-[36px] px-3.5 py-1.5 rounded-[3px] btn-imperial text-xs font-semibold inline-flex items-center"
                >
                  完整服務條款
                </Link>
                <Link
                  href="/support"
                  onClick={onClose}
                  className="min-h-[36px] px-3.5 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center"
                >
                  支援與取消教學
                </Link>
              </div>
            </div>
          )}
      </div>
    </AppDialog>
  );
}
