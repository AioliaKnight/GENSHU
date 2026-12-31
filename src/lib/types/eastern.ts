// Eastern metaphysics types: BaZi, ZiWei, LiuYao, Meihua, Qimen, FengShui, Nameology & Almanac

import type { ClassicalCitation, ElementName, TrueSolarTimeResult } from "./core";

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
    radicalEtymology?: {
      radical: string;
      citationShuowen: string;
      citationKangxi: string;
      shuowenGloss: string;
      kangxiGloss: string;
      namingHint: string;
    };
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
  lifeStageCanon?: {
    stage: string;
    order: number;
    energyTier: "旺相" | "生發" | "平穩" | "內斂";
    classicalVerse: string;
    citation: string;
    dayBranchInsight: string;
    luckCycleInsight: string;
    actionTip: string;
  };
  kongWang: string;
  pillarShenSha?: string[];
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
  dayXunKong?: [string, string];
  mangPaiWork?: {
    primaryType: string;
    mechanism: string;
    chuanAlerts: string[];
  };
  daoistProfile?: DaoistBaziProfile;
  tenGodDistribution?: TenGodClusterItem[];
  startLuckInfo?: StartLuckInfo;
  historicalDst?: {
    isDstActive: boolean;
    region: "台灣歷史夏令時" | "中國大陸歷史夏令時" | "無夏令時";
    periodLabel: string;
    offsetMinutes: number;
    advisory: string;
  };
  secondLevelOnset?: {
    direction: "順行" | "逆行";
    anchorJieQiName: string;
    anchorJieQiSolar: string;
    secondsToJieQi: number;
    years: number;
    months: number;
    days: number;
    hours: number;
    exactLabel: string;
    onsetSolarDate: string;
  };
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
    patternState?: {
      kind: "正格" | "假從" | "真從" | "專旺";
      zhuanWangName?: "曲直" | "炎上" | "稼穡" | "從革" | "潤下";
      rootScore: number;
      clashDecay: number;
      note: string;
      lifeInterpretation?: string;
      classicalCitation?: {
        citationLabel: string;
        bookTitle: string;
        originalText: string;
        plainReading: string;
      };
    };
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
  siheAudit?: import("../engines/baziSiheEngine").BaziSiheAudit;
  classicalCanon?: {
    qiongtongGrade: string;
    qiongtongVerdict: string;
    presentStems: string[];
    missingStems: string[];
    ditiansuiQuote: string;
    sanmingHourTitle?: string;
    sanmingHourVerse?: string;
  };
  /** BaziQA v2.3.0 alternatives.day_kept_at_23h: Sect 2 (當日日柱) reference for 23:00–23:59 births */
  lateZiAlternative?: {
    dayGanZhi: string;
    timeGanZhi: string;
    dayMasterGan: string;
    dayMasterElement: ElementName;
    note: string;
  };
  /** BaziQA boundary-hour & reverse-hour calibration: prev (-2h) vs current vs next (+2h) shichen */
  adjacentHourAudit?: {
    isBoundarySensitive: boolean;
    minutesToBoundary: number;
    boundaryNote: string;
    prev: {
      label: string;
      shichen: string;
      dayGanZhi: string;
      hourGanZhi: string;
      hourTenGod: string;
      dayChanged: boolean;
    };
    current: {
      label: string;
      shichen: string;
      dayGanZhi: string;
      hourGanZhi: string;
      hourTenGod: string;
    };
    next: {
      label: string;
      shichen: string;
      dayGanZhi: string;
      hourGanZhi: string;
      hourTenGod: string;
      dayChanged: boolean;
    };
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
  changsheng12?: string;
  boshi12?: string;
  jiangqian12?: string;
  suiqian12?: string;
  smallLimitAges?: number[];
  decadalRange: [number, number];
  sanFangIndices: number[]; // [本宮, 對宮, 三合1, 三合2]
}

export type ZiWeiPlateType = "heaven" | "earth" | "human";

export interface ZiWeiPlateSnapshot {
  plateType: ZiWeiPlateType;
  label: string;
  fiveElementsClass: string;
  mingPalaceBranch: string;
  shenPalaceName: string;
  palaces: ZiWeiPalaceView[];
  emptyPalaces: { palace: string; borrowedFrom: string; stars: string[] }[];
  siHuaSummary: { mutagen: "祿" | "權" | "科" | "忌"; star: string; palace: string }[];
  huaJiAlerts: { level: "高壓" | "留意"; description: string; basis: string }[];
  flyingSiHua?: ZiWeiResult["flyingSiHua"];
  targetYearInfo: {
    year: number;
    yearlyPalace: string;
    yearlyStem: string;
    yearlyMutagens: string[];
    decadalPalace: string;
    pressureScore: number;
  };
  patternBadges: string[];
  doushuGujiCitations?: {
    ruleId: string;
    sourceBook: string;
    title: string;
    originalVerse: string;
    precedenceTier: string;
    mitigationCondition: string;
    plainReading: string;
    modernAction: string;
  }[];
}

export interface ZiWeiResult {
  solarDate: string;
  lunarDate: string;
  chineseDate: string;
  /** 精確農曆元資料（供虛歲、小限、流年斗君與閏月前後十五分割使用） */
  lunarMeta?: {
    lunarYear: number;
    lunarMonth: number;
    lunarDay: number;
    isLeap: boolean;
    /** 依 fixLeap: true 折算後的有效安星／斗君農曆月（閏月十六日起進次月） */
    effectiveLunarMonth: number;
    /** 0=子 .. 11=亥（晚子時 12 歸一為 0） */
    shichenBranchIndex: number;
  };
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
  /** 《斗數準繩 × 斗數發微論 × 骨髓賦補遺》動態匹配條文（v12.137） */
  doushuGujiCitations?: {
    ruleId: string;
    sourceBook: string;
    title: string;
    originalVerse: string;
    precedenceTier: string;
    mitigationCondition: string;
    plainReading: string;
    modernAction: string;
  }[];
  /** 中州派「天盤・地盤・人盤」三盤校盤套件（v12.138） */
  zhongzhouPlates?: {
    recommendedPlate: ZiWeiPlateType;
    recommendationReason: string;
    yuanEraNote: string;
    earth: ZiWeiPlateSnapshot;
    human: ZiWeiPlateSnapshot;
  };
  siHuaSchool?: "zhongzhou" | "quanshu";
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
  sanHeJu?: Array<{
    kind: "動爻三合" | "日月三合";
    branches: [string, string, string];
    element: ElementName;
    label: string;
  }>;
  fourSpirits?: {
    yongShen: string;
    yuanShen: string;
    jiShen: string;
    chouShen: string;
    chain: string[];
  };
  fuShenEmergence?: Array<{
    relative: string;
    hiddenBranch: string;
    flyingBranch: string;
    flyingRelation: "飛生伏" | "飛克伏" | "伏生飛" | "伏克飛" | "比和";
    canEmerge: boolean;
    condition: string;
  }>;
  plainStructureNotes?: string[];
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

export interface QimenSnapshot {
  dunType: "陽遁" | "陰遁";
  juNumber: number;
  zhiFuStar: string;
  zhiShiDoor: string;
  auspiciousDirection: string;
  strategyNote: string;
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
    | "個人吉方・流年平星"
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

export interface ZiWeiFlyingSiHuaEntry {
  siHua: "化祿" | "化權" | "化科" | "化忌";
  star: string;
  palace: string;
  reading: string;
  romanceTip?: string;
  businessTip?: string;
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
