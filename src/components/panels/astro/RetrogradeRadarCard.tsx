"use client";

import React, { useState } from "react";
import type { LiveRetrogradeRadar } from "@/lib/types";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Orbit,
  Radio,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export function RetrogradeRadarCard({
  radar,
}: {
  radar?: LiveRetrogradeRadar;
}) {
  const [showAllPlanets, setShowAllPlanets] = useState(true);

  if (!radar) return null;

  const { mercury, planets, retrogradeCount, natalRetrogradePlanets, computedDate } = radar;
  const { personalImpact } = mercury;

  const isRetro = mercury.phase === "retrograde";
  const isShadow = mercury.phase === "pre_shadow" || mercury.phase === "post_shadow";

  const statusTone = isRetro
    ? {
        badge: "pill-cinnabar",
        callout: "callout-cinnabar",
        border: "border-[var(--accent-cinnabar)]/45",
        icon: AlertTriangle,
        iconClass: "tone-cinnabar",
      }
    : isShadow
    ? {
        badge: "pill-gold",
        callout: "callout-gold",
        border: "border-[var(--accent-gold)]/45",
        icon: Clock,
        iconClass: "tone-gold",
      }
    : {
        badge: "pill-jade",
        callout: "callout-jade",
        border: "border-[var(--accent-jade)]/40",
        icon: CheckCircle2,
        iconClass: "tone-jade",
      };

  const StatusIcon = statusTone.icon;

  return (
    <section
      className={`antique-frame rounded-xl p-4 sm:p-5 space-y-4 ${statusTone.border}`}
      aria-label="水星逆行與即時行星順逆雷達"
    >
      {/* Top Status Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`tag-verdict ${statusTone.badge} text-xs`}>
              <StatusIcon className="w-3.5 h-3.5" />
              {mercury.statusBadge}
            </span>
            <span className="tag-slip text-xs font-mono">
              ☿ {mercury.sign} {mercury.degree}° · 第 {personalImpact.natalHouse} 宮
            </span>
            <span
              className={`tag-slip text-xs font-semibold ${
                personalImpact.impactLevel === "高度有感"
                  ? "pill-cinnabar"
                  : personalImpact.impactLevel === "中度提醒"
                  ? "pill-gold"
                  : "pill-jade"
              }`}
            >
              對你：{personalImpact.impactLevel}
            </span>
            {personalImpact.isNatalMercuryRetrograde && (
              <span className="tag-slip pill-indigo text-xs font-semibold">
                本命水逆體質 ℞
              </span>
            )}
          </div>
          <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)] flex items-center gap-1.5 pt-0.5">
            <Radio className={`w-4 h-4 shrink-0 ${statusTone.iconClass}`} />
            即時水逆與天象順逆雷達
            <span className="text-[length:var(--type-meta)] font-mono font-normal text-[var(--text-muted)]">
              （天文星曆實算 · {computedDate}）
            </span>
          </h3>
        </div>

        {/* Countdown or Progress Pill */}
        <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
          {isRetro && mercury.currentWindow ? (
            <div className="surface-elevated rounded-xl px-3 py-1.5 border border-[var(--accent-cinnabar)]/30 space-y-1 min-w-[180px]">
              <div className="flex items-center justify-between gap-2 text-[length:var(--type-meta)] font-semibold">
                <span className="tone-cinnabar">剩餘 {mercury.currentWindow.daysRemaining} 天出逆</span>
                <span className="font-mono text-[var(--text-muted)]">{mercury.currentWindow.progressPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent-cinnabar)] transition-all"
                  style={{ width: `${mercury.currentWindow.progressPct}%` }}
                />
              </div>
              <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                {mercury.currentWindow.startDate} → {mercury.currentWindow.endDate}
              </div>
            </div>
          ) : mercury.nextWindow ? (
            <div className="surface-elevated rounded-xl px-3 py-1.5 border border-[var(--border-subtle)] text-right">
              <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
                距下次水逆還有{" "}
                <span className={isShadow ? "tone-gold font-mono" : "tone-jade font-mono"}>
                  {mercury.nextWindow.daysUntilStart}
                </span>{" "}
                天
              </div>
              <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                {mercury.nextWindow.startDate} 起（{mercury.nextWindow.sign}）
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Personal Impact Verdict & Hit Planets */}
      <div className={`editorial-callout ${statusTone.callout} space-y-2`}>
        <p className="text-[13px] sm:text-[13.5px] leading-[1.8] text-[var(--text-main)]">
          {personalImpact.headline}
        </p>

        {personalImpact.hitNatalPlanets.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 tone-gold" />
              行運水星正引動你的本命星：
            </span>
            {personalImpact.hitNatalPlanets.map((hit) => (
              <span key={hit} className="tag-slip pill-gold text-xs font-semibold">
                {hit}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 3 Personalized House Survival Tips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {personalImpact.survivalTips.map((tip, idx) => (
          <div
            key={idx}
            className="surface-elevated rounded-xl px-3 py-2.5 border border-[var(--border-soft)] flex items-start gap-2"
          >
            <span className="tag-metric text-[length:var(--type-meta)] px-1.5 py-0.5 pill-indigo shrink-0 mt-0.5">
              0{idx + 1}
            </span>
            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">{tip}</p>
          </div>
        ))}
      </div>

      {/* Full 8-Planet Retrograde Strip + Natal Retrograde Summary */}
      <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-serif-editorial font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
              <Orbit className="w-3.5 h-3.5 tone-indigo" />
              八大行星即時順逆狀態
            </span>
            <span className={`tag-slip text-xs font-semibold ${retrogradeCount > 0 ? "pill-cinnabar" : "pill-jade"}`}>
              目前天象 {retrogradeCount} 顆逆行中
            </span>
            {natalRetrogradePlanets.length > 0 ? (
              <span className="tag-slip pill-indigo text-xs">
                <ShieldCheck className="w-3 h-3" />
                你本命盤含 {natalRetrogradePlanets.length} 顆逆行星
              </span>
            ) : (
              <span className="tag-slip text-xs text-[var(--text-muted)]">
                本命盤全行星順行
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowAllPlanets((v) => !v)}
            className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer"
          >
            {showAllPlanets ? "收合行星表" : "展開八大行星"}
            {showAllPlanets ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showAllPlanets && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {planets.map((p) => (
              <div
                key={p.key}
                className={`rounded-xl p-2.5 border transition-colors ${
                  p.isRetrograde
                    ? "surface-elevated border-[var(--accent-cinnabar)]/45"
                    : p.isStationary
                    ? "surface-elevated border-[var(--accent-gold)]/45"
                    : "surface-elevated border-[var(--border-soft)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-semibold text-xs text-[var(--text-main)] flex items-center gap-1">
                    <span className={p.isRetrograde ? "tone-cinnabar" : "tone-indigo"}>{p.symbol}</span>
                    {p.name}
                  </span>
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                      p.isRetrograde
                        ? "pill-cinnabar"
                        : p.isStationary
                        ? "pill-gold"
                        : "pill-jade"
                    }`}
                  >
                    {p.statusLabel}
                  </span>
                </div>
                <div className="text-xs font-mono text-[var(--text-main)]/85 mt-1">
                  {p.sign.replace("座", "")} {p.degree}° · 第{p.natalHouse}宮
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5" title={p.domainNote}>
                  {p.domainNote}
                </div>
              </div>
            ))}
          </div>
        )}

        {natalRetrogradePlanets.length > 0 && showAllPlanets && (
          <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)] text-[var(--text-muted)] pt-0.5">
            <span className="font-semibold text-[var(--text-main)]">你的本命逆行行星：</span>
            {natalRetrogradePlanets.map((np) => (
              <span key={np} className="tag-slip text-[length:var(--type-meta)]">
                {np}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
