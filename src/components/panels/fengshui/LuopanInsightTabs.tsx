"use client";

import React from "react";
import type { FengShuiAnnualPalace, FengShuiProfile } from "@/lib/types";
import type { TwentyFourMountainEntry } from "@/lib/data/fengShuiAndCyclesDB";
import type {
  DailyScheduleSummary,
  DailyShichenSlot,
  LiveQimenBoard,
  QimenPalaceLive,
} from "@/lib/engines/qimenLiveEngine";
import { lookupQimen81Pattern, type Qimen81PatternEntry } from "@/lib/data/qimen81PatternsDB";
import {
  evaluateAnnualMonthlyCombo,
  type DegreePrecisionReadout,
  type LuopanMasterVerdict,
  type MonthlyFlyingStarChart,
  type MonthlyFlyingStarPalace,
  type Period9MountainEntry,
  type SixRoomAdvice,
  type StarComboVerdict,
} from "@/lib/data/fengShuiXuanKongDB";
import type { GridMode, InsightTab } from "@/components/panels/fengshui/luopanGeometry";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { splitQimen81PatternView } from "@/lib/engines/classicalProseComposer";
import {
  CalendarClock,
  CheckCircle2,
  Clock,
  Compass,
  Grid3X3,
  Home,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

export interface LuopanInsightTabsProps {
  insightTab: InsightTab;
  onInsightTabChange: (tab: InsightTab) => void;
  gridMode: GridMode;
  onGridModeChange: (mode: GridMode) => void;
  fengShui: FengShuiProfile;
  facingMountain: TwentyFourMountainEntry;
  plainVerdict: LuopanMasterVerdict;
  activePalace: FengShuiAnnualPalace;
  activeMonthlyPalace: MonthlyFlyingStarPalace;
  monthlyChart: MonthlyFlyingStarChart;
  activeStarCombo: StarComboVerdict;
  period9Mountain: Period9MountainEntry;
  degreePrecision: DegreePrecisionReadout;
  activeQimenPalace: QimenPalaceLive;
  activeQimenPattern81: Qimen81PatternEntry | null;
  liveQimen: LiveQimenBoard;
  dailySchedule: DailyScheduleSummary;
  activeSlot: DailyShichenSlot;
  activeShichenIdx: number;
  isLiveNow: boolean;
  top3Shichen: DailyShichenSlot[];
  sixRoomGuide: SixRoomAdvice[];
  onSelectShichen: (idx: number) => void;
  onResetToLiveNow: () => void;
  onAimAtDirection: (dir: FengShuiAnnualPalace["direction"], toastMsg?: string) => void;
  homeExtra?: React.ReactNode;
}

export function LuopanInsightTabs({
  insightTab,
  onInsightTabChange,
  gridMode,
  onGridModeChange,
  fengShui,
  facingMountain,
  plainVerdict,
  activePalace,
  activeMonthlyPalace,
  monthlyChart,
  activeStarCombo,
  period9Mountain,
  degreePrecision,
  activeQimenPalace,
  activeQimenPattern81,
  liveQimen,
  dailySchedule,
  activeSlot,
  activeShichenIdx,
  isLiveNow,
  top3Shichen,
  sixRoomGuide,
  onSelectShichen,
  onResetToLiveNow,
  onAimAtDirection,
  homeExtra,
}: LuopanInsightTabsProps) {
  const spatialScore = plainVerdict.spatialScore;
  const qimenScore = plainVerdict.qimenScore;

  return (
    <div className="xl:col-span-7 space-y-4">
      {/* 4-Tab Insight Navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)]">
        <button
          type="button"
          onClick={() => onInsightTabChange("detail")}
          className={`min-h-[44px] rounded-lg font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
            insightTab === "detail" ? "btn-imperial " : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">此刻</span>
        </button>
        <button
          type="button"
          onClick={() => onInsightTabChange("schedule")}
          className={`min-h-[44px] rounded-lg font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
            insightTab === "schedule" ? "btn-imperial " : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <CalendarClock className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">今天</span>
        </button>
        <button
          type="button"
          onClick={() => onInsightTabChange("rooms")}
          className={`min-h-[44px] rounded-lg font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
            insightTab === "rooms" ? "btn-imperial " : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Home className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">我家</span>
        </button>
        <button
          type="button"
          onClick={() => onInsightTabChange("grid")}
          className={`min-h-[44px] rounded-lg font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
            insightTab === "grid" ? "btn-imperial " : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">全盤</span>
        </button>
      </div>

      {/* INSIGHT TAB 1: Plain-Language Practical Verdict + Structured Dual-Layer Breakdown */}
      {insightTab === "detail" && (<>
          <p className="text-xs text-[var(--text-muted)]">此刻這一層：這個方位為什麼順或留意，依據流年、流月與即時奇門。</p>
        <div className="space-y-4 animate-tab-enter">
          {/* Hero Card: Executive Plain-Language Verdict (Reconciles Space vs Time cleanly!) */}
          <div
            className={`rounded-2xl p-4 sm:p-5 border space-y-3.5 ${
              plainVerdict.tone === "cinnabar"
                ? "bg-[var(--accent-cinnabar)]/6 border-[var(--accent-cinnabar)]/35"
                : plainVerdict.tone === "jade"
                ? "bg-[var(--accent-jade)]/6 border-[var(--accent-jade)]/35"
                : "surface-elevated border-[var(--border-strong)]/60"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="space-y-1">
                <h4
                  className={`font-serif-editorial font-bold text-base sm:text-lg ${
                    plainVerdict.tone === "cinnabar"
                      ? "tone-cinnabar"
                      : plainVerdict.tone === "jade"
                      ? "tone-jade"
                      : "tone-gold"
                  }`}
                >
                  {plainVerdict.headline}
                </h4>
              </div>

              {/* Dual readout inline: long-term space vs immediate qimen hour */}
              <div className="flex items-baseline gap-3 shrink-0 text-xs text-[var(--text-muted)]">
                <span>長期空間 <strong className={`font-mono text-sm ${spatialScore >= 72 ? "tone-jade" : spatialScore <= 52 ? "tone-cinnabar" : "tone-gold"}`}>{spatialScore >= 72 ? "順" : spatialScore <= 52 ? "留意" : "平"}</strong></span>
                <span>此刻奇門 <strong className={`font-mono text-sm ${qimenScore >= 72 ? "tone-jade" : qimenScore <= 52 ? "tone-cinnabar" : "tone-gold"}`}>{qimenScore >= 72 ? "順" : qimenScore <= 52 ? "先收" : "平"}</strong></span>
              </div>
            </div>

            <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-main)]/94">
              {plainVerdict.explanation}
            </p>

            {/* 3-Column Practical Action Strip: 宜做 / 先避開 / 簡易佈置 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs border-t border-[var(--border-subtle)] pt-3">
              <div className="space-y-1">
                <div className="text-xs font-semibold tone-jade flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  這方位適合做什麼
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                  {plainVerdict.bestFor}
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold tone-cinnabar flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                  留意與避坑提醒
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                  {plainVerdict.avoidAction}
                </p>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold tone-gold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  簡單開運／化煞佈置
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                  {plainVerdict.decorTip}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 2: Clean 2-Column Spatial Breakdown (流年流月雙星 × 九運24山分金) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 text-xs border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-center justify-between gap-2">
                <strong className="tone-gold text-[12px]">
                  流年 {activePalace.starNumber} 星 × {monthlyChart.solarMonthLabel.slice(0, 2)} {activeMonthlyPalace.starNum} 星
                </strong>
                <span
                  className={`tag-slip ${
                    activeStarCombo.tier === "大吉疊旺"
                      ? "pill-jade"
                      : activeStarCombo.tier === "煞疊須化"
                      ? "pill-cinnabar"
                      : "pill-gold"
                  }`}
                >
                  {activeStarCombo.tier}
                </span>
              </div>
              <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">{activeStarCombo.title}</div>
              <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                {activeStarCombo.plainAdvice}
              </p>
              <p className="text-xs text-[var(--text-muted)] italic border-t border-[var(--border-subtle)]/60 pt-1.5">
                {activeStarCombo.classicalHint}
              </p>
            </div>

            <div className="space-y-2 text-xs border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-center justify-between gap-2">
                <strong className="tone-cinnabar text-[12px]">
                  下元九運・{facingMountain.name}山
                </strong>
                <span
                  className={`tag-slip ${
                    degreePrecision.tone === "jade"
                      ? "pill-jade"
                      : degreePrecision.tone === "cinnabar"
                      ? "pill-cinnabar"
                      : "pill-gold"
                  }`}
                >
                  {degreePrecision.status} ({degreePrecision.offsetFromCenter > 0 ? `+${degreePrecision.offsetFromCenter}` : degreePrecision.offsetFromCenter}°)
                </span>
              </div>
              <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">{period9Mountain.period9Pattern}</div>
              <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                {period9Mountain.spatialFocus}
              </p>
            </div>
          </div>

          {/* Layer 3: Compact Qimen Now + Personal Kua Match */}
          <div className="space-y-2.5 text-xs border-t border-[var(--border-subtle)] pt-3">
            <strong className="tone-indigo text-[12px]">
              即時奇門（{activeSlot.label}・{activeQimenPalace.door}／{activeQimenPalace.deity}／{activeQimenPalace.star}・天盤{activeQimenPalace.heavenStem}／地盤{activeQimenPalace.earthStem}）
            </strong>
            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
              {activeQimenPalace.plainAction}
              {activeQimenPattern81 && (
                <span className="text-[var(--text-muted)]"> 剋應【{activeQimenPattern81.patternName}】，詳見九宮全盤。</span>
              )}
            </p>

            <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[length:var(--type-meta)]">
              <span className="text-[var(--text-muted)]">
                本命 <strong className="tone-cinnabar">{fengShui.kuaName}</strong> 對應：
                <span className="text-[var(--text-main)] font-medium">{activePalace.personalNote}</span>
              </span>
              <div className="flex items-center gap-1 flex-wrap shrink-0">
                <span className="text-xs text-[var(--text-muted)]">本命吉方：</span>
                {fengShui.bestDirections.map((bd) => (
                  <button
                    key={bd.direction}
                    type="button"
                    onClick={() => onAimAtDirection(bd.direction as FengShuiAnnualPalace["direction"])}
                    className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer transition-all text-xs ${
                      facingMountain.dir === bd.direction ? "btn-imperial" : "pill-gold hover:opacity-90"
                    }`}
                  >
                    {bd.direction}·{bd.label.slice(0, 2)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        </>)}

      {/* INSIGHT TAB 2: 陽宅六域即時佈局指南 */}
      {insightTab === "rooms" && (
        <div className="space-y-3 animate-tab-enter">
          <p className="text-xs text-[var(--text-muted)]">我家這一層：六域佈局、玄空八宅、陽宅卦與家居方位，住處相關都在這裡。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {sixRoomGuide.map((room) => {
              const isAimed = facingMountain.dir === room.recommendedDir;
              const statusTone =
                room.status === "優先催旺"
                  ? "pill-jade"
                  : room.status === "重點避煞"
                  ? "pill-cinnabar"
                  : "pill-gold";
              return (
                <div
                  key={room.id}
                  className={`rounded-xl p-3.5 border space-y-2 transition-all ${
                    isAimed
                      ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20"
                      : "surface-elevated border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] whitespace-nowrap">
                        {room.roomName}
                      </span>
                      <span className={`tag-slip whitespace-nowrap shrink-0 ${statusTone}`}>{room.status}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onAimAtDirection(room.recommendedDir, `羅盤已轉向【${room.roomName}】建議方：${room.recommendedDir}`)
                      }
                      className={`px-2.5 py-0.5 rounded-md text-xs font-semibold cursor-pointer transition-all whitespace-nowrap shrink-0 ${
                        isAimed ? "btn-imperial" : "pill-indigo hover:opacity-90"
                      }`}
                    >
                      對準{room.recommendedDir}
                    </button>
                  </div>

                  <div className="text-xs font-semibold tone-gold">{room.verdict}</div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">{room.actionSteps}</p>
                  <div className="text-xs text-[var(--text-muted)] pt-1.5 border-t border-[var(--border-subtle)]/70 flex items-center justify-between gap-2 flex-wrap">
                    <span>材質：{room.materialPalette}</span>
                    <span className="tone-cinnabar font-semibold shrink-0">避：{room.avoidDir}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {insightTab === "rooms" && homeExtra}
      {/* INSIGHT TAB 3: Daily 12-Shichen Schedule with Top-3 Golden Hours Strip */}
      {insightTab === "schedule" && (
        <div className="space-y-3 animate-tab-enter">
          <div className="flex items-center justify-between gap-2 flex-wrap text-xs">
            <div className="text-[var(--text-muted)]">
              {dailySchedule.dateStr} · {dailySchedule.lunarStr} · {dailySchedule.dayGanZhi}日（{dailySchedule.jianChu}）
            </div>
            {!isLiveNow && (
              <button
                type="button"
                onClick={onResetToLiveNow}
                className="px-2.5 py-1 rounded-lg pill-cinnabar text-[length:var(--type-meta)] font-semibold cursor-pointer flex items-center gap-1"
              >
                <Clock className="w-3 h-3" />
                回到當下
              </button>
            )}
          </div>

          {/* Active Shichen Advice */}
          <div className="text-xs space-y-1 border-t border-[var(--border-subtle)] pt-3">
            <div className="flex items-center justify-between gap-2">
              <strong className="tone-cinnabar">
                {activeSlot.label} {activeSlot.range} · {activeSlot.hourGanZhi}時
              </strong>
              <span className="pill-jade px-2 py-0.5 rounded-full text-xs font-semibold">
                {activeSlot.score >= 68 ? "吉時" : activeSlot.score <= 52 ? "宜守" : "平"} · {activeSlot.yellowBlackGod}
              </span>
            </div>
            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">{activeSlot.plainTip}</p>
          </div>

          {/* Full 12-Shichen Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {dailySchedule.slots.map((slot) => {
              const isSelected = activeShichenIdx === slot.index;
              return (
                <button
                  key={slot.index}
                  type="button"
                  onClick={() => onSelectShichen(slot.index)}
                  className={`text-left rounded-xl p-2.5 border transition-all cursor-pointer active:scale-[0.97] space-y-0.5 ${
                    isSelected
                      ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20"
                      : slot.isCurrent
                      ? "surface-card border-[var(--accent-jade)]/60"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-serif-editorial font-semibold text-xs flex items-center gap-1">
                      {slot.isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)]" />}
                      {slot.label}
                      {top3Shichen.some((t) => t.index === slot.index) && (
                        <span className="text-[length:var(--type-meta)] font-semibold tone-jade">吉時</span>
                      )}
                    </span>
                    <span
                      className={`text-xs font-mono font-semibold px-1.5 rounded ${
                        slot.score >= 82 ? "pill-jade" : slot.score >= 68 ? "pill-gold" : "text-[var(--text-muted)]"
                      }`}
                    >
                      {slot.score >= 68 ? "吉" : slot.score <= 52 ? "守" : "平"}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">{slot.range}</div>
                  <div className="text-xs font-semibold tone-cinnabar flex items-center justify-between">
                    <span>{slot.bestDoor}·{slot.bestDirection}</span>
                    <span className={`text-xs font-normal ${slot.isYellowRoad ? "tone-jade" : "text-[var(--text-muted)]"}`}>
                      {slot.yellowBlackGod}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* INSIGHT TAB 4: Synchronized 3x3 Qimen ⇄ Lo Shu Grid */}
      {insightTab === "grid" && (
        <div className="space-y-3 animate-tab-enter">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="inline-flex p-0.5 rounded-lg surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)]">
              <button
                type="button"
                onClick={() => onGridModeChange("qimen")}
                className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                  gridMode === "qimen" ? "btn-imperial" : "text-[var(--text-muted)]"
                }`}
              >
                即時奇門九宮
              </button>
              <button
                type="button"
                onClick={() => onGridModeChange("loshu")}
                className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                  gridMode === "loshu" ? "btn-imperial" : "text-[var(--text-muted)]"
                }`}
              >
                {fengShui.targetYear} 流年飛星
              </button>
              <button
                type="button"
                onClick={() => onGridModeChange("monthly")}
                className={`px-2.5 py-1 rounded-md font-bold cursor-pointer ${
                  gridMode === "monthly" ? "btn-imperial" : "text-[var(--text-muted)]"
                }`}
              >
                {monthlyChart.solarMonthLabel.slice(0, 2)} 雙星交會
              </button>
            </div>
          </div>

          {gridMode === "qimen" ? (
            <div className="space-y-3">
              <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                主客：{liveQimen.hostGuestRelation.relationLabel}，{liveQimen.hostGuestRelation.verdict}（○空亡先緩 · 馬驛馬利動）
              </p>
              <div className="grid grid-cols-3 gap-2">
                {liveQimen.palaces.map((qp) => {
                  const isSelected = facingMountain.dir === qp.direction;
                  const pat81 = lookupQimen81Pattern(qp.heavenStem, qp.earthStem);
                  const badgeClass =
                    qp.rating === "大吉奇門"
                      ? "pill-jade"
                      : qp.rating === "吉門利方"
                      ? "pill-gold"
                      : qp.rating === "凶門宜守"
                      ? "pill-cinnabar"
                      : "pill-indigo";
                  return (
                    <button
                      key={qp.palaceNum}
                      type="button"
                      onClick={() => onAimAtDirection(qp.direction, `已對準奇門 ${qp.direction}・${qp.door}`)}
                      className={`text-left rounded-xl p-2.5 transition-all cursor-pointer border active:scale-[0.97] space-y-1 ${
                        isSelected
                          ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20"
                          : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                        <span className="font-bold tone-indigo">{qp.deity}</span>
                        <span className="text-[var(--text-muted)]">
                          {qp.palaceName} {qp.direction}
                          {qp.isHorse ? " 馬" : ""}
                          {qp.isVoid ? "○" : ""}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif-editorial font-semibold text-xs sm:text-sm tone-cinnabar">
                          {qp.door}
                        </span>
                        <span className="font-mono text-[length:var(--type-meta)] font-semibold">
                          {qp.heavenStem}/{qp.earthStem}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11.5px] text-[var(--text-muted)] truncate">{qp.star}</span>
                        <span className={`text-xs px-1.5 rounded-full font-semibold shrink-0 ${badgeClass}`}>
                          {qp.isZhiShi ? "值使" : qp.rating.slice(0, 2)}
                        </span>
                      </div>
                      {pat81 && (
                        <div
                          className={`text-xs font-semibold truncate pt-0.5 border-t border-[var(--border-subtle)]/60 ${
                            pat81.tier === "大吉格"
                              ? "tone-jade"
                              : pat81.tier === "中吉格"
                              ? "tone-gold"
                              : pat81.tier === "凶格警戒"
                              ? "tone-cinnabar"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {pat81.patternName.split("・")[0]}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {(() => {
                const activeQp =
                  liveQimen.palaces.find((p) => p.direction === facingMountain.dir) ||
                  liveQimen.byDirection[liveQimen.bestDoorDirection] ||
                  liveQimen.palaces[0];
                const activePat = activeQp
                  ? lookupQimen81Pattern(activeQp.heavenStem, activeQp.earthStem)
                  : null;
                if (!activeQp || !activePat) return null;
                return (
                  <div className="space-y-2 text-xs border-t border-[var(--border-subtle)] pt-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-serif-editorial font-bold tone-gold">
                        《奇門遁甲統宗》81 剋應格 · {activeQp.direction}宮（天盤{activeQp.heavenStem}＋地盤{activeQp.earthStem}）
                      </span>
                      <span
                        className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                          activePat.tier === "大吉格"
                            ? "pill-jade"
                            : activePat.tier === "中吉格"
                            ? "pill-gold"
                            : activePat.tier === "凶格警戒"
                            ? "pill-cinnabar"
                            : "pill-indigo"
                        }`}
                      >
                        {activePat.patternName} · {activePat.tier}
                      </span>
                    </div>
                    <ClassicalProseBlock
                      {...splitQimen81PatternView(activePat)}
                      collapsibleCanon
                    />
                  </div>
                );
              })()}
            </div>
          ) : gridMode === "loshu" ? (
            <div className="grid grid-cols-3 gap-2">
              {fengShui.palaces.map((p) => {
                const isSelected = facingMountain.dir === p.direction;
                const naturePill =
                  p.nature === "大吉旺星"
                    ? "pill-jade"
                    : p.nature === "吉星"
                    ? "pill-gold"
                    : p.nature === "凶煞須化"
                    ? "pill-cinnabar"
                    : "pill-indigo";
                return (
                  <button
                    key={p.direction}
                    type="button"
                    onClick={() => onAimAtDirection(p.direction, `已對準 ${p.direction}・${p.starName}`)}
                    className={`text-left rounded-xl p-2.5 transition-all cursor-pointer border active:scale-[0.97] space-y-1 ${
                      isSelected
                        ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20"
                        : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-serif-editorial font-bold">{p.direction}</span>
                      <span className={`text-xs px-1.5 rounded-full font-semibold ${naturePill}`}>
                        {p.starNumber}星
                      </span>
                    </div>
                    <div className="text-xs font-semibold tone-gold truncate">{p.starName.slice(0, 4)}</div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      {p.personalMatch.split("（")[0]}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              {fengShui.palaces.map((p) => {
                const mp = monthlyChart.byDirection[p.direction] || monthlyChart.palaces[0];
                const combo = evaluateAnnualMonthlyCombo(p.starNumber, mp.starNum);
                const isSelected = facingMountain.dir === p.direction;
                const comboPill =
                  combo.tier === "大吉疊旺"
                    ? "pill-jade"
                    : combo.tier === "煞疊須化"
                    ? "pill-cinnabar"
                    : combo.tier === "中吉順遂"
                    ? "pill-gold"
                    : "pill-indigo";
                return (
                  <button
                    key={p.direction}
                    type="button"
                    onClick={() =>
                      onAimAtDirection(p.direction, `已對準 ${p.direction}・年${p.starNumber}×月${mp.starNum}（${combo.title}）`)
                    }
                    className={`text-left rounded-xl p-2.5 transition-all cursor-pointer border active:scale-[0.97] space-y-1 ${
                      isSelected
                        ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/20"
                        : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-serif-editorial font-bold">{p.direction}</span>
                      <span className={`text-xs px-1.5 rounded-full font-semibold ${comboPill}`}>
                        {p.starNumber}×{mp.starNum}
                      </span>
                    </div>
                    <div className="text-[11.5px] font-semibold tone-gold truncate">{combo.title.split("・")[0]}</div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      月飛 {mp.shortName} · {combo.tier.slice(0, 2)}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
