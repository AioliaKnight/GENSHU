/**
 * GENSHU | TAROT — Authentic Golden Dawn 36 Decans (Book T / Liber 777) &
 * 3-Card Elemental Dignities Engine (Pure TypeScript, Zero DOM/Server Dependencies)
 */

import type { TarotCardDef, TarotElement } from "@/lib/data/tarot78DB";

export type ChaldeanPlanet =
  | "火星"
  | "太陽"
  | "金星"
  | "水星"
  | "月亮"
  | "土星"
  | "木星";

export type ZodiacModality = "本位" | "固定" | "變動";

export interface GoldenDawnDecan {
  index: number; // 0..35 (0° Aries -> 360° Pisces)
  sign: string;
  signEn: string;
  signElement: TarotElement;
  modality: ZodiacModality;
  decanRoman: "I" | "II" | "III";
  degreeRange: "0°–10°" | "10°–20°" | "20°–30°";
  dateRange: string;
  /** Month-day start/end tuples for active Solar Decan matching */
  startMD: [number, number];
  endMD: [number, number];
  cardId: string;
  ruler: ChaldeanPlanet;
  signMajorId: string;
  rulerMajorId: string;
  bookTTitle: string;
  bookTTitleEn: string;
  essence: string;
}

const PLANET_MAJOR_MAP: Record<ChaldeanPlanet, string> = {
  火星: "major-16",
  太陽: "major-19",
  金星: "major-3",
  水星: "major-1",
  月亮: "major-2",
  土星: "major-21",
  木星: "major-10",
};

interface DecanSeed {
  sign: string;
  signEn: string;
  signElement: TarotElement;
  modality: ZodiacModality;
  signMajorId: string;
  decanRoman: "I" | "II" | "III";
  degreeRange: "0°–10°" | "10°–20°" | "20°–30°";
  dateRange: string;
  startMD: [number, number];
  endMD: [number, number];
  cardId: string;
  ruler: ChaldeanPlanet;
  bookTTitle: string;
  bookTTitleEn: string;
  essence: string;
}

const DECAN_SEEDS: DecanSeed[] = [
  // Aries (Fire, Cardinal)
  { sign: "白羊座", signEn: "Aries", signElement: "火", modality: "本位", signMajorId: "major-4", decanRoman: "I", degreeRange: "0°–10°", dateRange: "3/21–3/30", startMD: [3, 21], endMD: [3, 30], cardId: "wands-2", ruler: "火星", bookTTitle: "主宰之主", bookTTitleEn: "Lord of Dominion", essence: "火星入白羊初度，意志破土而出，掌握主導權與藍圖規劃。" },
  { sign: "白羊座", signEn: "Aries", signElement: "火", modality: "本位", signMajorId: "major-4", decanRoman: "II", degreeRange: "10°–20°", dateRange: "3/31–4/9", startMD: [3, 31], endMD: [4, 9], cardId: "wands-3", ruler: "太陽", bookTTitle: "確立之力", bookTTitleEn: "Lord of Established Strength", essence: "太陽曜升於白羊，視野外展、遠洋貿易與合作初見成效。" },
  { sign: "白羊座", signEn: "Aries", signElement: "火", modality: "本位", signMajorId: "major-4", decanRoman: "III", degreeRange: "20°–30°", dateRange: "4/10–4/19", startMD: [4, 10], endMD: [4, 19], cardId: "wands-4", ruler: "金星", bookTTitle: "圓滿之作", bookTTitleEn: "Lord of Perfected Work", essence: "金星柔化白羊烈火，將開創熱情轉化為階段性慶典與安居之所。" },

  // Taurus (Earth, Fixed)
  { sign: "金牛座", signEn: "Taurus", signElement: "土", modality: "固定", signMajorId: "major-5", decanRoman: "I", degreeRange: "0°–10°", dateRange: "4/20–4/29", startMD: [4, 20], endMD: [4, 29], cardId: "pentacles-5", ruler: "水星", bookTTitle: "物質困頓", bookTTitleEn: "Lord of Material Trouble", essence: "水星在固土中思慮過載，提醒在匱乏焦慮裡看見近在咫尺的援助。" },
  { sign: "金牛座", signEn: "Taurus", signElement: "土", modality: "固定", signMajorId: "major-5", decanRoman: "II", degreeRange: "10°–20°", dateRange: "4/30–5/9", startMD: [4, 30], endMD: [5, 9], cardId: "pentacles-6", ruler: "月亮", bookTTitle: "物質成功", bookTTitleEn: "Lord of Material Success", essence: "月亮曜升於金牛，資源流動平衡，施與受皆得其所。" },
  { sign: "金牛座", signEn: "Taurus", signElement: "土", modality: "固定", signMajorId: "major-5", decanRoman: "III", degreeRange: "20°–30°", dateRange: "5/10–5/20", startMD: [5, 10], endMD: [5, 20], cardId: "pentacles-7", ruler: "土星", bookTTitle: "未竟之成", bookTTitleEn: "Lord of Success Unfulfilled", essence: "土星延緩收成節奏，考驗耐心評估長期耕耘是否需要微調。" },

  // Gemini (Air, Mutable)
  { sign: "雙子座", signEn: "Gemini", signElement: "風", modality: "變動", signMajorId: "major-6", decanRoman: "I", degreeRange: "0°–10°", dateRange: "5/21–5/30", startMD: [5, 21], endMD: [5, 30], cardId: "swords-8", ruler: "木星", bookTTitle: "受阻之力", bookTTitleEn: "Lord of Shortened Force", essence: "木星落陷雙子，想法過多反成自我設限，需拆解心智盲點。" },
  { sign: "雙子座", signEn: "Gemini", signElement: "風", modality: "變動", signMajorId: "major-6", decanRoman: "II", degreeRange: "10°–20°", dateRange: "5/31–6/9", startMD: [5, 31], endMD: [6, 9], cardId: "swords-9", ruler: "火星", bookTTitle: "絕望與殘酷", bookTTitleEn: "Lord of Despair & Cruelty", essence: "火星割裂雙子思緒，化作深夜反芻的焦慮，須區分現實與內心劇本。" },
  { sign: "雙子座", signEn: "Gemini", signElement: "風", modality: "變動", signMajorId: "major-6", decanRoman: "III", degreeRange: "20°–30°", dateRange: "6/10–6/20", startMD: [6, 10], endMD: [6, 20], cardId: "swords-10", ruler: "太陽", bookTTitle: "傾覆之局", bookTTitleEn: "Lord of Ruin", essence: "舊思維徹底終結，遠方天際已現微光，準備迎接全新週期。" },

  // Cancer (Water, Cardinal)
  { sign: "巨蟹座", signEn: "Cancer", signElement: "水", modality: "本位", signMajorId: "major-7", decanRoman: "I", degreeRange: "0°–10°", dateRange: "6/21–7/1", startMD: [6, 21], endMD: [7, 1], cardId: "cups-2", ruler: "金星", bookTTitle: "愛之主", bookTTitleEn: "Lord of Love", essence: "金星潤澤巨蟹初度，真誠情感交流、締約與彼此對等共鳴。" },
  { sign: "巨蟹座", signEn: "Cancer", signElement: "水", modality: "本位", signMajorId: "major-7", decanRoman: "II", degreeRange: "10°–20°", dateRange: "7/2–7/11", startMD: [7, 2], endMD: [7, 11], cardId: "cups-3", ruler: "水星", bookTTitle: "豐盛之主", bookTTitleEn: "Lord of Abundance", essence: "水星活絡巨蟹水象，化作同好歡聚、共享喜悅與人脈互助。" },
  { sign: "巨蟹座", signEn: "Cancer", signElement: "水", modality: "本位", signMajorId: "major-7", decanRoman: "III", degreeRange: "20°–30°", dateRange: "7/12–7/22", startMD: [7, 12], endMD: [7, 22], cardId: "cups-4", ruler: "月亮", bookTTitle: "奢享厭倦", bookTTitleEn: "Lord of Blended Pleasure", essence: "月亮在巨蟹滿溢後轉為倦怠內縮，提醒抬頭看見新遞來的契機。" },

  // Leo (Fire, Fixed)
  { sign: "獅子座", signEn: "Leo", signElement: "火", modality: "固定", signMajorId: "major-8", decanRoman: "I", degreeRange: "0°–10°", dateRange: "7/23–8/1", startMD: [7, 23], endMD: [8, 1], cardId: "wands-5", ruler: "土星", bookTTitle: "紛爭之主", bookTTitleEn: "Lord of Strife", essence: "土星壓制獅子烈火，激起觀點交鋒與良性角力，磨練真正實力。" },
  { sign: "獅子座", signEn: "Leo", signElement: "火", modality: "固定", signMajorId: "major-8", decanRoman: "II", degreeRange: "10°–20°", dateRange: "8/2–8/11", startMD: [8, 2], endMD: [8, 11], cardId: "wands-6", ruler: "木星", bookTTitle: "凱旋之主", bookTTitleEn: "Lord of Victory", essence: "木星放大獅子榮光，公開肯定、突破瓶頸與領袖魅力顯現。" },
  { sign: "獅子座", signEn: "Leo", signElement: "火", modality: "固定", signMajorId: "major-8", decanRoman: "III", degreeRange: "20°–30°", dateRange: "8/12–8/22", startMD: [8, 12], endMD: [8, 22], cardId: "wands-7", ruler: "火星", bookTTitle: "勇毅之主", bookTTitleEn: "Lord of Valour", essence: "火星賦予背水一戰的膽氣，站穩高地堅守立場與核心界線。" },

  // Virgo (Earth, Mutable)
  { sign: "處女座", signEn: "Virgo", signElement: "土", modality: "變動", signMajorId: "major-9", decanRoman: "I", degreeRange: "0°–10°", dateRange: "8/23–9/1", startMD: [8, 23], endMD: [9, 1], cardId: "pentacles-8", ruler: "太陽", bookTTitle: "審慎工藝", bookTTitleEn: "Lord of Prudence", essence: "太陽照亮處女細部工匠精神，專注打磨技藝與穩定累積複利。" },
  { sign: "處女座", signEn: "Virgo", signElement: "土", modality: "變動", signMajorId: "major-9", decanRoman: "II", degreeRange: "10°–20°", dateRange: "9/2–9/11", startMD: [9, 2], endMD: [9, 11], cardId: "pentacles-9", ruler: "金星", bookTTitle: "物質豐收", bookTTitleEn: "Lord of Material Gain", essence: "金星在精細耕耘後結出獨立富足之果，享有自律帶來的優雅餘裕。" },
  { sign: "處女座", signEn: "Virgo", signElement: "土", modality: "變動", signMajorId: "major-9", decanRoman: "III", degreeRange: "20°–30°", dateRange: "9/12–9/22", startMD: [9, 12], endMD: [9, 22], cardId: "pentacles-10", ruler: "水星", bookTTitle: "世家財富", bookTTitleEn: "Lord of Wealth", essence: "水星入廟曜升於處女，制度、資產與跨世代傳承臻於完整。" },

  // Libra (Air, Cardinal)
  { sign: "天秤座", signEn: "Libra", signElement: "風", modality: "本位", signMajorId: "major-11", decanRoman: "I", degreeRange: "0°–10°", dateRange: "9/23–10/2", startMD: [9, 23], endMD: [10, 2], cardId: "swords-2", ruler: "月亮", bookTTitle: "復歸平和", bookTTitleEn: "Lord of Peace Restored", essence: "月亮在天秤尋求暫時休兵，透過冷靜沉澱平衡理性與感性。" },
  { sign: "天秤座", signEn: "Libra", signElement: "風", modality: "本位", signMajorId: "major-11", decanRoman: "II", degreeRange: "10°–20°", dateRange: "10/3–10/12", startMD: [10, 3], endMD: [10, 12], cardId: "swords-3", ruler: "土星", bookTTitle: "悲傷之主", bookTTitleEn: "Lord of Sorrow", essence: "土星曜升於天秤，真相如利刃剖開粉飾，痛過之後方得清明。" },
  { sign: "天秤座", signEn: "Libra", signElement: "風", modality: "本位", signMajorId: "major-11", decanRoman: "III", degreeRange: "20°–30°", dateRange: "10/13–10/22", startMD: [10, 13], endMD: [10, 22], cardId: "swords-4", ruler: "木星", bookTTitle: "休戰喘息", bookTTitleEn: "Lord of Rest from Strife", essence: "木星提供策略性留白與修復期，退一步靜心整理再出發。" },

  // Scorpio (Water, Fixed)
  { sign: "天蠍座", signEn: "Scorpio", signElement: "水", modality: "固定", signMajorId: "major-13", decanRoman: "I", degreeRange: "0°–10°", dateRange: "10/23–11/1", startMD: [10, 23], endMD: [11, 1], cardId: "cups-5", ruler: "火星", bookTTitle: "失落之歡", bookTTitleEn: "Lord of Loss in Pleasure", essence: "火星入天蠍初度引發深刻失落感，轉身即可看見仍完好矗立的兩杯。" },
  { sign: "天蠍座", signEn: "Scorpio", signElement: "水", modality: "固定", signMajorId: "major-13", decanRoman: "II", degreeRange: "10°–20°", dateRange: "11/2–11/11", startMD: [11, 2], endMD: [11, 11], cardId: "cups-6", ruler: "太陽", bookTTitle: "純真愉悅", bookTTitleEn: "Lord of Pleasure", essence: "太陽照暖深水記憶，喚回赤子之心、舊情修復與純粹善意。" },
  { sign: "天蠍座", signEn: "Scorpio", signElement: "水", modality: "固定", signMajorId: "major-13", decanRoman: "III", degreeRange: "20°–30°", dateRange: "11/12–11/21", startMD: [11, 12], endMD: [11, 21], cardId: "cups-7", ruler: "金星", bookTTitle: "幻象沉溺", bookTTitleEn: "Lord of Illusory Success", essence: "金星在深水中激起繁多渴望與雲端選項，須篩選出真正可落地的一項。" },

  // Sagittarius (Fire, Mutable)
  { sign: "射手座", signEn: "Sagittarius", signElement: "火", modality: "變動", signMajorId: "major-14", decanRoman: "I", degreeRange: "0°–10°", dateRange: "11/22–12/1", startMD: [11, 22], endMD: [12, 1], cardId: "wands-8", ruler: "水星", bookTTitle: "迅捷之主", bookTTitleEn: "Lord of Swiftness", essence: "水星加持射手箭勢，訊息直達、局勢加速落地且毫無拖延。" },
  { sign: "射手座", signEn: "Sagittarius", signElement: "火", modality: "變動", signMajorId: "major-14", decanRoman: "II", degreeRange: "10°–20°", dateRange: "12/2–12/11", startMD: [12, 2], endMD: [12, 11], cardId: "wands-9", ruler: "月亮", bookTTitle: "堅韌之力", bookTTitleEn: "Lord of Great Strength", essence: "月亮帶來經歷風霜後的直覺警覺與韌性，最後一哩守成在望。" },
  { sign: "射手座", signEn: "Sagittarius", signElement: "火", modality: "變動", signMajorId: "major-14", decanRoman: "III", degreeRange: "20°–30°", dateRange: "12/12–12/21", startMD: [12, 12], endMD: [12, 21], cardId: "wands-10", ruler: "土星", bookTTitle: "重壓之主", bookTTitleEn: "Lord of Oppression", essence: "土星讓過多責任壓在單肩，提醒學會委派、減法與釋放超載。" },

  // Capricorn (Earth, Cardinal)
  { sign: "摩羯座", signEn: "Capricorn", signElement: "土", modality: "本位", signMajorId: "major-15", decanRoman: "I", degreeRange: "0°–10°", dateRange: "12/22–12/31", startMD: [12, 22], endMD: [12, 31], cardId: "pentacles-2", ruler: "木星", bookTTitle: "和諧變動", bookTTitleEn: "Lord of Harmonious Change", essence: "木星在摩羯中賦予彈性調度力，在變動浪潮裡維持動態平衡。" },
  { sign: "摩羯座", signEn: "Capricorn", signElement: "土", modality: "本位", signMajorId: "major-15", decanRoman: "II", degreeRange: "10°–20°", dateRange: "1/1–1/9", startMD: [1, 1], endMD: [1, 9], cardId: "pentacles-3", ruler: "火星", bookTTitle: "匠藝實作", bookTTitleEn: "Lord of Material Works", essence: "火星曜升摩羯，紀律行動與專業團隊協作打造可長可久的結構。" },
  { sign: "摩羯座", signEn: "Capricorn", signElement: "土", modality: "本位", signMajorId: "major-15", decanRoman: "III", degreeRange: "20°–30°", dateRange: "1/10–1/19", startMD: [1, 10], endMD: [1, 19], cardId: "pentacles-4", ruler: "太陽", bookTTitle: "世俗權力", bookTTitleEn: "Lord of Earthly Power", essence: "太陽穩固摩羯疆界，財務與秩序穩固，但需留意勿過度緊抓而僵化。" },

  // Aquarius (Air, Fixed)
  { sign: "水瓶座", signEn: "Aquarius", signElement: "風", modality: "固定", signMajorId: "major-17", decanRoman: "I", degreeRange: "0°–10°", dateRange: "1/20–1/29", startMD: [1, 20], endMD: [1, 29], cardId: "swords-5", ruler: "金星", bookTTitle: "敗局之主", bookTTitleEn: "Lord of Defeat", essence: "價值與立場拉鋸，提醒贏了爭辯卻輸了關係並非真正勝利。" },
  { sign: "水瓶座", signEn: "Aquarius", signElement: "風", modality: "固定", signMajorId: "major-17", decanRoman: "II", degreeRange: "10°–20°", dateRange: "1/30–2/8", startMD: [1, 30], endMD: [2, 8], cardId: "swords-6", ruler: "水星", bookTTitle: "真知渡海", bookTTitleEn: "Lord of Earned Success", essence: "水星在風象中展現冷靜客觀，帶著經驗告別動盪、航向平靜水域。" },
  { sign: "水瓶座", signEn: "Aquarius", signElement: "風", modality: "固定", signMajorId: "major-17", decanRoman: "III", degreeRange: "20°–30°", dateRange: "2/9–2/18", startMD: [2, 9], endMD: [2, 18], cardId: "swords-7", ruler: "月亮", bookTTitle: "隱策智謀", bookTTitleEn: "Lord of Unstable Effort", essence: "月亮在風象靈活變通，強調以策略與巧思突圍，並誠實檢視動機。" },

  // Pisces (Water, Mutable)
  { sign: "雙魚座", signEn: "Pisces", signElement: "水", modality: "變動", signMajorId: "major-18", decanRoman: "I", degreeRange: "0°–10°", dateRange: "2/19–2/28", startMD: [2, 19], endMD: [2, 28], cardId: "cups-8", ruler: "土星", bookTTitle: "捨離啟程", bookTTitleEn: "Lord of Abandoned Success", essence: "土星促使直面內在空缺，主動告別不再契合的舊局、追尋更高意義。" },
  { sign: "雙魚座", signEn: "Pisces", signElement: "水", modality: "變動", signMajorId: "major-18", decanRoman: "II", degreeRange: "10°–20°", dateRange: "3/1–3/10", startMD: [3, 1], endMD: [3, 10], cardId: "cups-9", ruler: "木星", bookTTitle: "物質圓滿", bookTTitleEn: "Lord of Material Happiness", essence: "木星入廟雙魚，心願達成、身心滿足並樂於分享福澤。" },
  { sign: "雙魚座", signEn: "Pisces", signElement: "水", modality: "變動", signMajorId: "major-18", decanRoman: "III", degreeRange: "20°–30°", dateRange: "3/11–3/20", startMD: [3, 11], endMD: [3, 20], cardId: "cups-10", ruler: "火星", bookTTitle: "永恆圓滿", bookTTitleEn: "Lord of Perfected Success", essence: "火星為黃道最終旬度注入守護行動力，成就情感歸屬與長久和諧。" },
];

export const GOLDEN_DAWN_36_DECANS: GoldenDawnDecan[] = DECAN_SEEDS.map(
  (seed, index) => ({
    ...seed,
    index,
    rulerMajorId: PLANET_MAJOR_MAP[seed.ruler],
  })
);

const DECAN_BY_CARD_MAP = new Map<string, GoldenDawnDecan>(
  GOLDEN_DAWN_36_DECANS.map((d) => [d.cardId, d])
);

export function getDecanByCardId(cardId: string): GoldenDawnDecan | undefined {
  return DECAN_BY_CARD_MAP.get(cardId);
}

/**
 * Returns the active Solar Decan for any local calendar date.
 */
export function getActiveDecanForDate(date: Date = new Date()): GoldenDawnDecan {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const md = m * 100 + d;
  // Handle leap day (2/29) smoothly under Pisces I
  const normalizedMd = md === 229 ? 228 : md;
  const found = GOLDEN_DAWN_36_DECANS.find((dec) => {
    const start = dec.startMD[0] * 100 + dec.startMD[1];
    const end = dec.endMD[0] * 100 + dec.endMD[1];
    return normalizedMd >= start && normalizedMd <= end;
  });
  return found || GOLDEN_DAWN_36_DECANS[0];
}

// --- Golden Dawn Elemental Dignities Engine (Book T / OOTK) ---

export type PairElementRelation = "same" | "friendly" | "neutral" | "enemy";

export interface PairDignityBreakdown {
  relation: PairElementRelation;
  score: number; // +1 friendly/same, 0 neutral, -1 enemy
  label: string;
  explanation: string;
}

export function evaluateElementPair(
  principal: TarotElement,
  neighbor: TarotElement
): PairDignityBreakdown {
  if (principal === neighbor) {
    return {
      relation: "same",
      score: 1,
      label: `同元共振（${principal} × ${neighbor}）`,
      explanation: `同為${principal}元素，直接疊加並強化主牌原有特質。`,
    };
  }
  const pair = new Set<TarotElement>([principal, neighbor]);
  if (pair.has("火") && pair.has("風")) {
    return {
      relation: "friendly",
      score: 1,
      label: "友善助燃（火 × 風）",
      explanation: "火風相生，鄰牌為主牌提供動能、清晰度與推進速度。",
    };
  }
  if (pair.has("水") && pair.has("土")) {
    return {
      relation: "friendly",
      score: 1,
      label: "友善滋養（水 × 土）",
      explanation: "水土相潤，鄰牌為主牌提供穩定根基、情感承托與落地力。",
    };
  }
  if (pair.has("火") && pair.has("水")) {
    return {
      relation: "enemy",
      score: -1,
      label: "對立相剋（火 × 水）",
      explanation: "火水互耗，行動衝動與情緒顧慮彼此牽制，容易減緩或蒸發主牌力道。",
    };
  }
  if (pair.has("風") && pair.has("土")) {
    return {
      relation: "enemy",
      score: -1,
      label: "對立拉扯（風 × 土）",
      explanation: "風土相抗，理念構想與現實結構存在摩擦，需花力氣協調落地。",
    };
  }
  return {
    relation: "neutral",
    score: 0,
    label: `中性並存（${principal} × ${neighbor}）`,
    explanation: "兩者既不相生亦不劇烈相剋，主牌依自身牌義獨立發揮。",
  };
}

export type DignityVerdict =
  | "well_dignified"
  | "supported"
  | "mixed_tension"
  | "neutral"
  | "weakened"
  | "ill_dignified";

export interface ThreeCardDignityReport {
  leftPair: PairDignityBreakdown;
  rightPair: PairDignityBreakdown;
  netScore: number; // -2..+2
  verdict: DignityVerdict;
  verdictLabel: string;
  verdictEn: string;
  flowSummary: string;
  practicalTip: string;
  decanResonances: string[];
}

export function evaluateThreeCardDignity(
  left: TarotCardDef,
  center: TarotCardDef,
  right: TarotCardDef,
  opts?: {
    leftReversed?: boolean;
    centerReversed?: boolean;
    rightReversed?: boolean;
  }
): ThreeCardDignityReport {
  const leftPair = evaluateElementPair(center.element, left.element);
  const rightPair = evaluateElementPair(center.element, right.element);
  const netScore = leftPair.score + rightPair.score;

  let verdict: DignityVerdict = "neutral";
  let verdictLabel = "中性獨立";
  let verdictEn = "Neutral Standing";
  let flowSummary =
    "左右鄰牌對核心主牌既無強烈助燃也無明顯牽制，核心牌將按自身牌義與牌位角色平穩展現。";
  let practicalTip =
    "直接聚焦在核心主牌的畫面故事與當下提問，無須過度解讀外部阻力。";

  if (netScore === 2) {
    verdict = "well_dignified";
    verdictLabel = "雙側得地 · 強勢顯化";
    verdictEn = "Well-Dignified";
    flowSummary =
      "左右兩張鄰牌皆與核心主牌友善相生或同元共振，能量通道暢通無阻，事件推進迅速且張力鮮明。";
    practicalTip =
      "主牌是正向牌時容易順水推舟；若主牌本身為挑戰牌（如寶劍三、高塔），強勢得地代表該課題會更直白快速浮現，宜正面承接。";
  } else if (netScore === 1) {
    verdict = "supported";
    verdictLabel = "單側相助 · 穩健推進";
    verdictEn = "Moderately Supported";
    flowSummary =
      "一側鄰牌為核心主牌提供助力，另一側保持中性，整體偏向順暢且可控。";
    practicalTip =
      "可主動放大友善那一側牌面所象徵的態度或資源，帶動核心局勢往前走。";
  } else if (
    (leftPair.score === 1 && rightPair.score === -1) ||
    (leftPair.score === -1 && rightPair.score === 1)
  ) {
    verdict = "mixed_tension";
    verdictLabel = "助剋並見 · 動態拉扯";
    verdictEn = "Balanced Tension";
    flowSummary =
      "一側推動、一側牽制，力量相互抵銷一部分，形成「想前進卻有條件待解」的折衷局面。";
    practicalTip =
      "檢視友善牌（資源）與對立牌（阻力）分別代表哪個現實環節，先化解阻力點再加速。";
  } else if (netScore === -1) {
    verdict = "weakened";
    verdictLabel = "單側受牽 · 節奏放緩";
    verdictEn = "Weakened";
    flowSummary =
      "其中一側鄰牌與核心主牌形成元素相剋，會拉長顯化時間或削弱行動果斷度。";
    practicalTip =
      "不必急於一時見效，先處理相剋鄰牌指出的情緒顧慮或現實限制。";
  } else if (netScore === -2) {
    verdict = "ill_dignified";
    verdictLabel = "雙側受剋 · 高度阻滯";
    verdictEn = "Ill-Dignified";
    flowSummary =
      "核心主牌同時被左右兩張對立元素包夾，外在環境或內在心態容易出現明顯摩擦與延宕。";
    practicalTip =
      "這不代表主牌牌義完全翻盤，而是提醒「不要硬衝」：需先調整策略節奏、拆分步驟以降低內耗。";
  }

  // Detect Golden Dawn Decan / Zodiac / Ruler Resonances across the 3 cards
  const decanResonances: string[] = [];
  const cards = [
    { role: "左鄰", card: left },
    { role: "核心", card: center },
    { role: "右鄰", card: right },
  ];
  const decans = cards.map((c) => ({
    ...c,
    decan: getDecanByCardId(c.card.id),
  }));

  // Check shared zodiac sign among decan pips
  const signGroups = new Map<string, string[]>();
  decans.forEach((item) => {
    if (!item.decan) return;
    const arr = signGroups.get(item.decan.sign) || [];
    arr.push(`${item.role}《${item.card.name}》`);
    signGroups.set(item.decan.sign, arr);
  });
  signGroups.forEach((names, sign) => {
    if (names.length >= 2) {
      decanResonances.push(`同星座旬度共振（${sign}）：${names.join("、")} 落於同一黃道星座週期。`);
    }
  });

  // Check shared Chaldean planetary ruler
  const rulerGroups = new Map<ChaldeanPlanet, string[]>();
  decans.forEach((item) => {
    if (!item.decan) return;
    const arr = rulerGroups.get(item.decan.ruler) || [];
    arr.push(`${item.role}《${item.card.name}》`);
    rulerGroups.set(item.decan.ruler, arr);
  });
  rulerGroups.forEach((names, ruler) => {
    if (names.length >= 2) {
      decanResonances.push(`同迦勒底守護星（${ruler}）：${names.join("、")} 共享相同的行星驅動力。`);
    }
  });

  // Check Major-to-Decan direct link (Sign Major or Planet Ruler Major present alongside Pip)
  decans.forEach((pipItem) => {
    if (!pipItem.decan) return;
    cards.forEach((other) => {
      if (other.card.id === pipItem.card.id) return;
      if (other.card.id === pipItem.decan!.signMajorId) {
        decanResonances.push(
          `大小牌星座主宰鏈：${other.role}《${other.card.name}》正是 ${pipItem.role}《${pipItem.card.name}》（${pipItem.decan!.sign}）的本命大牌。`
        );
      } else if (other.card.id === pipItem.decan!.rulerMajorId) {
        decanResonances.push(
          `大小牌行星守護鏈：${other.role}《${other.card.name}》正是 ${pipItem.role}《${pipItem.card.name}》（${pipItem.decan!.ruler}守護）的對應大牌。`
        );
      }
    });
  });

  if (opts?.centerReversed) {
    decanResonances.push(
      "逆位校準：核心主牌為逆位，元素力量傾向內收或延遲顯化，優先解讀內在心理盲點。"
    );
  }

  return {
    leftPair,
    rightPair,
    netScore,
    verdict,
    verdictLabel,
    verdictEn,
    flowSummary,
    practicalTip,
    decanResonances,
  };
}
