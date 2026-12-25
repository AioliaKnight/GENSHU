import type { DrawnTarotCard, UnifiedAnalysisResponse } from "@/lib/types";
import {
  FOUR_WORLDS,
  KABBALAH_22_PATHS,
  PATH_BY_MAJOR_ID,
  SEPHIROTH_10_NODES,
  SEPHIROTH_MAP,
  type KabbalahPathDef,
  type KabbalahPillarKey,
  type KabbalahWorldKey,
  type SephirahId,
  type SephirahNode,
} from "@/lib/data/kabbalahTreeDB";
import { SEPHIROTH_PLAIN_DECODER, lookupSephirothYetzirahAgrippa } from "@/lib/data/kabbalahPlainGuideDB";
import { lookupSeferYetzirahPath, lookupSeferYetzirahSephirah } from "@/lib/data/kabbalahGematriaLexiconDB";
import { TAROT_78_DECK } from "@/lib/data/tarot78DB";
import { clamp } from "../utils/mathCore";

export interface NatalSephirahActivation {
  sephirah: SephirahNode;
  planetLabel: string;
  planetSign: string;
  planetHouse: number | null;
  dignityLabel: "入廟／旺相" | "中和運作" | "落陷磨練";
  aspectCount: number;
  activationScore: number; // 0-100
  statusTag: "核心顯化" | "穩定支撐" | "潛能待啟";
  plainRole: string;
  oneLineQuestion: string;
  natalInsight: string;
}

export interface NatalKabbalahPillarMetric {
  key: KabbalahPillarKey;
  labelZh: string;
  labelEn: string;
  pct: number;
  summary: string;
}

export interface NatalKabbalahWorldMetric {
  key: KabbalahWorldKey;
  labelZh: string;
  labelEn: string;
  elementZh: string;
  pct: number;
  summary: string;
}

export interface NatalPartzufArchetype {
  id: "arich_anpin" | "abba" | "imma" | "zeir_anpin" | "nukvah";
  nameEn: string;
  nameZh: string;
  sephirotRange: string;
  meaning: string;
}

export interface NatalKabbalahProfile {
  timeKnown: boolean;
  dominantSephirah: NatalSephirahActivation;
  quietestSephirah: NatalSephirahActivation;
  activations: NatalSephirahActivation[];
  soulPath: KabbalahPathDef;
  yearPath: KabbalahPathDef;
  pillars: NatalKabbalahPillarMetric[];
  dominantPillar: NatalKabbalahPillarMetric;
  worlds: NatalKabbalahWorldMetric[];
  dominantWorld: NatalKabbalahWorldMetric;
  partzuf: NatalPartzufArchetype;
  tikkunTitle: string;
  tikkunDiagnosis: string;
  tikkunPractice: string;
  contemplationSteps: {
    stage: string;
    sephirahLabel: string;
    prompt: string;
  }[];
  eastWestBridgeNote: string;
}

/**
 * Hermetic Golden Dawn / Liber 777 Planetary-to-Sephirah Mapping
 * (Aligned with open_777 & mdnm/kaabalah planetary correspondences)
 */
const SEPHIRAH_PLANET_MAP: Record<
  Exclude<SephirahId, "daath">,
  { planetKey: string; labelZh: string; baseWeight: number }
> = {
  kether: { planetKey: "海王星", labelZh: "海王／冥王（原初星雲）", baseWeight: 60 },
  chokhmah: { planetKey: "天王星", labelZh: "天王星（黃道恆星）", baseWeight: 64 },
  binah: { planetKey: "土星", labelZh: "土星（邊界結構）", baseWeight: 70 },
  chesed: { planetKey: "木星", labelZh: "木星（慈悲擴張）", baseWeight: 72 },
  geburah: { planetKey: "火星", labelZh: "火星（嚴厲決斷）", baseWeight: 70 },
  tiphareth: { planetKey: "太陽", labelZh: "太陽（靈魂核心）", baseWeight: 78 },
  netzach: { planetKey: "金星", labelZh: "金星（情感藝術）", baseWeight: 72 },
  hod: { planetKey: "水星", labelZh: "水星（邏輯思辨）", baseWeight: 72 },
  yesod: { planetKey: "月亮", labelZh: "月亮（潛意識根基）", baseWeight: 75 },
  malkuth: { planetKey: "上升", labelZh: "上升／四元素落地", baseWeight: 73 },
};

/** Classical Hellenistic / Golden Dawn Essential Dignities (Domicile + Exaltation vs Detriment + Fall) */
const PLANET_DIGNITIES: Record<string, { strong: string[]; challenged: string[] }> = {
  太陽: { strong: ["獅子座", "牡羊座"], challenged: ["水瓶座", "天秤座"] },
  月亮: { strong: ["巨蟹座", "金牛座"], challenged: ["摩羯座", "天蠍座"] },
  水星: { strong: ["雙子座", "處女座"], challenged: ["射手座", "雙魚座"] },
  金星: { strong: ["金牛座", "天秤座", "雙魚座"], challenged: ["天蠍座", "牡羊座", "處女座"] },
  火星: { strong: ["牡羊座", "天蠍座", "摩羯座"], challenged: ["天秤座", "金牛座", "巨蟹座"] },
  木星: { strong: ["射手座", "雙魚座", "巨蟹座"], challenged: ["雙子座", "處女座", "摩羯座"] },
  土星: { strong: ["摩羯座", "水瓶座", "天秤座"], challenged: ["巨蟹座", "獅子座", "牡羊座"] },
  天王星: { strong: ["水瓶座", "天蠍座"], challenged: ["獅子座", "金牛座"] },
  海王星: { strong: ["雙魚座", "巨蟹座"], challenged: ["處女座", "摩羯座"] },
  冥王星: { strong: ["天蠍座", "牡羊座"], challenged: ["金牛座", "天秤座"] },
};

function evaluatePlanetDignity(
  planetName: string,
  sign: string
): { label: NatalSephirahActivation["dignityLabel"]; delta: number } {
  const spec = PLANET_DIGNITIES[planetName];
  if (!spec) return { label: "中和運作", delta: 0 };
  if (spec.strong.includes(sign)) return { label: "入廟／旺相", delta: 7 };
  if (spec.challenged.includes(sign)) return { label: "落陷磨練", delta: -5 };
  return { label: "中和運作", delta: 0 };
}

const SIGN_ELEMENT_TO_WORLD: Record<string, KabbalahWorldKey> = {
  牡羊座: "atziluth",
  獅子座: "atziluth",
  射手座: "atziluth",
  巨蟹座: "briah",
  天蠍座: "briah",
  雙魚座: "briah",
  雙子座: "yetzirah",
  天秤座: "yetzirah",
  水瓶座: "yetzirah",
  金牛座: "assiah",
  處女座: "assiah",
  摩羯座: "assiah",
};

const PARTZUFIM_DB: Record<NatalPartzufArchetype["id"], NatalPartzufArchetype> = {
  arich_anpin: {
    id: "arich_anpin",
    nameEn: "Arich Anpin",
    nameZh: "長面聖容（原初意志）",
    sephirotRange: "Kether 王冠",
    meaning: "自帶高維度宏觀直覺與長遠願景，善於在混亂局勢中看見終局方向。",
  },
  abba: {
    id: "abba",
    nameEn: "Abba",
    nameZh: "聖父原型（創發智慧）",
    sephirotRange: "Chokhmah 智慧・慈悲柱",
    meaning: "強於靈感破局、開創新賽道與無中生有的策略火花，需搭配結構化落地夥伴。",
  },
  imma: {
    id: "imma",
    nameEn: "Imma",
    nameZh: "聖母原型（系統理解）",
    sephirotRange: "Binah 理解・嚴厲柱",
    meaning: "擅長把抽象概念轉譯為可執行的制度、邊界與專業護城河，思慮縝密。",
  },
  zeir_anpin: {
    id: "zeir_anpin",
    nameEn: "Ze'ir Anpin",
    nameZh: "小面聖容（心輪整合）",
    sephirotRange: "Chesed 至 Yesod 六質點",
    meaning: "以 Tiphareth 太陽心輪為樞紐，核心天賦在於協調理想與現實、感性與理性。",
  },
  nukvah: {
    id: "nukvah",
    nameEn: "Nukvah / Shekhinah",
    nameZh: "王國聖臨（物質顯化）",
    sephirotRange: "Malkuth 王國",
    meaning: "重視真實體驗、作品交付與可衡量的成果，擅長把靈感化為具體資產與生活品質。",
  },
};


function resolvePathForMajorNumber(num: number): KabbalahPathDef {
  const id = `major-${num}`;
  return PATH_BY_MAJOR_ID[id] || KABBALAH_22_PATHS[num % KABBALAH_22_PATHS.length];
}

/**
 * Deterministic Natal Kabbalah Tree of Life Engine (GENSHU Kabbalah v4.2)
 * Maps NASA VSOP87 natal planets, Essential Dignities, Natal Aspect Activity,
 * Soul/Year Tarot Major Arcana & BaZi elements onto the 10 Sephiroth, 22 Paths,
 * Three Pillars, Four Worlds & Lurianic Tikkun (with unknown birth-time guard).
 */
export function buildNatalKabbalahProfile(analysis: UnifiedAnalysisResponse): NatalKabbalahProfile {
  const timeKnown = !analysis.meta?.unknownTimeNotice;
  const planets = analysis.natalChart.planets || [];
  const aspects = analysis.natalChart.aspects || [];
  const soulCard = analysis.natalTarot.soulCard;
  const yearCard = analysis.natalTarot.yearCard;
  const soulPath = resolvePathForMajorNumber(soulCard.number);
  const yearPath = resolvePathForMajorNumber(yearCard.number);

  const angularHouses = new Set([1, 4, 7, 10]);
  const succedentHouses = new Set([2, 5, 8, 11]);

  const stripPlanetDecor = (raw: string) =>
    raw.replace(/[☉☽☿♀♂♃♄♅♆♇☊\uFE0E℞\s]/g, "");

  const activations: NatalSephirahActivation[] = SEPHIROTH_10_NODES.map((node) => {
    const sid = node.id as Exclude<SephirahId, "daath">;
    const spec = SEPHIRAH_PLANET_MAP[sid];
    const matched =
      sid === "malkuth"
        ? null
        : planets.find((p) => {
            const clean = stripPlanetDecor(p.name);
            return (
              clean === spec.planetKey ||
              (sid === "kether" && (clean === "海王星" || clean === "冥王星"))
            );
          });

    const house = timeKnown ? (matched?.house ?? (sid === "malkuth" ? 1 : null)) : null;
    const sign =
      matched?.sign ||
      (sid === "malkuth"
        ? timeKnown
          ? analysis.natalChart.ascendantSign
          : analysis.natalChart.sunSign
        : analysis.natalChart.sunSign);

    const matchedCleanName = matched ? stripPlanetDecor(matched.name) : spec.planetKey;
    const dignity = evaluatePlanetDignity(matchedCleanName, sign);
    const aspectCount = matched
      ? aspects.filter(
          (a) =>
            stripPlanetDecor(a.planetA) === matchedCleanName ||
            stripPlanetDecor(a.planetB) === matchedCleanName
        ).length
      : 0;

    let bonus = dignity.delta + Math.min(8, aspectCount * 2);
    if (timeKnown && house) {
      if (angularHouses.has(house)) bonus += 9;
      else if (succedentHouses.has(house)) bonus += 4;
    }
    if (soulPath.from === sid || soulPath.to === sid) bonus += 9;
    if (yearPath.from === sid || yearPath.to === sid) bonus += 5;

    const score = clamp(spec.baseWeight + bonus, 44, 98);
    const statusTag: NatalSephirahActivation["statusTag"] =
      score >= 82 ? "核心顯化" : score >= 68 ? "穩定支撐" : "潛能待啟";

    const plain = SEPHIROTH_PLAIN_DECODER[sid];
    const houseTxt = house ? `第 ${house} 宮` : timeKnown ? "原局軸線" : "時辰未明・以原局原型計";
    const dignityTagTxt =
      dignity.label === "入廟／旺相"
        ? "（行星入廟旺相，顯化流暢）"
        : dignity.label === "落陷磨練"
        ? "（行星落陷磨練，越修越見功力）"
        : "";

    const natalInsight =
      statusTag === "核心顯化"
        ? `${spec.labelZh}落【${sign}・${houseTxt}】${dignityTagTxt}，高度點亮「${node.zhName}（${plain.plainRole.split("（")[0]}）」，是你最自然的能量強項。`
        : statusTag === "穩定支撐"
        ? `${spec.labelZh}於【${sign}・${houseTxt}】${dignityTagTxt}穩定運作，平時支撐「${plain.plainRole.split("（")[0]}」節奏，壓力時留意避開「${node.vice}」。`
        : `${spec.labelZh}於【${sign}・${houseTxt}】${dignityTagTxt}偏向內斂蓄能，刻意練習「${node.virtue}」能打開此質點的隱藏槓桿。`;

    return {
      sephirah: node,
      planetLabel: spec.labelZh,
      planetSign: sign,
      planetHouse: house,
      dignityLabel: dignity.label,
      aspectCount,
      activationScore: score,
      statusTag,
      plainRole: plain.plainRole,
      oneLineQuestion: plain.oneLineQuestion,
      natalInsight,
    };
  });

  const sorted = [...activations].sort((a, b) => b.activationScore - a.activationScore);
  const dominantSephirah = sorted[0];
  const quietestSephirah = sorted[sorted.length - 1];

  // Three Pillars Calculation
  const pillarBuckets: Record<KabbalahPillarKey, number[]> = {
    mercy: [],
    equilibrium: [],
    severity: [],
  };
  for (const act of activations) {
    pillarBuckets[act.sephirah.pillar].push(act.activationScore);
  }
  const avg = (arr: number[]) => (arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 50);
  const rawMercy = avg(pillarBuckets.mercy);
  const rawEq = avg(pillarBuckets.equilibrium);
  const rawSev = avg(pillarBuckets.severity);
  const rawSum = rawMercy + rawEq + rawSev || 1;

  const pillars: NatalKabbalahPillarMetric[] = [
    {
      key: "mercy",
      labelZh: "慈悲之柱（右柱・油門與擴張）",
      labelEn: "Pillar of Mercy (Jachin)",
      pct: Math.round((rawMercy / rawSum) * 100),
      summary: "主導創發力、慈悲擴張、熱情驅動與機會開拓（智慧・慈悲・勝利）。",
    },
    {
      key: "equilibrium",
      labelZh: "溫和之柱（中柱・方向盤與平衡）",
      labelEn: "Pillar of Equilibrium",
      pct: Math.round((rawEq / rawSum) * 100),
      summary: "主導覺察統合、自我核心、潛意識轉譯與現實落地（王冠・美麗・基礎・王國）。",
    },
    {
      key: "severity",
      labelZh: "嚴厲之柱（左柱・煞車與結構）",
      labelEn: "Pillar of Severity (Boaz)",
      pct: 100 - Math.round((rawMercy / rawSum) * 100) - Math.round((rawEq / rawSum) * 100),
      summary: "主導邊界紀律、風險辨識、邏輯建構與果斷取捨（理解・嚴厲・榮耀）。",
    },
  ];
  const dominantPillar = [...pillars].sort((a, b) => b.pct - a.pct)[0];

  // Four Worlds Calculation from Natal Planets' Zodiac Elements
  const worldCounts: Record<KabbalahWorldKey, number> = {
    atziluth: 1,
    briah: 1,
    yetzirah: 1,
    assiah: 1,
  };
  for (const p of planets) {
    const w = SIGN_ELEMENT_TO_WORLD[p.sign];
    if (w) worldCounts[w] += p.name === "太陽" || p.name === "月亮" ? 2 : 1;
  }
  if (timeKnown) {
    const ascWorld = SIGN_ELEMENT_TO_WORLD[analysis.natalChart.ascendantSign];
    if (ascWorld) worldCounts[ascWorld] += 1.5;
  }
  const worldTotal = Object.values(worldCounts).reduce((s, v) => s + v, 0) || 1;

  const worlds: NatalKabbalahWorldMetric[] = FOUR_WORLDS.map((w) => {
    const pct = Math.round((worldCounts[w.key] / worldTotal) * 100);
    return {
      key: w.key,
      labelZh: `${w.zhName}（${w.hebrewLetter}）`,
      labelEn: w.name,
      elementZh: w.element,
      pct,
      summary: w.meaning,
    };
  });
  const dominantWorld = [...worlds].sort((a, b) => b.pct - a.pct)[0];

  // Partzuf Archetype Selection
  const partzufId: NatalPartzufArchetype["id"] =
    dominantSephirah.sephirah.id === "kether"
      ? "arich_anpin"
      : dominantSephirah.sephirah.id === "malkuth"
      ? "nukvah"
      : dominantPillar.key === "mercy"
      ? "abba"
      : dominantPillar.key === "severity"
      ? "imma"
      : "zeir_anpin";
  const partzuf = PARTZUFIM_DB[partzufId];

  const domS = dominantSephirah.sephirah;
  const lowS = quietestSephirah.sephirah;
  const tikkunTitle = `由「${domS.zhName}」引光，補益「${lowS.zhName}」器皿`;
  const tikkunDiagnosis = `你的本命生命之樹以【${domS.zhName}（${domS.name}，${dominantSephirah.activationScore} 分）】與【${dominantPillar.labelZh.split("（")[0]}】最為明亮，但在【${lowS.zhName}（${lowS.name}，${quietestSephirah.activationScore} 分）】著力較輕。白話來說，你最擅長「${dominantSephirah.plainRole.split("（")[0]}」，但若過度單押容易陷入「${domS.vice}」失衡；刻意鍛鍊「${quietestSephirah.plainRole.split("（")[0]}（美德：${lowS.virtue}）」能讓整棵生命之樹的能量迴路閉合。`;
  const tikkunPractice = `今年流年路徑行經【第 ${yearPath.pathNumber} 路徑・${yearPath.tarotZhName}（${SEPHIROTH_MAP[yearPath.from].zhName} ↔ ${SEPHIROTH_MAP[yearPath.to].zhName}）】：先以【${dominantWorld.labelZh.split("（")[0]}】的原生強項開局，每週保留一次檢視「${lowS.zhName}」課題的固定覆盤，把靈感確實轉化為現實成果。`;

  const contemplationSteps = [
    {
      stage: "01 · 接地顯化（Malkuth 王國）",
      sephirahLabel: timeKnown ? `上升 ${analysis.natalChart.ascendantSign}` : "現實交付現場",
      prompt: `先檢查眼前生活與工作裡最具體的一件未完成交付，用「${SEPHIROTH_MAP.malkuth.virtue}」把飄浮焦慮落回實體步驟。`,
    },
    {
      stage: "02 · 心輪校準（Tiphareth 美麗）",
      sephirahLabel: `太陽 ${analysis.natalChart.sunSign} × 靈魂路徑「${soulPath.tarotZhName}」`,
      prompt: `回到「${soulPath.letterName}（${soulPath.hebrewLetter}）」路徑核心：分辨眼前的選擇究竟是出於真實熱愛，還是為了討好外界期待。`,
    },
    {
      stage: "03 · 器皿修復（Tikkun 提昇）",
      sephirahLabel: `補益 ${lowS.zhName}（${quietestSephirah.plainRole.split("（")[0]}）`,
      prompt: `在「${domS.zhName}」全速推進時，刻意引入一分「${lowS.virtue}」平衡節奏，避開「${domS.vice}」過度消耗。`,
    },
  ];

  const dm = analysis.bazi.dayMaster;
  const eastWestBridgeNote = `東西互參：你八字日主【${dm.gan}${dm.element}（喜用 ${dm.xiYong.join("、")}）】與本命卡巴拉主導界域【${dominantWorld.labelZh.split("（")[0]}（${dominantWorld.elementZh}元素）】、靈魂路徑【${soulPath.tarotZhName}】相互呼應——東方看五行調候氣候，卡巴拉看十質點意識演化，兩者指向同一份原廠成長節奏。`;

  return {
    timeKnown,
    dominantSephirah,
    quietestSephirah,
    activations,
    soulPath,
    yearPath,
    pillars,
    dominantPillar,
    worlds,
    dominantWorld,
    partzuf,
    tikkunTitle,
    tikkunDiagnosis,
    tikkunPractice,
    contemplationSteps,
    eastWestBridgeNote,
  };
}

/**
 * Converts the user's Natal Soul Card, Annual Year Card & Dominant Sephirah Pip Card
 * into a 3-card DrawnTarotCard[] projection so the interactive 3D/2D Tree of Life
 * works meaningfully on the standalone Kabbalah page even before drawing a live spread.
 */
export function buildNatalProjectionCards(analysis: UnifiedAnalysisResponse): DrawnTarotCard[] {
  const soulId = `major-${analysis.natalTarot.soulCard.number}`;
  const yearId = `major-${analysis.natalTarot.yearCard.number}`;
  const soulCard = TAROT_78_DECK.find((c) => c.id === soulId) || TAROT_78_DECK[0];
  const yearCard =
    TAROT_78_DECK.find((c) => c.id === yearId && c.id !== soulCard.id) ||
    TAROT_78_DECK.find((c) => c.id === "major-19") ||
    TAROT_78_DECK[1];
  const prof = buildNatalKabbalahProfile(analysis);
  const domNum = prof.dominantSephirah.sephirah.number;
  const pipCard =
    TAROT_78_DECK.find((c) => c.suit !== "major" && c.number === domNum) ||
    TAROT_78_DECK.find((c) => c.id === "major-21") ||
    TAROT_78_DECK[2];

  const toDrawn = (
    card: (typeof TAROT_78_DECK)[number],
    positionIndex: number,
    positionLabel: string,
    positionRole: string
  ): DrawnTarotCard => ({
    positionIndex,
    positionLabel,
    positionRole,
    cardId: card.id,
    roman: card.roman,
    name: card.name,
    nameEn: card.nameEn,
    suitLabel: card.suitLabel,
    element: card.element,
    astro: card.astro,
    symbol: card.symbol,
    isMajor: card.suit === "major",
    isReversed: false,
    keywords: card.uprightKeywords,
    interpretation: card.uprightMeaning,
    classicalEssence: card.classicalEssence,
    loveAdvice: card.loveAdvice,
    careerWealthAdvice: card.careerWealthAdvice,
  });

  return [
    toDrawn(soulCard, 0, "本命靈魂路徑（Soul Path）", "貫穿一生的靈魂核心路徑與原初課題"),
    toDrawn(yearCard, 1, `${analysis.meta.targetYear} 流年路徑（Year Path）`, "今年正在行經的生命之樹演化通道"),
    toDrawn(
      pipCard,
      2,
      `本命主導質點（${prof.dominantSephirah.sephirah.zhName}）`,
      "出生星盤能量最顯著點亮的生命之樹質點"
    ),
  ];
}

export interface KabbalahClassicalView {
  canon?: string;
  citation?: string;
  bridge?: string;
  action?: string;
}

export function buildKabbalahPathClassicalView(pathNumber: number): KabbalahClassicalView | undefined {
  const row = lookupSeferYetzirahPath(pathNumber);
  if (!row) return undefined;
  return {
    canon: row.plainMeaning,
    citation: row.citation,
    bridge: `${row.letterName}（${row.letterClass}）對應${row.correspondence}。`,
    action: "先把這條路徑的對應關係讀完，再決定本週要練習的一小步。",
  };
}

export function buildKabbalahSephirahClassicalView(
  sephirahId: string,
  sephirahNumber: number,
): KabbalahClassicalView | undefined {
  const yetzirah = lookupSeferYetzirahSephirah(sephirahNumber);
  const agrippa = lookupSephirothYetzirahAgrippa(sephirahId);
  if (!yetzirah && !agrippa) return undefined;
  return {
    canon: yetzirah?.classicalLine || agrippa?.yetzirahNote,
    citation: agrippa?.citation || yetzirah?.citation,
    bridge: [yetzirah?.plainMeaning, agrippa?.yetzirahNote, agrippa?.agrippaNote].filter(Boolean).join(" "),
    action: agrippa ? `對應${agrippa.agrippaPlanet}：先完成一件可交付的小事。` : "先把質點課題收成一個可完成的動作。",
  };
}
