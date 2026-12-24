/**
 * Shared Earth-Branch interaction table.
 * Canonical pairs for 同支／六合／三合／六沖／刑（自刑・相刑・三刑）／害／破.
 * Engines and narrative DBs must consume this table instead of falling back to 平穩.
 */

export type EarthBranchRelationKind =
  | "同支"
  | "六合"
  | "三合"
  | "六沖"
  | "刑"
  | "害"
  | "破"
  | "平穩";

export interface EarthBranchRelation {
  kind: EarthBranchRelationKind;
  label: string;
  selfXing: boolean;
  clash: boolean;
  combine: boolean;
  friction: boolean;
}

const LIU_HE: [string, string, string][] = [
  ["子", "丑", "子丑六合"],
  ["寅", "亥", "寅亥六合"],
  ["卯", "戌", "卯戌六合"],
  ["辰", "酉", "辰酉六合"],
  ["巳", "申", "巳申六合"],
  ["午", "未", "午未六合"],
];

const SAN_HE_GROUPS: { branches: [string, string, string]; label: string }[] = [
  { branches: ["申", "子", "辰"], label: "申子辰三合" },
  { branches: ["亥", "卯", "未"], label: "亥卯未三合" },
  { branches: ["寅", "午", "戌"], label: "寅午戌三合" },
  { branches: ["巳", "酉", "丑"], label: "巳酉丑三合" },
];

const LIU_CHONG: [string, string][] = [
  ["子", "午"],
  ["丑", "未"],
  ["寅", "申"],
  ["卯", "酉"],
  ["辰", "戌"],
  ["巳", "亥"],
];

const LIU_HAI: [string, string][] = [
  ["子", "未"],
  ["丑", "午"],
  ["寅", "巳"],
  ["卯", "辰"],
  ["申", "亥"],
  ["酉", "戌"],
];

const XIANG_PO: [string, string][] = [
  ["子", "酉"],
  ["卯", "午"],
  ["辰", "丑"],
  ["未", "戌"],
  ["寅", "亥"],
  ["巳", "申"],
];

const SELF_XING = new Set(["辰", "午", "酉", "亥"]);

const XING_PAIRS: [string, string, string][] = [
  ["子", "卯", "子卯相刑"],
  ["寅", "巳", "寅巳相刑"],
  ["巳", "申", "巳申相刑"],
  ["寅", "申", "寅申相刑"],
  ["丑", "戌", "丑戌相刑"],
  ["戌", "未", "戌未相刑"],
  ["丑", "未", "丑未相刑"],
];

function samePair(a: string, b: string, pair: [string, string] | [string, string, string]): boolean {
  return (a === pair[0] && b === pair[1]) || (a === pair[1] && b === pair[0]);
}

export function isLiuHe(a: string, b: string): boolean {
  return LIU_HE.some((pair) => samePair(a, b, pair));
}

export function isLiuChong(a: string, b: string): boolean {
  return LIU_CHONG.some((pair) => samePair(a, b, pair));
}

export function isLiuHai(a: string, b: string): boolean {
  return LIU_HAI.some((pair) => samePair(a, b, pair));
}

export function isXiangPo(a: string, b: string): boolean {
  return XIANG_PO.some((pair) => samePair(a, b, pair));
}

export function isSanHePair(a: string, b: string): boolean {
  if (!a || !b || a === b) return false;
  return SAN_HE_GROUPS.some((g) => g.branches.includes(a) && g.branches.includes(b));
}

export function isXingRelation(a: string, b: string): boolean {
  if (!a || !b) return false;
  if (a === b && SELF_XING.has(a)) return true;
  return XING_PAIRS.some((pair) => samePair(a, b, pair));
}

export function xingLabel(a: string, b: string): string {
  if (a === b && SELF_XING.has(a)) return `${a}${b}自刑`;
  const hit = XING_PAIRS.find((pair) => samePair(a, b, pair));
  return hit?.[2] || `${a}${b}相刑`;
}

/**
 * Compatibility / narrative lookup.
 * Priority: 同支 → 六合 → 六沖 → 刑 → 害 → 破 → 三合 → 平穩.
 * 六合 stays ahead of 破／刑 so 寅亥、巳申 keep the established 六合 reading.
 */
export function classifyEarthBranchRelation(zA: string, zB: string): EarthBranchRelation {
  if (!zA || !zB) {
    return { kind: "平穩", label: "平穩無硬沖", selfXing: false, clash: false, combine: false, friction: false };
  }
  if (zA === zB) {
    const selfXing = SELF_XING.has(zA);
    return {
      kind: "同支",
      label: selfXing ? `同支【${zA}${zB}】並見自刑` : `同支【${zA}${zB}】`,
      selfXing,
      clash: false,
      combine: false,
      friction: selfXing,
    };
  }
  const liuHe = LIU_HE.find((pair) => samePair(zA, zB, pair));
  if (liuHe) {
    return { kind: "六合", label: liuHe[2], selfXing: false, clash: false, combine: true, friction: false };
  }
  if (isLiuChong(zA, zB)) {
    return { kind: "六沖", label: `${zA}${zB}六沖`, selfXing: false, clash: true, combine: false, friction: true };
  }
  if (isXingRelation(zA, zB)) {
    return { kind: "刑", label: xingLabel(zA, zB), selfXing: false, clash: false, combine: false, friction: true };
  }
  if (isLiuHai(zA, zB)) {
    return { kind: "害", label: `${zA}${zB}六害`, selfXing: false, clash: false, combine: false, friction: true };
  }
  if (isXiangPo(zA, zB)) {
    return { kind: "破", label: `${zA}${zB}相破`, selfXing: false, clash: false, combine: false, friction: true };
  }
  const tri = SAN_HE_GROUPS.find((g) => g.branches.includes(zA) && g.branches.includes(zB));
  if (tri) {
    return { kind: "三合", label: tri.label, selfXing: false, clash: false, combine: true, friction: false };
  }
  return {
    kind: "平穩",
    label: `日支【${zA}${zB}】平和並行`,
    selfXing: false,
    clash: false,
    combine: false,
    friction: false,
  };
}

export function isFrictionBranchRelation(kind: EarthBranchRelationKind): boolean {
  return kind === "六沖" || kind === "刑" || kind === "害" || kind === "破";
}

export function isCombineBranchRelation(kind: EarthBranchRelationKind): boolean {
  return kind === "六合" || kind === "三合";
}
