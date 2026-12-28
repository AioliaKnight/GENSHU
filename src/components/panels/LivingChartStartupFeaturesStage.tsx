"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock,
  Compass,
  GitFork,
  Globe2,
  Leaf,
  Sparkles,
} from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { ActiveInferenceCompassCard } from "@/components/panels/ActiveInferenceCompassCard";
import type { AxisVector } from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import {
  computeAnthropologicalLifeStage,
  computeBayesianBirthRectification,
  computeCulturalEcosystemMatch,
  computeElementFlowAndYongShen,
  computeWorldlineBranches,
  computeWuYunLiuQiRhythm,
  type BirthRectificationCues,
  type WorldlineDilemmaId,
} from "@/lib/engines/living-chart/neuroSymbolicLabEngine";

const DILEMMA_OPTIONS: Array<{ id: WorldlineDilemmaId; label: string }> = [
  { id: "career_leap", label: "職涯升遷／跳槽轉軌" },
  { id: "side_hustle", label: "啟動副業／獨立創業" },
  { id: "relationship_boundary", label: "重要關係／合夥界線" },
  { id: "relocation_reset", label: "換城市生活／遠距重啟" },
];

export type ExploreFocus = "compass_worldline" | "culture_rectify";

export function LivingChartStartupFeaturesStage({
  analysis,
  livingVector,
  onNextStage,
  focus: controlledFocus,
  onChangeFocus,
  hideHeader = false,
}: {
  analysis: UnifiedAnalysisResponse;
  livingVector: AxisVector;
  onNextStage: () => void;
  focus?: ExploreFocus;
  onChangeFocus?: (next: ExploreFocus) => void;
  hideHeader?: boolean;
}) {
  const [internalFocus, setInternalFocus] = useState<ExploreFocus>("compass_worldline");
  const focus = controlledFocus ?? internalFocus;
  const setFocus = (next: ExploreFocus) => {
    setInternalFocus(next);
    onChangeFocus?.(next);
  };
  const [dilemma, setDilemma] = useState<WorldlineDilemmaId>("career_leap");
  const [cues, setCues] = useState<BirthRectificationCues>({
    majorChangeBefore30: "unsure",
    stressStyle: "balanced",
    achievementSource: "mixed",
  });

  const baziAudit = useMemo(() => computeElementFlowAndYongShen(analysis), [analysis]);
  const culturalMatch = useMemo(
    () => computeCulturalEcosystemMatch(livingVector, 72),
    [livingVector],
  );
  const lifeStage = useMemo(
    () => computeAnthropologicalLifeStage(analysis, livingVector),
    [analysis, livingVector],
  );
  const worldlines = useMemo(
    () => computeWorldlineBranches(analysis, livingVector, dilemma),
    [analysis, livingVector, dilemma],
  );
  const wuyun = useMemo(
    () =>
      computeWuYunLiuQiRhythm(
        analysis.meta?.targetYear ?? new Date().getFullYear(),
        baziAudit.bottleneckElement,
      ),
    [analysis.meta?.targetYear, baziAudit.bottleneckElement],
  );
  const rectification = useMemo(
    () => computeBayesianBirthRectification(analysis, cues),
    [analysis, cues],
  );

  const showCurve = focus === "compass_worldline";
  const showWorldline = focus === "compass_worldline";
  const showCulture = focus === "culture_rectify";
  const showRectification = focus === "culture_rectify";

  return (
    <div className="space-y-4">
      {!hideHeader && (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">
          04 · 決策路線
        </span>
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl segmented-track">
          {[
            { id: "compass_worldline" as ExploreFocus, label: "行動指南 × 平行路線" },
            { id: "culture_rectify" as ExploreFocus, label: "宜居城市 × 時辰定盤" },
          ].map((tab) => {
            const active = focus === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFocus(tab.id)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer touch-manipulation ${
                  active
                    ? "btn-imperial"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
      )}

      {/* Focus 1: Active Inference Compass */}
      {showCurve && (
        <div className="space-y-5">
          <div id="lab-mod-active-inference" className="scroll-mt-24">
            <ActiveInferenceCompassCard analysis={analysis} livingVector={livingVector} />
          </div>
        </div>
      )}

      {/* Focus 3: Cross-Cultural Ecosystem Match + Life Stage + WuYun LiuQi */}
      {showCulture && (
        <div className="space-y-5">
      {/* 1. Cross-Cultural Ecosystem Match (Hofstede x WVS) */}
      <section id="lab-mod-culture" className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <Globe2 className="h-4 w-4" />
            <span>新創模組一・跨文化人類學 × 全球宜居與職場文化配對</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            哪一種城市與工作文化土壤，最能自然放大你的天賦？
          </h3>
          <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-[1.8]">
            {culturalMatch.culturalSummary}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {culturalMatch.topMatches.map((item, idx) => (
            <div
              key={item.hub.id}
              className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-gold)]">
                  TOP {idx + 1}・{item.hub.region}
                </span>
                <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)]">
                  契合 {item.matchScore}%
                </span>
              </div>
              <div className="font-serif text-lg font-bold text-[var(--text-main)]">
                {item.hub.cityName}
              </div>
              <div className="text-xs font-medium text-[var(--accent-brand)]">
                {item.hub.tagline}
              </div>
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                {item.hub.idealFitSummary}
              </p>
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
                留意：{item.hub.watchOut}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-4 py-3 text-[13px] text-[var(--text-muted)] leading-[1.8]">
          <strong>文化反差提醒：</strong>若你長期處在偏向「
          <strong className="text-[var(--text-main)]">{culturalMatch.contrastHub.hub.cityName}</strong>
          （{culturalMatch.contrastHub.hub.tagline}）」型態的組織文化（契合度{" "}
          {culturalMatch.contrastHub.matchScore}%），較容易出現隱性內耗，這多半源於環境節奏與你的天賦頻率錯頻。
        </div>
      </section>

      {/* 2. Anthropological Life Stage (Rites of Passage) & Moral Foundations */}
      <section id="lab-mod-stage-wuyun" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <Compass className="h-4 w-4" />
            <span>新創模組二・人類學生命禮儀 × 英雄旅程定位</span>
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)] px-2.5 py-0.5 text-xs font-semibold">
                {lifeStage.age} 歲・{lifeStage.stage.heroJourneyPhase}
              </span>
              <span className="rounded-full bg-[var(--accent-gold)]/15 text-[var(--text-main)] px-2.5 py-0.5 text-xs font-medium">
                東方對應：{lifeStage.stage.easternStage}
              </span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[var(--text-main)] pt-1">
              {lifeStage.stage.stageTitle}
            </h4>
          </div>
          <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-[1.8]">
            {lifeStage.stage.plainSummary}
          </p>
          <div className="rounded-xl border border-[var(--accent-brand)]/30 bg-[var(--accent-brand)]/7 p-3.5 text-[13px] text-[var(--text-main)] leading-[1.8]">
            <strong>此階段的關鍵成年禮行動：</strong>
            {lifeStage.stage.keyRiteAction}
          </div>
          <div className="space-y-1.5 pt-1">
            <div className="text-xs font-semibold text-[var(--text-main)]">
              你的兩大內在道德羅盤（Moral Foundations × 東方德性）：
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {lifeStage.topMoralFoundations.map((mf) => (
                <div
                  key={mf.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3 space-y-1"
                >
                  <div className="text-xs font-semibold text-[var(--accent-brand)]">{mf.name}</div>
                  <div className="text-[length:var(--type-meta)] text-[var(--accent-gold)] font-medium">
                    {mf.classicalVirtue}
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    {mf.plainDescription}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. WuYun LiuQi Lifestyle Rhythm */}
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
            <Leaf className="h-4 w-4" />
            <span>新創模組三・五運六氣 × 年度生活節律調頻</span>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-serif text-lg font-bold text-[var(--text-main)]">
              {wuyun.targetYear} {wuyun.ganZhiYear}・{wuyun.suiYun}
            </h4>
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[var(--bg-track)] text-[var(--text-main)]">
              {wuyun.siTian} ／ {wuyun.zaiQuan}
            </span>
          </div>
          <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-[1.8]">
            {wuyun.yearTone}
          </p>
          <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1.5 text-xs">
            <div className="font-bold text-[var(--text-main)]">上下半年節奏建議</div>
            <p className="text-[var(--text-muted)] leading-relaxed">{wuyun.rhythmTip}</p>
          </div>
          <div className="rounded-xl bg-[var(--accent-brand)]/8 border border-[var(--accent-brand)]/25 p-3.5 space-y-1 text-xs">
            <div className="font-bold text-[var(--accent-brand)]">
              與你個人命盤的年度共振
            </div>
            <p className="text-[var(--text-main)] leading-relaxed">{wuyun.personalSynergyNote}</p>
          </div>
          <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3 space-y-1 text-[13px] text-[var(--text-muted)] leading-[1.8]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[var(--text-main)]">五運六氣古典口訣註解</span>
              <span className="font-mono text-[length:var(--type-meta)] text-[var(--accent-brand)] font-semibold">
                {wuyun.ruleProvenanceCode}
              </span>
            </div>
            <p>{wuyun.classicalFormulaNote}</p>
          </div>
        </div>
      </section>

        </div>
      )}

      {/* Focus 2: Bayesian Worldline Branch Simulator + Birth Rectification */}
      {showWorldline && (
        <div className="space-y-5">
      {/* 3. Bayesian Worldline Branch Simulator (I Ching 5D Concept) */}
      <section id="lab-mod-worldline" className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
              <GitFork className="h-4 w-4" />
              <span>平行路線模擬器・預覽三種選擇的走向</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
              如果現在走到人生十字路口，三條平行世界線會怎麼展開？
            </h3>
            <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-[1.8]">
              選擇一個你正在思考的現實抉擇，系統會結合你的活盤向量與跨十脈衝突天氣，同步模擬三種策略路線的推進動能與身心代價。
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 shrink-0">
            {DILEMMA_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setDilemma(opt.id)}
                className="rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
                style={{
                  backgroundColor: dilemma === opt.id ? "var(--accent-brand)" : "transparent",
                  borderColor: dilemma === opt.id ? "var(--accent-brand)" : "var(--border-strong)",
                  color: dilemma === opt.id ? "var(--btn-primary-text)" : "var(--text-main)",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {worldlines.branches.map((b) => (
            <div
              key={b.branchId}
              className="rounded-2xl border p-4 space-y-2.5 flex flex-col justify-between"
              style={{
                backgroundColor: b.recommendedTag
                  ? "var(--accent-brand-bg)"
                  : "var(--bg-card-elevated)",
                borderColor: b.recommendedTag
                  ? "rgba(60, 110, 103, 0.45)"
                  : "var(--border-strong)",
              }}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--accent-gold)] font-semibold">
                    {b.hexagramTransition}
                  </span>
                  {b.recommendedTag && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-brand)] text-[var(--btn-primary-text)] px-2 py-0.5 text-[length:var(--type-meta)] font-semibold">
                      <Sparkles className="h-3 w-3" />
                      最平衡路線
                    </span>
                  )}
                </div>
                <h4 className="font-serif text-base font-bold text-[var(--text-main)]">
                  {b.branchName}
                </h4>

                <div className="space-y-1.5 text-[length:var(--type-meta)]">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">推進動能</span>
                    <span className="font-mono font-bold text-[var(--accent-brand)]">
                      {b.momentumScore}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--bg-track)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${b.momentumScore}%`,
                        backgroundColor: "var(--accent-brand)",
                      }}
                    />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-muted)]">精力與風險代價</span>
                    <span className="font-mono font-bold text-[var(--accent-cinnabar)]">{b.energyCostPct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[var(--bg-track)] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${b.energyCostPct}%`, backgroundColor: "var(--accent-cinnabar)" }}
                    />
                  </div>
                </div>

                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8] pt-1">
                  {b.plainForecast}
                </p>
              </div>

              <div className="rounded-xl bg-[var(--bg-reading-well)] px-3 py-2 text-[13px] text-[var(--text-main)] leading-[1.8]">
                <strong>護欄提醒：</strong>
                {b.guardrail}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Bayesian Birth-Time Rectification */}
        </div>
      )}

      {showRectification && (
        <div className="space-y-5">
      <section id="lab-mod-rectification" className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <Clock className="h-4 w-4" />
            <span>過往大事時辰校對・不確定出生時間專用</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            回答三個生活線索，幫你反推最可能吻合的出生時辰
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="space-y-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 text-xs">
            <div className="space-y-1.5">
              <div className="font-semibold text-[var(--text-main)]">
                1. 30 歲前是否曾有大幅度搬遷、轉行或人生軌道急轉？
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "yes" as const, label: "有，變動很大" },
                  { id: "unsure" as const, label: "普通／還在經歷" },
                  { id: "no" as const, label: "偏穩定平順" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCues((c) => ({ ...c, majorChangeBefore30: opt.id }))}
                    className="rounded-lg border px-3 py-1.5 transition cursor-pointer"
                    style={{
                      backgroundColor:
                        cues.majorChangeBefore30 === opt.id ? "var(--accent-brand)" : "transparent",
                      borderColor:
                        cues.majorChangeBefore30 === opt.id
                          ? "var(--accent-brand)"
                          : "var(--border-strong)",
                      color: cues.majorChangeBefore30 === opt.id ? "var(--btn-primary-text)" : "var(--text-main)",
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold text-[var(--text-main)]">
                2. 遇到突發壓力時，你的第一反應通常偏哪一種？
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "outward" as const, label: "立刻向外行動解決" },
                  { id: "balanced" as const, label: "視情況彈性切換" },
                  { id: "inward" as const, label: "先退回觀察沉澱" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCues((c) => ({ ...c, stressStyle: opt.id }))}
                    className="rounded-lg border px-3 py-1.5 transition cursor-pointer"
                    style={{
                      backgroundColor:
                        cues.stressStyle === opt.id ? "var(--accent-brand)" : "transparent",
                      borderColor:
                        cues.stressStyle === opt.id ? "var(--accent-brand)" : "var(--border-strong)",
                      color: cues.stressStyle === opt.id ? "var(--btn-primary-text)" : "var(--text-main)",
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold text-[var(--text-main)]">
                3. 你最亮眼的成就，多半來自哪種累積方式？
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "solo_craft" as const, label: "個人專業深耕" },
                  { id: "mixed" as const, label: "專業與人脈並重" },
                  { id: "social_network" as const, label: "跨界連結與整合" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCues((c) => ({ ...c, achievementSource: opt.id }))}
                    className="rounded-lg border px-3 py-1.5 transition cursor-pointer"
                    style={{
                      backgroundColor:
                        cues.achievementSource === opt.id ? "var(--accent-brand)" : "transparent",
                      borderColor:
                        cues.achievementSource === opt.id
                          ? "var(--accent-brand)"
                          : "var(--border-strong)",
                      color: cues.achievementSource === opt.id ? "var(--btn-primary-text)" : "var(--text-main)",
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {rectification.slots.map((slot) => (
              <div
                key={slot.slotId}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-main)]">{slot.label}</span>
                  <span className="font-mono font-bold text-[var(--accent-brand)]">
                    吻合機率 {slot.posteriorPct}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-track)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${slot.posteriorPct}%`,
                      backgroundColor:
                        slot.label === rectification.mostLikelyLabel
                          ? "var(--accent-brand)"
                          : "var(--accent-gold)",
                    }}
                  />
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  {slot.rationale}
                </p>
              </div>
            ))}
            <div className="rounded-xl bg-[var(--accent-brand)]/8 border border-[var(--accent-brand)]/25 px-3.5 py-2.5 text-[13px] text-[var(--text-main)] leading-[1.8]">
              {rectification.confidenceNote}
            </div>
          </div>
        </div>
      </section>

        </div>
      )}


    </div>
  );
}
