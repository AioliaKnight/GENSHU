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
import { matchValensBonattiCanons } from "@/lib/data/astroValensBonattiCanonDB";
import { findAstroModernPsychInsights } from "@/lib/data/astroModernPsychTransitDB";
import { findModernFengShuiTakashimaVedicInsights } from "@/lib/data/fengShuiShenTakashimaVedicModernDB";
import { computeJaiminiCharaKarakas } from "@/lib/data/vedicJaiminiKarakasDB";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";

type AstroClassicLens = "western_profection" | "dorotheus_lilly" | "vedic_jaimini";

export function AstroPatternsAndProfectionCard({
  chart,
  annualProfection,
}: {
  chart: NatalChartResult;
  annualProfection?: HellenisticProfection;
}) {
  const currentYear = useMemo(() => new Date().getFullYear(), []);
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [activeLens, setActiveLens] = useState<AstroClassicLens>("western_profection");

  const birthDateEstimate = useMemo(() => {
    const birthYear = currentYear - (annualProfection?.age ?? 30);
    return `${birthYear}-06-15`;
  }, [annualProfection?.age, currentYear]);

  const patterns = useMemo(
    () => detectChartAspectPatterns(chart.planets, chart.aspects),
    [chart.planets, chart.aspects]
  );

  const vedicAudit = useMemo(() => detectVedicYogas(chart, undefined, birthDateEstimate), [chart, birthDateEstimate]);
  const dorotheusAudit = useMemo(() => auditDorotheusLillyCanon(chart), [chart]);
  const jaiminiAudit = useMemo(() => computeJaiminiCharaKarakas(chart), [chart]);

  const profectionOverview = useMemo(
    () => calculateAnnualProfection(birthDateEstimate, chart.ascendantSign, selectedYear),
    [birthDateEstimate, chart.ascendantSign, selectedYear]
  );

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
              東西古典占星深層分層解讀
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            依「當下格局與流年 → 人生三時期與飛宮 → 吠陀瑜伽與靈魂角色星」三層切換閱讀，降低單頁資訊負荷。
          </p>
        </div>

        {/* 3-Lens Progressive Switcher (responsive flex-wrap, zero hidden scroll) */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="古典占星分層切換">
          <button
            type="button"
            role="tab"
            aria-selected={activeLens === "western_profection"}
            onClick={() => setActiveLens("western_profection")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              activeLens === "western_profection"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            幾何格局與小限（{patterns.length}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeLens === "dorotheus_lilly"}
            onClick={() => setActiveLens("dorotheus_lilly")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              activeLens === "dorotheus_lilly"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            三時期與飛宮鏈（{dorotheusAudit.flyingChains.length}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeLens === "vedic_jaimini"}
            onClick={() => setActiveLens("vedic_jaimini")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              activeLens === "vedic_jaimini"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Orbit className="w-3.5 h-3.5" />
            吠陀格局與角色星（{vedicAudit.yogas.length}）
          </button>
        </div>
      </div>

      {/* LAYER 1: Western Geometric Patterns + Hellenistic Annual Profections */}
      {activeLens === "western_profection" && (
        <div className="space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h4 className="text-xs sm:text-sm font-serif-editorial font-semibold tone-gold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                西洋星盤幾何格局（偵測到 {patterns.length} 組）
              </h4>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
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
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${pillCls}`}>
                          {pt.planets.join(" · ")}
                        </span>
                      </div>
                      <p className="text-[var(--text-main)]/90 leading-relaxed">{pt.summary}</p>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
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

          <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h4 className="text-xs sm:text-sm font-serif-editorial font-semibold tone-cinnabar flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                希臘古典年主星小限（Annual Profections · 五年滾動軸）
              </h4>
              <span className="px-2.5 py-0.5 rounded-full pill-cinnabar text-[length:var(--type-meta)] font-semibold">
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
                  <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                    <span className="font-mono font-bold text-[var(--text-main)]">{item.year}</span>
                    <span className="text-xs text-[var(--text-muted)]">{item.age} 歲</span>
                  </div>
                  <div className="font-serif-editorial font-semibold text-xs tone-gold mt-1">
                    第 {item.house} 宮・{item.sign}
                  </div>
                  <div className="text-xs text-[var(--text-muted)] mt-0.5">
                    年主星：{item.timeLord}
                  </div>
                </button>
              ))}
            </div>

            <div className="editorial-callout callout-gold text-[13px] leading-[1.8]">
              <strong className="tone-gold">
                {profectionOverview.current.year} 年度核心場域（第 {profectionOverview.current.house} 宮・{profectionOverview.current.sign}）：
              </strong>
              {profectionOverview.current.theme}。該年由「{profectionOverview.current.timeLord}」掌管流年節奏，可重點觀察本命與流年{profectionOverview.current.timeLord}的相位啟動時機。
            </div>
          </div>
        </div>
      )}

      {/* LAYER 2: Dorotheus Triplicity 3-Stage Rulers + William Lilly Flying House Chains */}
      {activeLens === "dorotheus_lilly" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                《占星五書》三分性三時期主星 × William Lilly 宮主飛宮鏈
              </h4>
              <p className="text-[13px] text-[var(--text-muted)] mt-0.5 leading-[1.8]">
                {dorotheusAudit.summary}
              </p>
            </div>
            <span className="text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full pill-gold font-semibold">
              {dorotheusAudit.sectLightLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
            {dorotheusAudit.stages.map((st) => (
              <div key={st.stageLabel} className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                <div className="flex items-center justify-between">
                  <span className="font-bold tone-gold">{st.stageLabel}</span>
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">{st.ageRange}</span>
                </div>
                <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  主星：{st.rulerZh}
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{st.note}</p>
              </div>
            ))}
          </div>

          {dorotheusAudit.flyingChains.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
              <div className="text-xs font-semibold text-[var(--text-main)]">
                William Lilly《Christian Astrology》核心宮主飛宮事件鏈
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                {dorotheusAudit.flyingChains.map((fc) => (
                  <div key={fc.ruleId} className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                    <div className="font-bold text-[var(--text-main)]">{fc.title}</div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{fc.classicalVerdict}</p>
                    <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">{fc.modernGuidance}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(() => {
            const sunP = chart.planets.find((p) => p.key === "sun");
            const isDay = sunP ? sunP.house >= 7 && sunP.house <= 12 : true;
            const hasRx = chart.planets.some((p) => p.plainMeaning.includes("逆"));
            const vbList = matchValensBonattiCanons(isDay, chart.sunSign, hasRx);
            return (
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-xs font-semibold text-[var(--text-main)]">
                  Valens《選集》× Ptolemy《四書》× Bonatti《天文之書》晝夜星盤與氣質實斷
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                  {vbList.map((vb) => (
                    <div key={vb.ruleId} className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold text-[var(--text-main)]">{vb.title}</span>
                        <span className="text-[length:var(--type-meta)] font-mono pill-indigo px-2 py-0.5 rounded-full font-semibold">
                          {vb.category}
                        </span>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{vb.classicalPrinciple}</p>
                      <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                        <strong className="tone-jade">現代落地：</strong>{vb.modernAction}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {(() => {
            const psychList = findAstroModernPsychInsights(chart.sunSign, chart.moonSign, ["土星", "行運", "合盤"], 2);
            const vedicModern = findModernFengShuiTakashimaVedicInsights("白話吠陀大運", [chart.sunSign, "大運"], 1)[0];
            return (
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-xs font-semibold text-[var(--text-main)]">
                  當代心理占星 × 行運實戰（Liz Greene · Robert Hand · Arroyo）與《生命之光》白話吠陀
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                  {psychList.map((ps) => (
                    <div key={ps.id} className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between gap-1.5 flex-wrap">
                        <span className="font-bold text-[var(--text-main)]">{ps.title}</span>
                        <span className="text-[length:var(--type-meta)] font-mono pill-gold px-2 py-0.5 rounded-full font-semibold">{ps.category}</span>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{ps.psychMechanism}</p>
                      <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                        <strong className="tone-jade">成長練習：</strong>{ps.growthAction}
                      </p>
                    </div>
                  ))}
                  {vedicModern && (
                    <div className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between gap-1.5 flex-wrap">
                        <span className="font-bold text-[var(--text-main)]">{vedicModern.title}</span>
                        <span className="text-[length:var(--type-meta)] font-mono pill-indigo px-2 py-0.5 rounded-full font-semibold">{vedicModern.sourceBook}</span>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{vedicModern.modernApplication}</p>
                      <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                        <strong className="tone-jade">當代步調：</strong>{vedicModern.practicalStep}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* LAYER 3: Vedic 22 BPHS Yogas + Jaimini 7 Chara Karakas */}
      {activeLens === "vedic_jaimini" && (
        <div className="space-y-5">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h4 className="text-xs sm:text-sm font-serif-editorial font-semibold tone-indigo flex items-center gap-1.5">
                <Orbit className="w-3.5 h-3.5" />
                印度吠陀《BPHS》古典瑜伽格局（Lahiri 恆星制 · 命中 {vedicAudit.yogas.length} 組）
              </h4>
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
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
                      <span className="px-2 py-0.5 rounded-full pill-gold text-xs font-semibold">
                        {yg.category}
                      </span>
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{yg.classicalRule}</div>
                    <p className="text-[var(--text-main)]/90 leading-relaxed">
                      {yg.modernInterpretation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  印度吠陀《Jaimini Sutras》七大角色星（Chara Karakas）
                </h4>
                <p className="text-[13px] text-[var(--text-muted)] mt-0.5 leading-[1.8]">
                  {jaiminiAudit.summary}
                </p>
              </div>
              <span className="text-[length:var(--type-meta)] font-mono px-2.5 py-0.5 rounded-full pill-indigo font-semibold">
                AK 靈魂星：{jaiminiAudit.atmakaraka.planetZh} {jaiminiAudit.atmakaraka.siderealDegreeInSign}°
              </span>
            </div>

            <div className="editorial-callout callout-jade text-[13px] leading-[1.8]">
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
                    <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">{k.siderealDegreeInSign}°</span>
                  </div>
                  <div className="font-bold text-[var(--text-main)]">{k.planetZh}</div>
                  <div className="text-[11.5px] text-[var(--text-muted)] truncate">{k.role.nameZh.split("（")[0]}</div>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              {jaiminiAudit.karakas.map((k) =>
                k.planetReading ? (
                  <ClassicalProseBlock
                    key={`jkr-${k.role.code}`}
                    canon={`${k.role.code} × ${k.planetZh}`}
                    citation={k.planetReading.citation}
                    bridge={k.planetReading.reading}
                    collapsibleCanon
                  />
                ) : null,
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
