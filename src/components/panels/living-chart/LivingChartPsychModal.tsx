"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Sparkles,
  Target,
  Wind,
  X,
} from "lucide-react";
import {
  DECISION_ITEMS,
  JUNG8_ITEMS,
  OCEAN_ITEMS,
  type PsychSuiteAnswers,
  type PsychSuiteEvaluation,
  type PsychTestId,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import type { AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
import { LivingChartPsychCompletionCeremony } from "./LivingChartPsychCompletionCeremony";

export const PSYCH_MODAL_SNOOZE_SESSION_KEY = "genshu_psych_modal_snoozed_v1";

interface LivingChartPsychModalProps {
  open: boolean;
  answers: PsychSuiteAnswers;
  evaluation: PsychSuiteEvaluation;
  priorVector: AxisVector;
  posteriorVector: AxisVector;
  onChangeAnswers: (next: PsychSuiteAnswers) => void;
  onClose: () => void;
  onSnoozeSession: () => void;
  onOpenFullSuite: () => void;
  onGoForecast: () => void;
  onGoExplore: () => void;
  onPulseAstrolabe: () => void;
}

const LIKERT_OPTIONS: Array<{ val: 1 | 2 | 3 | 4 | 5; label: string }> = [
  { val: 1, label: "非常不符" },
  { val: 2, label: "不太符合" },
  { val: 3, label: "普通中立" },
  { val: 4, label: "頗為符合" },
  { val: 5, label: "非常符合" },
];

type ActiveQuestionPointer =
  | { test: "ocean"; index: number }
  | { test: "jung8"; index: number }
  | { test: "decision"; index: number }
  | { test: "complete"; index: 0 };

function findNextUnanswered(answers: PsychSuiteAnswers): ActiveQuestionPointer {
  const oceanIdx = OCEAN_ITEMS.findIndex((item) => typeof answers.ocean[item.id] !== "number");
  if (oceanIdx >= 0) return { test: "ocean", index: oceanIdx };

  const jungIdx = JUNG8_ITEMS.findIndex((item) => !answers.jung8[item.id]);
  if (jungIdx >= 0) return { test: "jung8", index: jungIdx };

  const decIdx = DECISION_ITEMS.findIndex((item) => typeof answers.decision[item.id] !== "number");
  if (decIdx >= 0) return { test: "decision", index: decIdx };

  return { test: "complete", index: 0 };
}

export function LivingChartPsychModal({
  open,
  answers,
  evaluation,
  priorVector,
  posteriorVector,
  onChangeAnswers,
  onClose,
  onSnoozeSession,
  onOpenFullSuite,
  onGoForecast,
  onGoExplore,
  onPulseAstrolabe,
}: LivingChartPsychModalProps) {
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [milestoneBanner, setMilestoneBanner] = useState<{
    title: string;
    detail: string;
  } | null>(null);

  const pointer = useMemo(() => findNextUnanswered(answers), [answers]);
  const answeredTotal = evaluation.irt.answeredTotal;
  const totalQuestions = evaluation.irt.totalQuestions;
  const progressPct = Math.round((answeredTotal / Math.max(1, totalQuestions)) * 100);

  // Keyboard shortcuts (Esc to close, 1-5 / A-B / 1-4 to answer effortlessly)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (pointer.test === "ocean" && ["1", "2", "3", "4", "5"].includes(e.key)) {
        const val = Number(e.key) as 1 | 2 | 3 | 4 | 5;
        handleSelectOcean(OCEAN_ITEMS[pointer.index].id, OCEAN_ITEMS[pointer.index].domain, val);
      } else if (pointer.test === "jung8" && ["a", "A", "b", "B", "1", "2"].includes(e.key)) {
        const choice = e.key.toLowerCase() === "a" || e.key === "1" ? "A" : "B";
        const item = JUNG8_ITEMS[pointer.index];
        handleSelectJung(item.id, choice, choice === "A" ? item.optionA.fn : item.optionB.fn);
      } else if (pointer.test === "decision" && ["1", "2", "3", "4"].includes(e.key)) {
        const val = Number(e.key) as 1 | 2 | 3 | 4;
        const item = DECISION_ITEMS[pointer.index];
        handleSelectDecision(item.id, item.dimension, val);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!open) return null;

  const checkMilestone = (nextTest: PsychTestId, nextCountInTest: number, testTotal: number) => {
    if (nextCountInTest === testTotal) {
      const label =
        nextTest === "ocean"
          ? "第一幕・五大人格校準完成"
          : nextTest === "jung8"
          ? "第二幕・榮格八維校準完成"
          : "第三幕・決策原型校準完成";
      const detail =
        nextTest === "ocean"
          ? "已建立你的五大人格先驗修正，接下來進入榮格認知二選一。"
          : nextTest === "jung8"
          ? "已鎖定核心認知功能軸線，最後進入決策與修復情境題。"
          : "全部 40 題校準已完成，正在展開你的專屬活盤封緘儀式。";
      setMilestoneBanner({ title: label, detail });
    } else {
      setMilestoneBanner(null);
    }
  };

  const handleSelectOcean = (itemId: string, domain: string, val: 1 | 2 | 3 | 4 | 5) => {
    const nextOcean = { ...answers.ocean, [itemId]: val };
    onChangeAnswers({ ...answers, ocean: nextOcean });
    onPulseAstrolabe();
    setLastFeedback(`已記錄維度 ${domain}（選擇 ${val} 分）· 活盤權重即時微調中`);
    checkMilestone("ocean", Object.keys(nextOcean).length, OCEAN_ITEMS.length);
  };

  const handleSelectJung = (itemId: string, choice: "A" | "B", fnCode: string) => {
    const nextJung = { ...answers.jung8, [itemId]: choice };
    onChangeAnswers({ ...answers, jung8: nextJung });
    onPulseAstrolabe();
    setLastFeedback(`已捕捉認知傾向 ${fnCode} · 榮格星圖即時更新`);
    checkMilestone("jung8", Object.keys(nextJung).length, JUNG8_ITEMS.length);
  };

  const handleSelectDecision = (itemId: string, dim: string, val: 1 | 2 | 3 | 4) => {
    const nextDec = { ...answers.decision, [itemId]: val };
    onChangeAnswers({ ...answers, decision: nextDec });
    onPulseAstrolabe();
    const dimLabel =
      dim === "risk" ? "風險承受" : dim === "horizon" ? "佈局格局" : dim === "autonomy" ? "自主掌控" : "抗壓韌性";
    setLastFeedback(`已校準「${dimLabel}」決策軸 · 沙盤護欄同步更新`);
    checkMilestone("decision", Object.keys(nextDec).length, DECISION_ITEMS.length);
  };

  const actLabel =
    pointer.test === "ocean"
      ? "第一幕 · 五大人格傾向"
      : pointer.test === "jung8"
      ? "第二幕 · 榮格八維認知"
      : pointer.test === "decision"
      ? "第三幕 · 決策與抗壓情境"
      : "全維度封緘完成";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="活盤沉浸式心理校準儀式"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl my-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-page)] shadow-2xl overflow-hidden">
        <div className="lab-holo-beam w-full" aria-hidden="true" />

        {/* Serene Top Bar */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill-indigo text-[11px] px-2.5 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
                <Wind className="w-3 h-3" />
                {actLabel}
              </span>
              <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
                總進度 {answeredTotal} / {totalQuestions} 題（{progressPct}%）· 清晰度 +{evaluation.irt.precisionGainPct}%
              </span>
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              {pointer.test === "complete"
                ? "你已完成全部 40 題心理校準，系統已全面更新你的六維活盤權重。"
                : "深呼吸後憑第一直覺作答即可，無對錯之分；亦可用鍵盤數字鍵快速選擇。"}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="暫時關閉心理校準視窗"
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Continuous Progress Bar */}
        <div className="h-1.5 w-full bg-[var(--border-subtle)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent-brand)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[78dvh] overflow-y-auto">
          {milestoneBanner && pointer.test !== "complete" && (
            <div className="rounded-xl border border-[var(--accent-jade)]/45 bg-[var(--accent-brand-bg)] px-4 py-3 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 tone-jade shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-[var(--text-main)]">{milestoneBanner.title}</div>
                <div className="text-[11.5px] text-[var(--text-secondary)]">{milestoneBanner.detail}</div>
              </div>
            </div>
          )}

          {pointer.test === "complete" ? (
            <LivingChartPsychCompletionCeremony
              evaluation={evaluation}
              priorVector={priorVector}
              posteriorVector={posteriorVector}
              onPulseAstrolabe={onPulseAstrolabe}
              onGoForecast={() => {
                onClose();
                onGoForecast();
              }}
              onGoExplore={() => {
                onClose();
                onGoExplore();
              }}
            />
          ) : (
            <div className="space-y-5">
              {/* OCEAN Question */}
              {pointer.test === "ocean" && (() => {
                const item = OCEAN_ITEMS[pointer.index];
                return (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono font-bold tone-brand">
                        <Sparkles className="w-3.5 h-3.5" />
                        五大人格・第 {pointer.index + 1} / {OCEAN_ITEMS.length} 題（維度 {item.domain}）
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">鍵盤 1–5 快選</span>
                    </div>
                    <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)] leading-relaxed">
                      「{item.prompt}」
                    </h3>
                    <div className="grid grid-cols-5 gap-2">
                      {LIKERT_OPTIONS.map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          onClick={() => handleSelectOcean(item.id, item.domain, opt.val)}
                          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] px-2 py-3 text-center transition-all cursor-pointer active:scale-95"
                        >
                          <div className="font-mono text-base font-bold text-[var(--accent-brand)]">
                            {opt.val}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)] mt-1">
                            {opt.label}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* JUNG 8 Question */}
              {pointer.test === "jung8" && (() => {
                const item = JUNG8_ITEMS[pointer.index];
                return (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono font-bold tone-brand">
                        <Brain className="w-3.5 h-3.5" />
                        榮格八維・第 {pointer.index + 1} / {JUNG8_ITEMS.length} 題（二選一）
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">鍵盤 A / B 快選</span>
                    </div>
                    <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)] leading-relaxed">
                      {item.prompt}
                    </h3>
                    <div className="grid grid-cols-1 gap-2.5">
                      {(["A", "B"] as const).map((choice) => {
                        const opt = choice === "A" ? item.optionA : item.optionB;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => handleSelectJung(item.id, choice, opt.fn)}
                            className="text-left rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] p-4 transition-all cursor-pointer active:scale-[0.99]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-[var(--text-main)]">
                                {choice}. {opt.label}
                              </span>
                              <span className="rounded-md px-2 py-0.5 font-mono text-[11px] font-bold bg-[var(--accent-brand-bg)] tone-brand shrink-0">
                                {opt.fn}
                              </span>
                            </div>
                            <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                              {opt.sub}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* DECISION Question */}
              {pointer.test === "decision" && (() => {
                const item = DECISION_ITEMS[pointer.index];
                return (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-mono font-bold tone-brand">
                        <Target className="w-3.5 h-3.5" />
                        決策原型・第 {pointer.index + 1} / {DECISION_ITEMS.length} 題
                      </span>
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">鍵盤 1–4 快選</span>
                    </div>
                    <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)] leading-relaxed">
                      {item.prompt}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {item.options.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelectDecision(item.id, item.dimension, opt.value)}
                          className="text-left rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] p-3.5 transition-all cursor-pointer active:scale-[0.99]"
                        >
                          <div className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
                            {opt.value}. {opt.label}
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] mt-1 leading-relaxed">
                            {opt.detail}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Instant Micro-Feedback Ribbon */}
              {lastFeedback && (
                <div className="rounded-xl reading-well px-3.5 py-2 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0" />
                  <span>{lastFeedback}</span>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={onSnoozeSession}
                  className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  稍後再做（本次不自動提醒）
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFullSuite();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-3 py-1.5 text-xs font-semibold text-[var(--text-main)] transition-colors cursor-pointer"
                >
                  <span>切換至完整 3D 星圖介面</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
