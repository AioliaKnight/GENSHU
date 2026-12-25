/**
 * GENSHU · 玄樞 — Living-Chart RPG v2 Phase 1: 12-Palace Story & Chart-Aware Psychometric Engine
 *
 * Pure deterministic TypeScript (DOM-free, Next.js-free):
 * - Maps all 52 real psychometric items (15 OCEAN + 24 JUNG8 + 13 DECISION) across the 12 ZiWei Palaces
 *   with zero duplicates and zero orphaned items (Prologue anchor: j9, o1 in 命宮).
 * - Builds a live ProtagonistStoryContext from the user's actual BaZi Day Master, Western Sun/Ascendant,
 *   Human Design Type/Strategy, ZiWei Palace Major Stars, and calibrated psychometric profile — laying
 *   the extensible data foundation for future chart-driven personalized RPG storylines.
 */

import type { UnifiedAnalysisResponse } from "../../types";
import {
  DECISION_ITEMS,
  JUNG8_ITEMS,
  OCEAN_ITEMS,
  type DecisionScenarioItem,
  type JungScenarioItem,
  type OceanItem,
  type PsychSuiteAnswers,
  type PsychSuiteEvaluation,
} from "./psychometricLabSuiteEngine";

export type StorySpiritId = "xuanhu" | "yaoni" | "shuhe";

export interface StorySpiritMeta {
  id: StorySpiritId;
  name: string;
  role: string;
  voiceTag: string;
  artworkSrc: string;
}

export const STORY_SPIRITS: Record<StorySpiritId, StorySpiritMeta> = {
  xuanhu: {
    id: "xuanhu",
    name: "玄小狐",
    role: "排日節奏・星河引路",
    voiceTag: "嚶鳴",
    artworkSrc: "/hero/genshu-hero-inkgold-xuanhu.svg",
  },
  yaoni: {
    id: "yaoni",
    name: "曜猊",
    role: "守門護盤・人際與心力",
    voiceTag: "低吟",
    artworkSrc: "/hero/genshu-hero-inkgold-yaoni.svg",
  },
  shuhe: {
    id: "shuhe",
    name: "樞鶴",
    role: "落子佈局・時辰與選擇",
    voiceTag: "清鳴",
    artworkSrc: "/hero/genshu-hero-inkgold-shuhe.svg",
  },
};

export type PalacePsychRef =
  | { kind: "ocean"; id: string }
  | { kind: "jung8"; id: string }
  | { kind: "decision"; id: string };

export interface PalaceStoryRoom {
  id: string;
  /** Keywords matched against ZiWei palace.name */
  palaceKeys: string[];
  palaceLabel: string;
  plainTitle: string;
  plainSubtitle: string;
  spiritId: StorySpiritId;
  financePending?: boolean;
  /** 4–5 psychometric items woven into this room's dialogue */
  questionRefs: PalacePsychRef[];
}

/**
 * Complete 52-question partition across the 12 ZiWei Palaces:
 * OCEAN (15) + JUNG8 (24) + DECISION (13) = 52 items, zero duplicates.
 * Prologue anchor items (o1, j9) reside in 命宮 (self).
 */
export const PALACE_STORY_ROOMS: readonly PalaceStoryRoom[] = [
  {
    id: "self",
    palaceKeys: ["命宮"],
    palaceLabel: "命宮",
    plainTitle: "自己",
    plainSubtitle: "你怎麼看自己與起手節奏",
    spiritId: "xuanhu",
    questionRefs: [
      { kind: "ocean", id: "o1" },
      { kind: "jung8", id: "j9" },
      { kind: "ocean", id: "o3" },
      { kind: "jung8", id: "j1" },
      { kind: "decision", id: "d1" },
    ],
  },
  {
    id: "siblings",
    palaceKeys: ["兄弟"],
    palaceLabel: "兄弟宮",
    plainTitle: "手足",
    plainSubtitle: "身邊最靠近的同行者",
    spiritId: "yaoni",
    questionRefs: [
      { kind: "ocean", id: "a1" },
      { kind: "jung8", id: "j2" },
      { kind: "jung8", id: "j13" },
      { kind: "decision", id: "d2" },
    ],
  },
  {
    id: "spouse",
    palaceKeys: ["夫妻"],
    palaceLabel: "夫妻宮",
    plainTitle: "感情",
    plainSubtitle: "一起過日子與親密默契",
    spiritId: "shuhe",
    questionRefs: [
      { kind: "ocean", id: "a3" },
      { kind: "jung8", id: "j3" },
      { kind: "jung8", id: "j14" },
      { kind: "decision", id: "d3" },
    ],
  },
  {
    id: "children",
    palaceKeys: ["子女"],
    palaceLabel: "子女宮",
    plainTitle: "創造",
    plainSubtitle: "靈感、作品與你生出來的東西",
    spiritId: "xuanhu",
    questionRefs: [
      { kind: "ocean", id: "o2" },
      { kind: "jung8", id: "j4" },
      { kind: "jung8", id: "j15" },
      { kind: "decision", id: "d4" },
    ],
  },
  {
    id: "wealth",
    palaceKeys: ["財帛"],
    palaceLabel: "財帛宮",
    plainTitle: "錢與資源",
    plainSubtitle: "資源流向與風險界線",
    spiritId: "shuhe",
    financePending: true,
    questionRefs: [
      { kind: "ocean", id: "c1" },
      { kind: "jung8", id: "j5" },
      { kind: "jung8", id: "j16" },
      { kind: "decision", id: "d5" },
    ],
  },
  {
    id: "health",
    palaceKeys: ["疾厄"],
    palaceLabel: "疾厄宮",
    plainTitle: "身體",
    plainSubtitle: "體力回彈與壓力警訊",
    spiritId: "yaoni",
    questionRefs: [
      { kind: "ocean", id: "n1" },
      { kind: "jung8", id: "j6" },
      { kind: "jung8", id: "j17" },
      { kind: "decision", id: "d6" },
    ],
  },
  {
    id: "travel",
    palaceKeys: ["遷移"],
    palaceLabel: "遷移宮",
    plainTitle: "遠方",
    plainSubtitle: "出門遇見的世界與外在舞台",
    spiritId: "xuanhu",
    questionRefs: [
      { kind: "ocean", id: "e1" },
      { kind: "jung8", id: "j7" },
      { kind: "jung8", id: "j18" },
      { kind: "decision", id: "d7" },
    ],
  },
  {
    id: "friends",
    palaceKeys: ["僕役", "交友"],
    palaceLabel: "僕役宮",
    plainTitle: "朋友",
    plainSubtitle: "並肩共事的夥伴與人脈圈",
    spiritId: "yaoni",
    questionRefs: [
      { kind: "ocean", id: "e3" },
      { kind: "jung8", id: "j8" },
      { kind: "jung8", id: "j19" },
      { kind: "decision", id: "d8" },
    ],
  },
  {
    id: "career",
    palaceKeys: ["官祿", "事業"],
    palaceLabel: "官祿宮",
    plainTitle: "工作",
    plainSubtitle: "長期志業、位置與推進方式",
    spiritId: "shuhe",
    questionRefs: [
      { kind: "ocean", id: "c3" },
      { kind: "ocean", id: "a2" },
      { kind: "jung8", id: "j10" },
      { kind: "jung8", id: "j20" },
      { kind: "decision", id: "d9" },
    ],
  },
  {
    id: "property",
    palaceKeys: ["田宅"],
    palaceLabel: "田宅宮",
    plainTitle: "家",
    plainSubtitle: "住處、安穩感與日常秩序",
    spiritId: "yaoni",
    questionRefs: [
      { kind: "ocean", id: "c2" },
      { kind: "jung8", id: "j11" },
      { kind: "jung8", id: "j21" },
      { kind: "decision", id: "d10" },
    ],
  },
  {
    id: "mental",
    palaceKeys: ["福德"],
    palaceLabel: "福德宮",
    plainTitle: "內心",
    plainSubtitle: "夜深時的心念、情緒與獨處充電",
    spiritId: "xuanhu",
    questionRefs: [
      { kind: "ocean", id: "n2" },
      { kind: "ocean", id: "n3" },
      { kind: "jung8", id: "j12" },
      { kind: "jung8", id: "j22" },
      { kind: "decision", id: "d11" },
    ],
  },
  {
    id: "parents",
    palaceKeys: ["父母"],
    palaceLabel: "父母宮",
    plainTitle: "長輩",
    plainSubtitle: "來處、資源承接與長遠視角",
    spiritId: "shuhe",
    questionRefs: [
      { kind: "ocean", id: "e2" },
      { kind: "jung8", id: "j23" },
      { kind: "jung8", id: "j24" },
      { kind: "decision", id: "d12" },
      { kind: "decision", id: "d13" },
    ],
  },
];

export type ResolvedRoomQuestion =
  | { kind: "ocean"; item: OceanItem }
  | { kind: "jung8"; item: JungScenarioItem }
  | { kind: "decision"; item: DecisionScenarioItem };

const OCEAN_MAP = new Map(OCEAN_ITEMS.map((i) => [i.id, i]));
const JUNG8_MAP = new Map(JUNG8_ITEMS.map((i) => [i.id, i]));
const DECISION_MAP = new Map(DECISION_ITEMS.map((i) => [i.id, i]));

export function resolveRoomQuestion(ref: PalacePsychRef): ResolvedRoomQuestion | null {
  if (ref.kind === "ocean") {
    const item = OCEAN_MAP.get(ref.id);
    return item ? { kind: "ocean", item } : null;
  }
  if (ref.kind === "jung8") {
    const item = JUNG8_MAP.get(ref.id);
    return item ? { kind: "jung8", item } : null;
  }
  const item = DECISION_MAP.get(ref.id);
  return item ? { kind: "decision", item } : null;
}

export function isPsychRefAnswered(ref: PalacePsychRef, answers: PsychSuiteAnswers): boolean {
  if (ref.kind === "ocean") return answers.ocean[ref.id] !== undefined;
  if (ref.kind === "jung8") return answers.jung8[ref.id] !== undefined;
  return answers.decision[ref.id] !== undefined;
}

export interface RoomProgressSummary {
  answeredCount: number;
  totalCount: number;
  isComplete: boolean;
  nextQuestion: ResolvedRoomQuestion | null;
}

export function getPalaceRoomProgress(
  room: PalaceStoryRoom,
  answers: PsychSuiteAnswers,
): RoomProgressSummary {
  let answeredCount = 0;
  let nextQuestion: ResolvedRoomQuestion | null = null;
  for (const ref of room.questionRefs) {
    if (isPsychRefAnswered(ref, answers)) {
      answeredCount += 1;
    } else if (!nextQuestion) {
      nextQuestion = resolveRoomQuestion(ref);
    }
  }
  const totalCount = room.questionRefs.length;
  return {
    answeredCount,
    totalCount,
    isComplete: answeredCount >= totalCount,
    nextQuestion,
  };
}

export interface ProtagonistStoryContext {
  dayMasterGan: string;
  dayMasterElement: string;
  dayMasterImagery: string;
  fourPillars: Array<{ label: string; ganZhi: string; isDay: boolean }>;
  sunSign: string;
  ascendantSign: string;
  humanDesignType: string;
  humanDesignStrategy: string;
  mbtiCode: string | null;
  companionSpiritId: StorySpiritId;
  companionSpirit: StorySpiritMeta;
  storySeedLabel: string;
}

const DAY_MASTER_IMAGERY: Record<string, string> = {
  甲: "參天喬木，重方向也重根基",
  乙: "柔韌藤花，善借勢也耐長跑",
  丙: "正午太陽，亮而直接、自帶熱度",
  丁: "靜夜燭火，細膩專注、照見關鍵",
  戊: "厚重山岳，穩住局面、扛得住事",
  己: "潤澤田土，包容細作、善於整合",
  庚: "鍛鐵利刃，果斷俐落、直切核心",
  辛: "精雕珠玉，講究質感與細節界線",
  壬: "奔流江海，格局開闊、順勢而行",
  癸: "晨霧雨露，直覺敏銳、潤物無聲",
};

const ELEMENT_TO_SPIRIT: Record<string, StorySpiritId> = {
  木: "xuanhu",
  火: "yaoni",
  土: "yaoni",
  金: "shuhe",
  水: "xuanhu",
};

/**
 * Builds a deterministic, chart-aware Protagonist Story Context so every room
 * and future RPG story chapter directly reflects the user's real natal & psychometric data.
 */
export function buildProtagonistStoryContext(
  analysis: UnifiedAnalysisResponse,
  psychEval?: PsychSuiteEvaluation,
): ProtagonistStoryContext {
  const gan = analysis.bazi.dayMaster?.gan || "丙";
  const element = analysis.bazi.dayMaster?.element || "火";
  const pillars = (analysis.bazi.pillars || []).slice(0, 4).map((p, idx) => ({
    label: ["年柱", "月柱", "日主・你", "時柱"][idx] || p.label || "",
    ganZhi: `${p.gan || ""}${p.zhi || ""}`,
    isDay: idx === 2,
  }));

  const sunSign = analysis.natalChart?.sunSign || analysis.western?.sunSign || "太陽星座";
  const ascendantSign =
    analysis.natalChart?.ascendantSign || analysis.western?.ascendantApprox || "上升星座";
  const hdType = analysis.humanDesign?.type || "生產者";
  const hdStrategy = analysis.humanDesign?.strategy || "看清節奏再出手";
  const mbtiCode =
    psychEval && psychEval.jung8.completedCount >= 4 ? psychEval.jung8.mbtiCode : null;

  const companionSpiritId = ELEMENT_TO_SPIRIT[element] ?? "xuanhu";
  const companionSpirit = STORY_SPIRITS[companionSpiritId];

  const storySeedLabel = [
    `${gan}${element}日主`,
    sunSign,
    hdType,
    mbtiCode ? `校準型 ${mbtiCode}` : "心測校準中",
  ].join(" · ");

  return {
    dayMasterGan: gan,
    dayMasterElement: element,
    dayMasterImagery: DAY_MASTER_IMAGERY[gan] || "沉穩清晰，有自己的節奏",
    fourPillars: pillars,
    sunSign,
    ascendantSign,
    humanDesignType: hdType,
    humanDesignStrategy: hdStrategy,
    mbtiCode,
    companionSpiritId,
    companionSpirit,
    storySeedLabel,
  };
}

export function matchPalaceRoomByName(palaceName: string): PalaceStoryRoom {
  const hit = PALACE_STORY_ROOMS.find((room) =>
    room.palaceKeys.some((k) => palaceName.includes(k)),
  );
  return hit ?? PALACE_STORY_ROOMS[0];
}

/**
 * Slot-grammar chart-aware opening line for each palace room.
 * Strictly avoids banned comparative idioms while weaving real natal traits naturally.
 */
export function composeRoomOpeningLine(params: {
  room: PalaceStoryRoom;
  ctx: ProtagonistStoryContext;
  majorStarName?: string;
  isTodayRoom: boolean;
  isMonthMain: boolean;
  answeredCount: number;
}): string {
  const { room, ctx, majorStarName, isTodayRoom, isMonthMain, answeredCount } = params;
  const spirit = STORY_SPIRITS[room.spiritId];
  const starPhrase = majorStarName ? `這間房有「${majorStarName}」坐鎮` : "這間房空房借光、留白特別乾淨";
  const timingTag = isTodayRoom
    ? "今天的流日燈剛好亮在這裡，"
    : isMonthMain
      ? "這個月的底色正好落在這裡，"
      : "";

  if (answeredCount === 0) {
    return `${spirit.voiceTag}。${timingTag}以你「${ctx.dayMasterGan}${ctx.dayMasterElement}・${ctx.sunSign}」的底子進來${room.plainTitle}房，${starPhrase}。先跟我聊一句，讓我記住你真實的反應。`;
  }
  return `${spirit.voiceTag}。${timingTag}${room.plainTitle}房裡已經記下你 ${answeredCount} 句話了。照你身為${ctx.humanDesignType}的步調，接著看看這個情境你會怎麼選。`;
}
