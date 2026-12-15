"use client";

import React, { useMemo } from "react";
import type { ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";
import { TermExplain } from "@/components/common/TermExplain";
import { ZIWEI_STAR_PLAIN } from "@/lib/plainGuides";
import { ZIWEI_PALACES_DB, ZIWEI_STARS_DB } from "@/lib/data/ziweiStarsDB";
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
import { ChevronLeft, ChevronRight, MessageCircle, Scale, X } from "lucide-react";
import {
  CLOCKWISE_SINGLE,
  PALACE_MEANING,
  SIHUA_BADGE,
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
  const activeAdjInfo = inspectedAdjStar ? ZIWEI_STARS_DB[inspectedAdjStar] : null;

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
              <span className="text-[10px] px-1.5 py-0.5 rounded seal-stamp font-bold">身宮</span>
            )}
            <span className={`tag-slip font-bold text-[10px] ${verdictToneCls}`}>
              {activeSynthesis.headline}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[var(--text-muted)] mt-1">
            <span>{activePalace.decadalRange[0]}–{activePalace.decadalRange[1]}歲大限</span>
            <span>·</span>
            <span className="tone-gold font-semibold">
              大限{activeDecadalRole} / 流年{activeYearlyRole}
            </span>
          </div>
          <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
            主掌：{ZIWEI_PALACES_DB[normalizePalaceKey(activePalace.name)]?.domain || PALACE_MEANING[normalizePalaceKey(activePalace.name)]}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onStepPalace(-1)}
            aria-label="上一宮"
            className="w-7 h-7 rounded-lg surface-elevated flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onStepPalace(1)}
            aria-label="下一宮"
            className="w-7 h-7 rounded-lg surface-elevated flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {isSheet && onCloseSheet && (
            <button
              type="button"
              onClick={onCloseSheet}
              aria-label="關閉宮位抽屜"
              className="w-7 h-7 rounded-lg pill-cinnabar flex items-center justify-center cursor-pointer ml-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive SanFang SiZheng Quick-Jump Chips */}
      <div className="flex flex-wrap items-center gap-1 text-[10.5px]">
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

      {/* ① PLAIN-LANGUAGE ONE-GLANCE SUMMARY (白話秒懂這一宮) */}
      <div className="editorial-callout callout-gold space-y-1.5 text-xs">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <strong className="text-[11px] tone-gold flex items-center gap-1">
            <MessageCircle className="w-3.5 h-3.5" />
            白話看懂【{normalizePalaceKey(activePalace.name)}】
          </strong>
          <TermExplain term="廟旺落陷" className="text-[10px] tone-indigo font-semibold" />
        </div>
        <p className="text-[12px] leading-[1.75] text-[var(--text-main)]/95">
          {activeSynthesis.plainSummary}
        </p>
      </div>

      {/* ② Domain-Tailored Major Stars Interpretation + Plain Brightness Badge */}
      {activePalace.majorStars.length > 0 && (
        <div className="space-y-2">
          {activePalace.majorStars.map((st) => {
            const starClassic = ZIWEI_STARS_DB[st.name];
            const domainReading = getPureStarInPalaceReading(st.name, activePalace.name);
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
                className="text-xs leading-relaxed text-[var(--text-main)]/92 surface-elevated rounded-xl px-3 py-2.5 space-y-1.5 border border-[var(--border-subtle)]/70"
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
                        className={`text-[10.5px] px-1.5 py-0.2 rounded-full font-bold ${brightCls}`}
                        title={brightInfo.plain}
                      >
                        {brightInfo.short}
                      </span>
                    )}
                    {st.mutagen && (
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10.5px] font-bold ${
                          SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                        }`}
                      >
                        生年化{st.mutagen}
                      </span>
                    )}
                  </div>
                  {starClassic && (
                    <span className="text-[10.5px] text-[var(--text-muted)]">
                      {starClassic.huaQi.split("（")[0]}
                    </span>
                  )}
                </div>
                <p className="text-[11.5px] leading-[1.74]">
                  {domainReading ||
                    starClassic?.mingTrait ||
                    ZIWEI_STAR_PLAIN[st.name] ||
                    "核心主星能量進駐，主導本宮特質。"}
                </p>
                {st.mutagen && starClassic && (
                  <div className="text-[10.5px] tone-indigo pt-1 border-t border-[var(--border-subtle)]/60">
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
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-bold text-[11px] tone-gold">
              本宮吉輔・六煞・雜曜白話拆解
            </span>
            <span className="text-[10px] text-[var(--text-muted)]">
              吉輔 {activeSynthesis.nativeBenefics.length} · 六煞 {activeSynthesis.nativeMalefics.length} · 雜曜 {activeSynthesis.nativeAdjectives.length}
            </span>
          </div>

          {activeSynthesis.nativeBenefics.length > 0 && (
            <div className="space-y-1">
              {activeSynthesis.nativeBenefics.map((b) => (
                <div
                  key={b.name}
                  className="rounded-lg px-2.5 py-1.5 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/22 text-[11px] leading-relaxed"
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
                  className="rounded-lg px-2.5 py-1.5 bg-[var(--accent-cinnabar)]/7 border border-[var(--accent-cinnabar)]/20 text-[11px] leading-relaxed"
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

          {activeSynthesis.nativeAdjectives.length > 0 && (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] text-[var(--text-muted)] font-semibold">
                  本宮雜曜（點擊任一星看白話說明）：
                </span>
                {activeSynthesis.nativeAdjectives.length > 1 && (
                  <button
                    type="button"
                    onClick={onToggleShowAllAdjectives}
                    className="text-[10px] tone-indigo font-bold hover:underline cursor-pointer"
                  >
                    {showAllAdjectives ? "收合列表 ▴" : "展開全部 ▾"}
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {activeSynthesis.nativeAdjectives.map((a) => {
                  const isPicked = inspectedAdjStar === a.name;
                  return (
                    <button
                      key={a.name}
                      type="button"
                      onClick={() => onInspectAdjStar(isPicked ? null : a.name)}
                      className={`text-[10px] px-2 py-0.5 rounded-full font-semibold cursor-pointer transition-all border ${
                        isPicked
                          ? "btn-imperial border-transparent"
                          : "surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                      }`}
                    >
                      {a.name}
                    </button>
                  );
                })}
              </div>

              {activeAdjInfo && !showAllAdjectives && (
                <div className="rounded-lg px-2.5 py-2 surface-card border border-[var(--accent-gold)]/45 text-[11px] leading-relaxed space-y-0.5 animate-scroll-reveal">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="tone-cinnabar">
                      {activeAdjInfo.name} · {activeAdjInfo.huaQi}
                    </strong>
                    <button
                      type="button"
                      onClick={() => onInspectAdjStar(null)}
                      className="text-[10px] text-[var(--text-muted)] cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-[var(--text-main)]/92">{activeAdjInfo.mingTrait}</p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{activeAdjInfo.siHuaNote}</p>
                </div>
              )}

              {showAllAdjectives && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
                  {activeSynthesis.nativeAdjectives.map((a) => {
                    const info = ZIWEI_STARS_DB[a.name];
                    if (!info) return null;
                    return (
                      <div
                        key={a.name}
                        className="text-[10.5px] surface-card rounded-lg px-2.5 py-1.5 border border-[var(--border-subtle)]/70 leading-relaxed space-y-0.5"
                      >
                        <div className="font-bold text-[var(--text-main)]">
                          {info.name}
                          <span className="text-[10.5px] font-normal text-[var(--text-muted)] ml-1">
                            {info.huaQi.split("・")[0]}
                          </span>
                        </div>
                        <p className="text-[var(--text-muted)]">{info.mingTrait}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ④ Evidence-Weighted Balanced Synthesis (優勢 vs 提醒 + 夾宮 + 白話行動建議) */}
      <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-2 text-xs">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-bold text-[11px] tone-gold flex items-center gap-1">
            <Scale className="w-3.5 h-3.5" />
            三方四正 × 夾宮平衡檢核
          </span>
          {activeSynthesis.clamps.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {activeSynthesis.clamps.map((cl) => (
                <span
                  key={cl.label}
                  className={`text-[10.5px] px-1.5 py-0.2 rounded font-bold ${
                    cl.isPositive ? "pill-jade" : "pill-cinnabar"
                  }`}
                >
                  {cl.label}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-1.5 text-[11px] leading-[1.68]">
          <div className="text-[var(--text-main)]/92">
            <strong className="tone-jade">✦ 優勢籌碼：</strong>
            {activePureSW.strength}
          </div>
          <div className="text-[var(--text-main)]/92">
            <strong className="tone-cinnabar">▸ 避坑提醒：</strong>
            {activePureSW.watchout}
          </div>
          <div className="rounded-lg px-2.5 py-1.5 surface-card border-l-2 border-[var(--accent-cyan)] text-[11.5px] text-[var(--text-main)]">
            <strong className="tone-indigo">▸ 白話怎麼做最好：</strong>
            {activeSynthesis.actionCue}
          </div>
        </div>
      </div>

      {/* ⑤ Interactive Palace-Stem Flying SiHua (本宮宮干四化飛星落宮追蹤) */}
      {activePalaceFly && (
        <div className="rounded-xl p-2.5 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <strong className="text-[10.5px] tone-cinnabar inline-flex items-center gap-1">
              <span>✦ {shortPalaceLabel(activePalace.name)}干【{activePalace.heavenlyStem}】</span>
              <TermExplain term="飛星四化" className="font-bold tone-cinnabar" />
              <span className="font-normal text-[var(--text-muted)]">（{activePalaceFly.formula}）</span>
            </strong>
            <span className="text-[10.5px] text-[var(--text-muted)]">點擊跳宮</span>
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
                  className="rounded-lg px-2 py-1.5 surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left cursor-pointer transition-all active:scale-[0.98] space-y-0.5"
                  title={`${tr.classicalCue} — ${tr.actionTip}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className={`tag-slip ${badgeCls} text-[10.5px] font-bold`}>
                      {tr.sihua.slice(1)}·{tr.star}
                    </span>
                    <span className="font-mono text-[10px] font-bold text-[var(--text-main)]">
                      →{tr.targetPalaceShort}
                    </span>
                  </div>
                  <div className="text-[10.5px] text-[var(--text-muted)] truncate">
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
