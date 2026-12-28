/**
 * Classical Ptolemaic Essential Dignities (先天尊貴度：廟旺陷落),
 * Hellenistic Day/Night Sect (晝夜星盤) & Arabic Lots (希臘福點 / 精神點)
 *
 * Dignity, sect and reception readings are original Traditional Chinese summaries of:
 * - J. M. Ashmand translation of Ptolemy, Tetrabiblos (1822)
 * - William Lilly, Christian Astrology (1647)
 */

import type { NatalChartResult } from "@/lib/types";

export type DignityStatus = "入廟 (Domicile)" | "入旺 (Exaltation)" | "失勢 (Detriment)" | "落陷 (Fall)" | "游走 (Peregrine)";

export interface PlanetDignityAudit {
  key: string;
  symbol: string;
  name: string;
  sign: string;
  house: number;
  status: DignityStatus;
  score: number; // +5, +4, 0, -4, -5
  tone: "jade" | "gold" | "cinnabar" | "indigo";
  plainMeaning: string;
}

export interface HellenisticLotReadout {
  name: string;
  nameEn: string;
  longitude: number;
  sign: string;
  degreeInSign: number;
  house: number;
  meaning: string;
}

export interface ClassicalAstroDignityReport {
  sect: "晝生盤 (Day Chart)" | "夜生盤 (Night Chart)";
  sectSummary: string;
  greatestBenefic: string;
  challengingMalefic: string;
  dignities: PlanetDignityAudit[];
  mutualReceptions: string[];
  planetaryJoys: string[];
  solarConditions: string[];
  lotOfFortune: HellenisticLotReadout;
  lotOfSpirit: HellenisticLotReadout;
}

const ZODIAC_ORDER = [
  "牡羊座", "金牛座", "雙子座", "巨蟹座", "獅子座", "處女座",
  "天秤座", "天蠍座", "射手座", "摩羯座", "水瓶座", "雙魚座",
] as const;

const SIGN_RULER: Record<string, string> = {
  牡羊座: "Mars",
  金牛座: "Venus",
  雙子座: "Mercury",
  巨蟹座: "Moon",
  獅子座: "Sun",
  處女座: "Mercury",
  天秤座: "Venus",
  天蠍座: "Mars",
  射手座: "Jupiter",
  摩羯座: "Saturn",
  水瓶座: "Saturn",
  雙魚座: "Jupiter",
};

const DIGNITY_TABLE: Record<
  string,
  { domicile: string[]; exaltation: string; detriment: string[]; fall: string; zh: string }
> = {
  Sun: {
    domicile: ["獅子座"],
    exaltation: "牡羊座",
    detriment: ["水瓶座"],
    fall: "天秤座",
    zh: "太陽",
  },
  Moon: {
    domicile: ["巨蟹座"],
    exaltation: "金牛座",
    detriment: ["摩羯座"],
    fall: "天蠍座",
    zh: "月亮",
  },
  Mercury: {
    domicile: ["雙子座", "處女座"],
    exaltation: "處女座",
    detriment: ["射手座", "雙魚座"],
    fall: "雙魚座",
    zh: "水星",
  },
  Venus: {
    domicile: ["金牛座", "天秤座"],
    exaltation: "雙魚座",
    detriment: ["天蠍座", "牡羊座"],
    fall: "處女座",
    zh: "金星",
  },
  Mars: {
    domicile: ["牡羊座", "天蠍座"],
    exaltation: "摩羯座",
    detriment: ["天秤座", "金牛座"],
    fall: "巨蟹座",
    zh: "火星",
  },
  Jupiter: {
    domicile: ["射手座", "雙魚座"],
    exaltation: "巨蟹座",
    detriment: ["雙子座", "處女座"],
    fall: "摩羯座",
    zh: "木星",
  },
  Saturn: {
    domicile: ["摩羯座", "水瓶座"],
    exaltation: "天秤座",
    detriment: ["巨蟹座", "獅子座"],
    fall: "牡羊座",
    zh: "土星",
  },
};

export interface ClassicalDignityCanon {
  ruleId: string;
  planetKey: string;
  status: DignityStatus;
  sourceBook: string;
  originalPrinciple: string;
  plainMeaning: string;
}

export const CLASSICAL_DIGNITY_CANON_DB: ClassicalDignityCanon[] = [
  { ruleId: "DIG-DOM", planetKey: "all", status: "入廟 (Domicile)", sourceBook: "《Christian Astrology・行星尊貴》", originalPrinciple: "A planet in its own house is as a man in his own home, able to act freely.", plainMeaning: "入廟如回到自家主場，該星所掌事務較能自主發揮。依據：《Christian Astrology・論行星入廟》" },
  { ruleId: "DIG-EXA", planetKey: "all", status: "入旺 (Exaltation)", sourceBook: "《Tetrabiblos・卷一》", originalPrinciple: "Exaltation raises a planet to conspicuous honour, as a guest received with ceremony.", plainMeaning: "入旺如貴賓登堂，特質容易被看見，也較容易被期待過度。依據：《四書・卷一・行星尊貴》" },
  { ruleId: "DIG-DET", planetKey: "all", status: "失勢 (Detriment)", sourceBook: "《Christian Astrology・行星無力》", originalPrinciple: "A planet opposite its house is peregrinating in a contrary place and must borrow another method.", plainMeaning: "失勢如客場作戰，宜改用非典型方法，不必硬套主場打法。依據：《Christian Astrology・論失勢》" },
  { ruleId: "DIG-FALL", planetKey: "all", status: "落陷 (Fall)", sourceBook: "《Tetrabiblos・卷一》", originalPrinciple: "Fall is the depression opposite exaltation; the planet labours, yet practice can temper the difficulty.", plainMeaning: "落陷課題較費力，後天練習往往練出更深的同理與韌性。依據：《四書・卷一・行星落陷》" },
  { ruleId: "DIG-PER", planetKey: "all", status: "游走 (Peregrine)", sourceBook: "《Christian Astrology・Peregrine》", originalPrinciple: "A planet with no essential dignity is peregrine, like a wanderer whose strength depends on accidental place.", plainMeaning: "游走之星可塑性高，成敗多看宮位、相位與接納。依據：《Christian Astrology・論游走》" },
];

export interface SectCanonPassage {
  ruleId: string;
  sect: "day" | "night";
  sourceBook: string;
  originalPrinciple: string;
  plainMeaning: string;
}

export const SECT_CANON_DB: SectCanonPassage[] = [
  { ruleId: "SECT-DAY", sect: "day", sourceBook: "《Tetrabiblos・卷一・晝夜》", originalPrinciple: "The Sun governs the day; Jupiter and Saturn of the diurnal sect rejoice above the earth.", plainMeaning: "晝生盤以太陽為主燈，木星較能提供貴人助力，火星急躁宜先留冷靜期。依據：《四書・卷一・晝夜分派》" },
  { ruleId: "SECT-NIGHT", sect: "night", sourceBook: "《Tetrabiblos・卷一・晝夜》", originalPrinciple: "The Moon governs the night; Venus and Mars of the nocturnal sect are strengthened below the earth.", plainMeaning: "夜生盤以月亮為主燈，金星較能帶來人緣與調和，土星壓力宜用紀律轉成長期功夫。依據：《四書・卷一・晝夜分派》" },
  { ruleId: "SECT-RECEP", sect: "day", sourceBook: "《Christian Astrology・Reception》", originalPrinciple: "Reception is when one planet is in the dignities of another; mutual reception is a strong testimony of assistance.", plainMeaning: "互容如互為房東：即使相位緊張，雙方仍可能彼此解圍。依據：《Christian Astrology・論接納》" },
];

const HOUSE_LOT_FOCUS: Record<number, string> = {
  1: "個人形象、身體能量與開創主體性",
  2: "個人現金流、資產積累與定價能力",
  3: "寫作傳播、短途移動、學習與同儕交流",
  4: "不動產、居家根基與家族底蘊",
  5: "創意作品、投資眼光、浪漫與舞台表現",
  6: "專業技術、日常系統、健康節律與服務口碑",
  7: "合夥結盟、親密伴侶與一對一高端客戶",
  8: "跨界融資、共同資產、心理洞察與資源整合",
  9: "遠行出海、高等教育、哲學出版與跨國視野",
  10: "社會聲望、事業高峰與權威公信力",
  11: "社群人脈、平台紅利、盟友與長期願景",
  12: "幕後策略、心靈修持、海外隱性資源與深度沉澱",
};

function norm360(d: number): number {
  return ((d % 360) + 360) % 360;
}

function buildLot(
  name: string,
  nameEn: string,
  lon: number,
  ascSignIdx: number,
  prefix: string
): HellenisticLotReadout {
  const norm = norm360(lon);
  const signIdx = Math.floor(norm / 30) % 12;
  const sign = ZODIAC_ORDER[signIdx];
  const degreeInSign = Math.round((norm % 30) * 10) / 10;
  const house = ((signIdx - ascSignIdx + 12) % 12) + 1;
  return {
    name,
    nameEn,
    longitude: Math.round(norm * 10) / 10,
    sign,
    degreeInSign,
    house,
    meaning: `${prefix}落於第 ${house} 宮（${sign}）：重點顯化於「${HOUSE_LOT_FOCUS[house]}」。`,
  };
}

export function evaluateClassicalAstroDignities(chart: NatalChartResult): ClassicalAstroDignityReport {
  const classical7 = chart.planets.filter((p) => Boolean(DIGNITY_TABLE[p.key]));
  const sun = chart.planets.find((p) => p.key === "Sun") || chart.planets[0];
  const moon = chart.planets.find((p) => p.key === "Moon") || chart.planets[1];

  // Hellenistic Sect: Sun in Houses 7..12 = above horizon (Day Chart); Houses 1..6 = below horizon (Night Chart)
  const isDayChart = sun ? sun.house >= 7 : true;
  const sect = isDayChart ? "晝生盤 (Day Chart)" : "夜生盤 (Night Chart)";
  const greatestBenefic = isDayChart ? "♃ 木星（晝生第一助力星）" : "♀︎ 金星（夜生第一助力星）";
  const challengingMalefic = isDayChart ? "♂︎ 火星（失時張力星・宜疏導急躁）" : "♄ 土星（失時張力星・宜防過度緊繃）";
  const sectSummary = isDayChart
    ? "太陽落於地平線上方（第 7–12 宮），屬晝生盤：太陽、木星、土星得時較順，木星為最大貴人助力；火星較易顯露急躁，行動前多留冷靜期。依據：《四書・卷一・晝夜分派》"
    : "太陽落於地平線下方（第 1–6 宮），屬夜生盤：月亮、金星、火星得時有力，金星為最大人緣與調和磁場；土星壓力感較明顯，適合用紀律與長期主義轉化考驗。依據：《四書・卷一・晝夜分派》";

  const dignities: PlanetDignityAudit[] = classical7.map((p) => {
    const rule = DIGNITY_TABLE[p.key];
    let status: DignityStatus = "游走 (Peregrine)";
    let score = 0;
    let tone: PlanetDignityAudit["tone"] = "indigo";
    let plainMeaning = "游走之星可塑性高，成敗多看宮位、相位與接納。依據：《Christian Astrology・論游走》";

    if (rule.domicile.includes(p.sign)) {
      status = "入廟 (Domicile)";
      score = 5;
      tone = "jade";
      plainMeaning = "入廟如回自家主場，此星所掌領域較能自主發揮與穩定產出。依據：《Christian Astrology・論行星入廟》";
    } else if (rule.exaltation === p.sign) {
      status = "入旺 (Exaltation)";
      score = 4;
      tone = "gold";
      plainMeaning = "入旺如貴賓登堂，特質容易被看見與放大，也宜避免被期待過度。依據：《四書・卷一・行星尊貴》";
    } else if (rule.detriment.includes(p.sign)) {
      status = "失勢 (Detriment)";
      score = -5;
      tone = "cinnabar";
      plainMeaning = "失勢如客場作戰，傳統打法較吃力，宜改用非典型創意或跨界方法。依據：《Christian Astrology・論失勢》";
    } else if (rule.fall === p.sign) {
      status = "落陷 (Fall)";
      score = -4;
      tone = "cinnabar";
      plainMeaning = "落陷課題早期較費力，後天刻意修煉後往往形成更深的同理與韌性。依據：《四書・卷一・行星落陷》";
    }

    return {
      key: p.key,
      symbol: p.symbol,
      name: p.name.replace("℞", ""),
      sign: p.sign,
      house: p.house,
      status,
      score,
      tone,
      plainMeaning,
    };
  });

  // Detect Classical Mutual Reception by Domicile (兩星互居對方入廟星座 -> 互容解救)
  const mutualReceptions: string[] = [];
  for (let i = 0; i < classical7.length; i++) {
    for (let j = i + 1; j < classical7.length; j++) {
      const a = classical7[i];
      const b = classical7[j];
      if (SIGN_RULER[a.sign] === b.key && SIGN_RULER[b.sign] === a.key && a.key !== b.key) {
        mutualReceptions.push(
          `${a.symbol}${a.name.replace("℞", "")}（${a.sign}）⇄ ${b.symbol}${b.name.replace("℞", "")}（${b.sign}）入廟互容：兩星互為後盾，逢張力能彼此解圍。依據：《Christian Astrology・論接納》`
        );
      }
    }
  }

  const ascSignIdx = Math.max(0, ZODIAC_ORDER.indexOf(chart.ascendantSign as (typeof ZODIAC_ORDER)[number]));
  const ascLon = ascSignIdx * 30 + (chart.ascendantDegree || 0);
  const sunLon = sun?.longitude ?? 0;
  const moonLon = moon?.longitude ?? 0;

  // Authentic Hellenistic Lot Formulas:
  // Day:   Fortune = ASC + Moon - Sun, Spirit = ASC + Sun - Moon
  // Night: Fortune = ASC + Sun - Moon, Spirit = ASC + Moon - Sun
  const fortuneLon = isDayChart ? ascLon + moonLon - sunLon : ascLon + sunLon - moonLon;
  const spiritLon = isDayChart ? ascLon + sunLon - moonLon : ascLon + moonLon - sunLon;

  const lotOfFortune = buildLot(
    "希臘福點（財富與順流處）",
    "Lot of Fortune",
    fortuneLon,
    ascSignIdx,
    "物質資源與外部機遇"
  );
  const lotOfSpirit = buildLot(
    "希臘精神點（志業與天命處）",
    "Lot of Spirit",
    spiritLon,
    ascSignIdx,
    "主動志業與長線使命"
  );

  // Classical Planetary Joys (希臘占星七星喜樂宮: Mercury H1, Moon H3, Venus H5, Mars H6, Sun H9, Jupiter H11, Saturn H12)
  const JOY_HOUSE_MAP: Record<string, { house: number; theme: string }> = {
    Mercury: { house: 1, theme: "思考表達與個人招牌直接合一，反應敏捷" },
    Moon: { house: 3, theme: "日常溝通、學習與鄰里人脈帶來安穩滋養" },
    Venus: { house: 5, theme: "創作美感、戀愛與舞台表現如魚得水" },
    Mars: { house: 6, theme: "把果決衝勁轉化為日常除錯與攻堅執行力" },
    Sun: { house: 9, theme: "遠見、出版教學與跨界探索最能點亮個人光彩" },
    Jupiter: { house: 11, theme: "社群盟友、貴人網絡與長期願景特別容易放大" },
    Saturn: { house: 12, theme: "幕後沉澱、獨處系統化與長期風控反成隱藏優勢" },
  };
  const planetaryJoys: string[] = [];
  for (const p of classical7) {
    const joy = JOY_HOUSE_MAP[p.key];
    if (joy && p.house === joy.house) {
      planetaryJoys.push(
        `${p.symbol}${p.name.replace("℞", "")}落第 ${p.house} 宮喜樂位（Planetary Joy）：${joy.theme}。`
      );
    }
  }

  // Classical Solar Conditions (日心 Cazimi <= 0.283° / 灼傷 Combust <= 8.5° / 日光下 Under the Beams <= 15°)
  const solarConditions: string[] = [];
  if (sun) {
    for (const p of classical7) {
      if (p.key === "Sun") continue;
      const diff = Math.abs(norm360(p.longitude - sun.longitude));
      const ang = diff > 180 ? 360 - diff : diff;
      const cleanName = `${p.symbol}${p.name.replace("℞", "")}`;
      if (ang <= 0.283) {
        solarConditions.push(
          `${cleanName}與太陽呈「日心合相」（Cazimi，距 ${ang.toFixed(2)}°）：罕見焦點加冕，該星特質高度聚焦且自帶光環。`
        );
      } else if (ang <= 8.5) {
        solarConditions.push(
          `${cleanName}位於太陽灼傷帶（Combust，距 ${ang.toFixed(1)}°）：該星容易被主觀意志蓋過，適合放慢步調、聽見旁人客觀回饋。`
        );
      } else if (ang <= 15) {
        solarConditions.push(
          `${cleanName}位於日光下（Under the Beams，距 ${ang.toFixed(1)}°）：能量偏向低調醞釀，越不急著張揚越能穩步累積實力。`
        );
      }
    }
  }

  return {
    sect,
    sectSummary,
    greatestBenefic,
    challengingMalefic,
    dignities,
    mutualReceptions,
    planetaryJoys,
    solarConditions,
    lotOfFortune,
    lotOfSpirit,
  };
}

export interface TraditionalAstroTechniqueCanon {
  ruleId: string;
  category: "喜樂宮" | "日光狀態" | "映點與主宰" | "接納傳光";
  title: string;
  sourceBook: string;
  plainMeaning: string;
  practicalTip: string;
}

/**
 * 古典傳統占星實戰技法 12 條（flatangle/flatlib × William Lilly 1647 × Ptolemy Tetrabiblos）
 * 補足行星喜樂宮、日心／灼傷、映點 Antiscia、全盤主宰星 Almuten 與傳光集光之古典斷法。
 */
export const FLATLIB_TRADITIONAL_TECHNIQUES_12_DB: readonly TraditionalAstroTechniqueCanon[] = [
  { ruleId: "TRAD-01", category: "喜樂宮", title: "水星喜樂於第一宮", sourceBook: "《Tetrabiblos》× 希臘七星喜樂宮", plainMeaning: "第一宮為舵手位，水星在此兼顧理性與表達，擅長用語言與思路為自己開路。", practicalTip: "多以寫作、簡報或系統整理展現價值，切忌思慮過快忽略傾聽。" },
  { ruleId: "TRAD-02", category: "喜樂宮", title: "月亮喜樂於第三宮", sourceBook: "《Tetrabiblos》× 希臘七星喜樂宮", plainMeaning: "第三宮主日常往來與學習，月亮落此帶來敏銳人情洞察與親和傳播力。", practicalTip: "透過穩定日常書寫、社群交流與短程走動，最容易累積長期好感。" },
  { ruleId: "TRAD-03", category: "喜樂宮", title: "金星喜樂於第五宮", sourceBook: "《Tetrabiblos》× 希臘七星喜樂宮", plainMeaning: "第五宮主創造、愉悅與作品，金星在此如回到藝廊主場，審美與魅力自然流露。", practicalTip: "把興趣與美感做成可交付的作品或品牌，收穫比硬拚更持久。" },
  { ruleId: "TRAD-04", category: "喜樂宮", title: "火星喜樂於第六宮", sourceBook: "《Tetrabiblos》× 希臘七星喜樂宮", plainMeaning: "第六宮主日常攻堅、修繕與紀律，火星充沛的動能在此能精準排解難題。", practicalTip: "替自己設計明確的體能與工作排程，把衝勁導向攻克具體硬骨頭。" },
  { ruleId: "TRAD-05", category: "喜樂宮", title: "太陽喜樂於第九宮", sourceBook: "《Tetrabiblos》× 希臘七星喜樂宮", plainMeaning: "第九宮為遠方與高維視野，太陽在此象徵以格局、理念與跨界學習照亮方向。", practicalTip: "持續進修、出海交流或分享專業方法論，能快速拉高個人影響力。" },
  { ruleId: "TRAD-06", category: "喜樂宮", title: "木星喜樂於第十一宮", sourceBook: "《Tetrabiblos》× 希臘七星喜樂宮", plainMeaning: "第十一宮主盟友、社群與願景，木星落此特別容易透過好圈子放大資源。", practicalTip: "主動連結志同道合的夥伴與平台，共創的複利遠勝單打獨鬥。" },
  { ruleId: "TRAD-07", category: "喜樂宮", title: "土星喜樂於第十二宮", sourceBook: "《Tetrabiblos》× 希臘七星喜樂宮", plainMeaning: "第十二宮主幕後與沉澱，土星擅長在安靜處建構長線底盤並預先化解隱憂。", practicalTip: "保留獨處復盤時間，專心打磨核心結構與備援方案，靜水深流。" },
  { ruleId: "TRAD-08", category: "日光狀態", title: "日心合相（Cazimi）", sourceBook: "《Christian Astrology・論日心》", plainMeaning: "行星落於太陽中心 17 角分內稱入日心，如獲君王親召，該星天賦獲得罕見強化。", practicalTip: "把該星對應的領域當成一生核心招牌集中打磨，辨識度極高。" },
  { ruleId: "TRAD-09", category: "日光狀態", title: "灼傷與日光下（Combust & Under Beams）", sourceBook: "《Christian Astrology・論灼傷》", plainMeaning: "行星距太陽過近時容易被主觀光環遮蔽，外人不易看見全貌，也易因過於投入而產生盲點。", practicalTip: "在該星所掌事務上主動引入外部校對或冷靜期，避免一廂情願。" },
  { ruleId: "TRAD-10", category: "映點與主宰", title: "映點暗合（Antiscia）", sourceBook: "《Christian Astrology》× 古典對稱度數", plainMeaning: "以冬夏至軸（巨蟹／摩羯 0°）鏡像對稱的兩顆行星，即使表面無主要相位，私下仍存在隱性連動。", practicalTip: "留意看似無關卻反覆同時出現的生活線索，常是幕後關鍵推手。" },
  { ruleId: "TRAD-11", category: "映點與主宰", title: "全盤主宰星（Almuten Figuris）", sourceBook: "Ibn Ezra × 古典五大生命點評分", plainMeaning: "綜合太陽、月亮、上升、福點與產前朔望點之尊貴度總分，找出幕後真正統籌全盤的領航行星。", practicalTip: "面臨人生重大取捨時，優先順應主宰星的節奏與優勢領域行事。" },
  { ruleId: "TRAD-12", category: "接納傳光", title: "傳光與集光（Translation & Collection of Light）", sourceBook: "《Christian Astrology・論傳光》", plainMeaning: "兩顆原本沒有直接相位的行星，若由第三顆移動較快或較慢的行星牽線連結，事件仍可透過中間人促成。", practicalTip: "合作卡關時不必硬碰硬，尋找雙方都信任的關鍵橋樑角色往往能迅速破冰。" },
];
