"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Brain,
  CheckCircle2,
  Compass,
  GitBranch,
  HeartHandshake,
  History,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  BEHAVIOR_AXES,
  buildScmCounterfactualAnalysis,
  computeBayesianLivingChart,
  extractTenSystemPriorVector,
  fitCosinorRhythm,
  LIVING_CHART_INSTRUMENT_VERSION,
  SUBSYSTEM_LABELS,
  type AxisVector,
  type BehaviorAxisId,
  type CosinorRhythmResult,
  type DecisionScenarioId,
  type EnergyCheckinPoint,
  type MilestoneResonanceEvent,
  type SubSystemId,
} from "@/lib/engines/computationalMetaphysicsEngine";
import { LivingChartStartupFeaturesStage } from "@/components/panels/LivingChartStartupFeaturesStage";
import { DailyPulsePwaWidget } from "@/components/panels/DailyPulsePwaWidget";
import { SolarTermPixelAndInertiaCard } from "@/components/panels/SolarTermPixelAndInertiaCard";
import { ForecastAuditLedgerCard } from "@/components/panels/ForecastAuditLedgerCard";
import { NsCmV8IntelligenceCard } from "@/components/panels/NsCmV8IntelligenceCard";
import { NsCmV9FrontierCard } from "@/components/panels/NsCmV9FrontierCard";
import { FacialBioScanCard } from "@/components/panels/FacialBioScanCard";
import {
  LabPillarFooterNav,
  LabPillarJumpBar,
  LivingChartMobileBottomNav,
  LivingChartWorkspaceNav,
  type UnifiedLabTab,
} from "@/components/panels/LivingChartWorkspaceNav";
import { computeDempsterShaferFusion } from "@/lib/engines/neuroSymbolicLabEngine";
import { computeActiveInferenceCompass } from "@/lib/engines/activeInferenceCausalEngine";
import {
  LivingChartMarketingLanding,
  LivingChartTheoryWhitepaper,
  ModernPsychologyWellbeingStage,
  NeuroSymbolicCheckupStage,
} from "@/components/panels/LivingChartExperimentalSections";
import {
  ECR_R_MINI_ITEMS,
  evaluateAttachmentMini,
  evaluateCatSession,
  type CatResponseRecord,
} from "@/lib/engines/adaptivePsychometricsEngine";

interface LivingChartLabPanelProps {
  analysis: UnifiedAnalysisResponse;
}

interface StoredCalibrationPayloadV2 {
  instrumentVersion: string;
  psychometricSelfScores: Partial<AxisVector>;
  catResponses: CatResponseRecord[];
  attachmentAnswers: Record<string, 1 | 2 | 3 | 4 | 5>;
  milestoneEvents: MilestoneResonanceEvent[];
  energyCheckins: EnergyCheckinPoint[];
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

const LIKERT_LABELS: Array<{ val: 1 | 2 | 3 | 4 | 5; label: string }> = [
  { val: 1, label: "非常不符合" },
  { val: 2, label: "不太符合" },
  { val: 3, label: "普通中立" },
  { val: 4, label: "頗為符合" },
  { val: 5, label: "非常符合" },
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

  return (
    <svg
      viewBox="0 0 340 306"
      className="w-full max-w-[340px] mx-auto select-none"
      role="img"
      aria-label="先天十脈先驗與貝氏活盤六維雷達對照圖"
    >
      {[25, 50, 75, 100].map((lvl) => {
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
            stroke="var(--border-strong)"
            strokeOpacity={lvl === 50 ? 0.55 : 0.28}
            strokeDasharray={lvl === 50 ? "3 3" : undefined}
            strokeWidth={1}
          />
        );
      })}

      {angles.map((ang, idx) => (
        <line
          key={BEHAVIOR_AXES[idx].id}
          x1={cx}
          y1={cy}
          x2={cx + maxR * Math.cos(ang)}
          y2={cy + maxR * Math.sin(ang)}
          stroke="var(--border-strong)"
          strokeOpacity={0.32}
          strokeWidth={1}
        />
      ))}

      <polygon
        points={toPoints(prior)}
        fill="var(--accent-gold)"
        fillOpacity={0.11}
        stroke="var(--accent-gold)"
        strokeWidth={1.8}
        strokeDasharray="5 3"
      />
      <polygon
        points={toPoints(posterior)}
        fill="var(--accent-brand)"
        fillOpacity={0.22}
        stroke="var(--accent-brand)"
        strokeWidth={2.2}
      />

      {BEHAVIOR_AXES.map((ax, idx) => {
        const ang = angles[idx];
        const rPost = (posterior[ax.id] / 100) * maxR;
        const px = cx + rPost * Math.cos(ang);
        const py = cy + rPost * Math.sin(ang);
        const lx = cx + (maxR + 26) * Math.cos(ang);
        const ly = cy + (maxR + 22) * Math.sin(ang);
        const active = selectedAxis === ax.id;

        return (
          <g key={ax.id} onClick={() => onSelectAxis(ax.id)} className="cursor-pointer">
            <circle
              cx={px}
              cy={py}
              r={active ? 5.5 : 3.8}
              fill={active ? "var(--accent-brand)" : "var(--bg-card)"}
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
              fill={active ? "var(--accent-brand)" : "var(--text-main)"}
            >
              {ax.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CosinorWaveSvg({
  cosinor,
  checkins,
}: {
  cosinor: CosinorRhythmResult;
  checkins: EnergyCheckinPoint[];
}) {
  const w = 360;
  const h = 118;
  const padL = 28;
  const padR = 14;
  const padT = 14;
  const padB = 22;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const toX = (t: number) => padL + (Math.min(cosinor.periodDays, Math.max(0, t)) / cosinor.periodDays) * plotW;
  const toY = (v: number) => padT + ((100 - Math.min(100, Math.max(0, v))) / 100) * plotH;

  const pathD = cosinor.fittedCurve
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${toX(pt.t).toFixed(1)} ${toY(pt.value).toFixed(1)}`)
    .join(" ");

  const mesorY = toY(cosinor.mesor);

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="w-full h-auto select-none"
      role="img"
      aria-label="Cosinor 七日微觀生理節律曲線"
    >
      <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--border-strong)" strokeOpacity={0.45} strokeWidth={1} />
      <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--border-strong)" strokeOpacity={0.45} strokeWidth={1} />
      <line
        x1={padL}
        y1={mesorY}
        x2={w - padR}
        y2={mesorY}
        stroke="var(--accent-gold)"
        strokeOpacity={0.6}
        strokeDasharray="4 3"
        strokeWidth={1}
      />
      <path d={pathD} fill="none" stroke="var(--accent-brand)" strokeWidth={2.2} strokeLinecap="round" />

      {checkins.map((pt) => {
        const modDay = ((pt.dayIndex % cosinor.periodDays) + cosinor.periodDays) % cosinor.periodDays;
        return (
          <circle
            key={pt.id}
            cx={toX(modDay)}
            cy={toY(pt.energy)}
            r={3.5}
            fill="var(--bg-card)"
            stroke="var(--accent-gold)"
            strokeWidth={1.8}
          />
        );
      })}

      <text x={padL - 4} y={padT + 4} textAnchor="end" fontSize={9} fill="var(--text-muted)">
        100
      </text>
      <text x={padL - 4} y={h - padB} textAnchor="end" fontSize={9} fill="var(--text-muted)">
        0
      </text>
      <text x={padL} y={h - 6} textAnchor="start" fontSize={9} fill="var(--text-muted)">
        Day 0
      </text>
      <text x={w - padR} y={h - 6} textAnchor="end" fontSize={9} fill="var(--text-muted)">
        Day {cosinor.periodDays}（波峰 D{cosinor.peakDayOfPeriod}）
      </text>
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

  const [activeTab, setActiveTab] = useState<UnifiedLabTab>("pulse");
  const [checkupSubTab, setCheckupSubTab] = useState<"structure" | "wellbeing" | "all">("all");
  const workspaceTopRef = React.useRef<HTMLDivElement | null>(null);

  const handleSelectTab = (tab: UnifiedLabTab) => {
    setActiveTab(tab);
    if (workspaceTopRef.current) {
      const rect = workspaceTopRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        workspaceTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleJumpToModule = (
    tab: Exclude<UnifiedLabTab, "landing" | "theory">,
    anchorId: string,
  ) => {
    setActiveTab(tab);
    if (tab === "checkup") setCheckupSubTab("all");
    window.setTimeout(() => {
      const el = document.getElementById(anchorId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  };
  const [calMode, setCalMode] = useState<"cat" | "sliders">("cat");
  const [catResponses, setCatResponses] = useState<CatResponseRecord[]>([]);
  const [manualPsyScores, setManualPsyScores] = useState<Partial<AxisVector>>({});
  const [attachmentAnswers, setAttachmentAnswers] = useState<Record<string, 1 | 2 | 3 | 4 | 5>>({});
  const [events, setEvents] = useState<MilestoneResonanceEvent[]>([]);
  const [energyCheckins, setEnergyCheckins] = useState<EnergyCheckinPoint[]>([]);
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

  // Energy check-in draft state
  const [checkinDay, setCheckinDay] = useState<number>(1);
  const [checkinVal, setCheckinVal] = useState<number>(72);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredCalibrationPayloadV2;
        if (parsed && parsed.instrumentVersion === LIVING_CHART_INSTRUMENT_VERSION) {
          setManualPsyScores(parsed.psychometricSelfScores || {});
          setCatResponses(Array.isArray(parsed.catResponses) ? parsed.catResponses : []);
          setAttachmentAnswers(parsed.attachmentAnswers || {});
          setEvents(Array.isArray(parsed.milestoneEvents) ? parsed.milestoneEvents : []);
          setEnergyCheckins(Array.isArray(parsed.energyCheckins) ? parsed.energyCheckins : []);
          setMicroEnergy(typeof parsed.microEnergy === "number" ? parsed.microEnergy : 68);
        }
      } else {
        setManualPsyScores({});
        setCatResponses([]);
        setAttachmentAnswers({});
        setEvents([]);
        setEnergyCheckins([]);
        setMicroEnergy(68);
      }
    } catch {
      // Ignore storage read errors
    }
    setHydratedKey(storageKey);
  }, [storageKey]);

  useEffect(() => {
    if (hydratedKey !== storageKey) return;
    try {
      const payload: StoredCalibrationPayloadV2 = {
        instrumentVersion: LIVING_CHART_INSTRUMENT_VERSION,
        psychometricSelfScores: manualPsyScores,
        catResponses,
        attachmentAnswers,
        milestoneEvents: events,
        energyCheckins,
        microEnergy,
      };
      window.localStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [hydratedKey, storageKey, manualPsyScores, catResponses, attachmentAnswers, events, energyCheckins, microEnergy]);

  const catSession = useMemo(
    () => evaluateCatSession(prior, catResponses, { maxItems: 12, seThreshold: 0.48 }),
    [prior, catResponses]
  );

  const effectivePsyScores = useMemo<Partial<AxisVector>>(() => {
    if (catResponses.length > 0 && calMode === "cat") {
      const out: Partial<AxisVector> = {};
      for (const ax of BEHAVIOR_AXES) {
        if (catSession.axes[ax.id].answeredCount > 0) {
          out[ax.id] = catSession.axes[ax.id].score0to100;
        }
      }
      return out;
    }
    return manualPsyScores;
  }, [catResponses.length, calMode, catSession, manualPsyScores]);

  const living = useMemo(
    () =>
      computeBayesianLivingChart(prior, {
        psychometricSelfScores: effectivePsyScores,
        milestoneEvents: events,
        instrumentVersion: LIVING_CHART_INSTRUMENT_VERSION,
      }),
    [prior, effectivePsyScores, events]
  );

  const cosinor = useMemo(
    () => fitCosinorRhythm(energyCheckins, 7, microEnergy),
    [energyCheckins, microEnergy]
  );

  const scmReport = useMemo(
    () => buildScmCounterfactualAnalysis(living, microEnergy, scenario, cosinor),
    [living, microEnergy, scenario, cosinor]
  );

  const attachmentResult = useMemo(
    () => evaluateAttachmentMini(attachmentAnswers),
    [attachmentAnswers]
  );

  const activeAxisMeta = BEHAVIOR_AXES.find((a) => a.id === selectedAxis) || BEHAVIOR_AXES[0];
  const activePriorAxis = prior.axes[selectedAxis];
  const activePostAxis = living.axes[selectedAxis];

  const handleAnswerCat = (choice: 1 | 2 | 3 | 4 | 5) => {
    if (!catSession.nextItem) return;
    setCatResponses((prev) => [...prev, { itemId: catSession.nextItem!.id, rawChoice: choice }]);
  };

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

  const handleAddCheckin = (e: React.FormEvent) => {
    e.preventDefault();
    const pt: EnergyCheckinPoint = {
      id: `chk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      dayIndex: checkinDay,
      energy: checkinVal,
      label: `Day ${checkinDay}`,
    };
    setEnergyCheckins((prev) => [...prev, pt].slice(-14));
    setCheckinDay((d) => (d >= 7 ? 1 : d + 1));
  };

  const handleLoadSampleCosinor = () => {
    setEnergyCheckins([
      { id: "s1", dayIndex: 1, energy: 76, label: "Day 1" },
      { id: "s2", dayIndex: 2, energy: 84, label: "Day 2" },
      { id: "s3", dayIndex: 3, energy: 70, label: "Day 3" },
      { id: "s4", dayIndex: 5, energy: 48, label: "Day 5" },
      { id: "s5", dayIndex: 6, energy: 58, label: "Day 6" },
    ]);
  };

  const handleResetAll = () => {
    setManualPsyScores({});
    setCatResponses([]);
    setAttachmentAnswers({});
    setEvents([]);
    setEnergyCheckins([]);
    setMicroEnergy(68);
  };

  const hasAnyCalibration =
    catResponses.length > 0 ||
    Object.keys(manualPsyScores).length > 0 ||
    events.length > 0 ||
    energyCheckins.length > 0;

  const statusLabel =
    living.calibrationStatus === "living_calibrated"
      ? "NS-CM v10.0 多模態活盤校準完成"
      : living.calibrationStatus === "psychometric_calibrated"
        ? "已套用真實觀測校準"
        : "先天十脈先驗模式";

  const dsSummary = useMemo(() => computeDempsterShaferFusion(analysis), [analysis]);
  const compassSummary = useMemo(
    () => computeActiveInferenceCompass(analysis, living.posteriorVector),
    [analysis, living.posteriorVector],
  );

  return (
    <div className="space-y-5 pb-20 md:pb-4">
      <SongFolioHero
        eyebrow="GENSHU EXPERIMENTAL LAB"
        title="活盤實驗室・會隨你成長的人生導航儀"
        subtitle="把千年命理當成出廠起點地圖，用每日 15 秒打卡、氣色疲勞感測與可驗證的因果推演，幫你看清誤差範圍、避開內耗陷阱，每天只做最有效的那一步。"
        sealLabel="實驗・活盤導航"
        backdropMotif="celestial"
        tags={
          <>
            <span className="tier-tag-static pill-brand font-medium">
              {statusLabel}
            </span>
            <span className="tier-tag-static pill-gold font-medium">
              活盤信心 {living.overallConfidencePct}%
            </span>
            <span className="tier-tag-static">
              隔離實驗艙（不影響經典排盤）
            </span>
          </>
        }
        meta={
          <span className="tier-meta-item">
            NS-CM v10.0 · {LIVING_CHART_INSTRUMENT_VERSION}
          </span>
        }
      />

      <div ref={workspaceTopRef} className="scroll-mt-4" />

      <LivingChartWorkspaceNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onJumpToModule={handleJumpToModule}
        metrics={{
          confidencePct: living.overallConfidencePct,
          consensusScore: prior.consensusScore,
          epistemicPct: compassSummary.epistemicPct,
          pragmaticPct: compassSummary.pragmaticPct,
          conflictLabel: dsSummary.conflictMassK > 0.35 ? "高張力分歧期" : "跨脈訊號穩定",
        }}
      />

      {activeTab === "landing" && (
        <LivingChartMarketingLanding
          analysis={analysis}
          onEnterLab={() => handleSelectTab("pulse")}
          onEnterTheory={() => handleSelectTab("theory")}
          onSelectPillar={(tab) => handleSelectTab(tab)}
        />
      )}

      {activeTab === "theory" && (
        <LivingChartTheoryWhitepaper onEnterLab={() => handleSelectTab("pulse")} />
      )}

      {activeTab === "pulse" && (
        <div className="space-y-5">
          <LabPillarJumpBar tab="pulse" />
          <div id="lab-mod-daily-ema" className="scroll-mt-24">
            <DailyPulsePwaWidget />
          </div>
          <div id="lab-mod-solar-pixels" className="scroll-mt-24">
            <SolarTermPixelAndInertiaCard />
          </div>
          <div id="lab-mod-forecast-ledger" className="scroll-mt-24">
            <ForecastAuditLedgerCard
              analysis={analysis}
              livingVector={living.posteriorVector}
            />
          </div>
          <LabPillarFooterNav currentTab="pulse" onSelectTab={handleSelectTab} />
        </div>
      )}

      {activeTab === "checkup" && (
        <div className="space-y-5">
          <LabPillarJumpBar tab="checkup" />
          <div className="hidden">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "structure" as const, label: "🔍 結構健檢（生時・五行・紫微）" },
                { id: "wellbeing" as const, label: "💚 30 秒狀態快測與微行動" },
                { id: "all" as const, label: "全部展開" },
              ].map((opt) => {
                const active = checkupSubTab === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCheckupSubTab(opt.id)}
                    className="rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
                    style={{
                      backgroundColor: active ? "var(--accent-brand)" : "transparent",
                      color: active ? "var(--btn-primary-text)" : "var(--text-main)",
                    }}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] text-[var(--text-muted)] px-2 hidden sm:inline">
              先確認盤面結構，再檢視當下心理狀態
            </span>
          </div>

          {(checkupSubTab === "structure" || checkupSubTab === "all") && (
            <NeuroSymbolicCheckupStage
              analysis={analysis}
              onNextStage={() => setCheckupSubTab("wellbeing")}
            />
          )}

          {(checkupSubTab === "wellbeing" || checkupSubTab === "all") && (
            <ModernPsychologyWellbeingStage
              analysis={analysis}
              livingVector={living.posteriorVector}
              hideDailyPulse
              onNextStage={() => handleSelectTab("explore")}
            />
          )}

          <FacialBioScanCard living={living} />
          <LabPillarFooterNav currentTab="checkup" onSelectTab={handleSelectTab} />
        </div>
      )}

      {activeTab === "explore" && (
        <div className="space-y-5">
          <LivingChartStartupFeaturesStage
            analysis={analysis}
            livingVector={living.posteriorVector}
            onNextStage={() => handleSelectTab("radar")}
          />
          <LabPillarFooterNav currentTab="explore" onSelectTab={handleSelectTab} />
        </div>
      )}

      {activeTab === "radar" && (
        <div className="space-y-6">
      <LabPillarJumpBar tab="radar" />
      {/* Non-Clinical & Zero-Knowledge Local-First Notice */}
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[var(--accent-brand)] shrink-0" />
          <span>
            <strong className="text-[var(--text-main)]">Local-First 隱私優先・非臨床自我覺察聲明：</strong>
            所有心理作答、依附快篩與人生事件僅存於本機瀏覽器（版本化附加紀錄，未來支援零知識加密同步），嚴格限定於自我覺察與決策輔助，不構成臨床心理診斷。
          </span>
        </div>
        {hasAnyCalibration && (
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            重設全部校準
          </button>
        )}
      </div>

      {/* Section 1: 6D Unified Vector & Dual Radar */}
      <section id="lab-mod-radar-6d" className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              01 · UNIFIED 6D BEHAVIOR VECTOR
            </p>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] mt-0.5">
              先天十脈先驗（Prior）vs. 貝氏活盤（Posterior）
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-2.5 py-1">
              跨脈共識 <strong className="text-[var(--accent-brand)]">{prior.consensusScore}</strong>
            </span>
            <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-2.5 py-1">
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
            <div className="flex items-center justify-center gap-5 text-xs text-[var(--text-muted)]">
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
                        : "border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-brand)]"
                    }`}
                  >
                    {ax.label} {living.posteriorVector[ax.id]}
                    {Math.abs(d) >= 1 && (
                      <span className="ml-1 opacity-85">({d > 0 ? `+${d}` : d})</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-[var(--text-main)]">
                    {activeAxisMeta.label}（{activeAxisMeta.enLabel}）
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {activeAxisMeta.oceanLink} · 古典對應：{activeAxisMeta.classicalAnchor}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[var(--text-muted)]">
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

              <p className="text-xs leading-relaxed text-[var(--text-main)]">
                {activePostAxis.narrative}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                {(Object.keys(SUBSYSTEM_LABELS) as SubSystemId[]).map((sysId) => {
                  const score = activePriorAxis.perSystem[sysId];
                  return (
                    <div
                      key={sysId}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-2"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-medium text-[var(--text-main)]">
                          {SUBSYSTEM_LABELS[sysId].name}
                        </span>
                        <span className="font-mono text-[var(--accent-brand)]">{score}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-[var(--border-strong)]/30 overflow-hidden">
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

      {/* Section 2: Prior-Initialized IRT/CAT Adaptive Testing + Manual Sliders + ECR-R Attachment */}
      <section id="lab-mod-cat-ecrr" className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              02 · PRIOR-INITIALIZED IRT / CAT & ECR-R ATTACHMENT
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
              <Brain className="w-4 h-4 text-[var(--accent-brand)]" />
              先驗驅動 IRT/CAT 自適應心理校準
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setCalMode("cat")}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                calMode === "cat"
                  ? "bg-[var(--accent-brand)] text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              IRT/CAT 自適應出題
            </button>
            <button
              type="button"
              onClick={() => setCalMode("sliders")}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                calMode === "sliders"
                  ? "bg-[var(--accent-brand)] text-white"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              6 軸快速滑桿
            </button>
          </div>
        </div>

        {calMode === "cat" ? (
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[var(--text-muted)]">
                作答進度 <strong className="text-[var(--text-main)]">{catSession.totalAnswered} / {catSession.maxItems}</strong> 題 · 平均標準誤{" "}
                <strong className="text-[var(--accent-brand)]">SE = {catSession.meanSe}</strong>（收斂門檻 ≤ {catSession.seThreshold}）
              </span>
              {catResponses.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCatResponses([])}
                  className="text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-brand)] underline"
                >
                  重新自適應測評
                </button>
              )}
            </div>

            <div className="h-1.5 w-full rounded-full bg-[var(--border-strong)]/30 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent-brand)] transition-all"
                style={{ width: `${Math.min(100, (catSession.totalAnswered / catSession.maxItems) * 100)}%` }}
              />
            </div>

            {catSession.isComplete || !catSession.nextItem ? (
              <div className="rounded-xl border border-[var(--accent-brand)]/30 bg-[var(--accent-brand)]/10 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[var(--accent-brand)] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <div className="font-bold text-[var(--text-main)]">
                    自適應測評已完成並收斂（共 {catSession.totalAnswered} 題，平均 SE = {catSession.meanSe}）
                  </div>
                  <p className="text-[var(--text-muted)] leading-relaxed">
                    系統已自動將你的 6 維 IRT 估計值灌入上方共軛貝氏活盤，並同步更新天性／後天落差與十脈共振權重。
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="rounded-full bg-[var(--accent-brand)]/15 text-[var(--accent-brand)] px-2.5 py-0.5 font-semibold">
                    鎖定維度：{BEHAVIOR_AXES.find((a) => a.id === catSession.nextItem!.axis)?.label}
                  </span>
                  <span className="rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-muted)] px-2.5 py-0.5 font-mono">
                    MFI 費雪資訊量 {catSession.nextItemFisherInfo}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-[var(--text-main)] leading-relaxed">
                  「{catSession.nextItem.prompt}」
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {LIKERT_LABELS.map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => handleAnswerCat(opt.val)}
                      className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand)]/10 px-2 py-2.5 text-center transition-colors"
                    >
                      <div className="text-sm font-mono font-bold text-[var(--accent-brand)]">{opt.val}</div>
                      <div className="text-[10px] text-[var(--text-muted)] mt-0.5">{opt.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BEHAVIOR_AXES.map((ax) => {
              const currentVal = manualPsyScores[ax.id] ?? Math.round(prior.vector[ax.id]);
              const isSet = typeof manualPsyScores[ax.id] === "number";
              return (
                <div
                  key={ax.id}
                  className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
                      {ax.label}
                    </span>
                    <span className="font-mono text-[var(--accent-brand)]">
                      {isSet ? `自評 ${currentVal}` : `先驗 ${Math.round(prior.vector[ax.id])}`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={95}
                    value={currentVal}
                    aria-label={`${ax.label}自我校準分數`}
                    onChange={(e) =>
                      setManualPsyScores((prev) => ({ ...prev, [ax.id]: Number(e.target.value) }))
                    }
                    className="w-full accent-[var(--accent-brand)] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[var(--text-muted)]">
                    <span>{ax.lowPole}</span>
                    <span>{ax.highPole}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ECR-R 6-Item Attachment Mini-Battery */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[var(--text-main)] flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-[var(--accent-gold)]" />
              ECR-R 成人依附快篩（關係合盤動力校準・6 題）
            </h3>
            {attachmentResult && (
              <span className="rounded-full bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] px-2.5 py-0.5 text-xs font-semibold">
                {attachmentResult.styleLabel}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ECR_R_MINI_ITEMS.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 space-y-2"
              >
                <p className="text-xs text-[var(--text-main)] leading-relaxed">{item.prompt}</p>
                <div className="flex items-center gap-1.5">
                  {([1, 2, 3, 4, 5] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setAttachmentAnswers((prev) => ({ ...prev, [item.id]: n }))}
                      className={`flex-1 rounded-md py-1 text-[11px] font-mono border transition-colors ${
                        attachmentAnswers[item.id] === n
                          ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white font-bold"
                          : "border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-muted)]"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {attachmentResult && (
            <div className="rounded-lg border border-[var(--accent-gold)]/30 bg-[var(--accent-gold)]/10 p-3 text-xs space-y-1">
              <div className="font-semibold text-[var(--text-main)]">
                依附焦慮 {attachmentResult.anxietyScore} · 依附逃避 {attachmentResult.avoidanceScore} —{" "}
                {attachmentResult.styleLabel}
              </div>
              <p className="text-[var(--text-muted)] leading-relaxed">{attachmentResult.summary}</p>
              <p className="text-[var(--text-main)] font-medium">
                關係護欄：{attachmentResult.relationshipGuardrail}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Append-Only Milestone Log + Softmax System Weights */}
      <section id="lab-mod-cosinor" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 antique-frame rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              03 · APPEND-ONLY MILESTONE LOG
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
              <History className="w-4 h-4 text-[var(--accent-brand)]" />
              人生里程碑共振日誌
            </h2>
          </div>

          <form onSubmit={handleAddEvent} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <input
              type="number"
              min={1950}
              max={2035}
              value={draftYear}
              onChange={(e) => setDraftYear(Number(e.target.value))}
              aria-label="事件年份"
              className="sm:col-span-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs text-[var(--text-main)]"
            />
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder="例如：轉換跑道、創業啟動、重大合作..."
              className="sm:col-span-9 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs text-[var(--text-main)]"
            />
            <select
              value={draftDomain}
              onChange={(e) => setDraftDomain(e.target.value as MilestoneResonanceEvent["domain"])}
              aria-label="事件領域"
              className="sm:col-span-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs text-[var(--text-main)]"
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
              className="sm:col-span-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs text-[var(--text-main)]"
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
              className="sm:col-span-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-2 py-2 text-xs text-[var(--text-main)]"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  強度 {n}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-lg bg-[var(--accent-brand)] px-3 py-2 text-xs font-semibold text-white hover:opacity-90"
            >
              <Plus className="w-3.5 h-3.5" />
              記錄
            </button>
          </form>

          {events.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] px-4 py-5 text-center text-xs text-[var(--text-muted)]">
              尚未記錄人生里程碑；新增 1–3 筆關鍵年份事件後，貝氏活盤將自動納入縱貫校準。
            </div>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-mono font-bold text-[var(--accent-brand)] mr-2">{ev.year}</span>
                    <span className="font-medium text-[var(--text-main)]">{ev.title}</span>
                    <span className="ml-2 text-[11px] text-[var(--text-muted)]">
                      {DOMAIN_LABELS[ev.domain]} · {ev.valence > 0 ? `+${ev.valence}` : ev.valence}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEvents((prev) => prev.filter((x) => x.id !== ev.id))}
                    aria-label={`刪除 ${ev.title}`}
                    className="text-[var(--text-muted)] hover:text-red-500 p-1"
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
            <h2 className="text-lg font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[var(--accent-brand)]" />
              個人化十脈共振權重
            </h2>
          </div>

          <div className="space-y-2.5">
            {living.systemWeights.map((sw, idx) => (
              <div
                key={sw.system}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3.5 py-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex w-5 h-5 items-center justify-center rounded-full text-[10px] font-bold ${
                        idx < 2
                          ? "bg-[var(--accent-brand)] text-white"
                          : "bg-[var(--bg-card)] text-[var(--text-muted)]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-[var(--text-main)]">{sw.name}</span>
                    <span className="text-[11px] text-[var(--text-muted)]">{sw.tag}</span>
                  </div>
                  <span className="font-mono text-[var(--accent-brand)] font-semibold">
                    {(sw.adaptedWeight * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 rounded-full bg-[var(--border-strong)]/30 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent-brand)]"
                      style={{ width: `${Math.min(100, sw.resonancePct)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[var(--text-muted)] shrink-0">
                    共振 {sw.resonancePct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Cosinor Chronobiology Rhythm + Formal SCM Counterfactual & Refutation Sandbox */}
      <section id="lab-mod-scm" className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              05 · COSINOR RHYTHM & SCM CAUSAL SANDBOX
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-brand)]" />
              Cosinor 生理節律 × 結構因果反事實沙盤（DoWhy 反駁檢驗）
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
                    : "border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)]"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cosinor Rhythm Fitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
                時間生物學 Cosinor 7 日精力節律打卡
              </span>
              {energyCheckins.length < 3 && (
                <button
                  type="button"
                  onClick={handleLoadSampleCosinor}
                  className="text-[11px] text-[var(--accent-brand)] hover:underline"
                >
                  載入 5 日示範波形
                </button>
              )}
            </div>
            <form onSubmit={handleAddCheckin} className="flex flex-wrap items-center gap-2">
              <select
                value={checkinDay}
                onChange={(e) => setCheckinDay(Number(e.target.value))}
                aria-label="週期第幾天"
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs text-[var(--text-main)]"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                  <option key={d} value={d}>
                    週期 Day {d}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min={10}
                max={100}
                value={checkinVal}
                onChange={(e) => setCheckinVal(Number(e.target.value))}
                aria-label="精力分數"
                className="w-20 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs text-[var(--text-main)] font-mono"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-brand)] px-3 py-1.5 text-xs font-semibold text-white"
              >
                <Plus className="w-3.5 h-3.5" />
                打卡
              </button>
              {energyCheckins.length > 0 && (
                <button
                  type="button"
                  onClick={() => setEnergyCheckins([])}
                  className="text-[11px] text-[var(--text-muted)] hover:text-red-500 ml-auto"
                >
                  清空 ({energyCheckins.length})
                </button>
              )}
            </form>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{cosinor.summary}</p>
            {cosinor.status !== "fitted" && (
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                  <span>單點微觀精力估計</span>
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
              </div>
            )}
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center">
            <CosinorWaveSvg cosinor={cosinor} checkins={energyCheckins} />
          </div>
        </div>

        {/* SCM DAG & Explicit Assumptions (DoWhy Discipline) */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="font-mono text-[11px] text-[var(--accent-brand)] bg-[var(--accent-brand)]/10 rounded-lg px-3 py-1.5">
            SCM DAG：{scmReport.dagEquation}
          </div>
          <div className="font-semibold text-[var(--text-main)]">因果推論前提假設（先揭露假設，再看推估）：</div>
          <ul className="list-disc pl-5 space-y-1 text-[var(--text-muted)]">
            {scmReport.assumptions.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </div>

        {/* SCM KPI Cards: Posture, ATE Uplift, Refutation Sensitivity */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
            <div className="text-[11px] text-[var(--text-muted)]">雙軌共振定調</div>
            <div className="text-xl font-serif font-bold text-[var(--accent-brand)] mt-1">
              {scmReport.posture}
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              共振指數 {scmReport.resonanceIndex}（宏觀 {scmReport.macroScore} × 微觀 {scmReport.microEnergy}）
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
            <div className="text-[11px] text-[var(--text-muted)]">干預效應 ATE（啟用 CBT 護欄）</div>
            <div className="text-xl font-mono font-bold text-[var(--accent-brand)] mt-1">
              +{scmReport.ateWithGuardrail} pts
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              衝動期望 {scmReport.expectedOutcomeImpulse} → 護欄期望{" "}
              <strong className="text-[var(--text-main)]">{scmReport.expectedOutcomeGuarded}</strong>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
            <div className="text-[11px] text-[var(--text-muted)] flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              未觀測干擾翻轉門檻 δ_U*
            </div>
            <div className="text-xl font-mono font-bold text-[var(--accent-gold)] mt-1">
              {scmReport.unobservedConfounderFlipThreshold} pts
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{scmReport.refutationVerdict}</div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            反駁敏感度與盲點護欄（{scmReport.scenarioTitle} · 盲點風險 {scmReport.blindSpotRiskPct}%）
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">{scmReport.refutationSummary}</p>
          <p className="text-[var(--text-main)] leading-relaxed">{scmReport.primaryBlindSpot}</p>
          <div className="rounded-lg bg-[var(--accent-brand)]/10 border border-[var(--accent-brand)]/25 px-3 py-2 text-[var(--text-main)]">
            {scmReport.cbtReframePrompt}
          </div>
          <ul className="space-y-1 text-[var(--text-muted)] list-disc pl-5 pt-1">
            {scmReport.guardrails.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 5: NS-CM v8.0 Conformal Prediction, Online Changepoint, Contextual Bandit & 6D Keystone Network */}
      <NsCmV8IntelligenceCard analysis={analysis} living={living} />

      {/* Section 6: NS-CM v9.0 N=1 Temporal Causal Discovery, BSTS CausalImpact, CATE Uplift & Robust Pareto */}
      <NsCmV9FrontierCard analysis={analysis} living={living} />

          <LabPillarFooterNav currentTab="radar" onSelectTab={handleSelectTab} />
        </div>
      )}

      <LivingChartMobileBottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}
