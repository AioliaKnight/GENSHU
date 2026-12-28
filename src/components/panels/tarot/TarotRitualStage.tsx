"use client";

import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  BookMarked,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Hand,
  History,
  KeyRound,
  Layers,
  ListChecks,
  PencilLine,
  Shuffle,
  SlidersHorizontal,
  Wand2,
} from "lucide-react";
import {
  recommendTarotSpread,
  reframeTarotQuestion,
} from "@/lib/data/tarotAdvancedMeta";
import { TAROT_SPREADS } from "@/lib/engines/tarotEngine";
import type { TarotSpreadId, TarotSpreadResult } from "@/lib/types";
import {
  SPREAD_RECOMMENDED_QUESTIONS,
  SPREAD_USAGE_GUIDES,
  SpreadMiniDiagram,
  TAROT_QUESTION_CATEGORIES,
  type TarotQuestionCategoryId,
} from "./tarotHelpers";
import { GenshuMascotScene } from "@/components/common/GenshuMascotScene";

type SpreadCategory = "popular" | "life" | "deep" | "all";

const SPREAD_CATEGORY_MAP: Record<TarotSpreadId, Exclude<SpreadCategory, "all">> = {
  single: "popular",
  three_time: "popular",
  simple_cross: "popular",
  choice_two: "popular",
  love_bond: "life",
  career_wealth: "life",
  moon_cycle: "life",
  shadow_work: "deep",
  horseshoe: "deep",
  celtic_cross: "deep",
};

const CATEGORY_TABS: { id: SpreadCategory; label: string }[] = [
  { id: "popular", label: "常用推薦" },
  { id: "life", label: "感情與事業" },
  { id: "deep", label: "深度進階" },
  { id: "all", label: "全部（10）" },
];

export interface TarotRitualStageProps {
  spreadId: TarotSpreadId;
  onChangeSpreadId: (id: TarotSpreadId) => void;
  deckMode: "full78" | "major22";
  onChangeDeckMode: (mode: "full78" | "major22") => void;
  allowReversed: boolean;
  onChangeAllowReversed: (val: boolean) => void;
  question: string;
  onChangeQuestion: (q: string) => void;
  customSeed: string;
  onChangeCustomSeed: (seed: string) => void;
  showSeedInput: boolean;
  onToggleSeedInput: () => void;
  history: TarotSpreadResult[];
  onOpenPhysicalDeck: () => void;
  onOpenDeckAtlas: () => void;
  onOpenLineage: () => void;
  onStartShuffle: () => void;
  onSelectHistory: (item: TarotSpreadResult) => void;
}

export function TarotRitualStage({
  spreadId,
  onChangeSpreadId,
  deckMode,
  onChangeDeckMode,
  allowReversed,
  onChangeAllowReversed,
  question,
  onChangeQuestion,
  customSeed,
  onChangeCustomSeed,
  showSeedInput,
  onToggleSeedInput,
  history,
  onOpenPhysicalDeck,
  onOpenDeckAtlas,
  onOpenLineage,
  onStartShuffle,
  onSelectHistory,
}: TarotRitualStageProps) {
  const [spreadCategory, setSpreadCategory] = useState<SpreadCategory>(() =>
    SPREAD_CATEGORY_MAP[spreadId] || "popular"
  );
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showAllSlots, setShowAllSlots] = useState(false);
  const [questionTab, setQuestionTab] = useState<TarotQuestionCategoryId>("recommended");
  const [isCustomEditing, setIsCustomEditing] = useState(false);
  const [choiceOptA, setChoiceOptA] = useState("留在現狀穩健發展");
  const [choiceOptB, setChoiceOptB] = useState("跳槽轉型迎接新機會");

  const applyChoiceOptions = (nextA: string, nextB: string) => {
    setChoiceOptA(nextA);
    setChoiceOptB(nextB);
    const aTxt = nextA.trim() || "方案 A";
    const bTxt = nextB.trim() || "方案 B";
    onChangeQuestion(`選項 A（${aTxt}）與選項 B（${bTxt}）各自的過程與結果怎麼選？`);
  };

  const smartSpreadRec = useMemo(() => recommendTarotSpread(question), [question]);
  const questionReframe = useMemo(() => reframeTarotQuestion(question), [question]);

  const activeSpread = useMemo(
    () => TAROT_SPREADS.find((s) => s.id === spreadId) || TAROT_SPREADS[1],
    [spreadId]
  );

  const activeGuide = SPREAD_USAGE_GUIDES[activeSpread.id];

  const visibleSpreads = useMemo(() => {
    if (spreadCategory === "all") return TAROT_SPREADS;
    return TAROT_SPREADS.filter((sp) => SPREAD_CATEGORY_MAP[sp.id] === spreadCategory);
  }, [spreadCategory]);

  const activeQuestionList = useMemo(() => {
    if (questionTab === "recommended") {
      return SPREAD_RECOMMENDED_QUESTIONS[activeSpread.id] || [];
    }
    return (
      TAROT_QUESTION_CATEGORIES.find((c) => c.id === questionTab)?.questions || []
    );
  }, [questionTab, activeSpread.id]);

  const isPresetQuestion = useMemo(() => {
    const trimmed = question.trim();
    if (!trimmed) return false;
    const allPresets = [
      ...Object.values(SPREAD_RECOMMENDED_QUESTIONS).flat(),
      ...TAROT_QUESTION_CATEGORIES.flatMap((c) => c.questions),
    ];
    return allPresets.includes(trimmed);
  }, [question]);

  const handleSelectSpread = (nextId: TarotSpreadId) => {
    const prevId = spreadId;
    onChangeSpreadId(nextId);
    setShowAllSlots(false);
    // 榮格心靈牌陣依規範使用 22 張大阿爾克納；切回其他牌陣時自動復原完整 78 張
    if (nextId === "shadow_work" && deckMode !== "major22") {
      onChangeDeckMode("major22");
    } else if (prevId === "shadow_work" && nextId !== "shadow_work" && deckMode === "major22") {
      onChangeDeckMode("full78");
    }
    // If user hasn't typed a custom question (or is on recommended tab), auto-sync first recommended question
    const nextRecs = SPREAD_RECOMMENDED_QUESTIONS[nextId];
    if (nextRecs && nextRecs.length > 0 && (!question.trim() || isPresetQuestion)) {
      onChangeQuestion(nextRecs[0]);
    }
  };

  const displayedPositions =
    showAllSlots || activeSpread.positions.length <= 5
      ? activeSpread.positions
      : activeSpread.positions.slice(0, 5);

  return (
    <section className="antique-frame archival-corner-frame tarot-altar-glow rounded-2xl p-4 sm:p-6 space-y-5 animate-scroll-reveal">
      {/* 1. Clean Masthead + Collapsible Advanced Settings Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <GenshuMascotScene scene="tarot-question" size={50} bubbleAlign="left" />
          <div className="space-y-0.5 min-w-0">
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
              <Wand2 className="w-4 h-4 tone-brand shrink-0" />
              <span>選牌陣・點選想問的問題</span>
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              兩步驟開抽：先挑合適的牌陣，再從下方選題（或自行修改）即可開始洗牌。
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowAdvanced((v) => !v)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors shrink-0 ${
            showAdvanced || showSeedInput || Boolean(customSeed.trim())
              ? "pill-gold border-[var(--accent-gold)]/50"
              : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>
            進階設定（{deckMode === "full78" ? "78張" : "22大牌"}・{allowReversed ? "含逆位" : "僅正位"}）
          </span>
          {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 2. Collapsible Advanced Drawer */}
      {showAdvanced && (
        <div className="surface-elevated rounded-xl px-3.5 py-3 border border-[var(--border-subtle)] space-y-3 text-xs animate-tab-enter">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">牌組：</span>
              <div
                role="group"
                aria-label="牌組張數切換"
                className="inline-flex rounded-lg p-0.5 surface-card border border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  onClick={() => onChangeDeckMode("full78")}
                  className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                    deckMode === "full78"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  完整 78 張
                </button>
                <button
                  type="button"
                  onClick={() => onChangeDeckMode("major22")}
                  className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                    deckMode === "major22"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  僅 22 張大牌
                </button>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={allowReversed}
                onClick={() => onChangeAllowReversed(!allowReversed)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-semibold cursor-pointer transition-colors ${
                  allowReversed
                    ? "pill-cinnabar border-[var(--accent-cinnabar)]/35"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                    allowReversed
                      ? "bg-[var(--accent-cinnabar)] border-[var(--accent-cinnabar)] text-white"
                      : "border-[var(--border-strong)]"
                  }`}
                >
                  {allowReversed && <Check className="w-2.5 h-2.5" />}
                </span>
                <span>包含逆位</span>
              </button>

              <button
                type="button"
                onClick={onToggleSeedInput}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold transition-colors ${
                  showSeedInput || customSeed.trim()
                    ? "pill-gold border-[var(--accent-gold)]/45"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <KeyRound className="w-3 h-3" />
                輸入牌局編號
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-[var(--border-subtle)]/70">
              <button
                type="button"
                onClick={onOpenPhysicalDeck}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold pill-indigo hover:opacity-90 active:scale-95"
              >
                <Hand className="w-3.5 h-3.5" />
                輸入實體牌
              </button>
              <button
                type="button"
                onClick={onOpenDeckAtlas}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)] active:scale-95"
              >
                <BookMarked className="w-3.5 h-3.5 tone-gold" />
                78 牌圖鑑
              </button>
              <button
                type="button"
                onClick={onOpenLineage}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)] active:scale-95"
              >
                <Layers className="w-3.5 h-3.5 tone-indigo" />
                解牌說明
              </button>
            </div>
          </div>

          {showSeedInput && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-subtle)]/70">
              <span className="text-[var(--text-muted)] font-semibold shrink-0">牌局編號：</span>
              <input
                type="text"
                value={customSeed}
                onChange={(e) => onChangeCustomSeed(e.target.value.toUpperCase().slice(0, 16))}
                placeholder="留空為正常隨機洗牌；貼上舊編號可重現同一副牌"
                className="flex-1 min-w-[180px] rounded-lg px-2.5 py-1 text-xs font-mono surface-card border border-[var(--border-subtle)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]"
              />
              {customSeed && (
                <button
                  type="button"
                  onClick={() => onChangeCustomSeed("")}
                  className="text-[length:var(--type-meta)] tone-cinnabar font-semibold cursor-pointer"
                >
                  清除
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* 3. Step 1: Spread Selector + Clear Spread Usage Guide Card */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 rounded-full seal-stamp text-xs font-semibold">
              步驟 1
            </span>
            <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
              選擇牌陣
            </span>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-0.5 rounded-xl segmented-track text-xs">
            {CATEGORY_TABS.map((cat) => {
              const isCatActive = spreadCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSpreadCategory(cat.id)}
                  className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-colors ${
                    isCatActive
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="radiogroup"
          aria-label="塔羅牌陣選擇"
          className={`grid gap-2.5 ${
            visibleSpreads.length <= 3
              ? "grid-cols-1 sm:grid-cols-3"
              : visibleSpreads.length <= 4
              ? "grid-cols-2 sm:grid-cols-4"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          }`}
        >
          {visibleSpreads.map((sp) => {
            const active = sp.id === spreadId;
            return (
              <button
                key={sp.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => handleSelectSpread(sp.id)}
                className={`rounded-xl p-3 text-left transition-all cursor-pointer border flex flex-col justify-between gap-2 focus:outline-none active:scale-[0.98] min-h-[100px] ${
                  active
                    ? "btn-imperial border-transparent"
                    : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <SpreadMiniDiagram count={sp.cardCount} id={sp.id} active={active} />
                  <span
                    className={`text-[length:var(--type-meta)] font-mono font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                      active ? "bg-black/25 text-[#fbf9f4]" : "pill-gold"
                    }`}
                  >
                    抽 {sp.cardCount} 張
                  </span>
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="font-serif-editorial font-semibold text-xs sm:text-[13px] truncate">
                    {sp.name.split("（")[0]}
                  </div>
                  <div
                    className={`text-[11.5px] line-clamp-2 leading-snug ${
                      active ? "opacity-90" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {sp.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Structured Active Spread Usage Guide Card */}
        <div className="rounded-xl p-3.5 sm:p-4 surface-elevated border border-[var(--border-subtle)] space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/75">
            <div className="flex items-center gap-2 flex-wrap">
              <BookOpen className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                {activeSpread.name.split("（")[0]}・使用說明
              </span>
              {activeGuide && (
                <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                  {activeGuide.layoutBadge} · 共 {activeSpread.cardCount} 張
                </span>
              )}
              {activeSpread.id === "shadow_work" && deckMode === "major22" && (
                <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                  已自動切換 22 張大阿爾克納
                </span>
              )}
            </div>
            {activeSpread.positions.length > 5 && (
              <button
                type="button"
                onClick={() => setShowAllSlots((v) => !v)}
                className="text-[length:var(--type-meta)] font-semibold tone-indigo hover:underline cursor-pointer"
              >
                {showAllSlots
                  ? "收合部分牌位"
                  : `展開全部 ${activeSpread.positions.length} 個牌位說明`}
              </button>
            )}
          </div>

          {activeGuide && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[13px] leading-[1.8]">
              <div className="rounded-lg px-2.5 py-1.5 surface-card border border-[var(--border-subtle)]">
                <strong className="tone-cinnabar mr-1">什麼時候用：</strong>
                <span className="text-[var(--text-main)]/90">{activeGuide.bestFor}</span>
              </div>
              <div className="rounded-lg px-2.5 py-1.5 surface-card border border-[var(--border-subtle)]">
                <strong className="tone-indigo mr-1">怎麼看結果：</strong>
                <span className="text-[var(--text-main)]/90">{activeGuide.readOrderTip}</span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
            {displayedPositions.map((pos, idx) => (
              <div
                key={`${pos.label}-${idx}`}
                className="flex items-start gap-2 rounded-lg px-2.5 py-1.5 surface-card border border-[var(--border-subtle)]/80"
              >
                <span className="font-mono font-semibold text-xs px-1.5 py-0.5 rounded pill-gold shrink-0 mt-0.5">
                  #{idx + 1}
                </span>
                <div className="min-w-0">
                  <div className="font-semibold text-[11.5px] text-[var(--text-main)] truncate">
                    {pos.label}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] leading-snug">
                    {pos.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Step 2: Multi-Question Selector Menu (Replaces Bare Input-First Row) */}
      <div className="space-y-3 pt-1 border-t border-[var(--border-subtle)]/75">
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 rounded-full seal-stamp text-xs font-semibold">
              步驟 2
            </span>
            <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
              <ListChecks className="w-4 h-4 tone-gold shrink-0" />
              點選占卜問題
            </span>
          </div>

          {/* Question Topic Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-0.5 rounded-xl segmented-track text-[length:var(--type-meta)]">
            <button
              type="button"
              onClick={() => setQuestionTab("recommended")}
              className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-colors ${
                questionTab === "recommended"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              本陣推薦
            </button>
            {TAROT_QUESTION_CATEGORIES.map((cat) => {
              const active = questionTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setQuestionTab(cat.id)}
                  className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-colors ${
                    active
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pre-Draw Option A / Option B Lock Box (Authentic Two-Choice Practice!) */}
        {spreadId === "choice_two" && (
          <div className="rounded-xl p-3.5 surface-elevated border border-[var(--accent-gold)]/45 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tone-gold">
                抽牌前先鎖定選項 A 與選項 B（避免抽完反悔對調）
              </span>
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    ["留在現職", "跳槽轉型"],
                    ["主動表態", "先觀望等待"],
                    ["接受邀約", "婉拒另尋"],
                  ] as const
                ).map(([aPreset, bPreset]) => (
                  <button
                    key={`${aPreset}-${bPreset}`}
                    type="button"
                    onClick={() => applyChoiceOptions(aPreset, bPreset)}
                    className="text-xs px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-secondary)] cursor-pointer"
                  >
                    {aPreset} vs {bPreset}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <span className="text-[length:var(--type-meta)] font-semibold tone-cinnabar block">
                  左翼・選項 A（#2 過程 → #4 結果）
                </span>
                <input
                  type="text"
                  value={choiceOptA}
                  onChange={(e) => applyChoiceOptions(e.target.value, choiceOptB)}
                  placeholder="例如：留在現職爭取內部升遷"
                  className="w-full rounded-lg px-3 py-1.5 text-xs surface-card border border-[var(--accent-cinnabar)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent-cinnabar)]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[length:var(--type-meta)] font-semibold tone-indigo block">
                  右翼・選項 B（#3 過程 → #5 結果）
                </span>
                <input
                  type="text"
                  value={choiceOptB}
                  onChange={(e) => applyChoiceOptions(choiceOptA, e.target.value)}
                  placeholder="例如：接受新公司 offer 轉職"
                  className="w-full rounded-lg px-3 py-1.5 text-xs surface-card border border-[var(--accent-indigo)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--accent-indigo)]"
                />
              </label>
            </div>
          </div>
        )}

        {/* Clickable Multi-Question Menu Grid */}
        <div
          role="radiogroup"
          aria-label="占卜問題選單"
          className="grid grid-cols-1 md:grid-cols-2 gap-2"
        >
          {activeQuestionList.map((q) => {
            const selected = question.trim() === q;
            return (
              <button
                key={q}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  onChangeQuestion(q);
                  setIsCustomEditing(false);
                }}
                className={`rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-[13px] leading-snug border transition-all cursor-pointer flex items-center justify-between gap-2.5 active:scale-[0.99] ${
                  selected
                    ? "surface-elevated border-[var(--accent-cinnabar)] ring-1 ring-[var(--accent-cinnabar)]/35 font-semibold text-[var(--text-main)]"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/70 hover:text-[var(--text-main)]"
                }`}
              >
                <span className="min-w-0 flex-1">{q}</span>
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 border ${
                    selected
                      ? "bg-[var(--accent-cinnabar)] border-[var(--accent-cinnabar)] text-white"
                      : "border-[var(--border-strong)]/60"
                  }`}
                >
                  {selected && <Check className="w-2.5 h-2.5" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Question Confirmation + Optional Custom Edit + Primary Draw CTA */}
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-strong)]/50 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:var(--type-meta)] font-semibold tone-gold">目前占卜題目</span>
                <button
                  type="button"
                  onClick={() => setIsCustomEditing((v) => !v)}
                  className="inline-flex items-center gap-1 text-[length:var(--type-meta)] font-semibold tone-indigo hover:underline cursor-pointer"
                >
                  <PencilLine className="w-3 h-3" />
                  {isCustomEditing ? "收合編輯" : "自訂或微調題目"}
                </button>
              </div>

              {isCustomEditing ? (
                <input
                  type="text"
                  value={question}
                  onChange={(e) => onChangeQuestion(e.target.value)}
                  placeholder="輸入你想問的具體問題，例如：這個合作值得投入嗎？"
                  className="w-full rounded-lg px-3 py-2 text-sm surface-card border border-[var(--accent-gold)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent-gold)]/45"
                  autoFocus
                />
              ) : (
                <div className="text-sm font-semibold text-[var(--text-main)] leading-snug">
                  {question.trim() || activeQuestionList[0] || "請從上方點選一個想問的問題"}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onStartShuffle}
              className="px-6 py-3 rounded-xl btn-imperial font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0 active:scale-[0.98]"
            >
              <Shuffle className="w-4 h-4" />
              開始洗牌（抽 {activeSpread.cardCount} 張）
            </button>
          </div>

          {/* Guided Question Reframer (Only shown when user types a custom question that needs focus) */}
          {isCustomEditing && !isPresetQuestion && questionReframe && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-3 py-2 rounded-lg surface-card border border-[var(--accent-cyan)]/45">
              <div className="space-y-0.5 flex-1 min-w-[220px]">
                <div className="font-bold tone-indigo">{questionReframe.issueTag}</div>
                <div className="text-[var(--text-main)]/90">「{questionReframe.reframedQuestion}」</div>
                <div className="text-xs text-[var(--text-muted)]">{questionReframe.whyBetter}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  onChangeQuestion(questionReframe.reframedQuestion);
                  toast.success("已換成更具體的問法");
                }}
                className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg pill-indigo font-semibold cursor-pointer hover:opacity-90 shrink-0"
              >
                改用這句 →
              </button>
            </div>
          )}

          {/* Question-to-Spread Fit Suggestion */}
          {smartSpreadRec && smartSpreadRec.spreadId !== spreadId && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-3 py-2 rounded-lg surface-card border border-[var(--accent-gold)]/45">
              <span className="text-[var(--text-muted)]">
                <strong className="tone-gold">牌陣建議：</strong>
                {smartSpreadRec.reason}，建議改用{" "}
                <strong className="text-[var(--text-main)]">
                  {smartSpreadRec.spreadName.split("（")[0]}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  onChangeSpreadId(smartSpreadRec.spreadId);
                  setSpreadCategory(SPREAD_CATEGORY_MAP[smartSpreadRec.spreadId] || "all");
                  toast.success(`已切換至「${smartSpreadRec.spreadName.split("（")[0]}」`);
                }}
                className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg pill-cinnabar font-semibold cursor-pointer hover:opacity-90 shrink-0"
              >
                切換牌陣 →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 5. Recent Saved Tarot History Pills */}
      {history.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pt-3 border-t border-[var(--border-subtle)] no-scrollbar text-[length:var(--type-meta)]">
          <span className="text-[var(--text-muted)] shrink-0 flex items-center gap-1 font-semibold">
            <History className="w-3.5 h-3.5 tone-gold" />
            最近紀錄：
          </span>
          {history.map((h, i) => (
            <button
              key={`${h.castTime}-${i}`}
              type="button"
              onClick={() => onSelectHistory(h)}
              className="px-2.5 py-1 rounded-full surface-elevated hover:border-[var(--border-strong)] border border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] shrink-0 cursor-pointer"
            >
              {h.spreadName.split("（")[0]} · {h.cards[h.cards.length - 1]?.name}（
              {h.castTime.slice(5, 16)}）
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
