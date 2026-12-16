import { composeCrossDimPlainAction } from "../data/personalPlaybookDB";
import {
  buildCrossVerificationSummaryVernacular,
  buildUserLifeSynthesis,
} from "../data/vernacularNarrativeDB";
import { analyzeWuXingTongGuan } from "../data/wuxingDeepDB";
import { findZiWeiPalace } from "../data/ziweiSynthesisDB";
import type {
  BaziResult,
  BirthRuneProfile,
  CrossSystemKey,
  CrossSystemSummary,
  CrossSystemVote,
  CrossVerificationItem,
  EastWestDimensionDialectic,
  EastWestEpistemologyTopic,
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
import { buildAstroDeepAnalysis } from "./astroDeepAnalysisEngine";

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

const DIMENSION_LENS_META: Record<
  CrossVerificationItem["dimension"],
  {
    eastLensTitle: string;
    westLensTitle: string;
    eastFocus: string;
    westFocus: string;
  }
> = {
  事業官祿: {
    eastLensTitle: "東方視角：外在舞台、格局氣數與大運順逆",
    westLensTitle: "西方視角：天頂天命、內在驅動與能量發聲",
    eastFocus: "月令格局清純度、紫微官祿星曜與流年外在資源承接力",
    westFocus: "天頂 MC 社會角色、行星尊貴相位與人類圖喉嚨／意志力運作機制",
  },
  財運累積: {
    eastLensTitle: "東方視角：財星承載力、庫藏結構與空間旺氣",
    westLensTitle: "西方視角：價值觀星象、流年週期與風險節律",
    eastFocus: "日主承財力、紫微財帛宮祿忌與流年八白九紫空間旺氣",
    westFocus: "金星木星相位平衡、人類圖中心定義與本命塔羅流年牌節奏",
  },
  感情人際: {
    eastLensTitle: "東方視角：夫妻宮位互動、地支沖合與緣分時機",
    westLensTitle: "西方視角：依附原型、情緒中心與星象張力",
    eastFocus: "日支夫妻宮刑沖合害、紫微夫妻四化與姓名人際磁場",
    westFocus: "金星月亮交角、人類圖情緒波與印度月宿關係原型",
  },
  壓力健康: {
    eastLensTitle: "東方視角：五行寒暖燥濕、疾厄宮位與太歲沖動",
    westLensTitle: "西方視角：神經負荷、能量中心回血與土星壓力週期",
    eastFocus: "五行偏枯通關狀態、紫微疾厄宮壓力分與年度太歲節氣變化",
    westFocus: "人類圖非自己耗損訊號、行星張力相位與印度土星七年半負荷",
  },
  流年轉折: {
    eastLensTitle: "東方視角：干支流年 K 線、太歲刑合與飛星入中",
    westLensTitle: "西方視角：希臘歲運主星、個人流年數與塔羅年度主題",
    eastFocus: "八字流年大運生剋、紫微流年四化壓力與九運流年飛星方位",
    westFocus: "希臘小限啟動宮位、生命靈數個人流年週期與年度塔羅原型",
  },
  天賦決策: {
    eastLensTitle: "東方視角：日主格局骨架、命宮主星與三才氣機",
    westLensTitle: "西方視角：星盤三巨頭、人類圖內在權威與月宿靈魂牌",
    eastFocus: "八字成格清純度、紫微命宮結構與姓名三才連生氣場",
    westFocus: "太陽月亮上升整合、人類圖內在權威拍板機制與印度月宿本命天賦",
  },
};

function computeCampCoherence(
  campVotes: CrossSystemVote[],
  baseWeights: Record<CrossSystemKey, number>,
  campAvg: number
): number {
  if (campVotes.length <= 1) return 88;
  const totalW = campVotes.reduce((s, v) => s + baseWeights[v.systemKey], 0) || 1;
  const variance =
    campVotes.reduce((s, v) => s + baseWeights[v.systemKey] * Math.pow(v.score - campAvg, 2), 0) /
    totalW;
  return clampScore(100 - Math.sqrt(variance) * 2.4, 32, 98);
}

// Upgraded 10-System East-West & Global Weighted Consensus + Dialectics Engine (v2.1)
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

    const eastCoherence = computeCampCoherence(eastVotes, baseWeights, eastAvg);
    const westCoherence = computeCampCoherence(westVotes, baseWeights, westAvg);
    const sortedEast = [...eastVotes].sort((a, b) => b.score - a.score);
    const sortedWest = [...westVotes].sort((a, b) => b.score - a.score);
    const leadEast = sortedEast[0];
    const leadWest = sortedWest[0];
    const lensMeta = DIMENSION_LENS_META[dimension];

    const eastThesis = leadEast
      ? `東方陣營加權 ${eastAvg} 分（內部一致度 ${eastCoherence}%），從「${lensMeta.eastFocus}」切入：以【${leadEast.system}（${leadEast.score}分）】為主軸，顯示「${leadEast.finding}」${sortedEast.length > 1 ? `；並由【${sortedEast[sortedEast.length - 1].system}（${sortedEast[sortedEast.length - 1].score}分）】負責檢核邊界` : ""}。`
      : `東方陣營從「${lensMeta.eastFocus}」切入，目前維持中性觀察（${eastAvg} 分）。`;

    const westThesis = leadWest
      ? `西方及跨文化陣營加權 ${westAvg} 分（內部一致度 ${westCoherence}%），從「${lensMeta.westFocus}」切入：以【${leadWest.system}（${leadWest.score}分）】最為鮮明，呈現「${leadWest.finding}」${sortedWest.length > 1 ? `；同時以【${sortedWest[sortedWest.length - 1].system}（${sortedWest[sortedWest.length - 1].score}分）】校準內在負荷` : ""}。`
      : `西方陣營從「${lensMeta.westFocus}」切入，目前維持中性觀察（${westAvg} 分）。`;

    const coherenceNote =
      eastCoherence >= 75 && westCoherence >= 75
        ? `東方內部（${eastCoherence}%）與西方內部（${westCoherence}%）各自高度一致，代表兩邊給出的訊號都相當純粹，參考可靠度高。`
        : eastCoherence < 65 && westCoherence >= 75
        ? `東方體系內部存在不同調（一致度 ${eastCoherence}%），常見於「八字大運順勢，但紫微宮位或風水帶煞」；西方內部較集中（${westCoherence}%），建議同步參考西方的內在節奏提示。`
        : westCoherence < 65 && eastCoherence >= 75
        ? `西方體系內部出現拉扯（一致度 ${westCoherence}%），多半反映「外在星象有利，但內在能量或流年課題正在轉彎」；東方結構較為明確（${eastCoherence}%），可先依東方時勢節奏排程。`
        : `東西兩大陣營各自皆有正反訊號交錯（東 ${eastCoherence}% / 西 ${westCoherence}%），此維度屬於多變量動態區間，最忌單憑單一盤面做極端押注。`;

    const ewGapAbs = Math.abs(eastAvg - westAvg);
    const divergenceCause =
      eastWestStatus === "東西同頻"
        ? `東西均分僅差 ${ewGapAbs} 分（東 ${eastAvg} vs 西 ${westAvg}），代表「外在環境時勢（東方）」與「內在心理動能（西方）」方向同步，少了內耗拉扯，執行阻力較低。`
        : eastWestStatus === "東強西緩"
        ? `東方高出西方 ${ewGapAbs} 分（東 ${eastAvg} vs 西 ${westAvg}）：東方看到的「外在舞台與流年機會」已經到位，但西方偵測到你的內在心智節奏、情緒耐受或能量配置仍在暖機，需要主動調整步調才能把機會接穩。`
        : eastWestStatus === "西強東緩"
        ? `西方高出東方 ${ewGapAbs} 分（西 ${westAvg} vs 東 ${eastAvg}）：你的內在天賦、動機與自我覺察已準備就緒，但東方提醒外在環境、資源窗口或人際時勢仍在醞釀期，先打磨核心作品與信用，等待外部窗口打開時勝率更高。`
        : `東西陣營出現 ${ewGapAbs} 分明顯溫差（東 ${eastAvg} vs 西 ${westAvg}）：東方著重外在氣數生剋與客觀結構，西方著重內在驅力與心理原型；這種「外境與心境不同步」的階段，最適合拆成小步驟驗證，兼顧外部現實與內在真實意願。`;

    const netBenefitUpside = `淨收益來源：善用「${topVote.system}（${topVote.score}分）」的優勢訊號——${topVote.finding}，優先投入可累積長期複利的具體行動。`;
    const netBenefitCost = `代價與煞車線：尊重「${bottomVote.system}（${bottomVote.score}分）」的現實成本——${bottomVote.finding}，任何放大槓桿或重大承諾前先設好停損邊界。`;
    const synthesisProtocol =
      eastWestStatus === "東西同頻" && weightedScore >= 66
        ? `雙脈合參策略：外勢與內心同頻放大，直接鎖定【${dimension}】訂出 90 天量化目標，並每月檢核一次【${bottomVote.system}】提到的風控底線。`
        : eastWestStatus === "東強西緩"
        ? `雙脈合參策略：先順著東方指出的外部窗口卡位（例如小規模試單或先談定合作框架），同時用西方提醒的內在權威與休養節律保護精力，避免因內心猶豫錯失時機。`
        : eastWestStatus === "西強東緩"
        ? `雙脈合參策略：把西方充沛的內在動能投入「高掌控、低外部依賴」的深耕任務（作品、專業證照、制度打底），待東方流年或流月轉旺時一舉變現。`
        : `雙脈合參策略：在分歧期採「雙軌驗證」——只投入總資源 20% 測試新方向，用真實市場或關係回饋取代空想，同時保留 80% 安全底盤。`;

    const dialectic: EastWestDimensionDialectic = {
      eastLensTitle: lensMeta.eastLensTitle,
      westLensTitle: lensMeta.westLensTitle,
      eastThesis,
      westThesis,
      eastCoherence,
      westCoherence,
      coherenceNote,
      divergenceCause,
      netBenefitUpside,
      netBenefitCost,
      synthesisProtocol,
    };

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
      dialectic,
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

  const mingStarsLabel =
    mingPalace.majorStars.map((s) => s.name).join("・") || "空宮借對宮";
  const eastWestEpistemology: EastWestEpistemologyTopic[] = [
    {
      id: "time-coordinate",
      numeral: "壹",
      title: "時間與座標觀：節氣螺旋 vs. 黃道幾何",
      subtitle: "為何同一出生時刻，東西方會算出兩套截然不同的符號？",
      eastViewpoint: {
        label: "東方五脈・節氣真太陽時與干支螺旋",
        systems: "八字・紫微斗數・奇門遁甲・玄空風水",
        corePremise:
          "以地球繞日之二十四節氣與當地真太陽時為軸，將時間切分為六十甲子螺旋週期，核心關注的是「寒暖燥濕的氣機消長」與「五行生剋制化」。",
        yourChartAnchor: `你的東方時間座標落在【${bazi.dayMaster.gan}${bazi.dayMaster.element}日主・${bazi.pillars[1].ganZhi}月令】，紫微命宮定於【${mingPalace.earthlyBranch}宮（${ziwei.fiveElementsClass}）】，大運依節氣順逆推演至【${currentDaYun?.ganZhi || "本命"}】。`,
      },
      westViewpoint: {
        label: "西方與印度五脈・黃道經度與行星夾角",
        systems: "西洋回歸占星・希臘古典・印度恆星月宿・人類圖",
        corePremise:
          "以春分點（回歸黃道）或恆星背景（Lahiri 歲差修正）測量太陽、月亮與行星的精確黃經度數，透過 0°/60°/90°/120°/180° 幾何相位與 64 閘門映射心理與能量結構。",
        yourChartAnchor: `你的西方座標為【太陽${natalChart?.sunSign || western.sunSign}・月亮${natalChart?.moonSign || "本命"}・上升${natalChart?.ascendantSign || western.ascendantApprox}】${vedicNakshatra ? `，恆星曆對應印度第 ${vedicNakshatra.index} 月宿【${vedicNakshatra.nameZh}】` : ""}。`,
      },
      comparisonInsight:
        "東方重「季節氣候與陰陽平衡（時間的質地）」，西方重「天體相對幾何與能量原型（空間的角度）」。兩套座標系互為正交投影，就像從正面與側面同時拍下同一個人的立體掃描。",
      howToUseTogether:
        "看「何時氣候轉暖、外在時勢順不順」優先對照東方節氣與大運；看「內在心理動機、天賦與人際互動角度」優先對照西方星盤與人類圖。",
    },
    {
      id: "personality-archetype",
      numeral: "貳",
      title: "性格與天賦觀：格局骨架 vs. 能量運作",
      subtitle: "東方談「成格與喜忌」，西方談「類型、權威與原型」",
      eastViewpoint: {
        label: "東方視角・格局清純度與宮位星曜",
        systems: "八字格局・紫微命宮・康熙姓名三才",
        corePremise:
          "東方從「結構承載力」出發：先看日主強弱能否擔財官、格局是否清純，再看紫微主星落宮與四化飛星，判斷你在社會結構中最適合扮演的職能角色。",
        yourChartAnchor: `東方定調你為【${bazi.dayMaster.patternName}（${bazi.patternAudit?.grade || "成格"}）】、喜用【${bazi.dayMaster.xiYong.join("、")}】，紫微命宮坐【${mingStarsLabel}】，偏向以結構化優勢建立主場。`,
      },
      westViewpoint: {
        label: "西方視角・心理原型與內在決策機制",
        systems: "西洋三巨頭・人類圖・本命塔羅・生命靈數",
        corePremise:
          "西方強調「主體覺察與能量流向」：太陽代表自我實現方向、月亮掌管情緒安全感，人類圖則進一步拆解你的能量類型、非自己耗損點與身體決策權威。",
        yourChartAnchor: `西方描繪你為【${humanDesign ? `${humanDesign.type}（${humanDesign.profile}）・${humanDesign.authority.split("（")[0]}` : `${western.sunSign}原型`}】${natalTarot ? `，靈魂牌對應【${natalTarot.soulCard.roman}. ${natalTarot.soulCard.name}】` : ""}。`,
      },
      comparisonInsight:
        "東方擅長回答「你在現實江湖裡適合打什麼位置、怎麼站穩資源」，西方擅長回答「你做決定時內心怎麼運作、做什麼事才不會燃盡」。",
      howToUseTogether:
        "選賽道與談條件時用東方「喜用與格局」定方向，面臨猶豫與高壓拍板時用西方「人類圖內在權威與月亮需求」把關節奏。",
    },
    {
      id: "timing-triggers",
      numeral: "參",
      title: "流年與轉折觀：大運氣數 vs. 週期啟動",
      subtitle: "為什麼同樣是今年，各家系統抓到的轉折重點不同？",
      eastViewpoint: {
        label: "東方視角・十年大運、流年太歲與四化引動",
        systems: "八字大運流年・紫微流年四化・奇門流年",
        corePremise:
          "東方將時間切分為十年大運（氣候底色）與逐年流年干支（當年事件觸發器），重視天干透出與地支刑沖合害，以及紫微流年祿權科忌落在哪一宮。",
        yourChartAnchor: `${targetYear} 年（${kPoint?.ganZhi || "本年"}）東方 K 線收盤 ${kClose} 分、紫微年度壓力指數 ${ziwei.targetYearInfo.pressureScore} 分，太歲狀態為【${bazi.daoistProfile?.taiSui.status || "平穩"}】。`,
      },
      westViewpoint: {
        label: "西方與印度視角・歲運主星、行星行運與大運週期",
        systems: "希臘小限法・吠陀 120 年大運・生命靈數流年・塔羅年牌",
        corePremise:
          "希臘古典用「年度小限（Annual Profections）」輪流點亮十二宮與年度主星；印度吠陀以月亮星宿推算 120 年 Vimshottari 大運；生命靈數與塔羅則提供年度心靈功課主題。",
        yourChartAnchor: `今年西方點亮【${annualProfection ? `希臘第 ${annualProfection.activatedHouse} 宮（主星${annualProfection.timeLord}）` : "年度行星週期"}】${vedicNakshatra?.vimshottari ? `，吠陀行【${vedicNakshatra.vimshottari.mahadashaRuler}大運／${vedicNakshatra.vimshottari.antardashaRuler}次運】` : ""}，個人流年數 ${pyNum}。`,
      },
      comparisonInsight:
        "東方流年對「現實事件起伏（升遷、破財、變動、合約）」極為敏銳；西方與吠陀週期則精準標定「今年人生聚光燈打在哪一領域（內在主題轉移）」。",
      howToUseTogether:
        "用西方歲運與流年數鎖定「今年最值得聚焦的主題宮位」，再用東方流年 K 線與流月節氣決定「哪幾個月加速、哪幾個月保守」。",
    },
    {
      id: "tension-philosophy",
      numeral: "肆",
      title: "衝突與風險觀：調候通關 vs. 張力轉化",
      subtitle: "看到「刑沖化忌」或「四分相／土星考驗」，該怎麼解讀？",
      eastViewpoint: {
        label: "東方哲學・五行病藥與通關制化",
        systems: "《窮通寶鑑》調候・《滴天髓》通關・紫微祿忌對沖",
        corePremise:
          "東方古籍講究「有病方為貴，無傷不是奇」：命局的沖剋與偏枯，核心在於找到「藥神（通關五行或調候字）」來化解阻塞，透過調整行為、產業屬性與合作對象來轉危為安。",
        yourChartAnchor: `你的五行通關焦點落在【${tongGuan.bridgeElement}】（喜用 ${bazi.dayMaster.xiYong.join("、")}），遇到壓力期優先補足通關屬性即可大幅降低內耗。`,
      },
      westViewpoint: {
        label: "西方哲學・硬相位的推進力與成長門檻",
        systems: "西洋 90°/180° 相位・土星回歸／七年半・人類圖非自己",
        corePremise:
          "現代與古典占星皆視 90° 四分相與 180° 對分相為「必須透過行動整合的動力源」；土星與水逆則是壓力測試與複核機制，逼迫你把脆弱流程修補成長期護城河。",
        yourChartAnchor: `你的星盤共有 ${harmonicCount} 組和諧相位與 ${tensionCount} 組張力相位${vedicNakshatra?.sadeSati && vedicNakshatra.sadeSati.phase !== "clear" ? `，目前處於吠陀土星週期【${vedicNakshatra.sadeSati.labelZh}】` : ""}，張力正是推動升級的磨刀石。`,
      },
      comparisonInsight:
        "東西方高階典籍在底層高度相通：沒有零風險的完美流年，所有警示訊號都是在標記「哪裡需要加裝護欄」，提醒你避開無謂代價。",
      howToUseTogether:
        "每當某維度出現警示或反證，先讀「代價與煞車線」，把風險轉成具體的檢查清單（例如合約複核、預留現金、錯峰決策），便能把警示化為防禦優勢。",
    },
    {
      id: "space-and-action",
      numeral: "伍",
      title: "空間與落地觀：方位氣場 vs. 行為節律",
      subtitle: "算出結果之後，東西方如何把洞察落到日常生活？",
      eastViewpoint: {
        label: "東方落地・時空擇吉與方位佈局",
        systems: "玄空九運飛星・八宅命卦・時家奇門遁甲",
        corePremise:
          "東方認為時間與空間是一體兩面（時空同構），透過選擇有利方位辦公、避開年度五黃二黑煞方，以及配合奇門吉門方向談判，直接優化外在環境阻力。",
        yourChartAnchor: `奇門值使【${qimen.zhiShiDoor.split("（")[0]}】指向【${qimen.auspiciousDirection}】${fengShui ? `，九運流年大旺方為【${fengShui.annualHighlights.topProsperityDir.split("（")[0]}】` : ""}。`,
      },
      westViewpoint: {
        label: "西方落地・環境變數、象徵覆盤與節律管理",
        systems: "人類圖四箭頭環境・塔羅週期覆盤・北歐盧恩意象",
        corePremise:
          "西方偏重「認知與習慣微調」：透過辨識最適合自己的工作物理環境、善用塔羅與盧恩作為自我對話的鏡子，建立可重複執行的每週決策習慣。",
        yourChartAnchor: `西方行動錨點為人類圖【${humanDesign?.variables?.environment?.name || humanDesign?.strategy || "順應內在權威"}】${birthRune ? `，搭配本命盧恩【${birthRune.rune.glyph} ${birthRune.rune.nameZh.split("（")[0]}】作為年度心法` : ""}。`,
      },
      comparisonInsight:
        "東方幫你調好「外在場域與時辰方位」，西方幫你調好「內在心態與行動習慣」，兩者結合就是最完整的身心環境雙軌調頻。",
      howToUseTogether:
        "先用東方方位與吉時安排關鍵會議與重要出發，再用西方決策權威與每週覆盤檢核執行品質。",
    },
    {
      id: "arbitration-net-benefit",
      numeral: "陸",
      title: "分歧裁決觀：當東西方不同調，該聽誰的？",
      subtitle: "玄樞 v2.1 動態權重、陣營內聚度與淨收益裁決法則",
      eastViewpoint: {
        label: "東方權重（標準 55%）・外境與結構優先",
        systems: "八字 21%・紫微 19%・姓名 5%・奇門 5%・風水 5%",
        corePremise:
          "在真太陽時精確狀態下，東方五脈合計佔 55%，專注把關「外在現實條件、流年大勢與結構承載力」；若出生時辰待定，引擎會自動調降紫微與奇門比重，防止偽精確。",
        yourChartAnchor: `你的全盤東方五脈加權均分為【${eastAvgScore} 分】，由八字格局與紫微宮位共同定錨外在結構。`,
      },
      westViewpoint: {
        label: "西方權重（標準 45%）・心智與節律校準",
        systems: "星盤 13%・人類圖 10%・月宿 8%・靈數盧恩 8%・塔羅 6%",
        corePremise:
          "西方與跨文化五脈合計佔 45%，專注把關「內在動機、能量續航與心理盲點」；在時辰未知時自動拉升不受時辰影響的月宿、靈數盧恩與本命塔羅權重，維持 82% 以上可靠度。",
        yourChartAnchor: `你的全盤西方五脈加權均分為【${westAvgScore} 分】，六維真實同頻率達【${eastWestDimSyncScore}%】。`,
      },
      comparisonInsight:
        "分歧真實反映人生常見的「外在機會與內在狀態時間差」，絕非系統誤差。玄樞刻意公開所有分歧與最低分反證，幫助你看清「淨收益 vs. 現實代價」。",
      howToUseTogether:
        "強共識維度（如你的【" + topSynergy.dimension + "】）直接放大執行；分歧或防禦維度（如【" + topBlindSpot.dimension + "】）則以 20% 小步試錯並嚴守煞車線，這就是跨體系論證的最大價值。",
    },
  ];

  return {
    overallResonanceScore,
    strongSignalsCount,
    divergentSignalsCount,
    eastAvgScore,
    westAvgScore,
    eastWestSyncScore,
    eastWestDimSyncScore,
    algorithmVersion: "v2.1-east-west-dialectics",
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
    eastWestEpistemology,
    dimensions,
  };
}
