import type {
  BaziResult,
  ElementName,
  RealLifeAnnualDomainItem,
  RealLifeBaselineProfile,
  RealLifeCalibrationReport,
  RealLifeEarlyOriginProfile,
  RealLifeElementStressAlert,
  RealLifeMarriageQuadrantProfile,
  ZiWeiResult,
} from "../types";
import { analyzeBaziBranchInteractions, computeTransitNatalCollisions } from "./baziInteractionsEngine";
import { analyzeZiWeiFlyingStarMaster } from "./ziweiFlyingStarMasterEngine";

/**
 * BaziQA 2022–2026 Real-Life Calibration Engine (v12.41 · Zero-LLM Deterministic)
 *
 * Addresses the remaining >70% real-world dimensions observed across all 200 questions
 * in BaziQA 2022–2026 (45 real charts):
 * 1. Event-Given-Year Reverse Classifier (40 Qs, 20%): ranks the top real-life domains
 *    most likely to be triggered in targetYear (health/elders, marriage/home, wealth/debt,
 *    career/mobility, mood/overload).
 * 2. Early-Life DaYun (0–24) × Origin & Learning Style Analyzer (30 Qs, 15%): separates
 *    early luck from current adult luck; evaluates Seal clarity vs Wealth-breaks-Seal,
 *    Output fluency ("聰敏不讀書"), and Father/Mother star support.
 * 3. Five-Element Imbalance × Transit Trigger Stress Alert: flags excess (>=42%) or
 *    scarcity (<=6%) amplified by L2/L3 collisions or Owl-Stealing-Food (non-medical).
 * 4. 4-Quadrant Marriage Reality Classifier (26 Qs, 13%): avoids overly rosy defaults by
 *    distinguishing 務實互助型 / 獨立晚婚型 / 現實磨合型 / 高張力分合防線.
 */

const POST_HORSE_BRANCHES = new Set(["寅", "申", "巳", "亥"]);
const ELEMENTS: ElementName[] = ["木", "火", "土", "金", "水"];

const ELEMENT_STRESS_MAP: Record<
  ElementName,
  {
    organAxis: string;
    excessNote: string;
    deficiencyNote: string;
    resetAction: string;
  }
> = {
  木: {
    organAxis: "肝膽與筋目疏泄",
    excessNote: "木氣偏旺時，念頭與企劃容易停不下來，也較常因直率或急躁產生摩擦。",
    deficiencyNote: "木氣偏弱時，容易缺乏推進動能或卡在反覆猶豫、難以踏出第一步。",
    resetAction: "安排規律戶外步行、拉伸放鬆肩頸，並把複雜目標拆成每週單一任務。",
  },
  火: {
    organAxis: "心脈與睡眠節律",
    excessNote: "火氣偏旺時，情緒升溫快、神經容易緊繃，長期透支易出現睡眠淺與焦躁。",
    deficiencyNote: "火氣偏弱時，表達與熱情較慢熱，容易把疲倦或低落悶在心裡不說。",
    resetAction: "建立固定就寢時間、睡前降低螢幕刺激，白天多接觸自然光維持節律。",
  },
  土: {
    organAxis: "脾胃與代謝消化",
    excessNote: "土氣偏旺時，思慮容易反覆打轉、把別人的責任往身上攬而造成沉重感。",
    deficiencyNote: "土氣偏弱時，生活與財務容易缺乏穩定支點，變動期間更易感到焦慮。",
    resetAction: "維持三餐與作息固定、定期整理居住與財務帳目，用可視秩序安撫思緒。",
  },
  金: {
    organAxis: "肺系呼吸與皮膚",
    excessNote: "金氣偏旺時，標準過高、容易對自己與他人過度苛求，精神長期處於緊繃。",
    deficiencyNote: "金氣偏弱時，遇到取捨容易心軟拖延，難以果斷設立人際與時間邊界。",
    resetAction: "每週列出「停止清單」主動減負，並練習用溫和而明確的句型說不。",
  },
  水: {
    organAxis: "腎系體力與恢復",
    excessNote: "水氣偏旺時，思緒流動過快、容易過度聯想未來風險，進而耗損專注與體力。",
    deficiencyNote: "水氣偏弱時，容易越忙越僵硬、忽略留白與補充精力，久了產生耗竭感。",
    resetAction: "保留每天 20 分鐘離線安靜時段，定期補水與進行低強度有氧活動。",
  },
};

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function getAllTenGods(bazi: BaziResult): string[] {
  const gods: string[] = [];
  bazi.pillars.forEach((p, idx) => {
    if (idx !== 2 && p.tenGod) gods.push(p.tenGod);
    if (Array.isArray(p.hiddenStems)) {
      p.hiddenStems.forEach((h) => {
        if (h.tenGod) gods.push(h.tenGod);
      });
    }
  });
  return gods;
}

export function buildRealLifeCalibrationReport(params: {
  bazi: BaziResult;
  ziwei: ZiWeiResult;
  targetYear: number;
  annualGanZhi: string;
  annualGanTenGod: string;
  annualZhiTenGod: string;
  gender?: "male" | "female";
}): RealLifeCalibrationReport {
  const { bazi, ziwei, targetYear, annualGanZhi, annualGanTenGod, annualZhiTenGod } = params;
  const isFemale =
    params.gender === "female" ||
    bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）";

  const dm = bazi.dayMaster;
  const pillars = bazi.pillars.slice(0, 4);
  const yearP = pillars[0];
  const monthP = pillars[1];
  const dayP = pillars[2];
  const hourP = pillars[3];

  const currentDaYun =
    bazi.daYun.find((d) => targetYear >= d.startYear && targetYear <= d.endYear) ||
    bazi.daYun[0];
  const branchReport = analyzeBaziBranchInteractions(pillars.map((p) => p.zhi));
  const annualCollision = computeTransitNatalCollisions({
    natalPillars: pillars.map((p) => ({ label: p.label, ganZhi: p.ganZhi })),
    dayMasterGan: dm.gan,
    transitGanZhi: annualGanZhi,
    transitLabel: `${targetYear}流年`,
    daYunGanZhi: currentDaYun?.ganZhi,
  });
  const zwFlying = analyzeZiWeiFlyingStarMaster(ziwei);

  const allTenGods = getAllTenGods(bazi);
  const countGod = (names: string[]) => allTenGods.filter((g) => names.includes(g)).length;

  // --- 1. Event-Given-Year Reverse Classifier (Top Domains for targetYear) ---
  const yearSlot = annualCollision.slots.find((s) => s.pillarLabel === "年柱");
  const monthSlot = annualCollision.slots.find((s) => s.pillarLabel === "月柱");
  const daySlot = annualCollision.slots.find((s) => s.pillarLabel === "日柱");
  const hourSlot = annualCollision.slots.find((s) => s.pillarLabel === "時柱");

  const hasHard = (rels?: string[]) =>
    Boolean(rels && rels.some((r) => /沖|刑|伏吟|天剋地沖/.test(r)));
  const hasHarmony = (rels?: string[]) =>
    Boolean(rels && rels.some((r) => /合/.test(r)));
  const activeCountOf = (rels?: string[]) =>
    rels ? rels.filter((r) => r !== "無").length : 0;

  const findOverlay = (name: string) =>
    zwFlying.layeredOverlays.find((o) => o.palaceName === name);

  const spouseOv = findOverlay("夫妻宮");
  const wealthOv = findOverlay("財帛宮");
  const siblingOv = findOverlay("兄弟宮");
  const healthOv = findOverlay("疾厄宮");
  const careerOv = findOverlay("官祿宮");
  const travelOv = findOverlay("遷移宮");
  const parentsOv = findOverlay("父母宮");

  const transitBranch = annualGanZhi[1] || "";
  const isPostHorseYear = POST_HORSE_BRANCHES.has(transitBranch);
  const natalHasPostHorseClash = pillars.some(
    (p) => POST_HORSE_BRANCHES.has(p.zhi) && hasHard(annualCollision.slots.find((s) => s.pillarLabel === p.label)?.relations)
  );
  const owlStealsFood =
    (annualGanTenGod === "偏印" || annualZhiTenGod === "偏印") &&
    countGod(["食神"]) >= 1;
  const biJieRobsWealth =
    ["比肩", "劫財"].includes(annualGanTenGod) || ["比肩", "劫財"].includes(annualZhiTenGod);
  const wealthPressure =
    ["正財", "偏財"].includes(annualGanTenGod) && dm.strengthScore < 46;

  // Compute excess / scarcity for element stress
  const sortedEls = [...ELEMENTS].sort(
    (a, b) => (bazi.elements[b]?.pct ?? 0) - (bazi.elements[a]?.pct ?? 0)
  );
  const maxEl = sortedEls[0];
  const minEl = sortedEls[sortedEls.length - 1];
  const maxPct = bazi.elements[maxEl]?.pct ?? 20;
  const minPct = bazi.elements[minEl]?.pct ?? 20;
  const hasImbalance = maxPct >= 42 || minPct <= 6;

  const annualDomainCandidates: RealLifeAnnualDomainItem[] = [
    (() => {
      const score = clamp(
        34 +
          (hasHard(daySlot?.relations) ? 28 : 0) +
          (hasHarmony(daySlot?.relations) ? 18 : 0) +
          (spouseOv?.severity === "高壓疊忌" ? 22 : spouseOv?.severity === "雙祿共振" ? 16 : 0) +
          (["正財", "偏財", "正官", "七殺"].includes(annualGanTenGod) ? 8 : 0)
      );
      const triggerText = [
        daySlot && activeCountOf(daySlot.relations) > 0
          ? `日柱(${dayP.ganZhi})見「${daySlot.relations.filter((r) => r !== "無").join("、")}」`
          : `日支${dayP.zhi}無直接硬沖`,
        spouseOv ? `紫微夫妻宮【${spouseOv.severity}】` : "",
      ]
        .filter(Boolean)
        .join("＋");
      return {
        key: "marriageHome",
        label: "婚戀分合與住居調整",
        score,
        level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",
        phenomenon:
          hasHard(daySlot?.relations) || spouseOv?.severity === "高壓疊忌"
            ? "今年親密關係、合作夥伴或居住安排容易浮現積累已久的分歧，進入必須重談分工或換軌的時刻。"
            : hasHarmony(daySlot?.relations) || spouseOv?.severity === "雙祿共振"
            ? "今年在感情互動、同居承諾或生活空間升級上順風較多，關係推進比平常容易落地。"
            : "感情與居家層面維持既定步調，重在穩定溝通與共同生活習慣的維護。",
        trigger: triggerText,
        action:
          hasHard(daySlot?.relations) || spouseOv?.severity === "高壓疊忌"
            ? "重大承諾前把金錢、作息與家務分工講在前面，避免情緒上頭時做出草率決定。"
            : "可主動安排共同計畫或改善居家環境，讓日常默契持續加溫。",
      };
    })(),
    (() => {
      const score = clamp(
        30 +
          (hasHard(yearSlot?.relations) ? 26 : 0) +
          (hasHard(monthSlot?.relations) ? 16 : 0) +
          (parentsOv?.severity === "高壓疊忌" ? 20 : 0) +
          (["偏財", "正印", "偏印"].includes(annualGanTenGod) && annualCollision.severityLevel >= 2 ? 12 : 0)
      );
      const triggerText = [
        yearSlot && activeCountOf(yearSlot.relations) > 0
          ? `年柱(${yearP.ganZhi})見「${yearSlot.relations.filter((r) => r !== "無").join("、")}」`
          : `年柱${yearP.ganZhi}平穩`,
        parentsOv ? `紫微父母宮【${parentsOv.severity}】` : "",
      ]
        .filter(Boolean)
        .join("＋");
      return {
        key: "familyElders",
        label: "長輩健康與原生家庭",
        score,
        level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",
        phenomenon:
          hasHard(yearSlot?.relations) || parentsOv?.severity === "高壓疊忌"
            ? "今年較容易因為父母長輩的身體照護、家族事務或家中財務協調而分散心力與時間。"
            : "原生家庭與長輩層面整體尚屬平穩，保持定期聯絡與關心即可。",
        trigger: triggerText,
        action:
          hasHard(yearSlot?.relations) || parentsOv?.severity === "高壓疊忌"
            ? "建議提前替長輩安排例行健檢，並先和手足講好照護與費用的支援原則。"
            : "利用節日主動探望與傾聽，把日常照護的預防工作做在前面。",
      };
    })(),
    (() => {
      const score = clamp(
        28 +
          (biJieRobsWealth ? 22 : 0) +
          (wealthPressure ? 16 : 0) +
          (wealthOv?.severity === "高壓疊忌" || siblingOv?.severity === "高壓疊忌" ? 22 : 0) +
          (annualCollision.severityLevel >= 2 && ["劫財", "比肩", "偏財", "七殺"].includes(annualGanTenGod) ? 14 : 0)
      );
      const triggerText = [
        `流年天干【${annualGanTenGod}】／地支【${annualZhiTenGod}】`,
        wealthOv ? `財帛宮【${wealthOv.severity}】` : "",
        siblingOv ? `兄弟宮【${siblingOv.severity}】` : "",
      ]
        .filter(Boolean)
        .join("＋");
      return {
        key: "wealthDebtRisk",
        label: "財務風控與合夥借貸",
        score,
        level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",
        phenomenon:
          score >= 58
            ? "今年容易遇到額外開銷、人情週轉、熟人邀約合夥或投資誘因，帳面流動與實際留存可能出現落差。"
            : "財務結構相對可控，按既有預算與儲蓄比例執行即可維持安全邊際。",
        trigger: triggerText,
        action:
          score >= 58
            ? "今年嚴守『不作保、不口頭合夥、不碰看不懂的高報酬項目』，重大支出留 48 小時冷靜期。"
            : "維持現金預備金水位，把多餘盈餘優先投入低風險或自己熟悉的領域。",
      };
    })(),
    (() => {
      const score = clamp(
        28 +
          (hasImbalance && annualCollision.severityLevel >= 2 ? 26 : hasImbalance ? 10 : 0) +
          (owlStealsFood ? 20 : 0) +
          (healthOv?.severity === "高壓疊忌" ? 20 : 0) +
          (ziwei.targetYearInfo.pressureScore >= 65 ? 14 : 0) +
          (hasHard(hourSlot?.relations) ? 10 : 0)
      );
      const triggerText = [
        hasImbalance ? `原局${maxEl}${Math.round(maxPct)}%／${minEl}${Math.round(minPct)}%偏枯` : "五行分佈尚均",
        owlStealsFood ? "流年偏印逢食神" : "",
        healthOv ? `疾厄宮【${healthOv.severity}】` : "",
        `流年壓力${ziwei.targetYearInfo.pressureScore}/100`,
      ]
        .filter(Boolean)
        .join("＋");
      return {
        key: "healthMoodStress",
        label: "身心節律與情緒過載",
        score,
        level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",
        phenomenon:
          score >= 60
            ? "今年工作與心理負荷容易疊加，若持續熬夜硬撐，身體疲勞、睡眠品質與情緒韌性會明顯變差。"
            : "整體精力狀態可控，但仍須避免連續高壓時段忽略休息。",
        trigger: triggerText,
        action:
          score >= 60
            ? "把年度例行健康檢查、固定運動與睡眠底線排進日程；低落時主動找親友或專業人員聊聊。"
            : "維持每週固定放鬆與運動頻率，預防長期累積型疲勞。",
      };
    })(),
    (() => {
      const score = clamp(
        30 +
          (natalHasPostHorseClash ? 26 : isPostHorseYear ? 10 : 0) +
          (hasHard(monthSlot?.relations) ? 20 : 0) +
          (careerOv?.severity === "高壓疊忌" ? 14 : careerOv?.severity === "雙祿共振" ? 18 : 0) +
          (travelOv?.severity === "高壓疊忌" || travelOv?.severity === "雙祿共振" ? 14 : 0)
      );
      const triggerText = [
        natalHasPostHorseClash ? `驛馬(${transitBranch})沖動原局` : isPostHorseYear ? `流年見驛馬(${transitBranch})` : "",
        monthSlot && activeCountOf(monthSlot.relations) > 0
          ? `月柱(${monthP.ganZhi})見「${monthSlot.relations.filter((r) => r !== "無").join("、")}」`
          : "",
        careerOv ? `官祿宮【${careerOv.severity}】` : "",
        travelOv ? `遷移宮【${travelOv.severity}】` : "",
      ]
        .filter(Boolean)
        .join("＋") || "職場與移動指標平穩";
      return {
        key: "careerMobility",
        label: "職場換軌與異地移動",
        score,
        level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",
        phenomenon:
          score >= 60
            ? "今年職務調整、轉職面試、跨城出差、搬遷或接觸異地／海外機會的動能明顯升高。"
            : "職場平台與居住地點以延續為主，適合深耕現有專業與累積作品。",
        trigger: triggerText,
        action:
          score >= 60
            ? "提前更新履歷、作品集與備案計畫；變動前先確認合約條款與現金緩衝是否足夠。"
            : "把精力用來提升不可替代的專業技能，為下一個換軌窗口做好準備。",
      };
    })(),
  ];

  const sortedDomains = [...annualDomainCandidates].sort((a, b) => b.score - a.score);

  // --- 2. Early-Life DaYun (0–24) × Learning Style & Family Origin ---
  const earlyDaYuns = bazi.daYun.slice(0, 2);
  const earlyFavCount = earlyDaYuns.filter((d) => d.favorability === "喜用").length;
  const earlyJiCount = earlyDaYuns.filter((d) => d.favorability === "忌神").length;
  const sealCount = countGod(["正印", "偏印"]);
  const outputCount = countGod(["食神", "傷官"]);
  const wealthCount = countGod(["正財", "偏財"]);
  const wealthBreaksSeal =
    sealCount >= 1 && wealthCount >= 2 && bazi.pillars.slice(0, 2).some((p) => ["正財", "偏財"].includes(p.tenGod));

  const earlyDaYunSummary =
    earlyDaYuns.length > 0
      ? `前兩步早年大運（${earlyDaYuns.map((d) => `${d.startAge}–${d.endAge}歲 ${d.ganZhi}[${d.favorability}]`).join(" → ")}）`
      : "早年大運資料尚待排定";

  let learningTag: RealLifeEarlyOriginProfile["learningTag"] = "均衡實務型";
  let learningPlainSummary = "";
  if (wealthBreaksSeal) {
    learningTag = "早熟務實・易受環境牽動";
    learningPlainSummary =
      "你的盤面有『財星制印』傾向，求學階段容易因為現實壓力、興趣分散或過早接觸賺錢／人際事務，導致成績無法完全反映真實聰明度；進社會後反而學得比別人快。";
  } else if (outputCount >= 2 && sealCount === 0) {
    learningTag = "聰敏實作型（不喜死背）";
    learningPlainSummary =
      "你屬於典型的『理解力快、但不愛僵化背誦』類型。傳統填鴨考試未必最吃香，一旦把知識放進實際操作、專案或創作裡，你往往很快就能做出亮眼成果。";
  } else if (sealCount >= 2 && earlyFavCount >= 1) {
    learningTag = "體系深耕型（利證照與進修）";
    learningPlainSummary =
      "印星有力且早年運勢有支撐，你很適合在有明確架構與方法論的領域裡層層累積，考取專業證照、進修深造或進入大機構打基礎，長期複利最明顯。";
  } else {
    learningTag = "均衡實務型";
    learningPlainSummary =
      "你的學習模式兼具理解力與務實感，遇到真正感興趣或能立刻派上用場的主題會特別投入，適合採取『邊做邊學＋補強關鍵理論』的路線。";
  }

  const fatherStarMissingOrWeak = countGod(["偏財"]) === 0 || (yearSlot ? hasHard(yearSlot.relations) : false);
  const motherStarMissingOrWeak = countGod(["正印"]) === 0;
  const originSupportLevel: RealLifeEarlyOriginProfile["originSupportLevel"] =
    earlyFavCount >= 1 && !wealthBreaksSeal && !hasHard(yearSlot?.relations)
      ? "穩定托底型"
      : earlyJiCount >= 1 && (wealthBreaksSeal || fatherStarMissingOrWeak)
      ? "早年自力型"
      : "普通磨練型";

  const originPlainSummary =
    originSupportLevel === "穩定托底型"
      ? "年月柱與早年大運整體支撐感較夠，成長過程中通常能獲得一定程度的家庭照顧或資源起步，懂得善用前人經驗會讓你走得更穩。"
      : originSupportLevel === "早年自力型"
      ? "早年大運與年月結構較帶磨練感，成長期可能較早體會現實壓力、需要靠自己獨立做決定或提早分擔責任，但也因此練出比同齡人更紮實的韌性。"
      : "出身與早年環境多屬於務實普通、得靠自己一步步爭取資源的節奏，不靠運氣暴衝，而是靠中長期累積慢慢拉開距離。";

  const earlyOrigin: RealLifeEarlyOriginProfile = {
    earlyDaYunSummary,
    learningTag,
    learningPlainSummary,
    originSupportLevel,
    originPlainSummary,
    familyStarNote: [
      fatherStarMissingOrWeak
        ? "偏財（父星）偏隱或年柱波動，與父親或長輩男性互動較講究彼此邊界。"
        : "偏財（父星）結構尚穩，與務實理財或長輩資源的連結度較正常。",
      motherStarMissingOrWeak
        ? "正印（母星）較隱，早年較早習慣自己消化情緒與照顧自己。"
        : "正印（母星）有氣，成長過程多帶有重視安全感與照顧的特質。",
    ].join(" "),
  };

  // --- 3. Five-Element Imbalance × Transit Trigger Stress Alert (Non-Medical) ---
  const triggerReasons: string[] = [];
  if (maxPct >= 42) triggerReasons.push(`${maxEl}氣偏旺（${Math.round(maxPct)}%）`);
  if (minPct <= 6) triggerReasons.push(`${minEl}氣極弱（${Math.round(minPct)}%）`);
  if (owlStealsFood) triggerReasons.push("流年見偏印逢食神，易思慮過重");
  if (annualCollision.severityLevel >= 2) {
    triggerReasons.push(`流年觸發 L${annualCollision.severityLevel} 碰撞（${annualCollision.primaryTrigger}）`);
  }
  if (ziwei.targetYearInfo.pressureScore >= 65) {
    triggerReasons.push(`紫微流年壓力偏高（${ziwei.targetYearInfo.pressureScore}/100）`);
  }

  const stressLevel: RealLifeElementStressAlert["stressLevel"] =
    hasImbalance && (annualCollision.severityLevel >= 2 || owlStealsFood || ziwei.targetYearInfo.pressureScore >= 68)
      ? "高"
      : hasImbalance || ziwei.targetYearInfo.pressureScore >= 62 || owlStealsFood
      ? "中"
      : "低";

  const domInfo = ELEMENT_STRESS_MAP[maxEl];
  const weakInfo = ELEMENT_STRESS_MAP[minEl];
  const dualPolaritySummary =
    maxPct >= 42 || minPct <= 6
      ? `雙向體質觀察（並列過旺與偏枯，勿單邊推論）——過旺主耗：${maxEl}（${Math.round(maxPct)}%，對應${domInfo.organAxis}）；偏枯受克：${minEl}（${Math.round(minPct)}%，對應${weakInfo.organAxis}）。`
      : "";
  const elementStress: RealLifeElementStressAlert = {
    stressLevel,
    dominantElement: `${maxEl}（${Math.round(maxPct)}%）`,
    weakestElement: `${minEl}（${Math.round(minPct)}%）`,
    triggerSummary:
      triggerReasons.length > 0
        ? triggerReasons.join("；")
        : "今年五行與流年張力均在平穩範圍內，無明顯偏枯引動。",
    wellnessPlainAdvice:
      maxPct >= 42 && minPct <= 6
        ? `${dualPolaritySummary}${domInfo.excessNote}${weakInfo.deficiencyNote} 建議：${domInfo.resetAction}`
        : maxPct >= 42
        ? `${dualPolaritySummary}${domInfo.excessNote} 建議：${domInfo.resetAction}`
        : minPct <= 6
        ? `${dualPolaritySummary}${weakInfo.deficiencyNote} 建議：${weakInfo.resetAction}`
        : `整體五行結構相對均衡，${domInfo.resetAction}`,
    boundaryNote: "註：此為傳統五行體質傾向與作息節律之非醫療提醒；若持續感到身心不適，請優先尋求合格醫療與心理專業協助。",
  };

  // --- 4. 4-Quadrant Marriage Reality Classifier ---
  const spouseStars = isFemale ? ["正官", "七殺"] : ["正財", "偏財"];
  const spouseStarCount = countGod(spouseStars);
  const spouseMixed = isFemale
    ? countGod(["正官"]) >= 1 && countGod(["七殺"]) >= 1
    : countGod(["正財"]) >= 1 && countGod(["偏財"]) >= 1;
  const dayZhiL23Clash = branchReport.tensions.some(
    (it) => (it.severityLevel ?? 0) >= 2 && (it.branches.includes(dayP.zhi) || /沖|刑/.test(it.kind))
  );
  const spousePalace = ziwei.palaces.find((p) => p.name.includes("夫妻"));
  const spouseSelfJi = zwFlying.outwardSelfHua.some(
    (x) => x.palaceName === "夫妻宮" && x.mutagen === "忌"
  );
  const spouseHeavyStars = Boolean(
    spousePalace?.majorStars.some((s) => ["七殺", "破軍", "貪狼", "巨門", "廉貞"].includes(s.name))
  );

  let tensionScore = 0;
  if (dayZhiL23Clash) tensionScore += 2;
  if (spouseSelfJi) tensionScore += 2;
  if (spouseOv?.severity === "高壓疊忌") tensionScore += 2;
  if (spouseMixed) tensionScore += 1;
  if (spouseHeavyStars) tensionScore += 1;
  if (hasHard(daySlot?.relations)) tensionScore += 1;

  let quadrant: RealLifeMarriageQuadrantProfile["quadrant"] = "務實互助型";
  let realitySummary = "";
  let keyPitfall = "";
  let bestAction = "";

  if (tensionScore >= 4) {
    quadrant = "高張力分合防線";
    realitySummary =
      "原局或流年的感情張力較明確，關係容易出現期待落差、冷戰拉扯或強烈的情緒消耗；與其硬湊配合，不如先學會分辨哪些關係值得長留。";
    keyPitfall = "最容易踩的坑是「為了不孤單而忍讓，或吵架時把所有問題翻舊帳一次引爆」。";
    bestAction = "保持經濟與生活圈獨立，重要關係先看對方遇事處理方式，有爭議就用白紙黑字與具體行為確認。";
  } else if (spouseStarCount === 0 || (spousePalace && spousePalace.majorStars.length === 0)) {
    quadrant = "獨立晚婚型";
    realitySummary =
      "你的感情線本來就不是『越早穩定越好』的類型，通常需要較多個人空間與自我探索；太早定下來反而容易覺得被綁住或頻率不對。";
    keyPitfall = "最容易踩的坑是「受長輩或同儕進度影響，在還沒搞懂自己要什麼時勉強妥協」。";
    bestAction = "把重心放在建立穩定的生活質感與朋友圈，反而容易在成熟後遇到尊重彼此邊界的伴侶。";
  } else if (tensionScore >= 2) {
    quadrant = "現實磨合型";
    realitySummary =
      "感情基礎不差，但互動上偏向務實考驗——金錢觀、生活作息、家務分工或原生家庭習慣，都是需要花時間反覆校準的課題。";
    keyPitfall = "最容易踩的坑是「覺得對方應該要懂我，不講明白卻默默累積不滿」。";
    bestAction = "每季找一次平靜的時間盤點彼此需求與共同開銷，用協調取代猜測，默契會越磨越穩。";
  } else {
    quadrant = "務實互助型";
    realitySummary =
      "你的感情底盤偏向平穩長線，不追求劇烈戲劇化火花，更看重誠信、生活陪伴與彼此在事業或家庭上的實質互助。";
    keyPitfall = "最容易踩的坑是「穩定久了忘了經營儀式感，把另一半的付出當成理所當然」。";
    bestAction = "保持固定的二人約會與傾聽習慣，定期肯定對方的付出，這會是你最強的長期後盾。";
  }

  const marriageReality: RealLifeMarriageQuadrantProfile = {
    quadrant,
    tensionScore,
    realitySummary,
    keyPitfall,
    bestAction,
    basisTags: [
      dayZhiL23Clash ? "日支帶沖刑" : `日支${dayP.zhi}尚穩`,
      spouseStarCount === 0 ? "配偶星偏隱" : spouseMixed ? "配偶星較雜" : "配偶星清朗",
      spouseSelfJi ? "夫妻宮自化忌" : spouseOv ? `夫妻宮${spouseOv.severity}` : "夫妻宮平穩",
    ],
  };

  const hasHighOverlay = zwFlying.layeredOverlays.some((o) => o.severity === "高壓疊忌");
  const isCalmBaselineYear = annualCollision.severityLevel < 2 && !hasHighOverlay;
  const antiDramaNote = isCalmBaselineYear
    ? `${targetYear}（${annualGanZhi}）屬於「平順日常基準年」——八字原局未見劇烈 L2/L3 硬沖、紫微三代亦無高壓疊忌，多數變化來自日常累積與自主選擇，不必為自己腦補戲劇化危機，專心顧好本業、現金流與作息就是最穩的贏法。`
    : `${targetYear}（${annualGanZhi}）確有明確歲運引動訊號（八字 L${annualCollision.severityLevel}${hasHighOverlay ? " × 紫微高壓疊忌" : ""}），上方排序最前的領域值得提前做現實預案，其餘未上榜領域則維持平常心即可。`;


  // 5. Classical 5-Axis Life Baseline Profile (Zero-LLM Deterministic, v12.45)
  const sealCnt = countGod(["正印", "偏印"]);
  const wealthCnt = countGod(["正財", "偏財"]);
  const officialCnt = countGod(["正官", "七殺"]);
  const outputCnt = countGod(["食神", "傷官"]);
  const peerCnt = countGod(["比肩", "劫財"]);

  const mingPalace = ziwei.palaces.find((p) => p.name === "命宮");
  const careerPalace = ziwei.palaces.find((p) => p.name === "官祿宮");
  const wealthPalace = ziwei.palaces.find((p) => p.name === "財帛宮");
  const mingStars = (mingPalace?.majorStars || []).map((s) => s.name);
  const careerStars = (careerPalace?.majorStars || []).map((s) => s.name);
  const wealthStars = (wealthPalace?.majorStars || []).map((s) => s.name);
  const hasShaPoLang = mingStars.some((s) => ["七殺", "破軍", "貪狼"].includes(s));
  const hasJiYueTongLiang = mingStars.some((s) => ["天機", "太陰", "天同", "天梁"].includes(s));
  const hasZiFuWuXiang = mingStars.some((s) => ["紫微", "天府", "武曲", "天相"].includes(s));
  const hasWenStars = [mingPalace, careerPalace, ziwei.palaces.find((p) => p.name === "父母宮")]
    .flatMap((p) => [...(p?.minorStars || []), ...(p?.majorStars || [])])
    .some((s) => ["文昌", "文曲", "天魁", "天鉞"].includes(s.name) || s.mutagen === "科");

  const originTier: RealLifeBaselineProfile["originTier"] =
    earlyOrigin.originSupportLevel === "穩定托底型"
      ? "優渥資源"
      : earlyOrigin.originSupportLevel === "早年自力型"
        ? "自力辛苦"
        : "小康平穩";

  const wealthHasHuaLu = wealthPalace?.majorStars.some((s) => s.mutagen === "祿" || s.mutagen === "權") ?? false;
  const wealthHasHuaJi = wealthPalace?.majorStars.some((s) => s.mutagen === "忌") ?? false;
  const wealthTier: RealLifeBaselineProfile["wealthTier"] =
    dm.strengthScore >= 50 && (wealthCnt >= 2 || wealthHasHuaLu) && !wealthHasHuaJi && peerCnt <= 3
      ? "高資產／創業潛力"
      : (peerCnt >= 3 && dm.strengthScore >= 52) || wealthHasHuaJi || dm.strengthScore < 38
        ? "現金流波動／防負債"
        : "穩健小康／受薪累積";

  const temperamentAxis: RealLifeBaselineProfile["temperamentAxis"] =
    hasShaPoLang || (dm.strengthScore >= 58 && (officialCnt >= 2 || peerCnt >= 2))
      ? "外向果斷／強主見"
      : outputCnt >= 2 && dm.strengthScore >= 44
        ? "靈活交際／創意跳躍"
        : dm.strengthScore < 44 || (sealCnt >= 2 && officialCnt >= 2)
          ? "敏感細膩／內斂承壓"
          : "溫和守成／謹慎務實";

  const careerArchetype: RealLifeBaselineProfile["careerArchetype"] =
    officialCnt >= 2 || hasZiFuWuXiang || careerStars.some((s) => ["紫微", "天相", "太陽", "廉貞"].includes(s))
      ? "體制管理／專業法政"
      : wealthCnt >= 2 || hasShaPoLang || wealthStars.some((s) => ["武曲", "天府", "太陰"].includes(s))
        ? "商業營運／銷售創業"
        : sealCnt >= 2 || hasJiYueTongLiang || hasWenStars
          ? "技術研發／文教研究"
          : "自由彈性／服務溝通";

  const educationTierRank: RealLifeBaselineProfile["educationTierRank"] =
    earlyOrigin.learningTag === "體系深耕型（利證照與進修）" && hasWenStars
      ? 3
      : earlyOrigin.learningTag === "體系深耕型（利證照與進修）" || earlyOrigin.learningTag === "均衡實務型"
        ? 2
        : earlyOrigin.learningTag === "聰敏實作型（不喜死背）"
          ? 1
          : 0;

  const pctEntries = ELEMENTS.map((el) => ({
    element: el,
    percentage: bazi.elements[el]?.pct ?? 20,
    organAxis: ELEMENT_STRESS_MAP[el].organAxis,
  }));
  const sortedByDev = [...pctEntries].sort(
    (a, b) => Math.abs(b.percentage - 20) - Math.abs(a.percentage - 20)
  );
  const topHealthElements: RealLifeBaselineProfile["topHealthElements"] = sortedByDev
    .slice(0, 2)
    .map((x) => ({
      element: x.element,
      organAxis: x.organAxis,
      polarity: x.percentage >= 20 ? "過旺" : "偏枯",
      percentage: x.percentage,
    }));

  const parentPalace = ziwei.palaces.find((p) => p.name === "父母宮");
  const propPalace = ziwei.palaces.find((p) => p.name === "田宅宮");
  const spousePal = ziwei.palaces.find((p) => p.name === "夫妻宮");
  const hasMalefic = (pal: typeof mingPalace) =>
    (pal?.minorStars || []).filter((st) => ["擎羊", "陀羅", "火星", "鈴星", "地空", "地劫"].includes(st.name)).length;
  const hasAuspicious = (pal: typeof mingPalace) =>
    (pal?.minorStars || []).filter((st) => ["左輔", "右弼", "文昌", "文曲", "天魁", "天鉞", "祿存"].includes(st.name)).length;

  const lifeEvidenceScores = {
    originSupport: clamp(
      50 +
        (earlyOrigin.originSupportLevel === "穩定托底型" ? 22 : earlyOrigin.originSupportLevel === "早年自力型" ? -22 : 0) +
        hasAuspicious(parentPalace) * 5 -
        hasMalefic(parentPalace) * 6 +
        (propPalace?.majorStars.some((st) => st.mutagen === "祿" || st.mutagen === "科") ? 10 : 0) -
        (propPalace?.majorStars.some((st) => st.mutagen === "忌") ? 10 : 0)
    ),
    educationAptitude: clamp(
      45 +
        educationTierRank * 12 +
        (hasWenStars ? 12 : 0) +
        Math.min(sealCnt, 3) * 5 -
        (wealthCnt >= 3 && sealCnt >= 1 ? 10 : 0)
    ),
    wealthCapacity: clamp(
      45 +
        (dm.strengthScore >= 50 ? 12 : -8) +
        Math.min(wealthCnt, 3) * 8 +
        (wealthHasHuaLu ? 14 : 0) +
        hasAuspicious(wealthPalace) * 4 -
        (wealthHasHuaJi ? 14 : 0) -
        (peerCnt >= 3 ? 10 : 0)
    ),
    debtRisk: clamp(
      35 +
        (peerCnt >= 3 ? 16 : 0) +
        (wealthHasHuaJi ? 18 : 0) +
        hasMalefic(wealthPalace) * 7 +
        (dm.strengthScore < 40 ? 10 : 0) -
        (wealthHasHuaLu ? 10 : 0)
    ),
    authorityCareer: clamp(
      42 +
        Math.min(officialCnt, 3) * 10 +
        (hasZiFuWuXiang ? 14 : 0) +
        (careerPalace?.majorStars.some((st) => st.mutagen === "權" || st.mutagen === "科") ? 12 : 0) +
        hasAuspicious(careerPalace) * 4
    ),
    entrepreneurship: clamp(
      40 +
        (hasShaPoLang ? 18 : 0) +
        Math.min(outputCnt, 3) * 8 +
        (dm.strengthScore >= 54 ? 10 : -8) +
        (wealthCnt >= 2 ? 8 : 0)
    ),
    marriageStability: clamp(
      68 -
        tensionScore * 10 +
        hasAuspicious(spousePal) * 5 -
        hasMalefic(spousePal) * 6
    ),
    marriageDelayOrSingle: clamp(
      35 +
        (spouseStarCount === 0 ? 28 : 0) +
        (spousePal && spousePal.majorStars.length === 0 ? 16 : 0) +
        (quadrant === "獨立晚婚型" ? 15 : 0)
    ),
    divorceRisk: clamp(
      25 +
        tensionScore * 12 +
        hasMalefic(spousePal) * 7 +
        (spouseSelfJi ? 14 : 0)
    ),
    extroversionAssertiveness: clamp(
      42 +
        (dm.strengthScore >= 54 ? 14 : -10) +
        (hasShaPoLang ? 16 : 0) +
        Math.min(peerCnt + outputCnt, 4) * 5
    ),
    introversionCaution: clamp(
      42 +
        (dm.strengthScore < 46 ? 14 : -8) +
        (hasJiYueTongLiang ? 16 : 0) +
        Math.min(sealCnt, 3) * 7
    ),
  };

  const lifeBaselineProfile: RealLifeBaselineProfile = {
    originTier,
    wealthTier,
    temperamentAxis,
    careerArchetype,
    educationTierRank,
    topHealthElements,
    lifeEvidenceScores,
  };

  return {
    targetYear,
    annualGanZhi,
    isCalmBaselineYear,
    antiDramaNote,
    topTriggeredDomains: sortedDomains.slice(0, 3),
    allDomains: sortedDomains,
    earlyOrigin,
    elementStress,
    marriageReality,
    lifeBaselineProfile,
  };
}
