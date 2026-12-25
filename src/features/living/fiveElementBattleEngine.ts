/**
 * GENSHU CHRONICLES (/living-app) — 12-Chapter East-West Dual-Gate Campaign &
 * Five-Element (五行生剋) × Ten-God (十神) × ZiWei SiHua (紫微四化) Turn-Based Battle Engine.
 *
 * Pure deterministic TypeScript (DOM-free):
 * - Combines ZiWei 12 Palaces + Zodiac 12 Signs into a 12-Chapter RPG campaign.
 * - Reads real natal ZiWei Major Stars & SiHua (祿/權/科/忌) + real BaZi Day Master Element.
 * - Full P5-inspired combat loop: Element Weakness Break (木剋土/土剋水/水剋火/火剋金/金剋木),
 *   1 MORE (乘勢連擊), Guard Shield Break -> 三靈合鳴・破忌改命 (All-Out Break),
 *   Intent Telegraphing, Ten-God Skills, and Spirit Assists.
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  PALACE_STORY_ROOMS,
  STORY_SPIRITS,
  matchPalaceRoomByName,
  type StorySpiritId,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import type { ConfidantStatus, SocialStatItem } from "./rpgGameplayEngine";

export type WuXingElement = "木" | "火" | "土" | "金" | "水";
export type SiHuaLaw = "化祿" | "化權" | "化科" | "化忌" | "平宮";

export const WUXING_ORDER: readonly WuXingElement[] = ["木", "火", "土", "金", "水"];

/** 木剋土、土剋水、水剋火、火剋金、金剋木 */
export const WUXING_OVERCOMES: Record<WuXingElement, WuXingElement> = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

/** 木生火、火生土、土生金、金生水、水生木 */
export const WUXING_GENERATES: Record<WuXingElement, WuXingElement> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

/** Returns which element overcomes `target` */
export function getWeaknessElement(target: WuXingElement): WuXingElement {
  for (const el of WUXING_ORDER) {
    if (WUXING_OVERCOMES[el] === target) return el;
  }
  return "木";
}

/** Returns which element generates `target` (印星生我) */
export function getGeneratorElement(target: WuXingElement): WuXingElement {
  for (const el of WUXING_ORDER) {
    if (WUXING_GENERATES[el] === target) return el;
  }
  return "水";
}

export interface DualGateChapterMeta {
  chapterNo: number;
  roomId: string;
  palaceLabel: string;
  plainTitle: string;
  zodiacSign: string;
  zodiacElement: "火" | "土" | "風" | "水";
  guardianPlanet: string;
  element: WuXingElement;
  shadowArchetype: string;
  leadSpiritId: StorySpiritId;
  /** Normalized SVG star-map coordinates (0..600, 0..240) */
  mapX: number;
  mapY: number;
  sealName: string;
  rewardStatA: "洞察" | "破局" | "共鳴" | "膽識" | "定力";
  rewardStatB: "洞察" | "破局" | "共鳴" | "膽識" | "定力";
}

export const DUAL_GATE_CHAPTERS: readonly DualGateChapterMeta[] = [
  {
    chapterNo: 1,
    roomId: "self",
    palaceLabel: "命宮",
    plainTitle: "自己",
    zodiacSign: "白羊星幕",
    zodiacElement: "火",
    guardianPlanet: "火星",
    element: "火",
    shadowArchetype: "假面先鋒",
    leadSpiritId: "xuanhu",
    mapX: 62,
    mapY: 64,
    sealName: "命宮破殼印",
    rewardStatA: "膽識",
    rewardStatB: "破局",
  },
  {
    chapterNo: 2,
    roomId: "wealth",
    palaceLabel: "財帛宮",
    plainTitle: "錢的節奏",
    zodiacSign: "金牛星幕",
    zodiacElement: "土",
    guardianPlanet: "金星",
    element: "金",
    shadowArchetype: "焦慮守財影",
    leadSpiritId: "shuhe",
    mapX: 150,
    mapY: 42,
    sealName: "財帛定衡印",
    rewardStatA: "洞察",
    rewardStatB: "定力",
  },
  {
    chapterNo: 3,
    roomId: "siblings",
    palaceLabel: "兄弟宮",
    plainTitle: "手足",
    zodiacSign: "雙子星幕",
    zodiacElement: "風",
    guardianPlanet: "水星",
    element: "木",
    shadowArchetype: "失焦鏡像",
    leadSpiritId: "yaoni",
    mapX: 245,
    mapY: 60,
    sealName: "兄弟同頻印",
    rewardStatA: "共鳴",
    rewardStatB: "洞察",
  },
  {
    chapterNo: 4,
    roomId: "property",
    palaceLabel: "田宅宮",
    plainTitle: "家與落腳",
    zodiacSign: "巨蟹星幕",
    zodiacElement: "水",
    guardianPlanet: "月亮",
    element: "土",
    shadowArchetype: "孤島守衛",
    leadSpiritId: "yaoni",
    mapX: 342,
    mapY: 46,
    sealName: "田宅歸心印",
    rewardStatA: "定力",
    rewardStatB: "共鳴",
  },
  {
    chapterNo: 5,
    roomId: "children",
    palaceLabel: "子女宮",
    plainTitle: "創造與延伸",
    zodiacSign: "獅子星幕",
    zodiacElement: "火",
    guardianPlanet: "太陽",
    element: "火",
    shadowArchetype: "過度燃燒者",
    leadSpiritId: "xuanhu",
    mapX: 438,
    mapY: 66,
    sealName: "子女熾光印",
    rewardStatA: "破局",
    rewardStatB: "膽識",
  },
  {
    chapterNo: 6,
    roomId: "health",
    palaceLabel: "疾厄宮",
    plainTitle: "身體與界線",
    zodiacSign: "處女星幕",
    zodiacElement: "土",
    guardianPlanet: "水星",
    element: "土",
    shadowArchetype: "過勞校對官",
    leadSpiritId: "yaoni",
    mapX: 536,
    mapY: 54,
    sealName: "疾厄止息印",
    rewardStatA: "定力",
    rewardStatB: "洞察",
  },
  {
    chapterNo: 7,
    roomId: "spouse",
    palaceLabel: "夫妻宮",
    plainTitle: "感情",
    zodiacSign: "天秤星幕",
    zodiacElement: "風",
    guardianPlanet: "金星",
    element: "金",
    shadowArchetype: "失衡天平影",
    leadSpiritId: "shuhe",
    mapX: 520,
    mapY: 168,
    sealName: "夫妻對等印",
    rewardStatA: "共鳴",
    rewardStatB: "膽識",
  },
  {
    chapterNo: 8,
    roomId: "friends",
    palaceLabel: "僕役宮",
    plainTitle: "朋友與盟友",
    zodiacSign: "天蠍星幕",
    zodiacElement: "水",
    guardianPlanet: "冥王星",
    element: "水",
    shadowArchetype: "深淵執棋者",
    leadSpiritId: "shuhe",
    mapX: 424,
    mapY: 186,
    sealName: "盟友破霧印",
    rewardStatA: "洞察",
    rewardStatB: "共鳴",
  },
  {
    chapterNo: 9,
    roomId: "travel",
    palaceLabel: "遷移宮",
    plainTitle: "外出與遠方",
    zodiacSign: "射手星幕",
    zodiacElement: "火",
    guardianPlanet: "木星",
    element: "木",
    shadowArchetype: "流亡旅人",
    leadSpiritId: "xuanhu",
    mapX: 326,
    mapY: 164,
    sealName: "遷移破界印",
    rewardStatA: "破局",
    rewardStatB: "膽識",
  },
  {
    chapterNo: 10,
    roomId: "career",
    palaceLabel: "官祿宮",
    plainTitle: "事業",
    zodiacSign: "摩羯星幕",
    zodiacElement: "土",
    guardianPlanet: "土星",
    element: "土",
    shadowArchetype: "鐵血王座影",
    leadSpiritId: "shuhe",
    mapX: 230,
    mapY: 182,
    sealName: "官祿星印",
    rewardStatA: "破局",
    rewardStatB: "定力",
  },
  {
    chapterNo: 11,
    roomId: "fortune",
    palaceLabel: "福德宮",
    plainTitle: "內心與精神",
    zodiacSign: "水瓶星幕",
    zodiacElement: "風",
    guardianPlanet: "天王星",
    element: "水",
    shadowArchetype: "冷眼旁觀者",
    leadSpiritId: "xuanhu",
    mapX: 138,
    mapY: 166,
    sealName: "福德無界印",
    rewardStatA: "洞察",
    rewardStatB: "定力",
  },
  {
    chapterNo: 12,
    roomId: "parents",
    palaceLabel: "父母宮",
    plainTitle: "長輩與承傳",
    zodiacSign: "雙魚星幕",
    zodiacElement: "水",
    guardianPlanet: "海王星",
    element: "水",
    shadowArchetype: "潮汐回聲",
    leadSpiritId: "yaoni",
    mapX: 56,
    mapY: 184,
    sealName: "終幕和解印",
    rewardStatA: "共鳴",
    rewardStatB: "定力",
  },
];

export interface ResolvedChapterEncounter extends DualGateChapterMeta {
  majorStar: string;
  bossName: string;
  sihuaLaw: SiHuaLaw;
  sihuaRuleText: string;
  weaknessElement: WuXingElement;
  openingTaunt: string;
  breakLine: string;
  victorySealLine: string;
}

const SIHUA_RULES: Record<SiHuaLaw, string> = {
  化祿: "化祿順流：命中弱點額外回復 12 點心力，羈絆量表加速累積。",
  化權: "化權爭鋒：雙方傷害 +25%，搶先破盾就能一口氣壓垮心魔。",
  化科: "化科解厄：樞鶴全程標記弱點五行，暴擊率與破盾效率提升。",
  化忌: "化忌警戒：心魔每兩回合蓄力「執念反噬」，破盾後可發動最強三靈總攻擊。",
  平宮: "平宮試煉：無場地干擾，專注以五行生剋與十神節奏穩定破防。",
};

export function resolveChapterEncounter(
  chapter: DualGateChapterMeta,
  analysis: UnifiedAnalysisResponse,
): ResolvedChapterEncounter {
  const palace = analysis.ziwei.palaces.find((p) => matchPalaceRoomByName(p.name).id === chapter.roomId);
  const majorStar = palace?.majorStars[0]?.name ?? "空宮借光";

  // Match natal SiHua on this palace
  let sihuaLaw: SiHuaLaw = "平宮";
  const siHuaMatch = analysis.ziwei.siHuaSummary?.find(
    (s) => matchPalaceRoomByName(s.palace).id === chapter.roomId,
  );
  if (siHuaMatch) {
    sihuaLaw = `化${siHuaMatch.mutagen}` as SiHuaLaw;
  } else {
    const starMutagen = palace?.majorStars.find((st) => st.mutagen)?.mutagen;
    if (starMutagen === "祿" || starMutagen === "權" || starMutagen === "科" || starMutagen === "忌") {
      sihuaLaw = `化${starMutagen}` as SiHuaLaw;
    }
  }

  const bossName = `${chapter.palaceLabel}心魔・${majorStar}${chapter.shadowArchetype}`;
  const weaknessElement = getWeaknessElement(chapter.element);

  const openingTaunt =
    sihuaLaw === "化忌"
      ? `「${chapter.palaceLabel}化忌的舊帳，你以為躲得掉？${majorStar}早就把退路封死了！」`
      : `「踏進${chapter.zodiacSign}還想改寫${chapter.palaceLabel}？先接下${majorStar}這三招再說！」`;

  const breakLine = `「不可能……${weaknessElement}剋${chapter.element}，我的執念護盾竟然碎了？！」`;
  const victorySealLine = `「${chapter.sealName}已點亮。這一殿的舊劇本，從此刻起由你重寫。」`;

  return {
    ...chapter,
    majorStar,
    bossName,
    sihuaLaw,
    sihuaRuleText: SIHUA_RULES[sihuaLaw],
    weaknessElement,
    openingTaunt,
    breakLine,
    victorySealLine,
  };
}

export type BossIntent = "strike" | "charge_ji" | "unleash_ji" | "drain_sp";

export interface TenGodSkill {
  id: "guansha" | "shishang" | "yinxing" | "caixing";
  name: string;
  tenGodLabel: string;
  spCost: number;
  element: WuXingElement | "auto_weak";
  desc: string;
}

export interface SpiritAssistSkill {
  spiritId: StorySpiritId;
  name: string;
  skillName: string;
  bondCost: number;
  desc: string;
}

export type HitFlashKind = "none" | "weak" | "normal" | "heal" | "guard" | "allout" | "enemy";

export interface BattleState {
  encounter: ResolvedChapterEncounter;
  turn: number;
  phase: "player" | "enemy_pending" | "victory" | "defeat";
  playerElement: WuXingElement;
  secondaryElement: WuXingElement;
  playerHp: number;
  playerMaxHp: number;
  playerSp: number;
  playerMaxSp: number;
  playerAtk: number;
  playerGuarding: boolean;
  yaoniInvulnerable: boolean;
  critBuffTurns: number;
  bondGauge: number; // 0..100
  oneMoreActive: boolean;
  allOutReady: boolean;

  bossHp: number;
  bossMaxHp: number;
  bossShield: number;
  bossMaxShield: number;
  bossAtk: number;
  bossDebuffTurns: number;
  bossStunned: boolean;
  bossIntent: BossIntent;

  resonanceBonusPct: number;
  hitFlash: HitFlashKind;
  floatingPopup: { text: string; tone: "weak" | "heal" | "allout" | "warn" | "normal" } | null;
  spiritCutIn: { spiritId: StorySpiritId; name: string; art: string; line: string } | null;
  logs: string[];
}

function normalizeElement(raw: string | undefined): WuXingElement {
  if (raw === "木" || raw === "火" || raw === "土" || raw === "金" || raw === "水") return raw;
  return "火";
}

export function getTenGodSkills(playerElement: WuXingElement): TenGodSkill[] {
  const genEl = getGeneratorElement(playerElement);
  const overcomeEl = WUXING_OVERCOMES[playerElement];
  return [
    {
      id: "guansha",
      name: `官殺破障・${overcomeEl}鋒`,
      tenGodLabel: "官殺",
      spCost: 14,
      element: overcomeEl,
      desc: `高威力「${overcomeEl}」系強攻，對化權殿額外 +25% 傷害。`,
    },
    {
      id: "shishang",
      name: "食傷變象・逆行破盾",
      tenGodLabel: "食傷",
      spCost: 18,
      element: "auto_weak",
      desc: "依場上氣機自動切換「剋制心魔的五行」，必中 WEAK 並觸發乘勢連擊。",
    },
    {
      id: "yinxing",
      name: `印星歸元・${genEl}生護心`,
      tenGodLabel: "印星",
      spCost: 12,
      element: genEl,
      desc: "以五行相生回復 36 HP 並開啟減傷護盾。",
    },
    {
      id: "caixing",
      name: "財星借勢・斷糧聚氣",
      tenGodLabel: "財星",
      spCost: 10,
      element: playerElement,
      desc: "削弱心魔 30% 攻擊 2 回合，並大幅推進靈獸羈絆量表 +35%。",
    },
  ];
}

export function getSpiritAssistSkills(confidants: ConfidantStatus[]): SpiritAssistSkill[] {
  const rankOf = (id: StorySpiritId) => confidants.find((c) => c.spiritId === id)?.rank ?? 1;
  return [
    {
      spiritId: "xuanhu",
      name: `玄小狐 (Rank ${rankOf("xuanhu")})`,
      skillName: "洞微破綻",
      bondCost: 45,
      desc: "直接削去心魔 1 層執念護盾，並讓我方接下來 2 回合暴擊必中。",
    },
    {
      spiritId: "yaoni",
      name: `曜猊 (Rank ${rankOf("yaoni")})`,
      skillName: "玄鐵鎮門",
      bondCost: 45,
      desc: "展開 1 回合完全免傷護盾並回血 25 HP，硬吃化忌反噬零損傷。",
    },
    {
      spiritId: "shuhe",
      name: `樞鶴 (Rank ${rankOf("shuhe")})`,
      skillName: "落子斷脈",
      bondCost: 50,
      desc: "直接打斷心魔下回合行動並獲得「乘勢連擊 1 MORE」。",
    },
  ];
}

export function createBattleState(params: {
  encounter: ResolvedChapterEncounter;
  analysis: UnifiedAnalysisResponse;
  socialStats: SocialStatItem[];
  answeredRatio: number; // 0..1 from that palace's dialogue progress
}): BattleState {
  const { encounter, analysis, socialStats, answeredRatio } = params;
  const statVal = (id: SocialStatItem["id"]) =>
    socialStats.find((s) => s.id === id)?.score ?? 58;

  const playerElement = normalizeElement(analysis.bazi.dayMaster?.element);
  // Give player a tactical secondary element (their natural overcoming target or weakness counter)
  const secondaryElement = encounter.weaknessElement === playerElement
    ? getGeneratorElement(playerElement)
    : encounter.weaknessElement;

  const playerMaxHp = Math.round(92 + statVal("composure") * 0.45);
  const playerMaxSp = Math.round(68 + statVal("insight") * 0.35);
  const playerAtk = Math.round(18 + statVal("breakthrough") * 0.24 + statVal("courage") * 0.14);
  const resonanceBonusPct = Math.round(answeredRatio * 20);

  const isJi = encounter.sihuaLaw === "化忌";
  const bossMaxShield = isJi ? 4 : 3;
  const bossMaxHp = isJi ? 250 : 210;
  const bossAtk = isJi ? 24 : 19;

  const leadSpirit = STORY_SPIRITS[encounter.leadSpiritId];

  return {
    encounter,
    turn: 1,
    phase: "player",
    playerElement,
    secondaryElement,
    playerHp: playerMaxHp,
    playerMaxHp,
    playerSp: playerMaxSp,
    playerMaxSp,
    playerAtk,
    playerGuarding: false,
    yaoniInvulnerable: false,
    critBuffTurns: 0,
    bondGauge: 35,
    oneMoreActive: false,
    allOutReady: false,

    bossHp: bossMaxHp,
    bossMaxHp,
    bossShield: bossMaxShield,
    bossMaxShield,
    bossAtk,
    bossDebuffTurns: 0,
    bossStunned: false,
    bossIntent: isJi ? "charge_ji" : "strike",

    resonanceBonusPct,
    hitFlash: "none",
    floatingPopup: null,
    spiritCutIn: {
      spiritId: leadSpirit.id,
      name: leadSpirit.name,
      art: leadSpirit.artworkSrc,
      line: `對方是「${encounter.element}」屬性——用「${encounter.weaknessElement}」系招式破盾就能搶到連擊！`,
    },
    logs: [
      `進入第 ${encounter.chapterNo} 章：${encounter.palaceLabel} × ${encounter.zodiacSign}（${encounter.sihuaLaw}）。`,
      encounter.openingTaunt,
    ],
  };
}

export type PlayerBattleAction =
  | { type: "element_attack"; element: WuXingElement }
  | { type: "tengod_skill"; skillId: TenGodSkill["id"] }
  | { type: "guard_generate" }
  | { type: "spirit_assist"; spiritId: StorySpiritId }
  | { type: "all_out_break" };

export function executePlayerAction(state: BattleState, action: PlayerBattleAction): BattleState {
  if (state.phase !== "player") return state;

  const next: BattleState = {
    ...state,
    playerGuarding: false,
    hitFlash: "none",
    floatingPopup: null,
    spiritCutIn: null,
    logs: [...state.logs],
  };

  const pushLog = (msg: string) => {
    next.logs = [msg, ...next.logs].slice(0, 6);
  };

  const dmgMult =
    (1 + next.resonanceBonusPct / 100) *
    (next.encounter.sihuaLaw === "化權" ? 1.25 : 1) *
    (next.critBuffTurns > 0 ? 1.3 : 1);

  // 1. ALL-OUT BREAK (三靈合鳴・破忌改命)
  if (action.type === "all_out_break" && next.allOutReady) {
    const burst = Math.round(next.playerAtk * 3.4 * dmgMult);
    next.bossHp = Math.max(0, next.bossHp - burst);
    next.allOutReady = false;
    next.oneMoreActive = false;
    next.bondGauge = Math.max(0, next.bondGauge - 30);
    next.hitFlash = "allout";
    next.floatingPopup = { text: `三靈合鳴・破忌改命！-${burst}`, tone: "allout" };
    next.spiritCutIn = {
      spiritId: "xuanhu",
      name: "玄小狐 × 曜猊 × 樞鶴",
      art: STORY_SPIRITS.xuanhu.artworkSrc,
      line: "執念護盾全碎——這一手，直接替你改寫這座殿堂！",
    };
    pushLog(`發動「三靈合鳴・破忌改命」，造成 ${burst} 點破界傷害！`);

    if (next.bossHp <= 0) {
      next.phase = "victory";
      pushLog(next.encounter.victorySealLine);
    } else {
      // Boss recovers shields after surviving an All-Out Break
      next.bossShield = next.bossMaxShield;
      next.phase = "enemy_pending";
    }
    return next;
  }

  // 2. GUARD + FIVE-ELEMENT GENERATE (守心・相生)
  if (action.type === "guard_generate") {
    const genEl = getGeneratorElement(next.playerElement);
    const spGain = 22;
    const hpGain = 14;
    next.playerGuarding = true;
    next.playerSp = Math.min(next.playerMaxSp, next.playerSp + spGain);
    next.playerHp = Math.min(next.playerMaxHp, next.playerHp + hpGain);
    next.bondGauge = Math.min(100, next.bondGauge + 12);
    next.oneMoreActive = false;
    next.hitFlash = "guard";
    next.floatingPopup = { text: `${genEl}生${next.playerElement}・守心 +${spGain} 心力`, tone: "heal" };
    pushLog(`運轉「${genEl}生${next.playerElement}」守心陣，回復 ${hpGain} HP、${spGain} 心力，本回合傷害減半。`);
    next.phase = "enemy_pending";
    return next;
  }

  // 3. SPIRIT ASSIST (靈獸援護)
  if (action.type === "spirit_assist") {
    const spirit = STORY_SPIRITS[action.spiritId];
    const cost = action.spiritId === "shuhe" ? 50 : 45;
    if (next.bondGauge < cost) return state;
    next.bondGauge -= cost;

    if (action.spiritId === "xuanhu") {
      next.bossShield = Math.max(0, next.bossShield - 1);
      next.critBuffTurns = 2;
      next.hitFlash = "weak";
      next.spiritCutIn = {
        spiritId: "xuanhu",
        name: spirit.name,
        art: spirit.artworkSrc,
        line: "破綻我替你撕開了——接下來兩回合，每一擊都往痛處打！",
      };
      next.floatingPopup = { text: "玄小狐破綻斬！護盾 -1", tone: "weak" };
      pushLog("玄小狐發動「洞微破綻」：心魔護盾 -1，我方 2 回合暴擊強化。");
      if (next.bossShield === 0) {
        next.allOutReady = true;
        pushLog(next.encounter.breakLine);
      }
      // Spirit assist grants immediate follow-up
      return next;
    }

    if (action.spiritId === "yaoni") {
      next.yaoniInvulnerable = true;
      const heal = 26;
      next.playerHp = Math.min(next.playerMaxHp, next.playerHp + heal);
      next.hitFlash = "guard";
      next.spiritCutIn = {
        spiritId: "yaoni",
        name: spirit.name,
        art: spirit.artworkSrc,
        line: "退後一步。這一波化忌反噬，門我替你擋著。",
      };
      next.floatingPopup = { text: `曜猊玄鐵鎮門！+${heal} HP`, tone: "heal" };
      pushLog(`曜猊發動「玄鐵鎮門」：回復 ${heal} HP，下一次敵方攻擊完全無效。`);
      return next;
    }

    // shuhe
    next.bossStunned = true;
    next.oneMoreActive = true;
    next.hitFlash = "weak";
    next.spiritCutIn = {
      spiritId: "shuhe",
      name: spirit.name,
      art: spirit.artworkSrc,
      line: "這步我替你斷了他的氣脈——趁現在，多走一手！",
    };
    next.floatingPopup = { text: "樞鶴斷脈！敵方定身 + 1 MORE", tone: "weak" };
    pushLog("樞鶴發動「落子斷脈」：心魔下回合無法行動，主角獲得乘勢連擊！");
    return next;
  }

  // 4. TEN-GOD SKILLS (十神技)
  if (action.type === "tengod_skill") {
    const skill = getTenGodSkills(next.playerElement).find((sk) => sk.id === action.skillId);
    if (!skill || next.playerSp < skill.spCost) return state;
    next.playerSp -= skill.spCost;

    if (skill.id === "yinxing") {
      const heal = 36;
      next.playerHp = Math.min(next.playerMaxHp, next.playerHp + heal);
      next.playerGuarding = true;
      next.oneMoreActive = false;
      next.hitFlash = "heal";
      next.floatingPopup = { text: `印星歸元 +${heal} HP・護盾展開`, tone: "heal" };
      pushLog(`施展「${skill.name}」，回復 ${heal} HP 並進入減傷守勢。`);
      next.phase = "enemy_pending";
      return next;
    }

    if (skill.id === "caixing") {
      const dmg = Math.round(next.playerAtk * 0.9 * dmgMult);
      next.bossHp = Math.max(0, next.bossHp - dmg);
      next.bossDebuffTurns = 2;
      next.bondGauge = Math.min(100, next.bondGauge + 35);
      next.oneMoreActive = false;
      next.hitFlash = "normal";
      next.floatingPopup = { text: `財星借勢 -${dmg}・羈絆 +35%`, tone: "normal" };
      pushLog(`施展「${skill.name}」，造成 ${dmg} 傷害，心魔攻擊降 30%（2 回合）且羈絆大幅上升。`);
      next.phase = next.bossHp <= 0 ? "victory" : "enemy_pending";
      return next;
    }

    const attackEl: WuXingElement =
      skill.element === "auto_weak" ? next.encounter.weaknessElement : skill.element;
    const isWeak = WUXING_OVERCOMES[attackEl] === next.encounter.element;
    const baseMult = skill.id === "guansha" ? 1.55 : 1.35;
    const dmg = Math.round(next.playerAtk * baseMult * (isWeak ? 1.35 : 1) * dmgMult);
    next.bossHp = Math.max(0, next.bossHp - dmg);
    next.bondGauge = Math.min(100, next.bondGauge + (isWeak ? 22 : 12));

    if (isWeak) {
      const shieldDrop = skill.id === "shishang" ? 1 : 1;
      next.bossShield = Math.max(0, next.bossShield - shieldDrop);
      if (next.encounter.sihuaLaw === "化祿") {
        next.playerSp = Math.min(next.playerMaxSp, next.playerSp + 12);
      }
      next.hitFlash = "weak";
      next.floatingPopup = {
        text: `${attackEl}剋${next.encounter.element} WEAK！-${dmg} 乘勢連擊`,
        tone: "weak",
      };
      next.spiritCutIn = {
        spiritId: next.encounter.leadSpiritId,
        name: STORY_SPIRITS[next.encounter.leadSpiritId].name,
        art: STORY_SPIRITS[next.encounter.leadSpiritId].artworkSrc,
        line: "漂亮！正中五行弱點——別停手，再追擊一次！",
      };
      pushLog(`「${skill.name}」命中五行弱點（${attackEl}剋${next.encounter.element}），造成 ${dmg} 傷害並削盾！`);
      if (next.bossHp <= 0) {
        next.phase = "victory";
        pushLog(next.encounter.victorySealLine);
        return next;
      }
      if (next.bossShield === 0) {
        next.allOutReady = true;
        next.oneMoreActive = true;
        pushLog(next.encounter.breakLine);
        return next;
      }
      if (!state.oneMoreActive) {
        next.oneMoreActive = true;
        return next;
      }
      next.oneMoreActive = false;
      next.phase = "enemy_pending";
      return next;
    }

    next.oneMoreActive = false;
    next.hitFlash = "normal";
    next.floatingPopup = { text: `${skill.tenGodLabel}強攻 -${dmg}`, tone: "normal" };
    pushLog(`施展「${skill.name}」，造成 ${dmg} 傷害。`);
    next.phase = next.bossHp <= 0 ? "victory" : "enemy_pending";
    return next;
  }

  // 5. ELEMENTAL BASIC ATTACK (破局・五行攻)
  if (action.type === "element_attack") {
    const attackEl = action.element;
    const isWeak = WUXING_OVERCOMES[attackEl] === next.encounter.element;
    const isResisted = WUXING_OVERCOMES[next.encounter.element] === attackEl;
    const dmg = Math.round(
      next.playerAtk * (isWeak ? 1.25 : isResisted ? 0.65 : 1) * dmgMult,
    );
    next.bossHp = Math.max(0, next.bossHp - dmg);
    next.bondGauge = Math.min(100, next.bondGauge + (isWeak ? 20 : 10));

    if (isWeak) {
      next.bossShield = Math.max(0, next.bossShield - 1);
      if (next.encounter.sihuaLaw === "化祿") {
        next.playerSp = Math.min(next.playerMaxSp, next.playerSp + 12);
      }
      next.hitFlash = "weak";
      next.floatingPopup = {
        text: `${attackEl}剋${next.encounter.element} WEAK！-${dmg} 乘勢連擊`,
        tone: "weak",
      };
      next.spiritCutIn = {
        spiritId: next.encounter.leadSpiritId,
        name: STORY_SPIRITS[next.encounter.leadSpiritId].name,
        art: STORY_SPIRITS[next.encounter.leadSpiritId].artworkSrc,
        line: `就是這一下！${attackEl}氣直破${next.encounter.element}盾——乘勢再攻！`,
      };
      pushLog(`以「${attackEl}」系破局攻命中弱點，造成 ${dmg} 傷害並擊碎 1 層執念護盾！`);
      if (next.bossHp <= 0) {
        next.phase = "victory";
        pushLog(next.encounter.victorySealLine);
        return next;
      }
      if (next.bossShield === 0) {
        next.allOutReady = true;
        next.oneMoreActive = true;
        pushLog(next.encounter.breakLine);
        return next;
      }
      if (!state.oneMoreActive) {
        next.oneMoreActive = true;
        return next;
      }
      next.oneMoreActive = false;
      next.phase = "enemy_pending";
      return next;
    }

    next.oneMoreActive = false;
    next.hitFlash = "normal";
    next.floatingPopup = {
      text: isResisted ? `屬性受剋 -${dmg}` : `${attackEl}系斬擊 -${dmg}`,
      tone: isResisted ? "warn" : "normal",
    };
    pushLog(
      isResisted
        ? `「${attackEl}」氣被心魔的「${next.encounter.element}」壓制，僅造成 ${dmg} 傷害。`
        : `以「${attackEl}」系破局攻造成 ${dmg} 傷害。`,
    );
    next.phase = next.bossHp <= 0 ? "victory" : "enemy_pending";
    return next;
  }

  return next;
}

export function executeEnemyTurn(state: BattleState): BattleState {
  if (state.phase !== "enemy_pending") return state;

  const next: BattleState = {
    ...state,
    turn: state.turn + 1,
    phase: "player",
    oneMoreActive: false,
    critBuffTurns: Math.max(0, state.critBuffTurns - 1),
    bossDebuffTurns: Math.max(0, state.bossDebuffTurns - 1),
    hitFlash: "none",
    floatingPopup: null,
    spiritCutIn: null,
    logs: [...state.logs],
  };

  const pushLog = (msg: string) => {
    next.logs = [msg, ...next.logs].slice(0, 6);
  };

  if (next.bossStunned) {
    next.bossStunned = false;
    next.floatingPopup = { text: "樞鶴斷脈生效・心魔行動中斷！", tone: "weak" };
    pushLog("心魔受樞鶴斷脈牽制，本回合無法出手！");
    return next;
  }

  const atkFactor =
    (next.encounter.sihuaLaw === "化權" ? 1.25 : 1) *
    (next.bossDebuffTurns > 0 ? 0.7 : 1);

  if (next.bossIntent === "charge_ji") {
    next.bossIntent = "unleash_ji";
    next.hitFlash = "enemy";
    next.floatingPopup = { text: "心魔蓄力「化忌反噬」・下回合警戒！", tone: "warn" };
    next.spiritCutIn = {
      spiritId: "yaoni",
      name: STORY_SPIRITS.yaoni.name,
      art: STORY_SPIRITS.yaoni.artworkSrc,
      line: "小心！他在聚氣準備化忌反噬——開守心，或讓樞鶴直接斷脈！",
    };
    pushLog("心魔正在凝聚「化忌反噬」！下回合將爆發高傷害，建議守心防禦或破盾打斷。");
    return next;
  }

  let rawDmg =
    next.bossIntent === "unleash_ji"
      ? Math.round(next.bossAtk * 1.75 * atkFactor)
      : Math.round(next.bossAtk * atkFactor);

  if (next.yaoniInvulnerable) {
    next.yaoniInvulnerable = false;
    rawDmg = 0;
    next.hitFlash = "guard";
    next.floatingPopup = { text: "曜猊玄鐵鎮門・完全格擋 0 傷！", tone: "heal" };
    pushLog("曜猊的玄鐵鎮門硬生生擋下了心魔攻勢，主角毫髮無傷！");
  } else {
    if (next.playerGuarding) {
      rawDmg = Math.round(rawDmg * 0.45);
    }
    next.playerHp = Math.max(0, next.playerHp - rawDmg);
    next.bondGauge = Math.min(100, next.bondGauge + 12);
    next.hitFlash = "enemy";
    next.floatingPopup = {
      text:
        next.bossIntent === "unleash_ji"
          ? `化忌反噬！-${rawDmg} HP`
          : `心魔反擊 -${rawDmg} HP`,
      tone: "warn",
    };
    pushLog(
      next.bossIntent === "unleash_ji"
        ? `心魔引爆「化忌反噬」，造成 ${rawDmg} 傷害${next.playerGuarding ? "（守心減傷）" : ""}！`
        : `心魔發動執念斬擊，造成 ${rawDmg} 傷害${next.playerGuarding ? "（守心減傷）" : ""}。`,
    );
  }

  // Rotate next intent
  if (next.encounter.sihuaLaw === "化忌") {
    next.bossIntent = next.bossIntent === "unleash_ji" ? "strike" : "charge_ji";
  } else {
    next.bossIntent = next.turn % 3 === 0 ? "charge_ji" : "strike";
  }

  if (next.playerHp <= 0) {
    next.phase = "defeat";
    pushLog("心神耗盡，被迫撤出星門——調整五行策略後隨時可再戰。");
  }

  return next;
}
