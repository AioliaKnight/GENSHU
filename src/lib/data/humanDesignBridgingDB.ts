/**
 * Human Design Split-Definition Bridging Gates Calculator & Incarnation Cross 4-Gate Decoder
 *
 * Grounded in Ra Uru Hu《The Definitive Book of Human Design》Split-Definition mechanics,
 * 《Rave I'Ching》64-Gate hexagram polarity, and graph-theoretic shortest-path analysis across
 * the 9-center, 36-channel BodyGraph:
 *  - Tier 1 (Simple Split): Single-gate bridging across disconnected energy islands (with multi-channel hub merging for 10/20/34/57).
 *  - Tier 2 (Direct Channel Bridge): Adjacent islands with direct empty channels (neither gate active).
 *  - Tier 3 (Wide Split Relay): Non-adjacent islands bridged via intermediate undefined center(s) computed by BFS.
 */

import type { HDCenterKey, HumanDesignResult } from "@/lib/types";
import { HD_GATES_DB } from "@/lib/data/astroAndHumanDesignDB";
import { GENE_KEYS_64_DB, HD_LINE_ARCHETYPES } from "@/lib/data/geneKeys64DB";
import { getHexagramByKingWen } from "@/lib/data/iching64Hexagrams";
import { ALL_CHANNELS } from "./humanDesignChannelsDB";
import { composeCrossAngleGuide, composeDefinitionPlainGuide } from "./humanDesignNarrativeDB";

export interface EnergyIsland {
  id: number;
  centers: HDCenterKey[];
  label: string;
}

export interface BridgingGateHit {
  gate: number;
  hangingGate: number;
  hangingIching: string;
  hangingTheme: string;
  channelId: string;
  channelName: string;
  extraChannels?: string[];
  circuit: string;
  channelType: string;
  connectsCenters: [string, string];
  connectsIslands: [string, string];
  iching: string;
  theme: string;
  whyAttracted: string;
  notSelfTrap: string;
  classicalNote: string;
}

export interface WideSplitRelay {
  kind: "direct_channel" | "relay_center";
  title: string;
  relayCenter?: string;
  channels: string[];
  yourHangingGates: string[];
  plainGuide: string;
  classicalNote: string;
}

export interface CrossGatePillar {
  role: "個性太陽（意識主軸）" | "個性地球（意識扎根）" | "設計太陽（潛意識天賦）" | "設計地球（身體穩態）";
  sphereTag: string;
  gate: number;
  line: number;
  lineTitle: string;
  linePlainNote: string;
  iching: string;
  ichingXiangZhuan: string;
  theme: string;
  gift: string;
  shadow: string;
}

export interface GateDeepInspection {
  gate: number;
  centerKey: HDCenterKey;
  centerName: string;
  theme: string;
  gift: string;
  shadow: string;
  ichingUnicode: string;
  ichingName: string;
  ichingGuaCi: string;
  ichingXiangZhuan: string;
  ichingPlainMeaning: string;
  channels: {
    channelId: string;
    channelName: string;
    circuit: string;
    channelType: string;
    partnerGate: number;
    partnerIching: string;
    isComplete: boolean;
    keynote: string;
  }[];
  activations: {
    side: "意識黑星" | "設計紅星";
    planet: string;
    symbol: string;
    line: number;
    lineTitle: string;
    linePlainGuide: string;
  }[];
  geneKey?: {
    shadowZh: string;
    giftZh: string;
    siddhiZh: string;
    upgradePractice: string;
  };
  classicalProvenance: string;
}

export type SplitBridgeMode =
  | "none"
  | "single"
  | "simple_bridge"
  | "direct_channel_bridge"
  | "wide_split";

export interface HumanDesignStructureAnalysis {
  definition: HumanDesignResult["definition"];
  definitionPlainGuide: string;
  islandCount: number;
  islands: EnergyIsland[];
  splitMode: SplitBridgeMode;
  bridgingGates: BridgingGateHit[];
  wideSplitRelays: WideSplitRelay[];
  crossAngleGuide: string;
  crossPillars: CrossGatePillar[];
}

const CENTER_ZH: Record<HDCenterKey, string> = {
  head: "頭頂中心",
  ajna: "邏輯中心",
  throat: "喉嚨中心",
  g: "G 中心",
  heart: "意志力中心",
  sacral: "薦骨中心",
  spleen: "直覺中心",
  solarPlexus: "情緒中心",
  root: "根部中心",
};

const CENTER_SHORT_ZH: Record<HDCenterKey, string> = {
  head: "頭頂",
  ajna: "邏輯",
  throat: "喉嚨",
  g: "G 中心",
  heart: "意志力",
  sacral: "薦骨",
  spleen: "直覺",
  solarPlexus: "情緒",
  root: "根部",
};

const DEFINITION_GUIDE: Record<HumanDesignResult["definition"], string> = {
  單一定義: "你的有定義中心全部連成單一能量迴路，內在資訊整合快、自給自足度高，不需要仰賴他人就能完成獨立決策。",
  二分人: "你的能量分為兩座獨立島嶼，會自然留意能補上斷層的伴侶、搭檔或流日過境；看懂這層橋接機制，就能把強烈默契轉為清醒合作。",
  三分人: "你的能量分為三座島嶼，需要多元人脈與不同場域（例如咖啡廳、跨部門討論）的氛圍流動，避免長期只把所有期待壓在單一關係上。",
  四分人: "罕見的四分能量結構，思緒深邃且需要充分消化時間；重要決定不必急於一時，多聽幾位不同領域朋友的觀點會愈發清晰。",
  無定義: "反映者九大中心皆開放，對環境與團隊氣氛極為敏感；先選對滋養你的空間與同行者，就能映照出最棒的自己。",
};

const CIRCUIT_BRIDGE_MECHANICS: Record<
  string,
  {
    vibe: string;
    relationalCue: string;
    classicalRole: string;
  }
> = {
  個體迴路: {
    vibe: "原創靈光與破框突變",
    relationalCue: "容易在對方身上看見令你眼睛一亮的獨特見解或反骨氣質",
    classicalRole: "個體迴路主突變賦權（Empowerment），橋接後能量以脈衝式湧現",
  },
  家族迴路: {
    vibe: "契約信任與資源落地",
    relationalCue: "會把對方視為能一起扛責任、分潤共事的自己人",
    classicalRole: "家族迴路主支持與交換（Support），橋接後最重承諾與實際交付",
  },
  集體邏輯迴路: {
    vibe: "系統推演與可驗證規則",
    relationalCue: "特別欣賞能把模糊問題梳理成清晰藍圖與步驟的夥伴",
    classicalRole: "集體邏輯迴路主分享與驗證（Understanding），橋接後能將直覺化為方法論",
  },
  集體抽象迴路: {
    vibe: "經驗敘事與視野延展",
    relationalCue: "容易被懂故事、有歷練且能陪你覆盤生命體驗的人吸引",
    classicalRole: "集體抽象迴路主經驗提煉（Sensing），橋接後能把片段記憶串成洞察",
  },
  整合迴路: {
    vibe: "當下直覺與高速自保",
    relationalCue: "一靠近就會感覺節奏瞬間加速、身體與行動立刻對齊",
    classicalRole: "整合迴路屬四大樞紐閘門（10/20/34/57）核心，主自我存續與即時顯化",
  },
};

function centerPairKey(a: HDCenterKey, b: HDCenterKey): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

const CENTER_PAIR_FLOW_DB: Record<string, string> = {
  [centerPairKey("head", "ajna")]: "把頭頂的靈感壓力轉化為可推敲的觀念模型",
  [centerPairKey("ajna", "throat")]: "讓腦海裡的想法找到精準字句順利說出口",
  [centerPairKey("throat", "g")]: "將內在方向感與個人風格直接落實到對外表達",
  [centerPairKey("throat", "spleen")]: "把瞬間直覺與累積技藝即時轉成出口成章的行動",
  [centerPairKey("throat", "sacral")]: "把薦骨的持續熱忱直接推上舞台變成可見產出",
  [centerPairKey("throat", "heart")]: "讓內心的資源掌控力與承諾化為明確的商業話語權",
  [centerPairKey("throat", "solarPlexus")]: "把豐沛情緒波浪轉譯為具有感染力的表達與創作",
  [centerPairKey("g", "spleen")]: "讓人生導航方向與當下直覺避險訊號無縫對齊",
  [centerPairKey("g", "sacral")]: "把自我定位與薦骨動能扣緊，做喜歡的事越做越有力",
  [centerPairKey("g", "heart")]: "讓核心志向獲得意志力的破冰勇氣與競爭推力",
  [centerPairKey("heart", "spleen")]: "讓商業意志與識人避險的直覺雷達雙劍合璧",
  [centerPairKey("heart", "solarPlexus")]: "把團隊歸屬感、情感溫度與實質承諾穩穩接在一起",
  [centerPairKey("sacral", "spleen")]: "把耐力引擎與臨場直覺綁定，關鍵時刻反應神速",
  [centerPairKey("sacral", "solarPlexus")]: "將親密情感張力轉化為深度共創與長遠產出",
  [centerPairKey("sacral", "root")]: "把根部的啟動壓力導入薦骨續航，穩定跑完長週期",
  [centerPairKey("spleen", "root")]: "讓壓力轉化為直覺警覺與穩健攀升的實戰動能",
  [centerPairKey("root", "solarPlexus")]: "把內在躁動壓力導流為有層次的情緒創意與願景",
};

function getCenterComponentMap(
  definedCenters: HDCenterKey[],
  activeChannelIds: Set<string>
): Map<HDCenterKey, number> {
  const adj = new Map<HDCenterKey, HDCenterKey[]>();
  for (const c of definedCenters) adj.set(c, []);
  for (const ch of ALL_CHANNELS) {
    if (!activeChannelIds.has(ch.id)) continue;
    const [a, b] = ch.centers;
    adj.get(a)?.push(b);
    adj.get(b)?.push(a);
  }
  const compMap = new Map<HDCenterKey, number>();
  let compId = 0;
  for (const c of definedCenters) {
    if (compMap.has(c)) continue;
    const queue: HDCenterKey[] = [c];
    compMap.set(c, compId);
    while (queue.length > 0) {
      const cur = queue.shift()!;
      for (const nxt of adj.get(cur) || []) {
        if (!compMap.has(nxt)) {
          compMap.set(nxt, compId);
          queue.push(nxt);
        }
      }
    }
    compId += 1;
  }
  return compMap;
}

function buildEnergyIslands(
  definedCenters: HDCenterKey[],
  compMap: Map<HDCenterKey, number>
): EnergyIsland[] {
  const grouped = new Map<number, HDCenterKey[]>();
  for (const c of definedCenters) {
    const cid = compMap.get(c);
    if (cid === undefined) continue;
    if (!grouped.has(cid)) grouped.set(cid, []);
    grouped.get(cid)!.push(c);
  }
  return [...grouped.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([id, centers]) => ({
      id,
      centers,
      label: centers.map((c) => CENTER_SHORT_ZH[c]).join("・") + "區",
    }));
}

function composeWhyAttracted(params: {
  variantIdx: number;
  hangingGate: number;
  hangingIching: string;
  hangingTheme: string;
  missingGate: number;
  missingIching: string;
  missingTheme: string;
  missingGift: string;
  channelId: string;
  channelName: string;
  channelKeynote: string;
  circuit: string;
  pairFlow: string;
  extraChannels?: string[];
}): string {
  const {
    variantIdx,
    hangingGate,
    hangingIching,
    hangingTheme,
    missingGate,
    missingIching,
    missingTheme,
    missingGift,
    channelId,
    channelName,
    channelKeynote,
    circuit,
    pairFlow,
    extraChannels,
  } = params;
  const circ = CIRCUIT_BRIDGE_MECHANICS[circuit] || CIRCUIT_BRIDGE_MECHANICS["集體邏輯迴路"];
  const hubTail =
    extraChannels && extraChannels.length > 0
      ? `（此閘門屬整合樞紐，還會同步接通 ${extraChannels.join("、")}。）`
      : "";

  switch (variantIdx % 5) {
    case 0:
      return `你原局已握有 ${hangingGate} 號「${hangingTheme}」，卻少了對岸 ${missingGate} 號「${missingTheme}」來把兩端扣緊；一旦遇上帶這股能量的夥伴，就能${pairFlow}，${circ.relationalCue}。${hubTail}`;
    case 1:
      return `在 ${channelId} ${channelName} 的兩端裡，你負責啟動 ${hangingGate} 號（${hangingIching}），而對方補上的 ${missingGate} 號「${missingGift}」正好替你完成最後一哩路——${channelKeynote}。${hubTail}`;
    case 2:
      return `當你獨自卡在 ${hangingGate} 號「${hangingTheme}」卻推不出去時，${missingGate} 號（${missingIching}）就能替你打通瓶頸，${pairFlow}，讓原本斷開的兩股訊號轉為${circ.vibe}。${hubTail}`;
    case 3:
      return `${hangingGate} 號與 ${missingGate} 號一接上即成${channelName}：你自帶「${hangingTheme}」的底盤，所以對具備「${missingGift}」特質的人格外有共鳴，共事或深聊時往往幾句話就能抓到重點。${hubTail}`;
    default:
      return `這條斷層落在 ${channelId} ${channelName}（${circuit}）：你的 ${hangingGate} 號一直在等待對面的「${missingTheme}」來呼應，一旦透過流日或夥伴補位，便能順勢${pairFlow}，發揮「${channelKeynote}」的綜效。${hubTail}`;
  }
}

function composeNotSelfTrap(params: {
  variantIdx: number;
  missingGate: number;
  missingTheme: string;
  missingShadow: string;
  gkShadow: string;
  gkGift: string;
}): string {
  const { variantIdx, missingGate, missingTheme, missingShadow, gkShadow, gkGift } = params;
  switch (variantIdx % 4) {
    case 0:
      return `容易誤以為自己「缺了 ${missingGate} 號的${missingTheme}就不夠完整」，進而陷入${gkShadow}；把對方的特質視為合作互補，就能穩穩守住${gkGift}。`;
    case 1:
      return `分定義常見盲點在於「${missingShadow}」，或把單純的閘門互補誤認成命定依賴；記得先回到自身的內在權威做決定。`;
    case 2:
      return `若過度追著外界填補 ${missingGate} 號，容易被「${gkShadow}」牽著走；當你明白這是結構斷層帶來的吸引力，反而能清醒借力並活出${gkGift}。`;
    default:
      return `面對帶有 ${missingGate} 號特質的人時，留意別因急著「接通」而妥協底線（${missingShadow}）；保留獨處空間能讓你看清真正合拍的長期關係。`;
  }
}

function composeClassicalNote(params: {
  hangingGate: number;
  hangingIching: string;
  missingGate: number;
  missingIching: string;
  channelId: string;
  channelName: string;
  circuit: string;
  channelType: string;
  islandsPair: [string, string];
}): string {
  const {
    hangingGate,
    hangingIching,
    missingGate,
    missingIching,
    channelId,
    channelName,
    circuit,
    channelType,
    islandsPair,
  } = params;
  const circ = CIRCUIT_BRIDGE_MECHANICS[circuit] || CIRCUIT_BRIDGE_MECHANICS["集體邏輯迴路"];
  return `《Rave I'Ching》${hangingGate} 號【${hangingIching}】↔ ${missingGate} 號【${missingIching}】對位成 ${channelId} ${channelName}（${channelType}）；依《人類圖全書》分定義理則，單閘門直連【${islandsPair[0]}】與【${islandsPair[1]}】，${circ.classicalRole}。`;
}

/**
 * Computes Tier-2 (direct empty channels) & Tier-3 (Wide Split intermediate undefined relay centers)
 * when a Split-Definition chart has 0 single-gate direct bridges.
 */
function computeWideSplitRelays(
  islands: EnergyIsland[],
  compMap: Map<HDCenterKey, number>,
  activeGateSet: Set<number>
): { mode: "direct_channel_bridge" | "wide_split"; relays: WideSplitRelay[] } {
  const directEmptyChannels: typeof ALL_CHANNELS = [];
  for (const ch of ALL_CHANNELS) {
    const cA = compMap.get(ch.centers[0]);
    const cB = compMap.get(ch.centers[1]);
    if (cA !== undefined && cB !== undefined && cA !== cB) {
      if (!activeGateSet.has(ch.gates[0]) && !activeGateSet.has(ch.gates[1])) {
        directEmptyChannels.push(ch);
      }
    }
  }

  if (directEmptyChannels.length > 0) {
    const relays: WideSplitRelay[] = directEmptyChannels.slice(0, 4).map((ch) => {
      const [cA, cB] = ch.centers;
      const g1Meta = HD_GATES_DB[ch.gates[0]];
      const g2Meta = HD_GATES_DB[ch.gates[1]];
      const pairFlow = CENTER_PAIR_FLOW_DB[centerPairKey(cA, cB)] || `串聯${CENTER_ZH[cA]}與${CENTER_ZH[cB]}`;
      return {
        kind: "direct_channel",
        title: `直接雙閘門橋接通道：${ch.id} ${ch.name}`,
        channels: [`${ch.id} ${ch.name}`],
        yourHangingGates: [],
        plainGuide: `你的「${CENTER_ZH[cA]}」與「${CENTER_ZH[cB]}」雖分屬不同能量島，但彼此之間正好隔著一條雙端皆空的 ${ch.id} ${ch.name}（${ch.gates[0]} 號${g1Meta?.iching || ""} ↔ ${ch.gates[1]} 號${g2Meta?.iching || ""}）。當流日同時啟動兩端，或遇見自帶完整通道的夥伴時，就能一口氣${pairFlow}。`,
        classicalNote: `《人類圖全書》直連空通道橋接（${ch.circuit}・${ch.channelType}）：兩座島嶼相鄰卻無懸掛閘門，需整條通道同時接通方能合流。`,
      };
    });
    return { mode: "direct_channel_bridge", relays };
  }

  // Tier 3: Wide Split — find intermediate undefined center(s) that directly touch 2+ distinct islands
  const allCenters: HDCenterKey[] = [
    "head",
    "ajna",
    "throat",
    "g",
    "heart",
    "sacral",
    "spleen",
    "solarPlexus",
    "root",
  ];
  const undefinedCenters = allCenters.filter((c) => !compMap.has(c));

  const relayCandidates: Array<{
    center: HDCenterKey;
    touchedIslands: Set<number>;
    channels: string[];
    hangingGates: string[];
  }> = [];

  for (const uc of undefinedCenters) {
    const touchedIslands = new Set<number>();
    const touchingChannels: string[] = [];
    const hangingGates: string[] = [];

    for (const ch of ALL_CHANNELS) {
      const [cA, cB] = ch.centers;
      if (cA !== uc && cB !== uc) continue;
      const other = cA === uc ? cB : cA;
      const otherComp = compMap.get(other);
      if (otherComp === undefined) continue;
      touchedIslands.add(otherComp);
      touchingChannels.push(`${ch.id} ${ch.name}`);
      const otherGate = cA === uc ? ch.gates[1] : ch.gates[0];
      if (activeGateSet.has(otherGate)) {
        const gMeta = HD_GATES_DB[otherGate];
        hangingGates.push(`${otherGate} 號（${gMeta?.iching || ""}・${gMeta?.theme || ""}）`);
      }
    }

    if (touchedIslands.size >= 2) {
      relayCandidates.push({
        center: uc,
        touchedIslands,
        channels: touchingChannels,
        hangingGates,
      });
    }
  }

  relayCandidates.sort((a, b) => b.hangingGates.length - a.hangingGates.length || b.touchedIslands.size - a.touchedIslands.size);

  if (relayCandidates.length > 0) {
    const relays: WideSplitRelay[] = relayCandidates.slice(0, 3).map((rc) => {
      const islandNames = [...rc.touchedIslands]
        .map((id) => islands.find((is) => is.id === id)?.label || `島嶼 ${id + 1}`)
        .join("與");
      const hangingNote =
        rc.hangingGates.length > 0
          ? `你原局已有 ${rc.hangingGates.slice(0, 3).join("、")} 指向此中轉樞紐，因此在熱鬧場域或跨領域團隊中特別容易被點亮。`
          : `透過不同夥伴或公共場域（如咖啡館、研討會）的氣場中轉，就能讓兩塊獨立能量自然對話。`;
      return {
        kind: "relay_center",
        title: `遠距中轉樞紐：經由「${CENTER_ZH[rc.center]}」串聯`,
        relayCenter: CENTER_ZH[rc.center],
        channels: rc.channels.slice(0, 4),
        yourHangingGates: rc.hangingGates.slice(0, 3),
        plainGuide: `你的【${islandNames}】之間沒有單條直連通道，屬於經典的遠距分定義（Wide Split），最短匯流點落在未定義的「${CENTER_ZH[rc.center]}」。${hangingNote}`,
        classicalNote: `《人類圖全書》遠距分定義（Wide Split）理則：兩區相隔至少一個未定義中心，宜藉多元環境氣場自然過橋，無須執著尋找單一救世主型夥伴。`,
      };
    });
    return { mode: "wide_split", relays };
  }

  // Fallback for very rare 2-hop wide splits (e.g. Head/Ajna <-> Root)
  return {
    mode: "wide_split",
    relays: [
      {
        kind: "relay_center",
        title: "多段遠距能量橋接（跨兩座以上未定義中心）",
        channels: [],
        yourHangingGates: [],
        plainGuide:
          "你的已定義能量區塊相距較遠，需透過多個未定義中心與公共場域的氣場交會來自然整合；在重要決策前走進不同空間散步或與多位朋友聊聊，思緒就會漸漸串成一條線。",
        classicalNote:
          "《人類圖全書》遠距分定義理則：跨越多個開放中心的分定義結構，天然適合保持獨立節奏並善用環境氣場流動。",
      },
    ],
  };
}

export function analyzeHumanDesignStructure(hd: HumanDesignResult): HumanDesignStructureAnalysis {
  const activeGateSet = new Set<number>([
    ...hd.personality.map((p) => p.gate),
    ...hd.design.map((d) => d.gate),
  ]);
  const activeChannelIds = new Set<string>(hd.channels.map((c) => c.id));
  const compMap = getCenterComponentMap(hd.definedCenters, activeChannelIds);
  const islands = buildEnergyIslands(hd.definedCenters, compMap);
  const islandCount = islands.length;
  const islandLabelById = new Map<number, string>(islands.map((is) => [is.id, is.label]));

  // Tier 1: Find exact Single-Gate Bridging Gates (一門接通兩座能量島嶼)
  // Merge multi-channel hub gates (10/20/34/57) cleanly instead of silently dropping secondary channels
  const bridgingGates: BridgingGateHit[] = [];
  const hubIndexByGate = new Map<number, number>();

  if (islandCount >= 2) {
    const rawHits: Array<{
      missingGate: number;
      hangingGate: number;
      ch: (typeof ALL_CHANNELS)[number];
      cA: HDCenterKey;
      cB: HDCenterKey;
      compA: number;
      compB: number;
    }> = [];

    for (const ch of ALL_CHANNELS) {
      if (activeChannelIds.has(ch.id)) continue;
      const [cA, cB] = ch.centers;
      const compA = compMap.get(cA);
      const compB = compMap.get(cB);
      if (compA === undefined || compB === undefined || compA === compB) continue;

      const [g1, g2] = ch.gates;
      const has1 = activeGateSet.has(g1);
      const has2 = activeGateSet.has(g2);
      if (has1 !== has2) {
        rawHits.push({
          missingGate: has1 ? g2 : g1,
          hangingGate: has1 ? g1 : g2,
          ch,
          cA,
          cB,
          compA,
          compB,
        });
      }
    }

    // Group by missingGate so Integration hub gates (10/20/34/57) retain all bridged channels without duplicate cards
    const groupedHits: Array<{
      primary: (typeof rawHits)[number];
      extraChannels: string[];
    }> = [];

    for (const hit of rawHits) {
      const existingIdx = hubIndexByGate.get(hit.missingGate);
      if (existingIdx !== undefined) {
        const chTag = `${hit.ch.id} ${hit.ch.name}`;
        if (!groupedHits[existingIdx].extraChannels.includes(chTag)) {
          groupedHits[existingIdx].extraChannels.push(chTag);
        }
      } else {
        hubIndexByGate.set(hit.missingGate, groupedHits.length);
        groupedHits.push({ primary: hit, extraChannels: [] });
      }
    }

    groupedHits.forEach(({ primary, extraChannels }, idx) => {
      const { missingGate, hangingGate, ch, cA, cB, compA, compB } = primary;
      const missingMeta = HD_GATES_DB[missingGate];
      const hangingMeta = HD_GATES_DB[hangingGate];
      const gk = GENE_KEYS_64_DB[missingGate];

      const missingIching = missingMeta?.iching || `第${missingGate}閘門`;
      const missingTheme = missingMeta?.theme || ch.theme;
      const missingGift = missingMeta?.gift || ch.theme;
      const missingShadow = missingMeta?.shadow || "過度向外尋求認同而忽略內在節奏";

      const hangingIching = hangingMeta?.iching || `第${hangingGate}閘門`;
      const hangingTheme = hangingMeta?.theme || ch.theme;

      const gkShadow = gk ? gk.shadowZh.split("（")[0] : "內在匱乏焦慮";
      const gkGift = gk ? gk.giftZh.split("（")[0] : missingGift;

      const pairFlow = CENTER_PAIR_FLOW_DB[centerPairKey(cA, cB)] || `串聯${CENTER_ZH[cA]}與${CENTER_ZH[cB]}`;
      const islandsPair: [string, string] = [
        islandLabelById.get(compA) || `能量島 ${compA + 1}`,
        islandLabelById.get(compB) || `能量島 ${compB + 1}`,
      ];

      bridgingGates.push({
        gate: missingGate,
        hangingGate,
        hangingIching,
        hangingTheme,
        channelId: ch.id,
        channelName: ch.name,
        extraChannels: extraChannels.length > 0 ? extraChannels : undefined,
        circuit: ch.circuit || "集體邏輯迴路",
        channelType: ch.channelType || "投射型",
        connectsCenters: [CENTER_ZH[cA], CENTER_ZH[cB]],
        connectsIslands: islandsPair,
        iching: missingIching,
        theme: missingTheme,
        whyAttracted: composeWhyAttracted({
          variantIdx: idx + (groupedHits.length % 5),
          hangingGate,
          hangingIching,
          hangingTheme,
          missingGate,
          missingIching,
          missingTheme,
          missingGift,
          channelId: ch.id,
          channelName: ch.name,
          channelKeynote: ch.keynote || ch.theme,
          circuit: ch.circuit || "集體邏輯迴路",
          pairFlow,
          extraChannels: extraChannels.length > 0 ? extraChannels : undefined,
        }),
        notSelfTrap: composeNotSelfTrap({
          variantIdx: idx + (islands.length % 4),
          missingGate,
          missingTheme,
          missingShadow,
          gkShadow,
          gkGift,
        }),
        classicalNote: composeClassicalNote({
          hangingGate,
          hangingIching,
          missingGate,
          missingIching,
          channelId: ch.id,
          channelName: ch.name,
          circuit: ch.circuit || "集體邏輯迴路",
          channelType: ch.channelType || "投射型",
          islandsPair,
        }),
      });
    });
  }

  let splitMode: SplitBridgeMode = "single";
  let wideSplitRelays: WideSplitRelay[] = [];

  if (islandCount === 0) {
    splitMode = "none";
  } else if (islandCount === 1) {
    splitMode = "single";
  } else if (bridgingGates.length > 0) {
    splitMode = "simple_bridge";
  } else {
    const wide = computeWideSplitRelays(islands, compMap, activeGateSet);
    splitMode = wide.mode;
    wideSplitRelays = wide.relays;
  }

  const pSun = hd.personality[0];
  const pEarth = hd.personality[1];
  const dSun = hd.design[0];
  const dEarth = hd.design[1];

  const makePillar = (
    role: CrossGatePillar["role"],
    sphereTag: string,
    act: { gate: number; line: number } | undefined
  ): CrossGatePillar => {
    const gate = act?.gate || 1;
    const line = act?.line || 1;
    const meta = HD_GATES_DB[gate];
    const lineMeta = HD_LINE_ARCHETYPES[line] || HD_LINE_ARCHETYPES[1];
    const hex = getHexagramByKingWen(gate);
    return {
      role,
      sphereTag,
      gate,
      line,
      lineTitle: lineMeta.titleZh.split("（")[0],
      linePlainNote: lineMeta.keynote,
      iching: meta?.iching || hex.name,
      ichingXiangZhuan: hex.xiangZhuan,
      theme: meta?.theme || "核心天賦主題",
      gift: meta?.gift || "高頻天賦顯化",
      shadow: meta?.shadow || "低頻制約盲點",
    };
  };

  const crossPillars: CrossGatePillar[] = [
    makePillar("個性太陽（意識主軸）", "70% 主軸・人生志業", pSun),
    makePillar("個性地球（意識扎根）", "意識平衡・演化功課", pEarth),
    makePillar("設計太陽（潛意識天賦）", "身體光能・內在光輝", dSun),
    makePillar("設計地球（身體穩態）", "根基底盤・深層使命", dEarth),
  ];

  const crossName = hd.incarnationCross || "";
  const crossAngleGuide = composeCrossAngleGuide({
    incarnationCross: crossName,
    profile: hd.profile,
    pSunGate: crossPillars[0]?.gate ?? 1,
    pSunTheme: crossPillars[0]?.theme ?? "核心天賦",
    dSunGate: crossPillars[2]?.gate ?? 1,
    dSunTheme: crossPillars[2]?.theme ?? "內在光輝",
  });
  const definitionPlainGuide = composeDefinitionPlainGuide({
    definition: hd.definition,
    islandCount,
    islandLabels: islands.map((is) => is.label),
    pSunGate: crossPillars[0]?.gate ?? 1,
  });

  return {
    definition: hd.definition,
    definitionPlainGuide: definitionPlainGuide || DEFINITION_GUIDE[hd.definition] || DEFINITION_GUIDE["單一定義"],
    islandCount,
    islands,
    splitMode,
    bridgingGates,
    wideSplitRelays,
    crossAngleGuide,
    crossPillars,
  };
}
/**
 * Builds a complete, non-templated deep dossier for any clicked Gate (1..64),
 * uniting 《周易》64-hexagram classics, Ra Uru Hu《Rave I'Ching》6-line & channel status,
 * and Richard Rudd《Gene Keys》frequency spectrum.
 */
export function buildGateDeepInspection(
  hd: HumanDesignResult,
  gateNumber: number
): GateDeepInspection | null {
  const g = Math.round(gateNumber);
  const meta = HD_GATES_DB[g];
  if (!meta) return null;

  const hex = getHexagramByKingWen(g);
  const activeChannelSet = new Set(hd.channels.map((c) => c.id));
  const channels = ALL_CHANNELS.filter((ch) => ch.gates[0] === g || ch.gates[1] === g).map((ch) => {
    const partnerGate = ch.gates[0] === g ? ch.gates[1] : ch.gates[0];
    const partnerMeta = HD_GATES_DB[partnerGate];
    return {
      channelId: ch.id,
      channelName: ch.name,
      circuit: ch.circuit || "集體邏輯迴路",
      channelType: ch.channelType || "投射型",
      partnerGate,
      partnerIching: partnerMeta?.iching || `第${partnerGate}卦`,
      isComplete: activeChannelSet.has(ch.id),
      keynote: ch.keynote || ch.theme,
    };
  });

  const activations: GateDeepInspection["activations"] = [];
  for (const a of hd.personality) {
    if (a.gate !== g) continue;
    const lm = HD_LINE_ARCHETYPES[a.line] || HD_LINE_ARCHETYPES[1];
    activations.push({
      side: "意識黑星",
      planet: a.planet,
      symbol: a.symbol,
      line: a.line,
      lineTitle: lm.titleZh,
      linePlainGuide: lm.plainGuide,
    });
  }
  for (const a of hd.design) {
    if (a.gate !== g) continue;
    const lm = HD_LINE_ARCHETYPES[a.line] || HD_LINE_ARCHETYPES[1];
    activations.push({
      side: "設計紅星",
      planet: a.planet,
      symbol: a.symbol,
      line: a.line,
      lineTitle: lm.titleZh,
      linePlainGuide: lm.plainGuide,
    });
  }

  const gk = GENE_KEYS_64_DB[g];
  const primaryCh = channels[0];
  const chClause = primaryCh
    ? `隸屬 ${primaryCh.channelId} ${primaryCh.channelName}（${primaryCh.circuit}・${primaryCh.channelType}）`
    : `坐落於${CENTER_ZH[meta.center]}`;

  return {
    gate: g,
    centerKey: meta.center,
    centerName: CENTER_ZH[meta.center],
    theme: meta.theme,
    gift: meta.gift,
    shadow: meta.shadow,
    ichingUnicode: hex.unicode,
    ichingName: hex.name,
    ichingGuaCi: hex.guaCi,
    ichingXiangZhuan: hex.xiangZhuan,
    ichingPlainMeaning: hex.plainMeaning,
    channels,
    activations,
    geneKey: gk
      ? {
          shadowZh: gk.shadowZh,
          giftZh: gk.giftZh,
          siddhiZh: gk.siddhiZh,
          upgradePractice: gk.upgradePractice,
        }
      : undefined,
    classicalProvenance: `《周易・${hex.name}》（第 ${g} 卦）× Ra Uru Hu《Rave I'Ching》${CENTER_ZH[meta.center]}閘門，${chClause}。`,
  };
}
