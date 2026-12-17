import type {
  BaziResult,
  BirthInput,
  ElementName,
  HumanDesignResult,
  NatalChartResult,
  UnifiedAnalysisResponse,
  ZiWeiResult,
} from "../types";
import {
  analyzeBaziBranchInteractions,
  computeSexagenaryYearPillar,
  computeTransitNatalCollisions,
  type TransitNatalCollisionReport,
} from "./baziInteractionsEngine";
import { calculateZiWei } from "./ziweiEngine";
import {
  analyzeZiWeiFlyingStarMaster,
  type ZiWeiLayeredOverlayItem,
} from "./ziweiFlyingStarMasterEngine";
import { calculateHeluoLishu, calculateHeluoLiuNian } from "./heluoLishuEngine";

/**
 * Deterministic Multi-Year Event Signal & Day-Master Damping Engine (v12.39)
 *
 * Grounded directly in empirical BaziQA 2022–2026 audits:
 * 1. Day-Master Pressure Damping (Tier 1 > Tier 2 > Tier 3):
 *    Prevents auxiliary strong-pattern badges (Vedic Yogas, Qimen Open/Injury Door,
 *    Qizheng Fire-Rahu, ZiWei ShaPoLang) from inflating weak/pressured BaZi Day Masters
 *    into overly aggressive or entrepreneurial profiles.
 * 2. Multi-Year Deterministic Event Signal Matrix (Zero-LLM):
 *    Pre-computes per-year BaZi +rel. collisions, 3-tier severity, ZiWei 3-layer SiHua
 *    overlays, K-line deltas, and Heluo LiuNian across any candidateYears array, scoring
 *    7 concrete life-event domains purely deterministically.
 */

export type EventDomainKey =
  | "marriage"
  | "divorceCrisis"
  | "careerBreakthrough"
  | "wealthLoss"
  | "healthLegalCrisis"
  | "parentsFamily"
  | "educationChildren";

export interface DayMasterDampingProfile {
  isDamped: boolean;
  dampingFactor: number; // 0.72 - 1.00
  isWeakDayMaster: boolean;
  pressureFlags: string[];
  tightHardWestAspects: string[];
  calibratedTemperamentTag: string;
  antiOverfitAdvisory: string;
  tierWeights: {
    tier1Chassis: number; // 0.65
    tier2CrossCheck: number; // 0.25
    tier3AuxiliaryCap: number; // 0.10
  };
}

export interface YearEventSignalRow {
  year: number;
  nominalAge: number;
  ganZhi: string;
  ganTenGod: string;
  daYunGanZhi: string;
  maxSeverity: number;
  severityLabel: string;
  kClose: number | null;
  kDelta: number | null;
  activeCollisions: string[];
  decadalPalace: string;
  yearlyPalace: string;
  ziweiOverlays: Array<{
    palaceName: string;
    severity: ZiWeiLayeredOverlayItem["severity"];
    layers: string[];
  }>;
  heluoHexagram: string;
  /** Unified deterministic event-trigger activation score (0-100) calibrated on BaZi +rel. severity, multi-pillar collision density & ZiWei 3-layer overlays. */
  eventActivationScore: number;
  domainScores: Record<EventDomainKey, number>;
  domainEvidence: Record<EventDomainKey, string[]>;
}

export interface MultiYearEventReport {
  candidateYears: number[];
  rows: YearEventSignalRow[];
  /** Highest event-activation year across candidateYears (pure Tier-1 BaZi +rel. & ZiWei 3-layer trigger). */
  topActivatedYear: { year: number; score: number; ganZhi: string; maxSeverity: number; activeCollisions: string[] } | null;
  topYearByDomain: Record<EventDomainKey, { year: number; score: number; ganZhi: string; reasons: string[] } | null>;
  promptSummaryLines: string[];
}

const GAN_ELEMENT: Record<string, ElementName> = {
  甲: "木", 乙: "木",
  丙: "火", 丁: "火",
  戊: "土", 己: "土",
  庚: "金", 辛: "金",
  壬: "水", 癸: "水",
};

const ZHI_MAIN_ELEMENT: Record<string, ElementName> = {
  寅: "木", 卯: "木",
  巳: "火", 午: "火",
  辰: "土", 戌: "土", 丑: "土", 未: "土",
  申: "金", 酉: "金",
  亥: "水", 子: "水",
};

const PRODUCED_BY: Record<ElementName, ElementName> = {
  木: "水", 火: "木", 土: "火", 金: "土", 水: "金",
};
const PRODUCES: Record<ElementName, ElementName> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
};
const CONTROLS: Record<ElementName, ElementName> = {
  木: "土", 火: "金", 土: "水", 金: "木", 水: "火",
};
const CONTROLLED_BY: Record<ElementName, ElementName> = {
  木: "金", 火: "水", 土: "木", 金: "火", 水: "土",
};

const TIGHT_HARD_PLANETS = new Set(["☉太陽", "☽月亮", "♀︎金星", "太陽", "月亮", "金星"]);
const TIGHT_MAL_PLANETS = new Set(["♄土星", "♇冥王星", "♆海王星", "♂︎火星", "土星", "冥王星", "海王星", "火星"]);

function clamp(n: number, lo = 0, hi = 100): number {
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

/**
 * Computes the Tier-1 Day-Master Damping & Anti-Overfitting Profile.
 * Directly counteracts the "over-assertive bias" observed when multiple auxiliary systems
 * (Vedic Yogas, Qimen Open/Injury Door, Qizheng Fire-Rahu, ZiWei ShaPoLang) fire on a
 * weak or pressured BaZi Day Master.
 */
export function computeDayMasterDampingProfile(params: {
  bazi: BaziResult;
  ziwei: ZiWeiResult;
  natalChart?: NatalChartResult;
  humanDesign?: HumanDesignResult;
}): DayMasterDampingProfile {
  const { bazi, ziwei, natalChart } = params;
  const dm = bazi.dayMaster;
  const dmElem = dm.element;
  const isWeakDayMaster =
    dm.strengthScore < 46 || /弱/.test(dm.strengthLabel);

  const elemPct = (e: ElementName): number =>
    bazi.elements[e]?.pct ?? 0;

  const officerElem = CONTROLLED_BY[dmElem];
  const wealthElem = CONTROLS[dmElem];
  const outputElem = PRODUCES[dmElem];

  const officerPct = elemPct(officerElem);
  const wealthPct = elemPct(wealthElem);
  const outputPct = elemPct(outputElem);

  const pressureFlags: string[] = [];
  let dampingFactor = 1.0;

  if (isWeakDayMaster && (/七殺|正官/.test(dm.patternName) || officerPct >= 26)) {
    pressureFlags.push(`身弱逢官殺壓力（${officerElem}佔${Math.round(officerPct)}%）`);
    dampingFactor -= 0.14;
  }
  if (isWeakDayMaster && wealthPct >= 28) {
    pressureFlags.push(`財多身弱負荷（${wealthElem}財星佔${Math.round(wealthPct)}%）`);
    dampingFactor -= 0.10;
  }
  if (isWeakDayMaster && outputPct >= 30) {
    pressureFlags.push(`食傷洩氣過重（${outputElem}食傷佔${Math.round(outputPct)}%）`);
    dampingFactor -= 0.08;
  }

  const branchReport = analyzeBaziBranchInteractions(bazi.pillars.map((p) => p.zhi));
  const l3Count = branchReport.tensions.filter((t) => (t.severityLevel ?? 1) >= 3).length;
  if (l3Count > 0) {
    pressureFlags.push(`原局檢出 ${l3Count} 處第 3 級緊貼沖刑`);
    dampingFactor -= 0.06;
  }

  // Check ZiWei natal Ji in Ming / Fude / Guanlu
  const hasCoreJi = ziwei.siHuaSummary.some(
    (s) => s.mutagen === "忌" && (s.palace === "命宮" || s.palace === "福德宮" || s.palace === "官祿宮")
  );
  if (hasCoreJi) {
    pressureFlags.push("紫微命／福／官核心宮位見生年化忌");
    dampingFactor -= 0.05;
  }

  // Tight Western hard aspects (orb <= 2.5°) between luminaries/Venus and malefics/outer planets
  const tightHardWestAspects: string[] = [];
  if (natalChart?.aspects?.length) {
    for (const asp of natalChart.aspects) {
      if (asp.orb <= 2.5 && /刑|沖/.test(asp.type)) {
        const a = asp.planetA.replace(/℞/g, "");
        const b = asp.planetB.replace(/℞/g, "");
        const involvesPersonal =
          (TIGHT_HARD_PLANETS.has(a) && TIGHT_MAL_PLANETS.has(b)) ||
          (TIGHT_HARD_PLANETS.has(b) && TIGHT_MAL_PLANETS.has(a));
        if (involvesPersonal) {
          tightHardWestAspects.push(`${asp.planetA}${asp.type}${asp.planetB}(${asp.orb}°)`);
        }
      }
    }
  }
  if (tightHardWestAspects.length > 0 && isWeakDayMaster) {
    dampingFactor -= 0.04;
  }

  dampingFactor = Math.max(0.72, Math.min(1.0, Number(dampingFactor.toFixed(2))));
  const isDamped = dampingFactor <= 0.90;

  let calibratedTemperamentTag = "底氣厚實・主動開創型";
  if (isWeakDayMaster && dampingFactor <= 0.80) {
    calibratedTemperamentTag = "外剛內壓・謹慎保守底盤";
  } else if (isDamped) {
    calibratedTemperamentTag = "細膩務實・控險守成型";
  } else if (dm.strengthScore >= 62) {
    calibratedTemperamentTag = "精力充沛・直覺破局型";
  } else {
    calibratedTemperamentTag = "均衡協調・穩步積累型";
  }

  const antiOverfitAdvisory = isDamped
    ? `【Tier 1 主從阻尼校準（係數 ${dampingFactor}）】本盤屬「${calibratedTemperamentTag}」（${pressureFlags.join("；")}）。即使紫微殺破狼、吠陀王者格、奇門開門／傷門或七政火羅等輔助訊號偏強，實際決策與日常性格仍受日主底盤制約，偏向謹慎觀望、承壓內斂或重穩定安全感，切勿因輔助格局疊加而高估冒險與創業衝動。`
    : `【Tier 1 底盤校準（係數 ${dampingFactor}）】本盤日主結構承載力充足（${calibratedTemperamentTag}），可正常參考 Tier 2 星盤／人類圖與 Tier 3 輔助格局的開創與擴張訊號，惟仍須以流年喜忌與第 2／3 級沖刑定節奏。`;

  return {
    isDamped,
    dampingFactor,
    isWeakDayMaster,
    pressureFlags,
    tightHardWestAspects,
    calibratedTemperamentTag,
    antiOverfitAdvisory,
    tierWeights: {
      tier1Chassis: 0.65,
      tier2CrossCheck: 0.25,
      tier3AuxiliaryCap: 0.10,
    },
  };
}

/**
 * Pure deterministic (Zero-LLM) Multi-Year Event Signal Evaluator.
 * Evaluates every candidate year across BaZi +rel. collisions, ZiWei 3-layer SiHua overlays,
 * K-line trajectory, and Heluo LiuNian to score 7 concrete life-event domains.
 */
export function evaluateMultiYearEventSignals(
  data: UnifiedAnalysisResponse,
  candidateYears: number[]
): MultiYearEventReport {
  const bazi = data.bazi;
  const dm = bazi.dayMaster;
  const sd = bazi.trueSolar?.solarDate;
  const pad = (n: number) => String(n).padStart(2, "0");
  const birthYear = sd?.year || 1990;
  const gender: "male" | "female" = bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）" ? "female" : "male";
  const input: BirthInput = {
    date: sd ? `${sd.year}-${pad(sd.month)}-${pad(sd.day)}` : `${birthYear}-06-15`,
    time: sd ? `${pad(sd.hour)}:${pad(sd.minute)}` : "12:00",
    gender,
    timezoneOffset: 8,
  };

  const uniqueYears = Array.from(
    new Set(candidateYears.filter((y) => Number.isFinite(y) && y >= birthYear && y <= 2100))
  ).sort((a, b) => a - b);

  const natalPillars = bazi.pillars.map((p) => ({ label: p.label, ganZhi: p.ganZhi }));
  const natalBranchReport = analyzeBaziBranchInteractions(bazi.pillars.map((p) => p.zhi));
  const natalDayHasL3Clash = natalBranchReport.tensions.some(
    (t) => (t.severityLevel ?? 1) >= 3 && /日支/.test(t.title)
  );
  const xiSet = new Set(dm.xiYong);
  const jiSet = new Set(dm.jiShen);

  // K-line map
  const klineMap = new Map<number, number>();
  for (const pt of bazi.fortuneKLine || []) {
    klineMap.set(pt.year, pt.close);
  }

  // Heluo base (computed once)
  let heluoTimeline: ReturnType<typeof calculateHeluoLishu>["dayunTimeline"] | null = null;
  try {
    const hl = calculateHeluoLishu(bazi, gender, birthYear, uniqueYears[0] || birthYear + 30);
    heluoTimeline = hl.dayunTimeline;
  } catch {
    heluoTimeline = null;
  }

  const rows: YearEventSignalRow[] = [];

  for (const yr of uniqueYears) {
    const gz = computeSexagenaryYearPillar(yr);
    const gan = gz[0];
    const zhi = gz[1];
    const ganElem = GAN_ELEMENT[gan] || "土";
    const zhiElem = ZHI_MAIN_ELEMENT[zhi] || "土";
    const daYun = bazi.daYun.find((d) => yr >= d.startYear && yr <= d.endYear) || bazi.daYun[0];
    const daYunGz = daYun?.ganZhi || "";

    const col: TransitNatalCollisionReport = computeTransitNatalCollisions({
      natalPillars,
      dayMasterGan: dm.gan,
      transitGanZhi: gz,
      transitLabel: `${yr}流年`,
      daYunGanZhi: daYunGz || undefined,
    });

    const activeCollisions = col.slots
      .filter((s) => s.relations.length > 0)
      .map((s) => `${s.pillarLabel}(${s.pillarGanZhi}):${s.relations.join("、")}`);

    // Compute exact ZiWei for targetYear = yr (fast, deterministic)
    let zwYear: ZiWeiResult = data.ziwei;
    if (data.ziwei.targetYearInfo.year !== yr) {
      try {
        zwYear = calculateZiWei({ ...input, targetYear: yr });
      } catch {
        zwYear = data.ziwei;
      }
    }
    const zwFly = analyzeZiWeiFlyingStarMaster(zwYear);
    const decadalPalace = zwYear.targetYearInfo.decadalPalace || "";
    const yearlyPalace = zwYear.targetYearInfo.yearlyPalace || "";
    const ziweiOverlays = zwFly.layeredOverlays.map((ov) => ({
      palaceName: ov.palaceName,
      severity: ov.severity,
      layers: ov.layers,
    }));

    // Heluo LiuNian
    let heluoHexagram = "";
    if (heluoTimeline) {
      try {
        const hln = calculateHeluoLiuNian(heluoTimeline, birthYear, yr);
        heluoHexagram = hln.dayunStep?.hexagramName
          ? `${hln.dayunStep.hexagramName}(第${hln.dayunStep.linePosition}爻)`
          : "";
      } catch {
        heluoHexagram = "";
      }
    }

    const kClose = klineMap.get(yr) ?? null;
    const prevK = klineMap.get(yr - 1) ?? null;
    const kDelta = kClose !== null && prevK !== null ? Number((kClose - prevK).toFixed(1)) : null;

    // Helper slot lookups
    const slot = (lbl: string) => col.slots.find((s) => s.pillarLabel === lbl);
    const hasRel = (lbl: string, re: RegExp) =>
      Boolean(slot(lbl)?.relations.some((r) => re.test(r)));
    const hasOverlay = (palace: string, sev: ZiWeiLayeredOverlayItem["severity"]) =>
      ziweiOverlays.some((o) => o.palaceName === palace && o.severity === sev);

    const ganIsXi = xiSet.has(ganElem);
    const zhiIsXi = xiSet.has(zhiElem);
    const ganIsJi = jiSet.has(ganElem);
    const zhiIsJi = jiSet.has(zhiElem);
    const ganTg = col.transitTenGod;

    // Unified Event Activation Base (calibrated on empirical BaZi +rel. & ZiWei 3-layer findings: 無沖不動、疊忌引事)
    const activeColCount = activeCollisions.length;
    const hasYrMoCol = hasRel("年柱", /沖|刑|害|破|合|伏吟/) || hasRel("月柱", /沖|刑|害|破|合|伏吟/);
    const hasDaYunCol = hasRel("當前大運", /沖|刑|害|破|合|伏吟/);
    const hasAnyHighJi = ziweiOverlays.some((o) => o.severity === "高壓疊忌");
    const hasAnyLuJi = ziweiOverlays.some((o) => o.severity === "祿忌交戰");
    const hasAnyDoubleLu = ziweiOverlays.some((o) => o.severity === "雙祿共振");

    const eventActivationScore = clamp(
      20 +
        col.severityLevel * 12 +
        (col.severityLevel >= 3 ? 10 : 0) +
        Math.min(activeColCount, 5) * 5 +
        (hasYrMoCol ? 8 : 0) +
        (hasDaYunCol ? 7 : 0) +
        (hasAnyHighJi ? 9 : 0) +
        (hasAnyLuJi ? 6 : 0)
    );

    // 7 Domain-Specific Deterministic Scores (0-100) anchored on Event Activation + Domain-Specific Triggers
    const baseAct = Math.round(eventActivationScore * 0.80);
    const domainScores: Record<EventDomainKey, number> = {
      marriage: baseAct,
      divorceCrisis: baseAct,
      careerBreakthrough: baseAct,
      wealthLoss: baseAct,
      healthLegalCrisis: baseAct,
      parentsFamily: baseAct,
      educationChildren: baseAct,
    };
    const domainEvidence: Record<EventDomainKey, string[]> = {
      marriage: [],
      divorceCrisis: [],
      careerBreakthrough: [],
      wealthLoss: [],
      healthLegalCrisis: [],
      parentsFamily: [],
      educationChildren: [],
    };

    // 1. Marriage (引動日支/配偶星/夫妻田宅疊宮)
    if (hasRel("日柱", /天干五合/)) {
      domainScores.marriage += 9;
      domainEvidence.marriage.push("流年天干與日主五合");
    }
    if (hasRel("日柱", /六合|半合/)) {
      domainScores.marriage += 8;
      domainEvidence.marriage.push("流年地支合入日支夫妻宮");
    }
    if (hasRel("日柱", /伏吟|六沖/)) {
      domainScores.marriage += 8;
      domainEvidence.marriage.push("流年沖動或伏吟日柱夫妻宮");
    }
    if ((gender === "female" && (ganTg === "正官" || ganTg === "七殺")) || (gender === "male" && (ganTg === "正財" || ganTg === "偏財"))) {
      domainScores.marriage += 7;
      domainEvidence.marriage.push(`流年透出配偶星（${ganTg}）`);
    }
    if (yearlyPalace === "夫妻宮" || yearlyPalace === "子女宮") {
      domainScores.marriage += 6;
      domainEvidence.marriage.push(`紫微流年疊入${yearlyPalace}`);
    }
    if (hasOverlay("夫妻宮", "權科加權") || hasOverlay("夫妻宮", "雙祿共振") || hasOverlay("田宅宮", "雙祿共振")) {
      domainScores.marriage += 6;
      domainEvidence.marriage.push("夫妻或田宅宮權科／雙祿共振");
    }

    // 2. Divorce / Relationship Crisis
    if (hasRel("日柱", /天剋地沖|六沖|相刑|伏吟/)) {
      domainScores.divorceCrisis += 6;
      domainEvidence.divorceCrisis.push(`流年沖刑伏吟日柱夫妻宮(${slot("日柱")?.relations.join("、")})`);
    }
    if (natalDayHasL3Clash && hasRel("日柱", /六沖|相刑|伏吟/)) {
      domainScores.divorceCrisis += 8;
      domainEvidence.divorceCrisis.push("引動原局日支第3級無解沖刑");
    }
    if (
      hasOverlay("夫妻宮", "高壓疊忌") ||
      hasOverlay("夫妻宮", "祿忌交戰") ||
      hasOverlay("福德宮", "高壓疊忌")
    ) {
      domainScores.divorceCrisis += 9;
      domainEvidence.divorceCrisis.push("紫微夫妻／福德宮疊忌拉扯");
    }
    if ((gender === "female" && ganTg === "傷官") || (gender === "male" && ganTg === "劫財")) {
      domainScores.divorceCrisis += 6;
      domainEvidence.divorceCrisis.push(`流年透出${ganTg}剋耗配偶星`);
    }

    // 3. Career / Life-Turning Breakthrough (事件引動為主 + 喜用/官祿/遷移加權)
    if (ganIsXi) {
      domainScores.careerBreakthrough += 5;
      domainEvidence.careerBreakthrough.push(`流年天干${gan}(${ganElem})為喜用神`);
    }
    if (zhiIsXi) {
      domainScores.careerBreakthrough += 8;
      domainEvidence.careerBreakthrough.push(`流年地支${zhi}(${zhiElem})為喜用神`);
    }
    if (hasDaYunCol) {
      domainScores.careerBreakthrough += 5;
      domainEvidence.careerBreakthrough.push("歲運交戰引動階段轉折");
    }
    if (
      hasOverlay("官祿宮", "雙祿共振") ||
      hasOverlay("財帛宮", "雙祿共振") ||
      hasOverlay("命宮", "雙祿共振") ||
      hasOverlay("官祿宮", "祿忌交戰") ||
      hasOverlay("遷移宮", "權科加權")
    ) {
      domainScores.careerBreakthrough += 7;
      domainEvidence.careerBreakthrough.push("紫微命／官／財／遷四化強引動");
    }
    if (hasAnyDoubleLu) {
      domainScores.careerBreakthrough += 6;
    }

    // 4. Wealth Loss / Fraud / Financial Pressure
    if ((ganTg === "劫財" || ganTg === "比肩") && ganIsJi) {
      domainScores.wealthLoss += 9;
      domainEvidence.wealthLoss.push(`流年透出忌神${ganTg}奪財`);
    }
    if (ganIsJi && zhiIsJi) {
      domainScores.wealthLoss += 6;
      domainEvidence.wealthLoss.push("干支雙忌耗損");
    }
    if (kDelta !== null && kDelta <= -5) {
      domainScores.wealthLoss += 6;
      domainEvidence.wealthLoss.push(`K線驟跌(${kDelta})`);
    }
    if (
      hasOverlay("僕役宮", "高壓疊忌") ||
      hasOverlay("僕役宮", "祿忌交戰") ||
      hasOverlay("財帛宮", "高壓疊忌") ||
      hasOverlay("兄弟宮", "祿忌交戰") ||
      hasOverlay("命宮", "祿忌交戰")
    ) {
      domainScores.wealthLoss += 9;
      domainEvidence.wealthLoss.push("紫微僕役／財帛／兄弟／命宮疊忌交戰");
    }
    if (col.severityLevel >= 2 && (hasRel("日柱", /六沖/) || hasRel("時柱", /六沖/))) {
      domainScores.wealthLoss += 6;
      domainEvidence.wealthLoss.push("流年沖動財庫或日／時柱");
    }

    // 5. Health / Accident / Legal Crisis
    if (col.severityLevel >= 3) {
      domainScores.healthLegalCrisis += 6;
      domainEvidence.healthLegalCrisis.push("八字觸發第3級嚴重無解沖刑／伏吟／天剋地沖");
    } else if (col.severityLevel === 2) {
      domainScores.healthLegalCrisis += 5;
    }
    if (ganTg === "七殺" && (dm.strengthScore < 48 || ganIsJi)) {
      domainScores.healthLegalCrisis += 9;
      domainEvidence.healthLegalCrisis.push("七殺攻身壓力高峰");
    }
    if (
      hasOverlay("疾厄宮", "高壓疊忌") ||
      hasOverlay("福德宮", "高壓疊忌") ||
      hasOverlay("遷移宮", "高壓疊忌")
    ) {
      domainScores.healthLegalCrisis += 11;
      domainEvidence.healthLegalCrisis.push("紫微疾厄／福德／遷移見高壓疊忌");
    }
    if (hasOverlay("官祿宮", "高壓疊忌") || hasOverlay("官祿宮", "祿忌交戰")) {
      domainScores.healthLegalCrisis += 6;
      domainEvidence.healthLegalCrisis.push("官祿宮疊忌交戰（體制／官非張力）");
    }

    // 6. Parents / Family Events
    if (hasRel("年柱", /天剋地沖|六沖|相刑|自刑/) || hasRel("月柱", /天剋地沖|六沖|相刑|伏吟/)) {
      domainScores.parentsFamily += 11;
      domainEvidence.parentsFamily.push("流年重沖／刑／伏吟年柱或月柱（父母祖業宮）");
    }
    if (hasOverlay("父母宮", "高壓疊忌") || hasOverlay("田宅宮", "高壓疊忌")) {
      domainScores.parentsFamily += 6;
      domainEvidence.parentsFamily.push("紫微父母／田宅宮見高壓疊忌");
    }
    if (decadalPalace === "田宅宮" && yearlyPalace === "田宅宮") {
      domainScores.parentsFamily += 8;
      domainEvidence.parentsFamily.push("歲限重疊田宅宮（家宅大事）");
    }
    if (yearlyPalace === "父母宮") {
      domainScores.parentsFamily += 6;
      domainEvidence.parentsFamily.push("流年疊入父母宮");
    }
    if (ganTg === "偏財" || ganTg === "正印" || ganTg === "偏印") {
      domainScores.parentsFamily += 8;
      domainEvidence.parentsFamily.push(`流年引動六親星(${ganTg})`);
    }

    // 7. Education / Children
    if (yearlyPalace === "子女宮") {
      domainScores.educationChildren += 7;
      domainEvidence.educationChildren.push("流年疊入子女宮");
    }
    if (hasRel("時柱", /六沖|相刑|伏吟|六合/)) {
      domainScores.educationChildren += 8;
      domainEvidence.educationChildren.push("流年引動時柱（子女宮）");
    }
    if (hasOverlay("父母宮", "權科加權") || hasOverlay("子女宮", "雙祿共振")) {
      domainScores.educationChildren += 8;
      domainEvidence.educationChildren.push("父母宮權科（考證升學）／子女宮雙祿");
    }
    if (gender === "female" && (ganTg === "食神" || ganTg === "傷官")) {
      domainScores.educationChildren += 7;
      domainEvidence.educationChildren.push(`女命流年透出子女星(${ganTg})`);
    }
    if ((ganTg === "正印" || ganTg === "偏印") && ganIsXi) {
      domainScores.educationChildren += 5;
      domainEvidence.educationChildren.push(`喜用印星(${ganTg})利學業文書`);
    }

    (Object.keys(domainScores) as EventDomainKey[]).forEach((k) => {
      domainScores[k] = clamp(domainScores[k]);
    });

    rows.push({
      year: yr,
      nominalAge: yr - birthYear + 1,
      ganZhi: gz,
      ganTenGod: ganTg,
      daYunGanZhi: daYunGz,
      maxSeverity: col.severityLevel,
      severityLabel: col.severityLabel,
      kClose,
      kDelta,
      activeCollisions,
      decadalPalace,
      yearlyPalace,
      ziweiOverlays,
      heluoHexagram,
      eventActivationScore,
      domainScores,
      domainEvidence,
    });
  }

  const domains: EventDomainKey[] = [
    "marriage",
    "divorceCrisis",
    "careerBreakthrough",
    "wealthLoss",
    "healthLegalCrisis",
    "parentsFamily",
    "educationChildren",
  ];
  const topYearByDomain = {} as MultiYearEventReport["topYearByDomain"];
  for (const d of domains) {
    const sorted = [...rows].sort((a, b) => b.domainScores[d] - a.domainScores[d]);
    const best = sorted[0];
    topYearByDomain[d] = best
      ? {
          year: best.year,
          score: best.domainScores[d],
          ganZhi: best.ganZhi,
          reasons: best.domainEvidence[d],
        }
      : null;
  }

  const promptSummaryLines = rows.map((r) => {
    const ovStr =
      r.ziweiOverlays.length > 0
        ? r.ziweiOverlays.map((o) => `${o.palaceName}[${o.severity}]`).join("、")
        : "四化平穩";
    const colStr = r.activeCollisions.length > 0 ? r.activeCollisions.join("；") : "無緊貼沖合";
    const kStr = r.kClose !== null ? `K線${r.kClose}${r.kDelta !== null ? `(${r.kDelta >= 0 ? "+" : ""}${r.kDelta})` : ""}` : "";
    return `- **${r.year}（${r.ganZhi}・${r.ganTenGod}・虛歲${r.nominalAge}｜大運${r.daYunGanZhi}｜L${r.maxSeverity}・引動度${r.eventActivationScore}）**：${colStr}｜紫微大限【${r.decadalPalace}】流年【${r.yearlyPalace}】(${ovStr})${kStr ? `｜${kStr}` : ""}${r.heluoHexagram ? `｜河洛${r.heluoHexagram}` : ""}`;
  });

  const topActRow = [...rows].sort((a, b) => b.eventActivationScore - a.eventActivationScore)[0];
  const topActivatedYear = topActRow
    ? {
        year: topActRow.year,
        score: topActRow.eventActivationScore,
        ganZhi: topActRow.ganZhi,
        maxSeverity: topActRow.maxSeverity,
        activeCollisions: topActRow.activeCollisions,
      }
    : null;

  return {
    candidateYears: uniqueYears,
    rows,
    topActivatedYear,
    topYearByDomain,
    promptSummaryLines,
  };
}
