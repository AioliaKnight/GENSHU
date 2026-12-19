"use client";

import React, { useMemo, useState } from "react";
import { CalendarClock, Sparkles } from "lucide-react";
import type { LiuYaoResult } from "@/lib/types";
import { calculateLiuYaoYingQi } from "@/lib/engines/liuyaoEngine";
import { HUANGJINCE_6_DOMAINS_DB, lookupYilinTransitionImage } from "@/lib/data/ichingHuangjinceYilinDB";

export function LiuYaoYingQiCard({ result }: { result: LiuYaoResult }) {
  const yingQi = useMemo(() => calculateLiuYaoYingQi(result), [result]);
  const [hjcDomainIdx, setHjcDomainIdx] = useState(0);
  const activeHjc = HUANGJINCE_6_DOMAINS_DB[hjcDomainIdx] || HUANGJINCE_6_DOMAINS_DB[0];
  const yilinImage = useMemo(() => {
    const mainCode = parseInt(result.baseHexagram.binary || "1", 2) || 1;
    const chgCode = result.changedHexagram?.binary ? parseInt(result.changedHexagram.binary, 2) : mainCode;
    return lookupYilinTransitionImage(mainCode, chgCode);
  }, [result.baseHexagram.binary, result.changedHexagram?.binary]);

  return (
    <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3 border border-[var(--border-subtle)]">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="space-y-0.5">
          <h4 className="text-xs sm:text-sm font-serif-editorial font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <CalendarClock className="w-4 h-4 tone-gold" />
            《增刪卜易》未來 30 日應期公曆推演
          </h4>
          <p className="text-[11.5px] text-[var(--text-muted)]">{yingQi.summary}</p>
        </div>
      </div>

      {yingQi.windows.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {yingQi.windows.map((w) => (
            <div
              key={`${w.dateStr}-${w.triggerType}`}
              className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-mono font-bold text-[var(--text-main)]">
                  {w.dateStr} {w.weekday}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11.5px] font-bold ${
                    w.priority === "高" ? "pill-gold" : "pill-indigo"
                  }`}
                >
                  {w.triggerType}
                </span>
              </div>
              <div className="text-[11px] font-semibold tone-gold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {w.dayGanZhi}日
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">{w.reason}</p>
            </div>
          ))}
        </div>
      )}

      <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5 text-xs">
        <div className="surface-elevated rounded-xl p-3 space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-serif-editorial font-bold text-[var(--text-main)]">{yilinImage.title}</span>
            <span className="text-[11px] font-mono pill-indigo px-2 py-0.5 rounded-full font-bold">{yilinImage.ruleId}</span>
          </div>
          <div className="tone-gold font-medium">「{yilinImage.yilinVerse}」</div>
          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
            {yilinImage.symbolicImage} {yilinImage.strategicTakeaway}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[var(--text-main)]">《卜筮正宗・黃金策》六大分科占斷總綱</span>
            <div className="flex flex-wrap gap-1.5">
              {HUANGJINCE_6_DOMAINS_DB.map((d, idx) => (
                <button
                  key={d.ruleId}
                  type="button"
                  onClick={() => setHjcDomainIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                    hjcDomainIdx === idx ? "btn-imperial" : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {d.domain}
                </button>
              ))}
            </div>
          </div>
          <div className="surface-elevated rounded-xl p-3 space-y-1">
            <div className="text-[11.5px] text-[var(--text-main)]">
              <strong className="tone-gold">用神：</strong>{activeHjc.yongShen}　｜　
              <strong className="tone-jade">原神：</strong>{activeHjc.yuanShen}　｜　
              <strong className="tone-cinnabar">忌神：</strong>{activeHjc.jiShen}
            </div>
            <div className="text-[11.5px] tone-indigo">{activeHjc.classicalVerse}</div>
            <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
              <strong>應期樞紐：</strong>{activeHjc.timingKey} {activeHjc.modernGuidance}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
