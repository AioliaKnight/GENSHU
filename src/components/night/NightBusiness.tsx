"use client";

import { useEffect, useRef } from "react";
import type { BirthInput } from "@/lib/types";

/**
 * 《夜間營業》— Space 定版（ye-jian-ying-ye）原樣搬運：
 * markup / CSS / JS 在 public/night/space.{html,css,js}，場景圖 public/night/*.svg。
 * 本元件只做兩件事：載入定版體驗、把判語盤面接上既有真引擎
 * （八字 calculateBazi／紫微 calculateZiWei／占星 calculateNatalChart，演算法零改動）。
 * 報告先解鎖開放（Lee 2026-12-29 下令）：登記生辰後六章免費看，收款開放後再接付費牆。
 */

interface NightChartRequest {
  date: string;
  time: string;
  place: string;
  gender: "male" | "female";
}

const CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
  台北: { latitude: 25.03, longitude: 121.56 },
  新北: { latitude: 25.01, longitude: 121.46 },
  桃園: { latitude: 24.99, longitude: 121.3 },
  台中: { latitude: 24.14, longitude: 120.68 },
  台南: { latitude: 22.99, longitude: 120.21 },
  高雄: { latitude: 22.62, longitude: 120.31 },
};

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

async function buildNightChart(req: NightChartRequest) {
  const coords = CITY_COORDS[req.place] ?? CITY_COORDS["台北"];
  const unknownTime = !req.time;
  const input: BirthInput = {
    date: req.date,
    time: unknownTime ? "12:00" : req.time,
    gender: req.gender,
    city: req.place,
    longitude: coords.longitude,
    latitude: coords.latitude,
    timezoneOffset: 8,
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
  const [y, m, d] = req.date.split("-").map(Number);
  const now = new Date();
  const curYear = now.getFullYear();
  const sunBase = natal.sunSign.replace(/座$/, "");

  return {
    y, m, d,
    hour: unknownTime ? null : Number(req.time.split(":")[0]),
    place: req.place,
    pillars,
    dayMaster: `${bazi.dayMaster.gan}${bazi.dayMaster.element}`,
    dayEl: bazi.dayMaster.element,
    counts,
    weak,
    strong,
    animal: ANIMALS[BRANCHES.indexOf(yearBranch)],
    yearGz: allPillars[0],
    sun: signName(natal.sunSign),
    sunEl: SIGN_ELEMENT[sunBase] ?? "水",
    rising: unknownTime ? null : signName(natal.ascendantSign),
    ming: unknownTime ? null : (mingPalace?.earthlyBranch ?? null),
    age: curYear - y,
    curYear,
    curGz: bazi.annualTransit?.ganZhi ?? ganZhiOfYear(curYear),
    nextGz: [1, 2, 3].map((n) => ganZhiOfYear(curYear + n)),
    nextYears: [curYear + 1, curYear + 2, curYear + 3],
  };
}

declare global {
  interface Window {
    __genshuNightChart?: (req: NightChartRequest) => Promise<unknown>;
    __genshuNightLoaded?: boolean;
  }
}

export function NightBusiness() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.__genshuNightLoaded) return;
    window.__genshuNightLoaded = true;
    window.__genshuNightChart = buildNightChart;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/night/space.html");
        const html = await res.text();
        if (cancelled) return;
        root.innerHTML = html;
        const script = document.createElement("script");
        script.src = "/night/space.js";
        script.async = false;
        document.body.appendChild(script);
      } catch {
        root.innerHTML =
          '<p style="padding:48px 24px;text-align:center;line-height:2">雨太大了，店門一時推不開。<br>重新整理頁面，再走進這一夜。</p>';
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <link rel="stylesheet" href="/night/space.css" />
      <link rel="preload" as="fetch" href="/night/space.html" crossOrigin="anonymous" />
      <link
        rel="preload"
        as="image"
        href="/night/cover-m.svg"
        media="(max-width: 900px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/night/cover.svg"
        media="(min-width: 901px)"
        fetchPriority="high"
      />
      <div
        ref={rootRef}
        className="nightSpace bg-black"
        data-screen="coverScreen"
        style={{ minHeight: "100dvh" }}
      />
    </>
  );
}
