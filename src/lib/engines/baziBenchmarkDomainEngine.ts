/**
 * GENSHU · 玄樞 — 五年四域流年趨勢推理引擎（事業 × 財運 × 婚姻 × 身心）
 *
 * 嚴格區分「命盤客觀脈絡」與「實務行動建議」，結合《子平真詮》格局、《神峰通考》病藥、
 * 流年十神與地支刑沖合動態，為近五年四領域生成去套版、無內部系統編號的精準判讀。
 *
 * Pure TypeScript engine (zero DOM / Next.js imports; Test #66 Clean DAG compliant).
 */

import type { BaziResult, NatalChartResult, ElementName } from "@/lib/types";
import { auditZipingShenfengCanon } from "@/lib/data/baziZipingShenfengCanonDB";
import { auditHellenisticCanon } from "@/lib/data/astroHellenisticCanonDB";
import { computeBaziFiveSchoolReasoning, type ConfidenceTier } from "@/lib/engines/baziFiveSchoolReasoningEngine";
import { buildDaYunDrilldown } from "@/lib/engines/baziLuckDrilldownEngine";
import { auditTemporalHardRules } from "@/lib/data/baziTemporalHardRulesDB";
import { computeTenGod } from "@/lib/utils/ganZhiCore";

export type BenchmarkDomainKey = "career" | "wealth" | "marriage" | "health";

export interface BenchmarkDomainEntry {
  domain: BenchmarkDomainKey;
  label: string;
  year: number;
  annualGanZhi: string;
  score: number;
  confidenceTier: ConfidenceTier;
  /** 命盤客觀脈絡與原典依據（不含內部規則代碼） */
  factSignals: string[];
  /** 內部稽核用規則編號，不於前台直接渲染 */
  traceableRuleIds: string[];
  /** 該年度該領域專屬白話判讀 */
  verdict: string;
  /** 該年度該領域專屬實務建議 */
  actionGuardrail: string;
  /** 該年度可觀察的生活檢核指標 */
  falsifiableCheck: string;
  /** 時辰口徑或歲運緩衝提醒（無系統代碼） */
  counterfactualDowngrade?: string;
  /** 當年主要大運流年引動摘要 */
  dominantTransitTrigger?: string;
}

export interface BenchmarkDomainLedgerReport {
  targetYear: number;
  candidateYears: number[];
  entriesByYear: Record<number, BenchmarkDomainEntry[]>;
  canonRuleSummary: string;
  promptDigestLines: string[];
}

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

const STEM_ELEMENT: Record<string, ElementName> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const BRANCH_ELEMENT: Record<string, ElementName> = {
  寅: "木", 卯: "木", 巳: "火", 午: "火", 辰: "土", 戌: "土",
  丑: "土", 未: "土", 申: "金", 酉: "金", 亥: "水", 子: "水",
};

const PRODUCES: Record<ElementName, ElementName> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
};
const CONTROLS: Record<ElementName, ElementName> = {
  木: "土", 土: "水", 水: "火", 火: "金", 金: "木",
};
const CONTROLLED_BY: Record<ElementName, ElementName> = {
  木: "金", 火: "水", 土: "木", 金: "火", 水: "土",
};
const PRODUCED_BY: Record<ElementName, ElementName> = {
  木: "水", 火: "木", 土: "火", 金: "土", 水: "金",
};

const BRANCH_CLASH: Record<string, string> = {
  子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅",
  卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳",
};

const BRANCH_HARMONY: Record<string, string> = {
  子: "丑", 丑: "子", 寅: "亥", 亥: "寅", 卯: "戌", 戌: "卯",
  辰: "酉", 酉: "辰", 巳: "申", 申: "巳", 午: "未", 未: "午",
};

const TEN_GOD_CAREER_FLAVOR: Record<string, string> = {
  正官: "重制度考評與正式授權，利爭取職稱晉升與穩健帶隊",
  七殺: "主高壓專案與破局攻堅，適合扛下難題換取關鍵話語權",
  正財: "講究務實績效與流程交付，靠穩定產出累積實績",
  偏財: "偏向市場拓展、跨界談判與商業機會捕捉",
  正印: "利進修認證、建立專業公信力與獲得長輩主管背書",
  偏印: "適合獨立研究、冷門專精或從幕後調整策略方向",
  食神: "靠作品口碑、專業手感與從容節奏自然吸引合作",
  傷官: "利打破舊規、提案創新與強化個人辨識度",
  比肩: "主同儕切磋與自主操盤，適合聚焦單一核心戰場",
  劫財: "團隊協作與外部競爭同步升溫，須先談清功勞與權責",
};

const TEN_GOD_WEALTH_FLAVOR: Record<string, string> = {
  正官: "以本業薪資、合約長約與信用溢價為主要財源",
  七殺: "高報酬伴隨高風險，須先控管下檔再談放大規模",
  正財: "主業現金流與儲蓄紀律是當年最穩定的底盤",
  偏財: "副業、專案獎金或波段機會浮現，見好即收最能留財",
  正印: "適合投資專業能力與長期口碑，為後續報價升級鋪路",
  偏印: "現金流節奏偏慢熱，宜精簡固定開銷、避免冷門投機",
  食神: "透過內容、作品與穩定服務口碑帶動自然進帳",
  傷官: "以創新點子與高辨識度專長拉開定價空間",
  比肩: "分潤與合夥需求增加，先明訂帳目比例最能守財",
  劫財: "易見人情支出、臨時周轉或同業分食，防禦為先",
};

function yearToGanZhi(year: number): { gan: string; zhi: string; gz: string } {
  const offset = ((year - 1984) % 60 + 60) % 60;
  const gan = STEMS[offset % 10];
  const zhi = BRANCHES[offset % 12];
  return { gan, zhi, gz: `${gan}${zhi}` };
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

function stableHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pickBySeed<T>(items: readonly T[], seed: number): T {
  return items[Math.abs(seed) % items.length];
}

function deriveTier(
  consensusTier: ConfidenceTier,
  hasClash: boolean,
  agreementBonus: boolean,
  hourPillarVaries = false
): ConfidenceTier {
  if (consensusTier === "低" && hasClash) return "低";
  if (hourPillarVaries) return "中";
  if (consensusTier === "高" && agreementBonus && !hasClash) return "高";
  return "中";
}

function describeBranchRelation(natalZhi: string, transitZhi: string): "clash" | "harmony" | "fuyin" | "neutral" {
  if (BRANCH_CLASH[natalZhi] === transitZhi) return "clash";
  if (BRANCH_HARMONY[natalZhi] === transitZhi) return "harmony";
  if (natalZhi === transitZhi) return "fuyin";
  return "neutral";
}

export function computeBenchmarkDomainLedger(params: {
  bazi: BaziResult;
  natalChart?: NatalChartResult;
  targetYear: number;
}): BenchmarkDomainLedgerReport {
  const { bazi, natalChart, targetYear } = params;
  const dmGan = bazi.dayMaster.gan;
  const dmEl = bazi.dayMaster.element;
  const xiSet = new Set(bazi.dayMaster.xiYong);
  const jiSet = new Set(bazi.dayMaster.jiShen);
  const monthZhi = bazi.pillars[1]?.zhi || "寅";
  const dayZhi = bazi.pillars[2]?.zhi || "子";
  const chartSeed = stableHash(`${bazi.pillars.map((p) => p.ganZhi).join("-")}-${dmGan}`);

  const fiveSchool = computeBaziFiveSchoolReasoning(bazi);
  const zipingAudit = auditZipingShenfengCanon({
    patternName: bazi.dayMaster.patternName,
    dayMasterStrength: bazi.dayMaster.strengthLabel,
    usefulGods: bazi.dayMaster.xiYong,
    avoidGods: bazi.dayMaster.jiShen,
    monthBranch: monthZhi,
    tenGodSummary: bazi.pillars.map((p) => p.tenGod).join(" "),
  });
  const hellenistic = natalChart
    ? auditHellenisticCanon({
        planets: natalChart.planets,
        ascendantSign: natalChart.ascendantSign,
        ascendantDegree: natalChart.ascendantDegree,
      })
    : null;

  const careerEl = CONTROLLED_BY[dmEl]; // 官殺
  const wealthEl = CONTROLS[dmEl];      // 財星
  const outputEl = PRODUCES[dmEl];      // 食傷
  const resourceEl = PRODUCED_BY[dmEl]; // 印星
  const xiLabel = bazi.dayMaster.xiYong.join("、") || "中和調候";
  const patName = zipingAudit.zipingPattern.patternName;
  const shortSyndrome = zipingAudit.shenfengPrescription.syndromeName.split("（")[0];

  const candidateYears = [targetYear - 2, targetYear - 1, targetYear, targetYear + 1, targetYear + 2];
  const entriesByYear: Record<number, BenchmarkDomainEntry[]> = {};
  const hourPillarVaries = Boolean(bazi.trueSolar?.conventionVariance?.hourPillarVaries);

  const dominantByYear = new Map<number, string>();
  const hasL3ByYear = new Map<number, boolean>();
  for (const dy of bazi.daYun || []) {
    if (dy.endYear < candidateYears[0] || dy.startYear > candidateYears[candidateYears.length - 1]) continue;
    for (const ln of buildDaYunDrilldown(bazi, dy)) {
      if (ln.dominantTrigger) {
        dominantByYear.set(ln.year, ln.dominantTrigger.label);
        hasL3ByYear.set(ln.year, ln.dominantTrigger.severityTier === "L3 主導覆寫");
      }
    }
  }

  for (let yrIdx = 0; yrIdx < candidateYears.length; yrIdx++) {
    const yr = candidateYears[yrIdx];
    const dominantTransitTrigger = dominantByYear.get(yr);
    const hardRules = auditTemporalHardRules({
      hasThreeLayerConvergence: Boolean(dominantTransitTrigger?.includes("三層交會")),
      hasExtremeImbalance: bazi.dayMaster.strengthScore >= 76 || bazi.dayMaster.strengthScore <= 24,
      hourPillarVaries,
      hasDominantL3: Boolean(hasL3ByYear.get(yr)),
      isLateZi: bazi.trueSolar?.shichenIndex === 12,
    });
    const baseCounterfactual = hourPillarVaries
      ? "出生時間鄰近時辰交界，本年度參考把握度採保守估計；可對照過往重要年份進一步確認時辰。"
      : dominantTransitTrigger
      ? `當年主要引動落在「${dominantTransitTrigger}」，若現實已提前做好時間或資金緩衝，實際波動會溫和許多。`
      : "當年結構無劇烈單點沖擊，走勢貼近日常累積與主動選擇。";

    const { gan, zhi, gz } = yearToGanZhi(yr);
    const ganEl = STEM_ELEMENT[gan] || "木";
    const zhiEl = BRANCH_ELEMENT[zhi] || "木";
    const annualTenGod = computeTenGod(dmGan, gan);
    const isXiYear = xiSet.has(ganEl) || xiSet.has(zhiEl);
    const isJiYear = jiSet.has(ganEl) || jiSet.has(zhiEl);
    const monthRel = describeBranchRelation(monthZhi, zhi);
    const spouseRel = describeBranchRelation(dayZhi, zhi);
    const hitsMonth = monthRel === "clash";
    const hitsSpouse = spouseRel === "clash";
    const baseShift = (isXiYear ? 12 : 0) - (isJiYear ? 10 : 0);

    // 1. 事業與職涯
    const careerHit = ganEl === careerEl || zhiEl === careerEl || ganEl === resourceEl || zhiEl === resourceEl;
    const careerScore = clamp(
      62 + baseShift + (careerHit ? 9 : 0) - (hitsMonth ? 8 : 0) + (monthRel === "harmony" ? 4 : 0) + (hellenistic?.royalStarHits.length ? 4 : 0),
      35,
      92
    );
    const careerFlavor = TEN_GOD_CAREER_FLAVOR[annualTenGod] || "重在把現有專業節奏化為具體成績";
    const monthRelText =
      monthRel === "clash"
        ? `流年地支「${zhi}」與月令事業宮「${monthZhi}」相沖，容易迎來職務調動、團隊重組或主動換軌契機。`
        : monthRel === "harmony"
        ? `流年地支「${zhi}」與月令事業宮「${monthZhi}」六合相助，利跨部門結盟與爭取關鍵資源。`
        : monthRel === "fuyin"
        ? `流年地支「${zhi}」與月令「${monthZhi}」伏吟呼應，舊議題容易重提，宜徹底整理工作流程。`
        : `月令事業宮「${monthZhi}」氣場平穩，適合按既有路線穩步墊高專業門檻。`;

    const careerFacts = [
      `${yr} 年流年 ${gz} 天干落「${annualTenGod}（${ganEl}）」：${careerFlavor}。`,
      monthRelText,
      yrIdx % 2 === 0
        ? `《子平真詮》「${patName}」底色：${zipingAudit.zipingPattern.careerLens}`
        : `官殺（${careerEl}）與印星（${resourceEl}）對照流年 ${gz}：${isXiYear ? "得喜用順勢推升" : isJiYear ? "外部考驗偏多，宜穩紮防線" : "屬穩健蓄積期"}。`,
      ...(hellenistic?.lotOfSpiritSign ? [`古典星盤志業軸落於${hellenistic.lotOfSpiritSign}，呼應長期自我實現方向。`] : []),
    ];

    const careerVerdictHigh = [
      `${yr}（${gz}）流年「${annualTenGod}」到位，事業能見度與主導權同步走高，適合主動爭取關鍵專案或談判職級升級。`,
      `${yr}（${gz}）正是把過往累積轉成實權的順風年，搭配「${patName}」優勢，站到台前主導核心交付回報最顯著。`,
      `${yr}（${gz}）貴人與舞台訊號齊發，與其低調等待指派，不如主動提出完整企劃拿下話語權。`,
      `${yr}（${gz}）職場順勢展開，特別有利於跨團隊整合、升遷考核或讓代表作被關鍵決策者看見。`,
      `${yr}（${gz}）對外影響力明顯放大，把握上半年定調方向、下半年收割戰果，容易拉開與同儕的距離。`,
    ] as const;
    const careerVerdictMid = [
      `${yr}（${gz}）流年走「${annualTenGod}」平實節奏，重在把既有專長打磨成可複製的標準戰績，穩健比冒進更有收穫。`,
      `${yr}（${gz}）屬於深耕底盤的蓄積年，把核心流程理順、累積可量化的成果紀錄，就能為下一波躍升蓄力。`,
      `${yr}（${gz}）職場外在起伏不大，最適合針對「${patName}」的長板補強關鍵作品或取得進階背書。`,
      `${yr}（${gz}）按部就班交付核心任務即可站穩位置，過程中多留意「${xiLabel}」相關領域的新合作線索。`,
      `${yr}（${gz}）是檢視賽道與優化方法的一年，減少分散精力的雜務，專注兩項最高價值產出最划算。`,
    ] as const;
    const careerVerdictLow = [
      `${yr}（${gz}）流年遇「${annualTenGod}」考驗，職場變數或考核壓力偏高，先守住核心職能與明確界線，切忌衝動裸辭。`,
      `${yr}（${gz}）外部環境拉扯較多，凡事留存書面共識並先顧好主力戰場，把重心放在防錯與實力沉澱。`,
      `${yr}（${gz}）職涯進入結構盤整期，與其硬碰體制或過度承諾，不如借勢調整分工、替自己留足轉圜空間。`,
      `${yr}（${gz}）職場容易出現臨時改向或資源緊縮，穩住主線交付並悄悄佈局備案，反而能化被動為主動。`,
      `${yr}（${gz}）壓力測試意味濃厚，先減法聚焦最不可替代的專長，避開無謂派系與口舌消耗。`,
    ] as const;

    const careerGuardrails = [
      zipingAudit.zipingPattern.modernGuidance,
      zipingAudit.zipingPattern.alternateGuidance,
      `今年以「${annualTenGod}」為主軸，接下新任務前先對齊驗收標準與授權範圍，避免做到一半目標漂移。`,
      `多往「${xiLabel}」對應的產業、方法或團隊靠攏，能有效放大「${patName}」的專業溢價。`,
      hitsMonth
        ? "月令逢沖之年宜先備妥履歷與作品集再談變動，做到進可攻、退可守。"
        : "每季整理一次關鍵戰績與外部回饋，讓努力轉化為看得見的談判籌碼。",
    ] as const;

    const careerChecks = [
      hitsMonth
        ? `觀察指標：若 ${yr} 年出現組織異動、職責重劃或轉職邀約，即呼應月令沖動之象；未見異動則以既有團隊深耕為主。`
        : `觀察指標：檢視 ${yr} 年核心交付是否順暢且獲得正向評價，若屢感卡頓，優先確認是否偏離「${xiLabel}」方向。`,
      `觀察指標：留意 ${yr} 年上半年是否出現需要你拍板或扛責的關鍵專案，這往往是當年職涯走向的風向球。`,
      `觀察指標：以 ${yr} 年底「代表作數量」與「核心人脈信任度」作為驗收基準，比單看短期忙碌程度更準確。`,
      `觀察指標：若 ${yr} 年在「${annualTenGod}」對應的任務上特別得心應手，代表正踩在當年最省力的上升軌道。`,
      `觀察指標：追蹤 ${yr} 年第三季的資源配置與主管互動，若支持度明顯升高，可順勢提出下階段成長提案。`,
    ] as const;

    // 2. 財運與現金流
    const wealthHit = ganEl === wealthEl || zhiEl === wealthEl || ganEl === outputEl || zhiEl === outputEl;
    const wealthScore = clamp(
      60 + baseShift + (wealthHit ? 10 : 0) - (bazi.dayMaster.strengthLabel.includes("弱") && wealthHit ? 6 : 0),
      34,
      91
    );
    const wealthFlavor = TEN_GOD_WEALTH_FLAVOR[annualTenGod] || "重在收支紀律與穩健累積";
    const wealthFacts = [
      `${yr} 年流年 ${gz}（${annualTenGod}）對應財星（${wealthEl}）與生財源頭（${outputEl}）：${wealthFlavor}。`,
      yrIdx % 2 === 0
        ? `《神峰通考》「${shortSyndrome}」財務切角：${zipingAudit.shenfengPrescription.wealthLens}`
        : `五派共識喜用為「${fiveSchool.consensusElements.join("、")}」，當年流年五行${isXiYear ? "順助資金累積" : isJiYear ? "易見額外開銷或波動" : "維持平穩過渡"}。`,
      ...(hellenistic?.lotOfFortuneSign ? [`古典星盤福點落於${hellenistic.lotOfFortuneSign}，提示長期資源匯聚方向。`] : []),
    ];

    const wealthVerdictHigh = [
      `${yr}（${gz}）財源活絡且變現順暢，適合順勢調升專業報價、擴大成熟業務，或將已驗證的副業推進收成。`,
      `${yr}（${gz}）流年「${annualTenGod}」助旺進帳動能，本業與額外獎金皆有上行空間，賺到後同步落袋配置更穩妥。`,
      `${yr}（${gz}）現金流呈現正向擴張，把握核心客戶與高毛利項目，容易做出近幾年最具代表性的儲蓄躍升。`,
      `${yr}（${gz}）資源整合與商業回報節奏明快，只要避免過度分散標的，整體資產水位可望穩步墊高。`,
      `${yr}（${gz}）變現管道打開，把時間優先分配給投報率最高的兩條收入主線，複利效應最明顯。`,
    ] as const;
    const wealthVerdictMid = [
      `${yr}（${gz}）收支結構大致平穩，重點在於盤點固定開銷、堵住零碎漏財，讓結餘穩穩導入核心資產。`,
      `${yr}（${gz}）財運走細水長流路線，靠本業穩定現金流搭配紀律配置，勝過追逐短線題材。`,
      `${yr}（${gz}）流年「${annualTenGod}」偏向先耕耘後收成，先把產品定價與成本結構優化，利潤自然浮現。`,
      `${yr}（${gz}）進帳平實但可預期，適合做年度財務體檢、清償高息負擔並累積半年以上防禦預備金。`,
      `${yr}（${gz}）財務節奏不疾不徐，維持定期定額與穩健儲蓄率，就是當年最可靠的累積策略。`,
    ] as const;
    const wealthVerdictLow = [
      `${yr}（${gz}）易見非計畫性支出、人情周轉或合夥分利爭議，務必降低財務槓桿並守住現金防線。`,
      `${yr}（${gz}）流年忌神干擾下，切忌盲目加碼不熟悉的投資標的，把「不虧本、留現金」放在第一位。`,
      `${yr}（${gz}）開銷壓力或現金回款期容易拉長，重大採購與擴張計畫先延後驗證，以防禦配置為主。`,
      `${yr}（${gz}）財運起伏偏大，凡涉及借貸、作保或口頭合夥一律踩煞車，把主力收入穩住即是勝利。`,
      `${yr}（${gz}）容易因急於放大收益反而承擔過高波動，收斂戰線、精簡固定支出最能護住資產。`,
    ] as const;

    const wealthGuardrails = [
      zipingAudit.shenfengPrescription.actionGuardrail,
      zipingAudit.shenfengPrescription.wealthLens,
      `針對 ${yr} 年「${annualTenGod}」財氣特性，設定固定儲蓄比例先存後花，高波動標的嚴控在可承受倉位內。`,
      "任何超過月收入兩倍的支出或投資決策，先冷靜比價並核對現金流安全墊再簽字。",
      "把主業報價與合約收款節點寫清楚，減少拖款與無償加做造成的隱形損耗。",
    ] as const;

    const wealthChecks = [
      `觀察指標：核對 ${yr} 年每月淨儲蓄率是否穩步上揚，若進帳未見明顯波段，絕不硬追高風險標的。`,
      `觀察指標：檢視 ${yr} 年非必要支出與人情開銷佔比，只要守住預算上限，年底結餘就會優於預期。`,
      `觀察指標：以 ${yr} 年主動收入成長幅度和應急預備金月數為準，雙雙達標即代表財氣穩健落地。`,
      `觀察指標：留意 ${yr} 年中是否有新客源或報價升級回饋，有則順勢深耕，無則以控本守成為上。`,
      `觀察指標：年底盤點資產配置回撤幅度，守住本金且現金流無斷裂即是 ${yr} 年最佳答卷。`,
    ] as const;

    // 3. 婚姻與重要關係
    const marriageScore = clamp(
      63 + Math.round(baseShift * 0.7) - (hitsSpouse ? 11 : 0) + (spouseRel === "harmony" ? 6 : 0) + (hellenistic?.mutualReceptions.length ? 5 : 0),
      36,
      90
    );
    const spouseRelText =
      spouseRel === "clash"
        ? `夫妻宮（日支「${dayZhi}」）與流年支「${zhi}」六沖，容易因生活步調、居住安排或分工期待產生摩擦。`
        : spouseRel === "harmony"
        ? `夫妻宮（日支「${dayZhi}」）與流年支「${zhi}」六合相親，互動溫度升溫，利深化承諾與共同規劃。`
        : spouseRel === "fuyin"
        ? `夫妻宮（日支「${dayZhi}」）與流年支「${zhi}」伏吟重逢，過往未解的小心結容易浮現，正好趁勢說開。`
        : `夫妻宮（日支「${dayZhi}」）在 ${gz} 年安穩無沖，關係重在日常相處品質與長期默契累積。`;

    const marriageFacts = [
      spouseRelText,
      `《子平真詮》「${patName}」互動風格：${zipingAudit.zipingPattern.relationshipLens}`,
      ...(hellenistic?.mutualReceptions[0] ? [hellenistic.mutualReceptions[0].summary] : []),
    ];

    const marriageVerdictClash = [
      `${yr}（${gz}）夫妻宮逢沖，關係容易因生活節奏、財務分工或聚少離多擦出火花，提前把彼此期待攤開講反而能化磨合為升級。`,
      `${yr}（${gz}）親密關係進入現實檢驗期，累積已久的小差異容易浮上檯面，用具體協商取代冷戰或猜心就能穩住局勢。`,
      `${yr}（${gz}）情感與重要合夥互動張力升高，遇分歧先對事不對人，刻意留出共同放鬆時間能大幅降溫。`,
    ] as const;
    const marriageVerdictHigh = [
      `${yr}（${gz}）關係互動溫潤有共鳴，單身者容易在專業進修或興趣圈遇見同頻對象，有伴侶者適合共同推進中長期生活藍圖。`,
      `${yr}（${gz}）情感交流順暢自然，彼此在日常瑣事與人生目標上更容易對焦，是深化信任與承諾的好年份。`,
      `${yr}（${gz}）人際磁場柔和且具吸引力，敞開溝通、多安排共同體驗，能讓關係從熟悉升溫為真正盟友。`,
      `${yr}（${gz}）伴侶與核心人脈支持度提升，遇事願意商量並互相補位，生活安全感明顯加分。`,
      `${yr}（${gz}）感情步調協調，不論談心、同居規劃或家庭共識都容易找到雙方舒服的平衡點。`,
    ] as const;
    const marriageVerdictMid = [
      `${yr}（${gz}）感情節奏平實安穩，不必刻意追求戲劇化起伏，把日常小約會與誠實對話顧好就很滋養。`,
      `${yr}（${gz}）關係進入細水長流階段，專注在彼此的生活品質與情緒界線，平淡中的可靠感最長久。`,
      `${yr}（${gz}）單身者重質不重量、先活出自在節奏；有伴侶者透過明確家務與財務分工就能維持低摩擦。`,
      `${yr}（${gz}）互動以務實陪伴為主軸，少一點揣測、多一句直接感謝，關係默契會在日常裡自然增厚。`,
      `${yr}（${gz}）感情面無重大外力干擾，適合一起培養新習慣或整理共同生活空間，替關係注入新鮮感。`,
    ] as const;

    const marriageGuardrails = [
      "遇見立場分歧時先給彼此 24 小時沉澱，情緒降溫後再談具體分工與解方。",
      "把時間、金錢與家庭界線講在前面，減少「以為對方應該懂」造成的無謂內耗。",
      "每週保留一段不滑手機的專屬相處時光，維持溫度比事後補救容易得多。",
      "面對親密關係裡的小不滿及時溫和表達，別等到忍無可忍才一次翻舊帳。",
      "單身者優先觀察對方言行一致與情緒穩定度，有伴侶者多肯定彼此的日常付出。",
    ] as const;

    const marriageChecks = [
      hitsSpouse
        ? `觀察指標：若 ${yr} 年在居住安排、財務共識或作息步調上出現關鍵協商，即呼應夫妻宮動象，談攏即過關。`
        : `觀察指標：檢視 ${yr} 年與伴侶或核心盟友的溝通是否順暢低摩擦，越能自在說真話代表關係越穩固。`,
      `觀察指標：觀察 ${yr} 年彼此在忙碌壓力下能否互相體諒支援，這是最直接的感情健康度指標。`,
      `觀察指標：若 ${yr} 年出現共同出遊、搬遷或新生活計畫順利落地，代表關係正穩步升級。`,
      `觀察指標：留意 ${yr} 年遇爭執後的修復速度，能在一兩天內理性講開即符合正向節奏。`,
      `觀察指標：以 ${yr} 年底「相處時是否感到放鬆被理解」作為檢核基準，勝過外界任何形式評斷。`,
    ] as const;

    // 4. 身心節律與精力
    const healthScore = clamp(
      66 + Math.round(baseShift * 0.8) - (hitsMonth || hitsSpouse ? 7 : 0),
      40,
      92
    );
    const healthFacts = [
      `日主「${dmGan}${dmEl}（${bazi.dayMaster.strengthLabel}）」對照 ${gz} 流年五行（${ganEl}${zhiEl}），氣機負荷${healthScore >= 72 ? "輕快流暢" : healthScore >= 58 ? "平穩可控" : "偏高須留緩衝"}。`,
      `《神峰通考》「${shortSyndrome}」調養建議：${zipingAudit.shenfengPrescription.healthRhythmLens}`,
      ...(hellenistic ? [`古典星盤晝夜分宗為「${hellenistic.sectLabel}」，可搭配自身生理黃金時段安排深工作。`] : []),
    ];

    const healthVerdictHigh = [
      `${yr}（${gz}）精力恢復速度快且專注度佳，最適合建立長期規律運動與高效率深工作循環。`,
      `${yr}（${gz}）身心續航力表現亮眼，只要維持固定作息，面對重要專案衝刺也能游刃有餘。`,
      `${yr}（${gz}）整體體感輕盈順暢，趁狀態好時把肌力、心肺與睡眠節律養成習慣，能受用好幾年。`,
      `${yr}（${gz}）情緒穩定與體力回彈同步提升，適合安排戶外活動或挑戰一項中長期體能目標。`,
      `${yr}（${gz}）氣機順行帶動好氣色與清晰思緒，保持適度流汗與均衡飲食即可維持高檔狀態。`,
    ] as const;
    const healthVerdictMid = [
      `${yr}（${gz}）整體體力尚稱穩定，但換季與月底趕工期容易疲勞累積，務必提前預留睡眠回充。`,
      `${yr}（${gz}）身心處於可管理的平穩區間，關鍵在避免連續熬夜與久坐，維持每天輕量伸展最有效。`,
      `${yr}（${gz}）精力夠用但經不起長期透支，把工作拆成專注段落搭配短歇，體感會比硬撐舒服許多。`,
      `${yr}（${gz}）大致安穩，唯獨思慮緊繃時容易影響入睡品質，睡前一小時減少藍光與工作訊息最有感。`,
      `${yr}（${gz}）狀態平實，按時做年度健康檢查並留意「${xiLabel}」對應的生活調養，就能穩穩守住續航。`,
    ] as const;
    const healthVerdictLow = [
      `${yr}（${gz}）高壓與作息失衡容易直接反映在睡眠品質與疲勞感上，今年應把「降載復原」排在首位。`,
      `${yr}（${gz}）外在事務牽動耗神較大，與其靠咖啡硬撐，不如主動刪減非必要行程、守住七小時睡眠。`,
      `${yr}（${gz}）身心負荷訊號偏高，特別注意過勞、肩頸僵硬與情緒緊繃，及早放慢步調才能走得更遠。`,
      `${yr}（${gz}）精力水位波動較明顯，嚴禁連續數週高強度加班，定期安排完全離線的休養日最關鍵。`,
      `${yr}（${gz}）身體在提醒你調整節奏，先顧好飲食定時、補水與規律健檢，別拿健康換短期進度。`,
    ] as const;

    const healthGuardrails = [
      `非醫療建議：${zipingAudit.shenfengPrescription.healthRhythmLens}`,
      "非醫療建議：固定就寢與起床時間，每週安排三次中等強度運動與定期健康檢查。",
      "非醫療建議：連續忙碌兩週後強制安排半天離線復原，讓神經系統與睡眠週期重新歸零。",
      "非醫療建議：減少晚間過量咖啡因與重口味宵夜，以規律步數與伸展維持日常代謝節律。",
      "非醫療建議：把體力當作最核心資產管理，感到專注力連三日下降時立刻啟動減載模式。",
    ] as const;

    const healthChecks = [
      `觀察指標：留意 ${yr} 年連續忙碌兩週後的睡眠與專注度回彈速度，作為調整工作負載的即時儀表。`,
      `觀察指標：以 ${yr} 年每週規律運動達標率與晨起精神度為準，連續下降即代表需要提前降載。`,
      `觀察指標：檢視 ${yr} 年換季期間的體力與作息穩定度，並按時完成年度例行健檢。`,
      `觀察指標：觀察 ${yr} 年下午精神低谷是否頻繁出現，若改善明顯代表作息節律已上軌道。`,
      `觀察指標：追蹤 ${yr} 年每月深度睡眠與情緒平穩度，守住這兩項就能穩穩撐起全年計畫。`,
    ] as const;

    const sharedRuleIds = [
      ...zipingAudit.traceableRuleIds,
      ...hardRules.slice(0, 2).map((r) => r.ruleId),
      ...(hellenistic?.royalStarHits[0] ? [hellenistic.royalStarHits[0].star.code] : []),
    ];

    const cSeed = chartSeed + yrIdx;
    const wSeed = chartSeed + yrIdx + 17;
    const mSeed = chartSeed + yrIdx + 31;
    const hSeed = chartSeed + yrIdx + 47;

    entriesByYear[yr] = [
      {
        domain: "career",
        label: "事業與職涯",
        year: yr,
        annualGanZhi: gz,
        score: careerScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, hitsMonth, isXiYear && careerHit, hourPillarVaries),
        factSignals: careerFacts,
        traceableRuleIds: sharedRuleIds,
        verdict:
          careerScore >= 72
            ? pickBySeed(careerVerdictHigh, cSeed)
            : careerScore >= 58
            ? pickBySeed(careerVerdictMid, cSeed)
            : pickBySeed(careerVerdictLow, cSeed),
        actionGuardrail: pickBySeed(careerGuardrails, cSeed),
        falsifiableCheck: pickBySeed(careerChecks, cSeed),
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
      {
        domain: "wealth",
        label: "財運與現金流",
        year: yr,
        annualGanZhi: gz,
        score: wealthScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, isJiYear, isXiYear && wealthHit, hourPillarVaries),
        factSignals: wealthFacts,
        traceableRuleIds: sharedRuleIds,
        verdict:
          wealthScore >= 72
            ? pickBySeed(wealthVerdictHigh, wSeed)
            : wealthScore >= 58
            ? pickBySeed(wealthVerdictMid, wSeed)
            : pickBySeed(wealthVerdictLow, wSeed),
        actionGuardrail: pickBySeed(wealthGuardrails, wSeed),
        falsifiableCheck: pickBySeed(wealthChecks, wSeed),
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
      {
        domain: "marriage",
        label: "婚姻與重要關係",
        year: yr,
        annualGanZhi: gz,
        score: marriageScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, hitsSpouse, !hitsSpouse && isXiYear, hourPillarVaries),
        factSignals: marriageFacts,
        traceableRuleIds: sharedRuleIds,
        verdict: hitsSpouse
          ? pickBySeed(marriageVerdictClash, mSeed)
          : marriageScore >= 70
          ? pickBySeed(marriageVerdictHigh, mSeed)
          : pickBySeed(marriageVerdictMid, mSeed),
        actionGuardrail: pickBySeed(marriageGuardrails, mSeed),
        falsifiableCheck: pickBySeed(marriageChecks, mSeed),
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
      {
        domain: "health",
        label: "身心節律與精力",
        year: yr,
        annualGanZhi: gz,
        score: healthScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, hitsMonth || hitsSpouse, isXiYear, hourPillarVaries),
        factSignals: healthFacts,
        traceableRuleIds: sharedRuleIds,
        verdict:
          healthScore >= 72
            ? pickBySeed(healthVerdictHigh, hSeed)
            : healthScore >= 58
            ? pickBySeed(healthVerdictMid, hSeed)
            : pickBySeed(healthVerdictLow, hSeed),
        actionGuardrail: pickBySeed(healthGuardrails, hSeed),
        falsifiableCheck: pickBySeed(healthChecks, hSeed),
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
    ];
  }

  const targetEntries = entriesByYear[targetYear] || [];
  const promptDigestLines = [
    `- **格局與病藥核心**：${zipingAudit.synthesisBrief}${hellenistic ? `｜西方古典星盤參照：${hellenistic.synthesisNote}` : ""}`,
    `- **${targetYear} 年四域流年趨勢**：` +
      targetEntries
        .map((e) => `${e.label} ${e.score}分（把握度${e.confidenceTier}）`)
        .join("｜"),
  ];

  return {
    targetYear,
    candidateYears,
    entriesByYear,
    canonRuleSummary: zipingAudit.synthesisBrief,
    promptDigestLines,
  };
}
