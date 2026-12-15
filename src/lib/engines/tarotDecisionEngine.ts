import { TAROT_78_DECK, type TarotCardDef } from "../data/tarot78DB";
import {
  buildTarotBlindspotAction,
  describeTarotElementContrast,
  type TarotElement4,
} from "../data/actionAndNarrativePlaybookDB";

/**
 * Tarot Two-Path Decision Spread (A vs B 二擇一決策對照牌陣)
 * & 78-Card Deck Structural Diagnostics (四元素佔比、元素相生協同、大阿爾克那命運權重、宮廷牌人際權重).
 */

export interface DecisionSpreadCardSlot {
  slotIndex: number; // 0..6
  role: string;
  track: "core" | "pathA" | "pathB" | "blindspot" | "advice";
  card: TarotCardDef;
  isReversed: boolean;
  scoreImpact: number;
  reading: string;
}

export interface TarotDeckDiagnostics {
  elements: Record<TarotElement4, number>;
  dominantElement: TarotElement4;
  majorCount: number;
  majorRatioPct: number;
  courtCount: number;
  courtRatioPct: number;
  structureNote: string;
}

export interface TwoPathDecisionResult {
  question: string;
  optionA: string;
  optionB: string;
  slots: DecisionSpreadCardSlot[];
  pathAScore: number;
  pathBScore: number;
  recommendedPath: "optionA" | "optionB" | "balanced";
  verdictSummary: string;
  /** v9.69: Path A vs B elemental tempo comparison & concrete blindspot mitigation */
  elementContrast?: string;
  blindspotAction?: string;
  diagnostics: TarotDeckDiagnostics;
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function nextRand(state: { s: number }): number {
  state.s = (Math.imul(state.s, 1664525) + 1013904223) >>> 0;
  return state.s / 4294967296;
}

function normalizeElement(raw: string): TarotElement4 {
  if (raw.includes("火")) return "火";
  if (raw.includes("土")) return "土";
  if (raw.includes("風") || raw.includes("风")) return "風";
  return "水";
}

function isCourtCard(card: TarotCardDef): boolean {
  return /(侍者|騎士|皇后|國王|Page|Knight|Queen|King)/.test(`${card.name} ${card.nameEn}`);
}

/**
 * Classical Golden Dawn Elemental Dignity synergy between two cards:
 * - Same element: +4 (coherent momentum)
 * - Friendly pairs (Fire-Air, Water-Earth): +3 (mutual reinforcement)
 * - Opposing pairs (Fire-Water, Air-Earth): -3 (internal friction)
 * - Neutral pairs (Fire-Earth, Water-Air): +1 (balanced tension)
 */
function computeElementalSynergy(el1: TarotElement4, el2: TarotElement4): number {
  if (el1 === el2) return 4;
  const pair = [el1, el2].sort().join("-");
  if (pair === "火-風" || pair === "土-水") return 3;
  if (pair === "水-火" || pair === "土-風") return -3;
  return 1;
}

export function castTwoPathDecisionSpread(
  question: string,
  optionA: string,
  optionB: string,
  seedNum = 1
): TwoPathDecisionResult {
  const q = question.trim() || "現階段最關鍵的二擇一方向";
  const optA = optionA.trim() || "方案 A（積極轉向）";
  const optB = optionB.trim() || "方案 B（穩健深耕）";

  const rng = { s: hashSeed(`${q}|${optA}|${optB}|${seedNum}`) };
  const pool = [...TAROT_78_DECK];
  const drawn: { card: TarotCardDef; isReversed: boolean }[] = [];

  for (let i = 0; i < 7 && pool.length > 0; i++) {
    const idx = Math.floor(nextRand(rng) * pool.length);
    const [card] = pool.splice(idx, 1);
    const isReversed = nextRand(rng) < 0.34;
    drawn.push({ card, isReversed });
  }

  const slotDefs: { role: string; track: DecisionSpreadCardSlot["track"] }[] = [
    { role: "核心現況", track: "core" },
    { role: `選「${optA}」的過程`, track: "pathA" },
    { role: `選「${optA}」的結果`, track: "pathA" },
    { role: `選「${optB}」的過程`, track: "pathB" },
    { role: `選「${optB}」的結果`, track: "pathB" },
    { role: "隱藏盲點與變數", track: "blindspot" },
    { role: "最高決策建議", track: "advice" },
  ];

  const slots: DecisionSpreadCardSlot[] = drawn.map((item, i) => {
    const def = slotDefs[i];
    const base = item.isReversed ? -11 : 15;
    const majorBonus = item.card.suit === "major" ? (item.isReversed ? -4 : 6) : 0;
    const scoreImpact = base + majorBonus;
    const reading = item.isReversed
      ? `【逆位】${item.card.reversedMeaning}`
      : `【正位】${item.card.uprightMeaning}`;
    return {
      slotIndex: i,
      role: def.role,
      track: def.track,
      card: item.card,
      isReversed: item.isReversed,
      scoreImpact,
      reading,
    };
  });

  // Elemental dignity synergy between Process → Outcome and Outcome → Advice
  const elA1 = normalizeElement(slots[1].card.element);
  const elA2 = normalizeElement(slots[2].card.element);
  const elB1 = normalizeElement(slots[3].card.element);
  const elB2 = normalizeElement(slots[4].card.element);
  const elAdvice = normalizeElement(slots[6].card.element);
  const elBlindspot = normalizeElement(slots[5].card.element);

  const synergyA =
    computeElementalSynergy(elA1, elA2) + (elA2 === elAdvice ? 3 : 0);
  const synergyB =
    computeElementalSynergy(elB1, elB2) + (elB2 === elAdvice ? 3 : 0);

  const pathAScore = Math.max(
    18,
    Math.min(96, 60 + slots[1].scoreImpact + Math.round(slots[2].scoreImpact * 1.25) + synergyA)
  );
  const pathBScore = Math.max(
    18,
    Math.min(96, 60 + slots[3].scoreImpact + Math.round(slots[4].scoreImpact * 1.25) + synergyB)
  );

  const gap = Math.abs(pathAScore - pathBScore);
  let recommendedPath: TwoPathDecisionResult["recommendedPath"] = "balanced";
  if (pathAScore - pathBScore >= 8) recommendedPath = "optionA";
  else if (pathBScore - pathAScore >= 8) recommendedPath = "optionB";

  const verdictSummary =
    recommendedPath === "optionA"
      ? gap >= 20
        ? `【${optA}】（${pathAScore} 分）在過程動能與落地成果上全面領先【${optB}】（${pathBScore} 分），建議果斷鎖定 A 案並以建議牌「${slots[6].card.name}」作為推進準則。`
        : `【${optA}】（${pathAScore} 分）整體順風度優於【${optB}】（${pathBScore} 分）；優先推進 A 案的同時，記得針對盲點牌「${slots[5].card.name}」預留緩衝機制。`
      : recommendedPath === "optionB"
      ? gap >= 20
        ? `【${optB}】（${pathBScore} 分）在過程穩定度與最終回報上大幅勝出【${optA}】（${pathAScore} 分），建議集中資源走 B 案，並依建議牌「${slots[6].card.name}」穩步落地。`
        : `【${optB}】（${pathBScore} 分）綜合勝率高於【${optA}】（${pathAScore} 分）；採納 B 案較能守住節奏，並留意「${slots[5].card.name}」揭示的隱藏變數。`
      : `兩條路徑得分旗鼓相當（${optA} ${pathAScore} 分 vs ${optB} ${pathBScore} 分），代表兩案皆具可行性，取捨關鍵在於現況牌「${slots[0].card.name}」與建議牌「${slots[6].card.name}」哪一條更貼合你現階段的資源承載力。`;

  const elementContrast = describeTarotElementContrast(elA2, elB2);
  const blindspotAction = buildTarotBlindspotAction(
    slots[5].card.name,
    elBlindspot,
    slots[5].isReversed
  );

  // Deck structural diagnostics
  const elements: Record<TarotElement4, number> = { 火: 0, 土: 0, 風: 0, 水: 0 };
  let majorCount = 0;
  let courtCount = 0;
  for (const s of slots) {
    elements[normalizeElement(s.card.element)]++;
    if (s.card.suit === "major") majorCount++;
    if (isCourtCard(s.card)) courtCount++;
  }
  const dominantElement = (Object.entries(elements).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "火") as TarotElement4;
  const majorRatioPct = Math.round((majorCount / slots.length) * 100);
  const courtRatioPct = Math.round((courtCount / slots.length) * 100);

  const structureNote =
    majorCount >= 4
      ? `大阿爾克那佔比高達 ${majorRatioPct}%，此決定屬於牽動長線格局的關鍵轉折點，宜從三年以上的長期願景出發評估。`
      : courtCount >= 3
      ? `宮廷牌佔比達 ${courtRatioPct}%，此案勝負高度受「關鍵人物態度與協作默契」影響，優先對齊核心決策者的期待。`
      : `牌陣以「${dominantElement}元素」為主導（${elements[dominantElement]}/7 張），主導權掌握在你自身的具體執行節奏之中。`;

  return {
    question: q,
    optionA: optA,
    optionB: optB,
    slots,
    pathAScore,
    pathBScore,
    recommendedPath,
    verdictSummary,
    elementContrast,
    blindspotAction,
    diagnostics: {
      elements,
      dominantElement,
      majorCount,
      majorRatioPct,
      courtCount,
      courtRatioPct,
      structureNote,
    },
  };
}
