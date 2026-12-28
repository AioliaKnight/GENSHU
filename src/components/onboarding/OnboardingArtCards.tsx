"use client";

import React from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { SongCornerMarks } from "@/components/common/EditorialPrimitives";
import { TactileFolioCard } from "@/components/common/TactileFolioCard";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  extractMingPalaceLabel,
  getElementLatinMeta,
  type MonographCardVariant,
} from "@/lib/renderers/onboardingMonographRenderer";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Pure SVG Stipple / Halftone Celestial Orbit Ring
 * Evokes analog broadsheet print & contemporary astrological monograph craftsmanship.
 */
function StippleCelestialGlyph({
  size = 164,
  animated = true,
}: {
  size?: number;
  animated?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const shouldAnimate = animated && !prefersReduced;

  const dots: Array<{ x: number; y: number; r: number; opacity: number; accent: boolean }> = [];
  const rings = [
    { radius: 74, count: 44 },
    { radius: 60, count: 32 },
    { radius: 46, count: 22 },
  ];
  rings.forEach((ring, ri) => {
    for (let i = 0; i < ring.count; i++) {
      const angle = (i / ring.count) * Math.PI * 2 + ri * 0.24;
      dots.push({
        x: Number((100 + Math.cos(angle) * ring.radius).toFixed(2)),
        y: Number((100 + Math.sin(angle) * ring.radius).toFixed(2)),
        r: (i + ri) % 4 === 0 ? 1.55 : 0.9,
        opacity: Number((0.2 + ((i * 5 + ri * 3) % 5) * 0.08).toFixed(2)),
        accent: (i + ri) % 11 === 0,
      });
    }
  });

  return (
    <m.svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className="pointer-events-none select-none"
      initial={shouldAnimate ? { opacity: 0, scale: 0.88, rotate: -18 } : false}
      animate={
        shouldAnimate
          ? { opacity: 1, scale: 1, rotate: 342 }
          : { opacity: 1, scale: 1 }
      }
      transition={
        shouldAnimate
          ? {
              opacity: { duration: 0.65, ease: SONG_EASE },
              scale: { duration: 0.75, ease: SONG_EASE },
              rotate: { duration: 96, repeat: Infinity, ease: "linear" },
            }
          : { duration: 0 }
      }
    >
      <circle
        cx="100"
        cy="100"
        r="86"
        fill="none"
        stroke="var(--border-strong)"
        strokeWidth="0.7"
        strokeDasharray="2 5"
      />
      <circle
        cx="100"
        cy="100"
        r="93"
        fill="none"
        stroke="var(--accent-gold)"
        strokeOpacity="0.22"
        strokeWidth="0.6"
      />
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={d.accent ? "var(--accent-cinnabar)" : "var(--text-main)"}
          fillOpacity={d.opacity}
        />
      ))}
      <line x1="100" y1="6" x2="100" y2="18" stroke="var(--accent-gold)" strokeWidth="1" />
      <line x1="100" y1="182" x2="100" y2="194" stroke="var(--accent-gold)" strokeWidth="1" />
      <line x1="6" y1="100" x2="18" y2="100" stroke="var(--accent-gold)" strokeWidth="1" />
      <line x1="182" y1="100" x2="194" y2="100" stroke="var(--accent-gold)" strokeWidth="1" />
    </m.svg>
  );
}

/**
 * Pure Hairline 6-Axis Constellation Geometry SVG for Card III
 * Animates polygon bloom & clockwise cinnabar star-node illumination.
 */
function HarmonicConstellationSvg({
  axes,
}: {
  axes: { key: string; shortLabel: string; score: number }[];
}) {
  const prefersReduced = useReducedMotion();
  const cx = 130;
  const cy = 112;
  const maxR = 72;
  const dims = axes.slice(0, 6);

  const polygonPoints = (scaleOrScores: number | number[]) =>
    dims
      .map((d, i) => {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / dims.length;
        const ratio =
          typeof scaleOrScores === "number"
            ? scaleOrScores
            : Math.max(0.22, Math.min(1, scaleOrScores[i] / 100));
        const x = cx + Math.cos(angle) * maxR * ratio;
        const y = cy + Math.sin(angle) * maxR * ratio;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

  return (
    <svg
      viewBox="0 0 260 224"
      className="w-full max-w-[260px] mx-auto"
      role="img"
      aria-label="東西十脈六維幾何星圖"
    >
      {[0.36, 0.68, 1].map((s) => (
        <polygon
          key={s}
          points={polygonPoints(s)}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="0.9"
        />
      ))}
      {dims.map((_, i) => {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / dims.length;
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={(cx + Math.cos(angle) * maxR).toFixed(1)}
            y2={(cy + Math.sin(angle) * maxR).toFixed(1)}
            stroke="var(--border-subtle)"
            strokeWidth="0.7"
            strokeDasharray="2 3"
          />
        );
      })}
      <polygon
        points={polygonPoints(dims.map((d) => d.score))}
        fill="color-mix(in srgb, var(--accent-brand) 14%, transparent)"
        stroke="var(--accent-brand)"
        strokeWidth="1.6"
        className={prefersReduced ? "" : "genshu-constellation-bloom"}
      />
      {dims.map((d, i) => {
        const angle = -Math.PI / 2 + (i * Math.PI * 2) / dims.length;
        const ratio = Math.max(0.22, Math.min(1, d.score / 100));
        const px = cx + Math.cos(angle) * maxR * ratio;
        const py = cy + Math.sin(angle) * maxR * ratio;
        const lx = cx + Math.cos(angle) * (maxR + 22);
        const ly = cy + Math.sin(angle) * (maxR + 18);
        return (
          <g key={d.key}>
            <m.circle
              cx={px}
              cy={py}
              r="3.2"
              fill="var(--accent-cinnabar)"
              initial={prefersReduced ? false : { opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.32,
                delay: prefersReduced ? 0 : 0.24 + i * 0.06,
                ease: SONG_EASE,
              }}
              style={{ transformOrigin: `${px}px ${py}px` }}
            />
            <m.text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="central"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.35,
                delay: prefersReduced ? 0 : 0.2 + i * 0.05,
                ease: SONG_EASE,
              }}
              className="fill-[var(--text-main)] text-[length:var(--type-meta)] font-semibold"
            >
              {d.shortLabel}
            </m.text>
          </g>
        );
      })}
    </svg>
  );
}

export function OnboardingArtCards({
  analysis,
  variant,
  userName,
  birthSummary,
  cityShort,
}: {
  analysis: UnifiedAnalysisResponse;
  variant: MonographCardVariant;
  userName: string;
  birthSummary: string;
  cityShort: string;
}) {
  const prefersReduced = useReducedMotion();
  const elMeta = getElementLatinMeta(analysis.bazi.dayMaster.element);
  const mingLabel = extractMingPalaceLabel(analysis);
  const dayMasterFull = `${analysis.bazi.dayMaster.gan}${analysis.bazi.dayMaster.element}`;
  const couplet = analysis.masterSynthesis.poeticCouplet;
  const doList = (analysis.personalProfile.practicalTopDo ?? []).slice(0, 3);
  const dontList = (analysis.personalProfile.practicalTopDont ?? []).slice(0, 3);
  const keywords = analysis.personalProfile.coreKeywords.slice(0, 4);

  return (
    <TactileFolioCard maxTilt={3.2}>
    <AnimatePresence mode="wait" initial={false}>
      <m.article
        key={variant}
        initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.985 }}
        transition={{ duration: 0.42, ease: SONG_EASE }}
        className="relative antique-frame ritual-corner-frame rounded-2xl overflow-hidden bg-[var(--bg-card)]"
      >
        <SongCornerMarks size="sm" className="z-20" />
        {/* Top Celadon Editorial Hairline Sweep */}
        <m.div
          aria-hidden="true"
          initial={prefersReduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.58, ease: SONG_EASE }}
          style={{ transformOrigin: "left center" }}
          className="h-[3px] w-full bg-[var(--accent-brand)]"
        />

        <div className="relative z-10 p-5 sm:p-6 space-y-5">
          {/* Archival Issue Metadata Strip */}
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)] text-[length:var(--type-meta)] font-mono tracking-[0.14em] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2 tone-gold font-bold">
              <span>
                {variant === "origin"
                  ? "NO. 01 · ORIGIN SEAL"
                  : variant === "axiom"
                  ? "NO. 02 · DAILY AXIOM"
                  : "NO. 03 · TEN-PULSE HARMONIC"}
              </span>
            </span>
            <span className="truncate">
              {cityShort} · 真太陽時 {analysis.bazi.trueSolar.trueSolarTime}
            </span>
          </div>

          {/* CARD I: ORIGIN SEAL — Monumental Typography + Stipple Halo + 3-Seal Broadsheet Strip */}
          {variant === "origin" && (
            <div className="space-y-5 text-center">
              <div className="relative py-5 flex flex-col items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-center">
                  <StippleCelestialGlyph size={190} />
                </div>
                <div className="relative z-10 space-y-1.5">
                  <m.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08, ease: SONG_EASE }}
                    className="text-[length:var(--type-meta)] font-mono tracking-[0.22em] text-[var(--text-muted)] uppercase"
                  >
                    {elMeta.latin}
                  </m.div>
                  <div className="relative inline-flex items-start justify-center">
                    <m.span
                      initial={prefersReduced ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.55, delay: 0.14, ease: SONG_EASE }}
                      className="font-serif-editorial text-6xl sm:text-7xl font-bold tracking-[0.06em] text-[var(--text-main)] leading-none"
                    >
                      {dayMasterFull}
                    </m.span>
                    <m.span
                      aria-hidden="true"
                      initial={prefersReduced ? false : { opacity: 0, scale: 2.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 22,
                        delay: prefersReduced ? 0 : 0.34,
                      }}
                      className="w-2.5 h-2.5 rounded-full bg-[var(--accent-cinnabar)] mt-1 ml-1"
                    />
                  </div>
                  <m.div
                    initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.24, ease: SONG_EASE }}
                    className="font-serif-editorial text-sm sm:text-base font-bold tone-brand pt-1"
                  >
                    {analysis.masterSynthesis.archetypeTitle || elMeta.motto}
                  </m.div>
                </div>
              </div>

              <m.p
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.3, ease: SONG_EASE }}
                className="font-serif-editorial text-[13px] sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.8] max-w-[34ch] mx-auto"
              >
                {analysis.personalProfile.personaTagline || couplet.join("，")}
              </m.p>

              {/* 3-Column Hairline Seal Strip (Staggered Reveal) */}
              <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-3.5 text-center">
                {[
                  {
                    label: "八字格局",
                    primary: analysis.bazi.dayMaster.patternName,
                    sub: `喜 ${analysis.bazi.dayMaster.xiYong.join("・")}`,
                  },
                  {
                    label: "紫微命宮",
                    primary: mingLabel,
                    sub: analysis.ziwei.fiveElementsClass,
                  },
                  {
                    label: "星盤三印",
                    primary: analysis.natalChart.sunSign,
                    sub: `月${analysis.natalChart.moonSign} · 升${analysis.natalChart.ascendantSign}`,
                  },
                ].map((col, idx) => (
                  <m.div
                    key={col.label}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.36,
                      delay: prefersReduced ? 0 : 0.34 + idx * 0.08,
                      ease: SONG_EASE,
                    }}
                    className="px-1.5 space-y-1 min-w-0"
                  >
                    <div className="text-[length:var(--type-meta)] font-mono tracking-[0.12em] tone-gold font-semibold">
                      {col.label}
                    </div>
                    <div className="font-serif-editorial text-xs sm:text-sm font-semibold text-[var(--text-main)] truncate">
                      {col.primary}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      {col.sub}
                    </div>
                  </m.div>
                ))}
              </div>
            </div>
          )}

          {/* CARD II: DAILY AXIOM — Broadsheet Monumental Quote + Do / Don't Ledger */}
          {variant === "axiom" && (
            <div className="space-y-5 text-left">
              <div className="space-y-2.5 pt-1">
                <m.div
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: SONG_EASE }}
                  className="text-xs font-mono tracking-[0.16em] tone-brand font-semibold"
                >
                  {userName} · {analysis.masterSynthesis.currentPhaseTag}
                </m.div>
                <blockquote className="font-serif-editorial text-xl sm:text-2xl font-bold tracking-[0.03em] text-[var(--text-main)] leading-[1.58]">
                  <m.span
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.08, ease: SONG_EASE }}
                    className="block"
                  >
                    「{couplet[0]}，
                  </m.span>
                  <m.span
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: 0.18, ease: SONG_EASE }}
                    className="block"
                  >
                    {couplet[1]}。」
                  </m.span>
                </blockquote>
              </div>

              <div className="grid grid-cols-2 divide-x divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-4">
                <m.div
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.24, ease: SONG_EASE }}
                  className="pr-3 space-y-2"
                >
                  <div className="text-[length:var(--type-meta)] font-mono tracking-[0.16em] tone-brand font-semibold">
                    宜 · DO
                  </div>
                  <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] leading-snug">
                    {(doList.length > 0 ? doList : ["聚焦核心優勢", "保持固定節律", "留白深度思考"]).map(
                      (item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="tone-brand font-mono text-[length:var(--type-meta)] mt-0.5">·</span>
                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </m.div>

                <m.div
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, delay: 0.32, ease: SONG_EASE }}
                  className="pl-3.5 space-y-2"
                >
                  <div className="text-[length:var(--type-meta)] font-mono tracking-[0.16em] tone-cinnabar font-semibold">
                    忌 · DON&apos;T
                  </div>
                  <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] leading-snug">
                    {(dontList.length > 0 ? dontList : ["多頭分散心力", "情緒化決策", "過度透支體力"]).map(
                      (item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="tone-cinnabar font-mono text-[length:var(--type-meta)] mt-0.5">·</span>
                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </m.div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                <span>喜用：{analysis.bazi.dayMaster.xiYong.join("・")}</span>
                <span>
                  人類圖：{analysis.humanDesign.type} {analysis.humanDesign.profile}
                </span>
              </div>
            </div>
          )}

          {/* CARD III: TEN-PULSE HARMONIC — Vector Constellation Polygon + Resonance Stamp */}
          {variant === "harmonic" && (
            <div className="space-y-4 text-center">
              <HarmonicConstellationSvg axes={analysis.masterSynthesis.radarAxes} />

              <m.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.24, ease: SONG_EASE }}
                className="space-y-1"
              >
                <div className="text-[length:var(--type-meta)] font-mono tracking-[0.18em] text-[var(--text-muted)]">
                  EAST × WEST RESONANCE
                </div>
                <div className="font-serif-editorial text-4xl font-bold text-[var(--text-main)] tabular-nums">
                  {analysis.crossVerification.overallResonanceScore}
                  <span className="text-lg font-normal text-[var(--text-muted)] ml-0.5">%</span>
                </div>
                <div className="text-xs font-semibold tone-brand">
                  {analysis.crossVerification.smartArbitration?.overallActionPosture ||
                    analysis.masterSynthesis.overallGrade}
                </div>
              </m.div>

              {keywords.length > 0 && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                  {keywords.map((kw, idx) => (
                    <m.span
                      key={kw}
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: prefersReduced ? 0 : 0.32 + idx * 0.05,
                        ease: SONG_EASE,
                      }}
                      className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)] font-medium"
                    >
                      {kw}
                    </m.span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Archival Colophon Footer */}
          <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center rounded-full p-1 border border-[var(--accent-gold)]/30 bg-[var(--bg-card-elevated)]/70"><BrandEmblem size={26} kiln="flagship" /></span>
              <div className="min-w-0 text-left">
                <div className="font-serif-editorial text-xs font-semibold text-[var(--text-main)] tracking-[0.06em]">
                  GENSHU · 玄樞
                </div>
                <div className="text-[11.5px] font-mono text-[var(--text-muted)] truncate">
                  {userName} · {birthSummary}
                </div>
              </div>
            </div>
            <span className="text-[length:var(--type-meta)] font-mono tracking-[0.14em] tone-gold shrink-0">
              genshu.app
            </span>
          </div>
        </div>
      </m.article>
    </AnimatePresence>
    </TactileFolioCard>
  );
}
