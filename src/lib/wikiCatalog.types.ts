/**
 * Client-safe wiki encyclopedia types and featured-canon chips.
 * Zero lexicon database imports — safe for "use client" modules.
 */

export type WikiGlossaryCategory =
  | "八字"
  | "姓名五行"
  | "紫微"
  | "星盤"
  | "人類圖"
  | "塔羅"
  | "盧恩"
  | "風水"
  | "六爻"
  | "交叉驗證"
  | "工具";

export interface WikiLeanPattern {
  id: string;
  slug: string;
  name: string;
  category: string;
  grade: string;
  source: string;
  verse: string;
  formingSummary: string;
  breakingFactors: string;
  remedyGuidance: string;
}

export interface WikiLeanStar {
  starName: string;
  slug: string;
  classicalSource: string;
  classicalVerse: string;
  brightNote: string;
  neutralNote: string;
  dimNote: string;
}

export interface WikiLeanPalace {
  palaceName: string;
  slug: string;
  classicalSource: string;
  classicalVerse: string;
  palacePrinciple: string;
}

export interface WikiLeanDomain {
  domainKey: string;
  title: string;
  axisName: string;
  classicalSource: string;
  verse: string;
  heartMethod: string;
  axisPrinciple: string;
}

export interface WikiLeanMansion {
  name: string;
  slug: string;
  fullName: string;
  group: string;
  meaning: string;
  modernTip: string;
  energyLabel: string;
  classicalQuote: string;
  citation: string;
}

export interface WikiLeanGlossaryTerm {
  term: string;
  category: WikiGlossaryCategory;
  sourceBook: string;
  short: string;
  studioHref: string;
  studioLabel: string;
}

export interface WikiEncyclopediaCatalog {
  counts: {
    ziweiPatterns83: number;
    majorStars: number;
    twelvePalaces: number;
    sixDomains: number;
    lunarMansions28: number;
    glossaryTerms: number;
  };
  patterns: WikiLeanPattern[];
  stars: WikiLeanStar[];
  palaces: WikiLeanPalace[];
  domains: WikiLeanDomain[];
  mansions: WikiLeanMansion[];
  glossary: WikiLeanGlossaryTerm[];
}

export const WIKI_CANON_FEATURED_CHIPS: ReadonlyArray<{
  query: string;
  label: string;
}> = [
  { query: "焦氏易林", label: "《焦氏易林》" },
  { query: "畢法賦", label: "《畢法賦》" },
  { query: "奇門遁甲統宗", label: "《奇門遁甲統宗》" },
  { query: "皇極經世", label: "《皇極經世》" },
  { query: "靈棋經", label: "《靈棋經》" },
  { query: "張果星宗", label: "《張果星宗》" },
  { query: "星學大成", label: "《星學大成》" },
  { query: "說文解字", label: "《說文解字》" },
  { query: "康熙字典", label: "《康熙字典》" },
  { query: "塔羅圖鑰", label: "Waite 1911" },
  { query: "Christian Astrology", label: "Lilly 1647" },
  { query: "阿格里帕", label: "Agrippa 1651" },
  { query: "Sefer Yetzirah", label: "Sefer Yetzirah" },
  { query: "畢達哥拉斯", label: "畢達哥拉斯數理" },
  { query: "三命通會", label: "《三命通會》" },
  { query: "火珠林", label: "《火珠林》" },
  { query: "宅經", label: "《宅經》" },
];

export function studioLinkForSearchHit(
  source: string,
  title: string
): { href: string; label: string } {
  const blob = `${source} ${title}`;
  if (/塔羅|偉特|Waite|圖鑰/.test(blob)) return { href: "/tarot", label: "偉特塔羅占卜" };
  if (/盧恩|Futhark|符文/.test(blob)) return { href: "/runes", label: "北歐盧恩符文" };
  if (/卡巴拉|Sefer|質點|生命之樹/.test(blob)) return { href: "/kabbalah", label: "卡巴拉生命之樹" };
  if (/人類圖|基因天命|閘門|通道/.test(blob)) return { href: "/humandesign", label: "人類圖・基因天命" };
  if (/六爻|火珠林|增刪卜易|納甲/.test(blob)) return { href: "/liuyao", label: "京房六爻納甲" };
  if (/奇門|遁甲|六壬|畢法|風水|宅經|玄空|羅盤/.test(blob)) {
    return { href: "/tools", label: "奇門・六壬・玄空羅盤" };
  }
  if (/擇吉|二十八宿|協紀|黃曆/.test(blob)) return { href: "/timing", label: "專屬擇吉日曆" };
  if (/命名|康熙|五格|說文/.test(blob)) return { href: "/naming", label: "康熙命名工坊" };
  if (/紫微|太微|骨髓|主星|格局/.test(blob)) return { href: "/ziwei", label: "紫微斗數命盤" };
  if (/星盤|Lilly|張果|星學|吠陀|黃道/.test(blob)) return { href: "/natal", label: "西洋本命星盤" };
  if (/八字|三命|滴天|窮通|子平|神煞/.test(blob)) return { href: "/bazi", label: "子平八字排盤" };
  if (/易林|皇極|靈棋|梅花|易經|卦/.test(blob)) return { href: "/iching", label: "易經八卦・梅花易數" };
  return { href: "/wiki?tab=canon", label: "全典籍與術語探索" };
}
