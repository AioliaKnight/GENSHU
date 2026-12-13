import type {
  DrawnTarotCard,
  NatalChartResult,
  NatalPlanetPosition,
} from "../types";
import {
  getTarotArtworkPath,
  TAROT_78_DECK,
  type TarotCardDef,
  type TarotElement,
} from "../data/tarot78DB";
import {
  lookupDecanByLongitude,
  ZODIAC_DECANS_36_DB,
  type ZodiacDecanCanon,
} from "../data/astroClassicsCanonDB";

/**
 * MingLi Studio · Astrology × Tarot Bidirectional Correspondence Engine (v4.4)
 *
 * Grounded in:
 * - Hermetic Order of the Golden Dawn 《Book T》 & Aleister Crowley 《Liber 777》
 * - 12 Zodiac Signs ↔ 12 Major Arcana
 * - 7 Classical Planets + 3 Transpersonal Planets ↔ 10 Major Arcana
 * - 36 Chaldean Decans (10° each, 360° full ecliptic) ↔ 36 Numbered Minor Arcana (2–10)
 * - 16 Court & Ace Cards ↔ Elemental Quadrants & Astrological Triplicities (House Triads)
 */

const CARD_BY_ID = new Map<string, TarotCardDef>(
  TAROT_78_DECK.map((c) => [c.id, c])
);

export const ZODIAC_ORDER_ZH = [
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

export const ZODIAC_TO_MAJOR_ID: Record<string, string> = {
  牡羊座: "major-4", // IV 皇帝
  金牛座: "major-5", // V 教皇
  雙子座: "major-6", // VI 戀人
  巨蟹座: "major-7", // VII 戰車
  獅子座: "major-8", // VIII 力量
  處女座: "major-9", // IX 隱者
  天秤座: "major-11", // XI 正義
  天蠍座: "major-13", // XIII 死神
  射手座: "major-14", // XIV 節制
  摩羯座: "major-15", // XV 惡魔
  水瓶座: "major-17", // XVII 星星
  雙魚座: "major-18", // XVIII 月亮
};

export const PLANET_TO_MAJOR_ID: Record<string, string> = {
  Sun: "major-19", // XIX 太陽
  Moon: "major-2", // II 女祭司
  Mercury: "major-1", // I 魔術師
  Venus: "major-3", // III 皇后
  Mars: "major-16", // XVI 高塔
  Jupiter: "major-10", // X 命運之輪
  Saturn: "major-21", // XXI 世界
  Uranus: "major-0", // 0 愚者 (風 / 天王星)
  Neptune: "major-12", // XII 倒吊人 (水 / 海王星)
  Pluto: "major-20", // XX 審判 (火 / 冥王星)
  NorthNode: "major-10", // 北交點 → 命運之輪（業力演化軸）
};

export const PLANET_ZH_LABEL: Record<string, string> = {
  Sun: "太陽",
  Moon: "月亮",
  Mercury: "水星",
  Venus: "金星",
  Mars: "火星",
  Jupiter: "木星",
  Saturn: "土星",
  Uranus: "天王星",
  Neptune: "海王星",
  Pluto: "冥王星",
  NorthNode: "北交點",
};

/**
 * Exact 36 Golden Dawn Decans (index 0..35, 0° Aries through 360° Pisces)
 * mapped 1-to-1 to the 36 numbered Minor Arcana cards (2..10 of Wands/Cups/Swords/Pentacles).
 */
export const DECAN_INDEX_TO_MINOR_ID: readonly string[] = [
  // Aries 0°-30° (Cardinal Fire)
  "wands-2", "wands-3", "wands-4",
  // Taurus 30°-60° (Fixed Earth)
  "pentacles-5", "pentacles-6", "pentacles-7",
  // Gemini 60°-90° (Mutable Air)
  "swords-8", "swords-9", "swords-10",
  // Cancer 90°-120° (Cardinal Water)
  "cups-2", "cups-3", "cups-4",
  // Leo 120°-150° (Fixed Fire)
  "wands-5", "wands-6", "wands-7",
  // Virgo 150°-180° (Mutable Earth)
  "pentacles-8", "pentacles-9", "pentacles-10",
  // Libra 180°-210° (Cardinal Air)
  "swords-2", "swords-3", "swords-4",
  // Scorpio 210°-240° (Fixed Water)
  "cups-5", "cups-6", "cups-7",
  // Sagittarius 240°-270° (Mutable Fire)
  "wands-8", "wands-9", "wands-10",
  // Capricorn 270°-300° (Cardinal Earth)
  "pentacles-2", "pentacles-3", "pentacles-4",
  // Aquarius 300°-330° (Fixed Air)
  "swords-5", "swords-6", "swords-7",
  // Pisces 330°-360° (Mutable Water)
  "cups-8", "cups-9", "cups-10",
] as const;

const MINOR_ID_TO_DECAN_INDEX = new Map<string, number>(
  DECAN_INDEX_TO_MINOR_ID.map((id, idx) => [id, idx])
);

const MAJOR_ID_TO_SIGN = new Map<string, string>(
  Object.entries(ZODIAC_TO_MAJOR_ID).map(([sign, id]) => [id, sign])
);

const MAJOR_ID_TO_PLANET = new Map<string, string>(
  Object.entries(PLANET_TO_MAJOR_ID)
    .filter(([k]) => k !== "NorthNode")
    .map(([planet, id]) => [id, planet])
);

export const ELEMENT_SUIT_META: Record<
  TarotElement,
  {
    suitZh: string;
    houseTriad: number[];
    houseTriadLabel: string;
    signs: string[];
    energyTheme: string;
  }
> = {
  火: {
    suitZh: "權杖 Wands",
    houseTriad: [1, 5, 9],
    houseTriadLabel: "火象生命三方宮（1・5・9 宮）",
    signs: ["牡羊座", "獅子座", "射手座"],
    energyTheme: "意志開創、自我展現與遠景行動",
  },
  土: {
    suitZh: "星幣 Pentacles",
    houseTriad: [2, 6, 10],
    houseTriadLabel: "土象物質三方宮（2・6・10 宮）",
    signs: ["金牛座", "處女座", "摩羯座"],
    energyTheme: "資源累積、專業打磨與社會成就",
  },
  風: {
    suitZh: "寶劍 Swords",
    houseTriad: [3, 7, 11],
    houseTriadLabel: "風象關係三方宮（3・7・11 宮）",
    signs: ["雙子座", "天秤座", "水瓶座"],
    energyTheme: "思辨溝通、合作契約與社群願景",
  },
  水: {
    suitZh: "聖杯 Cups",
    houseTriad: [4, 8, 12],
    houseTriadLabel: "水象心靈三方宮（4・8・12 宮）",
    signs: ["巨蟹座", "天蠍座", "雙魚座"],
    energyTheme: "情感歸屬、深層轉化與直覺療癒",
  },
};

const HOUSE_SHORT_TOPIC: Record<number, string> = {
  1: "自我形象與開創起點",
  2: "財務價值與安全根基",
  3: "思維溝通與學習交流",
  4: "家庭內在與情感根源",
  5: "創作熱愛與表現舞台",
  6: "日常工作與健康節律",
  7: "伴侶合夥與重要關係",
  8: "深層轉化與共享資源",
  9: "遠行哲思與視野擴張",
  10: "事業地位與社會使命",
  11: "社群人脈與長遠願景",
  12: "潛意識沉澱與靈性修整",
};

export interface CardAstroAttribution {
  card: TarotCardDef;
  artworkPath: string;
  category:
    | "planet_major"
    | "zodiac_major"
    | "decan_minor"
    | "court_element"
    | "ace_root";
  categoryLabel: string;
  astroLabel: string;
  element: TarotElement;
  signZh: string | null;
  planetKey: string | null;
  decan: ZodiacDecanCanon | null;
  longitudeRange: [number, number] | null;
  goldenDawnNote: string;
}

export interface NatalPlanetTarotBridge {
  planetKey: string;
  planetName: string;
  planetSymbol: string;
  sign: string;
  degree: number;
  house: number;
  longitude: number;
  decan: ZodiacDecanCanon;
  decanCard: TarotCardDef;
  decanCardArt: string;
  signMajorCard: TarotCardDef;
  signMajorArt: string;
  planetMajorCard: TarotCardDef | null;
  planetMajorArt: string | null;
  synthesisNote: string;
}

export interface NatalToTarotBridgeReport {
  planets: NatalPlanetTarotBridge[];
  byPlanetKey: Record<string, NatalPlanetTarotBridge>;
  ascBridge: {
    sign: string;
    degree: number;
    longitude: number;
    decan: ZodiacDecanCanon;
    signMajorCard: TarotCardDef;
    signMajorArt: string;
    decanCard: TarotCardDef;
    decanCardArt: string;
  };
  mcBridge: {
    sign: string;
    degree: number;
    longitude: number;
    decan: ZodiacDecanCanon;
    signMajorCard: TarotCardDef;
    signMajorArt: string;
    decanCard: TarotCardDef;
    decanCardArt: string;
  };
  elementSuits: Array<{
    element: TarotElement;
    suitZh: string;
    natalPct: number;
    houseTriadLabel: string;
    energyTheme: string;
  }>;
  dominantElement: TarotElement;
  summaryLine: string;
}

export interface TarotSpreadAstroHit {
  positionTitle: string;
  card: TarotCardDef;
  isReversed: boolean;
  artworkPath: string;
  attribution: CardAstroAttribution;
  activatedHouse: number | null;
  activatedHouseTopic: string | null;
  matchedNatalPlanets: Array<{
    key: string;
    name: string;
    symbol: string;
    sign: string;
    degree: number;
    house: number;
    matchType: "direct_planet" | "exact_decan" | "same_sign" | "element_triad";
    matchLabel: string;
  }>;
  resonanceWeight: number; // 0..100
  plainInterpretation: string;
}

export interface TarotWheelOverlayArc {
  id: string;
  cardId: string;
  cardName: string;
  positionTitle: string;
  isReversed: boolean;
  startLon: number;
  endLon: number;
  midLon: number;
  kind: "decan" | "sign" | "planet";
  planetKey?: string;
}

export interface TarotSpreadNatalReport {
  resonanceScore: number; // 0..100
  resonanceLabel: string;
  hits: TarotSpreadAstroHit[];
  activatedHouses: Array<{
    house: number;
    signZh: string;
    topic: string;
    count: number;
    cards: string[];
  }>;
  triggeredPlanetKeys: string[];
  wheelOverlays: TarotWheelOverlayArc[];
  dominantElement: TarotElement;
  elementAlignmentNote: string;
  synthesisHeadline: string;
  synthesisBody: string;
}

function getCardOrFallback(cardId: string): TarotCardDef {
  return CARD_BY_ID.get(cardId) ?? TAROT_78_DECK[0];
}

function signBaseLon(signZh: string): number {
  const idx = ZODIAC_ORDER_ZH.findIndex((s) => signZh.startsWith(s.slice(0, 2)));
  return idx >= 0 ? idx * 30 : 0;
}

function wholeSignHouseForSign(signZh: string, ascSign: string): number {
  const ascIdx = ZODIAC_ORDER_ZH.findIndex((s) => ascSign.startsWith(s.slice(0, 2)));
  const signIdx = ZODIAC_ORDER_ZH.findIndex((s) => signZh.startsWith(s.slice(0, 2)));
  if (ascIdx < 0 || signIdx < 0) return 1;
  return ((signIdx - ascIdx + 12) % 12) + 1;
}

export function getCardAstroAttribution(cardId: string): CardAstroAttribution {
  const card = getCardOrFallback(cardId);
  const artworkPath = getTarotArtworkPath(card.id);

  // 1. Major Arcana -> Zodiac Sign
  const signZh = MAJOR_ID_TO_SIGN.get(card.id) ?? null;
  if (signZh) {
    const start = signBaseLon(signZh);
    return {
      card,
      artworkPath,
      category: "zodiac_major",
      categoryLabel: "黃道星座大牌",
      astroLabel: `${signZh}（${start}°–${start + 30}°）`,
      element: card.element,
      signZh,
      planetKey: null,
      decan: null,
      longitudeRange: [start, start + 30],
      goldenDawnNote: `金色黎明《Book T》將【${card.roman}. ${card.name}】歸屬於${signZh}全宮（30°），主導該宮位的核心原型課題。`,
    };
  }

  // 2. Major Arcana -> Classical / Transpersonal Planet
  const planetKey = MAJOR_ID_TO_PLANET.get(card.id) ?? null;
  if (planetKey) {
    const pZh = PLANET_ZH_LABEL[planetKey] ?? planetKey;
    return {
      card,
      artworkPath,
      category: "planet_major",
      categoryLabel: "行星原型大牌",
      astroLabel: `${pZh}（${card.astro}）`,
      element: card.element,
      signZh: null,
      planetKey,
      decan: null,
      longitudeRange: null,
      goldenDawnNote: `【${card.roman}. ${card.name}】直接呼應星盤中的「${pZh}」行星能量，抽到此牌代表該行星所落宮位與相位正被點亮。`,
    };
  }

  // 3. Minor Arcana 2..10 -> Exact 10° Chaldean Decan
  const decanIdx = MINOR_ID_TO_DECAN_INDEX.get(card.id);
  if (decanIdx !== undefined) {
    const decan = ZODIAC_DECANS_36_DB[decanIdx];
    return {
      card,
      artworkPath,
      category: "decan_minor",
      categoryLabel: "黃道 10° 旬度小牌",
      astroLabel: `${decan.signZh}第 ${decan.decanNum} 旬（${decan.startLon % 30}°–${
        (decan.endLon - 1) % 30 + 1
      }°）· ${decan.chaldeanRulerZh}主宰`,
      element: card.element,
      signZh: decan.signZh,
      planetKey: null,
      decan,
      longitudeRange: [decan.startLon, decan.endLon],
      goldenDawnNote: `對應黃道 ${decan.startLon}°–${decan.endLon}°（${decan.signZh}第 ${decan.decanNum} 旬，迦勒底副主星為${decan.chaldeanRulerZh}），古象稱「${decan.titleZh}」。`,
    };
  }

  // 4. Aces -> Pure Elemental Root
  if (card.number === 1) {
    const meta = ELEMENT_SUIT_META[card.element];
    return {
      card,
      artworkPath,
      category: "ace_root",
      categoryLabel: "四元素本源王牌",
      astroLabel: `${card.element}象元素之根 · ${meta.houseTriadLabel}`,
      element: card.element,
      signZh: null,
      planetKey: null,
      decan: null,
      longitudeRange: null,
      goldenDawnNote: `【${card.name}】掌管${meta.houseTriadLabel}的純粹元素起點，呼應星盤中${meta.signs.join("、")}的原始動能。`,
    };
  }

  // 5. Court Cards (11..14) -> Elemental Sub-Archetypes
  const meta = ELEMENT_SUIT_META[card.element];
  return {
    card,
    artworkPath,
    category: "court_element",
    categoryLabel: "宮廷角色牌",
    astroLabel: `${card.element}象宮廷 · ${meta.houseTriadLabel}`,
    element: card.element,
    signZh: null,
    planetKey: null,
    decan: null,
    longitudeRange: null,
    goldenDawnNote: `【${card.name}】展現${card.element}象（${meta.suitZh}）的人格角色與行為姿態，連動星盤${meta.houseTriadLabel}。`,
  };
}

export function getDecanTarotCardByLongitude(lon: number): {
  decan: ZodiacDecanCanon;
  card: TarotCardDef;
  artworkPath: string;
} {
  const decan = lookupDecanByLongitude(lon);
  const cardId = DECAN_INDEX_TO_MINOR_ID[decan.index - 1] ?? "wands-2";
  const card = getCardOrFallback(cardId);
  return {
    decan,
    card,
    artworkPath: getTarotArtworkPath(card.id),
  };
}

export function buildNatalToTarotBridge(
  chart: NatalChartResult
): NatalToTarotBridgeReport {
  const planets: NatalPlanetTarotBridge[] = chart.planets.map((p) => {
    const { decan, card: decanCard, artworkPath: decanCardArt } =
      getDecanTarotCardByLongitude(p.longitude);
    const signMajorId = ZODIAC_TO_MAJOR_ID[p.sign] ?? "major-4";
    const signMajorCard = getCardOrFallback(signMajorId);
    const planetMajorId = PLANET_TO_MAJOR_ID[p.key] ?? null;
    const planetMajorCard = planetMajorId ? getCardOrFallback(planetMajorId) : null;

    const cleanName = p.name.replace("℞", "");
    const synthesisNote = planetMajorCard
      ? `${cleanName}落${p.sign} ${p.degreeInSign}°（第 ${p.house} 宮），同時共振【${planetMajorCard.roman}. ${planetMajorCard.name}】與【${signMajorCard.roman}. ${signMajorCard.name}】，微觀落在【${decanCard.name}】（${decan.titleZh}・${decan.chaldeanRulerZh}副主宰）。`
      : `${cleanName}落${p.sign} ${p.degreeInSign}°（第 ${p.house} 宮），共振【${signMajorCard.roman}. ${signMajorCard.name}】與旬度小牌【${decanCard.name}】（${decan.titleZh}）。`;

    return {
      planetKey: p.key,
      planetName: p.name,
      planetSymbol: p.symbol,
      sign: p.sign,
      degree: p.degreeInSign,
      house: p.house,
      longitude: p.longitude,
      decan,
      decanCard,
      decanCardArt,
      signMajorCard,
      signMajorArt: getTarotArtworkPath(signMajorCard.id),
      planetMajorCard,
      planetMajorArt: planetMajorCard
        ? getTarotArtworkPath(planetMajorCard.id)
        : null,
      synthesisNote,
    };
  });

  const byPlanetKey: Record<string, NatalPlanetTarotBridge> = {};
  for (const item of planets) {
    byPlanetKey[item.planetKey] = item;
  }

  const ascLon = (signBaseLon(chart.ascendantSign) + chart.ascendantDegree) % 360;
  const ascDecanInfo = getDecanTarotCardByLongitude(ascLon);
  const ascMajor = getCardOrFallback(ZODIAC_TO_MAJOR_ID[chart.ascendantSign] ?? "major-4");

  const mcLon = (signBaseLon(chart.midheavenSign) + chart.midheavenDegree) % 360;
  const mcDecanInfo = getDecanTarotCardByLongitude(mcLon);
  const mcMajor = getCardOrFallback(ZODIAC_TO_MAJOR_ID[chart.midheavenSign] ?? "major-15");

  const totalEl =
    Object.values(chart.elementsBalance).reduce((a, b) => a + b, 0) || 1;
  const elementOrder: TarotElement[] = ["火", "土", "風", "水"];
  const elementSuits = elementOrder.map((el) => {
    const meta = ELEMENT_SUIT_META[el];
    const natalPct = Math.round(((chart.elementsBalance[el] ?? 0) / totalEl) * 100);
    return {
      element: el,
      suitZh: meta.suitZh,
      natalPct,
      houseTriadLabel: meta.houseTriadLabel,
      energyTheme: meta.energyTheme,
    };
  });

  const dominantElement = [...elementSuits].sort(
    (a, b) => b.natalPct - a.natalPct
  )[0].element;

  const sunB = byPlanetKey["Sun"];
  const moonB = byPlanetKey["Moon"];
  const summaryLine = sunB && moonB
    ? `你的太陽落【${sunB.decanCard.name}】（${sunB.signMajorCard.name}）、月亮落【${moonB.decanCard.name}】（${moonB.signMajorCard.name}）、上升由【${ascMajor.name} × ${ascDecanInfo.card.name}】定調，天頂事業軸則對應【${mcMajor.name} × ${mcDecanInfo.card.name}】。`
    : `上升點由【${ascMajor.name}】定調，星盤元素以${dominantElement}象（${ELEMENT_SUIT_META[dominantElement].suitZh}）為主軸。`;

  return {
    planets,
    byPlanetKey,
    ascBridge: {
      sign: chart.ascendantSign,
      degree: chart.ascendantDegree,
      longitude: ascLon,
      decan: ascDecanInfo.decan,
      signMajorCard: ascMajor,
      signMajorArt: getTarotArtworkPath(ascMajor.id),
      decanCard: ascDecanInfo.card,
      decanCardArt: ascDecanInfo.artworkPath,
    },
    mcBridge: {
      sign: chart.midheavenSign,
      degree: chart.midheavenDegree,
      longitude: mcLon,
      decan: mcDecanInfo.decan,
      signMajorCard: mcMajor,
      signMajorArt: getTarotArtworkPath(mcMajor.id),
      decanCard: mcDecanInfo.card,
      decanCardArt: mcDecanInfo.artworkPath,
    },
    elementSuits,
    dominantElement,
    summaryLine,
  };
}

export function analyzeTarotSpreadOnNatalChart(
  cards: DrawnTarotCard[],
  chart: NatalChartResult
): TarotSpreadNatalReport {
  const houseBuckets = new Map<
    number,
    { signZh: string; count: number; cards: string[] }
  >();
  const triggeredSet = new Set<string>();
  const wheelOverlays: TarotWheelOverlayArc[] = [];
  const elCount: Record<TarotElement, number> = { 火: 0, 水: 0, 風: 0, 土: 0 };

  const ascIdx = Math.max(
    0,
    ZODIAC_ORDER_ZH.findIndex((s) => chart.ascendantSign.startsWith(s.slice(0, 2)))
  );
  const signOfHouse = (h: number) => ZODIAC_ORDER_ZH[(ascIdx + h - 1) % 12];

  const hits: TarotSpreadAstroHit[] = cards.map((drawn, idx) => {
    const attr = getCardAstroAttribution(drawn.cardId);
    elCount[attr.element] += 1;
    const matchedNatalPlanets: TarotSpreadAstroHit["matchedNatalPlanets"] = [];
    let activatedHouse: number | null = null;
    let weight = 38;

    if (attr.category === "planet_major" && attr.planetKey) {
      const target = chart.planets.find((p) => p.key === attr.planetKey);
      if (target) {
        activatedHouse = target.house;
        triggeredSet.add(target.key);
        weight = 92;
        matchedNatalPlanets.push({
          key: target.key,
          name: target.name,
          symbol: target.symbol,
          sign: target.sign,
          degree: target.degreeInSign,
          house: target.house,
          matchType: "direct_planet",
          matchLabel: "主星原型直連",
        });
        wheelOverlays.push({
          id: `ov-p-${idx}-${drawn.cardId}`,
          cardId: drawn.cardId,
          cardName: drawn.name,
          positionTitle: drawn.positionLabel,
          isReversed: drawn.isReversed,
          startLon: (target.longitude - 5 + 360) % 360,
          endLon: (target.longitude + 5) % 360,
          midLon: target.longitude,
          kind: "planet",
          planetKey: target.key,
        });
      }
    } else if (attr.category === "zodiac_major" && attr.signZh && attr.longitudeRange) {
      activatedHouse = wholeSignHouseForSign(attr.signZh, chart.ascendantSign);
      const inSign = chart.planets.filter((p) => p.sign === attr.signZh);
      weight = inSign.length > 0 ? 86 : 64;
      for (const p of inSign) {
        triggeredSet.add(p.key);
        matchedNatalPlanets.push({
          key: p.key,
          name: p.name,
          symbol: p.symbol,
          sign: p.sign,
          degree: p.degreeInSign,
          house: p.house,
          matchType: "same_sign",
          matchLabel: `同落${attr.signZh}`,
        });
      }
      wheelOverlays.push({
        id: `ov-z-${idx}-${drawn.cardId}`,
        cardId: drawn.cardId,
        cardName: drawn.name,
        positionTitle: drawn.positionLabel,
        isReversed: drawn.isReversed,
        startLon: attr.longitudeRange[0],
        endLon: attr.longitudeRange[1],
        midLon: (attr.longitudeRange[0] + attr.longitudeRange[1]) / 2,
        kind: "sign",
      });
    } else if (attr.category === "decan_minor" && attr.decan && attr.longitudeRange) {
      activatedHouse = wholeSignHouseForSign(attr.decan.signZh, chart.ascendantSign);
      const [sLon, eLon] = attr.longitudeRange;
      const inDecan = chart.planets.filter(
        (p) => p.longitude >= sLon && p.longitude < eLon
      );
      const inSignOther = chart.planets.filter(
        (p) => p.sign === attr.decan!.signZh && !(p.longitude >= sLon && p.longitude < eLon)
      );

      if (inDecan.length > 0) {
        weight = 96;
        for (const p of inDecan) {
          triggeredSet.add(p.key);
          matchedNatalPlanets.push({
            key: p.key,
            name: p.name,
            symbol: p.symbol,
            sign: p.sign,
            degree: p.degreeInSign,
            house: p.house,
            matchType: "exact_decan",
            matchLabel: "10° 精準旬度命中",
          });
        }
      } else if (inSignOther.length > 0) {
        weight = 74;
        for (const p of inSignOther.slice(0, 2)) {
          triggeredSet.add(p.key);
          matchedNatalPlanets.push({
            key: p.key,
            name: p.name,
            symbol: p.symbol,
            sign: p.sign,
            degree: p.degreeInSign,
            house: p.house,
            matchType: "same_sign",
            matchLabel: `同宮位${attr.decan.signZh}共振`,
          });
        }
      } else {
        weight = 58;
      }

      wheelOverlays.push({
        id: `ov-d-${idx}-${drawn.cardId}`,
        cardId: drawn.cardId,
        cardName: drawn.name,
        positionTitle: drawn.positionLabel,
        isReversed: drawn.isReversed,
        startLon: sLon,
        endLon: eLon,
        midLon: (sLon + eLon) / 2,
        kind: "decan",
      });
    } else {
      // Ace or Court Card -> Elemental House Triad
      const meta = ELEMENT_SUIT_META[attr.element];
      const sameElPlanets = chart.planets.filter((p) =>
        meta.signs.includes(p.sign)
      );
      if (sameElPlanets.length > 0) {
        activatedHouse = sameElPlanets[0].house;
        weight = 68;
        for (const p of sameElPlanets.slice(0, 2)) {
          triggeredSet.add(p.key);
          matchedNatalPlanets.push({
            key: p.key,
            name: p.name,
            symbol: p.symbol,
            sign: p.sign,
            degree: p.degreeInSign,
            house: p.house,
            matchType: "element_triad",
            matchLabel: `${attr.element}象三方共鳴`,
          });
        }
      } else {
        activatedHouse = meta.houseTriad[0];
        weight = 48;
      }
    }

    if (activatedHouse !== null) {
      const existing = houseBuckets.get(activatedHouse);
      if (existing) {
        existing.count += 1;
        if (!existing.cards.includes(drawn.name)) {
          existing.cards.push(drawn.name);
        }
      } else {
        houseBuckets.set(activatedHouse, {
          signZh: signOfHouse(activatedHouse),
          count: 1,
          cards: [drawn.name],
        });
      }
    }

    const houseTopic = activatedHouse ? HOUSE_SHORT_TOPIC[activatedHouse] : null;
    const revTone = drawn.isReversed
      ? "逆位提醒此區能量正處於內化校正或過度用力期，宜放慢節奏重新對齊。"
      : "正位顯示此宮位與星體動能順流開啟，適合主動落實與推進。";

    let plainInterpretation = "";
    if (matchedNatalPlanets.length > 0) {
      const pList = matchedNatalPlanets
        .map((m) => `${m.symbol}${m.name.replace("℞", "")}（第${m.house}宮）`)
        .join("、");
      plainInterpretation = `【${drawn.name}${drawn.isReversed ? "・逆位" : ""}】透過「${attr.astroLabel}」直接點亮你本命盤的 ${pList}，聚焦「${houseTopic ?? "核心課題"}」；${revTone}`;
    } else if (activatedHouse) {
      plainInterpretation = `【${drawn.name}${drawn.isReversed ? "・逆位" : ""}】對應你本命第 ${activatedHouse} 宮（${signOfHouse(activatedHouse)}・${houseTopic}），雖無本命行星駐守，但代表此生活領域正迎來外部事件與階段提醒；${revTone}`;
    } else {
      plainInterpretation = `【${drawn.name}】以${attr.element}象元素波動呼應星盤整體格局；${revTone}`;
    }

    return {
      positionTitle: drawn.positionLabel,
      card: attr.card,
      isReversed: drawn.isReversed,
      artworkPath: attr.artworkPath,
      attribution: attr,
      activatedHouse,
      activatedHouseTopic: houseTopic,
      matchedNatalPlanets,
      resonanceWeight: weight,
      plainInterpretation,
    };
  });

  const avgWeight =
    hits.length > 0
      ? Math.round(hits.reduce((acc, h) => acc + h.resonanceWeight, 0) / hits.length)
      : 50;

  const activatedHouses = Array.from(houseBuckets.entries())
    .map(([house, info]) => ({
      house,
      signZh: info.signZh,
      topic: HOUSE_SHORT_TOPIC[house] ?? "生活領域",
      count: info.count,
      cards: info.cards,
    }))
    .sort((a, b) => b.count - a.count || a.house - b.house);

  const dominantElement = (
    Object.entries(elCount) as Array<[TarotElement, number]>
  ).sort((a, b) => b[1] - a[1])[0][0];

  const totalNatalEl =
    Object.values(chart.elementsBalance).reduce((a, b) => a + b, 0) || 1;
  const natalDomPct = Math.round(
    ((chart.elementsBalance[dominantElement] ?? 0) / totalNatalEl) * 100
  );

  const elementAlignmentNote =
    natalDomPct >= 30
      ? `本次牌陣以「${dominantElement}象（${ELEMENT_SUIT_META[dominantElement].suitZh}）」為主軸，恰好呼應你本命盤強勢的${dominantElement}象比例（${natalDomPct}%），屬於順勢放大既有天賦的共振訊號。`
      : `本次牌陣以「${dominantElement}象（${ELEMENT_SUIT_META[dominantElement].suitZh}）」為主軸，而你本命盤${dominantElement}象僅佔 ${natalDomPct}%，代表眼前處境正邀請你補足「${ELEMENT_SUIT_META[dominantElement].energyTheme}」的平衡視角。`;

  const resonanceLabel =
    avgWeight >= 82
      ? "高度命盤共振"
      : avgWeight >= 66
      ? "中高度星象呼應"
      : "階段性宮位提醒";

  const topHouse = activatedHouses[0];
  const synthesisHeadline = topHouse
    ? `本次牌陣核心聚焦本命第 ${topHouse.house} 宮（${topHouse.signZh}・${topHouse.topic}）`
    : `本次牌陣以${dominantElement}象能量牽動本命格局`;

  const triggeredNames = Array.from(triggeredSet)
    .map((k) => PLANET_ZH_LABEL[k] ?? k)
    .slice(0, 4);

  const synthesisBody =
    triggeredNames.length > 0
      ? `此次抽牌與你本命星盤中的「${triggeredNames.join("、")}」形成直接星象連線（共振指數 ${avgWeight}%）。${elementAlignmentNote}`
      : `此次抽牌主要透過黃道宮位場域觸發你的生活焦點（共振指數 ${avgWeight}%）。${elementAlignmentNote}`;

  return {
    resonanceScore: avgWeight,
    resonanceLabel,
    hits,
    activatedHouses,
    triggeredPlanetKeys: Array.from(triggeredSet),
    wheelOverlays,
    dominantElement,
    elementAlignmentNote,
    synthesisHeadline,
    synthesisBody,
  };
}
