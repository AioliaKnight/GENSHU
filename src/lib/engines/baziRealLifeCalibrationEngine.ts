import { fnv1a32 } from "../utils/mathCore";
import { getTransitTensionProfile } from "../data/siteWideLexiconDB";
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

function hashVariantIndex(seed: string, length: number): number {
  return fnv1a32(seed) % Math.max(1, length);
}

function pickEditorial(seed: string, variants: string[]): string {
  return variants[hashVariantIndex(seed, variants.length)].replace(/。。+/g, "。");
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
  const chartSeed = `${pillars.map((p) => p.ganZhi).join("")}-${dm.gan}-${targetYear}-${annualGanZhi}`;
  const dmTag = `${dm.gan}${dm.element}日主`;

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
      const dayRels = daySlot ? daySlot.relations.filter((r) => r !== "無") : [];
      const triggerText = [
        dayRels.length > 0
          ? `日柱(${dayP.ganZhi})見「${dayRels.join("、")}」`
          : `日支${dayP.zhi}無直接硬沖`,
        spouseOv ? `紫微夫妻宮【${spouseOv.severity}】` : "",
      ]
        .filter(Boolean)
        .join("＋");
      const dayRelTag = dayRels[0] || `${dayP.zhi}宮牽動`;
      const isHardMar = hasHard(daySlot?.relations) || spouseOv?.severity === "高壓疊忌";
      const isHarmMar = hasHarmony(daySlot?.relations) || spouseOv?.severity === "雙祿共振";
      return {
        key: "marriageHome",
        label: "婚戀分合與住居調整",
        score,
        level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",
        phenomenon: isHardMar
          ? pickEditorial(`${chartSeed}-mar-h`, [
              `${targetYear} 年日柱 ${dayP.ganZhi} 逢「${dayRelTag}」，親密關係、長期合作或住居安排容易浮現積累已久的分歧，進入必須重談分工或換軌的時刻。`,
              `對 ${dmTag} 而言，今年 ${annualGanZhi} 引動日支 ${dayP.zhi} 張力，伴侶互動、租購搬遷或生活步調容易出現拉扯，過去迴避的議題會被推上檯面。`,
              `今年夫妻宮與日柱 ${dayP.ganZhi} 同步承壓，感情與居家層面較易面臨立場校準、空間變動或重新確認彼此邊界的考驗。`,
            ])
          : isHarmMar
          ? pickEditorial(`${chartSeed}-mar-g`, [
              `今年 ${annualGanZhi} 與日柱 ${dayP.ganZhi} 氣場呼應，在感情升溫、同居承諾或生活空間升級上順風較多，關係推進比平常容易落地。`,
              `${dmTag} 今年在親密互動與居家佈局上收穫合祿助力，適合把曖昧明朗化、推進共居計畫或改善日常居住品質。`,
              `日支 ${dayP.zhi} 得流年「${annualZhiTenGod}」柔和牽動，今年與伴侶或核心夥伴的默契度提升，共同決策阻力明顯縮小。`,
            ])
          : pickEditorial(`${chartSeed}-mar-n`, [
              `日柱 ${dayP.ganZhi} 在 ${targetYear} 年未見劇烈沖克，感情與居家層面維持既定步調，重在穩定溝通與共同生活習慣的維護。`,
              `今年 ${annualGanZhi} 對日支 ${dayP.zhi} 干擾偏低，親密關係與住居環境屬於細水長流的日常經營期，無須預設戲劇化波動。`,
              `${dmTag} 今年在婚戀與居家軸線節奏平穩，適合把心思放回共同財務透明度與日常陪伴品質。`,
            ]),
        trigger: triggerText,
        action: isHardMar
          ? pickEditorial(`${chartSeed}-mar-ah`, [
              `針對日柱 ${dayP.ganZhi} 的變動窗口，重大承諾前先把金錢、作息與家務分工講在前面，避免情緒上頭時做出草率決定。`,
              `今年處理伴侶或合夥歧見宜「先降溫、再寫共識」，把居住與開銷責任條列清楚，能省去八成反覆內耗。`,
              `遇分歧時避免翻舊帳或冷戰拖延，先就單一生活痛點做小幅試點調整，反倒容易化解張力。`,
            ])
          : pickEditorial(`${chartSeed}-mar-ag`, [
              `趁日支 ${dayP.zhi} 氣場平順，主動安排共同旅行、空間微改造或長線生活藍圖，讓日常默契持續加溫。`,
              `把每週固定的二人對話或家庭儀式排進日程，用穩定的陪伴感放大今年的關係紅利。`,
              `適合在 ${targetYear} 年建立更清晰的家庭共同帳戶或生活節奏，讓感情成為事業背後的穩定支點。`,
            ]),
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
      const yrRels = yearSlot ? yearSlot.relations.filter((r) => r !== "無") : [];
      const triggerText = [
        yrRels.length > 0
          ? `年柱(${yearP.ganZhi})見「${yrRels.join("、")}」`
          : `年柱${yearP.ganZhi}平穩`,
        parentsOv ? `紫微父母宮【${parentsOv.severity}】` : "",
      ]
        .filter(Boolean)
        .join("＋");
      const isHardFam = hasHard(yearSlot?.relations) || parentsOv?.severity === "高壓疊忌";
      return {
        key: "familyElders",
        label: "長輩健康與原生家庭",
        score,
        level: score >= 68 ? "高度有感" : score >= 50 ? "中度牽動" : "平穩觀察",
        phenomenon: isHardFam
          ? pickEditorial(`${chartSeed}-fam-h`, [
              `${targetYear} 年年柱 ${yearP.ganZhi} 受歲運牽動，較容易因父母長輩的身體照護、家族事務或家中財務協調而分散心力與時間。`,
              `今年流年 ${annualGanZhi} 觸及原生家庭軸線，長輩健康作息、居家修繕或跨代溝通議題容易成為你額外的牽掛。`,
              `對 ${dmTag} 而言，今年父母宮與年柱 ${yearP.ganZhi} 訊號偏緊，家族責任分工或長輩體力變化需要你提早介入關心。`,
            ])
          : pickEditorial(`${chartSeed}-fam-n`, [
              `年柱 ${yearP.ganZhi} 在 ${targetYear} 年氣場平穩，原生家庭與長輩層面整體尚無突發硬沖，保持定期聯絡與關心即可。`,
              `今年流年 ${annualGanZhi} 與父母宮互動溫和，家族事務多屬例行往來，正常維繫探望頻率就能讓彼此安心。`,
              `原生家庭軸線今年維持穩定節奏，${dmTag} 可把主要精力安心放在自身事業與生活進度上。`,
            ]),
        trigger: triggerText,
        action: isHardFam
          ? pickEditorial(`${chartSeed}-fam-ah`, [
              `建議替長輩提前安排年度例行健檢，並先和手足講好照護分工與費用的支援原則，避免臨時手忙腳亂。`,
              `面對家中事務宜主動建立緊急聯絡與預算預案，把關心落實在具體檢查與陪伴，而非事後焦慮。`,
              `溝通原生家庭議題時先聽長輩真實擔憂再給方案，並替自己保留喘息邊界，才能長久穩妥承擔。`,
            ])
          : pickEditorial(`${chartSeed}-fam-ag`, [
              `利用節日主動探望與傾聽，順手協助整理長輩的日常醫療與保險資訊，把預防工作做在前面。`,
              `保持固定電話或聚餐節奏，在平順年份累積家族互信，未來有大事時協調起來會格外順手。`,
              `把關心化成實際小事（如陪同健檢或改善居家安全動線），既不耗神又能穩住家庭後盾。`,
            ]),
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
            ? pickEditorial(`${chartSeed}-wea-h`, [
                `${targetYear} 年流年走「${annualGanTenGod}×${annualZhiTenGod}」，容易遇到額外開銷、人情週轉、熟人邀約合夥或高報酬誘因，帳面流動與實際留存易出現落差。`,
                `對 ${dmTag} 而言，今年財務面暗藏「看得到流水、留不住淨利」的考驗，合夥分潤不清或衝動加碼特別容易吃掉安全墊。`,
                `今年財帛與現金流軸線波動升高，親友借貸、跨界試水溫或臨時大額支出較頻繁，必須提高帳務紀律。`,
              ])
            : pickEditorial(`${chartSeed}-wea-n`, [
                `${targetYear} 年「${annualGanTenGod}」結構對你的現金流相對可控，按既有預算與儲蓄比例執行即可維持安全邊際。`,
                `今年財務面較少突發破財訊號，${dmTag} 適合以穩健累積、優化固定支出與定期定額為核心步調。`,
                `流年 ${annualGanZhi} 財星走勢平實，只要不盲目跟風陌生標的，本業收入與儲蓄水位都能穩步墊高。`,
              ]),
        trigger: triggerText,
        action:
          score >= 58
            ? pickEditorial(`${chartSeed}-wea-ah`, [
                `今年嚴守「不作保、不口頭合夥、不碰看不懂的高報酬項目」，凡超過月收入三成的支出強制留 48 小時冷靜期。`,
                `先把 6 個月緊急預備金鎖進獨立帳戶，所有合作出資一律先看白紙黑字權責與退場條款再談情面。`,
                `每月固定對帳一次，針對「${annualGanTenGod}」帶來的額外開銷先設上限，守住本金就是今年最賺的投資。`,
              ])
            : pickEditorial(`${chartSeed}-wea-ag`, [
                `維持現金預備金水位，把多餘盈餘優先投入低風險或自己長期熟悉的專業領域，靠複利拉開差距。`,
                `趁今年財務雜訊少，順手盤點訂閱制支出與資產配置比例，讓每一筆現金流都更有方向感。`,
                `採「先存後花」的三帳戶分流，並在喜用旺月檢視本業報價或升薪空間，穩步做厚底倉。`,
              ]),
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
            ? pickEditorial(`${chartSeed}-hlt-h`, [
                `${targetYear} 年工作與心理負荷容易疊加（原局${maxEl}氣 ${Math.round(maxPct)}%），若持續熬夜硬撐，睡眠品質、體力恢復與情緒韌性會明顯下降。`,
                `今年流年壓力指數達 ${ziwei.targetYearInfo.pressureScore}/100，${dmTag} 較容易因為思慮停不下來或責任過重而出現慢性疲勞。`,
                `在「${maxEl}旺／${minEl}弱」與流年節奏交會下，今年身體對作息失衡的容忍度變低，情緒緊繃與過度耗神需提早收煞。`,
              ])
            : pickEditorial(`${chartSeed}-hlt-n`, [
                `${targetYear} 年整體精力狀態可控（壓力值 ${ziwei.targetYearInfo.pressureScore}/100），但仍須避免連續高壓週期忽略基本修復。`,
                `今年身心節律大致平穩，只要留意原局${maxEl}氣偏重帶來的慣性緊繃，體力與專注力都能維持良好水準。`,
                `${dmTag} 今年在健康與情緒軸線風險偏低，維持規律睡眠與飲食節拍即可穩穩續航。`,
              ]),
        trigger: triggerText,
        action:
          score >= 60
            ? pickEditorial(`${chartSeed}-hlt-ah`, [
                `把年度例行健檢、固定運動與就寢底線排進日程，並特別照顧「${ELEMENT_STRESS_MAP[maxEl].organAxis}」；低落時主動找親友或專業人員聊聊。`,
                `每週預留至少兩個「零訊息干擾」的修復時段，減少咖啡因硬撐與深夜滑手機，先把睡眠品質救回來。`,
                `建立「連續三天睡不好就立刻減量工作」的硬規則，搭配溫和有氧與伸展釋放累積壓力。`,
              ])
            : pickEditorial(`${chartSeed}-hlt-ag`, [
                `維持每週固定放鬆與運動頻率，順應「${ELEMENT_STRESS_MAP[maxEl].organAxis}」保養重點，預防長期累積型疲勞。`,
                `趁壓力平緩期養成穩定喝水、散步與早睡習慣，替未來高負荷年份預存體能本錢。`,
                `每天保留 20 分鐘離線放空時間，讓思緒與身體定期歸零，專注力自然更持久。`,
              ]),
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
      const monthRels = monthSlot ? monthSlot.relations.filter((r) => r !== "無") : [];
      const triggerText = [
        natalHasPostHorseClash ? `驛馬(${transitBranch})沖動原局` : isPostHorseYear ? `流年見驛馬(${transitBranch})` : "",
        monthRels.length > 0
          ? `月柱(${monthP.ganZhi})見「${monthRels.join("、")}」`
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
            ? pickEditorial(`${chartSeed}-car-h`, [
                `${targetYear} 年月柱 ${monthP.ganZhi} 與遷移動能同步抬頭，職務調整、轉職面試、跨城出差、搬遷或接觸異地／海外機會的機率明顯升高。`,
                `對 ${dmTag} 而言，今年 ${annualGanZhi} 帶來明顯的「動中求變」訊號，工作內容重組、跨部門調度或拓展外地市場特別有感。`,
                `今年事業與移動軸線（${annualGanTenGod}）推力偏強，原本停滯的職涯平台容易鬆動，是重新談定位與換跑道的活躍窗。`,
              ])
            : pickEditorial(`${chartSeed}-car-n`, [
                `${targetYear} 年月柱 ${monthP.ganZhi} 氣場安定，職場平台與居住地點以延續為主，適合深耕現有專業與累積可量化作品。`,
                `今年事業與異地變動訊號溫和，${dmTag} 不必急著為了換環境而換工作，先把現有賽道的壁壘與口碑做深最划算。`,
                `流年 ${annualGanZhi} 在職場移動上偏向低噪音穩步推進，專注交付品質與關鍵人脈維繫更能累積後勁。`,
              ]),
        trigger: triggerText,
        action:
          score >= 60
            ? pickEditorial(`${chartSeed}-car-ah`, [
                `提前更新履歷、作品集與備案計畫；任何換軌或遠行前先確認合約權責與 6 個月現金緩衝是否足夠。`,
                `把變動當成談判籌碼而非被動接受：主動接觸跨區專案或外部市場行情，讓自己手握至少兩個選項。`,
                `若面臨組織調整或外派邀約，優先評估「能否放大長期履歷含金量」，再決定是否投入。`,
              ])
            : pickEditorial(`${chartSeed}-car-ag`, [
                `把精力用來打磨不可替代的專業技能與代表作，為下一個換軌窗口做好實力儲備。`,
                `趁平台穩定時建立標準化工作流程與客戶信任，並定期整理年度成果清單備用。`,
                `多觀察所屬產業的下一波趨勢，利用平穩年份完成證照、工具或跨界能力的升級。`,
              ]),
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

  const firstDyLabel = earlyDaYuns[0] ? `${earlyDaYuns[0].startAge}–${earlyDaYuns[0].endAge}歲【${earlyDaYuns[0].ganZhi}】` : "早年大運";
  let learningTag: RealLifeEarlyOriginProfile["learningTag"] = "均衡實務型";
  let learningPlainSummary = "";
  if (wealthBreaksSeal) {
    learningTag = "早熟務實・易受環境牽動";
    learningPlainSummary = pickEditorial(`${chartSeed}-lrn-wbs`, [
      `${dmTag}（${dm.patternName}）在年月結構見「財星制印」傾向，求學期容易受現實壓力、分心或提早接觸社會事務影響，分數未必反映真實聰明度，進職場後反而學得比別人快。`,
      `你從 ${firstDyLabel} 起便帶有務實早熟的學習氣質，純粹象牙塔式的背誦容易讓你坐不住，但只要知識能直接換成解決方案或實際收入，吸收速度立刻翻倍。`,
      `盤面財多牽動印星，早年學業容易因環境變化或興趣轉移而起伏，真正讓你拉開差距的是出社會後的實戰複盤與商業嗅覺。`,
    ]);
  } else if (outputCount >= 2 && sealCount === 0) {
    learningTag = "聰敏實作型（不喜死背）";
    learningPlainSummary = pickEditorial(`${chartSeed}-lrn-out`, [
      `${dmTag}原局食傷充沛，屬於典型的「理解力快、但不愛僵化背誦」類型；傳統填鴨未必最吃香，一旦把知識放進專案實作或創作裡，很快就能做出亮眼成果。`,
      `以 ${monthP.ganZhi} 月令為核心的輸出結構，讓你特別擅長舉一反三與動手拆解問題，從做中學遠比悶頭啃書來得有效率。`,
      `你天生偏向靈活實戰派，對死板規則較容易感到煩悶，但只要找到感興趣的實作場景，自我驅動的鑽研力非常驚人。`,
    ]);
  } else if (sealCount >= 2 && earlyFavCount >= 1) {
    learningTag = "體系深耕型（利證照與進修）";
    learningPlainSummary = pickEditorial(`${chartSeed}-lrn-seal`, [
      `${dmTag}印星有力且 ${firstDyLabel} 有支撐，很適合在有明確架構與方法論的領域裡層層累積，考取專業證照、進修深造或進入大機構打基礎，長期複利最明顯。`,
      `原局印星厚實配合早年順運，你的理解深度與歸納整理能力突出，系統化學習與名師指導最能把你的底盤實力放大。`,
      `你的優勢在於能沉住氣把複雜體系吃透，在學術進修、專業執照或高門檻技術領域，越往後走壁壘越高。`,
    ]);
  } else {
    learningTag = "均衡實務型";
    learningPlainSummary = pickEditorial(`${chartSeed}-lrn-bal`, [
      `${dmTag}（${dm.patternName}）的學習模式兼具理解力與務實感，遇到真正能派上用場的主題會特別投入，最適合「邊做邊學＋補強關鍵理論」的雙軌路線。`,
      `從 ${firstDyLabel} 的節奏來看，你既能吸收結構化知識、也看重實務落地，只要目標明確，進修證照與跨領域自學都能穩步交出成績。`,
      `你的學習風格偏向實用主義，在 ${monthP.ganZhi} 月令的底色下，把抽象概念轉化成手邊可執行的步驟，是你進步最快的方式。`,
    ]);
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
      ? pickEditorial(`${chartSeed}-org-sup`, [
          `年柱 ${yearP.ganZhi} 與 ${firstDyLabel} 整體支撐感較足，成長過程中通常能獲得一定程度的家庭照顧或資源起步，懂得善用前人經驗會讓你走得更穩。`,
          `早年大運與年月宮位相對和緩，你在起步階段較少被迫單打獨鬥，若能把這份安穩轉化為長期專業積累，中年後後勁極強。`,
          `原生環境為 ${dmTag} 提供了不錯的基本安全網，家人或師長在關鍵節點多能給予實質建議或支援。`,
        ])
      : originSupportLevel === "早年自力型"
      ? pickEditorial(`${chartSeed}-org-self`, [
          `年柱 ${yearP.ganZhi} 與 ${firstDyLabel} 較帶磨練感，成長期可能較早體會現實壓力、需要靠自己獨立做決定或提早分擔責任，但也因此練出比同齡人更紮實的韌性。`,
          `你的起步盤面偏向白手打底，資源多半要靠自己一步步掙來；雖然早年少了一些捷徑，卻讓你對風險與人性有更清醒的判斷力。`,
          `早年運勢考驗較多，促使 ${dmTag} 很早就學會靠自身本事站穩腳跟，這種「不靠別人也能活得好」的底氣是你中年後最大的資產。`,
        ])
      : pickEditorial(`${chartSeed}-org-mid`, [
          `年柱 ${yearP.ganZhi} 與 ${firstDyLabel} 呈現務實普通、得靠自己一步步爭取資源的節奏，不靠運氣暴衝，而是靠中長期累積慢慢拉開距離。`,
          `原生家庭與早年環境屬於有溫飽、但想往上躍升仍須靠自己拼搏的格局，穩健打好專業底子比追求一步登天更適合你。`,
          `成長過程兼有支持與考驗，對 ${dmTag} 而言，把家裡教會的踏實習慣加上自己後天拓展的視野，最容易走出一條穩步上升的路。`,
        ]);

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
    triggerReasons.push(`流年觸發${getTransitTensionProfile(annualCollision.severityLevel).badgeLabel}（${annualCollision.primaryTrigger}）`);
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

  const spouseStarLabel =
    (spousePalace?.majorStars || []).map((s) => s.name).join("・") || "空宮借星";
  if (tensionScore >= 4) {
    quadrant = "高張力分合防線";
    realitySummary = pickEditorial(`${chartSeed}-mq-4`, [
      `日柱 ${dayP.ganZhi} 疊合夫妻宮【${spouseStarLabel}】張力偏高（${tensionScore}/7），關係容易出現期待落差、冷戰拉扯或強烈的情緒消耗；與其硬湊配合，不如先學會分辨哪些關係值得長留。`,
      `對 ${dmTag} 而言，原局與流年在親密軸線上較易觸發立場碰撞，感情若缺乏清楚邊界與分工，很容易在反覆試探中磨損信任。`,
      `盤面感情張力訊號明確（夫妻宮 ${spouseStarLabel}），你對關係的真實度與界線感要求極高，勉強維持表面和平反而會讓彼此更快倦怠。`,
    ]);
    keyPitfall = pickEditorial(`${chartSeed}-mp-4`, [
      `${dmTag}最容易踩的坑是「為了不孤單而委屈忍讓，或吵架時把積壓已久的舊帳一次引爆」。`,
      `日支 ${dayP.zhi} 遇張力時，需提防在情緒高點急著下最後通牒，或在價值觀不合時抱著「對方以後會改」的幻想硬撐。`,
      `夫妻宮【${spouseStarLabel}】最常耗損能量的模式是「表面冷處理、內心不斷扣分」，等到終於開口時雙方早已失去修復耐心。`,
    ]);
    bestAction = pickEditorial(`${chartSeed}-ma-4`, [
      `以喜用【${dm.xiYong[0] || dm.element}】為節奏錨點，保持經濟與生活圈獨立，重要關係先看對方遇事處理方式，有爭議就用具體約定確認。`,
      `針對日柱 ${dayP.ganZhi} 的互動特質，把共同財務、居住安排與衝突冷卻機制提前談妥，讓關係建立在可靠規則上。`,
      `挑選伴侶時優先看「情緒穩定度與溝通誠意」而非一時心動，並替自己保留不被干擾的獨處充電時間。`,
    ]);
  } else if (spouseStarCount === 0 || (spousePalace && spousePalace.majorStars.length === 0)) {
    quadrant = "獨立晚婚型";
    realitySummary = pickEditorial(`${chartSeed}-mq-late`, [
      `日柱 ${dayP.ganZhi} 配合配偶星偏隱或夫妻宮【${spouseStarLabel}】，你的感情線本來就不是「越早穩定越好」的類型，需要較多個人空間與自我探索，太早定下來反而容易覺得被綁住。`,
      `${dmTag} 在情感上重視精神契合與生活自主權，晚一點進入長期承諾反而更能看清自己真正適合什麼樣的相處模式。`,
      `你的感情節奏偏向「先把自己活得精彩、再迎接對的人」，過早配合外界時間表容易選到頻率不對的對象。`,
    ]);
    keyPitfall = pickEditorial(`${chartSeed}-mp-late`, [
      `${dmTag}最容易踩的坑是「受長輩或同儕進度影響，在還沒搞懂自己要什麼時勉強妥協」。`,
      `日支 ${dayP.zhi} 慣於獨立處理所有事，需留意遇到合拍對象時不自覺把人推在心門外，錯過升溫時機。`,
      `夫妻宮【${spouseStarLabel}】容易陷入「要嘛完全不碰感情、要嘛一時孤單就匆忙答應」的兩極節奏。`,
    ]);
    bestAction = pickEditorial(`${chartSeed}-ma-late`, [
      `把重心放在建立穩定的生活質感與興趣社群，反而容易在成熟後遇到尊重彼此邊界的伴侶。`,
      `遇到欣賞的對象時，練習主動分享一小部分真實想法與生活近況，讓對方有機會走進你的節奏。`,
      `不拿別人的婚姻時間表當標準，以「在一起是否比獨處更自在踏實」作為唯一篩選尺。`,
    ]);
  } else if (tensionScore >= 2) {
    quadrant = "現實磨合型";
    realitySummary = pickEditorial(`${chartSeed}-mq-2`, [
      `日柱 ${dayP.ganZhi} 搭夫妻宮【${spouseStarLabel}】基礎不差，但互動上偏向務實考驗——金錢觀、生活作息、家務分工或原生家庭習慣，都是需要花時間反覆校準的課題。`,
      `對 ${dmTag} 而言，感情真正的分水嶺不在浪漫期，而在進入柴米油鹽與共同決策後，彼此願不願意把差異攤開來商量。`,
      `你的親密結構屬於「越磨越合拍」的現實派：前期偶有觀念拉鋸屬正常現象，只要溝通機制建立起來，關係反而比純激情型更耐走。`,
    ]);
    keyPitfall = pickEditorial(`${chartSeed}-mp-2`, [
      `${dmTag}最容易踩的坑是「覺得對方應該要懂我，不講明白卻默默累積不滿」。`,
      `日支 ${dayP.zhi} 在工作忙碌時易把情緒帶回家，需提防為了省事直接替對方做決定而引發隱性反彈。`,
      `夫妻宮【${spouseStarLabel}】最常起摩擦的地方往往落在生活細節與消費習慣長期沒對齊，反倒少在原則大事。`,
    ]);
    bestAction = pickEditorial(`${chartSeed}-ma-2`, [
      `針對日柱 ${dayP.ganZhi} 的磨合步調，每季找一次平靜的時間盤點彼此需求與共同開銷，用具體協調取代暗中猜測。`,
      `把家務與財務劃分成「各自負責區」與「共同決策區」，減少重複溝通的摩擦力。`,
      `意見不同時先複述一次對方的核心考量再提解法，能大幅縮短磨合期。`,
    ]);
  } else {
    quadrant = "務實互助型";
    realitySummary = pickEditorial(`${chartSeed}-mq-0`, [
      `日柱 ${dayP.ganZhi} 與夫妻宮【${spouseStarLabel}】底盤平穩長線，你不追求劇烈戲劇化火花，更看重誠信、生活陪伴與彼此在事業或家庭上的實質互助。`,
      `${dmTag} 的感情結構溫和而可靠，細水長流的信任感與日常並肩作戰的踏實度，是你最能長久幸福的核心條件。`,
      `盤面感情張力低（${tensionScore}/7），代表你在親密關係裡較容易建立穩定節奏，伴侶往往能成為你生活與職場的長期盟友。`,
    ]);
    keyPitfall = pickEditorial(`${chartSeed}-mp-0`, [
      `${dmTag}最容易踩的坑是「穩定久了忘了經營儀式感，把另一半的付出當成理所當然」。`,
      `日支 ${dayP.zhi} 走平順節奏時，需留意把對話縮減成只剩日常瑣事與行程回報，少了情感交流。`,
      `夫妻宮【${spouseStarLabel}】太習慣維持和氣時，偶爾會把小委屈藏起來不說，久了反而拉遠心理距離。`,
    ]);
    bestAction = pickEditorial(`${chartSeed}-ma-0`, [
      `順著日支 ${dayP.zhi} 的踏實氣場，保持固定的二人約會與傾聽習慣，定期具體肯定對方的付出，這會是你最強的長期後盾。`,
      `每年替兩人安排一到兩次脫離日常瑣事的小旅行或共同新體驗，替穩定的關係持續注入新鮮感。`,
      `在事業忙碌期仍保留睡前 15 分鐘無手機聊天時段，讓彼此始終知道對方心裡的近況。`,
    ]);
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
  const topDomLabel = sortedDomains[0]?.label || "核心生活領域";
  const dyTag = currentDaYun ? `大運【${currentDaYun.ganZhi}】` : "現行大運";
  const antiDramaNote = isCalmBaselineYear
    ? pickEditorial(`${chartSeed}-ad-calm`, [
        `${targetYear}（${annualGanZhi}）在 ${dyTag} 下屬於「平順日常基準年」——八字未見明顯變動或劇烈沖擊、紫微亦無高壓疊宮，變化多來自日常累積與自主選擇，專心顧好本業、現金流與作息就是最穩的贏法。`,
        `對 ${dmTag} 而言，${targetYear} 年沒有突發硬沖干擾，整體屬可控的常態推進期；不必替自己腦補戲劇化危機，把注意力放在「${topDomLabel}」的穩健優化最划算。`,
        `${targetYear}（${annualGanZhi}・${annualGanTenGod}）外部噪音偏低，主動權掌握在你手裡，按部就班守住健康節律與核心產出就能穩步拉開差距。`,
      ])
    : pickEditorial(`${chartSeed}-ad-act`, [
        `${targetYear}（${annualGanZhi}）在 ${dyTag} 交會處確有明確歲運引動（八字${getTransitTensionProfile(annualCollision.severityLevel).badgeLabel}${hasHighOverlay ? " × 紫微高壓疊忌" : ""}），建議優先針對「${topDomLabel}」提前做現實預案，其餘未上榜領域維持平常心即可。`,
        `今年對 ${dmTag} 屬於有感調整之年（${getTransitTensionProfile(annualCollision.severityLevel).plainTitle}），能量最集中在「${topDomLabel}」；提前留好時間與財務緩衝，就能把外在變動轉成主動換軌的契機。`,
        `${targetYear}（${annualGanZhi}）觸發明確現實事件訊號，重點聚焦在排名前列的「${topDomLabel}」，把關鍵決定做在前頭，其餘雜訊不必過度放大。`,
      ]);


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
