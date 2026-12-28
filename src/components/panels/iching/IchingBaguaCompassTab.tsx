"use client";

import React, { useMemo, useState } from "react";
import {
  EIGHT_TRIGRAMS_DB,
  getHexagramByTrigrams,
  TRIGRAM_BY_KEY,
  type BaguaKey,
  type BaguaTrigramEntry,
  type HexagramClassicEntry,
} from "@/lib/data/iching64Hexagrams";
import {
  describeTrigramElementInteraction,
  getTrigramShuoGuaProfile,
  SHUOGUA_ARRANGEMENT_CANON,
} from "@/lib/data/ichingTenWingsDB";
import {
  BaguaCompassSvg,
  type BaguaArrangement,
} from "@/components/panels/iching/BaguaCompassSvg";
import {
  EL_PILL,
  HexagramLinesVisual,
  TENDENCY_PILL,
} from "@/components/panels/iching/IchingStudioShared";
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Compass,
  Eye,
  Layers,
  Maximize2,
  ScrollText,
} from "lucide-react";

const TONE_BADGE: Record<"jade" | "gold" | "cinnabar", string> = {
  jade: "pill-jade",
  gold: "pill-gold",
  cinnabar: "pill-cinnabar",
};

type CompassTapTarget = "upper" | "lower" | "inspect";
type TrigramInspectorTab = "core" | "shuogua" | "derived";

export interface IchingBaguaCompassTabProps {
  arrangement: BaguaArrangement;
  setArrangement: (next: BaguaArrangement) => void;
  selectedTrigram: BaguaKey;
  setSelectedTrigram: (key: BaguaKey) => void;
  selectedTrigramEntry: BaguaTrigramEntry;
  upperTrigram: BaguaKey;
  setUpperTrigram: (key: BaguaKey) => void;
  lowerTrigram: BaguaKey;
  setLowerTrigram: (key: BaguaKey) => void;
  onSwapUpperLower: () => void;
  combinedHex: HexagramClassicEntry;
  onOpenTrigramModal: () => void;
  onOpenShuoGuaModal: (focusTrigram?: BaguaKey) => void;
  onOpenHexagramModal: (kingWen: number) => void;
  onJumpToHexagramArchive: (kingWen: number) => void;
}

export function IchingBaguaCompassTab({
  arrangement,
  setArrangement,
  selectedTrigram,
  setSelectedTrigram,
  selectedTrigramEntry,
  upperTrigram,
  setUpperTrigram,
  lowerTrigram,
  setLowerTrigram,
  onSwapUpperLower,
  combinedHex,
  onOpenTrigramModal,
  onOpenShuoGuaModal,
  onOpenHexagramModal,
  onJumpToHexagramArchive,
}: IchingBaguaCompassTabProps) {
  const [tapTarget, setTapTarget] = useState<CompassTapTarget>("upper");
  const [inspectorTab, setInspectorTab] = useState<TrigramInspectorTab>("core");
  const [derivedPosition, setDerivedPosition] = useState<"upper" | "lower">("upper");
  const [showArrangementCanon, setShowArrangementCanon] = useState(false);

  const shuoGua = getTrigramShuoGuaProfile(selectedTrigram);
  const arrangementCanon = SHUOGUA_ARRANGEMENT_CANON[arrangement];
  const upperEntry = TRIGRAM_BY_KEY[upperTrigram];
  const lowerEntry = TRIGRAM_BY_KEY[lowerTrigram];
  const elInteraction = describeTrigramElementInteraction(
    upperEntry.element,
    lowerEntry.element
  );

  // 8 hexagrams sharing the currently inspected trigram as either Upper or Lower
  const derivedHexagrams = useMemo(() => {
    return EIGHT_TRIGRAMS_DB.map((other) => {
      const hex =
        derivedPosition === "upper"
          ? getHexagramByTrigrams(selectedTrigram, other.key)
          : getHexagramByTrigrams(other.key, selectedTrigram);
      return { other, hex };
    });
  }, [selectedTrigram, derivedPosition]);

  // Direct 2-tap composition right on the Compass or 8-trigram thumb strip
  const handleCompassPick = (key: BaguaKey) => {
    setSelectedTrigram(key);
    if (tapTarget === "upper") {
      setUpperTrigram(key);
      // Auto-advance to lower slot so user composes any 64 hexagram in 2 smooth taps
      setTapTarget("lower");
    } else if (tapTarget === "lower") {
      setLowerTrigram(key);
      setTapTarget("upper");
    }
  };

  const handleSelectDerivedHex = (hex: HexagramClassicEntry) => {
    setUpperTrigram(hex.upperTrigram);
    setLowerTrigram(hex.lowerTrigram);
  };

  return (
    <div className="space-y-4 animate-tab-enter">
      {/* Interactive 2-Slot Hexagram Formula Bar (Tap slot to arm -> tap Compass to compose) */}
      <div className="surface-card rounded-xl p-3 sm:p-3.5 border border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setTapTarget("upper");
              setSelectedTrigram(upperTrigram);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
              tapTarget === "upper"
                ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)] text-[var(--text-main)] ring-1 ring-[var(--accent-gold)]/40"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)]"
            }`}
          >
            <span className="text-[length:var(--type-meta)] font-semibold tone-gold">上卦</span>
            <span className="text-sm tone-gold">{upperEntry.unicode}</span>
            <span>
              {upperEntry.key}・{upperEntry.nature}
            </span>
          </button>

          <button
            type="button"
            onClick={onSwapUpperLower}
            className="p-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] tone-gold cursor-pointer transition-colors"
            title="上下卦互換"
            aria-label="上下卦互換"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setTapTarget("lower");
              setSelectedTrigram(lowerTrigram);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-all ${
              tapTarget === "lower"
                ? "bg-[var(--accent-jade-bg)] border-[var(--accent-jade)] text-[var(--text-main)] ring-1 ring-[var(--accent-jade)]/40"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-jade)]"
            }`}
          >
            <span className="text-[length:var(--type-meta)] font-semibold tone-jade">下卦</span>
            <span className="text-sm tone-jade">{lowerEntry.unicode}</span>
            <span>
              {lowerEntry.key}・{lowerEntry.nature}
            </span>
          </button>

          <span className="text-[var(--text-muted)] text-xs font-mono px-0.5">=</span>

          <button
            type="button"
            onClick={() => onJumpToHexagramArchive(combinedHex.kingWen)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--accent-cinnabar-bg)] border border-[var(--accent-cinnabar)]/60 hover:border-[var(--accent-cinnabar)] text-xs font-serif-editorial font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
          >
            <span className="text-base tone-gold leading-none">{combinedHex.unicode}</span>
            <span>
              #{String(combinedHex.kingWen).padStart(2, "0")} {combinedHex.name}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onOpenShuoGuaModal(selectedTrigram)}
            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
          >
            <ScrollText className="w-3 h-3 tone-gold" />
            說卦全典
          </button>
          <button
            type="button"
            onClick={() => onJumpToHexagramArchive(combinedHex.kingWen)}
            className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg btn-imperial text-[length:var(--type-meta)] font-semibold cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            進入 64 卦全典
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* Left Column: Direct-Action Bagua Compass + Target Mode + 1-Thumb 8-Trigram Strip */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="surface-card rounded-xl p-3.5 sm:p-5 border border-[var(--border-subtle)] flex flex-col items-center space-y-3">
            {/* Compass Header: Arrangement Switch */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/70">
              <span className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 tone-gold" />
                先後天八卦羅盤
              </span>
              <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[length:var(--type-meta)]">
                <button
                  type="button"
                  onClick={() => setArrangement("xiantian")}
                  className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                    arrangement === "xiantian"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  先天（體）
                </button>
                <button
                  type="button"
                  onClick={() => setArrangement("houtian")}
                  className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                    arrangement === "houtian"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  後天（用）
                </button>
              </div>
            </div>

            {/* Crystal-Clear Tap Intent Selector: Tap Compass Directly Sets Upper / Lower / Inspect */}
            <div className="w-full flex items-center justify-between gap-2 bg-[var(--bg-elevated)]/70 rounded-xl p-1.5 border border-[var(--border-subtle)]/70">
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] pl-1.5 shrink-0">
                點擊羅盤：
              </span>
              <div className="grid grid-cols-3 gap-1 flex-1">
                {(
                  [
                    { key: "upper" as const, label: "設上卦", activeCls: "btn-imperial" },
                    {
                      key: "lower" as const,
                      label: "設下卦",
                      activeCls: "pill-jade border border-[var(--accent-jade)]",
                    },
                    {
                      key: "inspect" as const,
                      label: "只看單卦",
                      activeCls: "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border border-[var(--accent-cinnabar)]",
                    },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setTapTarget(m.key)}
                    className={`py-1.5 px-2 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors text-center ${
                      tapTarget === m.key
                        ? m.activeCls
                        : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full max-w-[300px] sm:max-w-[360px] mx-auto">
              <BaguaCompassSvg
                arrangement={arrangement}
                selectedTrigram={selectedTrigram}
                onSelectTrigram={handleCompassPick}
                highlightUpper={upperTrigram}
                highlightLower={lowerTrigram}
              />
            </div>

            {/* 1-Thumb 8-Trigram Quick Strip (Mirrors exact same tapTarget action) */}
            <div className="w-full grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {EIGHT_TRIGRAMS_DB.map((t) => {
                const isSel = selectedTrigram === t.key;
                const isUp = upperTrigram === t.key;
                const isLo = lowerTrigram === t.key;
                return (
                  <button
                    key={`quick-tri-${t.key}`}
                    type="button"
                    onClick={() => handleCompassPick(t.key)}
                    className={`relative min-h-[40px] rounded-lg border text-[length:var(--type-meta)] font-semibold flex items-center justify-center gap-0.5 cursor-pointer transition-colors active:scale-[0.97] ${
                      isSel
                        ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] tone-cinnabar"
                        : "surface-elevated border-[var(--border-subtle)]/70 text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                    }`}
                  >
                    <span>{t.unicode}</span>
                    <span>{t.key}</span>
                    {(isUp || isLo) && (
                      <span
                        className={`absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full text-[11.5px] font-semibold text-white inline-flex items-center justify-center ${
                          isUp && isLo
                            ? "bg-[var(--accent-cinnabar)]"
                            : isUp
                            ? "bg-[var(--accent-gold)]"
                            : "bg-[var(--accent-jade)]"
                        }`}
                      >
                        {isUp && isLo ? "純" : isUp ? "上" : "下"}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Collapsible Arrangement Canon (Keeps above-the-fold tight on mobile & desktop) */}
            <button
              type="button"
              onClick={() => setShowArrangementCanon((v) => !v)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-gold)] cursor-pointer transition-colors"
            >
              <span className="tone-gold truncate">{arrangementCanon.chapterTitle}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                  showArrangementCanon ? "rotate-180" : ""
                }`}
              />
            </button>

            {showArrangementCanon && (
              <div className="w-full editorial-callout callout-gold px-3.5 py-3 space-y-1.5 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[length:var(--type-meta)] font-semibold tracking-[0.06em] tone-gold">
                    {arrangementCanon.chapterTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenShuoGuaModal(selectedTrigram)}
                    className="text-[length:var(--type-meta)] font-semibold tone-cinnabar hover:underline cursor-pointer shrink-0"
                  >
                    展開全文 →
                  </button>
                </div>
                <p className="font-serif-editorial text-[13px] text-[var(--text-main)] leading-[1.85] tracking-[0.02em]">
                  {arrangementCanon.verse}
                </p>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8] pt-1 border-t border-[var(--border-subtle)]/60">
                  {arrangementCanon.plainNote}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Result First (Live Combined Hexagram Card) -> Tabbed Trigram ShuoGua Inspector */}
        <div className="lg:col-span-7 space-y-4">
          {/* Card 1 (TOP PRIORITY): Live Combined 64-Hexagram Result Card */}
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/70">
              <div className="section-kicker tone-gold">
                <Layers className="w-3.5 h-3.5" />
                即時合成重卦・上{upperEntry.key}下{lowerEntry.key}
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span
                  className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${TONE_BADGE[elInteraction.tone]}`}
                >
                  {elInteraction.relationLabel}
                </span>
                <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                  {combinedHex.palace}宮 · {combinedHex.section}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex flex-col items-center gap-1.5 shrink-0 pt-0.5">
                <span className="text-3xl sm:text-4xl leading-none tone-gold">
                  {combinedHex.unicode}
                </span>
                <HexagramLinesVisual binary={combinedHex.binary} compact />
              </div>
              <div className="min-w-0 space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-serif-editorial font-bold text-lg sm:text-xl text-[var(--text-main)]">
                    第 {combinedHex.kingWen} 卦・{combinedHex.name}
                  </h3>
                  <span
                    className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${TENDENCY_PILL[combinedHex.fortuneTendency]}`}
                  >
                    {combinedHex.fortuneTendency}
                  </span>
                </div>
                <div className="font-serif-editorial text-[13.5px] tone-gold font-semibold tracking-[0.02em]">
                  卦辭：{combinedHex.guaCi}
                </div>
                <div className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-relaxed">
                  《大象》：{combinedHex.xiangZhuan}
                </div>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.75]">
                  {combinedHex.plainMeaning}
                </p>
              </div>
            </div>

            <div className="rounded-lg surface-elevated px-3 py-2 text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              <strong className="text-[var(--text-main)]">上下卦五行互動：</strong>
              {elInteraction.plainHint}
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onSwapUpperLower}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                >
                  <ArrowLeftRight className="w-3 h-3 tone-gold" />
                  上下互換
                </button>
                <button
                  type="button"
                  onClick={() => onOpenHexagramModal(combinedHex.kingWen)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                >
                  <Maximize2 className="w-3 h-3 tone-gold" />
                  速覽六爻
                </button>
              </div>
              <button
                type="button"
                onClick={() => onJumpToHexagramArchive(combinedHex.kingWen)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
              >
                詳讀 384 爻辭與變爻
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Compact 3-Tab Trigram ShuoGua Inspector (Zero 500px Wall of Text) */}
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            {/* Selected Trigram Header */}
            <div className="flex items-start justify-between gap-3 flex-wrap pb-2.5 border-b border-[var(--border-subtle)]/70">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl surface-elevated border border-[var(--border-strong)] flex items-center justify-center text-2xl tone-gold shrink-0">
                  {selectedTrigramEntry.unicode}
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                      單卦檢視：{selectedTrigramEntry.key}卦・{selectedTrigramEntry.nature}
                    </h4>
                    <span
                      className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${EL_PILL[selectedTrigramEntry.element]}`}
                    >
                      屬{selectedTrigramEntry.element}
                    </span>
                    <span className="tag-slip text-[length:var(--type-meta)] font-mono">
                      先天 {selectedTrigramEntry.xiantianNum} · 洛書{" "}
                      {selectedTrigramEntry.houtianLuoshu}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                    {shuoGua.virtueCanon} · {shuoGua.familyCanon}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenTrigramModal}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold cursor-pointer"
              >
                <Eye className="w-3 h-3 tone-gold" />
                本宮八卦
              </button>
            </div>

            {/* Clean 3-Tab Sub-Navigation */}
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl segmented-track text-[length:var(--type-meta)]">
              {(
                [
                  { id: "core" as const, label: "核心象義" },
                  { id: "shuogua" as const, label: "說卦廣象全文" },
                  { id: "derived" as const, label: `${selectedTrigramEntry.key}卦衍生 8 卦` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setInspectorTab(tab.id)}
                  className={`py-1.5 px-2 rounded-lg font-bold cursor-pointer transition-colors truncate ${
                    inspectorTab === tab.id
                      ? "btn-imperial"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sub-Tab 1: Core Attributes & Xiantian/Houtian */}
            {inspectorTab === "core" && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div
                    className={`rounded-xl p-3 border space-y-1 transition-colors ${
                      arrangement === "xiantian"
                        ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]"
                        : "surface-elevated border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                      <span className="font-bold tone-gold">
                        先天方位・{selectedTrigramEntry.xiantianDir}
                      </span>
                      <span className="font-mono text-[var(--text-muted)]">
                        先天數 {selectedTrigramEntry.xiantianNum}
                      </span>
                    </div>
                    <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-[1.72]">
                      {shuoGua.xiantianCanon}
                    </p>
                  </div>
                  <div
                    className={`rounded-xl p-3 border space-y-1 transition-colors ${
                      arrangement === "houtian"
                        ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]"
                        : "surface-elevated border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                      <span className="font-bold tone-cinnabar">
                        後天方位・{selectedTrigramEntry.houtianDir}
                      </span>
                      <span className="font-mono text-[var(--text-muted)]">
                        洛書數 {selectedTrigramEntry.houtianLuoshu}
                      </span>
                    </div>
                    <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-[1.72]">
                      {shuoGua.houtianCanon}
                    </p>
                  </div>
                </div>

                <p className="text-[12.5px] leading-[1.8] text-[var(--text-secondary)]">
                  {selectedTrigramEntry.plainGuide}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[length:var(--type-meta)]">
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">卦德性情</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.virtue}
                    </div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">節氣時令</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.season}
                    </div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">近取諸身</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.bodyPart}
                    </div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">遠取諸物</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.animal}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
                    現代類象：
                  </span>
                  {selectedTrigramEntry.imageryList.map((tag) => (
                    <span key={tag} className="tag-slip text-[length:var(--type-meta)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Sub-Tab 2: Complete ShuoGua Ch.11 Broad Imagery (SSOT, Zero Truncation) */}
            {inspectorTab === "shuogua" && (
              <div className="reading-well px-4 py-3 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[length:var(--type-meta)] font-semibold tracking-[0.08em] tone-gold">
                    《周易・說卦傳》第十一章・廣八卦之象全文
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenShuoGuaModal(selectedTrigram)}
                    className="text-[length:var(--type-meta)] font-semibold tone-cinnabar hover:underline cursor-pointer"
                  >
                    閱讀說卦十一章全篇 →
                  </button>
                </div>
                <div className="space-y-1.5">
                  {shuoGua.broadImageryCanon.map((para, idx) => (
                    <p
                      key={`${selectedTrigram}-sg-${idx}`}
                      className="font-serif-editorial text-[13.5px] text-[var(--text-main)] leading-[1.88] tracking-[0.025em]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {/* Sub-Tab 3: 1-Tap Derived 8 Hexagrams (Upper or Lower = selectedTrigram) */}
            {inspectorTab === "derived" && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[length:var(--type-meta)]">
                  <span className="text-[var(--text-muted)]">
                    點擊任一重卦，立即同步更新上方重卦結果：
                  </span>
                  <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[length:var(--type-meta)] shrink-0">
                    <button
                      type="button"
                      onClick={() => setDerivedPosition("upper")}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        derivedPosition === "upper"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      以{selectedTrigramEntry.key}為上卦
                    </button>
                    <button
                      type="button"
                      onClick={() => setDerivedPosition("lower")}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        derivedPosition === "lower"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      以{selectedTrigramEntry.key}為下卦
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {derivedHexagrams.map(({ other, hex }) => {
                    const isCurrent = hex.kingWen === combinedHex.kingWen;
                    return (
                      <button
                        key={`drv-${hex.kingWen}`}
                        type="button"
                        onClick={() => handleSelectDerivedHex(hex)}
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer active:scale-[0.98] ${
                          isCurrent
                            ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                            : "surface-elevated border-[var(--border-subtle)]/70 hover:border-[var(--accent-gold)]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                          <span>#{String(hex.kingWen).padStart(2, "0")}</span>
                          <span>
                            {derivedPosition === "upper"
                              ? `下${other.key}`
                              : `上${other.key}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-xl tone-gold leading-none">{hex.unicode}</span>
                          <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)] truncate">
                            {hex.name}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
