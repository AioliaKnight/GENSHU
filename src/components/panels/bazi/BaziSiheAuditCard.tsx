"use client";

import React from "react";
import type { BaziSiheAudit } from "@/lib/engines/baziSiheEngine";
import { TermExplain } from "@/components/common/TermExplain";
import { AlertTriangle, CheckCircle2, Compass, Scale, Sparkles } from "lucide-react";

interface BaziSiheAuditCardProps {
  sihe: BaziSiheAudit;
}

export function BaziSiheAuditCard({ sihe }: BaziSiheAuditCardProps) {
  const confStyle =
    sihe.confidence === "高"
      ? "pill-jade"
      : sihe.confidence === "中"
      ? "pill-gold"
      : "pill-cinnabar";

  return (
    <section
      aria-label="八字四參合定用複核"
      className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <Scale className="w-4 h-4 tone-gold shrink-0" />
            <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              <TermExplain term="四參合定用" label="四參合定用複核" className="font-bold" />
              <span className="text-[var(--text-muted)] font-normal text-xs sm:text-sm ml-1">
                （旺衰 × 格局 × 調候 × 流通）
              </span>
            </h4>
            <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${confStyle}`}>
              共識 {sihe.consensusScore}% · 置信度{sihe.confidence}
            </span>
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)]">
            告別「身弱就機械忌食傷」的單維誤判，同時以四大古典派別交叉投票驗證真用神。
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs shrink-0">
          <span className="text-[var(--text-muted)]">四派綜合用神：</span>
          {sihe.finalYongShen.map((el) => (
            <span
              key={el}
              className="px-2.5 py-0.5 rounded-lg bg-[var(--accent-gold-bg)] tone-gold font-extrabold border border-[var(--accent-gold)]/30"
            >
              {el}
            </span>
          ))}
        </div>
      </div>

      {/* 4 Classical School Factor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {sihe.fourFactors.map((f, idx) => (
          <div
            key={f.id}
            className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[var(--text-main)]">
                0{idx + 1}. {f.label}
              </span>
              <span className="text-[11px] font-semibold tone-jade">
                偏向：{f.favored.join("・")}
              </span>
            </div>
            <p className="text-xs text-[var(--text-main)]/88 leading-relaxed">{f.verdict}</p>
            <div className="text-[10.5px] text-[var(--text-muted)]">依據：{f.basis}</div>
          </div>
        ))}
      </div>

      {/* Inter-School Disagreement Callout (if any) */}
      {sihe.hasSchoolDisagreement && sihe.disagreementNote && (
        <div className="rounded-xl bg-[var(--accent-ochre)]/10 border border-[var(--accent-ochre)]/35 p-3.5 flex items-start gap-2.5 text-xs">
          <AlertTriangle className="w-4 h-4 tone-ochre shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-bold tone-ochre">學派分歧透明提示（旺衰派 vs 調候派）</div>
            <p className="text-[var(--text-main)]/90 leading-relaxed">{sihe.disagreementNote}</p>
          </div>
        </div>
      )}

      {/* Constructive Reframing Path (Anti-Fatalism) */}
      <div className="rounded-xl bg-[var(--accent-jade-bg)]/40 border border-[var(--accent-jade)]/25 p-3.5 sm:p-4 space-y-2 text-xs">
        <div className="flex items-center gap-1.5 font-bold tone-jade">
          <Sparkles className="w-3.5 h-3.5" />
          壓力五行【{sihe.constructiveReframing.challengeElement}】正向轉化路徑（反宿命論指南）
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11.5px] leading-relaxed">
          <div className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)]">
            <div className="font-bold text-[var(--text-muted)] mb-0.5">舊派宿命誤區</div>
            <p className="text-[var(--text-muted)]">{sihe.constructiveReframing.oldFatalisticTrap}</p>
          </div>
          <div className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)]">
            <div className="font-bold tone-indigo mb-0.5 flex items-center gap-1">
              <Compass className="w-3 h-3" />
              原廠潛能重譯
            </div>
            <p className="text-[var(--text-main)]/90">{sihe.constructiveReframing.modernReframing}</p>
          </div>
          <div className="rounded-lg bg-[var(--bg-card)] p-2.5 border border-[var(--border-subtle)]">
            <div className="font-bold tone-jade mb-0.5 flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              落地轉化行動
            </div>
            <p className="text-[var(--text-main)]/90">{sihe.constructiveReframing.actionableShift}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
