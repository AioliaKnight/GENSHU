"use client";

import { useEffect, useMemo, useRef } from "react";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import type { BirthFormState } from "@/components/common/birth-profile/birthProfileHelpers";
import type { BirthInput } from "@/lib/types";

/**
 * 《夜間營業》v2.0 綜合完全版：
 * markup / CSS / JS 在 public/night/space.{html,css,js}，原生 WebP 場景圖在 public/night/*.webp。
 * HTML 由 Server Component（src/app/night/page.tsx）直接 SSR 內嵌，首屏零二次 fetch 瀑布。
 * 本元件負責載入具備完整掛載／卸載生命週期的互動腳本、橋接三大確定性引擎、
 * 並提供 40 城真太陽時座標與玄樞主站本機命盤（STORAGE_KEYS.LAST_FORM）雙向互通。
 */

interface NightChartRequest {
  date: string;
  time: string;
  place: string;
  cityIdx?: number;
  gender: "male" | "female";
}

function resolveCityIndex(place: string, cityIdx?: number): number {
  if (typeof cityIdx === "number" && cityIdx >= 0 && cityIdx < CITY_PRESETS.length) {
    return cityIdx;
  }
  const exact = CITY_PRESETS.findIndex((c) => c.name.startsWith(place));
  if (exact >= 0) return exact;
  return 0;
}

const STEMS = "甲乙丙丁戊己庚辛壬癸";
const BRANCHES = "子丑寅卯辰巳午未申酉戌亥";
const STEM_ELEMENT: Record<string, string> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const BRANCH_ELEMENT: Record<string, string> = {
  子: "水", 丑: "土", 寅: "木", 卯: "木", 辰: "土", 巳: "火",
  午: "火", 未: "土", 申: "金", 酉: "金", 戌: "土", 亥: "水",
};
const ANIMALS = ["鼠", "牛", "虎", "兔", "龍", "蛇", "馬", "羊", "猴", "雞", "狗", "豬"];
const SIGN_ELEMENT: Record<string, string> = {
  牡羊: "火", 獅子: "火", 射手: "火",
  金牛: "土", 處女: "土", 魔羯: "土", 摩羯: "土",
  雙子: "風", 天秤: "風", 水瓶: "風",
  巨蟹: "水", 天蠍: "水", 雙魚: "水",
};

function ganZhiOfYear(year: number): string {
  const idx = ((year - 4) % 60 + 60) % 60;
  return STEMS[idx % 10] + BRANCHES[idx % 12];
}

function signName(raw: string): string {
  return raw.endsWith("座") ? raw : `${raw}座`;
}

function calmText(s?: string | null): string {
  if (!s) return "";
  return s.replace(/大凶/g, "宜慎").replace(/吉凶/g, "順逆");
}

async function buildNightChart(req: NightChartRequest) {
  const resolvedIdx = resolveCityIndex(req.place, req.cityIdx);
  const city = CITY_PRESETS[resolvedIdx] ?? CITY_PRESETS[0];
  const unknownTime = !req.time;
  const input: BirthInput = {
    date: req.date,
    time: unknownTime ? "12:00" : req.time,
    gender: req.gender,
    city: city.name.split(" ")[0],
    longitude: city.longitude,
    latitude: city.latitude,
    timezoneOffset: city.timezoneOffset,
    unknownTime,
  };
  const [{ calculateBazi }, { calculateZiWei }, { calculateNatalChart }] =
    await Promise.all([
      import("@/lib/engines/baziEngine"),
      import("@/lib/engines/ziweiEngine"),
      import("@/lib/engines/natalChartEngine"),
    ]);
  const bazi = calculateBazi(input);
  const ziwei = calculateZiWei(input);
  const natal = calculateNatalChart(input);

  const allPillars = bazi.pillars.map((p) => p.ganZhi);
  const pillars = unknownTime ? allPillars.slice(0, 3) : allPillars;
  const pillarDetails = bazi.pillars.map((p, i) => ({
    label: p.label,
    ganZhi: unknownTime && i === 3 ? "未填" : p.ganZhi,
    tenGod: unknownTime && i === 3 ? "" : p.tenGod,
    naYin: unknownTime && i === 3 ? "" : p.naYin,
    lifeStage: unknownTime && i === 3 ? "" : p.lifeStage,
    kongWang: unknownTime && i === 3 ? "" : p.kongWang,
    hiddenMain: unknownTime && i === 3 ? "" : (p.hiddenStems[0]?.tenGod ?? ""),
  }));

  const counts: Record<string, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const gz of pillars) {
    counts[STEM_ELEMENT[gz[0]]] += 1;
    counts[BRANCH_ELEMENT[gz[1]]] += 1;
  }
  const elements = ["木", "火", "土", "金", "水"];
  let weak = elements[0];
  let strong = elements[0];
  for (const e of elements) {
    if (counts[e] < counts[weak]) weak = e;
    if (counts[e] > counts[strong]) strong = e;
  }

  const yearBranch = allPillars[0][1];
  const mingPalace = ziwei.palaces.find((p) => p.name.includes("命宮"));
  const pickPalace = (keyword: string) => {
    if (unknownTime) return null;
    const found = ziwei.palaces.find((p) => p.name.includes(keyword));
    if (!found) return null;
    return {
      label: found.name,
      branch: found.earthlyBranch,
      stars: found.majorStars.map((s) => s.name),
      isEmpty: found.isEmptyPalace,
      borrowedFrom: found.borrowedFrom ?? "",
      starDetails: found.majorStars.map((s) => ({
        name: s.name,
        brightness: s.brightness ?? "",
        mutagen: s.mutagen ?? "",
      })),
      minorStars: found.minorStars.slice(0, 3).map((s) => s.name),
    };
  };

  const venusPos = natal.planets.find(
    (p) => p.key === "venus" || p.name.includes("金星")
  );
  const marsPos = natal.planets.find(
    (p) => p.key === "mars" || p.name.includes("火星")
  );
  const firstAspect = natal.aspects[0];

  const [y, m, d] = req.date.split("-").map(Number);
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth() + 1;
  const age = curYear - y;
  const sunBase = natal.sunSign.replace(/座$/, "");

  const facets: Record<
    string,
    {
      title: string;
      score: number;
      badge: string;
      analysis: string;
      pros: string;
      cons: string;
      verdict: string;
      advice: string;
      basis: string;
    }
  > = {};
  for (const f of bazi.facetCommentaries ?? []) {
    facets[f.key] = {
      title: calmText(f.title),
      score: f.score,
      badge: calmText(f.badge),
      analysis: calmText(f.analysis),
      pros: calmText(f.pros),
      cons: calmText(f.cons),
      verdict: calmText(f.verdict),
      advice: calmText(f.advice),
      basis: calmText(f.basis),
    };
  }

  const daYunList = bazi.daYun ?? [];
  let activeDaYunIdx = daYunList.findIndex(
    (dy) => age >= dy.startAge && age <= dy.endAge
  );
  if (activeDaYunIdx < 0) {
    activeDaYunIdx = daYunList.findIndex((dy) => dy.startAge > age);
  }
  const mapDaYun = (dy: (typeof daYunList)[number] | undefined) =>
    dy
      ? {
          startAge: dy.startAge,
          endAge: dy.endAge,
          startYear: dy.startYear,
          endYear: dy.endYear,
          ganZhi: dy.ganZhi,
          ganTenGod: dy.ganTenGod,
          element: dy.element,
          favorability: dy.favorability,
          summary: calmText(dy.summary),
        }
      : null;
  const activeDaYun = activeDaYunIdx >= 0 ? mapDaYun(daYunList[activeDaYunIdx]) : null;
  const nextDaYun =
    activeDaYunIdx >= 0 && activeDaYunIdx + 1 < daYunList.length
      ? mapDaYun(daYunList[activeDaYunIdx + 1])
      : null;

  const keyPlanetOrder = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn"];
  const keyPlanets = keyPlanetOrder
    .map((k) => natal.planets.find((p) => p.key === k))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => ({
      key: p.key,
      name: p.name,
      sign: signName(p.sign),
      house: unknownTime ? null : p.house,
      degree: Math.round(p.degreeInSign),
      plainMeaning: calmText(p.plainMeaning),
    }));

  const flyingMingRaw = !unknownTime ? ziwei.flyingSiHua?.mingPalace : null;

  /* 命盤觸發支線標籤（第 3 批）：只由真引擎輸出推導，每個標籤附依據與來源流派；
     無依據不產生標籤，前端支線保持鎖定、不給判語。 */
  const romanceTags: Array<{ id: string; basis: string; source: string }> = [];
  const shenShaHit = (names: string[]) =>
    bazi.shenSha.find((s) => names.some((n) => s.name.includes(n)));
  const yima = shenShaHit(["驛馬"]);
  if (yima) romanceTags.push({ id: "yima", basis: `${yima.pillar}帶${yima.name}`, source: "八字神煞" });
  const taohua = shenShaHit(["桃花", "咸池", "紅鸞", "天喜"]);
  if (taohua) romanceTags.push({ id: "taohua", basis: `${taohua.pillar}帶${taohua.name}`, source: "八字神煞" });
  const travelPalace = unknownTime ? null : pickPalace("遷移");
  if (!yima && travelPalace && travelPalace.stars.length)
    romanceTags.push({ id: "yima", basis: `遷移宮${travelPalace.branch}宮坐${travelPalace.stars.join("・")}`, source: "紫微斗數" });
  const lovePalace = unknownTime ? null : pickPalace("夫妻");
  if (!taohua && lovePalace && lovePalace.stars.length)
    romanceTags.push({ id: "taohua", basis: `夫妻宮${lovePalace.branch}宮坐${lovePalace.stars.join("・")}`, source: "紫微斗數" });
  if (bazi.wealthMonetization)
    romanceTags.push({ id: "wealth", basis: `財星主導十神「${bazi.wealthMonetization.primaryTenGod}」`, source: "八字十神" });
  const topTenGod = (bazi.tenGodDistribution ?? []).slice().sort((a, b) => b.pct - a.pct)[0];
  const workPalace = unknownTime ? null : pickPalace("官祿");
  if (topTenGod && ["正官", "七殺", "偏官"].some((n) => topTenGod.shortName.includes(n)))
    romanceTags.push({ id: "career", basis: `主導十神「${topTenGod.shortName}」`, source: "八字十神" });
  else if (workPalace && workPalace.stars.length)
    romanceTags.push({ id: "career", basis: `官祿宮${workPalace.branch}宮坐${workPalace.stars.join("・")}`, source: "紫微斗數" });

  return {
    y, m, d,
    hour: unknownTime ? null : Number(req.time.split(":")[0]),
    place: req.place,
    pillars,
    pillarDetails,
    dayMaster: `${bazi.dayMaster.gan}${bazi.dayMaster.element}`,
    dayEl: bazi.dayMaster.element,
    dayPolarity: bazi.dayMaster.polarity,
    strengthLabel: bazi.dayMaster.strengthLabel,
    strengthScore: bazi.dayMaster.strengthScore,
    patternName: bazi.dayMaster.patternName,
    xiYong: bazi.dayMaster.xiYong,
    jiShen: bazi.dayMaster.jiShen,
    tiaoHou: calmText(bazi.dayMaster.tiaoHou),
    dayNaYin: bazi.dayNaYinDetail?.name ?? bazi.pillars[2]?.naYin ?? "",
    dayNaYinDetail: bazi.dayNaYinDetail
      ? {
          name: bazi.dayNaYinDetail.name,
          imagery: bazi.dayNaYinDetail.imagery,
          trait: calmText(bazi.dayNaYinDetail.trait),
        }
      : null,
    dayPillarHighlight: bazi.dayPillarHighlight
      ? {
          archetype: calmText(bazi.dayPillarHighlight.archetype),
          specialTags: bazi.dayPillarHighlight.specialTags.slice(0, 3),
          classicalNote: calmText(bazi.dayPillarHighlight.classicalNote),
        }
      : null,
    tenGodDistribution: (bazi.tenGodDistribution ?? []).map((t) => ({
      key: t.key,
      label: t.label,
      shortName: t.shortName,
      pct: t.pct,
      status: t.status,
      trait: calmText(t.trait),
      careerCue: calmText(t.careerCue),
    })),
    patternAudit: bazi.patternAudit
      ? {
          patternName: bazi.patternAudit.patternName,
          grade: bazi.patternAudit.grade,
          xiangShen: bazi.patternAudit.xiangShen,
          classicalQuote: bazi.patternAudit.classicalQuote,
          verdict: calmText(bazi.patternAudit.verdict),
          actionGuide: calmText(bazi.patternAudit.actionGuide),
        }
      : null,
    facets,
    spousePalace: bazi.spousePalaceInsight
      ? {
          branch: bazi.spousePalaceInsight.branch,
          archetype: calmText(bazi.spousePalaceInsight.archetype),
          temperament: calmText(bazi.spousePalaceInsight.temperament),
          harmonyKey: calmText(bazi.spousePalaceInsight.harmonyKey),
          windows: bazi.spousePalaceInsight.windows.slice(0, 3).map((w) => ({
            year: w.year,
            ganZhi: w.ganZhi,
            strength: w.strength,
            reason: calmText(w.reasons[0] ?? ""),
          })),
        }
      : null,
    wealthMode: bazi.wealthMonetization
      ? {
          primaryTenGod: bazi.wealthMonetization.primaryTenGod,
          modeTitle: calmText(bazi.wealthMonetization.modeTitle),
          coreLeverage: calmText(bazi.wealthMonetization.coreLeverage),
          pitfall: calmText(bazi.wealthMonetization.pitfall),
          strengthNote: calmText(bazi.wealthMonetization.strengthNote),
        }
      : null,
    branchInteractions: (bazi.branchInteractions ?? []).slice(0, 4).map((x) => calmText(x)),
    shenSha: bazi.shenSha.slice(0, 4).map((s) => ({
      name: s.name,
      pillar: s.pillar,
      meaning: calmText(s.meaning),
    })),
    classicalCanon: bazi.classicalCanon
      ? {
          qiongtongGrade: bazi.classicalCanon.qiongtongGrade,
          qiongtongVerdict: calmText(bazi.classicalCanon.qiongtongVerdict),
          ditiansuiQuote: bazi.classicalCanon.ditiansuiQuote,
        }
      : null,
    jiuYun: bazi.daoistProfile?.jiuYun
      ? {
          epochName: bazi.daoistProfile.jiuYun.epochName,
          fitLevel: bazi.daoistProfile.jiuYun.fitLevel,
          summary: calmText(bazi.daoistProfile.jiuYun.summary),
          actionTip: calmText(bazi.daoistProfile.jiuYun.actionTip),
        }
      : null,
    taiSui: bazi.daoistProfile?.taiSui
      ? {
          status: bazi.daoistProfile.taiSui.status,
          types: bazi.daoistProfile.taiSui.fanTaiSuiTypes,
          guidance: calmText(bazi.daoistProfile.taiSui.guidance),
        }
      : null,
    activeDaYun,
    nextDaYun,
    annualTransit: bazi.annualTransit
      ? {
          year: bazi.annualTransit.year,
          ganZhi: bazi.annualTransit.ganZhi,
          naYin: bazi.annualTransit.naYin,
          favorability: bazi.annualTransit.favorability,
          score: bazi.annualTransit.score,
          daYunResonance: calmText(bazi.annualTransit.daYunResonance),
          summary: calmText(bazi.annualTransit.summary),
          opportunities: calmText(bazi.annualTransit.opportunities),
          risks: calmText(bazi.annualTransit.risks),
          monthlyRhythm: bazi.annualTransit.monthlyRhythm.map((mr) => ({
            monthNum: mr.monthNum,
            monthName: mr.monthName,
            solarApprox: mr.solarApprox,
            ganZhi: mr.ganZhi,
            favorability: mr.favorability,
            score: mr.score,
            domainScores: mr.domainScores ?? null,
            tip: calmText(mr.tip),
            doAction: calmText(mr.doActions?.[0] ?? ""),
            avoidAction: calmText(mr.avoidActions?.[0] ?? ""),
          })),
        }
      : null,
    curMonth,
    counts,
    weak,
    strong,
    animal: ANIMALS[BRANCHES.indexOf(yearBranch)],
    yearGz: allPillars[0],
    fiveElementsClass: ziwei.fiveElementsClass,
    soulMaster: ziwei.soulMaster,
    bodyMaster: ziwei.bodyMaster,
    patternBadges: unknownTime ? [] : ziwei.patternBadges.slice(0, 4),
    siHuaSummary: unknownTime ? [] : ziwei.siHuaSummary,
    flyingMing: flyingMingRaw
      ? {
          formula: flyingMingRaw.formula,
          summary: calmText(flyingMingRaw.summary),
          traces: flyingMingRaw.traces.map((t) => ({
            sihua: t.sihua,
            star: t.star,
            target: t.targetPalaceShort,
            plainMeaning: calmText(t.plainMeaning),
            actionTip: calmText(t.actionTip),
          })),
        }
      : null,
    huaJiAlerts: unknownTime
      ? []
      : ziwei.huaJiAlerts.slice(0, 2).map((a) => ({
          level: a.level,
          description: calmText(a.description),
          basis: calmText(a.basis),
        })),
    yearlyMutagens: unknownTime ? [] : ziwei.targetYearInfo.yearlyMutagens,
    yearlyPressure: unknownTime ? null : ziwei.targetYearInfo.pressureScore,
    gujiCitations: (ziwei.doushuGujiCitations ?? []).slice(0, 2).map((g) => ({
      sourceBook: g.sourceBook,
      title: g.title,
      plainReading: calmText(g.plainReading),
      modernAction: calmText(g.modernAction),
    })),
    ming: unknownTime ? null : (mingPalace?.earthlyBranch ?? null),
    mingStars: unknownTime ? [] : (mingPalace?.majorStars.map((s) => s.name) ?? []),
    shenPalace: unknownTime ? null : ziwei.shenPalaceName,
    decadalPalace: unknownTime ? null : ziwei.targetYearInfo.decadalPalace,
    yearlyPalace: unknownTime ? null : ziwei.targetYearInfo.yearlyPalace,
    focusPalaces: {
      love: pickPalace("夫妻"),
      work: pickPalace("官祿"),
      money: pickPalace("財帛"),
      body: pickPalace("福德"),
      travel: pickPalace("遷移"),
      health: pickPalace("疾厄"),
    },
    sun: signName(natal.sunSign),
    sunEl: SIGN_ELEMENT[sunBase] ?? "水",
    moon: signName(natal.moonSign),
    rising: unknownTime ? null : signName(natal.ascendantSign),
    midheaven: unknownTime ? null : signName(natal.midheavenSign),
    bigThreeSummary: calmText(natal.bigThreeSummary),
    keyPlanets,
    topAspects: natal.aspects.slice(0, 4).map((a) => ({
      planetA: a.planetA,
      planetB: a.planetB,
      type: a.type,
      nature: a.nature,
      orb: Number(a.orb.toFixed(1)),
      note: calmText(a.note),
    })),
    liveTransits: (natal.liveTransits?.activeAspects ?? []).slice(0, 3).map((t) => ({
      transitPlanet: t.transitPlanet,
      natalPlanet: t.natalPlanet,
      aspectType: t.aspectType,
      nature: t.nature,
      headline: calmText(t.headline),
      advice: calmText(t.advice),
    })),
    mercuryRetro: natal.liveTransits?.retrogradeRadar?.mercury
      ? {
          phase: natal.liveTransits.retrogradeRadar.mercury.phase,
          statusBadge: natal.liveTransits.retrogradeRadar.mercury.statusBadge,
          headline: calmText(
            natal.liveTransits.retrogradeRadar.mercury.personalImpact.headline
          ),
          survivalTips:
            natal.liveTransits.retrogradeRadar.mercury.personalImpact.survivalTips.slice(
              0,
              2
            ),
        }
      : null,
    qizheng: natal.qizhengSiyu
      ? {
          mingDuMansion: natal.qizhengSiyu.mingDuMansion,
          regime: natal.qizhengSiyu.regime,
          plainSummary: calmText(natal.qizhengSiyu.plainSummary),
        }
      : null,
    topCities: (natal.astrocartography?.topCities ?? []).slice(0, 2).map((tc) => ({
      city: tc.city,
      region: tc.region,
      planetZh: tc.planetZh,
      theme: tc.theme,
      advice: calmText(tc.advice),
    })),
    venus: venusPos ? signName(venusPos.sign) : null,
    mars: marsPos ? signName(marsPos.sign) : null,
    elementsBalance: natal.elementsBalance,
    dominantElementNote: calmText(natal.dominantElementNote),
    tightAspect: firstAspect
      ? {
          planetA: firstAspect.planetA,
          planetB: firstAspect.planetB,
          type: firstAspect.type,
          nature: firstAspect.nature,
          note: calmText(firstAspect.note),
        }
      : null,
    age,
    curYear,
    curGz: bazi.annualTransit?.ganZhi ?? ganZhiOfYear(curYear),
    nextGz: [1, 2, 3].map((n) => ganZhiOfYear(curYear + n)),
    nextYears: [curYear + 1, curYear + 2, curYear + 3],
    romanceTags,
  };
}

interface NightStudioProfile {
  date: string;
  time: string;
  unknownTime: boolean;
  gender: "male" | "female";
  cityIdx: number;
  cityShort: string;
}

interface NightBridge {
  cities: { index: number; name: string; shortName: string }[];
  readStudioProfile: () => NightStudioProfile | null;
  syncToStudioProfile: (req: NightChartRequest) => void;
}

declare global {
  interface Window {
    __genshuRomance?: Record<string, unknown>;
    __genshuNightChart?: (req: NightChartRequest) => Promise<unknown>;
    __genshuNightBridge?: NightBridge;
    __genshuNightData?: Record<string, unknown>;
    __genshuMountNightSpace?: (root: HTMLElement) => (() => void);
  }
}

const NIGHT_BRIDGE: NightBridge = {
  cities: CITY_PRESETS.map((c, index) => ({
    index,
    name: c.name,
    shortName: c.name.split(" ")[0],
  })),
  readStudioProfile: () => {
    try {
      const form = readStorage<Partial<BirthFormState> | null>(STORAGE_KEYS.LAST_FORM, null);
      if (!form || !form.year || !form.month || !form.day || form.year < 1900) return null;
      const date = `${form.year}-${String(form.month).padStart(2, "0")}-${String(form.day).padStart(2, "0")}`;
      const unknownTime = Boolean(form.unknownTime);
      const time = unknownTime
        ? ""
        : `${String(form.hour ?? 12).padStart(2, "0")}:${String(form.minute ?? 0).padStart(2, "0")}`;
      const cityIdx =
        typeof form.cityIdx === "number" && form.cityIdx >= 0 && form.cityIdx < CITY_PRESETS.length
          ? form.cityIdx
          : 0;
      return {
        date,
        time,
        unknownTime,
        gender: form.gender === "male" ? "male" : "female",
        cityIdx,
        cityShort: CITY_PRESETS[cityIdx].name.split(" ")[0],
      };
    } catch {
      return null;
    }
  },
  syncToStudioProfile: (req) => {
    try {
      const [year, month, day] = req.date.split("-").map(Number);
      if (!year || !month || !day) return;
      const unknownTime = !req.time;
      const [hour, minute] = unknownTime ? [12, 0] : req.time.split(":").map(Number);
      const cityIdx = resolveCityIndex(req.place, req.cityIdx);
      const prev = readStorage<Partial<BirthFormState> | null>(STORAGE_KEYS.LAST_FORM, null);
      const next: BirthFormState = {
        name: prev?.name ?? "",
        formerName: prev?.formerName ?? "",
        profileTag: prev?.profileTag,
        note: prev?.note,
        calendarType: "solar",
        isLeapMonth: false,
        year,
        month,
        day,
        hour: Number.isFinite(hour) ? hour : 12,
        minute: Number.isFinite(minute) ? minute : 0,
        unknownTime,
        gender: req.gender,
        cityIdx,
        targetYear: new Date().getFullYear(),
      };
      writeStorage(STORAGE_KEYS.LAST_FORM, next);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  },
};

let scriptPromise: Promise<void> | null = null;

function loadClassicScript(
  src: string,
  dataAttr: string,
  isReady: () => boolean
): Promise<void> {
  if (isReady()) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[${dataAttr}="true"]`
    );
    if (existing) {
      if (isReady()) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error(`night-script-load-failed:${src}`)),
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.setAttribute(dataAttr, "true");
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener(
      "error",
      () => {
        script.remove();
        reject(new Error(`night-script-load-failed:${src}`));
      },
      { once: true }
    );
    document.body.appendChild(script);
  });
}

const NIGHT_ASSET_VER = "v89";

function loadNightSpaceScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.__genshuNightData && window.__genshuMountNightSpace) {
    return Promise.resolve();
  }
  if (scriptPromise) return scriptPromise;

  scriptPromise = Promise.all([
    loadClassicScript(
      `/night/space-data.js?v=${NIGHT_ASSET_VER}`,
      "data-genshu-night-data",
      () => Boolean(window.__genshuNightData)
    ),
    loadClassicScript(
      `/shared/romance.js?v=${NIGHT_ASSET_VER}`,
      "data-genshu-romance-script",
      () => Boolean(window.__genshuRomance)
    ),
    loadClassicScript(
      `/night/space.js?v=${NIGHT_ASSET_VER}`,
      "data-genshu-night-script",
      () => Boolean(window.__genshuMountNightSpace)
    ),
  ])
    .then(() => undefined)
    .catch((err) => {
      scriptPromise = null;
      throw err;
    });

  return scriptPromise;
}

export function NightBusiness({ initialHtml }: { initialHtml: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const htmlObj = useMemo(() => ({ __html: initialHtml }), [initialHtml]);

  useEffect(() => {
    window.__genshuNightChart = buildNightChart;
    window.__genshuNightBridge = NIGHT_BRIDGE;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    loadNightSpaceScript()
      .then(() => {
        const root = rootRef.current;
        if (cancelled || !root || !window.__genshuMountNightSpace) return;
        if (root.dataset.mounted === "1") {
          root.innerHTML = initialHtml;
        }
        root.dataset.mounted = "1";
        cleanup = window.__genshuMountNightSpace(root);
      })
      .catch(() => {
        if (!cancelled && rootRef.current) {
          rootRef.current.innerHTML =
            '<p style="padding:48px 24px;text-align:center;line-height:2">雨太大了，店門一時推不開。<br>重新整理頁面，再走進這一夜。</p>';
        }
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [initialHtml]);

  return (
    <>
      <link rel="stylesheet" href={`/night/space.css?v=${NIGHT_ASSET_VER}`} />
      <link rel="stylesheet" href={`/shared/romance.css?v=${NIGHT_ASSET_VER}`} />
      <link
        rel="preload"
        as="image"
        href="/night/cover-m.webp"
        media="(max-width: 900px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/night/cover.webp"
        media="(min-width: 901px)"
        fetchPriority="high"
      />
      <div
        ref={rootRef}
        className="nightSpace"
        data-screen="coverScreen"
        style={{ minHeight: "100dvh" }}
        dangerouslySetInnerHTML={htmlObj}
      />
    </>
  );
}
