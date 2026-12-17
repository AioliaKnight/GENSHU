"use client";

import React, { useMemo, useState } from "react";
import { Brain, CheckCircle2, Compass, RotateCcw, Sparkles, Target } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  DECISION_ITEMS,
  JUNG8_ITEMS,
  OCEAN_ITEMS,
  evaluatePsychometricSuite,
  type PsychSuiteAnswers,
  type PsychSuiteEvaluation,
  type PsychTestId,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";

interface LivingChartPsychSuiteCardProps {
  analysis: UnifiedAnalysisResponse;
  answers: PsychSuiteAnswers;
  onChangeAnswers: (next: PsychSuiteAnswers) => void;
  evaluation?: PsychSuiteEvaluation;
}

const LIKERT_PILLS: Array<{ val: 1 | 2 | 3 | 4 | 5; short: string; full: string }> = [
  { val: 1, short: "1", full: "非常不符" },
  { val: 2, short: "2", full: "不太符合" },
  { val: 3, short: "3", full: "中立" },
  { val: 4, short: "4", full: "頗為符合" },
  { val: 5, short: "5", full: "非常符合" },
];

export function LivingChartPsychSuiteCard({
  analysis,
  answers,
  onChangeAnswers,
  evaluation,
}: LivingChartPsychSuiteCardProps) {
  const [activeTest, setActiveTest] = useState<PsychTestId>("ocean");
  const [stepIndex, setStepIndex] = useState<Record<PsychTestId, number>>({
    ocean: 0,
    jung8: 0,
    decision: 0,
  });

  const evalResult = useMemo(
    () => evaluation ?? evaluatePsychometricSuite(answers, analysis),
    [evaluation, answers, analysis]
  );

  const tabs: Array<{
    id: PsychTestId;
    title: string;
    subtitle: string;
    done: number;
    total: number;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: "ocean",
      title: "IPIP 五大人格",
      subtitle: "反向題校準・OCEAN 光譜",
      done: evalResult.ocean.completedCount,
      total: evalResult.ocean.totalCount,
      icon: Sparkles,
    },
    {
      id: "jung8",
      title: "榮格八維認知",
      subtitle: "8D 餘弦匹配・壓力反噬軸",
      done: evalResult.jung8.completedCount,
      total: evalResult.jung8.totalCount,
      icon: Brain,
    },
    {
      id: "decision",
      title: "決策與修復原型",
      subtitle: "情境選擇・取代手動滑桿",
      done: evalResult.decision.completedCount,
      total: evalResult.decision.totalCount,
      icon: Target,
    },
  ];

  const handleResetTest = (testId: PsychTestId) => {
    onChangeAnswers({
      ...answers,
      [testId]: {},
    });
    setStepIndex((prev) => ({ ...prev, [testId]: 0 }));
  };

  const currentOceanIdx = Math.min(stepIndex.ocean, OCEAN_ITEMS.length - 1);
  const currentJungIdx = Math.min(stepIndex.jung8, JUNG8_ITEMS.length - 1);
  const currentDecIdx = Math.min(stepIndex.decision, DECISION_ITEMS.length - 1);

  return (
    <section
      id="lab-mod-psych-suite"
      className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] overflow-hidden"
    >
      {/* Top Neo-Lab Header */}
      <div
        className="px-4 py-4 sm:px-6 sm:py-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        style={{
          background:
            "linear-gradient(135deg, rgba(60, 110, 103, 0.12), rgba(99, 102, 241, 0.08), rgba(182, 146, 86, 0.08))",
        }}
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--accent-brand)] font-bold">
            <Compass className="h-3.5 w-3.5" />
            <span>IRT-EAP 心理測評校準室・免手動滑桿</span>
          </div>
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
            三套心理測驗 × 命盤交叉印證，精準校準你的活盤權重
          </h2>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            {evalResult.synthesisBody}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-2 text-right">
            <div className="text-[10px] font-mono text-[var(--text-muted)]">Fisher 資訊增益</div>
            <div className="text-sm font-mono font-bold text-[var(--accent-brand)]">
              I(θ) = {evalResult.irt.fisherInformationTotal.toFixed(1)} · +{evalResult.irt.precisionGainPct}%
            </div>
          </div>
        </div>
      </div>

      {/* 3-Test Selector Strip */}
      <div className="p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTest === tab.id;
            const complete = tab.done === tab.total;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTest(tab.id)}
                className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                  active
                    ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)]/60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-main)]">
                    <Icon className="h-4 w-4 text-[var(--accent-brand)] shrink-0" />
                    <span>{tab.title}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent-brand)]">
                    {complete && <CheckCircle2 className="h-3.5 w-3.5" />}
                    {tab.done}/{tab.total}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)] mt-1">{tab.subtitle}</div>
                <div className="mt-2 h-1 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.round((tab.done / tab.total) * 100)}%`,
                      backgroundColor: "var(--accent-brand)",
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* TEST 1: IPIP-OCEAN */}
        {activeTest === "ocean" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Interactive Question Stage */}
            <div className="lg:col-span-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[var(--accent-brand)]">
                    題目 {currentOceanIdx + 1} / {OCEAN_ITEMS.length} · 維度 {OCEAN_ITEMS[currentOceanIdx].domain}
                  </span>
                  {evalResult.ocean.completedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleResetTest("ocean")}
                      className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重測
                    </button>
                  )}
                </div>

                <p className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)] leading-relaxed">
                  「{OCEAN_ITEMS[currentOceanIdx].prompt}」
                </p>

                <div className="grid grid-cols-5 gap-1.5 sm:gap-2 pt-1">
                  {LIKERT_PILLS.map((opt) => {
                    const itemId = OCEAN_ITEMS[currentOceanIdx].id;
                    const selected = answers.ocean[itemId] === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => {
                          onChangeAnswers({
                            ...answers,
                            ocean: { ...answers.ocean, [itemId]: opt.val },
                          });
                          if (currentOceanIdx < OCEAN_ITEMS.length - 1) {
                            setStepIndex((p) => ({ ...p, ocean: currentOceanIdx + 1 }));
                          }
                        }}
                        className={`rounded-xl border px-1.5 py-2.5 text-center transition-all cursor-pointer ${
                          selected
                            ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                            : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-brand)]"
                        }`}
                      >
                        <div className="text-sm font-mono font-bold">{opt.short}</div>
                        <div className={`text-[10px] mt-0.5 ${selected ? "text-white/90" : "text-[var(--text-muted)]"}`}>
                          {opt.full}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact question jumper dots */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex flex-wrap gap-1.5">
                  {OCEAN_ITEMS.map((item, idx) => {
                    const answered = typeof answers.ocean[item.id] === "number";
                    const isCur = idx === currentOceanIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setStepIndex((p) => ({ ...p, ocean: idx }))}
                        className={`h-6 w-6 rounded-md text-[10px] font-mono font-semibold border transition-colors cursor-pointer ${
                          isCur
                            ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                            : answered
                              ? "border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live OCEAN Result & East-West Resonance */}
            <div className="lg:col-span-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[var(--accent-gold)] font-bold">
                    IPIP-OCEAN 即時剖析
                  </div>
                  <div className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                    主導原型：{evalResult.ocean.archetypeTitle}
                  </div>
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[11px] font-mono text-[var(--accent-brand)]">
                  {evalResult.ocean.isComplete ? "已完成校準" : `進度 ${evalResult.ocean.completedCount}/${evalResult.ocean.totalCount}`}
                </span>
              </div>

              <div className="space-y-2">
                {evalResult.ocean.domains.map((d) => (
                  <div key={d.domain} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--text-main)]">
                        {d.domain} · {d.label}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {d.levelLabel} · <strong className="text-[var(--accent-brand)]">{d.score}</strong>
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${d.score}%`,
                          backgroundColor: d.level === "high" ? "var(--accent-brand)" : "var(--accent-gold)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] space-y-1.5">
                <p>{evalResult.ocean.eastWestResonance}</p>
                <p className="text-[var(--text-muted)]">行動建議：{evalResult.ocean.actionAdvice}</p>
              </div>
            </div>
          </div>
        )}

        {/* TEST 2: JUNGIAN 8-COGNITIVE FUNCTIONS */}
        {activeTest === "jung8" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[var(--accent-brand)]">
                    情境 {currentJungIdx + 1} / {JUNG8_ITEMS.length} · 榮格八維二選一
                  </span>
                  {evalResult.jung8.completedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleResetTest("jung8")}
                      className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重測
                    </button>
                  )}
                </div>

                <p className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)] leading-relaxed">
                  {JUNG8_ITEMS[currentJungIdx].prompt}
                </p>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {(["A", "B"] as const).map((choice) => {
                    const item = JUNG8_ITEMS[currentJungIdx];
                    const opt = choice === "A" ? item.optionA : item.optionB;
                    const selected = answers.jung8[item.id] === choice;
                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => {
                          onChangeAnswers({
                            ...answers,
                            jung8: { ...answers.jung8, [item.id]: choice },
                          });
                          if (currentJungIdx < JUNG8_ITEMS.length - 1) {
                            setStepIndex((p) => ({ ...p, jung8: currentJungIdx + 1 }));
                          }
                        }}
                        className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                          selected
                            ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                            : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-brand)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs sm:text-sm font-semibold">{opt.label}</span>
                          <span
                            className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                              selected ? "bg-white/20 text-white" : "bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]"
                            }`}
                          >
                            {opt.fn}
                          </span>
                        </div>
                        <div className={`text-[11px] mt-1 ${selected ? "text-white/85" : "text-[var(--text-muted)]"}`}>
                          {opt.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                {JUNG8_ITEMS.map((item, idx) => {
                  const answered = Boolean(answers.jung8[item.id]);
                  const isCur = idx === currentJungIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStepIndex((p) => ({ ...p, jung8: idx }))}
                      className={`h-6 w-6 rounded-md text-[10px] font-mono font-semibold border transition-colors cursor-pointer ${
                        isCur
                          ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                          : answered
                            ? "border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3.5">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[var(--accent-gold)] font-bold">
                8D 向量餘弦匹配結果（TOP 3 原型）
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {evalResult.jung8.topMatches.map((m, i) => (
                  <div
                    key={m.code}
                    className={`rounded-xl border p-3 ${
                      i === 0
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono font-bold">
                      <span className="text-[var(--accent-brand)]">{m.code}</span>
                      <span>{m.similarityPct}%</span>
                    </div>
                    <div className="text-xs font-bold text-[var(--text-main)] mt-1">{m.title}</div>
                    <div className="text-[10px] font-mono text-[var(--text-muted)] mt-1">
                      {m.stack.join(" → ")}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] space-y-1.5">
                <p>{evalResult.jung8.eastWestResonance}</p>
                <p className="text-[var(--text-muted)]">{evalResult.jung8.gripWarning}</p>
              </div>
            </div>
          </div>
        )}

        {/* TEST 3: DECISION & STRESS RECOVERY ARCHETYPE */}
        {activeTest === "decision" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-[var(--accent-brand)]">
                    情境 {currentDecIdx + 1} / {DECISION_ITEMS.length} · 決策與抗壓校準
                  </span>
                  {evalResult.decision.completedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleResetTest("decision")}
                      className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      重測
                    </button>
                  )}
                </div>

                <p className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)] leading-relaxed">
                  {DECISION_ITEMS[currentDecIdx].prompt}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {DECISION_ITEMS[currentDecIdx].options.map((opt) => {
                    const itemId = DECISION_ITEMS[currentDecIdx].id;
                    const selected = answers.decision[itemId] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          onChangeAnswers({
                            ...answers,
                            decision: { ...answers.decision, [itemId]: opt.value },
                          });
                          if (currentDecIdx < DECISION_ITEMS.length - 1) {
                            setStepIndex((p) => ({ ...p, decision: currentDecIdx + 1 }));
                          }
                        }}
                        className={`text-left rounded-xl border p-3 transition-all cursor-pointer ${
                          selected
                            ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                            : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-brand)]"
                        }`}
                      >
                        <div className="text-xs font-bold">{opt.label}</div>
                        <div className={`text-[11px] mt-0.5 ${selected ? "text-white/85" : "text-[var(--text-muted)]"}`}>
                          {opt.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-subtle)]">
                {DECISION_ITEMS.map((item, idx) => {
                  const answered = typeof answers.decision[item.id] === "number";
                  const isCur = idx === currentDecIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStepIndex((p) => ({ ...p, decision: idx }))}
                      className={`h-6 w-6 rounded-md text-[10px] font-mono font-semibold border transition-colors cursor-pointer ${
                        isCur
                          ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                          : answered
                            ? "border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]"
                            : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3.5">
              <div>
                <div className="text-[10.5px] font-mono uppercase tracking-[0.12em] text-[var(--accent-gold)] font-bold">
                  決策與修復原型結果
                </div>
                <div className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                  {evalResult.decision.archetypeTitle}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: "風險承受度", score: evalResult.decision.riskScore },
                  { label: "長期佈局格局", score: evalResult.decision.horizonScore },
                  { label: "自主掌控需求", score: evalResult.decision.autonomyScore },
                  { label: "抗壓回彈韌性", score: evalResult.decision.recoveryScore },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5">
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span>{m.label}</span>
                      <span className="font-mono font-bold text-[var(--accent-brand)]">{m.score}</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${m.score}%`, backgroundColor: "var(--accent-brand)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-xs leading-relaxed text-[var(--text-secondary)] space-y-1.5">
                <p>{evalResult.decision.archetypeSummary}</p>
                <p className="text-[var(--text-muted)]">專屬護欄：{evalResult.decision.guardrailAdvice}</p>
                <p className="text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
                  {evalResult.decision.eastWestResonance}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
