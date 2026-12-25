/**
 * 印度吠陀《Jaimini Sutras（傑米尼經）》七大角色星（Chara Karakas）原典資料庫
 *
 * 傑米尼派以恆星制七大古典行星（太陽至土星）於各自星座內的度數（0°–30°）由高至低排序，
 * 決定性指派人生七大靈魂與實務角色：
 * 1. Atmakaraka (AK) 靈魂核心星（度數最高）
 * 2. Amatyakaraka (AmK) 事業推手星（第二高）
 * 3. Bhratrikaraka (BK) 導師手足星
 * 4. Matrikaraka (MK) 內在安頓星
 * 5. Putrakaraka (PK) 創造智慧星
 * 6. Gnatikaraka (GK) 競爭歷練星
 * 7. Darakaraka (DK) 伴侶合作星（度數最低）
 */

import type { NatalChartResult } from "../types";
import { norm360 } from "../utils/astroCore";

export interface JaiminiKarakaRole {
  ruleId: string;
  code: "AK" | "AmK" | "BK" | "MK" | "PK" | "GK" | "DK";
  nameZh: string;
  sanskrit: string;
  domain: string;
  classicalEssence: string;
}

export interface AtmakarakaSoulLesson {
  ruleId: string;
  planetKey: "sun" | "moon" | "mars" | "mercury" | "jupiter" | "venus" | "saturn";
  planetZh: string;
  archetypeTitle: string;
  soulLesson: string;
  careerSynergy: string;
  modernPractice: string;
}

export interface ComputedJaiminiKarakaItem {
  role: JaiminiKarakaRole;
  planetKey: AtmakarakaSoulLesson["planetKey"];
  planetZh: string;
  siderealDegreeInSign: number;
  siderealSignZh: string;
  planetReading?: JaiminiKarakaPlanetReading;
}

export interface JaiminiKarakaAuditResult {
  karakas: ComputedJaiminiKarakaItem[];
  atmakaraka: ComputedJaiminiKarakaItem;
  amatyakaraka: ComputedJaiminiKarakaItem;
  darakaraka: ComputedJaiminiKarakaItem;
  akLesson: AtmakarakaSoulLesson;
  summary: string;
}

const RASHI_NAMES = [
  "牡羊座", "金牛座", "雙子座", "巨蟹座", "獅子座", "處女座",
  "天秤座", "天蠍座", "射手座", "摩羯座", "水瓶座", "雙魚座",
] as const;

const PLANET_ZH: Record<AtmakarakaSoulLesson["planetKey"], string> = {
  sun: "太陽",
  moon: "月亮",
  mars: "火星",
  mercury: "水星",
  jupiter: "木星",
  venus: "金星",
  saturn: "土星",
};

export const JAIMINI_7_KARAKA_ROLES_DB: JaiminiKarakaRole[] = [
  {
    ruleId: "JAIMINI-01",
    code: "AK",
    nameZh: "靈魂核心星（Atmakaraka）",
    sanskrit: "आत्मकारक",
    domain: "此生最高靈魂課題與真實驅動力",
    classicalEssence: "《Jaimini Sutras》視 AK 為全盤之王，代表靈魂此生最渴望突破與圓滿的核心功課。依據：《Jaimini Sutras・角色星・Atmakaraka》",
  },
  {
    ruleId: "JAIMINI-02",
    code: "AmK",
    nameZh: "事業推手星（Amatyakaraka）",
    sanskrit: "अमात्यकारक",
    domain: "職涯路徑、顧問能力與社會變現引擎",
    classicalEssence: "AmK 如君王身邊之宰相，指明最能協助你落實事業版圖與獲得世俗成就的專業模式。依據：《Jaimini Sutras・角色星・Amatyakaraka》",
  },
  {
    ruleId: "JAIMINI-03",
    code: "BK",
    nameZh: "導師手足星（Bhratrikaraka）",
    sanskrit: "भ्रातृकारक",
    domain: "貴人導師、同儕支持與勇氣信念",
    classicalEssence: "主導人生路上提攜你的師長與盟友類型，以及面對逆境時的內在膽識。依據：《Jaimini Sutras・角色星・Bhratrikaraka》",
  },
  {
    ruleId: "JAIMINI-04",
    code: "MK",
    nameZh: "內在安頓星（Matrikaraka）",
    sanskrit: "मातृकारक",
    domain: "心理安全感、居所滋養與情感底氣",
    classicalEssence: "揭示真正能讓你恢復能量、感到被滋養的家庭與生活環境模式。依據：《Jaimini Sutras・角色星・Matrikaraka》",
  },
  {
    ruleId: "JAIMINI-05",
    code: "PK",
    nameZh: "創造智慧星（Putrakaraka）",
    sanskrit: "पुत्रकारक",
    domain: "原創作品、投資直覺與門徒傳承",
    classicalEssence: "象徵你最具原創性的智識產出、創意靈感與長期影響力結晶。依據：《Jaimini Sutras・角色星・Putrakaraka》",
  },
  {
    ruleId: "JAIMINI-06",
    code: "GK",
    nameZh: "競爭歷練星（Gnatikaraka）",
    sanskrit: "ज्ञातिकारक",
    domain: "競爭阻力、壓力測試與鍛鍊成長點",
    classicalEssence: "指向職場與生活中反覆出現的挑戰與考驗，跨過即成不可替代的硬實力。依據：《Jaimini Sutras・角色星・Gnatikaraka》",
  },
  {
    ruleId: "JAIMINI-07",
    code: "DK",
    nameZh: "伴侶合作星（Darakaraka）",
    sanskrit: "दारकारक",
    domain: "親密伴侶氣質與一對一深度合作",
    classicalEssence: "恆星度數最低之星反主深層伴侶與核心合夥人特質，補足你性格的另一半。依據：《Jaimini Sutras・角色星・Darakaraka》",
  },
];

export const ATMAKARAKA_7_SOUL_LESSONS_DB: AtmakarakaSoulLesson[] = [
  {
    ruleId: "AK-SUN",
    planetKey: "sun",
    planetZh: "太陽",
    archetypeTitle: "謙遜領袖與真誠掌權者",
    soulLesson: "功課在於放下過度自我防衛與控制欲，學會以溫暖公信力而非虛榮去引領眾人。依據：《Jaimini Sutras・Atmakaraka・太陽》",
    careerSynergy: "適合獨立決策、品牌代表、團隊領導與建立長遠名譽的舞台。",
    modernPractice: "把「證明自己對」轉化為「讓整個團隊一起贏」，你的威望會倍數放大。",
  },
  {
    ruleId: "AK-MOON",
    planetKey: "moon",
    planetZh: "月亮",
    archetypeTitle: "深度共情與滋養守護者",
    soulLesson: "功課在於建立穩固的情感邊界，既能深切同理他人，又不被外界情緒牽著走。依據：《Jaimini Sutras・Atmakaraka・月亮》",
    careerSynergy: "適合品牌體驗、心理與教育、社群經營、餐飲美學與高信任顧問。",
    modernPractice: "先穩定自己的身心節律與睡眠品質，你敏銳的直覺就是最準確的商業雷達。",
  },
  {
    ruleId: "AK-MARS",
    planetKey: "mars",
    planetZh: "火星",
    archetypeTitle: "紀律戰士與果敢破局者",
    soulLesson: "功課在於駕馭急躁與怒氣，將強大爆發力導向保護弱者與攻克高難度目標。依據：《Jaimini Sutras・Atmakaraka・火星》",
    careerSynergy: "適合危機重組、創業開荒、工程技術、運動醫療與高強度商業開拓。",
    modernPractice: "衝突當下先冷靜 10 分鐘再回應，把火氣留給真正值得打的關鍵戰役。",
  },
  {
    ruleId: "AK-MERCURY",
    planetKey: "mercury",
    planetZh: "水星",
    archetypeTitle: "誠實智者與跨界轉譯者",
    soulLesson: "功課在於言行一致、化繁為簡，避免過度圓滑或陷入資訊焦慮與語言內耗。依據：《Jaimini Sutras・Atmakaraka・水星》",
    careerSynergy: "適合顧問分析、軟體與知識系統、寫作教學、商務談判與媒體傳播。",
    modernPractice: "只承諾做得到的事，用清晰簡潔的邏輯輸出建立無可挑剔的專業信用。",
  },
  {
    ruleId: "AK-JUPITER",
    planetKey: "jupiter",
    planetZh: "木星",
    archetypeTitle: "智慧導師與價值拓荒者",
    soulLesson: "功課在於尊重長輩、夥伴與不同觀點，避免過度理想化或好為人師。依據：《Jaimini Sutras・Atmakaraka・木星》",
    careerSynergy: "適合高等教育、企業培訓、投資策略、法律顧問與文化內容事業。",
    modernPractice: "把宏大願景拆成可落地的季度實驗，既保格局高度又見實際回報。",
  },
  {
    ruleId: "AK-VENUS",
    planetKey: "venus",
    planetZh: "金星",
    archetypeTitle: "美學創造者與關係平衡師",
    soulLesson: "功課在於辨識真誠連結與表層享樂的差別，在愛與物質豐盛中守住內在清淨。依據：《Jaimini Sutras・Atmakaraka・金星》",
    careerSynergy: "適合設計美學、精品品牌、公關合作、金融理財與高端生活服務。",
    modernPractice: "把審美直覺與人際魅力轉化為可長久累積的作品與品牌資產。",
  },
  {
    ruleId: "AK-SATURN",
    planetKey: "saturn",
    planetZh: "土星",
    archetypeTitle: "長期主義者與業力承擔者",
    soulLesson: "功課在於擁抱耐心與謙卑、不逃避責任，將早期壓力鍛造成無可動搖的深厚實力。依據：《Jaimini Sutras・Atmakaraka・土星》",
    careerSynergy: "適合實業管理、制度設計、長期投資、法規稽核與跨週期深耕產業。",
    modernPractice: "相信時間複利；當別人急於求快時，你的穩健與紀律將帶來壓倒性優勢。",
  },
];

export interface JaiminiKarakaPlanetReading {
  readingId: string;
  roleCode: JaiminiKarakaRole["code"];
  planetKey: AtmakarakaSoulLesson["planetKey"];
  reading: string;
  citation: string;
}

const KARAKA_PLANET_HINT: Record<AtmakarakaSoulLesson["planetKey"], string> = {
  sun: "太陽作此角色時，課題落在身分、父親式權威與被看見的責任",
  moon: "月亮作此角色時，課題落在情緒安頓、母親式滋養與群眾感受",
  mars: "火星作此角色時，課題落在勇氣、衝突處理與身體行動力",
  mercury: "水星作此角色時，課題落在言語、學習、交易與資訊誠實",
  jupiter: "木星作此角色時，課題落在導師、信念、擴張與倫理判斷",
  venus: "金星作此角色時，課題落在關係、審美、價值交換與享受邊界",
  saturn: "土星作此角色時，課題落在時間、責任、限制與長期結構",
};

const KARAKA_ROLE_HINT: Record<JaiminiKarakaRole["code"], string> = {
  AK: "靈魂核心要把這股力量練成此生主軸",
  AmK: "事業推手會把這股力量帶進職涯方法",
  BK: "導師手足會透過師友與膽識顯現這股力量",
  MK: "內在安頓要靠這股力量重建安全感",
  PK: "創造智慧會把這股力量做成作品與傳承",
  GK: "競爭歷練會用這股力量反覆測試你",
  DK: "伴侶合作會透過對方映出這股力量",
};

export const JAIMINI_KARAKA_PLANET_READINGS_DB: JaiminiKarakaPlanetReading[] = (
  ["AK", "AmK", "BK", "MK", "PK", "GK", "DK"] as const
).flatMap((roleCode) =>
  (["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"] as const).map((planetKey) => ({
    readingId: `JKR-${roleCode}-${planetKey.toUpperCase()}`,
    roleCode,
    planetKey,
    reading: `${KARAKA_PLANET_HINT[planetKey]}；${KARAKA_ROLE_HINT[roleCode]}。`,
    citation: "依據：《Jaimini Sutras・七角色星與七曜》",
  })),
);

export function getJaiminiKarakaPlanetReading(
  roleCode: JaiminiKarakaRole["code"],
  planetKey: AtmakarakaSoulLesson["planetKey"],
): JaiminiKarakaPlanetReading | undefined {
  return JAIMINI_KARAKA_PLANET_READINGS_DB.find((r) => r.roleCode === roleCode && r.planetKey === planetKey);
}

export function computeJaiminiCharaKarakas(
  natalChart: NatalChartResult,
  ayanamshaDeg = 24.15
): JaiminiKarakaAuditResult {
  const keys: AtmakarakaSoulLesson["planetKey"][] = [
    "sun",
    "moon",
    "mars",
    "mercury",
    "jupiter",
    "venus",
    "saturn",
  ];

  const ranked = keys
    .map((k) => {
      const p = natalChart.planets.find((pl) => pl.key.toLowerCase() === k);
      const sidLon = norm360((p?.longitude ?? 0) - ayanamshaDeg);
      const signIdx = Math.floor(sidLon / 30);
      const degInSign = Number((sidLon % 30).toFixed(2));
      return {
        planetKey: k,
        planetZh: PLANET_ZH[k],
        siderealDegreeInSign: degInSign,
        siderealSignZh: RASHI_NAMES[signIdx] || "牡羊座",
      };
    })
    .sort((a, b) => b.siderealDegreeInSign - a.siderealDegreeInSign);

  const karakas: ComputedJaiminiKarakaItem[] = ranked.map((item, idx) => {
    const role = JAIMINI_7_KARAKA_ROLES_DB[idx];
    return {
      role,
      ...item,
      planetReading: getJaiminiKarakaPlanetReading(role.code, item.planetKey),
    };
  });

  const atmakaraka = karakas[0];
  const amatyakaraka = karakas[1];
  const darakaraka = karakas[6];
  const akLesson =
    ATMAKARAKA_7_SOUL_LESSONS_DB.find((l) => l.planetKey === atmakaraka.planetKey) ??
    ATMAKARAKA_7_SOUL_LESSONS_DB[0];

  const summary = `《Jaimini Sutras》角色星定錨：靈魂核心星（AK）為${atmakaraka.planetZh}（${atmakaraka.siderealSignZh} ${atmakaraka.siderealDegreeInSign}°，「${akLesson.archetypeTitle}」）、事業推手星（AmK）為${amatyakaraka.planetZh}、伴侶合作星（DK）為${darakaraka.planetZh}。`;

  return {
    karakas,
    atmakaraka,
    amatyakaraka,
    darakaraka,
    akLesson,
    summary,
  };
}
