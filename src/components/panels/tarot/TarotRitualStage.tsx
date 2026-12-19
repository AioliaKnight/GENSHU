"use client";

import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  BookMarked,
  Check,
  Hand,
  History,
  KeyRound,
  Layers,
  Shuffle,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  recommendTarotSpread,
  reframeTarotQuestion,
} from "@/lib/data/tarotAdvancedMeta";
import {
  ELEMENTAL_DIGNITY_SPREADS,
  TAROT_SPREADS,
} from "@/lib/engines/tarotEngine";
import type { TarotSpreadId, TarotSpreadResult } from "@/lib/types";
import { SAMPLE_TAROT_QUESTIONS, SpreadMiniDiagram } from "./tarotHelpers";
import { GenshuMascotScene } from "@/components/common/GenshuMascotScene";

type SpreadCategory = "all" | "quick" | "decision" | "deep";

const SPREAD_CATEGORY_MAP: Record<TarotSpreadId, Exclude<SpreadCategory, "all">> = {
  single: "quick",
  three_time: "quick",
  moon_cycle: "quick",
  shadow_work: "quick",
  choice_two: "decision",
  career_wealth: "decision",
  simple_cross: "decision",
  love_bond: "deep",
  horseshoe: "deep",
  celtic_cross: "deep",
};

const CATEGORY_TABS: { id: SpreadCategory; label: string }[] = [
  { id: "all", label: "全部牌陣" },
  { id: "quick", label: "速占與療癒" },
  { id: "decision", label: "抉擇與事業" },
  { id: "deep", label: "關係與全景" },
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
  const [spreadCategory, setSpreadCategory] = useState<SpreadCategory>("all");
  const smartSpreadRec = useMemo(() => recommendTarotSpread(question), [question]);
  const questionReframe = useMemo(() => reframeTarotQuestion(question), [question]);

  const activeSpread = useMemo(
    () => TAROT_SPREADS.find((s) => s.id === spreadId) || TAROT_SPREADS[1],
    [spreadId]
  );

  const visibleSpreads = useMemo(() => {
    if (spreadCategory === "all") return TAROT_SPREADS;
    return TAROT_SPREADS.filter((sp) => SPREAD_CATEGORY_MAP[sp.id] === spreadCategory);
  }, [spreadCategory]);

  return (
    <section className="antique-frame archival-corner-frame tarot-altar-glow rounded-2xl p-4 sm:p-6 space-y-4 sm:space-y-5 animate-scroll-reveal">
      {/* 1. Clean Masthead Title Row */}
      <div className="flex items-center gap-3 min-w-0">
        <GenshuMascotScene scene="tarot-question" size={54} bubbleAlign="left" />
        <div className="space-y-0.5 min-w-0">
          <div className="editorial-eyebrow">04 · RIDER-WAITE TAROT ALTAR</div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
            <Wand2 className="w-4 h-4 tone-brand shrink-0" />
            <span>第一步：選擇牌陣並寫下問事題目</span>
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            問題越具體（對象、時間或二選一選項），牌面回應越精準。
          </p>
        </div>
      </div>

      {/* 2. Structured 2-Zone Function Menu Bar (Left: Draw Config | Right: Tools) */}
      <div className="surface-elevated rounded-xl px-3 py-2.5 border border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 text-xs">
        {/* Left Zone: Deck & Draw Options */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10.5px] font-bold tracking-wider text-[var(--text-muted)] uppercase hidden sm:inline">
            牌組設定
          </span>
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
              全 78 張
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
              22 大主牌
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
            <span>正逆位</span>
          </button>

          <button
            type="button"
            onClick={onToggleSeedInput}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold transition-colors ${
              showSeedInput || customSeed.trim()
                ? "pill-gold border-[var(--accent-gold)]/45"
                : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
            title="輸入 12 碼牌局編號以 100% 重現歷史牌局"
          >
            <KeyRound className="w-3 h-3" />
            編號覆盤
          </button>
        </div>

        {/* Right Zone: Altar Utility Actions */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 lg:pt-0 border-t lg:border-t-0 border-[var(--border-subtle)]/70">
          <button
            type="button"
            onClick={onOpenPhysicalDeck}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold pill-indigo hover:opacity-90 active:scale-95"
            title="手邊有實體偉特塔羅牌？直接輸入親手抽出的牌局進行解讀"
          >
            <Hand className="w-3.5 h-3.5" />
            實體牌入陣
          </button>
          <button
            type="button"
            onClick={onOpenDeckAtlas}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)] active:scale-95"
            title="翻閱完整 78 張偉特塔羅原典牌義與圖像符號典籍"
          >
            <BookMarked className="w-3.5 h-3.5 tone-gold" />
            78 牌典籍
          </button>
          <button
            type="button"
            onClick={onOpenLineage}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border cursor-pointer font-semibold surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)] active:scale-95"
            title="檢視四層不衝突解牌流派架構與決斷權重"
          >
            <Layers className="w-3.5 h-3.5 tone-indigo" />
            流派分層
          </button>
        </div>
      </div>

      {showSeedInput && (
        <div className="flex flex-wrap items-center gap-2 text-xs surface-elevated rounded-xl px-3 py-2 border border-[var(--border-subtle)]">
          <span className="text-[var(--text-muted)] font-semibold shrink-0">自訂牌局編號：</span>
          <input
            type="text"
            value={customSeed}
            onChange={(e) => onChangeCustomSeed(e.target.value.toUpperCase().slice(0, 16))}
            placeholder="留空則隨機洗牌，或貼上歷史 12 碼編號重現"
            className="flex-1 min-w-[180px] rounded-lg px-2.5 py-1 text-xs font-mono surface-card border border-[var(--border-subtle)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]"
          />
          {customSeed && (
            <button
              type="button"
              onClick={() => onChangeCustomSeed("")}
              className="text-[11px] tone-cinnabar font-bold cursor-pointer"
            >
              清除
            </button>
          )}
        </div>
      )}

      {/* 3. Spread Selector with Category Filter */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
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
          <span className="text-[11px] text-[var(--text-muted)] font-mono">
            共 {visibleSpreads.length} 種牌陣
          </span>
        </div>

        <div
          role="radiogroup"
          aria-label="塔羅牌陣選擇"
          className={`grid gap-2.5 ${
            visibleSpreads.length <= 4
              ? "grid-cols-2 sm:grid-cols-4"
              : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          }`}
        >
          {visibleSpreads.map((sp) => {
            const active = sp.id === spreadId;
            const hasGD = ELEMENTAL_DIGNITY_SPREADS.has(sp.id);
            return (
              <button
                key={sp.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChangeSpreadId(sp.id)}
                className={`rounded-xl p-3 text-left transition-all cursor-pointer border flex flex-col justify-between gap-2 focus:outline-none active:scale-[0.98] min-h-[112px] ${
                  active
                    ? "btn-imperial border-transparent"
                    : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <SpreadMiniDiagram count={sp.cardCount} id={sp.id} active={active} />
                  <div className="flex items-center gap-1 shrink-0">
                    {hasGD && (
                      <span
                        className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                          active ? "bg-white/20 text-[#fbf9f4]" : "pill-indigo"
                        }`}
                        title="適用《Book T》黃金黎明元素尊貴路徑"
                      >
                        Book T
                      </span>
                    )}
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        active ? "bg-black/25 text-[#fbf9f4]" : "pill-gold"
                      }`}
                    >
                      {sp.cardCount} 張
                    </span>
                  </div>
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="font-serif-editorial font-bold text-xs sm:text-[13px] truncate">
                    {sp.name.split("（")[0]}
                  </div>
                  <div
                    className={`text-[10.5px] line-clamp-2 leading-snug ${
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

        {/* Active Spread Position Slots Preview Bar */}
        <div className="surface-elevated rounded-xl px-3.5 py-2.5 border border-[var(--border-subtle)] space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                已選：{activeSpread.name.split("（")[0]}
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                （共 {activeSpread.cardCount} 個牌位{ELEMENTAL_DIGNITY_SPREADS.has(activeSpread.id) ? "・含 Book T 元素尊貴" : ""}）
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {activeSpread.positions.map((pos, idx) => (
              <span
                key={`${pos.label}-${idx}`}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] text-[11px] text-[var(--text-secondary)]"
              >
                <span className="font-mono font-bold tone-gold">#{idx + 1}</span>
                <span>{pos.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Quick Question Inspiration Chips + Input + Shuffle CTA */}
      <div className="space-y-2.5">
        <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
          {SAMPLE_TAROT_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onChangeQuestion(q)}
              className={`text-[11px] px-2.5 py-1 rounded-full shrink-0 cursor-pointer border transition-colors ${
                question === q
                  ? "pill-cinnabar font-bold"
                  : "surface-elevated border-transparent text-[var(--text-muted)] hover:text-[var(--accent-gold)]"
              }`}
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={question}
            onChange={(e) => onChangeQuestion(e.target.value)}
            placeholder="在心中默念你的具體問題，例如：這個合作案值得投入嗎？"
            className="flex-1 rounded-xl px-4 py-3 text-sm surface-card border border-[var(--border-strong)]/60 focus:outline-none focus:ring-2 focus:ring-[var(--accent-gold)]/50"
          />
          <button
            type="button"
            onClick={onStartShuffle}
            className="px-6 py-3 rounded-xl btn-imperial font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shrink-0 active:scale-[0.98]"
          >
            <Shuffle className="w-4 h-4" />
            洗牌抽 {activeSpread.cardCount} 張・展開扇形
          </button>
        </div>

        {/* Guided Question Reframer */}
        {questionReframe && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl surface-elevated border border-[var(--accent-cyan)]/45">
            <div className="space-y-0.5 flex-1 min-w-[220px]">
              <div className="font-bold tone-indigo">{questionReframe.issueTag}</div>
              <div className="text-[var(--text-main)]/90">「{questionReframe.reframedQuestion}」</div>
              <div className="text-[10.5px] text-[var(--text-muted)]">{questionReframe.whyBetter}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                onChangeQuestion(questionReframe.reframedQuestion);
                toast.success("已套用更聚焦的開放式問法");
              }}
              className="text-[11px] px-2.5 py-1 rounded-lg pill-indigo font-bold cursor-pointer hover:opacity-90 shrink-0"
            >
              套用此問法 →
            </button>
          </div>
        )}

        {/* Question-to-Spread Fit Suggestion */}
        {smartSpreadRec && smartSpreadRec.spreadId !== spreadId && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-3 py-2 rounded-xl surface-elevated border border-[var(--accent-gold)]/45">
            <span className="text-[var(--text-muted)]">
              <strong className="tone-gold">牌陣契合建議：</strong>
              {smartSpreadRec.reason} → 推薦改用{" "}
              <strong className="text-[var(--text-main)]">
                {smartSpreadRec.spreadName.split("（")[0]}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => {
                onChangeSpreadId(smartSpreadRec.spreadId);
                setSpreadCategory("all");
                toast.success(`已切換至「${smartSpreadRec.spreadName.split("（")[0]}」`);
              }}
              className="text-[11px] px-2.5 py-1 rounded-lg pill-cinnabar font-bold cursor-pointer hover:opacity-90 shrink-0"
            >
              切換此牌陣 →
            </button>
          </div>
        )}
      </div>

      {/* 5. Recent Saved Tarot History Pills */}
      {history.length > 0 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pt-3 border-t border-[var(--border-subtle)] no-scrollbar text-[11px]">
          <span className="text-[var(--text-muted)] shrink-0 flex items-center gap-1 font-semibold">
            <History className="w-3.5 h-3.5 tone-gold" />
            回顧最近占卜：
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
