// Western & Vedic metaphysics types: Natal Astro, Qizheng/ACG, Human Design, Hellenistic, Vedic & Numerology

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

export interface HouseSystemMeta {
  primary: "Whole Sign";
  polarGuardTriggered: boolean;
  latitude: number;
  porphyryCusps?: number[];
  fallbackNote?: string;
}

export interface AntisciaPair {
  planetA: string;
  planetB: string;
  type: "映點（Antiscia）" | "反映點（Contra-Antiscia）";
  antiscionDeg: number;
  orb: number;
  note: string;
}

export interface NatalChartResult {
  sunSign: string;
  moonSign: string;
  ascendantSign: string;
  ascendantDegree: number;
  midheavenSign: string;
  midheavenDegree: number;
  sunAltitudeDeg?: number;
  houseSystemMeta?: HouseSystemMeta;
  antiscia?: AntisciaPair[];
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
  splitBridge?: {
    isSplit: boolean;
    componentCount: number;
    splitType: "無定義反映者" | "單一定義無斷層" | "單閘門直連橋接" | "遠距多閘門橋接";
    bridgeGates: {
      missingGate: number;
      hangingGate: number;
      channelId: string;
      channelName: string;
      ichingName: string;
      theme: string;
      gift?: string;
      shadow?: string;
    }[];
    plainGuide: string;
  };
  circuitrySummary?: {
    dominant: "個體迴路" | "家族迴路" | "集體迴路" | "整合迴路" | "無固定通道（反映者）";
    counts: {
      individual: number;
      tribal: number;
      collective: number;
      integration: number;
    };
    plainGuide: string;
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
    antarGuidance?: {
      title: string;
      guidance: string;
      citation: string;
    };
  };
}
