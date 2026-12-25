import { getFullCardCatalog, RELIC_CATALOG } from "./cardCatalog";
import type {
  ChapterDef,
  ChineseElement,
  CombatCardInstance,
  CombatState,
  DailyRunModifier,
  GameSaveState,
  NatalGameProfile,
  SiHuaState,
} from "./types";

export const FIVE_ELEMENT_CHAIN: Record<ChineseElement, ChineseElement | null> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
  無: null,
};

export const SIHUA_ORDER: SiHuaState[] = ["化祿", "化權", "化科", "化忌"];

export const SIHUA_EFFECT_HINT: Record<SiHuaState, string> = {
  化祿: "回合開始額外抽 1 張牌",
  化權: "我方所有攻擊牌傷害 +30%",
  化科: "我方獲得護盾 +30%",
  化忌: "雙方傷害 +40%（高風險爆發）",
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawFromPiles(
  drawPile: CombatCardInstance[],
  hand: CombatCardInstance[],
  discardPile: CombatCardInstance[],
  count: number,
): { drawPile: CombatCardInstance[]; hand: CombatCardInstance[]; discardPile: CombatCardInstance[] } {
  let d = [...drawPile];
  const h = [...hand];
  let dis = [...discardPile];

  for (let i = 0; i < count; i++) {
    if (h.length >= 8) break;
    if (d.length === 0) {
      if (dis.length === 0) break;
      d = shuffle(dis);
      dis = [];
    }
    const next = d.pop();
    if (next) h.push(next);
  }
  return { drawPile: d, hand: h, discardPile: dis };
}

export function getCardStats(inst: CombatCardInstance) {
  const c = inst.card;
  return {
    cost: inst.upgraded && c.upgradedCost !== undefined ? c.upgradedCost : c.cost,
    damage: inst.upgraded && c.upgradedDamage !== undefined ? c.upgradedDamage : c.damage,
    block: inst.upgraded && c.upgradedBlock !== undefined ? c.upgradedBlock : c.block,
    draw: inst.upgraded && c.upgradedDraw !== undefined ? c.upgradedDraw : c.draw,
    description: inst.upgraded && c.upgradedDescription ? c.upgradedDescription : c.description,
  };
}

export function initCombatState(params: {
  chapter: ChapterDef;
  profile: NatalGameProfile;
  save: GameSaveState;
  bossShieldDelta?: number;
  dailyModifier?: DailyRunModifier | null;
}): CombatState {
  const { chapter, profile, save, bossShieldDelta = 0, dailyModifier = null } = params;
  const catalog = getFullCardCatalog(profile);
  const byId = new Map(catalog.map((c) => [c.id, c]));

  const deckInstances: CombatCardInstance[] = [];
  save.ownedDeck.forEach((entry, idx) => {
    const def = byId.get(entry.cardId);
    if (def) {
      deckInstances.push({
        instanceId: `inst_${idx}_${entry.uid}`,
        card: def,
        upgraded: entry.upgraded,
      });
    }
  });

  const equipped = RELIC_CATALOG.filter((r) => save.equippedRelics.includes(r.id));
  const startBlock = equipped.reduce((acc, r) => acc + (r.startBlockBonus ?? 0), 0);
  const startEnergy =
    equipped.reduce((acc, r) => acc + (r.startEnergyBonus ?? 0), 0) +
    (dailyModifier?.playerEnergyBonus ?? 0);

  const maxHp = 115 + save.level * 5;
  const maxEnergy = 3;
  const bossMaxHp = Math.round(chapter.bossMaxHp * (dailyModifier?.bossHpMultiplier ?? 1));
  const bossShields = Math.max(1, chapter.bossMaxShields + bossShieldDelta);

  const initialDraw = drawFromPiles(shuffle(deckInstances), [], [], 5);

  return {
    chapterId: chapter.id,
    isDailyRun: Boolean(dailyModifier),
    turn: 1,
    playerHp: maxHp,
    playerMaxHp: maxHp,
    playerBlock: startBlock,
    energy: maxEnergy + startEnergy,
    maxEnergy,
    resonanceGauge: 0,
    lastElement: null,
    chainCount: 0,
    cardsPlayedThisTurn: 0,
    activeSiHua: "化祿",
    activeQimenGate: null,
    qimenTurnsLeft: 0,
    bossName: dailyModifier ? `${dailyModifier.palaceName} · ${chapter.bossName}` : chapter.bossName,
    bossTitle: dailyModifier ? dailyModifier.title : chapter.bossTitle,
    bossArt: chapter.bossArt,
    bossHp: bossMaxHp,
    bossMaxHp,
    bossShields,
    bossMaxShields: chapter.bossMaxShields,
    bossWeaknesses: chapter.bossWeaknesses,
    bossBroken: false,
    bossBurn: 0,
    intents: chapter.intents,
    intentIndex: 0,
    drawPile: initialDraw.drawPile,
    hand: initialDraw.hand,
    discardPile: initialDraw.discardPile,
    exhaustPile: [],
    combatLog: [
      `觀星開陣：${chapter.bossName} 現身，當前紫微天象【化祿】（${SIHUA_EFFECT_HINT["化祿"]}）。`,
    ],
    outcome: "ongoing",
    lastDamagePopup: null,
  };
}

export function playHandCard(
  state: CombatState,
  instanceId: string,
  equippedRelicIds: string[],
): CombatState {
  if (state.outcome !== "ongoing") return state;
  const idx = state.hand.findIndex((c) => c.instanceId === instanceId);
  if (idx < 0) return state;

  const inst = state.hand[idx];
  const stats = getCardStats(inst);
  const effectiveCost = Math.max(0, stats.cost - (state.activeQimenGate === "開門" ? 1 : 0));
  if (state.energy < effectiveCost) return state;

  const relics = RELIC_CATALOG.filter((r) => equippedRelicIds.includes(r.id));
  const relicChainBlock = relics.reduce((s, r) => s + (r.chainBlockBonus ?? 0), 0);
  const relicShieldBonus = relics.reduce((s, r) => s + (r.bonusShieldBreak ?? 0), 0);

  const nextHand = [...state.hand];
  nextHand.splice(idx, 1);

  let energy = state.energy - effectiveCost + (inst.card.energyGain ?? 0);
  let playerBlock = state.playerBlock + (state.activeQimenGate === "杜門" ? 3 : 0);
  let bossHp = state.bossHp;
  let bossShields = state.bossShields;
  let bossBroken = state.bossBroken;
  let bossBurn = state.bossBurn + (inst.card.burnApply ?? 0);
  let resonanceGauge = state.resonanceGauge;
  let lastElement = state.lastElement;
  let chainCount = state.chainCount;
  let activeQimenGate = state.activeQimenGate;
  let qimenTurnsLeft = state.qimenTurnsLeft;
  const logs = [...state.combatLog];

  const cardEl = inst.card.element;
  const chained = Boolean(lastElement && FIVE_ELEMENT_CHAIN[lastElement] === cardEl);
  if (chained) {
    chainCount += 1;
    resonanceGauge = Math.min(100, resonanceGauge + 28);
    if (relicChainBlock > 0) playerBlock += relicChainBlock;
    logs.push(`五行相生（${lastElement}生${cardEl} · ${chainCount} 連）！傷害強化 1.5 倍並充能渾天儀。`);
  } else if (cardEl !== "無") {
    chainCount = 1;
    resonanceGauge = Math.min(100, resonanceGauge + 12);
  }
  if (cardEl !== "無") lastElement = cardEl;

  let finalDmg = stats.damage;
  let extraDraw = stats.draw;
  let popupTone: "normal" | "chain" | "break" | "heal" = chained ? "chain" : "normal";

  if (finalDmg > 0) {
    if (chained) finalDmg = Math.round(finalDmg * 1.5);
    if (state.activeSiHua === "化權") finalDmg = Math.round(finalDmg * 1.3);
    if (state.activeSiHua === "化忌") finalDmg = Math.round(finalDmg * 1.4);
    if (state.activeQimenGate === "傷門") finalDmg = Math.round(finalDmg * 1.25);
    if (bossBroken) finalDmg = Math.round(finalDmg * 1.25);

    bossHp = Math.max(0, bossHp - finalDmg);

    const hitsWeakness = state.bossWeaknesses.includes(cardEl);
    if (hitsWeakness && bossShields > 0) {
      const breakAmt = 1 + (inst.card.shieldBreakBonus ?? 0) + relicShieldBonus;
      bossShields = Math.max(0, bossShields - breakAmt);
      if (bossShields === 0) {
        bossBroken = true;
        energy += 1;
        extraDraw += 1;
        popupTone = "break";
        logs.push("星軌斷裂（破陣）！觸發「天機再動」，氣力 +1 並抽 1 張牌。");
      }
    }
  }

  let finalBlock = stats.block;
  if (finalBlock > 0) {
    if (state.activeSiHua === "化科") finalBlock = Math.round(finalBlock * 1.3);
    playerBlock += finalBlock;
  }

  if (inst.card.qimenGate) {
    activeQimenGate = inst.card.qimenGate;
    qimenTurnsLeft = 2;
    logs.push(`奇門陣法展開【${inst.card.qimenGate}】，持續 2 回合。`);
  }

  const nextDiscard = inst.card.exhaust ? [...state.discardPile] : [...state.discardPile, inst];
  const nextExhaust = inst.card.exhaust ? [...state.exhaustPile, inst] : [...state.exhaustPile];

  const afterDraw =
    extraDraw > 0
      ? drawFromPiles(state.drawPile, nextHand, nextDiscard, extraDraw)
      : { drawPile: state.drawPile, hand: nextHand, discardPile: nextDiscard };

  const outcome = bossHp <= 0 ? "victory" : "ongoing";
  if (outcome === "victory") {
    logs.push(`${state.bossName} 星煞瓦解，宮垣重歸清明！`);
  }

  return {
    ...state,
    energy,
    playerBlock,
    bossHp,
    bossShields,
    bossBroken,
    bossBurn,
    resonanceGauge,
    lastElement,
    chainCount,
    cardsPlayedThisTurn: state.cardsPlayedThisTurn + 1,
    activeQimenGate,
    qimenTurnsLeft,
    drawPile: afterDraw.drawPile,
    hand: afterDraw.hand,
    discardPile: afterDraw.discardPile,
    exhaustPile: nextExhaust,
    combatLog: logs.slice(-8),
    outcome,
    lastDamagePopup:
      finalDmg > 0
        ? {
            id: Date.now() + Math.random(),
            target: "boss",
            text: popupTone === "break" ? `破陣 -${finalDmg}` : chained ? `相生 -${finalDmg}` : `-${finalDmg}`,
            tone: popupTone,
          }
        : finalBlock > 0
          ? { id: Date.now() + Math.random(), target: "player", text: `+${finalBlock} 盾`, tone: "heal" }
          : state.lastDamagePopup,
  };
}

export function triggerCelestialConvergence(state: CombatState, playerLevel: number): CombatState {
  if (state.outcome !== "ongoing" || state.resonanceGauge < 100) return state;
  const burst = 52 + playerLevel * 4;
  const bossHp = Math.max(0, state.bossHp - burst);
  const outcome = bossHp <= 0 ? "victory" : "ongoing";
  return {
    ...state,
    resonanceGauge: 0,
    bossHp,
    bossShields: 0,
    bossBroken: true,
    outcome,
    combatLog: [
      ...state.combatLog,
      `周天星爆發動！十二重渾天環齊鳴，造成 ${burst} 點星軌傷害並擊破全部星盾。`,
    ].slice(-8),
    lastDamagePopup: {
      id: Date.now() + Math.random(),
      target: "boss",
      text: `周天星爆 -${burst}`,
      tone: "break",
    },
  };
}

export function endPlayerTurn(state: CombatState): CombatState {
  if (state.outcome !== "ongoing") return state;

  const logs = [...state.combatLog];
  let bossHp = state.bossHp;
  let bossBurn = state.bossBurn;
  let bossShields = state.bossShields;
  let bossBroken = state.bossBroken;
  let playerHp = state.playerHp;
  let playerBlock = state.playerBlock;

  if (bossBurn > 0 && bossHp > 0) {
    bossHp = Math.max(0, bossHp - bossBurn);
    logs.push(`星火灼蝕發作，對 ${state.bossName} 造成 ${bossBurn} 點持續傷害。`);
    bossBurn = Math.max(0, Math.floor(bossBurn * 0.6));
  }

  if (bossHp <= 0) {
    return {
      ...state,
      bossHp: 0,
      bossBurn,
      outcome: "victory",
      combatLog: [...logs, `${state.bossName} 在星火灼蝕中瓦解！`].slice(-8),
    };
  }

  const intent = state.intents[state.intentIndex % state.intents.length];
  let popup: CombatState["lastDamagePopup"] = null;

  if (bossBroken) {
    bossBroken = false;
    bossShields = state.bossMaxShields;
    logs.push(`${state.bossName} 跳過行動並重新凝聚 ${bossShields} 層星盾。`);
  } else if (intent.kind === "ward") {
    bossShields = Math.min(state.bossMaxShields + 1, bossShields + 1);
    logs.push(`${state.bossName} 施展【${intent.label}】，星盾強化至 ${bossShields} 層。`);
  } else {
    let incoming = intent.value;
    if (state.activeSiHua === "化忌") incoming = Math.round(incoming * 1.35);
    if (state.activeQimenGate === "休門") incoming = Math.round(incoming * 0.5);
    const absorbed = Math.min(playerBlock, incoming);
    playerBlock -= absorbed;
    const taken = incoming - absorbed;
    playerHp = Math.max(0, playerHp - taken);
    logs.push(`${state.bossName} 施展【${intent.label}】，造成 ${taken} 傷害（護盾抵擋 ${absorbed}）。`);
    popup = { id: Date.now() + Math.random(), target: "player", text: taken > 0 ? `-${taken}` : "完全格擋", tone: taken > 0 ? "normal" : "heal" };
  }

  if (playerHp <= 0) {
    return {
      ...state,
      playerHp: 0,
      bossHp,
      bossBurn,
      outcome: "defeat",
      combatLog: [...logs, "星力耗盡，暫時撤回觀星殿整頓牌組。"].slice(-8),
      lastDamagePopup: popup,
    };
  }

  const nextTurn = state.turn + 1;
  const nextSiHua = SIHUA_ORDER[(nextTurn - 1) % SIHUA_ORDER.length];
  let nextBlock = 0;
  let nextQimen = state.activeQimenGate;
  let nextQimenTurns = state.qimenTurnsLeft;

  if (nextQimenTurns > 0) {
    if (nextQimen === "生門") {
      playerHp = Math.min(state.playerMaxHp, playerHp + 8);
      nextBlock += 6;
      logs.push("奇門【生門】生效：回復 8 HP 並獲得 6 點護盾。");
    }
    nextQimenTurns -= 1;
    if (nextQimenTurns === 0) nextQimen = null;
  }

  const allDiscarded = [...state.discardPile, ...state.hand];
  const drawCount = nextSiHua === "化祿" ? 6 : 5;
  const drawn = drawFromPiles(state.drawPile, [], allDiscarded, drawCount);

  logs.push(`第 ${nextTurn} 回合：天象輪轉至【${nextSiHua}】（${SIHUA_EFFECT_HINT[nextSiHua]}）。`);

  return {
    ...state,
    turn: nextTurn,
    playerHp,
    playerBlock: nextBlock,
    energy: state.maxEnergy,
    cardsPlayedThisTurn: 0,
    activeSiHua: nextSiHua,
    activeQimenGate: nextQimen,
    qimenTurnsLeft: nextQimenTurns,
    bossHp,
    bossBurn,
    bossShields,
    bossBroken,
    intentIndex: (state.intentIndex + 1) % state.intents.length,
    drawPile: drawn.drawPile,
    hand: drawn.hand,
    discardPile: drawn.discardPile,
    combatLog: logs.slice(-8),
    lastDamagePopup: popup,
  };
}
