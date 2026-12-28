"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  GitFork,
  Network,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  TrendingUp,
} from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type {
  BehaviorAxisId,
  BayesianLivingChartResult,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import type { DailyEmaEntry } from "@/lib/engines/living-chart/dailyEmaPulseEngine";
import type { FrozenForecastBatch } from "@/lib/engines/living-chart/forecastAuditLedger";
import {
  BANDIT_STORAGE_KEY,
  computeConformalForecastBand,
  computeSixDimKeystoneNetwork,
  createEmptyBanditState,
  detectLifeRegimeChangepoints,
  recommendContextualBanditAction,
  recordBanditFeedback,
  type BanditArmId,
  type BanditStateStore,
  type SixDimKeystoneNetwork,
} from "@/lib/engines/living-chart/nsCmV8DecisionEngine";

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";
const LEDGER_STORAGE_KEY = "genshu_frozen_forecast_ledger_v1";

type V8SubTab = "conformal" | "changepoint" | "bandit" | "network";

function buildDemoShiftEma(): DailyEmaEntry[] {
  const base = new Date();
  const specs: { offset: number; qId: string; axis: BehaviorAxisId; score: 1 | 2 | 3 | 4 | 5 }[] = [
    { offset: -6, qId: "ema_01", axis: "E", score: 2 },
    { offset: -5, qId: "ema_02", axis: "S", score: 2 },
    { offset: -4, qId: "ema_03", axis: "C", score: 2 },
    { offset: -3, qId: "ema_04", axis: "O", score: 4 },
    { offset: -2, qId: "ema_05", axis: "E", score: 5 },
    { offset: -1, qId: "ema_06", axis: "S", score: 5 },
    { offset: 0, qId: "ema_07", axis: "R", score: 5 },
  ];
  return specs.map((sp) => {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + sp.offset);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { dateKey: key, questionId: sp.qId, axis: sp.axis, score: sp.score, answeredAt: `${key}T10:00:00Z` };
  });
}
const DEMO_SHIFT_EMA: DailyEmaEntry[] = buildDemoShiftEma();

const HEX_AXIS_ORDER: BehaviorAxisId[] = ["O", "C", "E", "A", "S", "R"];

function KeystoneNetworkSvg({ network }: { network: SixDimKeystoneNetwork }) {
  const cx = 175;
  const cy = 138;
  const radius = 92;

  const coords = useMemo(() => {
    const map = {} as Record<BehaviorAxisId, { x: number; y: number }>;
    HEX_AXIS_ORDER.forEach((id, idx) => {
      const ang = (-90 + idx * 60) * (Math.PI / 180);
      map[id] = {
        x: cx + radius * Math.cos(ang),
        y: cy + radius * Math.sin(ang),
      };
    });
    return map;
  }, []);

  const nodeMap = useMemo(
    () => Object.fromEntries(network.nodes.map((n) => [n.axisId, n])),
    [network.nodes],
  );

  return (
    <svg
      viewBox="0 0 350 276"
      className="w-full max-w-[350px] mx-auto select-none"
      role="img"
      aria-label="六維心理網路與預期影響力樞紐圖"
    >
      {/* Subtle reference hexagon */}
      <polygon
        points={HEX_AXIS_ORDER.map((id) => `${coords[id].x.toFixed(1)},${coords[id].y.toFixed(1)}`).join(" ")}
        fill="none"
        stroke="var(--border-subtle)"
        strokeWidth={1}
      />

      {/* Signed Partial-Correlation Edges */}
      {network.edges.map((edge) => {
        const p1 = coords[edge.source];
        const p2 = coords[edge.target];
        const isPos = edge.kind === "reinforcing";
        const strokeW = Math.max(1.2, Math.min(4.2, Math.abs(edge.weight) * 8));
        return (
          <line
            key={`${edge.source}-${edge.target}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={isPos ? "var(--accent-brand)" : "var(--accent-gold)"}
            strokeWidth={strokeW}
            strokeOpacity={0.72}
            strokeDasharray={isPos ? undefined : "5 3"}
          />
        );
      })}

      {/* 6 Axis Nodes */}
      {HEX_AXIS_ORDER.map((id) => {
        const pt = coords[id];
        const node = nodeMap[id];
        if (!node) return null;
        const isKey = node.isKeystone;
        const r = isKey ? 20 : 15;
        return (
          <g key={id}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={r}
              fill={isKey ? "var(--accent-brand)" : "var(--bg-card-elevated)"}
              stroke={isKey ? "var(--accent-brand)" : "var(--border-strong)"}
              strokeWidth={isKey ? 2 : 1.5}
            />
            <text
              x={pt.x}
              y={pt.y + 4}
              textAnchor="middle"
              fontSize={isKey ? 12 : 11}
              fontWeight="700"
              fill={isKey ? "var(--btn-primary-text)" : "var(--text-main)"}
            >
              {id}
            </text>
            <text
              x={pt.x}
              y={pt.y < cy ? pt.y - r - 7 : pt.y + r + 14}
              textAnchor="middle"
              fontSize={10.5}
              fontWeight={isKey ? "700" : "500"}
              fill={isKey ? "var(--accent-brand)" : "var(--text-muted)"}
            >
              {node.label} ({node.expectedInfluence >= 0 ? "+" : ""}
              {node.expectedInfluence.toFixed(2)})
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function NsCmV8IntelligenceCard({
  analysis,
  living,
}: {
  analysis: UnifiedAnalysisResponse;
  living: BayesianLivingChartResult;
}) {
  const [subTab, setSubTab] = useState<V8SubTab>("conformal");
  const [emaEntries, setEmaEntries] = useState<DailyEmaEntry[]>([]);
  const [forecastBatches, setForecastBatches] = useState<FrozenForecastBatch[]>([]);
  const [banditStore, setBanditStore] = useState<BanditStateStore>(() => createEmptyBanditState());
  const [useDemoShift, setUseDemoShift] = useState(false);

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
      const rawLedger = window.localStorage.getItem(LEDGER_STORAGE_KEY);
      if (rawLedger) {
        const parsed = JSON.parse(rawLedger);
        if (Array.isArray(parsed)) setForecastBatches(parsed);
      }
    } catch {
      // ignore storage errors
    }

    try {
      const rawBandit = window.localStorage.getItem(BANDIT_STORAGE_KEY);
      if (rawBandit) {
        const parsed = JSON.parse(rawBandit) as BanditStateStore;
        if (parsed && parsed.tailwind && parsed.steady && parsed.high_tension) {
          setBanditStore(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const effectiveEma = useDemoShift ? DEMO_SHIFT_EMA : emaEntries;

  const conformal = useMemo(
    () => computeConformalForecastBand(living, effectiveEma, forecastBatches, 0.1),
    [living, effectiveEma, forecastBatches],
  );

  const changepoint = useMemo(
    () => detectLifeRegimeChangepoints(analysis, effectiveEma),
    [analysis, effectiveEma],
  );

  const bandit = useMemo(
    () => recommendContextualBanditAction(analysis, living.posteriorVector, banditStore),
    [analysis, living.posteriorVector, banditStore],
  );

  const network = useMemo(() => computeSixDimKeystoneNetwork(living), [living]);

  const handleBanditFeedback = (armId: BanditArmId, helpful: boolean) => {
    const next = recordBanditFeedback(banditStore, bandit.contextRegime, armId, helpful);
    setBanditStore(next);
    try {
      window.localStorage.setItem(BANDIT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleResetBandit = () => {
    const fresh = createEmptyBanditState();
    setBanditStore(fresh);
    try {
      window.localStorage.removeItem(BANDIT_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const tabs: Array<{
    id: V8SubTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: "conformal", label: "安全誤差範圍", icon: ShieldCheck },
    { id: "changepoint", label: "近期狀態轉折", icon: TrendingUp },
    { id: "bandit", label: "今日行動推薦", icon: Sparkles },
    { id: "network", label: "六大特質連動圖", icon: Network },
  ];

  return (
    <section
      id="lab-mod-nscm-v8"
      className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5"
    >
      {/* Strict 3-Tier Header */}
      <div className="space-y-3">
        <div>
          <p className="text-[length:var(--type-meta)] tracking-[0.12em] text-[var(--accent-brand)] font-semibold">
            風險護欄與行動建議
          </p>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
            <GitFork className="w-4 h-4 text-[var(--accent-brand)]" />
            波動範圍有多大？狀態換檔了嗎？今天先做哪一招最有效？
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            幫你畫出 90% 安全波動範圍、偵測近況是否換檔，並記住哪一個 15 分鐘微行動對你最有感。
          </p>
        </div>

        {/* Row 1: Interactive / Expandable controls */}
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
            {conformal.targetCoveragePct}% 穩定預測區間 [{conformal.lowerBound}, {conformal.upperBound}]
          </span>
          <span className="tier-tag-static pill-gold font-medium">
            關鍵帶動項：{network.keystoneNode.label}
          </span>
          <span className="tier-tag-static">
            目前步調：{bandit.contextLabel}
          </span>
          <span className="tier-tag-static">
            {changepoint.emaShiftDetected ? `近況轉折 ${changepoint.emaShiftDateKey}` : "節律平穩追蹤中"}
          </span>
        </div>

        {/* Row 3: Internal metadata / colophon */}
        <div className="flex flex-wrap items-center gap-3 text-[length:var(--type-meta)] text-[var(--text-muted)]">
          <span className="tier-meta-item">純本機運算</span>
          <span className="tier-meta-item">
            隨你的每日打卡即時學習與校準
          </span>
        </div>
      </div>

      {/* Tab 1: Adaptive Conformal Prediction */}
      {subTab === "conformal" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                {conformal.targetCoveragePct}% 安全預測範圍
              </div>
              <div className="text-xl font-mono font-bold text-[var(--accent-brand)] mt-1">
                [{conformal.lowerBound}, {conformal.upperBound}]
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                預估落點 {conformal.pointEstimate}（波動 ±{conformal.halfWidth} 分）
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">近期預測準確表現</div>
              <div className="text-xl font-mono font-bold text-[var(--text-main)] mt-1">
                {conformal.empiricalCoveragePct !== null ? `${conformal.empiricalCoveragePct}%` : "累積樣本暖機中"}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                已驗證樣本 {conformal.calibrationCount} 筆
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">趨勢穩定度判斷</div>
              <div className="text-base font-serif font-bold text-[var(--accent-gold)] mt-1.5">
                {conformal.statusLabel}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                當近期波動變大時，系統會自動把安全範圍放寬
              </div>
            </div>
          </div>

          {/* Visual Range Meter */}
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span>0（低谷基準）</span>
              <span className="font-semibold text-[var(--text-main)]">
                活盤整體趨勢安全區間示意
              </span>
              <span>100（高峰基準）</span>
            </div>
            <div className="relative h-4 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] overflow-hidden">
              <div
                className="absolute top-0 bottom-0 rounded-full"
                style={{
                  left: `${conformal.lowerBound}%`,
                  width: `${Math.max(4, conformal.upperBound - conformal.lowerBound)}%`,
                  backgroundColor: "var(--accent-brand)",
                  opacity: 0.28,
                }}
              />
              <div
                className="absolute top-0 bottom-0 w-1 rounded-full"
                style={{
                  left: `${conformal.pointEstimate}%`,
                  backgroundColor: "var(--accent-brand)",
                }}
              />
            </div>
            <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
              {conformal.plainSummary}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Online Changepoint & Regime-Shift Detection */}
      {subTab === "changepoint" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-4 py-3 text-xs">
            <div className="flex items-center gap-2 text-[var(--text-main)]">
              <Activity className="w-4 h-4 text-[var(--accent-brand)] shrink-0" />
              <span className="font-semibold">{changepoint.regimeVerdict}</span>
              <span className="text-[var(--text-muted)]">
                
              </span>
            </div>
            <button
              type="button"
              onClick={() => setUseDemoShift((v) => !v)}
              className="rounded-full border border-[var(--border-strong)] px-3 py-1 text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer"
            >
              {useDemoShift ? "切回我的真實脈搏紀錄" : "載入 7 日轉折模擬"}
            </button>
          </div>

          <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
            {changepoint.plainExplanation}
          </p>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-[var(--text-main)]">
              十年大運 × 人生曲線轉折點對照
            </div>
            {changepoint.lifeLineShifts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] px-4 py-4 text-xs text-[var(--text-muted)]">
                目前人生曲線各年齡節點起伏平緩，尚無劇烈轉折。
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {changepoint.lifeLineShifts.map((shift) => (
                  <div
                    key={shift.age}
                    className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="font-semibold text-[var(--text-main)]">{shift.label}</div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                        區間變化 {shift.delta >= 0 ? `+${shift.delta}` : shift.delta} 分
                      </div>
                    </div>
                    <span
                      className={`tier-tag-static text-[length:var(--type-meta)] font-medium ${
                        shift.dayunAligned ? "pill-brand" : "pill-gold"
                      }`}
                    >
                      {shift.dayunAligned ? "與大運共振" : "體感分化"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Contextual Multi-Armed Action Bandit */}
      {subTab === "bandit" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="text-[var(--text-muted)] leading-relaxed max-w-2xl">
              {bandit.plainExplanation}
            </p>
            {bandit.totalFeedbackCount > 0 && (
              <button
                type="button"
                onClick={handleResetBandit}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-3 py-1 text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                重設本機學習 ({bandit.totalFeedbackCount})
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {bandit.arms.map((arm, idx) => (
              <div
                key={arm.armId}
                className="rounded-xl border bg-[var(--bg-card-elevated)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  borderColor: arm.isTopPick ? "var(--accent-brand)" : "var(--border-strong)",
                }}
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex w-5 h-5 items-center justify-center rounded-full text-[length:var(--type-meta)] font-semibold"
                      style={{
                        backgroundColor: arm.isTopPick ? "var(--accent-brand)" : "var(--bg-card)",
                        color: arm.isTopPick ? "var(--btn-primary-text)" : "var(--text-muted)",
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[var(--text-main)]">
                      {arm.title}
                    </span>
                    {arm.isTopPick && (
                      <span className="tier-tag-static pill-brand text-[length:var(--type-meta)] font-semibold">
                        今日首選推薦
                      </span>
                    )}
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {arm.durationTag} · 過往實測有感率 {arm.posteriorSuccessPct}%
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    {arm.actionCue}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleBanditFeedback(arm.armId, true)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[length:var(--type-meta)] font-medium text-[var(--accent-brand)] hover:border-[var(--accent-brand)] cursor-pointer"
                  >
                    <ThumbsUp className="w-3 h-3" />
                    有效{arm.successes > 0 ? ` (${arm.successes})` : ""}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleBanditFeedback(arm.armId, false)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[length:var(--type-meta)] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    <ThumbsDown className="w-3 h-3" />
                    無感{arm.trials - arm.successes > 0 ? ` (${arm.trials - arm.successes})` : ""}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: 6D Psychological Network & Expected-Influence Centrality */}
      {subTab === "network" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5">
            <KeystoneNetworkSvg network={network} />
            <div className="mt-2 flex items-center justify-center gap-4 text-[length:var(--type-meta)] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 bg-[var(--accent-brand)]" />
                互相帶動項
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5 border-t-2 border-dashed border-[var(--accent-gold)]" />
                互相拉扯項
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]">
              {network.plainSummary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {network.nodes.map((node) => (
                <div
                  key={node.axisId}
                  className="rounded-xl border bg-[var(--bg-card-elevated)] px-3 py-2 text-xs"
                  style={{
                    borderColor: node.isKeystone ? "var(--accent-brand)" : "var(--border-strong)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[var(--text-main)]">
                      {node.label}
                    </span>
                    <span className="font-mono text-[length:var(--type-meta)] text-[var(--accent-brand)] font-semibold">
                      {node.expectedInfluence >= 0 ? "+" : ""}
                      {node.expectedInfluence.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                    活盤 {node.score} · 強度 {node.strength.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            {network.bottleneckEdge && (
              <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3.5 py-2.5 text-xs text-[var(--text-muted)]">
                <strong className="text-[var(--accent-gold)]">主要拉扯消耗點：</strong>
                {network.bottleneckEdge.sourceLabel} ↔ {network.bottleneckEdge.targetLabel} — 整體連動緊密度 {network.networkDensityPct}%
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
