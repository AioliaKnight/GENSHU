/**
 * Canonical Sacred Hebrew Gematria Lexicon & Pure Digital-Root Resonance Helpers
 * Pure data layer extracted from kabbalahGematriaEngine for clean layer separation.
 */

export interface SacredGematriaEntry {
  hebrew: string;
  transliteration: string;
  zhName: string;
  standard: number;
  gadol: number;
  category: "負存在三幕" | "十質點" | "神聖名與心法" | "盧里亞與路徑";
  meaning: string;
  linkedSephirahId?: string;
}

export const SACRED_GEMATRIA_LEXICON: SacredGematriaEntry[] = [
  { hebrew: "אהבה", transliteration: "Ahavah", zhName: "愛", standard: 13, gadol: 13, category: "神聖名與心法", meaning: "愛與合一共振（與「一 Echad = 13」同值）" },
  { hebrew: "אחד", transliteration: "Echad", zhName: "一・合一", standard: 13, gadol: 13, category: "神聖名與心法", meaning: "宇宙本源的合一，與「愛 Ahavah」數秘完全相同（13）" },
  { hebrew: "הוד", transliteration: "Hod", zhName: "榮耀", standard: 15, gadol: 15, category: "十質點", meaning: "第 8 質點榮耀，水星邏輯、語言與結構思辨", linkedSephirahId: "hod" },
  { hebrew: "חי", transliteration: "Chai", zhName: "生命", standard: 18, gadol: 18, category: "神聖名與心法", meaning: "猶太傳統最吉祥的「生命之數 18」，象徵活潑生機" },
  { hebrew: "אהיה", transliteration: "Eheieh", zhName: "我即自有", standard: 21, gadol: 21, category: "神聖名與心法", meaning: "王冠 Kether 之神名，純粹存在與無限潛能", linkedSephirahId: "kether" },
  { hebrew: "יהוה", transliteration: "YHVH", zhName: "四字聖名", standard: 26, gadol: 26, category: "神聖名與心法", meaning: "四界顯化總綱（Yod 火・Heh 水・Vav 風・Heh 土），剛好等於 13 × 2" },
  { hebrew: "אין", transliteration: "Ain", zhName: "無・零幕", standard: 61, gadol: 711, category: "負存在三幕", meaning: "第一道負存在之幕（0），萬物未顯前的純粹真空" },
  { hebrew: "בינה", transliteration: "Binah", zhName: "理解", standard: 67, gadol: 67, category: "十質點", meaning: "第 3 質點理解，土星邊界、系統孕育與深層洞察", linkedSephirahId: "binah" },
  { hebrew: "חסד", transliteration: "Chesed", zhName: "慈悲", standard: 72, gadol: 72, category: "十質點", meaning: "第 4 質點慈悲，木星擴張、寬容與 72 天使之數", linkedSephirahId: "chesed" },
  { hebrew: "חכמה", transliteration: "Chokhmah", zhName: "智慧", standard: 73, gadol: 73, category: "十質點", meaning: "第 2 質點智慧，原初直覺閃電與創發靈感", linkedSephirahId: "chokhmah" },
  { hebrew: "יסוד", transliteration: "Yesod", zhName: "基礎", standard: 80, gadol: 80, category: "十質點", meaning: "第 9 質點基礎，月亮潛意識、夢境與習慣底盤", linkedSephirahId: "yesod" },
  { hebrew: "אמן", transliteration: "Amen", zhName: "阿們・誠然", standard: 91, gadol: 741, category: "神聖名與心法", meaning: "YHVH (26) + Adonai (65) = 91，象徵天界意志與人間落地合一" },
  { hebrew: "קבלה", transliteration: "Kabbalah", zhName: "卡巴拉・接收", standard: 137, gadol: 137, category: "盧里亞與路徑", meaning: "「接收智慧」，恰與物理學精細結構常數倒數（≈137）呼應" },
  { hebrew: "נצח", transliteration: "Netzach", zhName: "勝利", standard: 148, gadol: 148, category: "十質點", meaning: "第 7 質點勝利，金星熱情、藝術與恆毅力", linkedSephirahId: "netzach" },
  { hebrew: "איןסוף", transliteration: "Ain Soph", zhName: "無限・雙零幕", standard: 207, gadol: 1577, category: "負存在三幕", meaning: "第二道負存在之幕（00），與「光 Aur = 207」完全同值" },
  { hebrew: "אור", transliteration: "Aur", zhName: "光", standard: 207, gadol: 207, category: "負存在三幕", meaning: "神聖原初之光（207），與「無限 Ain Soph」數秘共振" },
  { hebrew: "גבורה", transliteration: "Geburah", zhName: "嚴厲", standard: 216, gadol: 216, category: "十質點", meaning: "第 5 質點嚴厲，火星決斷、勇氣與 6³ 精煉幾何", linkedSephirahId: "geburah" },
  { hebrew: "צמצום", transliteration: "Tzimtzum", zhName: "收縮留白", standard: 266, gadol: 826, category: "盧里亞與路徑", meaning: "盧里亞卡巴拉首法：主動克制與留白，為新局騰出容器" },
  { hebrew: "שלום", transliteration: "Shalom", zhName: "平安・圓滿", standard: 376, gadol: 936, category: "神聖名與心法", meaning: "內外和諧與完整無缺，三柱平衡的最終狀態" },
  { hebrew: "שכינה", transliteration: "Shekhinah", zhName: "聖臨", standard: 385, gadol: 385, category: "盧里亞與路徑", meaning: "落實於物質界（王國）的臨在覺知與溫暖守護", linkedSephirahId: "malkuth" },
  { hebrew: "אמת", transliteration: "Emet", zhName: "真理", standard: 441, gadol: 441, category: "神聖名與心法", meaning: "由希伯來首字 א、中字 מ、末字 ת 構成，貫穿始終的真實（21²）" },
  { hebrew: "דעת", transliteration: "Da'ath", zhName: "隱秘知識", standard: 474, gadol: 474, category: "十質點", meaning: "跨越深淵的隱藏質點，象徵經驗內化後的頓悟", linkedSephirahId: "daath" },
  { hebrew: "מלכות", transliteration: "Malkuth", zhName: "王國", standard: 496, gadol: 496, category: "十質點", meaning: "第 10 質點王國，第三個完全數（496），代表現實落地成果", linkedSephirahId: "malkuth" },
  { hebrew: "תיקון", transliteration: "Tikkun", zhName: "器皿修復", standard: 566, gadol: 1216, category: "盧里亞與路徑", meaning: "盧里亞核心心法：收拾散落光點、把失衡轉化為成長槓桿" },
  { hebrew: "כתר", transliteration: "Kether", zhName: "王冠", standard: 620, gadol: 620, category: "十質點", meaning: "第 1 質點王冠，原初意志與 620 條光柱源頭", linkedSephirahId: "kether" },
  { hebrew: "תפארת", transliteration: "Tiphareth", zhName: "美麗", standard: 1081, gadol: 1081, category: "十質點", meaning: "第 6 質點美麗，太陽心輪樞紐，整棵生命之樹的和諧中心", linkedSephirahId: "tiphareth" },
];

export function computeDigitalRoot(n: number): number {
  let v = Math.abs(Math.trunc(n));
  if (v === 0) return 0;
  while (v > 9) {
    v = String(v)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return v;
}

export function findGematriaResonances(targetValue: number): SacredGematriaEntry[] {
  if (targetValue <= 0) return [];
  const exact = SACRED_GEMATRIA_LEXICON.filter(
    (e) => e.standard === targetValue || e.gadol === targetValue,
  );
  if (exact.length > 0) return exact;

  // Fallback: closest entries within ±5 or sharing exact digital root
  const near = SACRED_GEMATRIA_LEXICON.filter((e) => Math.abs(e.standard - targetValue) <= 5);
  if (near.length > 0) return near.slice(0, 3);

  const root = computeDigitalRoot(targetValue);
  return SACRED_GEMATRIA_LEXICON.filter((e) => computeDigitalRoot(e.standard) === root).slice(0, 3);
}
