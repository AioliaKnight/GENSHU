"use client";

import React, { useMemo, useState } from "react";
import { Compass, Layers, Orbit, Sparkles } from "lucide-react";
import type { HellenisticProfection, NatalChartResult } from "@/lib/types";
import {
  calculateAnnualProfection,
  detectChartAspectPatterns,
} from "@/lib/engines/astroPatternsEngine";
import { detectVedicYogas } from "@/lib/engines/vedicYogaAndCompatEngine";
import { auditDorotheusLillyCanon } from "@/lib/data/astroDorotheusLillyCanonDB";
import { computeJaiminiCharaKarakas } from "@/lib/data/vedicJaiminiKarakasDB";

export function AstroPatternsAndProfectionCard({
  chart,
  annualProfection,
}: {
  chart: NatalChartResult;
  annualProfection?: HellenisticProfection;
}) {
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);

  const birthDateEstimate = useMemo(() => {
    const birthYear = currentYear - (annualProfection?.age ?? 30);
    return `${birthYear}-06-15`;
  }, [annualProfection?.age, currentYear]);

  const patterns = useMemo(
    () => detectChartAspectPatterns(chart.planets, chart.aspects),
    [chart.planets, chart.aspects]
  );

  const vedicAudit = useMemo(() => detectVedicYogas(chart), [chart]);
  const dorotheusAudit = useMemo(() => auditDorotheusLillyCanon(chart), [chart]);
  const jaiminiAudit = useMemo(() => computeJaiminiCharaKarakas(chart), [chart]);

  const profectionOverview = useMemo(
    () => calculateAnnualProfection(birthDateEstimate, chart.ascendantSign, selectedYear),
    [birthDateEstimate, chart.ascendantSign, selectedYear]
  );

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-5">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
              西洋幾何格局・印度吠陀瑜伽・希臘年主星小限
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            整合西洋幾何相位結構、Lahiri 恆星制古典吠陀瑜伽與希臘小限法五年週期，交叉鎖定本命亮點與流年主軸。
          </p>
        </div>
      </div>

      {/* 1. Western Geometric Aspect Patterns */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h4 className="text-xs sm:text-sm font-serif-editorial font-bold tone-gold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            西洋星盤幾何格局（偵測到 {patterns.length} 組）
          </h4>
          <span className="text-[11px] text-[var(--text-muted)]">
            掃描大三角、風箏、T三角、大十字、上帝之指與星群聚集
          </span>
        </div>

        {patterns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {patterns.map((pt) => {
              const pillCls =
                pt.tone === "jade"
                  ? "pill-jade"
                  : pt.tone === "cinnabar"
                  ? "pill-cinnabar"
                  : pt.tone === "indigo"
                  ? "pill-indigo"
                  : "pill-gold";
              return (
                <div
                  key={pt.id}
                  className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {pt.type}（{pt.enName}）
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${pillCls}`}>
                      {pt.planets.join(" · ")}
                    </span>
                  </div>
                  <p className="text-[var(--text-main)]/90 leading-relaxed">{pt.summary}</p>
                  <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                    策論：{pt.advice}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
            本盤行星分布均勻，未形成封閉式幾何大格局，反而在多領域保有高度彈性與自由度。
          </div>
        )}
      </div>

      {/* 2. Vedic Classical Yogas */}
      <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h4 className="text-xs sm:text-sm font-serif-editorial font-bold tone-indigo flex items-center gap-1.5">
            <Orbit className="w-3.5 h-3.5" />
            印度吠陀古典瑜伽格局（Lahiri 恆星制 · 共 {vedicAudit.yogas.length} 組）
          </h4>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            恆星上升：{vedicAudit.siderealLagnaSign} · 恆星月亮：{vedicAudit.siderealMoonSign}
          </span>
        </div>

        <p className="text-xs text-[var(--text-muted)]">{vedicAudit.summary}</p>

        {vedicAudit.yogas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {vedicAudit.yogas.map((yg) => (
              <div
                key={yg.id}
                className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-serif-editorial font-bold text-sm tone-indigo">
                    {yg.nameZh}
                  </span>
                  <span className="px-2 py-0.5 rounded-full pill-gold text-xs font-bold">
                    {yg.category}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">{yg.classicalRule}</div>
                <p className="text-[var(--text-main)]/90 leading-relaxed">
                  {yg.modernInterpretation}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Hellenistic Annual Profections 5-Year Strip */}
      <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h4 className="text-xs sm:text-sm font-serif-editorial font-bold tone-cinnabar flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            希臘古典年主星小限（Annual Profections · 五年滾動軸）
          </h4>
          <span className="px-2.5 py-0.5 rounded-full pill-cinnabar text-[11px] font-bold">
            {profectionOverview.current.year} 年（第 {profectionOverview.current.house} 宮 · 年主星：{profectionOverview.current.timeLord}）
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {profectionOverview.timeline.map((item) => (
            <button
              key={item.year}
              type="button"
              onClick={() => setSelectedYear(item.year)}
              className={`w-full min-h-[78px] rounded-xl p-2.5 text-left border transition-all cursor-pointer touch-manipulation btn-tactile ${
                item.isCurrent
                  ? "surface-card border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/30"
                  : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono font-bold text-[var(--text-main)]">{item.year}</span>
                <span className="text-xs text-[var(--text-muted)]">{item.age} 歲</span>
              </div>
              <div className="font-serif-editorial font-bold text-xs tone-gold mt-1">
                第 {item.house} 宮・{item.sign}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-0.5">
                年主星：{item.timeLord}
              </div>
            </button>
          ))}
        </div>

        <div className="editorial-callout callout-gold text-xs leading-relaxed">
          <strong className="tone-gold">
            {profectionOverview.current.year} 年度核心場域（第 {profectionOverview.current.house} 宮・{profectionOverview.current.sign}）：
          </strong>
          {profectionOverview.current.theme}。該年由「{profectionOverview.current.timeLord}」掌管流年節奏，可重點觀察本命與流年{profectionOverview.current.timeLord}的相位啟動時機。
        </div>
      </div>

      {/* Dorotheus Triplicity 3-Stage Rulers + William Lilly Flying House Chains */}
      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
              《占星五書》三分性三時期主星 × William Lilly 宮主飛宮鏈
            </h4>
            <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">
              {dorotheusAudit.summary}
            </p>
          </div>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full pill-gold font-bold">
            {dorotheusAudit.sectLightLabel}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
          {dorotheusAudit.stages.map((st) => (
            <div key={st.stageLabel} className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between">
                <span className="font-bold tone-gold">{st.stageLabel}</span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">{st.ageRange}</span>
              </div>
              <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                主星：{st.rulerZh}
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{st.note}</p>
            </div>
          ))}
        </div>
        {dorotheusAudit.flyingChains.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
            {dorotheusAudit.flyingChains.map((fc) => (
              <div key={fc.ruleId} className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                <div className="font-bold text-[var(--text-main)]">{fc.title}</div>
                <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{fc.classicalVerdict}</p>
                <p className="text-[11.5px] text-[var(--text-main)]/90 leading-relaxed">{fc.modernGuidance}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Jaimini Sutras 7 Chara Karakas (AK / AmK / DK) */}
      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
              印度吠陀《Jaimini Sutras》七大角色星（Chara Karakas）
            </h4>
            <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">
              {jaiminiAudit.summary}
            </p>
          </div>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full pill-indigo font-bold">
            AK 靈魂星：{jaiminiAudit.atmakaraka.planetZh} {jaiminiAudit.atmakaraka.siderealDegreeInSign}°
          </span>
        </div>
        <div className="editorial-callout callout-jade text-xs leading-relaxed">
          <strong className="tone-jade">
            靈魂核心星（{jaiminiAudit.akLesson.planetZh} · {jaiminiAudit.akLesson.archetypeTitle}）：
          </strong>
          {jaiminiAudit.akLesson.soulLesson} {jaiminiAudit.akLesson.modernPractice}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-xs">
          {jaiminiAudit.karakas.map((k) => (
            <div key={k.role.code} className="surface-elevated rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold tone-gold">{k.role.code}</span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">{k.siderealDegreeInSign}°</span>
              </div>
              <div className="font-bold text-[var(--text-main)]">{k.planetZh}</div>
              <div className="text-[11px] text-[var(--text-muted)] truncate">{k.role.nameZh.split("（")[0]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
