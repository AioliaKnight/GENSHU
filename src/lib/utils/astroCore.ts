/**
 * GENSHU · 玄樞 — 共用黃道十二宮與古典占星主星核心（astroCore.ts）
 *
 * 單一來源（Single Source of Truth），統一提供：
 * - ZODIAC_SIGNS（黃道十二星座標準順序）
 * - norm360（黃經角度正規化 0–360°）
 * - CLASSICAL_RULER_ZH / CLASSICAL_RULER_KEY（古典七政守護星對照）
 */

export const ZODIAC_SIGNS = [
  "牡羊座",
  "金牛座",
  "雙子座",
  "巨蟹座",
  "獅子座",
  "處女座",
  "天秤座",
  "天蠍座",
  "射手座",
  "摩羯座",
  "水瓶座",
  "雙魚座",
] as const;

export type ZodiacSignZh = (typeof ZODIAC_SIGNS)[number];

export function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

export const CLASSICAL_RULER_ZH: Record<string, string> = {
  牡羊座: "火星",
  金牛座: "金星",
  雙子座: "水星",
  巨蟹座: "月亮",
  獅子座: "太陽",
  處女座: "水星",
  天秤座: "金星",
  天蠍座: "火星",
  射手座: "木星",
  摩羯座: "土星",
  水瓶座: "土星",
  雙魚座: "木星",
};

export const CLASSICAL_RULER_KEY: Record<string, string> = {
  牡羊座: "mars",
  金牛座: "venus",
  雙子座: "mercury",
  巨蟹座: "moon",
  獅子座: "sun",
  處女座: "mercury",
  天秤座: "venus",
  天蠍座: "mars",
  射手座: "jupiter",
  摩羯座: "saturn",
  水瓶座: "saturn",
  雙魚座: "jupiter",
};
