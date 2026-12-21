"use client";

import React, { useMemo } from "react";
import type { ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";
import { analyzeZiWeiFlyingStarMaster } from "@/lib/engines/ziweiFlyingStarMasterEngine";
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
import { AlertTriangle, ChevronLeft, ChevronRight, MessageCircle, Scale, X } from "lucide-react";
import {
  CLOCKWISE_SINGLE,
  PALACE_MEANING,
  SIHUA_BADGE,
  getAdjectivePillClass,
  getAdjectiveToneTextClass,
  normalizePalaceKey,
  shortPalaceLabel,
} from "./ziweiHelpers";

export interface ZiWeiPalaceInspectorProps {
  ziwei: ZiWeiResult;
  activePalace: ZiWeiPalaceView;
  sanFangIndices: number[];
  decadalMingIdx: number;
  yearlyMingIdx: number;
  isSheet: boolean;
  showAllAdjectives: boolean;
  inspectedAdjStar: string | null;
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
  onToggleShowAllAdjectives,
  onInspectAdjStar,
  onSelectPalace,
  onStepPalace,
  onCloseSheet,
}: ZiWeiPalaceInspectorProps) {
  // Contextual evidence-weighted synthesis + topic-pure strength/watchout for all 12 palaces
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

  const activeFlyingMaster = useMemo(() => analyzeZiWeiFlyingStarMaster(ziwei), [ziwei]);
  const palaceSelfHuas = useMemo(
    () =>
      [...activeFlyingMaster.outwardSelfHua, ...activeFlyingMaster.inwardSelfHua].filter(
        (sh) => sh.palaceIndex === activePalace.index
      ),
    [activeFlyingMaster, activePalace.index]
  );
  const palaceOverlay = useMemo(
    () => activeFlyingMaster.layeredOverlays.find((ov) => ov.palaceIndex === activePalace.index) || null,
    [activeFlyingMaster, activePalace.index]
  );

  const activeDecadalRole = CLOCKWISE_SINGLE[(activePalace.index - decadalMingIdx + 12) % 12];
  const activeYearlyRole = CLOCKWISE_SINGLE[(activePalace.index - yearlyMingIdx + 12) % 12];
  const activePalaceFly = useMemo(
    () =>
      computeZiWeiFlyingSiHua(
        ziwei.palaces,
        `${normalizePalaceKey(activePalace.name)}干`,
        activePalace.name,
        activePalace.heavenlyStem
      ),
    [ziwei.palaces, activePalace.name, activePalace.heavenlyStem]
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

  const verdictToneCls =
    activeSynthesis.tone === "jade"
      ? "pill-jade"
      : activeSynthesis.tone === "cinnabar"
      ? "pill-cinnabar"
      : activeSynthesis.tone === "indigo"
      ? "pill-indigo"
      : "pill-gold";

  return (
    <div className="space-y-3">
      {/* Header with Prev / Next Palace Navigation */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-serif-editorial text-base sm:text-lg font-bold tone-cinnabar">
              {normalizePalaceKey(activePalace.name)}（{activePalace.heavenlyStem}
              {activePalace.earthlyBranch}）
            </span>
            {activePalace.isBodyPalace && (
              <span className="text-[11.5px] px-1.5 py-0.5 rounded seal-stamp font-bold">身宮</span>
            )}
            {activePalace.isOriginalPalace && (
              <span className="text-[11.5px] px-1.5 py-0.5 rounded pill-gold font-bold" title="北派四化源頭宮位">
                來因宮
              </span>
            )}
            <span className={`tag-slip font-bold text-[11.5px] ${verdictToneCls}`}>
              {activeSynthesis.headline}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)] mt-1 tabular-nums">
            <span>{activePalace.decadalRange[0]}–{activePalace.decadalRange[1]}歲大限</span>
            <span>·</span>
            <span className="tone-gold font-semibold">
              大限{activeDecadalRole} / 流年{activeYearlyRole}
            </span>
            {activePalace.smallLimitAges && activePalace.smallLimitAges.length > 0 && (
              <>
                <span>·</span>
                <span>小限 {activePalace.smallLimitAges.slice(0, 5).join("/")}歲</span>
              </>
            )}
          </div>
          <div className="text-[11.5px] text-[var(--text-muted)] mt-0.5">
            主掌：{ZIWEI_PALACES_DB[normalizePalaceKey(activePalace.name)]?.domain || PALACE_MEANING[normalizePalaceKey(activePalace.name)]}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onStepPalace(-1)}
            aria-label="上一宮"
            className="w-7 h-7 rounded-[4px] surface-elevated flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onStepPalace(1)}
            aria-label="下一宮"
            className="w-7 h-7 rounded-[4px] surface-elevated flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {isSheet && onCloseSheet && (
            <button
              type="button"
              onClick={onCloseSheet}
              aria-label="關閉宮位抽屜"
              className="w-7 h-7 rounded-[4px] pill-cinnabar flex items-center justify-center cursor-pointer ml-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Per-Palace BaziQA Thick-Chart Signals: 3-Layer SiHua Overlay & Palace-Specific Self-Hua */}
      {(palaceOverlay || palaceSelfHuas.length > 0) && (
        <div className="surface-elevated rounded-[3px] p-3 border border-[var(--border-subtle)] space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-bold text-[11.5px] text-[var(--text-main)]">
              本宮飛星自化 × 三代疊宮交會
            </span>
            {palaceOverlay && (
              <span
                className={`text-[11.5px] px-2 py-0.5 rounded font-bold ${
                  palaceOverlay.severity === "高壓疊忌"
                    ? "pill-cinnabar"
                    : palaceOverlay.severity === "祿忌交戰"
                    ? "pill-ochre"
                    : palaceOverlay.severity === "雙祿共振"
                    ? "pill-jade"
                    : "pill-gold"
                }`}
              >
                {palaceOverlay.severity}（{palaceOverlay.layers.join(" × ")}）
              </span>
            )}
          </div>
          {palaceOverlay && (
            <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
              {palaceOverlay.reading}
            </p>
          )}
          {palaceSelfHuas.length > 0 && (
            <div className="space-y-1.5 pt-1 border-t border-[var(--border-subtle)]/70">
              {palaceSelfHuas.slice(0, 2).map((sh, i) => (
                <div key={`${sh.direction}-${sh.star}-${sh.mutagen}-${i}`} className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                  <span
                    className={`inline-block mr-1.5 text-[11.5px] px-1.5 py-0.2 rounded font-bold ${
                      sh.mutagen === "忌"
                        ? "pill-cinnabar"
                        : sh.mutagen === "祿"
                        ? "pill-jade"
                        : sh.mutagen === "權"
                        ? "pill-gold"
                        : "pill-indigo"
                    }`}
                  >
                    {sh.star} {sh.direction}{sh.mutagen}
                  </span>
                  {sh.reading}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Interactive SanFang SiZheng Quick-Jump Chips */}
      <div className="flex flex-wrap items-center gap-1 text-xs">
        <span className="text-[var(--text-muted)] font-semibold inline-flex items-center gap-0.5 mr-0.5">
          <TermExplain term="三方四正" className="font-bold tone-gold" />：
        </span>
        {sanFangIndices.map((idx, pos) => {
          const target = ziwei.palaces[idx];
          if (!target) return null;
          const role = pos === 0 ? "本宮" : pos === 1 ? "對宮" : "三合";
          return (
            <button
              key={target.name}
              type="button"
              onClick={() => onSelectPalace(idx)}
              className={`px-2 py-0.5 rounded-full font-bold transition-all cursor-pointer active:scale-95 ${
                pos === 0 ? "btn-imperial" : pos === 1 ? "pill-gold" : "pill-indigo"
              }`}
            >
              {role}·{shortPalaceLabel(target.name)}
            </button>
          );
        })}
      </div>

      {/* ① PLAIN-LANGUAGE ONE-GLANCE SUMMARY (白話秒懂這一宮 × 原典依據) */}
      <div className="editorial-callout callout-gold space-y-2 text-xs">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <strong className="text-xs tone-gold flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            白話看懂【{normalizePalaceKey(activePalace.name)}】
          </strong>
          <TermExplain term="廟旺落陷" className="text-xs tone-indigo font-semibold" />
        </div>
        <p className="text-[13px] leading-[1.75] text-[var(--text-main)]/95">
          {activeSynthesis.plainSummary}
        </p>
        {activeSynthesis.classicalBasis && (
          <div className="pt-2 border-t border-[var(--border-subtle)]/65 space-y-1 text-xs leading-[1.65]">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="tag-slip pill-gold font-bold">典籍依據</span>
              <span className="font-semibold text-[var(--text-muted)]">
                {activeSynthesis.classicalBasis.source}
              </span>
            </div>
            <p className="font-serif-editorial text-[var(--text-main)]/90">
              「{activeSynthesis.classicalBasis.verse}」
            </p>
            <p className="text-[var(--text-muted)]">
              宮位心法：{activeSynthesis.classicalBasis.palacePrinciple}
            </p>
          </div>
        )}
      </div>

      {/* ①.5 DIRECT RISK & BLIND-SPOT BRIEFING (特別注意與避雷直斷) */}
      {activeDirectRisk.items.length > 0 && (
        <div className="rounded-[3px] p-3.5 bg-[var(--accent-cinnabar)]/[0.03] border border-[var(--accent-cinnabar)]/25 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <strong className="text-[11.5px] tone-cinnabar flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              特別注意與避雷直斷【{normalizePalaceKey(activePalace.name)}】
            </strong>
            <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-cinnabar font-bold">
              不打圓場 · {activeDirectRisk.items.length} 項提醒
            </span>
          </div>
          <p className="text-[11.5px] leading-[1.75] text-[var(--text-main)]/85">
            {activeDirectRisk.opening}
          </p>
          <div className="space-y-2">
            {activeDirectRisk.items.map((item) => (
              <div
                key={item.id}
                className="rounded-[4px] p-2.5 bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-bold text-[12px] text-[var(--text-main)]">
                    {item.title}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[11.5px] px-1.5 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] font-semibold">
                      {item.badge}
                    </span>
                    <span
                      className={`text-[11.5px] px-1.5 py-0.5 rounded-full font-bold ${
                        item.severity === "高警戒" ? "pill-cinnabar" : "pill-gold"
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                </div>
                <p className="text-[11.5px] leading-[1.75] text-[var(--text-main)]/90">
                  <strong className="tone-cinnabar">容易踩的坑：</strong>
                  {item.whatGoesWrong}
                </p>
                <p className="text-[11.5px] leading-[1.75] text-[var(--text-main)]/90 pt-1 border-t border-[var(--border-subtle)]/60">
                  <strong className="tone-jade">具體避雷法：</strong>
                  {item.howToAvoid}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ② Domain-Tailored Major Stars Interpretation + Plain Brightness Badge */}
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
                className="text-xs leading-[1.7] text-[var(--text-main)]/92 surface-elevated rounded-[3px] px-3.5 py-3 space-y-2 border border-[var(--border-subtle)]/70"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <strong className="font-serif-editorial text-sm tone-cinnabar">
                      ★ {st.name}
                      {st.brightness ? `（${st.brightness}）` : ""}
                      {st.borrowed ? "・借星" : ""}
                    </strong>
                    {brightInfo && (
                      <span
                        className={`tag-slip font-bold ${brightCls}`}
                        title={brightInfo.plain}
                      >
                        {brightInfo.short}
                      </span>
                    )}
                    {st.mutagen && (
                      <span
                        className={`tag-slip font-bold ${
                          SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                        }`}
                      >
                        生年化{st.mutagen}
                      </span>
                    )}
                  </div>
                  {starClassic && (
                    <span className="text-xs text-[var(--text-muted)]">
                      {starClassic.huaQi.split("（")[0]}
                    </span>
                  )}
                </div>
                <p className="text-[13px] leading-[1.74] text-[var(--text-main)]/95">
                  {grounded.reading}
                </p>
                {grounded.modulationNote && (
                  <p className="text-xs leading-[1.68] text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)]/55">
                    <strong className="tone-indigo">亮度與星情校準：</strong>
                    {grounded.modulationNote}
                  </p>
                )}
                {grounded.classicalVerse && (
                  <p className="text-xs leading-[1.64] text-[var(--text-muted)] font-serif-editorial">
                    原典（{grounded.classicalSource}）：「{grounded.classicalVerse}」
                  </p>
                )}
                {st.mutagen && starClassic && (
                  <div className="text-xs tone-indigo pt-1.5 border-t border-[var(--border-subtle)]/60 leading-[1.65]">
                    <strong>白話四化提醒：</strong>
                    {starClassic.siHuaNote}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ③ Native Auxiliary, Malefic & Adjective Stars Breakdown (100% 66-Star Coverage) */}
      {(activeSynthesis.nativeBenefics.length > 0 ||
        activeSynthesis.nativeMalefics.length > 0 ||
        activeSynthesis.nativeAdjectives.length > 0) && (
        <div className="rounded-[3px] p-3 surface-elevated border border-[var(--border-subtle)] space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-[11.5px] tone-gold">
              本宮吉輔・六煞・雜曜白話拆解
            </span>
            <span className="text-[11.5px] text-[var(--text-muted)]">
              吉輔 {activeSynthesis.nativeBenefics.length} · 六煞 {activeSynthesis.nativeMalefics.length} · 雜曜 {activeSynthesis.nativeAdjectives.length}
            </span>
          </div>

          {activeSynthesis.nativeBenefics.length > 0 && (
            <div className="space-y-1">
              {activeSynthesis.nativeBenefics.map((b) => (
                <div
                  key={b.name}
                  className="rounded-[4px] px-2.5 py-1.5 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/22 text-[11.5px] leading-relaxed"
                >
                  <strong className="tone-jade">
                    ✦ {b.name}
                    {b.brightness ? `(${b.brightness})` : ""}
                    {b.mutagen ? `・生年化${b.mutagen}` : ""}：
                  </strong>
                  <span className="text-[var(--text-main)]/92">
                    {describeAuxStarInPalace(b.name, activePalace.name, b.brightness) || b.plainNote}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeSynthesis.nativeMalefics.length > 0 && (
            <div className="space-y-1">
              {activeSynthesis.nativeMalefics.map((m) => (
                <div
                  key={m.name}
                  className="rounded-[4px] px-2.5 py-1.5 bg-[var(--accent-cinnabar)]/7 border border-[var(--accent-cinnabar)]/20 text-[11.5px] leading-relaxed"
                >
                  <strong className="tone-cinnabar">
                    ▸ {m.name}
                    {m.brightness ? `(${m.brightness})` : ""}：
                  </strong>
                  <span className="text-[var(--text-main)]/92">
                    {describeAuxStarInPalace(m.name, activePalace.name, m.brightness) || m.plainNote}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Rich Adjective Stars + 12-Gods Breakdown */}
          {activeAdjGods.stars.length > 0 && (
            <div className="space-y-2 pt-1 border-t border-[var(--border-subtle)]/60">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs text-[var(--text-main)] font-bold">
                  本宮雜曜（{activeAdjGods.stars.length} 顆 · 點擊任一星看本宮專屬解讀）
                </span>
                {activeAdjGods.stars.length > 1 && (
                  <button
                    type="button"
                    onClick={onToggleShowAllAdjectives}
                    className="text-[11.5px] tone-indigo font-bold hover:underline cursor-pointer"
                  >
                    {showAllAdjectives ? "收合全部 ▴" : "展開全部詳解 ▾"}
                  </button>
                )}
              </div>

              <p className="text-[11.5px] leading-[1.7] text-[var(--text-secondary)] surface-card rounded-[4px] px-2.5 py-1.5 border border-[var(--border-subtle)]/60">
                {activeAdjGods.richNarrative}
              </p>

              {activeAdjGods.matchedCombos.length > 0 && (
                <div className="space-y-1">
                  {activeAdjGods.matchedCombos.map((cb) => (
                    <div
                      key={cb.id}
                      className="rounded-[4px] px-2.5 py-1.5 surface-card border-l-2 border-[var(--accent-gold)] text-xs leading-relaxed"
                    >
                      <strong className={getAdjectiveToneTextClass(cb.tone)}>
                        ✦ 雜曜聯動・{cb.name}：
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
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold cursor-pointer transition-all border inline-flex items-center gap-1 ${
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
                <div className="rounded-[4px] px-3.5 py-3 surface-card border border-[var(--accent-gold)]/45 text-xs leading-[1.68] space-y-1.5 animate-scroll-reveal">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <strong className={`text-[13px] ${getAdjectiveToneTextClass(activeAdjDetail.entry.tone)}`}>
                        {activeAdjDetail.entry.name}
                      </strong>
                      <span className={`tag-slip font-bold ${getAdjectivePillClass(activeAdjDetail.entry.tone)}`}>
                        {activeAdjDetail.entry.category} · {activeAdjDetail.entry.shortTag}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectAdjStar(null)}
                      aria-label="收合雜曜解讀"
                      className="text-xs px-1.5 py-0.5 rounded text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-muted)] cursor-pointer transition-colors"
                    >
                      ✕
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
                    <strong>▸ 實戰建議：</strong>
                    {activeAdjDetail.entry.actionTip}
                  </p>
                </div>
              )}

              {showAllAdjectives && (
                <div className="grid grid-cols-1 gap-2 pt-0.5">
                  {activeAdjGods.stars.map(({ entry, contextualReading }) => (
                    <div
                      key={entry.name}
                      className="text-xs surface-card rounded-[4px] px-3 py-2.5 border border-[var(--border-subtle)]/70 leading-[1.68] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <strong className={getAdjectiveToneTextClass(entry.tone)}>
                          {entry.name}（{entry.shortTag}）
                        </strong>
                        <span className="tag-slip text-[var(--text-muted)]">{entry.category}</span>
                      </div>
                      <p className="text-[var(--text-main)]/92">{contextualReading}</p>
                      <p className="pt-1 border-t border-[var(--border-subtle)]/50 tone-jade/95">
                        ▸ {entry.actionTip}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Four 12-Gods Energy Strip (長生 / 博士 / 將前 / 歲前十二神) */}
          {(activeAdjGods.gods.changsheng ||
            activeAdjGods.gods.boshi ||
            activeAdjGods.gods.jiangqian ||
            activeAdjGods.gods.suiqian) && (
            <div className="pt-2 border-t border-[var(--border-subtle)]/60 space-y-2">
              <span className="block text-xs font-bold text-[var(--text-muted)]">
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
                      className="surface-card rounded-[4px] px-2.5 py-2 border border-[var(--border-subtle)]/70 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-1.5 text-xs">
                        <span className="text-[var(--text-muted)] font-medium whitespace-nowrap">
                          {g.group.replace("十二神", "")}
                        </span>
                        <strong className={`${getAdjectiveToneTextClass(g.tone)} whitespace-nowrap`}>
                          {g.name} · {g.shortTag}
                        </strong>
                      </div>
                      <p className="text-xs leading-[1.6] text-[var(--text-secondary)]">
                        {g.plainMeaning}
                      </p>
                      <p className="pt-1 border-t border-[var(--border-subtle)]/50 text-xs leading-[1.58] text-[var(--text-main)]/88">
                        <span className="font-bold tone-jade">實戰：</span>
                        {g.actionTip}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ④ Evidence-Weighted Balanced Synthesis (優勢 vs 提醒 + 夾宮 + 白話行動建議) */}
      <div className="rounded-[3px] p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5 text-xs leading-[1.68]">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-bold text-xs tone-gold flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5" />
            三方四正 × 夾宮平衡檢核
          </span>
          {activeSynthesis.clamps.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {activeSynthesis.clamps.map((cl) => (
                <span
                  key={cl.label}
                  className={`tag-slip font-bold ${
                    cl.isPositive ? "pill-jade" : "pill-cinnabar"
                  }`}
                >
                  {cl.label}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1.5 text-[11.5px] leading-[1.68]">
          <div className="text-[var(--text-main)]/92">
            <strong className="tone-jade">✦ 優勢籌碼：</strong>
            {activePureSW.strength}
          </div>
          <div className="text-[var(--text-main)]/92">
            <strong className="tone-cinnabar">▸ 避坑提醒：</strong>
            {activePureSW.watchout}
          </div>
          <div className="rounded-[4px] px-2.5 py-1.5 surface-card border-l-2 border-[var(--accent-cyan)] text-[11.5px] text-[var(--text-main)]">
            <strong className="tone-indigo">▸ 白話怎麼做最好：</strong>
            {activeSynthesis.actionCue}
          </div>
        </div>
      </div>

      {/* ⑤ Interactive Palace-Stem Flying SiHua (本宮宮干四化飛星落宮追蹤) */}
      {activePalaceFly && (
        <div className="rounded-[3px] p-2.5 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <strong className="text-xs tone-cinnabar inline-flex items-center gap-1">
              <span>✦ {shortPalaceLabel(activePalace.name)}干【{activePalace.heavenlyStem}】</span>
              <TermExplain term="飛星四化" className="font-bold tone-cinnabar" />
              <span className="font-normal text-[var(--text-muted)]">（{activePalaceFly.formula}）</span>
            </strong>
            <span className="text-xs text-[var(--text-muted)]">點擊跳宮</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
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
                  className="rounded-[4px] px-2 py-1.5 surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left cursor-pointer transition-all active:scale-[0.98] space-y-0.5"
                  title={`${tr.classicalCue} — ${tr.actionTip}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={`tag-slip ${badgeCls} text-xs font-bold`}>
                      {tr.sihua.slice(1)}·{tr.star}
                    </span>
                    <span className="font-mono text-[11.5px] font-bold text-[var(--text-main)]">
                      →{tr.targetPalaceShort}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] truncate">
                    {tr.isSelfTransform ? "本宮自化" : tr.clashPalace ? `沖${tr.clashPalace}` : tr.classicalCue}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
