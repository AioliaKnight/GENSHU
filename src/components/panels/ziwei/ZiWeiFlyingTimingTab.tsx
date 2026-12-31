"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import type { ZiWeiResult } from "@/lib/types";
import {
  analyzeZiWeiFlyingStarMaster,
  type ZiWeiFlyingStarMasterReport,
} from "@/lib/engines/ziweiFlyingStarMasterEngine";
import type { PlanTier } from "@/lib/entitlements";
import { PaywallGate } from "@/components/common/PaywallGate";
import { computeZiWeiFlyingSiHua } from "@/lib/data/ziweiSiHuaFeiXingDB";
import { normalizePalaceKey, type FlyingScope } from "./ziweiHelpers";

export interface ZiWeiFlyingTimingTabProps {
  ziwei: ZiWeiResult;
  tier: PlanTier;
  mingIdx: number;
  decadalMingIdx: number;
  flyingMaster?: ZiWeiFlyingStarMasterReport;
  onUpgradeClick: () => void;
  onJumpToPalaceAndFocus: (idx: number) => void;
}

export function ZiWeiFlyingTimingTab({
  ziwei,
  tier,
  mingIdx,
  decadalMingIdx,
  flyingMaster: flyingMasterProp,
  onUpgradeClick,
  onJumpToPalaceAndFocus,
}: ZiWeiFlyingTimingTabProps) {
  const [flyingScope, setFlyingScope] = useState<FlyingScope>("ming");

  const flyingTriad = useMemo(() => {
    const decP = ziwei.palaces[decadalMingIdx] || ziwei.palaces[mingIdx];
    const decFly = computeZiWeiFlyingSiHua(
      ziwei.palaces,
      `大限命宮干（${decP.heavenlyStem}${decP.earthlyBranch}・${normalizePalaceKey(decP.name)}）`,
      decP.name,
      decP.heavenlyStem,
      ziwei.siHuaSchool
    );
    return {
      ming: ziwei.flyingSiHua?.mingPalace || null,
      decadal: decFly,
      yearly: ziwei.flyingSiHua?.yearly || null,
    };
  }, [ziwei.palaces, ziwei.flyingSiHua, ziwei.siHuaSchool, decadalMingIdx, mingIdx]);

  const flyingMaster = useMemo(
    () => flyingMasterProp ?? analyzeZiWeiFlyingStarMaster(ziwei),
    [flyingMasterProp, ziwei]
  );

  const activeFlyingData =
    flyingScope === "decadal"
      ? flyingTriad.decadal
      : flyingScope === "yearly"
      ? flyingTriad.yearly
      : flyingTriad.ming;

  return (
    <div className="space-y-4">
      {/* 3-Scope Flying-Star SiHua Tracer */}
      <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="section-kicker tone-cinnabar">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cinnabar)]" />
            北派飛星四化三代追蹤（點擊卡片直接跳宮）
          </div>
          <div className="inline-flex flex-wrap rounded-lg p-0.5 surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)]">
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
                className={`min-h-[40px] px-3 py-1 rounded-md font-bold cursor-pointer touch-manipulation transition-all ${
                  flyingScope === k
                    ? "btn-imperial"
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
            <div className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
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
                    className={`min-h-[44px] editorial-callout ${toneCls} text-left space-y-1.5 cursor-pointer touch-manipulation hover:border-[var(--border-strong)] transition-all active:scale-[0.99]`}
                  >
                    <div className="flex items-center justify-between gap-1 flex-wrap">
                      <span className={`tag-slip ${badgeCls} text-[length:var(--type-meta)] font-semibold`}>
                        {tr.sihua} · {tr.star}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[var(--text-main)]">
                        → {tr.targetPalaceShort}
                        {tr.isSelfTransform ? "（自化）" : tr.clashPalace ? ` 沖${tr.clashPalace}` : ""}
                      </span>
                    </div>
                    <div className="font-semibold text-[length:var(--type-meta)] text-[var(--text-main)] leading-snug">
                      {tr.classicalCue}
                    </div>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                      {tr.actionTip}
                    </p>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Core 4-Palace Two-Hop Flying-Star Summary (命 / 財 / 官 / 夫) */}
      {flyingMaster.twoHopChains.length > 0 && (
        <div className="surface-card rounded-lg p-4 border border-[var(--border-subtle)] space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-medium text-[var(--text-main)]">
              核心四宮二階追飛總覽（祿轉忌歸藏 × 忌轉忌連鎖）
            </span>
            <span className="text-[11.5px] text-[var(--text-muted)]">
              點擊任一宮卡定位盤面
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {flyingMaster.twoHopChains
              .filter((c) => ["命宮", "財帛宮", "官祿宮", "夫妻宮"].includes(c.palaceName))
              .map((chain) => (
                <button
                  key={`core-2hop-${chain.palaceIndex}`}
                  type="button"
                  onClick={() => onJumpToPalaceAndFocus(chain.palaceIndex)}
                  className="min-h-[44px] text-left surface-elevated rounded-lg p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] cursor-pointer touch-manipulation space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-[var(--text-main)]">
                      {chain.palaceName}（{chain.palaceStem}干）
                    </span>
                    <span className="text-[11.5px] tone-gold">定位 ▸</span>
                  </div>
                  {chain.luToJi && (
                    <p className="text-[12.5px] leading-[1.68] text-[var(--text-secondary)]">
                      <span className="tone-jade font-medium">祿轉忌：</span>
                      {chain.luToJi.summary}
                    </p>
                  )}
                  {chain.jiToJi && (
                    <p className="text-[12.5px] leading-[1.68] text-[var(--text-secondary)]">
                      <span className="tone-cinnabar font-medium">忌轉忌：</span>
                      {chain.jiToJi.summary}
                    </p>
                  )}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Hua Ji Chong Alerts & Empty Palaces */}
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
        <div className="surface-card rounded-xl p-4 space-y-3 border border-[var(--accent-gold)]/30 mb-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h5 className="font-serif-editorial font-bold text-sm tone-brand">
              北派飛星・十二宮離心／向心自化與祿忌夾制診斷
            </h5>
            <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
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
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-cinnabar font-semibold">
                      {c.pattern}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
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
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-gold font-semibold">
                      {b.leftPalace} × {b.rightPalace}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                    {b.reading}
                  </p>
                </div>
              ))}
            </div>
          )}

          {flyingMaster.decadalOverlayNote && (
            <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-xs text-[var(--text-main)]">
                  本命 × 大限 × 流年 三代疊宮四化交會
                </span>
                <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-indigo font-semibold">
                  交會 {flyingMaster.layeredOverlays.length} 處
                </span>
              </div>
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                {flyingMaster.decadalOverlayNote}
              </p>
              {flyingMaster.layeredOverlays.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {flyingMaster.layeredOverlays.map((ov, ovIdx) => (
                    <button
                      key={`ov-${ov.palaceIndex}-${ov.severity}-${ovIdx}`}
                      type="button"
                      onClick={() => onJumpToPalaceAndFocus(ov.palaceIndex)}
                      className="min-h-[44px] text-left surface-card hover:border-[var(--accent-brand)]/45 border border-[var(--border-subtle)] rounded-lg p-2.5 space-y-1 cursor-pointer touch-manipulation transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="font-semibold text-[length:var(--type-meta)] text-[var(--text-main)]">
                          {ov.palaceName}
                        </span>
                        <span
                          className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${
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
                      <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                        {ov.reading}
                      </p>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                  本年度三代四化未見同宮重疊沖忌，整體運限結構相對平順。
                </p>
              )}
            </div>
          )}

          {(flyingMaster.outwardSelfHua.length > 0 || flyingMaster.inwardSelfHua.length > 0) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {[...flyingMaster.outwardSelfHua, ...flyingMaster.inwardSelfHua]
                .slice(0, 9)
                .map((sh, idx) => (
                  <button
                    key={`${sh.direction}-${sh.palaceIndex}-${sh.star}-${sh.mutagen}-${idx}`}
                    type="button"
                    onClick={() => onJumpToPalaceAndFocus(sh.palaceIndex)}
                    className="min-h-[44px] text-left surface-elevated hover:border-[var(--accent-brand)]/45 border border-[var(--border-subtle)] rounded-lg p-2.5 space-y-1 cursor-pointer touch-manipulation transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-semibold text-[length:var(--type-meta)] text-[var(--text-main)]">
                        {sh.palaceName} · {sh.star}
                      </span>
                      <span
                        className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${
                          sh.mutagen === "忌"
                            ? "pill-cinnabar"
                            : sh.mutagen === "祿"
                            ? "pill-jade"
                            : sh.mutagen === "權"
                            ? "pill-gold"
                            : "pill-indigo"
                        }`}
                      >
                        {sh.direction}
                        {sh.mutagen}
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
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
                    className={`text-xs px-2 py-0.5 rounded font-semibold ${
                      a.level === "高壓" ? "pill-cinnabar" : "pill-ochre"
                    }`}
                  >
                    {a.level}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{a.basis}</span>
                </div>
                <p className="text-[13px] leading-[1.8]">{a.description}</p>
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
                      className="min-h-[44px] w-full surface-elevated hover:border-[var(--accent-gold)] border border-transparent rounded-xl p-3 flex items-center justify-between text-xs gap-2 cursor-pointer touch-manipulation transition-all"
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
  );
}
