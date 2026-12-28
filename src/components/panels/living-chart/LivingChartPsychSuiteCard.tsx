"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Brain, CheckCircle2, RotateCcw, Sparkles, Target, Wind } from "lucide-react";
import { Pillar3DOrbBadge, Tilt3DGlassCard } from "./LivingChart3DPrimitives";
import { PsychConstellationCanvas, type PsychConstellationNode } from "./PsychConstellationCanvas";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { AxisVector } from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import { LivingChartPsychCompletionCeremony } from "./LivingChartPsychCompletionCeremony";
import {
  DECISION_ITEMS,
  JUNG8_ITEMS,
  MBTI_QUESTION_TYPE_META,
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
  priorVector?: AxisVector;
  posteriorVector?: AxisVector;
  onOpenImmersiveModal?: () => void;
  onPulseAstrolabe?: () => void;
  onGoForecast?: () => void;
  onGoExplore?: () => void;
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
  priorVector,
  posteriorVector,
  onOpenImmersiveModal,
  onPulseAstrolabe,
  onGoForecast,
  onGoExplore,
}: LivingChartPsychSuiteCardProps) {
  const [activeTest, setActiveTest] = useState<PsychTestId>("ocean");
  const [pulseKey, setPulseKey] = useState(0);
  const [showBriefing, setShowBriefing] = useState<boolean>(
    () =>
      Object.keys(answers.ocean).length +
        Object.keys(answers.jung8).length +
        Object.keys(answers.decision).length ===
      0
  );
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
      title: "五大人格傾向",
      subtitle: "15 題日常行為傾向・讓活盤更貼近真實性格",
      done: evalResult.ocean.completedCount,
      total: evalResult.ocean.totalCount,
      icon: Sparkles,
    },
    {
      id: "jung8",
      title: "MBTI × 榮格八維",
      subtitle: "24 題四大題型・四維極性與八維混合評分",
      done: evalResult.jung8.completedCount,
      total: evalResult.jung8.totalCount,
      icon: Brain,
    },
    {
      id: "decision",
      title: "決策與修復原型",
      subtitle: "13 題真實職場／財務／修復情境選擇",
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

  const constellationNodes = useMemo<PsychConstellationNode[]>(() => {
    if (activeTest === "ocean") {
      return evalResult.ocean.domains.map((d) => ({
        id: d.domain,
        code: d.domain,
        label: d.label,
        score: d.score,
        accent: d.level === "high" ? "jade" : "gold",
      }));
    }
    if (activeTest === "jung8") {
      return (Object.entries(evalResult.jung8.functionScores) as Array<[string, number]>).map(([fn, score]) => ({
        id: fn,
        code: fn,
        label: `認知功能 ${fn}`,
        score,
        accent: score >= 65 ? "jade" : "violet",
      }));
    }
    return [
      { id: "risk", code: "風險", label: "風險承受度", score: evalResult.decision.riskScore, accent: "gold" },
      { id: "horizon", code: "格局", label: "長期佈局格局", score: evalResult.decision.horizonScore, accent: "jade" },
      { id: "autonomy", code: "自主", label: "自主掌控需求", score: evalResult.decision.autonomyScore, accent: "violet" },
      { id: "recovery", code: "韌性", label: "抗壓回彈韌性", score: evalResult.decision.recoveryScore, accent: "jade" },
    ];
  }, [activeTest, evalResult]);

  const constellationHeadline =
    activeTest === "ocean"
      ? evalResult.ocean.archetypeTitle
      : activeTest === "jung8"
        ? `${evalResult.jung8.topMatches[0]?.code ?? ""} · ${evalResult.jung8.topMatches[0]?.title ?? "榮格認知原型"}`
        : evalResult.decision.archetypeTitle;

  const constellationSubline =
    activeTest === "ocean"
      ? evalResult.ocean.eastWestResonance
      : activeTest === "jung8"
        ? evalResult.jung8.eastWestResonance
        : evalResult.decision.eastWestResonance;

  return (
    <section
      id="lab-mod-psych-suite"
      className="relative scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] overflow-hidden"
    >
      <div className="lab-holo-beam w-full" aria-hidden="true" />
      {/* Top Neo-Lab Header */}
      <div
        className="px-4 py-4 sm:px-6 sm:py-5 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        style={{
          background:
            "linear-gradient(135deg, var(--accent-brand-bg) 0%, transparent 58%, var(--accent-gold-bg) 100%)",
        }}
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-mono uppercase tracking-[0.14em] text-[var(--accent-brand)] font-semibold">
            <Pillar3DOrbBadge active />
            <span>自我探索互動測驗室</span>
          </div>
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
            透過三個直覺小測驗，讓未來預測更貼近真實的你
          </h2>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            {evalResult.synthesisBody}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowBriefing((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors duration-200 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 tone-brand" />
            <span>{showBriefing ? "收合測驗說明" : "測驗與演算法說明"}</span>
          </button>
          {onOpenImmersiveModal && (
            <button
              type="button"
              onClick={onOpenImmersiveModal}
              className="btn-imperial btn-tactile inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer"
            >
              <Wind className="w-3.5 h-3.5" />
              <span>
                {evalResult.irt.answeredTotal >= evalResult.irt.totalQuestions
                  ? "重溫封緘儀式"
                  : "沉浸式單題續答"}
              </span>
            </button>
          )}
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3 py-2 text-right">
            <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">洞察清晰度</div>
            <div className="text-sm font-mono font-bold text-[var(--accent-brand)]">
              +{evalResult.irt.precisionGainPct}% · {evalResult.irt.answeredTotal}/{evalResult.irt.totalQuestions} 題
            </div>
          </div>
        </div>
      </div>

      {/* 3-Test Selector Strip */}
      <div className="p-4 sm:p-6 space-y-5">
        {/* Serene Upfront Briefing & Algorithm Guide (Never ambush with Question 1 without explanation) */}
        {showBriefing && (
          <div className="rounded-2xl border border-[var(--accent-brand)]/35 bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.14em] tone-brand font-semibold">
                  METHODOLOGY &amp; MBTI 4-TYPE ARCHITECTURE
                </div>
                <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)]">
                  測前說明：如何用 {evalResult.irt.totalQuestions} 題情境問答校準你的活盤？
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowBriefing(false)}
                className="text-xs font-semibold tone-brand hover:underline cursor-pointer shrink-0"
              >
                收合說明
              </button>
            </div>

            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              這套測評不靠主觀滑桿，而是透過三幕真實生活情境（五大人格 {OCEAN_ITEMS.length} 題 × 性格與認知傾向 {JUNG8_ITEMS.length} 題 × 決策抗壓 {DECISION_ITEMS.length} 題），整理出你的後天思維與行動習慣，並自然融合進十脈本命底圖。隨時可中斷，作答 100% 留存本機。
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {(["energy_axis", "perception_axis", "judgment_axis", "stress_shadow"] as const).map((qt) => {
                const meta = MBTI_QUESTION_TYPE_META[qt];
                return (
                  <div
                    key={qt}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 space-y-1"
                  >
                    <div className="text-[length:var(--type-meta)] font-mono font-semibold tone-gold">{meta.badge}</div>
                    <div className="text-xs font-semibold text-[var(--text-main)]">{meta.label}</div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{meta.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTest === tab.id;
            const complete = tab.done === tab.total;
            return (
              <Tilt3DGlassCard key={tab.id} active={active} maxTiltDeg={4.5}>
                <button
                  type="button"
                  onClick={() => setActiveTest(tab.id)}
                  className="w-full h-full text-left p-3.5 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--text-main)]">
                      <Icon className="h-4 w-4 text-[var(--accent-brand)] shrink-0" />
                      <span>{tab.title}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">
                      {complete && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {tab.done}/{tab.total}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-1">{tab.subtitle}</div>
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
              </Tilt3DGlassCard>
            );
          })}
        </div>

        {/* Interactive 3D Psychometric Constellation Stage — reacts live to every tap */}
        <PsychConstellationCanvas
          nodes={constellationNodes}
          pulseKey={pulseKey}
          headline={constellationHeadline}
          subline={constellationSubline}
        />

        {/* Editorial Direct-Truth Insight Banner */}
        <div className="costar-quote-bar rounded-r-xl px-4 py-3 space-y-1">
          <div className="costar-kicker">TODAY&apos;S MIRROR · 當下自我映照</div>
          <p className="font-serif-editorial text-sm sm:text-[15px] text-[var(--text-main)] leading-relaxed">
            {evalResult.synthesisHeadline} — {constellationSubline}
          </p>
        </div>

        {/* Full 40/40 Interactive Completion Ceremony */}
        {evalResult.irt.answeredTotal >= evalResult.irt.totalQuestions && (
          <LivingChartPsychCompletionCeremony
            evaluation={evalResult}
            priorVector={priorVector}
            posteriorVector={posteriorVector}
            onPulseAstrolabe={onPulseAstrolabe}
            onGoForecast={onGoForecast}
            onGoExplore={onGoExplore}
          />
        )}

        {/* Single-Act Milestone Celebration Banner (when current act is 100% done, but total < 40) */}
        {evalResult.irt.answeredTotal < evalResult.irt.totalQuestions &&
          ((activeTest === "ocean" && evalResult.ocean.isComplete) ||
            (activeTest === "jung8" && evalResult.jung8.isComplete) ||
            (activeTest === "decision" && evalResult.decision.isComplete)) && (
            <div className="rounded-2xl border border-[var(--accent-jade)]/45 bg-[var(--accent-brand-bg)] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 tone-jade shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-xs sm:text-sm font-serif-editorial font-semibold text-[var(--text-main)]">
                    {activeTest === "ocean"
                      ? `第一幕完成・五大人格鎖定為「${evalResult.ocean.archetypeTitle}」`
                      : activeTest === "jung8"
                      ? `第二幕完成・榮格核心鎖定為「${evalResult.jung8.topMatches[0]?.code} · ${evalResult.jung8.topMatches[0]?.title}」`
                      : `第三幕完成・決策原型鎖定為「${evalResult.decision.archetypeTitle}」`}
                  </div>
                  <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                    繼續完成其餘幕次即可解鎖完整 {evalResult.irt.totalQuestions} 題校準封緘儀式與三張專屬行動籤卡。
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setActiveTest(
                    !evalResult.ocean.isComplete
                      ? "ocean"
                      : !evalResult.jung8.isComplete
                      ? "jung8"
                      : "decision",
                  )
                }
                className="btn-imperial inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer shrink-0"
              >
                <span>前往下一幕</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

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
                      className="inline-flex items-center gap-1 text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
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
                          setPulseKey((k) => k + 1);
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
                        <div className={`text-[length:var(--type-meta)] mt-0.5 ${selected ? "text-white/90" : "text-[var(--text-muted)]"}`}>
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
                        className={`h-6 w-6 rounded-md text-[length:var(--type-meta)] font-mono font-semibold border transition-colors cursor-pointer ${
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
                  <div className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--accent-gold)] font-semibold">
                    五大人格即時側寫
                  </div>
                  <div className="font-serif-editorial text-base font-bold text-[var(--text-main)]">
                    主導原型：{evalResult.ocean.archetypeTitle}
                  </div>
                </div>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[length:var(--type-meta)] font-mono text-[var(--accent-brand)]">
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
                      <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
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

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-[13px] leading-[1.8] text-[var(--text-secondary)] space-y-1.5">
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
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono font-bold text-[var(--accent-brand)]">
                      情境 {currentJungIdx + 1} / {JUNG8_ITEMS.length}
                    </span>
                    <span className="pill-gold text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold">
                      {MBTI_QUESTION_TYPE_META[JUNG8_ITEMS[currentJungIdx].questionType].badge}
                    </span>
                  </div>
                  {evalResult.jung8.completedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => handleResetTest("jung8")}
                      className="inline-flex items-center gap-1 text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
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
                          setPulseKey((k) => k + 1);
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
                            className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[length:var(--type-meta)] font-semibold ${
                              selected ? "bg-white/20 text-white" : "bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]"
                            }`}
                          >
                            {opt.fn} · {opt.pole}
                          </span>
                        </div>
                        <div className={`text-[length:var(--type-meta)] mt-1 ${selected ? "text-white/85" : "text-[var(--text-muted)]"}`}>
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
                      className={`h-6 w-6 rounded-md text-[length:var(--type-meta)] font-mono font-semibold border transition-colors cursor-pointer ${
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

            <div className="lg:col-span-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--accent-gold)] font-semibold">
                  MBTI 四維極性 × 三大思維原型
                </div>
                {evalResult.jung8.completedCount > 0 && (
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                    作答穩定度 {evalResult.jung8.axisConsistencyPct}% · 傾向明確度 +{evalResult.jung8.confidenceMarginPct}%
                  </span>
                )}
              </div>

              {/* MBTI 4-Dichotomy Continuous Polarity Bars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {evalResult.jung8.mbtiAxes.map((ax) => (
                  <div
                    key={ax.key}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                      <span className="font-semibold text-[var(--text-main)]">
                        {ax.title}（{ax.dominantPole}）
                      </span>
                      <span className="font-mono text-[length:var(--type-meta)] tone-brand font-semibold">
                        {ax.clarityLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                      <span>{ax.leftLabel} {ax.leftPct}%</span>
                      <span>{ax.rightPct}% {ax.rightLabel}</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--border-subtle)] overflow-hidden flex">
                      <div
                        className="h-full bg-[var(--accent-brand)] transition-[width] duration-300"
                        style={{ width: `${ax.leftPct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Top 3 Hybrid MBTI Matches */}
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
                    <div className="flex items-center justify-between text-xs font-mono font-semibold">
                      <span className="text-[var(--accent-brand)]">{m.code}</span>
                      <span>{m.similarityPct}%</span>
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-main)] mt-1">{m.title}</div>
                    <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] mt-1">
                      {m.stack.join(" → ")}
                    </div>
                  </div>
                ))}
              </div>

              {/* 4 MBTI Question-Type Diagnostic Breakdown */}
              <div className="space-y-2">
                <div className="text-[length:var(--type-meta)] font-mono uppercase tracking-[0.12em] tone-brand font-semibold">
                  四大 MBTI 題型剖析
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {evalResult.jung8.questionTypeBreakdown.map((qt) => (
                    <div
                      key={qt.type}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-1 text-[length:var(--type-meta)]">
                        <span className="font-bold text-[var(--text-main)]">{qt.label}</span>
                        <span className="font-mono text-[length:var(--type-meta)] tone-gold font-semibold">
                          {qt.answered}/{qt.total} · {qt.dominantSignal}
                        </span>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{qt.insight}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-[13px] leading-[1.8] text-[var(--text-secondary)] space-y-1.5">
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
                      className="inline-flex items-center gap-1 text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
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
                          setPulseKey((k) => k + 1);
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
                        <div className="text-xs font-semibold">{opt.label}</div>
                        <div className={`text-[length:var(--type-meta)] mt-0.5 ${selected ? "text-white/85" : "text-[var(--text-muted)]"}`}>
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
                      className={`h-6 w-6 rounded-md text-[length:var(--type-meta)] font-mono font-semibold border transition-colors cursor-pointer ${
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
                <div className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--accent-gold)] font-semibold">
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
                    <div className="flex items-center justify-between text-[length:var(--type-meta)] text-[var(--text-muted)]">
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

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-[13px] leading-[1.8] text-[var(--text-secondary)] space-y-1.5">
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
