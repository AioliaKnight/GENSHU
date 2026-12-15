import type { ZiWeiPalaceView, ZiWeiResult } from "../types";
import {
  normalizeZiWeiPalaceKey,
  ZIWEI_FLOW_STAR_MONTH_HINT,
  ZIWEI_MONTHLY_PALACE_PLAYBOOK,
} from "../data/palaceAndTransitNarrativeDB";

/**
 * ZiWei DouShu 12-Month Horoscope Timeline (流月運限), Small Limit (小限),
 * Dynamic Flow Stars (流祿／流羊／流陀／流馬) & School SiHua Comparison (中州派 vs 全書派).
 */

export interface ZiWeiMonthlySlot {
  month: number; // 1..12
  monthLabel: string; // 正月..十二月
  monthStem: string;
  monthBranch: string;
  palaceIndex: number;
  palaceName: string;
  mutagens: {
    lu: string;
    quan: string;
    ke: string;
    ji: string;
  };
  luPalace: string;
  jiPalace: string;
  hitsNatalJi: boolean;
  hitsNatalLu: boolean;
  tone: "jade" | "gold" | "cinnabar" | "indigo";
  verdict: string;
}

export interface ZiWeiFlowStarItem {
  name: string;
  palaceName: string;
  branch: string;
  nature: "吉耀" | "煞耀" | "動星";
  meaning: string;
}

export interface ZiWeiSchoolComparison {
  stem: string;
  hasDiff: boolean;
  zhongzhou: [string, string, string, string];
  quanshu: [string, string, string, string];
  note: string;
}

export interface ZiWeiMonthlyHoroscopeResult {
  year: number;
  yearlyStem: string;
  yearlyPalace: string;
  smallLimitBranch: string;
  smallLimitPalace: string;
  flowStars: ZiWeiFlowStarItem[];
  months: ZiWeiMonthlySlot[];
  schoolComparison: ZiWeiSchoolComparison;
}

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;
const MONTH_LABELS = [
  "正月", "二月", "三月", "四月", "五月", "六月",
  "七月", "八月", "九月", "十月", "十一月", "十二月",
] as const;

// 中州派／現代三合主流十干四化表
const ZHONGZHOU_SIHUA: Record<string, [string, string, string, string]> = {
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

// 《紫微斗數全書》古典派十干四化表（庚、壬、戊、癸存在經典差異）
const QUANSHU_SIHUA: Record<string, [string, string, string, string]> = {
  甲: ["廉貞", "破軍", "武曲", "太陽"],
  乙: ["天機", "天梁", "紫微", "太陰"],
  丙: ["天同", "天機", "文昌", "廉貞"],
  丁: ["太陰", "天同", "天機", "巨門"],
  戊: ["貪狼", "太陰", "太陽", "天機"],
  己: ["武曲", "貪狼", "天梁", "文曲"],
  庚: ["太陽", "武曲", "天府", "天同"],
  辛: ["巨門", "太陽", "文曲", "文昌"],
  壬: ["天梁", "紫微", "天府", "武曲"],
  癸: ["破軍", "巨門", "太陰", "貪狼"],
};

// 流祿（祿存）依天干定地支
const LU_CUN_BRANCH: Record<string, string> = {
  甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳",
  己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子",
};

// 五虎遁月干起首（甲己之年丙作首...）
const FIVE_TIGER_START: Record<string, number> = {
  甲: 2, 己: 2, // 丙
  乙: 4, 庚: 4, // 戊
  丙: 6, 辛: 6, // 庚
  丁: 8, 壬: 8, // 壬
  戊: 0, 癸: 0, // 甲
};

function findStarPalaceName(palaces: ZiWeiPalaceView[], starName: string): string {
  const hit = palaces.find((p) =>
    p.majorStars
      .filter((s) => !s.borrowed)
      .concat(p.minorStars)
      .some((s) => s.name === starName)
  );
  return hit ? hit.name : "命宮";
}

function findPalaceByBranch(palaces: ZiWeiPalaceView[], branch: string): ZiWeiPalaceView | undefined {
  return palaces.find((p) => p.earthlyBranch === branch);
}

/**
 * Computes 12-Month Horoscope Timeline, Small Limit (小限), Yearly Dynamic Flow Stars (流耀),
 * and Zhongzhou vs Quanshu SiHua School Comparison from an existing ZiWeiResult.
 */
// 《紫微斗數全書》小限起宮口訣：寅午戌起辰、申子辰起戌、巳酉丑起未、亥卯未起丑
const SMALL_LIMIT_START_BRANCH: Record<string, string> = {
  寅: "辰", 午: "辰", 戌: "辰",
  申: "戌", 子: "戌", 辰: "戌",
  巳: "未", 酉: "未", 丑: "未",
  亥: "丑", 卯: "丑", 未: "丑",
};

export function calculateZiWeiMonthlyHoroscope(
  ziwei: ZiWeiResult,
  gender: "male" | "female" = "male"
): ZiWeiMonthlyHoroscopeResult {
  const year = ziwei.targetYearInfo.year;
  const yearlyStem = ziwei.targetYearInfo.yearlyStem || STEMS[(((year - 4) % 10) + 10) % 10];
  const yearlyBranch = BRANCHES[(((year - 4) % 12) + 12) % 12];
  const yearlyPalaceObj =
    ziwei.palaces.find((p) => p.name === ziwei.targetYearInfo.yearlyPalace) || ziwei.palaces[0];

  // Dynamic Yearly Flow Stars: 流祿、流羊、流陀、流馬
  const luBranch = LU_CUN_BRANCH[yearlyStem] || "寅";
  const luIdx = BRANCHES.indexOf(luBranch as (typeof BRANCHES)[number]);
  const yangBranch = BRANCHES[(luIdx + 1) % 12];
  const tuoBranch = BRANCHES[(luIdx + 11) % 12];
  const horseMap: Record<string, string> = {
    寅: "申", 午: "申", 戌: "申",
    申: "寅", 子: "寅", 辰: "寅",
    巳: "亥", 酉: "亥", 丑: "亥",
    亥: "巳", 卯: "巳", 未: "巳",
  };
  const maBranch = horseMap[yearlyBranch] || "寅";

  const flowStars: ZiWeiFlowStarItem[] = [
    {
      name: "流祿（流年祿存）",
      branch: luBranch,
      palaceName: findPalaceByBranch(ziwei.palaces, luBranch)?.name || "命宮",
      nature: "吉耀",
      meaning: "當年實質財源、資源挹注與正財穩定落點。",
    },
    {
      name: "流羊（流年擎羊）",
      branch: yangBranch,
      palaceName: findPalaceByBranch(ziwei.palaces, yangBranch)?.name || "命宮",
      nature: "煞耀",
      meaning: "當年開拓衝刺與銳氣所在，留意急躁摩擦或硬碰硬。",
    },
    {
      name: "流陀（流年陀羅）",
      branch: tuoBranch,
      palaceName: findPalaceByBranch(ziwei.palaces, tuoBranch)?.name || "命宮",
      nature: "煞耀",
      meaning: "當年容易反覆拖延或內耗之宮，宜以耐心磨細功夫。",
    },
    {
      name: "流馬（流年天馬）",
      branch: maBranch,
      palaceName: findPalaceByBranch(ziwei.palaces, maBranch)?.name || "命宮",
      nature: "動星",
      meaning: "當年變動加速、遠行出差、跨界拓展之動能方位。",
    },
  ];

  // Authentic Classical Small Limit (《紫微斗數全書》生年地支起小限，男順女逆行虛歲)
  const birthYearFromSolar = Number((ziwei.solarDate || "").split("-")[0]) || year - 30;
  const birthYearBranchCandidate = (ziwei.chineseDate || "").trim().slice(1, 2);
  const birthYearBranch = BRANCHES.includes(birthYearBranchCandidate as (typeof BRANCHES)[number])
    ? birthYearBranchCandidate
    : BRANCHES[(((birthYearFromSolar - 4) % 12) + 12) % 12];
  const smallStartBranch = SMALL_LIMIT_START_BRANCH[birthYearBranch] || "辰";
  const smallStartIdx = BRANCHES.indexOf(smallStartBranch as (typeof BRANCHES)[number]);
  const nominalAge = Math.max(1, year - birthYearFromSolar + 1);
  const stepOffset = (nominalAge - 1) % 12;
  const smallLimitBranchTarget =
    gender === "female"
      ? BRANCHES[(smallStartIdx - stepOffset + 12) % 12]
      : BRANCHES[(smallStartIdx + stepOffset) % 12];
  const smallLimitObj =
    findPalaceByBranch(ziwei.palaces, smallLimitBranchTarget) || ziwei.palaces[0];

  // Map yearly flow stars by branch for rich monthly collision commentary
  const flowStarsByBranch = new Map<string, string[]>();
  const addFlowTag = (br: string, label: string) => {
    const arr = flowStarsByBranch.get(br) ?? [];
    arr.push(label);
    flowStarsByBranch.set(br, arr);
  };
  addFlowTag(luBranch, "流祿");
  addFlowTag(yangBranch, "流羊");
  addFlowTag(tuoBranch, "流陀");
  addFlowTag(maBranch, "流馬");

  // Natal Lu & Ji palaces for monthly overlap detection
  const natalLuPalace = ziwei.siHuaSummary.find((s) => s.mutagen === "祿")?.palace;
  const natalJiPalace = ziwei.siHuaSummary.find((s) => s.mutagen === "忌")?.palace;

  const startStemIdx = FIVE_TIGER_START[yearlyStem] ?? 2;
  const months: ZiWeiMonthlySlot[] = Array.from({ length: 12 }, (_, mIdx) => {
    const monthStem = STEMS[(startStemIdx + mIdx) % 10];
    const monthBranch = BRANCHES[(2 + mIdx) % 12]; // 正月起寅
    const pIdx = (yearlyPalaceObj.index + mIdx) % 12;
    const palace = ziwei.palaces[pIdx] || ziwei.palaces[0];
    const [lu, quan, ke, ji] = ZHONGZHOU_SIHUA[monthStem] || ZHONGZHOU_SIHUA["甲"];
    const luPalace = findStarPalaceName(ziwei.palaces, lu);
    const jiPalace = findStarPalaceName(ziwei.palaces, ji);

    const hitsNatalJi = Boolean(natalJiPalace && (jiPalace === natalJiPalace || palace.name === natalJiPalace));
    const hitsNatalLu = Boolean(natalLuPalace && (luPalace === natalLuPalace || palace.name === natalLuPalace));

    const palaceKey = normalizeZiWeiPalaceKey(palace.name);
    const playbook = ZIWEI_MONTHLY_PALACE_PLAYBOOK[palaceKey] || ZIWEI_MONTHLY_PALACE_PLAYBOOK["命宮"];
    const residentStars = palace.majorStars.filter((s) => !s.borrowed).map((s) => s.name);
    const starTag = residentStars.length > 0 ? `（坐${residentStars.join("、")}）` : "（空宮借對宮星力）";
    const monthFlowHits = flowStarsByBranch.get(palace.earthlyBranch) ?? [];
    const flowCue = monthFlowHits.length > 0
      ? `；${ZIWEI_FLOW_STAR_MONTH_HINT[monthFlowHits[0]] || ""}`
      : "";

    let tone: ZiWeiMonthlySlot["tone"] = "indigo";
    let verdict = `${MONTH_LABELS[mIdx]}流月走入【${palace.name}】${starTag}，焦點落在「${playbook.arena}」：${lu}化祿照【${luPalace}】、${ji}化忌落【${jiPalace}】，${playbook.steadyPlay}${flowCue}。`;

    if (hitsNatalJi && !hitsNatalLu) {
      tone = "cinnabar";
      verdict = `${MONTH_LABELS[mIdx]}入【${palace.name}】${starTag}並引動本命化忌軸（${ji}化忌入${jiPalace}），牽動「${playbook.arena}」：${playbook.jiGuard}${flowCue}。`;
    } else if (hitsNatalLu && !hitsNatalJi) {
      tone = "jade";
      verdict = `${MONTH_LABELS[mIdx]}入【${palace.name}】${starTag}疊加本命化祿紅利（${lu}化祿照${luPalace}），直指「${playbook.arena}」順風窗口：${playbook.luPlay}${flowCue}。`;
    } else if (hitsNatalLu && hitsNatalJi) {
      tone = "gold";
      verdict = `${MONTH_LABELS[mIdx]}入【${palace.name}】${starTag}呈祿忌同動（${lu}祿入${luPalace}、${ji}忌入${jiPalace}），「${playbook.arena}」機會與阻力並行：${playbook.dualPlay}${flowCue}。`;
    }

    return {
      month: mIdx + 1,
      monthLabel: MONTH_LABELS[mIdx],
      monthStem,
      monthBranch,
      palaceIndex: palace.index,
      palaceName: palace.name,
      mutagens: { lu, quan, ke, ji },
      luPalace,
      jiPalace,
      hitsNatalJi,
      hitsNatalLu,
      tone,
      verdict,
    };
  });

  // School comparison on yearlyStem (or natal stem if available)
  const zz = ZHONGZHOU_SIHUA[yearlyStem] || ZHONGZHOU_SIHUA["甲"];
  const qs = QUANSHU_SIHUA[yearlyStem] || QUANSHU_SIHUA["甲"];
  const hasDiff = zz.some((s, i) => s !== qs[i]);
  const note = hasDiff
    ? `「${yearlyStem}」干在兩大宗派存在四化差異：中州／三合派為【${zz.join("、")}】，全書派為【${qs.join("、")}】，解盤時可交叉參看兩者落宮。`
    : `「${yearlyStem}」干在中州／三合派與全書派四化完全一致（${zz.join("、")}），無派別分歧。`;

  return {
    year,
    yearlyStem,
    yearlyPalace: yearlyPalaceObj.name,
    smallLimitBranch: smallLimitObj.earthlyBranch,
    smallLimitPalace: smallLimitObj.name,
    flowStars,
    months,
    schoolComparison: {
      stem: yearlyStem,
      hasDiff,
      zhongzhou: zz,
      quanshu: qs,
      note,
    },
  };
}
