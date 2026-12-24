/**
 * 八字四態格局與通根沖衰。
 * 正格／假從／真從／專旺（曲直、炎上、稼穡、從革、潤下）。
 * 沖剋通根依 ConflictSeverityLevel 與柱距衰減，近柱權重大於年柱。
 */

import type { BaziResult, ElementName, PillarDetail } from "../types";
import {
  analyzeBaziBranchInteractions,
  type ConflictSeverityLevel,
} from "./baziInteractionsEngine";
import { ELEMENT_PRODUCED_BY, GAN_ELEMENT } from "./baziClassicsAndRules";
import { composeBaziPatternProse } from "./classicalProseComposer";

export const BAZI_DAY_MASTER_STRONG_THRESHOLD = 50;

export type BaziPatternStateKind = "正格" | "假從" | "真從" | "專旺";

export type BaziZhuanWangName = "曲直" | "炎上" | "稼穡" | "從革" | "潤下";

export interface BaziPatternState {
  kind: BaziPatternStateKind;
  zhuanWangName?: BaziZhuanWangName;
  rootScore: number;
  clashDecay: number;
  note: string;
  lifeInterpretation?: string;
  classicalCitation?: {
    citationLabel: string;
    bookTitle: string;
    originalText: string;
    plainReading: string;
  };
}

const ZHUAN_WANG_BY_ELEMENT: Record<ElementName, BaziZhuanWangName> = {
  木: "曲直",
  火: "炎上",
  土: "稼穡",
  金: "從革",
  水: "潤下",
};

const PILLAR_DISTANCE_WEIGHT = [0.7, 1.15, 1.25, 1.05]; // 年、月、日、時：鄰月／日時權重大於年柱

function clashDecayFactor(level: ConflictSeverityLevel | undefined): number {
  if (level === 3) return 0.35;
  if (level === 2) return 0.55;
  if (level === 1) return 0.8;
  return 1;
}

export function computeClashRootDecay(
  pillars: PillarDetail[],
  dayMasterElement: ElementName,
  resourceElement: ElementName,
): { rootScore: number; clashDecay: number; deDiCount: number } {
  const branches = pillars.map((p) => p.zhi);
  const report = analyzeBaziBranchInteractions(branches);
  const clashByBranch = new Map<string, ConflictSeverityLevel>();
  for (const tension of report.tensions) {
    if (tension.kind !== "六沖" && tension.kind !== "相刑") continue;
    const level = tension.severityLevel ?? 1;
    for (const b of tension.branches) {
      const prev = clashByBranch.get(b);
      if (!prev || level > prev) clashByBranch.set(b, level);
    }
  }

  let rootScore = 0;
  let rawRoots = 0;
  let decayedRoots = 0;
  pillars.forEach((p, idx) => {
    const isRoot =
      p.zhiElement === dayMasterElement ||
      p.zhiElement === resourceElement ||
      p.hiddenStems.some((h) => h.element === dayMasterElement);
    if (!isRoot) return;
    rawRoots += 1;
    const distW = PILLAR_DISTANCE_WEIGHT[idx] ?? 1;
    const decay = clashDecayFactor(clashByBranch.get(p.zhi));
    const contrib = distW * decay;
    rootScore += contrib;
    decayedRoots += decay;
  });

  const clashDecay = rawRoots === 0 ? 0 : Number((1 - decayedRoots / rawRoots).toFixed(3));
  const deDiCount = Math.max(0, Math.round(rootScore));
  return { rootScore: Number(rootScore.toFixed(3)), clashDecay, deDiCount };
}

export function classifyBaziPatternState(params: {
  dayGan: string;
  monthZhi: string;
  strengthScore: number;
  deLing: boolean;
  deDiCount: number;
  deShiCount: number;
  rootScore: number;
  clashDecay: number;
  elementPct: Record<ElementName, number>;
}): BaziPatternState {
  const dmEl = GAN_ELEMENT[params.dayGan];
  const resourceEl = ELEMENT_PRODUCED_BY[dmEl];
  const selfShare = (params.elementPct[dmEl] ?? 0) + (params.elementPct[resourceEl] ?? 0);
  const zhuanWangName = ZHUAN_WANG_BY_ELEMENT[dmEl];

  const isZhuanWang =
    params.strengthScore >= 78 &&
    params.deLing &&
    params.rootScore >= 2.4 &&
    selfShare >= 68 &&
    params.clashDecay < 0.45;

  const fingerprint = `${params.dayGan}|${params.monthZhi}|${params.strengthScore}|${params.rootScore}|${params.clashDecay}`;

  if (isZhuanWang) {
    const base: BaziPatternState = {
      kind: "專旺",
      zhuanWangName,
      rootScore: params.rootScore,
      clashDecay: params.clashDecay,
      note: `日主${dmEl}當令通根且同類成勢，格局歸入專旺「${zhuanWangName}」。`,
    };
    return { ...base, ...composeBaziPatternProse({ patternState: base, fingerprint, dayMasterLabel: `${params.dayGan}${dmEl}` }) };
  }

  const isTrueFollow =
    params.strengthScore < 16 && params.deDiCount === 0 && !params.deLing && params.deShiCount === 0 && params.rootScore < 0.2;

  if (isTrueFollow) {
    const base: BaziPatternState = {
      kind: "真從",
      rootScore: params.rootScore,
      clashDecay: params.clashDecay,
      note: "日主無根、失令、無比劫印綬透出，從其旺勢。",
    };
    return { ...base, ...composeBaziPatternProse({ patternState: base, fingerprint, dayMasterLabel: `${params.dayGan}${dmEl}` }) };
  }

  const isJiaFollow =
    params.strengthScore < 28 &&
    !params.deLing &&
    params.rootScore > 0 &&
    params.rootScore < 1.15 &&
    params.deShiCount <= 1;

  if (isJiaFollow) {
    const base: BaziPatternState = {
      kind: "假從",
      rootScore: params.rootScore,
      clashDecay: params.clashDecay,
      note: "日主偏弱仍帶微根或輕透，從勢未純，先以假從觀察。",
    };
    return { ...base, ...composeBaziPatternProse({ patternState: base, fingerprint, dayMasterLabel: `${params.dayGan}${dmEl}` }) };
  }

  const base: BaziPatternState = {
    kind: "正格",
    rootScore: params.rootScore,
    clashDecay: params.clashDecay,
    note: "日主仍有自立條件，以正格扶抑調候為主。",
  };
  return { ...base, ...composeBaziPatternProse({ patternState: base, fingerprint, dayMasterLabel: `${params.dayGan}${dmEl}` }) };
}

export function isDayMasterStrong(score: number): boolean {
  return score >= BAZI_DAY_MASTER_STRONG_THRESHOLD;
}

export type { BaziResult };
