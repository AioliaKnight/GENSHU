import {
  TAROT_78_DECK,
  type TarotCardDef,
  type TarotSuit,
} from "@/lib/data/tarot78DB";

export type TarotPickerSuitTab = "major" | "wands" | "cups" | "swords" | "pentacles" | "all";
export type TarotMajorSubGroup = "all" | "line1" | "line2" | "line3";
export type TarotMinorSubGroup = "all" | "pips" | "court";
export type TarotAllSubFilter = "all" | "aces" | "court";

export interface TarotCardGroupSection {
  key: string;
  label: string;
  subtitle: string;
  cards: TarotCardDef[];
}

export const TAROT_SUIT_TABS: Array<{
  id: TarotPickerSuitTab;
  label: string;
  shortLabel: string;
  count: number;
  elementTag: string;
  toneClass: string;
}> = [
  { id: "major", label: "大牌", shortLabel: "大牌", count: 22, elementTag: "0–XXI", toneClass: "tone-gold" },
  { id: "wands", label: "權杖", shortLabel: "權杖", count: 14, elementTag: "火", toneClass: "tone-cinnabar" },
  { id: "cups", label: "聖杯", shortLabel: "聖杯", count: 14, elementTag: "水", toneClass: "tone-indigo" },
  { id: "swords", label: "寶劍", shortLabel: "寶劍", count: 14, elementTag: "風", toneClass: "tone-jade" },
  { id: "pentacles", label: "錢幣", shortLabel: "錢幣", count: 14, elementTag: "土", toneClass: "tone-gold" },
  { id: "all", label: "全部", shortLabel: "全部", count: 78, elementTag: "78張", toneClass: "text-[var(--text-secondary)]" },
];

export const MAJOR_SUB_TABS: Array<{ id: TarotMajorSubGroup; label: string }> = [
  { id: "all", label: "全 22 張" },
  { id: "line1", label: "0–7 自我啟程" },
  { id: "line2", label: "8–14 內在淬鍊" },
  { id: "line3", label: "15–21 靈性覺醒" },
];

export const MINOR_SUB_TABS: Array<{ id: TarotMinorSubGroup; label: string }> = [
  { id: "all", label: "全 14 張" },
  { id: "pips", label: "數字牌 (A–10)" },
  { id: "court", label: "宮廷牌 (侍・騎・后・王)" },
];

export const ALL_SUB_TABS: Array<{ id: TarotAllSubFilter; label: string }> = [
  { id: "all", label: "依五大牌組" },
  { id: "aces", label: "四王牌 (Ace)" },
  { id: "court", label: "十六宮廷牌" },
];

const SUIT_SYNONYMS: Record<TarotSuit, string[]> = {
  major: ["大牌", "大阿爾克那", "大阿", "主牌", "major", "m"],
  wands: ["權杖", "手杖", "火", "wands", "wand", "w"],
  cups: ["聖杯", "聖盃", "杯", "水", "cups", "cup", "c"],
  swords: ["寶劍", "劍", "風", "swords", "sword", "s"],
  pentacles: ["錢幣", "星幣", "金幣", "五角星", "幣", "土", "pentacles", "pentacle", "coins", "coin", "p"],
};

const MAJOR_ALIASES: Record<string, string[]> = {
  "major-0": ["愚人", "傻瓜", "0"],
  "major-1": ["魔法師", "魔術"],
  "major-2": ["女教皇", "高階女祭司"],
  "major-3": ["女皇", "王后"],
  "major-4": ["國王", "帝王"],
  "major-5": ["教宗", "祭司"],
  "major-6": ["愛人", "情侶"],
  "major-7": ["馬車"],
  "major-8": ["力", "剛毅"],
  "major-9": ["隱士", "隱居者"],
  "major-10": ["命運", "輪", "轉輪"],
  "major-11": ["公正"],
  "major-12": ["吊人", "懸吊者"],
  "major-13": ["死亡", "死"],
  "major-14": ["調和"],
  "major-15": ["魔鬼"],
  "major-16": ["高塔"],
  "major-17": ["星辰", "星"],
  "major-18": ["月"],
  "major-19": ["日", "陽"],
  "major-20": ["復活", "號角"],
  "major-21": ["宇宙"],
};

const MINOR_RANK_ALIASES: Record<number, string[]> = {
  1: ["1", "a", "ace", "王牌", "首牌", "一", "么"],
  2: ["2", "ii", "二", "兩", "two"],
  3: ["3", "iii", "三", "three"],
  4: ["4", "iv", "四", "four"],
  5: ["5", "v", "五", "five"],
  6: ["6", "vi", "六", "six"],
  7: ["7", "vii", "七", "seven"],
  8: ["8", "viii", "八", "eight"],
  9: ["9", "ix", "九", "nine"],
  10: ["10", "x", "十", "ten"],
  11: ["11", "p", "page", "侍者", "侍從", "隨從", "童僕", "宮廷"],
  12: ["12", "kn", "knight", "騎士", "騎", "宮廷"],
  13: ["13", "q", "queen", "皇后", "王后", "女皇", "后", "宮廷"],
  14: ["14", "k", "king", "國王", "王", "宮廷"],
};

const SUIT_SHORT_CODE: Record<Exclude<TarotSuit, "major">, string> = {
  wands: "w",
  cups: "c",
  swords: "s",
  pentacles: "p",
};

const SUIT_ZH_SHORT: Record<Exclude<TarotSuit, "major">, string[]> = {
  wands: ["權杖", "杖", "火"],
  cups: ["聖杯", "杯", "水"],
  swords: ["寶劍", "劍", "風"],
  pentacles: ["錢幣", "星幣", "金幣", "幣", "土"],
};

export function normalizeTarotSearchQuery(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[Ａ-Ｚａ-ｚ０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[　\s]+/g, " ");
}

export function buildCardSearchIndex(card: TarotCardDef): string {
  const parts: string[] = [
    card.id,
    String(card.number),
    card.roman.toLowerCase(),
    card.name.toLowerCase(),
    card.nameEn.toLowerCase(),
    card.suit,
    card.suitLabel.toLowerCase(),
    card.element,
    card.astro.toLowerCase(),
    ...SUIT_SYNONYMS[card.suit],
  ];

  if (card.suit === "major") {
    const aliases = MAJOR_ALIASES[card.id];
    if (aliases) parts.push(...aliases);
    parts.push(`m${card.number}`, `${card.number}m`);
  } else {
    const rankAliases = MINOR_RANK_ALIASES[card.number] || [];
    parts.push(...rankAliases);
    const code = SUIT_SHORT_CODE[card.suit];
    const rankCode = card.roman.toLowerCase();
    parts.push(`${code}${card.number}`, `${card.number}${code}`, `${code}${rankCode}`, `${rankCode}${code}`);
    for (const zh of SUIT_ZH_SHORT[card.suit]) {
      parts.push(`${zh}${card.number}`);
      for (const ra of rankAliases) {
        if (/^[\u4e00-\u9fff0-9a-z]+$/.test(ra) && ra.length <= 2) {
          parts.push(`${zh}${ra}`);
        }
      }
    }
  }
  return parts.join(" ");
}

const CARD_SEARCH_INDEX = new Map<string, string>(
  TAROT_78_DECK.map((card) => [card.id, buildCardSearchIndex(card)])
);

export function matchesTarotSearch(card: TarotCardDef, rawQuery: string): boolean {
  const norm = normalizeTarotSearchQuery(rawQuery);
  if (!norm) return true;
  const hay = CARD_SEARCH_INDEX.get(card.id) || "";
  const tokens = norm.split(" ").filter(Boolean);
  return tokens.every((tk) => {
    if (/^\d+$/.test(tk)) {
      const n = Number.parseInt(tk, 10);
      return card.number === n;
    }
    return hay.includes(tk);
  });
}

export function filterAndGroupTarotCards(options: {
  query: string;
  suitTab: TarotPickerSuitTab;
  majorSub: TarotMajorSubGroup;
  minorSub: TarotMinorSubGroup;
  allSub: TarotAllSubFilter;
}): TarotCardGroupSection[] {
  const { query, suitTab, majorSub, minorSub, allSub } = options;
  const hasQuery = normalizeTarotSearchQuery(query).length > 0;

  const basePool = hasQuery
    ? TAROT_78_DECK.filter((c) => matchesTarotSearch(c, query))
    : TAROT_78_DECK;

  const effectiveSuitTab: TarotPickerSuitTab =
    hasQuery && suitTab !== "all" && !basePool.some((c) => c.suit === suitTab)
      ? "all"
      : suitTab;

  if (effectiveSuitTab === "major") {
    const majors = basePool.filter((c) => c.suit === "major");
    if (majorSub === "line1") {
      return [{ key: "major-1", label: "第一排・自我與啟程（0–VII）", subtitle: "愚者至戰車", cards: majors.filter((c) => c.number <= 7) }].filter((g) => g.cards.length > 0);
    }
    if (majorSub === "line2") {
      return [{ key: "major-2", label: "第二排・內在淬鍊（VIII–XIV）", subtitle: "力量至節制", cards: majors.filter((c) => c.number >= 8 && c.number <= 14) }].filter((g) => g.cards.length > 0);
    }
    if (majorSub === "line3") {
      return [{ key: "major-3", label: "第三排・靈性覺醒（XV–XXI）", subtitle: "惡魔至世界", cards: majors.filter((c) => c.number >= 15) }].filter((g) => g.cards.length > 0);
    }
    return [
      { key: "major-1", label: "0–VII · 自我與啟程", subtitle: "愚者至戰車", cards: majors.filter((c) => c.number <= 7) },
      { key: "major-2", label: "VIII–XIV · 內在淬鍊", subtitle: "力量至節制", cards: majors.filter((c) => c.number >= 8 && c.number <= 14) },
      { key: "major-3", label: "XV–XXI · 靈性覺醒", subtitle: "惡魔至世界", cards: majors.filter((c) => c.number >= 15) },
    ].filter((g) => g.cards.length > 0);
  }

  if (effectiveSuitTab !== "all") {
    const suitCards = basePool.filter((c) => c.suit === effectiveSuitTab);
    const meta = TAROT_SUIT_TABS.find((t) => t.id === effectiveSuitTab);
    const suitTitle = meta ? `${meta.label}（${meta.elementTag}）` : effectiveSuitTab;
    const pips = suitCards.filter((c) => c.number <= 10);
    const courts = suitCards.filter((c) => c.number >= 11);

    if (minorSub === "pips") {
      return [{ key: `${effectiveSuitTab}-pips`, label: `${suitTitle} · 數字牌（A–X）`, subtitle: "事件進展與日常課題", cards: pips }].filter((g) => g.cards.length > 0);
    }
    if (minorSub === "court") {
      return [{ key: `${effectiveSuitTab}-court`, label: `${suitTitle} · 宮廷人物牌`, subtitle: "侍者・騎士・皇后・國王", cards: courts }].filter((g) => g.cards.length > 0);
    }
    return [
      { key: `${effectiveSuitTab}-pips`, label: `${suitTitle} · 數字牌（A–X）`, subtitle: "王牌至十號", cards: pips },
      { key: `${effectiveSuitTab}-court`, label: `${suitTitle} · 宮廷人物牌`, subtitle: "侍者・騎士・皇后・國王", cards: courts },
    ].filter((g) => g.cards.length > 0);
  }

  if (!hasQuery && allSub === "aces") {
    return [
      {
        key: "all-aces",
        label: "四元素王牌（Aces）",
        subtitle: "權杖・聖杯・寶劍・錢幣首牌",
        cards: basePool.filter((c) => c.suit !== "major" && c.number === 1),
      },
    ].filter((g) => g.cards.length > 0);
  }
  if (!hasQuery && allSub === "court") {
    return [
      {
        key: "all-court",
        label: "十六張宮廷人物牌（Court Cards）",
        subtitle: "火・水・風・土四組侍者至國王",
        cards: basePool.filter((c) => c.suit !== "major" && c.number >= 11),
      },
    ].filter((g) => g.cards.length > 0);
  }

  const suitOrder: Array<{ suit: TarotSuit; label: string; subtitle: string }> = [
    { suit: "major", label: "大阿爾克那（22 張）", subtitle: "0 愚者至 XXI 世界" },
    { suit: "wands", label: "權杖組・火（14 張）", subtitle: "行動・意志・創意" },
    { suit: "cups", label: "聖杯組・水（14 張）", subtitle: "情感・關係・直覺" },
    { suit: "swords", label: "寶劍組・風（14 張）", subtitle: "思辨・決斷・界線" },
    { suit: "pentacles", label: "錢幣組・土（14 張）", subtitle: "實踐・資源・生活" },
  ];

  return suitOrder
    .map((s) => ({
      key: `all-${s.suit}`,
      label: s.label,
      subtitle: s.subtitle,
      cards: basePool.filter((c) => c.suit === s.suit),
    }))
    .filter((g) => g.cards.length > 0);
}
