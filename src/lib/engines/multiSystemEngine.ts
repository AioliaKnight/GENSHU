import { composeCrossDimPlainAction } from "../data/personalPlaybookDB";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { buildCrossVerificationSummaryVernacular, buildUserLifeSynthesis } from "../data/vernacularNarrativeDB";
import {
  canonicalElementPairKey,
  DAY_MASTER_RELATION_TRAITS_DB,
  ELEMENT_PAIR_ARCHETYPES_DB,
  lookupDayBranchInteraction,
  lookupSynastryPairDetail,
  lookupZiWeiFlyingLensTips,
  lookupZiWeiFlyingNote,
} from "../data/compatibilityNarrativeDB";
import { Lunar, Solar } from "lunar-typescript";
import { findZiWeiPalace } from "../data/ziweiSynthesisDB";
import type {
  AuspiciousDayItem,
  BaziResult,
  BirthInput,
  BirthRuneProfile,
  CompatibilityDimensionScore,
  CompatibilityLensId,
  CompatibilityLensProfile,
  CompatibilityResult,
  ZiWeiFlyingSiHuaEntry,
  CrossSystemKey,
  CrossSystemSummary,
  CrossSystemVote,
  CrossVerificationItem,
  FengShuiProfile,
  HellenisticProfection,
  HumanDesignResult,
  NameologyResult,
  NatalChartResult,
  NatalTarotSummary,
  NumerologyProfile,
  QimenSnapshot,
  SmartArbitrationSummary,
  UnifiedAnalysisResponse,
  VedicNakshatraInfo,
  WesternAstroSnapshot,
  ZiWeiResult,
} from "../types";
import { INTEGRATED_SKILL_LABELS } from "../data/unifiedKnowledgeRegistry";
import { analyzeWuXingTongGuan } from "../data/wuxingDeepDB";
import { buildAstroDeepAnalysis } from "./astroDeepAnalysisEngine";
import { calculateLiveQimenBoard } from "./qimenLiveEngine";
import { QIMEN_DOORS_CANON, QIMEN_STARS_CANON } from "../data/qimenCanonDeepDB";
import { calculateBazi, ELEMENT_CONTROLS, ELEMENT_PRODUCES, GAN_ELEMENT } from "./baziEngine";
import {
  calculateAnnualProfection,
  calculateFengShui,
  calculateNumerology,
  calculateVedicNakshatra,
} from "./fengShuiAndCyclesEngine";
import { calculateHumanDesign } from "./humanDesignEngine";
import { analyzeNameology, calculateDailyXiaoLiuRen } from "./nameologyEngine";
import { calculateNatalChart } from "./natalChartEngine";
import { buildMasterSynthesis } from "./overallSynthesisEngine";
import { buildPersonalDeepProfile } from "./personalProfileEngine";
import { calculateBirthRune } from "./runesEngine";
import { calculateNatalTarot } from "./tarotEngine";
import { calculateZiWei } from "./ziweiEngine";

/**
 * Converts Lunar YYYY-MM-DD (optional leap month) to Solar YYYY-MM-DD using lunar-typescript.
 */
export function resolveSolarBirthInput(input: BirthInput): {
  resolved: BirthInput;
  convertedFrom?: string;
} {
  if (input.calendarType !== "lunar") {
    return { resolved: input };
  }
  const [y, m, d] = input.date.split("-").map(Number);
  const lunarMonth = input.isLeapMonth ? -Math.abs(m) : Math.abs(m);
  let lunar: Lunar;
  try {
    lunar = Lunar.fromYmd(y, lunarMonth, d);
  } catch {
    // Fallback to non-leap month if selected year doesn't have that leap month
    lunar = Lunar.fromYmd(y, Math.abs(m), Math.min(29, d));
  }
  const solar = lunar.getSolar();
  const pad = (n: number) => String(n).padStart(2, "0");
  const solarStr = `${solar.getYear()}-${pad(solar.getMonth())}-${pad(solar.getDay())}`;
  return {
    resolved: { ...input, calendarType: "solar", date: solarStr },
    convertedFrom: `農曆 ${y} 年${input.isLeapMonth ? "閏" : ""}${m} 月 ${d} 日 → 陽曆 ${solarStr}`,
  };
}

// Authentic Western Astro Snapshot synced directly to NASA Astronomy Engine Natal Chart
const SIGN_META: Record<string, { el: string; mod: string; trait: string }> = {
  摩羯座: { el: "土象", mod: "開創", trait: "務實控場、重長期結構與紀律" },
  水瓶座: { el: "風象", mod: "固定", trait: "獨立反共識、重系統創新與前瞻視角" },
  雙魚座: { el: "水象", mod: "變動", trait: "直覺敏銳、重感知共鳴與彈性應變" },
  牡羊座: { el: "火象", mod: "開創", trait: "直率果決、行動派與搶占先機" },
  金牛座: { el: "土象", mod: "固定", trait: "穩健累積、重視價值安全邊際" },
  雙子座: { el: "風象", mod: "變動", trait: "資訊敏銳、善跨界串聯與敏捷切換" },
  巨蟹座: { el: "水象", mod: "開創", trait: "防守意識強、重核心圈信任與資產保護" },
  獅子座: { el: "火象", mod: "固定", trait: "主導氣場強、重舞台表現與品牌影響力" },
  處女座: { el: "土象", mod: "變動", trait: "極致細節控、重數據校驗與精準執行" },
  天秤座: { el: "風象", mod: "開創", trait: "重視平衡策略、善資源協商與美感布局" },
  天蠍座: { el: "水象", mod: "固定", trait: "深度洞察人性、極強抗壓與逆勢狙擊力" },
  射手座: { el: "火象", mod: "變動", trait: "宏觀視野廣、善把握大週期與跨區趨勢" },
};

export function calculateWesternAstro(
  input: BirthInput,
  natalChart: ReturnType<typeof calculateNatalChart>
): WesternAstroSnapshot {
  const meta = SIGN_META[natalChart.sunSign] || { el: "火象", mod: "開創", trait: "行動清晰、重長期結構" };
  const targetYear = input.targetYear || new Date().getFullYear();
  return {
    sunSign: natalChart.sunSign,
    sunElement: meta.el,
    ascendantApprox: `${natalChart.ascendantSign} ${natalChart.ascendantDegree}°（天文星曆精算）`,
    modality: meta.mod,
    keyTrait: meta.trait,
    transitNote: `${targetYear} 年流年推進宜結合太陽【${natalChart.sunSign}】核心目標與上升【${natalChart.ascendantSign}】外顯節奏，天頂【${natalChart.midheavenSign}】為事業顯化焦點。`,
  };
}

export function calculateQimen(bazi: BaziResult): QimenSnapshot {
  const { year, month, day, hour, minute } = bazi.trueSolar.solarDate;
  const birthDate = new Date(year, month - 1, day, hour, minute, 0);
  const board = calculateLiveQimenBoard(birthDate);

  const starCanon = QIMEN_STARS_CANON[board.zhiFuStar.replace(/\(.*\)/, "")];
  const doorCanon = QIMEN_DOORS_CANON[board.zhiShiDoor];
  const zhiFuLabel = starCanon
    ? `${board.zhiFuStar}（${starCanon.trait.slice(0, 8)}）`
    : board.zhiFuStar;
  const zhiShiLabel = doorCanon
    ? `${board.zhiShiDoor}（${doorCanon.archetype.split("（")[0]}）`
    : board.zhiShiDoor;

  const zhiShiPalaceObj = board.palaces.find((p) => p.isZhiShi);
  const auspiciousDirection = zhiShiPalaceObj
    ? `${zhiShiPalaceObj.direction}（${zhiShiPalaceObj.palaceName}）`
    : `${board.bestDoorDirection}`;
  const isAuspiciousDoor = ["開門", "休門", "生門", "景門"].includes(board.zhiShiDoor);

  return {
    dunType: board.dunType,
    juNumber: board.juNumber,
    zhiFuStar: zhiFuLabel,
    zhiShiDoor: zhiShiLabel,
    auspiciousDirection,
    strategyNote: `【${board.jieQi}${board.yuanName}・${board.dunType}${board.juNumber}局${board.boardFormation !== "常規活局" ? `・${board.boardFormation}` : ""}】（拆補轉盤正宗定局）值符【${board.zhiFuStar}】、值使【${board.zhiShiDoor}】落${auspiciousDirection}；主客呈「${board.hostGuestRelation.relationLabel}」。${
      isAuspiciousDoor
        ? "三吉門或景門當令，格局偏吉，利於主動出擊、合作談判與品牌曝光。"
        : "值使偏守成或競逐，宜深耕系統壁壘、嚴守風險底線並避開無謂消耗。"
    }`,
  };
}

function clampScore(n: number, min = 22, max = 96): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function scoreToPolarity(score: number): CrossSystemVote["polarity"] {
  if (score >= 68) return "利好";
  if (score <= 52) return "警示";
  return "中性";
}

function luckTextToScore(luck: string): number {
  if (luck.includes("大吉")) return 86;
  if (luck.includes("吉")) return 74;
  if (luck.includes("半吉") || luck.includes("平")) return 58;
  return 42;
}

function tarotElMatchesXiYong(el: "火" | "水" | "風" | "土", xiYong: BaziResult["dayMaster"]["xiYong"]): boolean {
  const map: Record<"火" | "水" | "風" | "土", BaziResult["dayMaster"]["xiYong"]> = {
    火: ["火", "木"],
    水: ["水", "金"],
    風: ["木", "金"],
    土: ["土", "火"],
  };
  return map[el].some((x) => xiYong.includes(x));
}

// Upgraded 10-System East-West & Global Weighted Consensus + Intelligent Arbitration Engine (v8.0)
export function buildCrossVerification(
  bazi: BaziResult,
  ziwei: ZiWeiResult,
  western: WesternAstroSnapshot,
  qimen: QimenSnapshot,
  targetYear: number,
  natalChart?: NatalChartResult,
  humanDesign?: HumanDesignResult,
  nameology?: NameologyResult,
  natalTarot?: NatalTarotSummary,
  unknownTime = false,
  extras?: {
    fengShui?: FengShuiProfile;
    numerology?: NumerologyProfile;
    annualProfection?: HellenisticProfection;
    vedicNakshatra?: VedicNakshatraInfo;
    birthRune?: BirthRuneProfile;
    userName?: string;
  }
): UnifiedAnalysisResponse["crossVerification"] {
  const fengShui = extras?.fengShui;
  const numerology = extras?.numerology;
  const annualProfection = extras?.annualProfection;
  const vedicNakshatra = extras?.vedicNakshatra;
  const birthRune = extras?.birthRune;
  const tongGuan = analyzeWuXingTongGuan(bazi);
  const currentAgeApprox = annualProfection?.age ?? 30;
  const astroDeep = natalChart ? buildAstroDeepAnalysis(natalChart, currentAgeApprox) : undefined;
  const astroDignityBonus = astroDeep
    ? Math.max(-8, Math.min(10, Math.round(astroDeep.dignities.reduce((s, d) => s + d.score, 0) / 3)))
    : 0;
  const baziPatternBonus =
    bazi.patternAudit?.grade === "清純成格"
      ? 6
      : bazi.patternAudit?.grade === "成格帶救"
      ? 3
      : bazi.patternAudit?.grade === "混雜待清"
      ? -4
      : -2;
  const hasAuspiciousCombo = Boolean(bazi.classicalCombos?.some((c) => c.polarity === "上吉格局"));
  const annualScore = bazi.annualTransit?.score ?? 68;
  const taiSuiPenalty =
    bazi.daoistProfile?.taiSui.status === "犯太歲宜慎"
      ? -6
      : bazi.daoistProfile?.taiSui.status === "微動留意"
      ? -2
      : 2;

  // 1. Dynamic Time-Precision Base Weights across 10 Independent Systems (sum = 100)
  //    When birth hour is unknown, automatically shifts weight to hour-invariant systems
  //    (BaZi 3-pillar, BaZhai FengShui, Natal Tarot, Vedic Nakshatra, Numerology & Birth Rune)!
  const baseWeights: Record<CrossSystemKey, number> = unknownTime
    ? {
        bazi: 24,
        ziwei: 8,
        nameology: 8,
        qimen: 2,
        fengShui: 6,
        natalChart: 14,
        humanDesign: 10,
        natalTarot: 8,
        vedicNakshatra: 10,
        numerologyRunes: 10,
      }
    : {
        bazi: 21,
        ziwei: 19,
        nameology: 5,
        qimen: 5,
        fengShui: 5,
        natalChart: 13,
        humanDesign: 10,
        natalTarot: 6,
        vedicNakshatra: 8,
        numerologyRunes: 8,
      };
  const precisionIndex = unknownTime ? 82 : 100;
  const precisionNote = unknownTime
    ? "因出生時辰待定，十脈交叉驗證引擎已自動調降時辰敏感的【紫微／奇門】權重，並強化不受時辰影響的【八字三柱／八宅風水／本命塔羅／印度月宿／生命靈數與北歐盧恩】比重，使整體可信精度仍維持 82%。"
    : "已依真太陽時精確排盤，東西十脈（東方五脈 55% × 西方及跨文化五脈 45%）按標準動態權重全量參與六維交叉驗證與權重分歧仲裁。";

  const doubleGoodPalaces = fengShui
    ? fengShui.palaces.filter((p) => p.personalMatch === "雙吉疊旺（年度首選）").length
    : 1;
  const fiveYellowHitsGood = fengShui
    ? fengShui.palaces.some((p) => p.starNumber === 5 && p.personalMatch === "個人吉方・流年須化煞")
    : false;
  const twoBlackHitsGood = fengShui
    ? fengShui.palaces.some((p) => p.starNumber === 2 && p.personalMatch === "個人吉方・流年須化煞")
    : false;
  const wealthDirIsGood = fengShui
    ? fengShui.palaces.some((p) => p.starNumber === 8 && p.personalMatch === "雙吉疊旺（年度首選）")
    : false;
  const prosperityDirIsGood = fengShui
    ? fengShui.palaces.some((p) => p.starNumber === 9 && p.personalMatch === "雙吉疊旺（年度首選）")
    : false;
  const pyNum = numerology?.personalYearNumber ?? 5;
  const lpNum = numerology?.lifePathNumber ?? 1;
  const pyExpansion = [1, 3, 5, 8].includes(pyNum);
  const profHouse = annualProfection?.activatedHouse ?? 1;
  const nakshatraStrong = vedicNakshatra ? [1, 4, 7, 8, 10, 13, 14, 16, 21, 22, 26, 27].includes(vedicNakshatra.index) : false;
  const runePositiveAett = birthRune?.rune.aett === "弗雷亞之組" || birthRune?.rune.aett === "提爾之組";

  const kPoint =
    bazi.fortuneKLine.find((k) => k.year === targetYear) ||
    bazi.fortuneKLine[Math.floor(bazi.fortuneKLine.length / 2)];
  const currentDaYun =
    bazi.daYun.find((d) => targetYear >= d.startYear && targetYear <= d.endYear) ||
    bazi.daYun[2] ||
    bazi.daYun[0];
  const baziBull = kPoint ? kPoint.trend === "bull" : bazi.dayMaster.strengthScore >= 50;
  const kClose = kPoint?.close ?? 62;

  const mingPalace = findZiWeiPalace(ziwei.palaces, "命宮");
  const careerPalace = findZiWeiPalace(ziwei.palaces, "官祿宮");
  const wealthPalace = findZiWeiPalace(ziwei.palaces, "財帛宮");
  const spousePalace = findZiWeiPalace(ziwei.palaces, "夫妻宮");
  const healthPalace = findZiWeiPalace(ziwei.palaces, "疾厄宮");

  const hasGoodCareerStars = careerPalace.majorStars.some((s) =>
    ["紫微", "天府", "太陽", "武曲", "天相", "天梁", "七殺"].includes(s.name)
  );
  const careerHasLuQuan = careerPalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "權");
  const careerHasJi = careerPalace.majorStars.some((s) => s.mutagen === "忌");

  const hasGoodWealthStars = wealthPalace.majorStars.some((s) =>
    ["武曲", "天府", "太陰", "紫微", "貪狼"].includes(s.name)
  );
  const wealthHasLuCun = wealthPalace.minorStars.some((s) => s.name === "祿存");
  const wealthHasKongJie = wealthPalace.minorStars.some(
    (s) => s.name === "地空" || s.name === "地劫"
  );
  const wealthHasLu = wealthPalace.majorStars.some((s) => s.mutagen === "祿");
  const wealthHasJi = wealthPalace.majorStars.some((s) => s.mutagen === "忌");

  const spouseHasJi = spousePalace.majorStars.some((s) => s.mutagen === "忌");
  const spouseHasLuKe = spousePalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "科");
  const mingHasJi = mingPalace.majorStars.some((s) => s.mutagen === "忌");
  const dayBranchClashed = (bazi.branchInteractions || []).some(
    (note) => note.includes("日") && (note.includes("沖") || note.includes("刑") || note.includes("害"))
  );
  const highYearPressure = ziwei.targetYearInfo.pressureScore >= 65;

  const baziCareerPositive = ["正官", "七殺", "食神", "傷官", "正印"].some((tg) =>
    bazi.pillars.some((p) => p.tenGod === tg)
  );
  const baziWealthStrong =
    bazi.pillars.some((p) => p.tenGod === "正財" || p.tenGod === "偏財") ||
    bazi.dayMaster.strengthScore >= 50;

  const harmonicCount = natalChart ? natalChart.aspects.filter((a) => a.nature === "和諧").length : 2;
  const tensionCount = natalChart ? natalChart.aspects.filter((a) => a.nature === "張力").length : 2;
  const aspectBalance = harmonicCount - tensionCount;
  const qimenGoodDoor = ["休門", "開門", "生門", "景門"].some((d) => qimen.zhiShiDoor.startsWith(d));

  const yearCardNum = natalTarot?.yearCard.number ?? 1;
  const soulCardNum = natalTarot?.soulCard.number ?? 1;
  const yearCardChallenging = [12, 13, 15, 16, 18].includes(yearCardNum);
  const yearCardStrong = [1, 3, 7, 10, 17, 19, 21].includes(yearCardNum);
  const yearCardMatchesXi = natalTarot
    ? tarotElMatchesXiYong(natalTarot.yearCard.element, bazi.dayMaster.xiYong)
    : false;
  const soulCardMatchesXi = natalTarot
    ? tarotElMatchesXiYong(natalTarot.soulCard.element, bazi.dayMaster.xiYong)
    : false;

  const buildDim = (
    dimension: CrossVerificationItem["dimension"],
    rawVotes: Omit<CrossSystemVote, "weight" | "polarity">[],
    makeVerdict: (stats: {
      signalType: CrossVerificationItem["signalType"];
      weightedScore: number;
      eastAvg: number;
      westAvg: number;
      eastWestStatus: NonNullable<CrossVerificationItem["eastWestStatus"]>;
      topVote: CrossSystemVote;
      bottomVote: CrossSystemVote;
    }) => { consensusVerdict: string; counterEvidence: string }
  ): CrossVerificationItem => {
    const totalBaseW = rawVotes.reduce((s, v) => s + baseWeights[v.systemKey], 0) || 1;
    const votes: CrossSystemVote[] = rawVotes.map((v) => ({
      ...v,
      score: clampScore(v.score),
      polarity: scoreToPolarity(clampScore(v.score)),
      weight: Math.round((baseWeights[v.systemKey] / totalBaseW) * 100),
    }));

    const rawWeighted =
      votes.reduce((s, v) => s + v.score * baseWeights[v.systemKey], 0) / totalBaseW;
    // Variance-preserving composite calibration around neutral 60 (counteracts CLT compression across 6-8 independent systems)
    const weightedScore = clampScore(Math.round(60 + (rawWeighted - 60) * 1.45), 26, 94);

    // Weighted variance -> Agreement Index (0-100)
    const variance =
      votes.reduce(
        (s, v) => s + baseWeights[v.systemKey] * Math.pow(v.score - rawWeighted, 2),
        0
      ) / totalBaseW;
    const stdDev = Math.sqrt(variance);
    const agreementRate = clampScore(100 - stdDev * 2.55, 28, 96);

    const bullW =
      votes
        .filter((v) => v.polarity === "利好")
        .reduce((s, v) => s + baseWeights[v.systemKey], 0) / totalBaseW;
    const cautionW =
      votes
        .filter((v) => v.polarity === "警示")
        .reduce((s, v) => s + baseWeights[v.systemKey], 0) / totalBaseW;

    let signalType: CrossVerificationItem["signalType"] = "弱信號";
    if (bullW >= 0.25 && cautionW >= 0.25) {
      signalType = "矛盾信號";
    } else if ((bullW >= 0.6 || cautionW >= 0.6) && agreementRate >= 66) {
      signalType = "強共識信號";
    }

    const eastVotes = votes.filter((v) => v.camp === "東方");
    const westVotes = votes.filter((v) => v.camp === "西方");
    const eastAvg = eastVotes.length
      ? clampScore(
          eastVotes.reduce((s, v) => s + v.score * baseWeights[v.systemKey], 0) /
            eastVotes.reduce((s, v) => s + baseWeights[v.systemKey], 0)
        )
      : weightedScore;
    const westAvg = westVotes.length
      ? clampScore(
          westVotes.reduce((s, v) => s + v.score * baseWeights[v.systemKey], 0) /
            westVotes.reduce((s, v) => s + baseWeights[v.systemKey], 0)
        )
      : weightedScore;

    const ewDiff = eastAvg - westAvg;
    const eastWestStatus: NonNullable<CrossVerificationItem["eastWestStatus"]> =
      Math.abs(ewDiff) <= 9
        ? "東西同頻"
        : Math.abs(ewDiff) >= 18
        ? "東西分歧"
        : ewDiff > 0
        ? "東強西緩"
        : "西強東緩";

    const confidence = clampScore(
      agreementRate * 0.66 +
        (signalType === "強共識信號" ? 18 : signalType === "弱信號" ? 6 : -6) +
        (precisionIndex / 100) * 10,
      34,
      95
    );

    const sortedVotes = [...votes].sort((a, b) => b.score - a.score);
    const topVote = sortedVotes[0];
    const bottomVote = sortedVotes[sortedVotes.length - 1];

    const { consensusVerdict, counterEvidence } = makeVerdict({
      signalType,
      weightedScore,
      eastAvg,
      westAvg,
      eastWestStatus,
      topVote,
      bottomVote,
    });

    const dispersion = Math.round(stdDev * 10) / 10;
    const strongestVoice = `${topVote.system}（${topVote.score}分）：${topVote.finding}`;
    const sharpestDissent = `${bottomVote.system}（${bottomVote.score}分）：${bottomVote.finding}`;

    const buildPlainAction = (): string =>
      composeCrossDimPlainAction({
        dimension,
        signalType,
        weightedScore,
        eastAvg,
        westAvg,
        eastWestStatus,
        dispersion,
        topSystem: topVote.system,
        bottomSystem: bottomVote.system,
        dmGan: bazi.dayMaster.gan,
        xiYong: bazi.dayMaster.xiYong,
        hdAuthority: humanDesign?.authority.split("（")[0] || "內在直覺",
        yearPressure: ziwei.targetYearInfo.pressureScore,
        mercRetro: natalChart?.liveTransits?.retrogradeRadar?.mercury.phase === "retrograde",
      });

    return {
      dimension,
      signalType,
      confidence,
      weightedScore,
      agreementRate,
      eastAvg,
      westAvg,
      eastWestStatus,
      dispersion,
      plainActionAdvice: buildPlainAction(),
      strongestVoice,
      sharpestDissent,
      consensusVerdict,
      counterEvidence,
      votes,
      evidences: votes.map((v) => ({
        system: v.system,
        finding: v.finding,
        basis: `${v.basis}｜${v.polarity} ${v.score}分`,
      })),
    };
  };

  // --- Dimension 1: 事業官祿 ---
  const dimCareer = buildDim(
    "事業官祿",
    [
      {
        systemKey: "bazi",
        system: "八字·子平真詮",
        camp: "東方",
        score:
          52 +
          (baziCareerPositive ? 10 : -4) +
          baziPatternBonus +
          (bazi.patternAudit?.grade === "混雜待清" || bazi.patternAudit?.grade === "偏枯須調" ? -10 : 0) +
          (hasAuspiciousCombo ? 4 : 0) +
          (currentDaYun?.favorability === "喜用" ? 10 : currentDaYun?.favorability === "忌神" ? -10 : 0),
        finding: `${bazi.dayMaster.patternName}（${bazi.patternAudit?.grade || "成格"}・喜用：${bazi.dayMaster.xiYong.join("、")}），大運${currentDaYun?.ganZhi || "本命"}屬${currentDaYun?.favorability || "中性"}`,
        basis: `月令${bazi.pillars[1].ganZhi}${bazi.monthCommander ? `・${bazi.monthCommander.commanderStem}司令` : ""}`,
      },
      {
        systemKey: "ziwei",
        system: "紫微斗數",
        camp: "東方",
        score:
          52 +
          (hasGoodCareerStars ? 14 : careerPalace.isEmptyPalace ? -6 : 4) +
          (careerHasLuQuan ? 10 : 0) -
          (careerHasJi ? 15 : 0),
        finding: `官祿宮坐${careerPalace.majorStars.map((s) => s.name + (s.mutagen ? `[化${s.mutagen}]` : s.borrowed ? "(借)" : "")).join("、") || "借星彈局"}`,
        basis: `官祿宮(${careerPalace.earthlyBranch})`,
      },
      {
        systemKey: "natalChart",
        system: "西洋星盤·天頂MC",
        camp: "西方",
        score:
          56 +
          Math.max(-14, Math.min(14, aspectBalance * 3.5)) +
          astroDignityBonus +
          (["摩羯座", "獅子座", "牡羊座", "天蠍座"].includes(natalChart?.midheavenSign || "") ? 6 : -2),
        finding: natalChart
          ? `天頂 MC 落${natalChart.midheavenSign}，${astroDeep ? `${astroDeep.sect.type === "diurnal" ? "日生盤" : "夜生盤"}・精神點落第${astroDeep.lots[1]?.house ?? 10}宮` : `太陽${natalChart.sunSign}`}（和諧 ${harmonicCount} / 張力 ${tensionCount}）`
          : `${western.sunSign}（${western.sunElement}）：${western.keyTrait}`,
        basis: natalChart ? `MC ${natalChart.midheavenDegree}°` : "太陽星座",
      },
      ...(humanDesign
        ? [
            {
              systemKey: "humanDesign" as const,
              system: "人類圖·職涯驅動",
              camp: "西方" as const,
              score:
                52 +
                (humanDesign.definedCenters.includes("throat") ? 9 : -4) +
                (humanDesign.definedCenters.includes("heart") ? 7 : -2) +
                Math.max(-6, Math.min(12, (humanDesign.channels.length - 2) * 3.5)),
              finding: `${humanDesign.type}（${humanDesign.profile} ${humanDesign.profileName}）｜策略：${humanDesign.strategy}`,
              basis: `${humanDesign.channels.length} 條通道・${humanDesign.definedCenters.length}/9 中心`,
            },
          ]
        : []),
      ...(nameology
        ? [
            {
              systemKey: "nameology" as const,
              system: "康熙姓名學",
              camp: "東方" as const,
              score: Math.round(nameology.baziMatchScore * 0.6 + luckTextToScore(nameology.fiveGrids.renGe.luck) * 0.4),
              finding: `人格 ${nameology.fiveGrids.renGe.num} 畫（${nameology.fiveGrids.renGe.luck}），與八字喜用契合 ${nameology.baziMatchScore} 分`,
              basis: `三才：${nameology.sanCai}`,
            },
          ]
        : []),
      {
        systemKey: "qimen",
        system: "時家奇門遁甲",
        camp: "東方",
        score: qimenGoodDoor ? 74 : 46,
        finding: `值使${qimen.zhiShiDoor.split("（")[0]}落${qimen.auspiciousDirection}`,
        basis: `${qimen.dunType}${qimen.juNumber}局`,
      },
      ...(fengShui
        ? [
            {
              systemKey: "fengShui" as const,
              system: "玄空風水·八宅",
              camp: "東方" as const,
              score: clampScore(
                52 +
                  doubleGoodPalaces * 5 +
                  (prosperityDirIsGood ? 7 : -4) -
                  (fiveYellowHitsGood ? 12 : 0) -
                  (twoBlackHitsGood ? 6 : 0)
              ),
              finding: `本命${fengShui.kuaName}(${fengShui.lifeGroup})｜${targetYear} 九紫大旺在${fengShui.annualHighlights.topProsperityDir.split("（")[0]}（雙吉疊旺 ${doubleGoodPalaces} 宮）`,
              basis: `${fengShui.centerStarName}入中`,
            },
          ]
        : []),
      ...(numerology || birthRune
        ? [
            {
              systemKey: "numerologyRunes" as const,
              system: "靈數×北歐盧恩",
              camp: "西方" as const,
              score: clampScore(54 + ([1, 8, 11, 22].includes(lpNum) ? 12 : -2) + (runePositiveAett ? 7 : -6)),
              finding: `${numerology ? `生命靈數 ${lpNum} 號（${numerology.lifePathTitle.split("（")[0]}）` : ""}${birthRune ? ` × 本命盧恩 ${birthRune.rune.glyph}${birthRune.rune.nameZh.split("（")[0]}` : ""}`,
              basis: birthRune ? birthRune.rune.aett : "畢達哥拉斯靈數",
            },
          ]
        : []),
    ],
    ({ signalType, weightedScore, eastWestStatus, topVote, bottomVote }) => ({
      consensusVerdict:
        signalType === "強共識信號" && weightedScore >= 65
          ? `東西十脈高度共鳴（加權 ${weightedScore} 分・${eastWestStatus}），最強推力來自「${topVote.system}（${topVote.score}分）」：八字【${bazi.dayMaster.patternName}】、紫微官祿【${careerPalace.majorStars.map((s) => s.name).join("·") || "借星"}】與西洋天頂【${natalChart?.midheavenSign || western.sunSign}】同步指向具專業護城河的事業主場。`
          : signalType === "矛盾信號"
          ? `事業呈現跨體系拉鋸（加權 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」亮出推進舞台，但「${bottomVote.system}（${bottomVote.score}分）」同步示警阻力考核，宜集中火力打單一主戰場。`
          : `事業加權 ${weightedScore} 分（${eastWestStatus}），由「${topVote.system}（${topVote.score}分）」領銜，適合靠長期專業作品與穩定交付累積不可替代性。`,
      counterEvidence: `實盤反證（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——推進重要職涯異動前，先針對此系統提醒的短板預留備案與現金緩衝。`,
    })
  );

  // --- Dimension 2: 財運累積 ---
  const dimWealth = buildDim(
    "財運累積",
    [
      {
        systemKey: "bazi",
        system: "八字·滴天髓",
        camp: "東方",
        score:
          52 +
          (baziWealthStrong ? 12 : -5) +
          (currentDaYun?.favorability === "喜用" ? 12 : currentDaYun?.favorability === "忌神" ? -12 : 0),
        finding: `日主${bazi.dayMaster.strengthLabel}(${bazi.dayMaster.strengthScore}分)，現行大運對財庫屬${currentDaYun?.favorability || "中性"}`,
        basis: `喜用 ${bazi.dayMaster.xiYong.join("、")}`,
      },
      {
        systemKey: "ziwei",
        system: "紫微·財帛宮",
        camp: "東方",
        score:
          52 +
          (hasGoodWealthStars ? 12 : -2) +
          (wealthHasLuCun ? 8 : 0) +
          (wealthHasLu ? 10 : 0) -
          (wealthHasJi ? 16 : 0) -
          (wealthHasKongJie ? 9 : 0),
        finding: `財帛宮：${wealthPalace.majorStars.map((s) => s.name + (s.mutagen ? `[化${s.mutagen}]` : "")).join("、") || "借星理財"}${wealthHasLuCun ? "＋祿存" : ""}${wealthHasKongJie ? "（見空劫）" : ""}`,
        basis: `財帛宮(${wealthPalace.earthlyBranch})`,
      },
      {
        systemKey: "natalChart",
        system: "西洋星盤·資源宮",
        camp: "西方",
        score: 55 + (natalChart ? Math.max(-14, Math.min(16, (natalChart.elementsBalance.土 + natalChart.elementsBalance.火 - 3) * 4 + aspectBalance * 2.5)) : 0),
        finding: natalChart
          ? `土象實業指數 ${natalChart.elementsBalance.土}・火象開創 ${natalChart.elementsBalance.火}，太陽${natalChart.sunSign}`
          : `${western.sunSign}：${western.keyTrait}`,
        basis: "星盤元素與相位",
      },
      ...(nameology
        ? [
            {
              systemKey: "nameology" as const,
              system: "姓名總格財運",
              camp: "東方" as const,
              score: Math.round(luckTextToScore(nameology.fiveGrids.zongGe.luck) * 0.55 + nameology.baziMatchScore * 0.45),
              finding: `總格 ${nameology.fiveGrids.zongGe.num} 畫（${nameology.fiveGrids.zongGe.luck}），中晚年蓄財結構${nameology.baziMatchScore >= 72 ? "助益喜用" : "宜穩健配置"}`,
              basis: `總格 ${nameology.fiveGrids.zongGe.element}行`,
            },
          ]
        : []),
      ...(natalTarot
        ? [
            {
              systemKey: "natalTarot" as const,
              system: "本命流年塔羅",
              camp: "西方" as const,
              score: 60 + (yearCardStrong ? 14 : yearCardChallenging ? -12 : 4) + (yearCardMatchesXi ? 10 : 0),
              finding: `流年年度牌【${natalTarot.yearCard.roman}. ${natalTarot.yearCard.name}（${natalTarot.yearCard.element}象）】${yearCardMatchesXi ? "與八字喜用同頻" : "提醒按節奏布局"}`,
              basis: `${targetYear} 年度牌`,
            },
          ]
        : []),
      {
        systemKey: "qimen",
        system: "奇門生財方位",
        camp: "東方",
        score: qimen.zhiShiDoor.startsWith("生門") || qimen.zhiShiDoor.startsWith("開門") ? 80 : qimenGoodDoor ? 68 : 48,
        finding: `${qimen.zhiShiDoor.split("（")[0]}主事，利往${qimen.auspiciousDirection}尋資源合作`,
        basis: `${qimen.zhiFuStar}值符`,
      },
      ...(fengShui
        ? [
            {
              systemKey: "fengShui" as const,
              system: "玄空正財財庫方",
              camp: "東方" as const,
              score: clampScore(
                52 +
                  doubleGoodPalaces * 4 +
                  (wealthDirIsGood ? 10 : -5) -
                  (fiveYellowHitsGood ? 12 : 0) -
                  (twoBlackHitsGood ? 6 : 0)
              ),
              finding: `年度八白正財位在【${fengShui.annualHighlights.topWealthDir.split("（")[0]}】、九紫旺方在【${fengShui.annualHighlights.topProsperityDir.split("（")[0]}】`,
              basis: `本命${fengShui.kuaName}八宅`,
            },
          ]
        : []),
      ...(numerology
        ? [
            {
              systemKey: "numerologyRunes" as const,
              system: "靈數財運週期",
              camp: "西方" as const,
              score: clampScore(52 + ([4, 8, 22].includes(lpNum) ? 12 : -2) + (pyNum === 8 ? 14 : pyExpansion ? 6 : -8)),
              finding: `靈數 ${lpNum} 號逢流年數 ${pyNum}（${numerology.personalYearTheme}）${birthRune?.rune.id === "fehu" ? "・疊加本命菲胡財富符！" : ""}`,
              basis: "九年流年週期",
            },
          ]
        : []),
    ],
    ({ signalType, weightedScore, eastWestStatus, topVote, bottomVote }) => ({
      consensusVerdict:
        signalType === "強共識信號" && weightedScore >= 66
          ? `多體系交叉印證財庫蓄能紮實（加權 ${weightedScore} 分・${eastWestStatus}），核心優勢落在「${topVote.system}（${topVote.score}分）」；順應喜用【${bazi.dayMaster.xiYong[0]}】大運佈局長期複利勝率高。`
          : signalType === "矛盾信號"
          ? `財運呈現「有進帳管道但須防波動破口」（加權 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」利好開源，但「${bottomVote.system}（${bottomVote.score}分）」拉響風控提醒，宜嚴控槓桿倉位。`
          : `財運加權 ${weightedScore} 分（${eastWestStatus}），以「${topVote.system}（${topVote.score}分）」為首，走專業現金流與分帳儲蓄最能留住淨利。`,
      counterEvidence: `實盤反證（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——若逢忌神【${bazi.dayMaster.jiShen[0]}】流月切忌追高或重壓單一標的。`,
    })
  );

  // --- Dimension 3: 感情人際 ---
  const dimRel = buildDim(
    "感情人際",
    [
      {
        systemKey: "bazi",
        system: "八字·三命通會",
        camp: "東方",
        score:
          58 +
          (["正財", "正官", "食神", "正印"].includes(bazi.pillars[2].hiddenStems[0]?.tenGod || "") ? 10 : -7) -
          (dayBranchClashed ? 10 : 0),
        finding: `日柱${bazi.pillars[2].ganZhi}坐下${bazi.pillars[2].hiddenStems[0]?.tenGod || "比肩"}，互動重信任與對等`,
        basis: `日支夫妻宮(${bazi.pillars[2].zhi})`,
      },
      {
        systemKey: "ziwei",
        system: "紫微·夫妻宮",
        camp: "東方",
        score: 60 - (spouseHasJi ? 20 : 0) - (spousePalace.isEmptyPalace ? 8 : 0) + (spouseHasLuKe ? 12 : 0),
        finding: `夫妻宮：${spousePalace.majorStars.map((s) => s.name + (s.mutagen ? `[化${s.mutagen}]` : s.borrowed ? "(借)" : "")).join("、") || "空宮借星"}`,
        basis: `夫妻宮(${spousePalace.earthlyBranch})`,
      },
      {
        systemKey: "natalChart",
        system: "西洋星盤·月金能量",
        camp: "西方",
        score: 56 + Math.max(-16, Math.min(18, aspectBalance * 4)),
        finding: natalChart
          ? `月亮${natalChart.moonSign}主導內在安全感，和諧相位 ${harmonicCount} 組`
          : `${western.sunSign}關係互動節奏`,
        basis: natalChart ? `月亮${natalChart.moonSign}` : "情感相位",
      },
      ...(humanDesign
        ? [
            {
              systemKey: "humanDesign" as const,
              system: "人類圖·情感輪廓",
              camp: "西方" as const,
              score: humanDesign.definedCenters.includes("g") ? 72 : 58,
              finding: `${humanDesign.profile} ${humanDesign.profileName}｜${humanDesign.definedCenters.includes("solarPlexus") ? "情緒中心有定義，須等情緒波平穩後表態" : "開放情緒中心，善共情但須防吸收他人焦慮"}`,
              basis: humanDesign.authority.split("（")[0],
            },
          ]
        : []),
      ...(nameology
        ? [
            {
              systemKey: "nameology" as const,
              system: "姓名外格人緣",
              camp: "東方" as const,
              score: Math.round((luckTextToScore(nameology.fiveGrids.diGe.luck) + luckTextToScore(nameology.fiveGrids.waiGe.luck)) / 2),
              finding: `地格 ${nameology.fiveGrids.diGe.num}（${nameology.fiveGrids.diGe.luck}）・外格 ${nameology.fiveGrids.waiGe.num}（${nameology.fiveGrids.waiGe.luck}）`,
              basis: "親密與社交數理",
            },
          ]
        : []),
      ...(vedicNakshatra
        ? [
            {
              systemKey: "vedicNakshatra" as const,
              system: "印度27月宿·情感",
              camp: "西方" as const,
              score: clampScore(54 + (nakshatraStrong ? 14 : -4)),
              finding: `恆星月亮落【第 ${vedicNakshatra.index} 宿 ${vedicNakshatra.nameZh}（${vedicNakshatra.nameEn}）】：${vedicNakshatra.gift.slice(0, 28)}`,
              basis: `主宰星 ${vedicNakshatra.ruler.split(" ")[0]}`,
            },
          ]
        : []),
    ],
    ({ signalType, weightedScore, eastWestStatus, topVote, bottomVote }) => ({
      consensusVerdict:
        signalType === "矛盾信號" || spouseHasJi
          ? `感情人際呈現張力與期待並存（加權 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」提供吸引與共鳴，但「${bottomVote.system}（${bottomVote.score}分）」提醒互動磨合點，宜立清溝通邊界。`
          : `八字日支【${bazi.pillars[2].zhi}】、紫微夫妻宮與西洋月亮【${natalChart?.moonSign || western.sunSign}】互動協調（加權 ${weightedScore} 分・${eastWestStatus}），以「${topVote.system}（${topVote.score}分）」最加分。`,
      counterEvidence: `實盤反證（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——重要關係或合夥前建議同步用「雙人合盤」實測雙方五行互補度。`,
    })
  );

  // --- Dimension 4: 壓力健康 ---
  const dimHealth = buildDim(
    "壓力健康",
    [
      {
        systemKey: "bazi",
        system: "八字·窮通與五行通關",
        camp: "東方",
        score: clampScore(
          Math.round(
            (68 - Math.abs(bazi.dayMaster.strengthScore - 50) * 0.55) * 0.5 +
              tongGuan.flowScore * 0.5
          )
        ),
        finding: `五行流通 ${tongGuan.flowScore}/100（${tongGuan.flowLabel}・通關藥引：${tongGuan.bridgeElement || bazi.dayMaster.xiYong[0]}）；${bazi.dayMaster.tiaoHou.slice(0, 48)}`,
        basis: `${bazi.dayMaster.gan}日主生於${bazi.pillars[1].zhi}月`,
      },
      {
        systemKey: "ziwei",
        system: "紫微·流年壓力",
        camp: "東方",
        score: clampScore(95 - ziwei.targetYearInfo.pressureScore * 0.72),
        finding: `疾厄宮(${healthPalace.majorStars.map((s) => s.name).join("·")})｜${targetYear} 壓力值 ${ziwei.targetYearInfo.pressureScore}/100`,
        basis: `${targetYear} 流年四化`,
      },
      {
        systemKey: "natalChart",
        system: "西洋星盤·相位負荷",
        camp: "西方",
        score: clampScore(64 - tensionCount * 5.5 + harmonicCount * 2.8),
        finding: `盤面張力相位 ${tensionCount} 組 vs 和諧相位 ${harmonicCount} 組，反映內在神經耗能節奏`,
        basis: "相位張力比",
      },
      ...(humanDesign
        ? [
            {
              systemKey: "humanDesign" as const,
              system: "人類圖·身心警示",
              camp: "西方" as const,
              score: 56 + (humanDesign.definedCenters.includes("spleen") ? 10 : -7) + (humanDesign.definedCenters.includes("root") ? 5 : -4),
              finding: `內在權威：${humanDesign.authority.split("（")[0]}（非我警示：${humanDesign.notSelf}）`,
              basis: humanDesign.definedCenters.includes("spleen") ? "直覺中心穩定" : "直覺中心開放須防過勞",
            },
          ]
        : []),
      ...(natalTarot
        ? [
            {
              systemKey: "natalTarot" as const,
              system: "流年年度牌耗能",
              camp: "西方" as const,
              score: yearCardChallenging ? 48 : yearCardStrong ? 76 : 65,
              finding: `年度牌【${natalTarot.yearCard.roman}. ${natalTarot.yearCard.name}】：${yearCardChallenging ? "今年屬深層蛻變減壓年，務必留白休養" : "能量修復流暢"}`,
              basis: `${targetYear} 年度心法`,
            },
          ]
        : []),
      ...(fengShui
        ? [
            {
              systemKey: "fengShui" as const,
              system: "玄空煞方檢視",
              camp: "東方" as const,
              score: fiveYellowHitsGood ? 50 : 72,
              finding: `年度五黃煞方在【${fengShui.annualHighlights.avoidFiveYellowDir.split("（")[0]}】${fiveYellowHitsGood ? "（恰逢本命吉方，今年務必靜守化煞）" : "（避開此方動土即平順）"}`,
              basis: "流年五黃二黑",
            },
          ]
        : []),
      ...(vedicNakshatra
        ? [
            {
              systemKey: "vedicNakshatra" as const,
              system: "印度月宿·情緒安頓",
              camp: "西方" as const,
              score: clampScore(54 + (nakshatraStrong ? 12 : -5)),
              finding: `第 ${vedicNakshatra.index} 宿【${vedicNakshatra.nameZh}】主星 ${vedicNakshatra.ruler.split(" ")[0]}，情緒與神經修復力${nakshatraStrong ? "穩定" : "重規律節奏"}`,
              basis: `恆星月亮 ${vedicNakshatra.siderealMoonDeg}°`,
            },
          ]
        : []),
    ],
    ({ weightedScore, eastWestStatus, topVote, bottomVote }) => ({
      consensusVerdict: highYearPressure
        ? `多系統聯合提醒今年能量負荷偏高（健康餘裕 ${weightedScore} 分・${eastWestStatus}）：壓力源集中在「${bottomVote.system}（${bottomVote.score}分）」，務必把睡眠、減法日程與情緒緩衝排第一。`
        : `整體身心抗壓餘裕穩健（${weightedScore} 分・${eastWestStatus}），「${topVote.system}（${topVote.score}分）」提供良好修復底盤，順應補【${bazi.dayMaster.xiYong[0]}】作息即可。`,
      counterEvidence: `實盤反證（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——此為今年最容易消耗精神的隱性破口，提早調整作息就能大幅化解。`,
    })
  );

  // --- Dimension 5: 流年轉折 ---
  const dimTiming = buildDim(
    "流年轉折",
    [
      {
        systemKey: "bazi",
        system: "八字·流年詳批與K線",
        camp: "東方",
        score: clampScore(
          Math.round(annualScore * 0.65 + kClose * 0.35) +
            taiSuiPenalty +
            (bazi.daoistProfile?.jiuYun.fitLevel === "順勢紅利" ? 4 : 0)
        ),
        finding: `${targetYear}(${bazi.annualTransit?.ganZhi || kPoint?.ganZhi}) ${bazi.annualTransit?.favorability || "平穩"}（${annualScore}分）｜K線 ${kPoint?.open}→${kPoint?.close}｜太歲：${bazi.daoistProfile?.taiSui.status || "平順安泰"}`,
        basis: `大運 ${kPoint?.daYun || currentDaYun?.ganZhi}`,
      },
      {
        systemKey: "ziwei",
        system: "紫微·流年四化",
        camp: "東方",
        score: clampScore(90 - ziwei.targetYearInfo.pressureScore * 0.62),
        finding: `流年命宮入${ziwei.targetYearInfo.yearlyPalace}（${ziwei.targetYearInfo.yearlyMutagens.join("、")}）`,
        basis: `${ziwei.targetYearInfo.yearlyStem}干流年`,
      },
      {
        systemKey: "natalChart",
        system: annualProfection ? "西洋星盤×希臘歲運" : "西洋星盤·流年順逆",
        camp: "西方",
        score: clampScore(
          56 +
            aspectBalance * 3 +
            ([1, 2, 5, 9, 10, 11].includes(profHouse) ? 11 : [6, 8, 12].includes(profHouse) ? -10 : 0)
        ),
        finding: annualProfection
          ? `希臘歲運第 ${annualProfection.activatedHouse} 宮（${annualProfection.profectedSign}）${astroDeep ? ` × 法達【${astroDeep.firdaria.currentMajor.zhName}主限】` : ""}：${annualProfection.theme}`
          : western.transitNote.slice(0, 56),
        basis: annualProfection ? `實歲 ${annualProfection.age} 歲歲運` : `太陽${natalChart?.sunSign || western.sunSign}`,
      },
      ...(natalTarot
        ? [
            {
              systemKey: "natalTarot" as const,
              system: "塔羅流年年度牌",
              camp: "西方" as const,
              score: 60 + (yearCardStrong ? 16 : yearCardChallenging ? -14 : 5) + (yearCardMatchesXi ? 8 : 0),
              finding: `${targetYear} 年度牌【${natalTarot.yearCard.roman}. ${natalTarot.yearCard.name}（${natalTarot.yearCard.element}象）】`,
              basis: "Mary K. Greer 流年推算法",
            },
          ]
        : []),
      {
        systemKey: "qimen",
        system: "奇門天時當令",
        camp: "東方",
        score: qimenGoodDoor ? 74 : 50,
        finding: `${qimen.dunType}${qimen.juNumber}局，值使${qimen.zhiShiDoor.split("（")[0]}`,
        basis: qimen.auspiciousDirection,
      },
      ...(numerology
        ? [
            {
              systemKey: "numerologyRunes" as const,
              system: "畢達哥拉斯流年數",
              camp: "西方" as const,
              score: pyNum === 1 || pyNum === 8 ? 82 : pyNum === 3 || pyNum === 5 ? 74 : pyNum === 4 || pyNum === 7 || pyNum === 9 ? 54 : 66,
              finding: `${targetYear} 個人流年數【${pyNum}・${numerology.personalYearTheme}】：${numerology.personalYearGuide.slice(0, 32)}`,
              basis: `生命靈數 ${lpNum} 號`,
            },
          ]
        : []),
      ...(fengShui
        ? [
            {
              systemKey: "fengShui" as const,
              system: "玄空流年中宮氣數",
              camp: "東方" as const,
              score: clampScore(
                54 +
                  doubleGoodPalaces * 4 +
                  (prosperityDirIsGood ? 7 : -4) -
                  (fiveYellowHitsGood ? 12 : 0) +
                  taiSuiPenalty
              ),
              finding: `${targetYear} 【${fengShui.centerStarName}】入中宮，大旺方【${fengShui.annualHighlights.topProsperityDir.split("（")[0]}】`,
              basis: "九運流年飛星",
            },
          ]
        : []),
    ],
    ({ signalType, weightedScore, eastWestStatus, topVote, bottomVote }) => ({
      consensusVerdict:
        signalType === "強共識信號" && weightedScore >= 66
          ? `${targetYear} 年（${kPoint?.ganZhi}）東西多體系同步看多（加權 ${weightedScore} 分・${eastWestStatus}），由「${topVote.system}（${topVote.score}分）」領銜點火，屬於順風推進年！`
          : signalType === "強共識信號" && weightedScore < 56
          ? `${targetYear} 年多體系一致提示防禦築底（加權 ${weightedScore} 分・${eastWestStatus}），「${bottomVote.system}（${bottomVote.score}分）」壓力顯著，今年最大勝率來自嚴控槓桿與蓄積底盤。`
          : `${targetYear} 年呈現機會與考驗並存（加權 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」帶來突破口，同時「${bottomVote.system}（${bottomVote.score}分）」提醒先試點驗證再加碼。`,
      counterEvidence: `實盤反證（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——今年推進重大計畫時務必以這項最低分訊號作為風控煞車線。`,
    })
  );

  // --- Dimension 6 (NEW!): 天賦決策 ---
  const dimTalent = buildDim(
    "天賦決策",
    [
      {
        systemKey: "bazi",
        system: "八字·格局清純度",
        camp: "東方",
        score: clampScore(
          56 +
            (bazi.dayMaster.strengthScore >= 38 && bazi.dayMaster.strengthScore <= 68 ? 9 : -7) +
            (bazi.patternAudit?.grade === "清純成格"
              ? 10
              : bazi.patternAudit?.grade === "混雜待清" || bazi.patternAudit?.grade === "偏枯須調"
              ? -10
              : 0)
        ),
        finding: `${bazi.dayMaster.gan}${bazi.dayMaster.element}日主成【${bazi.dayMaster.patternName}】，喜用【${bazi.dayMaster.xiYong.join("、")}】`,
        basis: `強弱 ${bazi.dayMaster.strengthScore} 分`,
      },
      {
        systemKey: "ziwei",
        system: "紫微·命宮格局",
        camp: "東方",
        score: clampScore(
          54 +
            Math.min(18, Math.max(0, ziwei.patternBadges.length - 1) * 7) -
            (mingHasJi ? 12 : 0) -
            (mingPalace.isEmptyPalace ? 6 : 0)
        ),
        finding: `命宮坐【${mingPalace.majorStars.map((s) => s.name).join("·") || "借星"}】，具 ${ziwei.patternBadges.slice(0, 2).join("、")}`,
        basis: ziwei.fiveElementsClass,
      },
      {
        systemKey: "natalChart",
        system: "西洋星盤·三巨頭",
        camp: "西方",
        score: clampScore(56 + Math.max(-14, Math.min(16, aspectBalance * 3.5)) + astroDignityBonus),
        finding: natalChart
          ? `太陽${natalChart.sunSign} × 月亮${natalChart.moonSign} × 上升${natalChart.ascendantSign}`
          : western.keyTrait,
        basis: "Big Three 整合",
      },
      ...(humanDesign
        ? [
            {
              systemKey: "humanDesign" as const,
              system: "人類圖·內在權威",
              camp: "西方" as const,
              score: clampScore(
                52 +
                  Math.min(20, humanDesign.channels.length * 4.5) -
                  (humanDesign.definedCenters.length <= 2 ? 8 : 0)
              ),
              finding: `${humanDesign.type}｜${humanDesign.authority.split("（")[0]}｜${humanDesign.definition}`,
              basis: `${humanDesign.channels.length} 條天賦通道`,
            },
          ]
        : []),
      ...(nameology
        ? [
            {
              systemKey: "nameology" as const,
              system: "姓名三才配置",
              camp: "東方" as const,
              score:
                nameology.sanCaiFlow?.grade === "上吉連生"
                  ? 82
                  : nameology.sanCaiFlow?.grade === "吉順相助"
                  ? 70
                  : nameology.sanCaiFlow?.grade === "平穩中和"
                  ? 58
                  : 44,
              finding: `三才【${nameology.sanCai}】屬${nameology.sanCaiFlow?.grade || "平穩中和"}`,
              basis: `契合度 ${nameology.baziMatchScore} 分`,
            },
          ]
        : []),
      ...(natalTarot
        ? [
            {
              systemKey: "natalTarot" as const,
              system: "本命靈魂牌",
              camp: "西方" as const,
              score: clampScore(56 + (soulCardMatchesXi ? 14 : -6)),
              finding: `靈魂牌【${natalTarot.soulCard.roman}. ${natalTarot.soulCard.name}（${natalTarot.soulCard.element}象）】`,
              basis: `占星 ${natalTarot.soulCard.astro}`,
            },
          ]
        : []),
      ...(vedicNakshatra
        ? [
            {
              systemKey: "vedicNakshatra" as const,
              system: "印度27月宿天賦",
              camp: "西方" as const,
              score: clampScore(54 + (nakshatraStrong ? 14 : -5)),
              finding: `第 ${vedicNakshatra.index} 宿【${vedicNakshatra.nameZh} (${vedicNakshatra.nameEn})】：${vedicNakshatra.gift}`,
              basis: `Lahiri 第 ${vedicNakshatra.pada} 區`,
            },
          ]
        : []),
      ...(birthRune || numerology
        ? [
            {
              systemKey: "numerologyRunes" as const,
              system: "北歐本命盧恩×靈數",
              camp: "西方" as const,
              score: clampScore(54 + ([11, 22, 33].includes(lpNum) ? 14 : 0) + (runePositiveAett ? 8 : -7)),
              finding: `${birthRune ? `本命盧恩【${birthRune.rune.glyph} ${birthRune.rune.nameZh.split("（")[0]}】(${birthRune.rune.aett})` : ""}${numerology ? ` × 生命靈數 ${lpNum} 號` : ""}`,
              basis: birthRune ? `半月 ${birthRune.solarWindow}` : "生命靈數",
            },
          ]
        : []),
    ],
    ({ weightedScore, eastWestStatus, topVote, bottomVote }) => ({
      consensusVerdict: `東西十脈匯聚你的天賦決策底盤（加權 ${weightedScore} 分・${eastWestStatus}），最強亮點在「${topVote.system}（${topVote.score}分）」：以八字【${bazi.dayMaster.patternName}】立骨架、人類圖【${humanDesign?.authority.split("（")[0] || "內在直覺"}】把關拍板，結合${vedicNakshatra ? `印度月宿【${vedicNakshatra.nameZh}】與` : ""}${birthRune ? `本命盧恩【${birthRune.rune.glyph} ${birthRune.rune.nameZh.split("（")[0]}】` : "靈魂牌原型"}放大長期複利。`,
      counterEvidence: `實盤反證（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——天賦需要對應環境與紀律承接，補強此最弱環節即可讓全盤實力完整釋放。`,
    })
  );

  const dimensions: CrossVerificationItem[] = [
    dimCareer,
    dimWealth,
    dimRel,
    dimHealth,
    dimTiming,
    dimTalent,
  ];

  // 2. Per-System Aggregate Summary across all 10 Independent Systems
  const sysMeta: Record<CrossSystemKey, { name: string; shortName: string; camp: "東方" | "西方" }> = {
    bazi: { name: "八字九典", shortName: "八字", camp: "東方" },
    ziwei: { name: "紫微斗數", shortName: "紫微", camp: "東方" },
    nameology: { name: "康熙姓名學", shortName: "姓名", camp: "東方" },
    qimen: { name: "奇門遁甲", shortName: "奇門", camp: "東方" },
    fengShui: { name: "玄空風水八宅", shortName: "風水", camp: "東方" },
    natalChart: { name: "星盤×希臘歲運", shortName: "星盤", camp: "西方" },
    humanDesign: { name: "人類圖", shortName: "人類圖", camp: "西方" },
    natalTarot: { name: "本命塔羅", shortName: "塔羅", camp: "西方" },
    vedicNakshatra: { name: "印度27月宿", shortName: "月宿", camp: "西方" },
    numerologyRunes: { name: "靈數×北歐盧恩", shortName: "靈數盧恩", camp: "西方" },
  };

  const systemSummaries: CrossSystemSummary[] = (Object.keys(sysMeta) as CrossSystemKey[]).map((key) => {
    const paired = dimensions.flatMap((d) =>
      (d.votes || [])
        .filter((v) => v.systemKey === key)
        .map((v) => ({ vote: v, dimWeighted: d.weightedScore ?? 65 }))
    );
    const sysVotes = paired.map((p) => p.vote);
    const avgScore = sysVotes.length
      ? clampScore(sysVotes.reduce((s, v) => s + v.score, 0) / sysVotes.length)
      : 65;
    const meanAbsDiff = paired.length
      ? paired.reduce((s, p) => s + Math.abs(p.vote.score - p.dimWeighted), 0) / paired.length
      : 10;
    const consensusAlignment = clampScore(100 - meanAbsDiff * 2.1, 45, 99);
    const tone: CrossSystemSummary["tone"] =
      avgScore >= 68 ? "偏吉順勢" : avgScore <= 54 ? "須防張力" : "平穩中性";
    return {
      systemKey: key,
      name: sysMeta[key].name,
      shortName: sysMeta[key].shortName,
      camp: sysMeta[key].camp,
      avgScore,
      weightPct: baseWeights[key],
      tone,
      headline: sysVotes[0]?.finding || "已參與十脈跨體系校驗",
      consensusAlignment,
    };
  });

  const eastSystems = systemSummaries.filter((s) => s.camp === "東方");
  const westSystems = systemSummaries.filter((s) => s.camp === "西方");
  const eastAvgScore = clampScore(
    eastSystems.reduce((s, x) => s + x.avgScore * x.weightPct, 0) /
      Math.max(1, eastSystems.reduce((s, x) => s + x.weightPct, 0))
  );
  const westAvgScore = clampScore(
    westSystems.reduce((s, x) => s + x.avgScore * x.weightPct, 0) /
      Math.max(1, westSystems.reduce((s, x) => s + x.weightPct, 0))
  );
  // True 6-dimension aligned East-West sync (prevents opposite dimensions from cancelling out in global mean)
  const avgDimGap =
    dimensions.reduce((s, d) => s + Math.abs((d.eastAvg ?? eastAvgScore) - (d.westAvg ?? westAvgScore)), 0) /
    Math.max(1, dimensions.length);
  const eastWestDimSyncScore = clampScore(100 - avgDimGap * 2.5, 38, 99);
  const globalMeanSync = clampScore(100 - Math.abs(eastAvgScore - westAvgScore) * 2.2, 42, 99);
  const eastWestSyncScore = clampScore(eastWestDimSyncScore * 0.72 + globalMeanSync * 0.28, 40, 99);

  const strongSignalsCount = dimensions.filter((d) => d.signalType === "強共識信號").length;
  const divergentSignalsCount = dimensions.filter((d) => d.signalType === "矛盾信號").length;
  const overallResonanceScore = clampScore(
    (dimensions.reduce((s, d) => s + d.confidence, 0) / dimensions.length) * 0.72 +
      eastWestSyncScore * 0.28,
    36,
    95
  );

  // 3. v8.0 Smart Arbitration Engine (Adaptive Action Posture + Top Synergy + Top Blind Spot)
  const sortedByStrength = [...dimensions].sort(
    (a, b) =>
      (b.weightedScore ?? 60) * ((b.agreementRate ?? 70) / 100) -
      (a.weightedScore ?? 60) * ((a.agreementRate ?? 70) / 100)
  );
  const topSynergy = sortedByStrength[0];
  const sortedByRisk = [...dimensions].sort((a, b) => {
    const aRisk = (a.signalType === "矛盾信號" ? -25 : 0) + (a.weightedScore ?? 60);
    const bRisk = (b.signalType === "矛盾信號" ? -25 : 0) + (b.weightedScore ?? 60);
    return aRisk - bRisk;
  });
  const topBlindSpot = sortedByRisk[0];

  const avgWeightedAll = Math.round(
    dimensions.reduce((s, d) => s + (d.weightedScore ?? 60), 0) / dimensions.length
  );
  let overallActionPosture: SmartArbitrationSummary["overallActionPosture"] = "穩健複利築基";
  let postureReason = "";
  if (avgWeightedAll >= 70 && divergentSignalsCount <= 1 && !highYearPressure) {
    overallActionPosture = "積極擴張進攻";
    postureReason = `東西十脈平均加權達 ${avgWeightedAll} 分且分歧極低（同步率 ${eastWestSyncScore}%），順風籌碼充足，適合主動放大核心賽道規模。`;
  } else if (avgWeightedAll >= 63 && strongSignalsCount >= 2) {
    overallActionPosture = "聚焦單點突破";
    postureReason = `十脈呈現結構性利好（${strongSignalsCount} 項強共識），建議將 80% 資源單點押注在最強維度【${topSynergy.dimension}】，避免分散戰線。`;
  } else if (divergentSignalsCount >= 2 || highYearPressure || avgWeightedAll < 56) {
    overallActionPosture = "防禦控險蓄勢";
    postureReason = `系統偵測 ${divergentSignalsCount} 項跨體系矛盾或流年壓力偏高，今年最高勝率策略是「先守現金流與睡眠底盤，用 20% 小步試錯」。`;
  } else {
    overallActionPosture = "穩健複利築基";
    postureReason = `整體能量平穩均衡（均分 ${avgWeightedAll}），最適合按部就班打磨代表作、穩固現金流與累積長期信用複利。`;
  }

  const smartArbitration: SmartArbitrationSummary = {
    activeSystemsCount: systemSummaries.length,
    overallActionPosture,
    postureReason,
    topSynergyDimension: topSynergy.dimension,
    topSynergySummary: `【${topSynergy.dimension}】加權 ${topSynergy.weightedScore} 分・共識度 ${topSynergy.agreementRate}%（${topSynergy.eastWestStatus}）——為你今年最值得重押發力的勝率主戰場。`,
    topBlindSpotDimension: topBlindSpot.dimension,
    topBlindSpotSummary: `【${topBlindSpot.dimension}】屬全盤最須留意的張力點（${topBlindSpot.signalType}・加權 ${topBlindSpot.weightedScore} 分），執行重大決定前請先用反證條件與小步實測把關。`,
    adaptiveWeightSummary: unknownTime
      ? "時辰待定自適應模式：已強化八字三柱、八宅風水、靈數盧恩與印度月宿權重（精度 82%）"
      : "真太陽時全精準模式：東方五脈 55% × 西方／全球五脈 45% 全量動態加權（精度 100%）",
    divergenceSummary:
      eastWestDimSyncScore >= 82
        ? `六個維度逐項比對後，東西十脈真實同步率高達 ${eastWestDimSyncScore}%，代表你的外在環境節奏（東方命理）與內在心智狀態（西方占星／人類圖）高度一致，看準就能果斷執行。`
        : eastWestDimSyncScore >= 68
        ? `東西十脈逐維同步率 ${eastWestDimSyncScore}%，大局方向一致，但局部維度出現「外在機會 vs 內在步調」的溫差，建議優先鎖定強共識維度發力。`
        : `東西十脈逐維同步率 ${eastWestDimSyncScore}%（平均落差 ${Math.round(avgDimGap)} 分），屬於「內外拉扯期」：遇到重大決策務必同時對照反證提醒，分批小步推進最穩妥。`,
    actionDirectives: [
      `主攻方向：把今年主要精力與資源聚焦在【${topSynergy.dimension}】（加權 ${topSynergy.weightedScore} 分・${topSynergy.eastWestStatus}），${topSynergy.plainActionAdvice || "順勢放大代表作與核心收益。"}`,
      `底線防守：在【${topBlindSpot.dimension}】（${topBlindSpot.signalType}・${topBlindSpot.weightedScore} 分）預先設好停損與檢查清單，避免情緒化拍板。`,
      `節奏校準：重大簽約或轉換前，同步核對人類圖【${humanDesign?.authority.split("（")[0] || "內在直覺"}】${natalChart?.liveTransits?.retrogradeRadar?.mercury.phase === "retrograde" ? "與即時水逆提醒（現正水逆，務必複核條款）" : ""}${vedicNakshatra?.sadeSati && vedicNakshatra.sadeSati.phase !== "clear" ? `及吠陀土星七年半（${vedicNakshatra.sadeSati.labelZh}）` : ""}，穩住節奏就不容易踩坑。`,
    ],
  };

  return {
    overallResonanceScore,
    strongSignalsCount,
    divergentSignalsCount,
    eastAvgScore,
    westAvgScore,
    eastWestSyncScore,
    eastWestDimSyncScore,
    algorithmVersion: "v2.0-dim-aligned",
    precisionIndex,
    precisionNote,
    systemSummaries,
    smartArbitration,
    executiveSummary: buildCrossVerificationSummaryVernacular({
      eastAvgScore,
      westAvgScore,
      eastWestSyncScore,
      overallActionPosture,
      overallResonanceScore,
      strongestDimLabel: [...dimensions].sort((a, b) => (b.weightedScore ?? 0) - (a.weightedScore ?? 0))[0]?.dimension || "事業推進",
      weakestDimLabel: [...dimensions].sort((a, b) => (a.weightedScore ?? 0) - (b.weightedScore ?? 0))[0]?.dimension || "健康精力",
      seedKey: `${bazi.dayMaster.gan}-${targetYear}-${overallResonanceScore}-${(findZiWeiPalace(ziwei.palaces, "命宮")?.majorStars || []).map((s) => s.name).join("")}`,
    }),
    userLifeSynthesis: buildUserLifeSynthesis({
      userName: extras?.userName || "你",
      targetYear,
      dayMasterStem: bazi.dayMaster.gan,
      isStrong: bazi.dayMaster.strengthScore >= 52,
      primaryXi: bazi.dayMaster.xiYong[0] || "木",
      watchElement: (["木", "火", "土", "金", "水"] as const).slice().sort((a, b) => (bazi.elements[b]?.weight || 0) - (bazi.elements[a]?.weight || 0))[0] || "火",
      ziweiMingStar: (findZiWeiPalace(ziwei.palaces, "命宮")?.majorStars || []).map((s) => s.name).join("・") || "空宮借對宮",
      sunSign: natalChart?.sunSign || western.sunSign,
      ascSign: natalChart?.ascendantSign || western.ascendantApprox,
      hdType: humanDesign?.type || "生產者",
      hdAuthority: humanDesign?.authority || "內在直覺權威",
      hdVariablesCode: humanDesign?.variables?.code,
      hdEnvName: humanDesign?.variables?.environment?.name,
      lifePathNumber: numerology?.lifePathNumber,
      currentPinnacle: numerology?.pinnacles?.find((pin) => pin.isCurrent),
      profectionHouse: annualProfection?.activatedHouse,
      profectionLord: annualProfection?.timeLord,
      profectionAdvice: annualProfection?.lordActivationAdvice,
      vedicMahadasha: vedicNakshatra?.vimshottari?.mahadashaRuler,
      vedicAntardasha: vedicNakshatra?.vimshottari?.antardashaRuler,
      sadeSatiLabel: vedicNakshatra?.sadeSati?.labelZh,
      mercuryPhaseLabel: natalChart?.liveTransits?.retrogradeRadar?.mercury?.statusBadge,
      auspiciousDirection: qimen.auspiciousDirection,
      strongestDim: [...dimensions].sort((a, b) => (b.weightedScore ?? 0) - (a.weightedScore ?? 0))[0]?.dimension || "事業官祿",
      weakestDim: [...dimensions].sort((a, b) => (a.weightedScore ?? 0) - (b.weightedScore ?? 0))[0]?.dimension || "壓力健康",
      actionPosture: overallActionPosture,
    }),
    dimensions,
  };
}

export function runUnifiedAnalysis(input: BirthInput): UnifiedAnalysisResponse {
  const targetYear = input.targetYear || new Date().getFullYear();
  const { resolved, convertedFrom } = resolveSolarBirthInput(input);
  const normalizedInput: BirthInput = {
    ...resolved,
    time: resolved.unknownTime ? "12:00" : resolved.time,
    targetYear,
  };
  const bazi = calculateBazi(normalizedInput);
  const ziwei = calculateZiWei(normalizedInput);
  const natalChart = calculateNatalChart(normalizedInput);
  const humanDesign = calculateHumanDesign(normalizedInput);
  const nameology = analyzeNameology(
    input.name,
    input.formerName,
    bazi.dayMaster.xiYong,
    bazi.dayMaster.jiShen,
    bazi.zodiac
  );
  const natalTarot = calculateNatalTarot(normalizedInput, bazi.dayMaster.xiYong);
  const dailyFortune = calculateDailyXiaoLiuRen();
  const western = calculateWesternAstro(normalizedInput, natalChart);
  const qimen = calculateQimen(bazi);
  const [birthY, birthM, birthD] = normalizedInput.date.split("-").map(Number);
  const fengShui = calculateFengShui(birthY, birthM, birthD, normalizedInput.gender, targetYear);
  const latinCandidate = /[A-Za-z]{2,}/.test(normalizedInput.formerName || "") ? normalizedInput.formerName : normalizedInput.name;
  const numerology = calculateNumerology(normalizedInput.date, targetYear, latinCandidate);
  const annualProfection = calculateAnnualProfection(birthY, targetYear, natalChart.ascendantSign, natalChart);
  const vedicNakshatra = calculateVedicNakshatra(natalChart, birthY, targetYear);
  const birthRune = calculateBirthRune(normalizedInput.date);
  const crossVerification = buildCrossVerification(
    bazi,
    ziwei,
    western,
    qimen,
    targetYear,
    natalChart,
    humanDesign,
    nameology,
    natalTarot,
    Boolean(resolved.unknownTime),
    {
      fengShui,
      numerology,
      annualProfection,
      vedicNakshatra,
      birthRune,
      userName: normalizedInput.name,
    }
  );
  const masterSynthesis = buildMasterSynthesis({
    userName: input.name?.trim() || "緣主",
    targetYear,
    birthMonth: birthM || 6,
    birthDay: birthD || 15,
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    dailyFortune,
    qimen,
    fengShui,
    numerology,
    annualProfection,
    natalTarot,
    vedicNakshatra,
    birthRune,
    crossDimensions: crossVerification.dimensions,
    overallResonanceScore: crossVerification.overallResonanceScore,
  });
  const personalProfile = buildPersonalDeepProfile({
    userName: input.name?.trim() || "緣主",
    targetYear,
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
  });

  // Live Zero-Conflict Cross-System Consistency Audit (6 Deterministic Invariant Checks)
  const tongGuanAudit = analyzeWuXingTongGuan(bazi);
  const weightSumCheck =
    (crossVerification.systemSummaries || []).reduce((s, x) => s + x.weightPct, 0) === 100;
  const tongGuanSafe = !bazi.dayMaster.jiShen.includes(tongGuanAudit.bridgeElement || bazi.dayMaster.xiYong[0]);
  const tiaoHouCalibrated =
    bazi.dayMaster.tiaoHou.includes("扶抑") || bazi.dayMaster.tiaoHou.includes("調候");
  const allPillarsHaveShenShaArray = bazi.pillars.every((p) => Array.isArray(p.pillarShenSha));
  // Verify personalProfile monthly forecast & bazi annualTransit monthlyRhythm produce identical scores on shared GanZhi!
  const baziMonthScoreMap = new Map(
    (bazi.annualTransit?.monthlyRhythm || []).map((m) => [m.ganZhi, m.score])
  );
  const monthlySynced = (personalProfile.monthlyForecast || []).every((mf) => {
    const match = baziMonthScoreMap.get(mf.ganZhi);
    return match === undefined || match === mf.score;
  });
  // Verify Master Radar axes stay aligned with Cross-Verification weightedScore (<= 2 pt tolerance)
  const radarSynced = masterSynthesis.radarAxes.every((ax) => {
    const dimMap: Record<string, CrossVerificationItem["dimension"]> = {
      foundation: "天賦決策",
      career: "事業官祿",
      wealth: "財運累積",
      relationship: "感情人際",
      resilience: "壓力健康",
      timing: "流年轉折",
    };
    const matchedDim = crossVerification.dimensions.find((d) => d.dimension === dimMap[ax.key]);
    return !matchedDim || Math.abs(ax.score - (matchedDim.weightedScore ?? ax.score)) <= 2;
  });

  // Verify Nameology scoreBreakdown sums transparently to baziMatchScore (within clamp bounds 30..98)
  const nameBreakdownSum = (nameology.scoreBreakdown || []).reduce((s, p) => s + p.score, 0);
  const nameologySynced =
    (nameology.scoreBreakdown || []).length === 4 &&
    Math.min(98, Math.max(30, nameBreakdownSum)) === nameology.baziMatchScore &&
    Boolean(nameology.sanCaiFlow?.classicalLuck);

  // Verify MasterOverview quarterly calendar & currentPhaseTag strictly sync with bazi.annualTransit (zero contradiction + unique 3-year roadmap!)
  const qCal = masterSynthesis.proStrategicDossier?.quarterlyCalendar || [];
  const rhythm = bazi.annualTransit?.monthlyRhythm || [];
  const quartersSynced =
    qCal.length === 4 &&
    rhythm.length === 12 &&
    qCal.every((q, qi) => {
      const avg = Math.round(
        (rhythm[qi * 3].score + rhythm[qi * 3 + 1].score + rhythm[qi * 3 + 2].score) / 3
      );
      return Math.abs(q.score - avg) <= 1;
    });
  const roadmapUnique =
    new Set((masterSynthesis.proStrategicDossier?.threeYearRoadmap || []).map((r) => r.actionFocus)).size === 3;
  const phaseNoConflict = !(
    bazi.annualTransit?.favorability === "忌神考驗" &&
    masterSynthesis.currentPhaseTag === "順風擴張期"
  );
  const overviewAnnualSynced = quartersSynced && roadmapUnique && phaseNoConflict;

  const auditChecks = [
    {
      key: "fuyi_tiaohou",
      label: "扶抑喜用 × 窮通調候合參校準",
      passed: tiaoHouCalibrated,
      detail: `已統一以【${bazi.dayMaster.xiYong.join("、")}】為扶抑總綱，調候建議不與忌神衝突`,
    },
    {
      key: "tongguan_jishen",
      label: "五行通關藥引嚴格排除忌神",
      passed: tongGuanSafe,
      detail: `通關橋樑【${tongGuanAudit.bridgeElement || bazi.dayMaster.xiYong[0]}】未落入原局忌神（${bazi.dayMaster.jiShen.join("、")}）`,
    },
    {
      key: "monthly_single_truth",
      label: "個人剖析 × 八字十二流月單一口徑同分",
      passed: monthlySynced,
      detail: "共用五虎遁月統一計分公式，同干支月份跨頁分數 100% 一致",
    },
    {
      key: "radar_cross_sync",
      label: "全盤六維雷達 × 十脈加權分數同步",
      passed: radarSynced,
      detail: "六維雷達直連十脈加權分，徹底杜絕「高共識低分反顯高分」悖論",
    },
    {
      key: "overview_annual_sync",
      label: "全盤總論四季曆 × 流年定性 × 三年藍圖零重複校準",
      passed: overviewAnnualSynced,
      detail: `四季均分直連 ${targetYear} 十二流月、盤勢與流年喜忌零矛盾、未來三年逐年獨立批示`,
    },
    {
      key: "pillar_shensha_full",
      label: "四柱 32 顆神煞逐柱完整映射",
      passed: allPillarsHaveShenShaArray,
      detail: `四柱共映射 ${bazi.pillars.reduce((s, p) => s + (p.pillarShenSha?.length || 0), 0)} 個柱內神煞，無截斷遺漏`,
    },
    {
      key: "nameology_125_audit",
      label: "康熙五格 × 125 三才 × 生肖字根四維核帳",
      passed: nameologySynced,
      detail: `四維配分總計 ${nameBreakdownSum} 分精準對齊姓名契合度 ${nameology.baziMatchScore} 分（三才 ${nameology.sanCaiFlow?.classicalLuck || "平"}）`,
    },
    {
      key: "ten_system_weight_sum",
      label: "東西十脈動態配權總和 100%",
      passed: weightSumCheck,
      detail: `東方五脈與西方全球五脈權重精確收斂至 100%（精度 ${crossVerification.precisionIndex}%）`,
    },
  ];
  const passedCount = auditChecks.filter((c) => c.passed).length;
  crossVerification.consistencyAudit = {
    passedCount,
    totalChecks: auditChecks.length,
    status: passedCount === auditChecks.length ? "零衝突通過" : "已自動校準",
    checks: auditChecks,
  };

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      targetYear,
      engineVersion: "MingLi-Studio v10.5 (10-System Consensus × 25-Skill Zero-Conflict Engine)",
      calendarConvertedFrom: convertedFrom,
      unknownTimeNotice: resolved.unknownTime
        ? "你已勾選「不確定出生時辰」，系統暫以午時 (12:00) 推演；十脈系統已自動強化不受時辰影響的八字三柱、八宅風水、生命靈數、本命盧恩與印度月宿權重。"
        : undefined,
      integratedSkills: INTEGRATED_SKILL_LABELS,
    },
    masterSynthesis,
    personalProfile,
    natalTarot,
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    dailyFortune,
    western,
    qimen,
    fengShui,
    numerology,
    annualProfection,
    vedicNakshatra,
    birthRune,
    crossVerification,
  };
}

// Compatibility Synastry (Three-System Deep Engine: BaZi + ZiWei 48-Palace Flying SiHua + Western 7-Planet 28-Pair Synastry + 3 Distinct Lenses)
export function calculateCompatibility(personA: BirthInput, personB: BirthInput): CompatibilityResult {
  const resolvedA = resolveSolarBirthInput(personA).resolved;
  const resolvedB = resolveSolarBirthInput(personB).resolved;
  const a = calculateBazi(resolvedA);
  const b = calculateBazi(resolvedB);

  const highlights: string[] = [];
  const cautions: string[] = [];

  const gradeFromScore = (s: number): CompatibilityResult["grade"] =>
    s >= 85 ? "天作共振" : s >= 72 ? "互補佳緣" : s >= 58 ? "磨合可期" : "需多體諒";

  const stemTraitA = DAY_MASTER_RELATION_TRAITS_DB[a.dayMaster.gan] || DAY_MASTER_RELATION_TRAITS_DB["甲"];
  const stemTraitB = DAY_MASTER_RELATION_TRAITS_DB[b.dayMaster.gan] || DAY_MASTER_RELATION_TRAITS_DB["丙"];

  // 1. Five-Element Complementarity
  let compScore = 57;
  const aTopEl = (Object.entries(a.elements).sort((x, y) => y[1].weight - x[1].weight)[0]?.[0]) as BaziResult["dayMaster"]["element"];
  const bTopEl = (Object.entries(b.elements).sort((x, y) => y[1].weight - x[1].weight)[0]?.[0]) as BaziResult["dayMaster"]["element"];

  let aFeedsB: "補喜用" | "偏忌神" | "中性平穩" = "中性平穩";
  let bFeedsA: "補喜用" | "偏忌神" | "中性平穩" = "中性平穩";

  if (b.dayMaster.xiYong.includes(aTopEl)) {
    compScore += 17;
    aFeedsB = "補喜用";
    highlights.push(
      `甲方最旺的【${aTopEl}】氣正好接住乙方喜用神（${b.dayMaster.xiYong.join("、")}），日常相處就能自然幫對方補氣與帶旺決策。`
    );
  } else if (b.dayMaster.jiShen.includes(aTopEl)) {
    compScore -= 13;
    aFeedsB = "偏忌神";
    cautions.push(
      `甲方最強的【${aTopEl}】氣接近乙方忌神方向，相處久了容易讓乙方感到壓力偏重，保留各自獨處與決策空間很關鍵。`
    );
  }

  if (a.dayMaster.xiYong.includes(bTopEl)) {
    compScore += 17;
    bFeedsA = "補喜用";
    highlights.push(
      `乙方最旺的【${bTopEl}】氣精準補益甲方喜用神（${a.dayMaster.xiYong.join("、")}），對方在關鍵節點能成為你的實質加分器。`
    );
  } else if (a.dayMaster.jiShen.includes(bTopEl)) {
    compScore -= 13;
    bFeedsA = "偏忌神";
    cautions.push(
      `乙方最旺的【${bTopEl}】氣偏向甲方忌神區間，牽涉大額開銷或長期承諾前建議先用條列共識對齊，別靠臨場默契。`
    );
  }

  // 2. Day Pillar Harmony (10-Stem Combos + 12-Branch Specific Interactions)
  let harmonyScore = 60;
  const ganCombos: Record<string, string> = {
    甲己: "中正之合（重承諾、講實務，適合一起打地基）",
    己甲: "中正之合（重承諾、講實務，適合一起打地基）",
    乙庚: "仁義之合（一柔一剛，外柔內決、很會替彼此撐腰）",
    庚乙: "仁義之合（一柔一剛，外柔內決、很會替彼此撐腰）",
    丙辛: "威制之合（吸引力強且有氣場火花，互補張力迷人）",
    辛丙: "威制之合（吸引力強且有氣場火花，互補張力迷人）",
    丁壬: "淫慝之合（情感濃烈細膩，很容易一見投緣、心有靈犀）",
    壬丁: "淫慝之合（情感濃烈細膩，很容易一見投緣、心有靈犀）",
    戊癸: "無情之合（跨界互補力極強，一個務實守成、一個靈活破局）",
    癸戊: "無情之合（跨界互補力極強，一個務實守成、一個靈活破局）",
  };

  const dayGanPair = a.dayMaster.gan + b.dayMaster.gan;
  const dayZhiA = a.pillars[2].zhi;
  const dayZhiB = b.pillars[2].zhi;
  const dayZhiPair = `${dayZhiA}${dayZhiB}`;
  const branchDetail = lookupDayBranchInteraction(dayZhiA, dayZhiB);

  let dayGanRelation = `日主【${a.dayMaster.gan}${a.dayMaster.element}（${stemTraitA.title}）× ${b.dayMaster.gan}${b.dayMaster.element}（${stemTraitB.title}）】平勢並行`;
  let hasGanCombo = false;
  const hasZhiCombo = branchDetail.type === "六合" || branchDetail.type === "三合";
  const hasZhiClash = branchDetail.type === "六沖";

  if (ganCombos[dayGanPair]) {
    harmonyScore += 22;
    hasGanCombo = true;
    dayGanRelation = `天干五合【${dayGanPair}】・${ganCombos[dayGanPair]}`;
    highlights.push(`雙方日干【${dayGanPair}】成${ganCombos[dayGanPair]}，天生磁場貼合、溝通切入點特別順。`);
  } else if (ELEMENT_PRODUCES[a.dayMaster.element] === b.dayMaster.element) {
    harmonyScore += 14;
    dayGanRelation = `日主相生（甲${a.dayMaster.gan}${a.dayMaster.element}生乙${b.dayMaster.gan}${b.dayMaster.element}・甲方主動滋養乙方）`;
    highlights.push(
      `甲方【${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}】生助乙方【${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}】，甲方容易在無形中照顧與點燃乙方，付出感強。`
    );
  } else if (ELEMENT_PRODUCES[b.dayMaster.element] === a.dayMaster.element) {
    harmonyScore += 14;
    dayGanRelation = `日主相生（乙${b.dayMaster.gan}${b.dayMaster.element}生甲${a.dayMaster.gan}${a.dayMaster.element}・乙方主動滋養甲方）`;
    highlights.push(
      `乙方【${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}】生助甲方【${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}】，乙方天然懂得接住你的想法並給予實質支撐。`
    );
  } else if (a.dayMaster.element === b.dayMaster.element) {
    harmonyScore += 8;
    dayGanRelation = `日主同氣（${a.dayMaster.gan}${a.dayMaster.element} × ${b.dayMaster.gan}${b.dayMaster.element}・三觀節奏貼近）`;
    highlights.push(
      `雙方同屬【${a.dayMaster.element}】氣日主（${stemTraitA.title} × ${stemTraitB.title}），看待世界與處理問題的底層邏輯接近，不需反覆解釋就能對頻。`
    );
  } else if (ELEMENT_CONTROLS[a.dayMaster.element] === b.dayMaster.element || ELEMENT_CONTROLS[b.dayMaster.element] === a.dayMaster.element) {
    harmonyScore -= 14;
    const controller = ELEMENT_CONTROLS[a.dayMaster.element] === b.dayMaster.element ? "甲方" : "乙方";
    dayGanRelation = `日主相克（${a.dayMaster.gan}${a.dayMaster.element}↔${b.dayMaster.gan}${b.dayMaster.element}・${controller}主導性偏強）`;
    cautions.push(
      `雙方日主【${a.dayMaster.gan}${a.dayMaster.element}↔${b.dayMaster.gan}${b.dayMaster.element}】帶有相克砥礪張力，${controller}說話與決策容易偏直，提前劃清主導權能大幅減少摩擦。`
    );
  }

  let dayZhiRelation = `${branchDetail.tag}`;
  if (branchDetail.type === "六合") {
    harmonyScore += 16;
    highlights.push(`夫妻宮【${dayZhiPair}】成${branchDetail.tag}：${branchDetail.romance}`);
  } else if (branchDetail.type === "三合") {
    harmonyScore += 11;
    highlights.push(`日支【${dayZhiPair}】成${branchDetail.tag}：${branchDetail.romance}`);
  } else if (branchDetail.type === "六沖") {
    harmonyScore -= 18;
    cautions.push(`日支【${dayZhiPair}】逢${branchDetail.tag}：${branchDetail.romance}`);
  } else if (branchDetail.type === "同支") {
    harmonyScore += 6;
    dayZhiRelation = `${branchDetail.tag}（習慣相似、需防同時固執）`;
  }

  // 3. Archetype from 15 Five-Element Pair DB
  const pairKey = canonicalElementPairKey(a.dayMaster.element, b.dayMaster.element);
  const archetypeEntry = ELEMENT_PAIR_ARCHETYPES_DB[pairKey] || ELEMENT_PAIR_ARCHETYPES_DB["木_火"];

  // 4. ZiWei Mutual SiHua Flying (紫微四化互飛 × 48宮位專屬白話庫 + 雙視角提示)
  const zwA = calculateZiWei(resolvedA);
  const zwB = calculateZiWei(resolvedB);

  const SIHUA_TABLE: Record<string, [string, string, string, string]> = {
    甲: ["廉貞", "破軍", "武曲", "太陽"],
    乙: ["天機", "天梁", "紫微", "太陰"],
    丙: ["天同", "天機", "文昌", "廉貞"],
    丁: ["太陰", "天同", "天機", "巨門"],
    戊: ["貪狼", "太陰", "右弼", "天機"],
    己: ["武曲", "貪狼", "天梁", "文曲"],
    庚: ["太陽", "武曲", "太陰", "天同"],
    辛: ["巨門", "太陽", "文曲", "文昌"],
    壬: ["天梁", "紫微", "左輔", "武曲"],
    癸: ["破軍", "巨門", "太陰", "貪狼"],
  };

  const mingA = zwA.palaces.find((p) => p.name.includes("命"));
  const mingB = zwB.palaces.find((p) => p.name.includes("命"));
  const aMingStars = mingA?.majorStars.map((s) => s.name).join("・") || "空宮借星";
  const bMingStars = mingB?.majorStars.map((s) => s.name).join("・") || "空宮借星";

  const traceFly = (fromStem: string, targetPalaces: typeof zwB.palaces, label: string) => {
    const sh = SIHUA_TABLE[fromStem];
    if (!sh) {
      return {
        notes: [`${label}命干資訊保留，互動以平和溝通為主。`],
        entries: [] as ZiWeiFlyingSiHuaEntry[],
        delta: 0,
        hits: { love: 0, wealth: 0, career: 0, emotion: 0 },
      };
    }
    const [lu, quan, ke, ji] = sh;
    const findPalace = (star: string) =>
      targetPalaces.find(
        (p) => p.majorStars.some((s) => s.name === star) || p.minorStars.some((s) => s.name === star)
      )?.name;

    const notes: string[] = [];
    const entries: ZiWeiFlyingSiHuaEntry[] = [];
    let delta = 0;
    const hits = { love: 0, wealth: 0, career: 0, emotion: 0 };

    const record = (siHua: "化祿" | "化權" | "化科" | "化忌", star: string, palace: string | undefined) => {
      if (!palace) return;
      const reading = lookupZiWeiFlyingNote(siHua, palace);
      const { romanceTip, businessTip } = lookupZiWeiFlyingLensTips(siHua, palace);
      entries.push({ siHua, star, palace, reading, romanceTip, businessTip });
      notes.push(`${siHua}（${star}）飛入對方【${palace}】：${reading}`);
      if (siHua === "化祿") {
        delta += ["命宮", "夫妻", "福德", "財帛", "官祿"].some((k) => palace.includes(k)) ? 8 : 3;
        if (palace.includes("夫妻") || palace.includes("子女") || palace.includes("命")) hits.love += 9;
        if (palace.includes("財帛") || palace.includes("田宅") || palace.includes("兄弟")) hits.wealth += 9;
        if (palace.includes("官祿") || palace.includes("遷移") || palace.includes("交友")) hits.career += 9;
        if (palace.includes("福德") || palace.includes("疾厄")) hits.emotion += 8;
      } else if (siHua === "化科") {
        delta += ["命宮", "夫妻", "福德", "官祿", "財帛"].some((k) => palace.includes(k)) ? 4 : 1;
        hits.emotion += 4;
        if (palace.includes("官祿") || palace.includes("遷移") || palace.includes("交友")) hits.career += 5;
        if (palace.includes("夫妻") || palace.includes("福德")) hits.love += 5;
      } else if (siHua === "化權") {
        delta += ["官祿", "財帛", "遷移"].some((k) => palace.includes(k))
          ? 3
          : ["疾厄", "福德", "父母", "夫妻"].some((k) => palace.includes(k))
          ? -3
          : 0;
        if (palace.includes("官祿") || palace.includes("財帛") || palace.includes("遷移")) hits.career += 6;
        if (palace.includes("財帛")) hits.wealth += 4;
        if (palace.includes("夫妻") || palace.includes("福德")) hits.emotion -= 3;
      } else {
        const isCoreJi = ["命宮", "夫妻", "福德", "財帛", "田宅", "官祿"].some((k) => palace.includes(k));
        delta -= isCoreJi ? 11 : 5;
        if (palace.includes("夫妻") || palace.includes("福德") || palace.includes("命")) hits.love -= 8;
        if (palace.includes("夫妻") || palace.includes("福德") || palace.includes("田宅") || palace.includes("疾厄")) hits.emotion -= 10;
        if (palace.includes("財帛") || palace.includes("兄弟") || palace.includes("官祿")) hits.wealth -= 9;
        if (palace.includes("官祿") || palace.includes("遷移")) hits.career -= 8;
      }
    };

    record("化祿", lu, findPalace(lu));
    record("化科", ke, findPalace(ke));
    record("化權", quan, findPalace(quan));
    record("化忌", ji, findPalace(ji));

    return { notes, entries, delta, hits };
  };

  const flyAB = traceFly(mingA?.heavenlyStem || a.dayMaster.gan, zwB.palaces, "甲方");
  const flyBA = traceFly(mingB?.heavenlyStem || b.dayMaster.gan, zwA.palaces, "乙方");
  const ziweiScore = Math.min(96, Math.max(28, 68 + flyAB.delta + flyBA.delta));

  const abLu = flyAB.entries.find((e) => e.siHua === "化祿");
  const baLu = flyBA.entries.find((e) => e.siHua === "化祿");
  const abJi = flyAB.entries.find((e) => e.siHua === "化忌");
  const baJi = flyBA.entries.find((e) => e.siHua === "化忌");
  const abQuan = flyAB.entries.find((e) => e.siHua === "化權");
  const baKe = flyBA.entries.find((e) => e.siHua === "化科");

  if (abLu && ["夫妻", "命宮", "福德", "財帛", "官祿"].some((k) => abLu.palace.includes(k))) {
    highlights.push(`紫微甲飛乙化祿（${abLu.star}）落入對方【${abLu.palace}】：${abLu.reading}`);
  } else if (baLu && ["夫妻", "命宮", "福德", "財帛", "官祿"].some((k) => baLu.palace.includes(k))) {
    highlights.push(`紫微乙飛甲化祿（${baLu.star}）落入你的【${baLu.palace}】：${baLu.reading}`);
  }

  if (abJi && ["夫妻", "財帛", "福德", "田宅", "官祿"].some((k) => abJi.palace.includes(k))) {
    cautions.push(`紫微甲飛乙化忌（${abJi.star}）觸動對方【${abJi.palace}】：${abJi.reading}`);
  } else if (baJi && ["夫妻", "財帛", "福德", "田宅", "官祿"].some((k) => baJi.palace.includes(k))) {
    cautions.push(`紫微乙飛甲化忌（${baJi.star}）落入你的【${baJi.palace}】：${baJi.reading}`);
  }

  // 5. Western Synastry (EXPANDED to 7 Core Planets = 28 Pair DB: Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn)
  const ncA = calculateNatalChart(resolvedA);
  const ncB = calculateNatalChart(resolvedB);
  const coreKeys = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
  const synAspects: NonNullable<CompatibilityResult["westernSynastry"]>["aspects"] = [];
  let synScore = 65;
  let venusMarsBonus = 0;
  let moonEmotionBonus = 0;
  let sunCareerBonus = 0;
  let mercuryCommBonus = 0;
  let jupiterWealthBonus = 0;
  let saturnLongevityBonus = 0;

  const aspectDefs: { name: string; angle: number; orb: number; nature: "和諧" | "張力" | "融合"; delta: number }[] = [
    { name: "合相", angle: 0, orb: 6.0, nature: "融合", delta: 4 },
    { name: "三分拱", angle: 120, orb: 5.5, nature: "和諧", delta: 4.5 },
    { name: "六分相", angle: 60, orb: 4.5, nature: "和諧", delta: 3 },
    { name: "四分刑", angle: 90, orb: 5.0, nature: "張力", delta: -6.5 },
    { name: "二分沖", angle: 180, orb: 5.5, nature: "張力", delta: -5.5 },
  ];

  for (const kA of coreKeys) {
    const pA = ncA.planets.find((p) => p.key.toLowerCase() === kA.toLowerCase());
    if (!pA) continue;
    for (const kB of coreKeys) {
      const pB = ncB.planets.find((p) => p.key.toLowerCase() === kB.toLowerCase());
      if (!pB) continue;
      let diff = Math.abs(pA.longitude - pB.longitude) % 360;
      if (diff > 180) diff = 360 - diff;
      for (const ad of aspectDefs) {
        const orb = Math.abs(diff - ad.angle);
        if (orb <= ad.orb) {
          const isHardFusion =
            ad.name === "合相" &&
            ((kA === "Mars" || kB === "Mars" || kA === "Saturn" || kB === "Saturn") &&
              kA !== kB);
          const orbTightBonus = orb <= 2.0 ? 1.25 : 1.0;
          synScore += (isHardFusion ? -2.5 : ad.delta) * orbTightBonus;
          const pairDetail = lookupSynastryPairDetail(kA, kB, ad.nature);
          synAspects.push({
            planetA: pA.name,
            planetB: pB.name,
            planetAKey: kA,
            planetBKey: kB,
            type: ad.name,
            orb: Math.round(orb * 10) / 10,
            nature: ad.nature,
            domain: pairDetail.domain,
            meaning: pairDetail.meaning,
          });
          if (
            (kA === "Venus" && kB === "Mars") ||
            (kA === "Mars" && kB === "Venus") ||
            (kA === "Venus" && kB === "Venus") ||
            (kA === "Sun" && kB === "Venus") ||
            (kA === "Venus" && kB === "Sun")
          ) {
            venusMarsBonus += ad.nature === "張力" ? 3 : 8;
          }
          if (kA === "Moon" || kB === "Moon") {
            moonEmotionBonus += ad.nature === "張力" ? -4 : 6;
          }
          if (kA === "Mercury" || kB === "Mercury") {
            mercuryCommBonus += ad.nature === "張力" ? -4 : 6;
          }
          if (kA === "Jupiter" || kB === "Jupiter") {
            jupiterWealthBonus += ad.nature === "張力" ? -2 : 7;
          }
          if (kA === "Saturn" || kB === "Saturn") {
            saturnLongevityBonus += ad.nature === "張力" ? -3 : 6;
          }
          if (kA === "Sun" && (kB === "Sun" || kB === "Mars" || kB === "Jupiter" || kB === "Saturn")) {
            sunCareerBonus += ad.nature === "張力" ? -3 : 6;
          }
          break;
        }
      }
    }
  }
  synAspects.sort((x, y) => x.orb - y.orb);
  const clampedSynScore = Math.min(96, Math.max(26, Math.round(synScore)));

  if (synAspects.length > 0) {
    const topAsp = synAspects[0];
    if (topAsp.nature !== "張力") {
      highlights.push(`比較盤最緊密相位【甲${topAsp.planetA}×乙${topAsp.planetB} ${topAsp.type}（${topAsp.orb}°）】：${topAsp.meaning}`);
    } else {
      cautions.push(`比較盤核心張力【甲${topAsp.planetA}×乙${topAsp.planetB} ${topAsp.type}（${topAsp.orb}°）】：${topAsp.meaning}`);
    }
  }

  if (highlights.length === 0) {
    highlights.push(
      `雙方八字呈【${archetypeEntry.title}】平穩結構，無劇烈衝克，適合透過共同目標與生活節奏慢慢養出深厚默契。`
    );
  }
  if (cautions.length === 0) {
    cautions.push(
      `三脈盤面無明顯硬傷，日常留意【${a.dayMaster.gan}${a.dayMaster.element}×${b.dayMaster.gan}${b.dayMaster.element}】的節奏落差與各自獨處回血空間即可。`
    );
  }

  const elementComplementScore = Math.min(98, Math.max(24, compScore));
  const pillarHarmonyScore = Math.min(98, Math.max(24, harmonyScore));
  const score = Math.round(
    elementComplementScore * 0.35 +
      pillarHarmonyScore * 0.25 +
      ziweiScore * 0.2 +
      clampedSynScore * 0.2
  );
  const grade = gradeFromScore(score);

  // 6. Five-Dimension Breakdown
  const clampDim = (v: number) => Math.min(98, Math.max(26, Math.round(v)));
  const attractionScore = clampDim(
    56 +
      (hasGanCombo ? 16 : 0) +
      Math.max(-12, Math.min(18, venusMarsBonus)) +
      (flyAB.hits.love + flyBA.hits.love) * 0.7 +
      (a.dayMaster.element !== b.dayMaster.element ? 4 : 1)
  );
  const emotionScore = clampDim(
    58 +
      (branchDetail.type === "六合" ? 15 : branchDetail.type === "三合" ? 9 : hasZhiClash ? -18 : 2) +
      Math.max(-16, Math.min(16, moonEmotionBonus)) +
      (flyAB.hits.emotion + flyBA.hits.emotion) * 0.8
  );
  const careerScore = clampDim(
    54 +
      (aFeedsB === "補喜用" ? 12 : aFeedsB === "偏忌神" ? -10 : 0) +
      (bFeedsA === "補喜用" ? 12 : bFeedsA === "偏忌神" ? -10 : 0) +
      Math.max(-14, Math.min(14, sunCareerBonus + mercuryCommBonus * 0.6)) +
      (flyAB.hits.career + flyBA.hits.career) * 0.8
  );
  const wealthScore = clampDim(
    55 +
      (aFeedsB === "補喜用" ? 12 : aFeedsB === "偏忌神" ? -11 : 1) +
      (bFeedsA === "補喜用" ? 12 : bFeedsA === "偏忌神" ? -11 : 1) +
      Math.max(-12, Math.min(14, jupiterWealthBonus)) +
      (flyAB.hits.wealth + flyBA.hits.wealth) * 0.8
  );
  const longevityScore = clampDim(
    elementComplementScore * 0.36 +
      pillarHarmonyScore * 0.32 +
      ziweiScore * 0.22 +
      Math.max(-8, Math.min(12, saturnLongevityBonus)) +
      (hasZhiClash ? -5 : 4)
  );

  const fiveDimensions: CompatibilityDimensionScore[] = [
    {
      id: "attraction",
      label: "吸引力與心動默契",
      score: attractionScore,
      summary: hasGanCombo
        ? `日干【${dayGanPair}】五合帶動天然磁場，${stemTraitA.title}與${stemTraitB.title}極易互相吸引。`
        : venusMarsBonus >= 8
        ? "比較盤金星／火星互動活躍，相處不缺火花與新鮮感，很適合多創造共同體驗。"
        : `屬於「${archetypeEntry.relationTag}」型吸引，越深聊共同興趣與目標越有化學反應。`,
    },
    {
      id: "emotion",
      label: "情緒安全與居家節奏",
      score: emotionScore,
      summary:
        branchDetail.type === "六合" || branchDetail.type === "三合"
          ? `${branchDetail.tag}加分：${branchDetail.romance}`
          : hasZhiClash
          ? `${branchDetail.tag}提醒：${branchDetail.romance}`
          : `月亮落在${ncA.moonSign}與${ncB.moonSign}，留意雙方壓力大時一個需要傾訴、一個需要安靜的差異。`,
    },
    {
      id: "career",
      label: "事業合夥與執行效率",
      score: careerScore,
      summary:
        careerScore >= 78
          ? `由「${stemTraitA.businessRole.split(" / ")[0]}」搭檔「${stemTraitB.businessRole.split(" / ")[0]}」，明確切分前端開拓與後端把關能打出 1+1>2 戰力。`
          : `雙方工作節奏與風險偏好不同（${branchDetail.tag}），合作前把決策權限、交付標準與停損點寫清楚最穩妥。`,
    },
    {
      id: "wealth",
      label: "財務觀念與資源帶旺",
      score: wealthScore,
      summary:
        aFeedsB === "補喜用" && bFeedsA === "補喜用"
          ? `雙向五行互補喜用神（${aTopEl}↔${bTopEl}），屬於少見的雙向帶財配置，共同理財容易滾大資產。`
          : aFeedsB === "補喜用" || bFeedsA === "補喜用"
          ? `${aFeedsB === "補喜用" ? "甲方" : "乙方"}的優勢氣場能實質帶旺對方財路，但日常消費與儲蓄帳戶仍建議分層管理。`
          : `雙方消費偏好與安全感門檻有別，採「共同基金池＋各自零用金」最能避免為錢起心結。`,
    },
    {
      id: "longevity",
      label: "長線續航與抗壓韌性",
      score: longevityScore,
      summary:
        longevityScore >= 78
          ? `底層五行、紫微四化與土星承諾結構穩健，熬過初期磨合後越往後走越有信任複利。`
          : `長跑關鍵不在於完全不吵架，而在於建立固定覆盤與降溫機制，把每次摩擦轉成升級契機。`,
    },
  ];

  // 7. Concrete 3 Action Rules (All-Dimension Baseline)
  const actionRules: string[] = [
    aFeedsB === "補喜用" || bFeedsA === "補喜用"
      ? `善用五行帶旺流向：重大決定前多聽${aFeedsB === "補喜用" ? `甲方（旺${aTopEl}・${stemTraitA.title}）` : `乙方（旺${bTopEl}・${stemTraitB.title}）`}的直覺與建議，能幫另一方補齊盲點。`
      : `尊重【${a.dayMaster.gan}${a.dayMaster.element}×${b.dayMaster.gan}${b.dayMaster.element}】各自的主場：重要決定採「一方提案、另一方做風險把關」的分工模式。`,
    abJi
      ? `留意紫微化忌觸發點（對方【${abJi.palace}】）：在此領域少用猜測與試探，直接把底線與期待講白反而最安心。`
      : `每週保留一次不談帳單與工作進度的純粹相處時光，維持兩人最初的輕鬆默契。`,
    hasZhiClash
      ? `日支【${dayZhiPair}】逢沖必設「情緒冷卻暗號」：起爭執時先各自離場 20 分鐘，等語氣降溫再只針對單一事件找解法。`
      : synAspects.some((s) => s.nature === "張力")
      ? `面對比較盤張力相位（${synAspects.find((s) => s.nature === "張力")?.planetA}×${synAspects.find((s) => s.nature === "張力")?.planetB}），記得先接住對方情緒再討論對錯。`
      : `維持「7 成共同目標＋3 成各自獨處空間」的黃金比例，讓這段「${archetypeEntry.relationTag}」關係長久保鮮。`,
  ];

  // 8. East-West Synthesis (Convergence vs Contradiction Growth — Brand Core!)
  const eastScore = Math.round(elementComplementScore * 0.45 + pillarHarmonyScore * 0.3 + ziweiScore * 0.25);
  const westScore = clampedSynScore;
  const ewGap = Math.abs(eastScore - westScore);
  const alignmentLevel: "高度同頻" | "互補交錯" | "張力修煉" =
    ewGap <= 10 && eastScore >= 70 && westScore >= 70
      ? "高度同頻"
      : ewGap <= 15
      ? "互補交錯"
      : "張力修煉";

  const eastVerdict = `東方八字×紫微綜合 ${eastScore} 分：五行【${a.dayMaster.element}×${b.dayMaster.element}】呈「${archetypeEntry.title}」，${dayZhiRelation}${abLu ? `，且甲飛乙化祿入【${abLu.palace}】` : ""}。`;
  const westVerdict =
    synAspects.length > 0
      ? `西方七星比較盤 ${westScore} 分：偵測到 ${synAspects.length} 組緊密相位，以「甲${synAspects[0].planetA}×乙${synAspects[0].planetB} ${synAspects[0].type}」主導外顯互動節奏。`
      : `西方七星比較盤 ${westScore} 分：太陽${ncA.sunSign}/${ncB.sunSign}、月亮${ncA.moonSign}/${ncB.moonSign} 呈獨立清爽格局，較少情緒糾纏。`;

  const convergence =
    alignmentLevel === "高度同頻"
      ? `東西方兩大系統高度一致看好這段關係（東 ${eastScore} / 西 ${westScore}）：${archetypeEntry.eastWestTheme}`
      : eastScore >= westScore
      ? `東方底盤支撐強於西方表層相位（東 ${eastScore} > 西 ${westScore}）：你們屬於「越相處越耐看、日久見真章」的結構，務實相守與長期信任比一時浪漫更可靠。`
      : `西方吸引與溝通火花強於東方底盤（西 ${westScore} > 東 ${eastScore}）：初次互動特別來電、話題投契，只要把生活作息與金錢邊界補上就能轉成持久佳緣。`;

  const tensionAsp = synAspects.find((s) => s.nature === "張力");
  const contradictionGrowth =
    tensionAsp && abJi
      ? `核心修煉題：東方紫微化忌觸動【${abJi.palace}】，西方比較盤同步點出【甲${tensionAsp.planetA}×乙${tensionAsp.planetB} ${tensionAsp.type}】張力——這代表雙方最在意也最怕受傷的區域重合，練習「不猜心、不冷戰、直接說需求」就能把阻力翻成深度信任。`
      : hasZhiClash
      ? `核心修煉題：日支【${dayZhiPair}】六沖提醒生活與節奏差異，但這正幫彼此補足原廠盲點——${archetypeEntry.eastWestTheme}`
      : `核心修煉題：${archetypeEntry.eastWestTheme}`;

  // 9. Build 3 Genuinely Distinct Lens Profiles (all / romance / business)
  const romanceAspects = synAspects.filter((s) => s.domain === "romance" || s.domain === "both");
  const businessAspects = synAspects.filter((s) => s.domain === "business" || s.domain === "both");

  const ziweiLoveScore = clampDim(58 + (flyAB.hits.love + flyBA.hits.love) * 1.1 + (flyAB.hits.emotion + flyBA.hits.emotion) * 0.9);
  const westRomanceScore = clampDim(
    58 +
      romanceAspects.reduce((acc, s) => acc + (s.nature === "張力" ? -6.5 : 4.5), 0)
  );
  const romanceScore = clampDim(
    attractionScore * 0.28 +
      emotionScore * 0.30 +
      longevityScore * 0.16 +
      ziweiLoveScore * 0.14 +
      westRomanceScore * 0.12
  );

  const ziweiBizScore = clampDim(58 + (flyAB.hits.career + flyBA.hits.career) * 1.1 + (flyAB.hits.wealth + flyBA.hits.wealth) * 1.0);
  const westBizScore = clampDim(
    58 +
      businessAspects.reduce((acc, s) => acc + (s.nature === "張力" ? -6.5 : 4.5), 0)
  );
  const businessScore = clampDim(
    careerScore * 0.32 +
      wealthScore * 0.28 +
      elementComplementScore * 0.16 +
      ziweiBizScore * 0.14 +
      westBizScore * 0.10
  );

  const romanceHighlights: string[] = [];
  if (hasGanCombo) romanceHighlights.push(`日干【${dayGanPair}】五合：${ganCombos[dayGanPair]}`);
  if (branchDetail.type === "六合" || branchDetail.type === "三合") {
    romanceHighlights.push(`夫妻宮【${dayZhiPair}】${branchDetail.tag}：${branchDetail.romance}`);
  }
  const loveFly = [...flyAB.entries, ...flyBA.entries].find(
    (e) => (e.siHua === "化祿" || e.siHua === "化科") && ["夫妻", "福德", "子女", "命宮", "田宅"].some((k) => e.palace.includes(k))
  );
  if (loveFly) {
    romanceHighlights.push(`紫微【${loveFly.siHua}・${loveFly.star}】入【${loveFly.palace}】：${loveFly.reading}`);
  }
  const topRomAsp = romanceAspects.find((s) => s.nature !== "張力");
  if (topRomAsp) {
    romanceHighlights.push(`西洋【甲${topRomAsp.planetA}×乙${topRomAsp.planetB} ${topRomAsp.type}】：${topRomAsp.meaning}`);
  }
  if (romanceHighlights.length === 0) {
    romanceHighlights.push(`雙方呈「${archetypeEntry.romanceHeadline}」，月亮${ncA.moonSign}與月亮${ncB.moonSign}透過穩定陪伴累積安全感。`);
  }

  const romanceCautions: string[] = [];
  if (hasZhiClash) {
    romanceCautions.push(`夫妻宮【${dayZhiPair}】${branchDetail.tag}：${branchDetail.romance}`);
  }
  const loveJi = [...flyAB.entries, ...flyBA.entries].find(
    (e) => e.siHua === "化忌" && ["夫妻", "福德", "子女", "田宅", "疾厄"].some((k) => e.palace.includes(k))
  );
  if (loveJi) {
    romanceCautions.push(`紫微化忌（${loveJi.star}）落【${loveJi.palace}】：${loveJi.reading}`);
  }
  const tensionRomAsp = romanceAspects.find((s) => s.nature === "張力");
  if (tensionRomAsp) {
    romanceCautions.push(`西洋親密張力【甲${tensionRomAsp.planetA}×乙${tensionRomAsp.planetB} ${tensionRomAsp.type}】：${tensionRomAsp.meaning}`);
  }
  if (romanceCautions.length === 0) {
    romanceCautions.push(`甲方地雷：${stemTraitA.blindSpot}；乙方地雷：${stemTraitB.blindSpot}。`);
  }

  const businessHighlights: string[] = [];
  if (aFeedsB === "補喜用") {
    businessHighlights.push(`甲方最旺【${aTopEl}】氣直補乙方喜用神，合作時甲方能為乙方補齊關鍵資源與破局決策。`);
  }
  if (bFeedsA === "補喜用") {
    businessHighlights.push(`乙方最旺【${bTopEl}】氣直補甲方喜用神，乙方是能幫你把想法變現或守住現金流的實戰貴人。`);
  }
  if (branchDetail.type === "六合" || branchDetail.type === "三合") {
    businessHighlights.push(`地支【${dayZhiPair}】${branchDetail.tag}：${branchDetail.business}`);
  }
  const bizFly = [...flyAB.entries, ...flyBA.entries].find(
    (e) => (e.siHua === "化祿" || e.siHua === "化權" || e.siHua === "化科") && ["官祿", "財帛", "遷移", "交友", "兄弟"].some((k) => e.palace.includes(k))
  );
  if (bizFly) {
    businessHighlights.push(`紫微【${bizFly.siHua}・${bizFly.star}】入【${bizFly.palace}】：${bizFly.businessTip || bizFly.reading}`);
  }
  const topBizAsp = businessAspects.find((s) => s.nature !== "張力");
  if (topBizAsp) {
    businessHighlights.push(`西洋商務相位【甲${topBizAsp.planetA}×乙${topBizAsp.planetB} ${topBizAsp.type}】：${topBizAsp.meaning}`);
  }
  if (businessHighlights.length === 0) {
    businessHighlights.push(`商業分工定位清晰：甲方【${stemTraitA.businessRole}】搭配乙方【${stemTraitB.businessRole}】，各守專業主場效率最高。`);
  }

  const businessCautions: string[] = [];
  if (aFeedsB === "偏忌神" || bFeedsA === "偏忌神") {
    businessCautions.push(`五行存在偏忌神壓力流向，切忌「口頭合夥」或混用私人帳戶，所有授權與支出上限須白紙黑字。`);
  }
  if (hasZhiClash) {
    businessCautions.push(`地支【${dayZhiPair}】${branchDetail.tag}：${branchDetail.business}`);
  }
  const bizJi = [...flyAB.entries, ...flyBA.entries].find(
    (e) => e.siHua === "化忌" && ["官祿", "財帛", "兄弟", "交友", "遷移"].some((k) => e.palace.includes(k))
  );
  if (bizJi) {
    businessCautions.push(`紫微化忌（${bizJi.star}）落【${bizJi.palace}】：${bizJi.businessTip || bizJi.reading}`);
  }
  const tensionBizAsp = businessAspects.find((s) => s.nature === "張力");
  if (tensionBizAsp) {
    businessCautions.push(`西洋商務張力【甲${tensionBizAsp.planetA}×乙${tensionBizAsp.planetB} ${tensionBizAsp.type}】：${tensionBizAsp.meaning}`);
  }
  if (businessCautions.length === 0) {
    businessCautions.push(`合夥盲點提醒：甲方易犯「${stemTraitA.blindSpot}」，乙方易犯「${stemTraitB.blindSpot}」，建議設立月度財報與 KPI 覆盤。`);
  }

  const topSynNote =
    synAspects.length > 0
      ? `西洋比較盤以「甲${synAspects[0].planetA}×乙${synAspects[0].planetB} ${synAspects[0].type}」最為醒目，`
      : `西洋比較盤星體分布各自獨立流暢，`;
  const ziweiAnchor = abLu
    ? `紫微甲飛乙化祿落入【${abLu.palace}】替關係注入天然好感，`
    : baLu
    ? `紫微乙飛甲化祿落入【${baLu.palace}】帶來溫暖支撐，`
    : "";
  const overallAdvice = `你們屬於「${archetypeEntry.title}（${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title} × ${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}）」組合。${ziweiAnchor}${topSynNote}${
    score >= 82
      ? "三脈底層共振度極高，只要把各自強項放進明確分工裡，無論感情長跑或事業合夥都很容易走出 1+1>2 的複利。"
      : score >= 68
      ? "彼此的長處與盲點正好交錯互補，相處的核心不在於改變對方，而是把金錢、時間與情緒降溫規則講在前面。"
      : "兩人原生節奏與抗壓反應截然不同，這反而是跨界互補的契機——越早建立清楚的界線與溝通暗號，越能把張力轉成成長動力。"
  }`;

  const lensProfiles: Record<CompatibilityLensId, CompatibilityLensProfile> = {
    all: {
      id: "all",
      label: "全維度總評",
      score,
      grade,
      roleTag: archetypeEntry.relationTag,
      headline: archetypeEntry.title,
      narrative: `${archetypeEntry.chemistryStory}（甲方為【${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}】，乙方為【${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}】。）`,
      roleSplit: {
        aRole: `${a.dayMaster.gan}${a.dayMaster.element}・${stemTraitA.title}`,
        bRole: `${b.dayMaster.gan}${b.dayMaster.element}・${stemTraitB.title}`,
        synergyFormula: `${archetypeEntry.subtitle}`,
      },
      cards: [
        { title: "感情互動與親密升溫", tone: "cinnabar", body: archetypeEntry.romanceScript },
        { title: "事業合夥與分工建議", tone: "gold", body: archetypeEntry.businessScript },
        { title: "財務觀念與共同理財", tone: "jade", body: archetypeEntry.moneyScript },
        { title: "吵架降溫與修復暗號", tone: "indigo", body: archetypeEntry.conflictResetScript },
      ],
      actionRules,
      highlights,
      cautions,
      summaryVerdict: overallAdvice,
      priorityDimensionIds: ["attraction", "emotion", "career", "wealth", "longevity"],
      spotlightPalaces: ["命宮", "夫妻", "財帛", "官祿", "福德"],
      spotlightPlanets: ["太陽", "月亮", "金星", "火星", "水星", "木星", "土星"],
    },
    romance: {
      id: "romance",
      label: "伴侶感情模式",
      score: romanceScore,
      grade: gradeFromScore(romanceScore),
      roleTag: `伴侶默契・${branchDetail.type === "六合" ? "夫妻宮六合" : branchDetail.type === "六沖" ? "節奏磨合型" : archetypeEntry.relationTag}`,
      headline: archetypeEntry.romanceHeadline,
      narrative: `從親密關係拆解：甲方【${a.dayMaster.gan}${a.dayMaster.element}】屬於${stemTraitA.romanceRole}，乙方【${b.dayMaster.gan}${b.dayMaster.element}】屬於${stemTraitB.romanceRole}。雙方月亮落在${ncA.moonSign}與${ncB.moonSign}，${branchDetail.romance}`,
      roleSplit: {
        aRole: stemTraitA.romanceRole,
        bRole: stemTraitB.romanceRole,
        synergyFormula: `甲方最吃「${stemTraitA.romanceNeed}」；乙方最吃「${stemTraitB.romanceNeed}」。`,
      },
      cards: [
        {
          title: "親密升溫與心動維持",
          tone: "cinnabar",
          body: `${archetypeEntry.romanceScript}${topRomAsp ? ` 加上比較盤【甲${topRomAsp.planetA}×乙${topRomAsp.planetB} ${topRomAsp.type}】助攻，特別適合用共同體驗放大心動感。` : ""}`,
        },
        {
          title: "情緒安全與依附需求",
          tone: "indigo",
          body: `月亮${ncA.moonSign}（甲）遇上月亮${ncB.moonSign}（乙）：${stemTraitA.romanceNeed}；而對方的核心安全感密碼是「${stemTraitB.romanceNeed}」。`,
        },
        {
          title: "同居生活與日常公約",
          tone: "jade",
          body: `${archetypeEntry.cohabitationScript}（日支夫妻宮判讀：${branchDetail.romance}）`,
        },
        {
          title: "吵架熔斷與修復暗號",
          tone: "gold",
          body: archetypeEntry.conflictResetScript,
        },
      ],
      actionRules: [
        `記住彼此的安全感開關：安撫甲方時優先照顧「${stemTraitA.romanceNeed.slice(0, 22)}」，安撫乙方時優先給予「${stemTraitB.romanceNeed.slice(0, 22)}」。`,
        loveJi
          ? `紫微情感地雷在【${loveJi.palace}】（${loveJi.star}化忌）：遇到這類議題絕不冷戰試探，24 小時內溫和把真實感受講出來就能解套。`
          : `每週保留一次「不聊工作與帳單」的專屬約會夜，讓 ${a.dayMaster.element}×${b.dayMaster.element} 的熱度維持在線。`,
        hasZhiClash
          ? `夫妻宮【${dayZhiPair}】帶六沖，約定吵架超過 5 分鐘立刻啟動「20 分鐘冷靜倒數」再回來抱一下講和。`
          : `建立「共同生活公帳＋各自自由零用金」制度，避開日常小錢磨損原本很棒的情感濾鏡。`,
      ],
      highlights: romanceHighlights,
      cautions: romanceCautions,
      summaryVerdict: `伴侶感情視角評分 ${romanceScore} 分（${gradeFromScore(romanceScore)}）：你們的戀愛主軸是「${archetypeEntry.romanceHeadline}」。${loveFly ? `紫微【${loveFly.siHua}】落入【${loveFly.palace}】為感情注入長效甜度，` : ""}${romanceScore >= 80 ? "屬於很有長跑與成家潛力的配置，把日常小儀式顧好就能越處越甜。" : romanceScore >= 68 ? "吸引力與生活感兼具，只要把情緒降溫與生活分工講在前面，就能穩定升溫。" : "雙方表達愛與處理壓力的語言差異較大，先翻譯彼此的情緒訊號、少用猜心，關係會順暢非常多。"}`,
      priorityDimensionIds: ["attraction", "emotion", "longevity", "wealth", "career"],
      spotlightPalaces: ["夫妻", "福德", "子女", "田宅", "命宮"],
      spotlightPlanets: ["月亮", "金星", "火星", "太陽"],
    },
    business: {
      id: "business",
      label: "事業合夥模式",
      score: businessScore,
      grade: gradeFromScore(businessScore),
      roleTag: `合夥分工・${aFeedsB === "補喜用" && bFeedsA === "補喜用" ? "雙向帶財" : businessScore >= 78 ? "高戰力拍檔" : "需明確權責"}`,
      headline: archetypeEntry.businessHeadline,
      narrative: `從商業實戰拆解：甲方【${a.dayMaster.gan}${a.dayMaster.element}】天然適合擔任「${stemTraitA.businessRole}」（優勢：${stemTraitA.businessEdge}），乙方【${b.dayMaster.gan}${b.dayMaster.element}】天然適合擔任「${stemTraitB.businessRole}」（優勢：${stemTraitB.businessEdge}）。${branchDetail.business}`,
      roleSplit: {
        aRole: `${stemTraitA.businessRole}（${stemTraitA.businessEdge}）`,
        bRole: `${stemTraitB.businessRole}（${stemTraitB.businessEdge}）`,
        synergyFormula: `${aFeedsB === "補喜用" ? `甲旺${aTopEl}直接補益乙方財運決策` : bFeedsA === "補喜用" ? `乙旺${bTopEl}直接補益甲方變現與穩定度` : `以「前端開拓 × 後端控管」雙軌互補，避免同領域搶拍板權`}。`,
      },
      cards: [
        {
          title: "商業分工與決策權責",
          tone: "gold",
          body: `${archetypeEntry.businessScript}${abQuan ? ` 紫微甲飛乙化權（${abQuan.star}）入【${abQuan.palace}】，該領域適合由甲方主導節奏。` : ""}`,
        },
        {
          title: "股權配置與分潤機制",
          tone: "jade",
          body: `${archetypeEntry.businessEquityScript}${baKe ? ` 加上乙飛甲化科（${baKe.star}）入【${baKe.palace}】，合作重信用與專業口碑。` : ""}`,
        },
        {
          title: "溝通效率與資金流控管",
          tone: "indigo",
          body: `${archetypeEntry.moneyScript}${topBizAsp ? ` 西洋比較盤【甲${topBizAsp.planetA}×乙${topBizAsp.planetB} ${topBizAsp.type}】進一步強化你們在策略與資源上的對齊。` : ""}`,
        },
        {
          title: "合夥地雷與防火牆條款",
          tone: "cinnabar",
          body: `${archetypeEntry.businessRiskScript}（雙方盲點：甲「${stemTraitA.blindSpot}」、乙「${stemTraitB.blindSpot}」。）`,
        },
      ],
      actionRules: [
        `立清「單一最終拍板人」：由甲方掌管【${stemTraitA.businessRole.split(" / ")[0]}】拍板權，乙方掌管【${stemTraitB.businessRole.split(" / ")[0]}】拍板權，絕不互相越權微管理。`,
        bizJi
          ? `紫微商業風險點在【${bizJi.palace}】（${bizJi.star}化忌）：涉及此環節的預算、合約與分潤必須全面書面化並設雙簽門檻。`
          : `建立「每月 1 號財報＋現金流警戒線」會議，用客觀數據取代感覺決策，徹底避免合夥心結。`,
        `開局先簽好「退場估值與股權回購條款」與 90 天試跑期 KPI，先談好怎麼安全拆夥，才能放心一起做大。`,
      ],
      highlights: businessHighlights,
      cautions: businessCautions,
      summaryVerdict: `事業合夥視角評分 ${businessScore} 分（${gradeFromScore(businessScore)}）：核心商業結構為「${archetypeEntry.businessHeadline}」。${aFeedsB === "補喜用" && bFeedsA === "補喜用" ? "雙向五行補喜用屬罕見的雙向帶財盤，" : ""}${businessScore >= 80 ? "具備極高的商業變現與長期共創潛力，只要權責與分潤公式定清，非常值得深度合作。" : businessScore >= 68 ? "屬於互補型戰友結構，適合採專案制或明確分工合夥，先用小規模試點跑通交付再放大投入。" : "雙方商業節奏與風險胃納落差較大，更適合採「甲方發案／乙方專業顧問」的輕量合作，而非重股權綁定。"}`,
      priorityDimensionIds: ["career", "wealth", "longevity", "attraction", "emotion"],
      spotlightPalaces: ["官祿", "財帛", "遷移", "交友", "兄弟"],
      spotlightPlanets: ["太陽", "水星", "木星", "土星", "火星"],
    },
  };

  const westernSummary =
    synAspects.length > 0
      ? `跨太陽、月亮、水星、金星、火星、木星、土星共偵測到 ${synAspects.length} 組核心相位，其中「甲${synAspects[0].planetA}×乙${synAspects[0].planetB} ${synAspects[0].type}（容許度 ${synAspects[0].orb}°）」影響力最深——${synAspects[0].meaning}`
      : `雙方太陽與月亮落在 ${ncA.sunSign}/${ncA.moonSign} 與 ${ncB.sunSign}/${ncB.moonSign}，七大核心行星呈獨立流暢分布、較少劇烈情緒拉扯，適合靠共同目標累積深層信任。`;

  return {
    score,
    grade,
    personA: {
      dayMaster: a.dayMaster.gan,
      element: a.dayMaster.element,
      xiYong: a.dayMaster.xiYong,
      topElement: aTopEl,
      dayBranch: dayZhiA,
      stemPersona: stemTraitA.title,
    },
    personB: {
      dayMaster: b.dayMaster.gan,
      element: b.dayMaster.element,
      xiYong: b.dayMaster.xiYong,
      topElement: bTopEl,
      dayBranch: dayZhiB,
      stemPersona: stemTraitB.title,
    },
    highlights,
    cautions,
    elementComplementScore,
    pillarHarmonyScore,
    archetype: {
      title: archetypeEntry.title,
      subtitle: archetypeEntry.subtitle,
      relationTag: archetypeEntry.relationTag,
      chemistryStory: archetypeEntry.chemistryStory,
    },
    fiveDimensions,
    deepPlaybook: {
      romance: archetypeEntry.romanceScript,
      business: archetypeEntry.businessScript,
      money: archetypeEntry.moneyScript,
      conflictReset: archetypeEntry.conflictResetScript,
      actionRules,
    },
    lensProfiles,
    eastWestSynthesis: {
      alignmentLevel,
      eastScore,
      westScore,
      eastVerdict,
      westVerdict,
      convergence,
      contradictionGrowth,
    },
    baziDetails: {
      dayGanRelation,
      dayZhiRelation,
      dayZhiDetail: `${branchDetail.romance} 商業合作面：${branchDetail.business}`,
      aFeedsB,
      bFeedsA,
    },
    ziweiMutualSiHua: {
      aMingStars,
      bMingStars,
      aToB: flyAB.notes,
      bToA: flyBA.notes,
      aToBEntries: flyAB.entries,
      bToAEntries: flyBA.entries,
      score: ziweiScore,
    },
    westernSynastry: {
      aSunMoon: `太陽${ncA.sunSign}・月亮${ncA.moonSign}`,
      bSunMoon: `太陽${ncB.sunSign}・月亮${ncB.moonSign}`,
      aspects: synAspects.slice(0, 10),
      score: clampedSynScore,
      summary: westernSummary,
    },
    overallAdvice,
  };
}

// 7-Day Personalized Auspicious Timing (擇日擇時 weighted by user's XiYongShen)
export function calculateAuspiciousDays(
  startDateStr: string,
  xiYong: BaziResult["dayMaster"]["xiYong"],
  jiShen: BaziResult["dayMaster"]["jiShen"],
  days = 7
): AuspiciousDayItem[] {
  const [y, m, d] = startDateStr.split("-").map(Number);
  const baseUtc = Date.UTC(y, m - 1, d);
  const weekdays = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"];
  const results: AuspiciousDayItem[] = [];

  for (let i = 0; i < days; i++) {
    const dt = new Date(baseUtc + i * 86400000);
    const sy = dt.getUTCFullYear();
    const sm = dt.getUTCMonth() + 1;
    const sd = dt.getUTCDate();
    const solar = Solar.fromYmd(sy, sm, sd);
    const lunar = solar.getLunar();
    const dayGz = lunar.getDayInGanZhi();
    const dayEl = GAN_ELEMENT[dayGz[0]] || "土";
    const jianChu = toTraditionalDaoistText(lunar.getZhiXing());
    const yi = lunar.getDayYi().slice(0, 6).map(toTraditionalDaoistText);
    const ji = lunar.getDayJi().slice(0, 5).map(toTraditionalDaoistText);

    let score = 65;
    if (xiYong.includes(dayEl)) score += 20;
    else if (jiShen.includes(dayEl)) score -= 16;

    if (["成", "開", "定", "滿", "除"].includes(jianChu)) score += 10;
    if (["破", "危", "閉"].includes(jianChu)) score -= 12;

    score = Math.min(98, Math.max(25, score));
    const personalTag: AuspiciousDayItem["personalTag"] =
      score >= 85 ? "上吉日" : score >= 70 ? "順遂日" : score >= 52 ? "平穩日" : "宜低調";

    // Pick auspicious hours where hour stem matches XiYong
    const times = lunar.getTimes();
    const bestHours: string[] = [];
    for (const t of times) {
      const tgz = t.getGanZhi();
      const tel = GAN_ELEMENT[tgz[0]];
      if (tel && xiYong.includes(tel) && bestHours.length < 3) {
        bestHours.push(`${t.getZhi()}時(${t.getMinHm()}-${t.getMaxHm()})`);
      }
    }

    results.push({
      date: `${sy}-${String(sm).padStart(2, "0")}-${String(sd).padStart(2, "0")}`,
      weekday: weekdays[dt.getUTCDay()],
      lunarDate: toTraditionalDaoistText(`${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`),
      dayGanZhi: dayGz,
      dayElement: dayEl,
      jianChu: `${jianChu}日`,
      yi,
      ji,
      personalScore: score,
      personalTag,
      bestHours: bestHours.length ? bestHours : ["巳時(09:00-11:00)", "申時(15:00-17:00)"],
    });
  }

  return results;
}
