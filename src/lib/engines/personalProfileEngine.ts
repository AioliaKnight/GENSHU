import {
  composePersonalTopActions,
  composeWealthSummaryNarrative,
  formatPersonalTopicVerdict,
  getStemDomainPlaybook,
} from "../data/personalPlaybookDB";
import { composePersonalTopicDeepDossier } from "../data/studioDeepNarrativeDB";
import { Solar } from "lunar-typescript";
import { SIXTY_JIAZI_DB } from "../data/baziSixtyJiazi";
import { getDayMasterVernacular, getElementWellnessVernacular } from "../data/vernacularNarrativeDB";
import { ZIWEI_STARS_DB } from "../data/ziweiStarsDB";
import { findZiWeiPalace, formatZiWeiPalaceName } from "../data/ziweiSynthesisDB";
import { buildZiWeiSixDomainsV2 } from "../data/ziweiSixDomainsDB";
import { getPalacePureStrengthWatchout, getPureStarInPalaceReading } from "../data/ziweiTwelvePalacesDB";
import { describeMarsStressPattern } from "../data/astroLotsAndHousesDB";
import { analyzeZiWeiFlyingStarMaster } from "./ziweiFlyingStarMasterEngine";
import {
  calibrateTopicWithCrossScore,
  composeCareerVerdict,
  composeMbtiStyleMapping,
  sanitizeOdZh,
} from "../data/overviewAndDossierNarrativeDB";
import type {
  BaziResult,
  CrossVerificationItem,
  ElementName,
  GoldenDecadeItem,
  HumanDesignResult,
  MonthlyFortuneItem,
  NameologyResult,
  NatalChartResult,
  PersonalDeepProfile,
  PersonalTopicReading,
  ZiWeiResult,
} from "../types";
import { composeDaYunReading, computePersonalYearNum } from "../data/annualNarrativeDB";
import { evaluateMonthlyTransit } from "./monthlyTransitEngine";
import {
  BRANCHES,
  clampScore,
  computeTenGod,
  ELEMENT_COLORS,
  ELEMENT_INDUSTRY,
  ELEMENT_TCM_WELLNESS,
  GAN_ELEMENT,
  STEMS,
  ZHI_ELEMENT,
  ZHI_MAIN_STEM,
} from "../utils/ganZhiCore";
import {
  getDayMasterEditorial,
  getPatternEditorial,
  getZodiacEditorial,
} from "../data/editorialCommentaryDB";
import { dayMasterWealthCopy } from "../utils/dayMasterStrength";

const PATTERN_CAREER_TRACK: Record<string, string> = {
  正官格: "體系領導、高階管理、合規審計、品牌公信力建立與制度型顧問",
  七殺格: "高壓破局創業、危機轉型操盤、獨立戰略顧問、競技投資與開荒業務",
  正財格: "穩健實業經營、資產配置、訂閱制現金流產品與財務運營管理",
  偏財格: "跨界商機整合、資源撮合、流量變現、波段投資與多元品牌矩陣",
  食神格: "深度內容創作、知識付費產品、美學設計、產品研發與口碑型個人品牌",
  傷官格: "反共識評論、創意破框產品、技術創新、自媒體影響力與顛覆型創業",
  正印格: "學術研究、專業培訓、企業幕僚、高信任顧問與長期智慧資產沉澱",
  偏印格: "冷門硬核技術、數據分析、玄學心理洞察、獨立研究與小眾高利基市場",
  建祿格: "獨立專業執業、合夥創業主導、憑個人硬實力打造不可替代壁壘",
  "月刃格（陽刃格）": "高執行強度開拓、主導型團隊領導、強競爭賽道搶占市佔率",
};

function buildMonthlyForecast(
  targetYear: number,
  bazi: BaziResult
): MonthlyFortuneItem[] {
  const dayGan = bazi.dayMaster.gan;
  const dayZhi = bazi.pillars[2].zhi;
  const monthZhi = bazi.pillars[1].zhi;
  const yearZhi = bazi.pillars[0].zhi;
  const dayKongWang = bazi.pillars[2].kongWang;
  const targetYearZhi = bazi.annualTransit?.ganZhi?.[1] || "午";
  const xiYong = bazi.dayMaster.xiYong;
  const jiShen = bazi.dayMaster.jiShen;
  const personalYearNum = computePersonalYearNum(
    bazi.trueSolar.solarDate.month,
    bazi.trueSolar.solarDate.day,
    targetYear
  );
  const items: MonthlyFortuneItem[] = [];

  for (let m = 1; m <= 12; m++) {
    const solar = Solar.fromYmd(targetYear, m, 15);
    const lunar = solar.getLunar();
    const gz = lunar.getMonthInGanZhiExact();
    const g = gz[0] || "甲";
    const z = gz[1] || "寅";
    const evaluated = evaluateMonthlyTransit({
      gan: g,
      zhi: z,
      dayGan,
      dayZhi,
      monthZhi,
      yearZhi,
      targetYearZhi,
      dayKongWang,
      xiYong,
      jiShen,
      personalYearNum,
    });
    const zEl = evaluated.zhiElement;
    const tenGod = evaluated.ganTenGod;
    const isClash = evaluated.isClash;
    const isCombo = evaluated.isCombo;
    const score = evaluated.score;

    const level: MonthlyFortuneItem["level"] =
      score >= 80
        ? "大吉衝刺"
        : score >= 70
        ? "順風上揚"
        : score >= 58
        ? "平穩積累"
        : "謹慎守成";

    let tag = `${tenGod}×${evaluated.zhiTenGod}`;
    if (isClash) tag = "日支逢沖・防變動";
    else if (evaluated.natalTriggers.some((t) => t.startsWith("歲破月"))) tag = "歲破月・守成為上";
    else if (evaluated.shenShaTags.includes("天乙貴人月") && score >= 72) tag = "天乙貴人・利合作";
    else if (isCombo && score >= 72) tag = "六合貴人・利結盟";
    else if (score >= 80) tag = `喜${zEl}爆發・利推進`;
    else if (["正財", "偏財"].includes(tenGod) && score >= 68) tag = "財星發力・利談單";
    else if (evaluated.shenShaTags.includes("文昌靈感月") && score >= 58) tag = "文昌開智・利提案";
    else if (score < 56) tag = `忌${zEl}承壓・控節奏`;

    items.push({
      monthIndex: m,
      year: targetYear,
      month: m,
      monthLabel: `${m} 月`,
      ganZhi: gz,
      tenGod,
      zhiTenGod: evaluated.zhiTenGod,
      element: zEl,
      score,
      level,
      tag,
      tip: evaluated.tip,
      isClash,
      structureTag: evaluated.structureTag,
      shenShaTags: evaluated.shenShaTags,
      natalTriggers: evaluated.natalTriggers,
      monthlyFlyingStar: evaluated.monthlyFlyingStar,
      personalMonthNum: evaluated.personalMonthNum,
      domainScores: evaluated.domainScores,
      doActions: evaluated.doActions,
      avoidActions: evaluated.avoidActions,
      luckyElementTip: evaluated.luckyElementTip,
    });
  }

  return items;
}

export function buildPersonalDeepProfile(params: {
  userName: string;
  targetYear: number;
  bazi: BaziResult;
  ziwei: ZiWeiResult;
  natalChart: NatalChartResult;
  humanDesign: HumanDesignResult;
  nameology: NameologyResult;
  crossDimensions?: CrossVerificationItem[];
  isDampedCareer?: boolean;
}): PersonalDeepProfile {
  const {
    userName,
    targetYear,
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    crossDimensions = [],
    isDampedCareer = false,
  } = params;

  const crossScoreByDim = (dim: CrossVerificationItem["dimension"]): number | undefined =>
    crossDimensions.find((d) => d.dimension === dim)?.weightedScore;
  const zwFlying = analyzeZiWeiFlyingStarMaster(ziwei);
  const flyingOverlayNote = (palaceName: string): string | undefined => {
    const ov = zwFlying.layeredOverlays.find((o) => o.palaceName === palaceName);
    if (!ov) return undefined;
    return `${palaceName}見${ov.severity}`;
  };

  const dm = bazi.dayMaster;
  const wealthCopy = dayMasterWealthCopy(dm.strengthScore);
  const wealthHuaJiAlert = ziwei.huaJiAlerts.find((alert) =>
    ["財帛", "田宅", "官祿"].some(
      (palace) => alert.basis.includes(palace) || alert.description.includes(palace)
    )
  );
  const dayPillar = bazi.pillars[2];
  const jiazi = SIXTY_JIAZI_DB[dayPillar.ganZhi];

  const mingPalace = findZiWeiPalace(ziwei.palaces, "命宮");
  const careerPalace = findZiWeiPalace(ziwei.palaces, "官祿宮");
  const wealthPalace = findZiWeiPalace(ziwei.palaces, "財帛宮");
  const brotherPalace = findZiWeiPalace(ziwei.palaces, "兄弟宮");
  const propertyPalace = findZiWeiPalace(ziwei.palaces, "田宅宮");
  const spousePalace = findZiWeiPalace(ziwei.palaces, "夫妻宮");
  const healthPalace = findZiWeiPalace(ziwei.palaces, "疾厄宮");
  const friendsPalace = findZiWeiPalace(ziwei.palaces, "僕役宮");
  const travelPalace = findZiWeiPalace(ziwei.palaces, "遷移宮");

  const mingMainStar = mingPalace.majorStars[0]?.name || "紫微";
  const mingStarInfo = ZIWEI_STARS_DB[mingMainStar];
  const careerStars = careerPalace.majorStars.map((s) => s.name).join("・") || "借星彈局";
  const wealthStars = wealthPalace.majorStars.map((s) => s.name).join("・") || "借星蓄財";
  const spouseStars = spousePalace.majorStars.map((s) => s.name).join("・") || "空宮借星";
  const propertyStars = propertyPalace.majorStars.map((s) => s.name).join("・") || "借星守庫";
  const healthStars = healthPalace.majorStars.map((s) => s.name).join("・") || "平穩借星";
  const friendsStars = friendsPalace.majorStars.map((s) => s.name).join("・") || "彈選知交";
  const travelStars = travelPalace.majorStars.map((s) => s.name).join("・") || "外緣機動";

  const venus = natalChart.planets.find((p) => p.key === "Venus");
  const mercury = natalChart.planets.find((p) => p.key === "Mercury");
  const mars = natalChart.planets.find((p) => p.key === "Mars");
  const saturn = natalChart.planets.find((p) => p.key === "Saturn");
  const jupiter = natalChart.planets.find((p) => p.key === "Jupiter");

  // 12-Month Calendar Forecast (Single Source of Truth with baziEngine)
  const monthlyForecast = buildMonthlyForecast(targetYear, bazi);
  const sortedByScore = [...monthlyForecast].sort((a, b) => b.score - a.score);
  const topMonths = sortedByScore.slice(0, 3);
  const lowMonths = sortedByScore.slice(-3).reverse();

  // Golden Decades Roadmap — Multi-Factor Age-Stage × Dual-TenGod × Natal-Link × ZiWei Decadal Palace
  const natalStemsTuple: [string, string, string, string] = [
    bazi.pillars[0].gan,
    bazi.pillars[1].gan,
    bazi.pillars[2].gan,
    bazi.pillars[3].gan,
  ];
  const natalBranchesTuple: [string, string, string, string] = [
    bazi.pillars[0].zhi,
    bazi.pillars[1].zhi,
    bazi.pillars[2].zhi,
    bazi.pillars[3].zhi,
  ];

  const goldenDecades: GoldenDecadeItem[] = bazi.daYun.map((dy) => {
    const g = dy.ganZhi[0] || dm.gan;
    const z = dy.ganZhi[1] || dayPillar.zhi;
    const ganTenGod = dy.ganTenGod || computeTenGod(dm.gan, g);
    const zhiTenGod = computeTenGod(dm.gan, ZHI_MAIN_STEM[z] || dm.gan);

    const midAge = Math.round((dy.startAge + dy.endAge) / 2);
    const matchedPalace = ziwei.palaces.find(
      (p) => midAge >= p.decadalRange[0] && midAge <= p.decadalRange[1]
    );
    const ziweiDecadal = matchedPalace
      ? `${formatZiWeiPalaceName(matchedPalace.name)}（${matchedPalace.majorStars.map((s) => s.name).slice(0, 2).join("・") || "借星"}）`
      : undefined;

    const decadeYearScores: { yr: number; gz: string; s: number }[] = [];
    for (let yr = dy.startYear; yr <= dy.endYear; yr++) {
      const kMatch = bazi.fortuneKLine.find((k) => k.year === yr);
      const yrGz =
        kMatch?.ganZhi ||
        STEMS[((yr - 4) % 10 + 10) % 10] + BRANCHES[((yr - 4) % 12 + 12) % 12];
      const yrScore =
        kMatch?.close ??
        60 +
          (dm.xiYong.includes(GAN_ELEMENT[yrGz[0]]) ? 10 : dm.jiShen.includes(GAN_ELEMENT[yrGz[0]]) ? -8 : 0) +
          (dm.xiYong.includes(ZHI_ELEMENT[yrGz[1]]) ? 14 : dm.jiShen.includes(ZHI_ELEMENT[yrGz[1]]) ? -12 : 0);
      decadeYearScores.push({ yr, gz: yrGz, s: yrScore });
    }
    const peakYears = decadeYearScores
      .sort((a, b) => b.s - a.s)
      .slice(0, 2)
      .map((item) => `${item.yr} ${item.gz}`);

    const reading = composeDaYunReading({
      ganZhi: dy.ganZhi,
      startAge: dy.startAge,
      endAge: dy.endAge,
      ganTenGod,
      zhiTenGod,
      xiYong: dm.xiYong,
      jiShen: dm.jiShen,
      natalStems: natalStemsTuple,
      natalBranches: natalBranchesTuple,
      ziweiDecadal,
    });

    return {
      ganZhi: dy.ganZhi,
      ageRange: `${dy.startAge}–${dy.endAge} 歲`,
      yearRange: `${dy.startYear}–${dy.endYear}`,
      rating: reading.rating,
      score: reading.score,
      focus: reading.summary,
      stageLabel: reading.stageLabel,
      themeTitle: reading.themeTitle,
      ganTenGod,
      zhiTenGod,
      firstFiveYears: reading.firstFiveYears,
      lastFiveYears: reading.lastFiveYears,
      natalTrigger: reading.natalTrigger,
      ziweiDecadal,
      peakYears,
      caution: reading.caution,
    };
  });

  // Persona Style Tagline & Core Keywords
  const primaryXi = dm.xiYong[0] || "木";
  const secondaryXi = dm.xiYong[1] || primaryXi;
  const primaryJi = dm.jiShen[0] || "金";
  const hdAuthShort = humanDesign.authority.split("（")[0];
  const dominantAstroEl =
    Object.entries(natalChart.elementsBalance).sort((a, b) => b[1] - a[1])[0]?.[0] || "火";

  // Find strongest & weakest BaZi five elements for health calibration
  const sortedElements = (["木", "火", "土", "金", "水"] as ElementName[]).sort(
    (a, b) => (bazi.elements[b]?.pct ?? 0) - (bazi.elements[a]?.pct ?? 0)
  );
  const strongestEl = sortedElements[0];
  const weakestEl = sortedElements[sortedElements.length - 1];
  const watchEl: ElementName = dm.jiShen[0] || strongestEl;
  const watchTcm = ELEMENT_TCM_WELLNESS[watchEl];
  const weakTcm = ELEMENT_TCM_WELLNESS[weakestEl];

  const mbtiStyleMapping = composeMbtiStyleMapping({
    seed: `${userName}|${dayPillar.ganZhi}|${humanDesign.type}|${dominantAstroEl}`,
    dominantAstroEl,
    hdType: humanDesign.type,
    dmStrong: dm.strengthScore >= 50,
  });

  const coreKeywords = [
    `${dayPillar.ganZhi}日柱・${jiazi?.archetype.split("・")[0] || dm.patternName}`,
    `${ziwei.patternBadges[0]}`,
    `${humanDesign.type} ${humanDesign.profile}`,
    `天頂${natalChart.midheavenSign}`,
    `喜用${dm.xiYong.join("")}`,
  ];

  const dmEd = getDayMasterEditorial(dm.gan);
  const stemPb = getStemDomainPlaybook(dm.gan);
  const profileSeedKey = `${userName}|${dayPillar.ganZhi}|${mingMainStar}|${natalChart.sunSign}|${targetYear}`;
  const dmVern = getDayMasterVernacular(dm.gan);
  const watchVern = getElementWellnessVernacular(watchEl);
  const patEd = getPatternEditorial(dm.patternName);
  const moonEd = getZodiacEditorial(natalChart.moonSign);
  const venusEd = getZodiacEditorial(venus?.sign || natalChart.sunSign);
  const spouseHasJi = spousePalace.majorStars.some((s) => s.mutagen === "忌");
  const spouseHasLuKe = spousePalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "科");
  const mingHasLuKe = mingPalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "科" || s.mutagen === "權");
  const mingHasJi = mingPalace.majorStars.some((s) => s.mutagen === "忌");
  const careerHasLuQuan = careerPalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "權" || s.mutagen === "科");
  const careerHasJi = careerPalace.majorStars.some((s) => s.mutagen === "忌");
  const wealthHasLu = wealthPalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "權");
  const wealthHasJi = wealthPalace.majorStars.some((s) => s.mutagen === "忌");
  const wealthHasKongJie = wealthPalace.minorStars.some((s) => s.name === "地空" || s.name === "地劫");
  const friendsHasJi = friendsPalace.majorStars.some((s) => s.mutagen === "忌") || travelPalace.majorStars.some((s) => s.mutagen === "忌");
  const friendsHasLuKe = friendsPalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "科") || travelPalace.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "科");
  const socialGoodStars = [...friendsPalace.majorStars, ...travelPalace.majorStars].some((s) =>
    ["天相", "天同", "太陽", "天梁", "太陰", "紫微", "天府"].includes(s.name)
  );
  const harmonicAspects = natalChart.aspects.filter((a) => a.nature === "和諧").length;
  const tensionAspects = natalChart.aspects.filter((a) => a.nature === "張力").length;
  const aspectNet = harmonicAspects - tensionAspects;
  const currentDaYun = bazi.daYun.find((d) => targetYear >= d.startYear && targetYear <= d.endYear) || bazi.daYun[0];
  const dayBranchClashed = (bazi.branchInteractions || []).some(
    (note) => note.includes("日") && (note.includes("沖") || note.includes("刑") || note.includes("害"))
  );
  const dayBranchCombined = (bazi.branchInteractions || []).some(
    (note) => note.includes("日") && note.includes("合")
  );
  const hasTianYi = (bazi.shenSha || []).some((s) => s.name.includes("天乙"));
  const hasLonelyStar = (bazi.shenSha || []).some((s) => s.name === "孤辰" || s.name === "寡宿" || s.name === "元辰");
  const zeroElCount = (["木", "火", "土", "金", "水"] as ElementName[]).filter((e) => (bazi.elements[e]?.pct ?? 0) === 0).length;
  const strongestPct = bazi.elements[strongestEl]?.pct ?? 20;
  const avgTopMonthScore = topMonths.length
    ? topMonths.reduce((s, m) => s + m.score, 0) / topMonths.length
    : 65;

  // Integrate upgraded 168-cell ZiWei pure domain & palace readings + Mars stress archetype
  const zwSix = buildZiWeiSixDomainsV2(ziwei);
  const zwCareer = zwSix.find((d) => d.id === "career");
  const zwWealth = zwSix.find((d) => d.id === "wealth");
  const zwLove = zwSix.find((d) => d.id === "love");
  const zwMigration = zwSix.find((d) => d.id === "migration");
  const zwAssets = zwSix.find((d) => d.id === "assets");
  const zwMind = zwSix.find((d) => d.id === "mind");
  const zwMingSW = getPalacePureStrengthWatchout(ziwei, mingPalace.index);
  const zwHealthSW = getPalacePureStrengthWatchout(ziwei, healthPalace.index);
  const zwFriendsSW = getPalacePureStrengthWatchout(ziwei, friendsPalace.index);
  const healthMainStar = healthPalace.majorStars[0]?.name || "天府";
  const healthPureStarTxt = getPureStarInPalaceReading(healthMainStar, "疾厄宮");
  const marsStressNote = describeMarsStressPattern(mars?.sign || natalChart.sunSign, mars?.house || 6);
  const dayBranchTg = dayPillar.hiddenStems[0]?.tenGod || "比肩";

  // 6 Comprehensive, Candid, Balanced (Pros + Cons + Clear Verdict) Personal Life Topics
  const topics: PersonalTopicReading[] = [
    {
      key: "personality",
      title: "性格底色與內在情緒指南",
      subtitle: "外在給人的感覺 × 內在情緒開關 × 優勢與盲點提醒",
      score: calibrateTopicWithCrossScore({
        rawTopicScore: clampScore(
          58 +
            (dm.strengthScore >= 38 && dm.strengthScore <= 66 ? 7 : -6) +
            (mingHasLuKe ? 7 : 0) -
            (mingHasJi ? 11 : 0) -
            (mingPalace.isEmptyPalace ? 5 : 0) +
            Math.max(-11, Math.min(11, Math.round(aspectNet * 2.5))) +
            (humanDesign.channels.length >= 3 ? 6 : humanDesign.channels.length === 0 ? -7 : 1),
          32,
          92
        ),
        crossAxisScore: crossScoreByDim("天賦決策"),
        min: 32,
        max: 92,
      }),
      archetypeBadge: `${dmEd.archetype} · ${humanDesign.type}`,
      summary: `${dmVern.buildPersonalitySummary(userName, natalChart.ascendantSign, mingMainStar, dmEd.archetype)} ${dmVern.everydayPortrait}`,
      pros: `${dmEd.gift} ${zwMingSW.strength} 搭配人類圖 ${humanDesign.channels.length} 條貫通通道，獨立成事與抗壓底盤相當鮮明。`,
      cons: `${dmEd.shadow} 且月亮落【${natalChart.moonSign}】：${moonEd.moonTruth} ${zwMingSW.watchout}`,
      verdict: formatPersonalTopicVerdict({
        seedKey: `${profileSeedKey}|personality`,
        topicKey: "personality",
        body: `${dmEd.bottomLine} 搭配月亮${natalChart.moonSign}與【${hdAuthShort}】校準，把情緒反應與事實判斷拆開，實力會立刻翻倍。`,
      }),
      deepParagraphs: [
        `八字底盤上，【${dayPillar.ganZhi}】日柱於《三命通會》評為「${jiazi?.archetype || "本命根基"}」：${(jiazi?.classicalNote || "重誠信與自身原則").replace(/。+$/, "")}。結合【${dm.gan}${dm.element}】本元特質，${dmEd.gift} 配合紫微命宮【${mingMainStar}】（${mingStarInfo?.huaQi || "核心主星"}），${(mingStarInfo?.mingTrait || "對個人定位具明確要求").replace(/。+$/, "")}。`,
        `但中立來看，這套配置的反面代價同樣鮮明：${dmEd.shadow} 西洋星盤【水星${mercury?.sign || natalChart.sunSign}（第${mercury?.house || 1}宮）】雖給你敏捷思辨，【土星${saturn?.sign || "水瓶座"}（第${saturn?.house || 10}宮）】卻會反覆用現實挫折逼你戒掉僥倖心理。`,
        `人類圖一語道破你的原廠開關：身為【${humanDesign.type}（${humanDesign.profile} ${humanDesign.profileName}）】，順流靠【${hdAuthShort}】；只要心急搶快、為了迎合別人或證明自己拍板，必然很快掉進「${humanDesign.notSelf}」泥沼。`,
        ...(zwMind ? [`紫微福德深層心法（${zwMind.classicalCanon.source}）：${zwMind.deepMonograph.coreMechanism} ${zwMind.deepMonograph.flyingStarNarrative}`] : []),
      ],
      practicalScenario: `${stemPb.personality.scenarioHook}；再依【${humanDesign.strategy}】與月亮${natalChart.moonSign}靜置一晚，若身體仍出現「${humanDesign.notSelf}」警訊，直接視為紅燈婉拒。`,
      redFlags: [
        `${stemPb.personality.redFlag}（特別是在違背【${hdAuthShort}】、被急迫催促拍板時）`,
        `忽略【月亮${natalChart.moonSign}】的情緒飽食度，長期把委屈壓到最後一次爆發`,
      ],
      actionTips: [
        `${stemPb.personality.actionTip}（命宮【${mingMainStar}】×「${humanDesign.strategy}」校準）`,
        `效率驟降時，先給【月亮${natalChart.moonSign}】30 分鐘獨處充電，比硬撐加班 3 小時更有效。`,
        `日常工作環境與常用配件融入【${dm.xiYong.join("、")}】色系（${ELEMENT_COLORS[primaryXi]}），穩定專注磁場。`,
      ],
      idealMatchOrTrack: `高頻狀態指標：${humanDesign.signature} ｜ 核心心智模型：${mbtiStyleMapping}`,
      citations: [`日柱 ${dayPillar.ganZhi}`, `紫微命宮 ${mingMainStar}`, `太陽${natalChart.sunSign}/月亮${natalChart.moonSign}`, `人類圖 ${humanDesign.profile}`],
    },
    {
      key: "career",
      title: "職涯方向・談薪升遷與發展節奏",
      subtitle: "最適合你的工作模式 × 順風月份 × 避開職場內耗",
      score: calibrateTopicWithCrossScore({
        rawTopicScore: clampScore(
          56 +
            (bazi.patternAudit?.grade === "清純成格" ? 11 : bazi.patternAudit?.grade === "成格帶救" ? 3 : -9) +
            (currentDaYun?.favorability === "喜用" ? 9 : currentDaYun?.favorability === "忌神" ? -9 : 0) +
            (careerHasLuQuan ? 9 : 0) -
            (careerHasJi ? 13 : 0) -
            (careerPalace.isEmptyPalace ? 5 : 0) +
            (dm.strengthScore >= 46 ? 4 : dm.strengthScore < 30 ? -6 : 0) +
            Math.round((avgTopMonthScore - 68) * 0.25),
          30,
          92
        ),
        crossAxisScore: crossScoreByDim("事業官祿"),
        isDampedCareer,
        min: 30,
        max: 92,
      }),
      archetypeBadge: `${dm.patternName} × 天頂${natalChart.midheavenSign}`,
      summary: dmVern.buildCareerSummary(dm.patternName, natalChart.midheavenSign),
      pros: `${patEd.upside} 搭配喜用【${primaryXi}／${secondaryXi}】賽道與木星第 ${jupiter?.house || 10} 宮，極易靠「可公開驗證的代表作」拉出高於市場均價的報價。`,
      cons: `${patEd.downside} 加上【${dm.gan}${dm.element}】職場暗傷：${dmEd.careerTruth}`,
      verdict: composeCareerVerdict({
        seed: `${profileSeedKey}|career`,
        patVerdict: patEd.verdict,
        topMonthsStr: topMonths.map((m) => m.monthLabel).join("、"),
        isDamped: isDampedCareer,
        careerOverlayNote: flyingOverlayNote("官祿宮"),
      }),
      deepParagraphs: [
        `八字格局定為【${dm.patternName}】，勝率最高的職業定位在「${PATTERN_CAREER_TRACK[dm.patternName] || "複合專業壁壘與策略顧問"}」。順勢紅利最大的黃金產業落在：${ELEMENT_INDUSTRY[primaryXi]}；次選延伸戰場為：${ELEMENT_INDUSTRY[secondaryXi]}。`,
        `紫微官祿宮坐【${careerStars}】：${zwCareer?.summary || "以三方會照定事業節奏。"} ${zwCareer?.watchout || ""} 西洋天頂落【${natalChart.midheavenSign}】，說明你的長期護城河在於代表作與專業口碑，而不是單純累積工時。`,
        `工作節拍上，人類圖【${humanDesign.type}】提醒你：${humanDesign.typePlainGuide.split("。")[0]}。`,
      ],
      practicalScenario: dmVern.buildCareerScenario(topMonths.slice(0, 2).map((m) => m.monthLabel).join("或"), ELEMENT_INDUSTRY[primaryXi].split("、").slice(0, 2).join("／")),
      redFlags: [
        `${stemPb.career.redFlag}（官祿宮【${careerStars}】尤須留意）`,
        `在低潮守月（${lowMonths.slice(0, 2).map((m) => m.monthLabel).join("／")}）一時衝動裸辭或無準備跨行`,
      ],
      actionTips: [
        `${stemPb.career.actionTip} 結合天頂【${natalChart.midheavenSign}】優先鎖定「${ELEMENT_INDUSTRY[primaryXi].split("、").slice(0, 2).join("／")}」高槓桿專案。`,
        `每季打造 1 個可複用的模板、產品或深度公開分享，讓天頂【${natalChart.midheavenSign}】持續為你帶來被動詢問。`,
        `今年三大進攻月【${topMonths.map((m) => m.monthLabel).join("、")}】全力推發表、提案與轉職談判。`,
      ],
      idealMatchOrTrack: `天賦變現主賽道：${ELEMENT_INDUSTRY[primaryXi]}`,
      citations: [`八字 ${dm.patternName}`, `官祿宮 ${careerStars}`, `星盤天頂 ${natalChart.midheavenSign}`, `木星第${jupiter?.house || 10}宮`, ...(zwCareer ? [zwCareer.classicalCanon.source] : [])],
    },
    {
      key: "wealth",
      title: "財富體質・存錢節奏與風險提醒",
      subtitle: "主動進帳力 × 守財底盤 × 避開漏財破口",
      score: calibrateTopicWithCrossScore({
        rawTopicScore: clampScore(
          55 +
            (bazi.pillars.some((p) => p.tenGod.includes("財")) ? 7 : -3) +
            (dm.strengthScore >= 50 ? 6 : dm.strengthScore < 34 ? -8 : 0) +
            (wealthPalace.majorStars.some((s) => ["武曲", "天府", "太陰", "紫微"].includes(s.name)) ? 8 : -2) +
            (wealthHasLu ? 9 : 0) -
            (wealthHasJi ? 14 : 0) -
            (wealthHasKongJie ? 8 : 0) +
            (currentDaYun?.favorability === "喜用" ? 8 : currentDaYun?.favorability === "忌神" ? -10 : 0) +
            Math.round((nameology.baziMatchScore - 68) * 0.22),
          30,
          92
        ),
        crossAxisScore: crossScoreByDim("財運累積"),
        min: 30,
        max: 92,
      }),
      archetypeBadge: `財帛${wealthStars} × 田宅${propertyStars}`,
      summary: composeWealthSummaryNarrative({
        seedKey: `${profileSeedKey}|wealth`,
        dmGan: dm.gan,
        dmElement: dm.element,
        wealthStars,
        propertyStars,
        moneyTruth: dmEd.moneyTruth,
      }),
      pros: `${wealthCopy.profilePros}${zwWealth?.strength || `田宅宮【${propertyStars}】提供長期資產沉澱潛力。`}`,
      cons: `${zwWealth?.watchout || (wealthHuaJiAlert ? `紫微四化已亮警示：${wealthHuaJiAlert.description}` : `最易漏財的破口在於「${dmEd.moneyTruth}」`)} 若在忌神月（${lowMonths.map((m) => m.monthLabel).join("／")}）情緒加倉或替人扛風險，一年獲利很容易回吐。`,
      verdict: formatPersonalTopicVerdict({
        seedKey: `${profileSeedKey}|wealth`,
        topicKey: "wealth",
        body: `${stemPb.wealth.verdictLead}；${zwWealth?.action || "穩住主業現金流加上自動分帳存底倉，不聽明牌單押高風險項目。"}`,
      }),
      deepParagraphs: [
        `八字層面，你屬【${dm.strengthLabel}】結構：${wealthCopy.profileDeep}。`,
        `紫微三財宮實算：財帛宮【${wealthStars}】—${zwWealth?.summary || "重專業穩定進帳。"} 田宅宮【${propertyStars}】—${zwAssets?.strength || "重視長期資產守庫。"}（兄弟宮【${brotherPalace.majorStars.map((s) => s.name).join("・") || "借星"}】同步把關流動週轉資金。）`,
        `星盤金星落【${venus?.sign || "處女座"}第${venus?.house || 12}宮】：${venusEd.venusTruth} 套用在投資與消費上，你在深研過的標的眼光精準，卻要防為維持體面或一時 FOMO 買單。`,
      ],
      practicalScenario: dmVern.buildWealthScenario(wealthCopy.canCarryWealth, topMonths.slice(0, 2).map((m) => m.monthLabel).join("、"), lowMonths.slice(0, 2).map((m) => m.monthLabel).join("、")),
      redFlags: [
        `在忌神偏重的【${lowMonths.map((m) => m.monthLabel).join("、")}】融資加槓桿、替親友作保或口頭合夥出資`,
        `缺乏分帳機制，把營運週轉金與個人生活費混在同一帳戶導致隱性漏財`,
      ],
      actionTips: [
        `${stemPb.wealth.actionTip}（田宅【${propertyStars}】守庫核心）`,
        `大額消費或合夥出資超過月薪 2 倍時，強制執行 72 小時冷靜期並核對書面合約。`,
        `把高風險波段操作集中在喜用大運與旺運月，忌神月專心累積專業主動收入。`,
      ],
      idealMatchOrTrack: `財富加速器：${wealthCopy.profileTrack}（喜用：${dm.xiYong.join("、")}）`,
      citations: [`八字 ${dm.strengthLabel}`, `紫微財帛 ${wealthStars}`, `田宅宮 ${propertyStars}`, `金星第${venus?.house || 12}宮`, ...(zwWealth ? [zwWealth.classicalCanon.source] : [])],
    },
    {
      key: "love",
      title: "親密關係・伴侶特質與相處默契",
      subtitle: "情感核心需求 × 容易踩雷的盲點 × 最合拍的相處方式",
      score: calibrateTopicWithCrossScore({
        rawTopicScore: clampScore(
          60 +
            (spouseHasLuKe ? 9 : 0) -
            (spouseHasJi ? 15 : 0) -
            (spousePalace.isEmptyPalace ? 6 : 0) -
            (dayBranchClashed ? 10 : 0) +
            (dayBranchCombined ? 5 : 0) +
            (["正財", "正官", "食神", "正印"].includes(dayBranchTg) ? 6 : ["七殺", "傷官", "劫財"].includes(dayBranchTg) ? -5 : 0) +
            Math.max(-9, Math.min(9, Math.round(aspectNet * 2.2))),
          30,
          92
        ),
        crossAxisScore: crossScoreByDim("感情人際"),
        min: 30,
        max: 92,
      }),
      archetypeBadge: `夫妻宮${spouseStars} × 金星${venus?.sign || natalChart.sunSign}`,
      summary: dmVern.buildLoveSummary(spouseStars, primaryXi),
      pros: `日支坐【${dayBranchTg}】配紫微夫妻宮【${spouseStars}】：${zwLove?.strength || "認定關係後重視承諾與實際共同經營。"}`,
      cons: `${dmEd.loveTruth} ${zwLove?.watchout || ""} 且金星落【${venus?.sign || natalChart.sunSign}】：${venusEd.venusTruth}`,
      verdict: formatPersonalTopicVerdict({
        seedKey: `${profileSeedKey}|love`,
        topicKey: "love",
        body: `${stemPb.love.verdictLead}；${zwLove?.action || "寧可慢慢觀察也別為了寂寞將就。"}`,
      }),
      deepParagraphs: [
        `八字夫妻宮落在日支【${dayPillar.zhi}】（藏干主氣【${dayBranchTg}】），配紫微夫妻宮【${spouseStars}】：${zwLove?.summary || dmEd.loveTruth}`,
        `星盤顯示你的心動與愛意表達由【金星${venus?.sign || "處女座"}】引導，而真正決定關係會不會崩盤的是【月亮${natalChart.moonSign}】：${moonEd.moonTruth}`,
        `從五行互補實務來看，對方命局若帶有充足【${dm.xiYong.join("或")}】氣場（可至「風水擇吉 → 雙人合盤」實測），相處時能自然緩衝你的剛硬或焦慮，避免陷入互相消耗。`,
      ],
      practicalScenario: dmVern.buildLoveScenario(natalChart.moonSign),
      redFlags: [
        `${stemPb.love.redFlag}（夫妻宮【${spouseStars}】×月亮${natalChart.moonSign}核心盲點）`,
        `在關係初期把對方的「潛力」當作「現況」，忽略實際相處時的尊重與履約度`,
      ],
      actionTips: [
        `${stemPb.love.actionTip}（金星${venus?.sign || natalChart.sunSign}×夫妻宮【${spouseStars}】校準，重要承諾前可先於「合盤工坊」實測雙方五行互補。）`,
        `在平靜時先談妥「金錢分工、原生家庭界線、吵架冷靜機制」三大相處協議。`,
        `若一段關係讓你持續陷入「${humanDesign.notSelf}」情緒，立刻啟動誠實對話或止損。`,
      ],
      idealMatchOrTrack: `最合拍伴侶畫像：命局補【${dm.xiYong.join("／")}】氣場、情緒穩定、有獨立生活能力且重視承諾`,
      citations: [`八字日支 ${dayPillar.zhi}`, `紫微夫妻宮 ${spouseStars}`, `金星${venus?.sign || ""}`, `月亮${natalChart.moonSign}`, ...(zwLove ? [zwLove.classicalCanon.source] : [])],
    },
    {
      key: "health",
      title: "健康精力・體質保養與抗壓修復",
      subtitle: "五行體質強弱 × 容易過勞的部位 × 日常回血建議",
      score: calibrateTopicWithCrossScore({
        rawTopicScore: clampScore(
          71 -
            Math.round((ziwei.targetYearInfo.pressureScore - 46) * 0.5) -
            (strongestPct >= 42 ? 10 : strongestPct >= 34 ? 5 : -4) -
            zeroElCount * 4 +
            (bazi.elements[primaryXi]?.pct >= 12 ? 5 : -4) -
            Math.min(9, Math.max(0, tensionAspects - 3) * 2.5),
          30,
          92
        ),
        crossAxisScore: crossScoreByDim("壓力健康"),
        min: 30,
        max: 92,
      }),
      archetypeBadge: `重護${watchEl}（${watchTcm.organ.split("、")[0]}） × 補${weakestEl}`,
      summary: watchVern.buildSummary(watchTcm.organ, weakestEl, weakTcm.organ),
      pros: `${zwHealthSW.strength} 搭配原局喜用【${primaryXi}】調候節律，只要穩住睡眠與規律活動，復原速度相當有感。`,
      cons: `原局【${strongestEl}（${bazi.elements[strongestEl]?.pct ?? 20}%）】偏亢而【${weakestEl}（${bazi.elements[weakestEl]?.pct ?? 10}%）】偏弱，且 ${targetYear} 年壓力達 ${ziwei.targetYearInfo.pressureScore}/100（易出現「${watchTcm.symptom}」）。${zwHealthSW.watchout}`,
      verdict: formatPersonalTopicVerdict({
        seedKey: `${profileSeedKey}|health`,
        topicKey: "health",
        body: `顧好【${watchTcm.organ}】與【${healthMainStar}】對應狀態就是守住全年本錢——別把身體的疲勞訊號當成能硬撐的小事。`,
      }),
      deepParagraphs: [
        `八字五行能量分佈顯示，你原局以【${strongestEl}（${bazi.elements[strongestEl]?.pct ?? 20}%）】最旺、而【${weakestEl}（${bazi.elements[weakestEl]?.pct ?? 10}%）】最薄弱；依《黃帝內經》「過亢傷其所克、不足則本臟虛」法則，壓力高峰時特別容易出現「${watchTcm.symptom}」。`,
        `紫微疾厄宮坐【${healthStars}】（${targetYear} 壓力 ${ziwei.targetYearInfo.pressureScore}/100）：${healthPureStarTxt || "留意長期緊繃引發的身心訊號。"} 搭配${marsStressNote}`,
        `人類圖提醒：當你長時間違背【${hdAuthShort}】硬撐，身體會用淺眠、肩頸鎖死或「${humanDesign.notSelf}」強制亮紅燈——提早修復睡眠與節律，本身就是回報率最高的開運工程。`,
      ],
      practicalScenario: `${stemPb.health.scenarioHook}（原局${strongestEl}旺/${weakestEl}弱・疾厄${healthMainStar}）。${watchVern.practicalRoutine}`,
      redFlags: [
        `${stemPb.health.redFlag}（疾厄【${healthMainStar}】易連動「${watchTcm.symptom}」）`,
        `把「身體不舒服」當作可以靠意志力硬扛的小事，拖到旺運月反而沒體力衝刺`,
      ],
      actionTips: [
        `${stemPb.health.actionTip} 並搭配疾厄【${healthMainStar}】×【${watchEl}行調候】：${watchTcm.habit}。`,
        `飲食調候重點：${weakTcm.diet}，並同步參考「八字姓名 → 五行通關・內經養生」專屬食療。`,
        `在流年壓力較高的【${lowMonths.slice(0, 2).map((m) => m.monthLabel).join("、")}】安排年度健檢與固定運動課表。`,
      ],
      idealMatchOrTrack: `精力守護主軸：調護【${watchTcm.organ}】＋ 溫補【${weakTcm.organ}】`,
      citations: [`五行強弱 ${strongestEl}旺/${weakestEl}弱`, `紫微疾厄宮 ${healthStars}`, `火星第${mars?.house || 6}宮`, `流年壓力 ${ziwei.targetYearInfo.pressureScore}`, ...(zwMind ? [zwMind.classicalCanon.source] : [])],
    },
    {
      key: "social",
      title: "貴人與人際・合夥篩選與互動界線",
      subtitle: "最能幫你的貴人特質 × 避開消耗型人脈 × 合作建議",
      score: calibrateTopicWithCrossScore({
        rawTopicScore: clampScore(
          56 +
            (friendsHasLuKe ? 9 : 0) -
            (friendsHasJi ? 13 : 0) +
            (socialGoodStars ? 6 : -3) -
            (friendsPalace.isEmptyPalace ? 4 : 0) -
            (travelPalace.isEmptyPalace ? 4 : 0) +
            (hasTianYi ? 6 : -2) -
            (hasLonelyStar ? 6 : 0) +
            Math.max(-9, Math.min(9, Math.round(aspectNet * 2.2))) +
            (nameology.fiveGrids.waiGe.luck.startsWith("大吉") ? 5 : nameology.fiveGrids.waiGe.luck.startsWith("平慎") ? -6 : 0),
          30,
          92
        ),
        crossAxisScore: crossScoreByDim("感情人際"),
        min: 30,
        max: 92,
      }),
      archetypeBadge: `遷移${travelStars} × 交友${friendsStars}`,
      summary: dmVern.buildSocialSummary(travelStars, friendsStars, primaryXi),
      pros: `${zwMigration?.strength || `遷移宮【${travelStars}】出外專業識別度高。`} ${zwFriendsSW.strength} 結合喜用【${primaryXi}／${secondaryXi}】磁場與木星第 ${jupiter?.house || 10} 宮，容易在專業圈層靠實力引來高質量引薦。`,
      cons: `${zwMigration?.watchout || ""} ${zwFriendsSW.watchout}`,
      verdict: formatPersonalTopicVerdict({
        seedKey: `${profileSeedKey}|social`,
        topicKey: "social",
        body: `${stemPb.social.verdictLead}；${zwMigration?.action || "把社交時間留給信用透明、彼此成就的核心夥伴。"}`,
      }),
      deepParagraphs: [
        `紫微遷移宮坐【${travelStars}】：${zwMigration?.summary || "出外發展重實力與信用。"} 搭配僕役宮【${friendsStars}】：${zwFriendsSW.strength}`,
        `八字結構上，凡是命局或行業屬性帶【${primaryXi}】與【${secondaryXi}】特質的人（務實互補、資源型或專業型領袖），最容易成為你關鍵時刻推你一把的實戰貴人；反之，過度浮誇、愛催促決策、界線模糊的人往往對應忌神【${primaryJi}】消耗磁場。`,
        `結合星盤木星（第${jupiter?.house || 10}宮）與人類圖【${humanDesign.profile} ${humanDesign.profileName}】特質：你最有效的人脈經營法在於「持續輸出專業觀點＋主動替核心夥伴引薦精準資源」，遠勝過頻繁的泛泛應酬。`,
      ],
      practicalScenario: dmVern.buildSocialScenario(primaryXi),
      redFlags: [
        `${stemPb.social.redFlag}（交友宮【${friendsStars}】尤須設界線）`,
        `把大量週末花在無主題的消耗型聚會，卻疏於維護真正能互助成長的 5 位核心戰友`,
      ],
      actionTips: [
        `${stemPb.social.actionTip}（遷移【${travelStars}】×人類圖 ${humanDesign.profile}，優先鎖定【${primaryXi}／${secondaryXi}】互補圈層。）`,
        `重要客戶拜訪或陌生開發優先鎖定【${primaryXi}／${secondaryXi}】相關產業圈與專業社群。`,
        `合夥分工前堅持「先小人後君子」，談清退出機制比談分紅比例更保護情誼。`,
      ],
      idealMatchOrTrack: `核心貴人畫像：務實履約、深耕【${primaryXi}／${secondaryXi}】領域且尊重邊界的長期主義者`,
      citations: [`紫微遷移宮 ${travelStars}`, `紫微交友宮 ${friendsStars}`, `人類圖 ${humanDesign.profile}`, `喜用 ${dm.xiYong.join("・")}`, ...(zwMigration ? [zwMigration.classicalCanon.source] : [])],
    },
  ];

  // v10.10: Enrich all 6 personal topics with transparent 3-step derivation, 3-stage roadmap & real-life cases
  const enrichedTopics: PersonalTopicReading[] = topics.map((t) => {
    const mingStarsStr = ziwei.palaces.find((p) => p.name.includes("命"))?.majorStars.map((s) => s.name).join("・") || "借星彈局";
    const ziweiAnchor =
      t.key === "personality"
        ? `紫微命宮【${mingStarsStr}】`
        : t.key === "career"
        ? `紫微官祿宮【${careerStars}】`
        : t.key === "wealth"
        ? `紫微財帛宮【${wealthStars}】`
        : t.key === "love"
        ? `紫微夫妻宮【${spouseStars}】`
        : t.key === "health"
        ? `紫微疾厄宮【${healthStars}】`
        : `紫微遷移【${travelStars}】×交友【${friendsStars}】`;
    const westAnchor =
      t.key === "personality"
        ? `太陽${natalChart.sunSign}×月亮${natalChart.moonSign}×上升${natalChart.ascendantSign}`
        : t.key === "career"
        ? `天頂${natalChart.midheavenSign}×土星第${saturn?.house || 10}宮`
        : t.key === "wealth"
        ? `木星第${jupiter?.house || 2}宮×金星${venus?.sign || natalChart.sunSign}`
        : t.key === "love"
        ? `金星${venus?.sign || natalChart.sunSign}×月亮${natalChart.moonSign}`
        : t.key === "health"
        ? `火星第${mars?.house || 6}宮×五行${strongestEl}旺/${weakestEl}弱`
        : `木星第${jupiter?.house || 10}宮×星盤相位淨值`;
    return {
      ...t,
      summary: sanitizeOdZh(t.summary),
      pros: t.pros ? sanitizeOdZh(t.pros) : t.pros,
      cons: t.cons ? sanitizeOdZh(t.cons) : t.cons,
      verdict: t.verdict ? sanitizeOdZh(t.verdict) : t.verdict,
      deepParagraphs: t.deepParagraphs.map(sanitizeOdZh),
      deepDossier: composePersonalTopicDeepDossier({
        topicKey: t.key,
        score: t.score,
        primaryXi,
        dayMasterLabel: `${dm.gan}${dm.element}日主・${dm.patternName}`,
        ziweiAnchor,
        westAnchor,
        hdAnchor: `${humanDesign.type} ${humanDesign.profile}・${hdAuthShort}`,
      }),
    };
  });

  const { topDo: practicalTopDo, topDont: practicalTopDont } = composePersonalTopActions({
    seedKey: profileSeedKey,
    topMonthsText: topMonths.map((m) => m.monthLabel).join("、"),
    lowMonthsText: lowMonths.map((m) => m.monthLabel).join("、"),
    industryPair: ELEMENT_INDUSTRY[primaryXi].split("、").slice(0, 2).join("／"),
    hdAuthShort,
    notSelf: humanDesign.notSelf,
    watchOrgan: watchTcm.organ,
    watchHabit: watchTcm.habit.slice(0, 28),
  });

  return {
    personaTagline: `${dayPillar.ganZhi}日柱・${dm.patternName} × ${ziwei.patternBadges[0]} × ${humanDesign.type} ${humanDesign.profile}`,
    mbtiStyleMapping,
    coreKeywords,
    topics: enrichedTopics,
    monthlyForecast,
    goldenDecades,
    bestMonthsSummary: `${targetYear} 年三大黃金衝刺月：${topMonths.map((m) => `${m.monthLabel}(${m.ganZhi}・${m.score}分)`).join("、")}`,
    cautionMonthsSummary: `${targetYear} 年三大風控守成月：${lowMonths.map((m) => `${m.monthLabel}(${m.ganZhi}・${m.score}分)`).join("、")}`,
    practicalTopDo,
    practicalTopDont,
  };
}
