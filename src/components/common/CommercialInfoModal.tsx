"use client";

import React, { useEffect, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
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
    q: "天機玄樞和一般算命網站有什麼不一樣？",
    a: `我們不以宿命恐嚇，也不用模糊套話敷衍。天機玄樞結合天文真太陽時、歷史夏令時校準、天文星曆與 ${KB_MANIFEST.dbFileCount} 部東西方經典，讓八字、紫微、占星、人類圖與塔羅等十大體系同台交叉印證，幫你把晦澀命盤讀成一本真正好懂的「人類原廠使用說明書」。`,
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
    q: "如果不確定自己的出生時間（時辰），還能算嗎？",
    a: "可以安心使用。只要勾選「不確定時辰」，系統會自動降低對時辰高度敏感的項目權重，改以八字年／月／日三柱、星盤太陽月亮、人類圖、姓名與本命牌為主軸分析，並清楚標示目前的參考精準度。",
  },
  {
    q: "我的姓名與生辰資料會被外流嗎？",
    a: "不會。天機玄樞無須註冊即可使用，你儲存的命盤檔案、親友清單與占卜筆記都只留存在你自己的裝置上，隨時可以一鍵備份或刪除，絕不提供給第三方或廣告追蹤。",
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
      icon={<ShieldCheck className="w-4 h-4" />}
      maxWidthClass="sm:max-w-3xl"
      contentClassName="max-h-[88dvh]"
      bodyClassName="flex-1 flex flex-col overflow-hidden !pb-0"
    >
      <div className="px-5 pt-3 pb-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] shrink-0">
        <div className="inline-flex flex-wrap gap-1 p-1 rounded-2xl segmented-track text-xs">
          {(
            [
              ["brand", "關於天機玄樞", Compass],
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

      <div className="p-5 overflow-y-auto flex-1 overscroll-contain space-y-4 text-xs leading-relaxed pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {tab === "brand" && (
            <div className="space-y-4">
              {/* 1. Brand Story */}
              <div className="rounded-xl bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/30 p-4 sm:p-5 space-y-2.5">
                <div className="text-[11px] font-bold tracking-[0.14em] tone-gold flex items-center gap-1.5">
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
                  <span className="text-[10.5px] text-[var(--text-muted)] tracking-wider">
                    {BRAND_IDENTITY.themeNames.yang} ／ {BRAND_IDENTITY.themeNames.yin}
                  </span>
                </div>
              </div>

              {/* 2. Why "Human Operating Manual" */}
              <div className="surface-elevated rounded-xl p-4 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="text-[11px] font-bold tone-cinnabar">
                  {BRAND_IDENTITY.coreMetaphor.label}
                </div>
                <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  {BRAND_IDENTITY.coreMetaphor.title}
                </div>
                <p className="text-[var(--text-muted)] leading-[1.8]">
                  {BRAND_IDENTITY.coreMetaphor.description}
                </p>
              </div>

              {/* 3. For Every Journey */}
              <div className="space-y-2">
                <div className="text-[11px] font-bold tracking-[0.12em] tone-brand flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  FOR EVERY JOURNEY · 無論你此刻帶著什麼問題而來
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BRAND_IDENTITY.targetAudiences.map((ta, idx) => (
                    <div
                      key={ta.id}
                      className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
                    >
                      <div className="font-display-latin text-[10px] tracking-[0.14em] uppercase tone-gold">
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
                            className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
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
                <div className="text-[11px] font-bold tracking-[0.12em] tone-gold flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  MOMENTS OF CLARITY · 在生活的這些時刻，打開天機玄樞
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {BRAND_IDENTITY.lifestyleMoments.map((m, idx) => (
                    <div
                      key={m.id}
                      className="rounded-lg bg-[var(--bg-card)] p-3 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                        <span className="font-mono text-[10px] tone-brand mr-1.5">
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
                    className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
                  >
                    <div className="text-[10px] font-mono tracking-wider text-[var(--text-muted)]">
                      {p.code}
                    </div>
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {p.title}
                    </div>
                    <p className="text-[var(--text-muted)] leading-relaxed">{p.summary}</p>
                    <div className="pt-1 text-[11px] font-semibold tone-jade">
                      ✓ {p.evidence}
                    </div>
                  </div>
                ))}
              </div>

              {/* 6. Transparent Calculation Craft */}
              <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="font-bold text-xs text-[var(--text-main)]">
                  我們如何計算你的命盤（公開曆法與排盤基準）
                </div>
                <div className="space-y-2">
                  {CALCULATION_CONVENTIONS.map((c, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)] space-y-0.5"
                    >
                      <div className="font-bold text-[11.5px] text-[var(--text-main)]">
                        {c.system} · <span className="tone-gold">{c.parameter}</span>
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        標準：{c.adoptedStandard}
                      </div>
                      <div className="text-[10.5px] tone-jade">依據：{c.scientificBasis}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Our Promise */}
              <div className="surface-elevated rounded-xl p-4 space-y-2 border border-[var(--border-subtle)]">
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
              <div key={idx} className="surface-elevated rounded-xl p-4 space-y-1.5">
                <div className="font-bold text-sm tone-cinnabar">
                  Q{idx + 1}. {item.q}
                </div>
                <p className="text-[var(--text-main)]/92 leading-[1.8]">{item.a}</p>
              </div>
            ))}

          {tab === "privacy" && (
            <div className="space-y-3 surface-elevated rounded-xl p-4 leading-[1.85]">
              <h4 className="font-serif-editorial font-bold text-sm tone-gold">
                隱私權保護政策（Privacy Policy）
              </h4>
              <p>
                1. <strong>本機雙軌離線儲存原則</strong>：您輸入之姓名、出生日期時間、常用檔案、客戶備註與占卜日誌採用瀏覽器原生{" "}
                <code>IndexedDB</code> ＋ <code>localStorage</code>{" "}
                雙軌校驗儲存於您個人裝置，並可隨時匯出 JSON / Markdown 或一鍵清除。
              </p>
              <p>
                2. <strong>最小化資料傳輸</strong>
                ：生辰參數僅於排盤瞬間送入運算引擎，不寫入外部追蹤資料庫、不植入廣告像素，亦絕不向任何第三方出售資訊。
              </p>
              <p>
                3. <strong>金流加密合規</strong>：所有付費交易皆交由符合 PCI-DSS
                國際安全標準之第三方支付機構（Stripe / 綠界科技 / Binance
                Pay）處理，本站絕不經手或儲存完整卡號。
              </p>
            </div>
          )}

          {tab === "terms" && (
            <div className="space-y-3 surface-elevated rounded-xl p-4 leading-[1.85]">
              <h4 className="font-serif-editorial font-bold text-sm tone-gold">
                服務條款與免責聲明（Terms of Service）
              </h4>
              <p>
                1. <strong>定位與性質</strong>：{BRAND_IDENTITY.fullName}
                提供之東西十脈交叉分析，屬天文曆法計算、古典文獻比較研究與個人自我覺察參考工具，旨在協助使用者理解天生傾向並提升心靈覺知。
              </p>
              <p>
                2. <strong>理性決策與反宿命論聲明</strong>
                ：本站反對任何形式之宿命恐嚇；一切命盤解讀、原典分析與參考建議均
                <strong>不構成醫療診斷、心理治療、法律意見或金融投資建議</strong>
                。重大人生與財務決策請獨立審慎評估並諮詢合格專業人士。
              </p>
              <p>
                3. <strong>著作權說明</strong>
                ：本站十脈推演架構、原典白話譯文與介面設計受智慧財產權保護；個人會員可自由列印 PDF
                或下載命格分享卡作個人典藏與社群分享，Master 會員可於客戶諮詢情境合法使用署名報告。
              </p>
            </div>
          )}
      </div>
    </AppDialog>
  );
}
