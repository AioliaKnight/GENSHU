import type { OverviewPhaseDeepDossier, PersonalTopicDeepDossier } from "../data/studioDeepNarrativeDB";
import type { SchoolConflictReport } from "../engines/schoolConflictGraphEngine";
import type { FourActNarrativeDossier } from "../engines/narrativeComposerEngine";
import type { TemporalLayerNarrative } from "../data/temporalLayerNarrativeDB";
// Cross-system synthesis, Master Report, Personal Deep Profile, Compatibility & Unified API Response types

import type { ConsistencyAuditSummary, ElementName } from "./core";
import type { BaziResult, DailyXiaoLiuRen, FengShuiProfile, MonthlyDomainScores, NameologyResult, QimenSnapshot, ZiWeiFlyingSiHuaEntry, ZiWeiResult } from "./eastern";
import type { HellenisticProfection, HumanDesignResult, NatalChartResult, NumerologyProfile, VedicNakshatraInfo, WesternAstroSnapshot } from "./western";
import type { BirthRuneProfile, NatalTarotSummary } from "./tarotRunes";

export type CrossSystemKey =
  | "bazi"
  | "ziwei"
  | "natalChart"
  | "humanDesign"
  | "nameology"
  | "natalTarot"
  | "qimen"
  | "fengShui"
  | "vedicNakshatra"
  | "numerologyRunes";

export interface SmartArbitrationSummary {
  activeSystemsCount: number;
  overallActionPosture: "積極擴張進攻" | "聚焦單點突破" | "穩健複利築基" | "防禦控險蓄勢";
  postureReason: string;
  topSynergyDimension: string;
  topSynergySummary: string;
  topBlindSpotDimension: string;
  topBlindSpotSummary: string;
  adaptiveWeightSummary: string;
  actionDirectives?: string[];
  divergenceSummary?: string;
}

export interface CrossSystemVote {
  systemKey: CrossSystemKey;
  system: string;
  camp: "東方" | "西方";
  polarity: "利好" | "中性" | "警示";
  score: number; // 0-100
  weight: number; // normalized percentage 0-100
  finding: string;
  basis: string;
}

export interface CrossSystemSummary {
  systemKey: CrossSystemKey;
  name: string;
  shortName: string;
  camp: "東方" | "西方";
  avgScore: number;
  weightPct: number;
  tone: "偏吉順勢" | "平穩中性" | "須防張力";
  headline: string;
  consensusAlignment?: number; // 0-100: agreement with 10-system weighted consensus
}

export interface EastWestDimensionDialectic {
  conclusionTitle?: string;
  executiveConclusion?: string;
  derivationChain?: {
    step: string;
    title: string;
    campTag: "東方實算" | "西方實算" | "十脈仲裁";
    summary: string;
    keyAnchor: string;
  }[];
  stagedRoadmap?: {
    phase: string;
    horizon: string;
    title: string;
    narrative: string;
    milestone: string;
  }[];
  immediateMoves?: string[];
  pitfallsToAvoid?: string[];
  decisionCheckQuestion?: string;
  eastLensTitle: string;
  westLensTitle: string;
  eastMethodology?: string;
  westMethodology?: string;
  eastThesis: string;
  westThesis: string;
  eastEvidenceBullets?: string[];
  westEvidenceBullets?: string[];
  eastLifeScene?: string;
  westLifeScene?: string;
  sharedConsensus?: string;
  keyDifference?: string;
  eastCoherence: number; // 0-100 intra-camp weighted agreement
  westCoherence: number; // 0-100 intra-camp weighted agreement
  coherenceNote: string;
  divergenceCause: string;
  netBenefitUpside: string;
  netBenefitCost: string;
  synthesisProtocol: string;
  actionSteps?: { step: string; title: string; detail: string }[];
}

export interface EastWestEpistemologyTopic {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  eastViewpoint: {
    label: string;
    systems: string;
    corePremise: string;
    yourChartAnchor: string;
  };
  westViewpoint: {
    label: string;
    systems: string;
    corePremise: string;
    yourChartAnchor: string;
  };
  comparisonInsight: string;
  howToUseTogether: string;
}

export interface CrossVerificationItem {
  dimension: "事業官祿" | "財運累積" | "感情人際" | "壓力健康" | "流年轉折" | "天賦決策";
  signalType: "強共識信號" | "弱信號" | "矛盾信號";
  confidence: number; // 0-100
  weightedScore?: number; // 0-100
  agreementRate?: number; // 0-100
  eastAvg?: number; // 0-100
  westAvg?: number; // 0-100
  eastWestStatus?: "東西同頻" | "東強西緩" | "西強東緩" | "東西分歧";
  dispersion?: number; // weighted standard deviation across voting systems
  plainActionAdvice?: string; // crisp plain-language everyday action rule
  strongestVoice?: string;
  sharpestDissent?: string;
  consensusVerdict: string;
  counterEvidence: string;
  votes?: CrossSystemVote[];
  evidences: { system: string; finding: string; basis: string }[];
  dialectic?: EastWestDimensionDialectic;
}

export interface RadarAxisItem {
  key: "foundation" | "wealth" | "career" | "relationship" | "resilience" | "timing";
  label: string;
  shortLabel: string;
  score: number; // 0-100
  tag: string;
  reason: string;
  plainReason?: string;
}

export interface MasterCommentaryChapter {
  numeral: "壹" | "貳" | "參" | "肆";
  title: string;
  subtitle: string;
  headline: string;
  body: string;
  brightSide?: string;
  hardTruth?: string;
  keyTakeaway: string;
  sources: string[];
}

export interface StrategicDomainAction {
  domain: "事業決策" | "財富佈局" | "關係經營" | "身心調候";
  doAction: string;
  avoidAction: string;
  mantra: string;
  weeklyHabit?: string;
  decisionTrigger?: string;
}

export interface ProThreeYearNode {
  year: number;
  ganZhi: string;
  daYun: string;
  kClose: number;
  posture: "積極擴張" | "精準突破" | "築底佈局" | "嚴守現金流";
  headline: string;
  actionFocus: string;
  ganTenGod?: string;
  zhiTenGod?: string;
  annualSignals?: string[];
  riskWatch?: string;
  eventActivationScore?: number;
  collisionBadge?: string;
  plainYearStory?: string;
}

export interface ProQuarterWindow {
  quarter: "Q1 春生" | "Q2 夏長" | "Q3 秋收" | "Q4 冬藏";
  months: string;
  dominantElement: ElementName;
  score: number;
  rating: "黃金進攻季" | "穩步累積季" | "彈性調整季" | "防守蓄能季";
  bestFor: string;
  avoid: string;
  monthGanZhis?: string[];
}

export interface MasterAnnualPanorama {
  year: number;
  ganZhi: string;
  naYin: string;
  ganTenGod: string;
  zhiTenGod: string;
  annualScore: number;
  annualThemeTitle: string;
  annualVerdict: string;
  taiSuiStatus: string;
  taiSuiGeneral: string;
  taiSuiTypes: string[];
  ziweiYearlyPalace: string;
  ziweiPressureScore: number;
  ziweiYearlyMutagens: string[];
  profectionHouse?: number;
  profectionTimeLord?: string;
  profectionTheme?: string;
  personalYearNumber?: number;
  personalYearTheme?: string;
  tarotYearCard?: string;
  flyingStarCenter?: string;
  topProsperityDir?: string;
  topWealthDir?: string;
  avoidFiveYellowDir?: string;
  natalTriggers: string[];
  peakMonths: { monthName: string; ganZhi: string; ganTenGod: string; score: number; tip: string }[];
  cautionMonths: { monthName: string; ganZhi: string; ganTenGod: string; score: number; tip: string }[];
}

export interface ProStrategicDossier {
  threeYearRoadmap: ProThreeYearNode[];
  quarterlyCalendar: ProQuarterWindow[];
  wealthRiskMatrix: {
    incomeEngine: string;
    leakageRisk: string;
    leveragePoint: string;
    defenseFloor: string;
  };
  decisionProtocol: { step: string; system: string; rule: string }[];
  divergenceArbitration: string;
}

export interface MasterSynthesisReport {
  overallScore: number; // 0-100
  overallGrade: "上上承運之局" | "中上蓄勢之局" | "動靜相參之局" | "潛龍築底之局";
  archetypeTitle: string;
  poeticCouplet: [string, string];
  currentPhaseTag: "順風擴張期" | "結構突破期" | "穩健築底期" | "防禦蓄能期";
  currentPhaseSummary: string;
  currentDaYunBrief: string;
  radarAxes: RadarAxisItem[];
  chapters: MasterCommentaryChapter[];
  coreStrengths: { title: string; detail: string; source: string }[];
  riskGuardrails: { title: string; detail: string; source: string }[];
  actionPlaybook: StrategicDomainAction[];
  luckyElementsGuide: {
    xiYong: ElementName[];
    jiShen: ElementName[];
    colors: string;
    directions: string;
    rhythmTip: string;
  };
  annualPanorama?: MasterAnnualPanorama;
  proStrategicDossier?: ProStrategicDossier;
  honestVerdict?: {
    stanceLabel: string;
    brightSide: string;
    hardTruth: string;
    decisiveConclusion: string;
  };
  phaseDeepDossier?: OverviewPhaseDeepDossier;
  schoolConflictReport?: SchoolConflictReport;
  temporalLayerNarrative?: TemporalLayerNarrative;
  fourActNarrative?: FourActNarrativeDossier;
  plainLanguageDigest?: PlainLanguageDigest;
  realLifeCalibration?: RealLifeCalibrationReport;
  plainTextBrief: string;
  provenance?: Array<{ lexiconId: string; ruleId: string; sourceTitle: string; rationale: string }>;
  provenanceCitations?: Array<{
    citationLabel: string;
    rationale: string;
    passage?: { citationLabel: string; bookTitle: string; originalText: string; plainReading: string };
  }>;
  confidenceCalibration?: {
    rawConfidence: number;
    calibratedConfidence: number;
    collinearPairs: Array<{ pair: string; sharedBasis: string; discount: number }>;
    note: string;
  };
}

export interface PlainJargonTranslation {
  key: "dayMaster" | "xiYong" | "annualCollision" | "ziweiOverlay";
  label: string;
  yourChartValue: string;
  plainMeaning: string;
  dailyTip: string;
}

export interface PlainLanguageDigest {
  oneLineWhoYouAre: string;
  thisYearFeeling: string;
  thisYearTurningPoint: string;
  thisYearBestMove: string;
  pacingCalibration: {
    isDamped: boolean;
    dampingFactor: number;
    modeLabel: string;
    headline: string;
    plainAdvice: string;
    tierNote: string;
  };
  jargonTranslations: PlainJargonTranslation[];
  peakTransitionYear?: {
    year: number;
    ganZhi: string;
    score: number;
    badge: string;
    plainSummary: string;
  };
}

export interface MonthlyFortuneItem {
  monthIndex: number; // 1..12 (Calendar Month 1..12)
  year: number;
  month: number;
  monthLabel: string; // e.g. "1 月"
  ganZhi: string;
  tenGod: string;
  zhiTenGod?: string;
  element: ElementName;
  score: number; // 0-100
  level: "大吉衝刺" | "順風上揚" | "平穩積累" | "謹慎守成";
  tag: string;
  tip: string;
  isClash: boolean;
  structureTag?: string;
  shenShaTags?: string[];
  natalTriggers?: string[];
  monthlyFlyingStar?: string;
  personalMonthNum?: number;
  domainScores?: MonthlyDomainScores;
  doActions?: string[];
  avoidActions?: string[];
  luckyElementTip?: string;
}

export interface PersonalTopicReading {
  key: "personality" | "career" | "wealth" | "love" | "health" | "social";
  title: string;
  subtitle: string;
  score: number;
  archetypeBadge: string;
  summary: string;
  pros?: string;
  cons?: string;
  verdict?: string;
  deepParagraphs: string[];
  actionTips: string[];
  practicalScenario?: string;
  redFlags?: string[];
  idealMatchOrTrack: string;
  citations: string[];
  deepDossier?: PersonalTopicDeepDossier;
}

export interface GoldenDecadeItem {
  ganZhi: string;
  ageRange: string;
  yearRange: string;
  rating: "黃金爆發運" | "穩步攀升運" | "打底蓄能運" | "歷練防禦運";
  score: number;
  focus: string;
  stageLabel?: string;
  themeTitle?: string;
  ganTenGod?: string;
  zhiTenGod?: string;
  firstFiveYears?: string;
  lastFiveYears?: string;
  natalTrigger?: string;
  ziweiDecadal?: string;
  peakYears?: string[];
  caution?: string;
}

export interface PersonalDeepProfile {
  personaTagline: string;
  mbtiStyleMapping: string;
  coreKeywords: string[];
  topics: PersonalTopicReading[];
  monthlyForecast: MonthlyFortuneItem[];
  goldenDecades: GoldenDecadeItem[];
  bestMonthsSummary: string;
  cautionMonthsSummary: string;
  practicalTopDo?: string[];
  practicalTopDont?: string[];
}

export interface UnifiedAnalysisResponse {
  meta: {
    generatedAt: string;
    targetYear: number;
    engineVersion: string;
    calendarConvertedFrom?: string;
    unknownTimeNotice?: string;
    integratedSkills: string[];
  };
  masterSynthesis: MasterSynthesisReport;
  personalProfile: PersonalDeepProfile;
  natalTarot: NatalTarotSummary;
  bazi: BaziResult;
  ziwei: ZiWeiResult;
  natalChart: NatalChartResult;
  humanDesign: HumanDesignResult;
  nameology: NameologyResult;
  dailyFortune: DailyXiaoLiuRen;
  western: WesternAstroSnapshot;
  qimen: QimenSnapshot;
  fengShui?: FengShuiProfile;
  numerology?: NumerologyProfile;
  annualProfection?: HellenisticProfection;
  vedicNakshatra?: VedicNakshatraInfo;
  birthRune?: BirthRuneProfile;
  crossVerification: {
    overallResonanceScore: number;
    strongSignalsCount: number;
    divergentSignalsCount: number;
    eastAvgScore?: number;
    westAvgScore?: number;
    eastWestSyncScore?: number;
    eastWestDimSyncScore?: number;
    algorithmVersion?: string;
    precisionIndex?: number;
    precisionNote?: string;
    systemSummaries?: CrossSystemSummary[];
    smartArbitration?: SmartArbitrationSummary;
    consistencyAudit?: ConsistencyAuditSummary;
    executiveSummary: string;
    userLifeSynthesis?: {
      coreEdge: string;
      wealthAndCareerPlaybook: string;
      loveAndSocialGuide: string;
      annualRhythmAndWellness: string;
      quickCheckpoints: string[];
    };
    eastWestEpistemology?: EastWestEpistemologyTopic[];
    dimensions: CrossVerificationItem[];
    provenance?: Array<{ lexiconId: string; ruleId: string; sourceTitle: string; rationale: string }>;
    provenanceCitations?: Array<{
      citationLabel: string;
      rationale: string;
      passage?: { citationLabel: string; bookTitle: string; originalText: string; plainReading: string };
    }>;
    confidenceCalibration?: {
      rawConfidence: number;
      calibratedConfidence: number;
      collinearPairs: Array<{ pair: string; sharedBasis: string; discount: number }>;
      note: string;
    };
  };
}

export type CompatibilityLensId = "all" | "romance" | "business";

export interface CompatibilityDimensionScore {
  id: "attraction" | "emotion" | "career" | "wealth" | "longevity";
  label: string;
  score: number;
  summary: string;
}

export interface CompatibilityLensProfile {
  id: CompatibilityLensId;
  label: string;
  score: number;
  grade: "天作共振" | "互補佳緣" | "磨合可期" | "需多體諒";
  roleTag: string;
  headline: string;
  narrative: string;
  classicalProse?: {
    canon?: string;
    citation?: string;
    bridge?: string;
    action?: string;
    fallbackText?: string;
  };
  roleSplit: {
    aRole: string;
    bRole: string;
    synergyFormula: string;
  };
  cards: {
    title: string;
    tone: "cinnabar" | "gold" | "jade" | "indigo";
    body: string;
  }[];
  actionRules: string[];
  highlights: string[];
  cautions: string[];
  summaryVerdict: string;
  priorityDimensionIds: CompatibilityDimensionScore["id"][];
  spotlightPalaces: string[];
  spotlightPlanets: string[];
}

export interface CompatibilityResult {
  score: number;
  grade: "天作共振" | "互補佳緣" | "磨合可期" | "需多體諒";
  personA: {
    dayMaster: string;
    element: ElementName;
    xiYong: ElementName[];
    topElement?: ElementName;
    dayBranch?: string;
    stemPersona?: string;
  };
  personB: {
    dayMaster: string;
    element: ElementName;
    xiYong: ElementName[];
    topElement?: ElementName;
    dayBranch?: string;
    stemPersona?: string;
  };
  highlights: string[];
  cautions: string[];
  elementComplementScore: number;
  pillarHarmonyScore: number;
  archetype?: {
    title: string;
    subtitle: string;
    relationTag: string;
    chemistryStory: string;
  };
  fiveDimensions?: CompatibilityDimensionScore[];
  deepPlaybook?: {
    romance: string;
    business: string;
    money: string;
    conflictReset: string;
    actionRules: string[];
  };
  lensProfiles?: Record<CompatibilityLensId, CompatibilityLensProfile>;
  eastWestSynthesis?: {
    alignmentLevel: "高度同頻" | "互補交錯" | "張力修煉";
    eastScore: number;
    westScore: number;
    eastVerdict: string;
    westVerdict: string;
    convergence: string;
    contradictionGrowth: string;
  };
  baziDetails?: {
    dayGanRelation: string;
    dayZhiRelation: string;
    dayZhiDetail?: string;
    aFeedsB: "補喜用" | "偏忌神" | "中性平穩";
    bFeedsA: "補喜用" | "偏忌神" | "中性平穩";
  };
  ziweiMutualSiHua?: {
    aMingStars: string;
    bMingStars: string;
    aToB: string[];
    bToA: string[];
    aToBEntries?: ZiWeiFlyingSiHuaEntry[];
    bToAEntries?: ZiWeiFlyingSiHuaEntry[];
    score: number;
  };
  westernSynastry?: {
    aSunMoon: string;
    bSunMoon: string;
    aspects: {
      planetA: string;
      planetB: string;
      planetAKey?: string;
      planetBKey?: string;
      type: string;
      orb: number;
      nature: "和諧" | "張力" | "融合";
      domain?: "romance" | "business" | "both";
      meaning: string;
    }[];
    score: number;
    summary: string;
  };
  timePrecision?: {
    aUnknownTime: boolean;
    bUnknownTime: boolean;
    note?: string;
  };
  sharedAnnualForecast?: {
    baseYear: number;
    years: {
      year: number;
      ganZhi: string;
      yearElement: ElementName;
      aScore: number;
      bScore: number;
      synchronyScore: number;
      phase: "雙雙順風期" | "一攻一守互補期" | "共同承壓磨合期" | "平穩深耕期";
      aTag: string;
      bTag: string;
      milestoneGuidance: string;
    }[];
    bestWindowYear: number;
    summary: string;
  };
  compositeProfile?: {
    compositeSunSign: string;
    compositeMoonSign: string;
    compositeVenusSign: string;
    compositeSunTheme: string;
    compositeMoonTheme: string;
    compositeVenusTheme: string;
    jointElements: Record<ElementName, number>;
    sharedLuckyElement: ElementName;
    sharedLuckyReason: string;
    sharedLuckyPalette: string;
    sharedLuckyDirection: string;
    sharedLuckyActivity: string;
  };
  overallAdvice?: string;
}

export interface RealLifeAnnualDomainItem {
  key: "marriageHome" | "familyElders" | "wealthDebtRisk" | "healthMoodStress" | "careerMobility";
  label: string;
  score: number;
  level: "高度有感" | "中度牽動" | "平穩觀察";
  phenomenon: string;
  trigger: string;
  action: string;
}

export interface RealLifeEarlyOriginProfile {
  earlyDaYunSummary: string;
  learningTag:
    | "早熟務實・易受環境牽動"
    | "聰敏實作型（不喜死背）"
    | "體系深耕型（利證照與進修）"
    | "均衡實務型";
  learningPlainSummary: string;
  originSupportLevel: "穩定托底型" | "早年自力型" | "普通磨練型";
  originPlainSummary: string;
  familyStarNote: string;
}

export interface RealLifeElementStressAlert {
  stressLevel: "高" | "中" | "低";
  dominantElement: string;
  weakestElement: string;
  triggerSummary: string;
  wellnessPlainAdvice: string;
  boundaryNote: string;
}

export interface RealLifeMarriageQuadrantProfile {
  quadrant: "務實互助型" | "獨立晚婚型" | "現實磨合型" | "高張力分合防線";
  tensionScore: number;
  realitySummary: string;
  keyPitfall: string;
  bestAction: string;
  basisTags: string[];
}

export interface RealLifeBaselineProfile {
  originTier: "優渥資源" | "小康平穩" | "自力辛苦";
  wealthTier: "高資產／創業潛力" | "穩健小康／受薪累積" | "現金流波動／防負債";
  temperamentAxis: "外向果斷／強主見" | "溫和守成／謹慎務實" | "敏感細膩／內斂承壓" | "靈活交際／創意跳躍";
  careerArchetype: "體制管理／專業法政" | "商業營運／銷售創業" | "技術研發／文教研究" | "自由彈性／服務溝通";
  educationTierRank: 0 | 1 | 2 | 3;
  topHealthElements: Array<{ element: string; organAxis: string; polarity: "過旺" | "偏枯"; percentage: number }>;
  /** Continuous 0-100 deterministic East-West multi-system evidence scores for Zero-LLM ranking & AI calibration. */
  lifeEvidenceScores?: {
    originSupport: number;
    educationAptitude: number;
    wealthCapacity: number;
    debtRisk: number;
    authorityCareer: number;
    entrepreneurship: number;
    marriageStability: number;
    marriageDelayOrSingle: number;
    divorceRisk: number;
    extroversionAssertiveness: number;
    introversionCaution: number;
  };
}

export interface RealLifeCalibrationReport {
  targetYear: number;
  annualGanZhi: string;
  isCalmBaselineYear: boolean;
  antiDramaNote: string;
  topTriggeredDomains: RealLifeAnnualDomainItem[];
  allDomains: RealLifeAnnualDomainItem[];
  earlyOrigin: RealLifeEarlyOriginProfile;
  elementStress: RealLifeElementStressAlert;
  marriageReality: RealLifeMarriageQuadrantProfile;
  lifeBaselineProfile?: RealLifeBaselineProfile;
}
