"use client";

import { useEffect, useMemo, useRef } from "react";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import type { BirthFormState } from "@/components/common/birth-profile/birthProfileHelpers";
import type { BirthInput, ElementName } from "@/lib/types";

/**
 * 《夢境海關 · 第十三號枕頭入境處》v1.0
 * markup / CSS / JS / data 在 public/dream/dream.{html,css,js} 與 dream-data.js。
 * 橋接五大確定性引擎（八字／西洋占星／偉特塔羅／古弗薩克盧恩／易經六十四卦），
 * 零外部 LLM、零亂數，所有運算與本機護照皆留在瀏覽器內完成。
 */

interface DreamChartRequest {
  date: string;
  time: string;
  place: string;
  cityIdx?: number;
  gender: "male" | "female";
  contraband?: string;
  picksSig?: string;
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

function resolveCityIndex(place: string, cityIdx?: number): number {
  if (typeof cityIdx === "number" && cityIdx >= 0 && cityIdx < CITY_PRESETS.length) {
    return cityIdx;
  }
  const exact = CITY_PRESETS.findIndex((c) => c.name.startsWith(place));
  return exact >= 0 ? exact : 0;
}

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

function fnv1a32(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

async function buildDreamChart(req: DreamChartRequest) {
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

  const [
    { calculateBazi },
    { calculateNatalChart },
    { calculateNatalTarot },
    { getTarotArtworkPath },
    { calculateBirthRune },
    { getHexagramByKingWen, computeMovingLineTransformation },
  ] = await Promise.all([
    import("@/lib/engines/baziEngine"),
    import("@/lib/engines/natalChartEngine"),
    import("@/lib/engines/tarotEngine"),
    import("@/lib/data/tarot78DB"),
    import("@/lib/engines/runesEngine"),
    import("@/lib/data/iching64Hexagrams"),
  ]);

  const bazi = calculateBazi(input);
  const natal = calculateNatalChart(input);
  const xiYongList = (
    bazi.dayMaster.xiYong?.length ? bazi.dayMaster.xiYong : [bazi.dayMaster.element]
  ) as ElementName[];
  const natalTarot = calculateNatalTarot(input, xiYongList);
  const birthRune = calculateBirthRune(input.date);

  const seedStr = `${req.date}|${req.time || "unk"}|${req.contraband || "rant"}|${req.picksSig || ""}`;
  const hash = fnv1a32(seedStr);
  const kingWen = (hash % 64) + 1;
  const movingLine = ((hash >>> 7) % 6) + 1;
  const baseEntry = getHexagramByKingWen(kingWen);
  const movingMask = [0, 1, 2, 3, 4, 5].map((i) => i === movingLine - 1);
  const transform = computeMovingLineTransformation(baseEntry.binary, movingMask);

  const allPillars = bazi.pillars.map((p) => p.ganZhi);
  const pillars = unknownTime ? allPillars.slice(0, 3) : allPillars;
  const pillarDetails = bazi.pillars.map((p, i) => ({
    label: p.label,
    ganZhi: unknownTime && i === 3 ? "未填" : p.ganZhi,
    tenGod: unknownTime && i === 3 ? "" : p.tenGod,
    naYin: unknownTime && i === 3 ? "" : p.naYin,
    lifeStage: unknownTime && i === 3 ? "" : p.lifeStage,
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

  const [y, m, d] = req.date.split("-").map(Number);
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth() + 1;
  const yearBranch = allPillars[0][1];

  const monthlyRhythm = (bazi.annualTransit?.monthlyRhythm ?? []).map((mr) => ({
    monthNum: mr.monthNum,
    monthName: mr.monthName,
    solarApprox: mr.solarApprox,
    ganZhi: mr.ganZhi,
    score: mr.score,
    domainScores: mr.domainScores ?? null,
    tip: calmText(mr.tip),
    doAction: calmText(mr.doActions?.[0] ?? ""),
    avoidAction: calmText(mr.avoidActions?.[0] ?? ""),
  }));

  const keyPlanets = (natal.planets ?? [])
    .filter((p) => ["太陽", "月亮", "水星", "金星", "火星", "木星", "土星"].some((n) => p.name.includes(n)))
    .slice(0, 7)
    .map((p) => ({
      name: p.name,
      sign: signName(p.sign),
      degree: Math.round(p.degreeInSign ?? 0),
      house: unknownTime ? null : (p.house ?? null),
      plainMeaning: calmText(p.plainMeaning ?? ""),
    }));

  const topAspects = (natal.aspects ?? []).slice(0, 4).map((a) => ({
    planetA: a.planetA,
    planetB: a.planetB,
    type: a.type,
    orb: Number((a.orb ?? 0).toFixed(1)),
    nature: a.nature,
    note: calmText(a.note ?? ""),
  }));

  const activeDaYun = bazi.daYun?.find((dy) => curYear - y >= dy.startAge && curYear - y <= dy.endAge) ?? bazi.daYun?.[0] ?? null;
  const activeIdx = activeDaYun ? (bazi.daYun?.indexOf(activeDaYun) ?? -1) : -1;
  const nextDaYun = activeIdx >= 0 && bazi.daYun ? (bazi.daYun[activeIdx + 1] ?? null) : null;

  /* 命盤觸發支線標籤（第 3 批）：只由真引擎輸出推導，附依據與來源；無依據不產生。 */
  const romanceTags: Array<{ id: string; basis: string; source: string }> = [];
  const shenShaHit = (names: string[]) =>
    (bazi.shenSha ?? []).find((s) => names.some((n) => s.name.includes(n)));
  const yima = shenShaHit(["驛馬"]);
  if (yima) romanceTags.push({ id: "yima", basis: `${yima.pillar}帶${yima.name}`, source: "八字神煞" });
  const taohua = shenShaHit(["桃花", "咸池", "紅鸞", "天喜"]);
  if (taohua) romanceTags.push({ id: "taohua", basis: `${taohua.pillar}帶${taohua.name}`, source: "八字神煞" });
  if (bazi.wealthMonetization)
    romanceTags.push({ id: "wealth", basis: `財星主導十神「${bazi.wealthMonetization.primaryTenGod}」`, source: "八字十神" });
  const topTenGod = (bazi.tenGodDistribution ?? []).slice().sort((a, b) => b.pct - a.pct)[0];
  if (topTenGod && ["正官", "七殺", "偏官"].some((n) => topTenGod.shortName.includes(n)))
    romanceTags.push({ id: "career", basis: `主導十神「${topTenGod.shortName}」`, source: "八字十神" });

  return {
    y, m, d,
    hour: unknownTime ? null : Number(req.time.split(":")[0]),
    place: city.name.split(" ")[0],
    cityIdx: resolvedIdx,
    unknownTime,
    pillars,
    pillarDetails,
    dayMaster: `${bazi.dayMaster.gan}${bazi.dayMaster.element}`,
    dayGan: bazi.dayMaster.gan,
    dayEl: bazi.dayMaster.element,
    strengthLabel: calmText(bazi.dayMaster.strengthLabel ?? ""),
    counts,
    weak,
    strong,
    xiYong: xiYongList,
    jiShen: bazi.dayMaster.jiShen ?? [],
    patternName: calmText(bazi.patternAudit?.patternName ?? bazi.dayMaster.patternName ?? ""),
    tiaoHou: calmText(bazi.dayMaster.tiaoHou ?? ""),
    tenGodDistribution: (bazi.tenGodDistribution ?? []).slice(0, 5).map((t) => ({
      shortName: t.shortName,
      status: t.status,
      pct: Math.round(t.pct ?? 0),
      trait: calmText(t.trait ?? ""),
    })),
    animal: ANIMALS[BRANCHES.indexOf(yearBranch)],
    yearGz: allPillars[0],
    curYear,
    curMonth,
    curGz: bazi.annualTransit?.ganZhi ?? ganZhiOfYear(curYear),
    nextYears: [curYear + 1, curYear + 2, curYear + 3],
    nextGz: [1, 2, 3].map((n) => ganZhiOfYear(curYear + n)),
    annualTransit: {
      year: curYear,
      ganZhi: bazi.annualTransit?.ganZhi ?? ganZhiOfYear(curYear),
      score: bazi.annualTransit?.score ?? 68,
      favorability: calmText(bazi.annualTransit?.favorability ?? "平穩推進"),
      opportunities: calmText(bazi.annualTransit?.opportunities ?? ""),
      risks: calmText(bazi.annualTransit?.risks ?? ""),
      monthlyRhythm,
    },
    activeDaYun: activeDaYun ? {
      ganZhi: activeDaYun.ganZhi,
      startAge: activeDaYun.startAge,
      endAge: activeDaYun.endAge,
      ganTenGod: activeDaYun.ganTenGod,
      favorability: calmText(activeDaYun.favorability),
      summary: calmText(activeDaYun.summary),
    } : null,
    nextDaYun: nextDaYun ? {
      ganZhi: nextDaYun.ganZhi,
      startAge: nextDaYun.startAge,
      endAge: nextDaYun.endAge,
      ganTenGod: nextDaYun.ganTenGod,
      favorability: calmText(nextDaYun.favorability),
      summary: calmText(nextDaYun.summary),
    } : null,
    sun: signName(natal.sunSign),
    moon: signName(natal.moonSign),
    rising: unknownTime ? null : signName(natal.ascendantSign),
    midheaven: unknownTime ? null : signName(natal.midheavenSign ?? ""),
    elementsBalance: natal.elementsBalance ?? { 火: 0, 土: 0, 風: 0, 水: 0 },
    keyPlanets,
    topAspects,
    tarot: {
      soulCard: {
        ...natalTarot.soulCard,
        meaning: calmText(natalTarot.soulCard.meaning),
        img: getTarotArtworkPath(`major-${natalTarot.soulCard.number}`),
      },
      yearCard: {
        ...natalTarot.yearCard,
        meaning: calmText(natalTarot.yearCard.meaning),
        img: getTarotArtworkPath(`major-${natalTarot.yearCard.number}`),
      },
      advice: calmText(natalTarot.tarotElementAdvice),
    },
    rune: {
      glyph: birthRune.rune.glyph,
      nameZh: birthRune.rune.nameZh,
      nameEn: birthRune.rune.nameEn,
      element: birthRune.rune.element,
      aett: birthRune.rune.aett,
      solarWindow: birthRune.solarWindow,
      keywords: birthRune.rune.uprightKeywords.slice(0, 3),
      plainSummary: calmText(birthRune.plainSummary),
    },
    romanceTags,
    dreamHexagram: {
      movingLine,
      ruleTitle: calmText(transform.zhuxiRuleTitle),
      base: {
        kingWen: transform.baseHex.kingWen,
        unicode: transform.baseHex.unicode,
        name: transform.baseHex.name,
        upper: transform.baseHex.upperTrigram,
        lower: transform.baseHex.lowerTrigram,
        guaCi: calmText(transform.baseHex.guaCi),
        xiangZhuan: calmText(transform.baseHex.xiangZhuan),
        plainMeaning: calmText(transform.baseHex.plainMeaning),
        decisionAdvice: calmText(transform.baseHex.decisionAdvice),
      },
      changed: {
        kingWen: transform.transformedHex.kingWen,
        unicode: transform.transformedHex.unicode,
        name: transform.transformedHex.name,
        plainMeaning: calmText(transform.transformedHex.plainMeaning),
        decisionAdvice: calmText(transform.transformedHex.decisionAdvice),
      },
    },
  };
}

interface DreamBridge {
  cities: Array<{ index: number; name: string; shortName: string }>;
  readStudioProfile: () => { date: string; time: string; cityIdx: number; gender: "male" | "female" } | null;
  syncToStudioProfile: (p: { date: string; time: string; cityIdx: number; gender: "male" | "female" }) => void;
}

declare global {
  interface Window {
    __genshuRomance?: Record<string, unknown>;
    __genshuDreamChart?: (req: DreamChartRequest) => Promise<unknown>;
    __genshuDreamBridge?: DreamBridge;
    __genshuDreamData?: Record<string, unknown>;
    __genshuMountDreamSpace?: (root: HTMLElement) => (() => void);
  }
}

const DREAM_BRIDGE: DreamBridge = {
  cities: CITY_PRESETS.map((c, index) => ({
    index,
    name: c.name,
    shortName: c.name.split(" ")[0],
  })),
  readStudioProfile() {
    const saved = readStorage<BirthFormState | null>(STORAGE_KEYS.LAST_FORM, null);
    if (!saved || !saved.year || !saved.month || !saved.day) return null;
    const pad = (n: number) => String(n).padStart(2, "0");
    const date = `${saved.year}-${pad(saved.month)}-${pad(saved.day)}`;
    const time = saved.unknownTime ? "" : `${pad(saved.hour ?? 12)}:${pad(saved.minute ?? 0)}`;
    const cityIdx =
      typeof saved.cityIdx === "number" && saved.cityIdx >= 0 && saved.cityIdx < CITY_PRESETS.length
        ? saved.cityIdx
        : 0;
    return {
      date,
      time,
      cityIdx,
      gender: saved.gender === "male" ? "male" : "female",
    };
  },
  syncToStudioProfile(p) {
    const [yy, mm, dd] = p.date.split("-").map(Number);
    const [hh, min] = p.time ? p.time.split(":").map(Number) : [12, 0];
    const prev = readStorage<Partial<BirthFormState> | null>(STORAGE_KEYS.LAST_FORM, null) ?? {};
    writeStorage<Partial<BirthFormState>>(STORAGE_KEYS.LAST_FORM, {
      ...prev,
      calendarType: prev.calendarType ?? "solar",
      year: yy || prev.year || 1995,
      month: mm || prev.month || 1,
      day: dd || prev.day || 1,
      hour: Number.isFinite(hh) ? hh : 12,
      minute: Number.isFinite(min) ? min : 0,
      unknownTime: !p.time,
      gender: p.gender,
      cityIdx: p.cityIdx,
    });
  },
};

let scriptPromise: Promise<void> | null = null;

function loadClassicScript(src: string, dataAttr: string, isReady: () => boolean): Promise<void> {
  if (isReady()) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[${dataAttr}="true"]`);
    if (existing) {
      if (isReady()) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error(`dream-script-load-failed:${src}`)), { once: true });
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
        reject(new Error(`dream-script-load-failed:${src}`));
      },
      { once: true }
    );
    document.body.appendChild(script);
  });
}

const DREAM_ASSET_VER = "v86";

function loadDreamSpaceScripts(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.__genshuDreamData && window.__genshuMountDreamSpace) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = Promise.all([
    loadClassicScript(`/dream/dream-data.js?v=${DREAM_ASSET_VER}`, "data-genshu-dream-data", () => Boolean(window.__genshuDreamData)),
    loadClassicScript(`/shared/romance.js?v=${DREAM_ASSET_VER}`, "data-genshu-romance-script", () => Boolean(window.__genshuRomance)),
    loadClassicScript(`/dream/dream.js?v=${DREAM_ASSET_VER}`, "data-genshu-dream-script", () => Boolean(window.__genshuMountDreamSpace)),
  ])
    .then(() => undefined)
    .catch((err) => {
      scriptPromise = null;
      throw err;
    });
  return scriptPromise;
}

export function DreamBusiness({ initialHtml }: { initialHtml: string }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const htmlObj = useMemo(() => ({ __html: initialHtml }), [initialHtml]);

  useEffect(() => {
    window.__genshuDreamChart = buildDreamChart;
    window.__genshuDreamBridge = DREAM_BRIDGE;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    loadDreamSpaceScripts()
      .then(() => {
        const root = rootRef.current;
        if (cancelled || !root || !window.__genshuMountDreamSpace) return;
        if (root.dataset.mounted === "1") {
          root.innerHTML = initialHtml;
        }
        root.dataset.mounted = "1";
        cleanup = window.__genshuMountDreamSpace(root);
      })
      .catch(() => {
        if (!cancelled && rootRef.current) {
          rootRef.current.innerHTML =
            '<p style="padding:48px 24px;text-align:center;line-height:2">雲層太厚，海關閘門暫時卡住了。<br>重新整理頁面，重新領取登機證。</p>';
        }
      });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [initialHtml]);

  return (
    <>
      <link rel="stylesheet" href={`/dream/dream.css?v=${DREAM_ASSET_VER}`} />
      <link rel="stylesheet" href={`/shared/romance.css?v=${DREAM_ASSET_VER}`} />
      <link rel="preload" as="image" href="/dream/cover-m.webp" media="(max-width: 900px)" fetchPriority="high" />
      <link rel="preload" as="image" href="/dream/cover.webp" media="(min-width: 901px)" fetchPriority="high" />
      <div
        ref={rootRef}
        className="dreamSpace"
        data-screen="coverScreen"
        style={{ minHeight: "100dvh" }}
        dangerouslySetInnerHTML={htmlObj}
      />
    </>
  );
}
