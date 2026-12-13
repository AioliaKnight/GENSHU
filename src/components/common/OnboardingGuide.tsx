"use client";

import React, { useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { TermExplain } from "@/components/common/TermExplain";
import type { TabKey } from "@/components/layout/MobileBottomNav";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  HardDrive,
  HeartHandshake,
  HelpCircle,
  Scale,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  UserCheck,
  Wand2,
  X,
} from "lucide-react";

interface OnboardingBannerProps {
  isDefaultDemo: boolean;
  hasSavedMemory: boolean;
  profileCount: number;
  workspaceMode: "explorer" | "pro";
  onOpenBirthForm: () => void;
  onOpenTour: () => void;
  onJumpTab: (tab: TabKey) => void;
  onSetWorkspaceMode: (mode: "explorer" | "pro") => void;
  onDismiss: () => void;
}

/**
 * Compact, serene Beginner Welcome Strip with a 3-step micro-journey indicator.
 * Keeps hero reading space clean while giving first-time visitors clear orientation.
 */
export function OnboardingWelcomeBanner({
  isDefaultDemo,
  profileCount,
  onOpenBirthForm,
  onOpenTour,
  onJumpTab,
  onDismiss,
}: OnboardingBannerProps) {
  return (
    <section
      aria-label="快速開始導覽"
      className="antique-frame rounded-2xl px-3.5 py-3 sm:px-4 sm:py-3.5 space-y-2.5 no-print"
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="w-8 h-8 rounded-xl seal-stamp flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <div className="min-w-0">
            <div className="text-xs sm:text-[13px] font-bold text-[var(--text-main)] flex items-center gap-1.5 flex-wrap">
              {isDefaultDemo ? (
                <>
                  <span>初次來訪？30 秒上手你的「人類原廠使用說明書」</span>
                  <span className="tag-slip pill-gold text-[10px]">範例盤體驗中</span>
                </>
              ) : (
                <>
                  <span className="tone-jade">已本機記憶 {Math.max(1, profileCount)} 組命盤</span>
                  <span className="tag-slip pill-jade text-[10px]">資料不離裝置</span>
                </>
              )}
            </div>
            <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-snug mt-0.5 truncate">
              {isDefaultDemo
                ? "免註冊、零雲端留存——填寫生辰即刻生成東西十脈共通天賦與心靈修煉指南"
                : "隨時可點「1 分鐘導覽」快速找對應功能，或點擊任何帶虛線底線的術語看白話翻譯"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          <button
            type="button"
            onClick={onOpenBirthForm}
            className="min-h-[34px] px-3 py-1 rounded-xl btn-imperial text-xs font-bold inline-flex items-center gap-1 cursor-pointer active:scale-95"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{isDefaultDemo ? "輸入我的生辰" : "管理生辰"}</span>
          </button>
          <button
            type="button"
            onClick={onOpenTour}
            className="min-h-[34px] px-2.5 py-1 rounded-xl pill-indigo text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:opacity-90"
            title="開啟互動導覽與場景快導"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>新手導覽</span>
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] cursor-pointer"
            aria-label="關閉快速提示"
            title="關閉提示（隨時可由側欄或頁尾重新打開導覽）"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Lightweight 3-Step Journey Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-[11px] pt-0.5 border-t border-[var(--border-subtle)]/60">
        <button
          type="button"
          onClick={onOpenBirthForm}
          className={`px-2.5 py-1 rounded-lg font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors ${
            isDefaultDemo ? "pill-cinnabar font-bold" : "pill-jade"
          }`}
        >
          <span className="font-mono">①</span>
          <span>{isDefaultDemo ? "填寫出生時間" : "已建立命盤 ✓"}</span>
        </button>
        <span className="text-[var(--text-muted)]/60">→</span>
        <button
          type="button"
          onClick={() => onJumpTab("cross")}
          className="px-2.5 py-1 rounded-lg surface-elevated hover:border-[var(--accent-gold)] text-[var(--text-muted)] hover:text-[var(--text-main)] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
        >
          <span className="font-mono tone-gold">②</span>
          <span>看東西共通與矛盾</span>
        </button>
        <span className="text-[var(--text-muted)]/60">→</span>
        <button
          type="button"
          onClick={() => onJumpTab("tarot")}
          className="px-2.5 py-1 rounded-lg surface-elevated hover:border-[var(--accent-gold)] text-[var(--text-muted)] hover:text-[var(--text-main)] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
        >
          <span className="font-mono tone-gold">③</span>
          <span>具體占卜／三脈合盤</span>
        </button>
      </div>
    </section>
  );
}

interface OnboardingTourDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenBirthForm: () => void;
  onJumpTab: (tab: TabKey) => void;
  onOpenGlossary?: () => void;
  onComplete: () => void;
}

const INTENT_QUICK_ROUTES: {
  id: string;
  question: string;
  plainDesc: string;
  badge: string;
  pill: string;
  icon: React.ComponentType<{ className?: string }>;
  tab: TabKey;
}[] = [
  {
    id: "manual",
    question: "我想先看懂自己的天賦、盲點與今年重點",
    plainDesc: "不用懂術語！直接看「人類原廠使用說明書」四格出廠規格與六大人生白話專論。",
    badge: "最推薦新手起點",
    pill: "pill-cinnabar",
    icon: UserCheck,
    tab: "personal",
  },
  {
    id: "cross",
    question: "我想知道東方（八字紫微）和西方（星盤人類圖）哪裡一致、哪裡矛盾",
    plainDesc: "透過 6×10 交叉論證矩陣與白話命理全書，區分高勝率共識天賦與內在修煉題。",
    badge: "十脈交叉驗證",
    pill: "pill-indigo",
    icon: Scale,
    tab: "cross",
  },
  {
    id: "oracle",
    question: "我眼前有一件猶豫不決的事（轉職／感情／簽約二選一）",
    plainDesc: "直接用 78 張偉特塔羅親手洗牌、北歐盧恩或京房六爻起卦，馬上拿到具體行動建議。",
    badge: "即時決策占決",
    pill: "pill-gold",
    icon: Wand2,
    tab: "tarot",
  },
  {
    id: "compat",
    question: "我想看兩個人適不適合交往、結婚或一起創業合夥",
    plainDesc: "從本機收藏庫一鍵帶入對象，切換「全維度／伴侶／事業」三視角與東西三脈合盤。",
    badge: "三脈深度合盤",
    pill: "pill-jade",
    icon: HeartHandshake,
    tab: "tools",
  },
  {
    id: "kline",
    question: "我想看自己今年到未來幾十年的運勢高低起伏",
    plainDesc: "透過 45 年運勢 K 線圖一眼看懂主升段與築底期，提前佈局進攻與風控節奏。",
    badge: "長線大運走勢",
    pill: "pill-ochre",
    icon: TrendingUp,
    tab: "kline",
  },
];

const TOUR_STEPS = [
  {
    step: 1,
    badge: "步驟 1 / 4 · 生辰工坊與收藏庫",
    title: "輸入一次生辰，三頁籤收藏管理、100% 本機零雲端",
    icon: HardDrive,
    tone: "callout-jade",
    summary:
      "支援陽曆（國曆）、農曆與閏月換算，並依全球 42 座城市經度自動校正天文真太陽時與歷史夏令時。不確定出生時辰也能勾選「不確定」，系統會自動降權並標示最可靠的三柱項目。",
    bullets: [
      "全新「生辰命造工坊」分為「生成 / 編輯」、「收藏命造庫」與「備份與金庫」三頁籤，可建立本人、伴侶、家人與客戶檔案並一鍵切換排盤。",
      "所有命造、論命備註與占卜紀錄皆存在你自己的瀏覽器（IndexedDB + localStorage 雙軌），換機時點「匯出備份 (.json)」即可完整帶著走。",
    ],
    showInteractiveDemo: false,
    actionLabel: "現在就設定我的生辰",
    actionKind: "birth" as const,
  },
  {
    step: 2,
    badge: "步驟 2 / 4 · 四層導覽 × 人類原廠說明書",
    title: "由淺入深四層閱讀：先看白話結論，再細看東西十脈",
    icon: UserCheck,
    tone: "callout-cinnabar",
    summary:
      "全站 11 大功能依閱讀深度排成四層：「01 原廠總覽・十脈論證」先給你白話全貌，「02 東方五脈」精算八字四參合與紫微飛星，「03 西方五脈」呈現金星水逆與人類圖，「04 行運占決」解決當下抉擇與合盤。",
    bullets: [
      "「原廠總論」把複雜命盤譯為四格出廠規格（核心天賦、省力環境、過熱警訊、東西矛盾修煉題），堅持反宿命論、絕不恐嚇。",
      "「八字命理」內建「四參合定用（旺衰×格局×調候×流通）」自動複核，公開呈現流派共識與正向轉化建議。",
    ],
    showInteractiveDemo: false,
    actionLabel: "前往東西十脈論證",
    actionKind: "cross" as const,
  },
  {
    step: 3,
    badge: "步驟 3 / 4 · 全站白話導覽 × 點詞秒懂",
    title: "完全不懂命理術語？每一頁都有 30 秒白話指引與點詞翻譯",
    icon: HelpCircle,
    tone: "callout-gold",
    summary:
      "我們把艱深的古文與專有名詞全面白話化：每個主頁面上方都有「✦ 白話導覽」條，而文章中所有帶虛線底線的詞彙都能直接點擊彈出「典籍原義 → 白話翻譯 → 生活實戰建議」。",
    bullets: [
      "試點下方任一金箔詞彙，立刻體驗零壓力的三層白話翻譯卡片！",
      "任何頁面按下快捷鍵 ⌘K（Windows 為 Ctrl+K）都能瞬間開啟典籍百科，即時檢索全部原典。",
    ],
    showInteractiveDemo: true,
    actionLabel: "去六大人生專論看白話解讀",
    actionKind: "personal" as const,
  },
  {
    step: 4,
    badge: "步驟 4 / 4 · 即時占決 × 雙模式與護眼切換",
    title: "日常問事、三脈合盤，以及「白話探索 × 專業工作台」切換",
    icon: BookMarked,
    tone: "callout-indigo",
    summary:
      `面對具體問題隨時可用 78 張偉特塔羅、京房六爻、奇門遁甲與三脈合盤；側欄更可一鍵切換「白話探索」與「專業工作台」，並隨時以 ⌘K 檢索 ${KB_MANIFEST.dbFileCount} 座原典庫。`,
    bullets: [
      "「專業工作台」提供客戶命造 CRM、四參合共識徽章、Markdown／JSON 商業命書、AI 防幻覺 Prompt 與 MCP 2026 規格複製。",
      "右上角可隨時切換「月白宣紙（日）」與「玄玉夜覽（夜）」護眼模式，也支援手機／電腦安裝為獨立 PWA App。",
    ],
    showInteractiveDemo: false,
    actionLabel: "完成導覽，開始探索",
    actionKind: "done" as const,
  },
];

export function OnboardingTourDialog({
  open,
  onOpenChange,
  onOpenBirthForm,
  onJumpTab,
  onOpenGlossary,
  onComplete,
}: OnboardingTourDialogProps) {
  const [mode, setMode] = useState<"intent" | "tour">("intent");
  const [stepIdx, setStepIdx] = useState(0);
  const current = TOUR_STEPS[stepIdx] || TOUR_STEPS[0];
  const Icon = current.icon;

  const handleIntentPick = (tab: TabKey) => {
    onComplete();
    onOpenChange(false);
    onJumpTab(tab);
  };

  const handleAction = () => {
    onComplete();
    onOpenChange(false);
    if (current.actionKind === "birth") {
      onOpenBirthForm();
    } else if (current.actionKind === "personal") {
      onJumpTab("personal");
    } else if (current.actionKind === "cross") {
      onJumpTab("cross");
    }
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="天機玄樞・新手互動導覽與白話指南"
      description="免懂命理術語——依你的需求 1 鍵直達，或花 1 分鐘掌握全站心法"
      icon={<Compass className="w-4 h-4" />}
      maxWidthClass="sm:max-w-2xl"
      contentClassName="max-h-[90dvh]"
    >
      <div className="p-4 sm:p-5 space-y-4 text-xs">
        {/* 2-Mode Segmented Switcher: Intent Quick-Start vs 4-Step Tour */}
        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-2xl segmented-track"
          role="tablist"
          aria-label="導覽模式切換"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "intent"}
            onClick={() => setMode("intent")}
            className={`py-2 px-3 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              mode === "intent"
                ? "btn-imperial shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>我想先看什麼？（場景快導）</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "tour"}
            onClick={() => setMode("tour")}
            className={`py-2 px-3 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              mode === "tour"
                ? "btn-imperial shadow-xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>1 分鐘完整導覽（4 步驟）</span>
          </button>
        </div>

        {/* MODE 1: INTENT-BASED QUICK-START ROUTER */}
        {mode === "intent" && (
          <div className="space-y-3">
            <div className="editorial-callout callout-gold !py-2.5 !px-3.5 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[var(--text-main)]/92">
                <strong className="tone-gold">不知道從哪個分頁開始？</strong>
                點選最貼近你此刻想了解的主題，系統直接帶你到對應的白話解析頁。
              </p>
              <button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onOpenBirthForm();
                }}
                className="tag-slip pill-cinnabar font-bold cursor-pointer hover:opacity-90 shrink-0"
              >
                <SlidersHorizontal className="w-3 h-3" />
                先輸入我的生辰
              </button>
            </div>

            <div className="space-y-2">
              {INTENT_QUICK_ROUTES.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleIntentPick(item.tab)}
                    className="w-full text-left profile-vault-card rounded-2xl p-3.5 flex items-center justify-between gap-3 cursor-pointer group"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${item.pill}`}>
                        <ItemIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-cinnabar)] transition-colors">
                            {item.question}
                          </span>
                          <span className={`tag-slip text-[10px] ${item.pill}`}>{item.badge}</span>
                        </div>
                        <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                          {item.plainDesc}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 tone-gold shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                );
              })}
            </div>

            {/* Interactive Jargon Teaser Strip */}
            <div className="surface-elevated rounded-2xl p-3.5 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold tone-indigo flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" />
                  全站「點詞秒懂」體驗（點任一詞試試看）：
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <TermExplain term="人類原廠使用說明書" variant="chip" />
                  <TermExplain term="喜用神" variant="chip" />
                  <TermExplain term="四參合定用" variant="chip" />
                  <TermExplain term="水星逆行" variant="chip" />
                </div>
              </div>
              {onOpenGlossary && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenChange(false);
                    onOpenGlossary();
                  }}
                  className="px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <BookMarked className="w-3.5 h-3.5 tone-gold" />
                  瀏覽全部典籍百科
                </button>
              )}
            </div>
          </div>
        )}

        {/* MODE 2: 4-STEP INTERACTIVE TOUR */}
        {mode === "tour" && (
          <div className="space-y-4">
            {/* Step Progress Pills */}
            <div className="grid grid-cols-4 gap-1.5">
              {TOUR_STEPS.map((s, idx) => (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`py-1.5 px-2 rounded-xl text-[10.5px] font-bold transition-all cursor-pointer border ${
                    idx === stepIdx
                      ? "pill-cinnabar border-[var(--accent-cinnabar)]/40"
                      : idx < stepIdx
                      ? "pill-jade border-[var(--accent-jade)]/30"
                      : "surface-elevated border-transparent text-[var(--text-muted)]"
                  }`}
                  aria-label={`跳至第 ${idx + 1} 步`}
                >
                  <span className="font-mono">0{s.step}</span>
                  <span className="hidden sm:inline ml-1">
                    {s.step === 1
                      ? "生辰工坊"
                      : s.step === 2
                      ? "原廠手冊"
                      : s.step === 3
                      ? "點詞秒懂"
                      : "占決模式"}
                  </span>
                </button>
              ))}
            </div>

            {/* Active Step Card */}
            <div className={`editorial-callout ${current.tone} space-y-3`}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="tag-slip pill-gold text-[10.5px] font-bold">{current.badge}</span>
                <Icon className="w-4 h-4 tone-cinnabar" />
              </div>
              <h3 className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)]">
                {current.title}
              </h3>
              <p className="text-[13px] leading-[1.85] text-[var(--text-main)]/92">{current.summary}</p>
              <ul className="space-y-2 pt-1">
                {current.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-[12px] leading-[1.75] text-[var(--text-main)]/90">
                    <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {current.showInteractiveDemo && (
                <div className="pt-2 border-t border-[var(--border-subtle)]/60 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold tone-gold mr-1">立即試點：</span>
                  <TermExplain term="喜用神" variant="chip" />
                  <TermExplain term="三方四正" variant="chip" />
                  <TermExplain term="內在權威" variant="chip" />
                  <TermExplain term="紫微四化互飛" variant="chip" />
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  className="px-3 py-2 rounded-xl surface-elevated font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  上一步
                </button>
                {stepIdx < TOUR_STEPS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
                    className="px-3 py-2 rounded-xl pill-gold font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    下一步
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleAction}
                className="px-4 py-2 rounded-xl btn-imperial font-bold inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {current.actionLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </AppDialog>
  );
}
