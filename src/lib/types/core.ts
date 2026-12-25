// Core shared primitives, birth inputs, audit & navigation types

export type Gender = "male" | "female";

export type ElementName = "木" | "火" | "土" | "金" | "水";

/** Lean three-part classical reading attached by engines; never a full lexicon dump. */
export interface ClassicalProseView {
  canon?: string;
  citation?: string;
  bridge?: string;
  action?: string;
  fallbackText?: string;
}

export type BirthTimeConvention = "true_solar" | "stated" | "clock";

export interface BirthInput {
  name?: string;
  formerName?: string;
  calendarType?: "solar" | "lunar";
  isLeapMonth?: boolean;
  unknownTime?: boolean;
  date: string; // YYYY-MM-DD (solar or lunar depending on calendarType)
  time: string; // HH:mm
  gender: Gender;
  city?: string;
  longitude?: number; // East positive, default 120
  latitude?: number; // North positive, default 25.03
  timezoneOffset?: number; // Hours, default 8
  targetYear?: number;
  baziSect?: 1 | 2; // 1 = 子初換日 (23:00 換日柱，預設), 2 = 晚子時日柱不換 (00:00 換日柱)
  /** Birth time convention aligned with BaziQA v2.3.0: true_solar (default), stated (DST-adjusted local standard), or clock (raw civil) */
  timeConvention?: BirthTimeConvention;
  /** 紫微生年四化流派：預設中州／三合「壬梁紫左武」；全書古典派為「壬梁紫府武」。 */
  siHuaSchool?: "zhongzhou" | "quanshu";
}

export interface TrueSolarTimeResult {
  civilTime: string;
  trueSolarTime: string;
  longitudeOffsetMin: number;
  equationOfTimeMin: number;
  totalOffsetMin: number;
  shichenIndex: number; // 0..12 for iztro / 0..11 for traditional
  shichenName: string;
  solarDate: { year: number; month: number; day: number; hour: number; minute: number };
  activeConvention?: BirthTimeConvention;
  dstApplied?: {
    active: boolean;
    offsetMin: number;
    region: string;
    note: string;
  };
  boundaryGuard?: {
    nearShichenBoundary: boolean;
    nearMidnight: boolean;
    minutesToEdge: number;
    adjacentShichen?: string;
    warning?: string;
  };
  /** Three-convention time variance audit (raw civil clock vs DST/historical TZ vs true solar time) */
  conventionVariance?: {
    hourPillarVaries: boolean;
    dayPillarVaries: boolean;
    clockShichenName: string;
    dstAdjustedShichenName: string;
    trueSolarShichenName: string;
    note?: string;
  };
}

export interface ClassicalCitation {
  book: string;
  topic: string;
  excerpt: string;
  interpretation: string;
  plainTranslation?: string;
  basis: string;
}

export interface EvidenceNode {
  id: string;
  system: string;
  factor: string;
  ruleCode: string;
  basis: string;
  polarity: "support" | "caution" | "neutral";
}

export interface ConsistencyAuditCheck {
  key: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface ConsistencyAuditSummary {
  passedCount: number;
  totalChecks: number;
  status: "零衝突通過" | "已自動校準";
  checks: ConsistencyAuditCheck[];
}

/** Primary application navigation tabs (shared across layout & SEO routes) */
export type TabKey =
  | "overview"
  | "personal"
  | "cross"
  | "living-chart"
  | "bazi"
  | "ziwei"
  | "iching"
  | "natal"
  | "humandesign"
  | "kabbalah"
  | "tarot"
  | "runes"
  | "liuyao"
  | "kline"
  | "timing"
  | "compat"
  | "tools"
  | "crystal"
  | "bindrune"
  | "naming";

/** Six-axis behavior & temperament vector (used across computational metaphysics & psych DBs) */
export type BehaviorAxisId = "O" | "C" | "E" | "A" | "S" | "R";

export type AxisVector = Record<BehaviorAxisId, number>;
