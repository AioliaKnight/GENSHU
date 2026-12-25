/**
 * GENSHU CHRONICLES (/living-app) — v2.0 Professional 5-Layer Interactive Metaphysical Battle Engine
 *
 * Pure deterministic TypeScript (DOM-free):
 * Layer 1: Active Timing QTE (天時落子判定) + 1.25s Active Parry (化煞反擊)
 * Layer 2: Qimen 8-Doors 3-Stance Switcher (開門・破陣 / 生門・養氣 / 景門・觀微)
 * Layer 3: BaZi Strength (身旺/中和/身弱) + Five-Element Generation Chain (五行相生連攜) & Overcoming Break
 * Layer 4: Rotating Natal Planetary Aspects (行星相位場) + 1/battle Natal Tarot Trump (本命塔羅王牌)
 * Layer 5: XiaoLiuRen Opening Omen (今日小六壬) + P5 Boss Shadow Negotiation (心防交涉・雙路線通關)
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  STORY_SPIRITS,
  matchPalaceRoomByName,
  type StorySpiritId,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import type { ConfidantStatus, SocialStatItem } from "./rpgGameplayEngine";
import { SEAL_RELICS, type PlayerProgression, type StoryBranchChoice } from "./chronicleStoryEngine";

export type WuXingElement = "木" | "火" | "土" | "金" | "水";
export type SiHuaLaw = "化祿" | "化權" | "化科" | "化忌" | "平宮";
export type QimenStanceId = "kai" | "sheng" | "jing";
export type TimingGrade = "gold" | "silver" | "miss";

export const WUXING_ORDER: readonly WuXingElement[] = ["木", "火", "土", "金", "水"];

export const WUXING_OVERCOMES: Record<WuXingElement, WuXingElement> = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

export const WUXING_GENERATES: Record<WuXingElement, WuXingElement> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

export function getWeaknessElement(target: WuXingElement): WuXingElement {
  for (const el of WUXING_ORDER) {
    if (WUXING_OVERCOMES[el] === target) return el;
  }
  return "木";
}

export function getGeneratorElement(target: WuXingElement): WuXingElement {
  for (const el of WUXING_ORDER) {
    if (WUXING_GENERATES[el] === target) return el;
  }
  return "水";
}

export interface QimenStanceMeta {
  id: QimenStanceId;
  name: string;
  shortLabel: string;
  effectText: string;
}

export const QIMEN_STANCES: readonly QimenStanceMeta[] = [
  {
    id: "kai",
    name: "開門・破陣",
    shortLabel: "開門",
    effectText: "攻 +30% / 受創 +20%",
  },
  {
    id: "sheng",
    name: "生門・養氣",
    shortLabel: "生門",
    effectText: "每回合回 10 HP/SP · 攻 -15%",
  },
  {
    id: "jing",
    name: "景門・觀微",
    shortLabel: "景門",
    effectText: "QTE 金區 +45% · 暴擊 +20%",
  },
];

export interface NegotiationOption {
  id: "insight" | "courage" | "resonance";
  statId: "insight" | "courage" | "resonance";
  statLabel: string;
  threshold: number;
  label: string;
  successLine: string;
  failLine: string;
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
  mapX: number;
  mapY: number;
  sealName: string;
  rewardStatA: "洞察" | "破局" | "共鳴" | "膽識" | "定力";
  rewardStatB: "洞察" | "破局" | "共鳴" | "膽識" | "定力";
  shadowQuestion: string;
  negotiationOptions: readonly NegotiationOption[];
}

function buildNegotiationPack(
  question: string,
  insightOpt: string,
  courageOpt: string,
  resonanceOpt: string,
): { shadowQuestion: string; negotiationOptions: readonly NegotiationOption[] } {
  return {
    shadowQuestion: question,
    negotiationOptions: [
      {
        id: "insight",
        statId: "insight",
        statLabel: "洞察檢定",
        threshold: 55,
        label: insightOpt,
        successLine: "「……被你看穿了。原來執著本身才是我最怕的破綻。」",
        failLine: "「少拿大道理敷衍我！你的眼神還在猶豫！」",
      },
      {
        id: "courage",
        statId: "courage",
        statLabel: "膽識檢定",
        threshold: 55,
        label: courageOpt,
        successLine: "「好一個不閃不避的底氣……這座殿堂，交給你掌局。」",
        failLine: "「光憑嘴硬可壓不住這股煞氣！再接我一招！」",
      },
      {
        id: "resonance",
        statId: "resonance",
        statLabel: "共鳴檢定",
        threshold: 55,
        label: resonanceOpt,
        successLine: "「……你竟然沒急著否定我。行吧，我退回星印裡陪你走。」",
        failLine: "「溫情攻勢對執念沒用，先把護盾打碎再談！」",
      },
    ],
  };
}

export const DUAL_GATE_CHAPTERS: readonly DualGateChapterMeta[] = [
  {
    chapterNo: 1, roomId: "self", palaceLabel: "命宮", plainTitle: "自己",
    zodiacSign: "白羊星幕", zodiacElement: "火", guardianPlanet: "火星", element: "火",
    shadowArchetype: "假面先鋒", leadSpiritId: "xuanhu", mapX: 62, mapY: 64,
    sealName: "命宮破殼印", rewardStatA: "膽識", rewardStatB: "破局",
    ...buildNegotiationPack(
      "「摘掉這張討喜的面具，你真的敢讓大家看見原本的你嗎？」",
      "面具只是工具，現在起由我決定何時戴、何時摘。",
      "怕什麼，原本的我才是最有殺傷力的底牌。",
      "我不用討好所有人，懂我的人自然會留下。",
    ),
  },
  {
    chapterNo: 2, roomId: "wealth", palaceLabel: "財帛宮", plainTitle: "錢的節奏",
    zodiacSign: "金牛星幕", zodiacElement: "土", guardianPlanet: "金星", element: "金",
    shadowArchetype: "焦慮守財影", leadSpiritId: "shuhe", mapX: 150, mapY: 42,
    sealName: "財帛定衡印", rewardStatA: "洞察", rewardStatB: "定力",
    ...buildNegotiationPack(
      "「數字還沒翻倍就想停手？你就不怕下一波風浪把你吞了？」",
      "資源要算結構與節奏，盲目加碼只是把焦慮當策略。",
      "我設好止損底線，敢進場也敢空手等機會。",
      "安全感來自我的實力，而不是帳面上永遠不夠的焦慮。",
    ),
  },
  {
    chapterNo: 3, roomId: "siblings", palaceLabel: "兄弟宮", plainTitle: "手足",
    zodiacSign: "雙子星幕", zodiacElement: "風", guardianPlanet: "水星", element: "木",
    shadowArchetype: "失焦鏡像", leadSpiritId: "yaoni", mapX: 245, mapY: 60,
    sealName: "兄弟同頻印", rewardStatA: "共鳴", rewardStatB: "洞察",
    ...buildNegotiationPack(
      "「身邊每個人都在給建議，你到底要聽誰的才不會走錯？」",
      "訊息要過濾，雜訊歸雜訊，核心判斷只能留給自己。",
      "別人的經驗我收下，但最後落子由我全權負責。",
      "真正同頻的夥伴不會催我，會陪我把話說清楚。",
    ),
  },
  {
    chapterNo: 4, roomId: "property", palaceLabel: "田宅宮", plainTitle: "家與落腳",
    zodiacSign: "巨蟹星幕", zodiacElement: "水", guardianPlanet: "月亮", element: "土",
    shadowArchetype: "孤島守衛", leadSpiritId: "yaoni", mapX: 342, mapY: 46,
    sealName: "田宅歸心印", rewardStatA: "定力", rewardStatB: "共鳴",
    ...buildNegotiationPack(
      "「把城牆築高一點才安全吧？打開門只會讓自己受傷。」",
      "真正的防線是清楚的界線，而不是把自己關進孤島。",
      "就算偶爾風雨進來，我也有本事重新站穩。",
      "承認需要休息和依靠，並不等於軟弱。",
    ),
  },
  {
    chapterNo: 5, roomId: "children", palaceLabel: "子女宮", plainTitle: "創造與延伸",
    zodiacSign: "獅子星幕", zodiacElement: "火", guardianPlanet: "太陽", element: "火",
    shadowArchetype: "過度燃燒者", leadSpiritId: "xuanhu", mapX: 438, mapY: 66,
    sealName: "子女熾光印", rewardStatA: "破局", rewardStatB: "膽識",
    ...buildNegotiationPack(
      "「如果沒有掌聲和聚光燈，你還願意繼續創造下去嗎？」",
      "作品的價值在於它本身是否成立，掌聲只是副產品。",
      "有沒有人看，我都照樣把這局做到極致。",
      "留點火苗給自己享受過程，才燒得長久。",
    ),
  },
  {
    chapterNo: 6, roomId: "health", palaceLabel: "疾厄宮", plainTitle: "身體與界線",
    zodiacSign: "處女星幕", zodiacElement: "土", guardianPlanet: "水星", element: "土",
    shadowArchetype: "過勞校對官", leadSpiritId: "yaoni", mapX: 536, mapY: 54,
    sealName: "疾厄止息印", rewardStatA: "定力", rewardStatB: "洞察",
    ...buildNegotiationPack(
      "「還有三個細節沒修到滿分，現在就喊停，你不覺得愧疚嗎？」",
      "八十分能上線的節奏，勝過燃盡自己換來的延遲完美。",
      "今天收工就是收工，我拒絕被完美主義綁架。",
      "身體在提醒我降速，聽它的話才能走更遠。",
    ),
  },
  {
    chapterNo: 7, roomId: "spouse", palaceLabel: "夫妻宮", plainTitle: "感情",
    zodiacSign: "天秤星幕", zodiacElement: "風", guardianPlanet: "金星", element: "金",
    shadowArchetype: "失衡天平影", leadSpiritId: "shuhe", mapX: 520, mapY: 168,
    sealName: "夫妻對等印", rewardStatA: "共鳴", rewardStatB: "膽識",
    ...buildNegotiationPack(
      "「只要你多退讓一步就能維持和平，幹嘛非把底線說破？」",
      "靠單方面退讓換來的平靜，遲早會在更痛的地方反彈。",
      "真正對等的關係，禁得起把真實需求攤開來談。",
      "我珍惜這段連結，所以更該誠實而不是委屈自己。",
    ),
  },
  {
    chapterNo: 8, roomId: "friends", palaceLabel: "僕役宮", plainTitle: "朋友與盟友",
    zodiacSign: "天蠍星幕", zodiacElement: "水", guardianPlanet: "冥王星", element: "水",
    shadowArchetype: "深淵執棋者", leadSpiritId: "shuhe", mapX: 424, mapY: 186,
    sealName: "盟友破霧印", rewardStatA: "洞察", rewardStatB: "共鳴",
    ...buildNegotiationPack(
      "「人心隔肚皮，不如先防著所有人，才不會被背刺吧？」",
      "看清利害邊界就能合作，不需要把猜忌當成全部鎧甲。",
      "敢給信任，也敢在越界時果斷止損。",
      "篩掉不對頻的人，把心力留給真正並肩的盟友。",
    ),
  },
  {
    chapterNo: 9, roomId: "travel", palaceLabel: "遷移宮", plainTitle: "外出與遠方",
    zodiacSign: "射手星幕", zodiacElement: "火", guardianPlanet: "木星", element: "木",
    shadowArchetype: "流亡旅人", leadSpiritId: "xuanhu", mapX: 326, mapY: 164,
    sealName: "遷移破界印", rewardStatA: "破局", rewardStatB: "膽識",
    ...buildNegotiationPack(
      "「換個新戰場多痛快？幹嘛非留在原地收拾這堆爛攤子？」",
      "逃避沒有收尾的課題，走到下一個城市只會重演。",
      "我先把眼前這關打穿，再堂堂正正奔向下一個遠方。",
      "遠方是為了拓展視野，而不是躲避當下。",
    ),
  },
  {
    chapterNo: 10, roomId: "career", palaceLabel: "官祿宮", plainTitle: "事業",
    zodiacSign: "摩羯星幕", zodiacElement: "土", guardianPlanet: "土星", element: "土",
    shadowArchetype: "鐵血王座影", leadSpiritId: "shuhe", mapX: 230, mapY: 182,
    sealName: "官祿星印", rewardStatA: "破局", rewardStatB: "定力",
    ...buildNegotiationPack(
      "「不拼命握緊一切權責，你就不怕整盤局在你手裡失控嗎？」",
      "把權責分出去、盯住關鍵節點，才看得見真正的全局。",
      "就算局面翻轉，我也有本事親手重排棋局。",
      "承認自己不可能扛下所有事，反而是專業的開始。",
    ),
  },
  {
    chapterNo: 11, roomId: "fortune", palaceLabel: "福德宮", plainTitle: "內心與精神",
    zodiacSign: "水瓶星幕", zodiacElement: "風", guardianPlanet: "天王星", element: "水",
    shadowArchetype: "冷眼旁觀者", leadSpiritId: "xuanhu", mapX: 138, mapY: 166,
    sealName: "福德無界印", rewardStatA: "洞察", rewardStatB: "定力",
    ...buildNegotiationPack(
      "「只要抽離情緒當個旁觀者，就永遠不會被煩惱拉下水吧？」",
      "冷靜能看清局勢，但只有走進現場才算真正活過。",
      "我保留清醒的腦袋，但不再逃避該投入的熱血。",
      "允許自己有波動，心靈才不會變成空殼。",
    ),
  },
  {
    chapterNo: 12, roomId: "parents", palaceLabel: "父母宮", plainTitle: "長輩與承傳",
    zodiacSign: "雙魚星幕", zodiacElement: "水", guardianPlanet: "海王星", element: "水",
    shadowArchetype: "潮汐回聲", leadSpiritId: "yaoni", mapX: 56, mapY: 184,
    sealName: "終幕和解印", rewardStatA: "共鳴", rewardStatB: "定力",
    ...buildNegotiationPack(
      "「上一代留下的期待與舊劇本，你真的有資格改寫嗎？」",
      "我承接好的養分，但舊時代的框架到我這一代為止。",
      "這盤活棋的名字是我自己的，從今往後由我執筆。",
      "和解不是順從，而是帶著理解走出屬於自己的路。",
    ),
  },
];

export interface ResolvedChapterEncounter extends DualGateChapterMeta {
  majorStar: string;
  bossName: string;
  bossArtSrc: string;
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
  化科: "化科解厄：樞鶴全程標記弱點五行，QTE 金區寬度額外加寬。",
  化忌: "化忌警戒：心魔每兩回合蓄力「化忌反噬」，破盾後可發動最強三靈總攻擊。",
  平宮: "平宮試煉：無場地干擾，專注運用奇門三陣與五行相生連攜破防。",
};

function selectBossPortrait(majorStar: string): string {
  if (/七殺|破軍|貪狼|廉貞/.test(majorStar)) return "/living-app/boss-shasha-shadow.webp";
  if (/紫微|天府|武曲|天相/.test(majorStar)) return "/living-app/boss-ziwei-shadow.webp";
  return "/living-app/boss-tianji-shadow.webp";
}

export function resolveChapterEncounter(
  chapter: DualGateChapterMeta,
  analysis: UnifiedAnalysisResponse,
): ResolvedChapterEncounter {
  const palace = analysis.ziwei.palaces.find((p) => matchPalaceRoomByName(p.name).id === chapter.roomId);
  const majorStar = palace?.majorStars[0]?.name ?? "空宮借光";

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

  return {
    ...chapter,
    majorStar,
    bossName,
    bossArtSrc: selectBossPortrait(majorStar),
    sihuaLaw,
    sihuaRuleText: SIHUA_RULES[sihuaLaw],
    weaknessElement,
    openingTaunt:
      sihuaLaw === "化忌"
        ? `「${chapter.palaceLabel}化忌的舊帳，你以為躲得掉？${majorStar}早就把退路封死了！」`
        : `「踏進${chapter.zodiacSign}還想改寫${chapter.palaceLabel}？先接下${majorStar}這三招再說！」`,
    breakLine: `「不可能……${weaknessElement}剋${chapter.element}，我的執念護盾竟然碎了？！」`,
    victorySealLine: `「${chapter.sealName}已點亮。這一殿的舊劇本，從此刻起由你重寫。」`,
  };
}

export type BossIntent = "strike" | "charge_ji" | "unleash_ji";

export interface TenGodSkill {
  id: "guansha" | "shishang" | "yinxing" | "caixing";
  name: string;
  tenGodLabel: string;
  spCost: number;
  element: WuXingElement | "auto_weak";
  usesQte: boolean;
  desc: string;
}

export interface SpiritAssistSkill {
  spiritId: StorySpiritId;
  name: string;
  skillName: string;
  bondCost: number;
  desc: string;
}

export interface BattleAspectField {
  label: string;
  nature: "和諧" | "張力" | "融合";
  effectText: string;
}

export interface NatalTarotTrump {
  roman: string;
  name: string;
  element: "火" | "水" | "風" | "土";
  effectLine: string;
}

export interface XiaoLiuRenOmen {
  palace: string;
  effectText: string;
}

export type HitFlashKind = "none" | "weak" | "normal" | "heal" | "guard" | "allout" | "enemy" | "parry";

export interface BattleState {
  encounter: ResolvedChapterEncounter;
  turn: number;
  phase: "player" | "enemy_pending" | "victory" | "defeat";
  victoryRoute: "combat" | "negotiation" | null;

  playerElement: WuXingElement;
  secondaryElement: WuXingElement;
  baziStrengthMode: "身旺・洩秀爆發" | "身弱・印比護體" | "中和・流轉平衡";
  qimenStance: QimenStanceId;
  qimenDoorLabel: string;

  /** Five-Element Generation Chain (木→火→土) */
  elementChain: WuXingElement[];
  chainMult: number;

  /** Rotating Planetary Aspects from player's natal chart */
  aspectPool: BattleAspectField[];
  activeAspect: BattleAspectField;

  /** 1/battle Natal Tarot Trump Card */
  natalTarot: NatalTarotTrump;
  tarotUsed: boolean;

  /** Daily XiaoLiuRen Opening Omen */
  xiaoLiuRen: XiaoLiuRenOmen;

  playerHp: number;
  playerMaxHp: number;
  playerSp: number;
  playerMaxSp: number;
  playerAtk: number;
  playerGuarding: boolean;
  yaoniInvulnerable: boolean;
  critBuffTurns: number;
  bondGauge: number;
  oneMoreActive: boolean;
  allOutReady: boolean;
  negotiationUnlocked: boolean;

  bossHp: number;
  bossMaxHp: number;
  bossShield: number;
  bossMaxShield: number;
  bossAtk: number;
  bossDebuffTurns: number;
  bossStunned: boolean;
  bossIntent: BossIntent;

  socialStatScores: Record<"insight" | "courage" | "resonance", number>;
  equippedSeals: string[];
  relicQteGoldBonus: number;
  relicTurnRegenHp: number;
  relicNegotiationDiscount: number;
  relicKaiNoPenalty: boolean;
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

function buildAspectPool(analysis: UnifiedAnalysisResponse): BattleAspectField[] {
  const realAspects = (analysis.natalChart?.aspects ?? []).slice(0, 6);
  if (realAspects.length > 0) {
    return realAspects.map((a) => ({
      label: `${a.planetA}${a.planetB}${a.type}`,
      nature: a.nature,
      effectText:
        a.nature === "和諧"
          ? "和諧相位：本回合 SP 消耗減半、相生連攜倍率加成"
          : a.nature === "張力"
            ? "張力相位：雙方傷害 +25%、QTE 正時破盾 ×2"
            : "融合相位：本回合靈獸羈絆累積 +50%",
    }));
  }
  return [
    { label: "太陽木星三分拱", nature: "和諧", effectText: "和諧相位：本回合 SP 消耗減半、相生連攜倍率加成" },
    { label: "火星冥王四分刑", nature: "張力", effectText: "張力相位：雙方傷害 +25%、QTE 正時破盾 ×2" },
    { label: "日月合相", nature: "融合", effectText: "融合相位：本回合靈獸羈絆累積 +50%" },
  ];
}

export function getTenGodSkills(playerElement: WuXingElement, aspect: BattleAspectField): TenGodSkill[] {
  const genEl = getGeneratorElement(playerElement);
  const overcomeEl = WUXING_OVERCOMES[playerElement];
  const spFactor = aspect.nature === "和諧" ? 0.5 : 1;
  return [
    {
      id: "guansha",
      name: `官殺破障・${overcomeEl}鋒`,
      tenGodLabel: "官殺",
      spCost: Math.round(14 * spFactor),
      element: overcomeEl,
      usesQte: true,
      desc: `「${overcomeEl}」系高威強攻，配合 QTE 正時可疊出高爆發。`,
    },
    {
      id: "shishang",
      name: "食傷變象・逆行破盾",
      tenGodLabel: "食傷",
      spCost: Math.round(18 * spFactor),
      element: "auto_weak",
      usesQte: true,
      desc: "自動切換剋制心魔的五行，必中 WEAK 並搶乘勢連擊。",
    },
    {
      id: "yinxing",
      name: `印星歸元・${genEl}生護心`,
      tenGodLabel: "印星",
      spCost: Math.round(12 * spFactor),
      element: genEl,
      usesQte: false,
      desc: `運轉「${genEl}」相生大回血 36 HP 並展開減傷護盾。`,
    },
    {
      id: "caixing",
      name: "財星借勢・斷糧聚氣",
      tenGodLabel: "財星",
      spCost: Math.round(10 * spFactor),
      element: playerElement,
      usesQte: false,
      desc: "削弱心魔 30% 攻擊 2 回合，並推進靈獸羈絆 +35%。",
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
      desc: "直接削去 1 層執念護盾，並賦予 2 回合暴擊強化。",
    },
    {
      spiritId: "yaoni",
      name: `曜猊 (Rank ${rankOf("yaoni")})`,
      skillName: "玄鐵鎮門",
      bondCost: 45,
      desc: "展開 1 回合完全免傷護盾並回血 26 HP，零傷吃下化忌反噬。",
    },
    {
      spiritId: "shuhe",
      name: `樞鶴 (Rank ${rankOf("shuhe")})`,
      skillName: "落子斷脈",
      bondCost: 50,
      desc: "打斷心魔下回合行動，主角立刻獲得乘勢連擊 1 MORE。",
    },
  ];
}

export function createBattleState(params: {
  encounter: ResolvedChapterEncounter;
  analysis: UnifiedAnalysisResponse;
  socialStats: SocialStatItem[];
  answeredRatio: number;
  equippedSeals?: string[];
  progression?: PlayerProgression;
  storyBuff?: StoryBranchChoice["buffId"] | null;
}): BattleState {
  const {
    encounter,
    analysis,
    socialStats,
    answeredRatio,
    equippedSeals = [],
    progression,
    storyBuff = null,
  } = params;

  // Aggregate real equipped Star-Seal Relic bonuses
  let relicHp = 0;
  let relicSp = 0;
  let relicAtk = 0;
  let relicQteGoldBonus = 0;
  let relicStartBond = 0;
  let relicTurnRegenHp = 0;
  let relicNegotiationDiscount = 0;
  let relicKaiNoPenalty = false;
  for (const sid of equippedSeals.slice(0, 3)) {
    const r = SEAL_RELICS[sid];
    if (!r) continue;
    relicHp += r.hpBonus ?? 0;
    relicSp += r.spBonus ?? 0;
    relicAtk += r.atkBonus ?? 0;
    relicQteGoldBonus += r.qteGoldBonus ?? 0;
    relicStartBond += r.startBondBonus ?? 0;
    relicTurnRegenHp += r.turnRegenHp ?? 0;
    relicNegotiationDiscount += r.negotiationDiscount ?? 0;
    if (r.kaiNoDefensePenalty) relicKaiNoPenalty = true;
  }
  const statVal = (id: SocialStatItem["id"]) =>
    socialStats.find((s) => s.id === id)?.score ?? 58;

  const playerElement = normalizeElement(analysis.bazi.dayMaster?.element);
  const secondaryElement =
    encounter.weaknessElement === playerElement
      ? getGeneratorElement(playerElement)
      : encounter.weaknessElement;

  const strengthLabel = analysis.bazi.dayMaster?.strengthLabel ?? "中和";
  const baziStrengthMode: BattleState["baziStrengthMode"] = /旺/.test(strengthLabel)
    ? "身旺・洩秀爆發"
    : /弱/.test(strengthLabel)
      ? "身弱・印比護體"
      : "中和・流轉平衡";

  const xlrPalace = analysis.dailyFortune?.palace ?? "速喜";
  const xiaoLiuRenMap: Record<string, string> = {
    大安: "開局自帶曜猊護盾",
    速喜: "首回合自帶乘勢連擊 1 MORE",
    赤口: "首兩回合暴擊強化",
    小吉: "開局心力 +15 與羈絆 +15%",
    留連: "心魔首回合攻勢延後",
    空亡: "本命塔羅王牌威力加倍",
  };

  const soul = analysis.natalTarot?.soulCard;
  const natalTarot: NatalTarotTrump = {
    roman: soul?.roman ?? "VII",
    name: soul?.name ?? "戰車",
    element: soul?.element ?? "火",
    effectLine: "無視屬性破除 2 層護盾、回復 28 HP 並造成星界重擊！",
  };

  const aspectPool = buildAspectPool(analysis);
  const playerMaxHp = Math.round(96 + statVal("composure") * 0.45 + (progression?.hpBonus ?? 0) + relicHp);
  const playerMaxSp = Math.round(70 + statVal("insight") * 0.35 + (progression?.spBonus ?? 0) + relicSp);
  const playerAtk = Math.round(18 + statVal("breakthrough") * 0.24 + statVal("courage") * 0.14 + (progression?.atkBonus ?? 0) + relicAtk);
  const resonanceBonusPct = Math.round(answeredRatio * 20);

  const isJi = encounter.sihuaLaw === "化忌";
  const bossMaxShield = isJi ? 4 : 3;
  const bossMaxHp = isJi ? 270 : 225;
  const bossAtk = isJi ? 25 : 20;

  const leadSpirit = STORY_SPIRITS[encounter.leadSpiritId];

  return {
    encounter,
    turn: 1,
    phase: "player",
    victoryRoute: null,

    playerElement,
    secondaryElement,
    baziStrengthMode,
    qimenStance: "kai",
    qimenDoorLabel: analysis.qimen?.zhiShiDoor ?? "開門",

    elementChain: [],
    chainMult: 1,

    aspectPool,
    activeAspect: aspectPool[0],

    natalTarot,
    tarotUsed: false,
    xiaoLiuRen: {
      palace: xlrPalace,
      effectText: xiaoLiuRenMap[xlrPalace] ?? "天時平和",
    },

    playerHp: playerMaxHp,
    playerMaxHp,
    playerSp: Math.min(playerMaxSp, playerMaxSp + (xlrPalace === "小吉" || storyBuff === "start_guard" ? 15 : 0)),
    playerMaxSp,
    playerAtk,
    playerGuarding: false,
    yaoniInvulnerable: xlrPalace === "大安" || storyBuff === "start_guard",
    critBuffTurns: xlrPalace === "赤口" ? 2 : 0,
    bondGauge: Math.min(100, (xlrPalace === "小吉" ? 50 : 35) + relicStartBond + (storyBuff === "start_one_more" ? 15 : 0)),
    oneMoreActive: xlrPalace === "速喜" || storyBuff === "start_one_more",
    allOutReady: false,
    negotiationUnlocked: false,

    bossHp: bossMaxHp,
    bossMaxHp,
    bossShield: bossMaxShield,
    bossMaxShield,
    bossAtk,
    bossDebuffTurns: 0,
    bossStunned: xlrPalace === "留連",
    bossIntent: isJi ? "charge_ji" : "strike",

    socialStatScores: {
      insight: statVal("insight"),
      courage: statVal("courage"),
      resonance: statVal("resonance"),
    },
    equippedSeals: equippedSeals.slice(0, 3),
    relicQteGoldBonus,
    relicTurnRegenHp,
    relicNegotiationDiscount,
    relicKaiNoPenalty,
    resonanceBonusPct,
    hitFlash: "none",
    floatingPopup: null,
    spiritCutIn: {
      spiritId: leadSpirit.id,
      name: leadSpirit.name,
      art: leadSpirit.artworkSrc,
      line: `今日小六壬「${xlrPalace}」！對方是「${encounter.element}」屬，先用奇門切陣，再用「${encounter.weaknessElement}」系抓準金區落子！`,
    },
    logs: [
      `第 ${encounter.chapterNo} 章開戰：${encounter.palaceLabel} × ${encounter.zodiacSign}（${encounter.sihuaLaw}）· 今日小六壬「${xlrPalace}」。`,
      encounter.openingTaunt,
    ],
  };
}

export type PlayerBattleAction =
  | { type: "switch_stance"; stance: QimenStanceId }
  | { type: "element_attack"; element: WuXingElement; timingGrade: TimingGrade }
  | { type: "tengod_skill"; skillId: TenGodSkill["id"]; timingGrade: TimingGrade }
  | { type: "guard_generate" }
  | { type: "spirit_assist"; spiritId: StorySpiritId }
  | { type: "tarot_trump" }
  | { type: "all_out_break" }
  | { type: "negotiate_choice"; optionId: NegotiationOption["id"] };

function applyElementChain(
  prevChain: WuXingElement[],
  usedEl: WuXingElement,
  aspectNature: BattleAspectField["nature"],
): { nextChain: WuXingElement[]; chainTriggered: boolean; chainMult: number } {
  const last = prevChain[prevChain.length - 1];
  if (last && WUXING_GENERATES[last] === usedEl) {
    const nextChain = [...prevChain, usedEl].slice(-3);
    const step = nextChain.length >= 3 ? 1.65 : 1.35;
    const bonus = aspectNature === "和諧" ? 0.15 : 0;
    return { nextChain, chainTriggered: true, chainMult: Number((step + bonus).toFixed(2)) };
  }
  return { nextChain: [usedEl], chainTriggered: false, chainMult: 1 };
}

export function executePlayerAction(state: BattleState, action: PlayerBattleAction): BattleState {
  if (state.phase !== "player") return state;

  const next: BattleState = {
    ...state,
    hitFlash: "none",
    floatingPopup: null,
    spiritCutIn: null,
    logs: [...state.logs],
  };

  const pushLog = (msg: string) => {
    next.logs = [msg, ...next.logs].slice(0, 6);
  };

  // Free Qimen Stance Switch (does not consume turn)
  if (action.type === "switch_stance") {
    if (next.qimenStance === action.stance) return state;
    next.qimenStance = action.stance;
    const meta = QIMEN_STANCES.find((q) => q.id === action.stance);
    if (next.baziStrengthMode === "中和・流轉平衡") {
      next.playerSp = Math.min(next.playerMaxSp, next.playerSp + 5);
    }
    next.floatingPopup = { text: `奇門切陣：${meta?.name ?? action.stance}`, tone: "normal" };
    pushLog(`奇門陣位切換為「${meta?.name}」（${meta?.effectText}）。`);
    return next;
  }

  next.playerGuarding = false;

  const stanceAtkMult = next.qimenStance === "kai" ? 1.3 : next.qimenStance === "sheng" ? 0.85 : 1;
  const aspectAtkMult = next.activeAspect.nature === "張力" ? 1.25 : 1;
  const bondMult = next.activeAspect.nature === "融合" ? 1.5 : 1;
  const baseDmgMult =
    stanceAtkMult *
    aspectAtkMult *
    (1 + next.resonanceBonusPct / 100) *
    (next.encounter.sihuaLaw === "化權" ? 1.25 : 1) *
    (next.critBuffTurns > 0 ? 1.28 : 1) *
    (next.qimenStance === "jing" ? 1.12 : 1);

  const checkUnlockNegotiation = () => {
    if (next.bossHp <= next.bossMaxHp * 0.55 || next.bossShield === 0) {
      next.negotiationUnlocked = true;
    }
  };

  // 1. P5 BOSS SHADOW NEGOTIATION (心防交涉・雙路線通關)
  if (action.type === "negotiate_choice" && next.negotiationUnlocked) {
    const opt = next.encounter.negotiationOptions.find((o) => o.id === action.optionId);
    if (!opt) return state;
    const score = next.socialStatScores[opt.statId] ?? 55;
    // Always high chance when shield broken or stat meets threshold
    const effectiveThreshold = Math.max(30, opt.threshold - next.relicNegotiationDiscount);
    const success = score >= effectiveThreshold || next.bossShield === 0;
    if (success) {
      next.phase = "victory";
      next.victoryRoute = "negotiation";
      next.bossHp = 0;
      next.hitFlash = "allout";
      next.floatingPopup = { text: `${opt.statLabel}通過！心魔破執歸順！`, tone: "allout" };
      pushLog(`【心防交涉成功】${opt.successLine}`);
      pushLog(next.encounter.victorySealLine);
      return next;
    }
    next.oneMoreActive = false;
    next.hitFlash = "enemy";
    next.floatingPopup = { text: `${opt.statLabel}不足・交涉失敗！`, tone: "warn" };
    pushLog(`【心防交涉失敗】${opt.failLine}`);
    next.phase = "enemy_pending";
    return next;
  }

  // 2. NATAL TAROT TRUMP CARD (本命塔羅王牌 — 1/battle)
  if (action.type === "tarot_trump" && !next.tarotUsed) {
    next.tarotUsed = true;
    const xlrBoost = next.xiaoLiuRen.palace === "空亡" ? 1.35 : 1;
    const dmg = Math.round(next.playerAtk * 2.5 * baseDmgMult * xlrBoost);
    const heal = 28;
    next.bossHp = Math.max(0, next.bossHp - dmg);
    next.bossShield = Math.max(0, next.bossShield - 2);
    next.playerHp = Math.min(next.playerMaxHp, next.playerHp + heal);
    next.bondGauge = Math.min(100, next.bondGauge + Math.round(25 * bondMult));
    next.hitFlash = "allout";
    next.floatingPopup = {
      text: `本命塔羅「${next.natalTarot.roman}・${next.natalTarot.name}」！-${dmg} / 破盾 -2`,
      tone: "allout",
    };
    next.spiritCutIn = {
      spiritId: "shuhe",
      name: STORY_SPIRITS.shuhe.name,
      art: STORY_SPIRITS.shuhe.artworkSrc,
      line: `本命大牌「${next.natalTarot.name}」翻開了——這張底牌，足夠把整座殿堂的規則改寫！`,
    };
    pushLog(`翻開本命塔羅王牌「${next.natalTarot.roman}・${next.natalTarot.name}」，造成 ${dmg} 星界重擊、破盾 2 層並回血 ${heal}！`);
    checkUnlockNegotiation();
    if (next.bossHp <= 0) {
      next.phase = "victory";
      next.victoryRoute = "combat";
      pushLog(next.encounter.victorySealLine);
      return next;
    }
    if (next.bossShield === 0) {
      next.allOutReady = true;
      next.oneMoreActive = true;
      pushLog(next.encounter.breakLine);
      return next;
    }
    next.oneMoreActive = true;
    return next;
  }

  // 3. ALL-OUT BREAK (三靈合鳴・破忌改命)
  if (action.type === "all_out_break" && next.allOutReady) {
    const burst = Math.round(next.playerAtk * 3.5 * baseDmgMult);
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
    checkUnlockNegotiation();
    if (next.bossHp <= 0) {
      next.phase = "victory";
      next.victoryRoute = "combat";
      pushLog(next.encounter.victorySealLine);
    } else {
      next.bossShield = next.bossMaxShield;
      next.phase = "enemy_pending";
    }
    return next;
  }

  // 4. GUARD + FIVE-ELEMENT GENERATE (守心・化煞)
  if (action.type === "guard_generate") {
    const genEl = getGeneratorElement(next.playerElement);
    const weakBonus = next.baziStrengthMode === "身弱・印比護體" ? 1.25 : 1;
    const spGain = Math.round(22 * weakBonus);
    const hpGain = Math.round(16 * weakBonus);
    next.playerGuarding = true;
    next.playerSp = Math.min(next.playerMaxSp, next.playerSp + spGain);
    next.playerHp = Math.min(next.playerMaxHp, next.playerHp + hpGain);
    next.bondGauge = Math.min(100, next.bondGauge + Math.round(14 * bondMult));
    next.oneMoreActive = false;
    next.hitFlash = "guard";
    next.floatingPopup = { text: `${genEl}生${next.playerElement}・守心 +${spGain} SP`, tone: "heal" };
    pushLog(`運轉「${genEl}生${next.playerElement}」守心陣，回復 ${hpGain} HP、${spGain} 心力，本回合傷害減半。`);
    next.phase = "enemy_pending";
    return next;
  }

  // 5. SPIRIT ASSIST (靈獸援護)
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
        line: "破綻我替你撕開了——接下來兩回合，往金區痛處打！",
      };
      next.floatingPopup = { text: "玄小狐洞微破綻！護盾 -1", tone: "weak" };
      pushLog("玄小狐發動「洞微破綻」：心魔護盾 -1，我方 2 回合暴擊強化。");
      checkUnlockNegotiation();
      if (next.bossShield === 0) {
        next.allOutReady = true;
        pushLog(next.encounter.breakLine);
      }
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
    next.bossStunned = true;
    next.oneMoreActive = true;
    next.hitFlash = "weak";
    next.spiritCutIn = {
      spiritId: "shuhe",
      name: spirit.name,
      art: spirit.artworkSrc,
      line: "這步我替你斷了他的氣脈——趁現在，多走一手！",
    };
    next.floatingPopup = { text: "樞鶴斷脈！定身 + 1 MORE", tone: "weak" };
    pushLog("樞鶴發動「落子斷脈」：心魔下回合定身，主角立刻再動一次！");
    return next;
  }

  // Helper for QTE Timing multiplier
  const qteMult = (g: TimingGrade) => (g === "gold" ? 1.45 : g === "silver" ? 1.0 : 0.72);
  const qteTag = (g: TimingGrade) => (g === "gold" ? "正時金區！" : g === "silver" ? "合拍命中" : "失時氣散");

  // 6. TEN-GOD SKILLS (十神技)
  if (action.type === "tengod_skill") {
    const skill = getTenGodSkills(next.playerElement, next.activeAspect).find(
      (sk) => sk.id === action.skillId,
    );
    if (!skill || next.playerSp < skill.spCost) return state;
    next.playerSp -= skill.spCost;

    if (skill.id === "yinxing") {
      const weakBonus = next.baziStrengthMode === "身弱・印比護體" ? 1.25 : 1;
      const heal = Math.round(36 * weakBonus);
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
      const dmg = Math.round(next.playerAtk * 0.9 * baseDmgMult);
      next.bossHp = Math.max(0, next.bossHp - dmg);
      next.bossDebuffTurns = 2;
      next.bondGauge = Math.min(100, next.bondGauge + Math.round(35 * bondMult));
      next.oneMoreActive = false;
      next.hitFlash = "normal";
      next.floatingPopup = { text: `財星借勢 -${dmg}・羈絆 +35%`, tone: "normal" };
      pushLog(`施展「${skill.name}」，造成 ${dmg} 傷害，心魔攻擊降 30%（2 回合）且羈絆上升。`);
      checkUnlockNegotiation();
      next.phase = next.bossHp <= 0 ? "victory" : "enemy_pending";
      if (next.phase === "victory") next.victoryRoute = "combat";
      return next;
    }

    const attackEl: WuXingElement =
      skill.element === "auto_weak" ? next.encounter.weaknessElement : skill.element;
    const chain = applyElementChain(next.elementChain, attackEl, next.activeAspect.nature);
    next.elementChain = chain.nextChain;
    next.chainMult = chain.chainMult;

    const strongBonus =
      next.baziStrengthMode === "身旺・洩秀爆發" && (skill.id === "shishang" || chain.chainTriggered)
        ? 1.15
        : 1;
    const isWeak = WUXING_OVERCOMES[attackEl] === next.encounter.element;
    const baseSkillMult = skill.id === "guansha" ? 1.55 : 1.35;
    const dmg = Math.round(
      next.playerAtk *
        baseSkillMult *
        (isWeak ? 1.3 : 1) *
        qteMult(action.timingGrade) *
        chain.chainMult *
        strongBonus *
        baseDmgMult,
    );
    next.bossHp = Math.max(0, next.bossHp - dmg);
    next.bondGauge = Math.min(100, next.bondGauge + Math.round((isWeak ? 22 : 12) * bondMult));

    const shieldDrop =
      (isWeak ? 1 : 0) +
      (action.timingGrade === "gold" && (isWeak || next.activeAspect.nature === "張力") ? 1 : 0);

    if (shieldDrop > 0) {
      next.bossShield = Math.max(0, next.bossShield - shieldDrop);
      if (next.encounter.sihuaLaw === "化祿") {
        next.playerSp = Math.min(next.playerMaxSp, next.playerSp + 12);
      }
      next.hitFlash = "weak";
      next.floatingPopup = {
        text: `${qteTag(action.timingGrade)} ${attackEl}剋${next.encounter.element} -${dmg}${
          chain.chainTriggered ? ` CHAIN ×${chain.chainMult}` : ""
        }`,
        tone: "weak",
      };
      next.spiritCutIn = {
        spiritId: next.encounter.leadSpiritId,
        name: STORY_SPIRITS[next.encounter.leadSpiritId].name,
        art: STORY_SPIRITS[next.encounter.leadSpiritId].artworkSrc,
        line:
          action.timingGrade === "gold"
            ? "正時金區落子！氣機完全對上了——乘勢再壓一手！"
            : "正中五行弱點——別停手，繼續擴大缺口！",
      };
      pushLog(
        `「${skill.name}」（${qteTag(action.timingGrade)}）造成 ${dmg} 傷害，削盾 ${shieldDrop} 層${
          chain.chainTriggered ? `（相生連攜 ×${chain.chainMult}）` : ""
        }！`,
      );
      checkUnlockNegotiation();
      if (next.bossHp <= 0) {
        next.phase = "victory";
        next.victoryRoute = "combat";
        pushLog(next.encounter.victorySealLine);
        return next;
      }
      if (next.bossShield === 0) {
        next.allOutReady = true;
        next.oneMoreActive = true;
        pushLog(next.encounter.breakLine);
        return next;
      }
      if (!state.oneMoreActive && action.timingGrade !== "miss") {
        next.oneMoreActive = true;
        return next;
      }
      next.oneMoreActive = false;
      next.phase = "enemy_pending";
      return next;
    }

    next.oneMoreActive = false;
    next.hitFlash = "normal";
    next.floatingPopup = { text: `${qteTag(action.timingGrade)} -${dmg}`, tone: "normal" };
    pushLog(`施展「${skill.name}」（${qteTag(action.timingGrade)}），造成 ${dmg} 傷害。`);
    checkUnlockNegotiation();
    next.phase = next.bossHp <= 0 ? "victory" : "enemy_pending";
    if (next.phase === "victory") next.victoryRoute = "combat";
    return next;
  }

  // 7. ELEMENTAL ATTACK WITH TIMING QTE + FIVE-ELEMENT CHAIN (破局・落子)
  if (action.type === "element_attack") {
    const attackEl = action.element;
    const chain = applyElementChain(next.elementChain, attackEl, next.activeAspect.nature);
    next.elementChain = chain.nextChain;
    next.chainMult = chain.chainMult;

    const isWeak = WUXING_OVERCOMES[attackEl] === next.encounter.element;
    const isResisted = WUXING_OVERCOMES[next.encounter.element] === attackEl;
    const dmg = Math.round(
      next.playerAtk *
        (isWeak ? 1.25 : isResisted ? 0.65 : 1) *
        qteMult(action.timingGrade) *
        chain.chainMult *
        baseDmgMult,
    );
    next.bossHp = Math.max(0, next.bossHp - dmg);
    next.bondGauge = Math.min(100, next.bondGauge + Math.round((isWeak ? 20 : 10) * bondMult));

    const shieldDrop =
      (isWeak ? 1 : 0) +
      (action.timingGrade === "gold" && (isWeak || next.activeAspect.nature === "張力") ? 1 : 0);

    if (shieldDrop > 0) {
      next.bossShield = Math.max(0, next.bossShield - shieldDrop);
      if (next.encounter.sihuaLaw === "化祿") {
        next.playerSp = Math.min(next.playerMaxSp, next.playerSp + 12);
      }
      next.hitFlash = "weak";
      next.floatingPopup = {
        text: `${qteTag(action.timingGrade)} ${attackEl}剋${next.encounter.element} -${dmg}${
          chain.chainTriggered ? ` CHAIN ×${chain.chainMult}` : ""
        }`,
        tone: "weak",
      };
      next.spiritCutIn = {
        spiritId: next.encounter.leadSpiritId,
        name: STORY_SPIRITS[next.encounter.leadSpiritId].name,
        art: STORY_SPIRITS[next.encounter.leadSpiritId].artworkSrc,
        line:
          action.timingGrade === "gold"
            ? `金區正時！${attackEl}氣連破 ${shieldDrop} 層護盾——乘勢連擊！`
            : `就是這一下！${attackEl}氣直破${next.encounter.element}盾！`,
      };
      pushLog(
        `以「${attackEl}」系落子（${qteTag(action.timingGrade)}）造成 ${dmg} 傷害、破盾 ${shieldDrop} 層${
          chain.chainTriggered ? `（相生連攜 ×${chain.chainMult}）` : ""
        }！`,
      );
      checkUnlockNegotiation();
      if (next.bossHp <= 0) {
        next.phase = "victory";
        next.victoryRoute = "combat";
        pushLog(next.encounter.victorySealLine);
        return next;
      }
      if (next.bossShield === 0) {
        next.allOutReady = true;
        next.oneMoreActive = true;
        pushLog(next.encounter.breakLine);
        return next;
      }
      if (!state.oneMoreActive && action.timingGrade !== "miss") {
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
      text: `${qteTag(action.timingGrade)} ${attackEl}斬 -${dmg}${
        chain.chainTriggered ? ` CHAIN ×${chain.chainMult}` : ""
      }`,
      tone: isResisted ? "warn" : "normal",
    };
    pushLog(
      `「${attackEl}」系破局斬（${qteTag(action.timingGrade)}）造成 ${dmg} 傷害${
        chain.chainTriggered ? `（觸發五行相生連攜 ×${chain.chainMult}！）` : "。"
      }`,
    );
    checkUnlockNegotiation();
    next.phase = next.bossHp <= 0 ? "victory" : "enemy_pending";
    if (next.phase === "victory") next.victoryRoute = "combat";
    return next;
  }

  return next;
}

export function executeEnemyTurn(state: BattleState, parrySuccess = false): BattleState {
  if (state.phase !== "enemy_pending") return state;

  const nextTurn = state.turn + 1;
  const nextAspect = state.aspectPool[(nextTurn - 1) % state.aspectPool.length] ?? state.activeAspect;

  const next: BattleState = {
    ...state,
    turn: nextTurn,
    phase: "player",
    activeAspect: nextAspect,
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

  // Sheng-Men stance passive regeneration at start of next turn
  if (next.qimenStance === "sheng") {
    next.playerHp = Math.min(next.playerMaxHp, next.playerHp + 10);
    next.playerSp = Math.min(next.playerMaxSp, next.playerSp + 10);
  }
  if (next.relicTurnRegenHp > 0) {
    next.playerHp = Math.min(next.playerMaxHp, next.playerHp + next.relicTurnRegenHp);
  }

  if (next.bossStunned) {
    next.bossStunned = false;
    next.floatingPopup = { text: "定身生效・心魔行動中斷！", tone: "weak" };
    pushLog("心魔受牽制，本回合無法出手！星象輪轉為「" + nextAspect.label + "」。");
    return next;
  }

  const atkFactor =
    (next.encounter.sihuaLaw === "化權" ? 1.25 : 1) *
    (next.activeAspect.nature === "張力" ? 1.25 : 1) *
    (next.qimenStance === "kai" && !next.relicKaiNoPenalty ? 1.2 : 1) *
    (next.bossDebuffTurns > 0 ? 0.7 : 1);

  if (next.bossIntent === "charge_ji") {
    next.bossIntent = "unleash_ji";
    next.hitFlash = "enemy";
    next.floatingPopup = { text: "心魔蓄力「化忌反噬」・下回合警戒！", tone: "warn" };
    next.spiritCutIn = {
      spiritId: "yaoni",
      name: STORY_SPIRITS.yaoni.name,
      art: STORY_SPIRITS.yaoni.artworkSrc,
      line: "小心！他在聚氣準備化忌反噬——開守心、切生門，或抓準紅光化煞反擊！",
    };
    pushLog("心魔正在凝聚「化忌反噬」！下回合可開守心防禦或抓準紅光化煞反擊。");
    return next;
  }

  let rawDmg =
    next.bossIntent === "unleash_ji"
      ? Math.round(next.bossAtk * 1.7 * atkFactor)
      : Math.round(next.bossAtk * atkFactor);

  if (next.yaoniInvulnerable) {
    next.yaoniInvulnerable = false;
    rawDmg = 0;
    next.hitFlash = "guard";
    next.floatingPopup = { text: "曜猊玄鐵鎮門・完全格擋 0 傷！", tone: "heal" };
    pushLog("曜猊的玄鐵鎮門擋下心魔攻勢，主角毫髮無傷！");
  } else if (parrySuccess) {
    const reflected = Math.round(rawDmg * 0.45);
    const taken = Math.round(rawDmg * 0.25);
    next.playerHp = Math.max(1, next.playerHp - taken);
    next.bossHp = Math.max(0, next.bossHp - reflected);
    next.bondGauge = Math.min(100, next.bondGauge + 22);
    next.hitFlash = "parry";
    next.floatingPopup = { text: `化煞反擊 PARRY！彈回 ${reflected} 傷害！`, tone: "allout" };
    next.spiritCutIn = {
      spiritId: "yaoni",
      name: STORY_SPIRITS.yaoni.name,
      art: STORY_SPIRITS.yaoni.artworkSrc,
      line: "就是現在，反壓回去！好漂亮的化煞格擋！",
    };
    pushLog(`抓準紅光觸發「化煞反擊 PARRY」！僅受 ${taken} 傷並將 ${reflected} 傷害反彈給心魔！`);
    if (next.bossHp <= 0) {
      next.phase = "victory";
      next.victoryRoute = "combat";
      pushLog(next.encounter.victorySealLine);
      return next;
    }
  } else {
    if (next.playerGuarding) rawDmg = Math.round(rawDmg * 0.45);
    next.playerHp = Math.max(0, next.playerHp - rawDmg);
    next.bondGauge = Math.min(100, next.bondGauge + 12);
    next.hitFlash = "enemy";
    next.floatingPopup = {
      text: next.bossIntent === "unleash_ji" ? `化忌反噬！-${rawDmg} HP` : `心魔斬擊 -${rawDmg} HP`,
      tone: "warn",
    };
    pushLog(
      next.bossIntent === "unleash_ji"
        ? `心魔引爆「化忌反噬」，造成 ${rawDmg} 傷害${next.playerGuarding ? "（守心減傷）" : ""}！`
        : `心魔發動執念斬擊，造成 ${rawDmg} 傷害${next.playerGuarding ? "（守心減傷）" : ""}。`,
    );
  }

  if (next.bossHp <= next.bossMaxHp * 0.55 || next.bossShield === 0) {
    next.negotiationUnlocked = true;
  }

  if (next.encounter.sihuaLaw === "化忌") {
    next.bossIntent = next.bossIntent === "unleash_ji" ? "strike" : "charge_ji";
  } else {
    next.bossIntent = next.turn % 3 === 0 ? "charge_ji" : "strike";
  }

  if (next.playerHp <= 0) {
    next.phase = "defeat";
    pushLog("心神耗盡，暫退星門——調整奇門陣位與五行連攜後隨時再戰。");
  }

  return next;
}
