"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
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
} from "lucide-react";

export { OnboardingWelcomeBanner, type OnboardingBannerProps } from "@/components/common/OnboardingWelcomeBanner";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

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
  numeral: string;
  question: string;
  plainDesc: string;
  badge: string;
  pill: string;
  icon: React.ComponentType<{ className?: string }>;
  tab: TabKey;
}[] = [
  {
    id: "manual",
    numeral: "壹",
    question: "想看懂天賦、盲點與今年節奏",
    plainDesc: "不用術語，直接讀白話總覽與六大專論。",
    badge: "最推薦起點",
    pill: "pill-cinnabar",
    icon: UserCheck,
    tab: "personal",
  },
  {
    id: "cross",
    numeral: "貳",
    question: "東方與西方哪裡一致、哪裡拉扯？",
    plainDesc: "一致處確認強項，分歧處看課題。",
    badge: "東西十脈印證",
    pill: "pill-indigo",
    icon: Scale,
    tab: "cross",
  },
  {
    id: "oracle",
    numeral: "參",
    question: "有件猶豫不決的事",
    plainDesc: "抽塔羅、盧恩或起六爻，理出方向。",
    badge: "即時占決",
    pill: "pill-gold",
    icon: Wand2,
    tab: "tarot",
  },
  {
    id: "compat",
    numeral: "肆",
    question: "想看兩人適不適合相處或合夥",
    plainDesc: "帶入兩人生辰，看關係與合夥視角。",
    badge: "三脈深度合盤",
    pill: "pill-jade",
    icon: HeartHandshake,
    tab: "compat",
  },
  {
    id: "kline",
    numeral: "伍",
    question: "想看未來數十年的起伏",
    plainDesc: "45 年曲線看順風年與蓄力期。",
    badge: "長線大運走勢",
    pill: "pill-ochre",
    icon: TrendingUp,
    tab: "kline",
  },
  {
    id: "living",
    numeral: "陸",
    question: "想記錄日常，驗證自己的節奏",
    plainDesc: "記錄每日狀態，讓建議更貼近你。",
    badge: "動態活盤校準",
    pill: "pill-jade",
    icon: Sparkles,
    tab: "living-chart",
  },
];

const TOUR_STEPS = [
  {
    step: 1,
    seal: "立名",
    badge: "步驟 1 / 4 · 生辰",
    title: "輸入一次生辰",
    icon: HardDrive,
    tone: "callout-jade",
    summary:
      "國曆、農曆、閏月都支援，依出生城市校準真太陽時。不知道時辰也能勾選。",
    bullets: [
      "可收藏本人、伴侶、家人與客戶檔案，隨時切換年份。",
      "檔案預設只留你的裝置，換機可匯出帶走。",
    ],
    showInteractiveDemo: false,
    actionLabel: "現在就輸入我的生辰",
    actionKind: "birth" as const,
  },
  {
    step: 2,
    seal: "十脈",
    badge: "步驟 2 / 4 · 先看重點",
    title: "先讀結論，再深入",
    icon: UserCheck,
    tone: "callout-cinnabar",
    summary:
      "先從總覽看全貌，再依興趣深入東方、西方、占決、合盤或造物。",
    bullets: [
      "總覽把命盤整理成天賦、省力環境、警訊與東西張力四格。",
      "八字頁對照旺衰、格局與調候，說明喜用依據。",
    ],
    showInteractiveDemo: false,
    actionLabel: "看東西對照",
    actionKind: "cross" as const,
  },
  {
    step: 3,
    seal: "白話",
    badge: "步驟 3 / 4 · 查術語",
    title: "不懂術語？點詞就有白話",
    icon: HelpCircle,
    tone: "callout-gold",
    summary:
      "虛線底線的名詞都能點：原義、白話、日常怎麼用。",
    bullets: [
      "點下方任一詞試試。",
      `按 ⌘K / Ctrl+K 打開百科，搜尋 ${KB_MANIFEST.dbFileCount} 部典籍。`,
    ],
    showInteractiveDemo: true,
    actionLabel: "看六大專論",
    actionKind: "personal" as const,
  },
  {
    step: 4,
    seal: "書房",
    badge: "步驟 4 / 4 · 兩種視角",
    title: "日常自省或專業諮詢，都能用",
    icon: BookMarked,
    tone: "callout-indigo",
    summary:
      "抉擇時用塔羅、盧恩、六爻或合盤；也可切換白話與專業視角。",
    bullets: [
      "專業視角提供原義、依據細節、客戶檔案與命書匯出。",
      "右上角可切換日間／夜間主題，也能加入手機桌面。",
    ],
    showInteractiveDemo: false,
    actionLabel: "開始探索",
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
  const prefersReduced = useReducedMotion();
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
      title="使用導覽"
      description="依你最在意的事直達，或花 1 分鐘認識玄樞"
      icon={<Compass className="w-4 h-4" />}
      maxWidthClass="sm:max-w-2xl"
      contentClassName="max-h-[90dvh]"
    >
      <div className="p-4 sm:p-5 space-y-4 text-xs">
        {/* 2-Mode Segmented Switcher: Intent Quick-Start vs 4-Step Tour */}
        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-[3px] segmented-track"
          role="tablist"
          aria-label="導覽模式切換"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "intent"}
            onClick={() => setMode("intent")}
            className={`py-2 px-3 rounded-[3px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              mode === "intent"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            <span>我現在想看什麼？</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "tour"}
            onClick={() => setMode("tour")}
            className={`py-2 px-3 rounded-[3px] font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              mode === "tour"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>1 分鐘認識玄樞</span>
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {/* MODE 1: INTENT-BASED QUICK-START ROUTER */}
          {mode === "intent" && (
            <m.div
              key="mode-intent"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: SONG_EASE }}
              className="space-y-3"
            >
              <div className="editorial-callout callout-gold !py-2.5 !px-3.5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[var(--text-main)]/92">
                  <strong className="tone-gold">第一次造訪？</strong>
                  輸入出生時間排盤，或挑主題進入。
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href="/onboarding"
                    onClick={() => {
                      onComplete();
                      onOpenChange(false);
                    }}
                    className="tag-slip pill-brand font-bold cursor-pointer hover:opacity-90"
                  >
                    <Sparkles className="w-3 h-3" />
                    開始排盤
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenChange(false);
                      onOpenBirthForm();
                    }}
                    className="tag-slip pill-cinnabar font-bold cursor-pointer hover:opacity-90"
                  >
                    <SlidersHorizontal className="w-3 h-3" />
                    快速填生辰
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {INTENT_QUICK_ROUTES.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <m.button
                      key={item.id}
                      type="button"
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: prefersReduced ? 0 : idx * 0.04,
                        ease: SONG_EASE,
                      }}
                      onClick={() => handleIntentPick(item.tab)}
                      className="w-full text-left profile-vault-card rounded-[3px] p-3.5 flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="relative shrink-0 mt-0.5">
                          <div className={`w-9 h-9 rounded-[3px] flex items-center justify-center ${item.pill}`}>
                            <ItemIcon className="w-4 h-4" />
                          </div>
                          <span
                            aria-hidden="true"
                            className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] font-serif-editorial text-[11.5px] font-bold tone-gold flex items-center justify-center"
                          >
                            {item.numeral}
                          </span>
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-cinnabar)] transition-colors">
                              {item.question}
                            </span>
                            <span className={`tag-slip text-[11.5px] ${item.pill}`}>{item.badge}</span>
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                            {item.plainDesc}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 tone-gold shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </m.button>
                  );
                })}
              </div>

              {/* Interactive Jargon Teaser Strip */}
              <div className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-1.5">
                  <div className="text-[11.5px] font-bold tone-indigo flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    點詞看白話：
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
                    className="px-3 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[11.5px] font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <BookMarked className="w-3.5 h-3.5 tone-gold" />
                    打開典籍百科
                  </button>
                )}
              </div>
            </m.div>
          )}

          {/* MODE 2: 4-STEP INTERACTIVE TOUR */}
          {mode === "tour" && (
            <m.div
              key="mode-tour"
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.26, ease: SONG_EASE }}
              className="space-y-4"
            >
              {/* Animated Celadon Progress Hairline */}
              <div className="h-[2px] w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <m.div
                  className="h-full bg-[var(--accent-brand)]"
                  initial={false}
                  animate={{ width: `${((stepIdx + 1) / TOUR_STEPS.length) * 100}%` }}
                  transition={{ duration: 0.36, ease: SONG_EASE }}
                />
              </div>

              {/* Step Progress Pills */}
              <div className="grid grid-cols-4 gap-1.5">
                {TOUR_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`py-1.5 px-2 rounded-[3px] text-xs font-bold transition-all cursor-pointer border ${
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
                        ? "生辰設定"
                        : s.step === 2
                        ? "六大篇章"
                        : s.step === 3
                        ? "點擊查詞"
                        : "雙視角模式"}
                    </span>
                  </button>
                ))}
              </div>

              {/* Active Step Card with Folio Cross-Fade */}
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={current.step}
                  initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.26, ease: SONG_EASE }}
                  className={`editorial-callout ${current.tone} space-y-3`}
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="inline-flex items-center gap-2">
                      <span className="seal-stamp seal-stamp-hanko text-[11.5px]">{current.seal}</span>
                      <span className="tag-slip pill-gold text-xs font-bold">{current.badge}</span>
                    </div>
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
                      <span className="text-[11.5px] font-bold tone-gold mr-1">立即試點：</span>
                      <TermExplain term="喜用神" variant="chip" />
                      <TermExplain term="三方四正" variant="chip" />
                      <TermExplain term="內在權威" variant="chip" />
                      <TermExplain term="紫微四化互飛" variant="chip" />
                    </div>
                  )}
                </m.div>
              </AnimatePresence>

              {/* Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={stepIdx === 0}
                    onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                    className="px-3 py-2 rounded-[3px] surface-elevated font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    上一步
                  </button>
                  {stepIdx < TOUR_STEPS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => setStepIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
                      className="px-3 py-2 rounded-[3px] pill-gold font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      下一步
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAction}
                  className="px-4 py-2 rounded-[3px] btn-imperial font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {current.actionLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </AppDialog>
  );
}
