"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  Brain,
  CheckCircle2,
  Compass,
  GitBranch,
  HeartHandshake,
  History,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
} from "lucide-react";
import { LivingChart3DObservatoryHero } from "@/components/panels/living-chart/LivingChart3DObservatoryHero";
import { Radar3DHologramCanvas, QuantumWave3DCanvas } from "@/components/panels/living-chart/LivingChart3DPrimitives";
import { PureWhite3DForecastStage } from "@/components/panels/living-chart/PureWhite3DForecastStage";
import { LivingImmersiveJourney } from "@/components/panels/living-chart/LivingImmersiveJourney";
import { InteractiveCosmicField } from "@/components/common/InteractiveCosmicField";
import { LivingChartPsychSuiteCard } from "@/components/panels/living-chart/LivingChartPsychSuiteCard";
import { LivingChartRitualBar } from "@/components/panels/living-chart/LivingChartRitualBar";
import {
  LIVING_ONBOARDING_STORAGE_KEY,
  LivingChartOnboardingGuide,
} from "@/components/panels/living-chart/LivingChartOnboardingGuide";
import {
  LivingChartPsychModal,
  PSYCH_MODAL_SNOOZE_SESSION_KEY,
} from "@/components/panels/living-chart/LivingChartPsychModal";
import { buildLivingChartVernacularBrief } from "@/lib/engines/living-chart/livingChartVernacularEngine";
import {
  PSYCH_SUITE_STORAGE_KEY,
  evaluatePsychometricSuite,
  type PsychSuiteAnswers,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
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
import { MetaphysicalLivingCoreCard } from "@/components/panels/MetaphysicalLivingCoreCard";
import {
  exportLivingChartBackupFromBrowser,
  restoreLivingChartBackupToBrowser,
  updateMetaphysicalLivingState,
} from "@/lib/engines/livingChartFacade";
import { getLocalDateKey, type DailyEmaEntry } from "@/lib/engines/dailyEmaPulseEngine";
import {
  LabPillarFooterNav,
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


export function LivingChartLabPanel({ analysis }: LivingChartLabPanelProps) {
  const prior = useMemo(() => extractTenSystemPriorVector(analysis), [analysis]);

  const storageKey = useMemo(() => {
    const b = analysis.bazi;
    const sig = `${b.dayMaster?.gan || "x"}-${(b.pillars || []).map((p) => `${p.gan}${p.zhi}`).join("-")}`;
    return `genshu_living_chart_${LIVING_CHART_INSTRUMENT_VERSION}_${sig}`;
  }, [analysis.bazi]);

  const [activeTab, setActiveTab] = useState<UnifiedLabTab>("radar");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showPsychModal, setShowPsychModal] = useState(false);
  const [heroPulseSignal, setHeroPulseSignal] = useState(0);
  const [pulseSubTab, setPulseSubTab] = useState<"daily" | "solar" | "ledger" | "all">("daily");
  const [checkupSubTab, setCheckupSubTab] = useState<"psych" | "structure" | "wellbeing" | "all">("psych");
  const [radarSubView, setRadarSubView] = useState<"forecast" | "overview" | "decisions" | "rhythm">("forecast");
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const backupInputRef = useRef<HTMLInputElement | null>(null);

  const handleExportBackup = () => {
    try {
      const payload = exportLivingChartBackupFromBrowser();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `genshu-living-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setBackupNotice(`已匯出 ${payload.keyCount} 組活盤實證紀錄（校驗碼 ${payload.checksum}）。`);
    } catch {
      setBackupNotice("匯出備份失敗，請稍後再試。");
    }
  };

  const handleImportBackupFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const res = restoreLivingChartBackupToBrowser(text);
      if (!res.ok) {
        setBackupNotice(res.error || "還原失敗。");
        return;
      }
      setBackupNotice(`已成功還原 ${res.restoredCount} 組活盤紀錄，正在重新載入最新狀態…`);
      window.setTimeout(() => window.location.reload(), 700);
    } catch {
      setBackupNotice("讀取備份檔失敗，請確認檔案格式正確。");
    }
  };
  const [emaEntries, setEmaEntries] = useState<DailyEmaEntry[]>([]);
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
    if (tab === "checkup") {
      if (anchorId === "lab-mod-psych-suite") setCheckupSubTab("psych");
      else if (anchorId === "lab-mod-psych-v4") setCheckupSubTab("wellbeing");
      else setCheckupSubTab("structure");
    }
    if (tab === "pulse") {
      if (anchorId === "lab-mod-solar-pixels") setPulseSubTab("solar");
      else if (anchorId === "lab-mod-forecast-ledger") setPulseSubTab("ledger");
      else setPulseSubTab("daily");
    }
    if (tab === "radar") {
      if (anchorId === "lab-mod-nscm-v8" || anchorId === "lab-mod-nscm-v9") {
        setRadarSubView("decisions");
      } else if (anchorId === "lab-mod-cosinor" || anchorId === "lab-mod-scm") {
        setRadarSubView("rhythm");
      } else if (anchorId === "lab-mod-metaphysical-core" || anchorId === "lab-mod-radar-6d") {
        setRadarSubView("overview");
      } else {
        setRadarSubView("forecast");
      }
    }
    window.setTimeout(() => {
      const el = document.getElementById(anchorId);
      if (el) {
        const headerOffset = window.innerWidth >= 768 ? 148 : 92;
        const targetTop = Math.max(0, window.scrollY + el.getBoundingClientRect().top - headerOffset);
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    }, 80);
  };
  const [catResponses, setCatResponses] = useState<CatResponseRecord[]>([]);
  const [manualPsyScores, setManualPsyScores] = useState<Partial<AxisVector>>({});
  const [psychSuiteAnswers, setPsychSuiteAnswers] = useState<PsychSuiteAnswers>({
    ocean: {},
    jung8: {},
    decision: {},
  });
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
    try {
      const rawPsych = window.localStorage.getItem(PSYCH_SUITE_STORAGE_KEY);
      if (rawPsych) {
        const parsedPsych = JSON.parse(rawPsych) as Partial<PsychSuiteAnswers>;
        setPsychSuiteAnswers({
          ocean: parsedPsych.ocean || {},
          jung8: parsedPsych.jung8 || {},
          decision: parsedPsych.decision || {},
        });
      }
    } catch {
      // Ignore storage read errors
    }
    setHydratedKey(storageKey);
  }, [storageKey]);

  useEffect(() => {
    const syncSensors = () => {
      try {
        const rawEma = window.localStorage.getItem("genshu_daily_ema_entries_v1");
        if (rawEma) {
          const parsed = JSON.parse(rawEma);
          if (Array.isArray(parsed)) setEmaEntries(parsed);
        }
      } catch {
        // Ignore storage read errors
      }
    };
    syncSensors();
    try {
      const dismissed = window.localStorage.getItem(LIVING_ONBOARDING_STORAGE_KEY) === "dismissed";
      const rawEma = window.localStorage.getItem("genshu_daily_ema_entries_v1");
      const rawPsych = window.localStorage.getItem(PSYCH_SUITE_STORAGE_KEY);
      const hasEma = Boolean(rawEma && JSON.parse(rawEma)?.length > 0);
      const parsedPsych = rawPsych ? JSON.parse(rawPsych) : null;
      const hasPsych = Boolean(
        parsedPsych &&
          (Object.keys(parsedPsych.ocean || {}).length > 0 ||
            Object.keys(parsedPsych.jung8 || {}).length > 0 ||
            Object.keys(parsedPsych.decision || {}).length > 0),
      );
      if (!dismissed && !hasEma && !hasPsych) {
        setShowOnboarding(true);
      }
    } catch {
      // Ignore storage read errors
    }
    window.addEventListener("storage", syncSensors);
    window.addEventListener("genshu-sensor-updated", syncSensors);
    return () => {
      window.removeEventListener("storage", syncSensors);
      window.removeEventListener("genshu-sensor-updated", syncSensors);
    };
  }, []);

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

  const handleChangePsychSuite = (next: PsychSuiteAnswers) => {
    setPsychSuiteAnswers(next);
    try {
      window.localStorage.setItem(PSYCH_SUITE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const psychSuiteEval = useMemo(
    () => evaluatePsychometricSuite(psychSuiteAnswers, analysis),
    [psychSuiteAnswers, analysis]
  );

  // Never auto-popup LivingChartPsychModal on entry; users open it intentionally after reading the guide.

  const effectivePsyScores = useMemo<Partial<AxisVector>>(() => {
    const merged: Partial<AxisVector> = { ...manualPsyScores };
    // Layer 1: IRT-EAP Psychometric Suite automatic calibration (zero manual sliders)
    for (const ax of BEHAVIOR_AXES) {
      const suiteVal = psychSuiteEval.irt.calibratedVector[ax.id];
      if (typeof suiteVal === "number") {
        merged[ax.id] = suiteVal;
      }
    }
    // Layer 2: Blend CAT responses if answered
    if (catResponses.length > 0) {
      for (const ax of BEHAVIOR_AXES) {
        if (catSession.axes[ax.id].answeredCount > 0) {
          const catVal = catSession.axes[ax.id].score0to100;
          merged[ax.id] =
            typeof merged[ax.id] === "number"
              ? Math.round((merged[ax.id]! + catVal) / 2)
              : catVal;
        }
      }
    }
    return merged;
  }, [catResponses.length, catSession, manualPsyScores, psychSuiteEval]);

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

  const metaphysicalCore = useMemo(
    () =>
      updateMetaphysicalLivingState(analysis, {
        emaEntries,
        milestoneEvents: events,
      }),
    [analysis, emaEntries, events],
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

  const handleDismissOnboardingPermanently = () => {
    try {
      window.localStorage.setItem(LIVING_ONBOARDING_STORAGE_KEY, "dismissed");
    } catch {
      // Ignore storage quota errors
    }
    setShowOnboarding(false);
  };

  const hasAnyCalibration =
    catResponses.length > 0 ||
    Object.keys(manualPsyScores).length > 0 ||
    events.length > 0 ||
    energyCheckins.length > 0;

  const statusLabel =
    living.calibrationStatus === "living_calibrated"
      ? "已經越來越懂你了"
      : living.calibrationStatus === "psychometric_calibrated"
        ? "正在用你的紀錄校準"
        : "先看命盤，打卡後更準";

  const dsSummary = useMemo(() => computeDempsterShaferFusion(analysis), [analysis]);
  const compassSummary = useMemo(
    () => computeActiveInferenceCompass(analysis, living.posteriorVector),
    [analysis, living.posteriorVector],
  );
  const todayPulseDone = useMemo(() => {
    const today = getLocalDateKey();
    return emaEntries.some((e) => e.dateKey === today);
  }, [emaEntries]);

  const vernacularBrief = useMemo(() => {
    const dims = (Object.keys(living.posteriorVector) as Array<keyof typeof living.posteriorVector>).map((k) => ({
      label: ({ agency: "行動推進", ambition: "事業推進", wealth: "財富資源", relation: "關係共鳴", cognition: "理性洞見", vitality: "身心修復", resilience: "抗壓韌性", creativity: "創意破局", stability: "穩健秩序" } as Record<string, string>)[String(k)] || String(k),
      score: living.posteriorVector[k],
    }));
    dims.sort((a, b) => b.score - a.score);
    const activeRitualTab =
      activeTab === "radar" || activeTab === "pulse" || activeTab === "checkup" || activeTab === "explore"
        ? activeTab
        : "radar";
    return buildLivingChartVernacularBrief({
      checkinCount: emaEntries.length,
      psychAnsweredCount: psychSuiteEval.irt.answeredTotal,
      psychTotalCount: psychSuiteEval.irt.totalQuestions,
      precisionGainPct: psychSuiteEval.irt.precisionGainPct,
      synthesisHeadline: psychSuiteEval.synthesisHeadline,
      topDimensionLabel: dims[0]?.label || "核心推進",
      topDimensionScore: dims[0]?.score ?? 65,
      yongShenModeLabel: metaphysicalCore.activeYongShen?.label || "調衡護盤",
      activeTab: activeRitualTab,
      diversitySeed: `${storageKey}|${getLocalDateKey()}|${activeRitualTab}`,
    });
  }, [
    activeTab,
    emaEntries.length,
    living.posteriorVector,
    metaphysicalCore.activeYongShen?.label,
    prior.axes,
    psychSuiteEval.irt.answeredTotal,
    psychSuiteEval.irt.precisionGainPct,
    psychSuiteEval.irt.totalQuestions,
    psychSuiteEval.synthesisHeadline,
  ]);

  return (
    <div className="living-lab-stage relative space-y-4 pb-[calc(9.5rem+env(safe-area-inset-bottom))] md:pb-8 overflow-x-clip">
      <InteractiveCosmicField palette="auto" density={28} className="pointer-events-none fixed inset-0 w-full h-full opacity-40 z-0" />
      <input
        ref={backupInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportBackupFile}
        className="hidden"
      />

      <LivingChart3DObservatoryHero
        activeTab={activeTab}
        priorVector={prior.vector}
        posteriorVector={living.posteriorVector}
        confidencePct={living.overallConfidencePct}
        consensusScore={prior.consensusScore}
        precisionGainPct={psychSuiteEval.irt.precisionGainPct}
        answeredPsychCount={psychSuiteEval.irt.answeredTotal}
        totalPsychCount={psychSuiteEval.irt.totalQuestions}
        checkinCount={emaEntries.length}
        todayPulseDone={todayPulseDone}
        archetypeHeadline={hasAnyCalibration ? psychSuiteEval.synthesisHeadline : "你的活盤，從今天開始跟你一起成長"}
        protagonistBadge={`${analysis.bazi.dayMaster?.gan || ""}${analysis.bazi.dayMaster?.element || ""}日主 · ${analysis.natalChart?.sunSign || analysis.western?.sunSign || ""} · ${analysis.humanDesign?.type || ""}`}
        statusLabel={statusLabel}
        pulseSignal={heroPulseSignal}
        onSelectTab={handleSelectTab}
        onJumpToPsychSuite={() => handleJumpToModule("checkup", "lab-mod-psych-suite")}
        onJumpToPulse={() => handleSelectTab("pulse")}
        onOpenOnboarding={() => setShowOnboarding((v) => !v)}
      />

      <div ref={workspaceTopRef} className="scroll-mt-24" />

      <LivingChartWorkspaceNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onJumpToModule={handleJumpToModule}
        psychAnsweredCount={psychSuiteEval.irt.answeredTotal}
        showOnboarding={showOnboarding}
        onToggleOnboarding={() => setShowOnboarding((v) => !v)}
        hasAnyCalibration={hasAnyCalibration}
        backupNotice={backupNotice}
        onExportBackup={handleExportBackup}
        onTriggerImportBackup={() => backupInputRef.current?.click()}
        onResetAll={handleResetAll}
        metrics={{
          confidencePct: living.overallConfidencePct,
          consensusScore: prior.consensusScore,
          epistemicPct: compassSummary.epistemicPct,
          pragmaticPct: compassSummary.pragmaticPct,
          conflictLabel: dsSummary.conflictMassK > 0.35 ? "高張力分歧期" : "跨脈訊號穩定",
        }}
      />

      {showOnboarding && (
        <LivingChartOnboardingGuide
          checkinCount={emaEntries.length}
          psychAnsweredCount={psychSuiteEval.irt.answeredTotal}
          psychTotalCount={psychSuiteEval.irt.totalQuestions}
          precisionPct={Math.min(99, living.overallConfidencePct + psychSuiteEval.irt.precisionGainPct)}
          maturityBadge={vernacularBrief.maturityBadge}
          onJumpToTab={(tab) => handleSelectTab(tab)}
          onJumpToPsychSuite={() => handleJumpToModule("checkup", "lab-mod-psych-suite")}
          onClose={() => setShowOnboarding(false)}
          onDismissPermanently={handleDismissOnboardingPermanently}
        />
      )}

      {(activeTab === "radar" || activeTab === "pulse" || activeTab === "checkup" || activeTab === "explore") && (
        <LivingChartRitualBar
          activeTab={activeTab}
          brief={vernacularBrief}
          psychAnsweredCount={psychSuiteEval.irt.answeredTotal}
          psychTotalCount={psychSuiteEval.irt.totalQuestions}
          checkinCount={emaEntries.length}
          onSelectTab={(tab) => handleSelectTab(tab)}
        />
      )}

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
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="space-y-0.5">
              <div className="font-mono text-[11.5px] font-bold text-[var(--accent-brand)]">
                02 · 每日驗證與對帳
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)]">
                每天 15 秒記錄真實體感，即時累積 28 天節氣能量牆與月度預測誤差對帳。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl segmented-track">
              {[
                { id: "daily" as const, label: todayPulseDone ? "今日打卡（已完成）" : "今日 15 秒打卡" },
                { id: "solar" as const, label: "28 天節氣牆" },
                { id: "ledger" as const, label: "月度預測對帳" },
                { id: "all" as const, label: "全部檢視" },
              ].map((t) => {
                const active = pulseSubTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setPulseSubTab(t.id)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "btn-imperial"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {(pulseSubTab === "daily" || pulseSubTab === "all") && (
            <div id="lab-mod-daily-ema" className="scroll-mt-24">
              <DailyPulsePwaWidget />
            </div>
          )}
          {(pulseSubTab === "solar" || pulseSubTab === "all") && (
            <div id="lab-mod-solar-pixels" className="scroll-mt-24">
              <SolarTermPixelAndInertiaCard />
            </div>
          )}
          {(pulseSubTab === "ledger" || pulseSubTab === "all") && (
            <div id="lab-mod-forecast-ledger" className="scroll-mt-24">
              <ForecastAuditLedgerCard
                analysis={analysis}
                livingVector={living.posteriorVector}
              />
            </div>
          )}
          <LabPillarFooterNav currentTab="pulse" onSelectTab={handleSelectTab} />
        </div>
      )}

      {activeTab === "checkup" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="space-y-0.5">
              <div className="font-mono text-[11.5px] font-bold text-[var(--accent-brand)]">
                03 · 準度校準與結構診斷
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)]">
                透過情境問答與本命檢核，讓活盤更貼近你的真實狀態。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl segmented-track">
              {[
                { id: "psych" as const, label: `心理選擇題 (${psychSuiteEval.irt.answeredTotal}/${psychSuiteEval.irt.totalQuestions})` },
                { id: "structure" as const, label: "生時 × 五行紫微" },
                { id: "wellbeing" as const, label: "30 秒狀態快篩" },
                { id: "all" as const, label: "全部檢視" },
              ].map((t) => {
                const active = checkupSubTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCheckupSubTab(t.id)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "btn-imperial"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {(checkupSubTab === "psych" || checkupSubTab === "all") && (
            <LivingChartPsychSuiteCard
              analysis={analysis}
              answers={psychSuiteAnswers}
              onChangeAnswers={(next) => {
                handleChangePsychSuite(next);
                setHeroPulseSignal((n) => n + 1);
              }}
              evaluation={psychSuiteEval}
              priorVector={prior.vector}
              posteriorVector={living.posteriorVector}
              onOpenImmersiveModal={() => setShowPsychModal(true)}
              onPulseAstrolabe={() => setHeroPulseSignal((n) => n + 1)}
              onGoForecast={() => {
                setRadarSubView("forecast");
                handleSelectTab("radar");
              }}
              onGoExplore={() => handleSelectTab("explore")}
            />
          )}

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
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="space-y-0.5">
              <div className="font-mono text-[11.5px] font-bold text-[var(--accent-brand)]">
                01 · 未來預測與活盤核心
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)]">
                單鍵切換 30 天 3D 預測曲線、命理本體活盤與 6D 雷達、風險護欄或決策沙盤。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl segmented-track">
              {[
                { id: "forecast" as const, label: "30 天 3D 預測" },
                { id: "overview" as const, label: "命理活盤與 6D 稜柱" },
                { id: "decisions" as const, label: "安全誤差與因果" },
                { id: "rhythm" as const, label: "七日節律與沙盤" },
              ].map((viewOpt) => {
                const active = radarSubView === viewOpt.id;
                return (
                  <button
                    key={viewOpt.id}
                    type="button"
                    onClick={() => setRadarSubView(viewOpt.id)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "btn-imperial"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                    }`}
                  >
                    {viewOpt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {radarSubView === "forecast" && (
            <div className="space-y-4">
            <LivingImmersiveJourney
              analysis={analysis}
              living={living}
              cosinor={cosinor}
              todayPulseDone={todayPulseDone}
              checkinCount={emaEntries.length}
              psychAnsweredCount={psychSuiteEval.irt.answeredTotal}
              psychTotalCount={psychSuiteEval.irt.totalQuestions}
              psychAnswers={psychSuiteAnswers}
              psychEval={psychSuiteEval}
              onChangePsychAnswers={(next) => {
                handleChangePsychSuite(next);
                setHeroPulseSignal((n) => n + 1);
              }}
              onLightStar={() => handleSelectTab("pulse")}
              onChat={() => handleJumpToModule("checkup", "lab-mod-psych-suite")}
            />
            <PureWhite3DForecastStage
              analysis={analysis}
              living={living}
              cosinor={cosinor}
              onCalibrated={() => setHeroPulseSignal((n) => n + 1)}
              onNextStep={() => handleSelectTab("pulse")}
            />
            </div>
          )}

          {radarSubView === "overview" && (
            <div className="space-y-6">
              <MetaphysicalLivingCoreCard core={metaphysicalCore} />
              <div className="space-y-6">
      {/* Section 1: 6D Unified Vector & Dual Radar */}
      <section id="lab-mod-radar-6d" className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11.5px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              01 · 六大特質雷達對比
            </p>
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] mt-0.5">
              先天命盤起點 vs. 校準後現在的你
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
            <Radar3DHologramCanvas
              prior={living.priorVector}
              posterior={living.posteriorVector}
              selectedAxis={selectedAxis}
              onSelectAxis={setSelectedAxis}
            />
            <div className="flex items-center justify-center gap-5 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-0.5 border-t-2 border-dashed border-[var(--accent-gold)]" />
                天生性格底色
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-0.5 bg-[var(--accent-brand)]" />
                此刻的你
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
                  <div className="text-[11.5px] text-[var(--text-muted)]">
                    {activeAxisMeta.oceanLink} · 古典對應：{activeAxisMeta.classicalAnchor}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[var(--text-muted)]">
                    命盤底圖 {activePostAxis.priorMean} → 此刻狀態{" "}
                    <strong className="text-[var(--accent-brand)] text-sm">
                      {activePostAxis.posteriorMean}
                    </strong>
                  </div>
                  <div className="text-[11.5px] text-[var(--accent-gold)]">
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
                      <div className="flex items-center justify-between text-[11.5px]">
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
            <p className="text-[11.5px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              02 · 精選特質測評與關係安全感
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
              <Brain className="w-4 h-4 text-[var(--accent-brand)]" />
              精選特質互動校準
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleJumpToModule("checkup", "lab-mod-psych-suite")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] px-3 py-1 text-xs font-semibold text-[var(--accent-brand)] hover:border-[var(--accent-brand)] transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>前往三合一心理測驗 ({psychSuiteEval.irt.answeredTotal}/{psychSuiteEval.irt.totalQuestions})</span>
          </button>
        </div>

        {true ? (
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-[var(--text-muted)]">
                作答進度 <strong className="text-[var(--text-main)]">{catSession.totalAnswered} / {catSession.maxItems}</strong> 題 · 推估精準度誤差 <strong className="text-[var(--accent-brand)]">{catSession.meanSe}</strong>
              </span>
              {catResponses.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCatResponses([])}
                  className="text-[11.5px] text-[var(--text-muted)] hover:text-[var(--accent-brand)] underline"
                >
                  重新開始測評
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
                    特質校準已完成（共 {catSession.totalAnswered} 題）
                  </div>
                  <p className="text-[var(--text-muted)] leading-relaxed">
                    已依你的回覆更新上方個人狀態圖。
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                  <span className="rounded-full bg-[var(--accent-brand)]/15 text-[var(--accent-brand)] px-2.5 py-0.5 font-semibold">
                    鎖定維度：{BEHAVIOR_AXES.find((a) => a.id === catSession.nextItem!.axis)?.label}
                  </span>
                  <span className="rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-muted)] px-2.5 py-0.5 font-mono">
                    高鑑別度精選題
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
                      <div className="text-[11.5px] text-[var(--text-muted)] mt-0.5">{opt.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}

        {/* ECR-R 6-Item Attachment Mini-Battery */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[var(--text-main)] flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-[var(--accent-gold)]" />
              親密關係安全感快篩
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
                      className={`flex-1 rounded-md py-1 text-[11.5px] font-mono border transition-colors ${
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

      </div>
      </div>
      )}

      {radarSubView === "rhythm" && (
      <div className="space-y-6">
      {/* Section 3: Append-Only Milestone Log + Softmax System Weights */}
      <section id="lab-mod-cosinor" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 antique-frame rounded-2xl p-5 sm:p-6 space-y-4">
          <div>
            <p className="text-[11.5px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              03 · 人生重大里程碑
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
              還沒有記下里程碑。畢業、搬家、結婚、轉職，那些日子寫下來，流年對照更有感覺。
            </div>
          ) : (
            <div className="space-y-2 lg:max-h-56 lg:overflow-y-auto lg:pr-1">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-mono font-bold text-[var(--accent-brand)] mr-2">{ev.year}</span>
                    <span className="font-medium text-[var(--text-main)]">{ev.title}</span>
                    <span className="ml-2 text-[11.5px] text-[var(--text-muted)]">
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
            <p className="text-[11.5px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              04 · 個人化十脈參考權重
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
                      className={`inline-flex w-5 h-5 items-center justify-center rounded-full text-[11.5px] font-bold ${
                        idx < 2
                          ? "bg-[var(--accent-brand)] text-white"
                          : "bg-[var(--bg-card)] text-[var(--text-muted)]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-[var(--text-main)]">{sw.name}</span>
                    <span className="text-[11.5px] text-[var(--text-muted)]">{sw.tag}</span>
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
                  <span className="text-[11.5px] text-[var(--text-muted)] shrink-0">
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
            <p className="text-[11.5px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
              05 · 七日精力曲線與決定前模擬
            </p>
            <h2 className="text-lg font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-brand)]" />
              七日精力節律 × 重大決定前風險模擬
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
                七日精力起伏打卡
              </span>
              {energyCheckins.length < 3 && (
                <button
                  type="button"
                  onClick={handleLoadSampleCosinor}
                  className="text-[11.5px] text-[var(--accent-brand)] hover:underline"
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
                  className="text-[11.5px] text-[var(--text-muted)] hover:text-red-500 ml-auto"
                >
                  清空 ({energyCheckins.length})
                </button>
              )}
            </form>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">{cosinor.summary}</p>
            {cosinor.status !== "fitted" && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11.5px] text-[var(--text-muted)]">
                  <span>快速選擇當下精力狀態（免滑桿）</span>
                  <span className="font-mono font-bold text-[var(--accent-brand)]">{microEnergy} / 100</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {[
                    { val: 25, label: "低谷" },
                    { val: 45, label: "微疲" },
                    { val: 65, label: "平穩" },
                    { val: 82, label: "順流" },
                    { val: 95, label: "巔峰" },
                  ].map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setMicroEnergy(opt.val)}
                      className={`rounded-lg border py-1.5 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                        Math.abs(microEnergy - opt.val) <= 8
                          ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center">
            <QuantumWave3DCanvas cosinor={cosinor} checkins={energyCheckins} />
          </div>
        </div>



        {/* SCM KPI Cards: Posture, ATE Uplift, Refutation Sensitivity */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
            <div className="text-[11.5px] text-[var(--text-muted)]">當下行動節奏</div>
            <div className="text-xl font-serif font-bold text-[var(--accent-brand)] mt-1">
              {scmReport.posture}
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              共振指數 {scmReport.resonanceIndex}（宏觀 {scmReport.macroScore} × 微觀 {scmReport.microEnergy}）
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
            <div className="text-[11.5px] text-[var(--text-muted)]">設好界線後的順流幅度</div>
            <div className="text-xl font-mono font-bold text-[var(--accent-brand)] mt-1">
              +{scmReport.ateWithGuardrail} 分
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">
              衝動期望 {scmReport.expectedOutcomeImpulse} → 護欄期望{" "}
              <strong className="text-[var(--text-main)]">{scmReport.expectedOutcomeGuarded}</strong>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4">
            <div className="text-[11.5px] text-[var(--text-muted)] flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              變數翻轉警戒線
            </div>
            <div className="text-xl font-mono font-bold text-[var(--accent-gold)] mt-1">
              {scmReport.unobservedConfounderFlipThreshold} 分
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">{scmReport.refutationVerdict}</div>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            盲點提醒與保護護欄（{scmReport.scenarioTitle} · 盲點風險 {scmReport.blindSpotRiskPct}%）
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

      </div>
      )}

      {radarSubView === "decisions" && (
      <div className="space-y-6">
      {/* Section 5: Decision Intelligence */}
      <NsCmV8IntelligenceCard analysis={analysis} living={living} />

      {/* Section 6: NS-CM v9.0 N=1 Temporal Causal Discovery, BSTS CausalImpact, CATE Uplift & Robust Pareto */}
      <NsCmV9FrontierCard analysis={analysis} living={living} />

      </div>
      )}

          <LabPillarFooterNav currentTab="radar" onSelectTab={handleSelectTab} />
        </div>
      )}

      <LivingChartPsychModal
        open={showPsychModal}
        answers={psychSuiteAnswers}
        evaluation={psychSuiteEval}
        priorVector={prior.vector}
        posteriorVector={living.posteriorVector}
        onChangeAnswers={(next) => {
          handleChangePsychSuite(next);
          setHeroPulseSignal((n) => n + 1);
        }}
        onClose={() => setShowPsychModal(false)}
        onSnoozeSession={() => {
          try {
            window.sessionStorage.setItem(PSYCH_MODAL_SNOOZE_SESSION_KEY, "1");
          } catch {
            // Ignore storage errors
          }
          setShowPsychModal(false);
        }}
        onOpenFullSuite={() => handleJumpToModule("checkup", "lab-mod-psych-suite")}
        onGoForecast={() => {
          setRadarSubView("forecast");
          handleSelectTab("radar");
        }}
        onGoExplore={() => handleSelectTab("explore")}
        onPulseAstrolabe={() => setHeroPulseSignal((n) => n + 1)}
      />

      <LivingChartMobileBottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
    </div>
  );
}
