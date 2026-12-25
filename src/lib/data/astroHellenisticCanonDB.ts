/**
 * GENSHU · 玄樞 — 希臘化古典占星與波斯皇家恆星原典資料庫
 *
 * 考據來源（公領域古典原典 × 2026 開源傳統占星架構）：
 * - Claudius Ptolemy《Tetrabiblos》（占星四書，2nd c. CE；OpenGreekAndLatin/First1KGreek）
 * - Vettius Valens《Anthologiarum libri IX》（占星選集，2nd c. CE）：七大赫密斯之點（Seven Hermetic Lots）日夜分宗法則
 * - William Lilly《Christian Astrology》（1647）：定位星鏈（Dispositor Chain）、互容接納（Mutual Reception）與恆星考辨
 * - Agrippa《Three Books of Occult Philosophy》1651 英譯：七曜與四元素對應
 *
 * Pure data layer (Test #66 Clean DAG compliant — zero imports from engines/ or components/).
 */

export interface HermeticLotCanon {
  code: string;
  nameZh: string;
  nameEn: string;
  greekName: string;
  dayFormula: string;
  nightFormula: string;
  sourceBook: string;
  classicalTheme: string;
  modernGuidance: string;
}

export interface RoyalFixedStarCanon {
  code: string;
  nameZh: string;
  nameEn: string;
  isRoyalWatcher: boolean;
  tropicalLongitudeJ2000: number;
  signLabel: string;
  planetaryNature: string;
  sourceBook: string;
  gift: string;
  ethicalTest: string;
}

export interface MutualReceptionHit {
  planetA: string;
  signA: string;
  planetB: string;
  signB: string;
  summary: string;
}

export interface RoyalStarConjunctionHit {
  star: RoyalFixedStarCanon;
  planetName: string;
  orbDeg: number;
  summary: string;
}

export interface HellenisticCanonAuditResult {
  sect: "day" | "night";
  sectLabel: string;
  finalDispositor: string | null;
  mutualReceptions: MutualReceptionHit[];
  royalStarHits: RoyalStarConjunctionHit[];
  lotOfFortuneSign: string | null;
  lotOfSpiritSign: string | null;
  featuredLots: readonly HermeticLotCanon[];
  synthesisNote: string;
}

export const HELLENISTIC_7_HERMETIC_LOTS: readonly HermeticLotCanon[] = [
  {
    code: "LOT-01",
    nameZh: "福點（命運之點）",
    nameEn: "Lot of Fortune",
    greekName: "Tyche",
    dayFormula: "Asc + Moon − Sun",
    nightFormula: "Asc + Sun − Moon",
    sourceBook: "Vettius Valens《Anthologies》Book II",
    classicalTheme: "外在機遇、物質承載力、身體節律與環境順勢而來的資源。",
    modernGuidance: "福點所在宮位代表你最容易事半功倍、獲得外部環境助攻的領域。阿格里帕論月下世界分屬行星，福點所落之處宜先安頓身體與資源。",
  },
  {
    code: "LOT-02",
    nameZh: "靈點（心智與志業之點）",
    nameEn: "Lot of Spirit",
    greekName: "Daimon",
    dayFormula: "Asc + Sun − Moon",
    nightFormula: "Asc + Moon − Sun",
    sourceBook: "Vettius Valens《Anthologies》Book IV",
    classicalTheme: "自由意志、主動選擇、心智覺察與長期志業召喚。",
    modernGuidance: "與福點（被動機遇）相對，靈點代表你主動發起並能掌握主導權的志業核心。",
  },
  {
    code: "LOT-03",
    nameZh: "愛神點（渴望與連結之點）",
    nameEn: "Lot of Eros",
    greekName: "Eros",
    dayFormula: "Asc + Venus − Spirit",
    nightFormula: "Asc + Spirit − Venus",
    sourceBook: "Paulus Alexandrinus《Introductory Matters》",
    classicalTheme: "深層情感共鳴、盟友吸引力與令你全心投入的熱愛。",
    modernGuidance: "標記最能點燃內在熱情的關係與創作場域，避免在無感事務中空耗。",
  },
  {
    code: "LOT-04",
    nameZh: "必然點（邊界與課題之點）",
    nameEn: "Lot of Necessity",
    greekName: "Ananke",
    dayFormula: "Asc + Fortune − Mercury",
    nightFormula: "Asc + Mercury − Fortune",
    sourceBook: "Paulus Alexandrinus《Introductory Matters》",
    classicalTheme: "不可迴避的結構約束、責任契約與必須跨越的成長關卡。",
    modernGuidance: "看清現實條件的硬邊界後，反而能把精力集中在真正可控的槓桿上。",
  },
  {
    code: "LOT-05",
    nameZh: "勇氣點（破局與行動之點）",
    nameEn: "Lot of Courage",
    greekName: "Tolma",
    dayFormula: "Asc + Fortune − Mars",
    nightFormula: "Asc + Mars − Fortune",
    sourceBook: "Paulus Alexandrinus《Introductory Matters》",
    classicalTheme: "果斷決策、面對衝突的膽識與開荒拓土的行動力。",
    modernGuidance: "遇到僵局時，勇敢跨出第一步往往能為你打開原本看不見的資源。",
  },
  {
    code: "LOT-06",
    nameZh: "勝利點（信任與成就之點）",
    nameEn: "Lot of Victory",
    greekName: "Nike",
    dayFormula: "Asc + Jupiter − Spirit",
    nightFormula: "Asc + Spirit − Jupiter",
    sourceBook: "Paulus Alexandrinus《Introductory Matters》",
    classicalTheme: "長期信念、貴人提攜與跨過長跑後的最終收成。",
    modernGuidance: "提醒你把眼光放遠，選擇能累積複利與社會信任的長期賽道。",
  },
  {
    code: "LOT-07",
    nameZh: "業果點（反照與止損之點）",
    nameEn: "Lot of Nemesis",
    greekName: "Nemesis",
    dayFormula: "Asc + Fortune − Saturn",
    nightFormula: "Asc + Saturn − Fortune",
    sourceBook: "Paulus Alexandrinus《Introductory Matters》",
    classicalTheme: "隱藏盲點、因果平衡與過度膨脹後的校正力量。",
    modernGuidance: "順風時保持謙遜與風險備援，就能將盲點化為最穩健的防護網。",
  },
  {
    code: "LOT-08",
    nameZh: "婚姻之點（伴侶盟約點）",
    nameEn: "Lot of Marriage",
    greekName: "Gamos",
    dayFormula: "Asc + Venus − Saturn",
    nightFormula: "Asc + Saturn − Venus",
    sourceBook: "Paulus Alexandrinus × Al-Biruni",
    classicalTheme: "長期伴侶契約、婚姻穩定度與親密關係中的責任承擔。",
    modernGuidance: "觀察婚姻點與其定位星狀態，能看清你最重視的伴侶特質與長期磨合重心。",
  },
  {
    code: "LOT-09",
    nameZh: "高升之點（名望與事業登頂點）",
    nameEn: "Lot of Exaltation",
    greekName: "Hypsoma",
    dayFormula: "Asc + 19° Aries − Sun",
    nightFormula: "Asc + 3° Taurus − Moon",
    sourceBook: "Vettius Valens《Anthologies》Book II",
    classicalTheme: "社會聲望、破格提拔與代表作被大眾看見的關鍵領域。",
    modernGuidance: "將代表作與公開發聲聚焦在高升點所在宮位，最容易建立權威辨識度。",
  },
  {
    code: "LOT-10",
    nameZh: "根基之點（底氣與立身點）",
    nameEn: "Lot of Basis",
    greekName: "Basis",
    dayFormula: "Asc + Fortune − Spirit (shortest arc)",
    nightFormula: "Asc + Spirit − Fortune (shortest arc)",
    sourceBook: "Vettius Valens《Anthologies》Book II",
    classicalTheme: "人生底盤、長久安身立命之本與跨越低谷的韌性根源。",
    modernGuidance: "當外在局勢劇烈變動時，回到根基點所指的日常秩序就能迅速穩住心神。",
  },
  {
    code: "LOT-11",
    nameZh: "子嗣與創作之點",
    nameEn: "Lot of Children",
    greekName: "Tekna",
    dayFormula: "Asc + Saturn − Jupiter",
    nightFormula: "Asc + Jupiter − Saturn",
    sourceBook: "Paulus Alexandrinus《Introductory Matters》",
    classicalTheme: "世代傳承、心血作品、學生門徒與具生命力的長期創作。",
    modernGuidance: "無論是否育兒，此點皆對應你願意傾注心血培育並留給世界的代表結晶。",
  },
  {
    code: "LOT-12",
    nameZh: "疾厄覺察之點（身心保養點）",
    nameEn: "Lot of Chronic Illness",
    greekName: "Sinesis",
    dayFormula: "Asc + Mars − Saturn",
    nightFormula: "Asc + Saturn − Mars",
    sourceBook: "Vettius Valens × William Lilly",
    classicalTheme: "長期過勞訊號、壓力沉積部位與需要定期檢修的作息節點。",
    modernGuidance: "非醫療診斷：提醒你定期體檢、建立固定運動與睡眠護欄，防患於未然。",
  },
];

export const HELLENISTIC_12_HERMETIC_LOTS = HELLENISTIC_7_HERMETIC_LOTS;

export const ROYAL_AND_CLASSICAL_FIXED_STARS: readonly RoyalFixedStarCanon[] = [
  {
    code: "STAR-01",
    nameZh: "畢宿五（東方守護星）",
    nameEn: "Aldebaran",
    isRoyalWatcher: true,
    tropicalLongitudeJ2000: 69.78, // 9°47' Gemini
    signLabel: "雙子座 9.8°",
    planetaryNature: "火星性質",
    sourceBook: "Ptolemy《Tetrabiblos》Book I.9",
    gift: "極高的號召力、公開聲望與開創市場的領導氣場。",
    ethicalTest: "考驗「誠信」：只要堅守諾言與公開透明，聲望便長久穩固；切忌走捷徑失信。",
  },
  {
    code: "STAR-02",
    nameZh: "軒轅十四（北方守護星・王者之星）",
    nameEn: "Regulus",
    isRoyalWatcher: true,
    tropicalLongitudeJ2000: 149.83, // 29°50' Leo (~0° Virgo)
    signLabel: "獅子末／處女初 0°",
    planetaryNature: "火星 × 木星性質",
    sourceBook: "Ptolemy《Tetrabiblos》× William Lilly",
    gift: "天然的舞台中心感、高層貴人運與帶領團隊登頂的格局。",
    ethicalTest: "考驗「氣度」：絕不報復或沉溺私怨；以寬厚大度服眾，權柄便能守成。",
  },
  {
    code: "STAR-03",
    nameZh: "心宿二（西方守護星）",
    nameEn: "Antares",
    isRoyalWatcher: true,
    tropicalLongitudeJ2000: 249.77, // 9°46' Sagittarius
    signLabel: "射手座 9.8°",
    planetaryNature: "火星 × 木星性質",
    sourceBook: "Ptolemy《Tetrabiblos》Book I.9",
    gift: "深刻洞察力、破釜沉舟的轉型爆發力與危機中逆轉勝的魄力。",
    ethicalTest: "考驗「克制」：避免走極端或過度執著勝負；懂得適時收手即能化險為夷。",
  },
  {
    code: "STAR-04",
    nameZh: "北落師門（南方守護星）",
    nameEn: "Fomalhaut",
    isRoyalWatcher: true,
    tropicalLongitudeJ2000: 333.87, // 3°52' Pisces
    signLabel: "雙魚座 3.9°",
    planetaryNature: "金星 × 水星性質",
    sourceBook: "Ptolemy《Tetrabiblos》Book I.9",
    gift: "純粹理想主義、藝術美學天賦與跨越國界的文化影響力。",
    ethicalTest: "考驗「初心」：只要不被純粹利益腐蝕創作與理念初心，便能贏得深遠敬重。",
  },
  {
    code: "STAR-05",
    nameZh: "角宿一（穀穗吉星）",
    nameEn: "Spica",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 203.85, // 23°51' Libra
    signLabel: "天秤座 23.8°",
    planetaryNature: "金星 × 火星性質",
    sourceBook: "William Lilly《Christian Astrology》",
    gift: "古典占星公認第一大吉恆星，象徵才華被看見、作品豐收與逢凶化吉。",
    ethicalTest: "持續精進手藝並樂於分享成果，福澤與口碑自然源源不絕。",
  },
  {
    code: "STAR-06",
    nameZh: "大陵五（專注與轉化之星）",
    nameEn: "Algol",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 56.17, // 26°10' Taurus
    signLabel: "金牛座 26.2°",
    planetaryNature: "土星 × 木星性質",
    sourceBook: "William Lilly《Christian Astrology》",
    gift: "極致專注、深度研究與面對高難度真相毫不退縮的定力。",
    ethicalTest: "考驗「冷靜」：遇突發情緒或衝突時先暫停 24 小時，將強烈能量轉化為專業深耕。",
  },
  {
    code: "STAR-07",
    nameZh: "天狼星（夜空最亮恆星）",
    nameEn: "Sirius",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 104.08, // 14°05' Cancer
    signLabel: "巨蟹座 14.1°",
    planetaryNature: "木星 × 火星性質",
    sourceBook: "Ptolemy《Tetrabiblos》× William Lilly",
    gift: "把平凡日常化為耀眼成就的放大器，象徵非凡野心、守護力與高知名度。",
    ethicalTest: "考驗「節制」：能量極強如烈日，切忌因急於求成而灼傷身邊信任你的人。",
  },
  {
    code: "STAR-08",
    nameZh: "織女星（天琴座美學之星）",
    nameEn: "Vega",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 285.32, // 15°19' Capricorn
    signLabel: "摩羯座 15.3°",
    planetaryNature: "金星 × 水星性質",
    sourceBook: "Ptolemy《Tetrabiblos》Book I.9",
    gift: "極致的藝術感染力、外交魅力與化繁為簡的審美領袖氣質。",
    ethicalTest: "考驗「真誠」：以實力與真情支撐光環，不流於過度包裝。",
  },
  {
    code: "STAR-09",
    nameZh: "大角星（牧夫座先驅之星）",
    nameEn: "Arcturus",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 204.23, // 24°14' Libra
    signLabel: "天秤座 24.2°",
    planetaryNature: "火星 × 木星性質",
    sourceBook: "Ptolemy《Tetrabiblos》× Vivian Robson",
    gift: "開闢新道路的先驅者，善於為他人指出方向並以新方法贏得尊重與財富。",
    ethicalTest: "考驗「耐心」：領先時代一步時，記得留時間讓團隊跟上你的步伐。",
  },
  {
    code: "STAR-10",
    nameZh: "五車二（御夫座探索之星）",
    nameEn: "Capella",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 81.85, // 21°51' Gemini
    signLabel: "雙子座 21.9°",
    planetaryNature: "火星 × 水星性質",
    sourceBook: "Ptolemy《Tetrabiblos》Book I.9",
    gift: "永不枯竭的好奇心、跨界學習速度與受高層賞識的專業機智。",
    ethicalTest: "考驗「深耕」：興趣廣泛之餘，務必選定一項主力絕活磨成招牌。",
  },
  {
    code: "STAR-11",
    nameZh: "南河三（小犬座機敏之星）",
    nameEn: "Procyon",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 115.78, // 25°47' Cancer
    signLabel: "巨蟹座 25.8°",
    planetaryNature: "水星 × 火星性質",
    sourceBook: "Ptolemy《Tetrabiblos》× William Lilly",
    gift: "極快的臨場反應、抓住短線先機的爆發力與果決行動。",
    ethicalTest: "考驗「續航」：快贏之後記得把成果制度化，避免來得快去得也快。",
  },
  {
    code: "STAR-12",
    nameZh: "昴宿星團（七姊妹星團）",
    nameEn: "Pleiades",
    isRoyalWatcher: false,
    tropicalLongitudeJ2000: 60.0, // 0°00' Gemini
    signLabel: "雙子座 0.0°",
    planetaryNature: "月亮 × 火星性質",
    sourceBook: "Ptolemy《Tetrabiblos》× Classical Star Lore",
    gift: "細膩共情力、深邃直覺與看見集體情緒暗流的敏銳洞察。",
    ethicalTest: "考驗「界線」：避免過度吸收他人情緒重擔，學會適時抽離與自我保護。",
  },
];

const SIGN_ORDER = [
  "牡羊座", "金牛座", "雙子座", "巨蟹座", "獅子座", "處女座",
  "天秤座", "天蠍座", "射手座", "摩羯座", "水瓶座", "雙魚座",
] as const;

const SIGN_EN_TO_ZH: Record<string, string> = {
  Aries: "牡羊座", Taurus: "金牛座", Gemini: "雙子座", Cancer: "巨蟹座",
  Leo: "獅子座", Virgo: "處女座", Libra: "天秤座", Scorpio: "天蠍座",
  Sagittarius: "射手座", Capricorn: "摩羯座", Aquarius: "水瓶座", Pisces: "雙魚座",
};

/** Traditional Ptolemaic / Lilly 7-planet domicile rulers */
const TRADITIONAL_RULER: Record<string, string> = {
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

const CLASSICAL_SEVEN = new Set(["太陽", "月亮", "水星", "金星", "火星", "木星", "土星"]);

function normSign(sign: string): string {
  const clean = sign.trim();
  if (TRADITIONAL_RULER[clean]) return clean;
  if (SIGN_EN_TO_ZH[clean]) return SIGN_EN_TO_ZH[clean];
  for (const zh of SIGN_ORDER) {
    if (clean.includes(zh.replace("座", ""))) return zh;
  }
  return clean;
}

function normPlanetName(raw: string): string {
  return raw.replace(/[☉☽☿♀♂♃♄♅♆♇℞\s]/g, "").trim();
}

function angularDist(a: number, b: number): number {
  const d = Math.abs(((a - b) % 360 + 360) % 360);
  return d > 180 ? 360 - d : d;
}

function signFromLon(lon: number): string {
  const norm = ((lon % 360) + 360) % 360;
  return SIGN_ORDER[Math.floor(norm / 30) % 12];
}

/**
 * Deterministic Hellenistic & Traditional audit (Ptolemy × Vettius Valens × William Lilly).
 */
export function auditHellenisticCanon(chart: {
  planets: Array<{ name: string; sign: string; longitude: number; house?: number }>;
  ascendantLongitude?: number;
  ascendantSign?: string;
  ascendantDegree?: number;
}): HellenisticCanonAuditResult {
  const classicalPositions = new Map<string, { sign: string; lon: number; house?: number }>();
  for (const p of chart.planets) {
    const pName = normPlanetName(p.name);
    if (CLASSICAL_SEVEN.has(pName)) {
      classicalPositions.set(pName, {
        sign: normSign(p.sign),
        lon: p.longitude,
        house: p.house,
      });
    }
  }

  // 1. Day/Night Sect determination (Sun in Houses 7-12 = Day Sect)
  const sunPos = classicalPositions.get("太陽");
  const moonPos = classicalPositions.get("月亮");
  const isDay = sunPos?.house !== undefined ? sunPos.house >= 7 && sunPos.house <= 12 : true;
  const sect: "day" | "night" = isDay ? "day" : "night";
  const sectLabel = isDay
    ? "晝盤（太陽領宗・木星為最吉星、土星較易自律駕馭）"
    : "夜盤（月亮領宗・金星為最吉星、火星動能較易轉化）";

  // 2. Traditional Dispositor Chain & Final Dispositor
  let finalDispositor: string | null = null;
  for (const [pName, pos] of classicalPositions.entries()) {
    if (TRADITIONAL_RULER[pos.sign] === pName) {
      finalDispositor = `${pName}（落本垣${pos.sign}，自成定錨中心）`;
      break;
    }
  }

  // 3. Mutual Receptions by Domicile (William Lilly)
  const mutualReceptions: MutualReceptionHit[] = [];
  const entries = Array.from(classicalPositions.entries());
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      const [pA, posA] = entries[i];
      const [pB, posB] = entries[j];
      if (TRADITIONAL_RULER[posA.sign] === pB && TRADITIONAL_RULER[posB.sign] === pA) {
        mutualReceptions.push({
          planetA: pA,
          signA: posA.sign,
          planetB: pB,
          signB: posB.sign,
          summary: `${pA}（${posA.sign}）與${pB}（${posB.sign}）形成古典廟垣互容，雙方資源互通、危急時能彼此支援解圍。`,
        });
      }
    }
  }

  // 4. Four Royal Stars + Spica / Algol Conjunctions (orb <= 2.5 deg)
  const royalStarHits: RoyalStarConjunctionHit[] = [];
  for (const p of chart.planets) {
    const pName = normPlanetName(p.name);
    if (!CLASSICAL_SEVEN.has(pName)) continue;
    for (const star of ROYAL_AND_CLASSICAL_FIXED_STARS) {
      const orb = angularDist(p.longitude, star.tropicalLongitudeJ2000);
      if (orb <= 2.5) {
        royalStarHits.push({
          star,
          planetName: pName,
          orbDeg: Number(orb.toFixed(2)),
          summary: `${pName}精準合相「${star.nameZh}」（容許度 ${orb.toFixed(2)}°）：${star.gift}`,
        });
      }
    }
  }
  royalStarHits.sort((a, b) => a.orbDeg - b.orbDeg);

  // 5. Sect-aware Lot of Fortune & Lot of Spirit
  let ascLon = chart.ascendantLongitude;
  if (ascLon === undefined && chart.ascendantSign) {
    const sIdx = SIGN_ORDER.indexOf(normSign(chart.ascendantSign) as (typeof SIGN_ORDER)[number]);
    if (sIdx >= 0) ascLon = sIdx * 30 + (chart.ascendantDegree ?? 0);
  }
  let lotOfFortuneSign: string | null = null;
  let lotOfSpiritSign: string | null = null;
  if (ascLon !== undefined && sunPos && moonPos) {
    const fortuneLon = isDay ? ascLon + moonPos.lon - sunPos.lon : ascLon + sunPos.lon - moonPos.lon;
    const spiritLon = isDay ? ascLon + sunPos.lon - moonPos.lon : ascLon + moonPos.lon - sunPos.lon;
    lotOfFortuneSign = signFromLon(fortuneLon);
    lotOfSpiritSign = signFromLon(spiritLon);
  }

  const parts: string[] = [sectLabel];
  if (mutualReceptions.length > 0) parts.push(`偵測到 ${mutualReceptions.length} 組古典互容接納`);
  if (finalDispositor) parts.push(`定位定錨：${finalDispositor}`);
  if (royalStarHits.length > 0) parts.push(`觸發 ${royalStarHits.length} 顆古典皇家／典籍恆星合相`);

  return {
    sect,
    sectLabel,
    finalDispositor,
    mutualReceptions,
    royalStarHits,
    lotOfFortuneSign,
    lotOfSpiritSign,
    featuredLots: HELLENISTIC_7_HERMETIC_LOTS,
    synthesisNote: parts.join("；") + "。",
  };
}

export interface AgrippaElementalCanon {
  ruleId: string;
  element: string;
  qualities: string;
  classicalNote: string;
  plainMeaning: string;
  citation: string;
}

/** 阿格里帕四元素。既有 LOT-01..12 與 STAR-01..12 計數不變。 */
export const AGRIPPA_ELEMENTAL_4_DB: readonly AgrippaElementalCanon[] = [
  { ruleId: "AGEL-01", element: "火", qualities: "熱燥", classicalNote: "Fire is the most active element, giving light, heat, and motion.", plainMeaning: "火象過旺時先降速，火象不足時先點燃一件小事。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 3–5（1651）" },
  { ruleId: "AGEL-02", element: "水", qualities: "冷濕", classicalNote: "Water is moist and cold, binding and nourishing mixed bodies.", plainMeaning: "水象提醒情緒需要河道。先讓感受被聽見，再做決定。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 3–6（1651）" },
  { ruleId: "AGEL-03", element: "風", qualities: "熱濕", classicalNote: "Air is the medium of breath, speech, and subtle motion.", plainMeaning: "風象適合溝通與學習。話說清楚之前，先確認對方聽懂了沒有。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 6（1651）" },
  { ruleId: "AGEL-04", element: "土", qualities: "冷燥", classicalNote: "Earth is the foundation, giving weight, rest, and a place to stand.", plainMeaning: "土象要求交付。想法再好，也要變成一件摸得到的成果。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 5（1651）" },
];
