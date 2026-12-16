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
    lifeExample: string;
    eastMethodology: string;
    westMethodology: string;
    eastHighScene: string;
    eastMidScene: string;
    eastLowScene: string;
    westHighScene: string;
    westMidScene: string;
    westLowScene: string;
  }
> = {
  事業官祿: {
    eastLensTitle: "東方五脈・看外在舞台、格局與升遷時勢",
    westLensTitle: "西方五脈・看天頂志業、表達動能與內在成就感",
    eastFocus: "公司環境、主管貴人、升遷權責與流年事業舞台",
    westFocus: "你真正想扛的角色、天賦發揮感與長期職涯熱忱",
    lifeExample: "談加薪、接關鍵專案、跨部門升遷或評估換跑道",
    eastMethodology:
      "綜合四柱八字月令格局與大運喜忌、紫微官祿宮主星與飛星四化，同步核對姓名人格與奇門／玄空方位，檢驗現實舞台給不給力、資源是否到位。",
    westMethodology:
      "綜合西洋星盤天頂 MC 與行星尊貴度、人類圖職涯類型與喉輪／意志力中心、生命靈數與北歐盧恩原型，剖析你做這份工作是否順手且有長期續航力。",
    eastHighScene:
      "現實職場能見度高、外在舞台與資源正在向你靠攏，爭取關鍵專案或管理權責時特別容易被看見。",
    eastMidScene:
      "職場大環境平穩有序，適合靠穩定交付與建立不可替代的專業代表作，把根基扎深。",
    eastLowScene:
      "外在組織變動或考核壓力偏高，容易遇到資源受限或溝通成本上升，宜聚焦單一核心成果、少開無效副線。",
    westHighScene:
      "內在對職涯方向相當篤定，表達與推進動能飽滿，做自己認同的專業領域時幾乎不覺得累。",
    westMidScene:
      "心態處於務實校準期，會開始篩選哪些工作真正值得投入時間，避免把精力耗在沒意義的忙碌上。",
    westLowScene:
      "心理上對現有角色容易感到倦怠或拉扯，需要重新確認工作意義，別單靠硬撐扛下過多期待。",
  },
  財運累積: {
    eastLensTitle: "東方五脈・看財庫結構、進帳管道與守財力",
    westLensTitle: "西方五脈・看金錢安全感、投資節奏與消費直覺",
    eastFocus: "正財偏財的進帳結構、大運財庫與流年破財防線",
    westFocus: "你對金錢的掌控感、風險承受度與日常理財習慣",
    lifeExample: "配置存款投資、經營副業現金流或評估大額支出",
    eastMethodology:
      "以八字日主身強弱與大運喜用判斷承財力，對照紫微財帛宮星曜祿忌與空劫、姓名總格蓄財結構，加上奇門生門與玄空八白／九紫財位。",
    westMethodology:
      "以西洋星盤土火實業元素與相位平衡檢視資源轉化能力，結合本命流年塔羅年度牌與九年個人流年數，觀察你的財務擴張期與保守收斂期。",
    eastHighScene:
      "進帳管道相對順暢，正財與專業變現能力皆具支撐，適合把盈餘系統化轉入長期複利資產。",
    eastMidScene:
      "財運走穩健累積路線，靠固定現金流與紀律儲蓄最能留住淨利，避免盲目跟風短線題材。",
    eastLowScene:
      "外在現金流波動或預期外開銷增加，投資切忌高槓桿與情緒加碼，先拉高緊急預備金水位最安心。",
    westHighScene:
      "對金錢與資源配置具清晰判斷力，能冷靜辨識高性價比投入，也敢為真正能放大身價的事買單。",
    westMidScene:
      "理財心態趨於審慎務實，會更重視每一筆花費是否換來長遠自由與生活品質。",
    westLowScene:
      "容易因壓力產生補償性消費或對財務前景過度緊繃，建議改用自動化分帳把決策摩擦降到最低。",
  },
  感情人際: {
    eastLensTitle: "東方五脈・看緣分時機、夫妻宮互動與人脈磁場",
    westLensTitle: "西方五脈・看依附安全感、情緒界線與共鳴頻率",
    eastFocus: "遇見契合對象的時機、伴侶磨合起伏與合作貴人緣",
    westFocus: "你渴望被理解的方式、情緒界線與親密互動節奏",
    lifeExample: "伴侶深度溝通、關係升溫、篩選合夥人或重整社交圈",
    eastMethodology:
      "核對八字日支夫妻宮與地支刑沖合害、紫微夫妻宮主星與祿科忌四化、姓名地格與外格人緣數理，檢視現實關係結構的穩定度與聚散節奏。",
    westMethodology:
      "解析西洋星盤月亮安全感與金星互動相位、人類圖人生角色與情緒中心定義、印度 27 月宿恆星月亮特質，看懂你的情感需求與界線訊號。",
    eastHighScene:
      "外在人際與感情磁場和諧，容易遇到能並肩成事的夥伴或願意雙向奔赴的對象，適合主動拓展優質圈子。",
    eastMidScene:
      "關係進入細水長流的日常磨合期，靠具體承諾與分工默契比浪漫口號更能讓感情升溫。",
    eastLowScene:
      "互動上容易因生活步調或外部壓力產生摩擦，重要對話別在疲累時硬碰硬，把話說清楚就能少走彎路。",
    westHighScene:
      "內在情緒穩定且願意真誠敞開，能自在表達需求也尊重彼此空間，親密感與信任度自然累積。",
    westMidScene:
      "正在重新拿捏付出與界線的比例，會更傾向把時間留給少數真正懂你、能安心相處的人。",
    westLowScene:
      "內心容易過度承接他人情緒或反覆猜測對方想法，記得先回到自己的情緒中心沉澱後再表態。",
  },
  壓力健康: {
    eastLensTitle: "東方五脈・看五行流通、體質平衡與流年負荷",
    westLensTitle: "西方五脈・看神經耗電速度、情緒訊號與回血方式",
    eastFocus: "五行氣場通關平衡、作息負荷與流年奔波耗損程度",
    westFocus: "內在焦慮觸發點、過勞非我警訊與專屬身心充電節律",
    lifeExample: "調整熬夜加班節奏、安排深度休假、改善睡眠與減壓習慣",
    eastMethodology:
      "以《窮通寶鑑》寒暖調候與《滴天髓》五行流通通關評估體質底盤，結合紫微疾厄宮與流年壓力值、玄空流年五黃煞方，標出外在負荷來源。",
    westMethodology:
      "比對西洋星盤和諧與張力相位負荷、人類圖直覺／根部中心與非我警示、塔羅年度耗能牌與印度月宿情緒修復力，找出你最容易漏電的日常習慣。",
    eastHighScene:
      "體質流通與外在生活節奏相對平衡，只要維持規律作息與適度運動，整體抗壓餘裕相當充裕。",
    eastMidScene:
      "日常精力足夠應付主線任務，但遇到換季或密集趕工期仍須提早補眠，避免把小疲勞拖成慢性耗損。",
    eastLowScene:
      "今年外在任務密度或奔波負荷偏高，身體會比大腦更早發出緊繃訊號，請把睡眠與留白排進正式行程表。",
    westHighScene:
      "心理回血速度快，懂得在情緒累積前透過獨處、運動或創作排解壓力，身心節奏相當健康。",
    westMidScene:
      "情緒偶爾會隨工作進度起伏，建立固定下班切換儀式（散步、熱敷、離線半小時）就能迅速回穩。",
    westLowScene:
      "神經容易處於高張力待命狀態，特別要留意人類圖提醒的非我警訊——感到煩躁或苦澀時，立刻減法休息。",
  },
  流年轉折: {
    eastLensTitle: "東方五脈・看今年大環境順逆風與關鍵轉折點",
    westLensTitle: "西方五脈・看今年人生聚光燈與心智成長主題",
    eastFocus: "今年現實事件起伏、流年 K 線趨勢與太歲節氣變動",
    westFocus: "今年最該投入心力的宮位主題、行運週期與個人流年數",
    lifeExample: "訂定年度主目標、搬家換環境、啟動新計畫或安排階段收尾",
    eastMethodology:
      "彙整八字流年運勢 K 線、太歲與節氣交接動能、紫微流年四化壓力與奇門值使開合，精準定位今年大環境是順風擴張還是築底盤整。",
    westMethodology:
      "結合古希臘年度小限啟動宮位與年度主星、印度吠陀大運週期、個人流年數（1–9 年循環）與年度塔羅牌，點亮今年最核心的成長課題。",
    eastHighScene:
      "大環境順風推力明顯，外部機會與貴人節點陸續出現，適合順勢啟動醞釀已久的計畫或跨出關鍵一步。",
    eastMidScene:
      "今年屬於穩步轉換期，一邊整理舊案、一邊替下一階段鋪路，按季度推進比急著一次到位更有效率。",
    eastLowScene:
      "外在變數較多、節奏容易臨時改道，與其硬闖新局，不如把重心放在守住核心盤與提升長期實力。",
    westHighScene:
      "內在視野正在打開，對今年想聚焦的人生領域充滿探索熱忱，很適合主動學習新技能或拓展跨界連結。",
    westMidScene:
      "心態處於沉澱與重新對焦階段，適合幫過去一年的經驗做總整理，把力氣收攏到真正重要的兩件事上。",
    westLowScene:
      "今年是深層蛻變與斷捨離的年度課題，放下不再適合自己的舊模式後，反而會迎來意想不到的輕盈感。",
  },
  天賦決策: {
    eastLensTitle: "東方五脈・看先天格局骨架與現實最吃香的位置",
    westLensTitle: "西方五脈・看內在決策權威、靈魂原型與直覺指南針",
    eastFocus: "與生俱來的性格底氣、最容易拿到結果的優勢賽道",
    westFocus: "重大拍板時最不容易後悔的決策機制與核心天賦原型",
    lifeExample: "挑選長期深耕賽道、打造個人代表作或做人生重大拍板",
    eastMethodology:
      "綜合八字成格純度與喜用神結構、紫微命宮主星氣質與五行局、姓名五格契合度，勾勒出你在現實世界中最省力也最容易累積複利的優勢定位。",
    westMethodology:
      "整合人類圖內在權威與通道結構、西洋星盤太陽月亮上升與相位、本命靈魂塔羅牌、印度 27 月宿天賦與北歐盧恩原型，找出你專屬的決策指南針。",
    eastHighScene:
      "本命格局骨架清晰、喜用方向明確，只要站對賽道並持續輸出作品，非常容易建立他人難以複製的專業護城河。",
    eastMidScene:
      "天賦屬於多面兼容型，透過跨界整合與實戰打磨，能把多元經驗組合成極具辨識度的個人特色。",
    eastLowScene:
      "才華多元卻容易分散戰線，幫自己選定一條未來三年不輕易動搖的主軸，實力就能成倍放大。",
    westHighScene:
      "內在直覺與判斷力高度敏銳，只要信任自己專屬的決策權威、不被外界雜音牽著走，多數重大選擇都會走對。",
    westMidScene:
      "做決定時習慣兼顧理性分析與直覺感受，重大拍板前給自己 24 小時沉澱緩衝，決策品質會大幅提升。",
    westLowScene:
      "容易因顧慮他人眼光或資訊過載而舉棋不定，回到身體最真實的輕鬆／緊繃反應，往往就是最準的答案。",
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
      ? `東方五脈針對「${lensMeta.eastFocus}」給出平均 ${eastAvg} 分（陣營一致度 ${eastCoherence}%）。訊號最強的是【${leadEast.system}（${leadEast.score}分）】：${leadEast.finding}${sortedEast.length > 1 ? `；而【${sortedEast[sortedEast.length - 1].system}（${sortedEast[sortedEast.length - 1].score}分）】則同步標出需要提防的細節：${sortedEast[sortedEast.length - 1].finding}` : ""}。`
      : `東方系統針對「${lensMeta.eastFocus}」目前呈現平穩觀察（${eastAvg} 分）。`;

    const westThesis = leadWest
      ? `西方五脈針對「${lensMeta.westFocus}」給出平均 ${westAvg} 分（陣營一致度 ${westCoherence}%）。訊號最鮮明的是【${leadWest.system}（${leadWest.score}分）】：${leadWest.finding}${sortedWest.length > 1 ? `；同時【${sortedWest[sortedWest.length - 1].system}（${sortedWest[sortedWest.length - 1].score}分）】提醒你留意內在步調：${sortedWest[sortedWest.length - 1].finding}` : ""}。`
      : `西方系統針對「${lensMeta.westFocus}」目前呈現平穩觀察（${westAvg} 分）。`;

    const eastEvidenceBullets = sortedEast.map(
      (v) => `【${v.system}｜${v.polarity} ${v.score} 分】依據「${v.basis}」：${v.finding}。`
    );
    const westEvidenceBullets = sortedWest.map(
      (v) => `【${v.system}｜${v.polarity} ${v.score} 分】依據「${v.basis}」：${v.finding}。`
    );

    const eastLifeScene =
      eastAvg >= 68
        ? lensMeta.eastHighScene
        : eastAvg <= 52
        ? lensMeta.eastLowScene
        : lensMeta.eastMidScene;

    const westLifeScene =
      westAvg >= 68
        ? lensMeta.westHighScene
        : westAvg <= 52
        ? lensMeta.westLowScene
        : lensMeta.westMidScene;

    const coherenceNote =
      eastCoherence >= 75 && westCoherence >= 75
        ? `東方內部（一致度 ${eastCoherence}%）跟西方內部（一致度 ${westCoherence}%）各自看法都很統一，代表兩邊給出的生活訊號相當清楚，參考價值很高。`
        : eastCoherence < 65 && westCoherence >= 75
        ? `東方體系自己內部有不同聲音（一致度 ${eastCoherence}%），常見於「大環境有好機會，但部分細節或人際卡關」；西方這邊看法很集中（${westCoherence}%），建議多聽聽自己內心的節奏。`
        : westCoherence < 65 && eastCoherence >= 75
        ? `西方體系內部有一點拉扯（一致度 ${westCoherence}%），反映你心裡可能「既想往前衝、又擔心耗電太快」；東方這邊給的外部方向很明確（${eastCoherence}%），照著務實進度走就穩了。`
        : `東西兩邊內部都同時出現正向與提醒訊號（東 ${eastCoherence}% / 西 ${westCoherence}%），代表這塊領域處於變動期，最適合邊做邊看、不要一次下滿注。`;

    const ewGapAbs = Math.abs(eastAvg - westAvg);
    const divergenceCause =
      eastWestStatus === "東西同頻"
        ? `兩邊分數只差 ${ewGapAbs} 分（東 ${eastAvg} vs 西 ${westAvg}），就像「外面剛好放晴，而你今天精神也剛好滿格」——外在機會跟你的內心步調完全對上，處理「${lensMeta.lifeExample}」時會順手很多。`
        : eastWestStatus === "東強西緩"
        ? `東方比西方高出 ${ewGapAbs} 分（東 ${eastAvg} vs 西 ${westAvg}），就像「舞台燈已經打亮了，但你還在後台深呼吸」——外面的機會比你感覺到的更好，只是你內心還沒完全暖機；面對「${lensMeta.lifeExample}」，先答應卡位再邊做邊調整最划算。`
        : eastWestStatus === "西強東緩"
        ? `西方比東方高出 ${ewGapAbs} 分（西 ${westAvg} vs 東 ${eastAvg}），就像「你已經練好一身功夫，只是外面的風還沒吹起來」——你內在很有想法與實力，但大環境窗口還在醞釀；處理「${lensMeta.lifeExample}」時先默默把作品做紮實，等時機一到就能直接起飛。`
        : `東西兩邊出現 ${ewGapAbs} 分明顯落差（東 ${eastAvg} vs 西 ${westAvg}），就像「外面有一個看起來不錯的機會，但你心裡其實有點猶豫」——這是常見的外境與心境拔河期，面對「${lensMeta.lifeExample}」，先小規模試水溫比一次全押更聰明。`;

    const sharedConsensus =
      leadEast && leadWest
        ? `東西兩大陣營共同指向的亮點在於：東方【${leadEast.system}（${leadEast.score}分）】與西方【${leadWest.system}（${leadWest.score}分）】同時為你在「${dimension}」提供正向籌碼——把時間集中在「${lensMeta.lifeExample}」最能放大複利。`
        : `十脈整體共識偏向穩健累積，以【${topVote.system}（${topVote.score}分）】為今年最穩固的支撐點。`;

    const keyDifference =
      eastWestStatus === "東西同頻"
        ? `兩邊方向高度一致（僅差 ${ewGapAbs} 分），主要差異在於切入角度：東方聚焦「${lensMeta.eastFocus}」，西方聚焦「${lensMeta.westFocus}」；兩者合看正好補齊外在執行與內心感受的完整拼圖。`
        : eastWestStatus === "東強西緩"
        ? `東方（${eastAvg} 分）看到現實舞台與時機正在打開，西方（${westAvg} 分）則提醒你內心還沒完全暖機或能量保留較多——先接住外部機會、再慢慢調整內在節奏最划算。`
        : eastWestStatus === "西強東緩"
        ? `西方（${westAvg} 分）顯示你的內在想法與潛能已經到位，東方（${eastAvg} 分）則指出外在環境還在醞釀期——先累積能帶走的作品與實力，等風口一到就能直接收割。`
        : `東方（${eastAvg} 分）與西方（${westAvg} 分）出現 ${ewGapAbs} 分溫差，代表「外在現實條件」與「內心真實期待」暫時不同步；重大決定前務必核對【${bottomVote.system}】的提醒再出手。`;

    const netBenefitUpside = `今年最能幫你加分的亮點來自「${topVote.system}（${topVote.score}分）」：${topVote.finding}，把時間優先投在這裡回報最高。`;
    const netBenefitCost = `出手前先踩一下煞車——「${bottomVote.system}（${bottomVote.score}分）」提醒：${bottomVote.finding}，先設好底線就不會白白踩坑。`;
    const synthesisProtocol =
      eastWestStatus === "東西同頻" && weightedScore >= 66
        ? `外在順風、內心也準備好了！針對【${dimension}】直接訂出未來 90 天具體目標，大膽推進，每月核對一次【${bottomVote.system}】提到的注意事項即可。`
        : eastWestStatus === "東強西緩"
        ? `機會已經在敲門，別等到 100% 有把握才出手。先用小步快跑接住外部機會，同時安排固定休息時間，讓心態慢慢跟上節奏。`
        : eastWestStatus === "西強東緩"
        ? `把你充沛的內在動力，拿來做「不用看別人臉色就能累積」的事（打磨作品、考證照、優化流程），等外在時勢轉旺時一次變現。`
        : `遇到內外拉扯時，採「二八法則」最安心：只拿 20% 精力或預算去測試新可能，留住 80% 安全底盤，用真實回饋取代胡思亂想。`;

    const actionSteps = [
      {
        step: "01",
        title: "順風主攻點（放大優勢）",
        detail: `優先借力【${topVote.system}（${topVote.score}分）】的順流勢能，將本季心力聚焦在「${lensMeta.lifeExample}」，順應本命喜用【${bazi.dayMaster.xiYong.join("、")}】屬性環境更能事半功倍。`,
      },
      {
        step: "02",
        title: "內外節奏校準（雙鏡平衡）",
        detail:
          eastWestStatus === "東強西緩"
            ? `外部窗口已開，先答應卡位並拆解成每週小里程碑，同時用【${humanDesign?.authority.split("（")[0] || "內在直覺"}】幫自己保留喘息空檔。`
            : eastWestStatus === "西強東緩"
            ? `內在想法飽滿但外境尚在暖身，把時間投入打磨作品、深化人脈與建立系統，靜待流月順風窗口。`
            : `拍板前同步核對東方現實條件與西方【${humanDesign?.authority.split("（")[0] || "內在直覺"}】，讓理性與直覺站在同一邊。`,
      },
      {
        step: "03",
        title: "預先踩煞車（守住底線）",
        detail: `針對最低分警示【${bottomVote.system}（${bottomVote.score}分）】先立好檢查清單與停損門檻，遇到關鍵抉擇保留 20% 緩衝空間，就能穩穩避開無謂代價。`,
      },
    ];

    const dialectic: EastWestDimensionDialectic = {
      eastLensTitle: lensMeta.eastLensTitle,
      westLensTitle: lensMeta.westLensTitle,
      eastMethodology: lensMeta.eastMethodology,
      westMethodology: lensMeta.westMethodology,
      eastThesis,
      westThesis,
      eastEvidenceBullets,
      westEvidenceBullets,
      eastLifeScene,
      westLifeScene,
      sharedConsensus,
      keyDifference,
      eastCoherence,
      westCoherence,
      coherenceNote,
      divergenceCause,
      netBenefitUpside,
      netBenefitCost,
      synthesisProtocol,
      actionSteps,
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
          ? `東西十脈高度共鳴（綜合 ${weightedScore} 分・${eastWestStatus}），最強推力來自「${topVote.system}（${topVote.score}分）」：八字【${bazi.dayMaster.patternName}】、紫微官祿【${careerPalace.majorStars.map((s) => s.name).join("·") || "借星"}】與西洋天頂【${natalChart?.midheavenSign || western.sunSign}】同步指向具專業護城河的事業主場。`
          : signalType === "矛盾信號"
          ? `事業呈現跨體系拉鋸（綜合 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」亮出推進舞台，但「${bottomVote.system}（${bottomVote.score}分）」同步示警阻力考核，宜集中火力打單一主戰場。`
          : `事業加權 ${weightedScore} 分（${eastWestStatus}），由「${topVote.system}（${topVote.score}分）」領銜，適合靠長期專業作品與穩定交付累積不可替代性。`,
      counterEvidence: `先留意煞車點（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——推進重要職涯異動前，先針對此系統提醒的短板預留備案與現金緩衝。`,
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
          ? `多體系交叉印證財庫蓄能紮實（綜合 ${weightedScore} 分・${eastWestStatus}），核心優勢落在「${topVote.system}（${topVote.score}分）」；順應喜用【${bazi.dayMaster.xiYong[0]}】大運佈局長期複利勝率高。`
          : signalType === "矛盾信號"
          ? `財運呈現「有進帳管道但須防波動破口」（綜合 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」利好開源，但「${bottomVote.system}（${bottomVote.score}分）」拉響風控提醒，宜嚴控槓桿倉位。`
          : `財運加權 ${weightedScore} 分（${eastWestStatus}），以「${topVote.system}（${topVote.score}分）」為首，走專業現金流與分帳儲蓄最能留住淨利。`,
      counterEvidence: `先留意煞車點（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——若逢忌神【${bazi.dayMaster.jiShen[0]}】流月切忌追高或重壓單一標的。`,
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
          ? `感情人際呈現張力與期待並存（綜合 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」提供吸引與共鳴，但「${bottomVote.system}（${bottomVote.score}分）」提醒互動磨合點，宜立清溝通邊界。`
          : `八字日支【${bazi.pillars[2].zhi}】、紫微夫妻宮與西洋月亮【${natalChart?.moonSign || western.sunSign}】互動協調（綜合 ${weightedScore} 分・${eastWestStatus}），以「${topVote.system}（${topVote.score}分）」最加分。`,
      counterEvidence: `先留意煞車點（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——重要關係或合夥前建議同步用「雙人合盤」實測雙方五行互補度。`,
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
      counterEvidence: `先留意煞車點（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——此為今年最容易消耗精神的隱性破口，提早調整作息就能大幅化解。`,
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
          ? `${targetYear} 年（${kPoint?.ganZhi}）東西多體系同步看多（綜合 ${weightedScore} 分・${eastWestStatus}），由「${topVote.system}（${topVote.score}分）」領銜點火，屬於順風推進年！`
          : signalType === "強共識信號" && weightedScore < 56
          ? `${targetYear} 年多體系一致提示防禦築底（綜合 ${weightedScore} 分・${eastWestStatus}），「${bottomVote.system}（${bottomVote.score}分）」壓力顯著，今年最大勝率來自嚴控槓桿與蓄積底盤。`
          : `${targetYear} 年呈現機會與考驗並存（綜合 ${weightedScore} 分・${eastWestStatus}）：「${topVote.system}（${topVote.score}分）」帶來突破口，同時「${bottomVote.system}（${bottomVote.score}分）」提醒先試點驗證再加碼。`,
      counterEvidence: `先留意煞車點（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——今年推進重大計畫時務必以這項最低分訊號作為風控煞車線。`,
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
      consensusVerdict: `東西十脈匯聚你的天賦決策底盤（綜合 ${weightedScore} 分・${eastWestStatus}），最強亮點在「${topVote.system}（${topVote.score}分）」：以八字【${bazi.dayMaster.patternName}】立骨架、人類圖【${humanDesign?.authority.split("（")[0] || "內在直覺"}】把關拍板，結合${vedicNakshatra ? `印度月宿【${vedicNakshatra.nameZh}】與` : ""}${birthRune ? `本命盧恩【${birthRune.rune.glyph} ${birthRune.rune.nameZh.split("（")[0]}】` : "靈魂牌原型"}放大長期複利。`,
      counterEvidence: `先留意煞車點（「${bottomVote.system}」${bottomVote.score}分）：${bottomVote.finding}——天賦需要對應環境與紀律承接，補強此最弱環節即可讓全盤實力完整釋放。`,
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
    topSynergySummary: `【${topSynergy.dimension}】加權 ${topSynergy.weightedScore} 分・共識度 ${topSynergy.agreementRate}%（${topSynergy.eastWestStatus}）——今年最順手的主戰場，把主要時間與精力投在這裡最划算。`,
    topBlindSpotDimension: topBlindSpot.dimension,
    topBlindSpotSummary: `【${topBlindSpot.dimension}】是今年最需要提前踩煞車的領域（${topBlindSpot.signalType}・加權 ${topBlindSpot.weightedScore} 分），做重大決定前先預留緩衝、用小步試水溫最穩妥。`,
    adaptiveWeightSummary: unknownTime
      ? "時辰待定自適應模式：已強化八字三柱、八宅風水、靈數盧恩與印度月宿權重（精度 82%）"
      : "真太陽時全精準模式：東方五脈 55% × 西方／全球五脈 45% 全量動態加權（精度 100%）",
    divergenceSummary:
      eastWestDimSyncScore >= 82
        ? `把六大生活領域逐一比對後，東方與西方的默契度高達 ${eastWestDimSyncScore}%，代表你的外在環境節奏（東方命理）與內在心智狀態（西方占星／人類圖）高度一致，看準就能果斷執行。`
        : eastWestDimSyncScore >= 68
        ? `六大生活領域的東西默契度達 ${eastWestDimSyncScore}%，大局方向一致，但局部維度出現「外在機會 vs 內在步調」的溫差，建議優先鎖定強共識維度發力。`
        : `六大生活領域的東西默契度達 ${eastWestDimSyncScore}%（平均落差 ${Math.round(avgDimGap)} 分），屬於「內外拉扯期」：遇到重大決策務必同時對照反證提醒，分批小步推進最穩妥。`,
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
      title: "為什麼八字跟星座，看同一件事的角度不一樣？",
      subtitle: "一個看「季節氣候與時間節奏」，一個看「天空角度與心理設定」",
      eastViewpoint: {
        label: "東方五脈・看季節氣候與時勢",
        systems: "八字・紫微・奇門・風水",
        corePremise:
          "東方命理把人放在四季冷暖與二十四節氣裡看，關心的是「你出生的季節氣候偏冷還是偏熱、今年這陣風吹得順不順」，偏向描繪現實環境與時機。",
        yourChartAnchor: `你的東方底盤是【${bazi.dayMaster.gan}${bazi.dayMaster.element}日主（${bazi.pillars[1].ganZhi}月）】，紫微命宮在【${mingPalace.earthlyBranch}宮（${ziwei.fiveElementsClass}）】，目前正走在【${currentDaYun?.ganZhi || "本命"}】大運階段。`,
      },
      westViewpoint: {
        label: "西方五脈・看行星位置與內在設定",
        systems: "西洋星盤・人類圖・印度月宿・塔羅",
        corePremise:
          "西方占星與人類圖看的是出生當下太陽、月亮與行星在天空的相對角度，關心的是「你心裡怎麼想、什麼事讓你覺得有意義、你的能量怎麼運作」。",
        yourChartAnchor: `你的西方設定是【太陽${natalChart?.sunSign || western.sunSign}・月亮${natalChart?.moonSign || "本命"}・上升${natalChart?.ascendantSign || western.ascendantApprox}】${vedicNakshatra ? `，對應印度第 ${vedicNakshatra.index} 月宿【${vedicNakshatra.nameZh}】` : ""}。`,
      },
      comparisonInsight:
        "這兩套系統就像幫同一個人拍「正面照」跟「側面照」——東方告訴你外面的天氣與路況，西方告訴你這台車的引擎特性跟駕駛習慣。",
      howToUseTogether:
        "想問「今年適不適合跳槽、投資或衝業績」，先看東方時勢；想問「我為什麼老是卡在某種情緒或選擇」，先看西方星盤與人類圖。",
    },
    {
      id: "personality-archetype",
      numeral: "貳",
      title: "看性格與天賦：一個看「適合站哪裡」，一個看「怎麼做才不累」",
      subtitle: "把「外在拿手的事」和「內心喜歡的事」合在一起",
      eastViewpoint: {
        label: "東方視角・你在現實中最吃香的角色",
        systems: "八字格局・紫微命宮・姓名三才",
        corePremise:
          "東方看你天生耐不耐壓、能不能扛責任、適合當開路先鋒還是幕後軍師，幫你找到最容易在職場與現實中站穩腳跟的位置。",
        yourChartAnchor: `東方看出你屬於【${bazi.dayMaster.patternName}】格局、喜用【${bazi.dayMaster.xiYong.join("、")}】，紫微命宮坐【${mingStarsLabel}】，很適合靠專屬強項建立主場。`,
      },
      westViewpoint: {
        label: "西方視角・你做什麼事才不會很快燃盡",
        systems: "星盤三巨頭・人類圖・本命塔羅・靈數",
        corePremise:
          "西方專注在你的心理動機與能量續航力，例如人類圖會告訴你是適合主動發起、還是等待好機會回應，避免硬撐做不適合自己的工作方式。",
        yourChartAnchor: `西方描繪你是【${humanDesign ? `${humanDesign.type}（${humanDesign.profile}）` : `${western.sunSign}原型`}】，拍板時最該信任【${humanDesign ? humanDesign.authority.split("（")[0] : "內在直覺"}】${natalTarot ? `，本命靈魂牌為【${natalTarot.soulCard.name}】` : ""}。`,
      },
      comparisonInsight:
        "很多人工作做得不錯卻覺得心累，往往是因為只發揮了東方「拿手的能力」，卻忽略了西方「內心真正舒服的步調」。",
      howToUseTogether:
        "挑選職涯跑道與談薪資條件時參考東方格局；每天安排工作節奏、決定要不要接下一個任務時，用西方內在權威幫自己把關。",
    },
    {
      id: "timing-triggers",
      numeral: "參",
      title: "看今年運勢：一個抓「事件起伏」，一個標「年度重心」",
      subtitle: "為什麼八字看流年吉凶，占星卻在講今年的人生課題？",
      eastViewpoint: {
        label: "東方視角・哪一年順風、哪幾個月要小心",
        systems: "八字大運流年・紫微流年四化・太歲",
        corePremise:
          "東方把人生切成每十年一個大運、每年一個流年，對「升遷、換工作、破財、合約變動」這類具體現實事件的起伏特別敏銳。",
        yourChartAnchor: `${targetYear} 年（${kPoint?.ganZhi || "今年"}）你的東方運勢 K 線收盤 ${kClose} 分、紫微年度壓力 ${ziwei.targetYearInfo.pressureScore} 分，太歲狀態為【${bazi.daoistProfile?.taiSui.status || "平穩"}】。`,
      },
      westViewpoint: {
        label: "西方視角・今年聚光燈打在人生哪個角落",
        systems: "希臘歲運小限・吠陀大運・個人流年數・塔羅年牌",
        corePremise:
          "希臘歲運與生命靈數流年像是一盞年度聚光燈，告訴你今年心態會自然轉向哪個主題（例如事業衝刺、整理關係或內在沉澱）。",
        yourChartAnchor: `今年西方點亮【${annualProfection ? `第 ${annualProfection.activatedHouse} 宮（主星${annualProfection.timeLord}）` : "年度行星週期"}】${vedicNakshatra?.vimshottari ? `，吠陀行【${vedicNakshatra.vimshottari.mahadashaRuler}大運】` : ""}，個人流年數為 ${pyNum} 號。`,
      },
      comparisonInsight:
        "東方像氣象預報（提醒哪幾天會下雨、哪幾天出太陽），西方像年度行事曆主題（提醒今年最值得花心力經營哪一塊人生）。",
      howToUseTogether:
        "先看西方確定「今年要把重心放在哪個領域」，再看東方流年與流月決定「哪幾個月加速衝刺、哪幾個月先守成」。",
    },
    {
      id: "tension-philosophy",
      numeral: "肆",
      title: "看到「沖剋」或「土星考驗」不用怕，其實是在提醒加裝護欄",
      subtitle: "好運與考驗通常會一起出現，重點是怎麼避開無謂代價",
      eastViewpoint: {
        label: "東方智慧・找到「通關鑰匙」就能化阻力為助力",
        systems: "《窮通寶鑑》調候・《滴天髓》通關・紫微祿忌",
        corePremise:
          "東方古法認為命盤有衝撞很正常，關鍵在於找到能潤滑壓力的「通關五行」，透過調整合作對象、生活習慣或產業屬性把卡關轉順。",
        yourChartAnchor: `你的五行潤滑關鍵字是【${tongGuan.bridgeElement}】（日常多親近 ${bazi.dayMaster.xiYong.join("、")} 屬性的人事物與環境），能有效幫你降壓。`,
      },
      westViewpoint: {
        label: "西方智慧・張力相位往往是逼你升級的推進器",
        systems: "星盤 90°/180° 相位・土星週期・水逆複核",
        corePremise:
          "西方占星把緊張相位看作「逼你做出改變的動力」，土星與水逆則像是免費的壓力測試，提醒你在漏洞變大前先修補好。",
        yourChartAnchor: `你的星盤有 ${harmonicCount} 組順流相位與 ${tensionCount} 組張力相位${vedicNakshatra?.sadeSati && vedicNakshatra.sadeSati.phase !== "clear" ? `，目前走過吠陀土星考驗期【${vedicNakshatra.sadeSati.labelZh}】` : ""}，壓力點正是成長最快的地方。`,
      },
      comparisonInsight:
        "沒有任何一年是 100% 零風險的；低分或警示訊號的真正用途，是幫你提前標出「哪裡容易踩坑」。",
      howToUseTogether:
        "每次看到警示提醒，直接讀卡片裡的「煞車點」——例如簽約多看兩遍、預留緊急預備金、累了就先睡覺，就能輕鬆把風險降到最低。",
    },
    {
      id: "space-and-action",
      numeral: "伍",
      title: "算完之後，怎麼真正用在日常生活裡？",
      subtitle: "東方幫你調「外在環境方位」，西方幫你調「日常習慣節律」",
      eastViewpoint: {
        label: "東方日常應用・環境方位與挑好日子",
        systems: "玄空流年飛星・八宅方位・奇門吉方",
        corePremise:
          "東方講究順勢而為：把書桌調整到當年的旺氣方位、重要簽約挑個順遂的日子與方向，幫自己減少外在環境的摩擦阻力。",
        yourChartAnchor: `奇門吉門【${qimen.zhiShiDoor.split("（")[0]}】在【${qimen.auspiciousDirection}】${fengShui ? `，今年九運大旺方位落在【${fengShui.annualHighlights.topProsperityDir.split("（")[0]}】` : ""}。`,
      },
      westViewpoint: {
        label: "西方日常應用・工作環境與每週覆盤",
        systems: "人類圖環境變數・塔羅週期自省・盧恩心法",
        corePremise:
          "西方重視日常覺察：挑一個讓自己最能專注的物理空間、每週花十分鐘用塔羅或盧恩梳理思緒，把好狀態變成穩定的生活習慣。",
        yourChartAnchor: `適合你的西方日常錨點是【${humanDesign?.variables?.environment?.name || humanDesign?.strategy || "順應內在直覺"}】${birthRune ? `，本命盧恩【${birthRune.rune.glyph} ${birthRune.rune.nameZh.split("（")[0]}】可作為年度提醒` : ""}。`,
      },
      comparisonInsight:
        "把外在空間整理舒服（東方），再把每天做決定的節奏穩住（西方），就是最落地、完全不迷信的日常改運法。",
      howToUseTogether:
        "重要會議或出差前看一下東方吉方與擇日；平常下班或週末復盤時，用西方決策權威檢視自己有沒有走偏。",
    },
    {
      id: "arbitration-net-benefit",
      numeral: "陸",
      title: "當東方跟西方講得不一樣時，到底該聽誰的？",
      subtitle: "別擔心「算不準」，那其實是你正在經歷「外境與內心的時間差」",
      eastViewpoint: {
        label: "東方佔比（標準 55%）・幫你看外在現實條件",
        systems: "八字 21%・紫微 19%・姓名 5%・奇門 5%・風水 5%",
        corePremise:
          "當出生時間精準時，東方五脈合計佔 55%，幫你把關「現實環境給不給力」；若不知道準確出生時辰，系統會自動降低時辰敏感項目的比重，絕不硬猜。",
        yourChartAnchor: `你的東方五脈綜合評分為【${eastAvgScore} 分】，代表今年外在舞台與資源條件的整體水位。`,
      },
      westViewpoint: {
        label: "西方佔比（標準 45%）・幫你看內在心理與續航力",
        systems: "星盤 13%・人類圖 10%・月宿 8%・靈數盧恩 8%・塔羅 6%",
        corePremise:
          "西方與跨文化五脈合計佔 45%，幫你把關「你心裡願不願意、體力撐不撐得住」；就算時辰不確定，月宿、靈數與塔羅依然能維持 82% 以上可靠度。",
        yourChartAnchor: `你的西方五脈綜合評分為【${westAvgScore} 分】，六大生活領域的東西默契度達【${eastWestDimSyncScore}%】。`,
      },
      comparisonInsight:
        "兩邊分數不同，往往反映真實生活最常見的狀況：例如好機會來了但你剛好累了，或你滿懷熱情但大環境還在等風來。",
      howToUseTogether:
        `兩邊一致看好的【${topSynergy.dimension}】就放心大膽投入；兩邊看法分歧的【${topBlindSpot.dimension}】則先拿 20% 力氣試水溫、守住煞車點，既不錯過機會也不會受傷。`,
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
