import {
  EIGHT_TRIGRAMS_DB,
  formatZhouyiLineTitle,
  getHexagramByBinary,
  getHexagramByKingWen,
  type BaguaElement,
  type BaguaKey,
  type HexagramClassicEntry,
} from "../data/iching64Hexagrams";
import { ZHOUYI_DAXIANG_64_DB } from "../data/ichingClassicsCanonDB";
import {
  getHexagramExtendedCanon,
  type HexagramExtendedCanon,
} from "../data/iching64ExtendedCanonDB";
import { composeIchingStructureProse } from "./classicalProseComposer";

/**
 * MingLi Studio · 《周易》象數結構 × 京房八宮世應 × 三錢模擬起卦引擎（v4.6）
 *
 * Classical Lineage & GitHub Open-Source Cross-Reference:
 * - 漢・京房《京氏易傳》八宮世應推演法（本宮・一世～五世・遊魂・歸魂）
 * - 先秦《周易・十翼》當位・得中・中正・正應六爻結構學
 * - 宋・朱熹《易學啟蒙》六爻變占規則表
 * - Cross-referenced with: `muyen/decoding-iching`, `yaomancy/liuyao-engine`,
 *   `bnchiang96/iChing-JS`, `Crazycreate/liuyao`, `ChenyuHeee/tao`
 */

export type JingFangRankName =
  | "本宮純卦"
  | "一世卦"
  | "二世卦"
  | "三世卦"
  | "四世卦"
  | "五世卦"
  | "遊魂卦"
  | "歸魂卦";

export interface JingFangPalaceMeta {
  palace: BaguaKey;
  palaceElement: BaguaElement;
  rankIndex: number; // 0..7
  rankName: JingFangRankName;
  shiLine: number; // 1..6 (世爻)
  yingLine: number; // 1..6 (應爻)
  rankPlainTip: string;
}

const RANK_SPECS: Array<{
  name: JingFangRankName;
  flipIndices: number[];
  shi: number;
  ying: number;
  tip: string;
}> = [
  { name: "本宮純卦", flipIndices: [], shi: 6, ying: 3, tip: "八純卦（上下同卦），本宮氣勢最純、主體立場鮮明。" },
  { name: "一世卦", flipIndices: [0], shi: 1, ying: 4, tip: "初爻始變，代表念頭剛起、事情正處萌芽試水溫階段。" },
  { name: "二世卦", flipIndices: [0, 1], shi: 2, ying: 5, tip: "內卦居中變化，核心重心在內部團隊、心態與基礎建構。" },
  { name: "三世卦", flipIndices: [0, 1, 2], shi: 3, ying: 6, tip: "下卦全變、內外交替，正處關鍵轉折與跨界突破口。" },
  { name: "四世卦", flipIndices: [0, 1, 2, 3], shi: 4, ying: 1, tip: "變入外卦，影響力開始向外擴張，須兼顧外部環境與高層互動。" },
  { name: "五世卦", flipIndices: [0, 1, 2, 3, 4], shi: 5, ying: 2, tip: "世居君位、格局大展，但也逼近週期高點須留退路。" },
  { name: "遊魂卦", flipIndices: [0, 1, 2, 4], shi: 4, ying: 1, tip: "京房「遊魂」之象：心神或局勢較浮動、易有出差變動或跨界摸索，宜先定錨。" },
  { name: "歸魂卦", flipIndices: [4], shi: 3, ying: 6, tip: "京房「歸魂」之象：繞行一圈後回歸本質與老本行，利收斂聚焦、落葉歸根。" },
];

// Precompute exact deterministic map for all 64 binaries (8 palaces × 8 ranks = 64 unique)
const JINGFANG_BY_BINARY: Record<string, JingFangPalaceMeta> = {};

for (const trigram of EIGHT_TRIGRAMS_DB) {
  const pureBin = `${trigram.binary}${trigram.binary}`; // 6-bit bottom-to-top
  RANK_SPECS.forEach((spec, rankIndex) => {
    const bits = pureBin.split("");
    for (const idx of spec.flipIndices) {
      bits[idx] = bits[idx] === "1" ? "0" : "1";
    }
    const bin = bits.join("");
    JINGFANG_BY_BINARY[bin] = {
      palace: trigram.key,
      palaceElement: trigram.element,
      rankIndex,
      rankName: spec.name,
      shiLine: spec.shi,
      yingLine: spec.ying,
      rankPlainTip: spec.tip,
    };
  });
}

export function computeJingFangPalaceMeta(binary: string): JingFangPalaceMeta {
  return (
    JINGFANG_BY_BINARY[binary] ?? {
      palace: "乾",
      palaceElement: "金",
      rankIndex: 0,
      rankName: "本宮純卦",
      shiLine: 6,
      yingLine: 3,
      rankPlainTip: RANK_SPECS[0].tip,
    }
  );
}

export interface LineStructuralAnalysis {
  line: number; // 1..6
  idx: number; // 0..5
  bit: "1" | "0";
  zhouyiTitle: string; // e.g. 初九, 六二, 九五, 上六
  positionStage: string; // e.g. 萌芽潛伏・基層試探
  isDangWei: boolean; // 當位 (陽居奇1/3/5, 陰居偶2/4/6)
  isDeZhong: boolean; // 得中 (二爻/五爻)
  isZhongZheng: boolean; // 中正 (六二 / 九五)
  hasZhengYing: boolean; // 與對應爻陰陽相應 (1↔4, 2↔5, 3↔6)
  correspondsToLine: number; // 4,5,6,1,2,3
  isShi: boolean; // 世爻（主方）
  isYing: boolean; // 應爻（對方/環境）
  plainLineGuide: string;
}

const LINE_POSITION_STAGES = [
  "初爻・萌芽潛伏（起步與打底）",
  "二爻・內卦中樞（核心執行與實務）",
  "三爻・內外轉折（多凶多譽・風險邊界）",
  "四爻・近君輔佐（多懼審勢・對外協調）",
  "五爻・尊位主導（全局中樞・高層決策）",
  "上爻・物極必反（收官昇華・功成身退）",
] as const;

export interface HexagramStructuralReport {
  hexagram: HexagramClassicEntry;
  extended: HexagramExtendedCanon;
  leadershipLesson: string;
  jingFang: JingFangPalaceMeta;
  yangCount: number;
  yinCount: number;
  dangWeiCount: number; // 0..6
  zhengYingPairCount: number; // 0..3
  kingWenPairType: "綜卦對（上下倒置）" | "錯卦對（陰陽全反）";
  kingWenPartner: HexagramClassicEntry;
  lines: LineStructuralAnalysis[]; // index 0 = 初爻 .. index 5 = 上爻
}

export function analyzeHexagramStructure(kingWenOrBinary: number | string): HexagramStructuralReport {
  const hexagram =
    typeof kingWenOrBinary === "number"
      ? getHexagramByKingWen(kingWenOrBinary)
      : getHexagramByBinary(kingWenOrBinary);

  const b = hexagram.binary;
  const jingFang = computeJingFangPalaceMeta(b);
  const daxiang = ZHOUYI_DAXIANG_64_DB[hexagram.kingWen];
  const extended = getHexagramExtendedCanon(hexagram.kingWen);
  const posActions = [
    "處於起步潛伏期，重在打底試探",
    "坐鎮內卦中樞，主導實務與核心交付",
    "立於內外交界點，須嚴守風險邊界",
    "近鄰決策核心，考驗協調與進退分寸",
    "居全卦尊位，宜統籌全局並定下節奏",
    "走到週期尾聲，須防物極必反並優雅收官",
  ];

  let yangCount = 0;
  let dangWeiCount = 0;

  const lines: LineStructuralAnalysis[] = [0, 1, 2, 3, 4, 5].map((idx) => {
    const line = idx + 1;
    const bit = (b[idx] === "1" ? "1" : "0") as "1" | "0";
    if (bit === "1") yangCount++;

    const isOddPos = line % 2 === 1;
    const isDangWei = (bit === "1" && isOddPos) || (bit === "0" && !isOddPos);
    if (isDangWei) dangWeiCount++;

    const isDeZhong = line === 2 || line === 5;
    const isZhongZheng = isDeZhong && isDangWei;
    const partnerIdx = idx < 3 ? idx + 3 : idx - 3;
    const correspondsToLine = partnerIdx + 1;
    const hasZhengYing = b[idx] !== b[partnerIdx];
    const isShi = jingFang.shiLine === line;
    const isYing = jingFang.yingLine === line;
    const zhouyiTitle = formatZhouyiLineTitle(idx, bit);

    // Build grounded structural vernacular explanation
    const traits: string[] = [];
    if (isZhongZheng) traits.push("得中且當位（中正吉位）");
    else if (isDeZhong) traits.push("居卦之中（得中守衡）");
    else if (isDangWei) traits.push("陰陽當位（名正言順）");
    else traits.push("陰陽失位（須防錯位用力）");

    traits.push(
      hasZhengYing
        ? `與第 ${correspondsToLine} 爻陰陽正應（上下呼應、易獲外援）`
        : `與第 ${correspondsToLine} 爻同性無應（須靠自身定力推進）`
    );

    if (isShi) traits.push("京房「世爻」落此（代表當事人自身核心立場）");
    if (isYing) traits.push("京房「應爻」落此（代表合作方或外部大環境）");

    const plainLineGuide = `在【${hexagram.shortName}・${extended.archetypeTag}】格局中，${zhouyiTitle}${posActions[idx]}；${traits.join("，")}。`;

    return {
      line,
      idx,
      bit,
      zhouyiTitle,
      positionStage: LINE_POSITION_STAGES[idx],
      isDangWei,
      isDeZhong,
      isZhongZheng,
      hasZhengYing,
      correspondsToLine,
      isShi,
      isYing,
      plainLineGuide,
    };
  });

  const zhengYingPairCount = [0, 1, 2].filter((i) => b[i] !== b[i + 3]).length;
  const partnerKingWen = hexagram.kingWen % 2 === 1 ? hexagram.kingWen + 1 : hexagram.kingWen - 1;
  const kingWenPartner = getHexagramByKingWen(partnerKingWen);
  const invertedBin = b.split("").reverse().join("");
  const kingWenPairType =
    kingWenPartner.binary === invertedBin
      ? "綜卦對（上下倒置）"
      : "錯卦對（陰陽全反）";

  return {
    hexagram,
    extended,
    leadershipLesson: composeIchingStructureProse({
      seed: `${hexagram.kingWen}|${hexagram.binary}|${jingFang.palace}|${jingFang.rankName}`,
      hexName: hexagram.name,
      palaceName: `${jingFang.palace}宮`,
      rankTitle: jingFang.rankName,
      decisionAdvice: daxiang?.leadershipLesson || hexagram.decisionAdvice,
    }),
    jingFang,
    yangCount,
    yinCount: 6 - yangCount,
    dangWeiCount,
    zhengYingPairCount,
    kingWenPairType,
    kingWenPartner,
    lines,
  };
}

export interface CoinTossLineResult {
  coins: [number, number, number]; // 3 = 背(陽), 2 = 字(陰)
  sum: 6 | 7 | 8 | 9;
  bit: "1" | "0";
  isMoving: boolean;
  label: "老陰（變 ×）" | "少陽（靜）" | "少陰（靜）" | "老陽（變 ○）";
}

/** Authentic 3-coin toss: each coin is 3 (背/陽) or 2 (字/陰); sum ∈ {6,7,8,9} */
export function tossThreeCoinsLine(): CoinTossLineResult {
  const roll = (): 2 | 3 => (Math.random() < 0.5 ? 2 : 3);
  const coins: [number, number, number] = [roll(), roll(), roll()];
  const sum = (coins[0] + coins[1] + coins[2]) as 6 | 7 | 8 | 9;
  if (sum === 9) return { coins, sum, bit: "1", isMoving: true, label: "老陽（變 ○）" };
  if (sum === 6) return { coins, sum, bit: "0", isMoving: true, label: "老陰（變 ×）" };
  if (sum === 7) return { coins, sum, bit: "1", isMoving: false, label: "少陽（靜）" };
  return { coins, sum, bit: "0", isMoving: false, label: "少陰（靜）" };
}

export function tossFullSixLines(): CoinTossLineResult[] {
  return [0, 1, 2, 3, 4, 5].map(() => tossThreeCoinsLine());
}

/** Zhu Xi (宋・朱熹《易學啟蒙》) 0..6 moving-line reference table for educational modal */
export const ZHUXI_MOVING_RULES_TABLE: Array<{
  count: string;
  title: string;
  primaryFocus: string;
  plainNote: string;
}> = [
  { count: "0 爻變", title: "靜卦", primaryFocus: "本卦卦辭", plainNote: "局勢相對穩定，直接看本卦的整體卦辭、彖傳與大象傳即可。" },
  { count: "1 爻變", title: "單爻動", primaryFocus: "本卦該變爻爻辭", plainNote: "最經典的單點突破局！聚焦該變爻位階，並看之卦作為後續趨勢。" },
  { count: "2 爻變", title: "雙爻動", primaryFocus: "本卦兩變爻（以上爻為主）", plainNote: "兩股力量同時發動，合參兩條變爻，但以位置較高的變爻為主導。" },
  { count: "3 爻變", title: "三爻動", primaryFocus: "本卦卦辭（貞）＋ 之卦卦辭（悔）", plainNote: "半數皆變、正處大轉折點：本卦代表現狀起點，之卦代表最終去向。" },
  { count: "4 爻變", title: "四爻動", primaryFocus: "之卦兩靜爻（以下爻為主）", plainNote: "變動過半，改看之卦中『唯二不變的靜爻』，並以下位靜爻作定錨。" },
  { count: "5 爻變", title: "五爻動", primaryFocus: "之卦唯一靜爻", plainNote: "大勢幾乎全面翻轉，專注之卦中唯一沒動的那條靜爻作為核心關鍵。" },
  { count: "6 爻全變", title: "全卦皆動", primaryFocus: "乾用九・坤用六／餘卦看之卦卦辭", plainNote: "乾卦看「用九」、坤卦看「用六」；其餘 62 卦直接以之卦（即錯卦）卦辭為斷。" },
];
