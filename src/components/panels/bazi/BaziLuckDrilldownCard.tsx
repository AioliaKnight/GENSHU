"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { BaziResult } from "@/lib/types";
import { buildDaYunDrilldown } from "@/lib/engines/baziLuckDrilldownEngine";
import { EL_COLOR } from "@/components/panels/bazi/baziHelpers";
import {
  AlertTriangle,
  CalendarDays,
  ChevronRight,
  GitBranch,
  Layers,
  Sparkles,
} from "lucide-react";

export function BaziLuckDrilldownCard({
  bazi,
  activeYear,
}: {
  bazi: BaziResult;
  activeYear: number;
}) {
  const defaultDaYunIdx = useMemo(() => {
    const idx = bazi.daYun.findIndex(
      (d) => activeYear >= d.startYear && activeYear <= d.endYear
    );
    return idx >= 0 ? idx : 0;
  }, [bazi.daYun, activeYear]);

  const [selectedDaYunIdx, setSelectedDaYunIdx] = useState<number>(defaultDaYunIdx);
  const activeDaYun = bazi.daYun[selectedDaYunIdx] || bazi.daYun[0];

  const liuNianList = useMemo(
    () => (activeDaYun ? buildDaYunDrilldown(bazi, activeDaYun) : []),
    [bazi, activeDaYun]
  );

  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  useEffect(() => {
    setSelectedDaYunIdx(defaultDaYunIdx);
    setSelectedYear(null);
  }, [defaultDaYunIdx, bazi.solarText, activeYear]);

  const activeLiuNian = useMemo(() => {
    if (selectedYear !== null) {
      const found = liuNianList.find((y) => y.year === selectedYear);
      if (found) return found;
    }
    const targetHit = liuNianList.find((y) => y.year === activeYear);
    return targetHit || liuNianList[0] || null;
  }, [liuNianList, selectedYear, activeYear]);

  if (!activeDaYun || liuNianList.length === 0) return null;

  return (
    <section
      id="bazi-luck-drilldown"
      className="surface-card rounded-xl p-4 sm:p-6 space-y-5 border border-[var(--border-strong)]/60 scroll-mt-20"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <h3 className="font-serif-editorial text-base sm:text-lg font-bold flex items-center gap-2">
            <GitBranch className="w-4 h-4 tone-cinnabar" />
            大運 → 流年 → 流月 三層穿透互動推演器
          </h3>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            點擊任一十年大運，即時展開該步大運 10 年流年與「歲運並臨／一字雙沖／伏吟／天克地沖／自刑相刑／夫妻宮感應」警訊，再點擊流年穿透十二節氣喜忌流月。
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-[length:var(--type-meta)] font-semibold">
          <span className="px-2.5 py-1 rounded-full pill-cinnabar">
            大運 {activeDaYun.ganZhi}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          {activeLiuNian && (
            <span className="px-2.5 py-1 rounded-full pill-gold">
              {activeLiuNian.year} {activeLiuNian.ganZhi}年
            </span>
          )}
        </div>
      </div>

      {/* Layer 1: DaYun 10-Year Decade Ribbon */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 tone-gold" />
            第一層：選擇十年大運（共 {bazi.daYun.length} 步）
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            標記「當運」為目前 {activeYear} 年所在大運
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {bazi.daYun.map((d, idx) => {
            const isSelected = idx === selectedDaYunIdx;
            const isCurrent = activeYear >= d.startYear && activeYear <= d.endYear;
            return (
              <button
                key={`${d.ganZhi}-${d.startYear}`}
                type="button"
                onClick={() => {
                  setSelectedDaYunIdx(idx);
                  setSelectedYear(null);
                }}
                className={`rounded-xl p-2.5 text-left transition-all cursor-pointer border ${
                  isSelected
                    ? "surface-elevated border-[var(--accent-cinnabar)] ring-1 ring-[var(--accent-cinnabar)]/30"
                    : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                    {d.startAge}–{d.endAge}歲
                  </span>
                  {isCurrent && (
                    <span className="text-[length:var(--type-meta)] px-1.5 py-0.2 rounded pill-cinnabar font-semibold">
                      當運
                    </span>
                  )}
                </div>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                    {d.ganZhi}
                  </span>
                  <span className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${EL_COLOR[d.element]}`}>
                    {d.ganTenGod}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1.5 text-[length:var(--type-meta)]">
                  <span className="font-mono text-[var(--text-muted)]">
                    {d.startYear}–{d.endYear}
                  </span>
                  <span
                    className={`font-bold ${
                      d.favorability === "喜用"
                        ? "tone-jade"
                        : d.favorability === "忌神"
                        ? "tone-cinnabar"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {d.favorability}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Layer 2: 10 LiuNian Cards inside Selected DaYun */}
      <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]/70">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 tone-cinnabar" />
            第二層：「{activeDaYun.ganZhi}」大運十年流年（{activeDaYun.startYear}–{activeDaYun.endYear}）
          </span>
          <span className="text-xs text-[var(--text-muted)]">
            點擊任一流年展開該年 12 節氣流月
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {liuNianList.map((ln) => {
            const isSelected = activeLiuNian?.year === ln.year;
            const isTargetYear = ln.year === activeYear;
            const hasHighAlert = ln.alerts.some((a) => a.level === "高壓警訊");
            return (
              <button
                key={ln.year}
                type="button"
                onClick={() => setSelectedYear(ln.year)}
                className={`rounded-xl p-2.5 text-left transition-all cursor-pointer border space-y-1.5 ${
                  isSelected
                    ? "surface-elevated border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/35"
                    : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-xs font-semibold text-[var(--text-main)]">
                    {ln.year}
                  </span>
                  <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    {isTargetYear ? "焦點年" : `${ln.age}歲`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                    {ln.ganZhi}
                  </span>
                  <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded surface-card font-semibold">
                    {ln.tenGod}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                  <span
                    className={`font-bold ${
                      ln.favorability === "喜用順勢"
                        ? "tone-jade"
                        : ln.favorability === "承壓修煉"
                        ? "tone-cinnabar"
                        : "tone-gold"
                    }`}
                  >
                    {ln.favorability}
                  </span>
                  <span className="font-mono text-[var(--text-muted)]">{ln.score}分</span>
                </div>
                {ln.alerts.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-1 border-t border-[var(--border-subtle)]/60">
                    {ln.alerts.slice(0, 2).map((al) => (
                      <span
                        key={al.id}
                        className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold leading-none ${
                          al.level === "高壓警訊"
                            ? "pill-cinnabar"
                            : al.level === "重要變動"
                            ? "pill-gold"
                            : "pill-jade"
                        }`}
                      >
                        {al.scope}
                      </span>
                    ))}
                    {hasHighAlert && ln.alerts.length > 2 && (
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">+{ln.alerts.length - 2}</span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Layer 3: Active LiuNian Real-Time Alerts + 12 LiuYue Grid */}
      {activeLiuNian && (
        <div className="rounded-xl p-4 surface-elevated border border-[var(--border-subtle)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 flex-wrap">
              <Sparkles className="w-4 h-4 tone-gold" />
              <span className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
                第三層：{activeLiuNian.year} {activeLiuNian.ganZhi}年（虛歲 {activeLiuNian.age}・{activeLiuNian.tenGod}・星運{activeLiuNian.lifeStage}）
              </span>
            </div>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                activeLiuNian.favorability === "喜用順勢"
                  ? "pill-jade"
                  : activeLiuNian.favorability === "承壓修煉"
                  ? "pill-cinnabar"
                  : "pill-gold"
              }`}
            >
              {activeLiuNian.favorability} · {activeLiuNian.score} 分
            </span>
          </div>

          {activeLiuNian.temporalCompositionSummary && (
            <div className="rounded-lg px-3 py-2 surface-card border border-[var(--border-subtle)] text-[13px] leading-[1.8] text-[var(--text-main)]/90">
              <span className="font-bold tone-gold">時間組合主軸：</span>
              {activeLiuNian.temporalCompositionSummary}
            </div>
          )}

          {/* Alerts for Selected LiuNian */}
          {activeLiuNian.alerts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {activeLiuNian.alerts.map((al) => (
                <div
                  key={al.id}
                  className={`rounded-lg p-3 surface-card border-l-2 space-y-1 ${
                    al.level === "高壓警訊"
                      ? "border-[var(--accent-cinnabar)]"
                      : al.level === "重要變動"
                      ? "border-[var(--accent-gold)]"
                      : "border-[var(--accent-jade)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                      <AlertTriangle
                        className={`w-3.5 h-3.5 ${
                          al.level === "高壓警訊"
                            ? "tone-cinnabar"
                            : al.level === "重要變動"
                            ? "tone-gold"
                            : "tone-jade"
                        }`}
                      />
                      {al.label}
                    </span>
                    <span
                      className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                        al.level === "高壓警訊"
                          ? "pill-cinnabar"
                          : al.level === "重要變動"
                          ? "pill-gold"
                          : "pill-jade"
                      }`}
                    >
                      {al.severityTier ?? al.level}
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">
                    {al.detail}
                  </p>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    <strong className="tone-jade">應對心法：</strong>
                    {al.advice}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-xs px-3 py-2 rounded-lg surface-card text-[var(--text-muted)] border border-[var(--border-subtle)]/70">
              本年與原局、大運無劇烈沖刑伏吟，氣機平順，適合依下方十二流月節氣穩步推進。
            </div>
          )}

          {/* 12 Solar-Term LiuYue Matrix */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[var(--text-muted)]">
              五虎遁月法・十二節氣流月推演（以立春寅月起正月）
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {activeLiuNian.months.map((m) => (
                <div
                  key={m.monthIndex}
                  className="surface-card rounded-lg p-3 border border-[var(--border-subtle)]/80 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
                      {m.lunarLabel}
                    </span>
                    <span
                      className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${
                        m.favorability === "順遂"
                          ? "pill-jade"
                          : m.favorability === "謹慎"
                          ? "pill-cinnabar"
                          : "pill-gold"
                      }`}
                    >
                      {m.favorability} · {m.score}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
                        {m.ganZhi}
                      </span>
                      <span className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${EL_COLOR[m.ganElement]}`}>
                        {m.tenGod}
                      </span>
                    </div>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {m.lifeStage}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{m.jieQiRange}</div>
                  {m.alerts.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {m.alerts.map((a) => (
                        <span
                          key={a}
                          className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${
                            a.includes("合") ? "pill-jade" : "pill-cinnabar"
                          }`}
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-[13px] text-[var(--text-main)]/88 leading-[1.8] pt-1 border-t border-[var(--border-subtle)]/60">
                    {m.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
