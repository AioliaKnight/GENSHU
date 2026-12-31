import type { ZiWeiPalaceView, ZiWeiResult } from "../types";
import {
  normalizeZiWeiPalaceKey,
  ZIWEI_FLOW_STAR_MONTH_HINT,
  ZIWEI_MONTHLY_PALACE_PLAYBOOK,
} from "../data/palaceAndTransitNarrativeDB";
import { BRANCHES, STEMS } from "../utils/ganZhiCore";

/**
 * ZiWei DouShu 12-Month Horoscope Timeline (流月運限), Small Limit (小限),
 * Dynamic Flow Stars (流祿／流羊／流陀／流馬) & School SiHua Comparison (中州派 vs 全書派).
 */

export type ZiWeiSiHuaSchool = "zhongzhou" | "quanshu";

export interface ZiWeiMonthlyDiffItem {
  month: number;
  monthLabel: string;
  stem: string;
  zhongzhouKe: string;
  quanshuKe: string;
  zhongzhouKePalace: string;
  quanshuKePalace: string;
}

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
  kePalace: string;
  jiPalace: string;
  hitsNatalJi: boolean;
  hitsNatalLu: boolean;
  hasSchoolDiff: boolean;
  schoolDiffNote?: string;
  tone: "jade" | "gold" | "cinnabar" | "indigo";
  verdict: string;
  classicalNote?: string;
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
  activeSchool: ZiWeiSiHuaSchool;
  activeSchoolLabel: string;
  schoolMethodology: string;
  hasDiff: boolean;
  zhongzhou: [string, string, string, string];
  quanshu: [string, string, string, string];
  monthlyDiffMonths: ZiWeiMonthlyDiffItem[];
  note: string;
}

export interface ZiWeiMonthlyHoroscopeResult {
  year: number;
  yearlyStem: string;
  yearlyPalace: string;
  douJunPalace: string;
  douJunBranch: string;
  smallLimitBranch: string;
  smallLimitPalace: string;
  flowStars: ZiWeiFlowStarItem[];
  months: ZiWeiMonthlySlot[];
  schoolComparison: ZiWeiSchoolComparison;
}

const MONTH_LABELS = [
  "正月", "二月", "三月", "四月", "五月", "六月",
  "七月", "八月", "九月", "十月", "十一月", "十二月",
] as const;

import {
  ZIWEI_SIHUA_ZHONGZHOU as ZHONGZHOU_SIHUA,
  ZIWEI_SIHUA_QUANSHU as QUANSHU_SIHUA,
} from "@/lib/engines/classicalConstants";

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
  gender: "male" | "female" = "male",
  schoolMode: ZiWeiSiHuaSchool = "zhongzhou"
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
      meaning: "當年容易反覆拖延或過度消耗心力之宮，宜以耐心磨細功夫。",
    },
    {
      name: "流馬（流年天馬）",
      branch: maBranch,
      palaceName: findPalaceByBranch(ziwei.palaces, maBranch)?.name || "命宮",
      nature: "動星",
      meaning: "當年變動加速、遠行出差、跨界拓展之動能方位。",
    },
  ];

  // Authentic Classical Small Limit (《紫微斗數全書》生年地支起小限，農曆生年算虛歲，男順女逆)
  const birthYearFromSolar = Number((ziwei.solarDate || "").split("-")[0]) || year - 30;
  const lunarBirthYear = ziwei.lunarMeta?.lunarYear ?? birthYearFromSolar;
  const birthYearBranchCandidate = (ziwei.chineseDate || "").trim().slice(1, 2);
  const birthYearBranch = BRANCHES.includes(birthYearBranchCandidate as (typeof BRANCHES)[number])
    ? birthYearBranchCandidate
    : BRANCHES[(((lunarBirthYear - 4) % 12) + 12) % 12];
  const smallStartBranch = SMALL_LIMIT_START_BRANCH[birthYearBranch] || "辰";
  const smallStartIdx = BRANCHES.indexOf(smallStartBranch as (typeof BRANCHES)[number]);
  const nominalAge = Math.max(1, year - lunarBirthYear + 1);
  const stepOffset = (nominalAge - 1) % 12;
  const smallLimitBranchTarget =
    gender === "female"
      ? BRANCHES[(smallStartIdx - stepOffset + 12) % 12]
      : BRANCHES[(smallStartIdx + stepOffset) % 12];
  const smallLimitObj =
    findPalaceByBranch(ziwei.palaces, smallLimitBranchTarget) || ziwei.palaces[0];

  // Authentic DouJun (流年斗君：流年歲建起正月，逆數至農曆生月，再順數至生時定正月)
  const effectiveLunarMonth = ziwei.lunarMeta?.effectiveLunarMonth;
  const shichenBranchIdx = ziwei.lunarMeta?.shichenBranchIndex ?? 0;
  const douJunIdx =
    typeof effectiveLunarMonth === "number" && effectiveLunarMonth >= 1 && effectiveLunarMonth <= 12
      ? (yearlyPalaceObj.index - (effectiveLunarMonth - 1) + shichenBranchIdx + 24) % 12
      : yearlyPalaceObj.index;
  const douJunObj = ziwei.palaces[douJunIdx] || yearlyPalaceObj;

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

  const activeSiHuaTable = schoolMode === "quanshu" ? QUANSHU_SIHUA : ZHONGZHOU_SIHUA;
  const activeSchoolLabel = schoolMode === "quanshu" ? "《全書》古典派" : "中州／三合派";
  const schoolMethodology =
    schoolMode === "quanshu"
      ? "依明代《紫微斗數全書》原典四化表：戊干太陽化科、庚干天府化科、壬干天府化科，偏重正曜威儀與宮位實象。"
      : "依香港王亭之中州／三合派通行四化表：戊干右弼化科、庚干太陰化科、壬干左輔化科，偏重輔弼助力與三方星系結構。";

  const monthlyDiffMonths: ZiWeiMonthlyDiffItem[] = [];
  const startStemIdx = FIVE_TIGER_START[yearlyStem] ?? 2;
  const months: ZiWeiMonthlySlot[] = Array.from({ length: 12 }, (_, mIdx) => {
    const monthStem = STEMS[(startStemIdx + mIdx) % 10];
    const monthBranch = BRANCHES[(2 + mIdx) % 12]; // 正月起寅
    const pIdx = (douJunIdx + mIdx) % 12;
    const palace = ziwei.palaces[pIdx] || ziwei.palaces[0];
    const zzMonth = ZHONGZHOU_SIHUA[monthStem] || ZHONGZHOU_SIHUA["甲"];
    const qsMonth = QUANSHU_SIHUA[monthStem] || QUANSHU_SIHUA["甲"];
    const [lu, quan, ke, ji] = activeSiHuaTable[monthStem] || activeSiHuaTable["甲"];
    const luPalace = findStarPalaceName(ziwei.palaces, lu);
    const kePalace = findStarPalaceName(ziwei.palaces, ke);
    const jiPalace = findStarPalaceName(ziwei.palaces, ji);
    const hasSchoolDiff = zzMonth.some((st, i) => st !== qsMonth[i]);
    const zzKePalace = findStarPalaceName(ziwei.palaces, zzMonth[2]);
    const qsKePalace = findStarPalaceName(ziwei.palaces, qsMonth[2]);
    const schoolDiffNote = hasSchoolDiff
      ? `「${monthStem}」干屬兩大宗派化科分歧月：中州／三合派為【${zzMonth[2]}化科（入${zzKePalace}）】，全書古典派為【${qsMonth[2]}化科（入${qsKePalace}）】；目前依【${activeSchoolLabel}】以【${ke}化科（${kePalace}）】為名聲貴人與解厄焦點。`
      : undefined;
    if (hasSchoolDiff) {
      monthlyDiffMonths.push({
        month: mIdx + 1,
        monthLabel: MONTH_LABELS[mIdx],
        stem: monthStem,
        zhongzhouKe: zzMonth[2],
        quanshuKe: qsMonth[2],
        zhongzhouKePalace: zzKePalace,
        quanshuKePalace: qsKePalace,
      });
    }

    const hitsNatalJi = Boolean(natalJiPalace && (jiPalace === natalJiPalace || palace.name === natalJiPalace));
    const hitsNatalLu = Boolean(natalLuPalace && (luPalace === natalLuPalace || palace.name === natalLuPalace));

    const palaceKey = normalizeZiWeiPalaceKey(palace.name);
    const playbook = ZIWEI_MONTHLY_PALACE_PLAYBOOK[palaceKey] || ZIWEI_MONTHLY_PALACE_PLAYBOOK["命宮"];
    const residentStars = palace.majorStars.filter((s) => !s.borrowed).map((s) => s.name);
    const oppPalace = ziwei.palaces[(pIdx + 6) % 12];
    const borrowedStars =
      palace.majorStars.filter((s) => s.borrowed).map((s) => s.name).length > 0
        ? palace.majorStars.filter((s) => s.borrowed).map((s) => s.name)
        : (oppPalace?.majorStars || []).filter((s) => !s.borrowed).map((s) => s.name);
    const isEmptyPalace = residentStars.length === 0;
    const starTag = !isEmptyPalace
      ? `（坐${residentStars.join("、")}）`
      : borrowedStars.length > 0 && oppPalace
      ? `（空宮借對宮【${oppPalace.name}】${borrowedStars.join("、")}）`
      : "（空宮借對宮星力）";

    // Preserve ALL colliding yearly flow stars & explicitly detect 祿馬交馳 (流祿 + 流馬)
    const monthFlowHits = flowStarsByBranch.get(palace.earthlyBranch) ?? [];
    const hasLuMa = monthFlowHits.includes("流祿") && monthFlowHits.includes("流馬");
    const flowNotes: string[] = [];
    if (hasLuMa) {
      flowNotes.push("逢「流祿會流馬（祿馬交馳）」，動中生財、跨界拓展與實質進帳紅利特別明顯");
    }
    for (const fh of monthFlowHits) {
      if (hasLuMa && (fh === "流祿" || fh === "流馬")) continue;
      const hint = ZIWEI_FLOW_STAR_MONTH_HINT[fh];
      if (hint) flowNotes.push(hint);
    }
    const flowCue = flowNotes.length > 0 ? `；${flowNotes.join("；")}` : "";

    const mLabel = MONTH_LABELS[mIdx];
    let tone: ZiWeiMonthlySlot["tone"] = "indigo";
    let verdict = "";

    if (hitsNatalJi && !hitsNatalLu) {
      tone = "cinnabar";
      const cinnabarVariants = [
        `${mLabel}走進【${palace.name}】${starTag}並觸動本命化忌軸（${ji}化忌入【${jiPalace}】），首重「${playbook.arena}」的風險控管：${playbook.jiGuard}${flowCue}。`,
        `來到${mLabel}，流月【${palace.name}】${starTag}牽動本命忌星脈絡（${ji}忌落【${jiPalace}】），「${playbook.arena}」宜放慢步調、先檢核細節：${playbook.jiGuard}${flowCue}。`,
        `${mLabel}流月宮落【${palace.name}】${starTag}，月干${monthStem}引動${ji}化忌疊照本命忌位，在「${playbook.arena}」切忌急躁拍板：${playbook.jiGuard}${flowCue}。`,
      ];
      verdict = cinnabarVariants[mIdx % cinnabarVariants.length];
    } else if (hitsNatalLu && !hitsNatalJi) {
      tone = "jade";
      const jadeVariants = [
        `${mLabel}入【${palace.name}】${starTag}疊加本命化祿紅利（${lu}化祿照【${luPalace}】），替「${playbook.arena}」打開順風窗口：${playbook.luPlay}${flowCue}。`,
        `步入${mLabel}，【${palace.name}】${starTag}喜逢雙祿共振（月干${lu}祿入【${luPalace}】），「${playbook.arena}」阻力明顯下降：${playbook.luPlay}${flowCue}。`,
        `${mLabel}流月落在【${palace.name}】${starTag}，受本命化祿加持、${lu}祿點亮【${luPalace}】，正是「${playbook.arena}」主動出擊的好時機：${playbook.luPlay}${flowCue}。`,
      ];
      verdict = jadeVariants[mIdx % jadeVariants.length];
    } else if (hitsNatalLu && hitsNatalJi) {
      tone = "gold";
      const goldVariants = [
        `${mLabel}入【${palace.name}】${starTag}呈現祿忌同動（${lu}祿入【${luPalace}】、${ji}忌入【${jiPalace}】），「${playbook.arena}」機會與考驗並存：${playbook.dualPlay}${flowCue}。`,
        `${mLabel}流月【${palace.name}】${starTag}同時引動本命祿忌兩端（${lu}祿照【${luPalace}】、${ji}忌牽【${jiPalace}】），處理「${playbook.arena}」宜一手抓紅利、一手留緩衝：${playbook.dualPlay}${flowCue}。`,
      ];
      verdict = goldVariants[mIdx % goldVariants.length];
    } else {
      const indigoVariants = [
        `${mLabel}節奏轉往【${palace.name}】${starTag}，核心舞台落在「${playbook.arena}」：月干${lu}化祿照【${luPalace}】、${ji}化忌落【${jiPalace}】，${playbook.steadyPlay}${flowCue}。`,
        `進入${mLabel}，流月命宮移至【${palace.name}】${starTag}，本月圍繞「${playbook.arena}」展開：資源助力偏向【${luPalace}】（${lu}祿），細節留心【${jiPalace}】（${ji}忌），${playbook.steadyPlay}${flowCue}。`,
        `${mLabel}重心在【${palace.name}】${starTag}，牽動「${playbook.arena}」日常推進；配合${lu}化祿引流【${luPalace}】並避開【${jiPalace}】的${ji}化忌毛刺，${playbook.steadyPlay}${flowCue}。`,
        `來到${mLabel}，【${palace.name}】${starTag}主導本月「${playbook.arena}」節拍：${lu}祿為【${luPalace}】添柴、${ji}忌提醒【${jiPalace}】守好邊界，${playbook.steadyPlay}${flowCue}。`,
      ];
      verdict = indigoVariants[mIdx % indigoVariants.length];
    }

    const emptyRuleNote = isEmptyPalace && oppPalace
      ? `；依《紫微斗數全書・空宮借星法》借對宮【${oppPalace.name}】主星為用`
      : "";
    const luMaNote = hasLuMa ? "；並成《全書》「祿馬交馳」動中得財之象" : "";
    const schoolKeSuffix = hasSchoolDiff
      ? `（${activeSchoolLabel}取${ke}化科照【${kePalace}】為貴人解厄點）`
      : "";
    verdict = `${verdict}${schoolKeSuffix}`;
    const classicalNote = `《${schoolMode === "quanshu" ? "紫微斗數全書・古典派" : "中州三合派・流月五虎遁"}》：${year}年${yearlyStem}干起月得「${monthStem}${monthBranch}」，月干四化「${lu}祿・${quan}權・${ke}科（${kePalace}）・${ji}忌」${emptyRuleNote}${luMaNote}。`;

    return {
      month: mIdx + 1,
      monthLabel: mLabel,
      monthStem,
      monthBranch,
      palaceIndex: palace.index,
      palaceName: palace.name,
      mutagens: { lu, quan, ke, ji },
      luPalace,
      kePalace,
      jiPalace,
      hitsNatalJi,
      hitsNatalLu,
      hasSchoolDiff,
      schoolDiffNote,
      tone,
      verdict,
      classicalNote,
    };
  });

  // School comparison on yearlyStem + all 12 monthly stems
  const zz = ZHONGZHOU_SIHUA[yearlyStem] || ZHONGZHOU_SIHUA["甲"];
  const qs = QUANSHU_SIHUA[yearlyStem] || QUANSHU_SIHUA["甲"];
  const hasDiff = zz.some((st, i) => st !== qs[i]);
  const diffMonthListText = monthlyDiffMonths
    .map((m) => `${m.monthLabel}（${m.stem}干）`)
    .join("、");
  const note = hasDiff
    ? `「${yearlyStem}」年干在兩大宗派存在四化差異：中州／三合派為【${zz.join("、")}】，全書古典派為【${qs.join("、")}】；本年另有 ${monthlyDiffMonths.length} 個分歧流月（${diffMonthListText}），切換上方宗派即同步重算全盤流月化科與落宮。`
    : `「${yearlyStem}」年干兩派四化一致（${zz.join("、")}），但本年仍有 ${monthlyDiffMonths.length} 個流月（${diffMonthListText}）屬戊／庚／壬干分歧月，已依【${activeSchoolLabel}】同步重算下方月盤化科與詳解。`;

  return {
    year,
    yearlyStem,
    yearlyPalace: yearlyPalaceObj.name,
    douJunPalace: douJunObj.name,
    douJunBranch: douJunObj.earthlyBranch,
    smallLimitBranch: smallLimitObj.earthlyBranch,
    smallLimitPalace: smallLimitObj.name,
    flowStars,
    months,
    schoolComparison: {
      stem: yearlyStem,
      activeSchool: schoolMode,
      activeSchoolLabel,
      schoolMethodology,
      hasDiff,
      zhongzhou: zz,
      quanshu: qs,
      monthlyDiffMonths,
      note,
    },
  };
}
