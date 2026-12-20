import { evaluateBaziSihe } from "./baziSiheEngine";
import { auditQiongtongAndDitiansui } from "../data/baziQiongtongDitiansuiDB";
import { lookupSanmingRishi } from "../data/sanmingRishi120DB";
import { lookupLanjiangYuzhaoCanons } from "../data/baziLanjiangYuzhaoCanonDB";
import { Solar } from "lunar-typescript";
import { computeSecondLevelDaYunOnset, detectHistoricalDst } from "./historicalDstAndDaYunEngine";
import type { AnnualTransitProfile, BaziFacetItem, BaziResult, BirthInput, ClassicalCitation, DaYunItem, ElementName, FortuneKLinePoint, MonthlyTransitItem, PillarDetail, StartLuckInfo, TenGodClusterItem } from "../types";
import { SIXTY_JIAZI_DB } from "../data/baziSixtyJiazi";
import { lookupLifeStageCanon } from "../data/baziTwelveStagesDB";
import {
  auditPatternIntegrity,
  detectClassicalCombinations,
  NAYIN_30_CLASSICAL_DB,
  predictRelationshipWindows,
  resolveMonthCommander,
  SPOUSE_PALACE_12_DB,
  TEN_GOD_WEALTH_MODES,
} from "../data/baziClassicalDeepDB";
import {
  calculateBoneWeight,
  evaluateJiuYunResonance,
  evaluateMangPaiWork,
  evaluateTaiSui,
  FOUR_SYMBOLS_BY_GONG,
  getBeiDouBenMingStar,
  toTraditionalDaoistText,
} from "../data/daoistMetaphysicsDB";
import { computeTrueSolarTime } from "./trueSolarTime";
import { getDayMasterEditorial, getPatternEditorial } from "../data/editorialCommentaryDB";
import {
  composeDaYunReading,
  composeKLineHighlight,
  computePersonalYearNum,
  TEN_GOD_ANNUAL_DB,
} from "../data/annualNarrativeDB";
import { evaluateMonthlyTransit } from "./monthlyTransitEngine";
import {
  BRANCHES,
  computeLifeStage,
  detectStemAndBranchInteractions,
  determinePattern,
  DI_TIAN_SUI_STEM,
  ELEMENT_CONTROLLED_BY,
  ELEMENT_CONTROLS,
  ELEMENT_PRODUCED_BY,
  ELEMENT_PRODUCES,
  GAN_ELEMENT,
  GAN_POLARITY,
  getSeasonalTiaoHou,
  getSeasonKey,
  getTenGod,
  normalizePctTo100,
  scoreGanZhiMonth,
  STEMS,
  yearGanZhi,
  ZHI_ELEMENT,
} from "./baziClassicsAndRules";
import { evaluateBaziShenSha } from "./baziShenShaEngine";

export {
  GAN_ELEMENT,
  GAN_POLARITY,
  ZHI_ELEMENT,
  ELEMENT_PRODUCES,
  ELEMENT_CONTROLS,
  ELEMENT_PRODUCED_BY,
  ELEMENT_CONTROLLED_BY,
  scoreGanZhiMonth,
  getTenGod,
};

// 五虎遁月法：由年干推正月（寅月）天干索引
const FIVE_TIGER_MONTH_START: Record<string, number> = {
  甲: 2, 己: 2, // 丙寅
  乙: 4, 庚: 4, // 戊寅
  丙: 6, 辛: 6, // 庚寅
  丁: 8, 壬: 8, // 壬寅
  戊: 0, 癸: 0, // 甲寅
};

const LUNAR_MONTH_NAMES = [
  "正月", "二月", "三月", "四月", "五月", "六月",
  "七月", "八月", "九月", "十月", "冬月", "臘月",
];
const SOLAR_MONTH_APPROX = [
  "立春・2月", "驚蟄・3月", "清明・4月", "立夏・5月", "芒種・6月", "小暑・7月",
  "立秋・8月", "白露・9月", "寒露・10月", "立冬・11月", "大雪・12月", "小寒・次年1月",
];

export function calculateBazi(input: BirthInput): BaziResult {
  const trueSolar = computeTrueSolarTime(
    input.date,
    input.time,
    input.longitude ?? 120.0,
    input.timezoneOffset ?? 8,
    input.latitude,
    input.timeConvention ?? "true_solar"
  );
  const { year, month, day, hour, minute } = trueSolar.solarDate;

  const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();
  // BaziQA v2.3.0 & iztro alignment: Sect 1 rolls day pillar over at 23:00 (子初換日)
  // preventing day-pillar / hour-stem misalignment on late-Zi (23:00-23:59) charts.
  ec.setSect(input.baziSect === 2 ? 2 : 1);

  const yearGan = ec.getYearGan();
  const yearZhi = ec.getYearZhi();
  const monthGan = ec.getMonthGan();
  const monthZhi = ec.getMonthZhi();
  const dayGan = ec.getDayGan();
  const dayZhi = ec.getDayZhi();
  const timeGan = ec.getTimeGan();
  const timeZhi = ec.getTimeZhi();

  const buildPillar = (
    label: PillarDetail["label"],
    gan: string,
    zhi: string,
    hideGans: string[],
    naYin: string,
    lifeStage: string,
    kongWang: string
  ): PillarDetail => {
    const pctMap =
      hideGans.length === 1
        ? [100]
        : hideGans.length === 2
        ? [70, 30]
        : [60, 28, 12];
    const layerNames: ("本氣" | "中氣" | "餘氣")[] = ["本氣", "中氣", "餘氣"];
    return {
      label,
      gan,
      zhi,
      ganZhi: gan + zhi,
      ganElement: GAN_ELEMENT[gan],
      zhiElement: ZHI_ELEMENT[zhi],
      tenGod: label === "日柱" ? "日主" : getTenGod(dayGan, gan),
      hiddenStems: hideGans.map((hg, hIdx) => ({
        gan: hg,
        element: GAN_ELEMENT[hg],
        tenGod: getTenGod(dayGan, hg),
        weightPct: pctMap[hIdx] ?? 12,
        layer: layerNames[hIdx] ?? "餘氣",
      })),
      naYin: SIXTY_JIAZI_DB[gan + zhi]?.naYin || toTraditionalDaoistText(naYin),
      lifeStage: toTraditionalDaoistText(lifeStage) || computeLifeStage(dayGan, zhi),
      selfLifeStage: computeLifeStage(gan, zhi),
      kongWang,
      pillarShenSha: [],
    };
  };

  const pillars: PillarDetail[] = [
    buildPillar("年柱", yearGan, yearZhi, ec.getYearHideGan(), ec.getYearNaYin(), ec.getYearDiShi(), ec.getYearXunKong()),
    buildPillar("月柱", monthGan, monthZhi, ec.getMonthHideGan(), ec.getMonthNaYin(), ec.getMonthDiShi(), ec.getMonthXunKong()),
    buildPillar("日柱", dayGan, dayZhi, ec.getDayHideGan(), ec.getDayNaYin(), ec.getDayDiShi(), ec.getDayXunKong()),
    buildPillar("時柱", timeGan, timeZhi, ec.getTimeHideGan(), ec.getTimeNaYin(), ec.getTimeDiShi(), ec.getTimeXunKong()),
  ];

  // When birth time is unknown, compute WuXing, strength, interactions & Ten-Gods strictly from the 3 known pillars (年月日六字)
  // so the placeholder 12:00 午火 Hour Pillar never distorts Five-Element weights or Day Master strength!
  const isUnknownTime = Boolean(input.unknownTime);
  const activePillars = isUnknownTime ? pillars.slice(0, 3) : pillars;

  // Five-element weighted distribution incorporating REAL Hidden Stem ratios (本氣/中氣/餘氣)
  // Month branch carries seasonal command weight 2.8x; Day branch 1.5x; Year/Hour 1.1x; symmetrical 1.0x per stem
  const weights: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  const counts: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  const hiddenSplits: Record<number, number[]> = {
    1: [1.0],
    2: [0.7, 0.3],
    3: [0.6, 0.28, 0.12],
  };

  activePillars.forEach((p, idx) => {
    const ganW = 1.0;
    const zhiW = idx === 1 ? 2.8 : idx === 2 ? 1.5 : 1.1;
    weights[p.ganElement] += ganW;
    counts[p.ganElement] += 1;
    counts[p.zhiElement] += 1;

    const splits = hiddenSplits[p.hiddenStems.length] || [1.0];
    if (p.hiddenStems.length > 0) {
      p.hiddenStems.forEach((hs, hIdx) => {
        weights[hs.element] += zhiW * (splits[hIdx] ?? 0.1);
      });
    } else {
      weights[p.zhiElement] += zhiW;
    }
  });

  // Apply authentic 三會 / 三合 / 天干五合 elemental transformation boosts before normalizing weights
  const { notes: interactions, elementBoosts } = detectStemAndBranchInteractions(activePillars);
  for (const [el, boost] of Object.entries(elementBoosts)) {
    if (boost) weights[el as ElementName] += boost;
  }

  // Authentic《淵海子平》人元司令分野 (exact days after previous Jie determines active monthly commander!)
  const prevJieExact = lunar.getPrevJie(true);
  const pjs = prevJieExact?.getSolar();
  const daysAfterJie = pjs
    ? Math.max(
        1,
        Math.floor(
          (Date.UTC(year, month - 1, day, hour, minute) -
            Date.UTC(pjs.getYear(), pjs.getMonth() - 1, pjs.getDay(), pjs.getHour(), pjs.getMinute())) /
            86400000
        ) + 1
      )
    : 15;
  const monthCommander = resolveMonthCommander(
    monthZhi,
    toTraditionalDaoistText(prevJieExact?.getName() || "節令"),
    daysAfterJie,
    (tg) => getTenGod(dayGan, tg)
  );
  // Subtle commander-in-charge elemental resonance bonus (+0.45) for true research-grade WangShuai precision
  weights[monthCommander.commanderElement] += 0.45;

  const totalW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const elementKeys: ElementName[] = ["木", "火", "土", "金", "水"];
  const normalizedElementPcts = normalizePctTo100(weights, elementKeys);
  const elements = elementKeys.reduce((acc, el) => {
    acc[el] = {
      count: counts[el],
      weight: Math.round(weights[el] * 10) / 10,
      pct: normalizedElementPcts[el],
    };
    return acc;
  }, {} as Record<ElementName, { count: number; weight: number; pct: number }>);

  // Day Master strength (得令 / 得地 / 得勢) — Classic ZiPing 七字評日主 (exclude Day Master's own 1.0 stem weight from support vs environment!)
  const dmEl = GAN_ELEMENT[dayGan];
  const resourceEl = ELEMENT_PRODUCED_BY[dmEl];
  const outputEl = ELEMENT_PRODUCES[dmEl];
  const wealthEl = ELEMENT_CONTROLS[dmEl];
  const powerEl = ELEMENT_CONTROLLED_BY[dmEl];

  const monthMainEl = pillars[1].hiddenStems[0]?.element || ZHI_ELEMENT[monthZhi];
  const deLing = monthMainEl === dmEl || monthMainEl === resourceEl;

  let deDiCount = 0;
  for (const p of activePillars) {
    if (p.zhiElement === dmEl || p.zhiElement === resourceEl || p.hiddenStems.some((h) => h.element === dmEl)) {
      deDiCount += 1;
    }
  }
  let deShiCount = 0;
  const otherStemsForDeShi = isUnknownTime ? [pillars[0], pillars[1]] : [pillars[0], pillars[1], pillars[3]];
  for (const p of otherStemsForDeShi) {
    if (p.ganElement === dmEl || p.ganElement === resourceEl) deShiCount += 1;
  }

  const dmSelfWeight = 1.0;
  const envTotalW = Math.max(0.1, totalW - dmSelfWeight);
  const envSupportWeight = Math.max(0, weights[dmEl] - dmSelfWeight) + weights[resourceEl];
  const strengthScore = Math.min(96, Math.max(4, Math.round((envSupportWeight / envTotalW) * 100)));

  // True Follow-Weak requires zero roots, out of season, no stem helpers, and extreme weakness
  const isTrueFollow = strengthScore < 16 && deDiCount === 0 && !deLing && deShiCount === 0;

  let strengthLabel: BaziResult["dayMaster"]["strengthLabel"] = "中和";
  if (strengthScore >= 70) strengthLabel = "身極旺";
  else if (strengthScore >= 56) strengthLabel = "身旺";
  else if (strengthScore >= 50) strengthLabel = "中和偏旺";
  else if (strengthScore >= 44) strengthLabel = "中和";
  else if (strengthScore >= 36) strengthLabel = "中和偏弱";
  else if (isTrueFollow) strengthLabel = "從格傾向";
  else strengthLabel = "身弱";

  const isStrong = strengthScore >= 50;

  // Seasonal TiaoHou urgency score for ranking XiYong candidates (respecting FuYi polarity!)
  const seasonUrgencyBonus = (el: ElementName): number => {
    if ("亥子丑".includes(monthZhi)) return el === "火" ? 3.5 : el === "木" ? 1.2 : el === "水" ? -1.5 : 0;
    if ("巳午未".includes(monthZhi)) return el === "水" ? 3.5 : el === "金" ? 1.2 : el === "火" ? -1.5 : 0;
    if ("寅卯辰".includes(monthZhi)) return el === "火" ? 1.0 : el === "金" ? 0.6 : 0;
    if ("申酉戌".includes(monthZhi)) return el === "火" ? 1.0 : el === "水" ? 0.6 : 0;
    return 0;
  };

  // True Follow-Weak (從格) follows the dominant non-support elements instead of fighting them!
  let xiYong: ElementName[];
  let jiShen: ElementName[];
  if (isTrueFollow) {
    const dominantNonSupport = ([outputEl, wealthEl, powerEl] as ElementName[]).sort(
      (a, b) => weights[b] - weights[a]
    );
    xiYong = dominantNonSupport.slice(0, 2);
    jiShen = [resourceEl, dmEl];
  } else if (isStrong) {
    // Prioritize seasonal climate urgent & scarcer elements among [output, wealth, power] for true balance
    const baseOrder: ElementName[] = [outputEl, wealthEl, powerEl];
    xiYong = [...baseOrder].sort((a, b) => {
      const scoreA = seasonUrgencyBonus(a) - (weights[a] / totalW) * 4;
      const scoreB = seasonUrgencyBonus(b) - (weights[b] / totalW) * 4;
      if (Math.abs(scoreB - scoreA) > 0.15) return scoreB - scoreA;
      return baseOrder.indexOf(a) - baseOrder.indexOf(b);
    });
    jiShen = [dmEl, resourceEl];
  } else {
    const baseWeak: ElementName[] = [resourceEl, dmEl];
    xiYong = [...baseWeak].sort((a, b) => {
      const scoreA = seasonUrgencyBonus(a) + (a === resourceEl ? 0.35 : 0) - (weights[a] / totalW) * 2;
      const scoreB = seasonUrgencyBonus(b) + (b === resourceEl ? 0.35 : 0) - (weights[b] / totalW) * 2;
      if (Math.abs(scoreB - scoreA) > 0.15) return scoreB - scoreA;
      return baseWeak.indexOf(a) - baseWeak.indexOf(b);
    });
    jiShen = [powerEl, wealthEl, outputEl];
  }

  // Authentic《子平真詮》透干取格 +《三命通會》六十甲子日柱精批 + 扶抑×調候無衝突合參
  const pattern = determinePattern(
    dayGan,
    monthZhi,
    pillars[1].hiddenStems,
    isUnknownTime ? [yearGan, monthGan] : [yearGan, monthGan, timeGan]
  );
  const tiaoHou = getSeasonalTiaoHou(dayGan, monthZhi, xiYong, jiShen, strengthLabel, strengthScore);
  const jiaziInfo = SIXTY_JIAZI_DB[pillars[2].ganZhi];

  // Authentic 56-Star ZiPing & Daoist ShenSha scan (COMPLETE per-pillar assignment before global summary!)
  const allUniqueShenSha = evaluateBaziShenSha({
    pillars,
    gender: input.gender,
    birthSeason: getSeasonKey(monthZhi),
  });
  const uniqueShenSha = allUniqueShenSha;

  // Five Ten-God Cluster Weighted Distribution (比劫・食傷・財星・官殺・印星)
  const tgWeights: Record<TenGodClusterItem["key"], { w: number; count: number }> = {
    biJie: { w: 0, count: 0 },
    shiShang: { w: 0, count: 0 },
    caiXing: { w: 0, count: 0 },
    guanSha: { w: 0, count: 0 },
    yinXing: { w: 0, count: 0 },
  };
  const mapTenGodCluster = (tg: string): TenGodClusterItem["key"] | null => {
    if (tg === "比肩" || tg === "劫財") return "biJie";
    if (tg === "食神" || tg === "傷官") return "shiShang";
    if (tg === "正財" || tg === "偏財") return "caiXing";
    if (tg === "正官" || tg === "七殺") return "guanSha";
    if (tg === "正印" || tg === "偏印") return "yinXing";
    return null;
  };
  activePillars.forEach((p, idx) => {
    if (idx !== 2) {
      const ck = mapTenGodCluster(p.tenGod);
      if (ck) {
        tgWeights[ck].w += 1.0;
        tgWeights[ck].count += 1;
      }
    }
    const zhiW = idx === 1 ? 2.8 : idx === 2 ? 1.5 : 1.1;
    p.hiddenStems.forEach((hs) => {
      const ck = mapTenGodCluster(hs.tenGod);
      if (ck) {
        tgWeights[ck].w += zhiW * ((hs.weightPct ?? 30) / 100);
        if (hs.layer === "本氣") tgWeights[ck].count += 1;
      }
    });
  });
  const tgWeightMap = {
    biJie: tgWeights.biJie.w,
    shiShang: tgWeights.shiShang.w,
    caiXing: tgWeights.caiXing.w,
    guanSha: tgWeights.guanSha.w,
    yinXing: tgWeights.yinXing.w,
  };
  const normalizedTgPcts = normalizePctTo100(tgWeightMap, [
    "biJie",
    "shiShang",
    "caiXing",
    "guanSha",
    "yinXing",
  ] as const);
  const tgMeta: {
    key: TenGodClusterItem["key"];
    label: string;
    shortName: string;
    members: string[];
    highTrait: string;
    midTrait: string;
    lowTrait: string;
    careerCue: string;
  }[] = [
    {
      key: "biJie",
      label: "比劫（比肩・劫財）",
      shortName: "比劫",
      members: ["比肩", "劫財"],
      highTrait: "主體意識與自主意志鮮明，抗壓同儕競爭力強，做事習慣掌握主動權。",
      midTrait: "獨立與協作拿捏得宜，既能單兵推進也懂得團隊互助。",
      lowTrait: "身段柔軟不愛硬碰硬，較容易顧慮他人立場，宜建立清晰個人界線。",
      careerCue: "合夥平權、社群運營、獨立品牌與競技型賽道",
    },
    {
      key: "shiShang",
      label: "食傷（食神・傷官）",
      shortName: "食傷",
      members: ["食神", "傷官"],
      highTrait: "創意才華、批判思維與表達輸出欲極強，天生靠作品、技術與洞見建立影響力。",
      midTrait: "具備穩定的專業輸出與解決問題能力，懂得以產品或內容累積口碑。",
      lowTrait: "偏向沉穩內斂或重視規則實作，輸出表達較保守，可刻意建立公開作品集。",
      careerCue: "研發設計、內容自媒體、顧問教學、產品創新",
    },
    {
      key: "caiXing",
      label: "財星（正財・偏財）",
      shortName: "財星",
      members: ["正財", "偏財"],
      highTrait: "商業嗅覺、資源變現與現實掌控力突出，對機會成本與回報率極為敏感。",
      midTrait: "理財觀念務實平衡，懂得兼顧現金流安全與適度機會佈局。",
      lowTrait: "較重視理想價值或專業深耕而非純追逐短利，宜靠固定定價與資產配置累積財富。",
      careerCue: "商業拓展、金融投資、貿易營運、資產管理",
    },
    {
      key: "guanSha",
      label: "官殺（正官・七殺）",
      shortName: "官殺",
      members: ["正官", "七殺"],
      highTrait: "責任感、組織秩序與高壓決斷力強，容易吸引管理重任與高規格考核。",
      midTrait: "自律守信且具備良好的專案治理能力，能在規範中穩步晉升。",
      lowTrait: "熱愛自由彈性、不喜繁文縟節束縛，最適合結果導向或自主創業環境。",
      careerCue: "高階管理、組織治理、法務風控、危機專案總控",
    },
    {
      key: "yinXing",
      label: "印星（正印・偏印）",
      shortName: "印星",
      members: ["正印", "偏印"],
      highTrait: "學習力、思辨深度與貴人保護網厚重，擅長整合知識系統與長線佈局。",
      midTrait: "懂得在行動與反思之間取得平衡，關鍵節點常有導師或前輩提點。",
      lowTrait: "行動派實戰導向，靠親身試錯學得最快，宜刻意為自己安排深度充電與導師覆盤。",
      careerCue: "策略智庫、學術研發、品牌背書、平台顧問",
    },
  ];
  const tenGodDistribution: TenGodClusterItem[] = tgMeta.map((m) => {
    const pct = normalizedTgPcts[m.key];
    const status: TenGodClusterItem["status"] =
      pct >= 26 ? "旺相主導" : pct >= 14 ? "中和適度" : "偏弱待補";
    return {
      key: m.key,
      label: m.label,
      shortName: m.shortName,
      members: m.members,
      pct,
      count: tgWeights[m.key].count,
      status,
      trait: status === "旺相主導" ? m.highTrait : status === "中和適度" ? m.midTrait : m.lowTrait,
      careerCue: m.careerCue,
    };
  });

  // Authentic Three-Yuan Extra Pillars (《淵海子平》《三命通會》& ZHENYI-ORG/Zhenyi-bazi 胎元・胎息・命宮・身宮)
  const rawDayXK = toTraditionalDaoistText(ec.getDayXunKong() || "");
  const xkChars = Array.from(rawDayXK).filter((ch) => "子丑寅卯辰巳午未申酉戌亥".includes(ch));
  const dayXunKong: [string, string] | undefined =
    xkChars.length >= 2 ? [xkChars[0], xkChars[1]] : undefined;
  const taiYuanGZ = ec.getTaiYuan();
  const taiXiGZ = ec.getTaiXi();
  const mingGongGZ = ec.getMingGong();
  const shenGongGZ = ec.getShenGong();
  const threePillarsExtra: BaziResult["threePillarsExtra"] = [
    {
      label: "胎元",
      ganZhi: taiYuanGZ,
      naYin: SIXTY_JIAZI_DB[taiYuanGZ]?.naYin || toTraditionalDaoistText(ec.getTaiYuanNaYin()),
      role: "受胎先天根氣，主原生體質與潛在起點資源",
    },
    {
      label: "胎息",
      ganZhi: taiXiGZ,
      naYin: SIXTY_JIAZI_DB[taiXiGZ]?.naYin || "先天息氣",
      role: "日柱天合地合所化，主內在呼吸元氣與抗壓韌性",
    },
    {
      label: "命宮",
      ganZhi: mingGongGZ,
      naYin: SIXTY_JIAZI_DB[mingGongGZ]?.naYin || toTraditionalDaoistText(ec.getMingGongNaYin()),
      role: "神煞歸宿之所，如人之居室，定一生心性志趣與貴格高低",
    },
    {
      label: "身宮",
      ganZhi: shenGongGZ,
      naYin: SIXTY_JIAZI_DB[shenGongGZ]?.naYin || toTraditionalDaoistText(ec.getShenGongNaYin()),
      role: "後天行運落腳處，主 35 歲後中晚年事業定型與安身之道",
    },
  ];

  // MangPai Work Mechanics (盲派做功與六穿評估)
  const mangPaiWork = evaluateMangPaiWork(pillars, interactions);

  // Authentic Daoist Metaphysics Profile (道曆・太歲・北斗本命・袁天罡稱骨・下元九運)
  const tao = lunar.getTao();
  const targetYearVal = input.targetYear || new Date().getFullYear();
  const targetYearGZ = yearGanZhi(targetYearVal);
  const birthYearGZ = yearGan + yearZhi;
  const xiuName = `${toTraditionalDaoistText(lunar.getXiu())}${lunar.getZheng()}${toTraditionalDaoistText(lunar.getAnimal())}宿`;
  const daoistProfile: BaziResult["daoistProfile"] = {
    taoCalendarYear: `道曆 ${toTraditionalDaoistText(tao.getYearInChinese())} 年`,
    taoFullDate: toTraditionalDaoistText(tao.toFullString()),
    natalXiu: {
      name: xiuName,
      fourSymbol: FOUR_SYMBOLS_BY_GONG[lunar.getGong()] || "四象二十八宿",
      luck: lunar.getXiuLuck(),
      song: toTraditionalDaoistText(lunar.getXiuSong()),
    },
    pengZuTaboo: `${toTraditionalDaoistText(lunar.getPengZuGan())}；${toTraditionalDaoistText(lunar.getPengZuZhi())}`,
    natalZhiXing: `${toTraditionalDaoistText(lunar.getZhiXing())}日（${toTraditionalDaoistText(lunar.getDayTianShen())}・${toTraditionalDaoistText(lunar.getDayTianShenType())}）`,
    natalDirections: {
      xi: toTraditionalDaoistText(lunar.getDayPositionXiDesc()),
      cai: toTraditionalDaoistText(lunar.getDayPositionCaiDesc()),
      fu: toTraditionalDaoistText(lunar.getDayPositionFuDesc()),
    },
    taiSui: evaluateTaiSui(birthYearGZ, targetYearVal, targetYearGZ),
    beiDouStar: getBeiDouBenMingStar(yearZhi),
    boneWeight: calculateBoneWeight(birthYearGZ, lunar.getMonth(), lunar.getDay(), timeZhi, input.gender),
    jiuYun: evaluateJiuYunResonance(dmEl, xiYong, jiShen),
  };

  // 《子平真詮》格局成敗救應 + 18 經典十神組合格局 + 日柱納音精義
  const patternAudit = auditPatternIntegrity(pattern.name, pillars, strengthScore, xiYong);
  const classicalCombos = detectClassicalCombinations(
    pillars,
    elements,
    strengthScore,
    allUniqueShenSha.map((s) => s.name)
  );
  const dayNaYinEntry = NAYIN_30_CLASSICAL_DB[pillars[2].naYin];
  const dayNaYinDetail = dayNaYinEntry
    ? { name: pillars[2].naYin, ...dayNaYinEntry }
    : undefined;

  // 日支夫妻宮伴侶特質 × 未來 6 年正緣與良緣窗口
  const spouseBase = SPOUSE_PALACE_12_DB[dayZhi] || SPOUSE_PALACE_12_DB["寅"];
  const spousePalaceInsight: BaziResult["spousePalaceInsight"] = {
    ...spouseBase,
    windows: predictRelationshipWindows({
      startYear: targetYearVal,
      yearZhi,
      dayZhi,
      gender: input.gender,
      getTenGodFn: (tg) => getTenGod(dayGan, tg),
    }),
  };

  // 十神專屬賺錢與變現路徑（依主導透干十神／月令格局十神匹配）
  const dominantVisTG =
    pillars[1].tenGod !== "日主"
      ? pillars[1].tenGod
      : pillars[3].tenGod !== "日主"
      ? pillars[3].tenGod
      : pillars[0].tenGod;
  const wealthModeBase = TEN_GOD_WEALTH_MODES[dominantVisTG] || TEN_GOD_WEALTH_MODES["食神"];
  const wealthMonetization: BaziResult["wealthMonetization"] = {
    primaryTenGod: dominantVisTG,
    modeTitle: wealthModeBase.modeTitle,
    coreLeverage: wealthModeBase.coreLeverage,
    pitfall: wealthModeBase.pitfall,
    strengthNote: isStrong
      ? `日主${strengthLabel}（${strengthScore}分），屬「主動開源扛壓型」——敢於承擔業務波動與高難度交付，利於放大個人定價權與主動資產配置。`
      : `日主${strengthLabel}（${strengthScore}分），屬「借平台與系統複利型」——切忌單兵硬扛高槓桿，透過優質團隊、自動化產品或高信任顧問模式最能穩健致富。`,
  };

  // Authentic Nine-Classics Verbatim Citations + Modern Plain-Language Translations
  const citations: ClassicalCitation[] = [
    {
      book: "《子平真詮》",
      topic: `格局定性：${pattern.name}`,
      excerpt: "「八字用神，專求月令，以日干配月令地支，而生克不同，格局分焉。凡看格局，先觀月令透干。」",
      interpretation: pattern.desc,
      plainTranslation: `白話來說，你的原廠職涯設定屬於【${pattern.name}】——把這張核心王牌精準打在最對的職場或商業舞台上，遠比追求面面俱到更容易快速拉開差距。`,
      basis: pattern.basis,
    },
    {
      book: "《窮通寶典》",
      topic: `十干調候：${dayGan}${dmEl}生於${monthZhi}月`,
      excerpt: tiaoHou.excerpt,
      interpretation: tiaoHou.text,
      plainTranslation: `古人把你的生辰比喻成季節氣候：生於${monthZhi}月的${dayGan}${dmEl}最需要【${tiaoHou.yong}】來調節溫度與節奏，日常多親近對應五行環境與人脈，情緒穩定度與貴人運會明顯升級。`,
      basis: `《欄江網》${getSeasonKey(monthZhi)}月${dayGan}日調候法則（主用：${tiaoHou.yong}）`,
    },
    {
      book: "《滴天髓》",
      topic: `十干本性與衰旺：${dayGan}${dmEl} · ${strengthLabel}（${strengthScore}分）`,
      excerpt: DI_TIAN_SUI_STEM[dayGan] || "「能知衰旺之真機，其於三命之奧，思過半矣。」",
      interpretation: isTrueFollow
        ? `原局印比無根（得地 0 柱，幫身比重僅 ${strengthScore}%），呈「從格傾向」，依《滴天髓》順勢而從，喜順從【${xiYong.join("、")}】大勢，切忌逆勢微弱印比破格（仍須結合大運驗證真假從）。`
        : isStrong
        ? `命局印比幫身比重達 ${strengthScore}%（得令：${deLing ? "是" : "否"}，得地 ${deDiCount} 柱，含藏干加權），氣勢偏旺，宜以【${xiYong.join("、")}】洩秀耗身取貴。`
        : `命局印比幫身比重為 ${strengthScore}%（得令：${deLing ? "是" : "否"}，得地 ${deDiCount} 柱，含藏干加權），宜以【${xiYong.join("、")}】生扶強根，忌再逢【${jiShen.slice(0, 2).join("、")}】過度克洩。`,
      plainTranslation: isTrueFollow
        ? `你天生具備極高的環境適應與「借大勢起飛」天賦，關鍵是選對賽道與平台順勢而行，不必硬碰硬跟大趨勢對作。`
        : isStrong
        ? `【${dayGan}${GAN_ELEMENT[dayGan]}】本元蓄電量足（身強指數 ${strengthScore}%），抗壓與執行底氣夠厚；別把能量悶在心裡空轉，越敢主動輸出作品、扛關鍵專案並往【${xiYong.join("、")}】賽道釋放，回報放大越明顯。`
        : `【${dayGan}${GAN_ELEMENT[dayGan]}】屬於反應細膩、擅長順勢借力的體質（身強指數 ${strengthScore}%），單打硬扛最容易耗乾電力；挑對能撐腰的平台、導師或補【${xiYong.join("、")}】氣場的夥伴，反而能四兩撥千斤。`,
      basis: `藏干加權五行：木${elements.木.pct}% 火${elements.火.pct}% 土${elements.土.pct}% 金${elements.金.pct}% 水${elements.水.pct}%`,
    },
    {
      book: "《三命通會》",
      topic: `六十甲子日柱精批：${pillars[2].ganZhi}（${pillars[2].naYin} · ${jiaziInfo?.archetype || "本命日柱"}）`,
      excerpt: `「日干為己身，日支為配偶與根基。」${jiaziInfo ? `【${pillars[2].ganZhi}日柱】：${jiaziInfo.classicalNote}` : ""}`,
      interpretation: `日柱【${pillars[2].ganZhi}】坐下主氣【${pillars[2].hiddenStems[0]?.tenGod || "比肩"}】，十二長生居【${pillars[2].lifeStage}】（${lookupLifeStageCanon(pillars[2].lifeStage)?.dayBranchInsight || "氣機自成節奏"}），時干【${pillars[3].tenGod}】主中晚運收成。${
        interactions.length > 0
          ? `原局地支呈現【${interactions.join("、")}】，對事業節奏與關係互動具顯著牽動。`
          : "原局四支無劇烈六沖，結構相對平穩內斂。"
      }`,
      plainTranslation: `日柱就是你的「核心個性＋親密關係底色」：你屬於【${jiaziInfo?.archetype || "穩健自主型"}】，伴侶與長期夥伴最看重【${pillars[2].hiddenStems[0]?.tenGod || "比肩"}】式的互動頻率，中晚年則靠【${pillars[3].tenGod}】累積長線回報。`,
      basis: `日柱納音【${pillars[2].naYin}】${jiaziInfo?.specialTags?.length ? `｜日柱特徵：${jiaziInfo.specialTags.join("、")}` : ""}｜旬空【${pillars[2].kongWang}】`,
    },
    {
      book: "《淵海子平・三垣盲派》",
      topic: `三垣歸宿（命宮${mingGongGZ}・胎元${taiYuanGZ}）× ${mangPaiWork.primaryType}`,
      excerpt: "「神無廟無所歸，人無室無所棲，命無宮無所主；凡推命者，既看四柱，必參胎元、命宮、身宮以驗終身歸宿。」",
      interpretation: `命宮【${mingGongGZ}（${threePillarsExtra[2].naYin}）】、身宮【${shenGongGZ}（${threePillarsExtra[3].naYin}）】、胎元【${taiYuanGZ}（${threePillarsExtra[0].naYin}）】。${mangPaiWork.mechanism}${mangPaiWork.chuanAlerts.length > 0 ? ` 盲派穿害提醒：${mangPaiWork.chuanAlerts.join("；")}。` : ""}`,
      plainTranslation: `白話講，這張【${dayGan}${GAN_ELEMENT[dayGan]}】盤最拿手的變現路徑是【${mangPaiWork.primaryType}】——把天生本事轉成實際成果靠這條主線；中晚年心境與生活重心則會逐步靠向身宮【${shenGongGZ}】的節奏。`,
      basis: `胎元${taiYuanGZ}｜胎息${taiXiGZ}｜命宮${mingGongGZ}｜身宮${shenGongGZ}`,
    },
    ...lookupLanjiangYuzhaoCanons(
      dayGan,
      `${pillars[0].ganZhi}-${pillars[1].ganZhi}-${pillars[2].ganZhi}-${pillars[3].ganZhi}`,
      2
    ).map((c) => ({
      book: c.sourceBook,
      topic: `${c.title}（${c.ruleId} · ${c.precedenceTier}）`,
      excerpt: `「${c.originalVerse}」`,
      interpretation: `${c.plainReading} 轉圜條件：${c.mitigationCondition}`,
      plainTranslation: c.actionGuidance,
      basis: `${c.sourceBook} ${c.ruleId}｜優先層級：${c.precedenceTier}`,
    })),
  ];

  // DaYun calculation via lunar-typescript (exact solar-term 3-day = 1-year 起運算法)
  const genderFlag = input.gender === "male" ? 1 : 0;
  const yun = ec.getYun(genderFlag);
  const yearGanIsYang = GAN_POLARITY[yearGan] === "陽";
  const historicalDst = detectHistoricalDst(
    trueSolar.solarDate.year,
    trueSolar.solarDate.month,
    trueSolar.solarDate.day,
    input.city,
    input.longitude
  );
  const secondLevelOnset = computeSecondLevelDaYunOnset({
    year: trueSolar.solarDate.year,
    month: trueSolar.solarDate.month,
    day: trueSolar.solarDate.day,
    hour: trueSolar.solarDate.hour,
    minute: trueSolar.solarDate.minute,
    gender: input.gender,
    yearGan,
  });
  const startLuckInfo: StartLuckInfo = {
    direction: `${yearGanIsYang ? "陽" : "陰"}${input.gender === "male" ? "男" : "女"}${yun.isForward() ? "順排" : "逆排"}`,
    startAgeText: secondLevelOnset.exactLabel,
    startSolarDate: yun.getStartSolar().toYmd(),
    paipanRule: historicalDst.isDstActive
      ? `節氣真太陽時換柱（${historicalDst.region} ${historicalDst.periodLabel} 提示覆核）`
      : "節氣真太陽時換柱（晚子時 Sect 1 子初換日，對齊紫微）",
  };
  const rawDaYun = yun.getDaYun();
  const daYun: DaYunItem[] = [];

  for (let i = 1; i < Math.min(rawDaYun.length, 9); i++) {
    const dy = rawDaYun[i];
    const gz = dy.getGanZhi();
    if (!gz || gz.length < 2) continue;
    const g = gz[0];
    const z = gz[1];
    const gEl = GAN_ELEMENT[g];
    const zEl = ZHI_ELEMENT[z];
    const favScore =
      (xiYong.includes(gEl) ? 1 : jiShen.includes(gEl) ? -1 : 0) +
      (xiYong.includes(zEl) ? 1.6 : jiShen.includes(zEl) ? -1.6 : 0);

    const favorability: DaYunItem["favorability"] =
      favScore >= 1 ? "喜用" : favScore <= -1 ? "忌神" : "中性";
    const tenGod = getTenGod(dayGan, g);
    const zhiMainMap: Record<string, string> = {
      子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
      午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
    };
    const zhiTenGod = getTenGod(dayGan, zhiMainMap[z] || dayGan);
    const dyReading = composeDaYunReading({
      ganZhi: gz,
      startAge: dy.getStartAge(),
      endAge: dy.getEndAge(),
      ganTenGod: tenGod,
      zhiTenGod,
      xiYong,
      jiShen,
      natalStems: [pillars[0].gan, pillars[1].gan, pillars[2].gan, pillars[3].gan],
      natalBranches: [pillars[0].zhi, pillars[1].zhi, pillars[2].zhi, pillars[3].zhi],
    });
    daYun.push({
      index: i,
      startAge: dy.getStartAge(),
      endAge: dy.getEndAge(),
      startYear: dy.getStartYear(),
      endYear: dy.getEndYear(),
      ganZhi: gz,
      ganTenGod: tenGod,
      element: zEl,
      favorability,
      summary: dyReading.summary,
    });
  }

  // Generate 45-year Fortune K-Line OHLC JSON (weighted by DaYun + Year GanZhi + Day/Month Branch Clashes)
  const fortuneKLine: FortuneKLinePoint[] = [];
  let prevClose = 55;
  const startKYear = Math.max(year + 15, (input.targetYear || new Date().getFullYear()) - 15);
  const clashes = ["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"];
  const sixHarmonies = ["子丑", "寅亥", "卯戌", "辰酉", "巳申", "午未"];
  const firstDy = daYun[0];
  const lastDy = daYun[daYun.length - 1];

  for (let y = startKYear; y < startKYear + 45; y++) {
    const age = y - year + 1;
    const lgz = yearGanZhi(y);
    const lg = lgz[0];
    const lz = lgz[1];
    const activeDy =
      daYun.find((d) => y >= d.startYear && y <= d.endYear) ||
      (lastDy && y > lastDy.endYear ? lastDy : firstDy && y < firstDy.startYear ? undefined : firstDy);
    const dyBoost = activeDy
      ? activeDy.favorability === "喜用"
        ? 8
        : activeDy.favorability === "忌神"
        ? -7
        : 1
      : 0;

    const gEl = GAN_ELEMENT[lg];
    const zEl = ZHI_ELEMENT[lz];
    const yearDelta =
      (xiYong.includes(gEl) ? 6 : jiShen.includes(gEl) ? -6 : 0) +
      (xiYong.includes(zEl) ? 9 : jiShen.includes(zEl) ? -8 : 0);

    const isDayClash = clashes.some((c) => c.includes(lz) && c.includes(dayZhi) && lz !== dayZhi);
    const isMonthClash = clashes.some((c) => c.includes(lz) && c.includes(monthZhi) && lz !== monthZhi);
    const isDayHarmony = sixHarmonies.some((h) => h.includes(lz) && h.includes(dayZhi) && lz !== dayZhi);
    const isSuiYunBingLin = Boolean(activeDy && activeDy.ganZhi === lgz);
    const suiYunDelta = isSuiYunBingLin
      ? activeDy?.favorability === "喜用"
        ? 4
        : -6
      : 0;

    // Zero-drift AR(1) recurrence: steady-state equilibrium stays centered on 55 + dyBoost + yearDelta
    const open = Math.round(prevClose);
    const rawClose = Math.min(
      95,
      Math.max(
        18,
        open * 0.55 +
          (55 + dyBoost + yearDelta) * 0.45 +
          (isDayClash ? -5 : isDayHarmony ? 3 : 0) +
          (isMonthClash ? -3 : 0) +
          suiYunDelta
      )
    );
    const close = Math.round(rawClose);
    const wickVol = (isDayClash || isMonthClash ? 12 : 6) + (isSuiYunBingLin ? 5 : 0);
    const high = Math.min(98, Math.max(open, close) + wickVol);
    const low = Math.max(
      10,
      Math.min(open, close) - (isDayClash ? 11 : isMonthClash ? 8 : 5) - (isSuiYunBingLin ? 4 : 0)
    );
    const trend: FortuneKLinePoint["trend"] = close > open + 1 ? "bull" : close < open - 1 ? "bear" : "flat";

    const lTenGod = getTenGod(dayGan, lg);
    const zhiMainStemMap: Record<string, string> = {
      子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
      午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
    };
    const lZhiTenGod = getTenGod(dayGan, zhiMainStemMap[lz] || dayGan);
    const tags: string[] = [lTenGod];
    if (lZhiTenGod !== lTenGod) tags.push(`支${lZhiTenGod}`);
    if (activeDy?.favorability === "喜用") tags.push("喜用大運");
    if (isSuiYunBingLin) tags.push("歲運並臨");
    if (isDayClash) tags.push("沖日支波動");
    if (isDayHarmony) tags.push("日支六合");
    if (isMonthClash) tags.push("沖月令變動");
    if (xiYong.includes(zEl)) tags.push(`喜${zEl}`);

    fortuneKLine.push({
      year: y,
      age,
      ganZhi: lgz,
      daYun: activeDy?.ganZhi || "起運前",
      open,
      high,
      low,
      close,
      trend,
      highlight: composeKLineHighlight({
        year: y,
        ganZhi: lgz,
        ganTenGod: lTenGod,
        zhiTenGod: lZhiTenGod,
        zhiElement: zEl,
        daYunGanZhi: activeDy?.ganZhi || "起運前",
        daYunFav: activeDy?.favorability || "中性",
        xiYong,
        jiShen,
        dayZhi,
        monthZhi,
        yearZhi,
        close,
        trend,
      }),
      tags,
    });
    prevClose = close;
  }

  const prevJie = lunar.getPrevJieQi(false);
  const nextJie = lunar.getNextJieQi(false);

  // Target-Year LiuNian Deep Transit Analysis + 12 Monthly Rhythm (五虎遁月法)
  const tyGan = targetYearGZ[0];
  const tyZhi = targetYearGZ[1];
  const tyGanEl = GAN_ELEMENT[tyGan];
  const tyZhiEl = ZHI_ELEMENT[tyZhi];
  const tyGanTenGod = getTenGod(dayGan, tyGan);
  const tyZhiMainStem: Record<string, string> = {
    子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
    午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
  };
  const tyZhiTenGod = getTenGod(dayGan, tyZhiMainStem[tyZhi] || dayGan);
  const activeDyForTarget =
    daYun.find((d) => targetYearVal >= d.startYear && targetYearVal <= d.endYear) || daYun[0];

  const tyFavRaw =
    (xiYong.includes(tyGanEl) ? 1.2 : jiShen.includes(tyGanEl) ? -1.1 : 0) +
    (xiYong.includes(tyZhiEl) ? 1.8 : jiShen.includes(tyZhiEl) ? -1.6 : 0) +
    (activeDyForTarget?.favorability === "喜用" ? 0.6 : activeDyForTarget?.favorability === "忌神" ? -0.5 : 0);
  const tyFavorability: AnnualTransitProfile["favorability"] =
    tyFavRaw >= 1.0 ? "喜用順風" : tyFavRaw <= -1.0 ? "忌神考驗" : "半喜半忌";
  const tyScore = Math.min(94, Math.max(32, Math.round(62 + tyFavRaw * 9)));

  // Natal interactions with Target Year GanZhi
  const natalInteractions: string[] = [];
  const clashPairsCheck: [string, string][] = [
    ["子", "午"], ["丑", "未"], ["寅", "申"], ["卯", "酉"], ["辰", "戌"], ["巳", "亥"],
  ];
  const sixCombineCheck: [string, string, string][] = [
    ["子", "丑", "合土"], ["寅", "亥", "合木"], ["卯", "戌", "合火"],
    ["辰", "酉", "合金"], ["巳", "申", "合水"], ["午", "未", "合土"],
  ];
  const sanHeCheck: [string, string, string][] = [
    ["寅", "午", "半合火局"], ["午", "戌", "半合火局"],
    ["申", "子", "半合水局"], ["子", "辰", "半合水局"],
    ["亥", "卯", "半合木局"], ["卯", "未", "半合木局"],
    ["巳", "酉", "半合金局"], ["酉", "丑", "半合金局"],
  ];
  const stemCombineCheck: [string, string, string][] = [
    ["甲", "己", "合土"], ["乙", "庚", "合金"], ["丙", "辛", "合水"], ["丁", "壬", "合木"], ["戊", "癸", "合火"],
  ];
  const sixBreakCheck: [string, string][] = [
    ["子", "酉"], ["卯", "午"], ["辰", "丑"], ["未", "戌"],
  ];
  pillars.forEach((p) => {
    const sc = stemCombineCheck.find(([a, b]) => (tyGan === a && p.gan === b) || (tyGan === b && p.gan === a));
    if (sc) natalInteractions.push(`流年天干【${tyGan}】與${p.label}【${p.gan}】五合${sc[2]}（牽動合作與主題資源）`);
    if (clashPairsCheck.some(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a))) {
      natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】六沖（${p.label === "日柱" ? "夫妻宮／居住或核心節奏變動" : p.label === "月柱" ? "職場賽道或事業平台異動" : "外部環境調整"}）`);
    }
    const cb = sixCombineCheck.find(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a));
    if (cb) natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】六合${cb[2]}（利合作結盟與資源匯聚）`);
    const sh = sanHeCheck.find(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a));
    if (sh) natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】${sh[2]}（放大對應五行聲勢）`);
    if (sixBreakCheck.some(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a))) {
      natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】相破（90° 側向節奏干擾，留意既有計畫與細節微調）`);
    }
  });

  // DaYun × Target Year resonance
  let daYunResonance = activeDyForTarget
    ? `現行【${activeDyForTarget.ganZhi}大運（${activeDyForTarget.favorability}）】遇【${targetYearVal} ${targetYearGZ}流年】`
    : `${targetYearVal} ${targetYearGZ}流年當值`;
  if (activeDyForTarget) {
    const dyG = activeDyForTarget.ganZhi[0];
    const dyZ = activeDyForTarget.ganZhi[1];
    if (activeDyForTarget.ganZhi === targetYearGZ) {
      daYunResonance += "：構成罕見「歲運並臨」，全年重大轉折能量加倍，宜提前完成健檢、資產保險與核心決策備案。";
    } else if (
      ELEMENT_CONTROLS[tyGanEl] === GAN_ELEMENT[dyG] &&
      clashPairsCheck.some(([a, b]) => (tyZhi === a && dyZ === b) || (tyZhi === b && dyZ === a))
    ) {
      daYunResonance += "：流年與大運形成「天克地沖」張力，主動求變轉軌優於被動僵持，切忌高槓桿豪賭。";
    } else if (tyFavorability === "喜用順風" && activeDyForTarget.favorability === "忌神") {
      daYunResonance += "：屬於「忌運逢喜年」的黃金解套窗口，上半年起即可針對核心事業主動出擊收割。";
    } else if (tyFavorability === "喜用順風" && activeDyForTarget.favorability === "喜用") {
      daYunResonance += "：屬於「運歲雙喜」超級順風期，極適合擴大代表作、升遷談判與長期資產配置。";
    } else {
      daYunResonance += "：運歲節奏交替推進，掌握喜用流月集中發力、忌神流月守穩現金流即為上策。";
    }
  }

  // Deterministic 12-Month LiuYue Rhythm (五虎遁月法: 正月寅 -> 臘月丑) using unified v11 Multi-System Monthly Engine
  const startMonthStemIdx = FIVE_TIGER_MONTH_START[tyGan] ?? 0;
  const personalYearForTarget = computePersonalYearNum(month, day, targetYearVal);
  const monthlyRhythm: MonthlyTransitItem[] = Array.from({ length: 12 }, (_, mIdx) => {
    const mg = STEMS[(startMonthStemIdx + mIdx) % 10];
    const mz = BRANCHES[(2 + mIdx) % 12]; // 寅=2 .. 丑=1
    const evaluated = evaluateMonthlyTransit({
      gan: mg,
      zhi: mz,
      dayGan,
      dayZhi,
      monthZhi,
      yearZhi,
      targetYearZhi: tyZhi,
      dayKongWang: pillars[2].kongWang,
      xiYong,
      jiShen,
      personalYearNum: personalYearForTarget,
    });
    const mScore = evaluated.score;
    const mFav: MonthlyTransitItem["favorability"] =
      mScore >= 76 ? "旺運" : mScore <= 58 ? "宜守" : "平穩";
    return {
      monthNum: mIdx + 1,
      monthName: LUNAR_MONTH_NAMES[mIdx],
      solarApprox: SOLAR_MONTH_APPROX[mIdx],
      ganZhi: mg + mz,
      ganTenGod: evaluated.ganTenGod,
      zhiTenGod: evaluated.zhiTenGod,
      element: evaluated.zhiElement,
      favorability: mFav,
      score: mScore,
      structureTag: evaluated.structureTag,
      shenShaTags: evaluated.shenShaTags,
      natalTriggers: evaluated.natalTriggers,
      monthlyFlyingStar: evaluated.monthlyFlyingStar,
      personalMonthNum: evaluated.personalMonthNum,
      domainScores: evaluated.domainScores,
      doActions: evaluated.doActions,
      avoidActions: evaluated.avoidActions,
      luckyElementTip: evaluated.luckyElementTip,
      tip: evaluated.tip,
    };
  });

  const bestMonths = [...monthlyRhythm].sort((a, b) => b.score - a.score).slice(0, 3).map((m) => `${m.monthName}(${m.ganZhi})`);
  const cautionMonths = [...monthlyRhythm].sort((a, b) => a.score - b.score).slice(0, 2).map((m) => `${m.monthName}(${m.ganZhi})`);

  const tyGanProfile = TEN_GOD_ANNUAL_DB[tyGanTenGod] || TEN_GOD_ANNUAL_DB["正印"];
  const tyZhiProfile = TEN_GOD_ANNUAL_DB[tyZhiTenGod] || TEN_GOD_ANNUAL_DB["正印"];
  const tyInteractionHead = natalInteractions[0] || "原局四柱與今年地支平順過渡，無劇烈刑沖";

  const annualTransit: AnnualTransitProfile = {
    year: targetYearVal,
    ganZhi: targetYearGZ,
    naYin: SIXTY_JIAZI_DB[targetYearGZ]?.naYin || "流年納音",
    ganTenGod: tyGanTenGod,
    zhiTenGod: tyZhiTenGod,
    favorability: tyFavorability,
    score: tyScore,
    activeDaYunGanZhi: activeDyForTarget?.ganZhi,
    daYunResonance,
    natalInteractions,
    summary: `${targetYearVal}【${targetYearGZ}】年主軸為「${tyGanProfile.yearTag}」：天干走【${tyGanTenGod}（${tyGanEl}）】、地支坐【${tyZhiTenGod}（${tyZhiEl}）】，整體對你屬於「${tyFavorability}（${tyScore}分）」。${
      tyFavorability === "喜用順風"
        ? tyGanProfile.favorablePlay
        : tyFavorability === "忌神考驗"
        ? tyGanProfile.cautionPlay
        : tyGanProfile.neutralPlay
    }`,
    opportunities: `全年順風高峰落在【${bestMonths.join("、")}】，搭配【${tyGanTenGod}×${tyZhiTenGod}】雙重氣場：${tyGanProfile.careerFocus}；財務面宜${tyZhiProfile.wealthFocus}。`,
    risks: `節奏波動較大月份為【${cautionMonths.join("、")}】，且原局引動「${tyInteractionHead}」；今年切記：${tyGanProfile.cautionPlay}`,
    monthlyRhythm,
  };

  // Six-Facet Comprehensive BaZi Commentary (性格 / 事業 / 財富 / 感情 / 健康養生 / 大運節律)
  const dominantElEntry = (Object.entries(elements) as [ElementName, { count: number; weight: number; pct: number }][]).sort(
    (a, b) => b[1].weight - a[1].weight || b[1].pct - a[1].pct
  )[0];
  const weakestElEntry = (Object.entries(elements) as [ElementName, { count: number; weight: number; pct: number }][]).sort(
    (a, b) => a[1].weight - b[1].weight || a[1].pct - b[1].pct
  )[0];
  const healthMap: Record<ElementName, string> = {
    木: "肝膽、筋骨、視力疲勞與情緒舒展",
    火: "睡眠節律、情緒張力與用腦過度疲勞（僅供日常起居參考，非醫療建議）",
    土: "脾胃消化、代謝濕氣與規律飲食節奏",
    金: "呼吸系統、鼻喉過敏、皮膚與肩頸緊繃",
    水: "腎氣泌尿、下肢循環、耳鳴與熬夜透支",
  };
  const peakDy = daYun.find((d) => d.favorability === "喜用") || daYun[2] || daYun[0];
  const spouseHiddenTg = pillars[2].hiddenStems[0]?.tenGod || "比肩";
  const hasPeach = uniqueShenSha.some((s) => s.name.includes("桃花"));
  const hasTianYi = uniqueShenSha.some((s) => s.name.includes("天乙"));

  const dmEd = getDayMasterEditorial(dayGan);
  const patEd = getPatternEditorial(pattern.name);
  const xiDaYunCount = daYun.filter((d) => d.favorability === "喜用").length;
  const jiDaYunCount = daYun.filter((d) => d.favorability === "忌神").length;
  const hasClash = interactions.some((i) => i.includes("沖") || i.includes("刑"));
  const dayBranchClashed = interactions.some(
    (i) => i.includes("日") && (i.includes("沖") || i.includes("刑") || i.includes("害"))
  );
  const hasRelTensionStar = uniqueShenSha.some(
    (s) => s.name === "陰差陽錯" || s.name === "孤鸞煞"
  );
  const zeroElCount = elementKeys.filter((e) => elements[e].pct === 0).length;
  const hasWealthStar = activePillars.some((p) => p.tenGod.includes("財"));

  const facetCommentaries: BaziFacetItem[] = [
    {
      key: "personality",
      title: "性格心性與處事底色",
      score: Math.min(
        92,
        Math.max(
          36,
          60 +
            (strengthScore >= 38 && strengthScore <= 66 ? 8 : strengthScore < 24 || strengthScore > 76 ? -8 : -2) +
            (deDiCount >= 2 ? 6 : deDiCount === 0 ? -7 : 0) +
            (deLing ? 4 : -3) -
            (hasClash ? 7 : 0) +
            (hasTianYi ? 5 : 0)
        )
      ),
      badge: `${pillars[2].ganZhi}日柱 · ${dmEd.archetype}`,
      analysis: `以【${dayGan}${dmEl}】立命、呈「${strengthLabel}・${pattern.name}」結構（日主強弱 ${strengthScore}/100，${deLing ? "得月令生扶" : "月令未直接助旺"}）。${jiaziInfo ? `古籍評【${pillars[2].ganZhi}】日柱：${jiaziInfo.classicalNote}` : ""} 四柱天干透【${[pillars[0].tenGod, pillars[1].tenGod, pillars[3].tenGod].join("、")}】，表面處事帶有${pillars[1].tenGod}作風，內心底層則受${pillars[3].tenGod}思維牽引。`,
      pros: `${dmEd.gift}`,
      cons: `${dmEd.shadow}`,
      verdict: `直斷：${dmEd.bottomLine}`,
      advice: isStrong
        ? `你能量底盤厚、主見硬，最該把銳氣投向高門檻作品與開疆任務，少在日常小事上跟人爭輸贏。`
        : `你心思細、觀察深，勝在借勢協作與精準切入；切忌為了證明自己而把所有責任硬扛上身。`,
      basis: `日柱${pillars[2].ganZhi}(${pillars[2].naYin})｜強弱 ${strengthScore} 分`,
    },
    {
      key: "career",
      title: "事業格局與職場賽道",
      score: Math.min(
        92,
        Math.max(
          36,
          58 +
            (patternAudit.grade === "清純成格" ? 12 : patternAudit.grade === "成格帶救" ? 3 : -10) +
            (["正官格", "七殺格", "食神格", "偏財格", "建祿格"].includes(pattern.name) ? 6 : 0) +
            (activeDyForTarget?.favorability === "喜用" ? 8 : activeDyForTarget?.favorability === "忌神" ? -8 : 0) -
            (hasClash ? 5 : 0)
        )
      ),
      badge: `${pattern.name} · 月令${monthZhi}`,
      analysis: `${pattern.desc} ${dmEd.careerTruth} 原局${hasTianYi ? "帶天乙貴人，關鍵轉折點容易獲得前輩或高層資源拉一把；" : "天乙貴人不顯，靠的是硬底子實力與長期履約口碑，別指望走捷徑或靠人情；"}時干【${pillars[3].tenGod}】定調中晚年事業歸宿，優先深耕【${xiYong.join("、")}】產業。`,
      pros: `${patEd.upside}`,
      cons: `${patEd.downside}`,
      verdict: `${patEd.verdict}`,
      advice: `與其盲目跳槽換環境，不如直接圍繞「${pattern.name}」打造可複製的方法論或獨立作品集，議價權才會翻倍。`,
      basis: pattern.basis,
    },
    {
      key: "wealth",
      title: "財富格局與理財節奏",
      score: Math.min(
        92,
        Math.max(
          34,
          56 +
            (hasWealthStar ? 9 : -4) +
            (isStrong ? 7 : strengthScore < 34 ? -8 : -1) +
            (xiDaYunCount - jiDaYunCount) * 3 +
            (hasClash ? -5 : 2)
        )
      ),
      badge: isStrong ? "身強任財・主動創富" : "身弱借勢・系統蓄財",
      analysis: `原局五行【${dominantElEntry?.[0]}】最旺（${dominantElEntry?.[1].pct}%）、【${weakestElEntry?.[0]}】最弱（${weakestElEntry?.[1].pct}%）。${dmEd.moneyTruth} ${isStrong ? "身強能承受較高市場波動，逢喜用財星與食傷歲運具備拉開資產級距的爆發力。" : "身偏弱代表財來時容易伴隨極大工作負荷或情緒壓力，切忌單兵高槓桿硬拚，靠團隊分潤、專業訂閱與長期定投反而留得住大錢。"}`,
      pros: hasWealthStar
        ? `命局自帶財星氣機且${isStrong ? "身強能承財" : "懂得精算現金流"}，只要踩對【${xiYong.join("、")}】行業，變現效率不差。`
        : `雖非單純靠財星露白之局，但可憑「專業壁壘／權責定價」換取高毛利收入，反而較少捲入低價紅海。`,
      cons: isStrong
        ? `最怕順風年自信過頭、盲目擴張或替人扛風險，賺得快但守不住淨利。`
        : `最怕「見財心急、硬扛超額槓桿」，一旦遇忌神【${jiShen[0]}】年份，資金鏈與體力會同時吃緊。`,
      verdict: `直斷：${isStrong ? "你能賺波段大錢，但必須用冷酷分帳強制鎖利" : "你的大財在系統與長期複利，絕不碰高槓桿短線博弈"}。`,
      advice: `嚴守「喜用【${xiYong.join("、")}】年份放大底倉、忌神【${jiShen[0]}】年份現金為王」鐵律。`,
      basis: `喜用神【${xiYong.join("、")}】｜忌神【${jiShen.join("、")}】`,
    },
    {
      key: "relationship",
      title: "感情婚姻與伴侶互動",
      score: Math.min(
        92,
        Math.max(
          34,
          65 -
            (dayBranchClashed ? 14 : hasClash ? 6 : 0) +
            (hasTianYi ? 7 : 0) +
            (["正財", "正官", "食神", "正印"].includes(spouseHiddenTg)
              ? 6
              : ["七殺", "傷官", "劫財"].includes(spouseHiddenTg)
              ? -6
              : 0) -
            (hasRelTensionStar ? 8 : 0)
        )
      ),
      badge: `夫妻宮${dayZhi}（坐${spouseHiddenTg}）`,
      analysis: `日支【${dayZhi}】夫妻宮藏干主氣為【${spouseHiddenTg}】，${dmEd.loveTruth} ${hasPeach ? "原局帶桃花氣息，異性緣與社交魅力強，但也容易吸引來意不明的曖昧消耗；" : "感情偏慢熱務實、寧缺勿濫，但有時顯得太理智或被動；"}${interactions.length > 0 ? `地支見【${interactions.join("、")}】，代表相處張力鮮明、觀點磨合較直接。` : "地支無烈沖，感情底盤偏向細水長流。"}`,
      pros: `對認定的對象願意付出實際承擔，重信用與長遠穩定，並非兒戲型伴侶。`,
      cons: hasClash
        ? `原局地支帶刑沖張力，吵架時容易嘴硬或冷戰拉鋸，若雙方不願各退一步，小矛盾容易被放大成信任裂痕。`
        : `雖無劇烈硬沖，但若陷入日常疲態或各自悶著不講真實需求，容易從親密伴侶退化成室友。`,
      verdict: `直斷：選伴侶別只看當下心動，務必看對方是否具【${xiYong.join("或")}】五行互補特質、且吵架時能就事論事。`,
      advice: `金錢分工、生活邊界與情緒緩衝機制務必事前攤開講明，別等踩雷才翻舊帳。`,
      basis: `日支${dayZhi}藏干【${pillars[2].hiddenStems.map((h) => h.gan).join("")}】`,
    },
    {
      key: "health",
      title: "體質養生與《窮通》調候",
      score: Math.min(
        90,
        Math.max(
          36,
          Math.round(
            72 -
              Math.max(0, ((dominantElEntry?.[1].pct ?? 20) - 26) * 0.7) -
              zeroElCount * 5 +
              ((elements[xiYong[0]]?.pct ?? 0) >= 12 ? 6 : -5) -
              (hasClash ? 5 : 0)
          )
        )
      ),
      badge: `${getSeasonKey(monthZhi)}月調候 · 補${xiYong[0]}`,
      analysis: `依《窮通寶典》：${tiaoHou.text} 從五行結構直看，命局【${dominantElEntry?.[0]}】偏亢（${dominantElEntry?.[1].pct}%）而【${weakestElEntry?.[0]}】最虛（${weakestElEntry?.[1].pct}%），長期高壓下會優先反映在「${healthMap[weakestElEntry?.[0] as ElementName] || "代謝與免疫"}」與「${healthMap[dominantElEntry?.[0] as ElementName] || "神經緊繃"}」。`,
      pros: `只要作息與運動節律一拉回正軌，身體自癒與精力反彈速度相當快。`,
      cons: `${(dominantElEntry?.[1].pct ?? 0) >= 35 ? `五行【${dominantElEntry?.[0]}】過重失衡明確，` : ""}最忌長期熬夜、靠咖啡因硬撐與累積悶氣，往往等到關鍵衝刺期才突然病倒拖慢進度。`,
      verdict: `直斷：這張盤的體力就是你的本金——每週少熬兩次夜，比買任何補品或風水擺件都直接改運。`,
      advice: `優先照護【${weakestElEntry?.[0]}】與【${dominantElEntry?.[0]}】對應臟腑，空間適度補入【${xiYong.join("、")}】色系與自然光。`,
      basis: `最旺${dominantElEntry?.[0]}(${dominantElEntry?.[1].pct}%) / 最弱${weakestElEntry?.[0]}(${weakestElEntry?.[1].pct}%)`,
    },
    {
      key: "luckRhythm",
      title: "大運起伏與黃金節點",
      score: Math.min(92, Math.max(34, 58 + xiDaYunCount * 5 - jiDaYunCount * 4)),
      badge: peakDy ? `高峰運：${peakDy.ganZhi}（${peakDy.startAge}-${peakDy.endAge}歲）` : "大運平穩推進",
      analysis: `八步十年大運裡，你握有 ${xiDaYunCount} 步「喜用順風運」、但也必須走過 ${jiDaYunCount} 步「忌神考驗運」。其中【${peakDy?.ganZhi || ""}大運（${peakDy?.startAge}–${peakDy?.endAge} 歲，${peakDy?.startYear}–${peakDy?.endYear}）】最貼合喜用，是決定人生資產與社會位階上限的黃金十年。`,
      pros: xiDaYunCount >= 3
        ? `喜用大運數量充裕（共 ${xiDaYunCount} 步），一生不止一次翻盤與躍升窗口，後勁紮實。`
        : `雖然純順風大運較集中（${xiDaYunCount} 步），但代表只要精準押中高峰十年，照樣能一舉定局。`,
      cons: jiDaYunCount >= 3
        ? `忌神歷練運偏多（${jiDaYunCount} 步），代表人生絕非一路躺贏，逆風期若心態崩盤或胡亂加槓桿，代價會非常痛。`
        : `順風期較長時容易生出安逸惰性，若不在好運時把錢與技能鎖成硬資產，轉運交接期會特別措手不及。`,
      verdict: `直斷：好運是用來『放大槓桿與鎖定資產』，壞運是用來『打磨系統與活下來』——千萬別把節奏做反。`,
      advice: `對照下方大運時間軸，提前 2 年為【${peakDy?.ganZhi || "下一高峰運"}】儲備核心技能、信用與現金籌碼。`,
      basis: `八步大運起運排盤（${input.gender === "male" ? "乾造" : "坤造"}順逆）`,
    },
  ];

  return {
    solarText: `${solar.getYear()}年${solar.getMonth()}月${solar.getDay()}日 ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    lunarText: toTraditionalDaoistText(`${lunar.getYearInGanZhi()}年 ${lunar.getMonthInChinese()}月${lunar.getDayInChinese()} ${lunar.getTimeZhi()}時`),
    zodiac:
      ({
        子: "鼠", 丑: "牛", 寅: "虎", 卯: "兔", 辰: "龍", 巳: "蛇",
        午: "馬", 未: "羊", 申: "猴", 酉: "雞", 戌: "狗", 亥: "豬",
      }[yearZhi] || toTraditionalDaoistText(lunar.getYearShengXiao())),
    jieQiContext: `${toTraditionalDaoistText(prevJie?.getName() || "節氣")}後 · 距${toTraditionalDaoistText(nextJie?.getName() || "下節氣")}`,
    trueSolar,
    pillars,
    threePillarsExtra,
    dayXunKong,
    mangPaiWork,
    daoistProfile,
    tenGodDistribution,
    startLuckInfo,
    historicalDst,
    secondLevelOnset,
    annualTransit,
    monthCommander,
    patternAudit,
    classicalCombos,
    dayNaYinDetail,
    spousePalaceInsight,
    wealthMonetization,
    dayMaster: {
      gan: dayGan,
      element: dmEl,
      polarity: GAN_POLARITY[dayGan],
      strengthScore,
      strengthLabel,
      deLing,
      deDiCount,
      deShiCount,
      patternName: pattern.name,
      xiYong,
      jiShen,
      tiaoHou: tiaoHou.text,
    },
    elements,
    hourPillarExcluded: isUnknownTime || undefined,
    branchInteractions: interactions,
    dayPillarHighlight: jiaziInfo
      ? {
          archetype: jiaziInfo.archetype,
          specialTags: jiaziInfo.specialTags,
          classicalNote: jiaziInfo.classicalNote,
        }
      : undefined,
    facetCommentaries,
    shenSha: uniqueShenSha,
    citations,
    daYun,
    fortuneKLine,
    siheAudit: evaluateBaziSihe({
      dayElement: dmEl,
      monthBranch: pillars[1]?.zhi || "寅",
      strengthLabel,
      strengthScore,
      patternName: pattern.name,
      xiYong,
      jiShen,
      elements,
    }),
    classicalCanon: (() => {
      const monthBranch = pillars[1]?.zhi || "寅";
      const hourBranch = pillars[3]?.zhi || "子";
      const allStemsAndHidden = pillars.flatMap((p) => [p.gan, ...p.hiddenStems.map((h) => h.gan)]);
      const qt = auditQiongtongAndDitiansui({
        dayMaster: dayGan,
        monthBranch,
        allStemsAndHidden,
      });
      const sm = lookupSanmingRishi(dayGan, hourBranch);
      if (!qt) return undefined;
      return {
        qiongtongGrade: qt.grade,
        qiongtongVerdict: qt.verdict,
        presentStems: qt.presentStems,
        missingStems: qt.missingStems,
        ditiansuiQuote: qt.ditiansui.originalVerse,
        sanmingHourTitle: sm ? `${sm.dayStem}${sm.hourBranch}時・${sm.classicalPattern}` : undefined,
        sanmingHourVerse: sm?.classicalQuote,
      };
    })(),
    lateZiAlternative:
      hour === 23
        ? (() => {
            const altEc = Solar.fromYmdHms(year, month, day, hour, minute, 0)
              .getLunar()
              .getEightChar();
            altEc.setSect(2);
            const altDayGan = altEc.getDayGan();
            const altDayZhi = altEc.getDayZhi();
            const altTimeGan = altEc.getTimeGan();
            const altTimeZhi = altEc.getTimeZhi();
            return {
              dayGanZhi: `${altDayGan}${altDayZhi}`,
              timeGanZhi: `${altTimeGan}${altTimeZhi}`,
              dayMasterGan: altDayGan,
              dayMasterElement: GAN_ELEMENT[altDayGan],
              note: `本盤依 BaziQA v2.3.0 與紫微斗數標準採「23:00 子初換日（日柱 ${dayGan}${dayZhi}）」；若採傳統夜子不換日派（day_kept_at_23h），日柱為「${altDayGan}${altDayZhi}（${altDayGan}${GAN_ELEMENT[altDayGan]}日主）」、時柱為「${altTimeGan}${altTimeZhi}」，建議搭配過往流年事件交互校驗。`,
            };
          })()
        : undefined,
    adjacentHourAudit: (() => {
      const baseMs = Date.UTC(year, month - 1, day, hour, minute, 0);
      const calcOffset = (deltaHours: number, label: string) => {
        const d = new Date(baseMs + deltaHours * 3600 * 1000);
        const sObj = Solar.fromYmdHms(
          d.getUTCFullYear(),
          d.getUTCMonth() + 1,
          d.getUTCDate(),
          d.getUTCHours(),
          d.getUTCMinutes(),
          0
        );
        const eObj = sObj.getLunar().getEightChar();
        eObj.setSect(1);
        const dGan = eObj.getDayGan();
        const dZhi = eObj.getDayZhi();
        const tGan = eObj.getTimeGan();
        const tZhi = eObj.getTimeZhi();
        return {
          label,
          shichen: `${tZhi}時`,
          dayGanZhi: `${dGan}${dZhi}`,
          hourGanZhi: `${tGan}${tZhi}`,
          hourTenGod: getTenGod(dGan, tGan),
          dayChanged: `${dGan}${dZhi}` !== `${dayGan}${dayZhi}`,
        };
      };
      // Nearest odd-hour boundary (1, 3, 5, ..., 23:00)
      const totalMins = hour * 60 + minute;
      const offsetFromOdd = ((totalMins - 60) % 120 + 120) % 120;
      const minutesToBoundary = Math.min(offsetFromOdd, 120 - offsetFromOdd);
      const isBoundarySensitive =
        minutesToBoundary <= 20 || Math.abs(trueSolar.totalOffsetMin) >= 15 || Boolean(isUnknownTime);
      const boundaryNote = isUnknownTime
        ? "出生時辰未確定，以下提供早／本／晚三時辰對照，可依自身晚年規劃、子女緣與個性細節反推校準。"
        : minutesToBoundary <= 20
        ? `真太陽時距相鄰時辰交界僅約 ${minutesToBoundary} 分鐘（屬時辰邊界敏感帶），建議同時檢視相鄰時柱與過往事件印證。`
        : Math.abs(trueSolar.totalOffsetMin) >= 15
        ? `出生地經度與均時差合計偏移 ${trueSolar.totalOffsetMin >= 0 ? "+" : ""}${trueSolar.totalOffsetMin} 分鐘，已依真太陽時自動歸位至「${timeZhi}時」。`
        : `真太陽時落於「${timeZhi}時」中段（距交界 ${minutesToBoundary} 分鐘），時柱穩定度高。`;
      const prev = calcOffset(-2, "早一時辰");
      const current = calcOffset(0, "本盤時辰");
      const next = calcOffset(2, "晚一時辰");
      return {
        isBoundarySensitive,
        minutesToBoundary,
        boundaryNote,
        prev,
        current: {
          label: current.label,
          shichen: current.shichen,
          dayGanZhi: current.dayGanZhi,
          hourGanZhi: current.hourGanZhi,
          hourTenGod: current.hourTenGod,
        },
        next,
      };
    })(),
  };
}
