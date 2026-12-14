"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Compass,
  GitBranch,
  History,
  Plus,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  BEHAVIOR_AXES,
  buildPhase1DecisionGuardrails,
  computeBayesianLivingChart,
  extractTenSystemPriorVector,
  LIVING_CHART_INSTRUMENT_VERSION,
  SUBSYSTEM_LABELS,
  type AxisVector,
  type BehaviorAxisId,
  type DecisionScenarioId,
  type MilestoneResonanceEvent,
  type SubSystemId,
} from "@/lib/engines/computationalMetaphysicsEngine";

interface LivingChartLabPanelProps {
  analysis: UnifiedAnalysisResponse;
}

interface StoredCalibrationPayload {
  instrumentVersion: string;
  psychometricSelfScores: Partial<AxisVector>;
  milestoneEvents: MilestoneResonanceEvent[];
  microEnergy: number;
}

const DOMAIN_LABELS: Record<MilestoneResonanceEvent["domain"], string> = {
  career: "事業職涯",
  wealth: "財務投資",
  relationship: "關係合夥",
  growth: "自我成長",
};

const VALENCE_OPTIONS: Array<{ value: MilestoneResonanceEvent["valence"]; label: string }> = [
  { value: 2, label: "+2 顯著突破" },
  { value: 1, label: "+1 穩步順流" },
  { value: 0, label: "0 平穩轉折" },
  { value: -1, label: "-1 壓力考驗" },
  { value: -2, label: "-2 重大低谷" },
];

const SCENARIO_BUTTONS: Array<{ id: DecisionScenarioId; label: string }> = [
  { id: "career_pivot", label: "職涯轉軌" },
  { id: "entrepreneurship", label: "創業啟動" },
  { id: "partnership", label: "合夥關係" },
  { id: "wealth_leverage", label: "資產槓桿" },
];

function DualRadarSvg({
  prior,
  posterior,
  selectedAxis,
  onSelectAxis,
}: {
  prior: AxisVector;
  posterior: AxisVector;
  selectedAxis: BehaviorAxisId;
  onSelectAxis: (id: BehaviorAxisId) => void;
}) {
  const cx = 170;
  const cy = 152;
  const maxR = 104;
  const angles = BEHAVIOR_AXES.map((_, idx) => (-90 + idx * 60) * (Math.PI / 180));

  const toPoints = (vec: AxisVector) =>
    BEHAVIOR_AXES.map((ax, idx) => {
      const r = (vec[ax.id] / 100) * maxR;
      const x = cx + r * Math.cos(angles[idx]);
      const y = cy + r * Math.sin(angles[idx]);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");

  const ringLevels = [25, 50, 75, 100];

  return (
    <svg
      viewBox="0 0 340 306"
      className="w-full max-w-[340px] mx-auto select-none"
      role="img"
      aria-label="先天十脈先驗與貝氏活盤六維雷達對照圖"
    >
      {ringLevels.map((lvl) => {
        const pts = angles
          .map((ang) => {
            const r = (lvl / 100) * maxR;
            return `${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`;
          })
          .join(" ");
        return (
          <polygon
            key={lvl}
            points={pts}
            fill="none"
            stroke="var(--border-ink)"
            strokeOpacity={lvl === 50 ? 0.55 : 0.28}
            strokeDasharray={lvl === 50 ? "3 3" : undefined}
            strokeWidth={1}
          />
        );
      })}

      {angles.map((ang, idx) => {
        const x2 = cx + maxR * Math.cos(ang);
        const y2 = cy + maxR * Math.sin(ang);
        return (
          <line
            key={BEHAVIOR_AXES[idx].id}
            x1={cx}
            y1={cy}
            x2={x2}
            y2={y2}
            stroke="var(--border-ink)"
            strokeOpacity={0.32}
            strokeWidth={1}
          />
        );
      })}

      {/* Prior Polygon (Dashed Tea-Gold) */}
      <polygon
        points={toPoints(prior)}
        fill="var(--accent-gold)"
        fillOpacity={0.11}
        stroke="var(--accent-gold)"
        strokeWidth={1.8}
        strokeDasharray="5 3"
      />

      {/* Posterior Polygon (Solid Song Celadon) */}
      <polygon
        points={toPoints(posterior)}
        fill="var(--accent-brand)"
        fillOpacity={0.22}
        stroke="var(--accent-brand)"
        strokeWidth={2.2}
      />

      {/* Interactive Axis Nodes & Labels */}
      {BEHAVIOR_AXES.map((ax, idx) => {
        const ang = angles[idx];
        const rPost = (posterior[ax.id] / 100) * maxR;
        const px = cx + rPost * Math.cos(ang);
        const py = cy + rPost * Math.sin(ang);
        const lx = cx + (maxR + 26) * Math.cos(ang);
        const ly = cy + (maxR + 22) * Math.sin(ang);
        const active = selectedAxis === ax.id;

        return (
          <g
            key={ax.id}
            onClick={() => onSelectAxis(ax.id)}
            className="cursor-pointer"
          >
            <circle
              cx={px}
              cy={py}
              r={active ? 5.5 : 3.8}
              fill={active ? "var(--accent-brand)" : "var(--bg-paper)"}
              stroke="var(--accent-brand)"
              strokeWidth={2}
            />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={12}
              fontWeight={active ? 700 : 500}
              fill={active ? "var(--accent-brand)" : "var(--text-ink)"}
            >
              {ax.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function LivingChartLabPanel({ analysis }: LivingChartLabPanelProps) {
  const prior = useMemo(() => extractTenSystemPriorVector(analysis), [analysis]);

  const storageKey = useMemo(() => {
    const b = analysis.bazi;
    const sig = `${b.dayMaster?.gan || "x"}-${(b.pillars || []).map((p) => `${p.gan}${p.zhi}`).join("-")}`;
    return `genshu_living_chart_${LIVING_CHART_INSTRUMENT_VERSION}_${sig}`;
  }, [analysis.bazi]);

  const [psyScores, setPsyScores] = useState<Partial<AxisVector>>({});
  const [events, setEvents] = useState<MilestoneResonanceEvent[]>([]);
  const [microEnergy, setMicroEnergy] = useState<number>(68);
  const [selectedAxis, setSelectedAxis] = useState<BehaviorAxisId>("O");
  const [scenario, setScenario] = useState<DecisionScenarioId>("career_pivot");
  const [hydratedKey, setHydratedKey] = useState<string>("");

  // Event draft form state
  const [draftYear, setDraftYear] = useState<number>(new Date().getFullYear() - 1);
  const [draftTitle, setDraftTitle] = useState<string>("");
  const [draftDomain, setDraftDomain] = useState<MilestoneResonanceEvent["domain"]>("career");
  const [draftValence, setDraftValence] = useState<MilestoneResonanceEvent["valence"]>(1);
  const [draftIntensity, setDraftIntensity] = useState<MilestoneResonanceEvent["intensity"]>(3);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredCalibrationPayload;
        if (parsed && parsed.instrumentVersion === LIVING_CHART_INSTRUMENT_VERSION) {
          setPsyScores(parsed.psychometricSelfScores || {});
          setEvents(Array.isArray(parsed.milestoneEvents) ? parsed.milestoneEvents : []);
          setMicroEnergy(typeof parsed.microEnergy === "number" ? parsed.microEnergy : 68);
        }
      } else {
        setPsyScores({});
        setEvents([]);
        setMicroEnergy(68);
      }
    } catch {
      // Ignore storage read errors in restricted contexts
    }
    setHydratedKey(storageKey);
  }, [storageKey]);

  useEffect(() => {
    if (hydratedKey !== storageKey) return;
    try {
      const payload: StoredCalibrationPayload = {
        instrumentVersion: LIVING_CHART_INSTRUMENT_VERSION,
        psychometricSelfScores: psyScores,
        milestoneEvents: events,
        microEnergy,
      };
      window.localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydratedKey, storageKey, psyScores, events, microEnergy]);

  const living = useMemo(
    () =>
      computeBayesianLivingChart(prior, {
        psychometricSelfScores: psyScores,
        milestoneEvents: events,
        instrumentVersion: LIVING_CHART_INSTRUMENT_VERSION,
      }),
    [prior, psyScores, events]
  );

  const guardrailPreview = useMemo(
    () => buildPhase1DecisionGuardrails(living, microEnergy, scenario),
    [living, microEnergy, scenario]
  );

  const activeAxisMeta = BEHAVIOR_AXES.find((a) => a.id === selectedAxis) || BEHAVIOR_AXES[0];
  const activePriorAxis = prior.axes[selectedAxis];
  const activePostAxis = living.axes[selectedAxis];

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const title = draftTitle.trim();
    if (!title) return;
    const item: MilestoneResonanceEvent = {
      id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      year: Math.max(1950, Math.min(2035, Number(draftYear) || new Date().getFullYear())),
      title: title.slice(0, 48),
      domain: draftDomain,
      valence: draftValence,
      intensity: draftIntensity,
    };
    setEvents((prev) => [item, ...prev].slice(0, 20));
    setDraftTitle("");
  };

  const handleResetCalibration = () => {
    setPsyScores({});
    setEvents([]);
    setMicroEnergy(68);
  };

  const statusLabel =
    living.calibrationStatus === "living_calibrated"
      ? "活盤雙重校準完成"
      : living.calibrationStatus === "psychometric_calibrated"
        ? "已套用真實觀測校準"
        : "先天十脈先驗模式";

  return (
    <div className="space-y-6">
      <SongFolioHero
        eyebrow="COMPUTATIONAL METAPHYSICS · PHASE 1"
        title="計算命理・貝氏活盤實驗室"
        subtitle="將東西十脈先天參數投影至與現代大五人格（OCEAN）對齊的 6 維行為座標，透過共軛貝氏更新與人生事件日誌，讓靜態命盤演化為隨你成長的動態決策模型。"
        sealLabel="卷壹・貝氏活盤"
        backdropMotif="celestial"
      >
        <div className="flex flex-wrap gap-2 pt-2 text-xs">
          <span className="rounded-full border border-[var(--accent-brand)]/40 bg-[var(--accent-brand)]/10 px-3 py-1 font-medium text-[var(--accent-brand)]">
            {statusLabel}
          </span>
          <span className="rounded-full border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-1 text-[var(--text-sub)]">
            量表版本 {LIVING_CHART_INSTRUMENT_VERSION}
          </span>
          <span className="rounded-full border border-[var(--accent-gold)]/40 bg-[var(--accent-gold)]/10 px-3 py-1 font-medium text-[var(--accent-gold)]">
            模型信心 {living.overallConfidencePct}%
          </span>
        </div>
      </SongFolioHero>

      {/* Non-Clinical & Local Privacy Guardrail Notice */}
      <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-sub)]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[var(--accent-brand)] shrink-0" />
          <span>
            <strong className="text-[var(--text-ink)]">本機隱私優先・非臨床自我覺察聲明：</strong>
            所有心理校準與人生事件僅儲存於你的瀏覽器本機，用於特質反思與決策沙盤演練，不構成臨床心理診斷或醫療建議。
          </span>
        </div>
        {(Object.keys(psyScores).length > 0 || events.length > 0) && (
          <button
            type="button"
            onClick={handleResetCalibration}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-ink)] px-3 py-1 text-[11px] font-medium text-[var(--text-sub)] hover:text-[var(--text-ink)] hover:border-[var(--accent-brand)] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            重設本機校準
          </button>
        )}
      </div>

      {/* Section 1: 6D Unified Vector & Dual Radar + Subsystem Breakdown */}
      <section className="antique-frame rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              01 · UNIFIED 6D BEHAVIOR VECTOR
            </p>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-ink)] mt-0.5">
              先天十脈先驗（Prior）vs. 貝氏活盤（Posterior）
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-2.5 py-1">
              跨脈共識 <strong className="text-[var(--accent-brand)]">{prior.consensusScore}</strong>
            </span>
            <span className="rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-2.5 py-1">
              內在張力 <strong className="text-[var(--accent-gold)]">{prior.innerTensionIndex}</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 space-y-3">
            <DualRadarSvg
              prior={living.priorVector}
              posterior={living.posteriorVector}
              selectedAxis={selectedAxis}
              onSelectAxis={setSelectedAxis}
            />
            <div className="flex items-center justify-center gap-5 text-xs text-[var(--text-sub)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-0.5 border-t-2 border-dashed border-[var(--accent-gold)]" />
                先天十脈先驗 μ₀
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-0.5 bg-[var(--accent-brand)]" />
                貝氏活盤後驗 Θₜ
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {/* Axis Selector Pills */}
            <div className="flex flex-wrap gap-1.5">
              {BEHAVIOR_AXES.map((ax) => {
                const active = ax.id === selectedAxis;
                const d = living.axes[ax.id].natureNurtureDelta;
                return (
                  <button
                    key={ax.id}
                    type="button"
                    onClick={() => setSelectedAxis(ax.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                      active
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                        : "border-[var(--border-ink)] bg-[var(--bg-paper)] text-[var(--text-ink)] hover:border-[var(--accent-brand)]"
                    }`}
                  >
                    {ax.label} {living.posteriorVector[ax.id]}
                    {Math.abs(d) >= 1 && (
                      <span className="ml-1 opacity-85">
                        ({d > 0 ? `+${d}` : d})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Axis Deep Inspector */}
            <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-[var(--text-ink)]">
                    {activeAxisMeta.label}（{activeAxisMeta.enLabel}）
                  </div>
                  <div className="text-[11px] text-[var(--text-sub)]">
                    {activeAxisMeta.oceanLink} · 古典對應：{activeAxisMeta.classicalAnchor}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[var(--text-sub)]">
                    先驗 {activePostAxis.priorMean} ± {activePostAxis.priorStd} → 後驗{" "}
                    <strong className="text-[var(--accent-brand)] text-sm">
                      {activePostAxis.posteriorMean}
                    </strong>
                  </div>
                  <div className="text-[11px] text-[var(--accent-gold)]">
                    天性／後天落差 Δ = {activePostAxis.natureNurtureDelta >= 0 ? "+" : ""}
                    {activePostAxis.natureNurtureDelta}
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-ink)]">
                {activePostAxis.narrative}
              </p>

              {/* 6 Subsystems Voting Bars */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                {(Object.keys(SUBSYSTEM_LABELS) as SubSystemId[]).map((sysId) => {
                  const score = activePriorAxis.perSystem[sysId];
                  return (
                    <div
                      key={sysId}
                      className="rounded-lg border border-[var(--border-ink)]/60 bg-[var(--bg-paper-elevated)] px-2.5 py-2"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-[var(--text-ink)]">
                          {SUBSYSTEM_LABELS[sysId].name}
                        </span>
                        <span className="font-mono text-[var(--accent-brand)]">{score}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-[var(--border-ink)]/30 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent-brand)]"
                          style={{ width: `${Math.min(100, Math.max(8, score))}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Modern Psychology Quick Calibration (Big Five + Risk Agency) */}
      <section className="antique-frame rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              02 · MODERN PSYCHOMETRICS CALIBRATION (OCEAN+)
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-ink)] mt-0.5 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[var(--accent-brand)]" />
              2 分鐘現代心理快速校準（即時觸發共軛貝氏更新）
            </h2>
          </div>
          <span className="text-xs text-[var(--text-sub)]">
            已校準 {Object.keys(psyScores).length} / 6 軸
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BEHAVIOR_AXES.map((ax) => {
            const currentVal = psyScores[ax.id] ?? Math.round(prior.vector[ax.id]);
            const isSet = typeof psyScores[ax.id] === "number";
            const delta = living.axes[ax.id].natureNurtureDelta;
            return (
              <div
                key={ax.id}
                className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-bold text-[var(--text-ink)]">{ax.label}</span>
                    <span className="ml-2 text-[11px] text-[var(--text-sub)]">{ax.oceanLink}</span>
                  </div>
                  <span
                    className={`text-xs font-mono px-2 py-0.5 rounded-full ${
                      isSet
                        ? "bg-[var(--accent-brand)]/15 text-[var(--accent-brand)] font-semibold"
                        : "bg-[var(--bg-paper-elevated)] text-[var(--text-sub)]"
                    }`}
                  >
                    {isSet ? `自評 ${currentVal}` : `先驗 ${Math.round(prior.vector[ax.id])}`}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                  {ax.calibrationPrompt}
                </p>
                <input
                  type="range"
                  min={10}
                  max={95}
                  step={1}
                  value={currentVal}
                  aria-label={`${ax.label}自我校準分數`}
                  onChange={(e) =>
                    setPsyScores((prev) => ({ ...prev, [ax.id]: Number(e.target.value) }))
                  }
                  className="w-full accent-[var(--accent-brand)] cursor-pointer"
                />
                <div className="flex items-center justify-between text-[11px] text-[var(--text-sub)]">
                  <span>{ax.lowPole}</span>
                  <span>{ax.highPole}</span>
                </div>
                {isSet && Math.abs(delta) >= 5 && (
                  <div className="text-[11px] text-[var(--accent-gold)] pt-0.5">
                    貝氏後驗更新為 {living.posteriorVector[ax.id]}（Δ = {delta > 0 ? `+${delta}` : delta}）
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Append-Only Milestone Resonance Log + Softmax Per-User System Weights */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 antique-frame rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              03 · APPEND-ONLY MILESTONE LOG
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-ink)] mt-0.5 flex items-center gap-2">
              <History className="w-4 h-4 text-[var(--accent-brand)]" />
              人生里程碑共振日誌
            </h2>
            <p className="text-xs text-[var(--text-sub)] mt-1">
              記錄過去 3–5 個關鍵年份的真實轉折，系統會以附加日誌方式持續微調你的後驗活盤信心與個人化權重。
            </p>
          </div>

          <form onSubmit={handleAddEvent} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="number"
              min={1950}
              max={2035}
              value={draftYear}
              onChange={(e) => setDraftYear(Number(e.target.value))}
              aria-label="事件年份"
              className="sm:col-span-3 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-2 text-xs text-[var(--text-ink)]"
            />
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder="例如：轉換跑道、創業啟動、重大合作..."
              className="sm:col-span-9 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-2 text-xs text-[var(--text-ink)]"
            />
            <select
              value={draftDomain}
              onChange={(e) => setDraftDomain(e.target.value as MilestoneResonanceEvent["domain"])}
              aria-label="事件領域"
              className="sm:col-span-4 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-2 text-xs text-[var(--text-ink)]"
            >
              {Object.entries(DOMAIN_LABELS).map(([k, lbl]) => (
                <option key={k} value={k}>
                  {lbl}
                </option>
              ))}
            </select>
            <select
              value={draftValence}
              onChange={(e) =>
                setDraftValence(Number(e.target.value) as MilestoneResonanceEvent["valence"])
              }
              aria-label="事件順逆強度"
              className="sm:col-span-4 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-2 text-xs text-[var(--text-ink)]"
            >
              {VALENCE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <select
              value={draftIntensity}
              onChange={(e) =>
                setDraftIntensity(Number(e.target.value) as MilestoneResonanceEvent["intensity"])
              }
              aria-label="影響權重"
              className="sm:col-span-2 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-2 py-2 text-xs text-[var(--text-ink)]"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  強度 {n}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-lg bg-[var(--accent-brand)] px-3 py-2 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
            >
              <Plus className="w-3.5 h-3.5" />
              記錄
            </button>
          </form>

          {events.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-ink)] px-4 py-5 text-center text-xs text-[var(--text-sub)]">
              尚未記錄人生里程碑；新增 1–3 筆過往關鍵年份事件後，貝氏活盤將自動納入縱貫校準。
            </div>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-mono font-bold text-[var(--accent-brand)] mr-2">
                      {ev.year}
                    </span>
                    <span className="font-medium text-[var(--text-ink)]">{ev.title}</span>
                    <span className="ml-2 text-[11px] text-[var(--text-sub)]">
                      {DOMAIN_LABELS[ev.domain]} · {ev.valence > 0 ? `+${ev.valence}` : ev.valence} · 強度 {ev.intensity}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEvents((prev) => prev.filter((x) => x.id !== ev.id))}
                    aria-label={`刪除 ${ev.title}`}
                    className="text-[var(--text-sub)] hover:text-red-500 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 antique-frame rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              04 · SOFTMAX SYSTEM WEIGHTS
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-ink)] mt-0.5 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[var(--accent-brand)]" />
              個人化十脈共振權重
            </h2>
            <p className="text-xs text-[var(--text-sub)] mt-1">
              依各體系向量與你活盤後驗狀態的誤差（MAE）動態計算 Softmax 權重，找出對你最具參考價值的核心體系。
            </p>
          </div>

          <div className="space-y-2.5">
            {living.systemWeights.map((sw, idx) => (
              <div
                key={sw.system}
                className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex w-5 h-5 items-center justify-center rounded-full text-[10px] font-bold ${
                        idx < 2
                          ? "bg-[var(--accent-brand)] text-white"
                          : "bg-[var(--bg-paper-elevated)] text-[var(--text-sub)]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-[var(--text-ink)]">{sw.name}</span>
                    <span className="text-[11px] text-[var(--text-sub)]">{sw.tag}</span>
                  </div>
                  <span className="font-mono text-[var(--accent-brand)] font-semibold">
                    {(sw.adaptedWeight * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--border-ink)]/30 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent-brand)]"
                      style={{ width: `${Math.min(100, sw.resonancePct)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[var(--text-sub)] shrink-0">
                    共振 {sw.resonancePct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Dual-Clock Temporal Field & Counterfactual CBT Decision Sandbox */}
      <section className="antique-frame rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              05 · DUAL-CLOCK & COUNTERFACTUAL SANDBOX
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-ink)] mt-0.5 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-brand)]" />
              雙軌時間場與反事實決策沙盤（Phase 1 預覽）
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SCENARIO_BUTTONS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setScenario(btn.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                  scenario === btn.id
                    ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                    : "border-[var(--border-ink)] bg-[var(--bg-paper)] text-[var(--text-ink)]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] p-4 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[var(--text-ink)] flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
              當下微觀精力與抗壓餘裕（睡眠・專注・心理負載）
            </span>
            <span className="font-mono font-bold text-[var(--accent-brand)]">{microEnergy} / 100</span>
          </div>
          <input
            type="range"
            min={15}
            max={98}
            value={microEnergy}
            aria-label="當下微觀精力分數"
            onChange={(e) => setMicroEnergy(Number(e.target.value))}
            className="w-full accent-[var(--accent-brand)] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[var(--text-sub)]">
            <span>高壓耗竭（宜降速防呆）</span>
            <span>狀態充沛（宜精準推進）</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] p-4">
            <div className="text-[11px] text-[var(--text-sub)]">內外雙軌共振定調</div>
            <div className="text-xl font-serif font-bold text-[var(--accent-brand)] mt-1">
              {guardrailPreview.posture}
            </div>
            <div className="text-xs text-[var(--text-sub)] mt-1">
              共振指數 {guardrailPreview.resonanceIndex}（宏觀 {guardrailPreview.macroScore} × 微觀{" "}
              {guardrailPreview.microEnergy}）
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] p-4 md:col-span-2 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--text-ink)] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                最易觸發之慣性盲點（風險估算 {guardrailPreview.blindSpotRiskPct}%）
              </span>
            </div>
            <p className="text-xs text-[var(--text-ink)] leading-relaxed">
              {guardrailPreview.primaryBlindSpot}
            </p>
            <div className="rounded-lg bg-[var(--accent-brand)]/10 border border-[var(--accent-brand)]/25 px-3 py-2 text-xs text-[var(--text-ink)]">
              {guardrailPreview.cbtReframePrompt}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-ink)] bg-[var(--bg-paper)] p-4 space-y-2">
          <div className="text-xs font-bold text-[var(--text-ink)]">
            針對「{guardrailPreview.scenarioTitle}」的行為防呆護欄（Guardrails）
          </div>
          <ul className="space-y-1.5 text-xs text-[var(--text-sub)] list-disc pl-5">
            {guardrailPreview.guardrails.map((g, i) => (
              <li key={i} className="leading-relaxed">
                {g}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
