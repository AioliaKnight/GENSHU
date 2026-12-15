import { TAROT_78_DECK, type TarotCardDef } from "../data/tarot78DB";

/**
 * Tarot Two-Path Decision Spread (A vs B 二擇一決策對照牌陣)
 * & 78-Card Deck Structural Diagnostics (四元素佔比、大阿爾克那命運權重、宮廷牌人際權重).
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
  elements: Record<"火" | "土" | "風" | "水", number>;
  dominantElement: "火" | "土" | "風" | "水";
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

function normalizeElement(raw: string): "火" | "土" | "風" | "水" {
  if (raw.includes("火")) return "火";
  if (raw.includes("土")) return "土";
  if (raw.includes("風") || raw.includes("风")) return "風";
  return "水";
}

function isCourtCard(card: TarotCardDef): boolean {
  return /(侍者|騎士|皇后|國王|Page|Knight|Queen|King)/.test(`${card.name} ${card.nameEn}`);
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
    const base = item.isReversed ? -12 : 16;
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

  const pathAScore = Math.max(
    18,
    Math.min(96, 62 + slots[1].scoreImpact + Math.round(slots[2].scoreImpact * 1.25))
  );
  const pathBScore = Math.max(
    18,
    Math.min(96, 62 + slots[3].scoreImpact + Math.round(slots[4].scoreImpact * 1.25))
  );

  let recommendedPath: TwoPathDecisionResult["recommendedPath"] = "balanced";
  if (pathAScore - pathBScore >= 8) recommendedPath = "optionA";
  else if (pathBScore - pathAScore >= 8) recommendedPath = "optionB";

  const verdictSummary =
    recommendedPath === "optionA"
      ? `綜合展開動能與落地結果，【${optA}】（${pathAScore} 分）顯著優於【${optB}】（${pathBScore} 分）；建議優先推進 A 案，並留意盲點牌「${slots[5].card.name}」的提醒。`
      : recommendedPath === "optionB"
      ? `綜合展開動能與落地結果，【${optB}】（${pathBScore} 分）顯著優於【${optA}】（${pathAScore} 分）；建議優先採納 B 案，並結合建議牌「${slots[6].card.name}」穩步落地。`
      : `兩條路徑得分相當（${optA} ${pathAScore} 分 vs ${optB} ${pathBScore} 分），代表兩案皆可行但風格不同，決策關鍵在於核心現況「${slots[0].card.name}」與建議牌「${slots[6].card.name}」。`;

  // Deck structural diagnostics
  const elements: Record<"火" | "土" | "風" | "水", number> = { 火: 0, 土: 0, 風: 0, 水: 0 };
  let majorCount = 0;
  let courtCount = 0;
  for (const s of slots) {
    elements[normalizeElement(s.card.element)]++;
    if (s.card.suit === "major") majorCount++;
    if (isCourtCard(s.card)) courtCount++;
  }
  const dominantElement = (Object.entries(elements).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "火") as "火" | "土" | "風" | "水";
  const majorRatioPct = Math.round((majorCount / slots.length) * 100);
  const courtRatioPct = Math.round((courtCount / slots.length) * 100);

  const structureNote =
    majorCount >= 4
      ? `大阿爾克那佔比高達 ${majorRatioPct}%，此決定屬於牽動長線格局的關鍵轉折點，宜從長期願景出發。`
      : courtCount >= 3
      ? `宮廷牌佔比達 ${courtRatioPct}%，此案勝負高度受「關鍵人物態度與人際協作」影響，優先搞定核心溝通對象。`
      : `牌陣以「${dominantElement}元素」為主導（${elements[dominantElement]}/7 張），主導權掌握在你自己的具體行動節奏之中。`;

  return {
    question: q,
    optionA: optA,
    optionB: optB,
    slots,
    pathAScore,
    pathBScore,
    recommendedPath,
    verdictSummary,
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
