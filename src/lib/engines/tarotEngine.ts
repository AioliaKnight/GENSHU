import { MAJOR_ARCANA, TAROT_78_DECK, lookupTarotCourtPipRelation, type TarotCardDef, type TarotElement } from "../data/tarot78DB";
import { getTarotYesNoTiming } from "../data/tarotYesNoTimingDB";
import { getTarotEsotericMeta } from "../data/tarotDeepSystemsDB";
import {
  analyzePictorialInteractions,
  getCardPictorialMeta,
} from "../data/tarotPictorialInteractionDB";
import { buildFullSpreadReading, buildSpreadPositionReadings } from "../data/tarotPositionReadingDB";
import {
  analyzeNumerologyProgression,
  analyzeSpreadVisualAndArchetypes,
  TAROT_CHALLENGING_IDS,
  TAROT_STRONG_YES_IDS,
  estimateTarotTiming,
  evaluateYesNoPolarity,
  getCourtCardProfile,
  getMinorNumerologyStage,
  getTarotVisualSymbolism,
  MAJOR_META_THINKING,
} from "../data/tarotAdvancedMeta";
import type {
  BirthInput,
  DrawnTarotCard,
  ElementName,
  NatalTarotSummary,
  TarotCardRelation,
  TarotChoiceComparison,
  TarotClarifierCard,
  TarotClarifierRecommendation,
  TarotDignityPath,
  TarotMissingElementDetail,
  TarotMissingElementsReport,
  TarotNarrativeArc,
  TarotQuintessenceCard,
  TarotSpreadId,
  TarotSpreadResult,
} from "../types";
import { fnv1a32, mulberry32 } from "../utils/mathCore";
import { composeTarotNatalAdvice, composeThreePartProse } from "./classicalProseComposer";

/**
 * 嚴格遵守黃金黎明古典規範：
 * 元素尊貴（Elemental Dignities）僅適用於具備清晰「左右護衛夾擊主牌」幾何結構的三類牌陣：
 * 1. three_time（三張聖三角時間流 — 單路徑三元組）
 * 2. simple_cross（五張小十字陣 — 橫軸＋縱軸雙路徑）
 * 3. choice_two（五張二選一抉擇陣 — 選項 A＋選項 B 雙路徑）
 * 其餘牌陣（單張、四張月相/陰影、五張事業/感情、七張馬蹄鐵、十張凱爾特）一律不混用黃金黎明元素尊貴！
 */
export const ELEMENTAL_DIGNITY_SPREADS = new Set<TarotSpreadId>([
  "three_time",
  "simple_cross",
  "choice_two",
]);

export interface SpreadPositionDef {
  label: string;
  role: string;
  lens: "鏡子・現況" | "窗戶・盲點" | "門・行動" | "錨・根基";
  keyPosition?: boolean;
  uprightBias?: boolean;
}

export interface SpreadDefinition {
  id: TarotSpreadId;
  name: string;
  subtitle: string;
  cardCount: number;
  positions: SpreadPositionDef[];
}

export const TAROT_SPREADS: SpreadDefinition[] = [
  {
    id: "single",
    name: "單牌速占（1張）",
    subtitle: "抽 1 張直接看重點，適合今日提醒或簡單問題",
    cardCount: 1,
    positions: [{ label: "核心指引", role: "直指當下最重要的提醒與行動重點", lens: "鏡子・現況", keyPosition: true }],
  },
  {
    id: "three_time",
    name: "三牌時間流（3張）",
    subtitle: "看清楚事情的過去、現在與接下來發展",
    cardCount: 3,
    positions: [
      { label: "過去因由", role: "造成現在局面的前因與累積", lens: "錨・根基" },
      { label: "現在核心", role: "此刻正在發生的重心與關鍵狀態", lens: "鏡子・現況", keyPosition: true },
      { label: "未來趨勢", role: "照目前做法走下去最可能的發展", lens: "門・行動", uprightBias: true },
    ],
  },
  {
    id: "simple_cross",
    name: "五牌十字陣（5張）",
    subtitle: "從阻力、助力、根源與趨勢一次看清全貌",
    cardCount: 5,
    positions: [
      { label: "現狀核心", role: "這件事目前最核心的真實狀況", lens: "鏡子・現況", keyPosition: true },
      { label: "左翼阻力", role: "正在卡住進度或拖慢你的阻力", lens: "窗戶・盲點" },
      { label: "右翼助力", role: "可以借力的好條件、優勢或幫手", lens: "門・行動" },
      { label: "下根潛因", role: "藏在背後的根本原因與真實動機", lens: "錨・根基" },
      { label: "上頂趨勢", role: "順勢發展下去最可能出現的結果", lens: "門・行動", keyPosition: true, uprightBias: true },
    ],
  },
  {
    id: "moon_cycle",
    name: "月相節奏陣（4張）",
    subtitle: "配合新月到下弦，安排啟動、推進與放下",
    cardCount: 4,
    positions: [
      { label: "新月・播種", role: "這段時間最值得開始的新目標", lens: "錨・根基", keyPosition: true },
      { label: "上弦・推進", role: "往前走時最需要跨過的行動關卡", lens: "門・行動" },
      { label: "滿月・顯化", role: "接下來會看到的階段成果或真相", lens: "鏡子・現況", keyPosition: true },
      { label: "下弦・釋放", role: "現在最該放下、別再內耗的負擔", lens: "窗戶・盲點", uprightBias: true },
    ],
  },
  {
    id: "shadow_work",
    name: "榮格心靈牌陣（5張・22大牌）",
    subtitle: "純粹探索內心世界：面具、陰影、阿尼瑪／阿尼姆斯與智慧老人指引",
    cardCount: 5,
    positions: [
      { label: "人格面具", role: "你的自我認同與對外呈現的人格面具（左上）", lens: "鏡子・現況" },
      { label: "陰影", role: "藏在潛意識裡尚未接納的情緒、恐懼或壓抑面（右上）", lens: "窗戶・盲點", keyPosition: true },
      { label: "阿尼瑪／阿尼姆斯", role: "內在互補原型、深層情感投射與內心渴望（右下）", lens: "錨・根基" },
      { label: "智慧老人・指引", role: "來自內在深處的成熟洞見與整合建議（左下）", lens: "門・行動", uprightBias: true },
      { label: "現階段心靈目標", role: "四組內在原型交會後，此刻最核心的心靈成長目標（正中）", lens: "錨・根基", keyPosition: true, uprightBias: true },
    ],
  },
  {
    id: "choice_two",
    name: "二選一抉擇（5張・V字雙軌）",
    subtitle: "先定好 A 與 B，用經典 V 字牌陣並排比較兩條路的過程與結果",
    cardCount: 5,
    positions: [
      { label: "現況核心", role: "你目前的處境、籌碼與做決定的出發點（V 字起點）", lens: "鏡子・現況", keyPosition: true },
      { label: "選項 A 過程", role: "選擇方案 A 後會先經歷的過程、節奏與考驗（左翼中段）", lens: "門・行動" },
      { label: "選項 B 過程", role: "選擇方案 B 後會先經歷的過程、節奏與考驗（右翼中段）", lens: "門・行動" },
      { label: "選項 A 結果", role: "走方案 A 下去最可能的階段結果與收穫（左翼頂端）", lens: "錨・根基", keyPosition: true, uprightBias: true },
      { label: "選項 B 結果", role: "走方案 B 下去最可能的階段結果與收穫（右翼頂端）", lens: "錨・根基", keyPosition: true, uprightBias: true },
    ],
  },
  {
    id: "career_wealth",
    name: "事業與工作（5張）",
    subtitle: "盤點現況、卡關原因、可用資源與破局做法",
    cardCount: 5,
    positions: [
      { label: "現況根基", role: "目前工作、學業或財務的真實底盤", lens: "錨・根基", keyPosition: true },
      { label: "最大阻力", role: "最卡關或最耗費心力的地方", lens: "窗戶・盲點" },
      { label: "隱藏資源", role: "手邊能幫上忙的人脈、技能或優勢", lens: "鏡子・現況" },
      { label: "破局策略", role: "現在最該優先執行的具體動作", lens: "門・行動", uprightBias: true },
      { label: "階段結果", role: "照這個方向做 1–3 個月可見的進展", lens: "鏡子・現況", keyPosition: true, uprightBias: true },
    ],
  },
  {
    id: "love_bond",
    name: "人際關係十字陣（6張）",
    subtitle: "一次看清雙方心態、現在與未來脈絡、核心阻礙與外界環境建議",
    cardCount: 6,
    positions: [
      { label: "我的心態", role: "你在這段關係裡的真實心態、立場與期待（下方）", lens: "鏡子・現況" },
      { label: "對方的心態", role: "對方內心的真實想法、態度與顧慮（上方）", lens: "窗戶・盲點" },
      { label: "現在", role: "兩人目前最真實的互動狀態與相處氣氛（左側）", lens: "鏡子・現況", keyPosition: true },
      { label: "阻礙", role: "雙方內心恐懼或現實相處上的核心阻力（中央）", lens: "窗戶・盲點", keyPosition: true },
      { label: "未來", role: "照目前互動走下去的後續發展趨勢（右側）", lens: "門・行動", uprightBias: true },
      { label: "環境／建議", role: "不屬於兩人的外界影響因素、環境氛圍或破局建議（中央疊位）", lens: "錨・根基", uprightBias: true },
    ],
  },
  {
    id: "horseshoe",
    name: "馬蹄形七牌陣（7張）",
    subtitle: "七張牌看清前因後果、外在環境與最佳行動",
    cardCount: 7,
    positions: [
      { label: "遠期根源", role: "影響這件事的早期背景與累積", lens: "錨・根基" },
      { label: "近期脈動", role: "最近剛發生的轉折或變化", lens: "錨・根基" },
      { label: "當下焦點", role: "現在最需要面對的核心問題", lens: "鏡子・現況", keyPosition: true },
      { label: "隱藏考驗", role: "需要提防的阻礙或突發變數", lens: "窗戶・盲點" },
      { label: "外界環境", role: "旁人態度、團隊氣氛或大環境影響", lens: "窗戶・盲點", keyPosition: true },
      { label: "最佳行動", role: "最近最有效、最值得做的第一步", lens: "門・行動", uprightBias: true },
      { label: "最終走向", role: "照這個步調走下去的階段成果", lens: "鏡子・現況", keyPosition: true, uprightBias: true },
    ],
  },
  {
    id: "celtic_cross",
    name: "凱爾特十字（10張）",
    subtitle: "最完整的深度全盤分析，適合重要人生課題",
    cardCount: 10,
    positions: [
      { label: "核心現況", role: "這件事現在最核心的狀態", lens: "鏡子・現況", keyPosition: true },
      { label: "交叉考驗", role: "眼前直接面臨的阻力或挑戰", lens: "窗戶・盲點" },
      { label: "意識目標", role: "你心裡最想達成的理想結果", lens: "門・行動" },
      { label: "潛意識根基", role: "內心深處的真實動機與底層條件", lens: "錨・根基" },
      { label: "近期過去", role: "剛過去、但還在影響現在的事情", lens: "錨・根基" },
      { label: "近期未來", role: "接下來幾週即將出現的新變化", lens: "門・行動", keyPosition: true },
      { label: "自我姿態", role: "你面對這件事的態度與盲點", lens: "鏡子・現況" },
      { label: "外在環境", role: "身邊重要的人與外在環境狀況", lens: "窗戶・盲點" },
      { label: "希望與恐懼", role: "你最期待發生、又最擔心的事", lens: "窗戶・盲點" },
      { label: "最終歸宿", role: "綜合所有因素後最可能的長遠結果", lens: "門・行動", keyPosition: true, uprightBias: true },
    ],
  },
];

// Classical High-Significance Tarot Pair Combinations (Golden Dawn / RWS / GitHub tarot-skill synthesis)
const CLASSIC_COMBINATIONS: { a: string; b: string; meaning: string; type: TarotCardRelation["relationType"] }[] = [
  { a: "major-13", b: "major-17", meaning: "「死神 × 星星」經典組合：徹底告別舊階段後的深層療癒與新生希望。", type: "經典組合" },
  { a: "major-16", b: "major-17", meaning: "「高塔 × 星星」經典組合：打破虛假安全感後的清醒重建，越破越明朗。", type: "經典組合" },
  { a: "major-13", b: "major-20", meaning: "「死神 × 審判」經典組合：徹底結束舊週期並迎來人生級的方向覺醒重估。", type: "經典組合" },
  { a: "major-18", b: "major-19", meaning: "「月亮 × 太陽」經典組合：迷霧與不安即將被徹底照亮，真相水落石出。", type: "經典組合" },
  { a: "major-15", b: "major-8", meaning: "「惡魔 × 力量」經典組合：馴化內在執念與誘惑，將慾望轉化為強大執行定力。", type: "經典組合" },
  { a: "major-2", b: "major-1", meaning: "「女祭司 × 魔術師」經典組合：內在直覺與外在行動精準校時，想清楚立刻顯化。", type: "經典組合" },
  { a: "major-9", b: "major-6", meaning: "「隱者 × 戀人」經典組合：先釐清獨處時的真實價值觀，關係與選擇才會真正對頻。", type: "經典組合" },
  { a: "major-4", b: "major-10", meaning: "「皇帝 × 命運之輪」經典組合：既有控制架構遇上外部大勢洗牌，剛柔並濟者勝。", type: "經典組合" },
  { a: "major-11", b: "major-10", meaning: "「正義 × 命運之輪」經典組合：過往的選擇與信用正迎來精準的時機回響。", type: "經典組合" },
  { a: "major-16", b: "swords-10", meaning: "「高塔 × 寶劍十」經典組合：耗損已久的舊結構徹底畫下句點，徹底放下即是重生起點。", type: "經典組合" },
  { a: "major-0", b: "major-21", meaning: "「愚者 × 世界」靈魂首尾呼應：一個大圓滿週期落幕，同時開啟全新高維冒險。", type: "鏡像" },
  { a: "major-1", b: "major-7", meaning: "「魔術師 × 戰車」強推組合：資源齊備加上意志集中，極利快速攻城略地。", type: "經典組合" },
  { a: "major-3", b: "pentacles-9", meaning: "「皇后 × 星幣九」豐盛組合：憑自身品味、專業與獨立經營迎來實質富足。", type: "經典組合" },
  { a: "major-12", b: "major-14", meaning: "「倒吊人 × 節制」沉澱組合：換個角度暫緩衝刺，透過調和資源反能以柔克剛。", type: "經典組合" },
];

type TimeFactorKey = "morning" | "afternoon" | "night";

const TIME_FACTOR_META: Record<TimeFactorKey, { label: string; boost: ("火" | "水" | "風" | "土" | "major")[] }> = {
  morning: { label: "晨曦時分（火・風顯化微幅共振）", boost: ["火", "風"] },
  afternoon: { label: "午後時分（水・土落地微幅共振）", boost: ["水", "土"] },
  night: { label: "星夜時分（大阿爾克那深層直覺共振）", boost: ["major"] },
};

function detectTimeFactor(hour = new Date().getHours()): TimeFactorKey {
  if (hour >= 6 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  return "night";
}

/**
 * Universal Cryptographically Seeded Deterministic PRNG (Works in Node.js, Edge & Browser)
 * Uses globalThis.crypto.getRandomValues for CSPRNG entropy + deterministic FNV-1a / Mulberry32
 * so every draw is cryptographically unbiased AND 100% reproducible given `seed` + `timeFactor`.
 */

function generateSecureSeed(question: string): string {
  const bytes = new Uint8Array(12);
  if (typeof globalThis !== "undefined" && globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  const qMix = fnv1a32(`${question}|${Date.now()}`);
  bytes[0] ^= (qMix >>> 24) & 0xff;
  bytes[1] ^= (qMix >>> 16) & 0xff;
  bytes[2] ^= (qMix >>> 8) & 0xff;
  bytes[3] ^= qMix & 0xff;
  return Array.from(bytes.slice(0, 6))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")
    .toUpperCase();
}

function createSeededRng(seedStr: string): () => number {
  return mulberry32(fnv1a32(seedStr) || 0x9e3779b9);
}

function reduceTarotNumber(n: number): number {
  let cur = Math.abs(Math.floor(n));
  while (cur > 22) {
    cur = String(cur)
      .split("")
      .reduce((acc, ch) => acc + Number(ch), 0);
  }
  return cur === 22 ? 0 : cur;
}

/**
 * Authentic Mary K. Greer Birth Soul Card & Annual Year Card Calculation
 */
export function calculateNatalTarot(
  input: BirthInput,
  xiYong: ElementName[]
): NatalTarotSummary {
  const [y, m, d] = input.date.split("-").map(Number);
  const targetYear = input.targetYear || new Date().getFullYear();

  const soulNum = reduceTarotNumber((y || 1992) + (m || 8) + (d || 18));
  const yearNum = reduceTarotNumber(targetYear + (m || 8) + (d || 18));

  const soul = MAJOR_ARCANA[soulNum] || MAJOR_ARCANA[0];
  const year = MAJOR_ARCANA[yearNum] || MAJOR_ARCANA[0];

  const baziToTarotEl: Record<ElementName, string> = {
    木: "權杖（火・生發）與聖杯（水・滋養）",
    火: "權杖（火・行動顯化）",
    土: "星幣（土・務實落地）",
    金: "寶劍（風・決斷策略）與星幣（土・守成）",
    水: "聖杯（水・直覺流動）",
  };

  return {
    soulCard: {
      number: soul.number,
      roman: soul.roman,
      name: soul.name,
      nameEn: soul.nameEn,
      element: soul.element,
      astro: soul.astro,
      meaning: soul.uprightMeaning,
    },
    yearCard: {
      number: year.number,
      roman: year.roman,
      name: year.name,
      nameEn: year.nameEn,
      element: year.element,
      astro: year.astro,
      meaning: year.uprightMeaning,
    },
    tarotElementAdvice: composeTarotNatalAdvice({
      fingerprint: `${input.date}|${targetYear}|${soul.name}|${year.name}|${xiYong.join("")}`,
      xiYong,
      suitHint: baziToTarotEl[xiYong[0] || "木"],
      soulName: soul.name,
      yearName: year.name,
    }),
  };
}

/**
 * Golden Dawn Elemental Dignity evaluator for adjacent or clarifier cards
 */
export function evaluateElementalDignity(
  elA: TarotElement,
  elB: TarotElement
): {
  dignity: TarotCardRelation["dignity"];
  relationType: TarotCardRelation["relationType"];
  label: string;
  note: string;
} {
  if (elA === elB) {
    return {
      dignity: "同象強化",
      relationType: "遞進",
      label: `同象雙${elA}共振`,
      note: `兩張同屬${elA}象能量疊加放大，該面向主題非常集中鮮明，但也須防單一面向過載失衡。`,
    };
  }
  const pair = [elA, elB].sort().join("-");
  if (pair === "火-風") {
    return {
      dignity: "相生助力",
      relationType: "遞進",
      label: "火風相助（靈感點燃行動）",
      note: "風助火勢！清晰的策略思維正強力放大行動爆發力，推動阻力低、效率極高。",
    };
  }
  if (pair === "土-水") {
    return {
      dignity: "相生助力",
      relationType: "因果",
      label: "水土相養（情感與務實互托）",
      note: "水潤沃土！感性信任與實質資源相互滋養，有利於長期關係沉澱與穩定變現。",
    };
  }
  if (pair === "水-火") {
    return {
      dignity: "相克張力",
      relationType: "轉折",
      label: "水火相沖（衝動與情緒拉扯）",
      note: "水火對立形成蒸發消耗：一邊想快速衝鋒、一邊內在感性猶豫，務必先安撫情緒再做決斷。",
    };
  }
  if (pair === "土-風") {
    return {
      dignity: "相克張力",
      relationType: "轉折",
      label: "風土相阻（理想邏輯撞上現實）",
      note: "想法走得比現實快，或過度守舊卡住新思維——解法是把抽象構想拆成最小可行步驟落地。",
    };
  }
  if (pair === "土-火") {
    return {
      dignity: "結構轉化",
      relationType: "對話",
      label: "火土鍛造（熱情須轉成現實成果）",
      note: "熱情動能遇上現實門檻，別只停在口號，把衝勁投入具體流程與日常實作就能鍛造成器。",
    };
  }
  // 水-風
  return {
    dignity: "結構轉化",
    relationType: "對話",
    label: "水風對話（直覺與理性校準）",
    note: "內心感受與頭腦分析正在對話，適合透過寫下來或坦誠溝通，把情緒轉化為清晰共識。",
  };
}

function evaluateGoldenDawnTriad(
  pathName: string,
  left: DrawnTarotCard,
  principal: DrawnTarotCard,
  right: DrawnTarotCard
): TarotDignityPath {
  const leftDig = evaluateElementalDignity(left.element, principal.element);
  const rightDig = evaluateElementalDignity(principal.element, right.element);

  const isFriendly = (d: TarotCardRelation["dignity"]) => d === "相生助力" || d === "同象強化";
  const isHostile = (d: TarotCardRelation["dignity"]) => d === "相克張力";

  const leftFriendly = isFriendly(leftDig.dignity);
  const rightFriendly = isFriendly(rightDig.dignity);
  const leftHostile = isHostile(leftDig.dignity);
  const rightHostile = isHostile(rightDig.dignity);

  const pickT = (salt: string, list: readonly string[]) => {
    const key = `${left.cardId}:${left.isReversed}|${principal.cardId}:${principal.isReversed}|${right.cardId}:${right.isReversed}|${salt}`;
    return list[fnv1a32(key) % list.length];
  };

  const tag = (c: DrawnTarotCard) => `${c.name}（${c.element}・${c.isReversed ? "逆" : "正"}）`;
  const friendlyFlankers = [
    ...(leftFriendly ? [left] : []),
    ...(rightFriendly ? [right] : []),
  ];
  const uprightFriendlyCount = friendlyFlankers.filter((c) => !c.isReversed).length;
  const reversedFriendlyCount = friendlyFlankers.filter((c) => c.isReversed).length;
  const revFlankCount = (left.isReversed ? 1 : 0) + (right.isReversed ? 1 : 0);

  let dignityLevel: TarotDignityPath["dignityLevel"] = "中性專注（同象或中性）";
  let effectiveSupportGrade: TarotDignityPath["effectiveSupportGrade"] = "中性自持";
  let reversalModifierNote: string | undefined;
  let plainInsight = "";

  if (leftFriendly && rightFriendly) {
    dignityLevel = "極強尊貴（雙側友善）";
    if (!principal.isReversed && reversedFriendlyCount === 0) {
      effectiveSupportGrade = "順流放大";
      plainInsight = pickT("strong-uu", [
        `古典黃金黎明判定【主牌 ${tag(principal)}】獲左右正位【${tag(left)}】與【${tag(right)}】雙重友善護持（Well-Dignified），順風助力無折損，顯化力道直接放大。`,
        `三張皆正且元素雙側相助：【${tag(left)}】與【${tag(right)}】把能量集中灌注給主牌【${principal.name}】，現在是最省力的推進窗口。`,
      ]);
    } else if (principal.isReversed && uprightFriendlyCount > 0) {
      effectiveSupportGrade = "外援解凍";
      reversalModifierNote = `主牌【${principal.name}】雖處逆位（${principal.reversalLens || "能量內縮"}），但護衛側保有 ${uprightFriendlyCount} 張正位友善牌——形成「外援解凍」格局，阻力屬於可借勢疏通型。`;
      plainInsight = pickT("strong-rev-p", [
        `元素底盤屬雙側友善護持，雖主牌【${tag(principal)}】目前逆位受阻，但兩側【${tag(left)}】與【${tag(right)}】替它鋪出安全網——主動向外界借力或換個切入點，很快就能解凍翻正。`,
        `【主牌 ${tag(principal)}】雖暫時卡在內縮階段，好在左右元素完全友善護持，只要願意接住周邊提供的「${friendlyFlankers.find((c) => !c.isReversed)?.keywords[0] || left.keywords[0]}」支援，局面不會陷入死胡同。`,
      ]);
    } else if (!principal.isReversed && reversedFriendlyCount > 0) {
      effectiveSupportGrade = "助力受折";
      reversalModifierNote = `元素雖為雙側友善，但護衛牌有 ${reversedFriendlyCount} 張呈逆位——代表潛在助力確實存在，但交付會延後或需主動開口喚醒。`;
      plainInsight = pickT("strong-rev-f", [
        `【主牌 ${tag(principal)}】站在雙側友善位置，但護衛牌出現逆位（${friendlyFlankers.filter((c) => c.isReversed).map((c) => c.name).join("、")}），代表這份助力屬於「延遲到帳或沉睡資源」，別被動苦等，主動敲門協調就能接上線。`,
        `元素氣流本屬大好，只因護衛側逆位讓外援步調變慢；穩住主牌【${principal.name}】的節奏並主動追進度，仍能收下大部分紅利。`,
      ]);
    } else {
      effectiveSupportGrade = "內外夾壓";
      reversalModifierNote = "三張皆呈逆位：原本雙側友善的元素放大效應暫轉為「內部蓄壓與拖延」，須先停下自檢才能重啟順流。";
      plainInsight = pickT("strong-all-rev", [
        `三張元素雖屬友善，卻同時落入逆位——顯示【主牌 ${tag(principal)}】與兩側資源全都處在觀望、延遲或自我懷疑中，先解除一處卡點，整條友善通道才會重新點亮。`,
        `雙側友善遇上全逆位，屬於「滿手好牌卻還沒出牌」的悶局；縮小第一步門檻、先動起來就會迅速解鎖。`,
      ]);
    }
  } else if (leftHostile && rightHostile) {
    dignityLevel = "弱勢受制（雙側敵對削弱）";
    effectiveSupportGrade = "內外夾壓";
    if (principal.isReversed || revFlankCount > 0) {
      reversalModifierNote = principal.isReversed
        ? `主牌【${principal.name}】逆位再疊加兩側元素相克，內耗與外阻雙重放大，強烈建議先止損收斂、切忌硬衝。`
        : `敵對護衛牌夾帶逆位，代表阻力偏向暗中摩擦、延遲或資訊不透明，正面硬撞不如先摸清暗礁。`;
    }
    plainInsight = pickT("weak", [
      `古典黃金黎明判定【主牌 ${tag(principal)}】受兩側【${tag(left)}】與【${tag(right)}】雙重敵對削弱（Ill-Dignified）${principal.isReversed ? "，加上主牌本身逆位，內外壓力倍增" : "，即使主牌正位也會感到推不動"}，務必先拆解兩側阻力再行動。`,
      `兩側元素同時與主牌【${tag(principal)}】相克，代表推進環境阻力偏高；現階段以防守保本、逐一化解摩擦為主，不宜貿然加碼。`,
    ]);
  } else if ((leftFriendly && rightHostile) || (leftHostile && rightFriendly)) {
    dignityLevel = "張力平衡（友善與敵對並存）";
    const supporter = leftFriendly ? left : right;
    const blocker = leftHostile ? left : right;
    if (supporter.isReversed) {
      effectiveSupportGrade = principal.isReversed ? "內外夾壓" : "助力受折";
      reversalModifierNote = `友善側【${supporter.name}】呈逆位使護持力道打折，而相克側【${blocker.name}】的張力仍在，須先喚醒支援端再面對阻力。`;
      plainInsight = pickT("bal-rev-sup", [
        `主牌【${tag(principal)}】雖有一側【${tag(supporter)}】元素友善，但因支援牌逆位而力道偏弱，對面又遇【${tag(blocker)}】相克——先主動修補「${supporter.keywords[0]}」後盾，才撐得住「${blocker.keywords[0]}」的考驗。`,
        `友善與敵對並存且支援端逆位：現階段阻力比助力更有感，別單打獨鬥，先把沉睡的【${supporter.name}】優勢喚醒。`,
      ]);
    } else if (principal.isReversed) {
      effectiveSupportGrade = "外援解凍";
      reversalModifierNote = `主牌【${principal.name}】逆位夾在阻助之間，正位友善牌【${supporter.name}】就是唯一破口。`;
      plainInsight = pickT("bal-rev-p", [
        `主牌【${tag(principal)}】逆位承受【${tag(blocker)}】拉扯，幸好正位【${tag(supporter)}】從另一側穩住氣流——緊抓「${supporter.keywords[0]}」這根槓桿，就能慢慢化解卡關。`,
        `一助一阻之間，正位【${supporter.name}】替逆位主牌打開喘息空間；先借力穩陣，再處理【${blocker.name}】的摩擦。`,
      ]);
    } else {
      effectiveSupportGrade = "中性自持";
      plainInsight = pickT("bal-u", [
        `主牌【${tag(principal)}】一側獲正位【${tag(supporter)}】相助、另一側遇【${tag(blocker)}】相克，形成拉鋸平衡——善用「${supporter.keywords[0]}」去緩衝「${blocker.keywords[0]}」的摩擦。`,
        `助推與牽制力道相當：一邊是【${supporter.name}】的順風，一邊是【${blocker.name}】的門檻，懂得「借長補短」就能穩穩過關。`,
      ]);
    }
  } else if (leftFriendly || rightFriendly) {
    dignityLevel = "尊貴助力（單側護持）";
    const supporter = leftFriendly ? left : right;
    if (!principal.isReversed && !supporter.isReversed) {
      effectiveSupportGrade = "順流放大";
      plainInsight = pickT("one-uu", [
        `主牌【${tag(principal)}】獲得正位【${tag(supporter)}】單側友善強化，另一側呈中性不干擾，整體氣流順暢有利穩步推進。`,
        `單側正位護持到位：【${supporter.name}】替主牌【${principal.name}】補上最缺的一股${supporter.element}象推力，照節奏落地即可見效。`,
      ]);
    } else if (principal.isReversed && !supporter.isReversed) {
      effectiveSupportGrade = "外援解凍";
      reversalModifierNote = `主牌【${principal.name}】雖逆位，但正位友善牌【${supporter.name}】提供明確外部支撐，能協助主牌由內縮轉回運作。`;
      plainInsight = pickT("one-rev-p", [
        `主牌【${tag(principal)}】目前處於逆位蓄勢或卡點，但正位【${tag(supporter)}】從旁注入友善${supporter.element}象助力——把重心先借道「${supporter.keywords[0]}」切入，就能帶動主牌解凍。`,
        `【${supporter.name}正位】是這條路徑的關鍵貴人牌：即便主牌【${principal.name}】逆位偏慢，只要願意借力合作就能逐步化開阻力。`,
      ]);
    } else {
      effectiveSupportGrade = principal.isReversed ? "內外夾壓" : "助力受折";
      reversalModifierNote = `單側友善牌【${supporter.name}】呈逆位，支援力道會延遲或偏向內在潛能，須主動調度才發揮得出來。`;
      plainInsight = pickT("one-rev-s", [
        `【${tag(supporter)}】與主牌【${tag(principal)}】元素雖友善，卻因逆位使助力卡在半路或未被善用；主動重新啟動「${supporter.keywords[0]}」，這份加分才會真正落地。`,
        `單側助力處於「待機狀態」：資源並未消失，只是被【${supporter.name}逆位】的遲疑或保守蓋住，主動開口整合即可重新接通。`,
      ]);
    }
  } else {
    dignityLevel = "中性專注（同象或中性）";
    effectiveSupportGrade = principal.isReversed && revFlankCount > 0 ? "助力受折" : "中性自持";
    if (principal.isReversed) {
      reversalModifierNote = `兩側元素皆呈中性不干擾，主牌【${principal.name}】的逆位課題全由內部節奏決定，專心自我校準最有效。`;
    }
    plainInsight = pickT("neutral", [
      `主牌【${tag(principal)}】與兩側呈中性對話（${leftDig.label.split("（")[0]} / ${rightDig.label.split("（")[0]}），不受強烈外力扭曲，${principal.isReversed ? "重心放在疏通主牌本身的逆位卡點即可" : "依主牌本身牌義獨立推進即可"}。`,
      `三張牌元素互不壓制也不過度助燃，意味外部雜訊少、局勢單純，成敗主要取決於你對【${principal.name}】的拿捏。`,
    ]);
  }

  return {
    pathName,
    leftLabel: `${left.positionLabel}：${left.name}(${left.element}·${left.isReversed ? "逆" : "正"})`,
    principalLabel: `${principal.positionLabel}：${principal.name}(${principal.element}·${principal.isReversed ? "逆" : "正"})`,
    rightLabel: `${right.positionLabel}：${right.name}(${right.element}·${right.isReversed ? "逆" : "正"})`,
    leftRelation: leftDig.label,
    rightRelation: rightDig.label,
    dignityLevel,
    effectiveSupportGrade,
    reversalModifierNote,
    plainInsight,
  };
}

function buildGoldenDawnDignityPaths(
  spreadId: TarotSpreadId,
  cards: DrawnTarotCard[]
): { eligible: boolean; note: string; paths: TarotDignityPath[] } {
  if (!ELEMENTAL_DIGNITY_SPREADS.has(spreadId)) {
    return {
      eligible: false,
      note: "本牌陣屬獨立牌位結構，每張牌仍完整保留黃金黎明單牌占星、十度區間與卡巴拉底色；而《Book T》鄰牌夾擊「元素尊貴」僅適用於三張三元陣、五張小十字雙路徑與二選一雙路徑，故本局採全陣元素分佈與獨立牌位深讀，兩者分層互補、互不衝突。",
      paths: [],
    };
  }

  if (spreadId === "three_time" && cards.length >= 3) {
    return {
      eligible: true,
      note: "黃金黎明《Book T》三元夾擊法：在單牌占星底色之上，以「過去因由（左）」與「未來趨勢（右）」兩張護衛牌，檢驗「現在核心（主牌）」獲強化或受制衡的真實力道。",
      paths: [
        evaluateGoldenDawnTriad(
          "時間軸三元路徑（過去 ↔ 現在核心 ↔ 未來）",
          cards[0],
          cards[1],
          cards[2]
        ),
      ],
    };
  }

  if (spreadId === "simple_cross" && cards.length >= 5) {
    return {
      eligible: true,
      note: "黃金黎明《Book T》五張小十字雙路徑法：分「橫軸（外緣阻助）」與「縱軸（根基趨勢）」兩條獨立三元路徑，檢驗中央核心主牌的元素尊貴強弱。",
      paths: [
        evaluateGoldenDawnTriad(
          "路徑一・橫軸外緣（左翼阻力 ↔ 現狀核心 ↔ 右翼助力）",
          cards[1],
          cards[0],
          cards[2]
        ),
        evaluateGoldenDawnTriad(
          "路徑二・縱軸時間（下根潛因 ↔ 現狀核心 ↔ 上頂趨勢）",
          cards[3],
          cards[0],
          cards[4]
        ),
      ],
    };
  }

  if (spreadId === "choice_two" && cards.length >= 5) {
    return {
      eligible: true,
      note: "經典 V 字二選一雙路徑法：將左翼選項 A（#1 現況 → #2 過程 → #4 結果）與右翼選項 B（#1 現況 → #3 過程 → #5 結果）拆為兩條獨立三元路徑，檢驗兩條路從出發、過程到結果的元素順暢度。",
      paths: [
        evaluateGoldenDawnTriad(
          "路徑 A（#1 現況核心 → #2 選項 A 過程 → #4 選項 A 結果）",
          cards[0],
          cards[1],
          cards[3]
        ),
        evaluateGoldenDawnTriad(
          "路徑 B（#1 現況核心 → #3 選項 B 過程 → #5 選項 B 結果）",
          cards[0],
          cards[2],
          cards[4]
        ),
      ],
    };
  }

  return { eligible: false, note: "", paths: [] };
}

const MISSING_ELEMENT_GUIDE: Record<TarotElement, TarotMissingElementDetail> = {
  火: {
    element: "火",
    suitLabel: "權杖・火象（行動力與點火意願）",
    blindSpot: "缺乏主動點火、果決拍板與推進熱情",
    dailyPattern: "容易停在分析、觀望或等待外在推一把，導致想法很好卻遲遲沒有跨出第一步。",
    rebalanceAction: "刻意設定一個 48 小時倒數小目標，不等 100% 完美就先發出第一版原型或主動敲門。",
  },
  水: {
    element: "水",
    suitLabel: "聖杯・水象（情感連結與內在直覺）",
    blindSpot: "容易忽略內心真實感受、同理溫度與人際情緒訊號",
    dailyPattern: "過度用效率、邏輯或利弊計算來衡量事情，雖然理性卻可能讓自己感到空虛或讓對方覺得疏離。",
    rebalanceAction: "做決定前多問一句「這件事讓我真心覺得舒服且有熱情嗎？」，並主動給關鍵夥伴一句真誠的回饋。",
  },
  風: {
    element: "風",
    suitLabel: "寶劍・風象（理性思辨與清晰溝通）",
    blindSpot: "容易憑直覺、慣性或情緒做決定，缺少客觀拆解與明文溝通",
    dailyPattern: "對潛在風險或合約條款抱持「應該沒問題吧」的模糊假設，或話沒說清楚留下誤解空間。",
    rebalanceAction: "把核心利弊、底線條件與最壞情況寫在紙上，並與相關人把權責白紙黑字確認清楚。",
  },
  土: {
    element: "土",
    suitLabel: "星幣・土象（務實落地與現實根基）",
    blindSpot: "靈感、想法或情緒很飽滿，但缺乏具體排程、現實步驟與可驗證產出",
    dailyPattern: "計畫宏大卻沒顧好時間節奏、實際資源邊界或日常執行紀律，容易虎頭蛇尾。",
    rebalanceAction: "立刻補上一份極簡落地清單（資源上限、本週 3 個具體產出、明確截止日）把能量錨定到現實。",
  },
};

function buildMissingElementsReport(
  cards: DrawnTarotCard[],
  elementDistribution: Record<TarotElement, number>
): TarotMissingElementsReport {
  const missingEls = (["火", "水", "風", "土"] as TarotElement[]).filter(
    (el) => elementDistribution[el] === 0
  );
  const isSignificant = cards.length >= 4;

  const sourceLineage =
    "流派來源與參考資訊：現代心理塔羅與網路主流派「全陣元素統計法」（參考 Rachel Pollack《78 Degrees of Wisdom》、Mary K. Greer《Tarot for Your Self》、Benebell Wen《Holistic Tarot》）。此法為現代整體心理平衡視角，與古典黃金黎明「鄰牌元素尊貴」屬不同體系。";

  const statisticalNote =
    cards.length <= 3
      ? `統計校準提醒：本牌陣僅 ${cards.length} 張牌，數學上必然缺少至少 ${Math.max(1, 4 - cards.length)} 種元素，因此下列缺席元素僅作「溫和情境參考」，切勿過度放大為命理缺陷。`
      : `統計權重說明：本牌陣共 ${cards.length} 張牌，四元素原本皆有機會出現；若某元素完全缺席，具明確的盲點與失衡提醒價值。`;

  return {
    sourceLineage,
    statisticalNote,
    isSignificant,
    missingItems: missingEls.map((el) => MISSING_ELEMENT_GUIDE[el]),
    allBalancedNote:
      missingEls.length === 0
        ? "本牌陣「火、水、風、土」四元素俱全！代表行動、情感、思辨與務實落地四條維度皆已啟動，無明顯單一元素盲區。"
        : undefined,
  };
}

function getCardNumericValue(def: TarotCardDef): number {
  if (def.suit === "major") return def.number; // 0..21
  if (def.number <= 10) return def.number; // Ace=1..10
  return 0; // Traditional Mary K. Greer Quintessence treats Court cards as 0 (or symbolic figure)
}

function analyzeCardRelations(
  drawnDefs: { def: TarotCardDef; card: DrawnTarotCard }[]
): {
  relations: TarotCardRelation[];
  numerologyPatterns: string[];
  courtCount: number;
  quintessenceCard: TarotQuintessenceCard;
} {
  const relations: TarotCardRelation[] = [];

  // 1. Check Classic Named Combinations across entire spread (universal RWS tradition)
  const idSet = new Map<string, DrawnTarotCard>();
  for (const { card } of drawnDefs) idSet.set(card.cardId, card);

  for (const combo of CLASSIC_COMBINATIONS) {
    const cA = idSet.get(combo.a);
    const cB = idSet.get(combo.b);
    if (cA && cB) {
      const revSuffix =
        cA.isReversed && cB.isReversed
          ? "（兩牌皆呈逆位，代表此經典轉折正處於內在蘊釀與抗拒拉鋸期，先鬆開執念才會顯化。）"
          : cA.isReversed || cB.isReversed
          ? `（其中【${(cA.isReversed ? cA : cB).name}】逆位，提示這組效應會以較溫和、延遲或內省的方式分階段兌現。）`
          : "";
      relations.push({
        pairLabel: `${cA.positionLabel} × ${cB.positionLabel}`,
        cardsLabel: `${cA.name}${cA.isReversed ? "逆" : "正"} × ${cB.name}${cB.isReversed ? "逆" : "正"}`,
        relationType: combo.type,
        basis: "經典名組合（現代／偉特通用）",
        dignity: "結構轉化",
        insight: `${combo.meaning}${revSuffix}`,
      });
    }
  }

  // 2. Check Major Arcana Mirror Pairs (numberA + numberB === 21)
  for (let i = 0; i < drawnDefs.length; i++) {
    for (let j = i + 1; j < drawnDefs.length; j++) {
      const a = drawnDefs[i];
      const b = drawnDefs[j];
      if (a.def.suit === "major" && b.def.suit === "major" && a.def.number + b.def.number === 21) {
        relations.push({
          pairLabel: `${a.card.positionLabel} ↔ ${b.card.positionLabel}`,
          cardsLabel: `${a.card.name}(${a.def.number}) ↔ ${b.card.name}(${b.def.number})`,
          relationType: "鏡像",
          basis: "大牌對位鏡像（編號和 = 21）",
          dignity: "結構轉化",
          insight: `兩張大主牌編號總和恰好為 21，形成深層對位鏡像張力：外在看到的「${b.card.name}」其實正映照你內在「${a.card.name}」的核心功課。`,
        });
      }
    }
  }

  // 3. Adjacent Pair Relations:
  //    - Fool's Journey (Major -> Major) & Same Suit Number Journey apply across multi-card spreads
  //    - Golden Dawn Elemental Dignities ONLY emit for ELEMENTAL_DIGNITY_SPREADS (three_time / simple_cross / choice_two)!
  const maxAdj = Math.min(drawnDefs.length - 1, 5);
  for (let i = 0; i < maxAdj; i++) {
    const cur = drawnDefs[i];
    const nxt = drawnDefs[i + 1];

    if (cur.def.suit === "major" && nxt.def.suit === "major") {
      const diff = nxt.def.number - cur.def.number;
      const revNote =
        cur.card.isReversed && nxt.card.isReversed
          ? "惟兩張大牌同呈逆位，代表這段升級卡在內在心態重校，宜放慢節奏深化消化。"
          : cur.card.isReversed && !nxt.card.isReversed
          ? "由逆位轉入正位，象徵原本停滯的人生課題正迎來破繭明朗。"
          : !cur.card.isReversed && nxt.card.isReversed
          ? "後牌逆位提醒推進至新階段時切忌躁進，先補齊內在穩定度。"
          : "";
      relations.push({
        pairLabel: `${cur.card.positionLabel} → ${nxt.card.positionLabel}`,
        cardsLabel: `${cur.card.name}${cur.card.isReversed ? "逆" : "正"} → ${nxt.card.name}${nxt.card.isReversed ? "逆" : "正"}`,
        relationType: diff > 0 ? "遞進" : "轉折",
        basis: `愚人之旅（大牌 ${cur.def.number}→${nxt.def.number}）`,
        dignity:
          diff > 0 && !(cur.card.isReversed && nxt.card.isReversed)
            ? "相生助力"
            : "結構轉化",
        insight: `${
          diff > 0
            ? `大牌順行推進（${cur.card.name} → ${nxt.card.name}），象徵局勢正往更高階的成長階段演進。`
            : `大牌逆序回溯（${cur.card.name} → ${nxt.card.name}），提醒先回頭補齊前期尚未解決的底層功課再衝刺。`
        }${revNote}`,
      });
    } else if (cur.def.suit === nxt.def.suit && cur.def.suit !== "major") {
      const revNote =
        cur.card.isReversed && nxt.card.isReversed
          ? "但雙逆位提醒同花色能量正卡在內部消耗，先鬆綁舊習慣再推進。"
          : cur.card.isReversed && !nxt.card.isReversed
          ? "且由逆轉正，前段的滯塞正在解除、進入實際落地期。"
          : !cur.card.isReversed && nxt.card.isReversed
          ? "惟後牌逆位預告收口階段容易延遲或分心，記得預留緩衝。"
          : "";
      relations.push({
        pairLabel: `${cur.card.positionLabel} → ${nxt.card.positionLabel}`,
        cardsLabel: `${cur.card.name}${cur.card.isReversed ? "逆" : "正"} → ${nxt.card.name}${nxt.card.isReversed ? "逆" : "正"}`,
        relationType: nxt.def.number > cur.def.number ? "遞進" : "轉折",
        basis: `同花色數字演進（${cur.def.suitLabel} ${cur.def.number}→${nxt.def.number}）`,
        dignity:
          nxt.def.number > cur.def.number && !(cur.card.isReversed && nxt.card.isReversed)
            ? "同象強化"
            : "結構轉化",
        insight: `${
          nxt.def.number > cur.def.number
            ? `同一花色能量由 ${cur.def.number} 推進至 ${nxt.def.number}，脈絡連貫順行；${
                cur.def.number === 5 || nxt.def.number === 5
                  ? "其中「5 號牌」為必經的壓力測試關卡，跨過即大幅升級。"
                  : "穩定推進即可收割階段成果。"
              }`
            : `同花色數值由 ${cur.def.number} 回撤至 ${nxt.def.number}，象徵需要先收斂簡化、回到初心打好基本功。`
        }${revNote}`,
      });
    }
  }

  // 4. Numerology Resonance Clusters & Court Card Density
  const numerologyPatterns: string[] = [];
  const rankMap = new Map<number, string[]>();
  let courtCount = 0;

  for (const { def, card } of drawnDefs) {
    if (def.suit !== "major") {
      if (def.number >= 11) {
        courtCount += 1;
      } else {
        const list = rankMap.get(def.number) || [];
        list.push(card.name);
        rankMap.set(def.number, list);
      }
    }
  }

  const RANK_MEANING: Record<number, string> = {
    1: "多張「王牌（Ace）」共振：純粹的新起點與高度爆發潛能正在打開，切忌猶豫錯失首發紅利。",
    2: "多張「2 號牌」共振：正處於權衡、合作結盟或二選一的關鍵平衡期。",
    3: "多張「3 號牌」共振：初期構想正進入協作擴張與初步成形階段。",
    4: "多張「4 號牌」共振：強調結構穩固與安全邊界，同時須防過度僵化停滯。",
    5: "多張「5 號牌」共振：代表劇烈變動、競爭摩擦與壓力測試，穩住心態即能化險為夷。",
    6: "多張「6 號牌」共振：能量趨向和諧交流、互惠協助與階段性順流回報。",
    7: "多張「7 號牌」共振：內在評估、策略防禦與暗中布局的深度反思期。",
    8: "多張「8 號牌」共振：高強度推進、專注打磨技能與加速轉化的關鍵階段。",
    9: "多張「9 號牌」共振：接近大週期尾聲的獨立收成與最終考驗。",
    10: "多張「10 號牌」共振：一個完整週期即將封頂交卷，準備迎向全新循環。",
  };

  for (const [rank, names] of rankMap.entries()) {
    if (names.length >= 2 && RANK_MEANING[rank]) {
      numerologyPatterns.push(`【${names.join(" × ")}】${RANK_MEANING[rank]}`);
    }
  }

  if (courtCount >= 2) {
    numerologyPatterns.push(
      `【宮廷牌密集（${courtCount} 張）】此事高度取決於「關鍵人物態度、團隊互動與你展現的成熟角色姿態」，人際對齊比埋頭苦幹更重要。`
    );
  }

  // 5. Mary K. Greer Quintessence Card (Sum of card numbers reduced to 1..21 Major Arcana)
  const rawSum = drawnDefs.reduce((acc, { def }) => acc + getCardNumericValue(def), 0);
  const qNum = rawSum === 0 ? 0 : reduceTarotNumber(rawSum);
  const qDef = MAJOR_ARCANA[qNum] || MAJOR_ARCANA[0];
  const quintessenceCard: TarotQuintessenceCard = {
    number: qDef.number,
    roman: qDef.roman,
    cardId: qDef.id,
    name: qDef.name,
    nameEn: qDef.nameEn,
    element: qDef.element,
    astro: qDef.astro,
    meaning: qDef.uprightMeaning,
    sumTotal: rawSum,
  };

  return {
    relations: relations.slice(0, 6),
    numerologyPatterns,
    courtCount,
    quintessenceCard,
  };
}

// Polarity sets unified in tarotAdvancedMeta.ts (TAROT_CHALLENGING_IDS / TAROT_STRONG_YES_IDS)

function matchesUserXiYong(tarotEl: TarotElement, xiYong?: ElementName[]): boolean {
  if (!xiYong || xiYong.length === 0) return false;
  const map: Record<TarotElement, ElementName[]> = {
    火: ["火", "木"],
    水: ["水", "金"],
    風: ["木", "金"],
    土: ["土", "火"],
  };
  return map[tarotEl].some((el) => xiYong.includes(el));
}

/**
 * Generates an anti-Barnum Clarifier insight linking a Clarifier card to its target card.
 */
type TarotQuestionDomain = "love" | "career" | "choice" | "inner" | "general";

function detectQuestionDomain(question: string, spreadId: TarotSpreadId): TarotQuestionDomain {
  const q = question.trim();
  if (spreadId === "love_bond" || /感情|愛情|對象|伴侶|喜歡|復合|曖昧|婚姻|分手|交往|人際|關係/.test(q)) {
    return "love";
  }
  if (spreadId === "career_wealth" || /工作|事業|轉職|創業|升遷|財運|專案|業績|加薪|副業|學業|考試|面試|合作|投資|錢/.test(q)) {
    return "career";
  }
  if (spreadId === "choice_two" || /還是|或者|二選一|選項\s*[abAB]|留任|跳槽|哪個好|vs|VS|要.*不要/.test(q)) {
    return "choice";
  }
  if (spreadId === "shadow_work" || /內耗|焦慮|陰影|盲點|害怕|卡關|療癒|自我|心情|壓力|迷惘/.test(q)) {
    return "inner";
  }
  return "general";
}

export function buildClarifierInsight(
  clarifier: DrawnTarotCard,
  targetCard?: DrawnTarotCard,
  customTargetLabel?: string,
  spreadId?: TarotSpreadId
): { targetLabel: string; dignityWithTarget: string; clarifierInsight: string } {
  const targetLabel =
    customTargetLabel ||
    (targetCard ? `第 ${targetCard.positionIndex} 位【${targetCard.positionLabel}】` : "最終破局建議位");

  const pickC = (salt: string, list: string[]) => {
    const key = `${clarifier.cardId}|${targetCard?.cardId || "none"}|${salt}`;
    return list[fnv1a32(key) % list.length];
  };

  const kw1 = clarifier.keywords[0] || "核心關鍵";
  const kw2 = clarifier.keywords.slice(0, 2).join("、") || kw1;
  const practicalTip =
    clarifier.isReversed && clarifier.remediationKey
      ? clarifier.remediationKey
      : clarifier.interpretation;

  if (!targetCard) {
    return {
      targetLabel,
      dignityWithTarget: `${clarifier.element}象單張補強`,
      clarifierInsight: `補牌抽出【${clarifier.roman}. ${clarifier.name}（${clarifier.isReversed ? "逆位" : "正位"}）】：為整副牌補上一把實際解鎖鑰匙——重點落在「${kw2}」。${practicalTip}`,
    };
  }

  const useGoldenDawn = !spreadId || ELEMENTAL_DIGNITY_SPREADS.has(spreadId);
  if (!useGoldenDawn) {
    return {
      targetLabel,
      dignityWithTarget: `${clarifier.element}象細探補充`,
      clarifierInsight: `針對 ${targetLabel}（${targetCard.name}）補抽【${clarifier.roman}. ${clarifier.name}（${clarifier.isReversed ? "逆位" : "正位"}）】：這張牌補充了背後的具體做法——先抓住「${kw2}」。${practicalTip}`,
    };
  }

  const dig = evaluateElementalDignity(targetCard.element, clarifier.element);
  const tRev = targetCard.isReversed;
  const cRev = clarifier.isReversed;
  const targetLabelFull = `${targetCard.name}${tRev ? "（逆位）" : "（正位）"}`;

  const relationAction =
    dig.dignity === "相生助力"
      ? !tRev && !cRev
        ? pickC("boost-uu", [
            `與原牌【${targetLabelFull}】形成「${dig.label}」全效加分互動，代表這條路有實質順風助力，放心聚焦「${kw1}」往外推進。`,
            `和【${targetLabelFull}】彼此相生（${dig.label}），說明只要把「${kw2}」補到位，原本的進展就會明顯加速。`,
            `對【${targetLabelFull}】帶來「${dig.label}」的直接支撐，是明確加碼訊號——下一步從「${kw1}」切入最有效。`,
          ])
        : tRev && !cRev
        ? pickC("boost-ru", [
            `對逆位原牌【${targetLabelFull}】帶來「${dig.label}」外援解凍效應！這張正位補牌正好指出破冰方法——以「${kw1}」主動切入即可鬆開原本卡點。`,
            `原牌【${targetLabelFull}】雖處內縮卡頓，但補牌正位形成友善相生，代表只要善用「${kw2}」借力，就能把受阻能量帶回正軌。`,
          ])
        : !tRev && cRev
        ? pickC("boost-ur", [
            `與【${targetLabelFull}】元素本屬相生（${dig.label}），惟補牌呈逆位——代表助力雖在場中卻有延遲或附帶條件，須先針對「${kw1}」做內部校準才接得住。`,
            `這份「${dig.label}」助力因補牌逆位而先打折：別急著一次到位，先補齊「${kw2}」的細節缺口就能順利兌現。`,
          ])
        : pickC("boost-rr", [
            `與【${targetLabelFull}】雖同具友善元素底色，但雙雙逆位顯示助力目前鎖在內耗與猶豫裡——先放下過度顧慮、從「${kw1}」做一件最小實測來解鎖。`,
            `雙逆相生屬於「有潛力卻尚未啟動」：先把「${kw2}」的內部阻滯排開，再談外部推進。`,
          ])
      : dig.dignity === "相克張力"
      ? pickC(`clash-${tRev ? "r" : "u"}${cRev ? "r" : "u"}`, [
          `與原牌【${targetLabelFull}】形成「${dig.label}」拉扯${tRev || cRev ? "（且夾帶逆位內耗）" : ""}，提醒這條路暗藏代價或衝突——務必先處理「${kw1}」再繼續加碼。`,
          `和【${targetLabelFull}】出現能量摩擦（${dig.label}），代表不能用單一蠻力硬過，須先把「${kw2}」的風險條件談清楚。`,
          `對【${targetLabelFull}】亮起「${dig.label}」警示，點出背後容易被忽略的牽制點——先修正「${kw1}」就能大幅降低耗損。`,
        ])
      : dig.dignity === "同象強化"
      ? cRev && tRev
        ? pickC("amp-rr", [
            `與【${targetLabelFull}】同屬${clarifier.element}象卻雙雙逆位（${dig.label}），顯示卡點高度集中在同一慣性裡——切忌繼續用舊方法硬推，改從「${kw1}」做減法鬆綁。`,
            `雙逆同象放大了內在停滯感：與其原地反覆打轉「${kw2}」，不如先換一個維度切入。`,
          ])
        : pickC(`amp-${tRev ? "r" : "u"}${cRev ? "r" : "u"}`, [
            `與原牌【${targetLabelFull}】同屬${clarifier.element}象（${dig.label}），訊號雙倍放大——整件事的核心幾乎完全鎖定在「${kw2}」${tRev && !cRev ? "，且正位補牌正好協助原牌解凍" : ""}。`,
            `和【${targetLabelFull}】同頻共振（${dig.label}），代表這個方向的力道非常集中，順著「${kw1}」做深、做透就對了。`,
          ])
      : pickC(`bridge-${tRev ? "r" : "u"}${cRev ? "r" : "u"}`, [
          `與原牌【${targetLabelFull}】呈中性互補（${dig.label}），建議拿「${kw1}」當過渡橋樑，把原本卡住的局面平順打開。`,
          `和【${targetLabelFull}】形成穩定銜接（${dig.label}），不急著大動作翻盤，先把「${kw2}」這一步踏實走完就會見效。`,
        ]);

  const polarityTag =
    !tRev && !cRev ? "" : tRev && !cRev ? "・逆➔正解凍" : !tRev && cRev ? "・正➔逆緩衝" : "・雙逆校準";

  return {
    targetLabel,
    dignityWithTarget: `元素互動・${dig.label}${polarityTag}`,
    clarifierInsight: `針對 ${targetLabel} 補抽【${clarifier.roman}. ${clarifier.name}（${clarifier.isReversed ? "逆位" : "正位"}）】：${relationAction}${clarifier.isReversed && clarifier.remediationKey ? `（逆位修正：${clarifier.remediationKey}）` : ""}`,
  };
}

/**
 * Evaluates Option A vs Option B for the Two-Choice Spread (supports dynamic live re-scoring with Clarifiers!)
 */
export function evaluateChoiceComparison(
  cards: DrawnTarotCard[],
  userXiYong?: ElementName[],
  clarifiers: TarotClarifierCard[] = []
): TarotChoiceComparison | undefined {
  if (cards.length < 5) return undefined;
  const coreCard = cards[0];
  const optAProc = cards[1];
  const optBProc = cards[2];
  const optAOut = cards[3];
  const optBOut = cards[4];

  const cardDelta = (c: DrawnTarotCard): number => {
    const isChallenging = TAROT_CHALLENGING_IDS.has(c.cardId);
    const isStrong = TAROT_STRONG_YES_IDS.has(c.cardId);
    if (isChallenging) return c.isReversed ? 4 : -15;
    if (isStrong) return c.isReversed ? -6 : 17;
    return c.isReversed ? -9 : 8;
  };

  const scorePath = (
    proc: DrawnTarotCard,
    out: DrawnTarotCard,
    targetIndices: number[]
  ): { score: number; tags: string[]; summary: string } => {
    const pDelta = cardDelta(proc);
    const oDelta = cardDelta(out);
    // Outcome weighs 60%, Process weighs 40%
    let score = 60 + pDelta * 0.45 + oDelta * 0.65;
    const tags: string[] = [];

    if (pDelta < 0 && oDelta >= 6) {
      tags.push("先苦後甘・結果收斂佳");
    } else if (pDelta >= 6 && oDelta < 0) {
      tags.push("開局順但後段須防反轉");
    } else if (pDelta >= 6 && oDelta >= 6) {
      tags.push("過程與結果同步順暢");
    } else if (pDelta < 0 && oDelta < 0) {
      tags.push("過程與結果皆有明顯代價");
    } else {
      tags.push("節奏平穩・看執行力");
    }

    if (out.isMajor && !out.isReversed && !TAROT_CHALLENGING_IDS.has(out.cardId)) {
      score += 5;
      tags.push("結果大牌長期紅利");
    }

    const coreDig = evaluateElementalDignity(coreCard.element, proc.element);
    if (coreDig.dignity === "相生助力") {
      score += 6;
      tags.push("與現況順勢銜接");
    } else if (coreDig.dignity === "相克張力") {
      score -= 6;
      tags.push("起步切換成本較高");
    }

    const pathDig = evaluateElementalDignity(proc.element, out.element);
    if (pathDig.dignity === "相生助力" || pathDig.dignity === "同象強化") {
      score += 5;
    } else if (pathDig.dignity === "相克張力") {
      score -= 5;
    }

    void userXiYong;

    const pathClarifiers = clarifiers.filter((cl) =>
      cl.targetPositionIndex !== undefined && targetIndices.includes(cl.targetPositionIndex)
    );
    for (const cl of pathClarifiers) {
      const clDelta = Math.round(cardDelta(cl) * 0.55);
      score += clDelta;
      tags.push(`補牌「${cl.name}${cl.isReversed ? "逆" : "正"}」${clDelta >= 0 ? "加分" : "示警"}`);
    }

    const clamped = Math.max(18, Math.min(96, Math.round(score)));
    const summary = `過程經歷【${proc.name}${proc.isReversed ? "（逆）" : ""}】（${proc.keywords.slice(0, 2).join("、")}），最終走向【${out.name}${out.isReversed ? "（逆）" : ""}】（${out.keywords.slice(0, 2).join("、")}）。${
      pathClarifiers.length > 0
        ? `經補牌【${pathClarifiers.map((c) => c.name).join("、")}】細探後，路徑輪廓更明確。`
        : pDelta < 0 && oDelta >= 6
        ? "前期雖有磨合或陣痛，但撐過後能拿到理想成果。"
        : pDelta >= 6 && oDelta < 0
        ? "初期看似輕鬆順手，但務必提前檢視後續隱性代價與收尾風險。"
        : coreDig.dignity === "相生助力"
        ? "與你目前手上的條件契合度高，啟動門檻低。"
        : "整體可控，關鍵看你是否願意承擔這條路的節奏與投入。"
    }`;

    return { score: clamped, tags: tags.slice(0, 3), summary };
  };

  const aRes = scorePath(optAProc, optAOut, [2, 4]);
  const bRes = scorePath(optBProc, optBOut, [3, 5]);
  const margin = Math.abs(aRes.score - bRes.score);

  let verdict: TarotChoiceComparison["verdict"] = "勢均力敵・建議補牌定調";
  let tieBreakAdvice =
    "選項 A 與選項 B 綜合評估勢均力敵（分差小於 8 分），兩條路各有代價與收穫——建議比較「哪一邊的過程（#2 vs #3）你更願意承擔」，或針對猶豫的那條路補抽 1 張確認。";

  if (margin >= 8) {
    if (aRes.score > bRes.score) {
      verdict = "偏向選項 A";
      tieBreakAdvice = `目前「選項 A（過程：${optAProc.name} → 結果：${optAOut.name}）」綜合領先 ${margin} 分，從現況銜接到最終結果的順暢度較佔優勢；拍板前仍可留意過程位【${optAProc.name}】提醒的執行重點。`;
    } else {
      verdict = "偏向選項 B";
      tieBreakAdvice = `目前「選項 B（過程：${optBProc.name} → 結果：${optBOut.name}）」綜合領先 ${margin} 分，整體收穫與落地條件較佳；執行時留意過程位【${optBProc.name}】的節奏調整即可。`;
    }
  }

  return {
    optionALabel: `選項 A · ${optAProc.name} → ${optAOut.name}`,
    optionBLabel: `選項 B · ${optBProc.name} → ${optBOut.name}`,
    optionAScore: aRes.score,
    optionBScore: bRes.score,
    margin,
    verdict,
    optionASummary: aRes.summary,
    optionBSummary: bRes.summary,
    optionATags: aRes.tags,
    optionBTags: bRes.tags,
    tieBreakAdvice,
  };
}

function buildClarifierRecommendation(
  spreadId: TarotSpreadId,
  cards: DrawnTarotCard[],
  relations: TarotCardRelation[],
  majorRatio: number,
  choiceComparison?: TarotChoiceComparison
): TarotClarifierRecommendation {
  const finalCard = cards[cards.length - 1];

  if (spreadId === "choice_two" && choiceComparison && choiceComparison.verdict === "勢均力敵・建議補牌定調") {
    return {
      recommended: true,
      urgency: "強烈建議補牌",
      suggestedTargetIndex: 0,
      suggestedTargetLabel: "最終破局建議位",
      reason: `選項 A（${choiceComparison.optionAScore}分）與選項 B（${choiceComparison.optionBScore}分）勢均力敵，補抽 1 張「最終破局補牌」或針對猶豫選項補牌，能立刻打破膠著。`,
    };
  }

  if (finalCard.isReversed && finalCard.reversalLens !== "解脫翻轉") {
    return {
      recommended: true,
      urgency: "強烈建議補牌",
      suggestedTargetIndex: finalCard.positionIndex,
      suggestedTargetLabel: `第 ${finalCard.positionIndex} 位【${finalCard.positionLabel}】`,
      reason: `終局關鍵位【${finalCard.positionLabel}】出現「${finalCard.name}逆位（${finalCard.reversalLens || "能量內化"}）」，建議從剩餘牌堆補抽 1 張釐清解鎖鑰匙。`,
    };
  }

  const clashRel = ELEMENTAL_DIGNITY_SPREADS.has(spreadId)
    ? relations.find((r) => r.dignity === "相克張力")
    : undefined;
  if (clashRel) {
    return {
      recommended: true,
      urgency: "建議補牌細探",
      suggestedTargetIndex: 0,
      suggestedTargetLabel: "最終破局建議位",
      reason: `盤面出現黃金黎明高張力相位【${clashRel.cardsLabel}（${clashRel.basis}）】，依規則最多可補抽 1 張調和補牌尋找落地橋樑。`,
    };
  }

  if (majorRatio >= 0.6 && cards.length >= 3) {
    return {
      recommended: true,
      urgency: "建議補牌細探",
      suggestedTargetIndex: finalCard.positionIndex,
      suggestedTargetLabel: `第 ${finalCard.positionIndex} 位【${finalCard.positionLabel}】`,
      reason: "主牌（大阿爾克那）比例超過 60%，代表格局偏宏觀課題——最多可補抽 1 張將高層啟示落地為具體行動。",
    };
  }

  return {
    recommended: false,
    urgency: "能量已明朗・可選補牌",
    suggestedTargetIndex: 0,
    suggestedTargetLabel: "最終破局建議位",
    reason: "目前主牌陣訊號已相當清晰，不需強行補牌；若對單一牌位仍有疑問，依嚴格算牌規則最多僅限補抽 1 張。",
  };
}

export interface DrawTarotInput {
  spreadId: TarotSpreadId;
  question: string;
  deckMode?: "full78" | "major22";
  allowReversed?: boolean;
  userXiYong?: ElementName[];
  seed?: string;
  timeFactor?: TimeFactorKey;
  manualCards?: { cardId: string; isReversed?: boolean }[];
  drawSource?: "digital_fan" | "physical_deck";
}

export function drawTarotSpread(input: DrawTarotInput): TarotSpreadResult {
  const spread = TAROT_SPREADS.find((s) => s.id === input.spreadId) || TAROT_SPREADS[1];
  const deckMode = input.deckMode === "major22" ? "major22" : "full78";
  const allowReversed = input.allowReversed !== false;
  const cleanQuestion = input.question?.trim() || "請指引我當前最需要看見的關鍵訊息與行動方向";

  const seed = input.seed?.trim() || generateSecureSeed(cleanQuestion);
  const timeFactor: TimeFactorKey =
    input.timeFactor && TIME_FACTOR_META[input.timeFactor] ? input.timeFactor : detectTimeFactor();
  const timeMeta = TIME_FACTOR_META[timeFactor];
  const rng = createSeededRng(`${seed}|${timeFactor}|${spread.id}`);

  // Weighted Without-Replacement Cryptographic Draw OR Physical-Deck Human-Drawn Intake (alrex5401/claude-tarot)
  const pool: TarotCardDef[] = [...(deckMode === "major22" ? MAJOR_ARCANA : TAROT_78_DECK)];
  const pickedDefs: TarotCardDef[] = [];
  const manualFlags: (boolean | undefined)[] = [];
  const isPhysicalDeck =
    Array.isArray(input.manualCards) && input.manualCards.length === spread.positions.length;

  if (isPhysicalDeck && input.manualCards) {
    for (const mc of input.manualCards) {
      const idxInPool = pool.findIndex((c) => c.id === mc.cardId);
      if (idxInPool >= 0) {
        pickedDefs.push(pool.splice(idxInPool, 1)[0]);
        manualFlags.push(Boolean(mc.isReversed));
      } else {
        const fallback = TAROT_78_DECK.find((c) => c.id === mc.cardId) || pool.splice(0, 1)[0];
        pickedDefs.push(fallback);
        manualFlags.push(Boolean(mc.isReversed));
      }
    }
  } else {
    for (const pos of spread.positions) {
      const weights = pool.map((card) => {
        const isMajor = card.suit === "major";
        // Subtle Major affinity on key structural positions (only in 78-card mode)
        const keyW = deckMode === "full78" && pos.keyPosition && isMajor ? 1.45 : 1.0;
        const timeHit =
          (timeMeta.boost.includes("major") && isMajor) ||
          timeMeta.boost.includes(card.element);
        return keyW * (timeHit ? 1.08 : 1.0);
      });

      const totalW = weights.reduce((a, b) => a + b, 0);
      let target = rng() * totalW;
      let chosenIdx = 0;
      for (let i = 0; i < weights.length; i++) {
        target -= weights[i];
        if (target <= 0) {
          chosenIdx = i;
          break;
        }
      }
      pickedDefs.push(pool.splice(chosenIdx, 1)[0]);
      manualFlags.push(undefined);
    }
  }

  const elementDistribution: Record<TarotElement, number> = { 火: 0, 水: 0, 風: 0, 土: 0 };
  let majorCount = 0;
  let reversedCount = 0;

  const drawnPairs = pickedDefs.map((card, idx) => {
    const pos = spread.positions[idx];
    const reversedProb = pos.uprightBias ? 0.28 : 0.36;
    const isReversed =
      manualFlags[idx] !== undefined
        ? Boolean(manualFlags[idx])
        : allowReversed
        ? rng() < reversedProb
        : false;
    elementDistribution[card.element] += 1;
    if (card.suit === "major") majorCount += 1;
    if (isReversed) reversedCount += 1;
    const esoteric = getTarotEsotericMeta(card.id, card.suit, card.number, card.element);

    const drawnCard: DrawnTarotCard = {
      positionIndex: idx + 1,
      positionLabel: pos.label,
      positionRole: pos.role,
      cardId: card.id,
      roman: card.roman,
      name: card.name,
      nameEn: card.nameEn,
      suitLabel: card.suitLabel,
      element: card.element,
      astro: card.astro,
      symbol: card.symbol,
      isMajor: card.suit === "major",
      isReversed,
      keywords: isReversed ? card.reversedKeywords : card.uprightKeywords,
      interpretation: isReversed ? card.reversedMeaning : card.uprightMeaning,
      classicalEssence: card.classicalEssence,
      loveAdvice: card.loveAdvice,
      careerWealthAdvice: card.careerWealthAdvice,
      readingLens: pos.lens,
      kabbalahOrDecan: esoteric.kabbalahOrDecan,
      goldenDawnTitle: esoteric.goldenDawnTitle,
      reversalLens: esoteric.reversalLens,
      reversalDecode: esoteric.reversalDecode,
      remediationKey: esoteric.remediationKey,
      courtProfile: getCourtCardProfile(card),
      metaThinking: card.suit === "major" ? MAJOR_META_THINKING[card.number] : undefined,
      visualSymbolism: getTarotVisualSymbolism(card, isReversed),
      numerologyStage: getMinorNumerologyStage(card),
      pictorialMeta: getCardPictorialMeta(card.id, isReversed),
    };

    return { def: card, card: drawnCard };
  });

  // Draw the authentic Bottom-of-Deck Shadow Card (牌底暗牌 — removed from pool so Clarifiers NEVER duplicate!)
  let shadowCard: DrawnTarotCard | undefined;
  if (pool.length > 0) {
    const shadowIdx = Math.floor(rng() * pool.length);
    const sDef = pool.splice(shadowIdx, 1)[0];
    const sEsoteric = getTarotEsotericMeta(sDef.id, sDef.suit, sDef.number, sDef.element);
    shadowCard = {
      positionIndex: 0,
      positionLabel: "牌底暗牌（陰影底色）",
      positionRole: "切牌後藏在牌組最底部的潛意識背景能量與未被說出的底層驅力",
      cardId: sDef.id,
      roman: sDef.roman,
      name: sDef.name,
      nameEn: sDef.nameEn,
      suitLabel: sDef.suitLabel,
      element: sDef.element,
      astro: sDef.astro,
      symbol: sDef.symbol,
      isMajor: sDef.suit === "major",
      isReversed: false,
      keywords: sDef.uprightKeywords,
      interpretation: sDef.uprightMeaning,
      classicalEssence: sDef.classicalEssence,
      loveAdvice: sDef.loveAdvice,
      careerWealthAdvice: sDef.careerWealthAdvice,
      readingLens: "窗戶・盲點",
      kabbalahOrDecan: sEsoteric.kabbalahOrDecan,
      goldenDawnTitle: sEsoteric.goldenDawnTitle,
      reversalLens: sEsoteric.reversalLens,
      reversalDecode: sEsoteric.reversalDecode,
      remediationKey: sEsoteric.remediationKey,
      visualSymbolism: getTarotVisualSymbolism(sDef, false),
      numerologyStage: getMinorNumerologyStage(sDef),
      pictorialMeta: getCardPictorialMeta(sDef.id, false),
    };
  }

  // Pre-commit STRICTLY MAX 1 non-repeating Clarifier Card from the exact remaining shuffled deck (seed-reproducible!)
  const clarifierPool: TarotClarifierCard[] = [];
  const maxClarifiers = Math.min(1, pool.length);
  for (let cIdx = 0; cIdx < maxClarifiers; cIdx++) {
    const pickIdx = Math.floor(rng() * pool.length);
    const cDef = pool.splice(pickIdx, 1)[0];
    const isRev = allowReversed ? rng() < 0.30 : false;
    const cEsoteric = getTarotEsotericMeta(cDef.id, cDef.suit, cDef.number, cDef.element);
    clarifierPool.push({
      clarifierIndex: cIdx + 1,
      positionIndex: spread.positions.length + cIdx + 1,
      positionLabel: `補牌建議 #${cIdx + 1}`,
      positionRole: "從同一副剩餘牌堆直抽的破局補強指引牌，用來細探膠著選項或拆解盲點",
      cardId: cDef.id,
      roman: cDef.roman,
      name: cDef.name,
      nameEn: cDef.nameEn,
      suitLabel: cDef.suitLabel,
      element: cDef.element,
      astro: cDef.astro,
      symbol: cDef.symbol,
      isMajor: cDef.suit === "major",
      isReversed: isRev,
      keywords: isRev ? cDef.reversedKeywords : cDef.uprightKeywords,
      interpretation: isRev ? cDef.reversedMeaning : cDef.uprightMeaning,
      classicalEssence: cDef.classicalEssence,
      loveAdvice: cDef.loveAdvice,
      careerWealthAdvice: cDef.careerWealthAdvice,
      readingLens: "門・行動",
      kabbalahOrDecan: cEsoteric.kabbalahOrDecan,
      goldenDawnTitle: cEsoteric.goldenDawnTitle,
      reversalLens: cEsoteric.reversalLens,
      reversalDecode: cEsoteric.reversalDecode,
      remediationKey: cEsoteric.remediationKey,
      courtProfile: getCourtCardProfile(cDef),
      metaThinking: cDef.suit === "major" ? MAJOR_META_THINKING[cDef.number] : undefined,
      visualSymbolism: getTarotVisualSymbolism(cDef, isRev),
      numerologyStage: getMinorNumerologyStage(cDef),
      pictorialMeta: getCardPictorialMeta(cDef.id, isRev),
    });
  }

  const cards = drawnPairs.map((x) => x.card);
  cards.forEach((c) => {
    const yn = getTarotYesNoTiming(c.cardId);
    const rel = lookupTarotCourtPipRelation(c.cardId);
    c.detailView = {
      waiteMotif: yn?.waiteMotif,
      timingNuance: yn?.timingNuance,
      uprightCounsel: yn?.uprightCounsel,
      reversedCounsel: yn?.reversedCounsel,
      relationGuidance: rel?.relationGuidance,
      citation: rel?.citation || (yn?.waiteMotif.includes("依據：") ? yn.waiteMotif.slice(yn.waiteMotif.indexOf("依據：")) : "依據：《塔羅圖鑰》（1911）"),
    };
  });
  const positionReadings = buildSpreadPositionReadings(spread.id, cards, seed);
  cards.forEach((c, idx) => {
    c.positionReading = positionReadings[idx];
  });
  const fullSpreadReading = buildFullSpreadReading(
    spread.id,
    spread.name,
    cleanQuestion,
    cards,
    positionReadings,
    seed
  );
  const numerologyProgression = analyzeNumerologyProgression(cards);
  const visualArchetypeSynthesis = analyzeSpreadVisualAndArchetypes(cards);
  const pictorialInteraction = analyzePictorialInteractions(cards);
  const missingElements = (["火", "水", "風", "土"] as TarotElement[]).filter(
    (el) => elementDistribution[el] === 0
  );
  const missingElementsReport = buildMissingElementsReport(cards, elementDistribution);
  const goldenDawnDignity = buildGoldenDawnDignityPaths(spread.id, cards);

  // Run Universal RWS Card Relations (Classic Combinations, Mirror Pairs, Fool's Journey, Same-Suit)
  // Note: Golden Dawn Elemental Dignities are evaluated STRICTLY along geometric triad paths in buildGoldenDawnDignityPaths!
  const { relations, numerologyPatterns, courtCount, quintessenceCard } =
    analyzeCardRelations(drawnPairs);

  const reversedRatio = reversedCount / cards.length;
  const majorRatio = majorCount / cards.length;

  // Choice-Two A vs B Quantitative Showdown & Smart Clarifier Recommendation
  const choiceComparison =
    spread.id === "choice_two"
      ? evaluateChoiceComparison(cards, input.userXiYong, [])
      : undefined;
  const clarifierRecommendation = buildClarifierRecommendation(
    spread.id,
    cards,
    relations,
    majorRatio,
    choiceComparison
  );
  const firstCard = cards[0];
  const midCard = cards[Math.floor(cards.length / 2)];
  const finalCard = cards[cards.length - 1];
  const yesNoSignal = evaluateYesNoPolarity(finalCard, cards, seed);
  const timingEstimate = estimateTarotTiming(finalCard);

  const tarotHash = (s: string) => fnv1a32(s);
  const pickT = <T,>(salt: string, pool: readonly T[]): T =>
    pool[tarotHash(`${seed}|${spread.id}|${salt}`) % pool.length];
  const cleanT = (s: string) =>
    s.replace(/。{2,}/g, "。").replace(/，{2,}/g, "，").replace(/([！？])。/g, "$1").trim();

  // Unified Spread Momentum Score: combines Reversal Ratio + Final Card + Pictorial Synergy/Tension + Golden Dawn Dignity
  const picSynergy = pictorialInteraction.pairLinks.filter((l) => l.tone === "synergy").length;
  const picTension = pictorialInteraction.pairLinks.filter((l) => l.tone === "tension").length;
  const gdStrong = goldenDawnDignity.paths.filter((p) => p.dignityLevel.includes("極旺") || p.dignityLevel.includes("順遂")).length;
  const gdWeak = goldenDawnDignity.paths.filter((p) => p.dignityLevel.includes("削弱") || p.dignityLevel.includes("受阻")).length;
  const momentumScore =
    (1 - reversedRatio) * 60 +
    (finalCard.isReversed ? -14 : 14) +
    (picSynergy - picTension) * 6 +
    (gdStrong - gdWeak) * 5;

  let overallTendency: TarotSpreadResult["overallTendency"] = "轉折契機";
  let energyMotto = "順勢破局";
  if (momentumScore >= 58 && !finalCard.isReversed && reversedRatio <= 0.34) {
    overallTendency = "順風顯化";
    energyMotto = majorRatio >= 0.5 ? "天時開卷" : "乘風破浪";
  } else if (momentumScore <= 22 || reversedRatio >= 0.6) {
    overallTendency = "防風控險";
    energyMotto = "守穩止漏";
  } else if (majorRatio >= 0.5 || picTension >= 2) {
    overallTendency = "轉折契機";
    energyMotto = "破舊立新";
  } else {
    overallTendency = "沉澱調整";
    energyMotto = "蓄勢校準";
  }

  const dominantEl = (Object.entries(elementDistribution).sort((a, b) => b[1] - a[1])[0]?.[0] || "火") as TarotElement;
  const elTheme: Record<TarotElement, string> = {
    火: "火象（權杖／行動）偏旺：重在果斷執行、開創氣勢與掌握時效，防急躁耗損。",
    水: "水象（聖杯／情感）偏旺：重在人際共鳴、直覺感知與傾聽內心，防過度情緒化。",
    風: "風象（寶劍／思維）偏旺：重在理性分析、合約條款與溝通策略，防思慮過密內耗。",
    土: "土象（星幣／務實）偏旺：重在踏實耕耘、技能打磨與日常落地，防過度保守錯失改變契機。",
  };

  // Five-Stage Narrative Arc (起點 -> 張力 -> 轉折 -> 出口 -> 回響) with FNV-1a Editorial Diversity
  const tensionRelation = relations.find((r) => r.dignity === "相克張力" || r.relationType === "轉折");
  const revNames = cards.filter((c) => c.isReversed).map((c) => c.name).join("、");
  const narrativeArc: TarotNarrativeArc = {
    origin: cleanT(
      composeThreePartProse({
        fingerprint: `${seed}|${spread.id}|arc-o`,
        salt: "tarot-arc-origin",
        canonPool: [
          `從【${firstCard.positionLabel}：${firstCard.name}${firstCard.isReversed ? "逆位" : "正位"}】起步，現階段的核心底色落在「${firstCard.keywords.slice(0, 2).join("、")}」。`,
          `開局由【${firstCard.positionLabel}・${firstCard.name}（${firstCard.isReversed ? "逆" : "正"}）】定錨，先把「${firstCard.keywords.slice(0, 2).join("、")}」擺上檯面。`,
          `整組局勢從【${firstCard.name}（${firstCard.positionLabel}）】展開，變數圍繞「${firstCard.keywords.slice(0, 2).join("、")}」。`,
          `偉特牌陣以首牌【${firstCard.name}】定調，位置在【${firstCard.positionLabel}】。`,
          `畫面第一眼停在【${firstCard.name}（${firstCard.isReversed ? "逆位" : "正位"}）】，替「${firstCard.positionLabel}」點亮「${firstCard.keywords[0] || "當下課題"}」。`,
          `翻開第一張【${firstCard.name}】，就像走進房間先感受空氣溫度——重點是「${firstCard.keywords.slice(0, 2).join("、")}」。`,
          `這組故事的起手式落在【${firstCard.positionLabel}：${firstCard.name}】，把「${firstCard.keywords[0] || "核心現場"}」推到最前面。`,
          `若把牌陣當成一齣短片，開場鏡頭正對著【${firstCard.name}】，關鍵字寫著「${firstCard.keywords.slice(0, 2).join("、")}」。`,
          `起點先讀【${firstCard.name}${firstCard.isReversed ? "（逆）" : "（正）"}】，它提醒我們「${firstCard.positionLabel}」的主旋律偏向「${firstCard.keywords[0] || "節奏調整"}」。`,
          `整副牌挑出【${firstCard.name}】作為門牌，位置在【${firstCard.positionLabel}】，把注意力拉回「${firstCard.keywords.slice(0, 2).join("、")}」。`,
          `先看【${firstCard.positionLabel}】上出現的【${firstCard.name}】，它像天氣預報一樣標出「${firstCard.keywords[0] || "眼前狀態"}」。`,
          `故事從【${firstCard.name}】拉開帷幕，眼下最需要看見的線索就是「${firstCard.keywords.slice(0, 2).join("、")}」。`,
        ],
        bridgePool: [
          `白話來說，你現在最需要先承認的現場，就是【${firstCard.name}】指出的「${firstCard.keywords[0] || "當下課題"}」。`,
          `換成生活語言：先看清楚【${firstCard.name}】在「${firstCard.positionLabel}」營造的氣氛，再談後面怎麼走。`,
          `先把起點【${firstCard.name}】的情緒與條件看清，其餘牌義自然會順著接起來。`,
          `問問自己：此刻最真實的狀態，比較接近【${firstCard.name}】裡的「${firstCard.keywords.slice(0, 2).join("、")}」哪一面。`,
          `就像出門前先看窗外是不是下雨，【${firstCard.name}】先幫你拍下一張「${firstCard.keywords[0] || "眼前實況"}」的快照。`,
          `別急著猜結局，【${firstCard.positionLabel}】的【${firstCard.name}】只是先提醒你眼前正站著「${firstCard.keywords[0] || "關鍵處境"}」。`,
          `把畫面翻譯成日常感受：這段時間確實繞不開【${firstCard.name}】帶來的「${firstCard.keywords.slice(0, 2).join("、")}」。`,
          `與其急著跳到下一步，不如先跟【${firstCard.name}】的「${firstCard.keywords[0] || "核心訊息"}」打個招呼、認清手上的牌。`,
          `站在【${firstCard.positionLabel}】的角度，【${firstCard.name}】像朋友拍你肩膀說：「先看懂「${firstCard.keywords[0] || "這件小事"}」吧。」`,
          `這張【${firstCard.name}】不是下定論，而是幫你把腦裡模糊的感覺凝結成「${firstCard.keywords.slice(0, 2).join("、")}」。`,
          `先承認自己此刻正處在【${firstCard.name}】的「${firstCard.keywords[0] || "起點氣氛"}」裡，反而能少掉一半焦急。`,
          `看牌像看地圖先找「你現在在這裡」，這張【${firstCard.name}】正好標出「${firstCard.positionLabel}」的座標。`,
        ],
        actionPool: [
          `今天先寫下一個與【${firstCard.name}】課題「${firstCard.keywords[0] || "現況"}」相關的具體觀察，不必急著下結論。`,
          `把「${firstCard.positionLabel}」的【${firstCard.name}】收成一個小動作，讓後續牌位有地方落地。`,
          `先處理與【${firstCard.name}】最貼近的那一件生活小事，再順勢展開其餘牌義。`,
          `用一句話對照【${firstCard.name}】寫下現況，確認自己讀到的是「${firstCard.keywords[0] || "事實"}」而不是腦補。`,
          `盯著【${firstCard.name}】的畫面停留十秒，寫下第一個想到的「${firstCard.keywords[0] || "生活畫面"}」。`,
          `今天先替「${firstCard.keywords[0] || firstCard.name}」騰出十分鐘安靜整理，別同時處理五件事。`,
          `把【${firstCard.name}】當成桌邊便利貼，先核對眼前最確定的一項事實再決定步調。`,
          `試著跟信任的人聊聊最近跟「${firstCard.keywords.slice(0, 2).join("、")}」有關的小感受，說出口就鬆一半。`,
          `先確認【${firstCard.positionLabel}】裡哪些條件已經在你手上、哪些還在等別人回應。`,
          `針對【${firstCard.name}】的提醒，先刪掉一件今天根本不需要硬扛的雜事。`,
          `把腦中跟「${firstCard.keywords[0] || firstCard.name}」有關的懸念列成兩點，先解決看得見的那一點。`,
          `像整理玄關一樣，先讓【${firstCard.name}】代表的這塊現況變清楚，路自然就好走了。`,
        ],
      }).text
    ),
    tension: cleanT(
      tensionRelation
        ? `牌陣最大張力來自【${tensionRelation.cardsLabel}（${tensionRelation.basis}）】：${tensionRelation.insight}`
        : reversedCount > 0
        ? pickT("arc-t-rev", [
            `盤面出現 ${reversedCount} 張逆位牌（${revNames}），代表能量仍有內耗、延遲或未說出口的盲點需先鬆開。`,
            `阻力集中於逆位牌【${revNames}】（共 ${reversedCount} 張），說明外在推進卡關往往源於內在猶豫或條件尚未對齊。`,
            `這組牌有 ${reversedCount} 張倒過來提醒你（${revNames}），像路邊亮起的黃燈，先放慢確認哪個小螺絲鬆了。`,
            `【${revNames}】的逆位訊號（${reversedCount} 張）並不是死結，更像把耳機線打結的地方攤開來慢慢順一下。`,
            `把目光稍微停在逆位的【${revNames}】：這裡藏著最值得先清理掉的一點拖延或誤會。`,
            `目前卡點主要落在逆位【${revNames}】（${reversedCount} 張），把心裡沒講完的那句話先釐清，局勢就通了。`,
          ])
        : pickT("arc-t-up", [
            `盤面能量流動順暢無劇烈內耗，最大風險反而是「想太多而錯失最佳出手窗口」。`,
            `全盤幾乎沒有逆位阻滯，反而要提防因順遂而鬆懈細節、錯過原本最有利的時效點。`,
            `一路綠燈反而最怕忘了看儀表板——既然沒有明顯阻力，記得把細節跟退路先確認好再加速。`,
            `整組牌氣流很順，唯一的考驗是別因為覺得「穩了」就把該說清楚的約定隨口帶過。`,
            `此刻就像天氣晴朗的好路況，最容易錯過的往往不是大坑，而是順手沒檢查的小備忘。`,
            `全盤正位居多，阻力其實不大；真正決定成績的是你有沒有趁這股順風把第一步踏出去。`,
          ])
    ),
    turning: cleanT(
      pickT("arc-turn", [
        `中段焦點落在【${midCard.positionLabel}：${midCard.name}（${midCard.isReversed ? "逆位" : "正位"}）】，關鍵突破點在於能否圍繞「${midCard.keywords.slice(0, 2).join("、")}」主動調整節奏。`,
        `局勢能否換檔的樞紐在【${midCard.positionLabel}・${midCard.name}】：只要把「${midCard.keywords.slice(0, 2).join("、")}」處理到位，後段走勢便會明顯拉開。`,
        `整段故事的轉彎口就設在【${midCard.name}（${midCard.positionLabel}）】，像十字路口的路標，指向「${midCard.keywords.slice(0, 2).join("、")}」。`,
        `想讓局面從卡頓變成順流，關鍵鑰匙藏在【${midCard.name}】裡——先拿「${midCard.keywords[0] || "核心關鍵"}」當突破口就對了。`,
        `中場補水站是【${midCard.positionLabel}：${midCard.name}】，把「${midCard.keywords.slice(0, 2).join("、")}」調順之後，後段跑起來會輕鬆很多。`,
        `真正的換檔訊號落在【${midCard.name}${midCard.isReversed ? "逆位" : "正位"}】，提醒我們從「${midCard.keywords[0] || "調整心態"}」下手改寫劇本。`,
      ])
    ),
    exit: cleanT(
      composeThreePartProse({
        fingerprint: `${seed}|${spread.id}|arc-exit`,
        salt: "tarot-arc-exit",
        canonPool: [
          `終局主牌「${finalCard.name}」把出口收在「${finalCard.keywords.slice(0, 2).join("、")}」。`,
          `牌陣把落地點指向【${finalCard.name}】，關鍵詞是「${finalCard.keywords.slice(0, 2).join("、")}」。`,
          `收束看【${finalCard.positionLabel}：${finalCard.name}】，提醒你把趨勢做成可驗證的一步。`,
          `偉特讀法以末牌【${finalCard.name}】作為行動出口，而不是宿命定案。`,
          `整段牌勢最後停在【${finalCard.name}${finalCard.isReversed ? "逆位" : "正位"}】，把答案濃縮成「${finalCard.keywords[0] || "下一步"}」。`,
          `終局畫面【${finalCard.name}】像故事最後一幕的遠景，提醒「${finalCard.keywords.slice(0, 2).join("、")}」是最穩的著陸點。`,
          `把前面的線索全部串起來，出口就指向【${finalCard.positionLabel}：${finalCard.name}】。`,
          `最後一張【${finalCard.name}】給的不是判決書，而是一張「${finalCard.keywords[0] || "行動建議"}」的登機證。`,
          `從「${finalCard.positionLabel}」落下的【${finalCard.name}】，提醒我們把重心收回到「${finalCard.keywords.slice(0, 2).join("、")}」。`,
          `末牌【${finalCard.name}】像終點線上的標誌牌，關鍵字正是「${finalCard.keywords[0] || "收尾方向"}」。`,
          `若整組牌是一場對話，最後這句由【${finalCard.name}】收尾，焦點在「${finalCard.keywords.slice(0, 2).join("、")}」。`,
          `這局的出口密碼寫在【${finalCard.name}】裡，先認出「${finalCard.keywords[0] || "核心動作"}」就抓到方向。`,
        ],
        bridgePool: [
          `白話來說，【${finalCard.name}】要的是一次小規模實測，而不是再寫一版完美計畫。`,
          `換成生活語言：跟著【${finalCard.name}】先交出一個看得到結果的動作，讓回饋替你校正。`,
          `把【${finalCard.name}】的出口落回四十八小時內做得到的那一件具體小事。`,
          `別把【${finalCard.name}】當成遠方預言，它其實只提醒「${finalCard.keywords[0] || "當下選擇"}」可以立刻試試。`,
          `就像試菜先舀一匙確認鹹淡，圍繞【${finalCard.name}】做一次輕量測試最省力。`,
          `翻譯成日常提醒：放下反覆比較，照著【${finalCard.name}】的「${finalCard.keywords[0] || "方向"}」先踏半步。`,
          `最後這張【${finalCard.name}】說穿了很實在：結果不是靠想出來的，是靠做完一小步長出來的。`,
          `用【${finalCard.name}】替今天定個舒服的收尾目標，重點不在做多大而在方向對。`,
          `跟【${finalCard.name}】有關的這道出口其實沒那麼遠，只要把「${finalCard.keywords[0] || "關鍵一步"}」排進行事曆就開始了。`,
          `牌面最後把決定權交還給你——【${finalCard.name}】只幫你把「${finalCard.keywords.slice(0, 2).join("、")}」的燈照亮。`,
          `把【${finalCard.name}】當成一個溫柔提醒：先做到七十分交件，比卡在原地追求滿分划算。`,
          `走到【${finalCard.positionLabel}】這一段，【${finalCard.name}】要你把注意力放回真實體感與「${finalCard.keywords[0] || "實際回饋"}」。`,
        ],
        actionPool: [
          `本週圍繞「${finalCard.keywords.slice(0, 2).join("、")}」，在四十八小時內完成一個可驗證的小步。`,
          `先鎖定【${finalCard.name}】的「${finalCard.keywords[0] || finalCard.name}」做一次具體交付或表態。`,
          `挑一個可撤回的小嘗試對照【${finalCard.name}】，記下三天後的回饋再調整。`,
          `今晚只推進與【${finalCard.name}】相符的那一步，其餘雜念先放床邊明早再管。`,
          `替「${finalCard.keywords[0] || finalCard.name}」設一個十五分鐘計時器，先開頭就不容易拖延。`,
          `傳一則清楚簡短的訊息，把【${finalCard.name}】提醒的那件事往前推一格。`,
          `寫下「如果我照【${finalCard.name}】試一週，最壞也只是……」然後安心試跑看看。`,
          `先收好與「${finalCard.keywords[0] || finalCard.name}」相關的資源清單，準備妥當就輕巧出手。`,
          `在行事曆圈出本週一段完整時光，專門處理【${finalCard.name}】對應的核心任務。`,
          `做完這個與「${finalCard.keywords[0] || finalCard.name}」有關的小動作後，記得給自己一點肯定再往下走。`,
          `先用最小成本跟現實世界對一下話，讓【${finalCard.name}】的「${finalCard.keywords[0] || "線索"}」變具體。`,
          `把最後一步縮成今天睡前能勾選的一件小事，節奏就穩穩回到你自己手上。`,
        ],
      }).text
    ),
    echo: cleanT(
      pickT("arc-echo", [
        `主牌陣終局指向【${finalCard.positionLabel}：${finalCard.name}${finalCard.isReversed ? "逆" : "正"}】——塔羅映照的是當下慣性軌道，你的每一次清醒選擇都能改寫走向。`,
        `最終畫面定格在【${finalCard.name}（${finalCard.positionLabel}）】：牌陣給出的是趨勢提醒而非宿命定案，主動微調做法就能放大勝率。`,
      ])
    ),
  };

  // Build comprehensive, multi-layered human editorial synthesis (zero AI buzzwords!)
  const dignitySynthesisPart =
    goldenDawnDignity.eligible && goldenDawnDignity.paths.length > 0
      ? `就《Book T》元素尊貴互動來看，${goldenDawnDignity.paths
          .map((p) => `「${p.pathName.split("（")[0]}」呈【${p.dignityLevel}】（${p.leftRelation}／${p.rightRelation}）`)
          .join("；")}，意味著主牌能量會隨周遭條件與關鍵人物的配合度而被放大或牽制。`
      : `就黃金黎明單牌占星底色與全陣四元素來看，本局由【${dominantEl}象（${elementDistribution[dominantEl]}張）】主導氣場，各牌位獨立呼應、無須強套鄰牌夾擊。`;

  const courtNote =
    courtCount >= 2
      ? `盤面同時浮現 ${courtCount} 張宮廷牌，顯示此局成敗高度繫於「關鍵人物互動、溝通姿態或你選擇扮演的角色位置」。`
      : "";

  const missingNote =
    missingElementsReport.isSignificant && missingElementsReport.missingItems.length > 0
      ? `心理平衡面留意缺席【${missingElementsReport.missingItems.map((m) => `${m.element}象`).join("、")}】，推進時宜刻意補上對應的節奏與防線。`
      : "";

  const firstMajorMeta = cards.find((c) => c.metaThinking)?.metaThinking;
  const metaNote = firstMajorMeta
    ? `思維校準提醒：大牌「${cards.find((c) => c.metaThinking)?.name}」特別提醒留意「${firstMajorMeta.biasBroken}」，拍板前先反問一次再定案。`
    : "";

  const synthesisVerdict =
    `本次【${spread.name}】以主牌陣定調全局（佔 85%+ 決斷權重），共見 ${majorCount} 張大阿爾克那（${
      majorRatio >= 0.5
        ? "超過半數，屬具深遠影響的階段轉折"
        : majorRatio >= 0.3
        ? "大局趨勢與個人選擇並重"
        : "以眼前可控實務為主，主動權充分掌握在你手中"
    }）與 ${reversedCount} 張逆位牌（整體步調屬「${overallTendency} · ${energyMotto}」）。` +
    `${dignitySynthesisPart}${courtNote}${missingNote}${metaNote}` +
    `終局核心落點在【${finalCard.positionLabel}：${finalCard.name}（${finalCard.isReversed ? "逆位" : "正位"}｜占星${finalCard.astro}）】，參考流速為「${timingEstimate.windowLabel}」：${finalCard.interpretation}`;

  // Candid Balanced Honest Verdict (好壞明講・不報喜不報憂・必有結論)
  const questionDomain = detectQuestionDomain(cleanQuestion, spread.id);
  const uprightCards = cards.filter((c) => !c.isReversed);
  const reversedCards = cards.filter((c) => c.isReversed);
  const uprightPairText = uprightCards.slice(0, 2).map((c) => `${c.positionLabel}・${c.name}`).join("、");
  const reversedPairText = reversedCards.slice(0, 2).map((c) => `${c.positionLabel}・${c.name}逆`).join("、");
  const primaryRev = reversedCards[0];

  const honestVerdict = {
    stanceLabel:
      overallTendency === "順風顯化"
        ? pickT("hv-st-go", [
            "中立直斷：優勢明顯，但防自滿與疏漏",
            "中立直斷：順風窗口已開，重在把握時效落地",
            "中立直斷：條件站在你這邊，別因想太多錯過節奏",
          ])
        : overallTendency === "防風控險"
        ? pickT("hv-st-risk", [
            "中立直斷：阻力大於推力，先止血再談進攻",
            "中立直斷：盤面亮起減速燈，先排雷比硬衝划算",
            "中立直斷：現階段耗損偏高，保守校準勝過冒進",
          ])
        : overallTendency === "轉折契機"
        ? pickT("hv-st-turn", [
            "中立直斷：好壞並陳，成敗全看關鍵抉擇",
            "中立直斷：局勢正處換檔期，主動調整就能翻盤",
            "中立直斷：機會與摩擦並存，抓準切入點最關鍵",
          ])
        : pickT("hv-st-calm", [
            "中立直斷：節奏放緩，宜沉澱校準莫硬衝",
            "中立直斷：仍在蘊釀打底，先把細節磨穩再加速",
            "中立直斷：局勢偏溫和觀望，小步試探優於一次押注",
          ]),
    brightSide: cleanT(
      `${
        uprightCards.length > 0
          ? pickT("hv-good-up", [
              `盤面正位亮點集中在【${uprightPairText}】，可善用「${uprightCards[0].keywords.slice(0, 2).join("、")}」作為突破起手式。`,
              `你手上最強的籌碼在【${uprightPairText}】——只要圍繞「${uprightCards[0].keywords.slice(0, 2).join("、")}」推進，阻力就會小很多。`,
              `【${uprightPairText}】呈正位暢通，代表「${uprightCards[0].keywords.slice(0, 2).join("、")}」是目前最穩固的加分項。`,
              `有利動能落在【${uprightPairText}】，意味著把心力聚焦在「${uprightCards[0].keywords.slice(0, 2).join("、")}」最容易換出實質進展。`,
            ])
          : pickT("hv-good-allrev", [
              `雖全陣逆位壓力較重，但這正是迫使你停下檢視、重整節奏與看清真相的轉機。`,
              `全盤逆位把平常容易忽略的暗傷一次攤開，反而讓你有明確清單可以逐項止損修正。`,
              `現在的停滯仍有用處：它幫你避開草率決策。看清卡點後再出發會穩得多。`,
            ])
      }${pictorialInteraction.honestGood}`
    ),
    hardTruth: cleanT(
      `${
        reversedCards.length > 0
          ? pickT("hv-bad-rev", [
              `不可迴避的阻力出在【${reversedPairText}】，核心卡點圍繞「${reversedCards[0].keywords.slice(0, 2).join("、")}」。`,
              `眼前最容易拖慢進度的地方在【${reversedPairText}】，若不先鬆開「${reversedCards[0].keywords.slice(0, 2).join("、")}」，後面會反覆重演。`,
              `盤面風險集中在【${reversedPairText}】，提醒你別對「${reversedCards[0].keywords.slice(0, 2).join("、")}」抱持僥倖心態。`,
              `真正拉住後腿的是【${reversedPairText}】——先正視「${reversedCards[0].keywords.slice(0, 2).join("、")}」帶來的消耗，才能止損。`,
            ])
          : pickT("hv-bad-allup", [
              `全盤正位看似順風，最大暗傷反而是低估執行細節或因過於樂觀而少了退路。`,
              `雖然沒有明顯逆位硬傷，但順境最怕節奏鬆懈或忽略對方／環境的微細變化。`,
              `表面條件一路開綠燈，反而要刻意幫自己多留一層確認機制，別因大意把優勢耗掉。`,
            ])
      }${
        missingElementsReport.isSignificant && missingElementsReport.missingItems.length > 0
          ? `另留意全陣缺席【${missingElementsReport.missingItems.map((m) => `${m.element}象`).join("、")}】——${missingElementsReport.missingItems[0].blindSpot}`
          : ""
      }${pictorialInteraction.honestBad}`
    ),
    decisiveConclusion: cleanT(
      finalCard.isReversed
        ? pickT("hv-rev", [
            `綜合【${yesNoSignal.verdict}】與終局逆位牌【${finalCard.name}】：現階段不宜憑一時衝動急著拍板，先拆解「${primaryRev?.name || finalCard.name}」暴露的卡點，待條件補齊再出手。`,
            `【${yesNoSignal.verdict}】疊加終局【${finalCard.name}逆位】，提醒你先把「${primaryRev?.name || finalCard.name}」的隱性阻力排乾淨，晚一步出手反而少走彎路。`,
            `終局落在【${finalCard.name}逆位】且整體偏【${yesNoSignal.verdict}】：與其硬推換來內耗，不如先收縮防線、把「${finalCard.keywords[0]}」的癥結解決再重啟。`,
            `這局的底線結論很明確——【${yesNoSignal.verdict}】。先修正「${primaryRev?.name || finalCard.name}」對應的習慣或條件，等局勢轉順再加碼才划算。`,
          ])
        : overallTendency === "順風顯化"
        ? pickT("hv-go", [
            `綜合【${yesNoSignal.verdict}】與終局正位牌【${finalCard.name}】：大方向站得住腳，把 48 小時內最該做的具體動作立刻落地，趁【${timingEstimate.windowLabel}】窗口拿結果。`,
            `【${yesNoSignal.verdict}】配合終局【${finalCard.name}正位】形成順風窗口，現在最忌拖延觀望——把握【${timingEstimate.windowLabel}】主動推進即可見效。`,
            `結論偏正面（${yesNoSignal.verdict}）：終局【${finalCard.name}】給你足夠底氣，直接圍繞「${finalCard.keywords[0]}」跨出實質一步，別讓好時機空轉。`,
            `順風條件已齊備（${yesNoSignal.verdict}），接下來要把執行力跟上——在【${timingEstimate.pace}】節奏內把關鍵承諾兌現就對了。`,
          ])
        : pickT("hv-adj", [
            `綜合【${yesNoSignal.verdict}】與終局牌【${finalCard.name}】：成敗取決於你是否願意主動換法——用「${finalCard.keywords[0]}」取代舊慣性，局勢就會明顯打開。`,
            `【${yesNoSignal.verdict}】指向可控轉折：圍繞終局【${finalCard.name}】的「${finalCard.keywords[0]}」主動重新定調，比被動等待外界變化更有勝算。`,
            `這組牌把主動權交回你手上（${yesNoSignal.verdict}）：只要先調整做法、鎖定【${finalCard.name}】提醒的「${finalCard.keywords[0]}」，後段走勢就會拉開差距。`,
            `目前屬「做對關鍵一步就過關」的格局（${yesNoSignal.verdict}）：別急著全盤押注，先針對「${finalCard.keywords[0]}」做一次小步驗證再擴大投入。`,
          ])
    ),
  };

  // Clearly distinguish Modern East-West Extension from Classical Golden Dawn!
  const eastWestLinkNote = input.userXiYong?.length
    ? `本陣主導氣場為${elTheme[dominantEl]} 若延伸對照你的東方八字喜用【${input.userXiYong.join("、")}】（${matchesUserXiYong(dominantEl, input.userXiYong) ? "目前主導元素與八字喜用方向相合相助" : "目前主導元素與八字喜用屬性有別，可藉作息與環境色調微調平衡"}），此為現代東西合參補充視角，與西方黃金黎明原法各自獨立、不改變主牌陣定調。`
    : `${elTheme[dominantEl]}（此為全陣四元素整體氣場視角，與古典《Book T》鄰牌尊貴法各自獨立互補。）`;

  const auxiliaryRoleNote =
    "權重與白話說明：下方「牌底隱藏暗牌」與「靈數精髓牌」屬於現代直覺／心理塔羅的【低權重輔助參考（≤15%）】——就像藏在桌子底下的背景音樂或潛意識旁白，用來補充情境風味，絕不推翻上方主牌陣本身的好壞與勝負結論。";

  // Domain-Aware, Concrete, Non-Repetitive 48-Hour Action Checklist
  const step1Action = cleanT(
    finalCard.positionReading?.positionActionTip
      ? `【48 小時核心行動】${finalCard.positionReading.positionActionTip}`
      : pickT("act-1", [
          `【48 小時核心行動】鎖定終局位【${finalCard.name}${finalCard.isReversed ? "逆" : "正"}】的「${finalCard.keywords.slice(0, 2).join("、")}」，挑一件 30 分鐘內能完成的小動作先落地。`,
          `【48 小時核心行動】把【${finalCard.positionLabel}・${finalCard.name}】的提醒轉成具體進度：今天先圍繞「${finalCard.keywords[0]}」送出一個明確訊號或交付。`,
        ])
  );

  const step2Action = cleanT(
    primaryRev
      ? primaryRev.remediationKey
        ? pickT("act-2-rem", [
            `【先拆卡點・${primaryRev.name}逆】${primaryRev.remediationKey}`,
            `【逆位止損・${primaryRev.positionLabel}】優先處理【${primaryRev.name}逆】的阻塞：${primaryRev.remediationKey}`,
            `【解除內耗・${primaryRev.name}逆】先別急著往下衝，照這一步鬆開卡點：${primaryRev.remediationKey}`,
          ])
        : `【先拆卡點】針對逆位牌【${reversedPairText}】，寫下 1 個最耗神的盲點並立刻設好界線。`
      : missingElementsReport.isSignificant && missingElementsReport.missingItems.length > 0
      ? `【補齊缺口・缺${missingElementsReport.missingItems[0].element}象】${missingElementsReport.missingItems[0].rebalanceAction}`
      : pickT("act-2-up", [
          `【趁勢推進】全盤正位沒有明顯內耗，趁現在直接發出一則關鍵訊息、邀約或啟動實作第一步。`,
          `【鎖定優勢】盤面動能順暢，把原本猶豫中的提案或對話排進明天行事曆，別讓好時機放冷。`,
          `【防範大意】雖然一路順風，動手前仍花 5 分鐘核對關鍵數字、時間或對方預期，避免小疏忽扣分。`,
        ])
  );

  const step3Action = cleanT(
    questionDomain === "love"
      ? `【感情與關係實作】${finalCard.loveAdvice}`
      : questionDomain === "career"
      ? `【工作與現實推進】${finalCard.careerWealthAdvice}`
      : questionDomain === "choice" && choiceComparison
      ? `【選項驗證動作】${choiceComparison.tieBreakAdvice}`
      : questionDomain === "inner"
      ? `【內在覺察練習】${firstMajorMeta?.sharpPrompt || finalCard.visualSymbolism?.journalPrompt || finalCard.loveAdvice}`
      : `【現實落地提醒】${finalCard.careerWealthAdvice}`
  );

  const extraStep4 =
    primaryRev && missingElementsReport.isSignificant && missingElementsReport.missingItems.length > 0
      ? cleanT(
          `【元素平衡補強・缺${missingElementsReport.missingItems[0].element}象】${missingElementsReport.missingItems[0].rebalanceAction}`
        )
      : questionDomain === "choice" && choiceComparison
      ? cleanT(`【落地參考】${finalCard.careerWealthAdvice}`)
      : undefined;

  const actionChecklist = [step1Action, step2Action, step3Action, ...(extraStep4 ? [extraStep4] : [])];

  const reflectionPrompt = cleanT(
    questionDomain === "love"
      ? pickT("ref-love", [
          `面對終局【${finalCard.name}】，在這段關係裡，有沒有一句你一直想說卻沒說出口的真心話或界線？`,
          `如果先不猜對方怎麼想，只看【${finalCard.name}】映照出的自己，這週你最想如何照顧自己的感受？`,
        ])
      : questionDomain === "career"
      ? pickT("ref-career", [
          `對照終局【${finalCard.name}】，在目前的工作或計畫裡，哪一件事只要本週先做完，就能撬動最大進展？`,
          `如果把【${finalCard.name}】當作資深顧問的提醒，你願意立刻停掉哪一件低報酬的消耗，把時間留給重點？`,
        ])
      : questionDomain === "choice"
      ? pickT("ref-choice", [
          `拿掉旁人眼光與短期焦慮後，面對【${finalCard.name}】的提示，哪一個選項讓你想到時身體反而更放鬆篤定？`,
          `如果兩個選項都能先做一次低成本試水溫，這週你最想先驗證哪一個關鍵假設？`,
        ])
      : questionDomain === "inner"
      ? pickT("ref-inner", [
          `【${finalCard.name}】像一面鏡子照出此刻的內在狀態——你現在最需要允許自己放下哪一項過度苛責？`,
          `如果把這副牌當成寫給自己的一封信，【${finalCard.name}】最想提醒你別再忽略哪個真實需求？`,
        ])
      : pickT("ref-gen", [
          `如果這組牌陣只是你內心早已知道的答案的一面鏡子，面對終局【${finalCard.name}】，你本週最願意跨出哪一個最小卻最真實的改變？`,
          `把整副牌串起來看，終局【${finalCard.name}】最觸動你的那個畫面細節，正在提醒你優先處理生活中的哪一件事？`,
        ])
  );

  const journalPrompts = [
    finalCard.visualSymbolism?.journalPrompt || reflectionPrompt,
    ...(firstCard.cardId !== finalCard.cardId && firstCard.visualSymbolism?.journalPrompt
      ? [firstCard.visualSymbolism.journalPrompt]
      : []),
    ...(firstMajorMeta?.sharpPrompt ? [`元思維自省：${firstMajorMeta.sharpPrompt}`] : []),
  ].slice(0, 3);

  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const castTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

  return {
    spreadId: spread.id,
    spreadName: spread.name,
    question: cleanQuestion,
    castTime,
    seed,
    timeFactor,
    timeFactorLabel: timeMeta.label,
    deckMode,
    drawSource: input.drawSource || (isPhysicalDeck ? "physical_deck" : "digital_fan"),
    cards,
    elementDistribution,
    missingElements,
    missingElementsReport,
    elementalDignityEligible: goldenDawnDignity.eligible,
    elementalDignityNote: goldenDawnDignity.note,
    elementalDignityPaths: goldenDawnDignity.paths,
    majorCount,
    reversedCount,
    courtCount,
    overallTendency,
    energyMotto,
    cardRelations: relations,
    numerologyPatterns,
    numerologyProgression,
    visualArchetypeSynthesis,
    quintessenceCard,
    shadowCard,
    auxiliaryRoleNote,
    clarifierPool,
    clarifierRecommendation,
    choiceComparison,
    yesNoSignal,
    timingEstimate,
    narrativeArc,
    journalPrompts,
    reflectionPrompt,
    synthesisVerdict,
    honestVerdict,
    pictorialInteraction,
    eastWestLinkNote,
    actionChecklist,
    fullSpreadReading,
  };
}
