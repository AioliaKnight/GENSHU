"use client";

import React from "react";
import {
  formatZhouyiLineTitle,
  getHexagramByBinary,
  getHexagramByKingWen,
  TRIGRAM_BY_KEY,
  type BaguaKey,
  type HexagramClassicEntry,
  type MovingLineTransformation,
} from "@/lib/data/iching64Hexagrams";
import {
  describeTrigramElementInteraction,
  getTrigramShuoGuaProfile,
} from "@/lib/data/ichingTenWingsDB";
import type {
  HexagramYaoCiEntry,
  YongJiuYongLiuEntry,
} from "@/lib/data/iching384YaoCiDB";
import type { HexagramTransformView } from "@/lib/data/ichingTransformDB";
import type { HexagramStructuralReport } from "@/lib/engines/ichingStructureEngine";
import { ZhuXiMovingFocusCard } from "@/components/panels/iching/ZhuXiMovingFocusCard";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import {
  EL_PILL,
  HexagramLinesVisual,
  TENDENCY_PILL,
  type HexagramDossierTab,
  type SavedIchingRecord,
} from "@/components/panels/iching/IchingStudioShared";
import {
  ArrowRight,
  BookmarkPlus,
  Coins,
  Compass,
  History,
  Maximize2,
  ScrollText,
  Sparkles,
  Trash2,
} from "lucide-react";

export interface IchingHexagramDossierProps {
  activeHex: HexagramClassicEntry;
  activeStructure: HexagramStructuralReport;
  activeTransforms: HexagramTransformView[];
  activeMovingTransform: MovingLineTransformation;
  activeYaoCiList: HexagramYaoCiEntry[];
  activeYongEntry: YongJiuYongLiuEntry | null;
  effectiveMovingMask: boolean[];
  hasAnyMovingLine: boolean;
  searchQuery: string;
  dossierTab: HexagramDossierTab;
  setDossierTab: (tab: HexagramDossierTab) => void;
  recordNote: string;
  setRecordNote: (note: string) => void;
  savedRecords: SavedIchingRecord[];
  canBridgeToLiuyao: boolean;
  onToggleMovingAt: (idx: number) => void;
  onClearMoving: () => void;
  onOpenHexagramModal: (kingWen: number, options?: { resetMoving?: boolean }) => void;
  onOpenActiveHexModal: () => void;
  onBridgeToLiuyao: (binary: string, mask: boolean[]) => void;
  onSaveCurrentRecord: () => void;
  onRestoreRecord: (rec: SavedIchingRecord) => void;
  onDeleteRecord: (id: string) => void;
  onInspectTrigramInCompass?: (key: BaguaKey) => void;
  onOpenShuoGuaModal?: (focusTrigram?: BaguaKey) => void;
}

export function IchingHexagramDossier({
  activeHex,
  activeStructure,
  activeTransforms,
  activeMovingTransform,
  activeYaoCiList,
  activeYongEntry,
  effectiveMovingMask,
  hasAnyMovingLine,
  searchQuery,
  dossierTab,
  setDossierTab,
  recordNote,
  setRecordNote,
  savedRecords,
  canBridgeToLiuyao,
  onToggleMovingAt,
  onClearMoving,
  onOpenHexagramModal,
  onOpenActiveHexModal,
  onBridgeToLiuyao,
  onSaveCurrentRecord,
  onRestoreRecord,
  onDeleteRecord,
  onInspectTrigramInCompass,
  onOpenShuoGuaModal,
}: IchingHexagramDossierProps) {
  const upperEntry = TRIGRAM_BY_KEY[activeHex.upperTrigram];
  const lowerEntry = TRIGRAM_BY_KEY[activeHex.lowerTrigram];
  const upperShuoGua = getTrigramShuoGuaProfile(activeHex.upperTrigram);
  const lowerShuoGua = getTrigramShuoGuaProfile(activeHex.lowerTrigram);
  const isPureHex = activeHex.upperTrigram === activeHex.lowerTrigram;
  const elInteraction = describeTrigramElementInteraction(
    upperEntry.element,
    lowerEntry.element
  );
  const elToneClass =
    elInteraction.tone === "jade"
      ? "pill-jade"
      : elInteraction.tone === "cinnabar"
      ? "pill-cinnabar"
      : "pill-gold";
  return (
    <div className="space-y-4">
      <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
        <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[var(--border-subtle)]">
          <div className="space-y-1.5 min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap text-[length:var(--type-meta)]">
              <span className="font-mono font-semibold text-[var(--text-muted)] tracking-wider">
                周易第 {String(activeHex.kingWen).padStart(2, "0")} 卦 · {activeHex.section}
              </span>
              <span className={`px-2 py-0.5 rounded-full font-semibold text-xs ${EL_PILL[activeHex.palaceElement]}`}>
                {activeHex.palace}宮（{activeStructure.jingFang.rankName}・世{activeStructure.jingFang.shiLine}應{activeStructure.jingFang.yingLine}）
              </span>
              <span className={`px-2 py-0.5 rounded-full font-semibold text-xs ${TENDENCY_PILL[activeHex.fortuneTendency]}`}>
                {activeHex.fortuneTendency}
              </span>
            </div>

            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h3 className="font-serif-editorial font-bold text-2xl text-[var(--text-main)] tracking-[0.03em]">
                {activeHex.unicode} {activeHex.name}
              </h3>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {activeHex.pinyin}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <button
                type="button"
                onClick={() => onInspectTrigramInCompass?.(activeHex.upperTrigram)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                title="點擊跳轉至先後天八卦羅盤檢視此上卦《說卦傳》原典"
              >
                <span className="tone-gold">上卦</span>
                <span>
                  {upperEntry.unicode} {upperEntry.key}（{upperEntry.nature}）
                </span>
              </button>
              <span className="text-[var(--text-muted)]">／</span>
              <button
                type="button"
                onClick={() => onInspectTrigramInCompass?.(activeHex.lowerTrigram)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-jade)] text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                title="點擊跳轉至先後天八卦羅盤檢視此下卦《說卦傳》原典"
              >
                <span className="tone-jade">下卦</span>
                <span>
                  {lowerEntry.unicode} {lowerEntry.key}（{lowerEntry.nature}）
                </span>
              </button>
              <span className="text-[var(--text-muted)]">·</span>
              <span>
                原型：
                <strong className="tone-gold font-semibold">
                  {activeStructure.extended.archetypeTag}
                </strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={onOpenActiveHexModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                全六爻沉浸詳讀
              </button>
              {canBridgeToLiuyao && (
                <button
                  type="button"
                  onClick={() => onBridgeToLiuyao(activeHex.binary, effectiveMovingMask)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                  title="將目前本卦六爻與已標記變爻直接帶入京房六爻納甲排盤"
                >
                  <Coins className="w-3.5 h-3.5 tone-gold" />
                  帶入六爻納甲
                </button>
              )}
            </div>
          </div>

          <div className="surface-elevated rounded-xl p-3 pr-5 border border-[var(--border-subtle)] shrink-0 text-center space-y-1.5">
            <HexagramLinesVisual
              binary={activeHex.binary}
              movingLines={activeMovingTransform.movingLines}
              onToggleLine={onToggleMovingAt}
            />
          </div>
        </div>

        {/* Always-Visible 1-Click Moving-Line Strip (初爻～上爻) */}
        <div className="surface-elevated rounded-xl p-2.5 border border-[var(--border-subtle)] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)]">
            <div className="flex items-center gap-1.5 font-bold text-[var(--text-main)] flex-wrap">
              <Sparkles className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
              <span>設定變爻：</span>
              <span className="font-normal text-[var(--text-secondary)]">
                {activeMovingTransform.movingLines.length === 0
                  ? "目前為靜卦（點任一爻即可推演變卦）"
                  : `${activeMovingTransform.zhuxiRuleTitle} → ${activeMovingTransform.transformedHex.unicode} ${activeMovingTransform.transformedHex.name}`}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {activeMovingTransform.movingLines.length > 0 && dossierTab !== "moving" && (
                <button
                  type="button"
                  onClick={() => setDossierTab("moving")}
                  className="px-2 py-0.5 rounded-md btn-imperial text-xs font-semibold cursor-pointer"
                >
                  看朱熹斷法 →
                </button>
              )}
              {hasAnyMovingLine && (
                <button
                  type="button"
                  onClick={onClearMoving}
                  className="px-2 py-0.5 rounded-md surface-card border border-[var(--border-soft)] hover:border-[var(--accent-cinnabar)] text-xs font-semibold cursor-pointer"
                >
                  清除變爻
                </button>
              )}
            </div>
          </div>
          <div className="grid grid-cols-6 gap-1.5">
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const bit = (activeHex.binary[idx] === "1" ? "1" : "0") as "1" | "0";
              const title = formatZhouyiLineTitle(idx, bit);
              const isMov = effectiveMovingMask[idx];
              const sym = bit === "1" ? "○" : "×";
              return (
                <button
                  key={`quick-mov-${idx}`}
                  type="button"
                  onClick={() => onToggleMovingAt(idx)}
                  className={`py-1.5 px-1 rounded-lg border text-[length:var(--type-meta)] font-semibold transition-colors cursor-pointer ${
                    isMov
                      ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] tone-cinnabar"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {title}
                  {isMov ? ` ${sym}` : ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dossier Sub-Tabs */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl segmented-track text-xs">
          {(
            [
              ["classics", "原典十翼與白話"],
              [
                "moving",
                `變爻斷卦${
                  activeMovingTransform.movingLines.length > 0
                    ? `（${activeMovingTransform.movingLines.length} 變）`
                    : "（本／變卦）"
                }`,
              ],
              ["transforms", "錯綜互卦與紀錄"],
            ] as const
          ).map(([k, lbl]) => {
            const active = dossierTab === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setDossierTab(k)}
                className={`py-2 px-2 rounded-lg font-bold cursor-pointer transition-colors ${
                  active
                    ? "btn-imperial"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                }`}
              >
                {lbl}
              </button>
            );
          })}
        </div>

        {dossierTab === "classics" && (
          <div className="space-y-4 animate-tab-enter">
            <div className="editorial-callout callout-gold px-4 py-3.5 space-y-1">
              <div className="text-xs font-semibold tracking-[0.12em] tone-gold">
                周易經文・卦辭
              </div>
              <p className="font-serif-editorial text-[15px] text-[var(--text-main)] leading-[1.95] tracking-[0.04em]">
                {activeHex.guaCi}
              </p>
            </div>

            <div className="reading-well px-4 py-1 divide-y divide-[var(--border-subtle)]/75">
              {[
                { label: "《彖傳》", tone: "tone-cinnabar", text: activeHex.tuanZhuan, serif: true },
                { label: "《大象傳》", tone: "tone-gold", text: activeHex.xiangZhuan, serif: true },
                { label: "《雜卦傳》", tone: "tone-indigo", text: activeHex.zaGua, serif: true },
                { label: "《序卦傳》", tone: "tone-jade", text: activeStructure.extended.xuGuaZhuan, serif: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                >
                  <span className={`font-serif-editorial font-semibold text-xs shrink-0 sm:w-[4.75rem] ${row.tone}`}>
                    {row.label}
                  </span>
                  <p
                    className={`text-[13px] leading-[1.85] ${
                      row.serif
                        ? "font-serif-editorial text-[var(--text-main)] tracking-[0.02em]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {row.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Synced ShuoGua Upper × Lower Trigram Canon Card (SSOT with Bagua Compass) */}
            <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/70">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif-editorial font-bold text-[13px] tone-gold flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    《說卦傳》上下卦取象連動
                  </span>
                  <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${elToneClass}`}>
                    {elInteraction.relationLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {onOpenShuoGuaModal && (
                    <button
                      type="button"
                      onClick={() => onOpenShuoGuaModal(activeHex.upperTrigram)}
                      className="inline-flex items-center gap-1 text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      <ScrollText className="w-3 h-3 tone-gold" />
                      說卦全典
                    </button>
                  )}
                  {onInspectTrigramInCompass && (
                    <button
                      type="button"
                      onClick={() => onInspectTrigramInCompass(activeHex.upperTrigram)}
                      className="inline-flex items-center gap-1 text-[length:var(--type-meta)] font-semibold tone-cinnabar hover:underline cursor-pointer"
                    >
                      在八卦羅盤檢視 →
                    </button>
                  )}
                </div>
              </div>

              <div className={`grid grid-cols-1 ${isPureHex ? "" : "sm:grid-cols-2"} gap-3`}>
                {(isPureHex
                  ? [{ role: "純卦（上下同象）", roleTone: "tone-gold", entry: upperEntry, sg: upperShuoGua }]
                  : [
                      { role: "上卦・外境", roleTone: "tone-gold", entry: upperEntry, sg: upperShuoGua },
                      { role: "下卦・內在", roleTone: "tone-jade", entry: lowerEntry, sg: lowerShuoGua },
                    ]
                ).map((item) => (
                  <div
                    key={item.role}
                    className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <button
                        type="button"
                        onClick={() => onInspectTrigramInCompass?.(item.entry.key)}
                        className="inline-flex items-center gap-1.5 font-serif-editorial font-bold text-sm text-[var(--text-main)] hover:underline cursor-pointer"
                      >
                        <span className={`text-xs font-sans font-semibold ${item.roleTone}`}>
                          {item.role}
                        </span>
                        <span className="tone-gold text-base">{item.entry.unicode}</span>
                        <span>
                          {item.entry.key}（{item.entry.nature}）
                        </span>
                      </button>
                      <span className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-full font-semibold ${EL_PILL[item.entry.element]}`}>
                        屬{item.entry.element}
                      </span>
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {item.sg.virtueCanon} · 先天{item.entry.xiantianDir}({item.entry.xiantianNum}) ／ 後天{item.entry.houtianDir}(洛書{item.entry.houtianLuoshu})
                    </div>
                    <p className="font-serif-editorial text-[12px] tone-cinnabar leading-[1.72]">
                      {item.sg.houtianCanon}
                    </p>
                    <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-[1.78]">
                      {item.sg.broadImageryCanon[0]}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                <strong className="text-[var(--text-main)]">上下卦生剋啟示：</strong>
                {elInteraction.plainHint}
              </p>
            </div>

            <div className="reading-well-accent p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[length:var(--type-meta)] font-semibold tracking-[0.08em] tone-brand">
                  代表名爻原典
                </span>
                <span className="pill-gold text-xs px-2 py-0.5 font-semibold">
                  {activeStructure.extended.archetypeTag}
                </span>
              </div>
              <div className="font-serif-editorial font-bold text-[14.5px] text-[var(--text-main)] leading-[1.8]">
                「{activeStructure.extended.iconicYaoQuote}」
              </div>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.82]">
                {activeStructure.extended.iconicYaoInsight}
              </p>
              <p className="text-[12px] tone-cinnabar leading-[1.75] pt-1.5 border-t border-[var(--border-subtle)]/70">
                <strong>盲區提醒：</strong>
                {activeStructure.extended.blindspotWarning}
              </p>
            </div>

            {/* Full 6-Line Original YaoCi Index (Click any line to toggle as moving line) */}
            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-[13px] tone-gold">
                  本卦全六爻原典爻辭
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  點擊任一爻辭即標記為動爻並推演變卦
                </span>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]/70">
                {activeYaoCiList.map((entry, idx) => {
                  const isMov = effectiveMovingMask[idx];
                  const qLower = searchQuery.trim().toLowerCase();
                  const isSearchHit =
                    qLower.length > 0 &&
                    (entry.text.toLowerCase().includes(qLower) ||
                      entry.xiaoXiang.toLowerCase().includes(qLower));
                  return (
                    <button
                      key={`classic-yao-${activeHex.kingWen}-${entry.line}`}
                      type="button"
                      onClick={() => onToggleMovingAt(idx)}
                      className={`w-full py-2 px-2.5 text-left flex items-start justify-between gap-2.5 rounded-lg transition-colors cursor-pointer ${
                        isMov
                          ? "bg-[var(--accent-cinnabar-bg)]"
                          : isSearchHit
                          ? "bg-[var(--accent-gold-bg)]"
                          : "hover:bg-[var(--bg-surface)]/70"
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="font-serif-editorial text-[13px] leading-[1.78] text-[var(--text-main)]">
                          {entry.text}
                        </div>
                        <div className="font-serif-editorial text-[13px] tone-gold leading-[1.8]">
                          《小象》：{entry.xiaoXiang}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                        {isSearchHit && (
                          <span className="pill-gold text-[length:var(--type-meta)] px-1.5 py-0.5 font-semibold">
                            符合
                          </span>
                        )}
                        <span
                          className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${
                            isMov
                              ? "pill-cinnabar"
                              : entry.tendency === "吉"
                              ? "pill-jade"
                              : entry.tendency === "凶"
                              ? "pill-cinnabar"
                              : "surface-card text-[var(--text-muted)]"
                          }`}
                        >
                          {isMov ? "已設動爻" : entry.tendency}
                        </span>
                      </div>
                    </button>
                  );
                })}
                {activeYongEntry && (
                  <div className="pt-2 mt-1 text-[12.5px] font-serif-editorial leading-[1.78] tone-gold px-2.5">
                    <strong>{activeYongEntry.title}：</strong>
                    {activeYongEntry.text}（{activeYongEntry.plainGuide}）
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <div className="surface-elevated rounded-xl p-4 border-l-2 border-[var(--accent-gold)] space-y-1">
                <div className="font-serif-editorial font-bold text-[13px] tone-gold">
                  白話卦義精解
                </div>
                <p className="text-[13px] leading-[1.85] text-[var(--text-main)]">
                  {activeHex.plainMeaning}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="surface-elevated rounded-xl p-3.5 space-y-1.5">
                  <div className="font-serif-editorial font-semibold tone-cinnabar text-xs">
                    總體決策
                  </div>
                  <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
                    {activeHex.decisionAdvice}
                  </p>
                </div>
                <div className="surface-elevated rounded-xl p-3.5 space-y-1.5">
                  <div className="font-serif-editorial font-semibold tone-gold text-xs">
                    事業職場
                  </div>
                  <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
                    {activeHex.careerGuidance}
                  </p>
                </div>
                <div className="surface-elevated rounded-xl p-3.5 space-y-1.5">
                  <div className="font-serif-editorial font-semibold tone-jade text-xs">
                    感情人際
                  </div>
                  <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
                    {activeHex.relationshipGuidance}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {dossierTab === "moving" && (
          <div className="space-y-3.5 animate-tab-enter">
            <ZhuXiMovingFocusCard
              transform={activeMovingTransform}
              onInspectHexagram={(kingWen) =>
                onOpenHexagramModal(kingWen, { resetMoving: false })
              }
            />
          </div>
        )}

        {dossierTab === "transforms" && (
          <div className="space-y-4 animate-tab-enter">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-sm tone-gold">
                  錯綜互卦四維視角
                </span>
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  點擊任一卦立即開啟詳讀視窗
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {activeTransforms.map((tv) => {
                  const targetHex = getHexagramByBinary(tv.binary);
                  const isCurrent = targetHex.kingWen === activeHex.kingWen;
                  return (
                    <button
                      key={tv.role}
                      type="button"
                      onClick={() => onOpenHexagramModal(targetHex.kingWen)}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? "surface-card border-[var(--accent-gold)]"
                          : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                      }`}
                    >
                      <div className="text-xs font-semibold tone-cinnabar">{tv.role}</div>
                      <div className="text-[15px] font-serif-editorial font-bold text-[var(--text-main)] mt-1">
                        {targetHex.unicode} {targetHex.name}
                      </div>
                      <div className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                        {tv.roleTag}
                      </div>
                      <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8] mt-1.5">
                        {tv.decisionAdvice}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)]/75 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={recordNote}
                  onChange={(e) => setRecordNote(e.target.value)}
                  placeholder="選填問事備註（如：Q3 轉職評估）..."
                  className="flex-1 min-w-[160px] px-3 py-1.5 rounded-lg mingli-field text-xs"
                />
                <button
                  type="button"
                  onClick={onSaveCurrentRecord}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg pill-gold text-xs font-semibold cursor-pointer hover:opacity-90"
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  紀錄此卦與變爻
                </button>
              </div>

              {savedRecords.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                      <History className="w-3.5 h-3.5 tone-gold" />
                      已紀錄的六爻變卦（{savedRecords.length} 筆）
                    </span>
                  </div>
                  <div className="space-y-1.5 lg:max-h-[200px] lg:overflow-y-auto lg:pr-1">
                    {savedRecords.map((rec) => {
                      const bHex = getHexagramByKingWen(rec.baseKingWen);
                      const tHex = getHexagramByKingWen(rec.transformedKingWen);
                      return (
                        <div
                          key={rec.id}
                          className="surface-elevated rounded-lg px-3 py-2 border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onRestoreRecord(rec);
                              setDossierTab("moving");
                            }}
                            className="min-w-0 flex-1 text-left cursor-pointer hover:opacity-85"
                          >
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                                {bHex.unicode} {bHex.name}
                              </span>
                              {rec.movingLines.length > 0 ? (
                                <>
                                  <span className="pill-cinnabar text-[length:var(--type-meta)] px-1.5 py-0 font-semibold">
                                    第 {rec.movingLines.join("、")} 爻變
                                  </span>
                                  <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
                                  <span className="font-serif-editorial font-semibold tone-gold">
                                    {tHex.unicode} {tHex.name}
                                  </span>
                                </>
                              ) : (
                                <span className="tag-neutral text-[length:var(--type-meta)] px-1.5 py-0">靜卦</span>
                              )}
                              <span className="text-xs text-[var(--text-muted)] font-mono ml-auto">
                                {rec.createdAt}
                              </span>
                            </div>
                            <div className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                              {rec.note}
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRecord(rec.id)}
                            className="p-1 rounded text-[var(--text-muted)] hover:tone-cinnabar cursor-pointer shrink-0"
                            title="刪除此筆紀錄"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
