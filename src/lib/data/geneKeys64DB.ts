/**
 * MingLi Studio Classical & Modern Synthesis DB — 人類圖 × 基因天命（Gene Keys）全 64 閘門三階頻率光譜
 * Bridges 《周易》64 卦 × Ra Uru Hu《Rave I'Ching》64 Gates × Richard Rudd《Gene Keys》(Shadow → Gift → Siddhi).
 * Cross-referenced with verified live GitHub repository `schokee/Astrolo` (★16).
 */

import { HD_GATES_DB } from "./astroAndHumanDesignDB";
import { getHexagramByKingWen } from "./iching64Hexagrams";
import type { HDCenterKey } from "../types";

export interface GeneKey64Entry {
  gate: number; // 1..64
  hexagramZh: string;
  shadowZh: string; // 低頻陰影
  giftZh: string; // 轉化天賦
  siddhiZh: string; // 最高悉地
  upgradePractice: string; // 實戰覺察升級法（依中心與卦象客製，零重複套版）
}

export interface HDLineArchetype {
  line: number;
  titleZh: string;
  keynote: string;
  zhouyiPosition: string;
  plainGuide: string;
}

/**
 * Ra Uru Hu《Rave I'Ching》×《周易》六爻位原型資料庫
 */
export const HD_LINE_ARCHETYPES: Record<number, HDLineArchetype> = {
  1: {
    line: 1,
    titleZh: "一爻・探究根基（Investigator）",
    keynote: "深挖底層事實、打穩安全地基",
    zhouyiPosition: "初爻居下，潛龍築基",
    plainGuide: "此閘門能量需要透過系統研究與查證細節來建立底氣，基礎打牢後自然散發權威感。",
  },
  2: {
    line: 2,
    titleZh: "二爻・天賦召喚（Hermit）",
    keynote: "自然天成、在獨處中醞釀並等待伯樂看見",
    zhouyiPosition: "二爻居中，內美自蘊",
    plainGuide: "這是你不用硬學就渾然天成的本能才華；保留不受干擾的獨處空間，讓懂你的人把這份天賦叫出來。",
  },
  3: {
    line: 3,
    titleZh: "三爻・實戰試錯（Martyr）",
    keynote: "親身下場測試、從修正中提煉真知",
    zhouyiPosition: "三爻多凶亦多功，歷練成器",
    plainGuide: "你靠真實碰撞與反覆微調掌握這股能量，把每次走彎路視為獨家數據庫，就能越練越精準。",
  },
  4: {
    line: 4,
    titleZh: "四爻・人脈樞紐（Opportunist）",
    keynote: "信任圈層傳播、以口碑建立影響力",
    zhouyiPosition: "四爻近君，承上啟下",
    plainGuide: "這股特質最適合透過熟人引薦、長期同盟與真誠社群發酵，先顧好核心圈再向外擴散。",
  },
  5: {
    line: 5,
    titleZh: "五爻・破局解方（Heretic）",
    keynote: "回應外界期待、給出可規模化的實用解答",
    zhouyiPosition: "五爻尊位，利見大人",
    plainGuide: "旁人天生會把解決難題的期待投射在這顆閘門上；選對你真正想解的題再出手，聲望會瞬間放大。",
  },
  6: {
    line: 6,
    titleZh: "六爻・全景典範（Role Model）",
    keynote: "歷練沉澱、以身作則展現長線格局",
    zhouyiPosition: "上爻居高，觀照全局",
    plainGuide: "這股能量看重長遠視野與表裡如一，前半生累積實戰智慧，成熟後光靠穩定狀態就能成為他人標竿。",
  },
};

const CENTER_PRACTICE_ANCHOR: Record<HDCenterKey, string> = {
  head: "把盤旋腦中的問題寫在紙上並允許留白",
  ajna: "把執著於單一結論的念頭先暫存，換個角度重新檢視",
  throat: "先緩兩拍確認時機與聽眾，再把關鍵字句說出口",
  g: "走進讓你身體放鬆的空間，重新對齊內心真正的方向",
  heart: "檢視這份承諾是否超出體力，主動保留獨立休養空檔",
  sacral: "停下來聽身體第一秒的『有感／無感』回應，別靠意志硬撐",
  spleen: "信任當下瞬間閃過的直覺警訊，不必等所有理由湊齊才調整",
  solarPlexus: "讓情緒波浪先走完高點與低谷，等心境清明後再拍板",
  root: "先卸下『非得現在立刻完成』的緊迫感，把步調拉回可控節奏",
};

type CompactGKRow = [number, string, string, string, string];

const RAW_GENE_KEYS_64: CompactGKRow[] = [
  [1, "乾", "熵減倦怠（Entropy）", "新鮮原創（Freshness）", "純粹之美（Beauty）"],
  [2, "坤", "迷失方向（Dislocation）", "順流定航（Orientation）", "萬物合一（Unity）"],
  [3, "屯", "混沌焦慮（Chaos）", "破格創新（Innovation）", "赤子純真（Innocence）"],
  [4, "蒙", "偏執苛求（Intolerance）", "系統理解（Understanding）", "寬恕釋懷（Forgiveness）"],
  [5, "需", "急躁失序（Impatience）", "耐心韻律（Patience）", "超越時間（Timelessness）"],
  [6, "訟", "衝突防禦（Conflict）", "優雅外交（Diplomacy）", "深層和平（Peace）"],
  [7, "師", "分裂控制（Division）", "公允引導（Guidance）", "德性典範（Virtue）"],
  [8, "比", "平庸從眾（Mediocrity）", "獨特風格（Style）", "非凡光華（Exquisiteness）"],
  [9, "小畜", "慣性停滯（Inertia）", "專注決心（Determination）", "無畏定力（Invincibility）"],
  [10, "履", "自我執著（Self-Obsession）", "自然本真（Naturalness）", "圓滿存在（Being）"],
  [11, "泰", "晦暗空想（Obscurity）", "遠大理想（Idealism）", "光明洞見（Light）"],
  [12, "否", "虛榮疏離（Vanity）", "敏銳辨識（Discrimination）", "純淨表達（Purity）"],
  [13, "同人", "隔閡不和（Discord）", "深度洞察（Discernment）", "萬物同理（Empathy）"],
  [14, "大有", "妥協將就（Compromise）", "核心勝任（Competence）", "豐盛恩賜（Bounteousness）"],
  [15, "謙", "沉悶單調（Dullness）", "磁場引力（Magnetism）", "繁花盛綻（Florescence）"],
  [16, "豫", "冷漠敷衍（Indifference）", "跨界多能（Versatility）", "大師精熟（Mastery）"],
  [17, "隨", "主觀執見（Opinion）", "遠見全局（Far-Sightedness）", "全知清明（Omniscience）"],
  [18, "蠱", "批判挑剔（Judgment）", "誠信修正（Integrity）", "臻於完美（Perfection）"],
  [19, "臨", "過度依附（Co-Dependence）", "細膩敏感（Sensitivity）", "無私奉獻（Sacrifice）"],
  [20, "觀", "膚淺分心（Superficiality）", "當下篤定（Self-Assurance）", "純粹臨在（Presence）"],
  [21, "噬嗑", "控制緊繃（Control）", "正當權威（Authority）", "無畏勇氣（Valour）"],
  [22, "賁", "失格情緒（Dishonour）", "溫潤優雅（Graciousness）", "天恩祝福（Grace）"],
  [23, "剝", "繁雜失焦（Complexity）", "化繁為簡（Simplicity）", "精純本質（Quintessence）"],
  [24, "復", "反覆成癮（Addiction）", "靈光發明（Invention）", "靜默悟道（Silence）"],
  [25, "無妄", "緊縮設限（Constriction）", "敞開接納（Acceptance）", "無條件大愛（Universal Love）"],
  [26, "大畜", "自大誇飾（Pride）", "巧妙說服（Artfulness）", "隱形大德（Invisibility）"],
  [27, "頤", "自私匱乏（Selfishness）", "利他滋養（Altruism）", "無我奉獻（Selflessness）"],
  [28, "大過", "無目標感（Purposelessness）", "全域視野（Totality）", "不朽精神（Immortality）"],
  [29, "坎", "半途而廢（Half-Heartedness）", "全心承諾（Commitment）", "虔誠奉行（Devotion）"],
  [30, "離", "渴望焦躁（Desire）", "輕盈熱情（Lightness）", "狂喜極樂（Rapture）"],
  [31, "咸", "傲慢發號（Arrogance）", "民主領袖（Leadership）", "謙卑引領（Humility）"],
  [32, "恆", "恐懼失敗（Failure）", "長線保存（Preservation）", "崇敬傳承（Veneration）"],
  [33, "遯", "遺忘逃避（Forgetting）", "正念沉澱（Mindfulness）", "智慧啟示（Revelation）"],
  [34, "大壯", "蠻力消耗（Force）", "沉穩實力（Strength）", "王者莊嚴（Majesty）"],
  [35, "晉", "饑渴求鮮（Hunger）", "冒險開拓（Adventure）", "無限可能（Boundlessness）"],
  [36, "明夷", "情緒風暴（Turbulence）", "人道同理（Humanity）", "慈悲昇華（Compassion）"],
  [37, "家人", "軟弱討好（Weakness）", "平等互信（Equality）", "溫柔力量（Tenderness）"],
  [38, "睽", "無謂掙扎（Struggle）", "堅毅貫徹（Perseverance）", "榮耀使命（Honour）"],
  [39, "蹇", "刻意挑釁（Provocation）", "動能激發（Dynamism）", "徹底解脫（Liberation）"],
  [40, "解", "過度透支（Exhaustion）", "堅定界線（Resolve）", "神聖意志（Divine Will）"],
  [41, "損", "沉溺幻想（Fantasy）", "精準預見（Anticipation）", "源頭流溢（Emanation）"],
  [42, "益", "執著期待（Expectation）", "從容抽離（Detachment）", "圓滿慶典（Celebration）"],
  [43, "夬", "固步不聽（Deafness）", "破框洞見（Insight）", "頓悟顯現（Epiphany）"],
  [44, "姤", "干預多疑（Interference）", "高效團隊（Teamwork）", "天作共鳴（Synarchy）"],
  [45, "萃", "霸道主導（Dominance）", "資源綜效（Synergy）", "眾生共融（Communion）"],
  [46, "升", "過度嚴肅（Seriousness）", "身心喜悅（Delight）", "極致綻放（Ecstasy）"],
  [47, "困", "思緒壓迫（Oppression）", "思維煉金（Transmutation）", "脫胎換骨（Transfiguration）"],
  [48, "井", "自覺不足（Inadequacy）", "足智多謀（Resourcefulness）", "深淵智慧（Wisdom）"],
  [49, "革", "衝動反叛（Reaction）", "結構革新（Revolution）", "浴火重生（Rebirth）"],
  [50, "鼎", "價值失衡（Corruption）", "和諧均衡（Equilibrium）", "宇宙秩序（Harmony）"],
  [51, "震", "躁動驚擾（Agitation）", "破冰啟動（Initiative）", "雷霆覺醒（Awakening）"],
  [52, "艮", "壓力緊繃（Stress）", "克制沉穩（Restraint）", "如山靜止（Stillness）"],
  [53, "漸", "青澀躁進（Immaturity）", "穩健擴張（Expansion）", "圓滿豐盈（Superabundance）"],
  [54, "歸妹", "貪婪攀爬（Greed）", "高遠志向（Aspiration）", "超越飛升（Ascension）"],
  [55, "豐", "受害心態（Victimisation）", "心靈自由（Freedom）", "無礙自在（Freedom/Awakening）"],
  [56, "旅", "分心漫遊（Distraction）", "豐厚滋養（Enrichment）", "神醉靈感（Intoxication）"],
  [57, "巽", "焦慮不安（Unease）", "直覺清明（Intuition）", "透徹明晰（Clarity）"],
  [58, "兌", "不滿抱怨（Dissatisfaction）", "生機活力（Vitality）", "法喜無憂（Bliss）"],
  [59, "渙", "虛偽偽裝（Dishonesty）", "真誠親密（Intimacy）", "清澈透明（Transparency）"],
  [60, "節", "受限僵化（Limitation）", "務實革新（Realism）", "公義法則（Justice）"],
  [61, "中孚", "鑽牛角尖（Psychosis）", "高維靈感（Inspiration）", "神聖真理（Sanctity）"],
  [62, "小過", "執著細節（Intellect）", "精準表述（Precision）", "無瑕精微（Impeccability）"],
  [63, "既濟", "過度懷疑（Doubt）", "深度探究（Inquiry）", "洞見真相（Truth）"],
  [64, "未濟", "混亂迷霧（Confusion）", "宏大想像（Imagination）", "光明啟迪（Illumination）"],
];

function buildUpgradePractice(
  gate: number,
  hexagramZh: string,
  shadowZh: string,
  giftZh: string,
  siddhiZh: string
): string {
  const s = shadowZh.split("（")[0];
  const g = giftZh.split("（")[0];
  const d = siddhiZh.split("（")[0];
  const meta = HD_GATES_DB[gate];
  const anchor = meta ? CENTER_PRACTICE_ANCHOR[meta.center] : "先穩住呼吸與身體重心";
  const theme = meta?.theme || `${hexagramZh}卦課題`;

  switch (gate % 6) {
    case 0:
      return `當「${s}」浮現時，${anchor}；把這股張力轉成「${g}」，便能讓${theme}走向「${d}」的安定高度。`;
    case 1:
      return `留意「${s}」往往是能量卡頓的訊號：試著${anchor}，讓內在切回「${g}」頻道，久而久之自會顯化「${d}」。`;
    case 2:
      return `面對${theme}若滑入「${s}」，先別急著用力修正；透過${anchor}，同一股動能會自然轉化為「${g}」，進而觸及「${d}」。`;
    case 3:
      return `這把基因天鑰的核心轉折在從「${s}」鬆手：每當察覺緊繃就${anchor}，你會明顯感受到「${g}」浮上來，逐步靠近「${d}」。`;
    case 4:
      return `「${s}」其實藏著「${g}」的原始燃料——日常只要練習${anchor}，就能把${theme}淬鍊出「${d}」的清明質感。`;
    default:
      return `遇到「${s}」反覆拉扯時，最實用的切入點是${anchor}；當你穩住「${g}」的步調，「${d}」便會在生活細節裡自然展開。`;
  }
}

export const GENE_KEYS_64_DB: Record<number, GeneKey64Entry> = Object.fromEntries(
  RAW_GENE_KEYS_64.map(([gate, hexagramZh, shadowZh, giftZh, siddhiZh]) => [
    gate,
    {
      gate,
      hexagramZh,
      shadowZh,
      giftZh,
      siddhiZh,
      upgradePractice: buildUpgradePractice(gate, hexagramZh, shadowZh, giftZh, siddhiZh),
    },
  ]),
);

export function lookupGeneKey(gateNumber: number): GeneKey64Entry | null {
  return GENE_KEYS_64_DB[Math.round(gateNumber)] || null;
}

export interface CrossGeneKeyReading {
  sphereLabel: string;
  sphereMeaning: string;
  lineTitle: string;
  tailoredGuidance: string;
  classicalNote: string;
}

const ACTIVATION_SPHERES = [
  {
    sphereLabel: "人生志業（Life's Work）",
    sphereMeaning: "對外展現才華與被世界看見的核心舞台",
  },
  {
    sphereLabel: "演化功課（Evolution）",
    sphereMeaning: "透過反覆磨練讓你站穩腳跟的成長主軸",
  },
  {
    sphereLabel: "內在光輝（Radiance）",
    sphereMeaning: "滋養身心活力與個人磁場的潛意識光能",
  },
  {
    sphereLabel: "深層使命（Purpose）",
    sphereMeaning: "撐起整個人生底盤的身體穩態與深層安頓",
  },
];

/**
 * Generates a non-repetitive, sphere- & line-aware reading for the 4 Incarnation Cross Gene Keys.
 */
export function composeCrossGeneKeyReading(
  sphereIdx: number,
  gateNumber: number,
  lineNumber: number
): CrossGeneKeyReading | null {
  const gk = lookupGeneKey(gateNumber);
  if (!gk) return null;
  const sphere = ACTIVATION_SPHERES[sphereIdx % 4];
  const lineMeta = HD_LINE_ARCHETYPES[lineNumber] || HD_LINE_ARCHETYPES[1];
  const hex = getHexagramByKingWen(gateNumber);
  const gateMeta = HD_GATES_DB[gateNumber];
  const s = gk.shadowZh.split("（")[0];
  const g = gk.giftZh.split("（")[0];
  const d = gk.siddhiZh.split("（")[0];
  const anchor = gateMeta ? CENTER_PRACTICE_ANCHOR[gateMeta.center] : "先穩住自身節奏";

  let tailoredGuidance = "";
  switch (sphereIdx % 4) {
    case 0:
      tailoredGuidance = `作為你的【人生志業】主軸，外界最先看見的是第 ${gateNumber} 閘門「${g}」的表現力；搭配${lineMeta.titleZh.split("（")[0]}，${lineMeta.keynote}。若在舞台上滑入「${s}」，只要${anchor}，就能重新對齊「${d}」。`;
      break;
    case 1:
      tailoredGuidance = `這顆閘門扮演你的【演化功課】，考驗你在日常遇到「${s}」時能否不慌不亂；順著${lineMeta.titleZh.split("（")[0]}的特質去${anchor}，就能把反覆出現的卡點煉成穩健的「${g}」。`;
      break;
    case 2:
      tailoredGuidance = `落在潛意識的【內在光輝】位，當你活在「${g}」狀態時，身心活力與氣場最具感染力；留意身體比頭腦更早察覺「${s}」，適時${anchor}，自然會透出「${d}」的從容光澤。`;
      break;
    default:
      tailoredGuidance = `位於最深層的【深層使命】底盤，它透過${lineMeta.titleZh.split("（")[0]}默默支撐你的人生重心；日常不必刻意追逐「${d}」，只要在細微處避開「${s}」、持續練習${anchor}，「${g}」便會成為你最踏實的靠山。`;
      break;
  }

  const classicalNote = `《周易・${hex.name}》大象：「${hex.xiangZhuan}」（${lineMeta.zhouyiPosition}）×《Gene Keys》活化序列（Activation Sequence）`;

  return {
    sphereLabel: sphere.sphereLabel,
    sphereMeaning: sphere.sphereMeaning,
    lineTitle: lineMeta.titleZh,
    tailoredGuidance,
    classicalNote,
  };
}
