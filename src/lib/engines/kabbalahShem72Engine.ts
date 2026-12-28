/**
 * Kabbalah 72 Names of God (Shem HaMephorash · 每 5° 黃道守護聖名)
 * & Multi-System Gematria Resonance Engine (Ordinal / Pythagorean / Tree of Life).
 */

import type { SephirahId } from "@/lib/data/kabbalahTreeDB";

export interface Shem72NameEntry {
  index: number; // 1..72
  hebrew: string;
  latin: string;
  zhName: string;
  startDeg: number;
  endDeg: number;
  sephirah: string;
  sephirahId: Exclude<SephirahId, "daath">;
  gematriaStandard: number;
  gift: string;
  keynote: string;
}

export interface MultiGematriaResult {
  input: string;
  englishOrdinal: number;
  pythagoreanReduced: number;
  hebrewStandard: number;
  sephirahNum: number;
  sephirahName: string;
  majorArcanaIndex: number;
  majorArcanaName: string;
  summary: string;
}

const SHEM_72_RAW: [string, string, string, string, string][] = [
  ["והו", "Vehuiah", "維胡雅", "王冠 Kether", "開創意志與破局勇氣"],
  ["ילי", "Jeliel", "耶利耶", "王冠 Kether", "愛與和諧的轉化力量"],
  ["סיט", "Sitael", "西塔耶", "王冠 Kether", "建築藍圖與願景顯化"],
  ["עלם", "Elemiah", "艾勒米雅", "王冠 Kether", "撥雲見日與內在覺察"],
  ["מהש", "Mahasiah", "瑪哈西雅", "王冠 Kether", "身心療癒與跨界學習"],
  ["ללה", "Lelahel", "勒拉赫爾", "王冠 Kether", "靈感之光與美學創造"],
  ["אכא", "Achaiah", "阿卡雅", "王冠 Kether", "耐心深耕與洞見秩序"],
  ["כהת", "Cahetel", "卡赫特爾", "王冠 Kether", "豐盛祝福與感恩循環"],
  ["הזי", "Haziel", "哈茲耶", "智慧 Chokmah", "寬恕慈悲與高維貴人"],
  ["אלד", "Aladiah", "阿拉迪雅", "智慧 Chokmah", "修復過往與重新啟程"],
  ["לאו", "Lauviah", "勞維雅", "智慧 Chokmah", "卸下執念與名望顯揚"],
  ["ההע", "Hahaiah", "哈哈雅", "智慧 Chokmah", "無條件接納與夢境直覺"],
  ["יזל", "Iezalel", "耶薩勒爾", "智慧 Chokmah", "靈魂共鳴與真誠結盟"],
  ["מבה", "Mebahel", "梅巴赫爾", "智慧 Chokmah", "正義真相與清澈邊界"],
  ["הרי", "Hariel", "哈里耶", "智慧 Chokmah", "長遠視野與純淨決策"],
  ["הקם", "Hekamiah", "赫卡米雅", "智慧 Chokmah", "領袖風範與誠信守護"],
  ["לאו", "Lauviah II", "勞維雅二", "理解 Binah", "突破自我設限與預見力"],
  ["כלי", "Caliel", "卡利耶", "理解 Binah", "明辨是非與即時解圍"],
  ["לוו", "Leuviah", "勒維雅", "理解 Binah", "擴張記憶與智慧傳承"],
  ["פהל", "Pahaliah", "帕哈利雅", "理解 Binah", "內在定力與誘惑免疫"],
  ["נלך", "Nelchael", "奈爾卡耶", "理解 Binah", "破除負面循環與學識精進"],
  ["ייי", "Yeiayel", "耶亞耶", "理解 Binah", "商業遠航與聲譽開拓"],
  ["מלה", "Melahel", "梅拉赫爾", "理解 Binah", "自然療癒與旅途平安"],
  ["חהו", "Haheuiah", "哈赫維雅", "理解 Binah", "守護隱私與化險為夷"],
  ["נתה", "Nithaiah", "尼塔雅", "慈悲 Chesed", "靜心冥想與說出真相"],
  ["האא", "Haaiah", "哈亞雅", "慈悲 Chesed", "秩序外交與談判勝算"],
  ["ירת", "Yerathel", "耶拉特爾", "慈悲 Chesed", "傳播光明與資源整合"],
  ["שאה", "Seheiah", "塞赫雅", "慈悲 Chesed", "長壽安康與靈魂伴侶"],
  ["ריי", "Reiyel", "雷耶爾", "慈悲 Chesed", "釋放焦慮與專注當下"],
  ["אום", "Omael", "奧瑪耶", "慈悲 Chesed", "搭建橋樑與生生不息"],
  ["לכב", "Lecabel", "勒卡貝爾", "慈悲 Chesed", "將靈感貫徹到最終成果"],
  ["ושר", "Vasariah", "瓦薩里雅", "慈悲 Chesed", "記憶提取與優雅表達"],
  ["יחו", "Yehuiah", "耶胡雅", "嚴厲 Geburah", "洞悉暗流與識別忠誠"],
  ["להח", "Lehahiah", "勒哈雅", "嚴厲 Geburah", "紀律合作與放下傲慢"],
  ["כוק", "Chavaquiah", "卡瓦奎雅", "嚴厲 Geburah", "家族和解與共享豐盛"],
  ["מנד", "Menadel", "梅納德爾", "嚴厲 Geburah", "無畏行動與職涯突破"],
  ["אני", "Aniel", "阿尼耶", "嚴厲 Geburah", "宏觀全局與突破瓶頸"],
  ["חעם", "Haamiah", "哈米雅", "嚴厲 Geburah", "資源循環與儀式感顯化"],
  ["רהע", "Rehael", "雷哈耶", "嚴厲 Geburah", "轉逆為順與深度修復"],
  ["ייז", "Ieiazel", "耶亞澤爾", "嚴厲 Geburah", "文字藝術與情感慰藉"],
  ["ההה", "Hahahel", "哈哈赫爾", "美麗 Tiphareth", "召喚使命與純粹自信"],
  ["מיך", "Mikael", "米卡耶", "美麗 Tiphareth", "看見隱藏真相與領航力"],
  ["וול", "Veuliah", "維烏利雅", "美麗 Tiphareth", "擺脫依附與物質豐饒"],
  ["ילה", "Yelahiah", "耶拉雅", "美麗 Tiphareth", "果敢決斷與戰略勝出"],
  ["סאל", "Sealiah", "塞亞利雅", "美麗 Tiphareth", "低谷反彈與生命動能"],
  ["ערי", "Ariel", "阿瑞爾", "美麗 Tiphareth", "確信直覺與發現寶藏"],
  ["עשל", "Asaliah", "阿薩利雅", "美麗 Tiphareth", "全局轉化與高階洞察"],
  ["מיה", "Mihael", "米哈耶", "美麗 Tiphareth", "合一和諧與直覺預感"],
  ["והו", "Vehuel", "維胡耶", "勝利 Netzach", "卓越聲望與高尚格局"],
  ["דני", "Daniel", "丹尼爾", "勝利 Netzach", "說服口才與關鍵選擇"],
  ["החש", "Hahasiah", "哈哈西雅", "勝利 Netzach", "深層轉化與萬物醫理"],
  ["עמם", "Imamiah", "伊瑪米雅", "勝利 Netzach", "以熱情衝破所有阻礙"],
  ["ננא", "Nanael", "納納耶", "勝利 Netzach", "無私溝通與高階哲思"],
  ["נית", "Nithael", "尼塔赫爾", "勝利 Netzach", "永續基業與永恆青春"],
  ["מבה", "Mebahiah", "梅巴希雅", "勝利 Netzach", "夢想落地與清晰思考"],
  ["פוי", "Poyel", "波耶爾", "勝利 Netzach", "平息怒氣與富足機運"],
  ["נמם", "Nemamiah", "奈瑪米雅", "榮耀 Hod", "聆聽內在指引與統帥力"],
  ["ייל", "Yeialel", "耶拉勒爾", "榮耀 Hod", "放下過去與心理韌性"],
  ["הרח", "Harahel", "哈拉赫爾", "榮耀 Hod", "智識財富與資源管理"],
  ["מצר", "Mitzrael", "米茲拉耶", "榮耀 Hod", "內在自由與突破框架"],
  ["ומב", "Umabel", "烏瑪貝爾", "榮耀 Hod", "同頻友誼與科學探索"],
  ["יהה", "Iahhel", "雅赫爾", "榮耀 Hod", "身教典範與純淨求知"],
  ["ענו", "Anauel", "阿納維爾", "榮耀 Hod", "感恩聚財與跨界商業"],
  ["מחי", "Mehiel", "梅希耶", "榮耀 Hod", "寫作傳播與正向感染力"],
  ["דמב", "Damabiah", "達瑪比雅", "基礎 Yesod", "智慧之泉與長線佈局"],
  ["מנק", "Manakel", "瑪納凱爾", "基礎 Yesod", "承擔責任與情緒安穩"],
  ["איע", "Eyael", "艾亞耶", "基礎 Yesod", "超越期待與靈性昇華"],
  ["חבו", "Habuhiah", "哈布雅", "基礎 Yesod", "豐收成果與活力再生"],
  ["ראה", "Rochel", "羅赫爾", "基礎 Yesod", "尋回失落資源與定位"],
  ["יבם", "Jabamiah", "雅巴米雅", "基礎 Yesod", "煉金轉化與重塑秩序"],
  ["היי", "Haiaiel", "哈亞耶", "基礎 Yesod", "預見先機與果斷保護"],
  ["מום", "Mumiah", "穆米雅", "基礎 Yesod", "圓滿收尾與全新啟幕"],
];

const SEPHIRAH_LABEL_TO_ID: Record<string, Exclude<SephirahId, "daath">> = {
  "王冠 Kether": "kether",
  "智慧 Chokmah": "chokhmah",
  "理解 Binah": "binah",
  "慈悲 Chesed": "chesed",
  "嚴厲 Geburah": "geburah",
  "美麗 Tiphareth": "tiphareth",
  "勝利 Netzach": "netzach",
  "榮耀 Hod": "hod",
  "基礎 Yesod": "yesod",
};

const HEBREW_VAL_EARLY: Record<string, number> = {
  א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9,
  י: 10, כ: 20, ך: 20, ל: 30, מ: 40, ם: 40, נ: 50, ן: 50,
  ס: 60, ע: 70, פ: 80, ף: 80, צ: 90, ץ: 90, ק: 100, ר: 200, ש: 300, ת: 400,
};

function calcHebrewSum(hebrew: string): number {
  return Array.from(hebrew).reduce((sum, ch) => sum + (HEBREW_VAL_EARLY[ch] || 0), 0);
}

export const SHEM_72_NAMES_DB: Shem72NameEntry[] = SHEM_72_RAW.map(
  ([hebrew, latin, zhName, sephirah, gift], idx) => ({
    index: idx + 1,
    hebrew,
    latin,
    zhName,
    startDeg: idx * 5,
    endDeg: (idx + 1) * 5,
    sephirah,
    sephirahId: SEPHIRAH_LABEL_TO_ID[sephirah] || "kether",
    gematriaStandard: calcHebrewSum(hebrew),
    gift,
    keynote: `黃道 ${idx * 5}°–${(idx + 1) * 5}° 守護位・隸屬${sephirah}`,
  })
);

export function lookupShem72BySephirah(sephirahId: SephirahId): Shem72NameEntry[] {
  return SHEM_72_NAMES_DB.filter((entry) => entry.sephirahId === sephirahId);
}

const SEPHIRAH_BY_NUM: Record<number, string> = {
  1: "王冠 Kether（靈魂起點）",
  2: "智慧 Chokmah（創意脈衝）",
  3: "理解 Binah（結構洞察）",
  4: "慈悲 Chesed（擴張資源）",
  5: "嚴厲 Geburah（邊界突破）",
  6: "美麗 Tiphareth（核心平衡）",
  7: "勝利 Netzach（情感熱情）",
  8: "榮耀 Hod（邏輯溝通）",
  9: "基礎 Yesod（潛意識顯化）",
  10: "王國 Malkuth（物質落地）",
};

const MAJOR_ARCANA_22 = [
  "愚者", "魔術師", "女祭司", "皇后", "皇帝", "教皇", "戀人", "戰車",
  "力量", "隱者", "命運之輪", "正義", "倒吊人", "死神", "節制", "惡魔",
  "高塔", "星星", "月亮", "太陽", "審判", "世界",
] as const;

const HEBREW_VAL: Record<string, number> = {
  א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9,
  י: 10, כ: 20, ך: 20, ל: 30, מ: 40, ם: 40, נ: 50, ן: 50,
  ס: 60, ע: 70, פ: 80, ף: 80, צ: 90, ץ: 90, ק: 100, ר: 200, ש: 300, ת: 400,
};

function reducePythagorean(n: number): number {
  let v = Math.abs(Math.floor(n));
  if (v === 0) return 9;
  while (v > 9 && v !== 11 && v !== 22) {
    v = String(v)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return v;
}

/**
 * Maps a tropical Sun ecliptic longitude (0..360) to the exact Shem HaMephorash guardian name (every 5°).
 */
export function lookupNatalShem72(sunLongitude: number): Shem72NameEntry {
  const norm = ((sunLongitude % 360) + 360) % 360;
  const idx = Math.floor(norm / 5) % 72;
  return SHEM_72_NAMES_DB[idx];
}

/**
 * Multi-System Gematria Resonance Calculator (English Ordinal + Pythagorean + Hebrew Standard).
 */
export function calculateMultiGematria(rawInput: string): MultiGematriaResult {
  const input = (rawInput || "GENSHU").trim() || "GENSHU";
  let englishOrdinal = 0;
  let hebrewStandard = 0;

  for (const ch of Array.from(input)) {
    const upper = ch.toUpperCase();
    const code = upper.charCodeAt(0);
    if (code >= 65 && code <= 90) {
      englishOrdinal += code - 64;
    } else if (HEBREW_VAL[ch]) {
      hebrewStandard += HEBREW_VAL[ch];
    } else if (code >= 0x4e00 && code <= 0x9fff) {
      // Deterministic CJK ordinal weight (1..26) for Chinese keywords/names
      englishOrdinal += (code % 26) + 1;
    }
  }

  const baseTotal = hebrewStandard > 0 ? hebrewStandard : Math.max(1, englishOrdinal);
  const pythagoreanReduced = reducePythagorean(baseTotal);
  const sephirahNum = ((baseTotal - 1) % 10) + 1;
  const sephirahName = SEPHIRAH_BY_NUM[sephirahNum];
  const majorArcanaIndex = baseTotal % 22;
  const majorArcanaName = MAJOR_ARCANA_22[majorArcanaIndex];

  const summary = `「${input}」的數秘總值為 ${baseTotal}（縮減數 ${pythagoreanReduced}），對應生命之樹第 ${sephirahNum} 原質【${sephirahName}】與塔羅大牌【${majorArcanaIndex}. ${majorArcanaName}】。`;

  return {
    input,
    englishOrdinal,
    pythagoreanReduced,
    hebrewStandard,
    sephirahNum,
    sephirahName,
    majorArcanaIndex,
    majorArcanaName,
    summary,
  };
}
