"use client";

import React, { useMemo, useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  calculateHeluoLishu,
  calculateHeluoLiuNian,
} from "@/lib/engines/heluoLishuEngine";
import { HELUO_CANON_RULES } from "@/lib/data/heluoLishuCanonDB";
import {
  BookOpen,
  CalendarClock,
  ChevronDown,
  Compass,
  Layers,
  Sparkles,
  Target,
} from "lucide-react";

function MiniHexagramBars({
  binary,
  yuanTangLine,
  activeLabel = "元堂",
}: {
  binary: string;
  yuanTangLine: number;
  activeLabel?: string;
}) {
  return (
    <div className="inline-flex flex-col gap-1.5 py-1" aria-hidden="true">
      {[5, 4, 3, 2, 1, 0].map((idx) => {
        const isYang = binary[idx] === "1";
        const isYt = idx + 1 === yuanTangLine;
        const barColor = isYt ? "var(--accent-gold)" : "var(--accent-brand)";
        return (
          <div key={idx} className="flex items-center gap-1.5">
            <span className="w-7 text-[length:var(--type-meta)] font-mono text-right text-[var(--text-muted)]">
              {isYt ? activeLabel : `${idx + 1}爻`}
            </span>
            {isYang ? (
              <span
                className="block w-16 h-1.5 rounded-sm"
                style={{ backgroundColor: barColor }}
              />
            ) : (
              <span className="inline-flex w-16 justify-between">
                <span
                  className="block w-[29px] h-1.5 rounded-sm"
                  style={{ backgroundColor: barColor }}
                />
                <span
                  className="block w-[29px] h-1.5 rounded-sm"
                  style={{ backgroundColor: barColor }}
                />
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function HeluoLishuStudioTab({
  analysis,
  userGender = "male",
  onInspectHexagram,
}: {
  analysis?: UnifiedAnalysisResponse | null;
  userGender?: "male" | "female";
  onInspectHexagram: (kingWen: number) => void;
}) {
  const [showDerivation, setShowDerivation] = useState(false);
  const [showCanonRules, setShowCanonRules] = useState(false);
  const baseTargetYear = analysis?.meta.targetYear ?? new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(baseTargetYear);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState<number>(1);

  const heluo = useMemo(() => {
    if (!analysis?.bazi) return null;
    const birthYear =
      Number(analysis.bazi.trueSolar?.trueSolarTime?.slice(0, 4)) ||
      Number(analysis.meta.targetYear) - 30;
    return calculateHeluoLishu(
      analysis.bazi,
      userGender,
      birthYear,
      analysis.meta.targetYear
    );
  }, [analysis, userGender]);

  const activeLiuNian = useMemo(() => {
    if (!heluo) return null;
    if (selectedYear === heluo.targetYear) return heluo.currentLiuNian;
    return calculateHeluoLiuNian(heluo.dayunTimeline, heluo.birthYear, selectedYear);
  }, [heluo, selectedYear]);

  if (!heluo || !activeLiuNian) {
    return (
      <section className="surface-card rounded-xl p-6 text-center space-y-2">
        <p className="font-semibold text-sm text-[var(--text-main)]">
          還沒放進出生資料
        </p>
        <p className="text-xs text-[var(--text-muted)]">
          先在上方排好命造，我們會依你的四柱天干地支計算《河洛理數》先天命卦、元堂爻、後天命卦、月令卦氣、12 步大運與流年值年卦。
        </p>
      </section>
    );
  }

  const cur = heluo.currentDayun;
  const yearChoices = [
    baseTargetYear - 2,
    baseTargetYear - 1,
    baseTargetYear,
    baseTargetYear + 1,
    baseTargetYear + 2,
  ];

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* 1. Core Summary Banner */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tier-tag-static font-semibold">
                {heluo.eraLabel} · {heluo.genderPolarityLabel}
              </span>
              <span className="tier-tag-static font-mono">
                天數 {heluo.heavenSum} → {heluo.heavenReduced}（{heluo.heavenTrigram}）
              </span>
              <span className="tier-tag-static font-mono">
                地數 {heluo.earthSum} → {heluo.earthReduced}（{heluo.earthTrigram}）
              </span>
              <span className="tier-tag-static">
                {heluo.hourPolarity} {heluo.hourBranch}時安元堂
              </span>
              <span className="tier-tag-static font-semibold">
                月令卦氣：{heluo.guaQi.dominantState}（{heluo.monthBranch}月）
              </span>
            </div>
            <h3 className="type-heading text-base sm:text-lg text-[var(--text-main)] pt-1">
              《河洛理數》本命先後天雙卦、元堂爻辭與歲運合參
            </h3>
            <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-secondary)]">
              {heluo.summary}
            </p>
          </div>
        </div>

        {/* 2. Xiantian vs Houtian Dual Hexagram Cards (with Exact YuanTang YaoCi) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Xiantian Card */}
          <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">
                  先天命卦 · 前半生根基（1–{heluo.xiantianSpanYears} 歲）
                </div>
                <div className="type-heading text-lg text-[var(--text-main)] mt-0.5">
                  第 {heluo.xiantianHexagram.kingWen} 卦 · {heluo.xiantianHexagram.name}
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  上{heluo.upperTrigram}下{heluo.lowerTrigram} ｜ 元堂落【{heluo.yuanTangLabel}】
                  （{heluo.yuanTangIsProperPosition ? "陰陽當位" : "陰陽交錯"}）
                </div>
              </div>
              <button
                type="button"
                onClick={() => onInspectHexagram(heluo.xiantianHexagram.kingWen)}
                className="btn-secondary px-2.5 py-1.5 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer inline-flex items-center gap-1 shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                深讀原典
              </button>
            </div>

            <div className="flex items-start gap-4">
              <MiniHexagramBars
                binary={heluo.xiantianHexagram.binary}
                yuanTangLine={heluo.yuanTangLine}
              />
              <div className="space-y-1.5 text-xs flex-1 min-w-0">
                <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
                  卦辭：{heluo.xiantianHexagram.guaCi}
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  {heluo.xiantianHexagram.plainMeaning}
                </p>
                <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  {heluo.yuanTangRuleNote}
                </p>
              </div>
            </div>

            {/* Xiantian YuanTang YaoCi */}
            <div className="rounded-lg bg-[var(--bg-reading-well)] border border-[var(--accent-gold)]/35 p-3 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[length:var(--type-meta)]">
                <span className="font-bold tone-gold">
                  先天元堂爻辭（{heluo.yuanTangLabel}）
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                  判詞傾向：{heluo.xiantianYuanTangYaoCi.tendency}
                </span>
              </div>
              <p className="font-serif-editorial text-[13px] font-semibold text-[var(--text-main)] leading-relaxed">
                {heluo.xiantianYuanTangYaoCi.text}
              </p>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                爻位象義：{heluo.yuanTangPositionGuide.positionRole}
              </p>
            </div>
          </div>

          {/* Houtian Card */}
          <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-gold)]">
                  後天命卦 · 後半生轉折（{heluo.xiantianSpanYears + 1}–
                  {heluo.xiantianSpanYears + heluo.houtianSpanYears} 歲）
                </div>
                <div className="type-heading text-lg text-[var(--text-main)] mt-0.5">
                  第 {heluo.houtianHexagram.kingWen} 卦 · {heluo.houtianHexagram.name}
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  由先天元堂翻爻並互換上下卦而成 ｜ 接續起運【{heluo.houtianYuanTangLabel}】
                </div>
              </div>
              <button
                type="button"
                onClick={() => onInspectHexagram(heluo.houtianHexagram.kingWen)}
                className="btn-secondary px-2.5 py-1.5 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer inline-flex items-center gap-1 shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                深讀原典
              </button>
            </div>

            <div className="flex items-start gap-4">
              <MiniHexagramBars
                binary={heluo.houtianHexagram.binary}
                yuanTangLine={heluo.houtianYuanTangLine}
              />
              <div className="space-y-1.5 text-xs flex-1 min-w-0">
                <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
                  卦辭：{heluo.houtianHexagram.guaCi}
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  {heluo.houtianHexagram.plainMeaning}
                </p>
                <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  後天命卦揭示中晚年環境換軌、角色升級與最終收斂方向。
                </p>
              </div>
            </div>

            {/* Houtian YuanTang YaoCi */}
            <div className="rounded-lg bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[length:var(--type-meta)]">
                <span className="font-bold text-[var(--accent-brand)]">
                  後天起運元堂爻辭（{heluo.houtianYuanTangLabel}）
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                  判詞傾向：{heluo.houtianYuanTangYaoCi.tendency}
                </span>
              </div>
              <p className="font-serif-editorial text-[13px] font-semibold text-[var(--text-main)] leading-relaxed">
                {heluo.houtianYuanTangYaoCi.text}
              </p>
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                後天運程起點爻辭，對應人生後半場主軸切換時的核心心法。
              </p>
            </div>
          </div>
        </div>

        {/* 3. GuaQi (月令旺相休囚死) Strip */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] px-4 py-3 space-y-1 text-xs">
          <div className="font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
            月令卦氣評斷：{heluo.guaQi.dominantState}・{heluo.guaQi.dominantLabel}
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
            {heluo.guaQi.summary}
          </p>
        </div>

        {/* 4. Current Dayun Focus Bar */}
        <div className="rounded-lg border border-[var(--accent-brand)]/30 bg-[var(--accent-brand-bg)] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="space-y-0.5">
            <div className="font-bold text-[var(--accent-brand)] inline-flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5" />
              當前當運（{heluo.targetYear} 年 · 虛歲 {heluo.currentAge} 歲）：{cur.phaseLabel}・
              {cur.hexagramName}・{cur.lineLabel}
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
              本運管 {cur.yearsSpan} 年（{cur.startAge}–{cur.endAge} 歲，西元 {cur.startYear}–
              {cur.endYear}）｜ 當運爻辭：{cur.yaoCi.text}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onInspectHexagram(cur.hexagramKingWen)}
            className="btn-secondary px-3 py-1.5 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer shrink-0"
          >
            檢視當運卦
          </button>
        </div>
      </section>

      {/* 5. Interactive LiuNian (流年值年卦) & 3-Layer Synthesis */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="font-semibold text-xs sm:text-sm text-[var(--text-main)] inline-flex items-center gap-1.5">
              <Target className="w-4 h-4 tone-gold" />
              流年值年卦與三層合參（本命元堂 × 大運 × 流年）
            </div>
            <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              依大運陽九陰六逐年變爻法排出各年值年卦與當值爻辭，點選年份即時檢視該年重心
            </p>
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            {yearChoices.map((yr) => {
              const active = yr === selectedYear;
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setSelectedYear(yr)}
                  className={`px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-mono font-semibold cursor-pointer transition-colors ${
                    active
                      ? "btn-imperial"
                      : "surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-main)] border border-[var(--border-subtle)]"
                  }`}
                >
                  {yr}
                  {yr === baseTargetYear ? " (今)" : ""}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* LiuNian Hexagram Card */}
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--accent-gold)]/45 p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                  {activeLiuNian.year} {activeLiuNian.yearGanZhi}年（虛歲 {activeLiuNian.nominalAge} 歲 ·{" "}
                  {activeLiuNian.dayunStep.hexagramName}大運第 {activeLiuNian.yearOffsetInDayun} 年）
                </div>
                <div className="type-heading text-base sm:text-lg text-[var(--text-main)] mt-0.5">
                  流年值年卦：第 {activeLiuNian.hexagram.kingWen} 卦 · {activeLiuNian.hexagram.name}
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  當值爻位：第 {activeLiuNian.activeLine} 爻・{activeLiuNian.activeLineLabel}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onInspectHexagram(activeLiuNian.hexagram.kingWen)}
                className="btn-secondary px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer shrink-0"
              >
                詳讀流年卦
              </button>
            </div>

            <div className="flex items-start gap-4">
              <MiniHexagramBars
                binary={activeLiuNian.hexagram.binary}
                yuanTangLine={activeLiuNian.activeLine}
                activeLabel="值年"
              />
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[length:var(--type-meta)]">
                    <span className="font-bold tone-gold">流年當值爻辭</span>
                    <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
                      傾向：{activeLiuNian.activeYaoCi.tendency}
                    </span>
                  </div>
                  <p className="font-serif-editorial text-[13px] font-semibold text-[var(--text-main)] leading-relaxed">
                    {activeLiuNian.activeYaoCi.text}
                  </p>
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  卦辭參考：{activeLiuNian.hexagram.guaCi}（{activeLiuNian.hexagram.plainMeaning}）
                </p>
              </div>
            </div>
          </div>

          {/* 3-Layer Synthesis Action Guide */}
          <div className="lg:col-span-6 rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-3 text-xs">
            <div className="font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
              {activeLiuNian.year} 年度行動著力點與宜忌（三層合參）
            </div>
            <div className="rounded-lg bg-[var(--bg-card)] p-3 border border-[var(--accent-brand)]/30 space-y-1">
              <div className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">本年核心著力處</div>
              <p className="text-[12px] text-[var(--text-main)] leading-relaxed">
                {activeLiuNian.positionGuide.focusPoint}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)] space-y-1">
                <div className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">年度宜行</div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  {activeLiuNian.positionGuide.yi}；兼顧月令卦氣：{heluo.guaQi.yi}。
                </p>
              </div>
              <div className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)] space-y-1">
                <div className="text-[length:var(--type-meta)] font-semibold tone-cinnabar">年度避忌</div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  {activeLiuNian.positionGuide.ji}；月令忌：{heluo.guaQi.ji}。
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* 12-Month LiuYue Strip (正月寅～十二月丑流月值月卦) */}
        {(() => {
          const activeMonth =
            activeLiuNian.liuYueList.find((m) => m.monthIndex === selectedMonthIdx) ??
            activeLiuNian.liuYueList[0];
          return (
            <div className="pt-3 border-t border-[var(--border-subtle)]/75 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--text-main)]">
                  {activeLiuNian.year} 十二流月值月卦（奇月順變・偶月應變）
                </span>
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  點選月份檢視值月卦與當值爻辭
                </span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-1.5">
                {activeLiuNian.liuYueList.map((m) => {
                  const isSel = m.monthIndex === activeMonth.monthIndex;
                  return (
                    <button
                      key={m.monthIndex}
                      type="button"
                      onClick={() => setSelectedMonthIdx(m.monthIndex)}
                      className={`rounded-lg p-1.5 border text-center cursor-pointer transition-colors ${
                        isSel
                          ? "border-[var(--accent-gold)] bg-[var(--accent-gold-bg)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                        {m.monthName}·{m.monthBranch}
                      </div>
                      <div className="text-[11.5px] font-semibold text-[var(--text-main)] truncate">
                        {m.hexagram.name}
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                        {m.activeLineLabel} · {m.guaQiState}
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="space-y-0.5 min-w-0 flex-1">
                  <div className="font-bold text-[var(--text-main)]">
                    {activeMonth.monthName}（{activeMonth.monthBranch}月）：第 {activeMonth.hexagram.kingWen} 卦・
                    {activeMonth.hexagram.name}・{activeMonth.activeLineLabel}（月令卦氣：{activeMonth.guaQiState}）
                  </div>
                  <p className="font-serif-editorial text-[12.5px] text-[var(--accent-brand)]">
                    {activeMonth.activeYaoCi.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectHexagram(activeMonth.hexagram.kingWen)}
                  className="btn-secondary px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer shrink-0"
                >
                  詳讀月卦
                </button>
              </div>
            </div>
          );
        })()}
      </section>

      {/* 6. 12-Step Dayun Timeline */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-semibold text-xs sm:text-sm text-[var(--text-main)] inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[var(--accent-brand)]" />
            十二步陽九陰六大運時間軸（先天六爻 → 後天六爻）
          </div>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
            陽爻管 9 年 · 陰爻管 6 年 · 點擊可深讀對應卦典
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {heluo.dayunTimeline.map((step) => (
            <button
              key={step.stepIndex}
              type="button"
              onClick={() => onInspectHexagram(step.hexagramKingWen)}
              title={`${step.hexagramName} ${step.lineLabel}：${step.yaoCi.text}`}
              className={`text-left rounded-lg p-2.5 border transition-colors cursor-pointer space-y-1 ${
                step.isCurrent
                  ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[length:var(--type-meta)]">
                <span
                  className={
                    step.phase === "xiantian"
                      ? "font-semibold text-[var(--accent-brand)]"
                      : "font-semibold text-[var(--accent-gold)]"
                  }
                >
                  {step.phase === "xiantian" ? "先天" : "後天"}
                  {step.isYuanTang ? "·元堂" : ""}
                </span>
                <span className="font-mono text-[var(--text-muted)]">
                  {step.yearsSpan}年
                </span>
              </div>
              <div className="font-semibold text-xs text-[var(--text-main)]">
                {step.hexagramName} · {step.lineLabel}
              </div>
              <div className="text-xs font-mono text-[var(--text-secondary)]">
                {step.startAge}–{step.endAge} 歲
              </div>
              <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                {step.startYear}–{step.endYear}
              </div>
              <div className="text-[11.5px] text-[var(--text-secondary)] line-clamp-2 pt-0.5 border-t border-[var(--border-subtle)]/60">
                {step.yaoCi.text}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 7. Expandable Derivation & Classical Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="surface-card rounded-xl p-4 space-y-2.5">
          <button
            type="button"
            onClick={() => setShowDerivation((v) => !v)}
            className="w-full flex items-center justify-between text-xs font-semibold text-[var(--text-main)] cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
              四柱天地數起卦推導明細
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                showDerivation ? "rotate-180" : ""
              }`}
            />
          </button>

          {showDerivation && (
            <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)] text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {heluo.pillars.map((p) => (
                  <div
                    key={p.pillarLabel}
                    className="rounded-lg bg-[var(--bg-card-elevated)] p-2.5 text-center space-y-1"
                  >
                    <div className="text-xs text-[var(--text-muted)]">{p.pillarLabel}</div>
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {p.stem}
                      {p.branch}
                    </div>
                    <div className="text-xs font-mono text-[var(--text-secondary)]">
                      干：{p.stemNum}（{p.stemPolarity === "odd" ? "天" : "地"}）
                    </div>
                    <div className="text-xs font-mono text-[var(--text-muted)]">
                      支：奇{p.branchOdd} / 偶{p.branchEven}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg bg-[var(--bg-reading-well)] p-3 space-y-1 text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                <div>
                  天數總和：{heluo.heavenSum} → 滿25遞減得 <strong>{heluo.heavenReduced}</strong>（
                  {heluo.heavenTrigram}）
                </div>
                <div>
                  地數總和：{heluo.earthSum} → 滿30遞減得 <strong>{heluo.earthReduced}</strong>（
                  {heluo.earthTrigram}）
                </div>
                <div>上下配卦：{heluo.placementRule}</div>
                {heluo.fivePalaceNote && <div>五數寄宮：{heluo.fivePalaceNote}</div>}
              </div>
            </div>
          )}
        </section>

        <section className="surface-card rounded-xl p-4 space-y-2.5">
          <button
            type="button"
            onClick={() => setShowCanonRules((v) => !v)}
            className="w-full flex items-center justify-between text-xs font-semibold text-[var(--text-main)] cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              《河洛理數》原典起例歌訣速查（{HELUO_CANON_RULES.length} 條）
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                showCanonRules ? "rotate-180" : ""
              }`}
            />
          </button>

          {showCanonRules && (
            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] lg:max-h-[340px] lg:overflow-y-auto lg:pr-1">
              {HELUO_CANON_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="rounded-lg bg-[var(--bg-card-elevated)] p-2.5 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[var(--text-main)]">{rule.title}</span>
                    <span className="text-xs text-[var(--text-muted)]">{rule.chapter}</span>
                  </div>
                  <p className="font-serif-editorial text-[length:var(--type-meta)] text-[var(--accent-brand)]">
                    「{rule.classicalQuote}」
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    {rule.plainMeaning}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
