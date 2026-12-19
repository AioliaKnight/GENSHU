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
  zhiMainTenGod: string;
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
  /** Pure domain-specific differential score (removes baseline activation & cross-domain offset bias for Event-Given-Year ranking). */
  domainSpecificityScores: Record<EventDomainKey, number>;
  /** Chart-specific Z-score normalized domain lift (mean=50, std=15 across the chart's own multi-year baseline). */
  domainZScores: Record<EventDomainKey, number>;
  domainEvidence: Record<EventDomainKey, string[]>;
  /** Tier-2 Western outer-planet hard transits & Vedic Mahadasha transition flags for this year. */
  westVedicTriggers: string[];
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

const ZHI_SEQ = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const ZHI_MAIN_GAN: Record<string, string> = {
  子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
  午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
};
const GAN_YANG = new Set(["甲", "丙", "戊", "庚", "壬"]);
function getTenGodSimple(dmGan: string, targetGan: string): string {
  const dmEl = GAN_ELEMENT[dmGan] || "土";
  const tgEl = GAN_ELEMENT[targetGan] || "土";
  const samePol = GAN_YANG.has(dmGan) === GAN_YANG.has(targetGan);
  if (dmEl === tgEl) return samePol ? "比肩" : "劫財";
  if (PRODUCES[dmEl] === tgEl) return samePol ? "食神" : "傷官";
  if (CONTROLS[dmEl] === tgEl) return samePol ? "偏財" : "正財";
  if (CONTROLLED_BY[dmEl] === tgEl) return samePol ? "七殺" : "正官";
  return samePol ? "偏印" : "正印";
}
const STORAGE_BRANCHES = new Set(["辰", "戌", "丑", "未"]);
const STORAGE_CLASH_PAIR: Record<string, string> = { 辰: "戌", 戌: "辰", 丑: "未", 未: "丑" };

function getHongLuanTianXi(yearZhi: string): { hongLuan: string; tianXi: string } | null {
  const idx = ZHI_SEQ.indexOf(yearZhi);
  if (idx < 0) return null;
  const hl = (3 - idx + 12) % 12;
  const tx = (hl + 6) % 12;
  return { hongLuan: ZHI_SEQ[hl], tianXi: ZHI_SEQ[tx] };
}

function getPeachBlossomBranch(zhi: string): string {
  if ("申子辰".includes(zhi)) return "酉";
  if ("寅午戌".includes(zhi)) return "卯";
  if ("巳酉丑".includes(zhi)) return "午";
  if ("亥卯未".includes(zhi)) return "子";
  return "";
}

function getPostHorseBranch(zhi: string): string {
  if ("申子辰".includes(zhi)) return "寅";
  if ("寅午戌".includes(zhi)) return "申";
  if ("巳酉丑".includes(zhi)) return "亥";
  if ("亥卯未".includes(zhi)) return "巳";
  return "";
}

/** Lightweight J2000 analytical ecliptic longitude (deg 0..360) for mid-year outer-planet transits (Tier 2). */
function approxOuterPlanetLon(planet: "Jupiter" | "Saturn" | "Uranus" | "Pluto", year: number): number {
  const dYears = year + 0.5 - 2000.0;
  // J2000 mean longitudes & tropical periods (accurate to ~2-3 deg for annual aspect screening)
  const params = {
    Jupiter: { L0: 34.4, rate: 30.349057, eDeg: 5.5, peri: 14.3 },
    Saturn: { L0: 49.9, rate: 12.221138, eDeg: 6.4, peri: 93.1 },
    Uranus: { L0: 313.2, rate: 4.284677, eDeg: 5.3, peri: 173.0 },
    Pluto: { L0: 238.9, rate: 1.4521, eDeg: 14.0, peri: 224.1 },
  }[planet];
  const M = (((params.L0 + params.rate * dYears - params.peri) % 360) + 360) % 360;
  const lon = params.L0 + params.rate * dYears + params.eDeg * Math.sin((M * Math.PI) / 180);
  return ((lon % 360) + 360) % 360;
}

function angularDiff(a: number, b: number): number {
  const d = Math.abs((((a - b) % 360) + 360) % 360);
  return d > 180 ? 360 - d : d;
}

function isHardAspect(a: number, b: number, orb = 5.5): boolean {
  const d = angularDiff(a, b);
  return d <= orb || Math.abs(d - 90) <= orb || Math.abs(d - 180) <= orb;
}

function isHarmoniousAspect(a: number, b: number, orb = 6.0): boolean {
  const d = angularDiff(a, b);
  return d <= orb || Math.abs(d - 120) <= orb;
}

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

  // Natal Year/Day branches for HongLuan/TianXi/PeachBlossom/PostHorse
  const natalYearZhi = bazi.pillars[0]?.zhi || "";
  const natalDayZhi = bazi.pillars[2]?.zhi || "";
  const hltx = getHongLuanTianXi(natalYearZhi);
  const peachBranches = new Set([getPeachBlossomBranch(natalYearZhi), getPeachBlossomBranch(natalDayZhi)].filter(Boolean));
  const horseBranches = new Set([getPostHorseBranch(natalYearZhi), getPostHorseBranch(natalDayZhi)].filter(Boolean));

  // Tier-2 Western natal planet longitudes (Sun, Moon, Venus, Mars, Saturn)
  const natalPlanetLon = new Map<string, number>();
  for (const p of data.natalChart?.planets || []) {
    if (typeof p.longitude === "number") natalPlanetLon.set(p.name, p.longitude);
  }
  // Tier-2 Vedic Mahadasha / Antardasha transition years
  const vedicShiftYears = new Set<number>();
  const mahaPeriod = data.vedicNakshatra?.vimshottari?.mahadashaPeriod || "";
  const antaPeriod = data.vedicNakshatra?.vimshottari?.antardashaPeriod || "";
  for (const periodStr of [mahaPeriod, antaPeriod]) {
    const yrs = String(periodStr).match(/(19\d{2}|20\d{2})/g) || [];
    for (const yStr of yrs) vedicShiftYears.add(Number(yStr));
  }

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
    const zhiMainTenGod = getTenGodSimple(dm.gan, ZHI_MAIN_GAN[zhi] || "戊");
    const daYunZhiElem = daYunGz.length >= 2 ? (ZHI_MAIN_ELEMENT[daYunGz[1]] || "土") : null;
    const daYunIsXi = Boolean(daYunZhiElem && xiSet.has(daYunZhiElem));
    const daYunIsJi = Boolean(daYunZhiElem && jiSet.has(daYunZhiElem));

    // Classical Annual Multi-System Triggers (v12.45: BaZi ShenSha/Storage/DaYun + Tier-2 West/Vedic)
    const isHongLuanTianXi = Boolean(hltx && (zhi === hltx.hongLuan || zhi === hltx.tianXi));
    const isPeachBlossom = peachBranches.has(zhi);
    const isPostHorse = horseBranches.has(zhi);
    const isSuiYunBingLin = Boolean(daYunGz && daYunGz === gz);
    const isDaYunShift = Boolean(daYun && Math.abs(yr - daYun.startYear) <= 1);
    const clashesStorage =
      STORAGE_BRANCHES.has(zhi) &&
      natalPillars.some((p) => p.ganZhi[1] === STORAGE_CLASH_PAIR[zhi]);
    const clashesYrMoStorage =
      STORAGE_BRANCHES.has(zhi) &&
      (natalPillars[0]?.ganZhi[1] === STORAGE_CLASH_PAIR[zhi] ||
        natalPillars[1]?.ganZhi[1] === STORAGE_CLASH_PAIR[zhi]);

    // Tier-2 Western Outer-Planet Hard Transits & Vedic Mahadasha shift
    const westVedicTriggers: string[] = [];
    const tSat = approxOuterPlanetLon("Saturn", yr);
    const tJup = approxOuterPlanetLon("Jupiter", yr);
    const tUra = approxOuterPlanetLon("Uranus", yr);
    const tPlu = approxOuterPlanetLon("Pluto", yr);
    const nSun = natalPlanetLon.get("太陽") ?? natalPlanetLon.get("Sun");
    const nMoon = natalPlanetLon.get("月亮") ?? natalPlanetLon.get("Moon");
    const nVen = natalPlanetLon.get("金星") ?? natalPlanetLon.get("Venus");
    const nSat = natalPlanetLon.get("土星") ?? natalPlanetLon.get("Saturn");

    const satHardSunMoon =
      (nSun !== undefined && isHardAspect(tSat, nSun, 5.0)) ||
      (nMoon !== undefined && isHardAspect(tSat, nMoon, 5.0));
    const satReturn = nSat !== undefined && angularDiff(tSat, nSat) <= 6.5;
    const jupHarmSunVen =
      (nSun !== undefined && isHarmoniousAspect(tJup, nSun, 6.0)) ||
      (nVen !== undefined && isHarmoniousAspect(tJup, nVen, 6.0));
    const uraPluHardVenMoon =
      (nVen !== undefined && (isHardAspect(tUra, nVen, 4.0) || isHardAspect(tPlu, nVen, 3.5))) ||
      (nMoon !== undefined && (isHardAspect(tUra, nMoon, 4.0) || isHardAspect(tPlu, nMoon, 3.5)));
    const isVedicShift = vedicShiftYears.has(yr) || vedicShiftYears.has(yr - 1);

    if (satReturn) westVedicTriggers.push("土星回歸");
    if (satHardSunMoon) westVedicTriggers.push("流年土星刑沖日月");
    if (jupHarmSunVen) westVedicTriggers.push("流年木星拱合日金");
    if (uraPluHardVenMoon) westVedicTriggers.push("流年天冥刑沖金月");
    if (isVedicShift) westVedicTriggers.push("吠陀大運交接");

    // Unified Event Activation Base (Tier 1 BaZi +rel. & ZiWei 3-layer + Tier 2 West/Vedic)
    const activeColCount = activeCollisions.length;
    const hasYrMoCol = hasRel("年柱", /沖|刑|害|破|合|伏吟/) || hasRel("月柱", /沖|刑|害|破|合|伏吟/);
    const hasDaYunCol = hasRel("當前大運", /沖|刑|害|破|合|伏吟/);
    const hasAnyHighJi = ziweiOverlays.some((o) => o.severity === "高壓疊忌");
    const hasAnyLuJi = ziweiOverlays.some((o) => o.severity === "祿忌交戰");
    const hasAnyDoubleLu = ziweiOverlays.some((o) => o.severity === "雙祿共振");

    const eventActivationScore = clamp(
      18 +
        col.severityLevel * 12 +
        (col.severityLevel >= 3 ? 10 : 0) +
        Math.min(activeColCount, 5) * 5 +
        (hasYrMoCol ? 7 : 0) +
        (hasDaYunCol ? 6 : 0) +
        (isSuiYunBingLin ? 9 : 0) +
        (isDaYunShift ? 4 : 0) +
        (clashesStorage ? 6 : 0) +
        (hasAnyHighJi ? 9 : 0) +
        (hasAnyLuJi ? 6 : 0) +
        (satReturn || satHardSunMoon ? 5 : 0) +
        (isVedicShift ? 4 : 0)
    );

    // 7 Domain-Specific Deterministic Delta Scores (pure domain evidence, zero constant offset)
    const deltas: Record<EventDomainKey, number> = {
      marriage: 0,
      divorceCrisis: 0,
      careerBreakthrough: 0,
      wealthLoss: 0,
      healthLegalCrisis: 0,
      parentsFamily: 0,
      educationChildren: 0,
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

    // 1. Marriage (引動日支/紅鸞天喜/配偶星/夫妻田宅疊宮/木星合日金)
    if (hasRel("日柱", /天干五合/)) {
      deltas.marriage += 11;
      domainEvidence.marriage.push("流年天干與日主五合");
    }
    if (hasRel("日柱", /六合|半合/)) {
      deltas.marriage += 10;
      domainEvidence.marriage.push("流年地支合入日支夫妻宮");
    }
    if (hasRel("日柱", /伏吟|六沖/) && !hasOverlay("夫妻宮", "高壓疊忌")) {
      deltas.marriage += 7;
      domainEvidence.marriage.push("流年沖動或伏吟日柱夫妻宮");
    }
    if (isHongLuanTianXi) {
      deltas.marriage += 10;
      domainEvidence.marriage.push(`流年地支(${zhi})逢紅鸞／天喜`);
    }
    if (isPeachBlossom) {
      deltas.marriage += 5;
      domainEvidence.marriage.push(`流年地支(${zhi})逢咸池桃花`);
    }
    if ((gender === "female" && (ganTg === "正官" || ganTg === "七殺")) || (gender === "male" && (ganTg === "正財" || ganTg === "偏財"))) {
      deltas.marriage += 8;
      domainEvidence.marriage.push(`流年透出配偶星（${ganTg}）`);
    }
    if ((gender === "female" && (zhiMainTenGod === "正官" || zhiMainTenGod === "七殺")) || (gender === "male" && (zhiMainTenGod === "正財" || zhiMainTenGod === "偏財"))) {
      deltas.marriage += 10;
      domainEvidence.marriage.push(`流年地支本氣為配偶星（${zhiMainTenGod}）`);
    }
    if (yearlyPalace === "夫妻宮" || yearlyPalace === "子女宮") {
      deltas.marriage += 7;
      domainEvidence.marriage.push(`紫微流年疊入${yearlyPalace}`);
    }
    if (hasOverlay("夫妻宮", "權科加權") || hasOverlay("夫妻宮", "雙祿共振") || hasOverlay("田宅宮", "雙祿共振")) {
      deltas.marriage += 8;
      domainEvidence.marriage.push("夫妻或田宅宮權科／雙祿共振");
    }
    if (jupHarmSunVen) {
      deltas.marriage += 4;
      domainEvidence.marriage.push("西占流年木星拱合日金");
    }
    if (hasOverlay("夫妻宮", "高壓疊忌")) {
      deltas.marriage -= 5;
    }

    // 2. Divorce / Relationship Crisis
    if (hasRel("日柱", /天剋地沖|六沖|相刑|六害|伏吟/)) {
      deltas.divorceCrisis += 10;
      domainEvidence.divorceCrisis.push(`流年沖刑害伏吟日柱夫妻宮(${slot("日柱")?.relations.join("、")})`);
    }
    if (natalDayHasL3Clash && hasRel("日柱", /六沖|相刑|伏吟/)) {
      deltas.divorceCrisis += 9;
      domainEvidence.divorceCrisis.push("引動原局日支第3級無解沖刑");
    }
    if (
      hasOverlay("夫妻宮", "高壓疊忌") ||
      hasOverlay("夫妻宮", "祿忌交戰") ||
      hasOverlay("福德宮", "高壓疊忌")
    ) {
      deltas.divorceCrisis += 11;
      domainEvidence.divorceCrisis.push("紫微夫妻／福德宮疊忌拉扯");
    }
    if ((gender === "female" && ganTg === "傷官") || (gender === "male" && ganTg === "劫財")) {
      deltas.divorceCrisis += 8;
      domainEvidence.divorceCrisis.push(`流年透出${ganTg}剋耗配偶星`);
    }
    if ((gender === "female" && zhiMainTenGod === "傷官") || (gender === "male" && zhiMainTenGod === "劫財")) {
      deltas.divorceCrisis += 9;
      domainEvidence.divorceCrisis.push(`流年地支本氣${zhiMainTenGod}剋耗配偶星`);
    }
    if (daYunIsJi && hasRel("日柱", /六沖|相刑|六害|伏吟/)) {
      deltas.divorceCrisis += 5;
    }
    if (isPeachBlossom && (hasOverlay("夫妻宮", "高壓疊忌") || hasRel("日柱", /六沖|相刑|六害/))) {
      deltas.divorceCrisis += 5;
      domainEvidence.divorceCrisis.push("桃花逢夫妻宮沖忌（桃花劫）");
    }
    if (uraPluHardVenMoon) {
      deltas.divorceCrisis += 5;
      domainEvidence.divorceCrisis.push("西占流年天冥刑沖金月");
    }

    // 3. Career / Life-Turning Breakthrough (Polarity-Guarded: requires positive career/official/wealth triggers, damped under severe crisis)
    if ((ganTg === "正官" || ganTg === "正財" || ganTg === "偏財" || ganTg === "食神") && ganIsXi) {
      deltas.careerBreakthrough += 9;
      domainEvidence.careerBreakthrough.push(`流年喜用${ganTg}(${gan})透出助事業財祿`);
    } else if (ganIsXi && zhiIsXi) {
      deltas.careerBreakthrough += 7;
      domainEvidence.careerBreakthrough.push(`流年干支(${gz})雙喜用推進`);
    }
    if (
      hasOverlay("官祿宮", "雙祿共振") ||
      hasOverlay("財帛宮", "雙祿共振") ||
      hasOverlay("命宮", "雙祿共振") ||
      hasOverlay("遷移宮", "權科加權") ||
      hasOverlay("官祿宮", "權科加權")
    ) {
      deltas.careerBreakthrough += 10;
      domainEvidence.careerBreakthrough.push("紫微命／官／財／遷雙祿或權科加權");
    }
    if (isPostHorse && (ganIsXi || zhiIsXi)) {
      deltas.careerBreakthrough += 6;
      domainEvidence.careerBreakthrough.push(`喜用驛馬(${zhi})利升遷外派拓局`);
    }
    if (clashesStorage && (ganIsXi || zhiIsXi)) {
      deltas.careerBreakthrough += 6;
      domainEvidence.careerBreakthrough.push("喜用沖開墓庫（財官機遇）");
    }
    if (kDelta !== null && kDelta >= 5) {
      deltas.careerBreakthrough += 6;
      domainEvidence.careerBreakthrough.push(`K線顯著上揚(+${kDelta})`);
    }
    if (jupHarmSunVen) {
      deltas.careerBreakthrough += 4;
      domainEvidence.careerBreakthrough.push("西占木星拱合助擴張");
    }
    if ((zhiMainTenGod === "正官" || zhiMainTenGod === "正財" || zhiMainTenGod === "偏財" || zhiMainTenGod === "食神") && zhiIsXi) {
      deltas.careerBreakthrough += 10;
      domainEvidence.careerBreakthrough.push(`流年地支喜用${zhiMainTenGod}(${zhi})落實事業財祿`);
    }
    if (daYunIsXi && (ganIsXi || zhiIsXi)) {
      deltas.careerBreakthrough += 5;
      domainEvidence.careerBreakthrough.push("大運與流年雙喜用共振");
    }
    if (daYunIsJi && (ganIsJi || zhiIsJi)) {
      deltas.careerBreakthrough -= 5;
    }
    if (isSuiYunBingLin && ganIsXi && zhiIsXi) {
      deltas.careerBreakthrough += 6;
    }
    // Crisis polarity guard: severe crisis years must NOT default to career breakthrough
    if (col.severityLevel >= 3 && (ganIsJi || zhiIsJi)) {
      deltas.careerBreakthrough -= 8;
    }
    if (hasOverlay("疾厄宮", "高壓疊忌") || hasOverlay("官祿宮", "高壓疊忌") || hasOverlay("財帛宮", "高壓疊忌")) {
      deltas.careerBreakthrough -= 6;
    }
    if (kDelta !== null && kDelta <= -5) {
      deltas.careerBreakthrough -= 5;
    }

    // 4. Wealth Loss / Fraud / Financial Pressure
    if ((ganTg === "劫財" || ganTg === "比肩") && (ganIsJi || dm.strengthScore >= 50)) {
      deltas.wealthLoss += 10;
      domainEvidence.wealthLoss.push(`流年透出${ganTg}奪財風險`);
    }
    if ((zhiMainTenGod === "劫財" || zhiMainTenGod === "比肩") && (zhiIsJi || dm.strengthScore >= 50)) {
      deltas.wealthLoss += 11;
      domainEvidence.wealthLoss.push(`流年地支本氣${zhiMainTenGod}奪財壓力`);
    }
    if (daYunIsJi && (ganIsJi || zhiIsJi)) {
      deltas.wealthLoss += 5;
    }
    if (ganIsJi && zhiIsJi) {
      deltas.wealthLoss += 8;
      domainEvidence.wealthLoss.push("干支雙忌耗損");
    }
    if (kDelta !== null && kDelta <= -5) {
      deltas.wealthLoss += 8;
      domainEvidence.wealthLoss.push(`K線驟跌(${kDelta})`);
    }
    if (
      hasOverlay("僕役宮", "高壓疊忌") ||
      hasOverlay("僕役宮", "祿忌交戰") ||
      hasOverlay("財帛宮", "高壓疊忌") ||
      hasOverlay("兄弟宮", "祿忌交戰") ||
      hasOverlay("命宮", "祿忌交戰")
    ) {
      deltas.wealthLoss += 11;
      domainEvidence.wealthLoss.push("紫微僕役／財帛／兄弟／命宮疊忌交戰");
    }
    if (clashesStorage && (ganIsJi || zhiIsJi)) {
      deltas.wealthLoss += 7;
      domainEvidence.wealthLoss.push("忌神沖開墓庫防財務流失");
    }
    if (col.severityLevel >= 2 && (hasRel("日柱", /六沖/) || hasRel("時柱", /六沖/))) {
      deltas.wealthLoss += 6;
      domainEvidence.wealthLoss.push("流年沖動財庫或日／時柱");
    }

    // 5. Health / Accident / Legal Crisis
    if (col.severityLevel >= 3) {
      deltas.healthLegalCrisis += 10;
      domainEvidence.healthLegalCrisis.push("八字觸發第3級嚴重無解沖刑／伏吟／天剋地沖");
    } else if (col.severityLevel === 2 && (ganIsJi || zhiIsJi)) {
      deltas.healthLegalCrisis += 6;
    }
    if (ganTg === "七殺" && (dm.strengthScore < 48 || ganIsJi)) {
      deltas.healthLegalCrisis += 9;
      domainEvidence.healthLegalCrisis.push("流年天干七殺攻身壓力高峰");
    }
    if (zhiMainTenGod === "七殺" && (dm.strengthScore < 48 || zhiIsJi)) {
      deltas.healthLegalCrisis += 11;
      domainEvidence.healthLegalCrisis.push("流年地支本氣七殺攻身實質壓力");
    }
    if (daYunIsJi && col.severityLevel >= 2) {
      deltas.healthLegalCrisis += 6;
    }
    if (ganTg === "偏印" && (ganIsJi || hasRel("時柱", /六沖|相刑/))) {
      deltas.healthLegalCrisis += 7;
      domainEvidence.healthLegalCrisis.push("梟神奪食／身心耗損訊號");
    }
    if (
      hasOverlay("疾厄宮", "高壓疊忌") ||
      hasOverlay("福德宮", "高壓疊忌") ||
      hasOverlay("遷移宮", "高壓疊忌")
    ) {
      deltas.healthLegalCrisis += 12;
      domainEvidence.healthLegalCrisis.push("紫微疾厄／福德／遷移見高壓疊忌");
    }
    if (hasOverlay("官祿宮", "高壓疊忌") || hasOverlay("官祿宮", "祿忌交戰")) {
      deltas.healthLegalCrisis += 7;
      domainEvidence.healthLegalCrisis.push("官祿宮疊忌交戰（體制／官非張力）");
    }
    if (isSuiYunBingLin && (ganIsJi || zhiIsJi)) {
      deltas.healthLegalCrisis += 8;
      domainEvidence.healthLegalCrisis.push("歲運並臨見忌神（重大身心防線）");
    }
    if (satHardSunMoon || satReturn) {
      deltas.healthLegalCrisis += 5;
      domainEvidence.healthLegalCrisis.push("西占流年土星回歸／刑沖日月");
    }

    // 6. Parents / Family Events
    if (hasRel("年柱", /天剋地沖|六沖|相刑|自刑/) || hasRel("月柱", /天剋地沖|六沖|相刑|伏吟/)) {
      deltas.parentsFamily += 12;
      domainEvidence.parentsFamily.push("流年重沖／刑／伏吟年柱或月柱（父母祖業宮）");
    }
    if (hasOverlay("父母宮", "高壓疊忌") || hasOverlay("田宅宮", "高壓疊忌") || hasOverlay("父母宮", "祿忌交戰")) {
      deltas.parentsFamily += 11;
      domainEvidence.parentsFamily.push("紫微父母／田宅宮見疊忌交戰");
    }
    if (decadalPalace === "田宅宮" && yearlyPalace === "田宅宮") {
      deltas.parentsFamily += 8;
      domainEvidence.parentsFamily.push("歲限重疊田宅宮（家宅大事）");
    }
    if (yearlyPalace === "父母宮") {
      deltas.parentsFamily += 7;
      domainEvidence.parentsFamily.push("流年疊入父母宮");
    }
    if (
      (ganTg === "比肩" || ganTg === "劫財") && hasYrMoCol
    ) {
      deltas.parentsFamily += 7;
      domainEvidence.parentsFamily.push("比劫剋財並引動年月父母宮（父星受壓）");
    }
    if (
      (ganTg === "正財" || ganTg === "偏財" || zhiMainTenGod === "正財" || zhiMainTenGod === "偏財") && hasYrMoCol
    ) {
      deltas.parentsFamily += 9;
      domainEvidence.parentsFamily.push("財星壞印並引動年月父母宮（母星受壓）");
    }
    if (
      (zhiMainTenGod === "比肩" || zhiMainTenGod === "劫財") && hasYrMoCol
    ) {
      deltas.parentsFamily += 8;
      domainEvidence.parentsFamily.push("地支比劫剋財並引動年月父母宮（父星受壓）");
    }
    if (clashesYrMoStorage) {
      deltas.parentsFamily += 6;
      domainEvidence.parentsFamily.push("流年沖開年月墓庫（家族長輩變動）");
    }

    // 7. Education / Children
    if (yearlyPalace === "子女宮") {
      deltas.educationChildren += 8;
      domainEvidence.educationChildren.push("流年疊入子女宮");
    }
    if (hasRel("時柱", /六沖|相刑|伏吟|六合/)) {
      deltas.educationChildren += 9;
      domainEvidence.educationChildren.push("流年引動時柱（子女宮）");
    }
    if (hasOverlay("父母宮", "權科加權") || hasOverlay("子女宮", "雙祿共振") || hasOverlay("子女宮", "權科加權")) {
      deltas.educationChildren += 10;
      domainEvidence.educationChildren.push("父母宮權科（考證升學）／子女宮祿科");
    }
    if (gender === "female" && (ganTg === "食神" || ganTg === "傷官")) {
      deltas.educationChildren += 8;
      domainEvidence.educationChildren.push(`女命流年透出子女星(${ganTg})`);
    }
    if (gender === "male" && (ganTg === "正官" || ganTg === "七殺")) {
      deltas.educationChildren += 6;
      domainEvidence.educationChildren.push(`男命流年透出子女星(${ganTg})`);
    }
    if ((ganTg === "正印" || ganTg === "偏印") && ganIsXi) {
      deltas.educationChildren += 7;
      domainEvidence.educationChildren.push(`喜用印星(${ganTg})利學業文書`);
    }
    if ((zhiMainTenGod === "正印" || zhiMainTenGod === "偏印") && zhiIsXi) {
      deltas.educationChildren += 8;
      domainEvidence.educationChildren.push(`流年地支喜用印星(${zhiMainTenGod})利升學考證`);
    }
    if ((gender === "female" && (zhiMainTenGod === "食神" || zhiMainTenGod === "傷官")) || (gender === "male" && (zhiMainTenGod === "正官" || zhiMainTenGod === "七殺"))) {
      deltas.educationChildren += 8;
      domainEvidence.educationChildren.push(`流年地支本氣子女星(${zhiMainTenGod})引動`);
    }
    if (isHongLuanTianXi) {
      deltas.educationChildren += 5;
      domainEvidence.educationChildren.push("紅鸞／天喜利添丁喜慶");
    }

    const baseAct = Math.round(eventActivationScore * 0.72);
    const domainScores = {} as Record<EventDomainKey, number>;
    const domainSpecificityScores = {} as Record<EventDomainKey, number>;
    const domainKeys = Object.keys(deltas) as EventDomainKey[];
    domainKeys.forEach((k) => {
      domainScores[k] = clamp(baseAct + deltas[k]);
      domainSpecificityScores[k] = clamp(50 + Math.round(deltas[k] * 2));
    });

    rows.push({
      year: yr,
      nominalAge: yr - birthYear + 1,
      ganZhi: gz,
      ganTenGod: ganTg,
      zhiMainTenGod,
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
      domainSpecificityScores,
      domainZScores: { ...domainSpecificityScores },
      domainEvidence,
      westVedicTriggers,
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

  // Chart-specific per-domain Z-score normalization across candidateYears (eliminates domain-frequency bias)
  if (rows.length >= 2) {
    for (const d of domains) {
      const vals = rows.map((r) => r.domainSpecificityScores[d]);
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      const variance = vals.reduce((a, b) => a + (b - mean) * (b - mean), 0) / vals.length;
      const std = Math.max(Math.sqrt(variance), 5);
      for (const r of rows) {
        r.domainZScores[d] = clamp(50 + Math.round(((r.domainSpecificityScores[d] - mean) / std) * 15));
      }
    }
  }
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
    const wvStr = r.westVedicTriggers.length > 0 ? `｜西占吠陀:${r.westVedicTriggers.join("、")}` : "";
    return `- **${r.year}（${r.ganZhi}・${r.ganTenGod}・虛歲${r.nominalAge}｜大運${r.daYunGanZhi}｜L${r.maxSeverity}・引動度${r.eventActivationScore}）**：${colStr}｜紫微大限【${r.decadalPalace}】流年【${r.yearlyPalace}】(${ovStr})${kStr ? `｜${kStr}` : ""}${r.heluoHexagram ? `｜河洛${r.heluoHexagram}` : ""}${wvStr}`;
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

/**
 * Evaluates a single targetYear against a 5-year local chart-specific baseline
 * ([yr-4, yr-2, yr, yr+2, yr+4]) so domainZScores reflects true domain anomaly
 * relative to this exact chart's own surrounding decade (zero magic constants).
 */
export function evaluateEventGivenYearZScores(
  data: UnifiedAnalysisResponse,
  targetYear: number
): YearEventSignalRow | null {
  const windowYears = [
    targetYear - 4,
    targetYear - 2,
    targetYear,
    targetYear + 2,
    targetYear + 4,
  ];
  const rep = evaluateMultiYearEventSignals(data, windowYears);
  return rep.rows.find((r) => r.year === targetYear) || null;
}
