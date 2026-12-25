// Divination & symbolic systems types: Rider-Waite-Smith Tarot & Elder Futhark Runes

export interface NatalTarotSummary {
  soulCard: { number: number; roman: string; name: string; nameEn: string; element: "火" | "水" | "風" | "土"; astro: string; meaning: string };
  yearCard: { number: number; roman: string; name: string; nameEn: string; element: "火" | "水" | "風" | "土"; astro: string; meaning: string };
  tarotElementAdvice: string;
}

export type TarotPictorialGaze =
  | "right"
  | "left"
  | "front"
  | "away"
  | "up"
  | "down"
  | "dual";

export type TarotPictorialItemSide = "right" | "left" | "both" | "up" | "down" | "center";

export interface TarotPictorialCardMeta {
  gaze: TarotPictorialGaze;
  effectiveGaze: TarotPictorialGaze;
  gazeLabel: string;
  bodyFacing: "right" | "left" | "front" | "away" | "still";
  effectiveBodyFacing: "right" | "left" | "front" | "away" | "still";
  bodyFacingLabel: string;
  isSplitVector: boolean;
  itemSide: TarotPictorialItemSide;
  effectiveItemSide: TarotPictorialItemSide;
  itemSideLabel: string;
  keyItems: string[];
  actionVector: string;
  sceneTone: "golden_dawn" | "storm_night" | "water_mist" | "earth_garden" | "stone_throne";
  sceneToneLabel: string;
  figureCount: "solo" | "duo" | "crowd" | "hand_emblem";
  figureCountLabel: string;
  visualTags: string[];
}

export interface TarotPictorialPairLink {
  fromIndex: number;
  toIndex: number;
  fromCardName: string;
  toCardName: string;
  fromGaze: TarotPictorialGaze;
  toGaze: TarotPictorialGaze;
  interactionType:
    | "mutual_gaze"
    | "back_to_back"
    | "forward_flow"
    | "backward_look"
    | "direct_confront"
    | "exit_turn"
    | "energy_handoff";
  badge: string;
  arrowGlyph: string;
  tone: "synergy" | "tension" | "neutral";
  headline: string;
  narrative: string;
  itemInteractionBadge?: string;
  itemInteractionNote?: string;
  splitVectorAlert?: string;
  atmosphereShift?: string;
  meaningBridge?: string;
  elementalChemistry?: {
    label: string;
    detail: string;
    tone: "synergy" | "tension" | "neutral";
  };
  polarityPattern?: "upright_upright" | "upright_reversed" | "reversed_upright" | "reversed_reversed";
  polarityBadge?: string;
  polarityShift?: string;
  reversalDynamics?: string;
  supportModulation?: {
    level: "全效助力" | "轉折解凍" | "折損緩衝" | "內耗警示" | "中性校準";
    summary: string;
  };
  practicalTakeaway: string;
}

export interface TarotPictorialCausalStep {
  step: number;
  phase: "起勢" | "承接" | "轉折" | "收束";
  cardName: string;
  positionLabel: string;
  element: "火" | "水" | "風" | "土";
  isReversed: boolean;
  isMajor: boolean;
  coreMeaning: string;
  logicalConnector: string;
}

export interface TarotPictorialInteractionReport {
  pairLinks: TarotPictorialPairLink[];
  causalChain?: TarotPictorialCausalStep[];
  sharedMotifBridges: { motif: string; cards: string[]; meaning: string }[];
  atmosphereArc: string;
  populationRhythm: string;
  storyboardNarrative: string;
  honestGood: string;
  honestBad: string;
  decisiveConclusion: string;
}

export interface TarotPositionReading {
  positionHeadline: string;
  contextualMeaning: string;
  elementPositionCue: string;
  positionActionTip: string;
  axisContextNote?: string;
}

export interface TarotFullSpreadSection {
  title: string;
  badge: string;
  cardRefs: string[];
  narrative: string;
}

export interface TarotFullSpreadReading {
  spreadArchitectureTitle: string;
  openingOverview: string;
  structuralSections: TarotFullSpreadSection[];
  closingSynthesis: string;
}

export interface DrawnTarotCard {
  positionIndex: number;
  positionLabel: string;
  positionRole: string;
  cardId: string;
  roman: string;
  name: string;
  nameEn: string;
  suitLabel: string;
  element: "火" | "水" | "風" | "土";
  astro: string;
  symbol: string;
  isMajor: boolean;
  isReversed: boolean;
  keywords: string[];
  interpretation: string;
  classicalEssence?: string;
  loveAdvice: string;
  careerWealthAdvice: string;
  readingLens?: "鏡子・現況" | "窗戶・盲點" | "門・行動" | "錨・根基";
  kabbalahOrDecan?: string;
  goldenDawnTitle?: string;
  reversalLens?: "解脫翻轉" | "能量內化" | "時機延遲" | "過載失衡";
  reversalDecode?: string;
  remediationKey?: string;
  courtProfile?: TarotCourtProfile;
  detailView?: {
    waiteMotif?: string;
    timingNuance?: string;
    uprightCounsel?: string;
    reversedCounsel?: string;
    relationGuidance?: string;
    citation?: string;
  };
  metaThinking?: { biasBroken: string; sharpPrompt: string };
  visualSymbolism?: TarotVisualSymbolism;
  numerologyStage?: { stageNumber: number; stageTitle: string; lifecycleNote: string };
  pictorialMeta?: TarotPictorialCardMeta;
  positionReading?: TarotPositionReading;
}

export interface TarotVisualSymbolism {
  palette: string;
  colorTemp?: "warm" | "cool" | "neutral" | "shadow";
  gazeAndPosture?: string;
  keyMotifs: string;
  symbolicElements?: { symbol: string; meaning: string }[];
  motifTags?: string[];
  jungianFamily?: string;
  jungianArchetype: string;
  lightExpression?: string;
  shadowExpression?: string;
  journalPrompt: string;
}

export interface TarotVisualArchetypeSynthesis {
  dominantColorAtmosphere: string;
  colorAtmosphereNote: string;
  recurringMotifs: { motif: string; count: number; cards: string[]; insight: string }[];
  archetypeDialogue: string;
  activeJungianFamilies: { family: string; count: number; cards: string[] }[];
}

export interface TarotNumerologyProgression {
  dominantPhase: string;
  stageSummary: string;
  counts: {
    seed1to3: number;
    test4to6: number;
    craft7to9: number;
    climax10: number;
    major: number;
    court: number;
  };
}

export interface TarotQuestionReframe {
  needsReframe: boolean;
  issueTag: string;
  reframedQuestion: string;
  whyBetter: string;
}

export interface TarotCourtProfile {
  rankLabel: string;
  elementCombo: string;
  internalState: string;
  externalPerson: string;
  stageRole: string;
}

export interface TarotYesNoSignal {
  verdict: "明確偏向「是」（Yes）" | "溫和偏向「是」（Leaning Yes）" | "視條件而定（Maybe）" | "偏向「否／暫緩」（No / Pause）";
  confidenceLabel: string;
  conditionNote: string;
}

export interface TarotTimingEstimate {
  pace: "快速啟動（天～數週）" | "敏捷轉折（週～月）" | "自然發酵（數週～一季）" | "穩健長線（一季～半年）";
  windowLabel: string;
  seasonRef: string;
  plainNote: string;
}

export type TarotSpreadId =
  | "single"
  | "three_time"
  | "simple_cross"
  | "moon_cycle"
  | "shadow_work"
  | "choice_two"
  | "career_wealth"
  | "love_bond"
  | "horseshoe"
  | "celtic_cross";

export interface TarotCardRelation {
  pairLabel: string; // e.g. "過去因由 → 現在核心"
  cardsLabel: string; // e.g. "死神 → 星星"
  relationType: "因果" | "對話" | "遞進" | "轉折" | "鏡像" | "經典組合";
  basis: string; // e.g. "元素牌性（火風相助）" / "愚人之旅" / "經典名組合"
  dignity: "相生助力" | "相克張力" | "同象強化" | "結構轉化";
  insight: string;
}

export interface TarotQuintessenceCard {
  number: number;
  roman: string;
  cardId: string;
  name: string;
  nameEn: string;
  element: "火" | "水" | "風" | "土";
  astro: string;
  meaning: string;
  sumTotal: number;
}

export interface TarotNarrativeArc {
  origin: string;   // 起點
  tension: string;  // 張力
  turning: string;  // 轉折
  exit: string;     // 出口（具體行動）
  echo: string;     // 回響
}

export interface TarotClarifierCard extends DrawnTarotCard {
  clarifierIndex: number; // 1..3
  targetPositionIndex?: number; // 0 = overall advice, 1..N = specific spread slot
  targetLabel?: string;
  dignityWithTarget?: string;
  clarifierInsight?: string;
}

export interface TarotClarifierRecommendation {
  recommended: boolean;
  urgency: "強烈建議補牌" | "建議補牌細探" | "能量已明朗・可選補牌";
  suggestedTargetIndex: number; // 0 = final/overall breakthrough, or 1..N
  suggestedTargetLabel: string;
  reason: string;
}

export interface TarotChoiceComparison {
  optionALabel: string;
  optionBLabel: string;
  optionAScore: number; // 0-100
  optionBScore: number; // 0-100
  margin: number;
  verdict: "偏向選項 A" | "偏向選項 B" | "勢均力敵・建議補牌定調";
  optionASummary: string;
  optionBSummary: string;
  optionATags: string[];
  optionBTags: string[];
  tieBreakAdvice: string;
}

export interface TarotDignityPath {
  pathName: string; // e.g. "橫軸路徑（外在阻力 ↔ 現狀核心 ↔ 外在助力）"
  leftLabel: string;
  principalLabel: string;
  rightLabel: string;
  leftRelation: string;
  rightRelation: string;
  dignityLevel: "極強尊貴（雙側友善）" | "尊貴助力（單側護持）" | "張力平衡（友善與敵對並存）" | "弱勢受制（雙側敵對削弱）" | "中性專注（同象或中性）";
  effectiveSupportGrade?: "順流放大" | "外援解凍" | "助力受折" | "內外夾壓" | "中性自持";
  reversalModifierNote?: string;
  plainInsight: string;
}

export interface TarotMissingElementDetail {
  element: "火" | "水" | "風" | "土";
  suitLabel: string;
  blindSpot: string;
  dailyPattern: string;
  rebalanceAction: string;
}

export interface TarotMissingElementsReport {
  sourceLineage: string;
  statisticalNote: string;
  isSignificant: boolean;
  missingItems: TarotMissingElementDetail[];
  allBalancedNote?: string;
}

export interface TarotSpreadResult {
  spreadId: TarotSpreadId;
  spreadName: string;
  question: string;
  castTime: string;
  seed?: string;
  timeFactor?: "morning" | "afternoon" | "night";
  timeFactorLabel?: string;
  deckMode: "full78" | "major22";
  cards: DrawnTarotCard[];
  elementDistribution: Record<"火" | "水" | "風" | "土", number>;
  missingElements?: ("火" | "水" | "風" | "土")[];
  missingElementsReport?: TarotMissingElementsReport;
  elementalDignityEligible?: boolean;
  elementalDignityNote?: string;
  elementalDignityPaths?: TarotDignityPath[];
  majorCount: number;
  reversedCount: number;
  courtCount?: number;
  overallTendency: "順風顯化" | "轉折契機" | "沉澱調整" | "防風控險";
  energyMotto?: string; // 4-char classical verdict motto
  cardRelations?: TarotCardRelation[];
  numerologyPatterns?: string[];
  quintessenceCard?: TarotQuintessenceCard;
  shadowCard?: DrawnTarotCard;
  auxiliaryRoleNote?: string;
  clarifierPool?: TarotClarifierCard[];
  clarifierRecommendation?: TarotClarifierRecommendation;
  choiceComparison?: TarotChoiceComparison;
  yesNoSignal?: TarotYesNoSignal;
  timingEstimate?: TarotTimingEstimate;
  narrativeArc?: TarotNarrativeArc;
  numerologyProgression?: TarotNumerologyProgression;
  visualArchetypeSynthesis?: TarotVisualArchetypeSynthesis;
  journalPrompts?: string[];
  drawSource?: "digital_fan" | "physical_deck";
  userNote?: string;
  reflectionPrompt?: string;
  synthesisVerdict: string;
  honestVerdict?: {
    stanceLabel: string;
    brightSide: string;
    hardTruth: string;
    decisiveConclusion: string;
  };
  pictorialInteraction?: TarotPictorialInteractionReport;
  eastWestLinkNote: string;
  actionChecklist: string[];
  fullSpreadReading?: TarotFullSpreadReading;
}

export type RuneAett = "弗雷亞之組" | "海姆達爾之組" | "提爾之組";

export type RuneSpreadId = "single" | "norns" | "cross" | "choice_two" | "nine_worlds" | "casting_cloth";

export interface RuneDefinition {
  index: number; // 1..24
  id: string;
  glyph: string;
  svgPaths: string[];
  /** Authentic sculpted cubic-Bezier filled glyph contour (viewBox 0 0 60 90, Erilaz SIL OFL 1.1) */
  svgOutlinePath?: string;
  nameEn: string;
  nameZh: string;
  /** Strictly authentic historical Old Norse / Proto-Germanic / Old English literal root meaning (zero modern derived buzzwords) */
  oldNorseMeaning: string;
  /** Modern symbolic / divinatory extension theme, strictly separated from historical root meaning */
  modernTheme?: string;
  aett: RuneAett;
  element: "火" | "水" | "風" | "土";
  reversible: boolean; // 15 true, 9 false (symmetrical)
  solarRange: string;
  startMD: [number, number];
  protoGermanic?: string;
  runePoem: string;
  runePoemSource?: string;
  epigraphicNote?: string;
  uprightKeywords: string[];
  uprightPlain: string;
  merkstaveKeywords: string[];
  merkstavePlain: string;
  actionAdvice: string;
}

export interface BirthRuneProfile {
  rune: RuneDefinition;
  solarWindow: string;
  lifeTheme: string;
  plainSummary: string;
}

export interface DrawnRuneItem {
  positionIndex: number;
  positionLabel: string;
  positionDesc: string;
  rune: RuneDefinition;
  orientation: "正位" | "逆位" | "對稱不可逆";
  activeKeywords: string[];
  activePlain: string;
  clothX?: number;
  clothY?: number;
  clothAngle?: number;
  clothRing?: "內環核心" | "中環運作" | "外環環境";
}

export interface RuneChoiceComparison {
  optionAScore: number;
  optionBScore: number;
  margin: number;
  verdict: "能量偏向選項 A" | "能量偏向選項 B" | "勢均力敵・依內在價值定奪";
  optionASummary: string;
  optionBSummary: string;
  tieBreakAdvice: string;
}

export interface RunePairSynergy {
  pairLabel: string;
  title: string;
  insight: string;
}

export interface RuneSpreadResult {
  spreadId: RuneSpreadId;
  spreadName: string;
  question: string;
  seed: string;
  castTime: string;
  allowMerkstave: boolean;
  drawn: DrawnRuneItem[];
  aettCounts: Record<RuneAett, number>;
  dominantAett: RuneAett;
  elementCounts: Record<"火" | "水" | "風" | "土", number>;
  merkstaveCount: number;
  overallScore: number;
  tendency: "順風顯化" | "主動破局" | "沉澱轉化" | "謹慎防禦";
  choiceComparison?: RuneChoiceComparison;
  pairSynergies?: RunePairSynergy[];
  eastWestLinkNote?: string;
  synthesisVerdict: string;
  actionChecklist: string[];
}
