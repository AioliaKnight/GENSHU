export type ElementKey = "wood" | "fire" | "earth" | "metal" | "water";
export type ChineseElement = "木" | "火" | "土" | "金" | "水" | "無";
export type SiHuaState = "化祿" | "化權" | "化科" | "化忌";
export type QimenGate = "生門" | "開門" | "休門" | "杜門" | "傷門";
export type TenGodArchetype = "比劫連擊" | "食傷灼蝕" | "財星運轉" | "官殺破陣" | "印星壁壘" | "奇門陣法" | "本命奧義";

export interface AstrolabeThemeMeta {
  id: ElementKey;
  elementZh: ChineseElement;
  name: string;
  subtitle: string;
  swatchRgb: string;
}

export interface NatalGameProfile {
  playerName: string;
  birthSummary: string;
  dayMasterGan: string;
  dayMasterElement: ChineseElement;
  dayMasterStrength: string;
  defaultTheme: ElementKey;
  soulTarotName: string;
  soulTarotRoman: string;
  keyAspectLabel: string;
  qimenJuLabel: string;
  dailyPalace: string;
  dominantTenGod: TenGodArchetype;
}

export interface CardDef {
  id: string;
  name: string;
  subtitle: string;
  archetype: TenGodArchetype;
  element: ChineseElement;
  rarity: "common" | "rare" | "gold";
  cost: number;
  damage: number;
  block: number;
  draw: number;
  energyGain?: number;
  shieldBreakBonus?: number;
  burnApply?: number;
  qimenGate?: QimenGate;
  exhaust?: boolean;
  description: string;
  upgradedDamage?: number;
  upgradedBlock?: number;
  upgradedDraw?: number;
  upgradedCost?: number;
  upgradedDescription?: string;
}

export interface OwnedCardEntry {
  uid: string;
  cardId: string;
  upgraded: boolean;
}

export interface RelicDef {
  id: string;
  name: string;
  palaceLabel: string;
  element: ChineseElement;
  effectText: string;
  bonusShieldBreak?: number;
  chainBlockBonus?: number;
  startEnergyBonus?: number;
  startBlockBonus?: number;
  healOnVictory?: number;
}

export interface DialogueLine {
  speaker: "protagonist" | "spirit" | "narrator";
  speakerName: string;
  text: string;
}

export interface StoryChoice {
  id: string;
  label: string;
  alignment: "harmony" | "defiance";
  alignmentLabel: string;
  effectHint: string;
  grantCardId?: string;
  bossShieldDelta?: number;
  stardustBonus?: number;
  responseLine: string;
}

export interface BossIntent {
  label: string;
  kind: "attack" | "heavy" | "ward" | "afflict";
  value: number;
}

export interface ReconciliationStep {
  prompt: string;
  options: {
    label: string;
    correct: boolean;
    reply: string;
  }[];
}

export interface ChapterDef {
  id: number;
  act: 1 | 2 | 3;
  actTitle: string;
  ziweiPalace: string;
  zodiacSign: string;
  title: string;
  subtitle: string;
  recommendedLevel: number;
  bossName: string;
  bossTitle: string;
  bossArt: string;
  bossMaxHp: number;
  bossMaxShields: number;
  bossWeaknesses: ChineseElement[];
  intents: BossIntent[];
  rewardStardust: number;
  rewardRelicId: string;
  openingLines: DialogueLine[];
  branchChoices: [StoryChoice, StoryChoice];
  reconciliation: ReconciliationStep;
  epilogueVictory: DialogueLine[];
  epilogueReconciled: DialogueLine[];
}

export interface DailyRunModifier {
  dateKey: string;
  palaceName: string;
  title: string;
  effectLabel: string;
  playerEnergyBonus: number;
  bossHpMultiplier: number;
  rewardStardust: number;
}

export interface GameSaveState {
  version: 2;
  activeTheme: ElementKey;
  level: number;
  exp: number;
  stardust: number;
  harmonyScore: number;
  defianceScore: number;
  clearedChapters: number[];
  reconciledChapters: number[];
  ownedDeck: OwnedCardEntry[];
  unlockedRelics: string[];
  equippedRelics: string[];
  completedDailyDates: string[];
  chronicleNotes: string[];
}

export interface CombatCardInstance {
  instanceId: string;
  card: CardDef;
  upgraded: boolean;
}

export interface CombatState {
  chapterId: number;
  isDailyRun: boolean;
  turn: number;
  playerHp: number;
  playerMaxHp: number;
  playerBlock: number;
  energy: number;
  maxEnergy: number;
  resonanceGauge: number;
  lastElement: ChineseElement | null;
  chainCount: number;
  cardsPlayedThisTurn: number;
  activeSiHua: SiHuaState;
  activeQimenGate: QimenGate | null;
  qimenTurnsLeft: number;
  bossName: string;
  bossTitle: string;
  bossArt: string;
  bossHp: number;
  bossMaxHp: number;
  bossShields: number;
  bossMaxShields: number;
  bossWeaknesses: ChineseElement[];
  bossBroken: boolean;
  bossBurn: number;
  intents: BossIntent[];
  intentIndex: number;
  drawPile: CombatCardInstance[];
  hand: CombatCardInstance[];
  discardPile: CombatCardInstance[];
  exhaustPile: CombatCardInstance[];
  combatLog: string[];
  outcome: "ongoing" | "victory" | "reconciled" | "defeat";
  lastDamagePopup: { id: number; target: "boss" | "player"; text: string; tone: "normal" | "chain" | "break" | "heal" } | null;
}

export type GameSceneKey = "starmap" | "story" | "battle" | "workshop" | "codex";
