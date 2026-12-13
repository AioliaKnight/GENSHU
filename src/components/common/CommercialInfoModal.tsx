"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { BRAND_IDENTITY } from "@/lib/brand";
import { CALCULATION_CONVENTIONS } from "@/lib/conventions";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { Compass, FileText, HelpCircle, ShieldCheck, Sparkles, X } from "lucide-react";

export type CommercialTab = "brand" | "faq" | "privacy" | "terms";

const FAQ_ITEMS = [
  {
    q: "天機玄樞與一般算命網站有什麼本質差異？",
    a: `本平台以「人類原廠使用說明書」為核心理念，堅持「天文曆法科學實算 × ${KB_MANIFEST.dbFileCount} 座古典原典考證 × 東西十脈 6×10 交叉論證」三大準則。結合秒級天文真太陽時、歷史夏令時校準、NASA VSOP87 星曆、302.25° Rave 人類圖、紫微四化飛星、奇門拆補定局與 78 張偉特塔羅，拒絕隨機亂數與恐嚇話術，每條判斷皆可追溯盤面證據。`,
  },
  {
    q: "為什麼要同時比較東方與西方命理的「共通處」與「矛盾處」？",
    a: "單一門派容易產生盲點或確認偏誤。當東方五脈（八字／紫微／姓名／奇門／風水）與西方五脈（星盤／人類圖／塔羅／吠陀／靈數盧恩）在某個維度高度一致，代表那是高確信度的原廠天賦；而當東西方觀點出現分歧或張力時，往往對應你「外在社會結構」與「內在心理需求」的拉扯——正是自由意志介入與心靈成長的關鍵切入點。",
  },
  {
    q: "看不懂八字十神、紫微化忌、三方四正等專有名詞怎麼辦？",
    a: "全站內建「典籍原義 × 現代白話解碼」系統！所有帶虛線底線的術語皆可一鍵點擊查看「典籍原義 → 白話翻譯 → 實戰運用建議」，並提供快捷鍵 ⌘K 隨時開啟「典籍百科」檢索全站原典。",
  },
  {
    q: "如果不確定確切出生時間（時辰），分析還準確嗎？",
    a: "可以安心使用。勾選「不確定時辰」後，十脈交叉驗證引擎會自動調降時辰敏感度高的紫微／奇門權重，並動態提升八字年／月／日三柱、星盤太陽月亮、人類圖、姓名學與本命靈魂牌權重，同時明確標示排盤精準係數。",
  },
  {
    q: "我的姓名與生辰隱私安全嗎？",
    a: "100% 尊重隱私。本平台不強制註冊登入，所有已儲存的命盤檔案、排盤快取、占卜覺察日誌與客戶備註皆採用本機 IndexedDB ＋ localStorage 雙軌儲存於您的裝置，可隨時一鍵備份或清除，絕不寫入第三方廣告追蹤庫。",
  },
  {
    q: "升級 Pro / Master 商業會員包含哪些進階價值？",
    a: "Pro「完整原廠說明書」解鎖未來三年戰略藍圖、全部 6 維十脈交叉論證與分歧調停、六大人生專論全開、45 年人生運勢 K 線、雙人深度合盤、7 日擇吉與無限次天機問事；Master「專業顧問工作台」進一步提供客戶檔案 CRM、工作室自訂署名 PDF、Markdown／JSON 命書匯出與商業 API 擴充權限。",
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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-black/72 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="surface-card antique-frame w-full sm:max-w-2xl max-h-[88vh] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl animate-sheet-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="font-serif-editorial font-extrabold text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 tone-jade" />
              {BRAND_IDENTITY.fullName}・品牌理念與專業合規中心
            </h3>
            <p className="text-[11px] text-[var(--text-muted)]">
              {BRAND_IDENTITY.englishTagline}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl surface-elevated cursor-pointer"
            aria-label="關閉品牌與條款視窗"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 pb-2 border-b border-[var(--border-subtle)] flex flex-wrap gap-2 text-xs">
          {(
            [
              ["brand", "品牌宗旨與方法論", Compass],
              ["faq", "常見問題 FAQ", HelpCircle],
              ["privacy", "隱私權政策", ShieldCheck],
              ["terms", "服務條款與免責", FileText],
            ] as const
          ).map(([k, lbl, Icon]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer ${
                tab === k ? "btn-imperial" : "surface-elevated text-[var(--text-muted)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {lbl}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto space-y-3.5 text-xs leading-relaxed">
          {tab === "brand" && (
            <div className="space-y-4">
              <div className="rounded-xl bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/30 p-4 space-y-2">
                <div className="text-[11px] font-bold tracking-[0.14em] tone-gold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  BRAND MANIFESTO · 品牌核心宗旨
                </div>
                <h4 className="font-serif-editorial text-sm sm:text-base font-extrabold text-[var(--text-main)] leading-snug">
                  {BRAND_IDENTITY.manifestoLead}
                </h4>
                <p className="text-[var(--text-main)]/90 leading-[1.8]">
                  {BRAND_IDENTITY.manifestoBody}
                </p>
              </div>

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

              <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <div className="font-bold text-xs text-[var(--text-main)]">
                  透明排盤演算慣例白皮書（可重現・可查核）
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
                      <div className="text-[10.5px] tone-jade">科學依據：{c.scientificBasis}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="surface-elevated rounded-xl p-4 space-y-2 border border-[var(--border-subtle)]">
                <div className="font-bold text-xs text-[var(--text-main)]">
                  專業化與商業服務承諾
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
                ：生辰參數僅於排盤瞬間送入確定性運算引擎，不寫入外部追蹤資料庫、不植入廣告像素，亦絕不向任何第三方出售資訊。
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
                ：本站反對任何形式之宿命恐嚇；一切命盤解讀與問事建議均
                <strong>不構成醫療診斷、心理治療、法律意見或金融投資建議</strong>
                。重大人生與財務決策請獨立審慎評估並諮詢合格專業人士。
              </p>
              <p>
                3. <strong>著作權說明</strong>
                ：本站十脈推演架構、原典白話譯文與介面設計受智慧財產權保護；個人會員可自由列印 PDF
                或下載命格分享卡作個人典藏與社群分享，Master 商業會員可於客戶諮詢情境合法使用署名報告。
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
