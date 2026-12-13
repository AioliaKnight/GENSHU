import { TAROT_78_DECK, type TarotCardDef } from "../data/tarot78DB";

export interface DailyTarotReading {
  dateStr: string;
  card: TarotCardDef;
  orientation: "upright" | "reversed";
  orientationLabel: string;
  dailyMantra: string;
  coreMessage: string;
  gentleCaution: string;
  microAction: string;
  shareQuote: string;
}

/**
 * Fast, deterministic FNV-1a 32-bit hash so the same calendar date + user signature
 * always yields the exact same Daily Arcana card all day long.
 */
function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

const ELEMENT_MICRO_ACTIONS: Record<string, { upright: string; reversed: string }> = {
  火: {
    upright: "挑一件你拖延已久的小目標，今天就先啟動前 15 分鐘，把靈感變成實際進度。",
    reversed: "今天先替自己降速：做決定前多留 10 分鐘緩衝，避免一時衝動答應過度消耗的事。",
  },
  水: {
    upright: "主動關心一位你珍惜的人，或留一段安靜的獨處時間聽聽自己真正的感受。",
    reversed: "把腦中反覆打轉的情緒寫在紙上，分辨哪些是事實、哪些只是過度聯想。",
  },
  風: {
    upright: "把今天最重要的 3 件事條列出來並與關鍵對象講清楚，清晰溝通能替你省下大量時間。",
    reversed: "減少不必要的資訊滑動與比較，今天專注把手邊一件事收尾即可。",
  },
  土: {
    upright: "整理你的桌面、行程或財務清單，踏實完成一件能累積長期價值的基礎工作。",
    reversed: "別被完美主義卡住——先交出 80 分的版本，再邊走邊微調會輕鬆得多。",
  },
};

/**
 * Draws a stable, deterministic "Card of the Day" (今日一牌) for a given YYYY-MM-DD
 * calendar date and personal seed (e.g. user name + birth date).
 */
export function drawDailyTarotCard(dateStr: string, userSeed = "guest"): DailyTarotReading {
  const cleanDate = dateStr.trim() || new Date().toISOString().slice(0, 10);
  const cleanSeed = userSeed.trim() || "guest";
  const h1 = fnv1a32(`GENSHU_DAILY_ARCANA|${cleanDate}|${cleanSeed}`);
  const h2 = fnv1a32(`GENSHU_DAILY_ORIENT|${cleanDate}|${cleanSeed}`);

  const cardIndex = h1 % TAROT_78_DECK.length;
  const card = TAROT_78_DECK[cardIndex];
  // ~72% upright, ~28% reversed for grounded daily guidance
  const orientation: "upright" | "reversed" = h2 % 100 < 72 ? "upright" : "reversed";
  const isUpright = orientation === "upright";

  const activeKeywords = isUpright ? card.uprightKeywords : card.reversedKeywords;
  const keywords = activeKeywords.slice(0, 3).join("・");
  const primaryText = isUpright ? card.uprightMeaning : card.reversedMeaning;
  const elementGuide = ELEMENT_MICRO_ACTIONS[card.element] || ELEMENT_MICRO_ACTIONS["風"];

  const dailyMantra = isUpright
    ? `今日順流關鍵字：${keywords}`
    : `今日覺察關鍵字：放慢節奏，重新校準「${activeKeywords[0] || card.name}」`;

  const gentleCaution = isUpright
    ? `能量順行時仍須留意節奏平衡，善用「${card.element}」元素的優勢，但不必一次把所有事扛在肩上。`
    : `逆位不是壞運，而是溫柔的提醒：把注意力從外在催促收回到內在感受，先穩住步調再前進。`;

  const microAction = isUpright ? elementGuide.upright : elementGuide.reversed;

  const shareQuote = `【天機玄樞・今日一牌 ${cleanDate}】${card.name}（${
    isUpright ? "正位" : "逆位"
  }）\n${dailyMantra}\n今日小行動：${microAction}`;

  return {
    dateStr: cleanDate,
    card,
    orientation,
    orientationLabel: isUpright ? "正位" : "逆位",
    dailyMantra,
    coreMessage: primaryText,
    gentleCaution,
    microAction,
    shareQuote,
  };
}
