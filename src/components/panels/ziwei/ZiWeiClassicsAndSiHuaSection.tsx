"use client";

import React, { useMemo, useState } from "react";
import type { ZiWeiResult } from "@/lib/types";
import { analyzeZiWeiFlyingStarMaster } from "@/lib/engines/ziweiFlyingStarMasterEngine";
import type { PlanTier } from "@/lib/entitlements";
import { PaywallGate } from "@/components/common/PaywallGate";
import { MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionPrimitives";
import { matchZiWeiClassicalVerses } from "@/lib/data/ziweiClassicsCanonDB";
import { auditZiweiDualStars } from "@/lib/data/ziweiDualStar24DB";
import { auditZhongzhouSixtySystem } from "@/lib/data/ziweiSixtyStarSystemsDB";
import { matchTaiweiGusuiCanons } from "@/lib/data/ziweiTaiweiGusuiCanonDB";
import { findZiweiQintianInsights } from "@/lib/data/ziweiQintianZihuaModernDB";
import { computeZiWeiFlyingSiHua } from "@/lib/data/ziweiSiHuaFeiXingDB";
import { buildZiWeiSixDomainsV2 } from "@/lib/data/ziweiSixDomainsDB";
import {
  summarizeChartAdjectiveStars,
  type ZiWeiAdjectiveCategory,
} from "@/lib/data/ziweiAdjectiveStarsDB";
import { AlertTriangle, BookOpen, Orbit, ShieldAlert, Sparkles, Target } from "lucide-react";
import {
  getAdjectivePillClass,
  getAdjectiveToneTextClass,
  normalizePalaceKey,
  type DeepStudioTab,
  type FlyingScope,
} from "./ziweiHelpers";

export interface ZiWeiClassicsAndSiHuaSectionProps {
  ziwei: ZiWeiResult;
  tier: PlanTier;
  mingIdx: number;
  decadalMingIdx: number;
  onUpgradeClick: () => void;
  onJumpToPalaceAndFocus: (idx: number) => void;
}

export function ZiWeiClassicsAndSiHuaSection({
  ziwei,
  tier,
  mingIdx,
  decadalMingIdx,
  onUpgradeClick,
  onJumpToPalaceAndFocus,
}: ZiWeiClassicsAndSiHuaSectionProps) {
  const [studioTab, setStudioTab] = useState<DeepStudioTab>("six_domains");
  const [flyingScope, setFlyingScope] = useState<FlyingScope>("ming");
  const [classicFilter, setClassicFilter] = useState<string>("全部");
  const [classicLens, setClassicLens] = useState<"verses" | "dual24" | "zhongzhou">("verses");

  // Six-Domain Life Synthesis Dossier (事業/財富/感情/遷移/福德/田宅 — Topic-Pure V2)
  const sixDomains = useMemo(() => buildZiWeiSixDomainsV2(ziwei), [ziwei]);

  // Matched Classical Verses (《全書・骨髓賦／太微賦》× 倪海廈《天紀》)
  const canonMatch = useMemo(() => matchZiWeiClassicalVerses(ziwei.palaces), [ziwei.palaces]);

  // Full-Chart 24 Classical Dual-Star Conjunction Audit (《紫微斗數全書・諸星問答論》)
  const dualStarAudit = useMemo(() => auditZiweiDualStars(ziwei.palaces), [ziwei.palaces]);

  // Zhongzhou 60-Star System 3-Stage Evolution Audit (王亭之《中州派六十星系》)
  const zhongzhouAudit = useMemo(() => auditZhongzhouSixtySystem(ziwei.palaces), [ziwei.palaces]);

  // Full-Chart 38 Adjective Stars & Original Palace Atlas
  const chartAdjOverview = useMemo(
    () => summarizeChartAdjectiveStars(ziwei.palaces),
    [ziwei.palaces]
  );

  // Three-Scope Northern-School Flying SiHua (本命宮干 / 大限宮干 / 流年干)
  const flyingTriad = useMemo(() => {
    const decP = ziwei.palaces[decadalMingIdx] || ziwei.palaces[mingIdx];
    const decFly = computeZiWeiFlyingSiHua(
      ziwei.palaces,
      `大限命宮干（${decP.heavenlyStem}${decP.earthlyBranch}・${normalizePalaceKey(decP.name)}）`,
      decP.name,
      decP.heavenlyStem
    );
    return {
      ming: ziwei.flyingSiHua?.mingPalace || null,
      decadal: decFly,
      yearly: ziwei.flyingSiHua?.yearly || null,
    };
  }, [ziwei.palaces, ziwei.flyingSiHua, decadalMingIdx, mingIdx]);

  const flyingMaster = useMemo(() => analyzeZiWeiFlyingStarMaster(ziwei), [ziwei]);

  const activeFlyingData =
    flyingScope === "decadal"
      ? flyingTriad.decadal
      : flyingScope === "yearly"
      ? flyingTriad.yearly
      : flyingTriad.ming;

  const classicCategories = useMemo(() => {
    const cats = Array.from(new Set(canonMatch.matched.map((v) => v.category)));
    return ["全部", ...cats];
  }, [canonMatch.matched]);

  const filteredVerses = useMemo(() => {
    if (classicFilter === "全部") return canonMatch.matched;
    return canonMatch.matched.filter((v) => v.category === classicFilter);
  }, [canonMatch.matched, classicFilter]);

  return (
    <section className="antique-frame rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
            <Orbit className="w-4 h-4 tone-cinnabar" />
            紫微深研工作台
          </h4>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            整合六大人生面向專論、三代飛星四化軌跡與《全書》實盤命中原典，互補不重複。
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-xl p-1 surface-elevated border border-[var(--border-subtle)] text-xs gap-1">
          <button
            type="button"
            onClick={() => setStudioTab("six_domains")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              studioTab === "six_domains"
                ? "btn-imperial "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            六大人生專論
          </button>
          <button
            type="button"
            onClick={() => setStudioTab("flying_timing")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              studioTab === "flying_timing"
                ? "btn-imperial "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            飛星四化 × 風險閥
            {ziwei.huaJiAlerts.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[11.5px] bg-black/15">
                {ziwei.huaJiAlerts.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setStudioTab("adjectives_gods")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              studioTab === "adjectives_gods"
                ? "btn-imperial "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            全盤雜曜 × 神煞
            <span className="px-1.5 py-0.5 rounded-full text-[11.5px] bg-black/15 tabular-nums">
              {chartAdjOverview.totalAdjectiveCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setStudioTab("classics")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all ${
              studioTab === "classics"
                ? "btn-imperial "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            《全書》古賦原典
            <span className="px-1.5 py-0.5 rounded-full text-[11.5px] bg-black/15">
              {canonMatch.matched.length}
            </span>
          </button>
        </div>
      </div>

      {/* STUDIO TAB 1: Six Life Domains Thematic Synthesis (Topic-Pure V2) */}
      {studioTab === "six_domains" && (
        <MotionStaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {sixDomains.map((d) => {
            const badgeTone =
              d.tone === "jade"
                ? "pill-jade"
                : d.tone === "cinnabar"
                ? "pill-cinnabar"
                : d.tone === "indigo"
                ? "pill-indigo"
                : "pill-gold";
            return (
              <MotionStaggerItem key={d.id}>
                <article className="surface-card card-interactive rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5 h-full flex flex-col justify-between text-xs">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                          {d.label}
                          <span className="ml-1.5 text-[11px] font-normal text-[var(--text-muted)]">
                            · {d.palaceName}
                          </span>
                        </div>
                        <div className="text-[11px] tone-cinnabar font-bold mt-0.5">
                          {d.starsLabel}
                        </div>
                      </div>
                      <span className={`tag-slip text-xs font-bold shrink-0 ${badgeTone}`}>
                        {d.headline}
                      </span>
                    </div>

                    {d.signalBadges.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {d.signalBadges.map((sig) => (
                          <span
                            key={sig}
                            className="text-xs px-1.5 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] font-semibold"
                          >
                            {sig}
                          </span>
                        ))}
                      </div>
                    )}

                    <p className="text-[11.5px] leading-[1.72] text-[var(--text-main)]/92">
                      {d.summary}
                    </p>

                    <div className="space-y-1.5 text-[11px] pt-1 border-t border-[var(--border-subtle)]/70">
                      <div className="rounded-lg px-2.5 py-1.5 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/18 leading-relaxed text-[var(--text-main)]/92">
                        <strong className="tone-jade">✦ 優勢：</strong>
                        {d.strength}
                      </div>
                      <div className="rounded-lg px-2.5 py-1.5 bg-[var(--accent-cinnabar)]/6 border border-[var(--accent-cinnabar)]/18 leading-relaxed text-[var(--text-main)]/92">
                        <strong className="tone-cinnabar">▸ 留意：</strong>
                        {d.watchout}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--border-subtle)]/70 space-y-1.5">
                    <p className="text-[11px] leading-relaxed tone-indigo font-medium">
                      ▸ {d.action}
                    </p>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => onJumpToPalaceAndFocus(d.palaceIndex)}
                        className="text-xs font-bold tone-cinnabar hover:underline cursor-pointer"
                      >
                        定位{d.palaceName} ▸
                      </button>
                    </div>
                  </div>
                </article>
              </MotionStaggerItem>
            );
          })}
        </MotionStaggerGrid>
      )}

      {/* STUDIO TAB 2: Unified Northern-School Flying SiHua (本命/大限/流年) + Hua Ji Alerts & Empty Palaces */}
      {studioTab === "flying_timing" && (
        <div className="space-y-4">
          {/* 3-Scope Flying-Star SiHua Tracer */}
          <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="section-kicker tone-cinnabar">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cinnabar)]" />
                北派飛星四化三代追蹤（點擊卡片直接跳宮）
              </div>
              <div className="inline-flex rounded-lg p-0.5 surface-elevated border border-[var(--border-subtle)] text-[11px]">
                {(
                  [
                    ["ming", "本命宮干飛星"],
                    ["decadal", "大限宮干飛星"],
                    ["yearly", `${ziwei.targetYearInfo.year}流年干飛星`],
                  ] as const
                ).map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setFlyingScope(k)}
                    className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-all ${
                      flyingScope === k
                        ? "btn-imperial "
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {activeFlyingData && (
              <>
                <div className="text-[11.5px] text-[var(--text-main)]/92 leading-relaxed">
                  {activeFlyingData.summary}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {activeFlyingData.traces.map((tr) => {
                    const toneCls =
                      tr.sihua === "化祿"
                        ? "callout-jade"
                        : tr.sihua === "化權"
                        ? "callout-gold"
                        : tr.sihua === "化科"
                        ? "callout-indigo"
                        : "callout-cinnabar";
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
                        key={`${flyingScope}-${tr.sihua}-${tr.star}`}
                        type="button"
                        onClick={() => {
                          const target = ziwei.palaces.find((p) => p.name === tr.targetPalace);
                          if (target) onJumpToPalaceAndFocus(target.index);
                        }}
                        className={`editorial-callout ${toneCls} text-left space-y-1.5 cursor-pointer hover:border-[var(--border-strong)] transition-all active:scale-[0.99]`}
                      >
                        <div className="flex items-center justify-between gap-1 flex-wrap">
                          <span className={`tag-slip ${badgeCls} text-[11.5px] font-bold`}>
                            {tr.sihua} · {tr.star}
                          </span>
                          <span className="font-mono text-xs font-bold text-[var(--text-main)]">
                            → {tr.targetPalaceShort}
                            {tr.isSelfTransform ? "（自化）" : tr.clashPalace ? ` 沖${tr.clashPalace}` : ""}
                          </span>
                        </div>
                        <div className="font-bold text-[11px] text-[var(--text-main)] leading-snug">
                          {tr.classicalCue}
                        </div>
                        <p className="text-xs leading-[1.6] text-[var(--text-muted)]">
                          {tr.actionTip}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Hua Ji Chong Alerts & Empty Palaces (Commercial Pro Gate) */}
          <PaywallGate
            tier={tier}
            feature="ziwei_huaji_alerts"
            title="解鎖本命 × 大限 × 流年「化忌疊沖」年度風險警報"
            description="提前辨識今年最容易出狀況的宮位軸線與空宮借星折算影響，讓你在關鍵決策前做好避險準備。"
            bullets={[
              "自動偵測雙化忌疊沖與流年引動本命化忌軸線",
              "量化年度時空壓力指數（0–100）與具體行動建議",
              "完整列出十二宮空宮借星清單與 70% 能量調整標記",
            ]}
            onUpgradeClick={onUpgradeClick}
          >
            {/* Northern-School 12-Palace Self-Hua (離心/向心自化) + Lu-Ji Clash + Double-Ji Bracket */}
            <div className="surface-card rounded-xl p-4 space-y-3 border border-[var(--accent-gold)]/30 mb-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h5 className="font-serif-editorial font-bold text-sm tone-brand">
                  北派飛星・十二宮離心／向心自化與祿忌夾制診斷
                </h5>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {flyingMaster.summaryLine}
                </span>
              </div>

              {(flyingMaster.luJiClashes.length > 0 || flyingMaster.doubleJiBrackets.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {flyingMaster.luJiClashes.map((c) => (
                    <div
                      key={c.palaceName + c.pattern}
                      className="surface-elevated rounded-xl p-3 space-y-1 border-l-3 border-[var(--accent-cinnabar)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-xs text-[var(--text-main)]">{c.palaceName}</strong>
                        <span className="text-[11.5px] px-2 py-0.5 rounded pill-cinnabar font-bold">
                          {c.pattern}
                        </span>
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                        {c.reading}
                      </p>
                    </div>
                  ))}
                  {flyingMaster.doubleJiBrackets.map((b) => (
                    <div
                      key={b.palaceName}
                      className="surface-elevated rounded-xl p-3 space-y-1 border-l-3 border-[var(--accent-gold)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-xs text-[var(--text-main)]">
                          雙忌夾{b.palaceName}
                        </strong>
                        <span className="text-[11.5px] px-2 py-0.5 rounded pill-gold font-bold">
                          {b.leftPalace} × {b.rightPalace}
                        </span>
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                        {b.reading}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {flyingMaster.decadalOverlayNote && (
                <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-xs text-[var(--text-main)]">
                      本命 × 大限 × 流年 三代疊宮四化交會（BaziQA 厚盤模型）
                    </span>
                    <span className="text-[11.5px] px-2 py-0.5 rounded pill-indigo font-semibold">
                      交會 {flyingMaster.layeredOverlays.length} 處
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                    {flyingMaster.decadalOverlayNote}
                  </p>
                  {flyingMaster.layeredOverlays.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {flyingMaster.layeredOverlays.map((ov, ovIdx) => (
                        <button
                          key={`ov-${ov.palaceIndex}-${ov.severity}-${ovIdx}`}
                          type="button"
                          onClick={() => onJumpToPalaceAndFocus(ov.palaceIndex)}
                          className="text-left surface-card hover:border-[var(--accent-brand)]/45 border border-[var(--border-subtle)] rounded-lg p-2.5 space-y-1 cursor-pointer transition-colors"
                        >
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="font-semibold text-[11.5px] text-[var(--text-main)]">
                              {ov.palaceName}
                            </span>
                            <span
                              className={`text-[11.5px] px-1.5 py-0.5 rounded font-bold ${
                                ov.severity === "高壓疊忌"
                                  ? "pill-cinnabar"
                                  : ov.severity === "祿忌交戰"
                                  ? "pill-ochre"
                                  : ov.severity === "雙祿共振"
                                  ? "pill-jade"
                                  : "pill-gold"
                              }`}
                            >
                              {ov.severity}
                            </span>
                          </div>
                          <div className="text-xs font-medium text-[var(--text-muted)]">
                            {ov.layers.join(" × ")}
                          </div>
                          <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                            {ov.reading}
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      本年度三代四化未見同宮重疊沖忌，整體運限結構相對平順。
                    </p>
                  )}
                </div>
              )}

              {(flyingMaster.outwardSelfHua.length > 0 || flyingMaster.inwardSelfHua.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {[...flyingMaster.outwardSelfHua, ...flyingMaster.inwardSelfHua].slice(0, 9).map((sh, idx) => (
                    <button
                      key={`${sh.direction}-${sh.palaceIndex}-${sh.star}-${sh.mutagen}-${idx}`}
                      type="button"
                      onClick={() => onJumpToPalaceAndFocus(sh.palaceIndex)}
                      className="text-left surface-elevated hover:border-[var(--accent-brand)]/45 border border-[var(--border-subtle)] rounded-lg p-2.5 space-y-1 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-semibold text-[11.5px] text-[var(--text-main)]">
                          {sh.palaceName} · {sh.star}
                        </span>
                        <span
                          className={`text-[11.5px] px-1.5 py-0.5 rounded font-bold ${
                            sh.mutagen === "忌"
                              ? "pill-cinnabar"
                              : sh.mutagen === "祿"
                              ? "pill-jade"
                              : sh.mutagen === "權"
                              ? "pill-gold"
                              : "pill-indigo"
                          }`}
                        >
                          {sh.direction}{sh.mutagen}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {sh.reading}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="surface-card rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <h5 className="font-bold text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 tone-cinnabar" />
                  化忌疊沖與年度風險閥檢測
                </h5>
                {ziwei.huaJiAlerts.map((a, i) => (
                  <div key={i} className="surface-elevated rounded-xl p-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs px-2 py-0.5 rounded font-bold ${
                          a.level === "高壓" ? "pill-cinnabar" : "pill-ochre"
                        }`}
                      >
                        {a.level}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">{a.basis}</span>
                    </div>
                    <p className="text-xs leading-relaxed">{a.description}</p>
                  </div>
                ))}
              </div>

              <div className="surface-card rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
                <h5 className="font-bold text-sm">空宮借對宮主星清單（70% 能量折算規則）</h5>
                {ziwei.emptyPalaces.length > 0 ? (
                  <div className="space-y-2">
                    {ziwei.emptyPalaces.map((ep) => {
                      const targetP = ziwei.palaces.find((p) => p.name === ep.palace);
                      return (
                        <button
                          key={ep.palace}
                          type="button"
                          onClick={() => targetP && onJumpToPalaceAndFocus(targetP.index)}
                          className="w-full surface-elevated hover:border-[var(--accent-gold)] border border-transparent rounded-xl p-3 flex items-center justify-between text-xs gap-2 cursor-pointer transition-all"
                        >
                          <div className="text-left">
                            <strong className="tone-indigo">{normalizePalaceKey(ep.palace)}</strong>
                            <span className="text-[var(--text-muted)] ml-1.5">
                              借對宮【{normalizePalaceKey(ep.borrowedFrom)}】
                            </span>
                          </div>
                          <span className="font-semibold text-right">{ep.stars.join(" · ")}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">
                    本命盤十二宮皆有主星進駐，無空宮借星現象。
                  </p>
                )}
              </div>
            </div>
          </PaywallGate>
        </div>
      )}

      {/* STUDIO TAB 3: Full-Chart Adjective Stars & 12-Gods Atlas */}
      {studioTab === "adjectives_gods" && (
        <div className="space-y-4 text-xs">
          {chartAdjOverview.originalPalace && (
            <div className="editorial-callout callout-gold flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <strong className="text-xs tone-gold">
                  北派來因宮：{chartAdjOverview.originalPalace.name}（{chartAdjOverview.originalPalace.stem}
                  {chartAdjOverview.originalPalace.branch}）
                </strong>
                <p className="text-[11.5px] text-[var(--text-secondary)]">
                  來因宮為生年天干落駐之宮，代表你這一生四化能量（祿權科忌）最深層的起心動念與資源來源場域。
                </p>
              </div>
              <button
                type="button"
                onClick={() => onJumpToPalaceAndFocus(chartAdjOverview.originalPalace!.index)}
                className="px-3 py-1.5 rounded-lg btn-secondary font-bold text-[11px] cursor-pointer shrink-0"
              >
                定位來因宮 ▸
              </button>
            </div>
          )}

          {chartAdjOverview.activeCombos.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold tone-gold">
                本盤命中雜曜聯動格局（{chartAdjOverview.activeCombos.length} 組）
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {chartAdjOverview.activeCombos.map(({ combo, palaces }) => (
                  <div
                    key={combo.id}
                    className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <strong className={`text-xs ${getAdjectiveToneTextClass(combo.tone)}`}>
                        ✦ {combo.name}
                      </strong>
                      <span className="text-xs text-[var(--text-muted)]">
                        {palaces.join(" ↔ ")}
                      </span>
                    </div>
                    <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]/92">
                      {combo.summary}
                    </p>
                    <p className="text-[11px] tone-jade">▸ {combo.advice}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(["桃花人緣", "貴人科名", "才藝靈性", "煞耗空曜"] as ZiWeiAdjectiveCategory[]).map((cat) => {
              const items = chartAdjOverview.byCategory[cat];
              return (
                <div
                  key={cat}
                  className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="font-serif-editorial text-sm">{cat}</strong>
                    <span className="text-xs text-[var(--text-muted)] tabular-nums">
                      共 {items.length} 顆
                    </span>
                  </div>
                  {items.length > 0 ? (
                    <div className="space-y-1.5">
                      {items.map((item) => (
                        <button
                          key={`${item.palaceName}-${item.star.name}`}
                          type="button"
                          onClick={() => onJumpToPalaceAndFocus(item.palaceIndex)}
                          className="w-full text-left surface-card rounded-lg px-2.5 py-2 border border-[var(--border-subtle)]/75 hover:border-[var(--accent-gold)] transition-colors cursor-pointer space-y-0.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <strong className={getAdjectiveToneTextClass(item.star.tone)}>
                                {item.star.name}
                              </strong>
                              <span
                                className={`tag-slip text-[11.5px] font-bold ${getAdjectivePillClass(item.star.tone)}`}
                              >
                                {item.star.shortTag}
                              </span>
                            </div>
                            <span className="text-xs font-mono text-[var(--text-muted)]">
                              {item.palaceName}({item.branch}) ▸
                            </span>
                          </div>
                          <p className="text-[11px] leading-snug text-[var(--text-secondary)]">
                            {item.contextualReading}
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-[var(--text-muted)]">此分類未落入星曜。</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STUDIO TAB 4: Classical Verses (3-Lens Progressive Switcher: 古賦原典 / 24雙星同宮 / 中州派六十星系) */}
      {studioTab === "classics" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
            <span className="text-xs text-[var(--text-muted)]">
              依典籍視角切換檢視，每次聚焦單一原典體系：
            </span>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="紫微原典分層切換">
              <button
                type="button"
                role="tab"
                aria-selected={classicLens === "verses"}
                onClick={() => setClassicLens("verses")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  classicLens === "verses"
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                骨髓／太微古賦（{canonMatch.matched.length}）
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={classicLens === "dual24"}
                onClick={() => setClassicLens("dual24")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  classicLens === "dual24"
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                諸星問答雙星（{dualStarAudit.totalHits}宮）
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={classicLens === "zhongzhou"}
                onClick={() => setClassicLens("zhongzhou")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  classicLens === "zhongzhou"
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                中州派六十星系（三階段）
              </button>
            </div>
          </div>

          {classicLens === "verses" && (
          <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[var(--text-muted)]">
              依據命宮主星（{canonMatch.mingStars.join("、") || "空宮借星"}）與三方四正星群，自 36 條《骨髓賦／太微賦／天紀》精準檢索：
            </span>
            <div className="flex flex-wrap gap-1">
              {classicCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setClassicFilter(cat)}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer transition-all ${
                    classicFilter === cat
                      ? "btn-imperial"
                      : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredVerses.length > 0 ? (
            <MotionStaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredVerses.slice(0, 6).map((v) => (
                <MotionStaggerItem key={v.id}>
                  <article className="surface-card card-interactive rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-serif-editorial font-bold text-sm sm:text-[15px] text-[var(--text-main)] tracking-wide">
                          {v.name}
                        </span>
                        <span
                          className={`text-[11.5px] px-2.5 py-0.5 rounded-full font-bold ${
                            v.category === "定貴局"
                              ? "pill-gold"
                              : v.category === "定富局"
                              ? "pill-jade"
                              : v.category === "定才藝與異途"
                              ? "pill-indigo"
                              : "pill-cinnabar"
                          }`}
                        >
                          {v.category}
                        </span>
                      </div>
                      <blockquote className="text-xs px-3 py-2 rounded-lg surface-elevated border-l-3 border-[var(--accent-gold)] text-[var(--text-main)]/95">
                        「{v.originalVerse}」
                      </blockquote>
                      <p className="text-xs leading-[1.78] text-[var(--text-main)]/90">
                        {v.plainMeaning}
                      </p>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11.5px] px-3 py-2 rounded-lg surface-elevated leading-relaxed">
                        <strong className="tone-jade">▸ 現代應用：</strong>
                        {v.modernAdvice}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] tracking-wide">
                        典籍出處：{v.sourceBook}
                      </div>
                    </div>
                  </article>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGrid>
          ) : (
            <p className="text-xs text-[var(--text-muted)] py-4 text-center">
              此分類暫無命中原典，請切換「全部」檢視完整命中古賦。
            </p>
          )}

          </div>
          )}

          {/* Full-Chart 24 Classical Dual-Star Conjunction Audit (《諸星問答論》) */}
          {classicLens === "dual24" && (
            dualStarAudit.allHits.length > 0 ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    《紫微斗數全書・諸星問答論》全盤雙星同宮專席
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">
                    {dualStarAudit.summary}
                  </p>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full pill-indigo font-bold">
                  命中 {dualStarAudit.totalHits} 組雙星（核心六宮 {dualStarAudit.coreHits.length} 組）
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {dualStarAudit.allHits.map((hit) => (
                  <article
                    key={`${hit.palaceIdx}-${hit.canon.ruleId}`}
                    className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                          {hit.palaceName}（{hit.palaceStem}{hit.palaceBranch}）· {hit.canon.pairKey}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full pill-gold font-bold">
                          {hit.canon.patternName}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onJumpToPalaceAndFocus(hit.palaceIdx)}
                        className="text-[11px] px-2 py-0.5 rounded-md border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                      >
                        定位宮位
                      </button>
                    </div>
                    <blockquote className="text-xs px-3 py-1.5 rounded-lg surface-elevated border-l-3 border-[var(--accent-gold)] text-[var(--text-main)]/95">
                      「{hit.canon.classicalQuote}」
                    </blockquote>
                    <p className="text-xs leading-relaxed text-[var(--text-main)]/90">
                      <strong className="tone-indigo">雙星化學：</strong>
                      {hit.canon.chemistry}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      <strong className="tone-gold">四化引動：</strong>
                      {hit.canon.sihuaTrigger}
                    </p>
                    <div className="text-[11.5px] px-3 py-2 rounded-lg surface-elevated leading-relaxed">
                      <strong className="tone-jade">▸ 現代落地：</strong>
                      {hit.canon.modernGuidance}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            ) : (
              <p className="text-xs text-[var(--text-muted)] py-4 text-center">
                {dualStarAudit.summary}
              </p>
            )
          )}

          {/* Zhongzhou 60-Star System 3-Stage Evolution Audit (王亭之《中州派六十星系》) */}
          {classicLens === "zhongzhou" && zhongzhouAudit.lifeSystem && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    王亭之《中州派六十星系》本命 × 官祿三階段演化
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">
                    {zhongzhouAudit.summary}
                  </p>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full pill-gold font-bold">
                  {zhongzhouAudit.lifeSystem.entry.ruleId} · {zhongzhouAudit.lifeSystem.entry.polarity}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[zhongzhouAudit.lifeSystem, zhongzhouAudit.careerSystem].filter(Boolean).map((item) => {
                  const hit = item!;
                  return (
                    <article
                      key={`${hit.palaceName}-${hit.entry.ruleId}`}
                      className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                          {hit.palaceName}（{hit.stem}{hit.branch}）· {hit.entry.systemTitle}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full pill-indigo font-bold">
                          {hit.entry.ruleId}
                        </span>
                      </div>
                      <p className="text-[var(--text-muted)] leading-relaxed">{hit.entry.classicalEssence}</p>
                      <div className="grid grid-cols-1 gap-1.5 surface-elevated rounded-lg p-2.5">
                        <div><strong className="tone-gold">早期涉世：</strong>{hit.entry.earlyStage}</div>
                        <div><strong className="tone-indigo">中年轉折：</strong>{hit.entry.midStage}</div>
                        <div><strong className="tone-jade">晚年歸宿：</strong>{hit.entry.lateStage}</div>
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)]">
                        <strong className="tone-jade">喜見輔星：</strong>{hit.entry.favoredStars}　｜　
                        <strong className="tone-cinnabar">忌見煞忌：</strong>{hit.entry.cautionStars}
                      </div>
                      <div className="text-[11.5px] px-3 py-2 rounded-lg surface-elevated leading-relaxed">
                        <strong className="tone-jade">▸ 中州實戰建議：</strong>{hit.entry.modernAction}
                      </div>
                    </article>
                  );
                })}
              </div>
              {(() => {
                const mingP = ziwei.palaces.find((p) => p.name.includes("命宮"));
                const careerP = ziwei.palaces.find((p) => p.name.includes("官祿"));
                const wealthP = ziwei.palaces.find((p) => p.name.includes("財帛"));
                const getNames = (p?: typeof mingP) =>
                  p ? [...p.majorStars.map((s) => s.name), ...p.minorStars.map((s) => s.name)] : [];
                const matchedTw = matchTaiweiGusuiCanons(getNames(mingP), getNames(careerP), getNames(wealthP));
                return matchedTw.length > 0 ? (
                  <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                    <div className="text-xs font-serif-editorial font-bold tone-gold">
                      《紫微斗數全書・太微賦 × 骨髓賦》本命三方格局原典印證（{matchedTw.length} 條）
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                      {matchedTw.map((tw) => (
                        <div key={tw.ruleId} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-bold text-[var(--text-main)]">
                              {tw.patternName}（{tw.sourceBook}）
                            </span>
                            <span className="text-[11px] font-mono pill-gold px-2 py-0.5 rounded-full font-bold">
                              {tw.ruleId} · {tw.polarity}
                            </span>
                          </div>
                          <div className="text-[11.5px] tone-indigo italic">「{tw.classicalVerse}」</div>
                          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{tw.vernacularMeaning}</p>
                          <p className="text-[11.5px] text-[var(--text-main)]/92 leading-relaxed">
                            <strong className="tone-jade">實戰策略：</strong>{tw.modernStrategy}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null;
              })()}
              {(() => {
                const mingP = ziwei.palaces.find((pl) => pl.name.includes("命宮"));
                const mingStarNames = mingP ? mingP.majorStars.map((s) => s.name) : [];
                const sihuaNames = ziwei.palaces.flatMap((pl) => pl.majorStars.map((s) => s.mutagen || "").filter(Boolean));
                const qtList = findZiweiQintianInsights(mingStarNames, sihuaNames, ["命宮", "官祿", "財帛"], 2);
                return (
                  <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                    <div className="text-xs font-serif-editorial font-bold tone-indigo">
                      當代實戰派：欽天四化（來因與自化）× 中州深造過宮指引
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                      {qtList.map((qt) => (
                        <div key={qt.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-bold text-[var(--text-main)]">{qt.title}</span>
                            <span className="text-[11px] font-mono pill-indigo px-2 py-0.5 rounded-full font-bold">{qt.sourceBook}</span>
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{qt.modernLifeManifestation}</p>
                          <p className="text-[11.5px] text-[var(--text-main)]/92 leading-relaxed">
                            <strong className="tone-jade">策略落點：</strong>{qt.practicalStrategy}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
