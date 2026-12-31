import { astro } from "iztro";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { computeZiWeiFlyingSiHua } from "../data/ziweiSiHuaFeiXingDB";
import { formatZiWeiPalaceName } from "../data/ziweiSynthesisDB";
import type {
  BirthInput,
  TrueSolarTimeResult,
  ZiWeiPalaceView,
  ZiWeiPlateSnapshot,
  ZiWeiPlateType,
  ZiWeiResult,
} from "../types";
import { computeTrueSolarTime } from "./trueSolarTime";

import {
  ZIWEI_SIHUA_QUANSHU,
  ZIWEI_SIHUA_ZHONGZHOU as TEN_STEM_SIHUA,
} from "@/lib/engines/classicalConstants";
import { lookupDoushuGujiCanons } from "../data/ziweiDoushuGujiCanonDB";

const PLATE_LABELS: Record<ZiWeiPlateType, string> = {
  heaven: "天盤（本命原局）",
  earth: "地盤（身宮立命）",
  human: "人盤（福德立命）",
};

function resolveSiHuaTable(school: "zhongzhou" | "quanshu") {
  return school === "quanshu" ? ZIWEI_SIHUA_QUANSHU : TEN_STEM_SIHUA;
}

function remapNatalSiHua(
  palaces: ZiWeiPalaceView[],
  yearStem: string,
  school: "zhongzhou" | "quanshu",
): ZiWeiPalaceView[] {
  const table = resolveSiHuaTable(school)[yearStem];
  if (!table) return palaces;
  const starToMutagen = new Map<string, "祿" | "權" | "科" | "忌">([
    [table[0], "祿"],
    [table[1], "權"],
    [table[2], "科"],
    [table[3], "忌"],
  ]);
  const remapStar = <T extends { name: string; mutagen?: string }>(star: T): T => ({
    ...star,
    mutagen: starToMutagen.get(star.name),
  });
  return palaces.map((p) => ({
    ...p,
    majorStars: p.majorStars.map(remapStar),
    minorStars: p.minorStars.map(remapStar),
  }));
}

function buildLunarMeta(
  astrolabe: ReturnType<typeof astro.bySolar>,
  shichenIndex: number
): ZiWeiResult["lunarMeta"] {
  const raw = (
    astrolabe as {
      rawDates?: {
        lunarDate?: {
          lunarYear: number;
          lunarMonth: number;
          lunarDay: number;
          isLeap: boolean;
        };
      };
    }
  ).rawDates?.lunarDate;
  if (!raw) return undefined;
  const effectiveLunarMonth =
    raw.isLeap && raw.lunarDay > 15 ? (raw.lunarMonth % 12) + 1 : raw.lunarMonth;
  return {
    lunarYear: raw.lunarYear,
    lunarMonth: raw.lunarMonth,
    lunarDay: raw.lunarDay,
    isLeap: Boolean(raw.isLeap),
    effectiveLunarMonth,
    shichenBranchIndex: shichenIndex === 12 ? 0 : shichenIndex,
  };
}

/**
 * 依據十二宮計算《紫微斗數全書》代表性格局徽章（嚴格分離原生正曜與空宮借星，並檢核真鄰宮夾持）。
 */
export function computeZiWeiPatternBadges(palaces: ZiWeiPalaceView[]): string[] {
  const mingPalace = palaces.find((p) => p.name === "命宮" || p.name === "命") || palaces[0];
  const prevPalace = palaces[(mingPalace.index + 11) % 12];
  const nextPalace = palaces[(mingPalace.index + 1) % 12];
  const collectNative = (pal: ZiWeiPalaceView): Set<string> =>
    new Set<string>([
      ...pal.majorStars.filter((s) => !s.borrowed).map((s) => s.name),
      ...pal.minorStars.map((s) => s.name),
      ...pal.adjectiveStars,
    ]);
  const prevNativeStars = collectNative(prevPalace);
  const nextNativeStars = collectNative(nextPalace);
  const hasTrueClamp = (a: string, b: string) =>
    (prevNativeStars.has(a) && nextNativeStars.has(b)) ||
    (prevNativeStars.has(b) && nextNativeStars.has(a));

  const sanFangStars = new Set<string>();
  const sanFangAllStars = new Set<string>();
  const sanFangHasLu = mingPalace.sanFangIndices.some((idx) =>
    palaces[idx].majorStars
      .filter((s) => !s.borrowed)
      .concat(palaces[idx].minorStars)
      .some((s) => s.mutagen === "祿")
  );
  for (const idx of mingPalace.sanFangIndices) {
    for (const s of palaces[idx].majorStars.filter((st) => !st.borrowed)) {
      sanFangStars.add(s.name);
      sanFangAllStars.add(s.name);
    }
    for (const s of palaces[idx].minorStars) sanFangAllStars.add(s.name);
    for (const s of palaces[idx].adjectiveStars) sanFangAllStars.add(s);
  }
  const mingMajorSet = new Set(
    mingPalace.majorStars.filter((s) => !s.borrowed).map((s) => s.name)
  );
  const patternBadges: string[] = [];

  if (mingMajorSet.has("紫微") && mingMajorSet.has("天府")) {
    patternBadges.push("紫府同宮尊貴格");
  } else if (sanFangStars.has("紫微") && sanFangStars.has("天府")) {
    patternBadges.push("紫府朝垣統御格");
  }
  if (mingMajorSet.has("紫微") && sanFangAllStars.has("左輔") && sanFangAllStars.has("右弼")) {
    patternBadges.push("君臣慶會領袖格");
  }
  if (sanFangStars.has("七殺") && sanFangStars.has("破軍") && sanFangStars.has("貪狼")) {
    patternBadges.push("殺破狼變動開創格");
  }
  if (sanFangStars.has("天機") && sanFangStars.has("太陰") && sanFangStars.has("天同") && sanFangStars.has("天梁")) {
    patternBadges.push("機月同梁策劃格");
  }
  if (sanFangStars.has("天府") && sanFangStars.has("天相")) {
    patternBadges.push("府相朝垣穩健格");
  }
  if (sanFangStars.has("太陽") && sanFangStars.has("天梁") && (sanFangAllStars.has("文昌") || sanFangAllStars.has("祿存"))) {
    patternBadges.push("陽梁昌祿名譽格");
  }
  if (mingMajorSet.has("武曲") && mingMajorSet.has("貪狼")) {
    patternBadges.push("武貪同行大器晚成格");
  }
  if (mingMajorSet.has("貪狼") && (sanFangAllStars.has("火星") || sanFangAllStars.has("鈴星"))) {
    patternBadges.push("火鈴貪暴發突破格");
  }
  if (mingMajorSet.has("太陽") && mingPalace.earthlyBranch === "午") {
    patternBadges.push("日麗中天尊榮格");
  }
  if (mingMajorSet.has("太陽") && mingPalace.earthlyBranch === "卯") {
    patternBadges.push("日照雷門富貴格");
  }
  if (mingMajorSet.has("太陰") && mingPalace.earthlyBranch === "亥") {
    patternBadges.push("月朗天門清貴格");
  }
  if (mingMajorSet.has("巨門") && (mingPalace.earthlyBranch === "子" || mingPalace.earthlyBranch === "午")) {
    patternBadges.push("石中隱玉大器格");
  }
  if (mingMajorSet.has("天機") && mingMajorSet.has("巨門")) {
    patternBadges.push("機巨同臨謀略格");
  }
  if (sanFangStars.has("太陽") && sanFangStars.has("巨門")) {
    patternBadges.push("巨日會照論辯格");
  }
  if (sanFangHasLu && sanFangAllStars.has("祿存")) {
    patternBadges.push("雙祿交流富厚格");
  }
  if ((sanFangHasLu || sanFangAllStars.has("祿存")) && sanFangAllStars.has("天馬")) {
    patternBadges.push("祿馬交馳遠財格");
  }
  if (hasTrueClamp("左輔", "右弼")) {
    patternBadges.push("左右夾命得助格");
  }
  if (hasTrueClamp("文昌", "文曲")) {
    patternBadges.push("昌曲夾命才華格");
  }
  if (mingPalace.isEmptyPalace) {
    patternBadges.push(`命無正曜（借${mingPalace.borrowedFrom}星 · 彈性高）`);
  }
  if (patternBadges.length === 0) {
    patternBadges.push(`${mingPalace.majorStars.map((s) => s.name).join("·") || "主星"}坐命格`);
  }
  return patternBadges;
}

function buildZiWeiPlateSnapshot(
  astrolabe: ReturnType<typeof astro.bySolar>,
  plateType: ZiWeiPlateType,
  targetYear: number,
  shichenIndex: number,
  siHuaSchool: "zhongzhou" | "quanshu" = "zhongzhou",
): ZiWeiPlateSnapshot {
  const rawPalaces = astrolabe.palaces;

  const emptyPalaces: ZiWeiResult["emptyPalaces"] = [];
  const siHuaSummary: ZiWeiResult["siHuaSummary"] = [];
  const huaJiAlerts: ZiWeiResult["huaJiAlerts"] = [];

  const palaces: ZiWeiPalaceView[] = rawPalaces.map((p, idx) => {
    const oppIdx = (idx + 6) % 12;
    const triA = (idx + 4) % 12;
    const triB = (idx + 8) % 12;
    const oppPalace = rawPalaces[oppIdx];

    const isEmpty = !p.majorStars || p.majorStars.length === 0;
    const nativeMajorStars = (p.majorStars || []).map((s) => ({
      name: s.name,
      brightness: s.brightness || undefined,
      mutagen: s.mutagen || undefined,
      borrowed: false,
    }));

    let majorStars = nativeMajorStars;
    let borrowedFrom: string | undefined;
    if (isEmpty && oppPalace && oppPalace.majorStars?.length) {
      borrowedFrom = oppPalace.name;
      majorStars = oppPalace.majorStars.map((s) => ({
        name: s.name,
        brightness: s.brightness || undefined,
        mutagen: s.mutagen || undefined,
        borrowed: true,
      }));
      emptyPalaces.push({
        palace: p.name,
        borrowedFrom: oppPalace.name,
        stars: oppPalace.majorStars.map((s) => s.name),
      });
    }

    const minorStars = (p.minorStars || []).map((s) => ({
      name: s.name,
      brightness: s.brightness || undefined,
      mutagen: s.mutagen || undefined,
    }));

    // Collect natal Si Hua (祿權科忌) from ALL native major & minor stars
    for (const s of [...nativeMajorStars, ...minorStars]) {
      if (s.mutagen && ["祿", "權", "科", "忌"].includes(s.mutagen)) {
        siHuaSummary.push({
          mutagen: s.mutagen as "祿" | "權" | "科" | "忌",
          star: s.name,
          palace: p.name,
        });
      }
    }

    return {
      index: idx,
      name: p.name,
      heavenlyStem: p.heavenlyStem,
      earthlyBranch: p.earthlyBranch,
      isBodyPalace: p.isBodyPalace,
      isOriginalPalace: p.isOriginalPalace,
      isEmptyPalace: isEmpty,
      borrowedFrom,
      majorStars,
      minorStars,
      adjectiveStars: (p.adjectiveStars || []).map((s) => toTraditionalDaoistText(s.name)),
      changsheng12: p.changsheng12 ? toTraditionalDaoistText(p.changsheng12) : undefined,
      boshi12: p.boshi12 ? toTraditionalDaoistText(p.boshi12) : undefined,
      jiangqian12: p.jiangqian12 ? toTraditionalDaoistText(p.jiangqian12) : undefined,
      suiqian12: p.suiqian12 ? toTraditionalDaoistText(p.suiqian12) : undefined,
      smallLimitAges: Array.isArray(p.ages) ? p.ages.slice(0, 8) : undefined,
      decadalRange: p.decadal?.range || [0, 0],
      sanFangIndices: [idx, oppIdx, triA, triB],
    };
  });

  const yearStem = (astrolabe.chineseDate || "").trim().charAt(0);
  const remappedPalaces = remapNatalSiHua(palaces, yearStem, siHuaSchool);
  palaces.splice(0, palaces.length, ...remappedPalaces);
  siHuaSummary.length = 0;
  for (const p of palaces) {
    for (const s of [...p.majorStars.filter((st) => !st.borrowed), ...p.minorStars]) {
      if (s.mutagen && ["祿", "權", "科", "忌"].includes(s.mutagen)) {
        siHuaSummary.push({
          mutagen: s.mutagen as "祿" | "權" | "科" | "忌",
          star: s.name,
          palace: p.name,
        });
      }
    }
  }

  // Sort SiHua in canonical order 祿 -> 權 -> 科 -> 忌
  const siHuaOrder: Record<string, number> = { 祿: 0, 權: 1, 科: 2, 忌: 3 };
  siHuaSummary.sort((a, b) => (siHuaOrder[a.mutagen] ?? 9) - (siHuaOrder[b.mutagen] ?? 9));

  const scope = astrolabe.horoscope(`${targetYear}-06-15`, shichenIndex);
  const yearlyIndex = scope.yearly.index;
  const decadalIndex = scope.decadal.index;
  const yearlyPalace = palaces[yearlyIndex]?.name || "命宮";
  const decadalPalace = palaces[decadalIndex]?.name || "命宮";
  const decadalStem = palaces[decadalIndex]?.heavenlyStem || scope.decadal.heavenlyStem || "";
  const schoolTable = resolveSiHuaTable(siHuaSchool);
  const yearlyMutagens =
    schoolTable[scope.yearly.heavenlyStem] ?? (scope.yearly.mutagen || []);
  const decadalMutagens =
    schoolTable[decadalStem] ?? (scope.decadal.mutagen || []);

  const findNativeStarPalace = (starName: string | undefined) =>
    starName
      ? palaces.find((p) =>
          p.majorStars
            .filter((s) => !s.borrowed)
            .concat(p.minorStars)
            .some((s) => s.name === starName)
        )
      : undefined;

  const natalJi = siHuaSummary.find((s) => s.mutagen === "忌");
  const yearlyLuStar = yearlyMutagens[0];
  const yearlyJiStar = yearlyMutagens[3];
  const decadalJiStar = decadalMutagens[3];

  const decadalJiPalace = findNativeStarPalace(decadalJiStar);
  const yearlyJiPalace = findNativeStarPalace(yearlyJiStar);
  const yearlyLuPalace = findNativeStarPalace(yearlyLuStar);

  let pressureScore = 42;

  if (natalJi) {
    const natalJiPalaceObj = palaces.find((p) => p.name === natalJi.palace);
    const natalJiOpp = natalJiPalaceObj ? palaces[(natalJiPalaceObj.index + 6) % 12]?.name : "";
    const natalJiPalFull = formatZiWeiPalaceName(natalJi.palace);
    const natalJiOppFull = formatZiWeiPalaceName(natalJiOpp || "遷移");
    huaJiAlerts.push({
      level: "留意",
      description: `本命【${natalJi.star}化忌】落入${natalJiPalFull}，並沖照對宮【${natalJiOppFull}】，一生在該領域特別看重與執著，宜先定好邊界與停損再發力。`,
      basis: `本命四化 · ${natalJiPalFull}（${natalJi.star}忌）`,
    });

    if (yearlyPalace === natalJi.palace || yearlyPalace === natalJiOpp) {
      pressureScore += 26;
      huaJiAlerts.push({
        level: "高壓",
        description: `${targetYear} 流年命宮行入【${formatZiWeiPalaceName(yearlyPalace)}】，引動本命化忌軸線（${natalJiPalFull}↔${natalJiOppFull}），該年重大決策忌衝動、合約與合夥條款需逐條核對。`,
        basis: `${targetYear} 流年引動本命化忌軸`,
      });
    }

    if (decadalJiPalace && natalJiPalaceObj) {
      const sameOrOpp =
        decadalJiPalace.index === natalJiPalaceObj.index ||
        decadalJiPalace.index === (natalJiPalaceObj.index + 6) % 12;
      if (sameOrOpp) {
        pressureScore += 14;
        huaJiAlerts.push({
          level: "高壓",
          description: `現行大限【${decadalJiStar}化忌】與本命【${natalJi.star}化忌】同軸交會（${formatZiWeiPalaceName(decadalJiPalace.name)}↔${natalJiPalFull}），此大限（十年）須以穩健守成與結構化風控為先。`,
          basis: `本命忌 × 大限忌 十年同軸疊加`,
        });
      }
    }
  }

  if (yearlyJiStar && decadalJiStar && yearlyJiStar === decadalJiStar) {
    pressureScore += 22;
    huaJiAlerts.push({
      level: "高壓",
      description: `大限與 ${targetYear} 流年出現「雙化忌疊沖」於【${yearlyJiStar}】（${yearlyJiPalace ? formatZiWeiPalaceName(yearlyJiPalace.name) : "核心宮位"}），該宮與對宮為年度首要風控焦點。`,
      basis: `大限化忌(${decadalJiStar}) × 流年化忌(${yearlyJiStar}) 疊加`,
    });
  } else if (yearlyJiStar && natalJi && yearlyJiStar === natalJi.star) {
    pressureScore += 16;
    const natalJiPalFull = formatZiWeiPalaceName(natalJi.palace);
    huaJiAlerts.push({
      level: "高壓",
      description: `${targetYear} 流年【${yearlyJiStar}化忌】與本命生年忌同星疊加於${natalJiPalFull}，形成「本命忌 × 流年忌」雙忌共振，該宮位與對宮今年務必採保守風控與書面複核。`,
      basis: `本命忌(${natalJi.star}) × ${targetYear} 流年忌(${yearlyJiStar}) 同星雙忌`,
    });
  } else if (yearlyJiStar && yearlyJiPalace) {
    pressureScore += 12;
    const yearlyJiOppName = formatZiWeiPalaceName(palaces[(yearlyJiPalace.index + 6) % 12]?.name || "對宮");
    huaJiAlerts.push({
      level: "留意",
      description: `${targetYear} 流年【${yearlyJiStar}化忌】落入${formatZiWeiPalaceName(yearlyJiPalace.name)}（沖對宮${yearlyJiOppName}），今年在此領域宜降槓桿、預留安全邊際。`,
      basis: `${targetYear} 流年四化（${scope.yearly.heavenlyStem}干）`,
    });
  }

  const yearlySanFang = palaces[yearlyIndex]?.sanFangIndices || [];
  if (yearlyLuPalace && yearlySanFang.includes(yearlyLuPalace.index)) {
    pressureScore -= 10;
  }

  // Flying Star Self-Mutagen (飛星四化・宮干離心自化忌 / 自化祿) on 4 core palaces
  const coreSelfCheckNames = new Set(["命", "財帛", "官祿", "夫妻"]);
  for (const p of palaces) {
    if (!coreSelfCheckNames.has(p.name.replace(/宮$/, ""))) continue;
    const stemRule = resolveSiHuaTable(siHuaSchool)[p.heavenlyStem];
    if (!stemRule) continue;
    const nativeNames = new Set(
      p.majorStars.filter((s) => !s.borrowed).concat(p.minorStars).map((s) => s.name)
    );
    const [luStar, , , jiStar] = stemRule;
    if (nativeNames.has(jiStar)) {
      pressureScore += 6;
      const palFull = formatZiWeiPalaceName(p.name);
      huaJiAlerts.push({
        level: "留意",
        description: `飛星四化檢出【${palFull}（${p.heavenlyStem}${p.earthlyBranch}）】宮干引發「${jiStar}離心自化忌」，此領域資源易來去匆匆或心態反覆，宜以制度化鎖定機制減少無謂耗損。`,
        basis: `飛星四化 · ${palFull}${p.heavenlyStem}干自化忌(${jiStar})`,
      });
    } else if (nativeNames.has(luStar)) {
      pressureScore -= 3;
    }
  }

  // Authentic Classical ZiWei Pattern Recognition (strictly separates native vs borrowed stars & true clamps)
  const mingPalace = palaces.find((p) => p.name === "命宮") || palaces[0];
  const patternBadges = computeZiWeiPatternBadges(palaces);

  const shenPalace = palaces.find((p) => p.isBodyPalace);

  // Compute Northern-School Flying-Star SiHua (本命宮干飛四化 & 流年干飛四化)
  const schoolTuple = resolveSiHuaTable(siHuaSchool)[mingPalace.heavenlyStem];
  const schoolRow = schoolTuple
    ? { stem: mingPalace.heavenlyStem, formula: schoolTuple.join(""), 化祿: schoolTuple[0], 化權: schoolTuple[1], 化科: schoolTuple[2], 化忌: schoolTuple[3] }
    : undefined;
  const yearlyTuple = resolveSiHuaTable(siHuaSchool)[scope.yearly.heavenlyStem];
  const yearlyRow = yearlyTuple
    ? { stem: scope.yearly.heavenlyStem, formula: yearlyTuple.join(""), 化祿: yearlyTuple[0], 化權: yearlyTuple[1], 化科: yearlyTuple[2], 化忌: yearlyTuple[3] }
    : undefined;
  const flyingMing = computeZiWeiFlyingSiHua(
    palaces,
    `本命宮干（${mingPalace.heavenlyStem}${mingPalace.earthlyBranch}）`,
    mingPalace.name,
    mingPalace.heavenlyStem,
    schoolRow,
  );
  const flyingYearly = computeZiWeiFlyingSiHua(
    palaces,
    `${targetYear} 流年干（${scope.yearly.heavenlyStem}）`,
    yearlyPalace,
    scope.yearly.heavenlyStem,
    yearlyRow,
  );

  return {
    plateType,
    label: PLATE_LABELS[plateType],
    fiveElementsClass: astrolabe.fiveElementsClass,
    mingPalaceBranch: mingPalace.earthlyBranch,
    shenPalaceName: shenPalace?.name || "命宮",
    palaces,
    emptyPalaces,
    siHuaSummary,
    huaJiAlerts,
    flyingSiHua: {
      mingPalace: flyingMing,
      yearly: flyingYearly,
    },
    targetYearInfo: {
      year: targetYear,
      yearlyPalace,
      yearlyStem: scope.yearly.heavenlyStem,
      yearlyMutagens: yearlyMutagens.map((st, i) => `${st}化${["祿", "權", "科", "忌"][i]}`),
      decadalPalace,
      pressureScore: Math.max(20, Math.min(95, pressureScore)),
    },
    patternBadges: patternBadges.slice(0, 4),
    doushuGujiCitations: lookupDoushuGujiCanons(
      mingPalace.majorStars.map((s) => s.name),
      `${astrolabe.chineseDate}|${plateType}|${mingPalace.earthlyBranch}|${astrolabe.fiveElementsClass}`,
      2
    ),
  };
}

export function calculateZiWei(input: BirthInput, precomputedTrueSolar?: TrueSolarTimeResult): ZiWeiResult {
  const siHuaSchool = input.siHuaSchool === "quanshu" ? "quanshu" : "zhongzhou";
  const trueSolar =
    precomputedTrueSolar ??
    computeTrueSolarTime(
      input.date,
      input.time,
      input.longitude ?? 120.0,
      input.timezoneOffset ?? 8,
      input.latitude,
      input.timeConvention ?? "true_solar"
    );
  const { year, month, day, hour, minute } = trueSolar.solarDate;
  const solarStr = `${year}-${month}-${day}`;
  const genderLabel = input.gender === "male" ? "男" : "女";
  const targetYear = input.targetYear || new Date().getFullYear();

  // 閏月：fixLeap: true（十五日含以前作本月，十六日起作次月）。晚子時：時辰索引 12，預設進日作次日早子安星。
  // 計算口徑維持不變；流派並列說明見 src/lib/conventions.ts。
  const heavenAstrolabe = astro.bySolar(solarStr, trueSolar.shichenIndex, genderLabel, true, "zh-TW");
  const heavenSnap = buildZiWeiPlateSnapshot(
    heavenAstrolabe,
    "heaven",
    targetYear,
    trueSolar.shichenIndex,
    siHuaSchool,
  );

  // Authentic Zhongzhou School Earth Plate (地盤：身宮立命) & Human Plate (人盤：福德宮立命)
  const earthAstrolabe = astro.withOptions({
    type: "solar",
    dateStr: solarStr,
    timeIndex: trueSolar.shichenIndex,
    gender: genderLabel,
    fixLeap: true, // 與天盤相同：閏月前十五／後十六分割，禁止改為整月作次月
    language: "zh-TW",
    astroType: "earth",
    config: { algorithm: "zhongzhou" },
  });
  const humanAstrolabe = astro.withOptions({
    type: "solar",
    dateStr: solarStr,
    timeIndex: trueSolar.shichenIndex,
    gender: genderLabel,
    fixLeap: true,
    language: "zh-TW",
    astroType: "human",
    config: { algorithm: "zhongzhou" },
  });

  const earthSnap = buildZiWeiPlateSnapshot(
    earthAstrolabe,
    "earth",
    targetYear,
    trueSolar.shichenIndex,
    siHuaSchool,
  );
  const humanSnap = buildZiWeiPlateSnapshot(
    humanAstrolabe,
    "human",
    targetYear,
    trueSolar.shichenIndex,
    siHuaSchool,
  );

  // Zhongzhou School 刻分法 (first 15 min -> 地盤, last 15 min -> 人盤, middle -> 天盤)
  const offsetWithinShichen = (hour % 2 === 1 ? 0 : 60) + minute;
  let recommendedPlate: ZiWeiPlateType = "heaven";
  let recommendationReason = `真太陽時（${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}）落於【${trueSolar.shichenName}】中段，依中州派以「天盤」為主盤；可切「地盤」參看後天身宮作為、「人盤」參看精神福德底色。`;
  if (offsetWithinShichen < 15) {
    recommendedPlate = "earth";
    recommendationReason = `真太陽時（${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}）落於【${trueSolar.shichenName}】前 15 分鐘初刻，依王亭之中州派法建議優先與「地盤（身宮立命）」互參定盤。`;
  } else if (offsetWithinShichen >= 105) {
    recommendedPlate = "human";
    recommendationReason = `真太陽時（${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}）落於【${trueSolar.shichenName}】後 15 分鐘末刻，依王亭之中州派法建議優先與「人盤（福德立命）」互參定盤。`;
  }

  const yuanEraNote =
    year < 1924
      ? "上元生人（1864–1923）：中州派元運根基兼參「地盤」"
      : year < 1984
      ? "中元生人（1924–1983）：中州派元運根基主「天盤」"
      : "下元生人（1984–2043）：中州派元運根基兼參「人盤」";

  const lunarMeta = buildLunarMeta(heavenAstrolabe, trueSolar.shichenIndex);
  return {
    solarDate: heavenAstrolabe.solarDate,
    lunarDate: toTraditionalDaoistText(heavenAstrolabe.lunarDate),
    chineseDate: heavenAstrolabe.chineseDate,
    lunarMeta,
    fiveElementsClass: heavenSnap.fiveElementsClass,
    soulMaster: heavenAstrolabe.soul,
    bodyMaster: heavenAstrolabe.body,
    mingPalaceBranch: heavenSnap.mingPalaceBranch,
    shenPalaceName: heavenSnap.shenPalaceName,
    palaces: heavenSnap.palaces,
    emptyPalaces: heavenSnap.emptyPalaces,
    siHuaSummary: heavenSnap.siHuaSummary,
    huaJiAlerts: heavenSnap.huaJiAlerts,
    flyingSiHua: heavenSnap.flyingSiHua,
    targetYearInfo: heavenSnap.targetYearInfo,
    patternBadges: heavenSnap.patternBadges,
    doushuGujiCitations: heavenSnap.doushuGujiCitations,
    zhongzhouPlates: {
      recommendedPlate,
      recommendationReason,
      yuanEraNote,
      earth: earthSnap,
      human: humanSnap,
    },
    siHuaSchool,
  };
}

/**
 * 輕量跨年天盤快照（單次 TrueSolar + 單次 iztro 天盤實例重用，略過地盤／人盤）
 * 專供跨年三忌熱力圖掃描使用，將 15–21 次完整星盤運算縮減為 1 次。
 */
export function calculateZiWeiMultiYearSnapshots(
  input: BirthInput,
  years: number[],
  precomputedTrueSolar?: TrueSolarTimeResult
): {
  fiveElementsClass: string;
  snapshots: Array<{ year: number; result: ZiWeiResult }>;
} {
  const siHuaSchool = input.siHuaSchool === "quanshu" ? "quanshu" : "zhongzhou";
  const trueSolar =
    precomputedTrueSolar ??
    computeTrueSolarTime(
      input.date,
      input.time,
      input.longitude ?? 120.0,
      input.timezoneOffset ?? 8,
      input.latitude,
      input.timeConvention ?? "true_solar"
    );
  const { year, month, day } = trueSolar.solarDate;
  const solarStr = `${year}-${month}-${day}`;
  const genderLabel = input.gender === "male" ? "男" : "女";
  // 與天盤相同：fixLeap: true
  const heavenAstrolabe = astro.bySolar(solarStr, trueSolar.shichenIndex, genderLabel, true, "zh-TW");

  const lunarMeta = buildLunarMeta(heavenAstrolabe, trueSolar.shichenIndex);
  const snapshots = years.map((yr) => {
    const snap = buildZiWeiPlateSnapshot(
      heavenAstrolabe,
      "heaven",
      yr,
      trueSolar.shichenIndex,
      siHuaSchool
    );
    const result: ZiWeiResult = {
      solarDate: heavenAstrolabe.solarDate,
      lunarDate: toTraditionalDaoistText(heavenAstrolabe.lunarDate),
      chineseDate: heavenAstrolabe.chineseDate,
      lunarMeta,
      fiveElementsClass: snap.fiveElementsClass,
      soulMaster: heavenAstrolabe.soul,
      bodyMaster: heavenAstrolabe.body,
      mingPalaceBranch: snap.mingPalaceBranch,
      shenPalaceName: snap.shenPalaceName,
      palaces: snap.palaces,
      emptyPalaces: snap.emptyPalaces,
      siHuaSummary: snap.siHuaSummary,
      huaJiAlerts: snap.huaJiAlerts,
      flyingSiHua: snap.flyingSiHua,
      targetYearInfo: snap.targetYearInfo,
      patternBadges: snap.patternBadges,
      doushuGujiCitations: snap.doushuGujiCitations,
      siHuaSchool,
    };
    return { year: yr, result };
  });

  return {
    fiveElementsClass: snapshots[0]?.result.fiveElementsClass ?? heavenAstrolabe.fiveElementsClass,
    snapshots,
  };
}
