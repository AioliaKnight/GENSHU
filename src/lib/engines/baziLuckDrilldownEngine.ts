import type { BaziResult, DaYunItem, ElementName } from "../types";
import {
  BRANCHES,
  computeLifeStage,
  GAN_ELEMENT,
  getTenGod,
  scoreGanZhiMonth,
  STEMS,
  yearGanZhi,
  ZHI_ELEMENT,
} from "./baziClassicsAndRules";

export type TemporalSeverityTier = "L3 主導覆寫" | "L2 顯著變動" | "L1 輔助背景";

export interface LuckInteractionAlert {
  id: string;
  level: "高壓警訊" | "重要變動" | "吉兆契機";
  label: string;
  scope:
    | "三層交會引動"
    | "歲運並臨"
    | "伏吟"
    | "反吟・天克地沖"
    | "一字雙沖"
    | "流年自刑"
    | "流年相刑"
    | "沖月令提綱"
    | "夫妻宮感應"
    | "地支六合";
  /** BaziQA Temporal Composition Priority (1..100, higher overrides lower) */
  priorityScore?: number;
  severityTier?: TemporalSeverityTier;
  detail: string;
  advice: string;
}

export interface DominantTemporalTrigger {
  label: string;
  scope: LuckInteractionAlert["scope"];
  priorityScore: number;
  severityTier: TemporalSeverityTier;
  mitigatedBy?: string;
  resolution: string;
  overriddenCount: number;
}

export interface LiuYueDrilldownItem {
  monthIndex: number;
  lunarLabel: string;
  jieQiRange: string;
  ganZhi: string;
  gan: string;
  zhi: string;
  ganElement: ElementName;
  zhiElement: ElementName;
  tenGod: string;
  lifeStage: string;
  score: number;
  favorability: "順遂" | "平穩" | "謹慎";
  alerts: string[];
  focus: string;
}

export interface LiuNianDrilldownItem {
  year: number;
  age: number;
  ganZhi: string;
  gan: string;
  zhi: string;
  ganElement: ElementName;
  zhiElement: ElementName;
  tenGod: string;
  lifeStage: string;
  score: number;
  favorability: "喜用順勢" | "平穩蓄能" | "承壓修煉";
  alerts: LuckInteractionAlert[];
  /** Highest-priority DaYun × LiuNian × Natal dominant trigger (BaziQA Temporal Composition) */
  dominantTrigger?: DominantTemporalTrigger;
  /** Concise 1-line summary of the year's temporal hierarchy to prevent equal-weight noise */
  temporalCompositionSummary?: string;
  months: LiuYueDrilldownItem[];
}

export interface YongShenArbitrationStep {
  ruleId: "R-01" | "R-02" | "R-03" | "R-04" | "R-05";
  title: string;
  classicSource: string;
  status: "主導定調" | "生效修正" | "輔助校驗" | "未觸發";
  verdict: string;
  rationale: string;
}

export interface WuXingLifestyleGuide {
  targetElement: ElementName;
  mythBuster: string;
  schedule: string;
  diet: string;
  environment: string;
  emotion: string;
}

export interface YongShenArbitrationResult {
  steps: YongShenArbitrationStep[];
  finalFormula: string;
  lifestyle: WuXingLifestyleGuide;
}

const FIVE_TIGER_MONTH_START: Record<string, number> = {
  甲: 2,
  己: 2,
  乙: 4,
  庚: 4,
  丙: 6,
  辛: 6,
  丁: 8,
  壬: 8,
  戊: 0,
  癸: 0,
};

const LUNAR_MONTH_LABELS = [
  "正月（寅月）",
  "二月（卯月）",
  "三月（辰月）",
  "四月（巳月）",
  "五月（午月）",
  "六月（未月）",
  "七月（申月）",
  "八月（酉月）",
  "九月（戌月）",
  "十月（亥月）",
  "冬月（子月）",
  "臘月（丑月）",
];

const JIEQI_RANGES = [
  "立春至驚蟄（約2月）",
  "驚蟄至清明（約3月）",
  "清明至立夏（約4月）",
  "立夏至芒種（約5月）",
  "芒種至小暑（約6月）",
  "小暑至立秋（約7月）",
  "立秋至白露（約8月）",
  "白露至寒露（約9月）",
  "寒露至立冬（約10月）",
  "立冬至大雪（約11月）",
  "大雪至小寒（約12月）",
  "小寒至立春（次年1月）",
];

const STEM_CLASH_PAIRS: [string, string][] = [
  ["甲", "庚"],
  ["乙", "辛"],
  ["丙", "壬"],
  ["丁", "癸"],
];

const BRANCH_CLASH_PAIRS: [string, string][] = [
  ["子", "午"],
  ["丑", "未"],
  ["寅", "申"],
  ["卯", "酉"],
  ["辰", "戌"],
  ["巳", "亥"],
];

const BRANCH_COMBINE_PAIRS: [string, string, string][] = [
  ["子", "丑", "合土"],
  ["寅", "亥", "合木"],
  ["卯", "戌", "合火"],
  ["辰", "酉", "合金"],
  ["巳", "申", "合水"],
  ["午", "未", "合土"],
];

function isStemClash(a: string, b: string): boolean {
  return STEM_CLASH_PAIRS.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

function isBranchClash(a: string, b: string): boolean {
  return BRANCH_CLASH_PAIRS.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

function getBranchCombine(a: string, b: string): string | null {
  const hit = BRANCH_COMBINE_PAIRS.find(([x, y]) => (a === x && b === y) || (a === y && b === x));
  return hit ? `${a}${b}${hit[2]}` : null;
}

const SELF_PUNISH_BRANCHES = new Set(["辰", "午", "酉", "亥"]);
const PUNISH_PAIRS: Array<[string, string, string]> = [
  ["子", "卯", "無禮之刑（子卯）"],
  ["寅", "巳", "恃勢之刑（寅巳）"],
  ["巳", "申", "恃勢之刑（巳申）"],
  ["寅", "申", "恃勢之刑（寅申）"],
  ["丑", "戌", "無恩之刑（丑戌）"],
  ["戌", "未", "無恩之刑（戌未）"],
  ["丑", "未", "無恩之刑（丑未）"],
];

function getBranchPunishLabel(a: string, b: string): string | null {
  const hit = PUNISH_PAIRS.find(([x, y]) => (a === x && b === y) || (a === y && b === x));
  return hit ? hit[2] : null;
}

const PILLAR_ARENA_DETAIL: Record<string, { arena: string; fuyinTip: string; tkdcTip: string }> = {
  年柱: {
    arena: "祖業長輩、出身根基與外部大環境",
    fuyinTip: "留意家中長輩健康、原生地事務或長期累積的舊結構需要重新整理。",
    tkdcTip: "容易出現外環境切換、異地移動或家庭長輩事務的重大轉折，宜提前規劃預案。",
  },
  月柱: {
    arena: "事業提綱、職場團隊與父母門戶",
    fuyinTip: "職場角色與核心業務容易出現階段性盤整或重複審核，宜趁勢升級方法論。",
    tkdcTip: "主職務異動、團隊改組或居住／工作主軸切換，主動轉型比被動承壓更有利。",
  },
  日柱: {
    arena: "自身核心節奏、配偶宮與親密關係",
    fuyinTip: "內在思緒與伴侶／核心合夥容易反覆對話舊課題，放慢語速、攤開期待更能解套。",
    tkdcTip: "個人生活重心與親密關係迎來高強度檢驗，重大承諾宜多留緩衝並重視定期體檢。",
  },
  時柱: {
    arena: "子女晚輩、專案成果與個人門戶",
    fuyinTip: "長期孵化的作品、副業或教養規劃進入反覆打磨期，忌急於求成。",
    tkdcTip: "專案交付、下屬協作或出行節奏變動加速，宜壓實里程碑並保留 20% 緩衝期。",
  },
};

const TEN_GOD_FOCUS_BY_FAVOR: Record<string, { favorable: string; neutral: string; unfavorable: string }> = {
  比肩: {
    favorable: "喜用比肩助身：同儕助力與合夥默契到位，適合結盟搶攻目標與並肩交付。",
    neutral: "比肩平穩互動：適合與同儕並肩推進專案，留意利益分工與資源重疊。",
    unfavorable: "忌神比肩爭奪：易遇同業內捲、意見拉鋸或額外分潤壓力，重大決策宜保有獨立底牌。",
  },
  劫財: {
    favorable: "喜用劫財聚氣：人脈串聯與跨界破冰效率高，適合借力團隊打通僵局。",
    neutral: "劫財往來熱絡：社交與協作機會增加，投資與合夥務必白紙黑字、預留現金緩衝。",
    unfavorable: "忌神劫財耗財：人情開支、臨時破費或合夥風險升溫，切忌擔保借貸與高槓桿追高。",
  },
  食神: {
    favorable: "喜用食神吐秀：創意、口碑與實質變現同步順暢，適合發表代表作與深耕品牌。",
    neutral: "食神溫潤產出：靈感與表達平順，利於作品累積與身心休養，宜穩紮穩打。",
    unfavorable: "忌神食神洩氣：體力與專注力易被瑣事分散，宜減少多線開工並避免過度安逸拖延。",
  },
  傷官: {
    favorable: "喜用傷官破局：思維敏銳、技術攻堅與跨界創新特別亮眼，適合主動提案領跑。",
    neutral: "傷官突破欲強：適合創意發想與流程優化，對上溝通宜留轉圜餘地。",
    unfavorable: "忌神傷官見鋒：言語直率易與體制或主管擦槍走火，重要表態先冷卻 24 小時再送出。",
  },
  偏財: {
    favorable: "喜用偏財拓局：跨界商機、流動財源與談判籌碼同步放大，宜主動出手收割。",
    neutral: "偏財機會浮現：利於商業洽談與副業試點，但仍須控管倉位、忌盲目加槓桿。",
    unfavorable: "忌神偏財浮動：看似誘人的快錢或高波動標的暗藏回撤風險，先守住現金流底線。",
  },
  正財: {
    favorable: "喜用正財落袋：本業報價、長期合約與穩定回款見真章，適合紮實擴大儲蓄與資產。",
    neutral: "正財務實經營：適合優化本業現金流、核對預算與穩健理財配置。",
    unfavorable: "忌神正財承壓：繁瑣帳務、固定開銷或過度計較細節易拖慢節奏，宜抓大放小。",
  },
  七殺: {
    favorable: "喜用七殺掌權：權責升級與高難度破局窗口打開，越具挑戰的任務越能奠定江湖地位。",
    neutral: "七殺節奏加快：外在目標與 KPI 升溫，把壓力拆解為明確里程碑更能穩步過關。",
    unfavorable: "忌神七殺壓境：職場競合、突發指標與身心負荷驟增，宜守住健康底線、忌硬碰硬。",
  },
  正官: {
    favorable: "喜用正官顯榮：升遷評核、名譽背書與體制貴人運佳，守承諾即可換取長線信任。",
    neutral: "正官制度檢核：適合整理合規流程、履約交付並穩步累積專業信譽。",
    unfavorable: "忌神正官掣肘：規範條文與上級期待偏嚴苛，凡事留痕備查、避免情緒化對抗。",
  },
  偏印: {
    favorable: "喜用偏印洞見：適合冷門專業深造、底層架構重構與跨維度研究，直覺判斷準度高。",
    neutral: "偏印沉潛思考：適合獨立研究與轉換視角，適度與外界對齊可防過度內耗。",
    unfavorable: "忌神偏印多慮：容易陷入反覆自我懷疑、作息失衡或與人疏離，宜用具體小步行動破冰。",
  },
  正印: {
    favorable: "喜用正印護持：貴人提攜、考證簽約與資源整合水到渠成，亦是修復身心的黃金期。",
    neutral: "正印學養沉澱：利於進修、盤點資產與穩固長期合作關係。",
    unfavorable: "忌神正印過重：容易因想太多或依賴舊經驗而錯失行動窗口，宜設定明確截止日推進。",
  },
};

function buildTenGodMonthFocus(
  tenGod: string,
  ganElement: ElementName,
  zhiElement: ElementName,
  xiYong: ElementName[],
  jiShen: ElementName[],
  mAlerts: string[]
): string {
  const entry = TEN_GOD_FOCUS_BY_FAVOR[tenGod];
  const isFavorable = xiYong.includes(ganElement) || xiYong.includes(zhiElement);
  const isUnfavorable = jiShen.includes(ganElement) && !isFavorable;
  const base = entry
    ? isFavorable
      ? entry.favorable
      : isUnfavorable
      ? entry.unfavorable
      : entry.neutral
    : "保持節奏穩定，順應喜用方向推進。";
  if (mAlerts.length > 0) {
    return `${base}（本月觸發 ${mAlerts.slice(0, 2).join("、")}，重大安排宜預留彈性。）`;
  }
  return base;
}

const SAN_HE_GROUPS: Array<{ branches: [string, string, string]; label: string; element: ElementName }> = [
  { branches: ["申", "子", "辰"], label: "申子辰三合水局", element: "水" },
  { branches: ["亥", "卯", "未"], label: "亥卯未三合木局", element: "木" },
  { branches: ["寅", "午", "戌"], label: "寅午戌三合火局", element: "火" },
  { branches: ["巳", "酉", "丑"], label: "巳酉丑三合金局", element: "金" },
];

const SAN_XING_GROUPS: Array<{ branches: [string, string, string]; label: string }> = [
  { branches: ["寅", "巳", "申"], label: "寅巳申三刑（恃勢之刑成局）" },
  { branches: ["丑", "戌", "未"], label: "丑戌未三刑（無恩之刑成局）" },
];

function scoreAlertPriority(alert: LuckInteractionAlert): { score: number; tier: TemporalSeverityTier } {
  let score = 60;
  switch (alert.scope) {
    case "三層交會引動":
      score = 96;
      break;
    case "歲運並臨":
      score = 95;
      break;
    case "反吟・天克地沖":
      score = alert.label.includes("日柱") || alert.label.includes("月柱") || alert.label.includes("歲運") ? 91 : 84;
      break;
    case "一字雙沖":
      score = 86;
      break;
    case "伏吟":
      score = alert.label.includes("日柱") || alert.label.includes("月柱") ? 82 : 72;
      break;
    case "沖月令提綱":
      score = 79;
      break;
    case "夫妻宮感應":
      score = alert.level === "吉兆契機" ? 74 : 78;
      break;
    case "流年自刑":
      score = 73;
      break;
    case "流年相刑":
      score = 68;
      break;
    case "地支六合":
      score = 64;
      break;
  }
  const tier: TemporalSeverityTier =
    score >= 88 ? "L3 主導覆寫" : score >= 75 ? "L2 顯著變動" : "L1 輔助背景";
  return { score, tier };
}

export function buildDaYunDrilldown(
  bazi: BaziResult,
  daYun: DaYunItem
): LiuNianDrilldownItem[] {
  const dayGan = bazi.dayMaster.gan;
  const xiYong = bazi.dayMaster.xiYong;
  const jiShen = bazi.dayMaster.jiShen;
  const monthPillar = bazi.pillars[1];
  const dayPillar = bazi.pillars[2];
  const dyGan = daYun.ganZhi[0] || "";
  const dyZhi = daYun.ganZhi[1] || "";

  const totalYears = Math.max(1, Math.min(10, daYun.endYear - daYun.startYear + 1));
  const results: LiuNianDrilldownItem[] = [];

  for (let offset = 0; offset < totalYears; offset += 1) {
    const year = daYun.startYear + offset;
    const age = daYun.startAge + offset;
    const gz = yearGanZhi(year);
    const gan = gz[0] || "甲";
    const zhi = gz[1] || "子";
    const ganElement = GAN_ELEMENT[gan] || "木";
    const zhiElement = ZHI_ELEMENT[zhi] || "水";
    const tenGod = getTenGod(dayGan, gan);
    const lifeStage = computeLifeStage(dayGan, zhi);

    const dayZhi = dayPillar?.zhi || "子";
    const baseScore = scoreGanZhiMonth(gan, zhi, dayGan, dayZhi, xiYong, jiShen).score;
    const alerts: LuckInteractionAlert[] = [];

    if (gz === daYun.ganZhi) {
      alerts.push({
        id: `sybl-${year}`,
        level: "高壓警訊",
        label: `歲運並臨（${gz}）`,
        scope: "歲運並臨",
        detail: `流年與大運同為「${gz}」，單一五行能量疊加放大；若為喜用則有跨越式際遇，若為忌神則須防突發變局。`,
        advice: xiYong.includes(ganElement) || xiYong.includes(zhiElement)
          ? "今年氣勢集中於喜用五行，可把握關鍵窗口期主動佈局，同時保留底線風險控管。"
          : "今年大事宜守不宜躁進，重要簽約、健康體檢與財務安全墊務必提前落實。",
      });
    }

    const activePillars = bazi.pillars.filter((p) => !(bazi.hourPillarExcluded && p.label === "時柱"));
    const clashTargets: string[] = [];

    for (const p of activePillars) {
      const pArena = PILLAR_ARENA_DETAIL[p.label] || PILLAR_ARENA_DETAIL["日柱"];
      if (isBranchClash(zhi, p.zhi)) {
        clashTargets.push(`${p.label}(${p.zhi})`);
      }
      if (p.ganZhi === gz) {
        alerts.push({
          id: `fuyin-${p.label}-${year}`,
          level: p.label === "日柱" || p.label === "月柱" ? "高壓警訊" : "重要變動",
          label: `伏吟${p.label}（${gz}）`,
          scope: "伏吟",
          detail: `流年與原局${p.label}「${p.ganZhi}」（${pArena.arena}）干支完全相同，該領域易出現舊事重演、反覆校對或階段性盤整。`,
          advice: pArena.fuyinTip,
        });
      } else if (isStemClash(gan, p.gan) && isBranchClash(zhi, p.zhi)) {
        alerts.push({
          id: `tkdc-${p.label}-${year}`,
          level: "高壓警訊",
          label: `天克地沖${p.label}（${gz}沖${p.ganZhi}）`,
          scope: "反吟・天克地沖",
          detail: `流年與原局${p.label}（${pArena.arena}）形成天干相沖、地支六沖的雙重震盪，是當年最具指標性的現實轉折點。`,
          advice: pArena.tkdcTip,
        });
      } else if (zhi === p.zhi && SELF_PUNISH_BRANCHES.has(zhi)) {
        alerts.push({
          id: `zixing-${p.label}-${year}`,
          level: p.label === "日柱" || p.label === "月柱" ? "高壓警訊" : "重要變動",
          label: `流年自刑${p.label}（${zhi}${zhi}自刑）`,
          scope: "流年自刑",
          detail: `流年地支「${zhi}」引動原局${p.label}（${pArena.arena}）形成自刑，壓力往往源於自我要求過高或反覆糾結舊選擇。`,
          advice: "設定明確決策截止點並適度聽取外部客觀意見，避免因執念放大內部摩擦。",
        });
      } else {
        const punishLabel = getBranchPunishLabel(zhi, p.zhi);
        if (punishLabel && !isBranchClash(zhi, p.zhi)) {
          alerts.push({
            id: `xing-${p.label}-${year}`,
            level: "重要變動",
            label: `流年相刑${p.label}（${punishLabel}）`,
            scope: "流年相刑",
            detail: `流年「${zhi}」與原局${p.label}「${p.zhi}」（${pArena.arena}）構成${punishLabel}，容易在細節條文、人際默契或流程磨合上出現卡頓。`,
            advice: "重要合作與溝通以書面確認為主，減少口頭模糊地帶即可大幅降低摩擦。",
          });
        }
      }
    }

    if (clashTargets.length >= 2) {
      alerts.unshift({
        id: `double-clash-${year}`,
        level: "高壓警訊",
        label: `一字雙沖（流年${zhi}同時沖${clashTargets.join("與")}）`,
        scope: "一字雙沖",
        detail: `流年地支「${zhi}」一次連動原局多柱（${clashTargets.join("、")}），在 BaziQA 真題實證中屬高顯著度的年度變動樞紐，容易牽動多線節奏同步調整。`,
        advice: "當年切忌同時開啟過多高風險戰線，優先穩住核心現金流、健康作息與關鍵關係。",
      });
    }

    if (monthPillar && isBranchClash(zhi, monthPillar.zhi) && !alerts.some((a) => a.id === `tkdc-月柱-${year}`)) {
      alerts.push({
        id: `chong-month-${year}`,
        level: "重要變動",
        label: `沖月令提綱（${zhi}${monthPillar.zhi}沖）`,
        scope: "沖月令提綱",
        detail: `流年地支「${zhi}」沖動月支「${monthPillar.zhi}」（事業根基與生活主軸），主職場結構、團隊或居住節奏調整。`,
        advice: "順勢更新工作方法與資源配置，重大異動前先做小規模驗證。",
      });
    }

    if (dayPillar && isBranchClash(zhi, dayPillar.zhi) && !alerts.some((a) => a.id === `tkdc-日柱-${year}`)) {
      alerts.push({
        id: `chong-day-${year}`,
        level: "重要變動",
        label: `沖夫妻宮（${zhi}${dayPillar.zhi}沖）`,
        scope: "夫妻宮感應",
        detail: `流年地支「${zhi}」沖動日支「${dayPillar.zhi}」（配偶宮與內在穩定軸），容易在親密關係、核心合夥或居家環境出現拉扯。`,
        advice: "重要關係多留傾聽與協商空間，必要時以共同旅行或空間翻新化解變動感。",
      });
    } else if (dayPillar) {
      const dayComb = getBranchCombine(zhi, dayPillar.zhi);
      if (dayComb) {
        alerts.push({
          id: `he-day-${year}`,
          level: "吉兆契機",
          label: `合動夫妻宮（${dayComb}）`,
          scope: "夫妻宮感應",
          detail: `流年地支與日支形成「${dayComb}」，感情緣分、深度合作或居家凝聚力明顯升溫。`,
          advice: "適合推進關鍵承諾、深化合作夥伴關係或安排共同生活目標。",
        });
      }
    }

    if (dyZhi) {
      const dyComb = getBranchCombine(zhi, dyZhi);
      if (dyComb && gz !== daYun.ganZhi) {
        alerts.push({
          id: `he-dy-${year}`,
          level: "吉兆契機",
          label: `歲運六合（${dyComb}）`,
          scope: "地支六合",
          detail: `流年與大運地支「${dyComb}」，該年外在資源與大運主軸較易對接，合作阻力降低。`,
          advice: "把握資源整合與跨界結盟契機，將長期構想落地為具體成果。",
        });
      } else if (isStemClash(gan, dyGan) && isBranchClash(zhi, dyZhi)) {
        alerts.push({
          id: `tkdc-dy-${year}`,
          level: "高壓警訊",
          label: `歲運反吟（${gz}沖${daYun.ganZhi}）`,
          scope: "反吟・天克地沖",
          detail: `流年與大運天克地沖，屬於十年大運中的關鍵轉折點，舊有慣性會受到明顯檢驗。`,
          advice: "降低高風險承諾，專注核心能力與現金流穩健，待勢明朗再加碼。",
        });
      }
    }

    // BaziQA Temporal Composition: Detect DaYun × LiuNian × Natal 3-layer convergence
    if (dyZhi) {
      const natalBranches = new Set(activePillars.map((p) => p.zhi));
      const allThreeSet = new Set([...natalBranches, dyZhi, zhi]);
      // 1) Three-Punishment full formation activated by DaYun + LiuNian + Natal
      for (const sx of SAN_XING_GROUPS) {
        const presentInNatalOnly = sx.branches.every((b) => natalBranches.has(b));
        const formedNow = sx.branches.every((b) => allThreeSet.has(b));
        if (formedNow && !presentInNatalOnly && sx.branches.includes(zhi) && sx.branches.includes(dyZhi)) {
          alerts.push({
            id: `tri-xing-${year}`,
            level: "高壓警訊",
            label: `三層交會・${sx.label}`,
            scope: "三層交會引動",
            detail: `原局、大運（${dyZhi}）與流年（${zhi}）三層湊齊「${sx.label}」，在 BaziQA 時間組合實證中屬最高權重年度覆寫訊號，壓力與變動易集中爆發。`,
            advice: "該年務必優先執行減法防禦：簽約合規留痕、避開高槓桿與情緒衝突，並將健康與現金流列為第一紅線。",
          });
        }
      }
      // 2) Three-Harmony full formation activated by DaYun + LiuNian + Natal
      for (const sh of SAN_HE_GROUPS) {
        const presentInNatalOnly = sh.branches.every((b) => natalBranches.has(b));
        const formedNow = sh.branches.every((b) => allThreeSet.has(b));
        if (formedNow && !presentInNatalOnly && sh.branches.includes(zhi) && sh.branches.includes(dyZhi)) {
          const isFavorableTri = xiYong.includes(sh.element);
          alerts.push({
            id: `tri-he-${year}`,
            level: isFavorableTri ? "吉兆契機" : "重要變動",
            label: `三層交會・${sh.label}（${isFavorableTri ? "喜用成局" : "五行偏旺"}）`,
            scope: "三層交會引動",
            detail: `原局、大運（${dyZhi}）與流年（${zhi}）三層合化「${sh.label}」，單一「${sh.element}」行能量高度聚攏，成為全年核心推手。`,
            advice: isFavorableTri
              ? `喜用「${sh.element}」成局放大舞台與貴人資源，適合在當年推動關鍵里程碑或重大合作。`
              : `成局五行「${sh.element}」非喜用，易因單一領域過度投入失衡，宜主動控管節奏與資金曝險。`,
          });
        }
      }
      // 3) DaYun + LiuNian both clashing the same Natal pillar
      for (const p of activePillars) {
        if (isBranchClash(zhi, p.zhi) && isBranchClash(dyZhi, p.zhi) && zhi === dyZhi) {
          alerts.push({
            id: `tri-clash-${p.label}-${year}`,
            level: "高壓警訊",
            label: `三層交會・歲運並沖${p.label}（${zhi}沖${p.zhi}）`,
            scope: "三層交會引動",
            detail: `大運與流年雙「${zhi}」同時沖擊原局${p.label}「${p.zhi}」，屬高顯著度的時間組合覆寫事件。`,
            advice: "該宮位對應領域將迎來不可迴避的結構重整，提前準備備案與資金緩衝最為穩妥。",
          });
        }
      }
    }

    // Score, grade & sort all alerts strictly descending by priorityScore (BaziQA SRP Severity Grading)
    for (const a of alerts) {
      const { score, tier } = scoreAlertPriority(a);
      a.priorityScore = score;
      a.severityTier = tier;
    }
    alerts.sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0));

    // Check TongGuan / Six-Harmony mitigation (BQA-T05)
    const mitigatingCombine = alerts.find((a) => a.level === "吉兆契機" && (a.scope === "地支六合" || a.scope === "夫妻宮感應" || a.label.includes("喜用成局")));
    const topAlert = alerts[0];
    const dominantTrigger: DominantTemporalTrigger | undefined = topAlert
      ? {
          label: topAlert.label,
          scope: topAlert.scope,
          priorityScore: topAlert.priorityScore ?? 60,
          severityTier: topAlert.severityTier ?? "L1 輔助背景",
          mitigatedBy:
            topAlert.level !== "吉兆契機" && mitigatingCombine ? mitigatingCombine.label : undefined,
          resolution:
            topAlert.level !== "吉兆契機" && mitigatingCombine
              ? `主導訊號為【${topAlert.label}】，但同年見【${mitigatingCombine.label}】通關緩衝，實務衝擊降一階。`
              : `全年以【${topAlert.label}】為最高優先主軸，其餘 ${Math.max(0, alerts.length - 1)} 項次要互動列為背景參考。`,
          overriddenCount: Math.max(0, alerts.length - 1),
        }
      : undefined;

    const temporalCompositionSummary = dominantTrigger
      ? `${year}（${gz}）大運 ${daYun.ganZhi} × 流年 ${gz}：主導級別【${dominantTrigger.severityTier}·${dominantTrigger.priorityScore}分】${dominantTrigger.label}${
          dominantTrigger.mitigatedBy ? `（有 ${dominantTrigger.mitigatedBy} 緩衝）` : ""
        }${dominantTrigger.overriddenCount > 0 ? `，優先於其餘 ${dominantTrigger.overriddenCount} 項次要訊號` : ""}。`
      : `${year}（${gz}）大運 ${daYun.ganZhi} × 流年 ${gz}：無高壓刑沖覆寫，屬平穩蓄能微調年（防過度戲劇化解讀）。`;

    const highRiskCount = alerts.filter((a) => a.level === "高壓警訊").length;
    const mitigationBonus = mitigatingCombine && highRiskCount > 0 ? 3 : 0;
    const adjustedScore = Math.max(28, Math.min(96, baseScore - highRiskCount * 6 + mitigationBonus));
    const favorability: LiuNianDrilldownItem["favorability"] =
      adjustedScore >= 68 ? "喜用順勢" : adjustedScore >= 52 ? "平穩蓄能" : "承壓修煉";

    // Build 12 LiuYue via Five-Tiger Method (五虎遁月法)
    const startStemIdx = FIVE_TIGER_MONTH_START[gan] ?? 0;
    const months: LiuYueDrilldownItem[] = [];
    for (let m = 0; m < 12; m += 1) {
      const mGan = STEMS[(startStemIdx + m) % 10];
      const mZhi = BRANCHES[(2 + m) % 12]; // 寅(2)起正月
      const mGz = `${mGan}${mZhi}`;
      const mTenGod = getTenGod(dayGan, mGan);
      const mStage = computeLifeStage(dayGan, mZhi);
      const mScore = scoreGanZhiMonth(mGan, mZhi, dayGan, dayZhi, xiYong, jiShen).score;
      const mAlerts: string[] = [];
      if (mGz === gz) mAlerts.push("伏吟流年");
      if (dayPillar && isBranchClash(mZhi, dayPillar.zhi)) mAlerts.push(`沖日支${dayPillar.zhi}`);
      if (monthPillar && isBranchClash(mZhi, monthPillar.zhi)) mAlerts.push(`沖月令${monthPillar.zhi}`);
      if (dayPillar) {
        const mc = getBranchCombine(mZhi, dayPillar.zhi);
        if (mc) mAlerts.push(`合日支(${mc})`);
      }

      const mFavor: LiuYueDrilldownItem["favorability"] =
        mScore >= 68 ? "順遂" : mScore >= 52 ? "平穩" : "謹慎";

      months.push({
        monthIndex: m,
        lunarLabel: LUNAR_MONTH_LABELS[m],
        jieQiRange: JIEQI_RANGES[m],
        ganZhi: mGz,
        gan: mGan,
        zhi: mZhi,
        ganElement: GAN_ELEMENT[mGan] || "木",
        zhiElement: ZHI_ELEMENT[mZhi] || "木",
        tenGod: mTenGod,
        lifeStage: mStage,
        score: mScore,
        favorability: mFavor,
        alerts: mAlerts,
        focus: buildTenGodMonthFocus(mTenGod, GAN_ELEMENT[mGan] || "木", ZHI_ELEMENT[mZhi] || "木", xiYong, jiShen, mAlerts),
      });
    }

    results.push({
      year,
      age,
      ganZhi: gz,
      gan,
      zhi,
      ganElement,
      zhiElement,
      tenGod,
      lifeStage,
      score: adjustedScore,
      favorability,
      alerts,
      dominantTrigger,
      temporalCompositionSummary,
      months,
    });
  }

  return results;
}

const WUXING_LIFESTYLE_MAP: Record<
  ElementName,
  Omit<WuXingLifestyleGuide, "targetElement" | "mythBuster">
> = {
  木: {
    schedule: "宜順應晨光早起（卯時 05:00–07:00 伸展舒展），避免熬夜過度消耗肝膽清氣。",
    diet: "日常可多攝取深綠葉菜、青豆、清爽茶飲與適度酸甘味，少油膩重鹹以利條達。",
    environment: "居家或書桌可點綴青綠植栽、原木紋理與自然採光，朝東或通風處更助專注。",
    emotion: "木氣喜條達惡鬱結，壓力大時宜快走、書寫或戶外散步，忌悶在心裡反覆反芻。",
  },
  火: {
    schedule: "把握上午至午間（09:00–13:00）推進核心創意與溝通，夜間減少冷藍光與過度靜坐。",
    diet: "飲食宜溫熱均衡，適量搭配紅棗、番茄、薑茶或溫暖湯品，少冰飲寒涼傷陽氣。",
    environment: "空間宜維持明亮暖光，點綴赤陶、暖橘或朱砂細節，營造正向互動氛圍。",
    emotion: "火主禮與熱忱，宜透過表達、分享與適度有氧運動提振心氣，同時防急躁衝動。",
  },
  土: {
    schedule: "建立固定作息與三餐節律（辰巳時段穩定進食），避免長時間空腹或作息劇烈浮動。",
    diet: "以溫和甘潤穀物、山藥、南瓜、根莖類與清淡熱食為主，少生冷與過度精緻甜食。",
    environment: "工作環境宜簡潔有序、色調偏向大地米棕或暖黃陶釉，減少雜物帶來的分心感。",
    emotion: "土主信與承載，遇事宜拆解為可執行清單，避免思慮過重而遲疑不決。",
  },
  金: {
    schedule: "強調專注斷捨離與深呼吸節奏（申酉時段 15:00–19:00 適合收斂複盤與決策）。",
    diet: "宜潤燥清衡，如白木耳、梨、蓮藕、杏仁與溫白開水，少燥辣油炸以護肺氣。",
    environment: "空間風格適合留白極簡、月白／銀灰／金屬質感收納，保持空氣流通乾爽。",
    emotion: "金主果斷與界線感，練習對無效承諾說不，在秩序與紀律中找回內在安定。",
  },
  水: {
    schedule: "重視夜間深度修復（亥子時段 21:00–01:00 減少高強度刺激），保留獨處沉澱時間。",
    diet: "補充充足溫水與黑芝麻、黑豆、海帶等清潤食材，避免過量咖啡因與熬夜透支。",
    environment: "適合靜謐深藍、墨青或微流動感空間，書房遠離喧囂並可搭配輕柔白噪音。",
    emotion: "水主智與彈性，遇阻時以柔克剛、多維思考，防過度擔憂而陷入拖延。",
  },
};

export function buildYongShenArbitrationTree(
  bazi: BaziResult,
  bridgeElement: ElementName
): YongShenArbitrationResult {
  const { dayMaster } = bazi;
  const monthZhi = bazi.pillars[1]?.zhi || "";
  const isExtremeSeason = ["亥", "子", "丑", "巳", "午", "未"].includes(monthZhi);
  const isSpecialExtreme =
    dayMaster.strengthLabel === "從格傾向" ||
    dayMaster.strengthScore <= 18 ||
    dayMaster.strengthScore >= 85;

  const steps: YongShenArbitrationStep[] = [
    {
      ruleId: "R-01",
      title: "從格與專旺先驗檢核",
      classicSource: "《淵海子平》《滴天髓》",
      status: isSpecialExtreme ? "主導定調" : "未觸發",
      verdict: isSpecialExtreme
        ? `日主強弱 ${dayMaster.strengthScore} 分（${dayMaster.strengthLabel}），須優先檢視順勢從格／專旺條件`
        : `日主強弱 ${dayMaster.strengthScore} 分（${dayMaster.strengthLabel}），未達極端從勢門檻，轉入常格正推`,
      rationale: isSpecialExtreme
        ? "原局單邊氣勢高度集中，不可機械套用一般扶抑，須檢核氣勢是否純粹無破。"
        : `得令=${dayMaster.deLing ? "是" : "否"}、得地 ${dayMaster.deDiCount} 處、得勢 ${dayMaster.deShiCount} 處，氣機尚有根源或制衡，歸入正格評斷。`,
    },
    {
      ruleId: "R-02",
      title: "寒暖燥濕急調候檢核",
      classicSource: "《窮通寶鑑》",
      status: isExtremeSeason ? "生效修正" : "輔助校驗",
      verdict: isExtremeSeason
        ? `生於「${monthZhi}」月（寒冬或炎夏極氣），調候優先權提升`
        : `生於「${monthZhi}」月（春秋過渡季），氣候相對平和，調候作輔助參考`,
      rationale: bazi.classicalCanon?.qiongtongVerdict || dayMaster.tiaoHou,
    },
    {
      ruleId: "R-03",
      title: "日主旺衰扶抑中和定向",
      classicSource: "《滴天髓》",
      status: isSpecialExtreme ? "輔助校驗" : "主導定調",
      verdict: `定調【${dayMaster.strengthLabel}】→ 喜用「${dayMaster.xiYong.join("・") || "中和"}」／忌神「${dayMaster.jiShen.join("・") || "無顯著忌神"}」`,
      rationale:
        dayMaster.strengthScore >= 55
          ? "原局日主氣勢偏旺，以克、洩、耗（官殺、食傷、財星）疏導過剩動能，使才華得以轉化為成果。"
          : dayMaster.strengthScore <= 45
          ? "原局日主氣勢偏弱，以生、扶（印星、比劫）厚植根基與底氣，方能承載財官機會。"
          : "原局日主趨近中和，重在維持五行流轉平衡，隨大運流年微調補洩。",
    },
    {
      ruleId: "R-04",
      title: "月令格局清濁與護格檢核",
      classicSource: "《子平真詮》",
      status: bazi.patternAudit ? "生效修正" : "輔助校驗",
      verdict: `核心格局【${dayMaster.patternName}】${bazi.patternAudit ? `（${bazi.patternAudit.grade}）` : ""}`,
      rationale:
        bazi.patternAudit?.verdict ||
        "以月令本氣透干與十神配置取格，喜用須護持格局清純，避免傷官見官或梟神奪食等破格組合。",
    },
    {
      ruleId: "R-05",
      title: "病藥辨證與五行通關校驗",
      classicSource: "《神峰通考》",
      status: "輔助校驗",
      verdict: `通關藥引取「${bridgeElement}」化解原局對峙`,
      rationale:
        bazi.branchInteractions && bazi.branchInteractions.length > 0
          ? `原局偵測到「${bazi.branchInteractions.slice(0, 3).join("、")}」等結構張力，以「${bridgeElement}」作中介橋樑可將對沖轉為相生流轉。`
          : `原局干支沖刑較緩，以「${bridgeElement}」為流通樞紐即可放大喜用神效益。`,
    },
  ];

  const primaryTarget: ElementName = dayMaster.xiYong[0] || bridgeElement || "木";
  const sortedByLowest = (Object.entries(bazi.elements) as [ElementName, { pct: number }][]).sort(
    (a, b) => a[1].pct - b[1].pct
  );
  const lowestEl = sortedByLowest[0]?.[0];
  const lowestPct = sortedByLowest[0]?.[1]?.pct ?? 0;

  const mythBuster =
    lowestEl && lowestEl !== primaryTarget && dayMaster.jiShen.includes(lowestEl)
      ? `破除「缺啥補啥」誤區：你的原局「${lowestEl}」占比最低（${lowestPct}%），但它在扶抑仲裁中屬於忌神，切忌盲目猛補${lowestEl}；應認準真正喜用神「${primaryTarget}」作為日常節奏與環境調養主軸。`
      : `認準喜用神「${primaryTarget}」而非只看五行數量多寡：養生與環境調養貴在補偏救弊、順應體質節奏（僅供生活起居參考，非醫療診斷建議）。`;

  const baseLifestyle = WUXING_LIFESTYLE_MAP[primaryTarget];

  return {
    steps,
    finalFormula: `喜用【${dayMaster.xiYong.join("・") || primaryTarget}】× 通關【${bridgeElement}】× 避忌【${dayMaster.jiShen.join("・") || "無"}】`,
    lifestyle: {
      targetElement: primaryTarget,
      mythBuster,
      ...baseLifestyle,
    },
  };
}

export function buildBaziAiMarkdownExport(
  bazi: BaziResult,
  activeYear: number,
  bridgeElement: ElementName,
  mode: "thick" | "thin" = "thick"
): string {
  const { dayMaster, trueSolar } = bazi;
  const arbitration = buildYongShenArbitrationTree(bazi, bridgeElement);
  const currentDaYun =
    bazi.daYun.find((d) => activeYear >= d.startYear && activeYear <= d.endYear) ||
    bazi.daYun[0];
  const drilldown = currentDaYun ? buildDaYunDrilldown(bazi, currentDaYun) : [];
  const activeYearItem = drilldown.find((y) => y.year === activeYear) || drilldown[0];

  // BaziQA v2.3.0 Thin-Chart Export (純四柱、藏干、十神、大運流年，去除神煞與過度衍生標籤以減少模型雜訊)
  if (mode === "thin") {
    const thinLines: string[] = [
      "【GENSHU 玄樞確定性精簡薄盤（BaziQA v2.3.0 Thin Chart）｜嚴禁重新推算干支】",
      "",
      "## 一、基礎時間與時區校驗",
      `- 公曆：${bazi.solarText} ｜ 農曆：${bazi.lunarText}（${bazi.zodiac}）`,
      `- 節氣：${bazi.jieQiContext}`,
      `- 真太陽時：${trueSolar.trueSolarTime}（偏移 ${trueSolar.totalOffsetMin >= 0 ? "+" : ""}${trueSolar.totalOffsetMin}m）`,
      bazi.lateZiAlternative
        ? `- 晚子時對照（day_kept_at_23h）：主盤日柱 ${bazi.pillars[2]?.ganZhi}（子初換日）；夜子不換日對照為日柱 ${bazi.lateZiAlternative.dayGanZhi}、時柱 ${bazi.lateZiAlternative.timeGanZhi}。`
        : "",
      bazi.adjacentHourAudit?.isBoundarySensitive
        ? `- 時辰邊界提示：${bazi.adjacentHourAudit.boundaryNote}（早一時辰 ${bazi.adjacentHourAudit.prev.hourGanZhi} / 晚一時辰 ${bazi.adjacentHourAudit.next.hourGanZhi}）`
        : "",
      "",
      "## 二、四柱基本盤面",
      "| 柱位 | 干支 | 天干十神 | 地支藏干（十神） | 納音 | 十二長生 | 旬空 |",
      "| --- | --- | --- | --- | --- | --- | --- |",
      ...bazi.pillars.map((p) => {
        if (bazi.hourPillarExcluded && p.label === "時柱") {
          return "| 時柱（未定） | — | — | — | — | — | — |";
        }
        const hidden = p.hiddenStems.map((h) => `${h.gan}(${h.tenGod})`).join("、");
        return `| ${p.label} | **${p.ganZhi}** | ${p.tenGod} | ${hidden} | ${p.naYin} | ${p.lifeStage} | ${p.kongWang} |`;
      }),
      "",
      "## 三、日主強弱與喜忌",
      `- 日主：${dayMaster.gan}${dayMaster.element}（${dayMaster.polarity}）｜ ${dayMaster.strengthLabel}（${dayMaster.strengthScore}/100）｜ 格局：${dayMaster.patternName}`,
      `- 喜用神：${dayMaster.xiYong.join("、")} ｜ 忌神：${dayMaster.jiShen.join("、")}`,
      `- 五行權重：${(["木", "火", "土", "金", "水"] as ElementName[]).map((el) => `${el} ${bazi.elements[el]?.pct ?? 0}%`).join("｜")}`,
      "",
      "## 四、大運與當前年分",
      `- 起運：${bazi.startLuckInfo ? `${bazi.startLuckInfo.direction} · ${bazi.startLuckInfo.startAgeText}` : "依節氣起運"}`,
      `- 八步大運：${bazi.daYun.map((d) => `${d.ganZhi}(${d.startAge}-${d.endAge}歲/${d.startYear}-${d.endYear})`).join(" → ")}`,
      activeYearItem
        ? `- 當前檢視年分：${activeYearItem.year} ${activeYearItem.ganZhi}年（大運 ${currentDaYun?.ganZhi || "—"}）`
        : "",
    ].filter((line, idx, arr) => !(line === "" && (idx === 0 || arr[idx - 1] === "")));
    return thinLines.join("\n");
  }

  const lines: string[] = [
    "【GENSHU 玄樞確定性排盤基準｜請以此四柱、藏干、十神、大運與五階用神仲裁為唯一依據，嚴禁重新推算干支】",
    "",
    "## 一、基礎天文與排盤資訊",
    `- 公曆時間：${bazi.solarText}`,
    `- 農曆時間：${bazi.lunarText}（生肖：${bazi.zodiac}）`,
    `- 節氣背景：${bazi.jieQiContext}`,
    `- 真太陽時校正：${trueSolar.trueSolarTime}（總偏差 ${trueSolar.totalOffsetMin >= 0 ? "+" : ""}${trueSolar.totalOffsetMin} 分鐘，經度差 ${trueSolar.longitudeOffsetMin} 分，均時差 ${trueSolar.equationOfTimeMin} 分）`,
    bazi.hourPillarExcluded ? "- 時柱說明：出生時辰未確定，時柱已標記降級排除。" : "- 時柱說明：四柱完整確定。",
    ...(bazi.lateZiAlternative
      ? [`- 晚子時雙派對照（BaziQA day_kept_at_23h）：主盤採子初換日（日柱 ${bazi.pillars[2]?.ganZhi}）；傳統夜子不換日為日柱 ${bazi.lateZiAlternative.dayGanZhi}、時柱 ${bazi.lateZiAlternative.timeGanZhi}。`]
      : []),
    ...(bazi.adjacentHourAudit?.isBoundarySensitive
      ? [`- 時辰邊界校驗：${bazi.adjacentHourAudit.boundaryNote}（早一時辰 ${bazi.adjacentHourAudit.prev.hourGanZhi}｜晚一時辰 ${bazi.adjacentHourAudit.next.hourGanZhi}）`]
      : []),
    "",
    "## 二、四柱命盤總表",
    "| 柱位 | 干支 | 天干十神 | 地支藏干（十神） | 納音 | 星運（十二長生） | 旬空 | 柱內神煞 |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ...bazi.pillars.map((p) => {
      if (bazi.hourPillarExcluded && p.label === "時柱") {
        return "| 時柱（未定） | — | — | — | — | — | — | 出生時辰未定，已隔離排除 |";
      }
      const hidden = p.hiddenStems.map((h) => `${h.gan}(${h.tenGod})`).join("、");
      const ss = (p.pillarShenSha || []).slice(0, 5).join("、") || "—";
      return `| ${p.label} | **${p.ganZhi}** | ${p.tenGod} | ${hidden} | ${p.naYin} | ${p.lifeStage} | ${p.kongWang} | ${ss} |`;
    }),
  ];

  if (bazi.threePillarsExtra && bazi.threePillarsExtra.length > 0) {
    lines.push(
      "",
      `- 三垣輔助：${bazi.threePillarsExtra.map((t) => `${t.label} ${t.ganZhi}（${t.naYin}）`).join("｜")}`
    );
  }

  lines.push(
    "",
    "## 三、五行佔比與五階用神決策樹（R-01 ~ R-05）",
    `- 五行歸一化佔比：${(["木", "火", "土", "金", "水"] as ElementName[])
      .map((el) => `${el} ${bazi.elements[el]?.pct ?? 0}%`)
      .join(" ｜ ")}`,
    `- 日主格局：${dayMaster.gan}${dayMaster.element}（${dayMaster.polarity}）｜${dayMaster.patternName}｜${dayMaster.strengthLabel}（${dayMaster.strengthScore}/100）`,
    `- 仲裁結論：${arbitration.finalFormula}`,
    ...arbitration.steps.map(
      (s) => `- [${s.ruleId}][${s.status}] ${s.title}（${s.classicSource}）：${s.verdict}`
    ),
    "",
    "## 四、原局干支合沖刑害與典籍佐證",
    `- 合沖刑害：${bazi.branchInteractions && bazi.branchInteractions.length > 0 ? bazi.branchInteractions.join("、") : "原局干支平和，無顯著沖刑害"}`,
    `- 調候摘要：${dayMaster.tiaoHou}`
  );

  if (bazi.classicalCanon) {
    lines.push(
      `- 《窮通寶鑑》檢核：${bazi.classicalCanon.qiongtongGrade} — ${bazi.classicalCanon.qiongtongVerdict}`,
      `- 《滴天髓》十干真義：${bazi.classicalCanon.ditiansuiQuote}`
    );
  }

  lines.push(
    "",
    "## 五、十年大運軌跡",
    ...bazi.daYun.map(
      (d) =>
        `- ${d.startAge}–${d.endAge} 歲（${d.startYear}–${d.endYear}）：**${d.ganZhi}**（${d.ganTenGod}・${d.element}・${d.favorability}）${currentDaYun?.index === d.index ? " ← 當前大運" : ""}`
    )
  );

  if (activeYearItem) {
    lines.push(
      "",
      `## 六、目標流年（${activeYearItem.year} ${activeYearItem.ganZhi}，虛歲 ${activeYearItem.age}）與十二流月`,
      `- 流年十神／星運：${activeYearItem.tenGod}／${activeYearItem.lifeStage}（順勢評估：${activeYearItem.favorability}，${activeYearItem.score} 分）`,
      `- 歲運互動警訊：${activeYearItem.alerts.length > 0 ? activeYearItem.alerts.map((a) => `${a.label}（${a.level}）`).join("、") : "無劇烈沖刑伏吟"}`,
      `- 十二流月干支：${activeYearItem.months.map((m) => `${m.lunarLabel.slice(0, 2)}${m.ganZhi}(${m.tenGod}/${m.favorability})`).join("、")}`
    );
  }

  lines.push(
    "",
    "---",
    "請根據以上確定性排盤與五階用神仲裁結果，為我深入分析：（1）未來 1–3 年事業與財務關鍵窗口；（2）需要提前避開的結構性盲點；（3）可執行的年度行動策略。"
  );

  return lines.join("\n");
}
