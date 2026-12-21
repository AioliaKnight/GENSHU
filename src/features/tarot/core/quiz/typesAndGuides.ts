
export type AcademyQuizMode =
  | "visual"
  | "reversed"
  | "combo"
  | "scenario"
  | "symbol"
  | "position"
  | "court"
  | "triple"
  | "intruder"
  | "lightning"
  | "sprint";

export type AcademyDifficulty = "standard" | "advanced" | "master";

export interface AcademyScenarioQuestion {
  id: string;
  difficulty: "advanced" | "master";
  category: string;
  scenario: string;
  cardId: string;
  reversed: boolean;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyComboQuestion {
  id: string;
  difficulty: "advanced" | "master";
  spreadContext: string;
  cardAId: string;
  cardAReversed?: boolean;
  cardBId: string;
  cardBReversed?: boolean;
  question: string;
  options: string[];
  correctIndex: number;
  /** Optional index of a reasonable single-card / partial link that should NOT be marked wrong */
  partialIndex?: number;
  partialNote?: string;
  explanation: string;
}

export interface AcademyMasteryQuestion {
  id: string;
  difficulty: "advanced" | "master";
  category: string;
  cardId: string;
  reversed?: boolean;
  contextBox?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademySymbolQuestion {
  id: string;
  difficulty: "advanced" | "master";
  category: "圖像象徵" | "星象對應" | "卡巴拉與數字";
  cardId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MINOR_NUMEROLOGY_GUIDE: Array<{
  num: string;
  title: string;
  essence: string;
}> = [
  { num: "Ace", title: "種子與起點", essence: "純粹元素能量初次湧現，象徵新契機與靈感火花。" },
  { num: "II", title: "平衡與抉擇", essence: "二元互動、對等連結，或站在十字路口的權衡。" },
  { num: "III", title: "擴展與初成", essence: "能量向外生長，合作成形、初見成果或情緒外溢。" },
  { num: "IV", title: "穩固與停駐", essence: "建立秩序與安全邊界，也可能陷入安逸或停滯。" },
  { num: "V", title: "張力與考驗", essence: "打破舒適圈的摩擦、失落或競爭，逼出真正成長。" },
  { num: "VI", title: "調和與流動", essence: "歷經考驗後的修復、互惠、回憶或階段性勝利。" },
  { num: "VII", title: "覺察與策略", essence: "向內檢視動機、測試界線，需要智慧而非蠻力。" },
  { num: "VIII", title: "專注與推進", essence: "力量集中、技藝精進、快速流動或看見自設枷鎖。" },
  { num: "IX", title: "成熟與獨處", essence: "接近圓滿前的最後沉澱，收穫個人豐盛或直面焦慮。" },
  { num: "X", title: "圓滿與轉化", essence: "週期抵達極致——可能是豐收圓滿，也可能是卸下重擔的終點。" },
];

export const COURT_ROLES_GUIDE: Array<{
  rank: string;
  role: string;
  energy: string;
}> = [
  { rank: "侍者 Page", role: "學習者與訊息", energy: "好奇心、新消息、剛起步的探索態度。" },
  { rank: "騎士 Knight", role: "行動者與推進", energy: "全速投入、追求目標、帶著鮮明個性的移動力。" },
  { rank: "皇后 Queen", role: "滋養者與內在掌握", energy: "成熟包容、直覺感知、由內而外自然散發的影響力。" },
  { rank: "國王 King", role: "掌舵者與現實架構", energy: "高度自律、決策承擔、將元素落實為穩定秩序的能力。" },
];

export const ELEMENT_SYNERGY_GUIDE: Array<{
  pair: string;
  dynamic: string;
  readingTip: string;
}> = [
  {
    pair: "火（權杖）× 風（寶劍）",
    dynamic: "相互助燃・加速推進",
    readingTip: "點子與行動力兼具，適合衝刺與決策，但要留意過快忽略細節。",
  },
  {
    pair: "水（聖杯）× 土（錢幣）",
    dynamic: "彼此滋養・穩健落地",
    readingTip: "情感與現實能相互支持，適合經營長期關係、財務與生活節奏。",
  },
  {
    pair: "火（權杖）× 水（聖杯）",
    dynamic: "冷熱拉扯・情緒蒸騰",
    readingTip: "想行動卻被感受牽絆，或過度熱情嚇到對方；先安撫情緒再推進。",
  },
  {
    pair: "風（寶劍）× 土（錢幣）",
    dynamic: "理想與現實的校準",
    readingTip: "想法很多但落地較慢，建議把抽象計畫拆成今天就能做的一小步。",
  },
];

/** 16 curated high-difficulty scenario questions with plausible distractors */

export function getAcademyMasteryTitle(correct: number): {
  title: string;
  nextGoal: number;
  tierIndex: number;
} {
  if (correct >= 60) return { title: "玄樞塔羅大師", nextGoal: 60, tierIndex: 4 };
  if (correct >= 30) return { title: "偉特解讀師", nextGoal: 60, tierIndex: 3 };
  if (correct >= 12) return { title: "牌面覺察師", nextGoal: 30, tierIndex: 2 };
  return { title: "見習觀星者", nextGoal: 12, tierIndex: 1 };
}


export interface AcademyTripleCardSlot {
  cardId: string;
  position: string;
  reversed?: boolean;
}

export interface AcademyTripleQuestion {
  id: string;
  difficulty: "advanced" | "master";
  spreadTitle: string;
  context: string;
  cards: [AcademyTripleCardSlot, AcademyTripleCardSlot, AcademyTripleCardSlot];
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  /** Optional index of a reasonable single-card / partial link that should NOT be marked wrong */
  partialIndex?: number;
  partialNote?: string;
  explanation: string;
}

/** Deterministic option shuffle so learners cannot memorize A/B/C/D positions */
export function shuffleOptionsDeterministic<T>(
  options: readonly T[],
  correctIndex: number,
  seed: number,
  partialIndex?: number
): { options: T[]; correctIndex: number; partialIndex?: number } {
  const indexed = options.map((opt, idx) => ({
    opt,
    isCorrect: idx === correctIndex,
    isPartial: partialIndex !== undefined && idx === partialIndex,
    weight: ((idx + 1) * 2654435761 + seed * 1597334677) >>> 0,
  }));
  indexed.sort((a, b) => a.weight - b.weight);
  const nextPartial = indexed.findIndex((item) => item.isPartial);
  return {
    options: indexed.map((item) => item.opt),
    correctIndex: indexed.findIndex((item) => item.isCorrect),
    partialIndex: nextPartial >= 0 ? nextPartial : undefined,
  };
}

/** 10 Length-Balanced 3-Card Spread Synthesis Questions (Past/Present/Future, Situation/Action/Outcome, Mind/Body/Spirit) */
