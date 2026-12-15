export const BENEFIC_MINOR_SET = new Set([
  "左輔",
  "右弼",
  "文昌",
  "文曲",
  "天魁",
  "天鉞",
  "祿存",
  "天馬",
]);

export const MALEFIC_MINOR_SET = new Set([
  "擎羊",
  "陀羅",
  "火星",
  "鈴星",
  "地空",
  "地劫",
]);

export const PALACE_MEANING: Record<string, string> = {
  命宮: "核心性格、思維底色與人生主軸",
  兄弟宮: "手足、核心合夥人與現金流儲備",
  夫妻宮: "伴侶互動模式、合作關係與情感需求",
  子女宮: "晚輩、投資合夥與創意延伸",
  財帛宮: "賺錢方式、理財習慣與現金流動",
  疾厄宮: "體質傾向、內在壓力與情緒暗面",
  遷移宮: "外在形象、出外發展與貴人機遇",
  僕役宮: "團隊、客戶群、下屬與廣義人脈",
  官祿宮: "事業發展、工作風格與社會地位",
  田宅宮: "不動產、資產沉澱與居家環境",
  福德宮: "精神享受、抗壓心態與決策格局",
  父母宮: "長輩、主管、法規與文書合約緣",
};

export const SHORT_PALACE_NAME: Record<string, string> = {
  命宮: "命宮",
  兄弟宮: "兄弟",
  夫妻宮: "夫妻",
  子女宮: "子女",
  財帛宮: "財帛",
  疾厄宮: "疾厄",
  遷移宮: "遷移",
  僕役宮: "僕役",
  官祿宮: "官祿",
  田宅宮: "田宅",
  福德宮: "福德",
  父母宮: "父母",
};

// Exact clockwise 12-palace cycle order
export const CLOCKWISE_SINGLE = [
  "命",
  "父",
  "福",
  "田",
  "官",
  "僕",
  "遷",
  "疾",
  "財",
  "子",
  "夫",
  "兄",
];

export const SIHUA_BADGE: Record<string, string> = {
  祿: "pill-jade",
  權: "pill-gold",
  科: "pill-indigo",
  忌: "pill-cinnabar",
};

/**
 * Inner-border anchor coordinates (in 0..100 SVG space) for each Earthly Branch on the 4x4 grid.
 * Lines stay strictly inside the 2x2 center palace [25..75] x [25..75] without covering outer stars!
 */
export const BRANCH_ANCHOR: Record<string, { x: number; y: number }> = {
  巳: { x: 25, y: 25 },
  午: { x: 37.5, y: 25 },
  未: { x: 62.5, y: 25 },
  申: { x: 75, y: 25 },
  辰: { x: 25, y: 37.5 },
  酉: { x: 75, y: 37.5 },
  卯: { x: 25, y: 62.5 },
  戌: { x: 75, y: 62.5 },
  寅: { x: 25, y: 75 },
  丑: { x: 37.5, y: 75 },
  子: { x: 62.5, y: 75 },
  亥: { x: 75, y: 75 },
};

export const POPULAR_PALACE_ORDER = [
  "命宮",
  "財帛宮",
  "官祿宮",
  "夫妻宮",
  "遷移宮",
  "福德宮",
  "田宅宮",
  "疾厄宮",
  "僕役宮",
  "子女宮",
  "兄弟宮",
  "父母宮",
];

export type LayerMode = "natal" | "decadal" | "yearly";
export type DeepStudioTab = "six_domains" | "flying_timing" | "classics";
export type FlyingScope = "ming" | "decadal" | "yearly";

export function normalizePalaceKey(name: string): string {
  return name.endsWith("宮") ? name : `${name}宮`;
}

export function shortPalaceLabel(name: string): string {
  const norm = normalizePalaceKey(name);
  return SHORT_PALACE_NAME[norm] || name.replace(/宮$/, "");
}

export function getOverlayRole(
  layerMode: LayerMode,
  pIdx: number,
  decadalMingIdx: number,
  yearlyMingIdx: number
): { label: string; tone: string } | null {
  if (layerMode === "decadal") {
    const offset = (pIdx - decadalMingIdx + 12) % 12;
    const role = CLOCKWISE_SINGLE[offset];
    return {
      label: `限${role}`,
      tone: offset === 0 ? "pill-gold" : "pill-gold",
    };
  }
  if (layerMode === "yearly") {
    const offset = (pIdx - yearlyMingIdx + 12) % 12;
    const role = CLOCKWISE_SINGLE[offset];
    return {
      label: `流${role}`,
      tone: offset === 0 ? "pill-jade" : "pill-jade",
    };
  }
  return null;
}
