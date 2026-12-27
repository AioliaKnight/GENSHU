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
 * 2027 丁未流年免費查詢・流年地形版（墨金劇場綜合運用）：
 * 主軸是流年地形——三系統匯成地形總覽揭曉，沖太歲只是
 * 證據區一項資訊卡（3D 太歲環為該卡視覺）。縱向大河走完
 * 十二流月，四關輕提示（入場→起盤→地形→主河）不搶主角。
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
const CASTING_LINES = ["八字・定丁未流年的山勢", "紫微・流年命宮行入何宮", "占星・木星土星行運何方", "太歲・地形的一角，一併標明"];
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

/** 十二月縱向大河：河岸蘆葦岸石、深淺水色、流線波光、月份浮標，河寬隨節奏 */
function MonthRiver({ months }: { months: MonthItem[] }) {
  const rowH = 132;
  const height = months.length * rowH + 48;
  const nodeX = (i: number) => 92 + Math.sin(i * 1.02) * 34;
  const nodeY = (i: number) => 60 + i * rowH;
  const widthOf = (favorability: string) =>
    favorability === "旺運" ? 80 : favorability === "宜守" ? 50 : 66;
  const smoothPath = (offsetX: number) => {
    const pts = months.map((_, i) => ({ x: nodeX(i) + offsetX, y: nodeY(i) }));
    const all = [{ x: pts[0].x, y: -30 }, ...pts, { x: pts[pts.length - 1].x, y: height + 30 }];
    let d = `M ${all[0].x} ${all[0].y}`;
    for (let i = 0; i < all.length - 1; i += 1) {
      const p0 = all[Math.max(0, i - 1)];
      const p1 = all[i];
      const p2 = all[i + 1];
      const p3 = all[Math.min(all.length - 1, i + 2)];
      d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6}, ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6}, ${p2.x} ${p2.y}`;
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
      aria-label="十二流月縱向大河：沿河走一年，河寬隨節奏，朱砂旺運、青瓷平穩、金宜守"
      className="mt-6 w-full"
    >
      <defs>
        <linearGradient id="river-deep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent-brand)" stopOpacity="0.5" />
          <stop offset="50%" stopColor="var(--accent-brand)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent-brand)" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {/* 河岸沙洲 */}
      <path d={smoothPath(0)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="98" strokeLinecap="round" opacity="0.16" />
      <path d={smoothPath(-46)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="2" strokeDasharray="1 9" opacity="0.8" />
      <path d={smoothPath(46)} fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="2" strokeDasharray="1 9" opacity="0.8" />
      {/* 水體：逐段河寬隨節奏，深淺交替 */}
      {months.map((month, i) => {
        const y0 = i === 0 ? -24 : nodeY(i - 1);
        const x0 = i === 0 ? nodeX(0) : nodeX(i - 1);
        const midX = (x0 + nodeX(i)) / 2 + (i % 2 ? 10 : -10);
        return (
          <path
            key={`water-${i}`}
            d={`M ${x0} ${y0} Q ${midX} ${(y0 + nodeY(i)) / 2}, ${nodeX(i)} ${nodeY(i)}`}
            fill="none"
            stroke={i % 2 ? "var(--accent-brand)" : "url(#river-deep)"}
            strokeWidth={widthOf(month.favorability)}
            strokeLinecap="round"
            opacity={i % 2 ? 0.55 : 0.85}
          />
        );
      })}
      <path
        d={`M ${nodeX(months.length - 1)} ${nodeY(months.length - 1)} L ${nodeX(months.length - 1)} ${height + 24}`}
        fill="none"
        stroke="var(--accent-brand)"
        strokeWidth={widthOf(months[months.length - 1].favorability)}
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* 流線與波光 */}
      {[-20, 0, 20].map((offset, i) => (
        <path
          key={offset}
          d={smoothPath(offset)}
          fill="none"
          stroke="var(--seal-paper)"
          strokeWidth={i === 1 ? 2.4 : 1.6}
          strokeDasharray="3 18"
          strokeLinecap="round"
          opacity="0.6"
        >
          <animate attributeName="stroke-dashoffset" from="0" to="-210" dur={`${5 + i * 1.6}s`} repeatCount="indefinite" />
        </path>
      ))}
      <path d={smoothPath(-9)} fill="none" stroke="var(--gold-on-dark)" strokeWidth="2" strokeDasharray="1 26" strokeLinecap="round" opacity="0.9">
        <animate attributeName="stroke-dashoffset" from="0" to="-270" dur="7s" repeatCount="indefinite" />
      </path>
      {/* 岸邊蘆葦、岸石、沙洲 */}
      {months.map((_, i) => (
        <g key={`bank-${i}`}>
          <g stroke="var(--accent-brand)" strokeWidth="1.6" opacity="0.6" fill="none">
            <path d={`M ${nodeX(i) - 52} ${nodeY(i) + 30} q -3 -16 -9 -23`} />
            <path d={`M ${nodeX(i) - 47} ${nodeY(i) + 32} q 0 -17 5 -25`} />
            <path d={`M ${nodeX(i) + 52} ${nodeY(i) - 34} q 3 -14 8 -20`} />
          </g>
          <ellipse cx={nodeX(i) - 30} cy={nodeY(i) + 52} rx="13" ry="5" fill="var(--accent-gold-ornament)" opacity="0.35" />
          <circle cx={nodeX(i) + 54} cy={nodeY(i) + 36} r="3.5" fill="var(--text-muted)" opacity="0.55" />
          <circle cx={nodeX(i) + 61} cy={nodeY(i) + 43} r="2.2" fill="var(--text-muted)" opacity="0.4" />
        </g>
      ))}
      {/* 月份浮標與岸邊白話 */}
      {months.map((month, i) => {
        const x = nodeX(i);
        const y = nodeY(i);
        const r = month.favorability === "旺運" ? 20 : month.favorability === "宜守" ? 14 : 17;
        return (
          <g key={`${month.solarApprox}-${month.ganZhi}`}>
            <line x1={x} y1={y - r - 12} x2={x} y2={y - r} stroke="var(--accent-gold-ornament)" strokeWidth="2" />
            <circle cx={x} cy={y - r - 14} r="3" fill="var(--accent-cinnabar)" />
            <circle cx={x} cy={y} r={r + 8} fill="none" stroke="var(--seal-paper)" strokeWidth="1.4" opacity="0.55" />
            <circle cx={x} cy={y} r={r} fill={favorColor(month.favorability)} stroke="var(--bg-page)" strokeWidth="3" />
            <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="middle" fontSize="15" fontWeight="600" fill="var(--seal-paper)">
              {month.ganZhi.slice(1)}
            </text>
            <text x="164" y={y - 24} fontSize="17" fontWeight="600" fill="var(--text-main)">
              {month.solarApprox}
              <tspan dx="8" fontSize="12.5" fontWeight="400" fill="var(--text-muted)">
                {month.ganZhi}・{month.favorability}
              </tspan>
            </text>
            {wrap(month.tip, 14).map((line, li) => (
              <text key={li} x="164" y={y + 2 + li * 21} fontSize="13.5" fill="var(--text-secondary)">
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
  const riverRef = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const pendingReveal = useRef<(() => void) | null>(null);
  const [riverSeen, setRiverSeen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const el = riverRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRiverSeen(true); },
      { rootMargin: "-30% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [result]);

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
        pendingReveal.current = null;
        setCasting(-1);
        setResult(computed);
        requestAnimationFrame(() =>
          resultRef.current?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
        );
      };
      if (reduced) {
        reveal();
      } else {
        pendingReveal.current = () => {
          timers.current.forEach((t) => window.clearTimeout(t));
          timers.current = [];
          reveal();
        };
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
    // 墨金海報
    ctx.fillStyle = "rgb(17,16,14)";
    ctx.fillRect(0, 0, 1080, 1350);
    ctx.strokeStyle = "rgb(166,126,62)";
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, 1008, 1278);
    ctx.beginPath();
    ctx.arc(850, 330, 200, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([3, 14]);
    ctx.beginPath();
    ctx.arc(850, 330, 168, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgb(220,96,70)";
    ctx.beginPath();
    ctx.arc(850, 130, 13, 0, Math.PI * 2);
    ctx.fill();
    // 山稜與金河
    ctx.fillStyle = "rgba(60,110,103,0.55)";
    ctx.beginPath();
    ctx.moveTo(0, 1080);
    ctx.bezierCurveTo(280, 960, 520, 1060, 1080, 940);
    ctx.lineTo(1080, 1350);
    ctx.lineTo(0, 1350);
    ctx.fill();
    ctx.strokeStyle = "rgb(223,199,154)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(60, 1240);
    ctx.bezierCurveTo(360, 1120, 640, 1200, 1020, 1060);
    ctx.stroke();
    ctx.fillStyle = "rgb(223,199,154)";
    ctx.font = "600 280px Georgia, serif";
    ctx.fillText("2027", 90, 420);
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.font = "600 66px 'Noto Serif TC', serif";
    ctx.fillText(`${result.name}的地形`, 96, 560);
    ctx.font = "600 54px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(223,199,154)";
    ctx.fillText(terrainLabel, 96, 660);
    ctx.font = "42px 'Noto Serif TC', serif";
    ctx.fillStyle = "rgb(247,242,232)";
    ctx.fillText(`紫微流年命宮行入${result.ziweiPalace}・${result.astroLines[0] ?? ""}`, 96, 760);
    ctx.fillText(`屬${result.zodiac}・${result.taiSuiTypes.length ? result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、") : "今年不沖太歲"}`, 96, 840);
    ctx.fillStyle = "rgb(223,199,154)";
    ctx.font = "600 44px Georgia, serif";
    ctx.fillText("G E N S H U", 96, 1000);
    ctx.font = "36px 'Noto Serif TC', serif";
    ctx.fillText("新的一年，先看清地形", 96, 1070);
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

  async function copyShareText() {
    if (!result) return;
    const text = `我的 2027 地形：${terrainLabel}。紫微流年命宮行入${result.ziweiPalace}，${result.astroLines[0] ?? ""}；屬${result.zodiac}，${result.taiSuiTypes.length ? result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、") : "今年不沖太歲"}。新的一年，先看清地形——GENSHU 免費查 https://www.genshu.app/2027`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  const wangMonths = result?.months.filter((m) => m.favorability === "旺運").length ?? 0;
  const shouMonths = result?.months.filter((m) => m.favorability === "宜守").length ?? 0;
  const terrainLabel = !result
    ? ""
    : wangMonths >= 4
      ? "順水段多的一年"
      : shouMonths >= 5
        ? "慢行段多的一年"
        : "起伏有致的一年";
  const stage = result ? (riverSeen ? 3 : 2) : 1;
  const STAGES = ["入場", "起盤", "地形", "主河"];

  const taiSuiPlain =
    result && result.taiSuiTypes.length
      ? TAI_SUI_PLAIN[result.taiSuiTypes[0].includes("自刑") ? "值太歲" : result.taiSuiTypes[0].slice(0, 3)] ?? TAI_SUI_PLAIN["平順"]
      : TAI_SUI_PLAIN["平順"];

  return (
    <div className="space-y-14">
      {/* 四關輕提示：不搶主角 */}
      <nav
        aria-label="閱讀進度"
        className="sticky top-[68px] z-20 -mx-1 flex items-center justify-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 shadow-[0_10px_30px_-18px_var(--accent-brand)]"
      >
        {STAGES.map((label, i) => (
          <span key={label} className="flex items-center gap-1">
            <span
              aria-current={i === stage ? "step" : undefined}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12.5px] ${
                i === stage
                  ? "bg-[var(--accent-brand)] font-medium text-[var(--bg-page)]"
                  : i < stage
                    ? "text-[var(--accent-brand)]"
                    : "text-[var(--text-muted)]"
              }`}
            >
              <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${i <= stage ? "bg-current" : "bg-[var(--border-subtle)]"}`} />
              {label}
            </span>
            {i < STAGES.length - 1 ? <span aria-hidden="true" className="h-px w-3 bg-[var(--border-subtle)]" /> : null}
          </span>
        ))}
      </nav>
      {/* 起盤 */}
      <section aria-label="免費查詢 2027 流年" className="pt-14">
        <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">起盤</p>
        <h2 className="font-serif-editorial mt-2 text-[28px] font-medium leading-snug">
          寫下名字，攤開你的地形
        </h2>
        <p className="mt-3 max-w-xl text-[15px] leading-[1.9] text-[var(--text-secondary)]">
          八字、紫微、占星三套系統匯成你的 2027 流年地形，沖太歲只是其中一項。名字刻在地形與分享卡上，只留在這台裝置；時間不確定也可以，差別我們會老實標明。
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
                placeholder="刻在地形上的名字"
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
            {busy ? "正在起盤…" : "免費看我的 2027 地形"}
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
            <button
              type="button"
              onClick={() => pendingReveal.current?.()}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-subtle)] px-6 text-[14px] text-[var(--text-muted)]"
            >
              跳過，直接看地形
            </button>
          </div>
        ) : null}
      </section>

      {result ? (
        <div ref={resultRef} className="scroll-mt-24 space-y-16">
          {/* 地形揭曉：三系統匯成一張地形，結論一句先行 */}
          <section aria-label="流年地形總覽" className="relative text-center">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">
              地形・{result.name}的 2027
            </p>
            <h2 className="font-serif-editorial mt-4 text-[34px] font-semibold leading-snug sm:text-[42px]">
              {terrainLabel}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-left text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              八字說流年{result.baziGanZhi}與你的日主{result.dayMaster}相遇
              {result.baziFavorability ? `（${result.baziFavorability}）` : ""}，紫微流年命宮行入
              {result.ziweiPalace}，{result.astroLines[0] ?? ""}。十二流月裡旺運 {wangMonths} 個月、
              宜守 {shouMonths} 個月——地形攤開在下面，太歲只是其中一項。
            </p>
            {/* 地形圖：山稜、主河、天象一屏 */}
            <svg viewBox="0 0 390 190" role="img" aria-label={`${result.name}的 2027 地形示意：${terrainLabel}`} className="mx-auto mt-6 w-full max-w-[420px]">
              <circle cx="322" cy="42" r="17" fill="var(--accent-cinnabar)" opacity="0.9" />
              <path d="M0,128 C70,66 130,116 200,78 C270,42 330,92 390,64 L390,190 L0,190 Z" fill="var(--accent-brand)" opacity="0.18" />
              <path d="M0,152 C80,102 150,142 225,112 C300,84 345,120 390,104 L390,190 L0,190 Z" fill="var(--accent-brand)" opacity="0.34" />
              <path d="M0,176 C90,140 170,168 250,148 C315,132 355,152 390,142 L390,190 L0,190 Z" fill="var(--accent-brand)" opacity="0.52" />
              <path d="M40,190 C110,150 150,166 205,140 C260,114 300,128 352,104" fill="none" stroke="var(--gold-on-dark)" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
              <path d="M40,190 C110,150 150,166 205,140 C260,114 300,128 352,104" fill="none" stroke="var(--seal-paper)" strokeWidth="1.6" strokeDasharray="3 12" strokeLinecap="round" opacity="0.8">
                <animate attributeName="stroke-dashoffset" from="0" to="-150" dur="6s" repeatCount="indefinite" />
              </path>
              <text x="70" y="96" fontSize="13" fontWeight="600" fill="var(--text-main)">八字・山勢</text>
              <text x="196" y="66" fontSize="13" fontWeight="600" fill="var(--text-main)">紫微・{result.ziweiPalace}</text>
              <text x="262" y="30" fontSize="13" fontWeight="600" fill="var(--text-main)">占星・天象</text>
            </svg>
            <div className="mx-auto mt-4 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)] text-left">
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">八字</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  {result.baziGanZhi}・日主{result.dayMaster}
                </p>
              </div>
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">紫微</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  流年命宮・{result.ziweiPalace}
                </p>
              </div>
              <div className="bg-[var(--bg-card)] px-3.5 py-3">
                <p className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">太歲</p>
                <p className="font-serif-editorial mt-1 text-[14.5px] font-medium leading-snug">
                  屬{result.zodiac}・{result.taiSuiTypes.length ? result.taiSuiTypes.map((t) => t.replace(/（.*）/g, "")).join("、") : "不沖太歲"}
                </p>
              </div>
            </div>
            {result.unknownTime ? (
              <p className="mx-auto mt-4 max-w-xl text-left text-[13px] leading-relaxed text-[var(--text-muted)]">
                出生時間未填，以正午估算；紫微命宮與占星上升相關判讀僅供參考，補上時間會更準。
              </p>
            ) : null}
          </section>

          {/* 三系統 */}
          <section aria-label="證據：太歲與三系統" className="space-y-14">
            <article className="relative rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="歲" eyebrow="太歲・地形的一角" title={taiSuiPlain.title} />
              <p className="mt-4 text-[14px] tracking-wide text-[var(--text-muted)]">
                {result.name}屬{result.zodiac}（{result.birthYearGanZhi}）
                {result.taiSuiTypes.length > 1 ? `・同時帶${result.taiSuiTypes.slice(1).map((t) => t.replace(/（.*）/g, "")).join("、")}` : ""}
              </p>
              <div className="mx-auto mt-2 max-w-[300px]">
                <Year2027TaiSuiRing userZhi={result.userZhi} relation={result.taiSuiRelation} />
              </div>
              <p className="text-[15px] leading-[1.95] text-[var(--text-secondary)]">{taiSuiPlain.body}</p>
              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
                <div className="bg-[var(--bg-page)] px-4 py-3.5">
                  <p className="text-[12px] tracking-[0.2em] text-[var(--text-muted)]">2027 值年太歲</p>
                  <p className="font-serif-editorial mt-1 text-[16px] font-medium">丁未・{result.zhiNianGeneral}</p>
                </div>
                <div className="bg-[var(--bg-page)] px-4 py-3.5">
                  <p className="text-[12px] tracking-[0.2em] text-[var(--text-muted)]">你的本命太歲</p>
                  <p className="font-serif-editorial mt-1 text-[16px] font-medium">{result.birthYearGanZhi}・{result.benMingGeneral}</p>
                </div>
              </div>
              <details className="mt-4">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  判斷口徑
                </summary>
                <p className="pb-2 text-[13px] leading-relaxed text-[var(--text-muted)]">
                  道教六十甲子太歲，出生年支（立春換年）與流年未支比對值、沖、刑、害、破五類。安太歲的傳統精神是敬天修心、主動調整，不是花錢消災；這一頁不賣化解商品。
                </p>
              </details>
            </article>

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="壹" eyebrow="八字・流年" title={`流年${result.baziGanZhi}，與你的日主相遇`} />
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                山勢：{result.baziFavorability ? `今年對日主${result.dayMaster}是${result.baziFavorability}的年份` : `丁火未土，與日主${result.dayMaster}相遇`}
              </p>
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
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                今年的舞台在{result.ziweiPalace}，大限同時行{result.ziweiDecadal}
              </p>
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
              <details className="mt-2">
                <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                  術語與細節：四化與流年星
                </summary>
              {result.ziweiMutagens.length ? (
                <ul aria-label="流年四化" className="mt-2 flex flex-wrap gap-2.5">
                  {result.ziweiMutagens.map((mutagen) => (
                    <li key={mutagen} className="rounded-full border border-[var(--accent-gold-ornament)] px-4 py-2 text-[14px] font-medium">
                      {mutagen}
                    </li>
                  ))}
                </ul>
              ) : null}
              <ul className="mt-4 space-y-0">
                {result.ziweiFlowStars.map((star) => (
                  <li key={star.name} className="flex gap-4 border-t border-[var(--border-subtle)] py-3.5">
                    <span className="font-serif-editorial w-28 shrink-0 text-[15px] font-medium">
                      {star.name}入{star.palaceName}
                    </span>
                    <span className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">{star.meaning}</span>
                  </li>
                ))}
              </ul>
              </details>
            </article>

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] sm:p-7">
              <ChapterHead mark="參" eyebrow="占星・行運" title="木星與土星，今年走在哪裡" />
              <p className="font-serif-editorial mt-4 text-[17px] font-medium leading-relaxed">
                天象：{result.astroLines.join("；")}
              </p>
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
                <details className="mt-4">
                  <summary className="inline-flex min-h-[40px] cursor-pointer items-center text-[14px] font-medium text-[var(--accent-brand)]">
                    術語與細節：行運相位
                  </summary>
                <ul className="mt-2 space-y-0">
                  {result.astroAspects.map((line) => (
                    <li key={line} className="border-t border-[var(--border-subtle)] py-3 text-[15px] leading-[1.85] text-[var(--text-secondary)]">
                      {line}
                    </li>
                  ))}
                </ul>
                </details>
              ) : (
                <p className="mt-6 text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  年中木星、土星與本命行星沒有緊密相位，今年的推力多半來自日常選擇，慢慢走也算數。
                </p>
              )}
            </article>
          </section>

          {/* 十二月主河 */}
          {result.months.length ? (
            <section ref={riverRef} aria-label="十二流月節奏">
              <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">主河</p>
              <h3 className="font-serif-editorial mt-2 text-[26px] font-medium leading-snug">十二個月，一條河</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                沿河走一年：河寬隨節奏，旺運段水寬、宜守段水窄。依節氣流月干支排列，立春換年；朱砂旺運、青瓷平穩、金宜守。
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
            <button
              type="button"
              onClick={copyShareText}
              className="min-h-[54px] w-full rounded-full border border-[var(--border-subtle)] text-[16px] font-medium tracking-[0.1em] text-[var(--text-secondary)]"
            >
              {copied ? "分享文案已複製" : "複製分享文案（Threads／IG）"}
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
