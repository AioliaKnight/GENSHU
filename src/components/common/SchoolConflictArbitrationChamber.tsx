"use client";

import React, { useState } from "react";
import type { SchoolConflictReport } from "@/lib/engines/schoolConflictGraphEngine";
import { Scale, ShieldAlert, Sparkles, GitCompareArrows } from "lucide-react";
import { useReadingLens } from "@/components/common/ReadingLensToggle";

/**
 * GENSHU · 玄樞 — 跨派系衝突仲裁室（v11.0）
 * 呈現東方內部、流派法門、西方內部與東西跨脈的具名對撞，
 * 讓使用者看懂「為什麼不同派系說法相反」以及「誰管短期、誰管長期」。
 */
export function SchoolConflictArbitrationChamber({
  report,
  compact = false,
}: {
  report: SchoolConflictReport;
  compact?: boolean;
}) {
  const [selectedId, setSelectedId] = useState<string>(report.conflicts[0]?.id || "");
  const { showProSignals } = useReadingLens("both");
  const active =
    report.conflicts.find((c) => c.id === selectedId) || report.conflicts[0];

  if (!active) return null;

  const toneForCategory = (cat: string) => {
    if (cat === "東方內部衝突") return "pill-jade";
    if (cat === "流派法門差異") return "pill-indigo";
    if (cat === "西方內部衝突") return "pill-gold";
    if (cat === "東西跨脈衝突") return "pill-cinnabar";
    return "pill-jade";
  };

  return (
    <section className="surface-card rounded-xl p-5 sm:p-6 space-y-4 border border-[var(--border-strong)]/65">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-7 h-7 rounded-lg seal-stamp inline-flex items-center justify-center font-serif-editorial text-xs font-bold shrink-0">
              仲裁
            </span>
            <h3 className="font-serif-editorial text-base sm:text-lg font-bold tracking-[0.03em]">
              跨派系衝突圖譜與仲裁室
            </h3>
            <span className={`tag-verdict ${toneForCategory(report.dominantConflictType)}`}>
              主軸：{report.dominantConflictType}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            不同命理派系觀測維度各異；把看似矛盾的訊號攤開對話，往往藏著這張命盤最關鍵的避險與破局密碼。
          </p>
        </div>
        <div className="surface-elevated rounded-xl px-3.5 py-2 border border-[var(--border-subtle)] text-right shrink-0">
          <div className="text-[10px] text-[var(--text-muted)]">全盤派系張力指數</div>
          <div className="font-mono font-bold text-base tone-cinnabar leading-tight">
            {report.overallTensionIndex} / 100
          </div>
        </div>
      </div>

      {/* Executive Arbitration Summary */}
      <div className="editorial-callout callout-brand text-[13px] leading-[1.82] text-[var(--text-main)]">
        <strong className="font-serif-editorial font-bold tone-brand mr-1.5">
          ▸ 總覽分層裁決：
        </strong>
        {report.executiveArbitration}
      </div>

      {/* Selector Tabs for Detected Conflicts */}
      {report.conflicts.length > 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2" role="tablist" aria-label="已偵測派系衝突切換">
          {report.conflicts.map((item) => {
            const isSel = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSel}
                onClick={() => setSelectedId(item.id)}
                className={`rounded-xl p-3 text-left border transition-all cursor-pointer space-y-1.5 ${
                  isSel
                    ? "btn-imperial border-transparent shadow-sm"
                    : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 text-[10.5px]">
                  <span className={isSel ? "opacity-90 font-semibold" : "text-[var(--text-muted)] font-semibold"}>
                    {item.category}
                  </span>
                  <span
                    className={`font-mono font-bold px-1.5 py-0.5 rounded ${
                      isSel ? "bg-black/20 text-[var(--btn-primary-text)]" : "surface-card tone-cinnabar"
                    }`}
                  >
                    張力 {item.severity}
                  </span>
                </div>
                <div className="font-serif-editorial text-xs font-bold leading-snug line-clamp-2">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Active Conflict Detailed Dialogue & Arbitration Dossier */}
      <div className="space-y-3.5 pt-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <GitCompareArrows className="w-4 h-4 tone-brand shrink-0" />
            <h4 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)]">
              {active.title}
            </h4>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {showProSignals && (
              <span className="text-[10.5px] font-mono px-2 py-0.5 rounded surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)]">
                RULE: {active.id}
              </span>
            )}
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full pill-cinnabar">
              {active.severityLabel}（{active.severity}/100）
            </span>
          </div>
        </div>

        {/* Side-by-Side School A vs School B Voices + Live Evidence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[12.5px]">
          <div className="surface-elevated rounded-xl p-3.5 border-l-2 border-[var(--accent-jade)] space-y-2">
            <div className="font-bold tone-jade text-xs">{active.schoolAName}</div>
            <div className="text-[11.5px] px-2.5 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] text-[var(--text-main)] font-medium">
              實算依據：{active.evidenceA}
            </div>
            <p className="leading-[1.78] text-[var(--text-secondary)]">{active.schoolAVoice}</p>
          </div>

          <div className="surface-elevated rounded-xl p-3.5 border-l-2 border-[var(--accent-cinnabar)] space-y-2">
            <div className="font-bold tone-cinnabar text-xs">{active.schoolBName}</div>
            <div className="text-[11.5px] px-2.5 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] text-[var(--text-main)] font-medium">
              實算依據：{active.evidenceB}
            </div>
            <p className="leading-[1.78] text-[var(--text-secondary)]">{active.schoolBVoice}</p>
          </div>
        </div>

        {/* Why They Disagree + Real-Life Feeling */}
        {!compact && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[12.5px]">
            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1">
              <div className="font-bold text-xs tone-indigo flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 shrink-0" />
                為何兩派說法會相反（方法論拆解）
              </div>
              <p className="leading-[1.78] text-[var(--text-secondary)]">{active.whyTheyDisagree}</p>
            </div>
            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1">
              <div className="font-bold text-xs tone-gold flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                在現實生活中的真實體感
              </div>
              <p className="leading-[1.78] text-[var(--text-secondary)]">{active.realLifeFeeling}</p>
            </div>
          </div>
        )}

        {/* Arbitration Rule & Dual-Track Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 text-[12.5px]">
          <div className="lg:col-span-5 editorial-callout callout-gold space-y-1.5">
            <div className="font-bold text-xs tone-gold">分層裁決（誰管短期・誰管長期）</div>
            <p className="leading-[1.75] text-[var(--text-main)]/92">{active.arbitrationRule}</p>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
              <span className="px-2 py-0.5 rounded surface-card border border-[var(--border-subtle)]">
                短期把關：{active.shortTermOwner}
              </span>
              <span className="px-2 py-0.5 rounded surface-card border border-[var(--border-subtle)]">
                長期主導：{active.longTermOwner}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 editorial-callout callout-jade space-y-1.5">
            <div className="font-bold text-xs tone-jade flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              化解衝突的雙軌實戰策略
            </div>
            <p className="leading-[1.8] text-[var(--text-main)]/94">{active.dualTrackAction}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
