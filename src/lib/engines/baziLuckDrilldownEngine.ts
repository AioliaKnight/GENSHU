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

export interface LuckInteractionAlert {
  id: string;
  level: "高壓警訊" | "重要變動" | "吉兆契機";
  label: string;
  scope:
    | "歲運並臨"
    | "伏吟"
    | "反吟・天克地沖"
    | "沖月令提綱"
    | "夫妻宮感應"
    | "地支六合";
  detail: string;
  advice: string;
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

const TEN_GOD_MONTH_FOCUS: Record<string, string> = {
  比肩: "適合與同儕並肩推進專案，留意利益分工與資源重疊，避免意氣之爭。",
  劫財: "人脈往來熱絡但開銷易增，投資與合夥務必白紙黑字、預留現金緩衝。",
  食神: "靈感與表達順暢，利於作品產出、品牌累積與身心休養，宜穩紮穩打。",
  傷官: "思維敏銳且突破欲強，適合創意提案與技術攻堅，對上溝通宜留轉圜餘地。",
  偏財: "跨界機會與流動資源浮現，利於商業談判與副業拓展，忌盲目加槓桿。",
  正財: "務實經營見真章，適合優化本業現金流、報價與長期理財配置。",
  七殺: "外在壓力與KPI升溫，把挑戰轉化為明確里程碑，適合果斷除舊佈新。",
  正官: "名譽、升遷與制度檢核期，守規則重承諾能累積關鍵貴人信任。",
  偏印: "適合深度研究、轉換賽道或進修冷門專業，防過度內耗與鑽牛角尖。",
  正印: "貴人提攜與學養沉澱期，利於考證、簽約、整合資源與修復身心。",
};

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

    for (const p of bazi.pillars) {
      if (bazi.hourPillarExcluded && p.label === "時柱") continue;
      if (p.ganZhi === gz) {
        alerts.push({
          id: `fuyin-${p.label}-${year}`,
          level: p.label === "日柱" || p.label === "月柱" ? "高壓警訊" : "重要變動",
          label: `伏吟${p.label}（${gz}）`,
          scope: "伏吟",
          detail: `流年與原局${p.label}「${p.ganZhi}」干支完全相同，容易在該宮位對應領域出現反覆思量、舊事重演或階段性重整。`,
          advice: "面對重複出現的課題宜徹底清理根因，不宜倉促逃避，放慢節奏更能看清結構。",
        });
      } else if (isStemClash(gan, p.gan) && isBranchClash(zhi, p.zhi)) {
        alerts.push({
          id: `tkdc-${p.label}-${year}`,
          level: "高壓警訊",
          label: `天克地沖${p.label}（${gz}沖${p.ganZhi}）`,
          scope: "反吟・天克地沖",
          detail: `流年與原局${p.label}形成天干相沖、地支六沖的雙重震盪，通常代表環境轉換、職務異動或重大決策轉折。`,
          advice: "主動規劃變動（如搬遷、專案轉型或體檢）可有效釋放沖力，避免被動承壓。",
        });
      }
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

    const highRiskCount = alerts.filter((a) => a.level === "高壓警訊").length;
    const adjustedScore = Math.max(28, Math.min(96, baseScore - highRiskCount * 6));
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
        focus: TEN_GOD_MONTH_FOCUS[mTenGod] || "保持節奏穩定，順應喜用方向推進。",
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
  bridgeElement: ElementName
): string {
  const { dayMaster, trueSolar } = bazi;
  const arbitration = buildYongShenArbitrationTree(bazi, bridgeElement);
  const currentDaYun =
    bazi.daYun.find((d) => activeYear >= d.startYear && activeYear <= d.endYear) ||
    bazi.daYun[0];
  const drilldown = currentDaYun ? buildDaYunDrilldown(bazi, currentDaYun) : [];
  const activeYearItem = drilldown.find((y) => y.year === activeYear) || drilldown[0];

  const lines: string[] = [
    "【GENSHU 玄樞確定性排盤基準｜請以此四柱、藏干、十神、大運與五階用神仲裁為唯一依據，嚴禁重新推算干支】",
    "",
    "## 一、基礎天文與排盤資訊",
    `- 公曆時間：${bazi.solarText}`,
    `- 農曆時間：${bazi.lunarText}（生肖：${bazi.zodiac}）`,
    `- 節氣背景：${bazi.jieQiContext}`,
    `- 真太陽時校正：${trueSolar.trueSolarTime}（總偏差 ${trueSolar.totalOffsetMin >= 0 ? "+" : ""}${trueSolar.totalOffsetMin} 分鐘，經度差 ${trueSolar.longitudeOffsetMin} 分，均時差 ${trueSolar.equationOfTimeMin} 分）`,
    bazi.hourPillarExcluded ? "- 時柱說明：出生時辰未確定，時柱已標記降級排除。" : "- 時柱說明：四柱完整確定。",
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
