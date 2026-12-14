"use client";

import React, { useMemo, useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { calculateHeluoLishu } from "@/lib/engines/heluoLishuEngine";
import { HELUO_CANON_RULES } from "@/lib/data/heluoLishuCanonDB";
import { BookOpen, CalendarClock, ChevronDown, Compass, Layers, Sparkles } from "lucide-react";

function MiniHexagramBars({
  binary,
  yuanTangLine,
}: {
  binary: string;
  yuanTangLine: number;
}) {
  // Render top (6) down to bottom (1)
  return (
    <div className="inline-flex flex-col gap-1.5 py-1" aria-hidden="true">
      {[5, 4, 3, 2, 1, 0].map((idx) => {
        const isYang = binary[idx] === "1";
        const isYt = idx + 1 === yuanTangLine;
        const barColor = isYt ? "var(--accent-gold)" : "var(--accent-brand)";
        return (
          <div key={idx} className="flex items-center gap-1.5">
            <span className="w-6 text-[10px] font-mono text-right text-[var(--text-muted)]">
              {isYt ? "元堂" : `${idx + 1}爻`}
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

  if (!heluo) {
    return (
      <section className="surface-card rounded-xl p-6 text-center space-y-2">
        <p className="font-semibold text-sm text-[var(--text-main)]">
          尚未載入出生四柱資料
        </p>
        <p className="text-xs text-[var(--text-muted)]">
          請先於上方完成命造排盤，系統將自動依你的四柱天干地支計算《河洛理數》先天命卦、元堂爻、後天命卦與陽九陰六大運。
        </p>
      </section>
    );
  }

  const cur = heluo.currentDayun;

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
            </div>
            <h3 className="type-heading text-base sm:text-lg text-[var(--text-main)] pt-1">
              《河洛理數》本命先後天雙卦與歲運總覽
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {heluo.summary}
            </p>
          </div>
        </div>

        {/* 2. Xiantian vs Houtian Dual Hexagram Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Xiantian Card */}
          <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-semibold text-[var(--accent-brand)]">
                  先天命卦 · 前半生根基（1–{heluo.xiantianSpanYears} 歲）
                </div>
                <div className="type-heading text-lg text-[var(--text-main)] mt-0.5">
                  第 {heluo.xiantianHexagram.kingWen} 卦 · {heluo.xiantianHexagram.name}
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)]">
                  上{heluo.upperTrigram}下{heluo.lowerTrigram} ｜ 元堂落【{heluo.yuanTangLabel}】
                  （{heluo.yuanTangIsProperPosition ? "陰陽當位" : "陰陽交錯"}）
                </div>
              </div>
              <button
                type="button"
                onClick={() => onInspectHexagram(heluo.xiantianHexagram.kingWen)}
                className="btn-secondary rounded-lg px-2.5 py-1.5 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5 tone-brand" />
                查原典全解
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <MiniHexagramBars
                binary={heluo.xiantianHexagram.binary}
                yuanTangLine={heluo.yuanTangLine}
              />
              <div className="flex-1 min-w-[180px] space-y-1.5 text-xs">
                <div className="text-[11px] font-semibold text-[var(--text-main)]">
                  卦辭原義：{heluo.xiantianHexagram.guaCi}
                </div>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                  {heluo.xiantianHexagram.plainMeaning}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  元堂規則：{heluo.yuanTangRuleNote}
                </p>
              </div>
            </div>
          </div>

          {/* Houtian Card */}
          <div className="rounded-lg bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-semibold text-[var(--accent-gold)]">
                  後天命卦 · 後半生演化（{heluo.xiantianSpanYears + 1}–{heluo.xiantianSpanYears + heluo.houtianSpanYears} 歲）
                </div>
                <div className="type-heading text-lg text-[var(--text-main)] mt-0.5">
                  第 {heluo.houtianHexagram.kingWen} 卦 · {heluo.houtianHexagram.name}
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)]">
                  元堂翻爻 ＋ 上下易位 ｜ 後天元堂落【{heluo.houtianYuanTangLabel}】
                </div>
              </div>
              <button
                type="button"
                onClick={() => onInspectHexagram(heluo.houtianHexagram.kingWen)}
                className="btn-secondary rounded-lg px-2.5 py-1.5 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5 tone-brand" />
                查原典全解
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <MiniHexagramBars
                binary={heluo.houtianHexagram.binary}
                yuanTangLine={heluo.houtianYuanTangLine}
              />
              <div className="flex-1 min-w-[180px] space-y-1.5 text-xs">
                <div className="text-[11px] font-semibold text-[var(--text-main)]">
                  卦辭原義：{heluo.houtianHexagram.guaCi}
                </div>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                  {heluo.houtianHexagram.plainMeaning}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  由先天【{heluo.xiantianHexagram.name}】第 {heluo.yuanTangLine} 爻翻陰陽並互換上下卦而成。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Current Active Dayun Focus */}
        <div className="rounded-lg border border-[var(--accent-brand)]/30 bg-[var(--accent-brand-bg)] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="space-y-0.5">
            <div className="font-bold text-[var(--accent-brand)] inline-flex items-center gap-1.5">
              <CalendarClock className="w-3.5 h-3.5" />
              <span>
                {heluo.targetYear} 年當前大運：{cur.phaseLabel}・{cur.hexagramName}（{cur.lineLabel}）
              </span>
            </div>
            <div className="text-[11.5px] text-[var(--text-secondary)]">
              虛歲 {cur.startAge}–{cur.endAge} 歲（西元 {cur.startYear}–{cur.endYear} 年，
              {cur.isYang ? "陽爻統管 9 年" : "陰爻統管 6 年"}）
            </div>
          </div>
          <button
            type="button"
            onClick={() => onInspectHexagram(cur.hexagramKingWen)}
            className="btn-imperial rounded-lg px-3 py-1.5 text-[11px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>查閱本步大運卦辭</span>
          </button>
        </div>
      </section>

      {/* 4. 12-Step Yang-9 / Yin-6 Dayun Timeline */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-xs sm:text-sm text-[var(--text-main)] inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4 tone-brand" />
            <span>河洛十二步大運時間軸（陽爻管 9 年 · 陰爻管 6 年）</span>
          </div>
          <span className="text-[11px] font-mono text-[var(--text-muted)]">
            目前虛歲 {heluo.currentAge} 歲
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {heluo.dayunTimeline.map((step) => (
            <button
              key={`${step.phase}-${step.stepIndex}`}
              type="button"
              onClick={() => onInspectHexagram(step.hexagramKingWen)}
              className={`text-left rounded-lg p-2.5 border transition-colors cursor-pointer space-y-1 ${
                step.isCurrent
                  ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[10.5px]">
                <span
                  className={
                    step.phase === "xiantian"
                      ? "font-semibold text-[var(--accent-brand)]"
                      : "font-semibold text-[var(--accent-gold)]"
                  }
                >
                  {step.phase === "xiantian" ? "先天" : "後天"}
                </span>
                <span className="font-mono text-[var(--text-muted)]">
                  {step.yearsSpan}年
                </span>
              </div>
              <div className="font-bold text-xs text-[var(--text-main)]">
                {step.hexagramName} · {step.lineLabel}
              </div>
              <div className="text-[10.5px] font-mono text-[var(--text-secondary)]">
                {step.startAge}–{step.endAge} 歲
              </div>
              <div className="text-[10px] font-mono text-[var(--text-muted)]">
                {step.startYear}–{step.endYear}
                {step.isCurrent ? " · 當運" : ""}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 5. Transparent Mathematical Derivation & Classical Canon Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="surface-card rounded-xl p-4 space-y-3">
          <button
            type="button"
            onClick={() => setShowDerivation((v) => !v)}
            className="w-full flex items-center justify-between text-xs font-bold text-[var(--text-main)] cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 tone-brand" />
              四柱天數・地數起卦推導明細（可核驗）
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                showDerivation ? "rotate-180" : ""
              }`}
            />
          </button>

          {showDerivation && (
            <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)] text-xs">
              <div className="grid grid-cols-4 gap-2">
                {heluo.pillars.map((p) => (
                  <div
                    key={p.pillarLabel}
                    className="rounded-lg bg-[var(--bg-card-elevated)] p-2.5 text-center space-y-1"
                  >
                    <div className="text-[10.5px] text-[var(--text-muted)]">{p.pillarLabel}</div>
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {p.stem}{p.branch}
                    </div>
                    <div className="text-[10.5px] font-mono text-[var(--text-secondary)]">
                      干 {p.stemNum}({p.stemPolarity === "odd" ? "天" : "地"})
                    </div>
                    <div className="text-[10.5px] font-mono text-[var(--text-muted)]">
                      支 天{p.branchOdd}/地{p.branchEven}
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-lg bg-[var(--bg-reading-well)] p-3 space-y-1 text-[11.5px] text-[var(--text-secondary)]">
                <div>{heluo.placementRule}</div>
                {heluo.fivePalaceNote && <div>{heluo.fivePalaceNote}</div>}
                <div>
                  天數合計 {heluo.heavenSum}（滿 25 減除、遇十不用 → {heluo.heavenReduced} → {heluo.heavenTrigram}卦）；
                  地數合計 {heluo.earthSum}（滿 30 減除、遇十不用 → {heluo.earthReduced} → {heluo.earthTrigram}卦）。
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="surface-card rounded-xl p-4 space-y-3">
          <button
            type="button"
            onClick={() => setShowCanonRules((v) => !v)}
            className="w-full flex items-center justify-between text-xs font-bold text-[var(--text-main)] cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 tone-gold" />
              《河洛理數》原典起例歌訣（共 {HELUO_CANON_RULES.length} 條）
            </span>
            <ChevronDown
              className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                showCanonRules ? "rotate-180" : ""
              }`}
            />
          </button>

          {showCanonRules && (
            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] max-h-[340px] overflow-y-auto pr-1">
              {HELUO_CANON_RULES.map((rule) => (
                <div
                  key={rule.id}
                  className="rounded-lg bg-[var(--bg-card-elevated)] p-2.5 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[var(--text-main)]">{rule.title}</span>
                    <span className="text-[10.5px] text-[var(--text-muted)]">{rule.chapter}</span>
                  </div>
                  <p className="font-serif-editorial text-[11.5px] text-[var(--accent-brand)]">
                    「{rule.classicalQuote}」
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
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
