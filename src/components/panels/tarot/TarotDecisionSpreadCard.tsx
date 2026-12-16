"use client";

import React, { useMemo, useState } from "react";
import { GitCompareArrows, RefreshCw, Sparkles } from "lucide-react";
import { castTwoPathDecisionSpread } from "@/lib/engines/tarotDecisionEngine";

export function TarotDecisionSpreadCard() {
  const [question, setQuestion] = useState("本季職涯與專案方向的關鍵抉擇");
  const [optionA, setOptionA] = useState("方案 A：主動轉戰新賽道");
  const [optionB, setOptionB] = useState("方案 B：深耕現有核心領域");
  const [seed, setSeed] = useState(1);

  const spread = useMemo(
    () => castTwoPathDecisionSpread(question, optionA, optionB, seed),
    [question, optionA, optionB, seed]
  );

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-5">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <GitCompareArrows className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
              二擇一決策對照牌陣（A vs B 七張結構與元素解析）
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            同步比較兩條路徑的展開過程、落地結果與隱藏盲點，並統計火土風水元素與大阿爾克那權重。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSeed((n) => n + 1)}
          className="w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-xl btn-imperial text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          重新抽牌比較
        </button>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="核心決策問題"
          className="mingli-field min-h-[42px] px-3 py-2 rounded-xl"
        />
        <input
          type="text"
          value={optionA}
          onChange={(e) => setOptionA(e.target.value)}
          placeholder="選項 A 描述"
          className="mingli-field min-h-[42px] px-3 py-2 rounded-xl"
        />
        <input
          type="text"
          value={optionB}
          onChange={(e) => setOptionB(e.target.value)}
          placeholder="選項 B 描述"
          className="mingli-field min-h-[42px] px-3 py-2 rounded-xl"
        />
      </div>

      {/* A vs B Score Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div
          className={`rounded-xl p-3.5 border ${
            spread.recommendedPath === "optionA"
              ? "surface-card border-[var(--accent-jade)]"
              : "surface-elevated border-[var(--border-subtle)]"
          } space-y-1.5`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-[var(--text-main)]">{spread.optionA}</span>
            <span className="font-mono font-bold tone-jade">{spread.pathAScore} 分</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent-jade)]"
              style={{ width: `${spread.pathAScore}%` }}
            />
          </div>
        </div>

        <div
          className={`rounded-xl p-3.5 border ${
            spread.recommendedPath === "optionB"
              ? "surface-card border-[var(--accent-gold)]"
              : "surface-elevated border-[var(--border-subtle)]"
          } space-y-1.5`}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold text-[var(--text-main)]">{spread.optionB}</span>
            <span className="font-mono font-bold tone-gold">{spread.pathBScore} 分</span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
            <div
              className="h-full rounded-full bg-[var(--accent-gold)]"
              style={{ width: `${spread.pathBScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* 7-Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
        {spread.slots.map((slot) => (
          <div
            key={`${slot.slotIndex}-${slot.card.id}`}
            className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10.5px] font-bold text-[var(--text-muted)]">{slot.role}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                  slot.isReversed ? "pill-cinnabar" : "pill-jade"
                }`}
              >
                {slot.isReversed ? "逆位" : "正位"}
              </span>
            </div>
            <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
              {slot.card.name}
              <span className="text-[10.5px] text-[var(--text-muted)] ml-1">
                （{slot.card.element}）
              </span>
            </div>
            <p className="text-xs sm:text-[11.5px] text-[var(--text-muted)] leading-relaxed">
              {slot.reading}
            </p>
          </div>
        ))}
      </div>

      {/* Verdict & Deck Structural Diagnostics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        <div className="editorial-callout callout-gold space-y-1">
          <div className="font-bold tone-gold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            二擇一綜合判定
          </div>
          <p className="leading-relaxed text-[var(--text-main)]/90">{spread.verdictSummary}</p>
          {spread.blindspotAction && (
            <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
              {spread.blindspotAction}
            </p>
          )}
        </div>

        <div className="editorial-callout callout-indigo space-y-1">
          <div className="font-bold tone-indigo">
            牌組結構解析（大牌 {spread.diagnostics.majorRatioPct}% · 宮廷牌 {spread.diagnostics.courtRatioPct}% · 主導元素：{spread.diagnostics.dominantElement}）
          </div>
          <p className="leading-relaxed text-[var(--text-main)]/90">
            {spread.diagnostics.structureNote}
          </p>
          {spread.elementContrast && (
            <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)] pt-1 border-t border-[var(--border-subtle)]">
              {spread.elementContrast}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
