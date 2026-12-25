/**
 * GENSHU CHRONICLES (/living-app) — Complete 2D Metaphysical Deckbuilding Card Battle Engine
 *
 * Pure deterministic TypeScript (DOM-free):
 * - 24 collectible Eastern/Western metaphysical 2D cards (Five-Element Attacks, Qimen Shields/Powers,
 *   Ten-God Tactics, Natal Tarot & Planetary Aspect Gold Cards, Spirit Assists).
 * - Full Draw Pile -> Hand -> Discard Pile -> Exhaust Pile cycle with Energy (氣機) & Block (護甲).
 * - Five-Element Weakness Break (WEAK -> Shield -1, +1 Energy, Draw 1) + Five-Element Generation Chain
 *   (相生連攜 ×1.5) + Boss Intent Telegraph + All-Out Break + Boss Shadow Negotiation Dual Victory.
 * - Personalized Starter Deck & Post-Battle 3-Pick Card Draft Rewards.
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import { STORY_SPIRITS, type StorySpiritId } from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import {
  WUXING_GENERATES,
  WUXING_OVERCOMES,
  type ResolvedChapterEncounter,
  type WuXingElement,
} from "./fiveElementBattleEngine";
import {
  SEAL_RELICS,
  type PlayerProgression,
  type StoryBranchChoice,
} from "./chronicleStoryEngine";
import type { SocialStatItem } from "./rpgGameplayEngine";

export type NatalThemeId = "fire" | "wood" | "earth" | "metal" | "water";

export interface NatalThemeMeta {
  id: NatalThemeId;
  element: WuXingElement;
  title: string;
  subtitle: string;
}

export const NATAL_THEMES: readonly NatalThemeMeta[] = [
  { id: "fire", element: "火", title: "丙火・赤焰星穹", subtitle: "朱紅 × 熔金 × 墨黑" },
  { id: "wood", element: "木", title: "甲木・青林破曉", subtitle: "蒼翠 × 琥珀 × 墨青" },
  { id: "earth", element: "土", title: "戊土・玄黃王座", subtitle: "帝金 × 陶赭 × 墨褐" },
  { id: "metal", element: "金", title: "庚金・白霜劍域", subtitle: "冷銀 × 緋紅 × 曜石" },
  { id: "water", element: "水", title: "壬水・滄海星潮", subtitle: "深靛 × 玉青 × 墨藍" },
];

export function elementToThemeId(el: string | undefined): NatalThemeId {
  if (el === "木") return "wood";
  if (el === "土") return "earth";
  if (el === "金") return "metal";
  if (el === "水") return "water";
  return "fire";
}

export type CardCategory = "element" | "qimen" | "tengod" | "tarot" | "spirit";
export type CardRarity = "starter" | "common" | "rare";

export interface MetaphysicalCardDef {
  id: string;
  name: string;
  category: CardCategory;
  rarity: CardRarity;
  cost: number;
  element?: WuXingElement | "auto_weak";
  artKey: "wood" | "fire" | "earth" | "metal" | "water" | "shield" | "eye" | "sword" | "tarot" | "fox" | "lion" | "crane";
  dmg?: number;
  hits?: number;
  block?: number;
  heal?: number;
  draw?: number;
  gainEnergy?: number;
  breakShield?: number;
  stunBoss?: boolean;
  doubleNext?: boolean;
  powerAtk?: number;
  powerTurnBlock?: number;
  exhaust?: boolean;
  desc: string;
}

export const CARD_CATALOG: readonly MetaphysicalCardDef[] = [
  // 5 Five-Element Attack Cards
  { id: "el_wood", name: "木・青木穿土", category: "element", rarity: "starter", cost: 1, element: "木", artKey: "wood", dmg: 14, desc: "造成 14 點木傷。剋土破盾回 1 氣機抽 1 牌。" },
  { id: "el_fire", name: "火・離火破障", category: "element", rarity: "starter", cost: 1, element: "火", artKey: "fire", dmg: 15, desc: "造成 15 點火傷。剋金破盾回 1 氣機抽 1 牌。" },
  { id: "el_earth", name: "土・玄黃鎮嶽", category: "element", rarity: "starter", cost: 1, element: "土", artKey: "earth", dmg: 13, block: 5, desc: "造成 13 點土傷並獲 5 護甲。剋水破盾回氣。" },
  { id: "el_metal", name: "金・白霜斷鋒", category: "element", rarity: "starter", cost: 1, element: "金", artKey: "metal", dmg: 16, desc: "造成 16 點金傷。剋木破盾回 1 氣機抽 1 牌。" },
  { id: "el_water", name: "水・滄海倒懸", category: "element", rarity: "starter", cost: 1, element: "水", artKey: "water", dmg: 13, draw: 1, desc: "造成 13 點水傷並抽 1 牌。剋火破盾回氣。" },

  // 5 Qimen Shield & Power Cards
  { id: "qm_sheng", name: "奇門・生門護盾", category: "qimen", rarity: "starter", cost: 1, artKey: "shield", block: 13, desc: "獲得 13 點護甲，穩穩吃下心魔斬擊。" },
  { id: "qm_kai", name: "奇門・開門破陣", category: "qimen", rarity: "common", cost: 1, artKey: "sword", powerAtk: 5, exhaust: true, desc: "本場戰鬥所有攻牌傷害永久 +5（消耗）。" },
  { id: "qm_jing", name: "奇門・景門觀微", category: "qimen", rarity: "common", cost: 1, artKey: "eye", block: 7, draw: 2, desc: "獲得 7 點護甲並抽 2 張牌，流暢過牌。" },
  { id: "qm_xiu", name: "奇門・休門調息", category: "qimen", rarity: "common", cost: 1, artKey: "shield", heal: 12, block: 9, desc: "回復 12 HP 並獲得 9 點護甲。" },
  { id: "qm_du", name: "奇門・杜門鐵壁", category: "qimen", rarity: "rare", cost: 2, artKey: "shield", block: 16, powerTurnBlock: 6, exhaust: true, desc: "獲 16 護甲，且今後每回合自動 +6 護甲（消耗）。" },

  // 5 Ten-God Tactic Cards
  { id: "tg_guansha", name: "十神・官殺破障", category: "tengod", rarity: "common", cost: 2, artKey: "sword", dmg: 28, breakShield: 1, desc: "造成 28 點重擊並強制擊碎 1 層執念護盾。" },
  { id: "tg_shishang", name: "十神・食傷變象", category: "tengod", rarity: "starter", cost: 1, element: "auto_weak", artKey: "eye", dmg: 12, draw: 1, desc: "自動切換剋制心魔的五行造成 12 傷，必破盾抽 1 牌！" },
  { id: "tg_yinxing", name: "十神・印星歸元", category: "tengod", rarity: "starter", cost: 1, artKey: "shield", heal: 14, block: 10, desc: "回復 14 HP 並獲 10 點護甲，身弱流核心。" },
  { id: "tg_caixing", name: "十神・財星借勢", category: "tengod", rarity: "common", cost: 0, artKey: "eye", gainEnergy: 2, draw: 1, exhaust: true, desc: "零費獲得 +2 氣機並抽 1 張牌（消耗）。" },
  { id: "tg_bijie", name: "十神・比劫連擊", category: "tengod", rarity: "common", cost: 1, artKey: "sword", dmg: 10, hits: 2, desc: "連續發動 2 次 10 點斬擊，吃滿開門增傷。" },

  // 5 Natal Tarot & Planetary Aspect Gold Cards
  { id: "tr_soul", name: "本命塔羅・魂牌解放", category: "tarot", rarity: "rare", cost: 2, artKey: "tarot", dmg: 30, breakShield: 2, block: 12, exhaust: true, desc: "造成 30 點星界重擊、破除 2 層護盾並獲 12 護甲（消耗）。" },
  { id: "as_square", name: "星象・火冥四分刑", category: "tarot", rarity: "rare", cost: 1, element: "火", artKey: "fire", dmg: 22, breakShield: 1, desc: "引爆張力相位：22 點火傷並強制破除 1 層護盾。" },
  { id: "as_trine", name: "星象・日木三分拱", category: "tarot", rarity: "rare", cost: 0, artKey: "tarot", gainEnergy: 2, draw: 2, exhaust: true, desc: "和諧星光：+2 氣機、抽 2 張牌（消耗）。" },
  { id: "as_conj", name: "星象・日月合相", category: "tarot", rarity: "rare", cost: 1, artKey: "tarot", doubleNext: true, block: 6, desc: "本回合下一張攻擊牌傷害翻倍（×2）並獲 6 護甲。" },
  { id: "xlr_suxi", name: "小六壬・速喜神行", category: "tarot", rarity: "common", cost: 0, artKey: "eye", gainEnergy: 1, draw: 2, exhaust: true, desc: "零費神速運轉：+1 氣機並抽 2 張牌（消耗）。" },

  // 4 Spirit Assist Cards
  { id: "sp_xuanhu", name: "玄小狐・洞微破綻", category: "spirit", rarity: "common", cost: 1, artKey: "fox", dmg: 11, breakShield: 1, draw: 2, desc: "玄小狐奇襲：11 傷、破 1 層護盾並抽 2 牌。" },
  { id: "sp_yaoni", name: "曜猊・玄鐵鎮門", category: "spirit", rarity: "common", cost: 1, artKey: "lion", block: 22, heal: 8, desc: "曜猊守門：獲得 22 點厚甲並回復 8 HP。" },
  { id: "sp_shuhe", name: "樞鶴・落子斷脈", category: "spirit", rarity: "rare", cost: 2, artKey: "crane", dmg: 16, stunBoss: true, exhaust: true, desc: "樞鶴斷脈：16 傷並讓心魔下回合定身無法行動（消耗）。" },
  { id: "sp_trio", name: "三靈合鳴・星門共鳴", category: "spirit", rarity: "rare", cost: 2, artKey: "fox", dmg: 32, block: 14, breakShield: 1, desc: "三靈齊發：32 傷、14 護甲並破除 1 層護盾！" },
];

export const CARD_BY_ID: Record<string, MetaphysicalCardDef> = Object.fromEntries(
  CARD_CATALOG.map((c) => [c.id, c]),
);

export interface CardInstance {
  uid: string;
  cardId: string;
  customName?: string;
}

/** Build a personalized 12-card starter deck from player's real BaZi & Natal Tarot */
export function buildStarterDeckIds(analysis: UnifiedAnalysisResponse): string[] {
  const dmEl = analysis.bazi.dayMaster?.element ?? "火";
  const elCardMap: Record<string, string> = {
    木: "el_wood",
    火: "el_fire",
    土: "el_earth",
    金: "el_metal",
    水: "el_water",
  };
  const primaryElCard = elCardMap[dmEl] ?? "el_fire";
  const genElCard = elCardMap[WUXING_GENERATES[dmEl as WuXingElement] ?? "土"] ?? "el_earth";
  const isStrong = /旺/.test(analysis.bazi.dayMaster?.strengthLabel ?? "");

  return [
    primaryElCard,
    primaryElCard,
    genElCard,
    "el_wood",
    "el_water",
    "qm_sheng",
    "qm_sheng",
    "qm_jing",
    "tg_shishang",
    isStrong ? "tg_guansha" : "tg_yinxing",
    "sp_xuanhu",
    "tr_soul",
  ];
}

export function generateDraftRewards(ownedDeckIds: string[]): MetaphysicalCardDef[] {
  const pool = CARD_CATALOG.filter((c) => c.rarity !== "starter");
  const notOwned = pool.filter((c) => !ownedDeckIds.includes(c.id));
  const source = notOwned.length >= 3 ? notOwned : pool;
  const copy = [...source];
  const picks: MetaphysicalCardDef[] = [];
  while (picks.length < 3 && copy.length > 0) {
    const idx = Math.floor(Math.random() * copy.length);
    picks.push(copy.splice(idx, 1)[0]);
  }
  return picks;
}

export interface EnemyIntentSpec {
  kind: "strike" | "heavy_ji" | "fortify";
  label: string;
  dmg: number;
  block: number;
}

export interface DeckBattleState {
  encounter: ResolvedChapterEncounter;
  turn: number;
  phase: "player" | "victory" | "defeat";
  victoryRoute: "combat" | "negotiation" | null;

  soulCardLabel: string;
  playerHp: number;
  playerMaxHp: number;
  playerBlock: number;
  energy: number;
  maxEnergy: number;

  powerBonusAtk: number;
  powerTurnBlock: number;
  doubleNextAttack: boolean;
  lastPlayedElement: WuXingElement | null;
  chainCount: number;

  drawPile: CardInstance[];
  hand: CardInstance[];
  discardPile: CardInstance[];
  exhaustPile: CardInstance[];

  bossHp: number;
  bossMaxHp: number;
  bossBlock: number;
  bossShield: number;
  bossMaxShield: number;
  bossStunned: boolean;
  bossIntent: EnemyIntentSpec;

  allOutReady: boolean;
  negotiationUnlocked: boolean;
  socialStatScores: Record<"insight" | "courage" | "resonance", number>;
  relicTurnRegenHp: number;
  relicNegotiationDiscount: number;

  hitFlash: "none" | "weak" | "normal" | "heal" | "allout" | "enemy";
  floatingPopup: { text: string; tone: "weak" | "heal" | "allout" | "warn" | "normal" } | null;
  spiritCutIn: { spiritId: StorySpiritId; name: string; art: string; line: string } | null;
  logs: string[];
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function drawCardsFromPiles(
  drawPile: CardInstance[],
  discardPile: CardInstance[],
  hand: CardInstance[],
  count: number,
): { drawPile: CardInstance[]; discardPile: CardInstance[]; hand: CardInstance[] } {
  let d = [...drawPile];
  let dis = [...discardPile];
  const h = [...hand];

  for (let i = 0; i < count; i++) {
    if (h.length >= 8) break;
    if (d.length === 0) {
      if (dis.length === 0) break;
      d = shuffle(dis);
      dis = [];
    }
    const card = d.pop();
    if (card) h.push(card);
  }
  return { drawPile: d, discardPile: dis, hand: h };
}

function nextBossIntent(encounter: ResolvedChapterEncounter, turn: number): EnemyIntentSpec {
  const isJi = encounter.sihuaLaw === "化忌";
  const baseDmg = isJi ? 22 : 17;
  if (turn % 3 === 0) {
    return {
      kind: "heavy_ji",
      label: `化忌斬擊 ${Math.round(baseDmg * 1.45)} 傷`,
      dmg: Math.round(baseDmg * 1.45),
      block: 0,
    };
  }
  if (turn % 3 === 2) {
    return {
      kind: "fortify",
      label: `執念築壁 +14 護甲 & ${Math.round(baseDmg * 0.65)} 傷`,
      dmg: Math.round(baseDmg * 0.65),
      block: 14,
    };
  }
  return {
    kind: "strike",
    label: `星煞斬擊 ${baseDmg} 傷`,
    dmg: baseDmg,
    block: 0,
  };
}

export function createDeckBattleState(params: {
  encounter: ResolvedChapterEncounter;
  analysis: UnifiedAnalysisResponse;
  deckCardIds: string[];
  socialStats: SocialStatItem[];
  equippedSeals?: string[];
  progression?: PlayerProgression;
  storyBuff?: StoryBranchChoice["buffId"] | null;
}): DeckBattleState {
  const {
    encounter,
    analysis,
    deckCardIds,
    socialStats,
    equippedSeals = [],
    progression,
    storyBuff = null,
  } = params;

  const statVal = (id: SocialStatItem["id"]) =>
    socialStats.find((s) => s.id === id)?.score ?? 58;

  let relicHp = 0;
  let relicAtk = 0;
  let relicTurnRegenHp = 0;
  let relicNegotiationDiscount = 0;
  for (const sid of equippedSeals.slice(0, 3)) {
    const r = SEAL_RELICS[sid];
    if (!r) continue;
    relicHp += r.hpBonus ?? 0;
    relicAtk += r.atkBonus ?? 0;
    relicTurnRegenHp += r.turnRegenHp ?? 0;
    relicNegotiationDiscount += r.negotiationDiscount ?? 0;
  }

  const soul = analysis.natalTarot?.soulCard;
  const soulCardLabel = soul ? `本命塔羅・${soul.roman} ${soul.name}` : "本命塔羅・VII 戰車";

  const instances: CardInstance[] = shuffle(
    deckCardIds.map((cardId, idx) => ({
      uid: `${cardId}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      cardId,
      customName: cardId === "tr_soul" ? soulCardLabel : undefined,
    })),
  );

  const initialDraw = drawCardsFromPiles(instances, [], [], 5);
  const playerMaxHp = Math.round(108 + statVal("composure") * 0.45 + (progression?.hpBonus ?? 0) + relicHp);
  const isJi = encounter.sihuaLaw === "化忌";
  const bossMaxHp = isJi ? 240 : 195;
  const bossMaxShield = isJi ? 4 : 3;

  const leadSpirit = STORY_SPIRITS[encounter.leadSpiritId];

  return {
    encounter,
    turn: 1,
    phase: "player",
    victoryRoute: null,

    soulCardLabel,
    playerHp: playerMaxHp,
    playerMaxHp,
    playerBlock: storyBuff === "start_guard" ? 16 : 0,
    energy: storyBuff === "start_one_more" ? 4 : 3,
    maxEnergy: 3,

    powerBonusAtk: (progression?.atkBonus ?? 0) + relicAtk,
    powerTurnBlock: 0,
    doubleNextAttack: false,
    lastPlayedElement: null,
    chainCount: 0,

    drawPile: initialDraw.drawPile,
    hand: initialDraw.hand,
    discardPile: initialDraw.discardPile,
    exhaustPile: [],

    bossHp: bossMaxHp,
    bossMaxHp,
    bossBlock: 0,
    bossShield: bossMaxShield,
    bossMaxShield,
    bossStunned: false,
    bossIntent: nextBossIntent(encounter, 1),

    allOutReady: false,
    negotiationUnlocked: false,
    socialStatScores: {
      insight: statVal("insight"),
      courage: statVal("courage"),
      resonance: statVal("resonance"),
    },
    relicTurnRegenHp,
    relicNegotiationDiscount,

    hitFlash: "none",
    floatingPopup: null,
    spiritCutIn: {
      spiritId: leadSpirit.id,
      name: leadSpirit.name,
      art: leadSpirit.artworkSrc,
      line: `牌庫就緒！對方是「${encounter.element}」屬——用「${encounter.weaknessElement}」系牌破盾會回氣兼抽牌，連續相生還能疊出 1.5 倍！`,
    },
    logs: [
      `第 ${encounter.chapterNo} 章開戰：${encounter.palaceLabel} × ${encounter.zodiacSign}（${encounter.sihuaLaw}）。`,
      encounter.openingTaunt,
    ],
  };
}

export function playCardFromHand(state: DeckBattleState, handIndex: number): DeckBattleState {
  if (state.phase !== "player") return state;
  const inst = state.hand[handIndex];
  if (!inst) return state;
  const def = CARD_BY_ID[inst.cardId];
  if (!def || state.energy < def.cost) return state;

  const next: DeckBattleState = {
    ...state,
    energy: state.energy - def.cost,
    hand: state.hand.filter((_, i) => i !== handIndex),
    discardPile: [...state.discardPile],
    exhaustPile: [...state.exhaustPile],
    drawPile: [...state.drawPile],
    hitFlash: "none",
    floatingPopup: null,
    spiritCutIn: null,
    logs: [...state.logs],
  };

  if (def.exhaust) next.exhaustPile.push(inst);
  else next.discardPile.push(inst);

  const pushLog = (msg: string) => {
    next.logs = [msg, ...next.logs].slice(0, 6);
  };

  const cardDisplayName = inst.customName ?? def.name;
  const resolvedEl: WuXingElement | null =
    def.element === "auto_weak"
      ? next.encounter.weaknessElement
      : def.element ?? null;

  // Check Five-Element Generation Chain (木->火->土->金->水)
  let chainTriggered = false;
  if (resolvedEl) {
    if (next.lastPlayedElement && WUXING_GENERATES[next.lastPlayedElement] === resolvedEl) {
      chainTriggered = true;
      next.chainCount = next.chainCount + 1;
    } else {
      next.chainCount = 0;
    }
    next.lastPlayedElement = resolvedEl;
  }

  // Apply non-damage effects
  if (def.block) next.playerBlock += def.block;
  if (def.heal) next.playerHp = Math.min(next.playerMaxHp, next.playerHp + def.heal);
  if (def.gainEnergy) next.energy += def.gainEnergy;
  if (def.powerAtk) next.powerBonusAtk += def.powerAtk;
  if (def.powerTurnBlock) next.powerTurnBlock += def.powerTurnBlock;
  if (def.doubleNext) next.doubleNextAttack = true;
  if (def.stunBoss) next.bossStunned = true;

  // Compute damage
  let totalDmg = 0;
  let weakTriggered = false;
  if (def.dmg) {
    const isWeak = resolvedEl ? WUXING_OVERCOMES[resolvedEl] === next.encounter.element : false;
    weakTriggered = isWeak;
    const hits = def.hits ?? 1;
    const chainMult = chainTriggered ? 1.5 : 1;
    const doubleMult = next.doubleNextAttack ? 2 : 1;
    const sihuaMult = next.encounter.sihuaLaw === "化權" ? 1.2 : 1;
    if (next.doubleNextAttack) next.doubleNextAttack = false;

    const perHit = Math.round(
      (def.dmg + next.powerBonusAtk) * (isWeak ? 1.25 : 1) * chainMult * doubleMult * sihuaMult,
    );
    totalDmg = perHit * hits;

    // Boss block absorbs first
    const absorbed = Math.min(next.bossBlock, totalDmg);
    next.bossBlock -= absorbed;
    const hpDmg = totalDmg - absorbed;
    next.bossHp = Math.max(0, next.bossHp - hpDmg);
  }

  // Shield break calculation
  const shieldBreaks = (def.breakShield ?? 0) + (weakTriggered ? 1 : 0);
  if (shieldBreaks > 0 && next.bossShield > 0) {
    next.bossShield = Math.max(0, next.bossShield - shieldBreaks);
    if (weakTriggered) {
      // WEAK Break reward: +1 Energy & Draw 1 Card!
      next.energy += 1;
      const drawn = drawCardsFromPiles(next.drawPile, next.discardPile, next.hand, 1);
      next.drawPile = drawn.drawPile;
      next.discardPile = drawn.discardPile;
      next.hand = drawn.hand;
    }
    if (next.bossShield === 0) {
      next.allOutReady = true;
      pushLog(next.encounter.breakLine);
    }
  }

  // Card explicit draw
  if (def.draw) {
    const drawn = drawCardsFromPiles(next.drawPile, next.discardPile, next.hand, def.draw);
    next.drawPile = drawn.drawPile;
    next.discardPile = drawn.discardPile;
    next.hand = drawn.hand;
  }

  // Unlock Negotiation at <= 55% HP or 0 Shield
  if (next.bossHp <= next.bossMaxHp * 0.55 || next.bossShield === 0) {
    next.negotiationUnlocked = true;
  }

  // Visual Popups & Spirit Cut-Ins
  if (weakTriggered || chainTriggered) {
    next.hitFlash = "weak";
    next.floatingPopup = {
      text: `${chainTriggered ? "相生連攜 ×1.5！" : ""}${
        weakTriggered ? ` ${resolvedEl}剋${next.encounter.element} WEAK 破盾回氣！` : ""
      } -${totalDmg}`,
      tone: "weak",
    };
    next.spiritCutIn = {
      spiritId: next.encounter.leadSpiritId,
      name: STORY_SPIRITS[next.encounter.leadSpiritId].name,
      art: STORY_SPIRITS[next.encounter.leadSpiritId].artworkSrc,
      line: chainTriggered
        ? "五行相生連攜打出來了！氣機完全接上——繼續出牌！"
        : "漂亮破盾！回 1 點氣機再抽 1 張，把這回合打穿！",
    };
  } else if (def.dmg) {
    next.hitFlash = "normal";
    next.floatingPopup = { text: `${cardDisplayName} -${totalDmg}`, tone: "normal" };
  } else {
    next.hitFlash = "heal";
    next.floatingPopup = {
      text: `${cardDisplayName}${def.block ? ` 護甲+${def.block}` : ""}${def.heal ? ` 回血+${def.heal}` : ""}`,
      tone: "heal",
    };
  }

  pushLog(`打出「${cardDisplayName}」${totalDmg > 0 ? `，造成 ${totalDmg} 傷害` : ""}${def.block ? `，護甲 +${def.block}` : ""}。`);

  if (next.bossHp <= 0) {
    next.phase = "victory";
    next.victoryRoute = "combat";
    pushLog(next.encounter.victorySealLine);
  }
  return next;
}

export function triggerAllOutBreak(state: DeckBattleState): DeckBattleState {
  if (state.phase !== "player" || !state.allOutReady) return state;
  const burst = Math.round(52 + state.powerBonusAtk * 2);
  const next: DeckBattleState = {
    ...state,
    bossHp: Math.max(0, state.bossHp - burst),
    allOutReady: false,
    bossShield: state.bossMaxShield,
    hitFlash: "allout",
    floatingPopup: { text: `三靈合鳴・破忌改命！-${burst}`, tone: "allout" },
    spiritCutIn: {
      spiritId: "xuanhu",
      name: "玄小狐 × 曜猊 × 樞鶴",
      art: STORY_SPIRITS.xuanhu.artworkSrc,
      line: "護盾全碎——三靈合鳴，一口氣把舊劇本撕開！",
    },
    logs: [`發動「三靈合鳴・破忌改命」，造成 ${burst} 點星界爆發傷害！`, ...state.logs].slice(0, 6),
  };
  if (next.bossHp <= next.bossMaxHp * 0.55) next.negotiationUnlocked = true;
  if (next.bossHp <= 0) {
    next.phase = "victory";
    next.victoryRoute = "combat";
  }
  return next;
}

export function attemptShadowNegotiation(
  state: DeckBattleState,
  optionId: "insight" | "courage" | "resonance",
): DeckBattleState {
  if (state.phase !== "player" || !state.negotiationUnlocked) return state;
  const opt = state.encounter.negotiationOptions.find((o) => o.id === optionId);
  if (!opt) return state;
  const score = state.socialStatScores[opt.statId] ?? 55;
  const threshold = Math.max(30, opt.threshold - state.relicNegotiationDiscount);
  if (score >= threshold || state.bossShield === 0) {
    return {
      ...state,
      phase: "victory",
      victoryRoute: "negotiation",
      bossHp: 0,
      hitFlash: "allout",
      floatingPopup: { text: `${opt.statLabel}通過！心魔破執歸順！`, tone: "allout" },
      logs: [`【心防交涉成功】${opt.successLine}`, ...state.logs].slice(0, 6),
    };
  }
  return endPlayerTurn({
    ...state,
    hitFlash: "enemy",
    floatingPopup: { text: `${opt.statLabel}不足・心魔反擊！`, tone: "warn" },
    logs: [`【心防交涉失敗】${opt.failLine}`, ...state.logs].slice(0, 6),
  });
}

export function endPlayerTurn(state: DeckBattleState): DeckBattleState {
  if (state.phase !== "player") return state;

  // Discard remaining hand
  let discardPile = [...state.discardPile, ...state.hand];
  let drawPile = [...state.drawPile];
  let playerHp = state.playerHp;
  let playerBlock = state.playerBlock;
  let bossBlock = 0;
  const logs = [...state.logs];

  let hitFlash: DeckBattleState["hitFlash"] = "enemy";
  let floatingPopup: DeckBattleState["floatingPopup"] = null;

  if (state.bossStunned) {
    hitFlash = "weak";
    floatingPopup = { text: "樞鶴斷脈生效・心魔本回合定身！", tone: "weak" };
    logs.unshift("心魔處於定身狀態，本回合無法攻擊！");
  } else {
    const intent = state.bossIntent;
    if (intent.block > 0) bossBlock = intent.block;
    if (intent.dmg > 0) {
      const blocked = Math.min(playerBlock, intent.dmg);
      const hpLoss = intent.dmg - blocked;
      playerHp = Math.max(0, playerHp - hpLoss);
      floatingPopup = {
        text:
          hpLoss === 0
            ? `護甲完全格擋 ${intent.dmg} 傷！`
            : `心魔攻勢：護甲擋 ${blocked}，受 ${hpLoss} 傷`,
        tone: hpLoss === 0 ? "heal" : "warn",
      };
      logs.unshift(
        hpLoss === 0
          ? `你用護甲完整吃下了「${intent.label}」，毫髮無傷！`
          : `心魔施展「${intent.label}」，護甲格擋 ${blocked}，實受 ${hpLoss} 傷害。`,
      );
    }
  }

  if (playerHp <= 0) {
    return {
      ...state,
      hand: [],
      discardPile,
      playerHp: 0,
      phase: "defeat",
      hitFlash: "enemy",
      floatingPopup: { text: "心神耗盡・暫退星門", tone: "warn" },
      logs: logs.slice(0, 6),
    };
  }

  // Start next turn: draw 5 cards, refill Energy, reset block + powerTurnBlock + relic regen
  const nextTurn = state.turn + 1;
  const drawn = drawCardsFromPiles(drawPile, discardPile, [], 5);
  drawPile = drawn.drawPile;
  discardPile = drawn.discardPile;

  if (state.relicTurnRegenHp > 0) {
    playerHp = Math.min(state.playerMaxHp, playerHp + state.relicTurnRegenHp);
  }

  return {
    ...state,
    turn: nextTurn,
    playerHp,
    playerBlock: state.powerTurnBlock,
    energy: state.maxEnergy,
    doubleNextAttack: false,
    drawPile,
    hand: drawn.hand,
    discardPile,
    bossBlock,
    bossStunned: false,
    bossIntent: nextBossIntent(state.encounter, nextTurn),
    hitFlash,
    floatingPopup,
    spiritCutIn: null,
    logs: logs.slice(0, 6),
  };
}
