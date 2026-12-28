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
    question: "我想先讀懂自己的天賦底牌、盲點與今年節奏",
    plainDesc: "不必懂任何術語——直接閱讀「人類原廠使用說明書」與六大人生白話專論。",
    badge: "最推薦起點",
    pill: "pill-cinnabar",
    icon: UserCheck,
    tab: "personal",
  },
  {
    id: "cross",
    numeral: "貳",
    question: "我想看東方（八字紫微）與西方（星盤人類圖）哪裡一致、哪裡拉扯",
    plainDesc: "讓東西十脈同台對話：高共識處確認你的天賦強項，分歧處照見內在修煉課題。",
    badge: "東西十脈印證",
    pill: "pill-indigo",
    icon: Scale,
    tab: "cross",
  },
  {
    id: "oracle",
    numeral: "參",
    question: "眼前有一件猶豫不決的事（轉職／感情／合作二選一）",
    plainDesc: "親手洗牌抽取 78 張偉特塔羅，或運用北歐盧恩與京房六爻，立即獲得清晰方向。",
    badge: "即時占決",
    pill: "pill-gold",
    icon: Wand2,
    tab: "tarot",
  },
  {
    id: "compat",
    numeral: "肆",
    question: "我想看看兩個人適不適合交往、長久相處或一起合夥",
    plainDesc: "從收藏庫一鍵帶入彼此生辰，自由切換全維度、親密關係與事業合夥三種視角。",
    badge: "三脈深度合盤",
    pill: "pill-jade",
    icon: HeartHandshake,
    tab: "compat",
  },
  {
    id: "kline",
    numeral: "伍",
    question: "我想鳥瞰今年到未來數十年的運勢高低起伏",
    plainDesc: "透過 45 年人生運勢曲線一眼看清順風擴張年與蓄力築底期，提前從容佈局。",
    badge: "長線大運走勢",
    pill: "pill-ochre",
    icon: TrendingUp,
    tab: "kline",
  },
  {
    id: "living",
    numeral: "陸",
    question: "我想把日常真實體感與決策寫回命盤，驗證屬於自己的節奏",
    plainDesc: "開啟活盤實驗室，將每日狀態與節氣行運交叉校準，把靜態命盤變成動態個人儀表板。",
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
    badge: "步驟 1 / 4 · 生辰設定與私密收藏",
    title: "輸入一次生辰，完整收藏親友與個人檔案",
    icon: HardDrive,
    tone: "callout-jade",
    summary:
      "支援陽曆（國曆）、農曆與閏月換算，並依全球 42 座城市經度自動校準天文真太陽時與歷史夏令時。若不確定出生時辰也能安心勾選，系統會自動標示最可靠的重點項目。",
    bullets: [
      "「生辰命造工坊」可自由建立本人、伴侶、家人與客戶檔案，並透過頂部西元年膠囊隨時切換流年回測驗運。",
      "所有檔案、筆記與占卜紀錄僅保存在你的個人裝置，絕不上傳雲端；換機時一鍵匯出備份即可完整帶走。",
    ],
    showInteractiveDemo: false,
    actionLabel: "現在就輸入我的生辰",
    actionKind: "birth" as const,
  },
  {
    step: 2,
    seal: "十脈",
    badge: "步驟 2 / 4 · 六大篇章由淺入深",
    title: "先讀白話結論，再依興趣深入東西十脈與生活造物",
    icon: UserCheck,
    tone: "callout-cinnabar",
    summary:
      "全站六大篇章、二十個工具依閱讀深度編排：從「天賦總覽・十脈映照」看懂全貌，再依興趣探索「東方五脈」、「西方五脈」、「即時占決」、「行運合盤」與「生活造物」。",
    bullets: [
      "「原廠總論」把複雜命盤化為四格出廠規格（核心天賦、省力環境、過熱警訊、東西張力），並可在頁首隨時切換西元年回測過往或預看明年。",
      "「八字命理」內建四參合自動複核，完整對照旺衰、格局、調候與五行流通，讓你真正看懂用神脈絡。",
    ],
    showInteractiveDemo: false,
    actionLabel: "前往東西十脈印證",
    actionKind: "cross" as const,
  },
  {
    step: 3,
    seal: "白話",
    badge: "步驟 3 / 4 · 現代白話與術語查詢",
    title: "完全不懂命理術語？每一頁都有白話指引與點詞翻譯",
    icon: HelpCircle,
    tone: "callout-gold",
    summary:
      "我們將艱深的古文與術語全面轉譯為現代白話：每個工具上方皆附有白話指引，內文所有帶虛線底線的名詞都能直接點擊查看「典籍原義 → 白話翻譯 → 日常怎麼用」。",
    bullets: [
      "試點下方任一詞彙，立刻體驗無壓力的白話翻譯卡片。",
      `隨時按下快捷鍵 ⌘K（Windows 為 Ctrl+K）即可打開原典百科，檢索全站 ${KB_MANIFEST.dbFileCount} 部東西方經典。`,
    ],
    showInteractiveDemo: true,
    actionLabel: "閱讀六大人生白話專論",
    actionKind: "personal" as const,
  },
  {
    step: 4,
    seal: "書房",
    badge: "步驟 4 / 4 · 雙視角切換 × 晨昏雙色主題",
    title: "從日常自省到專業顧問，一套系統陪伴不同階段的你",
    icon: BookMarked,
    tone: "callout-indigo",
    summary:
      "面對具體抉擇可隨時使用偉特塔羅、北歐盧恩、京房六爻與三脈合盤；側欄更可依閱讀習慣切換「白話探索」與「專業工作台」，享受從容細膩的閱讀體驗。",
    bullets: [
      "「專業工作台」提供完整古籍原義、十脈權重細節、客戶檔案分類與自訂署名命書匯出。",
      "右上角太極開關可隨時切換「陽・汝窯素宣」與「陰・松煙墨硯」雙色主題，亦支援加入手機桌面隨時開啟。",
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
      title="GENSHU · 玄樞・使用導覽與探索起點"
      description="不必懂任何命理術語——依你此刻最在意的事一鍵直達，或花 1 分鐘認識全站脈絡"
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
            className={`py-2 px-3 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              mode === "tour"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>1 分鐘認識全站（4 步驟）</span>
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
                  輸入出生時間即可開始排盤，或直接挑一個想看的主題進入。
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
                      className="w-full text-left profile-vault-card rounded-2xl p-3.5 flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="relative shrink-0 mt-0.5">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${item.pill}`}>
                            <ItemIcon className="w-4 h-4" />
                          </div>
                          <span
                            aria-hidden="true"
                            className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] font-serif-editorial text-[11.5px] font-semibold tone-gold flex items-center justify-center"
                          >
                            {item.numeral}
                          </span>
                        </div>
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-cinnabar)] transition-colors">
                              {item.question}
                            </span>
                            <span className={`tag-slip text-[length:var(--type-meta)] ${item.pill}`}>{item.badge}</span>
                          </div>
                          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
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
              <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-1.5">
                  <div className="text-[length:var(--type-meta)] font-semibold tone-indigo flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    白話翻譯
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
                    className="px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <BookMarked className="w-3.5 h-3.5 tone-gold" />
                    翻閱全部原典百科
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
                    className={`py-1.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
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
                      <span className="seal-stamp seal-stamp-hanko text-[length:var(--type-meta)]">{current.seal}</span>
                      <span className="tag-slip pill-gold text-xs font-semibold">{current.badge}</span>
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
                      <span className="text-[length:var(--type-meta)] font-semibold tone-gold mr-1">立即試點：</span>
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
                  className="px-4 py-2 rounded-xl btn-imperial font-bold inline-flex items-center gap-1.5 cursor-pointer"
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
