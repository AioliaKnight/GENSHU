"use client";

import React from "react";
import {
  EIGHT_TRIGRAMS_DB,
  type BaguaKey,
  type BaguaTrigramEntry,
  type HexagramClassicEntry,
} from "@/lib/data/iching64Hexagrams";
import {
  BaguaCompassSvg,
  type BaguaArrangement,
} from "@/components/panels/iching/BaguaCompassSvg";
import {
  EL_PILL,
  HexagramLinesVisual,
  TENDENCY_PILL,
} from "@/components/panels/iching/IchingStudioShared";
import { ArrowRight, Compass, Layers, Maximize2 } from "lucide-react";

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
  combinedHex: HexagramClassicEntry;
  onOpenTrigramModal: () => void;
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
  combinedHex,
  onOpenTrigramModal,
  onOpenHexagramModal,
  onJumpToHexagramArchive,
}: IchingBaguaCompassTabProps) {
  return (
    <div className="space-y-5 animate-tab-enter">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Dual-Mode Bagua Compass */}
        <div className="lg:col-span-6 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] flex flex-col items-center space-y-3">
          <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/70">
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

          <p className="text-[11px] text-[var(--text-muted)] text-center leading-relaxed">
            {arrangement === "xiantian"
              ? "伏羲先天八卦（乾南坤北、離東坎西）：呈現陰陽消長與自然本源之「體」，亦為梅花易數「乾1兌2離3震4巽5坎6艮7坤8」取數依據。"
              : "文王後天八卦（離南坎北、震東兌西）：呈現四季循環與空間方位之「用」，亦為陽宅風水與奇門遁甲洛書九宮之核心盤面。"}
          </p>
        </div>

        {/* Right: Selected Trigram ShuoGua Deep Inspector */}
        <div className="lg:col-span-6 space-y-4">
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/70">
              <span className="text-[11px] font-bold tone-gold">單卦原典與象意速查</span>
              <button
                type="button"
                onClick={onOpenTrigramModal}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
              >
                <Maximize2 className="w-3 h-3 tone-gold" />
                彈出八卦全書與本宮八卦
              </button>
            </div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-xl surface-elevated border border-[var(--border-strong)] flex items-center justify-center text-3xl tone-gold shrink-0">
                  {selectedTrigramEntry.unicode}
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-serif-editorial font-bold text-lg text-[var(--text-main)]">
                      {selectedTrigramEntry.key}卦・{selectedTrigramEntry.nature}
                    </h3>
                    <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${EL_PILL[selectedTrigramEntry.element]}`}>
                      五行屬{selectedTrigramEntry.element}
                    </span>
                    <span className="tag-slip text-[10px] font-mono">
                      先天 {selectedTrigramEntry.xiantianNum} · 洛書 {selectedTrigramEntry.houtianLuoshu}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    卦德：{selectedTrigramEntry.virtue} · {selectedTrigramEntry.familyRole}
                  </div>
                </div>
              </div>
            </div>

            <div className="editorial-callout callout-gold px-4 py-3 space-y-1">
              <div className="text-[10.5px] font-bold tracking-[0.1em] tone-gold">
                《周易・說卦傳》原典
              </div>
              <p className="font-serif-editorial text-[14px] text-[var(--text-main)] leading-[1.9] tracking-[0.03em]">
                {selectedTrigramEntry.shuoGuaQuote}
              </p>
            </div>

            <p className="text-[13px] leading-[1.84] text-[var(--text-secondary)]">
              {selectedTrigramEntry.plainGuide}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <div className="surface-elevated rounded-lg p-2">
                <div className="text-[10px] text-[var(--text-muted)]">先天／後天方位</div>
                <div className="font-bold text-[var(--text-main)] mt-0.5">
                  {selectedTrigramEntry.xiantianDir} ／ {selectedTrigramEntry.houtianDir}
                </div>
              </div>
              <div className="surface-elevated rounded-lg p-2">
                <div className="text-[10px] text-[var(--text-muted)]">節氣時令</div>
                <div className="font-bold text-[var(--text-main)] mt-0.5">
                  {selectedTrigramEntry.season}
                </div>
              </div>
              <div className="surface-elevated rounded-lg p-2">
                <div className="text-[10px] text-[var(--text-muted)]">對應身體</div>
                <div className="font-bold text-[var(--text-main)] mt-0.5">
                  {selectedTrigramEntry.bodyPart}
                </div>
              </div>
              <div className="surface-elevated rounded-lg p-2">
                <div className="text-[10px] text-[var(--text-muted)]">取象動物</div>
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

            <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setUpperTrigram(selectedTrigram)}
                className="btn-imperial px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer"
              >
                設為「上卦（外卦）」
              </button>
              <button
                type="button"
                onClick={() => setLowerTrigram(selectedTrigram)}
                className="surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-gold)] px-3 py-1.5 rounded-lg text-[11px] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
              >
                設為「下卦（內卦）」
              </button>
            </div>
          </div>

          {/* Interactive Upper × Lower Trigram Combiner -> Live 64 Hexagram Preview */}
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="section-kicker tone-gold">
                <Layers className="w-3.5 h-3.5" />
                八卦相重・即時合成六十四卦
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenHexagramModal(combinedHex.kingWen)}
                  className="text-[11px] font-bold tone-cinnabar hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  彈出詳讀此卦
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToHexagramArchive(combinedHex.kingWen)}
                  className="text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] inline-flex items-center gap-0.5 cursor-pointer"
                >
                  典籍矩陣
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
              <div className="space-y-1">
                <div className="font-semibold text-[var(--text-muted)]">上卦（外境／表象）</div>
                <div className="grid grid-cols-4 gap-1">
                  {EIGHT_TRIGRAMS_DB.map((t) => (
                    <button
                      key={`up-${t.key}`}
                      type="button"
                      onClick={() => setUpperTrigram(t.key)}
                      className={`py-1 rounded-lg font-bold cursor-pointer border transition-colors ${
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
              <div className="space-y-1">
                <div className="font-semibold text-[var(--text-muted)]">下卦（內在／本質）</div>
                <div className="grid grid-cols-4 gap-1">
                  {EIGHT_TRIGRAMS_DB.map((t) => (
                    <button
                      key={`lo-${t.key}`}
                      type="button"
                      onClick={() => setLowerTrigram(t.key)}
                      className={`py-1 rounded-lg font-bold cursor-pointer border transition-colors ${
                        lowerTrigram === t.key
                          ? "btn-imperial border-transparent"
                          : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {t.unicode} {t.key}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenHexagramModal(combinedHex.kingWen)}
              className="w-full text-left surface-elevated hover:border-[var(--accent-gold)] rounded-xl p-4 border border-[var(--border-subtle)] flex items-center gap-4 cursor-pointer transition-colors group"
            >
              <div className="flex flex-col items-center gap-1.5 shrink-0">
                <span className="text-3xl leading-none tone-gold">{combinedHex.unicode}</span>
                <HexagramLinesVisual binary={combinedHex.binary} compact />
              </div>
              <div className="min-w-0 space-y-1.5 flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                      第 {combinedHex.kingWen} 卦・{combinedHex.name}
                    </span>
                    <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${TENDENCY_PILL[combinedHex.fortuneTendency]}`}>
                      {combinedHex.fortuneTendency}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold tone-gold inline-flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity">
                    點擊詳讀
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>
                <div className="font-serif-editorial text-[13.5px] tone-gold font-semibold tracking-[0.02em]">
                  卦辭：{combinedHex.guaCi}
                </div>
                <div className="text-[12.5px] text-[var(--text-secondary)] leading-[1.78]">
                  {combinedHex.plainMeaning}
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
