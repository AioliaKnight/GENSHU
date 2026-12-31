import { fnv1a32, pickByFingerprint } from "../utils/mathCore";
import { dayMasterDriveCopy, dayMasterStrengthTier } from "../utils/dayMasterStrength";
import { isBenignCombineTrigger, pickPrimaryTrigger } from "../utils/primaryTrigger";
import { joinZhClause, sanitizeJoinPunctuation, stripTrailingStop, dedupeAdjacentRhythm, openingStem } from "../utils/dedupeNarrative";
import { taipeiSeasonWindowLabel } from "../utils/taipeiTime";
import { composeChartFactSentence, composeDayMasterSectionLead, composeFramedClauses, composeProvenanceCitations, joinHighlightWithWindow } from "./classicalProseComposer";
import { pickAntiEcho } from "../data/narrativeDiversificationDB";
import { getTransitTensionProfile } from "../data/siteWideLexiconDB";
import { SIXTY_JIAZI_DB } from "../data/baziSixtyJiazi";
import {
  buildAnnualTakeawayVernacular,
  buildDefenseFloorVernacular,
  getDayMasterVernacular,
} from "../data/vernacularNarrativeDB";
import { ZIWEI_STARS_DB } from "../data/ziweiStarsDB";
import { findZiWeiPalace } from "../data/ziweiSynthesisDB";
import { buildZiWeiSixDomainsV2 } from "../data/ziweiSixDomainsDB";
import {
  checkBranchPair,
  computePersonalYearNum,
  getAnnualCenterStarTheme,
  PERSONAL_YEAR_ROADMAP_HINT,
  PROFECTION_HOUSE_SHORT,
  TEN_GOD_ANNUAL_DB,
} from "../data/annualNarrativeDB";
import { composeOverviewPhaseDeepDossier } from "../data/studioDeepNarrativeDB";
import { buildSchoolConflictReport } from "./schoolConflictGraphEngine";
import { composeFourActNarrative } from "./narrativeComposerEngine";
import { auditZipingShenfengCanon } from "../data/baziZipingShenfengCanonDB";
import { auditHellenisticCanon } from "../data/astroHellenisticCanonDB";
import { auditZiweiDualStars } from "../data/ziweiDualStar24DB";
import { auditZhongzhouSixtySystem } from "../data/ziweiSixtyStarSystemsDB";
import { auditBaziMangpaiZuogong } from "../data/baziMangpaiZuogongCanonDB";
import { auditDorotheusLillyCanon } from "../data/astroDorotheusLillyCanonDB";
import { computeJaiminiCharaKarakas } from "../data/vedicJaiminiKarakasDB";
import { detectVedicYogas } from "./vedicYogaAndCompatEngine";
import {
  analyzeBaziBranchInteractions,
  computeTransitNatalCollisions,
} from "./baziInteractionsEngine";
import { analyzeZiWeiFlyingStarMaster } from "./ziweiFlyingStarMasterEngine";
import { buildCrossVerificationProvenance } from "./crossVerificationProvenance";
import { computeDayMasterDampingProfile } from "./baziMultiYearEventEngine";
import { buildRealLifeCalibrationReport } from "./baziRealLifeCalibrationEngine";
import { composeTemporalLayerSynthesis } from "../data/temporalLayerNarrativeDB";
import {
  composeHonestVerdict,
  composeOverviewCouplet,
  composeOverviewPhaseSummary,
  composePlainLanguagePortrait,
  composePacingCalibrationCopy,
  composePlainJargonTranslations,
  OVERVIEW_CHAPTER1_OPENINGS,
  OVERVIEW_CHAPTER2_OPENINGS,
} from "../data/overviewAndDossierNarrativeDB";
import type {
  BaziResult,
  BirthRuneProfile,
  CrossVerificationItem,
  DailyXiaoLiuRen,
  ElementName,
  FengShuiProfile,
  HellenisticProfection,
  HumanDesignResult,
  MasterAnnualPanorama,
  MasterCommentaryChapter,
  MasterSynthesisReport,
  PlainLanguageDigest,
  NameologyResult,
  NatalChartResult,
  NatalTarotSummary,
  NumerologyProfile,
  ProQuarterWindow,
  ProThreeYearNode,
  QimenSnapshot,
  RadarAxisItem,
  StrategicDomainAction,
  VedicNakshatraInfo,
  ZiWeiResult,
} from "../types";

import {
  clampScore as clamp,
  computeTenGod as stemTenGod,
  ELEMENT_COLORS,
  ELEMENT_DIRS,
  ELEMENT_TCM_WELLNESS,
  yearToGanZhi,
  ZHI_MAIN_STEM,
} from "../utils/ganZhiCore";
import {
  ELEMENT_RELATION_MANTRA,
  ELEMENT_WEALTH_MANTRA,
  ELEMENT_WELLNESS_MANTRA,
} from "../data/palaceAndTransitNarrativeDB";
import {
  getDayMasterEditorial,
  getPatternEditorial,
  getZodiacEditorial,
} from "../data/editorialCommentaryDB";

const DAY_MASTER_ARCHETYPE: Record<string, { title: string; image: string }> = {
  甲: { title: "參天喬木・棟樑開疆", image: "甲木參天" },
  乙: { title: "藤蘿繁花・柔韌通達", image: "乙木蔓秀" },
  丙: { title: "烈陽當空・耀世御局", image: "丙火朗照" },
  丁: { title: "燈燭精火・洞微鑄器", image: "丁火精明" },
  戊: { title: "高山厚土・鎮岳藏鋒", image: "戊土重鎮" },
  己: { title: "田園沃土・涵養百川", image: "己土溫潤" },
  庚: { title: "劍戟頑金・破陣決斷", image: "庚金鋒銳" },
  辛: { title: "珠玉精金・清貴卓然", image: "辛金溫潤" },
  壬: { title: "江河浩水・縱橫百業", image: "壬水奔流" },
  癸: { title: "雨露靈水・潤物無聲", image: "癸水清靈" },
};

const ELEMENT_PLAIN_CHARGE: Record<ElementName, { metaphor: string; recharge: string; drain: string }> = {
  木: {
    metaphor: "生長、企劃與向外延伸的動能",
    recharge: "多接觸綠意與學習新技能，把想法寫成具體企劃",
    drain: "過度鑽牛角尖或長時間待在封閉僵化的環境",
  },
  火: {
    metaphor: "表達、熱情與被看見的舞台力",
    recharge: "保持規律日照、適度發表觀點，並維持溫暖正向的社交圈",
    drain: "情緒焦躁硬撐、熬夜透支或凡事求快不留緩衝",
  },
  土: {
    metaphor: "承載、信任與把事做穩的落地力",
    recharge: "建立固定生活節奏、整理財務與空間，靠長期信用累積複利",
    drain: "過度承擔別人責任、反覆猶豫或把委屈全吞進心裡",
  },
  金: {
    metaphor: "果斷、規格與去蕪存菁的執行力",
    recharge: "訂立明確邊界與淘汰清單，把流程簡化並聚焦高價值任務",
    drain: "標準過嚴導致內耗、言詞過直引發摩擦或過度緊繃",
  },
  水: {
    metaphor: "洞察、流動與隨機應變的思考力",
    recharge: "留出獨處沉澱與閱讀思考的空白，善用彈性策略找突破口",
    drain: "思緒過載胡思亂想、作息紊亂或缺乏落地收尾的節點",
  },
};

const TEN_GOD_PLAIN_SCENE: Record<string, { scene: string; advice: string }> = {
  比肩: { scene: "同儕合作、自立門戶或資源競逐", advice: "談合作先把分工與分潤寫清楚，重質不重量" },
  劫財: { scene: "人脈擴張、合夥試水溫與花費增加", advice: "防人情借貸與衝動消費，重大支出先冷靜 48 小時" },
  食神: { scene: "作品輸出、專業口碑與生活質感提升", advice: "把拿手專業做成可重複交付的作品或服務" },
  傷官: { scene: "破框創新、想換跑道與表達欲強烈", advice: "把鋒芒用在產品突破上，少在職場口舌上硬碰硬" },
  偏財: { scene: "意外商機、副業變現與跨界資源流通", advice: "見好就收、落袋為安，留足現金安全墊" },
  正財: { scene: "本業深耕、穩定現金流與務實累積", advice: "專注提升本業單價與續約率，穩步做厚存款" },
  七殺: { scene: "高壓考驗、硬仗任務與權責突然加重", advice: "挑最關鍵的一場硬仗打，並守住睡眠與底線" },
  正官: { scene: "升遷考核、制度規範與名聲建立", advice: "按部就班交付可驗證成果，贏得關鍵決策者信任" },
  偏印: { scene: "深度轉型、冷門專研與內在重整", advice: "適合進修高壁壘技能，重要決定避免孤注一擲" },
  正印: { scene: "貴人提攜、證照進修與心態回穩", advice: "多向資深前輩請益，先把內功與系統補齊再加速" },
};

function getScoreTag(score: number): string {
  if (score >= 76) return "強勢主場";
  if (score >= 64) return "穩健向好";
  if (score >= 52) return "蓄勢待發";
  return "宜守待時";
}

function pickPhrase(seed: string, variants: string[]): string {
  const idx = fnv1a32(seed) % Math.max(1, variants.length);
  return variants[idx].replace(/。。+/g, "。");
}

export function buildMasterSynthesis(params: {
  userName: string;
  targetYear: number;
  birthMonth?: number;
  birthDay?: number;
  bazi: BaziResult;
  ziwei: ZiWeiResult;
  natalChart: NatalChartResult;
  humanDesign: HumanDesignResult;
  nameology: NameologyResult;
  dailyFortune: DailyXiaoLiuRen;
  qimen: QimenSnapshot;
  fengShui?: FengShuiProfile;
  numerology?: NumerologyProfile;
  annualProfection?: HellenisticProfection;
  natalTarot?: NatalTarotSummary;
  vedicNakshatra?: VedicNakshatraInfo;
  birthRune?: BirthRuneProfile;
  crossDimensions: CrossVerificationItem[];
  overallResonanceScore: number;
}): MasterSynthesisReport {
  const {
    userName,
    targetYear,
    birthMonth = 6,
    birthDay = 15,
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
    crossDimensions,
    overallResonanceScore,
  } = params;

  const dm = bazi.dayMaster;
  const dmMeta = DAY_MASTER_ARCHETYPE[dm.gan] || {
    title: "五行和鳴・自立成局",
    image: `${dm.gan}${dm.element}成形`,
  };
  const dayPillarClassic = SIXTY_JIAZI_DB[bazi.pillars[2].ganZhi];

  const lastDaYun = bazi.daYun[bazi.daYun.length - 1];
  const currentDaYun =
    bazi.daYun.find((d) => targetYear >= d.startYear && targetYear <= d.endYear) ||
    (lastDaYun && targetYear > lastDaYun.endYear ? lastDaYun : bazi.daYun[0]);
  const kPoint =
    bazi.fortuneKLine.find((k) => k.year === targetYear) ||
    bazi.fortuneKLine[Math.floor(bazi.fortuneKLine.length / 2)];
  const nextKPoint = bazi.fortuneKLine.find((k) => k.year === targetYear + 1);

  const mingPalace = findZiWeiPalace(ziwei.palaces, "命宮");
  const careerPalace = findZiWeiPalace(ziwei.palaces, "官祿宮");
  const wealthPalace = findZiWeiPalace(ziwei.palaces, "財帛宮");
  const spousePalace = findZiWeiPalace(ziwei.palaces, "夫妻宮");

  const mingStarsText =
    mingPalace.majorStars.map((s) => s.name + (s.borrowed ? "(借)" : "")).join("・") || "空宮借星";
  const careerStarsText = careerPalace.majorStars.map((s) => s.name).join("・") || "借星彈局";
  const wealthStarsText = wealthPalace.majorStars.map((s) => s.name).join("・") || "借星蓄財";
  const spouseStarsText = spousePalace.majorStars.map((s) => s.name).join("・") || "空宮借星";

  const tensionAspects = natalChart.aspects.filter((a) => a.nature === "張力");
  const harmonicAspects = natalChart.aspects.filter((a) => a.nature === "和諧");
  const primaryTension = tensionAspects[0];
  const primaryHarmony = harmonicAspects[0];

  const pressureScore = ziwei.targetYearInfo.pressureScore;
  const kClose = kPoint?.close ?? 62;
  const annualTransit = bazi.annualTransit;
  const annualScore = annualTransit?.score ?? kClose;
  const annualGZ = annualTransit?.ganZhi || kPoint?.ganZhi || yearToGanZhi(targetYear);
  const annualGanTenGod = annualTransit?.ganTenGod || stemTenGod(dm.gan, annualGZ[0]);
  const annualZhiTenGod =
    annualTransit?.zhiTenGod || stemTenGod(dm.gan, ZHI_MAIN_STEM[annualGZ[1]] || dm.gan);
  const ganTgProfile = TEN_GOD_ANNUAL_DB[annualGanTenGod] || TEN_GOD_ANNUAL_DB["正印"];
  const zhiTgProfile = TEN_GOD_ANNUAL_DB[annualZhiTenGod] || TEN_GOD_ANNUAL_DB["正印"];
  const highPressure = pressureScore >= 65;

  // BaziQA v2.3.0 Combined Thick-Chart signals (BaZi 3-tier severity + +rel. annual collision + ZiWei 3-layer SiHua overlay)
  const branchReport = analyzeBaziBranchInteractions(bazi.pillars.map((p) => p.zhi));
  const annualCollision = computeTransitNatalCollisions({
    natalPillars: bazi.pillars.map((p) => ({ label: p.label, ganZhi: p.ganZhi })),
    dayMasterGan: dm.gan,
    transitGanZhi: annualGZ,
    transitLabel: `${targetYear}流年`,
    daYunGanZhi: currentDaYun?.ganZhi,
  });
  const zwFlying = analyzeZiWeiFlyingStarMaster(ziwei);
  const dampingProfile = computeDayMasterDampingProfile({
    bazi,
    ziwei,
    natalChart,
    humanDesign,
  });
  const spouseOverlay = zwFlying.layeredOverlays.find((o) => o.palaceName === "夫妻宮");
  const spouseSelfJi = zwFlying.outwardSelfHua.some((x) => x.palaceName === "夫妻宮" && x.mutagen === "忌");
  const daySlot = annualCollision.slots.find((sl) => sl.pillarLabel === "日柱");
  const dayHasTension = Boolean(daySlot && daySlot.relations.some((r) => /沖|刑|害|破|伏吟/.test(r)));
  const dayHasHarmony = Boolean(daySlot && daySlot.relations.some((r) => /合/.test(r)));
  const topOverlay =
    zwFlying.layeredOverlays.find((o) => o.severity === "高壓疊忌") ||
    zwFlying.layeredOverlays.find((o) => o.severity === "雙祿共振") ||
    zwFlying.layeredOverlays[0];

  // --- 1. Six-Dimension Radar Scores (0-100) — Strictly Aligned to Cross-Verification weightedScore! ---
  const talentCross = crossDimensions.find((d) => d.dimension === "天賦決策");
  const careerCross = crossDimensions.find((d) => d.dimension === "事業官祿");
  const wealthCross = crossDimensions.find((d) => d.dimension === "財運累積");
  const relCross = crossDimensions.find((d) => d.dimension === "感情人際");
  const healthCross = crossDimensions.find((d) => d.dimension === "壓力健康");
  const timingCross = crossDimensions.find((d) => d.dimension === "流年轉折");

  const foundationScore = clamp(
    talentCross?.weightedScore ??
      (64 +
        (dm.strengthScore >= 35 && dm.strengthScore <= 72 ? 14 : 6) +
        (ziwei.patternBadges.length >= 2 ? 8 : 4))
  );
  const rawCareerScore = clamp(careerCross?.weightedScore ?? 70);
  const careerScore = dampingProfile.isDamped
    ? clamp(Math.round(rawCareerScore * (0.55 + 0.45 * dampingProfile.dampingFactor)))
    : rawCareerScore;
  const wealthScore = clamp(wealthCross?.weightedScore ?? 68);
  const relationshipScore = clamp(relCross?.weightedScore ?? 68);
  const resilienceScore = clamp(
    healthCross?.weightedScore ?? Math.round(94 - pressureScore * 0.42)
  );
  const timingScore = clamp(
    timingCross?.weightedScore ??
      Math.round(
        annualScore * 0.7 +
          (currentDaYun?.favorability === "喜用" ? 24 : currentDaYun?.favorability === "忌神" ? 10 : 18)
      )
  );

  const xiPrimaryEl = dm.xiYong[0] || dm.element;
  const xiCharge = ELEMENT_PLAIN_CHARGE[xiPrimaryEl];
  const annualPlainScene = TEN_GOD_PLAIN_SCENE[annualGanTenGod] || TEN_GOD_PLAIN_SCENE["正印"];
  const synthSeed = `${bazi.pillars.map((p) => p.ganZhi).join("")}-${dm.gan}-${natalChart.sunSign}-${targetYear}-${annualGZ}`;

  const radarAxes: RadarAxisItem[] = [
    {
      key: "foundation",
      label: "先天格局",
      shortLabel: "格局",
      score: foundationScore,
      tag: getScoreTag(foundationScore),
      reason: `八字【${dm.patternName}】配紫微【${ziwei.patternBadges[0]}】${vedicNakshatra ? `與印度月宿【${vedicNakshatra.nameZh}】` : ""}，先天骨架清晰、辨識度高。`,
      plainReason: pickPhrase(`${synthSeed}-ax-fnd`, [
        `以 ${dm.gan}${dm.element}（${dm.patternName}）為核心，你的底牌屬於「${dayMasterDriveCopy(dm.strengthScore).strongDrive}」型，只要站上能發揮「${xiCharge.metaphor}」的位置，專業辨識度就會自然浮現。`,
        `命宮【${mingStarsText}】配 ${dm.gan}${dm.element}日主，決定了你最適合靠「${xiCharge.metaphor}」建立長期護城河；順著天賦位置走，表現遠比硬補短板省力。`,
        `你的先天結構結合【${dm.patternName}】與人類圖【${humanDesign.type}】，核心優勢在於${dayMasterDriveCopy(dm.strengthScore).coreAdvantage}，辨識度極高。`,
      ]),
    },
    {
      key: "career",
      label: "事業突破",
      shortLabel: "事業",
      score: careerScore,
      tag: getScoreTag(careerScore),
      reason: `官祿宮坐【${careerStarsText}】，呼應星盤天頂【${natalChart.midheavenSign}】、人類圖【${humanDesign.type}】與今年流年【${annualGanTenGod}】推力。`,
      plainReason: dampingProfile.isDamped
        ? pickPhrase(`${synthSeed}-ax-car-d`, [
            `今年 ${annualGZ} 職場重心圍繞在「${annualPlainScene.scene}」，因底盤正處承壓校準期，搭配天頂【${natalChart.midheavenSign}】聚焦核心主業與交付品質，先穩住現金流再談擴張最划算。`,
            `官祿宮【${careerStarsText}】今年遇「${annualGanTenGod}」考驗，建議把資源收束在最有把握的主力專案上，不盲目多線開戰。`,
            `對 ${dm.gan}${dm.element}日主而言，今年事業重質不重量，守住專業口碑與穩定現金流就是最好的進攻。`,
          ])
        : pickPhrase(`${synthSeed}-ax-car-g`, [
            `今年 ${annualGZ} 事業舞台聚焦於「${annualPlainScene.scene}」，順著「${humanDesign.strategy}」與天頂【${natalChart.midheavenSign}】的步調推進，${annualPlainScene.advice}，最容易拿到實質突破。`,
            `官祿宮【${careerStarsText}】呼應流年「${annualGanTenGod}」，只要緊扣「${annualPlainScene.advice}」，今年特別容易交出被看見的代表作。`,
            `今年職場動能落在「${annualPlainScene.scene}」，對 ${dm.gan}${dm.element}盤來說是主動擴大專業影響力的好窗口。`,
          ]),
    },
    {
      key: "wealth",
      label: "財富蓄能",
      shortLabel: "財富",
      score: wealthScore,
      tag: getScoreTag(wealthScore),
      reason: `財帛宮【${wealthStarsText}】配喜用【${dm.xiYong.join("、")}】與姓名總格【${nameology.fiveGrids.zongGe.num}畫】，重結構化累積與現金流節奏。`,
      plainReason: pickPhrase(`${synthSeed}-ax-wea`, [
        `財帛宮【${wealthStarsText}】搭喜用【${xiPrimaryEl}】，你的賺錢體質偏向靠結構與專業口碑累積；今年最怕臨時跟風或人情支出，大筆資金留在核心賽道最穩。`,
        `對 ${dm.gan}${dm.element}日主而言，${targetYear} 年走「${annualZhiTenGod}」地支節奏，把盈餘定期落袋、避開看不懂的高報酬誘因，財務安全感會明顯墊高。`,
        `今年財富關鍵在「先守底倉、再看放大」——配合姓名總格 ${nameology.fiveGrids.zongGe.num} 畫與喜用【${xiPrimaryEl}】步調，穩步提高本業單價比短線博弈更賺。`,
      ]),
    },
    {
      key: "relationship",
      label: "人際情感",
      shortLabel: "人際",
      score: relationshipScore,
      tag: getScoreTag(relationshipScore),
      reason: `夫妻宮【${spouseStarsText}】配月亮【${natalChart.moonSign}】與日支【${bazi.pillars[2].zhi}】，${
        dayHasTension || spouseSelfJi || spouseOverlay?.severity === "高壓疊忌"
          ? "今年日支或夫妻宮見沖忌張力，宜以具體生活節奏與清晰分工取代反覆試探。"
          : dayHasHarmony || spouseOverlay?.severity === "雙祿共振"
          ? "今年日支與夫妻宮得合祿共振，親密互動與核心合夥推進特別順暢。"
          : "原局與流年關係結構平穩，重視日常默契、長線信任與共同節奏。"
      }`,
      plainReason:
        dayHasTension || spouseSelfJi || spouseOverlay?.severity === "高壓疊忌"
          ? pickPhrase(`${synthSeed}-ax-rel-h`, [
              `日支 ${bazi.pillars[2].zhi} 與夫妻宮【${spouseStarsText}】今年張力偏高，親密關係與核心合作容易因步調或期待落差起摩擦，直接把需求與底線講開最省力。`,
              `配合月亮【${natalChart.moonSign}】的情緒敏感度，今年處理伴侶或夥伴分歧宜「先降溫、再對齊具體分工」，忌悶在心裡反覆猜測。`,
              `今年人際與感情進入真實校準期，把金錢與生活邊界攤開商量，反而能篩出真正能長久同行的對象。`,
            ])
          : dayHasHarmony || spouseOverlay?.severity === "雙祿共振"
          ? pickPhrase(`${synthSeed}-ax-rel-g`, [
              `日支 ${bazi.pillars[2].zhi} 與夫妻宮【${spouseStarsText}】今年互動順暢，容易遇到頻率合拍的夥伴或讓既有關係升溫，適合主動安排深度相處。`,
              `今年人際磁場對月亮【${natalChart.moonSign}】相當友善，無論推進感情承諾或談長期合作都較容易達成雙贏。`,
              `流年 ${annualGZ} 替你的親密與社交軸線帶來柔和助力，主動釋出善意與共同計畫特別容易獲得正面回應。`,
            ])
          : pickPhrase(`${synthSeed}-ax-rel-n`, [
              `夫妻宮【${spouseStarsText}】搭月亮【${natalChart.moonSign}】，今年感情與人際走穩健路線，沒有劇烈戲劇化波動，把日常承諾做穩就能維持長久默契。`,
              `日支 ${bazi.pillars[2].zhi} 今年少有外部硬沖，感情與合作偏向細水長流的日常經營，保留彼此呼吸空間最加分。`,
              `今年關係軸線節奏平和，定期安排高品質對話與陪伴，就能讓核心人脈與感情穩定增值。`,
            ]),
    },
    {
      key: "resilience",
      label: "抗壓韌性",
      shortLabel: "抗壓",
      score: resilienceScore,
      tag: getScoreTag(resilienceScore),
      reason: `原局沖刑【${branchReport.severitySummary.headline}】，${targetYear} 紫微流年壓力 ${pressureScore}/100、太歲【${bazi.daoistProfile?.taiSui.status || "平順安泰"}】，搭配【${humanDesign.authority.split("（")[0]}】可穩住節拍。`,
      plainReason:
        resilienceScore >= 76
          ? pickPhrase(`${synthSeed}-ax-res-s`, [
              `今年抗壓軸線落在強勢主場（${resilienceScore} 分），續航底盤夠厚；把「${xiCharge.recharge}」維持成日常節奏，就能把優勢用在真正關鍵的戰場。`,
              `抗壓分數 ${resilienceScore} 分代表今年身心恢復力偏強，適合把高負荷任務排進可預期的節奏，同時守住睡眠底線。`,
              `今年韌性主場清晰（${resilienceScore} 分），順著【${humanDesign.authority.split("（")[0]}】步調推進，不必把高分盤誤讀成負荷偏高。`,
            ])
          : pressureScore >= 65
          ? pickPhrase(`${synthSeed}-ax-res-h`, [
              `今年紫微流年壓力達 ${pressureScore}/100，待辦與情緒負荷偏高，別要求事事完美，把睡眠、運動與「${xiCharge.recharge}」設成每日不可妥協的底線。`,
              `面對壓力值 ${pressureScore}/100 與【${humanDesign.authority.split("（")[0]}】節奏，主動刪減三成無效社交、提早休息，就能穩穩扛過高壓期。`,
              `今年身心對熬夜與硬撐的耐受度下降，靠「${xiCharge.recharge}」定期釋壓，才能維持 ${dm.gan}${dm.element}盤的續航力。`,
            ])
          : pickPhrase(`${synthSeed}-ax-res-n`, [
              `今年整體身心張力在可控範圍內（壓力值 ${pressureScore}/100），只要避開「${xiCharge.drain}」，生活與工作節奏會比想像中從容許多。`,
              `在壓力值 ${pressureScore}/100 的穩健區間裡，順著【${humanDesign.authority.split("（")[0]}】步調安排作息，體力與專注度都能保持在線。`,
              `今年抗壓底盤相對平穩，持續透過「${xiCharge.recharge}」幫自己微充電，能替後續衝刺預存滿滿能量。`,
            ]),
    },
    {
      key: "timing",
      label: "天時順勢",
      shortLabel: "天時",
      score: timingScore,
      tag: getScoreTag(timingScore),
      reason: `現行【${currentDaYun?.ganZhi || "本命"}】大運交會 ${targetYear}【${annualGZ}・${annualGanTenGod}】（${
        annualCollision.severityLevel >= 2 ? `觸發${annualCollision.primaryTrigger}` : `流年 ${annualScore}分`
      }${topOverlay ? `；紫微${topOverlay.palaceName}${topOverlay.severity}` : ""}）。`,
      plainReason:
        annualCollision.severityLevel >= 2
          ? pickPhrase(`${synthSeed}-ax-tim-h`, [
              `大運【${currentDaYun?.ganZhi || "本命"}】交會 ${targetYear}【${annualGZ}】（${getTransitTensionProfile(annualCollision.severityLevel).badgeLabel}），是容易出現具體事件與轉折的啟動年，主動調整職務、作息或合作條件最有利。`,
              `今年流年【${annualGanTenGod}】直接觸動原局關鍵柱位，與其被動等變化上門，不如趁早預留緩衝、自己掌握換軌節奏。`,
              `${targetYear} 年天時動能鮮明（${getTransitTensionProfile(annualCollision.severityLevel).plainTitle}），變動背後藏著升級窗口，提前做好備案就能化阻力為推力。`,
            ])
          : pickPhrase(`${synthSeed}-ax-tim-n`, [
              `大運【${currentDaYun?.ganZhi || "本命"}】配 ${targetYear}【${annualGZ}】屬於少有突發硬沖的累積年，最適合按部就班把重要計畫推進落地。`,
              `今年流年【${annualGanTenGod}】節奏平順好掌握，外界雜訊低，正是替自己累積作品、存款與關鍵信任的黃金安靜期。`,
              `${targetYear} 年沒有劇烈歲運硬沖，主動權完全在你手上，穩穩執行每季里程碑就能見效。`,
            ]),
    },
  ];

  // Overall Chart Index (variance-preserving composite around neutral 60 so genuine highs/lows stand out honestly)
  const rawOverall =
    foundationScore * 0.2 +
    careerScore * 0.2 +
    wealthScore * 0.18 +
    relationshipScore * 0.12 +
    resilienceScore * 0.12 +
    timingScore * 0.18;
  const overallScore = clamp(Math.round(60 + (rawOverall - 60) * 1.35), 28, 94);

  const overallGrade: MasterSynthesisReport["overallGrade"] =
    overallScore >= 76
      ? "上上承運之局"
      : overallScore >= 64
      ? "中上蓄勢之局"
      : overallScore >= 54
      ? "動靜相參之局"
      : "潛龍築底之局";

  // Zero-Conflict Phase Tag derived from unified annual score + favorability + pressure (fixes kBull bounce contradiction!)
  const annualComposite = Math.round(annualScore * 0.6 + kClose * 0.4);
  const isJiYear = annualTransit?.favorability === "忌神考驗";
  const currentPhaseTag: MasterSynthesisReport["currentPhaseTag"] =
    !isJiYear && annualComposite >= 71 && !highPressure
      ? "順風擴張期"
      : !isJiYear && annualComposite >= 62 && highPressure
      ? "結構突破期"
      : !isJiYear && annualComposite >= 56 && !highPressure
      ? "穩健築底期"
      : annualComposite >= 60 && !highPressure
      ? "穩健築底期"
      : "防禦蓄能期";

  const currentDaYunBrief = currentDaYun
    ? `現行虛歲 ${currentDaYun.startAge}–${currentDaYun.endAge} 歲【${currentDaYun.ganZhi}】大運（${currentDaYun.ganTenGod}・${currentDaYun.element}行${currentDaYun.favorability}，西元 ${currentDaYun.startYear}–${currentDaYun.endYear}）`
    : "現行本命盤大運過渡區間";

  // Build Rich 10-System Target-Year Annual Panorama (Zero boilerplate across years!)
  const monthlyRhythm = annualTransit?.monthlyRhythm || [];
  const sortedMonths = [...monthlyRhythm].sort((a, b) => b.score - a.score);
  const peakMonths = sortedMonths.slice(0, 3).map((m) => ({
    monthName: m.monthName,
    ganZhi: m.ganZhi,
    ganTenGod: m.ganTenGod,
    score: m.score,
    tip: m.tip,
  }));
  const cautionMonths = [...monthlyRhythm]
    .sort((a, b) => a.score - b.score)
    .slice(0, 2)
    .map((m) => ({
      monthName: m.monthName,
      ganZhi: m.ganZhi,
      ganTenGod: m.ganTenGod,
      score: m.score,
      tip: m.tip,
    }));

  const taiSui = bazi.daoistProfile?.taiSui;
  const taiSuiStatus = taiSui?.status || "平順安泰";
  const taiSuiGeneral = taiSui?.zhiNianGeneral || "值年太歲星君";
  const taiSuiTypes = taiSui?.fanTaiSuiTypes || [];
  const natalTriggers = annualTransit?.natalInteractions || [];
  const primaryTrigger = pickPrimaryTrigger(natalTriggers);
  const primaryTriggerIsBenign = isBenignCombineTrigger(primaryTrigger);
  const annualCenterStar = getAnnualCenterStarTheme(targetYear);

  const annualThemeTitle = `${targetYear} ${annualGZ}年 · 【${annualGanTenGod}×${annualZhiTenGod}】${ganTgProfile.yearTag}`;

  const tenSystemAnnualClauses: string[] = [
    `八字流年【${annualGZ}】天干透${annualGanTenGod}、地支坐${annualZhiTenGod}（${annualTransit?.favorability || "半喜半忌"} ${annualScore}分）`,
    taiSuiTypes.length > 0
      ? `道教太歲偵測【${taiSuiTypes.join("・")}】（值年${taiSuiGeneral}）`
      : `值年【${taiSuiGeneral}】太歲平順無沖`,
    `紫微流年命宮行至【${ziwei.targetYearInfo.yearlyPalace}】（壓力 ${pressureScore}/100${ziwei.targetYearInfo.yearlyMutagens.length ? `・${ziwei.targetYearInfo.yearlyMutagens.slice(0, 2).join("／")}` : ""}${topOverlay ? `・三代疊宮【${topOverlay.palaceName}${topOverlay.severity}】` : ""}）`,
    ...(annualCollision.severityLevel >= 2
      ? [`八字流年感應鎖定【${annualCollision.primaryTrigger}】（${getTransitTensionProfile(annualCollision.severityLevel).plainTitle}）`]
      : []),
  ];
  if (annualProfection) {
    tenSystemAnnualClauses.push(
      `希臘歲運啟動第 ${annualProfection.activatedHouse} 宮（年度主星：${annualProfection.timeLord}）`
    );
  }
  if (numerology) {
    tenSystemAnnualClauses.push(
      `生命靈數步入【${numerology.personalYearNumber} 號流年・${numerology.personalYearTheme}】`
    );
  }
  if (natalTarot) {
    tenSystemAnnualClauses.push(
      `塔羅年度牌為【${natalTarot.yearCard.roman}. ${natalTarot.yearCard.name}】`
    );
  }

  const annualActionDirective =
    annualTransit?.favorability === "喜用順風"
      ? ganTgProfile.favorablePlay
      : annualTransit?.favorability === "忌神考驗"
      ? ganTgProfile.cautionPlay
      : ganTgProfile.neutralPlay;

  const annualVerdict = `${tenSystemAnnualClauses.join("；")}。${
    primaryTrigger ? `原局觸發關鍵互動：${primaryTrigger}。` : ""
  }年度實戰定調：${annualActionDirective}`;

  const annualPanorama: MasterAnnualPanorama = {
    year: targetYear,
    ganZhi: annualGZ,
    naYin: annualTransit?.naYin || SIXTY_JIAZI_DB[annualGZ]?.naYin || "流年納音",
    ganTenGod: annualGanTenGod,
    zhiTenGod: annualZhiTenGod,
    annualScore,
    annualThemeTitle,
    annualVerdict,
    taiSuiStatus,
    taiSuiGeneral,
    taiSuiTypes,
    ziweiYearlyPalace: ziwei.targetYearInfo.yearlyPalace,
    ziweiPressureScore: pressureScore,
    ziweiYearlyMutagens: ziwei.targetYearInfo.yearlyMutagens,
    profectionHouse: annualProfection?.activatedHouse,
    profectionTimeLord: annualProfection?.timeLord,
    profectionTheme: annualProfection?.theme,
    personalYearNumber: numerology?.personalYearNumber,
    personalYearTheme: numerology?.personalYearTheme,
    tarotYearCard: natalTarot
      ? `${natalTarot.yearCard.roman}. ${natalTarot.yearCard.name}（${natalTarot.yearCard.element}）`
      : undefined,
    flyingStarCenter: annualCenterStar.theme,
    topProsperityDir: fengShui?.annualHighlights.topProsperityDir,
    topWealthDir: fengShui?.annualHighlights.topWealthDir,
    avoidFiveYellowDir: fengShui?.annualHighlights.avoidFiveYellowDir,
    natalTriggers,
    peakMonths,
    cautionMonths,
  };

  const currentPhaseSummary = composeOverviewPhaseSummary({
    seed: synthSeed,
    targetYear,
    annualGZ,
    yearTag: ganTgProfile.yearTag,
    phaseTag: currentPhaseTag,
    annualGanTenGod,
    annualScore,
    yearlyPalace: ziwei.targetYearInfo.yearlyPalace,
    pressureScore,
    taiSuiFirst: taiSuiTypes[0],
    careerFocus: ganTgProfile.careerFocus,
    favorablePlay: ganTgProfile.favorablePlay,
    neutralPlay: ganTgProfile.neutralPlay,
    cautionPlay: ganTgProfile.cautionPlay,
    collisionLevel: annualCollision.severityLevel,
  });

  // Classical Poetic Couplet (7-char x 2, dynamically rooted in actual pillars, stars & targetYear TenGod)
  const topMainStar = mingPalace.majorStars[0]?.name || "紫微";
  const topMainStarClassic = ZIWEI_STARS_DB[topMainStar];
  const xiMain = dm.xiYong[0] || "木";
  const hdShortAuth = humanDesign.authority.split("（")[0].slice(0, 2);
  const [coupletLine1, coupletLine2] = composeOverviewCouplet({
    seed: synthSeed,
    dmImage: dmMeta.image,
    patternShort: dm.patternName.slice(0, 2),
    topMainStar,
    annualGZ,
    annualGanTenGod,
    hdShortAuth,
    xiMain,
    phaseTag: currentPhaseTag,
  });

  // --- 2. Four Master Editorial Commentary Chapters (Rich, Balanced, Candid Pros & Cons + Clear Conclusions!) ---
  const dmEd = getDayMasterEditorial(dm.gan);
  const dmVern = getDayMasterVernacular(dm.gan);
  const patEd = getPatternEditorial(dm.patternName);
  const moonEd = getZodiacEditorial(natalChart.moonSign);
  const dmStrong = dayMasterStrengthTier(dm.strengthScore) !== "身弱";
  const divergentCount = crossDimensions.filter((d) => d.signalType === "矛盾信號").length;
  const zwSixOverview = buildZiWeiSixDomainsV2(ziwei);
  const zwWealthOv = zwSixOverview.find((d) => d.id === "wealth");
  const zwLoveOv = zwSixOverview.find((d) => d.id === "love");
  const zwCareerOv = zwSixOverview.find((d) => d.id === "career");
  const weakestCrossDim = [...crossDimensions].sort((a, b) => (a.weightedScore ?? 65) - (b.weightedScore ?? 65))[0];
  const strongestCrossDim = [...crossDimensions].sort((a, b) => (b.weightedScore ?? 65) - (a.weightedScore ?? 65))[0];

  const dampingClause = dampingProfile.isDamped
    ? ` 另經主從阻尼校準（${dampingProfile.calibratedTemperamentTag}）：${dampingProfile.pressureFlags.slice(0, 2).join("、")}，切忌因局部強勢星象而盲目放大風險或強行創業。`
    : "";
  const honestVerdict = composeHonestVerdict({
    seed: synthSeed,
    targetYear,
    overallScore,
    highPressure,
    isJiYear,
    dmLabel: `${dm.gan}${dm.element}`,
    dmArchetype: dmEd.archetype,
    patternName: dm.patternName,
    ziweiBadge: ziwei.patternBadges[0],
    patUpside: patEd.upside,
    patDownside: patEd.downside,
    patVerdictClean: patEd.verdict.replace(/^直斷：/, ""),
    dmShadow: dmEd.shadow,
    peakMonthsStr: peakMonths.slice(0, 2).map((m) => `${m.monthName}${m.ganZhi}`).join("、") || "喜用旺月",
    hdType: humanDesign.type,
    jiShenStr: dm.jiShen.join("、"),
    pressureScore,
    taiSuiFirst: taiSuiTypes[0],
    divergentCount,
    dampingClause,
    phaseTag: currentPhaseTag,
  });

  const chapter1Opening = pickByFingerprint(synthSeed, "ov-ch1", OVERVIEW_CHAPTER1_OPENINGS);
  const chapter2Opening = pickByFingerprint(synthSeed, "ov-ch2", OVERVIEW_CHAPTER2_OPENINGS)
    .replaceAll("{gz}", annualGZ)
    .replaceAll("{nayin}", annualPanorama.naYin);
  const seasonWindow = taipeiSeasonWindowLabel(targetYear);

  const chapters: MasterCommentaryChapter[] = [
    {
      numeral: "壹",
      title: "本命底盤與天賦結構",
      subtitle: "你是什麼樣的人・優勢明牌與性格硬傷直斷",
      headline: `${dm.gan}${dm.element}【${dmEd.archetype}】× ${dm.patternName}：${
        dayMasterStrengthTier(dm.strengthScore) === "身強"
          ? "底氣厚實敢開疆，但要防剛猛過頭"
          : dayMasterStrengthTier(dm.strengthScore) === "中和"
          ? "能扛也能借力，節奏宜可進可守"
          : "細膩靈活善借力，最怕硬扛透支"
      }`,
      body: `${chapter1Opening}${userName}以【${bazi.pillars[2].ganZhi}】為日柱（${
        dayPillarClassic
          ? `《三命通會》評「${dayPillarClassic.archetype}」：${dayPillarClassic.classicalNote}`
          : `${dm.gan}${dm.element}日主`
      }），生於${bazi.pillars[1].zhi}月（${dm.deLing ? "得令當旺" : "月令未直接生扶"}，根氣 ${dm.strengthScore}/100，屬「${dm.strengthLabel}・${dm.patternName}」）。${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-gift", fact: `${userName}・${dm.gan}${dm.element}・${dm.patternName}`, core: dmEd.gift })} 紫微命宮坐【${mingStarsText}】${
        topMainStarClassic ? `（${topMainStar}：${topMainStarClassic.huaQi}）` : ""
      }配西洋「太陽${natalChart.sunSign} × 月亮${natalChart.moonSign} × 上升${natalChart.ascendantSign}」${
        vedicNakshatra ? `與印度月宿【${vedicNakshatra.nameZh}】` : ""
      }，外顯辨識度極高。但誠實點出反面代價：${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-shadow", fact: `${dm.gan}${dm.element}・月亮${natalChart.moonSign}`, core: dmEd.shadow })} 且月亮落【${natalChart.moonSign}】，${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-moon", fact: `${userName}・月亮${natalChart.moonSign}`, core: moonEd.moonTruth })} 人類圖【${humanDesign.type} ${humanDesign.profile}（${humanDesign.channels.length} 條通道）】也佐證了這點——你的實力底盤相當紮實，真正會拉低產出的往往是把高配能量耗在違背原廠節奏的人事拉扯上。`,
      brightSide: `${patEd.upside} 搭配紫微【${ziwei.patternBadges[0]}】與天頂【${natalChart.midheavenSign}】，中長期極具不可替代性。`,
      hardTruth: `${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-hard", fact: `${userName}・${dm.gan}${dm.element}`, core: dmEd.shadow })} 若沒有意識到這點，實力再強也容易卡在「人際摩擦或情緒內耗」。`,
      keyTakeaway: `總斷結論：${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-bottom", fact: `${userName}・${dm.patternName}`, core: dmEd.bottomLine })} 用【${dm.patternName}】立專業壁壘，用人類圖「${humanDesign.strategy}」過濾雜音。`,
      sources: ["八字九典", "紫微十二宮", "西洋星盤", "人類圖64閘門", "月宿與盧恩"],
    },
    {
      numeral: "貳",
      title: `${targetYear} 大運交會與攻防資源配比`,
      subtitle: `${annualGZ}年【${annualGanTenGod}×${annualZhiTenGod}】・今年該衝還是該守`,
      headline: `${currentPhaseTag}｜大運【${currentDaYun?.ganZhi || "本命"}】交會 ${targetYear}【${annualGZ}】（流年 ${annualScore}分・壓力 ${pressureScore}/100）`,
      body: `你正行「${currentDaYunBrief}」。${chapter2Opening}${
        currentDaYun?.favorability === "喜用" && !isJiYear
          ? pickByFingerprint(synthSeed, "ch2-posture-good", [
              `${userName}這一年屬於少見的『歲運雙喜』順風段，推力夠、貴人響應快；順風年最怕攤子鋪太散，建議 70% 重壓核心主線、30% 強制鎖進安全底倉。`,
              `像順風騎車遇上下坡，${dm.gan}${dm.element}在 ${annualGZ} 踩兩下就能滑很遠——把七成火力壓在最值錢的主軸，三成順手存進【${dm.xiYong[0]}】行長期底倉。`,
              `${annualGZ} 給了${userName}一陣好風向，原本推不太動的事今年會鬆許多；記得見好就收一半成果進存摺，別把好運全拿去開新坑。`,
              `這段歲運配合度高，對${dm.gan}${dm.element}而言就像好天氣辦市集——人流跟機會都到位，挑最拿手的招牌菜穩穩端出來就好。`,
              `難得大運流年站在${userName}這邊，今年適合大方亮出作品與談條件；賺進來的資源先留三成活期緩衝，跑得快也睡得安穩。`,
              `放眼這幾年，${annualGZ} 對${dm.gan}${dm.element}算是很好發揮的一格——集中資源做一件能寫進履歷的代表作，比同時追五個熱鬧划算得多。`,
            ])
          : isJiYear
          ? pickByFingerprint(synthSeed, "ch2-posture-ji", [
              `坦白講，${annualGZ} 對${userName}偏向忌神考驗，勝負關鍵在保住底盤；建議 60% 守穩現金流與核心交付、40% 修煉硬技能與重整架構，絕不賭身家。`,
              `像下雨天出門辦事，${dm.gan}${dm.element}在 ${annualGZ} 把傘跟防滑鞋備齊最實在——守住穩定收入與睡眠，把【${dm.xiYong[0]}】相關基本功養厚就是高分。`,
              `${annualGZ} 這段路石頭多一點，${userName}不必急著跟人搶超車；先降低槓桿與人情墊款，把這一年當成悄悄存底氣與修工具的整理期。`,
              `今年${dm.gan}${dm.element}就像開進市區塞車，硬按喇叭只會耗油——留足現金墊、穩穩顧好手邊客戶與家人，等下一條綠燈路開就能輕鬆超前。`,
              `不粉飾的說法：${annualGZ} 容錯空間比平常小，${userName}把七成精力放在「不犯致命錯、不簽模糊約」，剩下三成拿去磨亮一項帶著走的本事。`,
              `把 ${annualGZ} 當成替自己做年度健檢的一年：${dm.gan}${dm.element}少開新戰線、少接耗電單，把體力跟存款顧乾淨，明年回暖時反彈特別快。`,
            ])
          : pickByFingerprint(synthSeed, "ch2-posture-mix", [
              `${annualGZ} 對${userName}是典型的『結構拉鋸年』——有利好出口也有明顯阻力，最聰明是單點突破，絕不同時開三條副業或跨行戰線。`,
              `這像半晴半陰的午後，${dm.gan}${dm.element}在 ${annualGZ} 既有機會又有小陣雨；挑一件最把握的主線深耕，順便隨身帶把摺疊傘（備案與現金）。`,
              `${userName}今年在 ${annualGZ} 會同時感受到「想往前衝」跟「現實要排隊」兩股力氣——照【${dm.xiYong[0]}】節奏穩穩推進一件事，比急著全都要輕鬆得多。`,
              `${annualGZ} 不算一路綠燈也不算逆風到底，對${dm.gan}${dm.element}而言最吃配速：順風月多敲門、卡頓月先整理流程跟帳本，一整年照樣漂亮收官。`,
              `就像開長途山路有上坡也有平緩段，${userName}今年穩握方向盤、把精力集中押在一個能長久累積的目標上，年底回頭看收穫會比預期踏實。`,
              `這一年對${dm.gan}${dm.element}像中場調整球風：好機會挑真的對味的接，沒把握的熱鬧笑著路過，省下來的力氣全數灌進主力作品裡。`,
            ])
      } 具體節奏上，全年最值得重兵押注的窗口在【${
        peakMonths.map((m) => `${m.monthName}${m.ganZhi}(${m.score}分)`).join("、") || "喜用旺月"
      }】；反之在【${
        cautionMonths.map((m) => `${m.monthName}${m.ganZhi}(${m.score}分)`).join("、") || "忌神守月"
      }】必須提前降槓桿、凍結非必要開支。${
        primaryTrigger
          ? primaryTriggerIsBenign
            ? ` ${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch2-trigger-ok", fact: `${userName}・${annualGZ}`, core: `原局今年觸發「${primaryTrigger}」，屬於合作與資源匯聚的助力，宜主動結盟，合象比較接近可運用的窗口` })}`
            : ` ${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch2-trigger-care", fact: `${userName}・${annualGZ}`, core: `特別點名原局今年觸發「${primaryTrigger}」，該領域的變動需要提前規劃，主動安排會比被動接招更省力` })}`
          : ""
      }${
        nextKPoint
          ? ` 銜接明年 ${nextKPoint.year}（${nextKPoint.ganZhi}・K線 ${nextKPoint.close}），${joinHighlightWithWindow(nextKPoint.highlight, seasonWindow, synthSeed)}`
          : ""
      }`,
      brightSide: `流年天干【${annualGanTenGod}】推動「${ganTgProfile.careerFocus}」，且旺月（${peakMonths[0]?.monthName || "喜用月"}）轉化率明顯高於平日。`,
      hardTruth: `${isJiYear ? "流年忌神干擾實質存在，容易付出多、短期回報慢；" : ""}${highPressure ? `紫微流年壓力達 ${pressureScore}/100，心理負荷與突發瑣事偏重，` : ""}守月（${cautionMonths[0]?.monthName || "忌神月"}）若硬衝極易白忙一場。`,
      keyTakeaway: buildAnnualTakeawayVernacular({
        targetYear,
        isXiYear: !isJiYear && (annualTransit?.favorability === "喜用順風" || annualComposite >= 68),
        isJiYear,
        highPressure,
        topMonthName: peakMonths[0]?.monthName || "喜用旺月",
        cautionMonthName: cautionMonths[0]?.monthName || "忌神守月",
      }),
      sources: ["十年大運交會", "五虎遁月十二流月", "道教太歲檔案", "紫微流年壓力"],
    },
    {
      numeral: "參",
      title: "核心盲點與風險防線",
      subtitle: "不說客套話・最容易讓你翻船的三個真實破口",
      headline: `直指暗傷：忌神【${dm.jiShen.join("、")}】＋【${dm.patternName}】代價 ＋「${humanDesign.notSelf}」失控陷阱`,
      body: `${composeDayMasterSectionLead({ fingerprint: synthSeed, section: "盲點章", stemLabel: `${dm.gan}${dm.element}`, lead: pickByFingerprint(synthSeed, "ch3-blindspot-lead", [dmVern.blindSpotLead, ...(dmVern.blindSpotLeads || [])]) })} 第一層硬傷在八字與流年：${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch3-downside", fact: `${dm.patternName}・${annualGZ}`, core: patEd.downside })} 加上今年【${annualGZ}】走【${annualGanTenGod}】，${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch3-caution", fact: `${dm.gan}${dm.element}・${annualGanTenGod}`, core: ganTgProfile.cautionPlay })} 第二層在紫微與太歲：${
        ziwei.huaJiAlerts[0]?.description || "流年四化交會處最怕執念過重，在已經沒有邊際回報的人事上繼續投入沉沒成本"
      }${pickByFingerprint(synthSeed, "taisui-status", [
        `（${dm.gan}${dm.element}・太歲狀態：${taiSuiStatus}）。`,
        `今年太歲讀作「${taiSuiStatus}」，對照${dm.gan}${dm.element}日主即可。`,
        `太歲這一層目前標為「${taiSuiStatus}」，${userName}先記這個標籤。`,
        `給${userName}（${dm.patternName}）的太歲路標寫著「${taiSuiStatus}」，配著${annualGZ}看就清楚。`,
        `${userName}今年太歲落在「${taiSuiStatus}」。`,
        `${dm.gan}${dm.element}遇上${annualGZ}年，太歲讀法是「${taiSuiStatus}」。`,
        `對${userName}來說，${annualGZ}這段路況屬於「${taiSuiStatus}」，照著配速開就穩。`,
        `放在${dm.gan}${dm.element}的視角看，${annualGZ}太歲像「${taiSuiStatus}」的路標，提醒先看清地面再踩油門。`,
        `今年${annualGZ}的氣壓記成「${taiSuiStatus}」，${userName}出門前記得核對自己手上的雨傘與緩衝。`,
        `若把${annualGZ}比作一趟通勤，${dm.gan}${dm.element}今年遇到的天氣標籤正是「${taiSuiStatus}」。`,
        `太歲對${userName}給出的今年路況卡是「${taiSuiStatus}」，適合搭配【${dm.patternName}】的慣性來安排進退。`,
        `這一年${annualGZ}與${userName}的太歲呼應落在「${taiSuiStatus}」，不必過度緊張，提早備好轉彎半徑即可。`,
        `從道曆太歲角度看，${dm.gan}${dm.element}今年標記為「${taiSuiStatus}」，重點在於把【${dm.xiYong[0]}】當成穩定配速器。`,
        `今年${userName}把${annualGZ}記成「${taiSuiStatus}」之年，該慢時慢、該轉彎時先打方向燈。`,
        `對照${annualGZ}流年與${dm.gan}${dm.element}本命，太歲訊號讀作「${taiSuiStatus}」，拿來當行事曆提醒最實用。`,
        `${dm.gan}${dm.element}今年遇到「${taiSuiStatus}」的太歲節奏，提醒${userName}先顧好睡眠跟備用金再衝刺。`,
      ])}第三層在心理與決策盲區：${
        primaryTension
          ? `星盤存在【${primaryTension.planetA} ${primaryTension.type} ${primaryTension.planetB}】（容許度 ${primaryTension.orb}°），`
          : ""
      }當你焦急想證明自己、跳過人類圖「${humanDesign.authority.split("（")[0]}」草率拍板時，幾乎必定掉進「${humanDesign.notSelf}」惡性循環。此外，康熙五格姓名四維核帳為 ${nameology.baziMatchScore}/100（三才【${nameology.sanCai}・${nameology.sanCaiFlow?.classicalLuck || "平"}】），${
        composeChartFactSentence({
          fingerprint: synthSeed,
          salt: "ch3-name",
          fact: `${userName}・${nameology.baziMatchScore}`,
          core: nameology.baziMatchScore >= 75
            ? "本名結構紮實，反倒要防「名大於實」的虛榮包袱"
            : "名局補益力道偏弱，對外事業名、英文名或品牌字號值得系統性補入喜用五行",
        })
      }`,
      brightSide: `十脈交叉最高分落在【${strongestCrossDim?.dimension || "天賦決策"}（${strongestCrossDim?.weightedScore ?? overallScore} 分）】，且你的主要風險屬可透過事前規則管控的結構變數，只要對照【${dm.xiYong.join("／")}】節奏布防就能守住主局。`,
      hardTruth: `目前跨系統分數最吃緊的維度在【${weakestCrossDim?.dimension || "流年轉折"}（${weakestCrossDim?.weightedScore ?? 58} 分）】：${primaryTension ? `星盤【${primaryTension.planetA}${primaryTension.type}${primaryTension.planetB}】` : `忌神【${dm.jiShen[0]}】`}一旦疊加「${humanDesign.notSelf}」，最容易在急躁或礙於情面時簽下吃虧條件。`,
      keyTakeaway: `總斷結論：凡出現「${humanDesign.notSelf}」且逢【${cautionMonths.map((m) => m.monthName).join("／") || "忌神月"}】，所有簽約、加倉與大額承諾強制冷靜 48 小時。`,
      sources: ["十脈反證檢核", "紫微化忌", "星盤刑沖", "康熙五格四維核帳"],
    },
    {
      numeral: "肆",
      title: "十脈合參破局心法",
      subtitle: "拿掉玄學空話・真正能把運勢變現的四條鐵律",
      headline: `以【${dm.xiYong.join("・")}】為實戰槓桿，結合「${humanDesign.strategy}」× 旺方【${fengShui?.annualHighlights.topProsperityDir.split("（")[0] || qimen.auspiciousDirection}】`,
      body: `${composeDayMasterSectionLead({ fingerprint: synthSeed, section: "破局章", stemLabel: `${dm.gan}${dm.element}`, lead: pickByFingerprint(synthSeed, "ch4-strategy-lead", [dmVern.strategyLead, ...(dmVern.strategyLeads || [])]) })} 對外佈局上，把 80% 資源押在【${dm.xiYong.join("、")}】五行產業與互補夥伴，用「${ELEMENT_COLORS[dm.xiYong[0]]}」建立穩定日常視覺錨點；空間環境上，${
        fengShui
          ? `今年九宮飛星（${annualCenterStar.theme}）最強當旺方在【${fengShui.annualHighlights.topProsperityDir}】、偏財方在【${fengShui.annualHighlights.topWealthDir}】，核心工位盡量避開五黃煞方【${fengShui.annualHighlights.avoidFiveYellowDir}】，`
          : ""
      }重大談判優先借勢奇門利方【${qimen.auspiciousDirection}】（${qimen.dunType}${qimen.juNumber}局）。${pickByFingerprint(synthSeed, "ch4-govern", [
        `對內治理上，${userName}把關鍵決定交給人類圖【${humanDesign.authority}】多停三秒，${primaryHarmony ? `再放大【${primaryHarmony.planetA} ${primaryHarmony.type} ${primaryHarmony.planetB}】的順風長板；` : ""}真正長久的好運，來自每週不間斷的微習慣與清楚停損。`,
        `回到日常操作，遇大事先問一遍人類圖【${humanDesign.authority}】身體怎麼說，${primaryHarmony ? `順手借力星盤【${primaryHarmony.planetA}${primaryHarmony.type}${primaryHarmony.planetB}】；` : ""}補【${dm.xiYong[0]}】其實就像規律睡覺吃飯，做得穩比喊口號管用。`,
        `就像開車前先調好後照鏡，${dm.gan}${dm.element}拍板前不妨先過一次【${humanDesign.authority}】，${primaryHarmony ? `把【${primaryHarmony.planetA} ${primaryHarmony.type} ${primaryHarmony.planetB}】當成你的順風車道，` : ""}小事果斷、大事留一夜冷靜。`,
        `給${userName}一個不玄的護身符：重要承諾照著【${humanDesign.authority}】走，${primaryHarmony ? `發揮【${primaryHarmony.planetA}×${primaryHarmony.planetB}】的天然順手感，` : ""}再配合【${dm.xiYong[0]}】節律定期清理行事曆與帳本。`,
        `內在決策裝好濾網就不容易累——【${humanDesign.authority}】負責擋掉衝動答應，${primaryHarmony ? `【${primaryHarmony.planetA} ${primaryHarmony.type} ${primaryHarmony.planetB}】負責把優勢放大，` : ""}剩下的時間安心拿去過生活。`,
        `不必天天盯著星象緊張，只要在分岔路口想起【${humanDesign.authority}】，${primaryHarmony ? `善用【${primaryHarmony.planetA}${primaryHarmony.type}${primaryHarmony.planetB}】給你的順流天賦，` : ""}照【${dm.xiYong[0]}】方向穩步累積就會很有感。`,
        `對${dm.gan}${dm.element}來說，最好的風控從來不是忍痛不動，而是先經【${humanDesign.authority}】點頭再出發，${primaryHarmony ? `順勢點亮【${primaryHarmony.planetA} ${primaryHarmony.type} ${primaryHarmony.planetB}】，` : ""}每週把停損線順手核對一次。`,
        `收尾成一句生活備忘：拍板交給【${humanDesign.authority}】，節奏交給【${dm.xiYong[0]}】，${primaryHarmony ? `長板交給【${primaryHarmony.planetA}×${primaryHarmony.planetB}】，` : ""}穩穩做、好好睡，這盤棋就下漂亮了。`,
      ])}`,
      brightSide: `東西十脈對你的破局路徑高度聚焦（共振 ${overallResonanceScore}%）：主攻【${strongestCrossDim?.dimension || "事業官祿"}】，搭配紫微官祿【${zwCareerOv?.headline || careerStarsText}】與喜用旺月能迅速放大成果。`,
      hardTruth: `實話直說：【${dm.gan}${dm.element}】盤若在【${cautionMonths[0] ? `${cautionMonths[0].monthName}${cautionMonths[0].ganZhi}` : "忌神守月"}】仍放任【${weakestCrossDim?.dimension || "壓力健康"}（${weakestCrossDim?.weightedScore ?? 58} 分）】破口擴大，且不落實【${dm.xiYong.slice(0, 2).join("・")}】行調候與財務分帳，再好的流年窗口也會被無效耗損稀釋。`,
      keyTakeaway: `總斷結論：補【${dm.xiYong.join("／")}】主賽道＋守【${humanDesign.authority.split("（")[0]}】拍板＋抓【${peakMonths[0]?.monthName || targetYear}】旺窗＝今年最高勝率解方。`,
      sources: ["《窮通寶典》調候", "玄空飛星八宅", "人類圖策略", "奇門與小六壬"],
    },
  ];

  const usedChapterKeys = new Set<string>();
  for (let i = 0; i < chapters.length; i++) {
    const chapter = chapters[i];
    chapter.body = sanitizeJoinPunctuation(chapter.body);
    if (chapter.brightSide) chapter.brightSide = sanitizeJoinPunctuation(chapter.brightSide);
    if (chapter.hardTruth) chapter.hardTruth = sanitizeJoinPunctuation(chapter.hardTruth);
    chapter.keyTakeaway = sanitizeJoinPunctuation(chapter.keyTakeaway);
    const stem = openingStem(chapter.body);
    if (i > 0 && openingStem(chapters[i - 1].body) === stem) {
      chapter.body = sanitizeJoinPunctuation(
        pickAntiEcho(`${synthSeed}|ch-echo-${i}`, [
          `換個角度來看，${chapter.body}`,
          `落到日常節奏，${chapter.body}`,
          `若只抓這一章的重點，${chapter.body}`,
        ], usedChapterKeys),
      );
    }
    usedChapterKeys.add(chapter.body.replace(/[\s，。、；：！？「」『』（）()·・—\-]/g, ""));
    if (i > 0) {
      chapter.body = dedupeAdjacentRhythm(chapters[i - 1].body, [chapter.body]);
    }
  }

  // --- 3. Core Strengths & Risk Guardrails ---
  const coreStrengths = [
    {
      title: `原局雙核格局：${dm.patternName} × ${ziwei.patternBadges[0]}`,
      detail: `八字與紫微同向印證，${bazi.patternAudit ? `格局成敗評為「${bazi.patternAudit.grade}」，` : ""}具備建立長期個人核心壁壘與專業溢價的結構條件。`,
      source: "八字 × 紫微",
    },
    {
      title: `天賦決策引擎：${humanDesign.type}（${humanDesign.channels.length} 條通道）`,
      detail: `以「${humanDesign.strategy}」啟動行動並守住「${humanDesign.authority.split("（")[0]}」，續航與轉化效率遠勝盲目蠻幹。`,
      source: "人類圖 BodyGraph",
    },
    {
      title: `${targetYear} 年度亮點：${annualGZ}【${annualGanTenGod}】× ${annualProfection ? `第${annualProfection.activatedHouse}宮歲運` : `星盤天頂${natalChart.midheavenSign}`}`,
      detail: primaryHarmony
        ? `流年主軸利於「${ganTgProfile.careerFocus}」，並獲本命星盤【${primaryHarmony.planetA} ${primaryHarmony.type} ${primaryHarmony.planetB}】順風助攻。`
        : `流年主軸利於「${ganTgProfile.careerFocus}」，搭配 ${natalChart.dominantElementNote}`,
      source: "流年 × 星盤",
    },
  ];

  const riskGuardrails = [
    {
      title: `忌神【${dm.jiShen.join("、")}】與【${cautionMonths.map((m) => m.monthName).join("／") || "波動月"}】失真期`,
      detail: `${ganTgProfile.cautionPlay} 特別在【${cautionMonths.map((m) => `${m.monthName}${m.ganZhi}`).join("、") || "忌神月"}】嚴守現金流與合約複核。`,
      source: "八字流年流月",
    },
    {
      title: `紫微壓力（${pressureScore}/100）× 太歲【${taiSuiStatus}】`,
      detail: joinZhClause(
        ziwei.huaJiAlerts[0]?.description || "逢化忌落宮需減少無效內耗",
        taiSuiTypes.length ? `今年逢「${taiSuiTypes.join("、")}」，凡重大變動宜提前留備案。` : "流年太歲平順，重點守住情緒與作息即可。",
        "。",
      ),
      source: "紫微 × 道教太歲",
    },
    {
      title: `非我陷阱：警惕「${humanDesign.notSelf}」與忌神【${dm.jiShen[0]}】疊壓`,
      detail: primaryTension
        ? `星盤【${primaryTension.planetA} ${primaryTension.type} ${primaryTension.planetB}】易放大焦慮拉扯，遇「${humanDesign.notSelf}」訊號先暫停 24 小時再拍板。`
        : `只要感到明顯「${humanDesign.notSelf}」，代表偏離原廠設計，需立刻回歸「${humanDesign.authority.split("（")[0]}」。`,
      source: "人類圖 × 星盤",
    },
  ];

  // --- 4. Target-Year-Specific Four-Domain Action Playbook (Concrete Habits & Decision Triggers!) ---
  const xiWellness = ELEMENT_TCM_WELLNESS[dm.xiYong[0] || "木"];
  const jiWellness = ELEMENT_TCM_WELLNESS[dm.jiShen[0] || "金"];
  const hdAuthShort = humanDesign.authority.split("（")[0];
  const actionPlaybook: StrategicDomainAction[] = [
    {
      domain: "事業決策",
      doAction: `${targetYear}（${annualGZ}・${annualGanTenGod}）核心戰法：${ganTgProfile.careerFocus}；配合天頂【${natalChart.midheavenSign}】於【${peakMonths[0]?.monthName || "喜用月"}】推出可量化代表作或發起關鍵談判。`,
      avoidAction: `忌在【${cautionMonths[0]?.monthName || "低潮月"}】情緒化離職、未經「${hdAuthShort}」確認即簽下權責不清的專案，或同時開啟超過兩條副業戰線。`,
      weeklyHabit: `每週五花 20 分鐘記錄「本週最能放大天頂【${natalChart.midheavenSign}】公信力的 1 項產出」，砍掉 20% 純消耗時間的雜務。`,
      decisionTrigger: `加碼訊號：當專案同時符合「${humanDesign.strategy}」且落在【${peakMonths.slice(0, 2).map((m) => m.monthName).join("／") || "旺月"}】時果斷推進；否則先以小規模試點驗證。`,
      mantra: `${annualGanTenGod}定軸，深井破局。`,
    },
    {
      domain: "財富佈局",
      doAction: `依今年地支【${annualZhiTenGod}】節律：${zhiTgProfile.wealthFocus}；重點在【${peakMonths.slice(0, 2).map((m) => m.monthName).join("、") || "旺運月"}】鎖定高勝率現金流與核心資產定投。`,
      avoidAction: `嚴忌在忌神【${dm.jiShen[0]}】旺月（${cautionMonths.map((m) => m.monthName).join("、") || "守月"}）或壓力高檔（${pressureScore}/100）追高加槓桿、替人作保或口頭合夥出資。`,
      weeklyHabit: `${zwWealthOv?.action || "落實三帳戶分流：收到現金流先撥 20% 進不可動用底倉，每月底對帳檢視非必要固定支出。"}`,
      decisionTrigger: `停損紅線：凡落入忌神【${dm.jiShen[0]}】守月（${cautionMonths[0]?.monthName || "波動月"}）或觸及「${zwWealthOv?.headline || "現金流風控"}」警訊時，大額投入強制冷靜 72 小時。`,
      mantra: currentPhaseTag === "順風擴張期" || currentPhaseTag === "結構突破期" ? ELEMENT_WEALTH_MANTRA[dm.xiYong[0] || dm.element].offense : ELEMENT_WEALTH_MANTRA[dm.xiYong[0] || dm.element].defense,
    },
    {
      domain: "關係經營",
      doAction: `今年【${annualGanTenGod}】人際心法：${ganTgProfile.relationFocus}；${zwLoveOv?.action || "重要合夥或伴侶長期決策前，把分工、金錢與底線寫成白紙黑字共識。"}`,
      avoidAction: `留意夫妻宮【${spouseStarsText}】提醒（${zwLoveOv?.watchout.slice(0, 48) || "忌情緒預設發酵成冷戰"}），${natalTriggers.some((t) => t.includes("日柱")) ? "今年流年觸動日支，更須主動傾聽、忌賭氣下結論。" : "有話直說、立明規則最護緣。"}`,
      weeklyHabit: `每週主動連結 1 位【${dm.xiYong[0]}】行互補屬性的核心貴人或夥伴，並為月亮【${natalChart.moonSign}】留出不被打擾的情緒溝通時間。`,
      decisionTrigger: `關係警訊：若互動反覆觸發人類圖「${humanDesign.notSelf}」超過兩週，立刻安排 30 分鐘理性復盤，不要冷處理。`,
      mantra: ELEMENT_RELATION_MANTRA[dm.element] || "立明邊界，長久同行。",
    },
    {
      domain: "身心調候",
      doAction: `重點保養【${jiWellness.organ}】並以【${dm.xiYong[0]}】行調候：${xiWellness.habit}，日常空間與穿搭導入「${ELEMENT_COLORS[dm.xiYong[0]]}」${fengShui ? `並善用今年旺方【${fengShui.annualHighlights.topProsperityDir.split("（")[0]}】` : ""}。`,
      avoidAction: `${taiSuiTypes.length ? `今年逢【${taiSuiTypes[0]}】，嚴忌熬夜硬扛與高危衝動行程；` : ""}留意「${jiWellness.symptom}」，忌用咖啡因或報復性滑手機硬撐過載。`,
      weeklyHabit: `${xiWellness.diet}；每週固定保留 2 個「零工作訊息」的 90 分鐘修復時段。`,
      decisionTrigger: `過載停機線：連續 3 天出現失眠、暴躁或「${humanDesign.notSelf}」時，立刻排空非核心會議並提早 1 小時入睡。`,
      mantra: ELEMENT_WELLNESS_MANTRA[dm.xiYong[0] || dm.element] || "順應節律，養氣續航。",
    },
  ];

  const luckyElementsGuide = {
    xiYong: dm.xiYong,
    jiShen: dm.jiShen,
    colors: dm.xiYong.map((e) => `${e}（${ELEMENT_COLORS[e]}）`).join(" ｜ "),
    directions: `${dm.xiYong.map((e) => `${e}位：${ELEMENT_DIRS[e]}`).join("、")}${fengShui ? `；${targetYear}飛星旺方：${fengShui.annualHighlights.topProsperityDir.split("（")[0]}` : ""}；奇門利方：${qimen.auspiciousDirection}`,
    rhythmTip: `遇事遵循人類圖【${humanDesign.strategy}】與【${humanDesign.authority.split("（")[0]}】，並於【${peakMonths.slice(0, 2).map((m) => m.monthName).join("、") || "喜用月"}】配合「未來 7 日擇吉」挑上吉日出手。`,
  };

  // --- 4B. Pro/Master Exclusive Strategic Dossier (100% Distinct 3-Year Roadmap + Monthly-Synced 4-Season Calendar!) ---
  const dayZhi = bazi.pillars[2].zhi;
  const monthZhi = bazi.pillars[1].zhi;
  const yearZhi = bazi.pillars[0].zhi;

  const threeYearRoadmap: ProThreeYearNode[] = [0, 1, 2].map((offset) => {
    const yr = targetYear + offset;
    const pt = bazi.fortuneKLine.find((k) => k.year === yr);
    const dy = bazi.daYun.find((d) => yr >= d.startYear && yr <= d.endYear) || currentDaYun;
    const gz = pt?.ganZhi || yearToGanZhi(yr);
    const yrG = gz[0];
    const yrZ = gz[1];
    const yrGanTg = stemTenGod(dm.gan, yrG);
    const yrZhiTg = stemTenGod(dm.gan, ZHI_MAIN_STEM[yrZ] || dm.gan);
    const yrTgMeta = TEN_GOD_ANNUAL_DB[yrGanTg] || TEN_GOD_ANNUAL_DB["正印"];
    const yrZhiMeta = TEN_GOD_ANNUAL_DB[yrZhiTg] || TEN_GOD_ANNUAL_DB["正印"];

    const close =
      offset === 0
        ? annualScore
        : pt?.close ?? clamp(kClose + (offset === 1 ? 4 : -2), 40, 88);
    const isBullYr = pt ? pt.trend === "bull" : close >= 64;
    const isXiDaYun = dy?.favorability === "喜用";
    const posture: ProThreeYearNode["posture"] =
      close >= 74 && (isBullYr || isXiDaYun)
        ? "積極擴張"
        : close >= 64
        ? "精準突破"
        : close >= 54
        ? "築底佈局"
        : "嚴守現金流";

    // Unique per-year cross-system signals (TenGod + Branch Interaction + Personal Year + Profection + Flying Star)
    const dayRel = checkBranchPair(yrZ, dayZhi);
    const monthRel = checkBranchPair(yrZ, monthZhi);
    const yearRel = checkBranchPair(yrZ, yearZhi);
    const pYearNum = computePersonalYearNum(birthMonth, birthDay, yr);
    const pYearHint = PERSONAL_YEAR_ROADMAP_HINT[pYearNum] || PERSONAL_YEAR_ROADMAP_HINT[1];
    const profHouse = annualProfection
      ? ((annualProfection.activatedHouse - 1 + offset) % 12) + 1
      : ((yr - 2000) % 12 + 12) % 12 + 1;
    const starInfo = getAnnualCenterStarTheme(yr);

    const annualSignals: string[] = [
      `流年${yrGanTg}×${yrZhiTg}`,
      `靈數${pYearNum}號·${pYearHint.theme}`,
      PROFECTION_HOUSE_SHORT[profHouse],
      `${starInfo.star}星入中`,
    ];
    if (dayRel.kind === "clash") annualSignals.push(`日支${dayRel.label}`);
    else if (dayRel.kind === "combo") annualSignals.push(`日支${dayRel.label}`);
    if (monthRel.kind === "clash") annualSignals.push(`月令${monthRel.label}`);
    if (yearRel.kind === "same") annualSignals.push("值太歲");
    else if (yearRel.kind === "clash") annualSignals.push("沖太歲");

    const triggerSentence =
      dayRel.kind === "clash"
        ? `流年地支【${yrZ}】與日支構成「${dayRel.label}」，居住、作息或親密關係有換軌契機；`
        : monthRel.kind === "clash"
        ? `流年地支【${yrZ}】沖動月令提綱（${monthRel.label}），職場平台或商業模式迎來重組；`
        : dayRel.kind === "combo" || monthRel.kind === "combo"
        ? `流年地支【${yrZ}】與原局成【${dayRel.kind === "combo" ? dayRel.label : monthRel.label}】，貴人結盟順暢；`
        : yearRel.kind === "same" || yearRel.kind === "clash"
        ? `逢【${yearRel.kind === "same" ? "本命值太歲" : "沖太歲"}】年，宜主動求變定錨而非被動僵持；`
        : `原局地支無劇烈硬沖，利於專心放大【${yrGanTg}】主線；`;

    const actionFocus = `${yr}（${gz}・${yrTgMeta.yearTag}）步入靈數「${pYearNum}號${pYearHint.theme}」與希臘「${PROFECTION_HOUSE_SHORT[profHouse]}」。${triggerSentence}${
      posture === "積極擴張" || posture === "精準突破"
        ? `${yrTgMeta.careerFocus}，並同步落實「${pYearHint.focus}」。`
        : `${yrZhiMeta.wealthFocus}，優先把心力放在「${pYearHint.focus}」以蓄足後勁。`
    }`;

    const riskWatch =
      posture === "嚴守現金流" || dayRel.kind === "clash" || monthRel.kind === "clash"
        ? `風控重點：${yrTgMeta.cautionPlay}`
        : `節奏提醒：搭配【${starInfo.theme}】，切忌因順風而鬆懈合約與停損紀律。`;

    // Deterministic +rel. Transit x Natal collision audit for this year (aligned with BaziQA 2022-2026 findings)
    const yrCol = computeTransitNatalCollisions({
      natalPillars: bazi.pillars.map((pl) => ({ label: pl.label, ganZhi: pl.ganZhi })),
      dayMasterGan: dm.gan,
      transitGanZhi: gz,
      transitLabel: `${yr}流年`,
      daYunGanZhi: pt?.daYun || dy?.ganZhi,
    });
    const yrActiveCount = yrCol.slots.reduce((acc, sl) => acc + sl.relations.filter((r) => r !== "無").length, 0);
    const yrDaYunHit = yrCol.slots.some((sl) => sl.pillarLabel.includes("大運") && sl.relations.some((r) => r !== "無"));
    const yrPillarHit = yrCol.slots.some(
      (sl) => (sl.pillarLabel === "日柱" || sl.pillarLabel === "月柱") && sl.relations.some((r) => /沖|刑|伏吟|天剋地沖/.test(r))
    );
    const eventActivationScore = clamp(
      Math.round(
        26 +
          yrCol.severityLevel * 18 +
          Math.min(yrActiveCount, 6) * 5 +
          (yrDaYunHit ? 8 : 0) +
          (yrPillarHit ? 10 : 0) +
          (yrCol.severityLevel === 3 ? 10 : 0)
      ),
      18,
      98
    );
    const collisionBadge =
      yrCol.severityLevel >= 3
        ? "高能轉折年（關鍵換軌）"
        : yrCol.severityLevel === 2
        ? "變動推進年（明顯有感）"
        : yrActiveCount >= 3
        ? "互動活躍年（多方牽動）"
        : "平穩累積年（節奏可控）";
    const yrPlainScene = TEN_GOD_PLAIN_SCENE[yrGanTg] || TEN_GOD_PLAIN_SCENE["正印"];
    const yrSeed = `${synthSeed}-rm-${yr}-${gz}`;
    const relCue =
      dayRel.kind === "clash"
        ? `日支見${dayRel.label}`
        : monthRel.kind === "clash"
        ? `月令見${monthRel.label}`
        : dayRel.kind === "combo" || monthRel.kind === "combo"
        ? `地支成${dayRel.kind === "combo" ? dayRel.label : monthRel.label}`
        : `靈數${pYearNum}號「${pYearHint.theme}」`;
    const plainYearStory =
      yrCol.severityLevel >= 3
        ? pickPhrase(`${yrSeed}-l3`, [
            `${yr}（${gz}）主旋律落在「${yrPlainScene.scene}」並疊加${relCue}，是近三年最容易出現身分轉換或重大換軌的節點，務必提前預留現金與時間緩衝。關鍵做法：${yrPlainScene.advice}。`,
            `這一年走「${yrGanTg}×${yrZhiTg}」高能碰撞窗（${relCue}），外在推力與選項同時湧現，主動斷捨離舊包袱遠比被動硬撐划算。建議：${yrPlainScene.advice}。`,
            `${yr} 年是這輪大運【${dy?.ganZhi || "本命"}】裡特別有感的轉折年，圍繞「${yrPlainScene.scene}」的關鍵決定會定調後續兩年走勢。務必做到：${yrPlainScene.advice}。`,
          ])
        : yrCol.severityLevel === 2
        ? pickPhrase(`${yrSeed}-l2`, [
            `${yr}（${gz}）重心聚焦在「${yrPlainScene.scene}」（${relCue}），工作平台、人際或生活安排會有明顯推力，順勢更新舊習慣最有利。關鍵做法：${yrPlainScene.advice}。`,
            `步入「${yrGanTg}」流年與${relCue}，今年屬於動中有機會的調整期，把資源集中在單一主線最容易看到成果。建議：${yrPlainScene.advice}。`,
            `${yr} 年對 ${dm.gan}${dm.element}盤帶有清晰的推進感，圍繞「${yrPlainScene.scene}」主動出擊、同時守住邊界即可穩步升級。核心提醒：${yrPlainScene.advice}。`,
          ])
        : pickPhrase(`${yrSeed}-l1`, [
            `${yr}（${gz}）主軸偏向「${yrPlainScene.scene}」配${relCue}，外部干擾偏少、節奏好掌握，非常適合把核心專業與儲蓄扎實做厚。關鍵做法：${yrPlainScene.advice}。`,
            `這一年走「${yrGanTg}×${yrZhiTg}」平穩累積段，沒有劇烈硬沖打亂步調，最適合深耕代表作與優化生活作息。建議：${yrPlainScene.advice}。`,
            `${yr} 年在大運【${dy?.ganZhi || "本命"}】下走勢從容，把時間花在「${yrPlainScene.scene}」的長期複利最能拉開距離。實作重點：${yrPlainScene.advice}。`,
          ]);

    return {
      year: yr,
      ganZhi: gz,
      daYun: pt?.daYun || dy?.ganZhi || "大運轉換",
      kClose: close,
      posture,
      headline: `${yr}（${gz}）${yrTgMeta.yearTag}｜${posture}`,
      actionFocus,
      ganTenGod: yrGanTg,
      zhiTenGod: yrZhiTg,
      annualSignals: annualSignals.slice(0, 4),
      riskWatch,
      eventActivationScore,
      collisionBadge,
      plainYearStory,
    };
  });

  // 4-Season Quarterly Calendar — 100% Synced to targetYear's REAL monthlyRhythm (Zero Conflict & Year-Specific!)
  const quarterSpecs: {
    quarter: ProQuarterWindow["quarter"];
    months: string;
    el: ElementName;
    monthIndices: [number, number, number];
  }[] = [
    { quarter: "Q1 春生", months: "正月–三月（寅卯辰）", el: "木", monthIndices: [0, 1, 2] },
    { quarter: "Q2 夏長", months: "四月–六月（巳午未）", el: "火", monthIndices: [3, 4, 5] },
    { quarter: "Q3 秋收", months: "七月–九月（申酉戌）", el: "金", monthIndices: [6, 7, 8] },
    { quarter: "Q4 冬藏", months: "十月–臘月（亥子丑）", el: "水", monthIndices: [9, 10, 11] },
  ];

  const quarterlyCalendar: ProQuarterWindow[] = quarterSpecs.map((q) => {
    const qMonths = q.monthIndices
      .map((idx) => monthlyRhythm[idx])
      .filter((m): m is NonNullable<typeof m> => Boolean(m));
    const isXi = dm.xiYong.includes(q.el);
    const isJi = dm.jiShen.includes(q.el);

    const qScore =
      qMonths.length === 3
        ? Math.round((qMonths[0].score + qMonths[1].score + qMonths[2].score) / 3)
        : clamp(66 + (isXi ? 16 : 0) - (isJi ? 14 : 0) - (highPressure ? 4 : 0));

    const rating: ProQuarterWindow["rating"] =
      qScore >= 78
        ? "黃金進攻季"
        : qScore >= 68
        ? "穩步累積季"
        : qScore >= 58
        ? "彈性調整季"
        : "防守蓄能季";

    const bestInQ = qMonths.length > 0 ? [...qMonths].sort((a, b) => b.score - a.score)[0] : undefined;
    const worstInQ = qMonths.length > 0 ? [...qMonths].sort((a, b) => a.score - b.score)[0] : undefined;
    const bestTgMeta = bestInQ ? TEN_GOD_ANNUAL_DB[bestInQ.ganTenGod] : undefined;
    const worstTgMeta = worstInQ ? TEN_GOD_ANNUAL_DB[worstInQ.ganTenGod] : undefined;

    return {
      quarter: q.quarter,
      months: q.months,
      dominantElement: q.el,
      score: qScore,
      rating,
      monthGanZhis: qMonths.map((m) => `${m.ganZhi}(${m.ganTenGod})`),
      bestFor: bestInQ && bestTgMeta
        ? `本季強點在【${bestInQ.monthName} ${bestInQ.ganZhi}・${bestInQ.ganTenGod}（${bestInQ.score}分）】：${bestTgMeta.monthBoost}`
        : isXi
        ? `當令【${q.el}】正合你喜用，利簽約提案與擴大曝光。`
        : `氣場穩健，適合按步交付與深化核心客戶。`,
      avoid: worstInQ && worstTgMeta && worstInQ.score <= 64
        ? `留意【${worstInQ.monthName} ${worstInQ.ganZhi}・${worstInQ.ganTenGod}（${worstInQ.score}分）】：${worstTgMeta.monthGuard}`
        : `本季結構平穩，唯須維持既有專案里程碑、勿因順風而輕忽細節。`,
    };
  });

  const divergentDims = crossDimensions.filter((d) => d.signalType === "矛盾信號");
  const wealthRiskMatrix = {
    incomeEngine: `以八字【${dm.patternName}】× 紫微財帛【${wealthStarsText}】× 星盤天頂【${natalChart.midheavenSign}】為本命引擎，並在 ${targetYear}（${annualGZ}）借【${annualGanTenGod}】落實「${ganTgProfile.careerFocus}」。`,
    leakageRisk: `忌神【${dm.jiShen.join("、")}】旺月（${cautionMonths.map((m) => m.monthName).join("、") || "低潮月"}）與紫微流年壓力（${pressureScore}/100）重疊處，最易因情緒加倉、人情包袱或合約疏漏損耗。`,
    leveragePoint: `八字喜用【${dm.xiYong.slice(0, 2).join("・")}】× 紫微財帛【${wealthStarsText}】配人類圖【${humanDesign.type}（${humanDesign.channels.length}條通道）】，在【${quarterlyCalendar.reduce((a, b) => (b.score > a.score ? b : a)).quarter}】放大槓桿勝率最高。`,
    defenseFloor: buildDefenseFloorVernacular({
      strengthScore: dm.strengthScore,
      authorityShort: humanDesign.authority.split("（")[0],
      auspiciousDir: qimen.auspiciousDirection,
      isJiYear,
    }),
  };

  const topQuarter = [...quarterlyCalendar].sort((a, b) => b.score - a.score)[0];
  const decisionProtocol = [
    {
      step: "01・能量啟動檢核",
      system: `人類圖 · ${humanDesign.type}`,
      rule: `先確認是否符合原廠策略【${humanDesign.strategy}】，絕不因焦慮或他人催促強行發起。`,
    },
    {
      step: "02・內在權威拍板",
      system: `人類圖 · ${humanDesign.authority.split("（")[0]}`,
      rule: `重大決定必經【${humanDesign.authority.split("（")[0]}】確認，同時檢視月亮【${natalChart.moonSign}】是否處於情緒放大期。`,
    },
    {
      step: "03・年度黃金窗口",
      system: `${targetYear} 流年 · ${topQuarter?.quarter || "Q1"}`,
      rule: `將簽約、轉職或上線優先排在【${topQuarter?.quarter || "Q1"}（${topQuarter?.score || 75}分）】及【${peakMonths.slice(0, 2).map((m) => m.monthName).join("／") || "旺月"}】並避開【${cautionMonths[0]?.monthName || "守成月"}】。`,
    },
    {
      step: "04・空間方位與反證",
      system: `飛星 × 奇門`,
      rule: `借力${fengShui ? `飛星旺方【${fengShui.annualHighlights.topProsperityDir.split("（")[0]}】與` : ""}奇門利方【${qimen.auspiciousDirection}】，並預先寫下最壞情境停損線。`,
    },
  ];

  const divergenceArbitration =
    divergentDims.length > 0
      ? `十脈交叉驗證在【${divergentDims.map((d) => d.dimension).join("、")}】偵測到東西分歧：代表「高回報機會與結構阻力並存」。專業解法為「雙軌試水溫法」——先以 20% 資源小步實測 30 天，以真實數據驗證後再決定是否加碼。`
      : `十脈交叉驗證整體方向高度一致（共振 ${overallResonanceScore}%，無劇烈矛盾分歧），可將 80% 精力直接投入 ${targetYear} 核心主戰場，無需過度猶豫內耗。`;

  const proStrategicDossier = {
    threeYearRoadmap,
    quarterlyCalendar,
    wealthRiskMatrix,
    decisionProtocol,
    divergenceArbitration,
  };

  // --- 5. Copyable Plain-Text Master Dossier Summary ---
  const plainTextBrief = [
    `【GENSHU · 玄樞 · 十脈合參全盤總論】`,
    `命造：${userName}｜推算流年：${targetYear} 年（${annualGZ}・${ganTgProfile.yearTag}）`,
    `命格定調：${dmMeta.title}（${overallGrade}・綜合指數 ${overallScore}/100・當前盤勢：${currentPhaseTag}）`,
    `古典批詩：${coupletLine1}；${coupletLine2}。`,
    `────────────────────────`,
    `【十脈年度流年總覽（${targetYear}）】`,
    annualVerdict,
    `• 全年高峰月：${peakMonths.map((m) => `${m.monthName}${m.ganZhi}(${m.score}分)`).join("、") || "順勢推進"}`,
    `• 須守成月份：${cautionMonths.map((m) => `${m.monthName}${m.ganZhi}(${m.score}分)`).join("、") || "平穩可控"}`,
    `────────────────────────`,
    `【四維原廠身分】`,
    `• 子平八字：${dm.gan}${dm.element}日主（${dm.strengthLabel}・${dm.patternName}），喜用【${dm.xiYong.join("、")}】、忌【${dm.jiShen.join("、")}】`,
    `• 紫微斗數：命宮【${mingStarsText}】・${ziwei.patternBadges[0]}・${ziwei.fiveElementsClass}（流年壓力 ${pressureScore}/100）`,
    `• 西洋星盤：太陽${natalChart.sunSign} × 月亮${natalChart.moonSign} × 上升${natalChart.ascendantSign}（天頂 ${natalChart.midheavenSign}）`,
    `• 人類圖：${humanDesign.type} ${humanDesign.profile}｜策略：${humanDesign.strategy}｜權威：${humanDesign.authority.split("（")[0]}`,
    `────────────────────────`,
    `【六維盤勢指數】`,
    radarAxes.map((a) => `${a.label} ${a.score}分(${a.tag})`).join(" ｜ "),
    `────────────────────────`,
    ...chapters.flatMap((c) => [
      `【${c.numeral}、${c.title}】${c.headline}`,
      c.body,
      `▸ 核心結論：${c.keyTakeaway}`,
      "",
    ]),
    `【未來三年戰略演進】`,
    ...threeYearRoadmap.map((yr) => `• ${yr.headline}（K線 ${yr.kClose}）：${yr.actionFocus}`),
    `────────────────────────`,
    `【開運與決策心法】`,
    `• 喜用配色：${luckyElementsGuide.colors}`,
    `• 有利方位：${luckyElementsGuide.directions}`,
    `• 決策節奏：${luckyElementsGuide.rhythmTip}`,
  ].join("\n");

  const phaseDeepDossier = composeOverviewPhaseDeepDossier({
    phaseTag: currentPhaseTag,
    primaryXi: dm.xiYong[0] || dm.element,
    targetYear,
    annualGZ,
    annualGanTenGod,
    annualScore,
    pressureScore,
    overallResonanceScore,
    peakMonthText: peakMonths.slice(0, 2).map((m) => `${m.monthName}(${m.ganZhi})`).join("、") || "喜用旺月",
    cautionMonthText: cautionMonths.slice(0, 2).map((m) => `${m.monthName}(${m.ganZhi})`).join("、") || "守成調整月",
    chartSeed: synthSeed,
  });
  phaseDeepDossier.phaseEssay = (phaseDeepDossier.phaseEssay || []).map((paragraph, idx) =>
    composeFramedClauses({
      fingerprint: synthSeed,
      salt: `phase-essay-${idx}`,
      fact: `${userName}・${annualGZ}・${currentPhaseTag}`,
      text: paragraph,
    }),
  );

  // v11.0 Phase 1: Pairwise School Conflict Graph & Layered Arbitration
  const eastAvgCalc =
    crossDimensions.length > 0
      ? Math.round(
          crossDimensions.reduce((acc, d) => acc + (d.eastAvg ?? d.weightedScore ?? d.confidence), 0) /
            crossDimensions.length
        )
      : overallScore;
  const westAvgCalc =
    crossDimensions.length > 0
      ? Math.round(
          crossDimensions.reduce((acc, d) => acc + (d.westAvg ?? d.weightedScore ?? d.confidence), 0) /
            crossDimensions.length
        )
      : overallScore;

  const schoolConflictReport = buildSchoolConflictReport({
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    crossDimensions,
    targetYear,
    annualScore,
    isJiYear,
    pressureScore,
    eastAvg: eastAvgCalc,
    westAvg: westAvgCalc,
    natalTriggers,
  });

  // v11.0 Phase 3: 3-Layer Temporal Depth Narrative (Natal x DaYun x Target Year)
  const temporalLayerNarrative = composeTemporalLayerSynthesis({
    dayMasterLabel: `${dm.gan}${dm.element}日主`,
    patternName: dm.patternName,
    ziweiPattern: ziwei.patternBadges[0] || ziwei.fiveElementsClass,
    overallScore,
    currentDaYunGanZhi: currentDaYun?.ganZhi || "本命",
    currentDaYunAgeRange: currentDaYun ? `${currentDaYun.startAge}–${currentDaYun.endAge}歲` : "本命期",
    daYunFavorability: currentDaYun?.favorability || "平穩",
    targetYear,
    annualGZ,
    annualGanTenGod,
    annualScore,
    isJiYear,
    hasNatalClash: natalTriggers.some((t) => t.includes("沖") || t.includes("刑")),
    primaryXi: dm.xiYong[0] || dm.element,
  });

  const zipingShenfengCanon = auditZipingShenfengCanon({
    patternName: dm.patternName,
    dayMasterStrength: dm.strengthLabel,
    usefulGods: dm.xiYong,
    avoidGods: dm.jiShen,
    monthBranch: bazi.pillars[1]?.zhi || "寅",
    tenGodSummary: bazi.pillars.map((p) => p.tenGod).join(" "),
  });
  const hellenisticCanon = auditHellenisticCanon({
    planets: natalChart.planets,
    ascendantSign: natalChart.ascendantSign,
    ascendantDegree: natalChart.ascendantDegree,
  });
  const ziweiDualAudit = auditZiweiDualStars(ziwei.palaces);
  const leadDualHit = ziweiDualAudit.lifePalaceDual ?? ziweiDualAudit.careerOrWealthDual;
  const vedicYogaAudit = detectVedicYogas(natalChart, undefined, bazi.trueSolar?.civilTime?.slice(0, 10));
  const zhongzhouAudit = auditZhongzhouSixtySystem(ziwei.palaces);
  const mangpaiAudit = auditBaziMangpaiZuogong({
    tenGodSummary: bazi.pillars.map((p) => p.tenGod).join(" "),
    branches: bazi.pillars.map((p) => p.zhi),
    dayMasterStrength: dm.strengthLabel,
  });
  const dorotheusAudit = auditDorotheusLillyCanon(natalChart);
  const jaiminiAudit = computeJaiminiCharaKarakas(natalChart);

  // v11.0 Phase 2 + v12.86 Full-Canon Diversity: Deterministic 5-Voice Four-Act Narrative Dossier
  const fourActNarrative = composeFourActNarrative({
    zhongzhouSixtySummary: zhongzhouAudit.lifeSystem
      ? {
          ruleId: zhongzhouAudit.lifeSystem.entry.ruleId,
          systemTitle: zhongzhouAudit.lifeSystem.entry.systemTitle,
          midStage: zhongzhouAudit.lifeSystem.entry.midStage,
        }
      : null,
    mangpaiZuogongSummary: {
      modeName: mangpaiAudit.primaryZuogong.modeName,
      wealthCareerPath: mangpaiAudit.primaryZuogong.wealthCareerPath,
    },
    dorotheusJaiminiSummary: {
      triplicitySummary: dorotheusAudit.summary,
      akArchetype: jaiminiAudit.akLesson.archetypeTitle,
      akPlanetZh: jaiminiAudit.atmakaraka.planetZh,
      amkPlanetZh: jaiminiAudit.amatyakaraka.planetZh,
    },
    ziweiDualSummary: leadDualHit
      ? {
          palaceName: leadDualHit.palaceName,
          pairKey: leadDualHit.canon.pairKey,
          patternName: leadDualHit.canon.patternName,
          modernGuidance: leadDualHit.canon.modernGuidance,
        }
      : null,
    vedicYogaSummary:
      vedicYogaAudit.yogas.length > 0
        ? {
            topYogaNames: vedicYogaAudit.yogas.slice(0, 3).map((y) => y.nameZh.split("（")[0]),
            highlightGuidance: vedicYogaAudit.yogas[0]?.modernInterpretation ?? null,
          }
        : null,
    zipingShenfengSummary: {
      ruleIds: zipingShenfengCanon.traceableRuleIds,
      patternName: zipingShenfengCanon.zipingPattern.patternName,
      rescueMechanism: zipingShenfengCanon.zipingPattern.rescueMechanism,
      syndromeName: zipingShenfengCanon.shenfengPrescription.syndromeName,
      actionGuardrail: zipingShenfengCanon.shenfengPrescription.actionGuardrail,
    },
    hellenisticSummary: {
      sectLabel: hellenisticCanon.sectLabel,
      mutualReceptionSummary: hellenisticCanon.mutualReceptions[0]?.summary ?? null,
      royalStarNote: hellenisticCanon.royalStarHits[0]?.summary ?? null,
      lotPairLabel:
        hellenisticCanon.lotOfFortuneSign && hellenisticCanon.lotOfSpiritSign
          ? `福點落${hellenisticCanon.lotOfFortuneSign}（外在資源軸）、靈點落${hellenisticCanon.lotOfSpiritSign}（志業主導軸）`
          : null,
    },
    userName,
    chartSignature: `${bazi.pillars[2].ganZhi}-${bazi.pillars[1].zhi}-${natalChart.sunSign}-${humanDesign.type}-${annualGZ}`,
    primaryXi: dm.xiYong[0] || dm.element,
    phaseTag: currentPhaseTag,
    dayMasterLabel: `${dm.gan}${dm.element}日主`,
    patternName: dm.patternName,
    ziweiPattern: ziwei.patternBadges[0] || ziwei.fiveElementsClass,
    sunSign: natalChart.sunSign,
    moonSign: natalChart.moonSign,
    ascendantSign: natalChart.ascendantSign,
    hdType: humanDesign.type,
    hdProfile: humanDesign.profile,
    hdStrategy: humanDesign.strategy,
    hdAuthorityShort: humanDesign.authority.split("（")[0],
    hdSignature: humanDesign.signature,
    hdNotSelf: humanDesign.notSelf,
    targetYear,
    annualGZ,
    peakMonthsText: peakMonths.slice(0, 2).map((m) => `${m.monthName}(${m.ganZhi})`).join("、") || "喜用旺月",
    cautionMonthsText: cautionMonths.slice(0, 2).map((m) => `${m.monthName}(${m.ganZhi})`).join("、") || "守成調整月",
    conflictReport: schoolConflictReport,
    temporalNarrative: temporalLayerNarrative,
  });

  const enrichedPlainTextBrief = [
    plainTextBrief,
    `────────────────────────`,
    `【三層時間縱深定調】${temporalLayerNarrative.arcTitle}（${temporalLayerNarrative.arcTag}）`,
    temporalLayerNarrative.horizonSummary,
    `• 跨年策略：${temporalLayerNarrative.multiYearStrategy}`,
    `────────────────────────`,
    `【跨派系衝突仲裁（張力 ${schoolConflictReport.overallTensionIndex}/100）】`,
    schoolConflictReport.executiveArbitration,
    ...(schoolConflictReport.conflicts[0]
      ? [
          composeChartFactSentence({
            fingerprint: synthSeed,
            salt: "brief-tension",
            fact: `${dm.gan}${dm.element}・張力${schoolConflictReport.conflicts[0].severity}`,
            core: `首要張力落在${schoolConflictReport.conflicts[0].title}`,
          }),
          composeChartFactSentence({
            fingerprint: synthSeed,
            salt: "brief-dual",
            fact: `${userName}・${annualGZ}`,
            core: schoolConflictReport.conflicts[0].dualTrackAction,
          }),
        ]
      : []),
    `────────────────────────`,
    `【四幕敘事卷宗收束金句（${fourActNarrative.voiceTitle}）】`,
    `「${fourActNarrative.closingMotto}」`,
  ].join("\n");

  const peakRoadmapNode = [...threeYearRoadmap].sort(
    (a, b) => (b.eventActivationScore ?? 50) - (a.eventActivationScore ?? 50)
  )[0];
  const jiPrimaryEl = dm.jiShen[0] || "金";
  const jiCharge = ELEMENT_PLAIN_CHARGE[jiPrimaryEl];
  const peakMonthStr = peakMonths.slice(0, 2).map((m) => m.monthName).join("、") || "喜用旺月";
  const cautionMonthStr = cautionMonths.slice(0, 2).map((m) => m.monthName).join("、") || "守成調整月";

  const plainLanguageDigest: PlainLanguageDigest = {
    oneLineWhoYouAre: composePlainLanguagePortrait({
      seed: `${synthSeed}-who`,
      userName,
      dmGan: dm.gan,
      dmElement: dm.element,
      dmStrong,
      mingStarsText,
      moonSign: natalChart.moonSign,
      hdStrategy: humanDesign.strategy,
    }),
    thisYearFeeling:
      currentPhaseTag === "順風擴張期"
        ? pickPhrase(`${synthSeed}-dig-f1`, [
            `${targetYear}（${annualGZ}）對 ${dm.gan}${dm.element}盤像開在順風車道上：主軸圍繞「${annualPlainScene.scene}」，資源與貴人響應比平常快，不貪多分散就很容易交出亮眼成績。`,
            `今年在大運【${currentDaYun?.ganZhi || "本命"}】承托下順勢走高，圍繞「${annualPlainScene.scene}」的企劃推進特別順手，適合趁勢拿下關鍵里程碑。`,
            `${targetYear} 年（${annualGanTenGod}）整體推力充沛，只要緊扣主戰場並記得獲利落袋，今年會是非常有成就感的一年。`,
          ])
        : currentPhaseTag === "結構突破期"
        ? pickPhrase(`${synthSeed}-dig-f2`, [
            `${targetYear}（${annualGZ}）是「機會大、壓力也真實」的換檔年：事件主軸落在「${annualPlainScene.scene}」，推力與考驗同步上門，集中火力打贏最關鍵的一仗最划算。`,
            `今年流年【${annualGanTenGod}】把能量與張力同時拉高（壓力 ${pressureScore}/100），對 ${dm.gan}${dm.element}盤而言，砍掉無效雜務才能把突破口做大。`,
            `${targetYear} 年屬於高張力升級期，你會明顯感覺舊做法需要翻新，只要不分散戰線，突破後的回報相當可觀。`,
          ])
        : currentPhaseTag === "穩健築底期"
        ? pickPhrase(`${synthSeed}-dig-f3`, [
            `${targetYear}（${annualGZ}）是穩紮穩打的累積年：外部劇烈干擾不多，重心放在「${annualPlainScene.scene}」，把作品品質、健康與現金流做厚，未來兩年會感謝今年的自己。`,
            `今年走「${annualGanTenGod}」中速換檔期，不靠運氣暴衝、而是靠 ${dm.patternName} 的穩定交付慢慢拉開身位。`,
            `${targetYear} 年節奏從容可控，特別適合把過去累積的經驗整理成可複製的系統與穩定收入來源。`,
          ])
        : pickPhrase(`${synthSeed}-dig-f4`, [
            `${targetYear}（${annualGZ}）偏向「先顧好基本盤、少踩坑就贏」的修整年：主軸在「${annualPlainScene.scene}」，外在變數與壓力偏高，守住本金、睡眠與核心人際就是最大勝利。`,
            `今年逢流年【${annualGanTenGod}】考驗（壓力 ${pressureScore}/100），對 ${dm.gan}${dm.element}盤來說，降低槓桿、養精蓄銳比盲目求快更能保住勝果。`,
            `${targetYear} 年適合採取防守反擊節奏：先穩住核心現金流與身心狀態，把這一年當成替下一輪衝刺打地基的整理期。`,
          ]),
    thisYearTurningPoint:
      annualCollision.severityLevel >= 2
        ? pickPhrase(`${synthSeed}-dig-t1`, [
            `今年 ${annualGZ} 直接引動原局關鍵柱位（${annualCollision.primaryTrigger}），${
              dayHasTension ? "生活作息、居住環境或親密關係" : "職場角色、合作條件或人生規劃"
            }特別容易出現「非調整不可」的轉折時刻；主動換軌阻力會小很多。`,
            `今年歲運感應鎖定【${annualCollision.primaryTrigger}】（${getTransitTensionProfile(annualCollision.severityLevel).badgeLabel}），代表 ${
              dayHasTension ? "家庭與伴侶節奏" : "事業平台與外部合作"
            }將在今年迎來清晰的分水嶺，提前留好備案最從容。`,
            `對 ${dm.gan}${dm.element}盤而言，今年最關鍵的翻頁點就在「${annualCollision.primaryTrigger}」，順勢做出取捨比維持現狀更省力。`,
          ])
        : topOverlay
        ? pickPhrase(`${synthSeed}-dig-t2`, [
            `今年八字原局未見劇烈硬沖，主要波動集中在紫微「${topOverlay.palaceName}（${topOverlay.severity}）」，代表關鍵事件多半透過該生活領域的人際互動與選擇慢慢發酵。`,
            `流年張力相對溫和，真正的聚光燈落在「${topOverlay.palaceName}」，多花點心思經營這塊的關鍵決定，就能掌握全年主軸。`,
            `今年少有突發硬沖，變化多由紫微「${topOverlay.palaceName}（${topOverlay.severity}）」逐步推進，很適合用冷靜步調提前佈局。`,
          ])
        : pickPhrase(`${synthSeed}-dig-t3`, [
            `今年沒有突如其來的劇烈硬沖，真正拉開差距的節點落在 ${peakMonthStr} 的主動推進，以及 ${cautionMonthStr} 是否穩得住節奏。`,
            `原局與 ${annualGZ} 互動平和，全年勝負不在突發大事，而在你能否抓住 ${peakMonthStr} 順風窗口交出代表作。`,
            `今年屬於自主掌控度高的平順年，把關鍵行動排進 ${peakMonthStr}、守住 ${cautionMonthStr} 底線就能穩步超車。`,
          ]),
    thisYearBestMove: pickPhrase(`${synthSeed}-dig-m`, [
      `把最重要的提案、簽約或人生決定優先排在 ${peakMonthStr}，實作上緊扣「${annualPlainScene.advice}」；遇到 ${cautionMonthStr} 時改採保守檢核，不做衝動承諾。`,
      `善用 ${peakMonthStr} 放大「${xiCharge.metaphor}」優勢，並落實「${annualPlainScene.advice}」；逢 ${cautionMonthStr} 則減量降噪、先守現金流。`,
      `今年最高勝率的節奏是：在 ${peakMonthStr} 主動出擊並貫徹「${annualPlainScene.advice}」，同時於 ${cautionMonthStr} 替重要決策留足 48 小時冷靜期。`,
    ]),
    pacingCalibration: {
      isDamped: dampingProfile.isDamped,
      dampingFactor: dampingProfile.dampingFactor,
      ...composePacingCalibrationCopy({
        seed: `${synthSeed}-pace`,
        isDamped: dampingProfile.isDamped,
        dampingFactor: dampingProfile.dampingFactor,
        pressureFlags: dampingProfile.pressureFlags,
        peakMonthStr,
      }),
    },
    jargonTranslations: composePlainJargonTranslations({
      seed: `${synthSeed}-jg`,
      dmGan: dm.gan,
      dmElement: dm.element,
      dmStrengthLabel: dm.strengthLabel,
      dmStrengthScore: dm.strengthScore,
      dmStrong,
      xiYong: dm.xiYong,
      jiShen: dm.jiShen,
      xiMetaphor: xiCharge.metaphor,
      xiRecharge: xiCharge.recharge,
      jiDrain: jiCharge.drain,
      targetYear,
      annualGZ,
      annualGanTenGod,
      collisionSeverity: annualCollision.severityLevel,
      collisionBadge: getTransitTensionProfile(annualCollision.severityLevel).badgeLabel,
      collisionTrigger: annualCollision.primaryTrigger,
      annualScene: annualPlainScene.scene,
      annualAdvice: annualPlainScene.advice,
      topOverlayPalace: topOverlay?.palaceName,
      topOverlaySeverity: topOverlay?.severity,
      yearlyPalace: ziwei.targetYearInfo.yearlyPalace,
      pressureScore,
    }),
    peakTransitionYear: peakRoadmapNode
      ? {
          year: peakRoadmapNode.year,
          ganZhi: peakRoadmapNode.ganZhi,
          score: peakRoadmapNode.eventActivationScore ?? 55,
          badge: peakRoadmapNode.collisionBadge || "關鍵轉折年",
          plainSummary: peakRoadmapNode.plainYearStory || peakRoadmapNode.actionFocus,
        }
      : undefined,
  };

  const realLifeCalibration = buildRealLifeCalibrationReport({
    bazi,
    ziwei,
    targetYear,
    annualGanZhi: annualGZ,
    annualGanTenGod,
    annualZhiTenGod,
  });

  return {
    overallScore,
    overallGrade,
    archetypeTitle: `${dmMeta.title}・${dm.patternName}`,
    poeticCouplet: [coupletLine1, coupletLine2],
    currentPhaseTag,
    currentPhaseSummary,
    currentDaYunBrief,
    radarAxes,
    chapters,
    coreStrengths,
    riskGuardrails,
    actionPlaybook,
    luckyElementsGuide,
    annualPanorama,
    proStrategicDossier,
    honestVerdict,
    phaseDeepDossier,
    schoolConflictReport,
    temporalLayerNarrative,
    fourActNarrative,
    plainLanguageDigest,
    realLifeCalibration,
    plainTextBrief: sanitizeJoinPunctuation(enrichedPlainTextBrief.replace(/。。+/g, "。")),
    ...(() => {
      const provenanceBundle = buildCrossVerificationProvenance({
        bazi,
        qimen,
        western: {
          sunSign: natalChart.sunSign,
          sunElement: "",
          ascendantApprox: natalChart.ascendantSign,
          modality: "",
          keyTrait: "",
          transitNote: "",
        },
        vedicNakshatra,
        overallResonanceScore,
      });
      return {
        ...provenanceBundle,
        provenanceCitations: composeProvenanceCitations(provenanceBundle.provenance),
      };
    })(),
  };
}
