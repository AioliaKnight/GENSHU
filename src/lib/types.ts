export type Gender = "male" | "female";
export type ElementName = "木" | "火" | "土" | "金" | "水";

export interface BirthInput {
  name?: string;
  formerName?: string;
  calendarType?: "solar" | "lunar";
  isLeapMonth?: boolean;
  unknownTime?: boolean;
  date: string; // YYYY-MM-DD (solar or lunar depending on calendarType)
  time: string; // HH:mm
  gender: Gender;
  city?: string;
  longitude?: number; // East positive, default 120
  latitude?: number; // North positive, default 25.03
  timezoneOffset?: number; // Hours, default 8
  targetYear?: number;
}

export interface NameGridDetail {
  label: "天格" | "人格" | "地格" | "外格" | "總格";
  domain: string;
  num: number;
  element: ElementName;
  luck: string;
  baziFit: "喜用加分" | "中性平穩" | "偏忌宜調";
  commentary: string;
}

export interface NameologyFacet {
  facet: "事業名望" | "財富聚氣" | "人際感情" | "補運命名";
  score: number;
  verdict: string;
  tip: string;
}

export interface NameologyScorePillar {
  key: "wuge81" | "sanCai" | "baziXiYong" | "zodiac";
  label: string;
  score: number;
  maxScore: number;
  detail: string;
}

export interface NameologyZodiacAudit {
  zodiac: string;
  branch: string;
  tip: string;
  matchedGoodChars: string[];
  matchedBadChars: string[];
  fitScore: number; // 0..15
  grade: "生肖大合" | "生肖偏吉" | "生肖中和" | "生肖須調";
  summary: string;
}

export type NameScriptMode = "auto" | "traditional" | "simplified";

export interface NameAmbiguousChar {
  inputChar: string;
  chosenTrad: string;
  alternatives: {
    char: string;
    strokes: number;
    element: ElementName;
    note: string;
  }[];
}

export interface NameologyResult {
  analyzedName: string;
  normalizedTraditionalName?: string;
  detectedScript?: "traditional" | "simplified" | "mixed";
  scriptModeUsed?: NameScriptMode;
  ambiguousChars?: NameAmbiguousChar[];
  elementDistribution?: Record<ElementName, number>;
  wuxingMethodNote?: string;
  formerName?: string;
  isCompoundSurname?: boolean;
  charBreakdown: {
    char: string;
    tradChar?: string;
    convertedFromSimplified?: boolean;
    strokes: number;
    element: ElementName;
    strokeElement?: ElementName;
    elementBasis?: string;
    note: string;
  }[];
  fiveGrids: {
    tianGe: { num: number; element: ElementName; luck: string };
    renGe: { num: number; element: ElementName; luck: string };
    diGe: { num: number; element: ElementName; luck: string };
    waiGe: { num: number; element: ElementName; luck: string };
    zongGe: { num: number; element: ElementName; luck: string };
  };
  fiveGridsDetailed?: NameGridDetail[];
  sanCai: string;
  sanCaiFlow?: {
    relation: string;
    grade: "上吉連生" | "吉順相助" | "平穩中和" | "磨練相克";
    classicalLuck?: "大吉" | "中吉" | "吉" | "平" | "凶";
    explanation: string;
  };
  scoreBreakdown?: NameologyScorePillar[];
  zodiacAudit?: NameologyZodiacAudit;
  zodiacHint?: string;
  facets?: NameologyFacet[];
  recommendedRadicals?: { element: ElementName; radicals: string; sampleChars: string[] }[];
  baziMatchScore: number; // 0-100
  baziMatchSummary: string;
  namingAdvice: string;
}

export interface DailyXiaoLiuRen {
  dateText: string;
  lunarDateText: string;
  palace: "大安" | "留連" | "速喜" | "赤口" | "小吉" | "空亡";
  luckLevel: "大吉" | "中吉" | "平" | "宜慎";
  score: number;
  meaning: string;
  dailyActionTip: string;
}

export interface TrueSolarTimeResult {
  civilTime: string;
  trueSolarTime: string;
  longitudeOffsetMin: number;
  equationOfTimeMin: number;
  totalOffsetMin: number;
  shichenIndex: number; // 0..12 for iztro / 0..11 for traditional
  shichenName: string;
  solarDate: { year: number; month: number; day: number; hour: number; minute: number };
  dstApplied?: {
    active: boolean;
    offsetMin: number;
    region: string;
    note: string;
  };
  boundaryGuard?: {
    nearShichenBoundary: boolean;
    nearMidnight: boolean;
    minutesToEdge: number;
    adjacentShichen?: string;
    warning?: string;
  };
}

export interface PillarDetail {
  label: "年柱" | "月柱" | "日柱" | "時柱";
  gan: string;
  zhi: string;
  ganZhi: string;
  ganElement: ElementName;
  zhiElement: ElementName;
  tenGod: string;
  hiddenStems: { gan: string; element: ElementName; tenGod: string; weightPct?: number; layer?: "本氣" | "中氣" | "餘氣" }[];
  naYin: string;
  lifeStage: string;
  selfLifeStage?: string;
  kongWang: string;
  pillarShenSha?: string[];
}

export interface ClassicalCitation {
  book: string;
  topic: string;
  excerpt: string;
  interpretation: string;
  plainTranslation?: string;
  basis: string;
}

export interface DaYunItem {
  index: number;
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
  ganZhi: string;
  ganTenGod: string;
  element: ElementName;
  favorability: "喜用" | "中性" | "忌神";
  summary: string;
}

export interface FortuneKLinePoint {
  year: number;
  age: number;
  ganZhi: string;
  daYun: string;
  open: number;
  high: number;
  low: number;
  close: number;
  trend: "bull" | "bear" | "flat";
  highlight: string;
  tags: string[];
}

export interface BaziFacetItem {
  key: "personality" | "career" | "wealth" | "relationship" | "health" | "luckRhythm";
  title: string;
  score: number;
  badge: string;
  analysis: string;
  pros?: string;
  cons?: string;
  verdict?: string;
  advice: string;
  basis: string;
}

export interface ThreeYuanPillar {
  label: "胎元" | "胎息" | "命宮" | "身宮";
  ganZhi: string;
  naYin: string;
  role: string;
}

export interface DaoistBaziProfile {
  taoCalendarYear: string;
  taoFullDate: string;
  natalXiu: {
    name: string;
    fourSymbol: string;
    luck: string;
    song: string;
  };
  pengZuTaboo: string;
  natalZhiXing: string;
  natalDirections: { xi: string; cai: string; fu: string };
  taiSui: {
    birthYearGanZhi: string;
    benMingGeneral: string;
    targetYear: number;
    targetYearGanZhi: string;
    zhiNianGeneral: string;
    fanTaiSuiTypes: string[];
    status: "平順安泰" | "微動留意" | "犯太歲宜慎";
    guidance: string;
  };
  beiDouStar: {
    starName: string;
    canonicalTitle: string;
    palaceName: string;
    archetype: string;
    cultivationTip: string;
  };
  boneWeight: {
    weightTenths: number;
    weightDecimal?: string;
    label: string;
    genderMode?: "乾造（男命版）" | "坤造（女命版）";
    percentile?: number;
    leapMonthNote?: string;
    components?: {
      pillar: "年骨重" | "月骨重" | "日骨重" | "時骨重";
      sourceLabel: string;
      weightTenths: number;
      weightText: string;
    }[];
    breakdown: string;
    tier: "上上大貴" | "中上厚福" | "先苦後甘" | "白手自立";
    poem: string;
    modernNote: string;
    altGenderPoem?: string;
    altGenderNote?: string;
  };
  jiuYun: {
    epochName: string;
    span: string;
    trigram: string;
    element: ElementName;
    fitLevel: "順勢紅利" | "借勢調候" | "沉穩築底";
    summary: string;
    actionTip: string;
  };
}

export interface TenGodClusterItem {
  key: "biJie" | "shiShang" | "caiXing" | "guanSha" | "yinXing";
  label: string;
  shortName: string;
  members: string[];
  pct: number;
  count: number;
  status: "旺相主導" | "中和適度" | "偏弱待補";
  trait: string;
  careerCue: string;
}

export interface MonthlyDomainScores {
  career: number;
  wealth: number;
  love: number;
  health: number;
}

export interface MonthlyTransitItem {
  monthNum: number; // 1..12 (正月..臘月)
  monthName: string; // 正月..臘月
  solarApprox: string; // 2月..次年1月
  ganZhi: string;
  ganTenGod: string;
  zhiTenGod?: string;
  element: ElementName;
  favorability: "旺運" | "平穩" | "宜守";
  score: number;
  structureTag?: string;
  shenShaTags?: string[];
  natalTriggers?: string[];
  monthlyFlyingStar?: string;
  personalMonthNum?: number;
  domainScores?: MonthlyDomainScores;
  doActions?: string[];
  avoidActions?: string[];
  luckyElementTip?: string;
  tip: string;
}

export interface AnnualTransitProfile {
  year: number;
  ganZhi: string;
  naYin: string;
  ganTenGod: string;
  zhiTenGod: string;
  favorability: "喜用順風" | "半喜半忌" | "忌神考驗";
  score: number;
  activeDaYunGanZhi?: string;
  daYunResonance: string;
  natalInteractions: string[];
  summary: string;
  opportunities: string;
  risks: string;
  monthlyRhythm: MonthlyTransitItem[];
}

export interface StartLuckInfo {
  direction: string; // 陽男順排 / 陰男逆排 / 陽女逆排 / 陰女順排
  startAgeText: string;
  startSolarDate: string;
  paipanRule: string;
}

export interface MonthCommanderInfo {
  monthBranch: string;
  jieName: string;
  daysAfterJie: number;
  commanderStem: string;
  commanderElement: ElementName;
  commanderRole: "餘氣" | "中氣" | "本氣";
  commanderTenGod: string;
  scheduleSummary: string;
  note: string;
}

export interface PatternAuditInfo {
  patternName: string;
  grade: "清純成格" | "成格帶救" | "混雜待清" | "偏枯須調";
  xiangShen: string;
  classicalQuote: string;
  verdict: string;
  actionGuide: string;
}

export interface ClassicalComboInfo {
  name: string;
  polarity: "上吉格局" | "雙面張力" | "須救應提醒";
  classicalVerse: string;
  modernInsight: string;
  remedy: string;
}

export interface SpousePalaceInsight {
  branch: string;
  archetype: string;
  appearanceVibe: string;
  temperament: string;
  harmonyKey: string;
  windows: {
    year: number;
    ganZhi: string;
    strength: "強良緣窗口" | "互動升溫年";
    reasons: string[];
  }[];
}

export interface WealthMonetizationInsight {
  primaryTenGod: string;
  modeTitle: string;
  coreLeverage: string;
  pitfall: string;
  strengthNote: string;
}

export interface BaziResult {
  solarText: string;
  lunarText: string;
  zodiac: string;
  jieQiContext: string;
  trueSolar: TrueSolarTimeResult;
  pillars: PillarDetail[];
  threePillarsExtra?: ThreeYuanPillar[];
  mangPaiWork?: {
    primaryType: string;
    mechanism: string;
    chuanAlerts: string[];
  };
  daoistProfile?: DaoistBaziProfile;
  tenGodDistribution?: TenGodClusterItem[];
  startLuckInfo?: StartLuckInfo;
  annualTransit?: AnnualTransitProfile;
  monthCommander?: MonthCommanderInfo;
  patternAudit?: PatternAuditInfo;
  classicalCombos?: ClassicalComboInfo[];
  dayNaYinDetail?: { name: string; element: ElementName; imagery: string; trait: string };
  spousePalaceInsight?: SpousePalaceInsight;
  wealthMonetization?: WealthMonetizationInsight;
  dayMaster: {
    gan: string;
    element: ElementName;
    polarity: "陽" | "陰";
    strengthScore: number; // 0-100
    strengthLabel: "身極旺" | "身旺" | "中和偏旺" | "中和" | "中和偏弱" | "身弱" | "從格傾向";
    deLing: boolean;
    deDiCount: number;
    deShiCount: number;
    patternName: string;
    xiYong: ElementName[];
    jiShen: ElementName[];
    tiaoHou: string;
  };
  elements: Record<ElementName, { count: number; weight: number; pct: number }>;
  hourPillarExcluded?: boolean;
  branchInteractions?: string[];
  dayPillarHighlight?: { archetype: string; specialTags: string[]; classicalNote: string };
  facetCommentaries?: BaziFacetItem[];
  shenSha: { name: string; pillar: string; meaning: string }[];
  citations: ClassicalCitation[];
  daYun: DaYunItem[];
  fortuneKLine: FortuneKLinePoint[];
  siheAudit?: import("./engines/baziSiheEngine").BaziSiheAudit;
  classicalCanon?: {
    qiongtongGrade: string;
    qiongtongVerdict: string;
    presentStems: string[];
    missingStems: string[];
    ditiansuiQuote: string;
    sanmingHourTitle?: string;
    sanmingHourVerse?: string;
  };
}

export interface ZiWeiPalaceView {
  index: number;
  name: string;
  heavenlyStem: string;
  earthlyBranch: string;
  isBodyPalace: boolean;
  isOriginalPalace: boolean;
  isEmptyPalace: boolean;
  borrowedFrom?: string;
  majorStars: { name: string; brightness?: string; mutagen?: string; borrowed?: boolean }[];
  minorStars: { name: string; brightness?: string; mutagen?: string }[];
  adjectiveStars: string[];
  decadalRange: [number, number];
  sanFangIndices: number[]; // [本宮, 對宮, 三合1, 三合2]
}

export interface ZiWeiResult {
  solarDate: string;
  lunarDate: string;
  chineseDate: string;
  fiveElementsClass: string;
  soulMaster: string;
  bodyMaster: string;
  mingPalaceBranch: string;
  shenPalaceName: string;
  palaces: ZiWeiPalaceView[];
  emptyPalaces: { palace: string; borrowedFrom: string; stars: string[] }[];
  siHuaSummary: { mutagen: "祿" | "權" | "科" | "忌"; star: string; palace: string }[];
  huaJiAlerts: { level: "高壓" | "留意"; description: string; basis: string }[];
  flyingSiHua?: {
    mingPalace?: {
      sourceLabel: string;
      stem: string;
      formula: string;
      traces: {
        sihua: "化祿" | "化權" | "化科" | "化忌";
        star: string;
        targetPalace: string;
        targetPalaceShort: string;
        isSelfTransform: boolean;
        clashPalace?: string;
        classicalCue: string;
        plainMeaning: string;
        actionTip: string;
      }[];
      summary: string;
    } | null;
    yearly?: {
      sourceLabel: string;
      stem: string;
      formula: string;
      traces: {
        sihua: "化祿" | "化權" | "化科" | "化忌";
        star: string;
        targetPalace: string;
        targetPalaceShort: string;
        isSelfTransform: boolean;
        clashPalace?: string;
        classicalCue: string;
        plainMeaning: string;
        actionTip: string;
      }[];
      summary: string;
    } | null;
  };
  targetYearInfo: {
    year: number;
    yearlyPalace: string;
    yearlyStem: string;
    yearlyMutagens: string[];
    decadalPalace: string;
    pressureScore: number;
  };
  patternBadges: string[];
}

export interface LiuYaoLine {
  position: number; // 1 (初爻) to 6 (上爻)
  positionName: string;
  coinSum: 6 | 7 | 8 | 9;
  yinYang: "陽" | "陰";
  isMoving: boolean;
  changedYinYang: "陽" | "陰";
  sixGod: string;
  sixRelative: string;
  branch: string;
  stem: string;
  element: ElementName;
  changedBranch: string;
  changedRelative: string;
  changedElement: ElementName;
  isShi: boolean;
  isYing: boolean;
  isKongWang: boolean;
  moveEffect: string;
}

export interface LiuYaoResult {
  question: string;
  method: "coins" | "numbers" | "time";
  castTime: string;
  dayGanZhi: string;
  monthBranch: string;
  xunKong: [string, string];
  baseHexagram: {
    name: string;
    palace: string;
    palaceElement: ElementName;
    generation: string;
    upperTrigram: string;
    lowerTrigram: string;
    binary: string; // bottom-to-top 6 bits
  };
  changedHexagram: {
    name: string;
    palace: string;
    palaceElement: ElementName;
    upperTrigram: string;
    lowerTrigram: string;
    binary: string;
  };
  lines: LiuYaoLine[];
  movingPositions: number[];
  verdict: {
    tendency: "偏吉" | "中平偏謹慎" | "阻礙較多" | "動中求變";
    summary: string;
    actionAdvice: string;
    traceBasis: string[];
  };
}

export interface NatalPlanetPosition {
  key: string;
  name: string;
  symbol: string;
  longitude: number; // 0..360
  sign: string;
  signSymbol: string;
  signElement: "火" | "土" | "風" | "水";
  degreeInSign: number;
  house: number; // 1..12
  plainMeaning: string;
}

export interface NatalAspect {
  planetA: string;
  planetB: string;
  type: "合相" | "六分相" | "四分刑" | "三分拱" | "二分沖";
  angle: number;
  orb: number;
  nature: "和諧" | "張力" | "融合";
  note: string;
}

export interface NatalLiveTransitHit {
  transitPlanet: string;
  transitSign: string;
  transitDegree: number;
  natalPlanet: string;
  aspectType: NatalAspect["type"];
  nature: NatalAspect["nature"];
  orb: number;
  headline: string;
  advice: string;
}

export interface LiveRetrogradePlanet {
  key: string;
  symbol: string;
  name: string;
  sign: string;
  degree: number;
  longitude: number;
  natalHouse: number;
  isRetrograde: boolean;
  isStationary: boolean;
  degPerDay: number;
  statusLabel: "逆行中 ℞" | "停滯轉折" | "順行中";
  domainNote: string;
}

export interface MercuryRetrogradeStatus {
  phase: "retrograde" | "pre_shadow" | "post_shadow" | "direct";
  statusBadge: string;
  sign: string;
  degree: number;
  longitude: number;
  degPerDay: number;
  currentWindow?: {
    startDate: string;
    endDate: string;
    daysRemaining: number;
    progressPct: number;
  };
  nextWindow?: {
    startDate: string;
    endDate: string;
    daysUntilStart: number;
    sign: string;
  };
  lastEndDate?: string;
  daysSinceLastEnd?: number;
  personalImpact: {
    natalHouse: number;
    houseName: string;
    isNatalMercuryRetrograde: boolean;
    impactLevel: "高度有感" | "中度提醒" | "平穩順流";
    hitNatalPlanets: string[];
    headline: string;
    survivalTips: string[];
  };
}

export interface LiveRetrogradeRadar {
  computedDate: string;
  retrogradeCount: number;
  natalRetrogradePlanets: string[];
  mercury: MercuryRetrogradeStatus;
  planets: LiveRetrogradePlanet[];
}

export interface NatalLiveTransitSnapshot {
  computedDate: string;
  skyPositions: {
    key: string;
    label: string;
    sign: string;
    degree: number;
    house: number;
    longitude?: number;
  }[];
  activeAspects: NatalLiveTransitHit[];
  retrogradeRadar?: LiveRetrogradeRadar;
}

export interface NatalChartResult {
  sunSign: string;
  moonSign: string;
  ascendantSign: string;
  ascendantDegree: number;
  midheavenSign: string;
  midheavenDegree: number;
  planets: NatalPlanetPosition[];
  aspects: NatalAspect[];
  elementsBalance: Record<"火" | "土" | "風" | "水", number>;
  bigThreeSummary: string;
  dominantElementNote: string;
  liveTransits?: NatalLiveTransitSnapshot;
  qizhengSiyu?: QizhengSiyuResult;
  astrocartography?: AstrocartographyResult;
}

export interface QizhengBodyItem {
  name: string;
  category: "七政" | "四餘";
  longitude: number;
  sign: string;
  palace: string;
  mansion: string;
  mansionGroup: string;
}

export interface QizhengSiyuResult {
  mingGongSign: string;
  mingDuMansion: string;
  mingDuGroup: string;
  regime: "歲星拱照" | "火羅激盪" | "剛柔並濟" | "中和守成";
  patterns: string[];
  bodies: QizhengBodyItem[];
  plainSummary: string;
}

export interface AstrocartographyLine {
  planet: string;
  planetZh: string;
  theme: "事業舞台" | "貴人擴張" | "桃花美學" | "歸屬療癒" | "衝刺開拓" | "鍛鍊紮根";
  mcLongitude: number;
  icLongitude: number;
  summary: string;
}

export interface AstrocartographyCityMatch {
  city: string;
  region: string;
  planetZh: string;
  angle: "MC" | "IC" | "ASC" | "DSC";
  orbDeg: number;
  theme: AstrocartographyLine["theme"];
  score: number;
  advice: string;
}

export interface AstrocartographyResult {
  headline: string;
  lines: AstrocartographyLine[];
  topCities: AstrocartographyCityMatch[];
}

export interface YangzhaiGuaResult {
  role: string;
  roleGua: string;
  direction: string;
  directionGua: string;
  hexagramName: string;
  hexagramTag: string;
  status: "名位得正" | "生旺相助" | "平穩可用" | "錯位宜調";
  score: number;
  plainReading: string;
  practicalTips: string[];
}

export interface EvidenceNode {
  id: string;
  system: string;
  factor: string;
  ruleCode: string;
  basis: string;
  polarity: "support" | "caution" | "neutral";
}

export type HDCenterKey =
  | "head"
  | "ajna"
  | "throat"
  | "g"
  | "heart"
  | "spleen"
  | "solarPlexus"
  | "sacral"
  | "root";

export interface HDActivation {
  planet: string;
  symbol: string;
  gate: number;
  line: number;
  longitude: number;
}

export type HDCircuitName = "個體迴路" | "家族迴路" | "集體邏輯迴路" | "集體抽象迴路" | "整合迴路";

export interface HDChannelInfo {
  id: string; // e.g. "34-20"
  gates: [number, number];
  centers: [HDCenterKey, HDCenterKey];
  name: string;
  theme: string;
  circuit?: HDCircuitName;
  channelType?: "顯示型" | "生產型" | "投射型";
  keynote?: string;
}

export interface HDTransitActivation {
  planet: string;
  gate: number;
  line: number;
  longitude: number;
}

export interface HDLiveTransitResult {
  dateText: string;
  transitActivations: HDTransitActivation[];
  ephemeralChannels: Array<{
    channel: HDChannelInfo;
    natalGate: number;
    transitGate: number;
    transitPlanets: string[];
  }>;
  transitOnlyChannels: HDChannelInfo[];
  newlyDefinedCenters: HDCenterKey[];
  dailyTheme: string;
}

export type HDConnectionDynamic = "電磁吸引" | "妥協張力" | "主導引領" | "陪伴共鳴";

export interface HDConnectionChannelItem {
  channel: HDChannelInfo;
  dynamic: HDConnectionDynamic;
  ownerNote: string;
  plainAdvice: string;
}

export interface HDConnectionResult {
  compositeDefinedCenters: HDCenterKey[];
  compositeUndefinedCenters: HDCenterKey[];
  definitionFormula: string; // e.g. "8-1（一起玩樂）"
  formulaExplain: string;
  channels: HDConnectionChannelItem[];
  counts: Record<HDConnectionDynamic, number>;
  summaryVerdict: string;
}

export interface HumanDesignResult {
  type: "顯示者" | "生產者" | "顯示生產者" | "投射者" | "反映者";
  typeEn: string;
  strategy: string;
  signature: string;
  notSelf: string;
  authority: string;
  authorityExplain: string;
  profile: string; // e.g. "3/5"
  profileName: string;
  profileExplain: string;
  definition: "單一定義" | "二分人" | "三分人" | "四分人" | "無定義";
  incarnationCross: string;
  designDateUtc: string;
  definedCenters: HDCenterKey[];
  undefinedCenters: HDCenterKey[];
  channels: HDChannelInfo[];
  personality: HDActivation[];
  design: HDActivation[];
  typePlainGuide: string;
  variables?: {
    code: string; // e.g. "PRL DRR"
    digestion: { arrow: "L" | "R"; color: number; tone: number; name: string; plainGuide: string };
    environment: { arrow: "L" | "R"; color: number; tone: number; name: string; plainGuide: string };
    perspective: { arrow: "L" | "R"; color: number; tone: number; name: string; plainGuide: string };
    motivation: { arrow: "L" | "R"; color: number; tone: number; name: string; plainGuide: string };
    summary: string;
  };
}

export interface WesternAstroSnapshot {
  sunSign: string;
  sunElement: string;
  ascendantApprox: string;
  modality: string;
  keyTrait: string;
  transitNote: string;
}

export interface QimenSnapshot {
  dunType: "陽遁" | "陰遁";
  juNumber: number;
  zhiFuStar: string;
  zhiShiDoor: string;
  auspiciousDirection: string;
  strategyNote: string;
}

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
}

export interface RadarAxisItem {
  key: "foundation" | "wealth" | "career" | "relationship" | "resilience" | "timing";
  label: string;
  shortLabel: string;
  score: number; // 0-100
  tag: string;
  reason: string;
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
  plainTextBrief: string;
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
  practicalTakeaway: string;
}

export interface TarotPictorialInteractionReport {
  pairLinks: TarotPictorialPairLink[];
  sharedMotifBridges: { motif: string; cards: string[]; meaning: string }[];
  atmosphereArc: string;
  populationRhythm: string;
  storyboardNarrative: string;
  honestGood: string;
  honestBad: string;
  decisiveConclusion: string;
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
  metaThinking?: { biasBroken: string; sharpPrompt: string };
  visualSymbolism?: TarotVisualSymbolism;
  numerologyStage?: { stageNumber: number; stageTitle: string; lifecycleNote: string };
  pictorialMeta?: TarotPictorialCardMeta;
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
}

export interface FengShuiAnnualPalace {
  direction: "東南" | "正南" | "西南" | "正東" | "中宮" | "正西" | "東北" | "正北" | "西北";
  palaceName: string;
  starNumber: number;
  starName: string;
  starElement: ElementName;
  nature: "大吉旺星" | "吉星" | "中性偏留意" | "凶煞須化";
  theme: string;
  remedy: string;
  personalMatch:
    | "雙吉疊旺（年度首選）"
    | "個人吉方・流年須化煞"
    | "流年吉星・可借勢活用"
    | "雙重留意（宜靜守化煞）"
    | "中宮總樞";
  personalNote: string;
}

export interface FengShuiProfile {
  targetYear: number;
  kuaNumber: number;
  kuaName: string;
  kuaElement: ElementName;
  lifeGroup: "東四命" | "西四命";
  kuaTrait: string;
  centerStar: number;
  centerStarName: string;
  bestDirections: { direction: string; label: string; desc: string }[];
  annualHighlights: {
    topProsperityDir: string;
    topWealthDir: string;
    topStudyDir: string;
    avoidFiveYellowDir: string;
  };
  palaces: FengShuiAnnualPalace[];
}

export interface EnglishNameNumerologyProfile {
  rawName: string;
  normalizedLetters: string;
  expressionNumber: number;
  expressionTitle: string;
  expressionTrait: string;
  soulUrgeNumber: number;
  soulUrgeTitle: string;
  soulUrgeTrait: string;
  personalityNumber: number;
  personalityTitle: string;
  personalityTrait: string;
  summary: string;
}

export interface NumerologyProfile {
  lifePathNumber: number;
  lifePathTitle: string;
  lifePathTrait: string;
  lifePathAdvice: string;
  personalYearNumber: number;
  personalYearTheme: string;
  personalYearGuide: string;
  personalMonthNumber?: number;
  karmicDebtNumbers?: {
    number: 13 | 14 | 16 | 19;
    title: string;
    lesson: string;
  }[];
  pinnacles?: {
    stage: number;
    number: number;
    ageRange: string;
    theme: string;
    isCurrent: boolean;
  }[];
  challenges?: {
    stage: number;
    number: number;
    ageRange: string;
    lesson: string;
    isCurrent: boolean;
  }[];
  englishNameNumerology?: EnglishNameNumerologyProfile;
}

export interface HellenisticProfection {
  age: number;
  activatedHouse: number;
  profectedSign: string;
  timeLord: string;
  theme: string;
  plainGuide: string;
  lordPlanetKey?: string;
  lordNatalHouse?: number;
  lordNatalSign?: string;
  lordActivationAdvice?: string;
}

export interface VedicNakshatraInfo {
  index: number;
  nameZh: string;
  nameEn: string;
  pada: number;
  siderealMoonDeg: number;
  ruler: string;
  gift: string;
  panchang?: {
    tithiIndex: number;
    tithiNameZh: string;
    tithiSanskrit: string;
    paksha: string;
    tithiGroup: string;
    tithiRuler: string;
    tithiEssence: string;
    yogaIndex: number;
    yogaNameZh: string;
    yogaSanskrit: string;
    yogaQuality: "大吉" | "平穩" | "淬鍊";
    yogaEssence: string;
  };
  navamshaMoon?: {
    signZh: string;
    sanskrit: string;
    dharmaTheme: string;
    relationshipStyle: string;
  };
  sadeSati?: {
    phase: "rising" | "peak" | "setting" | "clear";
    labelZh: string;
    severity: "高壓淬鍊" | "轉折調整" | "順行無壓";
    summary: string;
    strategy: string;
  };
  vimshottari?: {
    mahadashaRuler: string;
    mahadashaPeriod: string;
    mahadashaTheme: string;
    antardashaRuler: string;
    antardashaPeriod: string;
    antardashaTheme: string;
    combinedAdvice: string;
  };
}

export interface MeihuaHexInfo {
  name: string;
  fullTitle: string;
  binary: string;
  upperTrigram: string;
  lowerTrigram: string;
  judgement: string;
  plainAdvice: string;
}

export interface MeihuaResult {
  question: string;
  methodLabel: string;
  castTime: string;
  movingLine: number;
  tiTrigram: string;
  yongTrigram: string;
  tiElement: ElementName;
  yongElement: ElementName;
  tiImage: string;
  yongImage: string;
  tiYongRelation:
    | "用生體（外境助我・大吉）"
    | "體用比和（同頻共振・吉）"
    | "體克用（我方主導・進取可成）"
    | "體生用（我方付出・慎防耗損）"
    | "用克體（外境施壓・宜守待時）";
  tendency: "大吉順遂" | "主動可成" | "耗神須控" | "阻力宜守";
  score: number;
  baseHex: MeihuaHexInfo;
  mutualHex: MeihuaHexInfo;
  changedHex: MeihuaHexInfo;
  plainVerdict: string;
  actionTip: string;
}

export type RuneAett = "弗雷亞之組" | "海姆達爾之組" | "提爾之組";

export type RuneSpreadId = "single" | "norns" | "cross" | "choice_two";

export interface RuneDefinition {
  index: number; // 1..24
  id: string;
  glyph: string;
  svgPaths: string[];
  /** Authentic sculpted cubic-Bezier filled glyph contour (viewBox 0 0 60 90, Erilaz SIL OFL 1.1) */
  svgOutlinePath?: string;
  nameEn: string;
  nameZh: string;
  oldNorseMeaning: string;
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

export interface ConsistencyAuditCheck {
  key: string;
  label: string;
  passed: boolean;
  detail: string;
}

export interface ConsistencyAuditSummary {
  passedCount: number;
  totalChecks: number;
  status: "零衝突通過" | "已自動校準";
  checks: ConsistencyAuditCheck[];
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
    dimensions: CrossVerificationItem[];
  };
}

export type CompatibilityLensId = "all" | "romance" | "business";

export interface CompatibilityDimensionScore {
  id: "attraction" | "emotion" | "career" | "wealth" | "longevity";
  label: string;
  score: number;
  summary: string;
}

export interface ZiWeiFlyingSiHuaEntry {
  siHua: "化祿" | "化權" | "化科" | "化忌";
  star: string;
  palace: string;
  reading: string;
  romanceTip?: string;
  businessTip?: string;
}

export interface CompatibilityLensProfile {
  id: CompatibilityLensId;
  label: string;
  score: number;
  grade: "天作共振" | "互補佳緣" | "磨合可期" | "需多體諒";
  roleTag: string;
  headline: string;
  narrative: string;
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
  overallAdvice?: string;
}

export interface AuspiciousDayItem {
  date: string;
  weekday: string;
  lunarDate: string;
  dayGanZhi: string;
  dayElement: ElementName;
  jianChu: string;
  yi: string[];
  ji: string[];
  personalScore: number; // weighted by user's XiYongShen
  personalTag: "上吉日" | "順遂日" | "平穩日" | "宜低調";
  bestHours: string[];
}

/** Primary application navigation tabs (shared across layout & SEO routes) */
export type TabKey =
  | "overview"
  | "personal"
  | "cross"
  | "living-chart"
  | "bazi"
  | "ziwei"
  | "iching"
  | "natal"
  | "humandesign"
  | "kabbalah"
  | "tarot"
  | "runes"
  | "liuyao"
  | "kline"
  | "timing"
  | "compat"
  | "tools"
  | "crystal"
  | "bindrune"
  | "naming";

/** Six-axis behavior & temperament vector (used across computational metaphysics & psych DBs) */
export type BehaviorAxisId = "O" | "C" | "E" | "A" | "S" | "R";
export type AxisVector = Record<BehaviorAxisId, number>;
