import { HD_GATES_DB } from "../data/astroAndHumanDesignDB";
import {
  HD_CIRCUITRY_7_DB,
  HD_TWELVE_PROFILES_DEEP_DB,
  type HdCircuitryEntry,
  type HdProfileDeepEntry,
} from "../data/humanDesignLinesAndVariablesDB";
import {
  HD_GATE_TRANSIT_ACTION_DB,
  HD_TRANSIENT_CENTER_ALERTS,
} from "../data/palaceAndTransitNarrativeDB";
import {
  composeAuthorityExplain,
  composeCircuitryPlainGuide,
  composeConnectionChannelAdvice,
  composeConnectionSummaryVerdict,
  composeDailyTransitTheme,
  composeProfileExplain,
  composeSplitBridgeGuide,
  composeTypePlainGuide,
  composeVariablesSummary,
} from "../data/humanDesignNarrativeDB";
import type {
  BirthInput,
  HDActivation,
  HDCenterKey,
  HDChannelInfo,
  HDConnectionChannelItem,
  HDConnectionDynamic,
  HDConnectionResult,
  HDLiveTransitResult,
  HDTransitActivation,
  HumanDesignResult,
} from "../types";
import { birthInputToUtcDate, getGeocentricLongitude, normalizeDeg } from "./natalChartEngine";
import { composeHumanDesignReadingProse } from "./classicalProseComposer";
import { taipeiDateString } from "../utils/taipeiTime";

// Exact official 64-Gate Rave I-Ching Mandala order (Jovian Archive / Ra Uru Hu)
// Gate 41 Line 1 begins at EXACTLY 302° 15' 00" (2°15'00" Aquarius = 302.25° tropical longitude)
// Each gate spans 5.625° (360 / 64), each line 1..6 spans 0.9375° (56'15")
const RAVE_WHEEL_GATES: number[] = [
  41, 19, 13, 49, 30, 55, 37, 63, 22, 36, 25, 17, 21, 51, 42, 3,
  27, 24, 2, 23, 8, 20, 16, 35, 45, 12, 15, 52, 39, 53, 62, 56,
  31, 33, 7, 4, 29, 59, 40, 64, 47, 6, 46, 18, 48, 57, 32, 50,
  28, 44, 1, 43, 14, 34, 9, 5, 26, 11, 10, 58, 38, 54, 61, 60,
];

const RAVE_START_DEG = 302.25; // Official 2°15'00" Aquarius (corrected from 302.0°)

// Authentic 64 I-Ching Hexagram Names (King Wen Sequence 1..64)
const GATE_ICHING_NAME: Record<number, string> = {
  1: "乾為天・創意", 2: "坤為地・方向", 3: "水雷屯・秩序", 4: "山水蒙・公式",
  5: "水天需・韻律", 6: "天水訟・摩擦", 7: "地水師・角色", 8: "水地比・貢獻",
  9: "風天小畜・專注", 10: "天澤履・行為", 11: "地天泰・點子", 12: "天地否・謹慎",
  13: "天火同人・傾聽", 14: "火天大有・豐盛", 15: "地山謙・極端", 16: "雷地豫・技能",
  17: "澤雷隨・意見", 18: "山風蠱・修正", 19: "地澤臨・需求", 20: "風地觀・當下",
  21: "火雷噬嗑・掌控", 22: "山火賁・優雅", 23: "山地剝・同化", 24: "地雷復・回歸",
  25: "天雷無妄・天真", 26: "山天大畜・說服", 27: "山雷頤・滋養", 28: "澤風大過・玩家",
  29: "坎為水・承諾", 30: "離為火・感受", 31: "澤山咸・引領", 32: "雷風恆・延續",
  33: "天山遁・隱退", 34: "雷天大壯・力量", 35: "火地晉・進展", 36: "地火明夷・危機",
  37: "風火家人・友誼", 38: "火澤睽・戰士", 39: "水山蹇・挑釁", 40: "雷水解・孤獨",
  41: "山澤損・收縮", 42: "風雷益・增長", 43: "澤天夬・洞見", 44: "天風姤・警覺",
  45: "澤地萃・聚集", 46: "地風升・決心", 47: "澤水困・領悟", 48: "水風井・深度",
  49: "澤火革・原則", 50: "火風鼎・價值", 51: "震為雷・震驚", 52: "艮為山・靜止",
  53: "風山漸・開端", 54: "雷澤歸妹・野心", 55: "雷火豐・豐盈", 56: "火山旅・刺激",
  57: "巽為風・直覺", 58: "兌為澤・活力", 59: "風水渙・親密", 60: "水澤節・接受",
  61: "風澤中孚・神秘", 62: "雷山小過・細節", 63: "水火既濟・懷疑", 64: "火水未濟・困惑",
};

export function longitudeToGateLineColorTone(lon: number): {
  gate: number;
  line: number;
  color: number;
  tone: number;
  arrow: "L" | "R";
} {
  const offset = normalizeDeg(lon - RAVE_START_DEG);
  const gateIdx = Math.floor(offset / 5.625) % 64;
  const withinGate = offset - gateIdx * 5.625;
  const lineIdx = Math.min(5, Math.max(0, Math.floor(withinGate / 0.9375)));
  const withinLine = withinGate - lineIdx * 0.9375;
  const colorIdx = Math.min(5, Math.max(0, Math.floor(withinLine / 0.15625)));
  const withinColor = withinLine - colorIdx * 0.15625;
  const toneIdx = Math.min(5, Math.max(0, Math.floor(withinColor / (0.15625 / 6))));
  const tone = toneIdx + 1;
  return {
    gate: RAVE_WHEEL_GATES[gateIdx],
    line: lineIdx + 1,
    color: colorIdx + 1,
    tone,
    arrow: tone <= 3 ? "L" : "R",
  };
}

export function longitudeToGateLine(lon: number): { gate: number; line: number } {
  const { gate, line } = longitudeToGateLineColorTone(lon);
  return { gate, line };
}

const HD_DIGESTION_COLOR: Record<number, { name: string; L: string; R: string }> = {
  1: { name: "食慾型（Appetite）", L: "單純逐項進食，一次吃一種原型食物最利吸收與腦袋清明。", R: "輪流交替品嚐不同單純食物，避免過度混雜重口味。" },
  2: { name: "品味型（Taste）", L: "忠於固定少數愛吃的習慣菜單，不需勉強自己常換花樣。", R: "隨季節與當下味蕾開放嘗試，吃到不對味就果斷放下。" },
  3: { name: "口渴型（Thirst）", L: "偏溫熱食物與熱飲更能啟動消化與專注力，少碰冰飲。", R: "偏清爽涼溫飲食，避免過燙過燥，保持身體微涼最舒適。" },
  4: { name: "觸覺型（Touch）", L: "需要在平靜無壓、不被打擾的空間進食與吸收資訊。", R: "適合在有輕微互動、適度節奏感的氣氛下進食與思考。" },
  5: { name: "聲音型（Sound）", L: "高頻熱鬧的背景聲或節奏音樂能幫你維持專注與消化。", R: "安靜、低頻柔和的聲音環境能讓你大腦吸收效率翻倍。" },
  6: { name: "光線型（Light）", L: "白天陽光充足時是你的黃金吸收期，盡量別太晚吃大餐。", R: "傍晚與夜間微光環境反而更能放鬆神經、深度吸收資訊。" },
};

const HD_ENV_COLOR: Record<number, { name: string; L: string; R: string }> = {
  1: { name: "洞穴（Caves）", L: "需要有安全邊界、可掌控出入口的獨立空間才能發揮全力。", R: "保有隱私與包覆感的小窩或靠牆座位，能讓你迅速回血。" },
  2: { name: "市集（Markets）", L: "資訊流通、交易頻繁、能直接交換價值的熱鬧場域最旺你。", R: "在多元選擇與商機交匯的環境裡，最容易遇見關鍵合作。" },
  3: { name: "廚房（Kitchens）", L: "喜歡身處「正在把原料做成成品」的實作工坊與創意現場。", R: "在溫暖、有人味、持續共創與轉化點子的團隊裡最有靈感。" },
  4: { name: "高山（Mountains）", L: "高樓層、視野開闊或能拉高格局俯瞰全局的位置最助決策。", R: "保持適度距離與清淨空氣，遠離雜訊才能看清長線局勢。" },
  5: { name: "山谷（Valleys）", L: "身處資訊匯流的一線平地與核心圈層，第一手消息最值錢。", R: "在溝通無阻、平視交流的社群中心，容易自然凝聚影響力。" },
  6: { name: "河岸（Shores）", L: "擅長站在跨界交會點（例如技術×商業）觀察趨勢轉折。", R: "接觸不同文化、城市或邊界風景，能不斷刷新你的直覺。" },
};

const HD_PERSP_COLOR: Record<number, { name: string; L: string; R: string }> = {
  1: { name: "生存（Survival）", L: "天生先看底線、風險與資源安全，適合把關關鍵防線。", R: "對環境微幅變化極為敏感，能提前嗅到安全與危機訊號。" },
  2: { name: "可能性（Possibility）", L: "一眼看到未來延伸路線與商機，擅長規劃多套可行方案。", R: "對萬事保持開放視角，總能在別人卡關處看見新出口。" },
  3: { name: "權力（Power）", L: "直覺看懂誰握有真正決策權與資源槓桿，精準抓核心。", R: "能自然分辨真正有實力的人與虛張聲勢者，識人極準。" },
  4: { name: "渴望（Wanting）", L: "鎖定明確目標與市場真實需求，擅長把願望變成專案。", R: "敏銳察覺眾人心裡真正想要什麼，具備天然產品洞察力。" },
  5: { name: "機率（Probability）", L: "用勝率與規律推演局勢，擅長在關鍵節點做出高期望值選擇。", R: "對時機點與趨勢脈動有驚人盤感，能順勢借力打力。" },
  6: { name: "個人（Personal）", L: "透過自己的真實立場與經驗看世界，立場鮮明具說服力。", R: "以真誠主觀體驗連結他人，活出自己就是最好的影響力。" },
};

const HD_MOTIV_COLOR: Record<number, { name: string; L: string; R: string }> = {
  1: { name: "求知探索（Fear）", L: "核心動力來自「把未知弄懂」，越深入研究越有底氣。", R: "透過好奇心與系統探索化解焦慮，避免因急於求成而失焦。" },
  2: { name: "遠景希望（Hope）", L: "相信長期正向趨勢，在不過度強求下反而最容易吸引好結果。", R: "保持信任與鬆弛感，當你不再緊繃控制時，機會自然靠攏。" },
  3: { name: "領導渴望（Desire）", L: "天生具備開創與引領變革的企圖心，適合站上主導位。", R: "誠實面對自己的野心與想推動的改變，用願景帶動團隊。" },
  4: { name: "務實需求（Need）", L: "專注解決具體且迫切的真實痛點，務實交付最能贏得信任。", R: "一眼看出系統缺了哪塊拼圖，提供剛剛好最需要的解方。" },
  5: { name: "修復優化（Guilt）", L: "天生帶有「把不對勁的事修好」的責任感，是頂級問題解決者。", R: "挑選真正值得你出手的問題去優化，不必為所有人的課題背鍋。" },
  6: { name: "純粹本心（Innocence）", L: "不帶功利算計、純粹做對的事時，磁場與貴人運最強。", R: "放下過度策略算計，回到單純初心反而能走出最寬的路。" },
};

function computeHDVariables(birthUtc: Date, designUtc: Date): HumanDesignResult["variables"] {
  const dSun = longitudeToGateLineColorTone(getGeocentricLongitude("Sun", designUtc));
  const dNode = longitudeToGateLineColorTone(getGeocentricLongitude("NorthNode", designUtc));
  const pNode = longitudeToGateLineColorTone(getGeocentricLongitude("NorthNode", birthUtc));
  const pSun = longitudeToGateLineColorTone(getGeocentricLongitude("Sun", birthUtc));

  const dig = HD_DIGESTION_COLOR[dSun.color] || HD_DIGESTION_COLOR[1];
  const env = HD_ENV_COLOR[dNode.color] || HD_ENV_COLOR[1];
  const per = HD_PERSP_COLOR[pNode.color] || HD_PERSP_COLOR[1];
  const mot = HD_MOTIV_COLOR[pSun.color] || HD_MOTIV_COLOR[1];

  const code = `P${pSun.arrow}${pNode.arrow} D${dSun.arrow}${dNode.arrow}`;
  const leftCount = [pSun.arrow, pNode.arrow, dSun.arrow, dNode.arrow].filter((a) => a === "L").length;
  const summary = composeVariablesSummary({
    code,
    leftCount,
    digestionName: dig.name,
    environmentName: env.name,
    perspectiveName: per.name,
    motivationName: mot.name,
  });

  return {
    code,
    digestion: { arrow: dSun.arrow, color: dSun.color, tone: dSun.tone, name: dig.name, plainGuide: dig[dSun.arrow] },
    environment: { arrow: dNode.arrow, color: dNode.color, tone: dNode.tone, name: env.name, plainGuide: env[dNode.arrow] },
    perspective: { arrow: pNode.arrow, color: pNode.color, tone: pNode.tone, name: per.name, plainGuide: per[pNode.arrow] },
    motivation: { arrow: pSun.arrow, color: pSun.color, tone: pSun.tone, name: mot.name, plainGuide: mot[pSun.arrow] },
    summary,
  };
}

/**
 * Finds exact UTC timestamp when the Sun was 88.0000° of solar arc earlier than birth (Design / Red side).
 * Uses iterative Newton-secant refinement on Astronomy.SunPosition to < 0.00005° (~4 second precision).
 */
export function findDesignDate(birthUtc: Date): Date {
  const birthSunLon = getGeocentricLongitude("Sun", birthUtc);
  const targetLon = normalizeDeg(birthSunLon - 88.0);
  let guessMs = birthUtc.getTime() - 88.5 * 86400 * 1000;
  for (let i = 0; i < 8; i++) {
    const curLon = getGeocentricLongitude("Sun", new Date(guessMs));
    let diff = targetLon - curLon;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    if (Math.abs(diff) < 0.00005) break;
    // Instantaneous solar angular velocity (~0.95° to 1.02°/day)
    const lonPlus = getGeocentricLongitude("Sun", new Date(guessMs + 3600 * 1000));
    let dLonPerHr = lonPlus - curLon;
    if (dLonPerHr > 180) dLonPerHr -= 360;
    if (dLonPerHr < -180) dLonPerHr += 360;
    const ratePerDay = Math.max(0.92, Math.min(1.05, dLonPerHr * 24));
    guessMs += (diff / ratePerDay) * 86400 * 1000;
  }
  return new Date(guessMs);
}

// All 36 authentic Human Design Channels & connected Centers
import { ALL_CHANNELS } from "../data/humanDesignChannelsDB";
export { ALL_CHANNELS };

const ALL_CENTERS: HDCenterKey[] = [
  "head", "ajna", "throat", "g", "heart", "spleen", "solarPlexus", "sacral", "root",
];

const MOTORS: HDCenterKey[] = ["sacral", "solarPlexus", "heart", "root"];

const PROFILE_DESC: Record<string, { name: string; angle: "右角度交叉" | "並列交叉" | "左角度交叉"; explain: string }> = {
  "1/3": { name: "探究者／烈士", angle: "右角度交叉", explain: "必須把底層原理研究透徹，並透過親自試錯迭代出最扎實的實戰心法。" },
  "1/4": { name: "探究者／機會主義者", angle: "右角度交叉", explain: "靠紮實專業建立安全感，並透過信任人脈圈把影響力與資源放大。" },
  "2/4": { name: "隱士／機會主義者", angle: "右角度交叉", explain: "需要獨處充電的天賦型玩家，好機會多半透過熟人引薦主動找上門。" },
  "2/5": { name: "隱士／異端者", angle: "右角度交叉", explain: "平日低調自成一格，關鍵時刻總被眾人寄予厚望出來解決棘手難題。" },
  "3/5": { name: "烈士／異端者", angle: "右角度交叉", explain: "實戰踩坑王＋解決方案專家！把親身試錯經驗轉化為能拯救眾人的實務方法論。" },
  "3/6": { name: "烈士／人生典範", angle: "右角度交叉", explain: "30 歲前大量實戰碰撞、30–50 歲拉高視角沉澱，50 歲後成為穩健典範。" },
  "4/6": { name: "機會主義者／人生典範", angle: "右角度交叉", explain: "重視核心人脈與長期信譽，隨年齡增長自然散發顧問與典範影響力。" },
  "4/1": { name: "機會主義者／探究者", angle: "並列交叉", explain: "極少見的固定命運軌跡：深耕單一專業底盤，並用穩固人際網路傳遞價值。" },
  "5/1": { name: "異端者／探究者", angle: "左角度交叉", explain: "天生帶解決問題的光環，必須以深厚研究為後盾，才能穩穩承接大眾期待。" },
  "5/2": { name: "異端者／隱士", angle: "左角度交叉", explain: "自帶公眾吸引力，但只該在真正符合自己天賦且準備好時才出面出手。" },
  "6/2": { name: "人生典範／隱士", angle: "左角度交叉", explain: "擁有高維客觀視野與獨特天賦，需要保留獨處空間，讓真正懂你的人召喚你。" },
  "6/3": { name: "人生典範／烈士", angle: "左角度交叉", explain: "一生都在真實世界裡實驗與進化，用最接地氣的真實故事成為別人的燈塔。" },
};

function computeActivations(date: Date): HDActivation[] {
  const sunLon = getGeocentricLongitude("Sun", date);
  const earthLon = normalizeDeg(sunLon + 180);
  const nnLon = getGeocentricLongitude("NorthNode", date);
  const snLon = normalizeDeg(nnLon + 180);

  const list: { planet: string; symbol: string; lon: number }[] = [
    { planet: "太陽", symbol: "☉", lon: sunLon },
    { planet: "地球", symbol: "⊕", lon: earthLon },
    { planet: "北交", symbol: "☊", lon: nnLon },
    { planet: "南交", symbol: "☋", lon: snLon },
    { planet: "月亮", symbol: "☽", lon: getGeocentricLongitude("Moon", date) },
    { planet: "水星", symbol: "☿", lon: getGeocentricLongitude("Mercury", date) },
    { planet: "金星", symbol: "♀︎", lon: getGeocentricLongitude("Venus", date) },
    { planet: "火星", symbol: "♂︎", lon: getGeocentricLongitude("Mars", date) },
    { planet: "木星", symbol: "♃", lon: getGeocentricLongitude("Jupiter", date) },
    { planet: "土星", symbol: "♄", lon: getGeocentricLongitude("Saturn", date) },
    { planet: "天王", symbol: "♅", lon: getGeocentricLongitude("Uranus", date) },
    { planet: "海王", symbol: "♆", lon: getGeocentricLongitude("Neptune", date) },
    { planet: "冥王", symbol: "♇", lon: getGeocentricLongitude("Pluto", date) },
  ];

  return list.map((item) => {
    const { gate, line } = longitudeToGateLine(item.lon);
    return {
      planet: item.planet,
      symbol: item.symbol,
      gate,
      line,
      longitude: Math.round(item.lon * 100) / 100,
    };
  });
}

function buildAdjacency(channels: HDChannelInfo[]): Map<HDCenterKey, Set<HDCenterKey>> {
  const adj = new Map<HDCenterKey, Set<HDCenterKey>>();
  for (const ch of channels) {
    if (!adj.has(ch.centers[0])) adj.set(ch.centers[0], new Set());
    if (!adj.has(ch.centers[1])) adj.set(ch.centers[1], new Set());
    adj.get(ch.centers[0])!.add(ch.centers[1]);
    adj.get(ch.centers[1])!.add(ch.centers[0]);
  }
  return adj;
}

function isConnected(adj: Map<HDCenterKey, Set<HDCenterKey>>, start: HDCenterKey, targets: HDCenterKey[]): boolean {
  if (!adj.has(start)) return false;
  const visited = new Set<HDCenterKey>([start]);
  const queue: HDCenterKey[] = [start];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur !== start && targets.includes(cur)) return true;
    for (const nxt of adj.get(cur) || []) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push(nxt);
      }
    }
  }
  return false;
}

function mapConnectedComponents(
  definedCenters: HDCenterKey[],
  channels: HDChannelInfo[]
): { count: number; componentOf: Map<HDCenterKey, number> } {
  const componentOf = new Map<HDCenterKey, number>();
  if (definedCenters.length === 0) return { count: 0, componentOf };
  const adj = new Map<HDCenterKey, Set<HDCenterKey>>();
  for (const c of definedCenters) adj.set(c, new Set());
  for (const ch of channels) {
    adj.get(ch.centers[0])?.add(ch.centers[1]);
    adj.get(ch.centers[1])?.add(ch.centers[0]);
  }
  let comps = 0;
  for (const c of definedCenters) {
    if (!componentOf.has(c)) {
      const compId = comps;
      comps += 1;
      const q: HDCenterKey[] = [c];
      componentOf.set(c, compId);
      while (q.length > 0) {
        const cur = q.shift()!;
        for (const nxt of adj.get(cur) || []) {
          if (!componentOf.has(nxt)) {
            componentOf.set(nxt, compId);
            q.push(nxt);
          }
        }
      }
    }
  }
  return { count: comps, componentOf };
}

/**
 * Pure graph-theoretic Split-Definition Bridging Gate solver (inspired by jdempcy/hdkit & Ra Uru Hu).
 * For Split / Triple-Split / Quadruple-Split charts, finds exact hanging-gate channels that span two
 * disconnected center islands so a single missing gate unites the user's energy flow.
 */
export function computeSplitBridge(
  definedCenters: HDCenterKey[],
  channels: HDChannelInfo[],
  activeGates: Set<number>
): NonNullable<HumanDesignResult["splitBridge"]> {
  const { count, componentOf } = mapConnectedComponents(definedCenters, channels);
  if (count === 0) {
    return {
      isSplit: false,
      componentCount: 0,
      splitType: "無定義反映者",
      bridgeGates: [],
      plainGuide: composeSplitBridgeGuide({ componentCount: 0, definedCenters, bridgeGates: [] }),
    };
  }
  if (count === 1) {
    return {
      isSplit: false,
      componentCount: 1,
      splitType: "單一定義無斷層",
      bridgeGates: [],
      plainGuide: composeSplitBridgeGuide({ componentCount: 1, definedCenters, bridgeGates: [] }),
    };
  }

  const seenMissing = new Set<string>();
  const bridgeGates: NonNullable<HumanDesignResult["splitBridge"]>["bridgeGates"] = [];

  for (const ch of ALL_CHANNELS) {
    const compA = componentOf.get(ch.centers[0]);
    const compB = componentOf.get(ch.centers[1]);
    if (compA === undefined || compB === undefined || compA === compB) continue;

    const hasG0 = activeGates.has(ch.gates[0]);
    const hasG1 = activeGates.has(ch.gates[1]);
    if (hasG0 !== hasG1) {
      const missingGate = hasG0 ? ch.gates[1] : ch.gates[0];
      const hangingGate = hasG0 ? ch.gates[0] : ch.gates[1];
      const dedupKey = `${missingGate}-${ch.id}`;
      if (seenMissing.has(dedupKey)) continue;
      seenMissing.add(dedupKey);
      const info = HD_GATES_DB[missingGate];
      bridgeGates.push({
        missingGate,
        hangingGate,
        channelId: ch.id,
        channelName: ch.name,
        ichingName: info?.iching ?? GATE_ICHING_NAME[missingGate] ?? `第${missingGate}卦`,
        theme: info?.theme ?? ch.theme,
        gift: info?.gift,
        shadow: info?.shadow,
      });
    }
  }

  if (bridgeGates.length > 0) {
    return {
      isSplit: true,
      componentCount: count,
      splitType: "單閘門直連橋接",
      bridgeGates,
      plainGuide: composeSplitBridgeGuide({ componentCount: count, definedCenters, bridgeGates }),
    };
  }

  return {
    isSplit: true,
    componentCount: count,
    splitType: "遠距多閘門橋接",
    bridgeGates: [],
    plainGuide: composeSplitBridgeGuide({ componentCount: count, definedCenters, bridgeGates: [] }),
  };
}

/**
 * Aggregates authentic Ra Uru Hu Circuitry dominance (Individual / Tribal / Collective / Integration).
 */
export function computeCircuitrySummary(
  channels: HDChannelInfo[]
): NonNullable<HumanDesignResult["circuitrySummary"]> {
  const counts = { individual: 0, tribal: 0, collective: 0, integration: 0 };
  for (const ch of channels) {
    const c = ch.circuit || "";
    if (c.includes("個體")) counts.individual += 1;
    else if (c.includes("家族")) counts.tribal += 1;
    else if (c.includes("集體")) counts.collective += 1;
    else if (c.includes("整合")) counts.integration += 1;
  }

  if (channels.length === 0) {
    return {
      dominant: "無固定通道（反映者）",
      counts,
      plainGuide: "無固定接通通道，能如實映射周遭團隊屬於個體、家族或集體的當下氛圍。",
    };
  }

  const ranked: Array<{ key: NonNullable<HumanDesignResult["circuitrySummary"]>["dominant"]; val: number }> = [
    { key: "個體迴路" as const, val: counts.individual },
    { key: "家族迴路" as const, val: counts.tribal },
    { key: "集體迴路" as const, val: counts.collective },
    { key: "整合迴路" as const, val: counts.integration },
  ].sort((a, b) => b.val - a.val);

  const dominant = ranked[0].key;
  return {
    dominant,
    counts,
    plainGuide: composeCircuitryPlainGuide({ dominant, counts, channels }),
  };
}

export function calculateHumanDesign(input: BirthInput): HumanDesignResult {
  const birthUtc = birthInputToUtcDate(input);
  const designUtc = findDesignDate(birthUtc);

  const personality = computeActivations(birthUtc);
  const design = computeActivations(designUtc);

  const activeGates = new Set<number>([
    ...personality.map((a) => a.gate),
    ...design.map((a) => a.gate),
  ]);

  const channels = ALL_CHANNELS.filter(
    (ch) => activeGates.has(ch.gates[0]) && activeGates.has(ch.gates[1])
  );

  const definedSet = new Set<HDCenterKey>();
  for (const ch of channels) {
    definedSet.add(ch.centers[0]);
    definedSet.add(ch.centers[1]);
  }

  const definedCenters = ALL_CENTERS.filter((c) => definedSet.has(c));
  const undefinedCenters = ALL_CENTERS.filter((c) => !definedSet.has(c));

  const adj = buildAdjacency(channels);
  const hasSacral = definedSet.has("sacral");
  const motorToThroat = isConnected(adj, "throat", MOTORS);

  // Official Human Design Type determination
  let type: HumanDesignResult["type"] = "投射者";
  let typeEn = "Projector";
  let strategy = "等待被邀請";
  let signature = "成功感";
  let notSelf = "苦澀感";
  let typePlainGuide =
    "你是天生的策略導師與系統優化者，勝出關鍵在於把洞察磨到極致、減少無效消耗，等真正欣賞你價值的對象主動邀請你出手。";

  if (definedCenters.length === 0) {
    type = "反映者";
    typeEn = "Reflector";
    strategy = "等待完整月亮週期（28天）";
    signature = "驚喜感";
    notSelf = "失望感";
    typePlainGuide = "極稀有的環境晴雨表（約佔人口 1%），你對環境與團隊氣場極度敏銳，重大決定拉長觀察週期最穩。";
  } else if (hasSacral && motorToThroat) {
    type = "顯示生產者";
    typeEn = "Manifesting Generator";
    strategy = "等待回應後告知再高速行動";
    signature = "滿足感與平和";
    notSelf = "挫敗感與憤怒";
    typePlainGuide =
      "多線程高速執行者！你有充沛的薦骨動能又直通喉嚨表達，適合跨界斜槓、快速試錯與跳躍式推進，遇到讓身體有興奮回應的事就果斷上。";
  } else if (hasSacral) {
    type = "生產者";
    typeEn = "Generator";
    strategy = "等待外部訊號出現再傾聽內在回應";
    signature = "滿足感";
    notSelf = "挫敗感";
    typePlainGuide =
      "擁有最持久穩定的生命續航力，適合深耕真正讓你投入忘我的領域；忌硬逼自己做討厭的事，一感到長期挫敗就是該換方向的訊號。";
  } else if (motorToThroat) {
    type = "顯示者";
    typeEn = "Manifestor";
    strategy = "主動發起前先告知相關的人";
    signature = "平和感";
    notSelf = "憤怒感";
    typePlainGuide =
      "天生的破局發起者與開創者！你不需要等別人批准就能啟動新局，但行動前先「告知」關鍵夥伴能大幅減少阻力與誤解。";
  }

  // Official Inner Authority hierarchy (with exact Center-to-Throat / G connection verification!)
  const heartToThroat = isConnected(adj, "heart", ["throat"]);
  const gToThroat = isConnected(adj, "g", ["throat"]);

  let authority = "環境／無內在權威（Mental Projector）";
  let authorityExplain = "你的決定不宜靠頭腦獨自硬想，最適合在舒服的環境裡，找信任的對象把想法說出口聽聽自己的共鳴。";

  if (definedCenters.length === 0) {
    authority = "月亮週期權威（Lunar）";
    authorityExplain = "重大決定給自己一個完整 28 天月亮週期觀察不同情緒與環境面向，切忌當下倉促拍板。";
  } else if (definedSet.has("solarPlexus")) {
    authority = "情緒權威（Emotional）";
    authorityExplain = "切忌在情緒最興奮或最低落當下做決定！睡一覺、等情緒波浪走完呈現清明感再答覆，命中率最高。";
  } else if (definedSet.has("sacral")) {
    authority = "薦骨權威（Sacral）";
    authorityExplain = "聽從身體第一秒的直覺「嗯哼（想做）」或「嗯嗯（抗拒）」，身體薦骨反應比頭腦利弊分析更誠實。";
  } else if (definedSet.has("spleen")) {
    authority = "直覺權威（Splenic）";
    authorityExplain = "你的生存直覺只在當下低語一次，閃過「這裡怪怪的」或「就是現在」時務必立刻信任。";
  } else if (definedSet.has("heart") && heartToThroat) {
    authority = "意志力顯示權威（Ego Manifested）";
    authorityExplain = "誠實傾聽脫口而出的真實渴望，只承諾自己打從心底想完成且值得投入的事。";
  } else if (definedSet.has("heart") && definedSet.has("g")) {
    authority = "意志力投射權威（Ego Projected）";
    authorityExplain = "重大邀約只問自己「這件事能讓我真心想投入並獲得認可嗎？」，絕不為了迎合他人勉強答應。";
  } else if (definedSet.has("g") && gToThroat) {
    authority = "自我投射權威（Self-Projected）";
    authorityExplain = "把想法對信任的對象說出口，傾聽喉嚨說出的語氣是否讓你覺得「這就是我要去的方向」。";
  }

  // Profile (Personality Sun Line / Design Sun Line)
  const pSun = personality[0];
  const dSun = design[0];
  const profile = `${pSun.line}/${dSun.line}`;
  const profMeta = PROFILE_DESC[profile] || {
    name: `${pSun.line}爻／${dSun.line}爻`,
    angle: "右角度交叉" as const,
    explain: "結合意識面的外顯行為與潛意識面的天賦特質，形成獨特人生角色。",
  };

  // Definition (connected components + Split-Definition Bridging Gates + Circuitry dominance)
  const splitBridge = computeSplitBridge(definedCenters, channels, activeGates);
  const circuitrySummary = computeCircuitrySummary(channels);
  const comps = splitBridge.componentCount;
  const definition: HumanDesignResult["definition"] =
    comps === 0 ? "無定義" : comps === 1 ? "單一定義" : comps === 2 ? "二分人" : comps === 3 ? "三分人" : "四分人";

  const pSunGateInfo = HD_GATES_DB[pSun.gate];
  const dSunGateInfo = HD_GATES_DB[dSun.gate];
  const sunGateLabel = pSunGateInfo
    ? `${pSunGateInfo.iching}・${pSunGateInfo.theme}`
    : GATE_ICHING_NAME[pSun.gate] || `第${pSun.gate}閘門`;
  const incarnationCross = `${profMeta.angle}之【${pSun.gate}號・${sunGateLabel}】（${pSun.gate}/${personality[1].gate} ｜ ${dSun.gate}/${design[1].gate}）`;
  const enrichedTypeGuide = composeTypePlainGuide({
    type,
    profile,
    profileName: profMeta.name,
    definition,
    definedCount: definedCenters.length,
    topChannel: channels[0],
    dominantCircuit: circuitrySummary.dominant,
    pSunGate: pSun.gate,
    pSunIching: pSunGateInfo?.iching,
    pSunTheme: pSunGateInfo?.theme,
    pSunGift: pSunGateInfo?.gift,
    pSunShadow: pSunGateInfo?.shadow,
  });
  const enrichedAuthorityExplain = composeAuthorityExplain({
    authority,
    type,
    definition,
    definedCount: definedCenters.length,
    pSunGate: pSun.gate,
  });
  const enrichedProfileExplain = composeProfileExplain({
    profile,
    profileName: profMeta.name,
    angle: profMeta.angle,
    type,
    pSunGate: pSun.gate,
    pSunTheme: pSunGateInfo?.theme,
    dSunGate: dSun.gate,
    dSunTheme: dSunGateInfo?.theme,
  });
  const hdProse = composeHumanDesignReadingProse({
    seed: `${type}|${profile}|${authority}|${channels.map((c) => c.id).join(",")}`,
    type,
    profile,
    strategy,
    authority,
    baseGuide: enrichedTypeGuide,
    baseAuthority: enrichedAuthorityExplain,
  });
  void typePlainGuide;
  void authorityExplain;

  return {
    type,
    typeEn,
    strategy,
    signature,
    notSelf,
    authority,
    authorityExplain: hdProse.authorityGuide,
    profile,
    profileName: profMeta.name,
    profileExplain: enrichedProfileExplain,
    definition,
    incarnationCross,
    designDateUtc: designUtc.toISOString().slice(0, 16).replace("T", " ") + " UTC",
    definedCenters,
    undefinedCenters,
    channels,
    personality,
    design,
    typePlainGuide: hdProse.typeGuide,
    variables: computeHDVariables(birthUtc, designUtc),
    splitBridge,
    circuitrySummary,
  };
}


/**
 * Compute Live Human Design Transits (今日流日過境閘門與限定接通通道)
 * Cross-checks current astronomical planetary longitudes against the user's natal hanging gates.
 */
export function calculateHumanDesignTransits(
  natal: HumanDesignResult,
  targetDate: Date = new Date(),
): HDLiveTransitResult {
  const transitPlanets = computeActivations(targetDate);
  const transitActivations: HDTransitActivation[] = transitPlanets.map((a) => ({
    planet: a.planet,
    gate: a.gate,
    line: a.line,
    longitude: a.longitude,
  }));

  const natalGateSet = new Set<number>([
    ...natal.personality.map((a) => a.gate),
    ...natal.design.map((a) => a.gate),
  ]);
  const natalChannelIds = new Set(natal.channels.map((c) => c.id));
  const natalCenterSet = new Set<HDCenterKey>(natal.definedCenters);

  const transitGatePlanets = new Map<number, string[]>();
  for (const a of transitActivations) {
    const arr = transitGatePlanets.get(a.gate) ?? [];
    arr.push(a.planet);
    transitGatePlanets.set(a.gate, arr);
  }

  const ephemeralChannels: HDLiveTransitResult["ephemeralChannels"] = [];
  const transitOnlyChannels: HDChannelInfo[] = [];
  const tempDefinedCenters = new Set<HDCenterKey>();

  for (const ch of ALL_CHANNELS) {
    if (natalChannelIds.has(ch.id)) continue;
    const [g1, g2] = ch.gates;
    const n1 = natalGateSet.has(g1);
    const n2 = natalGateSet.has(g2);
    const t1 = transitGatePlanets.has(g1);
    const t2 = transitGatePlanets.has(g2);

    if (n1 && !n2 && t2) {
      ephemeralChannels.push({
        channel: ch,
        natalGate: g1,
        transitGate: g2,
        transitPlanets: transitGatePlanets.get(g2) ?? [],
      });
      ch.centers.forEach((c) => tempDefinedCenters.add(c));
    } else if (n2 && !n1 && t1) {
      ephemeralChannels.push({
        channel: ch,
        natalGate: g2,
        transitGate: g1,
        transitPlanets: transitGatePlanets.get(g1) ?? [],
      });
      ch.centers.forEach((c) => tempDefinedCenters.add(c));
    } else if (!n1 && !n2 && t1 && t2) {
      transitOnlyChannels.push(ch);
      ch.centers.forEach((c) => tempDefinedCenters.add(c));
    }
  }

  const newlyDefinedCenters = Array.from(tempDefinedCenters).filter((c) => !natalCenterSet.has(c));
  const sunTransit = transitActivations[0];
  const dateText = taipeiDateString(targetDate); // 流日曆日以台北時區為準

  const sunGateMeta = HD_GATE_TRANSIT_ACTION_DB[sunTransit.gate];
  const sunGateBrief = sunGateMeta
    ? `第 ${sunTransit.gate}.${sunTransit.line} 閘門【${sunGateMeta.name}】（${sunGateMeta.cue}）`
    : `第 ${sunTransit.gate}.${sunTransit.line} 閘門`;
  const priorityCenter = (["solarPlexus", "sacral", "heart", "root", "spleen", "throat", "g", "ajna", "head"] as HDCenterKey[])
    .find((c) => newlyDefinedCenters.includes(c));
  const transientAlert = priorityCenter ? `；${HD_TRANSIENT_CENTER_ALERTS[priorityCenter]}` : "";
  const shortAuth = natal.authority.split("（")[0];

  const dailyTheme = composeDailyTransitTheme({
    dateText,
    sunGate: sunTransit.gate,
    sunLine: sunTransit.line,
    sunGateBrief,
    shortAuth,
    transientAlert,
    ephemeralChannels,
    transitOnlyChannels,
  });

  return {
    dateText,
    transitActivations,
    ephemeralChannels,
    transitOnlyChannels,
    newlyDefinedCenters,
    dailyTheme,
  };
}

/**
 * Compute Human Design Connection / Composite Chart (雙人人類圖合圖：電磁／妥協／主導／陪伴)
 */
export function calculateHumanDesignConnection(
  chartA: HumanDesignResult,
  chartB: HumanDesignResult,
): HDConnectionResult {
  const gatesA = new Set<number>([
    ...chartA.personality.map((a) => a.gate),
    ...chartA.design.map((a) => a.gate),
  ]);
  const gatesB = new Set<number>([
    ...chartB.personality.map((a) => a.gate),
    ...chartB.design.map((a) => a.gate),
  ]);

  const channels: HDConnectionChannelItem[] = [];
  const counts: Record<HDConnectionDynamic, number> = {
    電磁吸引: 0,
    妥協張力: 0,
    主導引領: 0,
    陪伴共鳴: 0,
  };
  const compositeCenterSet = new Set<HDCenterKey>([
    ...chartA.definedCenters,
    ...chartB.definedCenters,
  ]);

  for (const ch of ALL_CHANNELS) {
    const [g1, g2] = ch.gates;
    const a1 = gatesA.has(g1);
    const a2 = gatesA.has(g2);
    const b1 = gatesB.has(g1);
    const b2 = gatesB.has(g2);
    const aFull = a1 && a2;
    const bFull = b1 && b2;
    const aHalf = (a1 || a2) && !aFull;
    const bHalf = (b1 || b2) && !bFull;

    if (aFull && bFull) {
      const idx = counts["陪伴共鳴"]++;
      channels.push({
        channel: ch,
        dynamic: "陪伴共鳴",
        ownerNote: "雙方皆完整擁有此通道",
        plainAdvice: composeConnectionChannelAdvice({ dynamic: "陪伴共鳴", channel: ch, index: idx }),
      });
    } else if (aFull && bHalf) {
      const idx = counts["妥協張力"]++;
      channels.push({
        channel: ch,
        dynamic: "妥協張力",
        ownerNote: "甲方完整通道 × 乙方單閘門",
        plainAdvice: composeConnectionChannelAdvice({ dynamic: "妥協張力", channel: ch, dominantSide: "A", index: idx }),
      });
    } else if (bFull && aHalf) {
      const idx = counts["妥協張力"]++;
      channels.push({
        channel: ch,
        dynamic: "妥協張力",
        ownerNote: "乙方完整通道 × 甲方單閘門",
        plainAdvice: composeConnectionChannelAdvice({ dynamic: "妥協張力", channel: ch, dominantSide: "B", index: idx }),
      });
    } else if (aFull && !b1 && !b2) {
      const idx = counts["主導引領"]++;
      channels.push({
        channel: ch,
        dynamic: "主導引領",
        ownerNote: "甲方完整通道（乙方未啟動）",
        plainAdvice: composeConnectionChannelAdvice({ dynamic: "主導引領", channel: ch, dominantSide: "A", index: idx }),
      });
    } else if (bFull && !a1 && !a2) {
      const idx = counts["主導引領"]++;
      channels.push({
        channel: ch,
        dynamic: "主導引領",
        ownerNote: "乙方完整通道（甲方未啟動）",
        plainAdvice: composeConnectionChannelAdvice({ dynamic: "主導引領", channel: ch, dominantSide: "B", index: idx }),
      });
    } else if ((a1 && !a2 && b2 && !b1) || (a2 && !a1 && b1 && !b2)) {
      const idx = counts["電磁吸引"]++;
      const gateA = a1 ? g1 : g2;
      const gateB = b1 ? g1 : g2;
      ch.centers.forEach((c) => compositeCenterSet.add(c));
      channels.push({
        channel: ch,
        dynamic: "電磁吸引",
        ownerNote: `甲方第 ${gateA} 閘門 × 乙方第 ${gateB} 閘門互補接通`,
        plainAdvice: composeConnectionChannelAdvice({
          dynamic: "電磁吸引",
          channel: ch,
          gateA,
          gateB,
          index: idx,
        }),
      });
    }
  }

  const allCenters: HDCenterKey[] = [
    "head", "ajna", "throat", "g", "heart", "sacral", "solarPlexus", "spleen", "root",
  ];
  const compositeDefinedCenters = allCenters.filter((c) => compositeCenterSet.has(c));
  const compositeUndefinedCenters = allCenters.filter((c) => !compositeCenterSet.has(c));
  const d = compositeDefinedCenters.length;
  const u = 9 - d;

  const formulaMap: Record<string, [string, string]> = {
    "9-0": ["9-0 無處可逃", "兩人合體即填滿全部 9 個能量中心，自成完整小宇宙，極具凝聚力但須刻意保留各自獨處與向外交流空間。"],
    "8-1": ["8-1 一起玩樂", "高度默契且僅留 1 個開放中心作為共同探索窗口，非常適合長期伴侶與核心創業搭檔。"],
    "7-2": ["7-2 留點空間", "穩定與彈性兼備，擁有 2 個呼吸窗口，只要各自保留獨立社交與興趣即可長久保鮮。"],
    "6-3": ["6-3 各自精彩", "開放空間充足，相處輕鬆自在不壓迫，需要共同約定核心目標來維持黏著度。"],
  };
  const [definitionFormula, formulaExplain] = formulaMap[`${d}-${u}`] ?? [
    `${d}-${u} 高度自由`,
    "雙方保有大量開放彈性，適合各自獨立發展、在特定主題上彼此啟發。",
  ];

  const summaryVerdict = composeConnectionSummaryVerdict({
    definitionFormula,
    counts,
    channels,
  });

  return {
    compositeDefinedCenters,
    compositeUndefinedCenters,
    definitionFormula,
    formulaExplain,
    channels,
    counts,
    summaryVerdict,
  };
}

export interface HdDeepProfileAndSensitivityReport {
  profileGuide: HdProfileDeepEntry;
  activeSubCircuits: Array<{
    circuit: HdCircuitryEntry;
    matchedChannels: string[];
  }>;
  timeSensitivityLevel: "高穩定" | "中度邊界" | "高度敏感";
  timeSensitivitySummary: string;
  boundaryFlags: string[];
}

/**
 * Deterministic Human Design 12-Profile Practical Playbook, 7-Sub-Circuitry Breakdown
 * & Birth-Time Boundary Sensitivity Audit.
 */
export function analyzeHumanDesignDeepProfileAndSensitivity(
  hd: HumanDesignResult,
): HdDeepProfileAndSensitivityReport {
  const profileGuide =
    HD_TWELVE_PROFILES_DEEP_DB.find((p) => p.profileCode === hd.profile) ??
    HD_TWELVE_PROFILES_DEEP_DB[0];

  const activeChanIds = new Set(hd.channels.map((c) => c.id));
  const activeSubCircuits = HD_CIRCUITRY_7_DB.map((circuit) => {
    const matchedChannels = circuit.channelIds.filter((cid) => activeChanIds.has(cid));
    return { circuit, matchedChannels };
  })
    .filter((item) => item.matchedChannels.length > 0)
    .sort((a, b) => b.matchedChannels.length - a.matchedChannels.length);

  // Audit birth-time sensitivity: Moon shifts ~1 line every 1.7h; Sun shifts ~1 line every 22h.
  const boundaryFlags: string[] = [];
  const pSun = hd.personality.find((a) => a.planet.includes("太陽"));
  const pMoon = hd.personality.find((a) => a.planet.includes("月亮"));
  const dSun = hd.design.find((a) => a.planet.includes("太陽"));

  if (pSun && (pSun.line === 1 || pSun.line === 6)) {
    boundaryFlags.push(`意識太陽落於閘門 ${pSun.gate}.${pSun.line}（爻線交界區，出生時間誤差數小時可能影響人生角色前碼）`);
  }
  if (dSun && (dSun.line === 1 || dSun.line === 6)) {
    boundaryFlags.push(`設計太陽落於閘門 ${dSun.gate}.${dSun.line}（潛意識交界區，可能影響人生角色後碼）`);
  }
  if (pMoon) {
    boundaryFlags.push(`月亮每約 10 小時切換一個閘門（目前閘門 ${pMoon.gate}.${pMoon.line}），若出生時間不確定宜核對前後兩小時變化`);
  }
  if (hd.channels.length <= 1) {
    boundaryFlags.push(`目前僅接通 ${hd.channels.length} 條完整通道，屬於單一關鍵通道定型盤，建議使用精確出生分鐘校驗類型與權威`);
  }

  const highRiskCount =
    (pSun && (pSun.line === 1 || pSun.line === 6) ? 1 : 0) +
    (dSun && (dSun.line === 1 || dSun.line === 6) ? 1 : 0) +
    (hd.channels.length <= 1 ? 1 : 0);

  const timeSensitivityLevel: HdDeepProfileAndSensitivityReport["timeSensitivityLevel"] =
    highRiskCount >= 2 ? "高度敏感" : highRiskCount === 1 ? "中度邊界" : "高穩定";

  const timeSensitivitySummary =
    timeSensitivityLevel === "高度敏感"
      ? "你的太陽爻線或通道結構靠近切換邊界，建議以出生證明精確到分秒的時刻核對，以確保類型與人生角色完全準確。"
      : timeSensitivityLevel === "中度邊界"
        ? "核心類型與大方向相當穩定，唯部分爻線鄰近交界，若出生時間為估計值可留意相鄰角色的體感對照。"
        : "主要太陽與通道結構遠離臨界邊界，即便出生時間有十多分鐘誤差，核心類型、策略與人生角色依然高度穩固。";

  return {
    profileGuide,
    activeSubCircuits,
    timeSensitivityLevel,
    timeSensitivitySummary,
    boundaryFlags,
  };
}
