"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Target,
  Wind,
  X,
} from "lucide-react";
import {
  DECISION_ITEMS,
  JUNG8_ITEMS,
  MBTI_QUESTION_TYPE_META,
  OCEAN_ITEMS,
  type PsychSuiteAnswers,
  type PsychSuiteEvaluation,
  type PsychTestId,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import type { AxisVector } from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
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
  const [phase, setPhase] = useState<"intro" | "quiz">("intro");
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [milestoneBanner, setMilestoneBanner] = useState<{
    title: string;
    detail: string;
  } | null>(null);

  const pointer = useMemo(() => findNextUnanswered(answers), [answers]);
  const answeredTotal = evaluation.irt.answeredTotal;
  const totalQuestions = evaluation.irt.totalQuestions;
  const progressPct = Math.round((answeredTotal / Math.max(1, totalQuestions)) * 100);

  // Always start on the calm introduction briefing when modal opens (unless 100% complete)
  useEffect(() => {
    if (open) {
      setPhase(pointer.test === "complete" ? "quiz" : "intro");
      setMilestoneBanner(null);
    }
  }, [open, pointer.test]);

  // Keyboard shortcuts (Esc to close; 1-5 / A-B / 1-4 active only during quiz phase)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (phase !== "quiz") return;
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
          ? "第二幕・MBTI × 榮格八維校準完成"
          : "第三幕・決策原型校準完成";
      const detail =
        nextTest === "ocean"
          ? "已完成五大人格微調，接下來進入 MBTI 四題型與榮格八維情境二選一。"
          : nextTest === "jung8"
          ? "已鎖定 MBTI 四維極性與認知功能軸線，最後進入決策與修復情境題。"
          : `全部 ${totalQuestions} 題校準已完成，正在展開你的專屬活盤封緘儀式。`;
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
    setLastFeedback(`已捕捉認知傾向 ${fnCode} · MBTI 四維與榮格星圖同步更新`);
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
    phase === "intro"
      ? "測前導引與結構說明"
      : pointer.test === "ocean"
      ? "第一幕 · 五大人格傾向"
      : pointer.test === "jung8"
      ? "第二幕 · MBTI × 榮格八維"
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
      <div className="relative w-full max-w-2xl my-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-page)] overflow-hidden">
        <div className="header-brand-hairline w-full" aria-hidden="true" />

        {/* Serene Top Bar */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill-brand text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
                <Wind className="w-3 h-3" />
                {actLabel}
              </span>
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] tabular-nums">
                進度 {answeredTotal} / {totalQuestions} 題（{progressPct}%）· 清晰度 +{evaluation.irt.precisionGainPct}%
              </span>
            </div>
            <div className="text-xs text-[var(--text-muted)]">
              {phase === "intro"
                ? "先認識三幕測評方式，準備好再依自己步調開始作答。"
                : pointer.test === "complete"
                ? `你已完成全部 ${totalQuestions} 題情境校準，系統已同步更新你的活盤狀態。`
                : "憑第一直覺作答即可，無對錯之分；進度自動儲存，亦可用鍵盤快選。"}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="暫時關閉心理校準視窗"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors duration-200 cursor-pointer shrink-0 touch-manipulation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Continuous Progress Bar */}
        <div className="h-1.5 w-full bg-[var(--border-subtle)] overflow-hidden">
          <div
            className="h-full bg-[var(--accent-brand)] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5 max-h-[78dvh] overflow-y-auto">
          {phase === "intro" ? (
            /* ================= CALM INTRODUCTION & METHODOLOGY BRIEFING ================= */
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="text-[length:var(--type-meta)] tracking-[0.14em] tone-brand font-semibold">
                  測前說明
                </div>
                <h2 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--text-main)] leading-snug">
                  為什麼活盤需要情境校準？
                </h2>
                <p className="text-[13px] sm:text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  十脈本命描繪的是你出廠時的「先天性格底圖」，而真實人生會隨成長環境、工作歷練與壓力習慣逐漸調整。透過這套 {totalQuestions} 題生活情境選擇，系統會結合 <strong className="font-semibold text-[var(--text-main)]">五大人格傾向</strong> 與 <strong className="font-semibold text-[var(--text-main)]">性格認知習慣</strong>，把後天真實步調融入活盤，讓未來 30 天的節奏建議更貼近現在的你。
                </p>
              </div>

              {/* 3-Act Structure Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono font-semibold tone-brand">
                    <span>第一幕</span>
                    <span>{OCEAN_ITEMS.length} 題</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--text-main)]">五大人格傾向</div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    量測開放探索、秩序盡責、外向動能、關係宜人與情緒敏銳度，建立性格座標。
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--accent-brand)]/45 bg-[var(--accent-brand-bg)]/55 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono font-semibold tone-brand">
                    <span>第二幕・核心升級</span>
                    <span>{JUNG8_ITEMS.length} 題</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--text-main)]">MBTI × 榮格八維</div>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    涵蓋能量節律、感知直覺、思考價值與高壓陰影四大題型，交叉驗證 16 型與認知軸。
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono font-semibold tone-gold">
                    <span>第三幕</span>
                    <span>{DECISION_ITEMS.length} 題</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--text-main)]">決策與抗壓原型</div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    透過職場、資源配置與壓力回彈情境，自動設定你的行動護欄與停損提醒。
                  </p>
                </div>
              </div>

              {/* Practical Reassurance */}
              <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                <div className="flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 tone-brand mt-0.5 shrink-0" />
                  <span>全程約 3–5 分鐘，支援隨時中斷，下次開啟自動從斷點續答。</span>
                </div>
                <div className="flex items-start gap-2">
                  <BookOpen className="w-3.5 h-3.5 tone-gold mt-0.5 shrink-0" />
                  <span>沒有標準答案；選最貼近你「真實習慣」而非「理想樣子」的選項即可。</span>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 tone-jade mt-0.5 shrink-0" />
                  <span>所有作答與分析 100% 留存於你的本機瀏覽器，不會上傳外部伺服器。</span>
                </div>
              </div>

              {/* Explicit User Consent Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPhase("quiz")}
                  className="btn-imperial btn-tactile min-h-[46px] px-5 py-2.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {answeredTotal > 0
                      ? `繼續作答（第 ${answeredTotal + 1} / ${totalQuestions} 題）`
                      : "我了解了，開始第一題"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onSnoozeSession}
                  className="min-h-[44px] px-4 py-2 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors duration-200 cursor-pointer"
                >
                  稍後再測，先逛活盤
                </button>
              </div>
            </div>
          ) : (
            /* ================= ACTIVE QUIZ / COMPLETION CEREMONY ================= */
            <>
              {milestoneBanner && pointer.test !== "complete" && (
                <div className="rounded-xl border border-[var(--accent-jade)]/45 bg-[var(--accent-brand-bg)] px-4 py-3 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 tone-jade shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-[var(--text-main)]">{milestoneBanner.title}</div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">{milestoneBanner.detail}</div>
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
                          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">鍵盤 1–5 快選</span>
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
                              className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] px-2 py-3 text-center transition-colors duration-200 cursor-pointer active:scale-95"
                            >
                              <div className="font-mono text-base font-bold text-[var(--accent-brand)]">
                                {opt.val}
                              </div>
                              <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)] mt-1">
                                {opt.label}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* MBTI x JUNG 8 Question */}
                  {pointer.test === "jung8" && (() => {
                    const item = JUNG8_ITEMS[pointer.index];
                    const qMeta = MBTI_QUESTION_TYPE_META[item.questionType];
                    return (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1.5 font-mono font-bold tone-brand">
                              <Brain className="w-3.5 h-3.5" />
                              MBTI × 榮格八維・第 {pointer.index + 1} / {JUNG8_ITEMS.length} 題
                            </span>
                            <span className="pill-gold text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold">
                              {qMeta.badge}
                            </span>
                          </div>
                          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">鍵盤 A / B 快選</span>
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
                                className="text-left rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] p-4 transition-colors duration-200 cursor-pointer active:scale-[0.99]"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-bold text-[var(--text-main)]">
                                    {choice}. {opt.label}
                                  </span>
                                  <span className="rounded-md px-2 py-0.5 font-mono text-[length:var(--type-meta)] font-semibold bg-[var(--accent-brand-bg)] tone-brand shrink-0">
                                    {opt.fn} · {opt.pole}
                                  </span>
                                </div>
                                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-[1.8]">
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
                            決策與修復・第 {pointer.index + 1} / {DECISION_ITEMS.length} 題
                          </span>
                          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">鍵盤 1–4 快選</span>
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
                              className="text-left rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] p-3.5 transition-colors duration-200 cursor-pointer active:scale-[0.99]"
                            >
                              <div className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                                {opt.value}. {opt.label}
                              </div>
                              <div className="text-[13px] text-[var(--text-muted)] mt-1 leading-[1.8]">
                                {opt.detail}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Live Micro Feedback */}
                  {lastFeedback && (
                    <div className="rounded-xl reading-well px-3.5 py-2 text-[length:var(--type-meta)] text-[var(--text-secondary)] flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 tone-brand shrink-0" />
                      <span>{lastFeedback}</span>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Controls */}
        {phase === "quiz" && pointer.test !== "complete" && (
          <div className="px-4 py-3 sm:px-6 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPhase("intro")}
                className="inline-flex items-center gap-1 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>回看測驗說明</span>
              </button>
              <button
                type="button"
                onClick={onSnoozeSession}
                className="text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors duration-200 cursor-pointer"
              >
                稍後再測
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullSuite();
              }}
              className="inline-flex items-center gap-1 font-semibold tone-brand hover:underline cursor-pointer"
            >
              <span>切至完整測驗室檢視即時星圖</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
