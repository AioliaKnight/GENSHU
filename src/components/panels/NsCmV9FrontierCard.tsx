"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  GitCommitHorizontal,
  Layers,
  Radar,
  TrendingUp,
} from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type {
  BayesianLivingChartResult,
  BehaviorAxisId,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import type { DailyEmaEntry } from "@/lib/engines/living-chart/dailyEmaPulseEngine";
import {
  computeRobustParetoWorldlines,
  discoverTemporalCausalGraph,
  estimateHeterogeneousUplift,
  evaluateCausalImpactEvent,
  type CausalImpactReport,
  type RobustParetoResult,
  type TemporalCausalDiscoveryResult,
} from "@/lib/engines/living-chart/nsCmV9FrontierEngine";

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";
const LIFELINE_STORAGE_KEY = "genshu_lifeline_overlay_v1";

type V9SubTab = "tigramite" | "causal_impact" | "cate_uplift" | "pareto";

const HEX_AXIS_ORDER: BehaviorAxisId[] = ["O", "C", "E", "A", "S", "R"];

function TemporalCausalSvg({ graph }: { graph: TemporalCausalDiscoveryResult }) {
  const cx = 175;
  const cy = 136;
  const r = 90;

  const coords = useMemo(() => {
    const map = {} as Record<BehaviorAxisId, { x: number; y: number }>;
    HEX_AXIS_ORDER.forEach((id, idx) => {
      const ang = (-90 + idx * 60) * (Math.PI / 180);
      map[id] = { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
    });
    return map;
  }, []);

  return (
    <svg
      viewBox="0 0 350 272"
      className="w-full max-w-[350px] mx-auto select-none"
      role="img"
      aria-label="個人前後影響關係圖"
    >
      <defs>
        <marker
          id="arrow-brand"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-brand)" />
        </marker>
        <marker
          id="arrow-gold"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-gold)" />
        </marker>
      </defs>

      {graph.edges.slice(0, 6).map((edge) => {
        const p1 = coords[edge.source];
        const p2 = coords[edge.target];
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.hypot(dx, dy) || 1;
        const pad = 21;
        const x1 = p1.x + (dx / dist) * pad;
        const y1 = p1.y + (dy / dist) * pad;
        const x2 = p2.x - (dx / dist) * pad;
        const y2 = p2.y - (dy / dist) * pad;
        const pos = edge.beta >= 0;
        return (
          <line
            key={`${edge.source}-${edge.target}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={pos ? "var(--accent-brand)" : "var(--accent-gold)"}
            strokeWidth={Math.max(1.4, Math.abs(edge.beta) * 4.5)}
            strokeOpacity={edge.isSignificant ? 0.88 : 0.48}
            strokeDasharray={pos ? undefined : "4 3"}
            markerEnd={pos ? "url(#arrow-brand)" : "url(#arrow-gold)"}
          />
        );
      })}

      {HEX_AXIS_ORDER.map((id) => {
        const pt = coords[id];
        const isDriver = id === graph.driverAxis;
        const isReceiver = id === graph.receiverAxis;
        return (
          <g key={id}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={isDriver ? 19 : 15}
              fill={isDriver ? "var(--accent-brand)" : "var(--bg-card-elevated)"}
              stroke={
                isDriver
                  ? "var(--accent-brand)"
                  : isReceiver
                    ? "var(--accent-gold)"
                    : "var(--border-strong)"
              }
              strokeWidth={isDriver || isReceiver ? 2 : 1.4}
            />
            <text
              x={pt.x}
              y={pt.y + 4}
              textAnchor="middle"
              fontSize={11}
              fontWeight="700"
              fill={isDriver ? "var(--btn-primary-text)" : "var(--text-main)"}
            >
              {id}
            </text>
            <text
              x={pt.x}
              y={pt.y < cy ? pt.y - 24 : pt.y + 28}
              textAnchor="middle"
              fontSize={10}
              fontWeight={isDriver ? "700" : "500"}
              fill={isDriver ? "var(--accent-brand)" : "var(--text-muted)"}
            >
              {isDriver ? `${id} 驅動源` : isReceiver ? `${id} 承接軸` : id}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CausalImpactSvg({ report }: { report: CausalImpactReport }) {
  const w = 420;
  const h = 175;
  const padL = 32;
  const padR = 16;
  const padT = 16;
  const padB = 26;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const n = Math.max(2, report.series.length);

  const toX = (i: number) => padL + (i / (n - 1)) * plotW;
  const toY = (v: number) => padT + ((100 - v) / 100) * plotH;

  const actualPath = report.series
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(pt.actual).toFixed(1)}`)
    .join(" ");

  const cfPath = report.series
    .map(
      (pt, i) =>
        `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(pt.counterfactual).toFixed(1)}`,
    )
    .join(" ");

  const upperPts = report.series.map((pt, i) => `${toX(i).toFixed(1)},${toY(pt.ciUpper).toFixed(1)}`);
  const lowerPts = [...report.series]
    .reverse()
    .map((pt, idx) => {
      const i = report.series.length - 1 - idx;
      return `${toX(i).toFixed(1)},${toY(pt.ciLower).toFixed(1)}`;
    });

  const splitIdx = report.series.findIndex((s) => s.isPostPeriod);
  const splitX = splitIdx >= 0 ? toX(splitIdx) : padL;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full select-none"
      role="img"
      aria-label="轉折前後影響對照圖"
    >
      {[25, 50, 75].map((yVal) => (
        <line
          key={yVal}
          x1={padL}
          y1={toY(yVal)}
          x2={w - padR}
          y2={toY(yVal)}
          stroke="var(--border-subtle)"
          strokeWidth={1}
        />
      ))}

      {/* 90% Counterfactual Credible Band */}
      <polygon
        points={[...upperPts, ...lowerPts].join(" ")}
        fill="var(--accent-gold)"
        fillOpacity={0.14}
      />

      {/* Intervention split line */}
      <line
        x1={splitX}
        y1={padT}
        x2={splitX}
        y2={h - padB}
        stroke="var(--accent-gold)"
        strokeDasharray="4 3"
        strokeWidth={1.3}
      />

      {/* Counterfactual dashed curve */}
      <path
        d={cfPath}
        fill="none"
        stroke="var(--accent-gold)"
        strokeWidth={1.8}
        strokeDasharray="5 3"
      />

      {/* Actual trajectory */}
      <path d={actualPath} fill="none" stroke="var(--accent-brand)" strokeWidth={2.4} />

      {report.series.map((pt, i) => (
        <g key={pt.stepLabel}>
          <circle
            cx={toX(i)}
            cy={toY(pt.actual)}
            r={3.2}
            fill={pt.isPostPeriod ? "var(--accent-brand)" : "var(--bg-card)"}
            stroke="var(--accent-brand)"
            strokeWidth={1.6}
          />
          <text
            x={toX(i)}
            y={h - 7}
            textAnchor="middle"
            fontSize={9.5}
            fill="var(--text-muted)"
          >
            {pt.stepLabel}
          </text>
        </g>
      ))}
    </svg>
  );
}

function ParetoFrontierSvg({ pareto }: { pareto: RobustParetoResult }) {
  const w = 360;
  const h = 230;
  const padL = 38;
  const padR = 18;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (career: number) => padL + ((career - 10) / 90) * plotW;
  const toY = (resil: number) => padT + ((100 - resil) / 90) * plotH;

  const sortedFront = [...pareto.paretoFront].sort(
    (a, b) => a.careerBreakthrough - b.careerBreakthrough,
  );
  const frontPath = sortedFront
    .map(
      (pt, i) =>
        `${i === 0 ? "M" : "L"} ${toX(pt.careerBreakthrough).toFixed(1)} ${toY(pt.emotionalResilience).toFixed(1)}`,
    )
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full max-w-[380px] mx-auto select-none"
      role="img"
      aria-label="三目標抗雜訊柏拉圖前緣圖"
    >
      <line
        x1={padL}
        y1={h - padB}
        x2={w - padR}
        y2={h - padB}
        stroke="var(--border-strong)"
        strokeWidth={1}
      />
      <line
        x1={padL}
        y1={padT}
        x2={padL}
        y2={h - padB}
        stroke="var(--border-strong)"
        strokeWidth={1}
      />

      <text x={w / 2} y={h - 6} textAnchor="middle" fontSize={10} fill="var(--text-muted)">
        事業突破動能 →
      </text>
      <text
        x={12}
        y={h / 2}
        textAnchor="middle"
        fontSize={10}
        fill="var(--text-muted)"
        transform={`rotate(-90 12 ${h / 2})`}
      >
        情緒韌性 →
      </text>

      {sortedFront.length >= 2 && (
        <path
          d={frontPath}
          fill="none"
          stroke="var(--accent-brand)"
          strokeWidth={1.8}
          strokeDasharray="4 3"
        />
      )}

      {pareto.portfolios.map((pt) => {
        const cx = toX(pt.careerBreakthrough);
        const cy = toY(pt.emotionalResilience);
        const radius = 5 + (pt.relationalHarmony / 100) * 5;
        return (
          <g key={pt.id}>
            <circle
              cx={cx}
              cy={cy}
              r={pt.isKneePick ? radius + 2 : radius}
              fill={
                pt.isKneePick
                  ? "var(--accent-brand)"
                  : pt.isParetoOptimal
                    ? "var(--accent-gold)"
                    : "var(--border-strong)"
              }
              fillOpacity={pt.isParetoOptimal ? 0.85 : 0.45}
              stroke={pt.isKneePick ? "var(--text-main)" : "none"}
              strokeWidth={1.5}
            />
            {pt.isParetoOptimal && (
              <text
                x={cx}
                y={cy - radius - 5}
                textAnchor="middle"
                fontSize={9}
                fontWeight={pt.isKneePick ? "700" : "500"}
                fill={pt.isKneePick ? "var(--accent-brand)" : "var(--text-muted)"}
              >
                {pt.label.replace("策略", "")}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function NsCmV9FrontierCard({
  analysis,
  living,
}: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
}) {
  const [subTab, setSubTab] = useState<V9SubTab>("tigramite");
  const [emaEntries, setEmaEntries] = useState<DailyEmaEntry[]>([]);
  const [lifeLineScores, setLifeLineScores] = useState<Record<number, number>>({});
  const [transitionIdx, setTransitionIdx] = useState<number>(3);

  useEffect(() => {
    try {
      const rawEma = window.localStorage.getItem(EMA_STORAGE_KEY);
      if (rawEma) {
        const parsed = JSON.parse(rawEma);
        if (Array.isArray(parsed)) setEmaEntries(parsed);
      }
    } catch {
      // ignore storage errors
    }
    try {
      const rawLine = window.localStorage.getItem(LIFELINE_STORAGE_KEY);
      if (rawLine) {
        const parsed = JSON.parse(rawLine);
        if (parsed && typeof parsed === "object") setLifeLineScores(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const causalGraph = useMemo(
    () => discoverTemporalCausalGraph(emaEntries, living),
    [emaEntries, living],
  );
  const causalImpact = useMemo(
    () => evaluateCausalImpactEvent(analysis, lifeLineScores, transitionIdx),
    [analysis, lifeLineScores, transitionIdx],
  );
  const cateResult = useMemo(
    () => estimateHeterogeneousUplift(analysis, living),
    [analysis, living],
  );
  const paretoResult = useMemo(
    () => computeRobustParetoWorldlines(analysis, living),
    [analysis, living],
  );

  const tabs: Array<{
    id: V9SubTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "tigramite", label: "誰在牽動明天", icon: GitCommitHorizontal },
    { id: "causal_impact", label: "轉折前後對照", icon: TrendingUp },
    { id: "cate_uplift", label: "哪種做法最適合你", icon: ArrowUpRight },
    { id: "pareto", label: "三項兼顧的平衡點", icon: Layers },
  ];

  return (
    <section
      id="lab-mod-nscm-v9"
      className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5"
    >
      {/* Strict 3-Tier Header */}
      <div className="space-y-3">
        <div>
          <p className="text-[length:var(--type-meta)] tracking-[0.12em] text-[var(--accent-brand)] font-semibold">
            前後影響與三項平衡
          </p>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
            <Compass className="w-4 h-4 text-[var(--accent-brand)]" />
            是誰牽動了明天？那次轉折真的有用嗎？怎麼選最不吃虧？
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            找出「昨天影響今天」的個人連動、檢驗重大決定前後的真實改變，並在事業、情緒與關係間挑出最穩健的平衡方案。
          </p>
        </div>

        {/* Row 1: Interactive tab switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer touch-manipulation"
                style={{
                  borderColor: active ? "var(--accent-brand)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--accent-brand)" : "var(--bg-card-elevated)",
                  color: active ? "var(--btn-primary-text)" : "var(--text-main)",
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Row 2: Static semantic highlight pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="tier-tag-static pill-brand font-medium">
            最常帶動：{causalGraph.driverLabel} → {causalGraph.receiverLabel}
          </span>
          <span className="tier-tag-static pill-gold font-medium">
            最佳平衡策略：{paretoResult.kneePoint.label}（下限 {paretoResult.kneePoint.mvarFloor} 分）
          </span>
          <span className="tier-tag-static">
            最適合你的提升：+{cateResult.optimalStrategy.cateUpliftPts} 分
          </span>
          <span className="tier-tag-static">
            轉折效應：{causalImpact.pointEffect >= 0 ? "+" : ""}
            {causalImpact.pointEffect} 分
          </span>
        </div>

        {/* Row 3: Internal engine colophon */}
        <div className="flex flex-wrap items-center gap-3 text-[length:var(--type-meta)] text-[var(--text-muted)]">
          <span className="tier-meta-item">純本機運算</span>
          <span className="tier-meta-item">
            根據個人紀錄推估前後影響與最佳平衡點
          </span>
        </div>
      </div>

      {/* Tab 1: N=1 Lagged Temporal Causal Discovery */}
      {subTab === "tigramite" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5">
            <TemporalCausalSvg graph={causalGraph} />
            <div className="mt-2 flex items-center justify-center gap-4 text-[length:var(--type-meta)] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 bg-[var(--accent-brand)]" />
                隔日正向驅動（t-1 → t）
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 border-t-2 border-dashed border-[var(--accent-gold)]" />
                隔日反向抑制
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[var(--text-main)]">
                {causalGraph.mode === "empirical_stream"
                  ? `已啟用真實 ${causalGraph.dayCount} 天脈搏序列`
                  : `資料還不夠（已記錄 ${causalGraph.dayCount}/7 天）`}
              </span>
              <span className="font-mono text-[length:var(--type-meta)] text-[var(--accent-brand)]">
                {causalGraph.dayCount} 天脈搏追蹤
              </span>
            </div>
            <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
              {causalGraph.plainSummary}
            </p>
            <div className="space-y-2 lg:max-h-56 lg:overflow-y-auto lg:pr-1">
              {causalGraph.edges.slice(0, 5).map((edge) => (
                <div
                  key={`${edge.source}-${edge.target}`}
                  className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3.5 py-2.5 text-xs flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-[var(--text-main)]">
                      {edge.sourceLabel}（昨日）→ {edge.targetLabel}（今日）
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                      {edge.interpretation}
                    </div>
                  </div>
                  <span
                    className={`tier-tag-static font-mono text-[length:var(--type-meta)] shrink-0 ${
                      edge.beta >= 0 ? "pill-brand" : "pill-gold"
                    }`}
                  >
                    {edge.beta >= 0 ? "+" : ""}
                    {edge.beta.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: CausalImpact BSTS Counterfactual */}
      {subTab === "causal_impact" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-4 py-2.5 text-xs">
            <span className="font-semibold text-[var(--text-main)]">
              選擇檢驗轉折節點：{causalImpact.eventLabel}
            </span>
            <div className="flex items-center gap-1.5">
              {[2, 3, 4].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setTransitionIdx(idx)}
                  className="rounded-full border px-2.5 py-1 text-[length:var(--type-meta)] font-medium cursor-pointer"
                  style={{
                    borderColor:
                      transitionIdx === idx ? "var(--accent-brand)" : "var(--border-strong)",
                    backgroundColor:
                      transitionIdx === idx ? "var(--accent-brand)" : "var(--bg-card)",
                    color:
                      transitionIdx === idx ? "var(--btn-primary-text)" : "var(--text-main)",
                  }}
                >
                  第 {idx + 1} 運界點
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-7 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-3.5">
              <CausalImpactSvg report={causalImpact} />
              <div className="mt-1 flex items-center justify-center gap-4 text-[length:var(--type-meta)] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-4 h-0.5 bg-[var(--accent-brand)]" />
                  實際人生軌跡
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-4 h-0.5 border-t-2 border-dashed border-[var(--accent-gold)]" />
                  如果沒發生該轉折的推估走向
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2.5 text-xs">
              <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-3.5">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  轉折前後影響評估
                </div>
                <div className="text-base font-serif font-bold text-[var(--accent-brand)] mt-1">
                  {causalImpact.verdictLabel}
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-1">
                  淨變化 {causalImpact.pointEffect >= 0 ? "+" : ""}
                  {causalImpact.pointEffect} 分 · 累積影響 {causalImpact.cumulativeEffect >= 0 ? "+" : ""}
                  {causalImpact.cumulativeEffect} 分
                </div>
              </div>
              <p className="text-[var(--text-muted)] leading-relaxed">
                {causalImpact.plainExplanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Heterogeneous Treatment Effects (DML / CATE) */}
      {subTab === "cate_uplift" && (
        <div className="space-y-3.5">
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-4 py-3 text-xs space-y-1">
            <div className="font-semibold text-[var(--text-main)]">
              你目前的狀態背景：{cateResult.covariateSummary}
            </div>
            <p className="text-[var(--text-muted)] leading-relaxed">
              {cateResult.plainExplanation}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {cateResult.strategies.map((st) => (
              <div
                key={st.strategyId}
                className="rounded-xl border bg-[var(--bg-card-elevated)] p-4 space-y-1.5 text-xs"
                style={{
                  borderColor: st.isOptimalPolicy
                    ? "var(--accent-brand)"
                    : "var(--border-strong)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-sm font-bold text-[var(--text-main)]">
                    {st.title}
                  </span>
                  <span
                    className={`tier-tag-static font-mono font-bold ${
                      st.isOptimalPolicy ? "pill-brand" : ""
                    }`}
                  >
                    預估提升 {st.cateUpliftPts >= 0 ? "+" : ""}
                    {st.cateUpliftPts} 分
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  合理範圍 [{st.ciLower}, {st.ciUpper}] · 一般人平均 +{st.populationBaseAte}
                </div>
                <p className="text-[var(--text-muted)] leading-relaxed">
                  {st.heterogeneityDriver}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Multi-Objective Robust Pareto Frontier */}
      {subTab === "pareto" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5">
            <ParetoFrontierSvg pareto={paretoResult} />
            <div className="mt-1 flex items-center justify-center gap-3 text-[length:var(--type-meta)] text-[var(--text-muted)]">
              <span>● 藍綠：最穩健平衡點</span>
              <span>● 茶金：優質平衡解</span>
              <span>● 灰：不建議選項</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]">
              {paretoResult.plainExplanation}
            </p>
            <div className="space-y-2 lg:max-h-60 lg:overflow-y-auto lg:pr-1">
              {paretoResult.portfolios.map((pt) => (
                <div
                  key={pt.id}
                  className="rounded-xl border bg-[var(--bg-card-elevated)] px-3.5 py-2.5 text-xs space-y-1"
                  style={{
                    borderColor: pt.isKneePick ? "var(--accent-brand)" : "var(--border-strong)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--text-main)]">{pt.label}</span>
                      {pt.isKneePick && (
                        <span className="tier-tag-static pill-brand text-[length:var(--type-meta)]">
                          最穩健平衡點
                        </span>
                      )}
                      {!pt.isKneePick && pt.isParetoOptimal && (
                        <span className="tier-tag-static pill-gold text-[length:var(--type-meta)]">
                          優質平衡解
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[length:var(--type-meta)] text-[var(--accent-brand)]">
                      最壞情況仍有 {pt.mvarFloor} 分
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    事業 {pt.careerBreakthrough} · 韌性 {pt.emotionalResilience} · 關係{" "}
                    {pt.relationalHarmony} — {pt.tradeoffNote}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
