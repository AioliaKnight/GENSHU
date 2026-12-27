"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { TaiSuiRelation } from "./Year2027Stage";

const Year2027TaiSuiRing = dynamic(
  () => import("./Year2027Stage").then((mod) => mod.Year2027TaiSuiRing),
  { ssr: false }
);

/**
 * 2027 丁未流年免費查詢・太歲環版：
 * 先回答大家最想問的「今年有沒有沖太歲」，再攤開三系統。
 * 3D 只用在太歲環揭曉一處，其餘章節用資訊視覺化：
 * 五行生剋圖、紫微十二宮格、黃道軌道、流月節奏圖。
 * 真引擎並列標來源，不給未驗證分數，不焦慮逼單。
 */

interface MonthItem {
  solarApprox: string;
  ganZhi: string;
  favorability: string;
  tip: string;
}

interface PalaceCell {
  branch: string;
  name: string;
  stars: string[];
  isYearly: boolean;
  isDecadal: boolean;
}

interface Year2027Result {
  name: string;
  zodiac: string;
  userZhi: string;
  birthYearGanZhi: string;
  dayMaster: string;
  dayElement: string;
  taiSuiStatus: string;
  taiSuiTypes: string[];
  taiSuiRelation: TaiSuiRelation;
  taiSuiGuidance: string;
  benMingGeneral: string;
  zhiNianGeneral: string;
  baziGanZhi: string;
  baziTenGods: string;
  baziFavorability: string;
  baziSummary: string;
  baziOpportunities: string;
  baziRisks: string;
  months: MonthItem[];
  ziweiPalace: string;
  ziweiMutagens: string[];
  ziweiDecadal: string;
  ziweiFlowStars: { name: string; palaceName: string; meaning: string }[];
  palaces: PalaceCell[];
  astroLines: string[];
  astroAspects: string[];
  jupiterLon: number;
  saturnLon: number;
  unknownTime: boolean;
}

const SIGNS = ["牡羊", "金牛", "雙子", "巨蟹", "獅子", "處女", "天秤", "天蠍", "射手", "摩羯", "水瓶", "雙魚"];
const ASPECTS: { angle: number; name: string }[] = [
  { angle: 0, name: "合相" },
  { angle: 60, name: "六合" },
  { angle: 90, name: "刑相" },
  { angle: 120, name: "拱相" },
  { angle: 180, name: "沖相" },
];
const CASTING_LINES = ["太歲・查你的生肖與未太歲的關係", "八字・定丁未流年", "紫微・流年命宮行入何宮", "占星・木星土星行運何方"];
const ELEMENTS = ["木", "火", "土", "金", "水"] as const;
const ELEMENT_COLOR: Record<string, string> = {
  木: "var(--accent-brand)",
  火: "var(--accent-cinnabar)",
  土: "var(--accent-gold)",
  金: "var(--text-muted)",
  水: "var(--accent-brand)",
};
const GRID_BRANCHES = ["巳", "午", "未", "申", "辰", null, null, "酉", "卯", null, null, "戌", "寅", "丑", "子", "亥"];

const TAI_SUI_PLAIN: Record<string, { title: string; body: string }> = {
  值太歲: {
    title: "值太歲・本命年",
    body: "屬羊的你，今年與太歲同座。傳統說本命年宜定錨：大事先想清楚再動，作息與健康檢查排進日曆，把變動變成自己選的升級。",
  },
  沖太歲: {
    title: "沖太歲・正沖",
    body: "屬牛的你，今年與未太歲正沖，變動感通常最明顯——搬遷、換跑道、關係洗牌都常見。沖不是壞，是推力：主動微調、保守槓桿，反而常是翻身年。",
  },
  刑太歲: {
    title: "刑太歲・偏沖",
    body: "今年帶刑，摩擦多在合約、口舌與細節。重要合作白紙黑字，拍板前緩半拍，就能把大半麻煩擋在門外。",
  },
  害太歲: {
    title: "害太歲・人際微耗",
    body: "今年帶害，耗損多在人際的暗流。少捲入是非、重要訊息留文字紀錄，精力留給真正重要的人。",
  },
  破太歲: {
    title: "破太歲・細節損耗",
    body: "今年帶破，常見小破財與計畫反覆。預算留緩衝、備份做好，破口就只剩小洞。",
  },
  平順: {
    title: "今年不沖太歲",
    body: "你的生肖與 2027 未太歲沒有值、沖、刑、害、破的關係。歲運氣場相對平穩，按原定節奏推進就好——平穩年最適合把長期計畫往前推一格。",
  },
};

function signOf(longitude: number): string {
  return SIGNS[Math.floor((((longitude % 360) + 360) % 360) / 30)];
}

function favorColor(favorability: string): string {
  if (favorability === "旺運") return "var(--accent-cinnabar)";
  if (favorability === "宜守") return "var(--accent-gold)";
  return "var(--accent-brand)";
}

function ChapterHead({ mark, eyebrow, title }: { mark: string; eyebrow: string; title: string }) {
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className="font-serif-editorial pointer-events-none absolute -top-7 right-0 select-none text-[92px] font-semibold leading-none text-[var(--accent-brand)] opacity-[0.09]"
      >
        {mark}
      </span>
      <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">{eyebrow}</p>
      <h3 className="font-serif-editorial mt-2 text-[24px] font-medium leading-snug">{title}</h3>
      <span aria-hidden="true" className="mt-4 block h-px w-16 bg-[var(--accent-gold-ornament)]" />
    </div>
  );
}

/** 五行生剋圖：丁火、未土是今年的主角，你的日主站在哪一格 */
function ElementChart({ dayElement }: { dayElement: string }) {
  const cx = 160;
  const cy = 150;
  const r = 104;
  const point = (i: number, radius: number) => {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) };
  };
  return (
    <svg viewBox="0 0 320 300" role="img" aria-label={`五行生剋圖：2027 丁火未土，你的日主屬${dayElement}`} className="mx-auto w-full max-w-[320px]">
      {ELEMENTS.map((_, i) => {
        const from = point(i, r);
        const to = point((i + 1) % 5, r);
        return (
          <line key={`gen-${i}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--accent-brand)" strokeWidth="1.6" opacity="0.55" />
        );
      })}
      {ELEMENTS.map((_, i) => {
        const from = point(i, r);
        const to = point((i + 2) % 5, r);
        return (
          <line key={`ctl-${i}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} stroke="var(--accent-gold-ornament)" strokeWidth="1" strokeDasharray="3 6" opacity="0.65" />
        );
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="13" letterSpacing="4" fill="var(--text-muted)">丁未</text>
      <text x={cx} y={cy + 16} textAnchor="middle" fontSize="12" fill="var(--text-muted)">火生土</text>
      {ELEMENTS.map((element, i) => {
        const p = point(i, r);
        const isYear = element === "火" || element === "土";
        const isDay = element === dayElement;
        return (
          <g key={element}>
            <circle
              cx={p.x}
              cy={p.y}
              r={isYear || isDay ? 27 : 21}
              fill={isYear ? ELEMENT_COLOR[element] : "var(--bg-card)"}
              stroke={isDay ? "var(--accent-gold-ornament)" : "var(--border-subtle)"}
              strokeWidth={isDay ? 3 : 1}
            />
            <text
              x={p.x}
              y={p.y + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="18"
              fontWeight="600"
              fill={isYear ? "var(--seal-paper)" : "var(--text-main)"}
            >
              {element}
            </text>
            <text x={p.x} y={p.y + 42} textAnchor="middle" fontSize="12" fill="var(--text-muted)">
              {element === "火" ? "丁火・流年干" : element === "土" ? "未土・流年支" : isDay ? "你的日主" : ""}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function OrbitChart({ jupiterLon, saturnLon }: { jupiterLon: number; saturnLon: number }) {
  const point = (lon: number, r: number) => {
    const a = ((lon - 90) * Math.PI) / 180;
    return { x: 160 + r * Math.cos(a), y: 160 + r * Math.sin(a) };
  };
  const j = point(jupiterLon, 118);
  const s = point(saturnLon, 88);
  return (
    <svg viewBox="0 0 320 320" role="img" aria-label={`2027 年中木星在${signOf(jupiterLon)}座、土星在${signOf(saturnLon)}座的黃道位置`} className="mx-auto w-full max-w-[320px]">
      <circle cx="160" cy="160" r="148" fill="none" stroke="var(--border-subtle)" />
      <circle cx="160" cy="160" r="118" fill="none" stroke="var(--accent-gold-ornament)" strokeDasharray="2 7" opacity="0.8" />
      <circle cx="160" cy="160" r="88" fill="none" stroke="var(--accent-brand)" opacity="0.4" />
      {SIGNS.map((sign, i) => {
        const a = ((i * 30 + 15 - 90) * Math.PI) / 180;
        const edge = ((i * 30 - 90) * Math.PI) / 180;
        return (
          <g key={sign}>
            <line x1={160 + 88 * Math.cos(edge)} y1={160 + 88 * Math.sin(edge)} x2={160 + 148 * Math.cos(edge)} y2={160 + 148 * Math.sin(edge)} stroke="var(--border-subtle)" />
            <text x={160 + 134 * Math.cos(a)} y={160 + 134 * Math.sin(a)} textAnchor="middle" dominantBaseline="middle" fontSize="11.5" fill="var(--text-muted)">
              {sign}
            </text>
          </g>
        );
      })}
      <circle cx="160" cy="160" r="5" fill="var(--accent-cinnabar)" />
      <circle cx={j.x} cy={j.y} r="9" fill="var(--accent-gold)" />
      <text x={j.x} y={j.y - 16} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--text-main)">木星</text>
      <circle cx={s.x} cy={s.y} r="7" fill="var(--accent-brand)" />
      <text x={s.x} y={s.y + 22} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--text-main)">土星</text>
    </svg>
  );
}

/** 十二月主河：看得出是河——河岸、水體、流線、波光，月份是河上節點 */
function MonthRiver({ months }: { months: MonthItem[] }) {
  const rowH = 128;
  const height = months.length * rowH + 40;
  const nodeX = (i: number) => 88 + Math.sin(i * 1.05) * 30;
  const nodeY = (i: number) => 56 + i * rowH;
  const smoothPath = (offsetX: number) => {
    const pts = months.map((_, i) => ({ x: nodeX(i) + offsetX, y: nodeY(i) }));
    const head = { x: pts[0].x, y: -30 };
    const tail = { x: pts[pts.length - 1].x, y: height + 30 };
    const all = [head, ...pts, tail];
    let d = `M ${all[0].x} ${all[0].y}`;
    for (let i = 0; i < all.length - 1; i += 1) {
      const p0 = all[Math.max(0, i - 1)];
      const p1 = all[i];
      const p2 = all[i + 1];
      const p3 = all[Math.min(all.length - 1, i + 2)];
      const c1x = p1.x + (p2.x - p0.x) / 6;
      const c1y = p1.y + (p2.y - p0.y) / 6;
      const c2x = p2.x - (p3.x - p1.x) / 6;
      const c2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
    }
    return d;
  };
  const wrap = (text: string, perLine: number) => {
    const lines: string[] = [];
    for (let i = 0; i < text.length; i += perLine) lines.push(text.slice(i, i + perLine));
    return lines.slice(0, 4);
  };
  return (
    <svg
      viewBox={`0 0 390 ${height}`}
      role="img"
      aria-label="十二流月主河：月份沿河而下，朱砂旺運、青瓷平穩、金宜守"
      className="mt-6 w-full"
    >
      <defs>
        <linearGradient id="river-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent-brand)" stopOpacity="0.75" />
          <stop offset="45%" stopColor="var(--accent-brand)" stopOpacity="0.45" />
          <stop offset="75%" stopColor="var(--accent-gold-ornament)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--accent-brand)" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      {/* 河岸：沙洲與岸線 */}
      <path d={smoothPath(0)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="76" strokeLinecap="round" opacity="0.22" />
      <path d={smoothPath(-34)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="2" strokeDasharray="1 9" opacity="0.8" />
      <path d={smoothPath(34)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="2" strokeDasharray="1 9" opacity="0.8" />
      {/* 水體 */}
      <path d={smoothPath(0)} fill="none" stroke="url(#river-water)" strokeWidth="58" strokeLinecap="round" />
      <path d={smoothPath(0)} fill="none" stroke="var(--accent-brand)" strokeWidth="26" strokeLinecap="round" opacity="0.28" />
      {/* 水流線與波光 */}
      {[-16, 0, 16].map((offset, i) => (
        <path
          key={offset}
          d={smoothPath(offset)}
          fill="none"
          stroke="var(--seal-paper)"
          strokeWidth={i === 1 ? 2.4 : 1.6}
          strokeDasharray="3 18"
          strokeLinecap="round"
          opacity="0.65"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-210" dur={`${5 + i * 1.6}s`} repeatCount="indefinite" />
        </path>
      ))}
      <path d={smoothPath(-7)} fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeDasharray="1 26" strokeLinecap="round" opacity="0.9">
        <animate attributeName="stroke-dashoffset" from="0" to="-270" dur="7s" repeatCount="indefinite" />
      </path>
      {/* 岸邊蘆葦與石 */}
      {months.map((_, i) => (
        <g key={`bank-${i}`} stroke="var(--accent-brand)" strokeWidth="1.6" opacity="0.55">
          <path d={`M ${nodeX(i) - 42} ${nodeY(i) + 26} q -3 -14 -8 -20`} fill="none" />
          <path d={`M ${nodeX(i) - 38} ${nodeY(i) + 28} q 0 -15 4 -22`} fill="none" />
          <circle cx={nodeX(i) + 44} cy={nodeY(i) + 34} r="3" fill="var(--text-muted)" stroke="none" opacity="0.6" />
          <circle cx={nodeX(i) + 50} cy={nodeY(i) + 40} r="2" fill="var(--text-muted)" stroke="none" opacity="0.45" />
        </g>
      ))}
      {/* 月份節點與岸邊文字 */}
      {months.map((month, i) => {
        const x = nodeX(i);
        const y = nodeY(i);
        const r = month.favorability === "旺運" ? 19 : month.favorability === "宜守" ? 13 : 16;
        return (
          <g key={`${month.solarApprox}-${month.ganZhi}`}>
            <circle cx={x} cy={y} r={r + 7} fill="none" stroke="var(--seal-paper)" strokeWidth="1.4" opacity="0.55" />
            <circle cx={x} cy={y} r={r} fill={favorColor(month.favorability)} stroke="var(--bg-page)" strokeWidth="3" />
            <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="15" fontWeight="600" fill="var(--seal-paper)">
              {month.ganZhi.slice(1)}
            </text>
            <text x="152" y={y - 22} fontSize="17" fontWeight="600" fill="var(--text-main)">
              {month.solarApprox}
              <tspan dx="8" fontSize="12.5" fontWeight="400" fill="var(--text-muted)">
                {month.ganZhi}・{month.favorability}
              </tspan>
            </text>
            {wrap(month.tip, 15).map((line, li) => (
              <text key={li} x="152" y={y + 2 + li * 21} fontSize="13.5" fill="var(--text-secondary)">
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export function Year2027Tool() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [result, setResult] = useState<Year2027Result | null>(null);
  const [casting, setCasting] = useState(-1);
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const validName = name.trim().length >= 1 && name.trim().length <= 24;
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
  const busy = casting >= 0;

  async function runQuery() {
    if (!validName || !validDate || busy) return;
    setError("");
    setResult(null);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCasting(0);
    try {
      const [{ calculateBazi }, { calculateZiWei }, { calculateZiWeiMonthlyHoroscope }, natal] =
        await Promise.all([
          import("@/lib/engines/baziEngine"),
          import("@/lib/engines/ziweiEngine"),
          import("@/lib/engines/ziweiHoroscopeEngine"),
          import("@/lib/engines/natalChartEngine"),
        ]);
      const input = { date, time: time || "12:00", gender, unknownTime: !time, targetYear: 2027 };
      const bazi = calculateBazi(input);
      const ziwei = calculateZiWei(input);
      const horoscope = calculateZiWeiMonthlyHoroscope(ziwei, gender);
      const chart = natal.calculateNatalChart(input);

      const astroLines: string[] = [];
      const astroAspects: string[] = [];
      const midLons: Record<string, number> = {};
      for (const [body, label] of [["Jupiter", "木星"], ["Saturn", "土星"]] as const) {
        const jan = natal.getGeocentricLongitude(body, new Date("2027-01-15T12:00:00+08:00"));
        const mid = natal.getGeocentricLongitude(body, new Date("2027-07-01T12:00:00+08:00"));
        const dec = natal.getGeocentricLongitude(body, new Date("2027-12-15T12:00:00+08:00"));
        midLons[body] = mid;
        astroLines.push(
          signOf(jan) === signOf(dec)
            ? `${label}全年行經${signOf(mid)}座`
            : `${label}年初在${signOf(jan)}座，年內移入${signOf(dec)}座`
        );
        for (const planet of chart.planets) {
          let diff = Math.abs(((mid - planet.longitude) % 360 + 360) % 360);
          if (diff > 180) diff = 360 - diff;
          for (const aspect of ASPECTS) {
            const orb = Math.abs(diff - aspect.angle);
            if (orb <= 6) {
              astroAspects.push(`行運${label}與本命${planet.name}${aspect.name}（容許度 ${orb.toFixed(1)}°）`);
            }
          }
        }
      }

      const annual = bazi.annualTransit;
      const taiSui = bazi.daoistProfile?.taiSui;
      const taiSuiTypes = taiSui?.fanTaiSuiTypes ?? [];
      const relation: TaiSuiRelation = taiSuiTypes.some((t) => t.includes("沖太歲"))
        ? "沖"
        : taiSuiTypes.some((t) => t.includes("值太歲") || t.includes("自刑"))
          ? "值"
          : taiSuiTypes.some((t) => t.includes("刑太歲"))
            ? "刑"
            : taiSuiTypes.some((t) => t.includes("害太歲"))
              ? "害"
              : taiSuiTypes.some((t) => t.includes("破太歲"))
                ? "破"
                : "平順";

      const computed: Year2027Result = {
        name: name.trim(),
        zodiac: bazi.zodiac,
        userZhi: bazi.pillars[0]?.zhi ?? "",
        birthYearGanZhi: taiSui?.birthYearGanZhi ?? bazi.pillars[0]?.ganZhi ?? "",
        dayMaster: `${bazi.dayMaster.gan}${bazi.dayMaster.element}`,
        dayElement: bazi.dayMaster.element,
        taiSuiStatus: taiSui?.status ?? "",
        taiSuiTypes,
        taiSuiRelation: relation,
        taiSuiGuidance: taiSui?.guidance ?? "",
        benMingGeneral: taiSui?.benMingGeneral ?? "",
        zhiNianGeneral: taiSui?.zhiNianGeneral ?? "",
        baziGanZhi: annual?.ganZhi ?? "丁未",
        baziTenGods: annual ? `天干${annual.ganTenGod}、地支${annual.zhiTenGod}` : "",
        baziFavorability: annual?.favorability ?? "",
        baziSummary: (annual?.summary ?? "").replace(/（\d+分）/g, ""),
        baziOpportunities: annual?.opportunities ?? "",
        baziRisks: annual?.risks ?? "",
        months: (annual?.monthlyRhythm ?? []).map((m) => ({
          solarApprox: m.solarApprox,
          ganZhi: m.ganZhi,
          favorability: m.favorability,
          tip: m.tip,
        })),
        ziweiPalace: ziwei.targetYearInfo.yearlyPalace,
        ziweiMutagens: ziwei.targetYearInfo.yearlyMutagens,
        ziweiDecadal: ziwei.targetYearInfo.decadalPalace,
        ziweiFlowStars: horoscope.flowStars.map((s) => ({ name: s.name, palaceName: s.palaceName, meaning: s.meaning })),
        palaces: ziwei.palaces.map((p) => ({
          branch: p.earthlyBranch,
          name: p.name,
          stars: p.majorStars.map((s) => s.name).slice(0, 3),
          isYearly: p.name === ziwei.targetYearInfo.yearlyPalace,
          isDecadal: p.name === ziwei.targetYearInfo.decadalPalace,
        })),
        astroLines,
        astroAspects: astroAspects.slice(0, 6),
        jupiterLon: midLons.Jupiter ?? 0,
        saturnLon: midLons.Saturn ?? 0,
        unknownTime: !time,
      };

      const reveal = () => {
        setCasting(-1);
        setResult(computed);
        requestAnimationFrame(() =>
          resultRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
        );
      };
      if (reduced) {
        reveal();
      } else {
        timers.current.push(window.setTimeout(() => setCasting(1), 600));
        timers.current.push(window.setTimeout(() => setCasting(2), 1200));
        timers.current.push(window.setTimeout(() => setCasting(3), 1800));
        timers.current.push(window.setTimeout(reveal, 2400));
      }
    } catch {
      setCasting(-1);
      setError("查詢沒有完成，請確認出生日期後再試一次。");
    }
  }

  function downloadShareCard() {
    if (!result) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = "rgb(166,126,62)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(860, 300, 210, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([3, 14]);
    ctx.beginPath();
    ctx.arc(860, 300, 178, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgb(220,96,70)";
    ctx.beginPath();
    ctx.arc(860, 90, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(760, 250, 64, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgb(58,109,102)";
    ctx.font = "600 300px Georgia, serif";
    ctx.fillText("2027", 90, 430);
    ctx.fillStyle = "rgb(20,19,17)";
    ctx.font = "600 64px 'Noto Serif TC', serif";
    ctx.fillText(`${result.name}，先看清地形。`, 96, 560);
    ctx.font = "44px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(58,109,102)";
    ctx.fillText(`丁未年・屬${result.zodiac}・${result.taiSuiTypes.length ? result.taiSuiTypes.join("、") : "不沖太歲"}`, 96, 680);
    ctx.fillStyle = "rgb(20,19,17)";
    ctx.font = "42px 'Noto Serif TC', serif";
    ctx.fillText(`紫微流年命宮行入${result.ziweiPalace}`, 96, 770);
    ctx.fillText(result.astroLines[0] ?? "", 96, 850);
    ctx.fillStyle = "rgb(130,96,45)";
    ctx.font = "600 44px Georgia, serif";
    ctx.fillText("G E N S H U", 96, 1180);
    ctx.font = "38px 'Noto Serif TC', serif";
    ctx.fillText("看完命盤，關掉頁面，好好生活", 96, 1250);
    ctx.fillStyle = "rgb(178,58,36)";
    ctx.fillRect(920, 1120, 96, 96);
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.font = "600 34px 'Noto Serif TC', serif";
    ctx.fillText("玄樞", 934, 1162);
    ctx.fillText("之印", 934, 1204);
    const link = document.createElement("a");
    link.download = "genshu-2027.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  const taiSuiPlain =
    result && result.taiSuiTypes.length
      ? TAI_SUI_PLAIN[result.taiSuiTypes[0].includes("自刑") ? "值太歲" : result.taiSuiTypes[0].slice(0, 3)] ?? TAI_SUI_PLAIN["平順"]
      : TAI_SUI_PLAIN["平順"];

  return (
    <div className="space-y-14">
      {/* 起盤 */}
      <section aria-label="免費查詢 2027 流年" className="pt-14">
        <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">起盤</p>
        <h2 className="font-serif-editorial mt-2 text-[28px] font-medium leading-snug">
          寫下你的名字與出生那一天
        </h2>
        <p className="mt-3 max-w-xl text-[15px] leading-[1.9] text-[var(--text-secondary)]">
          先查你今年沖不沖太歲，再攤開八字、紫微、占星。名字刻在你的地圖與分享卡上，只留在這台裝置；時間不確定也可以，差別我們會老實標明。
        </p>

        <div className="relative mt-7 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-6 shadow-[inset_0_0_0_1px_var(--card-inner-sheen)] sm:px-8 sm:py-8">
          <span aria-hidden="true" className="absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[var(--accent-gold-ornament)]" />
          <span aria-hidden="true" className="absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[var(--accent-gold-ornament)]" />
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[var(--accent-gold-ornament)]" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[var(--accent-gold-ornament)]" />

          <div className="space-y-5">
            <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-[15px] text-[var(--text-muted)]">你的名字</span>
              <input
                type="text"
                value={name}
                maxLength={24}
                autoComplete="name"
                placeholder="刻在地圖上的名字"
                onChange={(e) => setName(e.target.value)}
                aria-label="你的名字"
                className="mingli-field min-h-[44px] w-44 rounded-lg px-3 text-base sm:w-56"
              />
            </label>
            <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-[15px] text-[var(--text-muted)]">出生日期</span>
              <input
                type="date"
                value={date}
                max={new Date().toISOString().slice(0, 10)}
                onChange={(e) => setDate(e.target.value)}
                aria-label="出生日期"
                className="mingli-field min-h-[44px] rounded-lg px-3 text-base"
              />
            </label>
            <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <span className="text-[15px] text-[var(--text-muted)]">出生時間（不確定也可以）</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                aria-label="出生時間，不確定可不填"
                className="mingli-field min-h-[44px] rounded-lg px-3 text-base"
              />
            </label>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[15px] text-[var(--text-muted)]">傳統排盤分男女</span>
              <div className="inline-flex rounded-full border border-[var(--border-subtle)] p-1" role="group" aria-label="傳統排盤分男女">
                {([["female", "女"], ["male", "男"]] as const).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setGender(key)}
                    aria-pressed={gender === key}
                    className={`min-h-[40px] rounded-full px-5 text-[15px] ${
                      gender === key
                        ? "bg-[var(--accent-brand)] font-semibold text-[var(--bg-page)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={runQuery}
            disabled={!validName || !validDate || busy}
            className="mt-7 min-h-[56px] w-full rounded-full bg-[var(--text-main)] text-[17px] font-semibold tracking-[0.12em] text-[var(--bg-page)] disabled:opacity-40"
          >
            {busy ? "正在起盤…" : "免費查詢・我沖太歲嗎"}
          </button>
          <p className="mt-4 text-center text-[13px] text-[var(--text-muted)]">
            不用註冊・資料不離開這台裝置・不同流派標明來源
          </p>
          {error ? (
            <p role="alert" className="mt-3 text-center text-[14px] text-[var(--accent-brand)]">{error}</p>
          ) : null}
        </div>

        {busy ? (
          <div role="status" aria-live="polite" className="mt-10 flex flex-col items-center py-6 text-center">
            <span aria-hidden="true" className="relative block h-20 w-20">
              <span className="absolute inset-0 rounded-full border border-[var(--accent-gold-ornament)] opacity-70 motion-safe:animate-[spin_9s_linear_infinite]" style={{ borderStyle: "dashed" }} />
              <span className="absolute inset-3 rounded-full border border-[var(--accent-brand)] opacity-50" />
              <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent-cinnabar)] motion-safe:animate-[pulse_1.6s_ease-in-out_infinite]" />
            </span>
            <ul className="mt-7 space-y-2.5">
              {CASTING_LINES.map((line, i) => (
                <li
                  key={line}
                  className={`font-serif-editorial text-[16px] tracking-[0.14em] transition-opacity duration-500 ${
                    i <= casting ? "text-[var(--text-main)] opacity-100" : "text-[var(--text-muted)] opacity-35"
                  }`}
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {result ? (
        <div ref={resultRef} className="scroll-mt-24 space-y-16">
          {/* 太歲 verdict：先回答沖不沖 */}
          <section aria-label="沖太歲判斷" className="relative text-center">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">
              太歲環・{result.name}屬{result.zodiac}（{result.birthYearGanZhi}）
            </p>
            <h2 className="font-serif-editorial mt-4 text-[34px] font-semibold leading-snug sm:text-[42px]">
              {taiSuiPlain.title}
            </h2>
            {result.taiSuiTypes.length > 1 ? (
              <p className="mt-3 text-[15px] text-[var(--text-secondary)]">
                同時帶{result.taiSuiTypes.slice(1).join("、")}
              </p>
            ) : null}
            <div className="mt-2">
              <Year2027TaiSuiRing userZhi={result.userZhi} relation={result.taiSuiRelation} />
            </div>
            <p className="mx-auto -mt-2 max-w-xl text-left text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              {taiSuiPlain.body}
            </p>
            <div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)] text-left">
              <div className="bg-[var(--bg-card)] px-4 py-3.5">
                <p className="text-[12px] tracking-[0.2em] text-[var(--text-muted)]">2027 值年太歲</p>
                <p className="font-serif-editorial mt-1 text-[16px] font-medium">丁未・{result.zhiNianGeneral}</p>
              </div>
              <div className="bg-[var(--bg-card)] px-4 py-3.5">
                <p className="text-[12px] tracking-[0.2em] text-[var(--text-muted)]">你的本命太歲</p>
                <p className="font-serif-editorial mt-1 text-[16px] font-medium">{result.birthYearGanZhi}・{result.benMingGeneral}</p>
              </div>
            </div>
            <p className="mx-auto mt-4 max-w-xl text-left text-[13px] leading-relaxed text-[var(--text-muted)]">
              判斷口徑：道教六十甲子太歲，出生年支（立春換年）與流年未支比對值、沖、刑、害、破五類。安太歲的傳統精神是敬天修心、主動調整，不是花錢消災；這一頁不賣化解商品。
            </p>
            {result.unknownTime ? (
              <p className="mx-auto mt-3 max-w-xl text-left text-[13px] leading-relaxed text-[var(--text-muted)]">
                出生時間未填，以正午估算；紫微命宮與占星上升相關判讀僅供參考，補上時間會更準。
              </p>
            ) : null}
          </section>

          {/* 三系統 */}
          <section aria-label="三系統並列" className="space-y-14">
            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="壹" eyebrow="八字・流年" title={`流年${result.baziGanZhi}，與你的日主相遇`} />
              <div className="mt-6">
                <ElementChart dayElement={result.dayElement} />
                <p className="mt-1 text-center text-[12px] text-[var(--text-muted)]">
                  實線相生・虛線相剋・金圈是你的日主{result.dayMaster}
                </p>
              </div>
              <p className="mt-5 text-[14px] tracking-wide text-[var(--text-muted)]">
                日主{result.dayMaster}・{result.baziTenGods}
                {result.baziFavorability ? `・${result.baziFavorability}` : ""}
              </p>
              {result.baziSummary ? (
                <p className="mt-3 text-[15px] leading-[1.95] text-[var(--text-secondary)]">{result.baziSummary}</p>
              ) : null}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {result.baziOpportunities ? (
                  <div className="border-l-2 border-[var(--accent-brand)] pl-4">
                    <p className="text-[13px] font-medium tracking-[0.2em] text-[var(--accent-brand)]">適合推進</p>
                    <p className="mt-2 text-[15px] leading-[1.9]">{result.baziOpportunities}</p>
                  </div>
                ) : null}
                {result.baziRisks ? (
                  <div className="border-l-2 border-[var(--accent-gold-ornament)] pl-4">
                    <p className="text-[13px] font-medium tracking-[0.2em] text-[var(--accent-gold)]">慢行留意</p>
                    <p className="mt-2 text-[15px] leading-[1.9]">{result.baziRisks}</p>
                  </div>
                ) : null}
              </div>
            </article>

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="貳" eyebrow="紫微・流年" title={`流年命宮行入${result.ziweiPalace}`} />
              <div className="mt-6 grid grid-cols-4 gap-1.5" role="img" aria-label={`紫微十二宮格，流年命宮在${result.ziweiPalace}`}>
                {GRID_BRANCHES.map((branch, i) => {
                  if (!branch) {
                    return i === 5 ? (
                      <div key="center" className="col-span-2 row-span-2 grid place-items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 text-center">
                        <div>
                          <p className="font-serif-editorial text-[17px] font-medium leading-snug">{result.name}的<br />2027</p>
                          <p className="mt-1.5 text-[12px] tracking-[0.18em] text-[var(--accent-gold)]">丁未流年</p>
                        </div>
                      </div>
                    ) : null;
                  }
                  const palace = result.palaces.find((p) => p.branch === branch);
                  return (
                    <div
                      key={branch}
                      className={`min-h-[76px] rounded-lg border px-2 py-2 ${
                        palace?.isYearly
                          ? "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)]"
                          : palace?.isDecadal
                            ? "border-[var(--accent-gold-ornament)]"
                            : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <p className={`text-[12px] font-medium ${palace?.isYearly ? "text-[var(--accent-cinnabar)]" : "text-[var(--text-muted)]"}`}>
                        {branch}・{palace?.name ?? ""}
                      </p>
                      <p className="font-serif-editorial mt-1 text-[13px] leading-snug">
                        {palace?.stars.length ? palace.stars.join(" ") : "空宮"}
                      </p>
                      {palace?.isYearly ? <p className="mt-1 text-[12px] font-medium text-[var(--accent-cinnabar)]">流年命宮</p> : null}
                      {palace?.isDecadal && !palace?.isYearly ? <p className="mt-1 text-[12px] text-[var(--accent-gold)]">大限</p> : null}
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-[14px] tracking-wide text-[var(--text-muted)]">
                大限行{result.ziweiDecadal}
                {result.ziweiMutagens.length ? `・流年四化：${result.ziweiMutagens.join("、")}` : ""}
              </p>
              {result.ziweiMutagens.length ? (
                <ul aria-label="流年四化" className="mt-4 flex flex-wrap gap-2.5">
                  {result.ziweiMutagens.map((mutagen) => (
                    <li key={mutagen} className="rounded-full border border-[var(--accent-gold-ornament)] px-4 py-2 text-[14px] font-medium">
                      {mutagen}
                    </li>
                  ))}
                </ul>
              ) : null}
              <ul className="mt-6 space-y-0">
                {result.ziweiFlowStars.map((star) => (
                  <li key={star.name} className="flex gap-4 border-t border-[var(--border-subtle)] py-3.5">
                    <span className="font-serif-editorial w-28 shrink-0 text-[15px] font-medium">
                      {star.name}入{star.palaceName}
                    </span>
                    <span className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">{star.meaning}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="參" eyebrow="占星・行運" title="木星與土星，今年走在哪裡" />
              <div className="mt-7">
                <OrbitChart jupiterLon={result.jupiterLon} saturnLon={result.saturnLon} />
                <p className="mt-2 text-center text-[12px] text-[var(--text-muted)]">2027 年中黃道位置・實算行運</p>
              </div>
              <div className="mt-6 space-y-2">
                {result.astroLines.map((line) => (
                  <p key={line} className="font-serif-editorial text-center text-[17px] font-medium">{line}</p>
                ))}
              </div>
              {result.astroAspects.length ? (
                <ul className="mt-6 space-y-0">
                  {result.astroAspects.map((line) => (
                    <li key={line} className="border-t border-[var(--border-subtle)] py-3 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                      {line}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  年中木星、土星與本命行星沒有緊密相位，今年的推力多半來自日常選擇，慢慢走也算數。
                </p>
              )}
            </article>
          </section>

          {/* 十二月主河 */}
          {result.months.length ? (
            <section aria-label="十二流月節奏">
              <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">主河</p>
              <h3 className="font-serif-editorial mt-2 text-[26px] font-medium leading-snug">十二個月，一條河</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                依節氣流月干支排列，立春換年。朱砂是旺運、青瓷是平穩、金是宜守。
              </p>
              <MonthRiver months={result.months} />
            </section>
          ) : null}

          <section aria-label="分享與延伸" className="space-y-5">
            <button
              type="button"
              onClick={downloadShareCard}
              className="min-h-[54px] w-full rounded-full border border-[var(--accent-brand)] text-[16px] font-medium tracking-[0.1em] text-[var(--accent-brand)]"
            >
              下載{result.name}的 2027 分享卡
            </button>
            <nav aria-label="延伸閱讀" className="flex flex-wrap gap-x-6 gap-y-1">
              <Link href="/overview" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
                免費排完整命盤
              </Link>
              <Link href="/living-chart" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
                把今年走成活盤
              </Link>
              <Link href="/home-direction" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
                看看家裡的方位
              </Link>
            </nav>
            <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
              太歲、八字、紫微、占星各自怎麼說，都攤開在上面，不強行統一成一個答案。單次深度報告規劃中，免費查詢先看再說。
            </p>
          </section>
        </div>
      ) : null}
    </div>
  );
}
