"use client";

import React, { useMemo, useState } from "react";
import type { ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";
import {
  analyzeZiWeiFlyingStarMaster,
  type ZiWeiFlyingStarMasterReport,
} from "@/lib/engines/ziweiFlyingStarMasterEngine";
import type { ZiWeiMonthlySlot } from "@/lib/engines/ziweiHoroscopeEngine";
import {
  auditZiweiDualStars,
  type ZiweiDualStarAuditResult,
} from "@/lib/data/ziweiDualStar24DB";
import { TermExplain } from "@/components/common/TermExplain";
import { ZIWEI_STAR_PLAIN } from "@/lib/plainGuides";
import { ZIWEI_PALACES_DB, ZIWEI_STARS_DB } from "@/lib/data/ziweiStarsDB";
import { synthesizePalaceAdjectiveAndGods } from "@/lib/data/ziweiAdjectiveStarsDB";
import { computeZiWeiFlyingSiHua } from "@/lib/data/ziweiSiHuaFeiXingDB";
import {
  explainBrightnessPlain,
  synthesizePalaceReading,
} from "@/lib/data/ziweiSynthesisDB";
import {
  describeAuxStarInPalace,
  getPalacePureStrengthWatchout,
  getPureStarInPalaceReading,
} from "@/lib/data/ziweiTwelvePalacesDB";
import { composePalaceStarGroundedReading } from "@/lib/data/ziweiPalaceCanonDB";
import { buildZiWeiDirectRiskBrief } from "@/lib/data/baziZiweiDirectRiskDB";
import { buildPalaceXingXingFuBrief } from "@/lib/data/ziweiXingXingFuDB";
import {
  AlertTriangle,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  MessageCircle,
  Orbit,
  Scale,
  Sparkles,
  X,
} from "lucide-react";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import {
  CLOCKWISE_SINGLE,
  MALEFIC_MINOR_SET,
  PALACE_MEANING,
  SIHUA_BADGE,
  getAdjectivePillClass,
  getAdjectiveToneTextClass,
  normalizePalaceKey,
  shortPalaceLabel,
} from "./ziweiHelpers";

export type InspectorTab = "stars" | "risk_flying" | "adj_gods";

export interface ZiWeiPalaceInspectorProps {
  ziwei: ZiWeiResult;
  activePalace: ZiWeiPalaceView;
  sanFangIndices: number[];
  decadalMingIdx: number;
  yearlyMingIdx: number;
  isSheet: boolean;
  showAllAdjectives: boolean;
  inspectedAdjStar: string | null;
  flyingMaster?: ZiWeiFlyingStarMasterReport;
  dualStarAudit?: ZiweiDualStarAuditResult;
  activeMonthSlot?: ZiWeiMonthlySlot | null;
  activeDecadalOverride?: ZiWeiPalaceView | null;
  onToggleShowAllAdjectives: () => void;
  onInspectAdjStar: (starName: string | null) => void;
  onSelectPalace: (idx: number) => void;
  onStepPalace: (delta: number) => void;
  onCloseSheet?: () => void;
}

export function ZiWeiPalaceInspector({
  ziwei,
  activePalace,
  sanFangIndices,
  decadalMingIdx,
  yearlyMingIdx,
  isSheet,
  showAllAdjectives,
  inspectedAdjStar,
  flyingMaster,
  dualStarAudit,
  activeMonthSlot,
  activeDecadalOverride,
  onToggleShowAllAdjectives,
  onInspectAdjStar,
  onSelectPalace,
  onStepPalace,
  onCloseSheet,
}: ZiWeiPalaceInspectorProps) {
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("stars");

  const activeSynthesis = useMemo(
    () => synthesizePalaceReading(ziwei.palaces, activePalace.index),
    [ziwei.palaces, activePalace.index]
  );
  const activePureSW = useMemo(
    () => getPalacePureStrengthWatchout(ziwei, activePalace.index),
    [ziwei, activePalace.index]
  );
  const activeDirectRisk = useMemo(
    () => buildZiWeiDirectRiskBrief(ziwei, activePalace),
    [ziwei, activePalace]
  );

  const activeFlyingMaster = useMemo(
    () => flyingMaster ?? analyzeZiWeiFlyingStarMaster(ziwei),
    [flyingMaster, ziwei]
  );
  const resolvedDualAudit = useMemo(
    () => dualStarAudit ?? auditZiweiDualStars(ziwei.palaces),
    [dualStarAudit, ziwei.palaces]
  );
  const palaceDualHits = useMemo(
    () => resolvedDualAudit.allHits.filter((h) => h.palaceIdx === activePalace.index),
    [resolvedDualAudit.allHits, activePalace.index]
  );

  const palaceSelfHuas = useMemo(
    () =>
      [...activeFlyingMaster.outwardSelfHua, ...activeFlyingMaster.inwardSelfHua].filter(
        (sh) => sh.palaceIndex === activePalace.index
      ),
    [activeFlyingMaster, activePalace.index]
  );
  const palaceOverlay = useMemo(
    () =>
      activeFlyingMaster.layeredOverlays.find((ov) => ov.palaceIndex === activePalace.index) || null,
    [activeFlyingMaster, activePalace.index]
  );
  const palaceHiddenPartner = useMemo(
    () =>
      activeFlyingMaster.hiddenPartners.find((h) => h.palaceIndex === activePalace.index) || null,
    [activeFlyingMaster, activePalace.index]
  );
  const palaceTwoHop = useMemo(
    () =>
      activeFlyingMaster.twoHopChains.find((c) => c.palaceIndex === activePalace.index) || null,
    [activeFlyingMaster, activePalace.index]
  );
  const xingXingFuBrief = useMemo(
    () => buildPalaceXingXingFuBrief(activePalace),
    [activePalace]
  );
  const isAuraDefaultOpen =
    activePalace.name.includes("命") || activePalace.name.includes("遷移");

  const activeDecadalRole = CLOCKWISE_SINGLE[(activePalace.index - decadalMingIdx + 12) % 12];
  const activeYearlyRole = CLOCKWISE_SINGLE[(activePalace.index - yearlyMingIdx + 12) % 12];
  const activePalaceFly = useMemo(
    () =>
      computeZiWeiFlyingSiHua(
        ziwei.palaces,
        `${normalizePalaceKey(activePalace.name)}干`,
        activePalace.name,
        activePalace.heavenlyStem,
        ziwei.siHuaSchool
      ),
    [ziwei.palaces, activePalace.name, activePalace.heavenlyStem, ziwei.siHuaSchool]
  );
  const activeAdjGods = useMemo(
    () => synthesizePalaceAdjectiveAndGods(activePalace, ziwei.palaces),
    [activePalace, ziwei.palaces]
  );
  const activeAdjDetail = useMemo(
    () =>
      inspectedAdjStar
        ? activeAdjGods.stars.find((s) => s.entry.name === inspectedAdjStar) || null
        : null,
    [inspectedAdjStar, activeAdjGods.stars]
  );

  // Empty palace 70% vs 50% retention calculation
  const emptyPalaceInfo = useMemo(() => {
    if (!activePalace.isEmptyPalace) return null;
    const oppPal = ziwei.palaces[(activePalace.index + 6) % 12];
    const oppSha = oppPal
      ? Array.from(
          new Set(
            [...oppPal.minorStars.map((s) => s.name), ...oppPal.adjectiveStars].filter((n) =>
              MALEFIC_MINOR_SET.has(n)
            )
          )
        )
      : [];
    const ratio = oppSha.length > 0 ? 50 : 70;
    const borrowedNames = activePalace.majorStars.map((s) => s.name);
    const fromName = normalizePalaceKey(activePalace.borrowedFrom || oppPal?.name || "對宮");
    return { fromName, borrowedNames, oppSha, ratio };
  }, [activePalace, ziwei.palaces]);

  const monthMatchesHere =
    activeMonthSlot && activeMonthSlot.palaceIndex === activePalace.index;

  const riskBadgeCount =
    activeDirectRisk.items.length + (palaceOverlay ? 1 : 0) + palaceSelfHuas.length;

  const verdictToneCls =
    activeSynthesis.tone === "jade"
      ? "pill-jade"
      : activeSynthesis.tone === "cinnabar"
      ? "pill-cinnabar"
      : activeSynthesis.tone === "indigo"
      ? "pill-indigo"
      : "pill-gold";

  const schoolBadge =
    ziwei.siHuaSchool === "quanshu" ? "全書古典派" : "中州／三合派";

  return (
    <div className="space-y-3.5">
      {/* LAYER 1: Header + Identity Badges + Timing Context + >=40px Nav */}
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h3 className="font-serif-editorial text-lg sm:text-xl font-bold tone-cinnabar leading-tight">
                {normalizePalaceKey(activePalace.name)}
                <span className="ml-1 font-mono text-sm font-medium tone-gold">
                  {activePalace.heavenlyStem}
                  {activePalace.earthlyBranch}
                </span>
              </h3>
              {activePalace.isBodyPalace && (
                <span className="text-[11.5px] px-1.5 py-0.5 rounded seal-stamp font-medium">
                  身宮
                </span>
              )}
              {activePalace.isOriginalPalace && (
                <span
                  className="text-[11.5px] px-1.5 py-0.5 rounded pill-gold font-medium"
                  title="北派四化源頭宮位"
                >
                  來因宮
                </span>
              )}
              {emptyPalaceInfo && (
                <span className="text-[11.5px] px-1.5 py-0.5 rounded pill-indigo font-medium">
                  空宮借星 {emptyPalaceInfo.ratio}%
                </span>
              )}
              <span className={`tag-slip font-medium text-[11.5px] ${verdictToneCls}`}>
                {activeSynthesis.headline}
              </span>
            </div>

            <p className="text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
              <strong className="text-[var(--text-main)]">主掌：</strong>
              {ZIWEI_PALACES_DB[normalizePalaceKey(activePalace.name)]?.domain ||
                PALACE_MEANING[normalizePalaceKey(activePalace.name)]}
            </p>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-muted)] tabular-nums">
              <span>{activePalace.decadalRange[0]}–{activePalace.decadalRange[1]}歲大限</span>
              <span>·</span>
              <span className="tone-gold font-medium">
                {activeDecadalOverride ? "自選大限" : "現行大限"}對應「大限{activeDecadalRole}」
              </span>
              <span>·</span>
              <span className="tone-jade font-medium">
                {ziwei.targetYearInfo.year}流年對應「流年{activeYearlyRole}」
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onStepPalace(-1)}
              aria-label="上一宮"
              className="min-w-[40px] min-h-[40px] rounded-lg surface-elevated border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer touch-manipulation active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onStepPalace(1)}
              aria-label="下一宮"
              className="min-w-[40px] min-h-[40px] rounded-lg surface-elevated border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer touch-manipulation active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            {isSheet && onCloseSheet && (
              <button
                type="button"
                onClick={onCloseSheet}
                aria-label="關閉宮位抽屜"
                className="min-w-[40px] min-h-[40px] rounded-lg pill-cinnabar flex items-center justify-center cursor-pointer touch-manipulation"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Active Month Match Callout */}
        {monthMatchesHere && activeMonthSlot && (
          <div className="rounded-lg px-3 py-2.5 bg-[var(--accent-jade)]/10 border border-[var(--accent-jade)]/35 text-[12.5px] leading-[1.7] space-y-0.5">
            <div className="flex items-center gap-1.5 font-medium tone-jade">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>
                你選中的農曆【{activeMonthSlot.monthLabel}（{activeMonthSlot.monthStem}
                {activeMonthSlot.monthBranch}）】流月命宮正好走入此宮
              </span>
            </div>
            <p className="text-[var(--text-main)]/90">{activeMonthSlot.verdict}</p>
          </div>
        )}

        {/* SanFang SiZheng Quick-Jump Chips (>=40px + primary star preview) */}
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-[11.5px] text-[var(--text-muted)]">
            <Compass className="w-3 h-3 tone-gold shrink-0" />
            <TermExplain term="三方四正" className="font-medium tone-gold" />
            <span>（這四宮能量互相連動，點擊可直接切換）：</span>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {sanFangIndices.map((idx, pos) => {
              const target = ziwei.palaces[idx];
              if (!target) return null;
              const role = pos === 0 ? "本宮" : pos === 1 ? "對宮" : "三合";
              const nativeFirst = target.majorStars.find((s) => !s.borrowed);
              const starHint = nativeFirst
                ? nativeFirst.name
                : target.isEmptyPalace
                ? "空宮"
                : target.majorStars[0]?.name || "";
              return (
                <button
                  key={target.name}
                  type="button"
                  onClick={() => onSelectPalace(idx)}
                  className={`min-h-[40px] px-2.5 py-1.5 rounded-full font-medium transition-all cursor-pointer touch-manipulation active:scale-95 inline-flex items-center gap-1 ${
                    pos === 0 ? "btn-imperial" : pos === 1 ? "pill-gold" : "pill-indigo"
                  }`}
                >
                  <span>
                    {role}·{shortPalaceLabel(target.name)}
                  </span>
                  {starHint && (
                    <span className="text-[11.5px] opacity-80 font-normal">
                      （{starHint}）
                    </span>
                  )}
                </button>
              );
            })}
            {activeSynthesis.hiddenPartner && (
              <button
                type="button"
                onClick={() => onSelectPalace(activeSynthesis.hiddenPartner!.index)}
                title={activeSynthesis.hiddenPartner.note}
                className="min-h-[40px] px-2.5 py-1.5 rounded-full font-medium transition-all cursor-pointer touch-manipulation active:scale-95 inline-flex items-center gap-1 surface-elevated border border-dashed border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
              >
                <span>
                  暗合·{shortPalaceLabel(activeSynthesis.hiddenPartner.name)}
                </span>
                {activeSynthesis.hiddenPartner.relationTag !== "暗合呼應" && (
                  <span className="text-[11.5px] tone-gold font-normal">
                    （{activeSynthesis.hiddenPartner.relationTag}）
                  </span>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* LAYER 2: Empty Palace Borrowed-Star Plain Explainer */}
      {emptyPalaceInfo && (
        <div className="rounded-lg p-3 bg-[var(--accent-cyan-bg)] border border-[var(--accent-cyan)]/40 space-y-1 text-[12.5px] leading-[1.75]">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <strong className="tone-indigo font-medium">
              空宮借星說明：借對宮【{emptyPalaceInfo.fromName}】
            </strong>
            <span className="tag-slip pill-indigo font-mono font-medium text-[11.5px]">
              保留約 {emptyPalaceInfo.ratio}% 能量
            </span>
          </div>
          <p className="text-[var(--text-main)]/90">
            本宮沒有主星進駐，改借對宮【{emptyPalaceInfo.fromName}】的{" "}
            <strong>{emptyPalaceInfo.borrowedNames.join("、") || "星氣"}</strong>{" "}
            來發揮；代表這一領域彈性大、會跟著環境與對象調整。
            {emptyPalaceInfo.oppSha.length > 0
              ? `對宮同時見煞星（${emptyPalaceInfo.oppSha.join("、")}），發揮力折算為約 50%，行動宜留餘裕、穩紮穩打。`
              : "對宮未見六煞干擾，能量保留約 70%，只要環境合適就能展現實力。"}
          </p>
        </div>
      )}

      {/* LAYER 3: Plain-Language Summary + 3-Box Scannable Synthesis (ZERO Duplication) */}
      <div className="editorial-callout callout-gold space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <strong className="text-xs tone-gold flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            白話秒懂【{normalizePalaceKey(activePalace.name)}】
          </strong>
          <div className="flex items-center gap-2 flex-wrap">
            {activeSynthesis.clamps.map((cl) => (
              <span
                key={cl.label}
                className={`tag-slip font-semibold text-[11.5px] ${
                  cl.isPositive ? "pill-jade" : "pill-cinnabar"
                }`}
              >
                {cl.label}
              </span>
            ))}
            <TermExplain term="廟旺落陷" className="text-xs tone-indigo font-semibold" />
          </div>
        </div>

        <ClassicalProseBlock
          canon={activeSynthesis.classicalBasis?.verse}
          citation={activeSynthesis.classicalBasis?.source}
          bridge={activeSynthesis.plainSummary}
          fallbackText={activeSynthesis.plainSummary}
          collapsibleCanon
          plainFirst
        />

        <div className="grid grid-cols-1 gap-2 text-[13px] leading-[1.72]">
          <div className="rounded-lg px-3 py-2 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/22">
            <strong className="tone-jade text-xs block mb-0.5">優勢籌碼</strong>
            <span className="text-[var(--text-main)]/92">{activePureSW.strength}</span>
          </div>
          <div className="rounded-lg px-3 py-2 bg-[var(--accent-cinnabar)]/7 border border-[var(--accent-cinnabar)]/20">
            <strong className="tone-cinnabar text-xs block mb-0.5">優先留意</strong>
            <span className="text-[var(--text-main)]/92">{activePureSW.watchout}</span>
          </div>
          <div className="rounded-lg px-3 py-2 surface-card border border-[var(--border-subtle)] border-l-2 border-l-[var(--accent-cyan)]">
            <strong className="tone-indigo text-xs block mb-0.5">最實用做法</strong>
            <span className="text-[var(--text-main)]/95">{activeSynthesis.actionCue}</span>
          </div>
        </div>
      </div>

      {/* LAYER 4: 3-Tab Progressive Disclosure Inside Palace Inspector */}
      <div
        role="tablist"
        aria-label="宮位詳解分頁"
        className="grid grid-cols-3 gap-1 p-1 rounded-lg surface-elevated border border-[var(--border-subtle)] text-xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={inspectorTab === "stars"}
          onClick={() => setInspectorTab("stars")}
          className={`min-h-[40px] px-2 py-1.5 rounded-md font-medium cursor-pointer touch-manipulation transition-all flex items-center justify-center gap-1 ${
            inspectorTab === "stars"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
          <span>星曜詳解</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inspectorTab === "risk_flying"}
          onClick={() => setInspectorTab("risk_flying")}
          className={`min-h-[40px] px-2 py-1.5 rounded-md font-medium cursor-pointer touch-manipulation transition-all flex items-center justify-center gap-1 ${
            inspectorTab === "risk_flying"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Orbit className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
          <span>避雷與飛星</span>
          {riskBadgeCount > 0 && (
            <span
              className={`px-1.5 py-0.2 rounded-full text-[11.5px] font-mono tabular-nums ${
                inspectorTab === "risk_flying" ? "bg-black/20" : "pill-cinnabar"
              }`}
            >
              {riskBadgeCount}
            </span>
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inspectorTab === "adj_gods"}
          onClick={() => setInspectorTab("adj_gods")}
          className={`min-h-[40px] px-2 py-1.5 rounded-md font-medium cursor-pointer touch-manipulation transition-all flex items-center justify-center gap-1 ${
            inspectorTab === "adj_gods"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
          <span>雜曜與神煞</span>
          {activeAdjGods.stars.length > 0 && (
            <span
              className={`px-1.5 py-0.2 rounded-full text-[11.5px] font-mono tabular-nums ${
                inspectorTab === "adj_gods" ? "bg-black/20" : "surface-card"
              }`}
            >
              {activeAdjGods.stars.length}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: Dual-Star Chemistry + XuanWei Canons + XingXingFu Aura + Major Stars + Benefic/Malefic */}
      {inspectorTab === "stars" && (
        <div className="space-y-3">
          {/* Dual-Star Chemistry Card (when 2 major stars share this palace) */}
          {palaceDualHits.length > 0 && (
            <div className="space-y-2">
              {palaceDualHits.map((hit) => (
                <div
                  key={`${hit.palaceIdx}-${hit.canon.ruleId}`}
                  className="rounded-lg p-3 surface-elevated border border-[var(--accent-gold)]/45 space-y-1.5 text-[13px] leading-[1.75]"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <strong className="font-serif-editorial text-sm tone-gold">
                      雙星同宮：{hit.canon.pairKey}
                    </strong>
                    <span className="tag-slip pill-gold font-medium text-[11.5px]">
                      {hit.canon.patternName}
                    </span>
                  </div>
                  <p className="text-[var(--text-main)]/92">{hit.canon.chemistry}</p>
                  <p className="text-[12.5px] text-[var(--text-secondary)]">
                    <strong className="tone-jade">落地建議：</strong>
                    {hit.canon.modernGuidance}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* XuanWei / TaiWei Special Rule Hits */}
          {activeSynthesis.xuanWeiHits && activeSynthesis.xuanWeiHits.length > 0 && (
            <div className="space-y-2">
              {activeSynthesis.xuanWeiHits.slice(0, 3).map((hit) => {
                const pillTone =
                  hit.entry.tone === "jade"
                    ? "pill-jade"
                    : hit.entry.tone === "cinnabar"
                    ? "pill-cinnabar"
                    : hit.entry.tone === "indigo"
                    ? "pill-indigo"
                    : "pill-gold";
                return (
                  <div
                    key={`${hit.entry.ruleId}-${hit.palaceIndex}`}
                    className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] space-y-1 text-[12.5px] leading-[1.7]"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-medium text-[var(--text-main)]">
                        古法斷訣：{hit.entry.title}
                      </span>
                      <span className={`tag-slip text-[11.5px] font-medium ${pillTone}`}>
                        {hit.entry.sourceBook}
                      </span>
                    </div>
                    <p className="text-[var(--text-secondary)]">{hit.plainReading}</p>
                    <p className="text-[12px] tone-jade">{hit.entry.modernAction}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* XingXingFu Temperament & Presence Profile */}
          {xingXingFuBrief && (
            <details
              open={isAuraDefaultOpen}
              className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] text-[12.5px] leading-[1.72]"
            >
              <summary className="cursor-pointer select-none font-medium text-[var(--text-main)] py-0.5 flex items-center justify-between gap-2">
                <span>
                  《形性賦》氣質與心性（{xingXingFuBrief.starNames.join("・")}
                  {xingXingFuBrief.isBorrowed ? "借星" : ""}）
                </span>
                <span className="text-[11.5px] text-[var(--text-muted)]">展開／收合</span>
              </summary>
              <div className="pt-2 mt-2 border-t border-[var(--border-subtle)]/60 space-y-1.5">
                <p className="font-serif-editorial text-[var(--text-muted)]">
                  原典：「{xingXingFuBrief.verseLine}」
                </p>
                <p className="text-[var(--text-main)]/92">
                  <strong className="tone-gold">外在氣場：</strong>
                  {xingXingFuBrief.auraSummary}
                </p>
                <p className="text-[var(--text-main)]/92">
                  <strong className="tone-indigo">內在思維：</strong>
                  {xingXingFuBrief.mindsetSummary}
                </p>
                <p className="text-[var(--text-secondary)]">
                  <strong className="tone-jade">職場優勢：</strong>
                  {xingXingFuBrief.socialEdge}
                </p>
              </div>
            </details>
          )}

          {/* Major Stars Detailed Cards */}
          {activePalace.majorStars.length > 0 && (
            <div className="space-y-2">
              {activePalace.majorStars.map((st) => {
                const starClassic = ZIWEI_STARS_DB[st.name];
                const baseReading =
                  getPureStarInPalaceReading(st.name, activePalace.name) ||
                  starClassic?.mingTrait ||
                  ZIWEI_STAR_PLAIN[st.name] ||
                  "核心主星能量進駐，主導本宮特質。";
                const grounded = composePalaceStarGroundedReading({
                  starName: st.name,
                  palaceName: normalizePalaceKey(activePalace.name),
                  baseReading,
                  brightness: st.brightness,
                  borrowed: st.borrowed,
                  borrowedFrom: activePalace.borrowedFrom,
                  mutagen: st.mutagen,
                });
                const brightInfo = explainBrightnessPlain(st.brightness);
                const brightCls =
                  brightInfo?.tone === "jade"
                    ? "pill-jade"
                    : brightInfo?.tone === "cinnabar"
                    ? "pill-cinnabar"
                    : "pill-gold";
                return (
                  <div
                    key={st.name}
                    className="text-[13px] leading-[1.78] text-[var(--text-main)]/92 surface-elevated rounded-lg px-3.5 py-3 space-y-2 border border-[var(--border-subtle)]/75"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <strong className="font-serif-editorial text-sm tone-cinnabar">
                          {st.name}
                          {st.brightness ? `（${st.brightness}）` : ""}
                          {st.borrowed ? "・借星" : ""}
                        </strong>
                        {brightInfo && (
                          <span
                            className={`tag-slip font-medium text-[11.5px] ${brightCls}`}
                            title={brightInfo.plain}
                          >
                            {brightInfo.short}
                          </span>
                        )}
                        {st.mutagen && (
                          <span
                            className={`tag-slip font-medium text-[11.5px] ${
                              SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                            }`}
                          >
                            生年化{st.mutagen}
                          </span>
                        )}
                      </div>
                      {starClassic && (
                        <span className="text-[11.5px] text-[var(--text-muted)]">
                          {starClassic.huaQi.split("（")[0]}
                        </span>
                      )}
                    </div>

                    <p className="text-[var(--text-main)]/95">{grounded.reading}</p>

                    {grounded.modulationNote && (
                      <p className="text-[12.5px] text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)]/55">
                        <strong className="tone-indigo">亮度校準：</strong>
                        {grounded.modulationNote}
                      </p>
                    )}

                    {st.mutagen && starClassic && (
                      <div className="text-[12.5px] tone-indigo pt-1.5 border-t border-[var(--border-subtle)]/60 leading-[1.72]">
                        <strong>生年四化提醒：</strong>
                        {starClassic.siHuaNote}
                      </div>
                    )}

                    {grounded.classicalVerse && (
                      <details className="pt-1 border-t border-[var(--border-subtle)]/50">
                        <summary className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer select-none py-1">
                          查看古書原典（{grounded.classicalSource}）
                        </summary>
                        <p className="text-[12.5px] leading-[1.75] text-[var(--text-muted)] font-serif-editorial pt-1">
                          「{grounded.classicalVerse}」
                        </p>
                      </details>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Benefics & Malefics Split Clearly */}
          <div className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-medium tone-gold">本宮輔助星曜（助力 vs 磨練）</span>
              <span className="text-[var(--text-muted)] tabular-nums">
                吉輔 {activeSynthesis.nativeBenefics.length} · 六煞 {activeSynthesis.nativeMalefics.length}
              </span>
            </div>

            {activeSynthesis.nativeBenefics.length === 0 &&
            activeSynthesis.nativeMalefics.length === 0 ? (
              <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed">
                本宮沒有落入六吉輔或六煞星，星情純粹由主星與三方四正會照主導。
              </p>
            ) : (
              <div className="space-y-2">
                {activeSynthesis.nativeBenefics.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[11.5px] font-medium tone-jade">
                      助力吉輔（{activeSynthesis.nativeBenefics.length}）
                    </div>
                    {activeSynthesis.nativeBenefics.map((b) => (
                      <div
                        key={b.name}
                        className="rounded-lg px-2.5 py-2 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/22 text-[13px] leading-[1.72]"
                      >
                        <strong className="tone-jade">
                          {b.name}
                          {b.brightness ? `(${b.brightness})` : ""}
                          {b.mutagen ? `・生年化${b.mutagen}` : ""}：
                        </strong>
                        <span className="text-[var(--text-main)]/92">
                          {describeAuxStarInPalace(b.name, activePalace.name, b.brightness) ||
                            b.plainNote}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {activeSynthesis.nativeMalefics.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-[11.5px] font-semibold tone-cinnabar">
                      磨練六煞（{activeSynthesis.nativeMalefics.length}）
                    </div>
                    {activeSynthesis.nativeMalefics.map((m) => (
                      <div
                        key={m.name}
                        className="rounded-lg px-2.5 py-2 bg-[var(--accent-cinnabar)]/7 border border-[var(--accent-cinnabar)]/20 text-[13px] leading-[1.72]"
                      >
                        <strong className="tone-cinnabar">
                          {m.name}
                          {m.brightness ? `(${m.brightness})` : ""}：
                        </strong>
                        <span className="text-[var(--text-main)]/92">
                          {describeAuxStarInPalace(m.name, activePalace.name, m.brightness) ||
                            m.plainNote}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Direct Risk Briefing + 3-Layer Overlay / Self-Hua + Full Flying-Star Cards */}
      {inspectorTab === "risk_flying" && (
        <div className="space-y-3">
          {/* Direct Risk Briefing */}
          {activeDirectRisk.items.length > 0 && (
            <div className="rounded-lg p-3.5 bg-[var(--accent-cinnabar)]/[0.03] border border-[var(--accent-cinnabar)]/25 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <strong className="tone-cinnabar flex items-center gap-1.5 text-xs">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  特別注意與避雷直斷
                </strong>
                <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-cinnabar font-medium">
                  {activeDirectRisk.items.length} 項提醒
                </span>
              </div>
              <p className="text-[13px] leading-[1.75] text-[var(--text-main)]/85">
                {activeDirectRisk.opening}
              </p>
              <div className="space-y-2">
                {activeDirectRisk.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-semibold text-[12.5px] text-[var(--text-main)]">
                        {item.title}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[11.5px] px-1.5 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] font-semibold">
                          {item.badge}
                        </span>
                        <span
                          className={`text-[11.5px] px-1.5 py-0.5 rounded-full font-semibold ${
                            item.severity === "高警戒" ? "pill-cinnabar" : "pill-gold"
                          }`}
                        >
                          {item.severity}
                        </span>
                      </div>
                    </div>
                    <p className="text-[13px] leading-[1.75] text-[var(--text-main)]/90">
                      <strong className="tone-cinnabar">容易踩的坑：</strong>
                      {item.whatGoesWrong}
                    </p>
                    <p className="text-[13px] leading-[1.75] text-[var(--text-main)]/90 pt-1 border-t border-[var(--border-subtle)]/60">
                      <strong className="tone-jade">具體避雷法：</strong>
                      {item.howToAvoid}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3-Layer SiHua Overlay & Palace Self-Hua */}
          <div className="surface-elevated rounded-lg p-3 border border-[var(--border-subtle)] space-y-2 text-xs">
            <div className="space-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="font-semibold text-[var(--text-main)] flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5 tone-gold shrink-0" />
                  本宮飛星自化 × 三代疊宮交會
                </span>
                {palaceOverlay && (
                  <span
                    className={`text-[11.5px] px-2 py-0.5 rounded font-semibold ${
                      palaceOverlay.severity === "高壓疊忌"
                        ? "pill-cinnabar"
                        : palaceOverlay.severity === "祿忌交戰"
                        ? "pill-ochre"
                        : palaceOverlay.severity === "雙祿共振"
                        ? "pill-jade"
                        : "pill-gold"
                    }`}
                  >
                    {palaceOverlay.severity}
                  </span>
                )}
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                白話圖例：離心自化＝能量往外散、宜主動定規則留住成果；向心自化＝外在環境推你一把、宜順勢承接。
              </p>
            </div>

            {!palaceOverlay && palaceSelfHuas.length === 0 ? (
              <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed">
                本宮今年未觸發三代疊宮交會，亦無離心／向心自化波動，整體氣機穩定。
              </p>
            ) : (
              <div className="space-y-2">
                {palaceOverlay && (
                  <div className="rounded-lg p-2.5 surface-card border border-[var(--border-subtle)] space-y-1">
                    <div className="text-[11.5px] font-medium text-[var(--text-muted)]">
                      疊加組合：{palaceOverlay.layers.join(" × ")}
                    </div>
                    <p className="text-[13px] leading-[1.75] text-[var(--text-main)]/90">
                      {palaceOverlay.reading}
                    </p>
                  </div>
                )}
                {palaceSelfHuas.map((sh, i) => (
                  <div
                    key={`${sh.direction}-${sh.star}-${sh.mutagen}-${i}`}
                    className="rounded-lg p-2.5 surface-card border border-[var(--border-subtle)] text-[13px] leading-[1.75] text-[var(--text-secondary)]"
                  >
                    <span
                      className={`inline-block mr-1.5 text-[11.5px] px-1.5 py-0.2 rounded font-semibold ${
                        sh.mutagen === "忌"
                          ? "pill-cinnabar"
                          : sh.mutagen === "祿"
                          ? "pill-jade"
                          : sh.mutagen === "權"
                          ? "pill-gold"
                          : "pill-indigo"
                      }`}
                    >
                      {sh.star} {sh.direction}
                      {sh.mutagen}
                    </span>
                    {sh.reading}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Full Palace-Stem Flying SiHua (NO truncate, >=44px clickable) */}
          {activePalaceFly && (
            <div className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <strong className="text-xs tone-cinnabar inline-flex items-center gap-1 flex-wrap">
                  <span>
                    {shortPalaceLabel(activePalace.name)}干【{activePalace.heavenlyStem}】
                  </span>
                  <TermExplain term="飛星四化" className="font-bold tone-cinnabar" />
                  <span className="font-normal text-[var(--text-muted)]">
                    （{activePalaceFly.formula}）
                  </span>
                </strong>
                <span className="text-[11.5px] text-[var(--text-muted)]">{schoolBadge}</span>
              </div>
              <p className="text-[12.5px] leading-[1.68] text-[var(--text-secondary)]">
                {activePalaceFly.summary}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {activePalaceFly.traces.map((tr) => {
                  const badgeCls =
                    tr.sihua === "化祿"
                      ? "pill-jade"
                      : tr.sihua === "化權"
                      ? "pill-gold"
                      : tr.sihua === "化科"
                      ? "pill-indigo"
                      : "pill-cinnabar";
                  return (
                    <button
                      key={`pal-${tr.sihua}-${tr.star}`}
                      type="button"
                      onClick={() => {
                        const target = ziwei.palaces.find((p) => p.name === tr.targetPalace);
                        if (target) onSelectPalace(target.index);
                      }}
                      className="min-h-[44px] w-full rounded-lg px-3 py-2.5 surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left cursor-pointer touch-manipulation transition-all active:scale-[0.99] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className={`tag-slip ${badgeCls} text-[11.5px] font-semibold`}>
                          {tr.sihua}・{tr.star}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[var(--text-main)]">
                          飛入【{tr.targetPalaceShort}】
                          {tr.isSelfTransform
                            ? "（本宮自化）"
                            : tr.clashPalace
                            ? `・沖${tr.clashPalace}`
                            : ""}{" "}
                          ▸
                        </span>
                      </div>
                      <p className="text-[12.5px] leading-[1.68] text-[var(--text-secondary)]">
                        {tr.actionTip || tr.classicalCue}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Liang Ruo-Yu 2-Hop Flying-Star Chains (祿轉忌歸藏 / 忌轉忌連鎖) + Hidden Partner Link */}
          {(palaceTwoHop || palaceHiddenPartner) && (
            <div className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-medium text-[var(--text-main)]">
                  進階追星：祿轉忌歸藏 × 忌轉忌連鎖
                </span>
                <span className="text-[11.5px] text-[var(--text-muted)]">{schoolBadge}</span>
              </div>

              {palaceTwoHop?.luToJi && (
                <div className="rounded-lg p-2.5 surface-card border border-[var(--accent-jade)]/30 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="tag-slip pill-jade text-[11.5px] font-medium">祿轉忌</span>
                    <span className="font-mono text-[11.5px] text-[var(--text-main)]">
                      {palaceTwoHop.palaceName}
                      {palaceTwoHop.luToJi.steps.map((st, idx) => (
                        <button
                          key={`lu2ji-${idx}-${st.toPalaceIndex}`}
                          type="button"
                          onClick={() => onSelectPalace(st.toPalaceIndex)}
                          className="min-h-[40px] ml-1 px-2 py-0.5 rounded bg-[var(--accent-jade)]/10 hover:bg-[var(--accent-jade)]/20 cursor-pointer touch-manipulation text-[var(--text-main)]"
                        >
                          → {st.toPalaceName}({st.star}
                          {st.mutagen})
                        </button>
                      ))}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                    {palaceTwoHop.luToJi.summary}
                  </p>
                </div>
              )}

              {palaceTwoHop?.jiToJi && (
                <div className="rounded-lg p-2.5 surface-card border border-[var(--accent-cinnabar)]/25 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="tag-slip pill-cinnabar text-[11.5px] font-medium">忌轉忌</span>
                    <span className="font-mono text-[11.5px] text-[var(--text-main)]">
                      {palaceTwoHop.palaceName}
                      {palaceTwoHop.jiToJi.steps.map((st, idx) => (
                        <button
                          key={`ji2ji-${idx}-${st.toPalaceIndex}`}
                          type="button"
                          onClick={() => onSelectPalace(st.toPalaceIndex)}
                          className="min-h-[40px] ml-1 px-2 py-0.5 rounded bg-[var(--accent-cinnabar)]/10 hover:bg-[var(--accent-cinnabar)]/20 cursor-pointer touch-manipulation text-[var(--text-main)]"
                        >
                          → {st.toPalaceName}({st.star}
                          {st.mutagen})
                        </button>
                      ))}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                    {palaceTwoHop.jiToJi.summary}
                  </p>
                </div>
              )}

              {palaceHiddenPartner && (
                <button
                  type="button"
                  onClick={() => onSelectPalace(palaceHiddenPartner.partnerIndex)}
                  className="min-h-[44px] w-full text-left rounded-lg p-2.5 surface-card border border-dashed border-[var(--border-strong)] hover:border-[var(--accent-gold)] cursor-pointer touch-manipulation space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-medium text-[var(--text-main)]">
                      六合暗合：{palaceHiddenPartner.palaceBranch}
                      {palaceHiddenPartner.partnerBranch}合 → {palaceHiddenPartner.partnerName} ▸
                    </span>
                    <span className="tag-slip pill-gold text-[11.5px] font-medium">
                      {palaceHiddenPartner.relationTag}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-[1.68] text-[var(--text-secondary)]">
                    {palaceHiddenPartner.note}
                  </p>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Adjective Stars & 4-Group 12-Gods */}
      {inspectorTab === "adj_gods" && (
        <div className="space-y-3 text-xs">
          {activeAdjGods.stars.length > 0 ? (
            <div className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs text-[var(--text-main)] font-semibold">
                  本宮雜曜（{activeAdjGods.stars.length} 顆・點任一星看專屬解讀）
                </span>
                {activeAdjGods.stars.length > 1 && (
                  <button
                    type="button"
                    onClick={onToggleShowAllAdjectives}
                    className="min-h-[40px] px-2.5 text-xs tone-indigo font-semibold hover:underline cursor-pointer touch-manipulation"
                  >
                    {showAllAdjectives ? "收合全部 ▴" : "展開全部詳解 ▾"}
                  </button>
                )}
              </div>

              <p className="text-[13px] leading-[1.75] text-[var(--text-secondary)] surface-card rounded-lg px-3 py-2 border border-[var(--border-subtle)]/60">
                {activeAdjGods.richNarrative}
              </p>

              {activeAdjGods.matchedCombos.length > 0 && (
                <div className="space-y-1.5">
                  {activeAdjGods.matchedCombos.map((cb) => (
                    <div
                      key={cb.id}
                      className="rounded-lg px-3 py-2 surface-card border-l-2 border-[var(--accent-gold)] text-[13px] leading-[1.75]"
                    >
                      <strong className={getAdjectiveToneTextClass(cb.tone)}>
                        雜曜聯動・{cb.name}：
                      </strong>
                      <span className="text-[var(--text-main)]/92">{cb.summary}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {activeAdjGods.stars.map(({ entry }) => {
                  const isPicked = inspectedAdjStar === entry.name;
                  return (
                    <button
                      key={entry.name}
                      type="button"
                      onClick={() => onInspectAdjStar(isPicked ? null : entry.name)}
                      className={`min-h-[40px] text-xs px-3 py-1.5 rounded-full font-semibold cursor-pointer touch-manipulation transition-all border inline-flex items-center gap-1 ${
                        isPicked
                          ? "btn-imperial border-transparent"
                          : `surface-card border-[var(--border-subtle)] hover:border-[var(--accent-gold)] ${getAdjectiveToneTextClass(entry.tone)}`
                      }`}
                    >
                      <span>{entry.name}</span>
                      <span className="text-[11.5px] opacity-75">· {entry.shortTag}</span>
                    </button>
                  );
                })}
              </div>

              {activeAdjDetail && !showAllAdjectives && (
                <div className="rounded-lg px-3.5 py-3 surface-card border border-[var(--accent-gold)]/45 text-[13px] leading-[1.75] space-y-1.5 animate-scroll-reveal">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <strong className={getAdjectiveToneTextClass(activeAdjDetail.entry.tone)}>
                        {activeAdjDetail.entry.name}
                      </strong>
                      <span
                        className={`tag-slip font-semibold text-[11.5px] ${getAdjectivePillClass(activeAdjDetail.entry.tone)}`}
                      >
                        {activeAdjDetail.entry.category} · {activeAdjDetail.entry.shortTag}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectAdjStar(null)}
                      aria-label="收合雜曜解讀"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-muted)] cursor-pointer touch-manipulation transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[var(--text-main)]/95">
                    <strong>落入{activeAdjGods.palaceKey}解讀：</strong>
                    {activeAdjDetail.contextualReading}
                  </p>
                  <p className="text-[var(--text-muted)]">
                    <strong>古法原義：</strong>
                    {activeAdjDetail.entry.classicalEssence}
                  </p>
                  <p className="pt-1 border-t border-[var(--border-subtle)]/60 tone-jade">
                    <strong>實戰建議：</strong>
                    {activeAdjDetail.entry.actionTip}
                  </p>
                </div>
              )}

              {showAllAdjectives && (
                <div className="grid grid-cols-1 gap-2 pt-0.5">
                  {activeAdjGods.stars.map(({ entry, contextualReading }) => (
                    <div
                      key={entry.name}
                      className="text-[13px] surface-card rounded-lg px-3 py-2.5 border border-[var(--border-subtle)]/70 leading-[1.75] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <strong className={getAdjectiveToneTextClass(entry.tone)}>
                          {entry.name}（{entry.shortTag}）
                        </strong>
                        <span className="tag-slip text-[11.5px] text-[var(--text-muted)]">
                          {entry.category}
                        </span>
                      </div>
                      <p className="text-[var(--text-main)]/92">{contextualReading}</p>
                      <p className="pt-1 border-t border-[var(--border-subtle)]/50 tone-jade/95">
                        {entry.actionTip}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] text-[12.5px] text-[var(--text-muted)]">
              本宮沒有額外雜曜，重點看主星、吉輔與六煞。
            </div>
          )}

          {/* Four 12-Gods Energy Strip */}
          {(activeAdjGods.gods.changsheng ||
            activeAdjGods.gods.boshi ||
            activeAdjGods.gods.jiangqian ||
            activeAdjGods.gods.suiqian) && (
            <div className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] space-y-2">
              <span className="block text-xs font-semibold text-[var(--text-muted)]">
                本宮四組十二神煞氣機（長生 · 博士 · 將前 · 歲前）
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  activeAdjGods.gods.changsheng,
                  activeAdjGods.gods.boshi,
                  activeAdjGods.gods.jiangqian,
                  activeAdjGods.gods.suiqian,
                ]
                  .filter((g): g is NonNullable<typeof g> => Boolean(g))
                  .map((g) => (
                    <div
                      key={`${g.group}-${g.name}`}
                      className="surface-card rounded-lg px-3 py-2.5 border border-[var(--border-subtle)]/70 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-1.5 text-xs">
                        <span className="text-[var(--text-muted)] font-medium whitespace-nowrap">
                          {g.group.replace("十二神", "")}
                        </span>
                        <strong className={`${getAdjectiveToneTextClass(g.tone)} whitespace-nowrap`}>
                          {g.name} · {g.shortTag}
                        </strong>
                      </div>
                      <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                        {g.plainMeaning}
                      </p>
                      <p className="pt-1 border-t border-[var(--border-subtle)]/50 text-xs leading-[1.58] text-[var(--text-main)]/88">
                        <span className="font-semibold tone-jade">實戰：</span>
                        {g.actionTip}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
