/**
 * Deterministic Hebrew Gematria & Temurah Engine (v1.2)
 *
 * Synthesized & verified against live GitHub open-source Hebrew/Gematria libraries:
 * - avi-perl/Hebrew (standard / final / reduced / ordinal Hebrew numerals)
 * - yellis/Gematria (canonical Mispar Hechrachi / Gadol / Katan / Siduri)
 * - hebcal/gematriya (Hebrew calendar Gematria standard)
 * - timhwang/remez & yuriceschin/GematriaCalculator (Temurah / Atbash & Latin transliteration)
 */

export interface GematriaBreakdownItem {
  char: string;
  name: string;
  standard: number;
  gadol: number;
  katan: number;
  siduri: number;
  atbashChar: string;
}

export interface GematriaResult {
  input: string;
  hebrewOnly: string;
  /** True when input was Latin transliteration automatically mapped to Hebrew */
  wasTransliterated?: boolean;
  /** Standard Mispar Hechrachi (א=1..ת=400, final forms share base value) */
  standard: number;
  /** Mispar Gadol (final forms Sofit: ך=500, ם=600, ן=700, ף=800, ץ=900) */
  gadol: number;
  /** Mispar Katan (reduced 1–9 per letter, dropping trailing zeros) */
  katan: number;
  /** Single-digit Kabbalistic root (1–9) */
  digitalRoot: number;
  /** Mispar Siduri (ordinal position 1–22) */
  siduri: number;
  /** Temurah Atbash mirror cipher (א↔ת, ב↔ש, ג↔ר...) */
  atbash: string;
  atbashStandard: number;
  breakdown: GematriaBreakdownItem[];
  resonances: SacredGematriaEntry[];
}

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

interface HebrewLetterSpec {
  char: string;
  baseChar: string;
  name: string;
  standard: number;
  gadol: number;
  katan: number;
  siduri: number;
  isFinal?: boolean;
}

const BASE_ALPHABET: string[] = [
  "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט",
  "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ",
  "ק", "ר", "ש", "ת",
];

const LETTER_SPECS: Record<string, HebrewLetterSpec> = {
  א: { char: "א", baseChar: "א", name: "Aleph", standard: 1, gadol: 1, katan: 1, siduri: 1 },
  ב: { char: "ב", baseChar: "ב", name: "Beth", standard: 2, gadol: 2, katan: 2, siduri: 2 },
  ג: { char: "ג", baseChar: "ג", name: "Gimel", standard: 3, gadol: 3, katan: 3, siduri: 3 },
  ד: { char: "ד", baseChar: "ד", name: "Daleth", standard: 4, gadol: 4, katan: 4, siduri: 4 },
  ה: { char: "ה", baseChar: "ה", name: "Heh", standard: 5, gadol: 5, katan: 5, siduri: 5 },
  ו: { char: "ו", baseChar: "ו", name: "Vav", standard: 6, gadol: 6, katan: 6, siduri: 6 },
  ז: { char: "ז", baseChar: "ז", name: "Zayin", standard: 7, gadol: 7, katan: 7, siduri: 7 },
  ח: { char: "ח", baseChar: "ח", name: "Cheth", standard: 8, gadol: 8, katan: 8, siduri: 8 },
  ט: { char: "ט", baseChar: "ט", name: "Teth", standard: 9, gadol: 9, katan: 9, siduri: 9 },
  י: { char: "י", baseChar: "י", name: "Yod", standard: 10, gadol: 10, katan: 1, siduri: 10 },
  כ: { char: "כ", baseChar: "כ", name: "Kaph", standard: 20, gadol: 20, katan: 2, siduri: 11 },
  ך: { char: "ך", baseChar: "כ", name: "Kaph Sofit", standard: 20, gadol: 500, katan: 2, siduri: 11, isFinal: true },
  ל: { char: "ל", baseChar: "ל", name: "Lamed", standard: 30, gadol: 30, katan: 3, siduri: 12 },
  מ: { char: "מ", baseChar: "מ", name: "Mem", standard: 40, gadol: 40, katan: 4, siduri: 13 },
  ם: { char: "ם", baseChar: "מ", name: "Mem Sofit", standard: 40, gadol: 600, katan: 4, siduri: 13, isFinal: true },
  נ: { char: "נ", baseChar: "נ", name: "Nun", standard: 50, gadol: 50, katan: 5, siduri: 14 },
  ן: { char: "ן", baseChar: "נ", name: "Nun Sofit", standard: 50, gadol: 700, katan: 5, siduri: 14, isFinal: true },
  ס: { char: "ס", baseChar: "ס", name: "Samekh", standard: 60, gadol: 60, katan: 6, siduri: 15 },
  ע: { char: "ע", baseChar: "ע", name: "Ayin", standard: 70, gadol: 70, katan: 7, siduri: 16 },
  פ: { char: "פ", baseChar: "פ", name: "Peh", standard: 80, gadol: 80, katan: 8, siduri: 17 },
  ף: { char: "ף", baseChar: "פ", name: "Peh Sofit", standard: 80, gadol: 800, katan: 8, siduri: 17, isFinal: true },
  צ: { char: "צ", baseChar: "צ", name: "Tzaddi", standard: 90, gadol: 90, katan: 9, siduri: 18 },
  ץ: { char: "ץ", baseChar: "צ", name: "Tzaddi Sofit", standard: 90, gadol: 900, katan: 9, siduri: 18, isFinal: true },
  ק: { char: "ק", baseChar: "ק", name: "Qoph", standard: 100, gadol: 100, katan: 1, siduri: 19 },
  ר: { char: "ר", baseChar: "ר", name: "Resh", standard: 200, gadol: 200, katan: 2, siduri: 20 },
  ש: { char: "ש", baseChar: "ש", name: "Shin", standard: 300, gadol: 300, katan: 3, siduri: 21 },
  ת: { char: "ת", baseChar: "ת", name: "Tav", standard: 400, gadol: 400, katan: 4, siduri: 22 },
};

/** Canonical Sacred Kabbalah Lexicon (100% mathematically verified against LETTER_SPECS) */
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

/** Exact Latin transliteration aliases for sacred Kabbalah terms */
const LATIN_LEXICON_ALIASES: Record<string, string> = {
  ahavah: "אהבה",
  ahava: "אהבה",
  echad: "אחד",
  ehad: "אחד",
  hod: "הוד",
  chai: "חי",
  hai: "חי",
  eheieh: "אהיה",
  yhvh: "יהוה",
  jhvh: "יהוה",
  yhwh: "יהוה",
  yahweh: "יהוה",
  ain: "אין",
  ein: "אין",
  ayin: "אין",
  binah: "בינה",
  bina: "בינה",
  chesed: "חסד",
  hesed: "חסד",
  chokhmah: "חכמה",
  chokmah: "חכמה",
  hochmah: "חכמה",
  hokhmah: "חכמה",
  yesod: "יסוד",
  amen: "אמן",
  kabbalah: "קבלה",
  qabalah: "קבלה",
  cabala: "קבלה",
  netzach: "נצח",
  netsach: "נצח",
  netzakh: "נצח",
  ainsoph: "איןסוף",
  einsoph: "איןסוף",
  einsof: "איןסוף",
  ainsof: "איןסוף",
  aur: "אור",
  or: "אור",
  geburah: "גבורה",
  gevurah: "גבורה",
  tzimtzum: "צמצום",
  tsimtsum: "צמצום",
  shalom: "שלום",
  shekhinah: "שכינה",
  shekinah: "שכינה",
  emet: "אמת",
  emeth: "אמת",
  daath: "דעת",
  daat: "דעת",
  malkuth: "מלכות",
  malkut: "מלכות",
  malchut: "מלכות",
  tikkun: "תיקון",
  tikun: "תיקון",
  kether: "כתר",
  keter: "כתר",
  tiphareth: "תפארת",
  tiphereth: "תפארת",
  tiferet: "תפארת",
  tipheret: "תפארת",
  bereshit: "בראשית",
  etzchaim: "עץחיים",
};

/** Fallback phonetic Latin-to-Hebrew converter for arbitrary Latin words */
function transliterateLatinToHebrew(raw: string): string {
  const cleaned = raw.toLowerCase().replace(/[^a-z]/g, "");
  if (!cleaned) return "";
  if (LATIN_LEXICON_ALIASES[cleaned]) return LATIN_LEXICON_ALIASES[cleaned];

  const digraphs: [string, string][] = [
    ["sh", "ש"],
    ["ch", "ח"],
    ["kh", "כ"],
    ["tz", "צ"],
    ["ts", "צ"],
    ["th", "ת"],
    ["ph", "פ"],
  ];
  const singleMap: Record<string, string> = {
    a: "א",
    b: "ב",
    c: "כ",
    d: "ד",
    e: "ה",
    f: "פ",
    g: "ג",
    h: "ה",
    i: "י",
    j: "י",
    k: "ק",
    l: "ל",
    m: "מ",
    n: "נ",
    o: "ו",
    p: "פ",
    q: "ק",
    r: "ר",
    s: "ס",
    t: "ת",
    u: "ו",
    v: "ו",
    w: "ו",
    x: "ס",
    y: "י",
    z: "ז",
  };

  let out = "";
  let i = 0;
  while (i < cleaned.length) {
    const pair = cleaned.slice(i, i + 2);
    const matchedDigraph = digraphs.find(([d]) => d === pair);
    if (matchedDigraph) {
      out += matchedDigraph[1];
      i += 2;
      continue;
    }
    const mapped = singleMap[cleaned[i]];
    if (mapped) out += mapped;
    i += 1;
  }
  return out;
}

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

export function getAtbashChar(char: string): string {
  const spec = LETTER_SPECS[char];
  if (!spec) return char;
  const idx = BASE_ALPHABET.indexOf(spec.baseChar);
  if (idx === -1) return char;
  return BASE_ALPHABET[BASE_ALPHABET.length - 1 - idx];
}

/**
 * Calculate 4 canonical Hebrew Gematria values + Atbash cipher + sacred resonances.
 * Accepts Hebrew text, Latin transliteration (e.g. "Ahavah", "YHVH", "Tiphareth"), or pure integers.
 */
export function calculateHebrewGematria(rawInput: string): GematriaResult {
  const trimmed = (rawInput || "").trim();
  const hasHebrew = Array.from(trimmed).some((ch) => Boolean(LETTER_SPECS[ch]));
  const hasLatin = /[a-zA-Z]/.test(trimmed);
  const wasTransliterated = !hasHebrew && hasLatin;
  const workingText = wasTransliterated ? transliterateLatinToHebrew(trimmed) : trimmed;

  const breakdown: GematriaBreakdownItem[] = [];
  let standard = 0;
  let gadol = 0;
  let katan = 0;
  let siduri = 0;
  let atbash = "";
  let atbashStandard = 0;

  for (const ch of workingText) {
    const spec = LETTER_SPECS[ch];
    if (!spec) continue;
    const atCh = getAtbashChar(ch);
    const atSpec = LETTER_SPECS[atCh];
    standard += spec.standard;
    gadol += spec.gadol;
    katan += spec.katan;
    siduri += spec.siduri;
    atbash += atCh;
    atbashStandard += atSpec ? atSpec.standard : 0;
    breakdown.push({
      char: spec.char,
      name: spec.name,
      standard: spec.standard,
      gadol: spec.gadol,
      katan: spec.katan,
      siduri: spec.siduri,
      atbashChar: atCh,
    });
  }

  // Also allow pure integer query (e.g. user types "137" or "207" or "496")
  const numericQuery = /^\d+$/.test(trimmed) ? parseInt(trimmed, 10) : null;
  const effectiveStd = breakdown.length > 0 ? standard : numericQuery ?? 0;

  const resonances = findGematriaResonances(effectiveStd);

  return {
    input: trimmed,
    hebrewOnly: breakdown.map((b) => b.char).join(""),
    wasTransliterated,
    standard: effectiveStd,
    gadol: breakdown.length > 0 ? gadol : effectiveStd,
    katan: breakdown.length > 0 ? katan : computeDigitalRoot(effectiveStd),
    digitalRoot: computeDigitalRoot(effectiveStd),
    siduri,
    atbash,
    atbashStandard,
    breakdown,
    resonances,
  };
}

/**
 * Find exact or digital-root sacred Kabbalah Gematria resonances for any integer
 */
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
