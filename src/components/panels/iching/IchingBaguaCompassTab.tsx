"use client";

import React from "react";
import {
  EIGHT_TRIGRAMS_DB,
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
  Compass,
  Layers,
  Maximize2,
  ScrollText,
} from "lucide-react";

const TONE_BADGE: Record<"jade" | "gold" | "cinnabar", string> = {
  jade: "pill-jade",
  gold: "pill-gold",
  cinnabar: "pill-cinnabar",
};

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
  const shuoGua = getTrigramShuoGuaProfile(selectedTrigram);
  const arrangementCanon = SHUOGUA_ARRANGEMENT_CANON[arrangement];
  const upperEntry = TRIGRAM_BY_KEY[upperTrigram];
  const lowerEntry = TRIGRAM_BY_KEY[lowerTrigram];
  const elInteraction = describeTrigramElementInteraction(
    upperEntry.element,
    lowerEntry.element
  );

  return (
    <div className="space-y-4 animate-tab-enter">
      {/* Unified Sync Ribbon: Live Link Between Bagua Compass & 64-Hexagram Canon */}
      <div className="surface-card rounded-xl px-4 py-3 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-wrap">
          <span className="pill-gold text-[10.5px] px-2 py-0.5 font-bold shrink-0">
            與 64 卦全典同步
          </span>
          <span className="font-serif-editorial font-bold text-sm sm:text-[15px] text-[var(--text-main)]">
            {combinedHex.unicode} 第 {String(combinedHex.kingWen).padStart(2, "0")} 卦・
            {combinedHex.name}
          </span>
          <span className="text-[11.5px] text-[var(--text-muted)]">
            上{upperEntry.unicode}
            {upperEntry.key}（{upperEntry.nature}） ／ 下{lowerEntry.unicode}
            {lowerEntry.key}（{lowerEntry.nature}）
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onSwapUpperLower}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[11px] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
            title="上下卦互換，即時查看倒轉組合卦象"
          >
            <ArrowLeftRight className="w-3 h-3 tone-gold" />
            上下互換
          </button>
          <button
            type="button"
            onClick={() => onOpenShuoGuaModal(selectedTrigram)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[11px] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
          >
            <ScrollText className="w-3 h-3 tone-gold" />
            《說卦傳》全典
          </button>
          <button
            type="button"
            onClick={() => onJumpToHexagramArchive(combinedHex.kingWen)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg btn-imperial text-[11px] font-bold cursor-pointer"
          >
            <BookOpen className="w-3 h-3" />
            前往 64 卦全典
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Dual-Mode Bagua Compass + Dynamic ShuoGua Arrangement Canon */}
        <div className="lg:col-span-5 space-y-4">
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] flex flex-col items-center space-y-3">
            <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/70">
              <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 tone-gold" />
                古典上南下北方位羅盤
              </span>
              <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setArrangement("xiantian")}
                  className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                    arrangement === "xiantian"
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  先天八卦（體）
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
                  後天八卦（用）
                </button>
              </div>
            </div>

            <BaguaCompassSvg
              arrangement={arrangement}
              selectedTrigram={selectedTrigram}
              onSelectTrigram={setSelectedTrigram}
              highlightUpper={upperTrigram}
              highlightLower={lowerTrigram}
            />

            {/* Compact Visual Legend */}
            <div className="w-full flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10.5px] text-[var(--text-muted)] pt-1">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-cinnabar)] inline-block" />
                檢視中（虛線為對宮軸）
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-[var(--accent-gold)] text-white text-[9px] font-bold inline-flex items-center justify-center">
                  上
                </span>
                當前上卦
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-[var(--accent-jade)] text-white text-[9px] font-bold inline-flex items-center justify-center">
                  下
                </span>
                當前下卦
              </span>
            </div>

            {/* Dynamic ShuoGua Canon Box matching Active Arrangement */}
            <div className="w-full editorial-callout callout-gold px-3.5 py-3 space-y-1.5 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-bold tracking-[0.06em] tone-gold">
                  {arrangementCanon.chapterTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenShuoGuaModal(selectedTrigram)}
                  className="text-[10.5px] font-semibold tone-cinnabar hover:underline cursor-pointer shrink-0"
                >
                  展開全文 →
                </button>
              </div>
              <p className="font-serif-editorial text-[13px] text-[var(--text-main)] leading-[1.85] tracking-[0.02em]">
                {arrangementCanon.verse}
              </p>
              <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.72] pt-1 border-t border-[var(--border-subtle)]/60">
                {arrangementCanon.plainNote}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Synced Trigram ShuoGua Deep Inspector + Upper×Lower Hexagram Combiner */}
        <div className="lg:col-span-7 space-y-4">
          {/* Card 1: Selected Trigram Complete ShuoGua Inspector (SSOT from ichingTenWingsDB) */}
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]/70">
              <span className="text-[11px] font-bold tone-gold">
                單卦《說卦傳》原典與廣象全解
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenShuoGuaModal(selectedTrigram)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                >
                  <ScrollText className="w-3 h-3 tone-gold" />
                  對照說卦十一章
                </button>
                <button
                  type="button"
                  onClick={onOpenTrigramModal}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3 tone-gold" />
                  本宮八卦全書
                </button>
              </div>
            </div>

            {/* Identity Header */}
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-xl surface-elevated border border-[var(--border-strong)] flex items-center justify-center text-3xl tone-gold shrink-0">
                  {selectedTrigramEntry.unicode}
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-serif-editorial font-bold text-lg text-[var(--text-main)]">
                      {selectedTrigramEntry.key}卦・{selectedTrigramEntry.nature}
                    </h3>
                    <span
                      className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${EL_PILL[selectedTrigramEntry.element]}`}
                    >
                      五行屬{selectedTrigramEntry.element}
                    </span>
                    <span className="tag-slip text-[10px] font-mono">
                      先天 {selectedTrigramEntry.xiantianNum} · 洛書{" "}
                      {selectedTrigramEntry.houtianLuoshu}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    {shuoGua.virtueCanon} · {shuoGua.familyCanon}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setUpperTrigram(selectedTrigram)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                    upperTrigram === selectedTrigram
                      ? "btn-imperial"
                      : "surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-gold)] text-[var(--text-main)]"
                  }`}
                >
                  {upperTrigram === selectedTrigram ? "已為上卦" : "設為上卦"}
                </button>
                <button
                  type="button"
                  onClick={() => setLowerTrigram(selectedTrigram)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                    lowerTrigram === selectedTrigram
                      ? "pill-jade border border-[var(--accent-jade)]"
                      : "surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-gold)] text-[var(--text-main)]"
                  }`}
                >
                  {lowerTrigram === selectedTrigram ? "已為下卦" : "設為下卦"}
                </button>
              </div>
            </div>

            {/* Mode-Synchronized Xiantian vs Houtian ShuoGua Dual Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div
                className={`rounded-xl p-3 border space-y-1 transition-colors ${
                  arrangement === "xiantian"
                    ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]"
                    : "surface-elevated border-[var(--border-subtle)]"
                }`}
              >
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="font-bold tone-gold">先天方位・{selectedTrigramEntry.xiantianDir}</span>
                  <span className="font-mono text-[var(--text-muted)]">
                    先天數 {selectedTrigramEntry.xiantianNum}
                  </span>
                </div>
                <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-[1.75]">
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
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="font-bold tone-cinnabar">後天方位・{selectedTrigramEntry.houtianDir}</span>
                  <span className="font-mono text-[var(--text-muted)]">
                    洛書數 {selectedTrigramEntry.houtianLuoshu}
                  </span>
                </div>
                <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-[1.75]">
                  {shuoGua.houtianCanon}
                </p>
              </div>
            </div>

            {/* Complete ShuoGua Ch.11 Broad Imagery (Verbatim SSOT, Zero Truncation) */}
            <div className="reading-well px-4 py-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-bold tracking-[0.1em] tone-gold">
                  《周易・說卦傳》第十一章・廣八卦之象全文
                </span>
                <span className="text-[10px] text-[var(--text-muted)]">
                  與 64 卦全典同步
                </span>
              </div>
              <div className="space-y-1">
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

            <p className="text-[13px] leading-[1.82] text-[var(--text-secondary)]">
              {selectedTrigramEntry.plainGuide}
            </p>

            {/* 4-Cell Classical Attributes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <div className="surface-elevated rounded-lg p-2.5">
                <div className="text-[10px] text-[var(--text-muted)]">卦德性情</div>
                <div className="font-bold text-[var(--text-main)] mt-0.5">
                  {selectedTrigramEntry.virtue}
                </div>
              </div>
              <div className="surface-elevated rounded-lg p-2.5">
                <div className="text-[10px] text-[var(--text-muted)]">節氣時令</div>
                <div className="font-bold text-[var(--text-main)] mt-0.5">
                  {selectedTrigramEntry.season}
                </div>
              </div>
              <div className="surface-elevated rounded-lg p-2.5">
                <div className="text-[10px] text-[var(--text-muted)]">近取諸身</div>
                <div className="font-bold text-[var(--text-main)] mt-0.5">
                  {selectedTrigramEntry.bodyPart}
                </div>
              </div>
              <div className="surface-elevated rounded-lg p-2.5">
                <div className="text-[10px] text-[var(--text-muted)]">遠取諸物</div>
                <div className="font-bold text-[var(--text-main)] mt-0.5">
                  {selectedTrigramEntry.animal}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-[var(--text-muted)]">現代類象：</span>
              {selectedTrigramEntry.imageryList.map((tag) => (
                <span key={tag} className="tag-slip text-[10.5px]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Card 2: Interactive Upper × Lower Trigram Combiner -> Live Synced 64-Hexagram Preview */}
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="section-kicker tone-gold">
                <Layers className="w-3.5 h-3.5" />
                八卦相重・即時合成六十四卦
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${TONE_BADGE[elInteraction.tone]}`}>
                  {elInteraction.relationLabel}
                </span>
                <button
                  type="button"
                  onClick={onSwapUpperLower}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  <ArrowLeftRight className="w-3 h-3 tone-gold" />
                  互換
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold text-[var(--text-muted)]">
                  <span>上卦（外境／表象）</span>
                  <span className="tone-gold font-bold">
                    {upperEntry.unicode} {upperEntry.key}・{upperEntry.element}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {EIGHT_TRIGRAMS_DB.map((t) => (
                    <button
                      key={`up-${t.key}`}
                      type="button"
                      onClick={() => {
                        setUpperTrigram(t.key);
                        setSelectedTrigram(t.key);
                      }}
                      className={`py-1.5 rounded-lg font-bold cursor-pointer border transition-colors ${
                        upperTrigram === t.key
                          ? "btn-imperial border-transparent"
                          : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {t.unicode} {t.key}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold text-[var(--text-muted)]">
                  <span>下卦（內在／本質）</span>
                  <span className="tone-jade font-bold">
                    {lowerEntry.unicode} {lowerEntry.key}・{lowerEntry.element}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {EIGHT_TRIGRAMS_DB.map((t) => (
                    <button
                      key={`lo-${t.key}`}
                      type="button"
                      onClick={() => {
                        setLowerTrigram(t.key);
                        setSelectedTrigram(t.key);
                      }}
                      className={`py-1.5 rounded-lg font-bold cursor-pointer border transition-colors ${
                        lowerTrigram === t.key
                          ? "pill-jade border-[var(--accent-jade)]"
                          : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {t.unicode} {t.key}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
              <strong className="text-[var(--text-main)]">上下卦五行互動：</strong>
              {elInteraction.plainHint}
            </p>

            {/* Live Synced Hexagram Dossier Preview Card */}
            <div className="surface-elevated hover:border-[var(--accent-gold)] rounded-xl p-4 border border-[var(--border-subtle)] transition-colors space-y-3">
              <div className="flex items-start gap-4">
                <div className="flex flex-col items-center gap-1.5 shrink-0 pt-0.5">
                  <span className="text-3xl leading-none tone-gold">{combinedHex.unicode}</span>
                  <HexagramLinesVisual binary={combinedHex.binary} compact />
                </div>
                <div className="min-w-0 space-y-1.5 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                        第 {combinedHex.kingWen} 卦・{combinedHex.name}
                      </span>
                      <span
                        className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${TENDENCY_PILL[combinedHex.fortuneTendency]}`}
                      >
                        {combinedHex.fortuneTendency}
                      </span>
                    </div>
                    <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                      {combinedHex.palace}宮 · {combinedHex.section}
                    </span>
                  </div>
                  <div className="font-serif-editorial text-[13.5px] tone-gold font-semibold tracking-[0.02em]">
                    卦辭：{combinedHex.guaCi}
                  </div>
                  <div className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-relaxed">
                    《大象》：{combinedHex.xiangZhuan}
                  </div>
                  <div className="text-[12.5px] text-[var(--text-secondary)] leading-[1.78]">
                    {combinedHex.plainMeaning}
                  </div>
                </div>
              </div>

              <div className="pt-2.5 border-t border-[var(--border-subtle)]/70 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => onOpenHexagramModal(combinedHex.kingWen)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg surface-card border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[11.5px] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                >
                  <Maximize2 className="w-3 h-3 tone-gold" />
                  彈出全六爻詳讀
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToHexagramArchive(combinedHex.kingWen)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-imperial text-[11.5px] font-bold cursor-pointer"
                >
                  切至 64 卦全典研讀
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
