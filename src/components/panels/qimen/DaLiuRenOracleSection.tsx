"use client";

import React, { useMemo, useState } from "react";
import { Compass, RefreshCw, ScrollText, ShieldAlert, Sparkles } from "lucide-react";
import { castDaLiuRenOracle } from "@/lib/data/daliurenCanonDB";

const PRESET_QUESTIONS = [
  "近期事業推進與轉折決策",
  "合作簽約與談判能否順成",
  "資金佈局與財務風險評估",
  "感情與重要人際互動走勢",
] as const;

export function DaLiuRenOracleSection({ activeDate }: { activeDate: Date }) {
  const [question, setQuestion] = useState<string>(PRESET_QUESTIONS[0]);
  const [castSeed, setCastSeed] = useState<number>(0);

  const oracle = useMemo(() => {
    const seededDate = new Date(activeDate.getTime() + castSeed * 60_000);
    return castDaLiuRenOracle(question, seededDate);
  }, [activeDate, question, castSeed]);

  const tierPillClass =
    oracle.overallTier === "大吉順成"
      ? "pill-jade"
      : oracle.overallTier === "先曲後直"
      ? "pill-gold"
      : oracle.overallTier === "穩守化解"
      ? "pill-indigo"
      : "pill-cinnabar";

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <ScrollText className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
              大六壬即時起課・月將加時與三傳十二將
            </h3>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${tierPillClass}`}>
              {oracle.overallTier}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            同步當前奇門盤面時刻，依《大六壬指南》月將加時、九宗門課體與三傳十二天將推演事體演變。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCastSeed((n) => n + 1)}
          className="w-full sm:w-auto min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold surface-elevated border border-[var(--border-strong)]/60 hover:border-[var(--accent-gold)] inline-flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98] transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5 tone-gold" />
          重新起課
        </button>
      </div>

      {/* Question Input + Quick Preset Pills */}
      <div className="space-y-2">
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="輸入欲占事項（例如：本季專案合作是否順利）"
            className="mingli-field flex-1 min-h-[42px] px-3 py-2 rounded-xl text-xs sm:text-sm"
          />
        </div>
        <div className="flex overflow-x-auto mobile-scroll-x scrollbar-none sm:flex-wrap gap-1.5 pb-0.5">
          {PRESET_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuestion(q)}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer touch-manipulation active:scale-[0.98] transition-all border shrink-0 snap-start ${
                question === q
                  ? "pill-gold border-[var(--accent-gold)] font-bold"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Telemetry Strip: 月將 / 占時 / 課體 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)]">
          <div className="text-[10.5px] text-[var(--text-muted)]">月將（太陽過宮）</div>
          <div className="font-serif-editorial font-bold text-sm tone-gold mt-0.5">
            {oracle.monthGeneral}
          </div>
        </div>
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)]">
          <div className="text-[10.5px] text-[var(--text-muted)]">占時與晝夜貴人</div>
          <div className="font-serif-editorial font-bold text-sm tone-indigo mt-0.5">
            {oracle.hourBranch}
          </div>
        </div>
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)]">
          <div className="text-[10.5px] text-[var(--text-muted)]">九宗門課體</div>
          <div className="font-serif-editorial font-bold text-sm tone-cinnabar mt-0.5">
            {oracle.method.name}
          </div>
        </div>
      </div>

      {/* Three Transmissions (初傳 / 中傳 / 末傳) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {oracle.transmissions.map((tr) => {
          const isGood =
            tr.general.auspiciousness === "大吉將" || tr.general.auspiciousness === "中吉將";
          const isWarn = tr.general.auspiciousness === "凶煞警戒";
          return (
            <div
              key={tr.stage}
              className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-[var(--text-muted)]">{tr.stage}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    isGood ? "pill-jade" : isWarn ? "pill-cinnabar" : "pill-indigo"
                  }`}
                >
                  {tr.general.auspiciousness}
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-serif-editorial font-bold text-lg tone-gold">
                  {tr.branch}
                </span>
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  {tr.general.name}
                </span>
                <span className="text-[11px] text-[var(--text-muted)]">（{tr.general.element}）</span>
              </div>

              <div className="text-[11px] font-medium tone-indigo">{tr.general.domain}</div>
              <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                {tr.general.modernAdvice}
              </p>
            </div>
          );
        })}
      </div>

      {/* Verdict & Action Guide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="editorial-callout callout-gold space-y-1">
          <div className="font-bold tone-gold flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5" />
            課體總斷（{oracle.castTime}）
          </div>
          <p className="leading-relaxed text-[var(--text-main)]/90">{oracle.verdictSummary}</p>
        </div>

        <div className="editorial-callout callout-jade space-y-1">
          <div className="font-bold tone-jade flex items-center gap-1.5">
            {oracle.overallTier === "警戒避險" ? (
              <ShieldAlert className="w-3.5 h-3.5 tone-cinnabar" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            實務行動策論
          </div>
          <p className="leading-relaxed text-[var(--text-main)]/90">{oracle.actionGuide}</p>
        </div>
      </div>
    </section>
  );
}
