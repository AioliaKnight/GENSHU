"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

/**
 * 2027 丁未流年免費查詢・儀式版：
 * 寫下出生那一天 → 三系統逐一點亮 → 結果三章並列標來源 → 十二月主河。
 * 引擎動態載入、資料不離開裝置；不給未驗證分數，
 * 錢的節奏無真引擎，不上畫面。
 */

interface MonthItem {
  solarApprox: string;
  ganZhi: string;
  favorability: string;
  tip: string;
}

interface Year2027Result {
  name: string;
  zodiac: string;
  dayMaster: string;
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
const CASTING_LINES = ["八字・定丁未流年", "紫微・流年命宮行入何宮", "占星・木星土星行運何方"];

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
      const computed: Year2027Result = {
        name: name.trim(),
        zodiac: bazi.zodiac,
        dayMaster: `${bazi.dayMaster.gan}${bazi.dayMaster.element}`,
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
        timers.current.push(window.setTimeout(() => setCasting(1), 650));
        timers.current.push(window.setTimeout(() => setCasting(2), 1300));
        timers.current.push(window.setTimeout(reveal, 2050));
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
    ctx.fillText(`丁未年・屬${result.zodiac}・日主${result.dayMaster}`, 96, 680);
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

  return (
    <div className="space-y-14">
      {/* 第二章・寫下出生那一天 */}
      <section aria-label="免費查詢 2027 流年" className="pt-14">
        <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">第二章・起盤</p>
        <h2 className="font-serif-editorial mt-2 text-[28px] font-medium leading-snug">
          寫下你的名字與出生那一天
        </h2>
        <p className="mt-3 max-w-xl text-[15px] leading-[1.9] text-[var(--text-secondary)]">
          名字會刻在你的 2027 地圖與分享卡上，只留在這台裝置。時間不確定也可以，差別我們會老實標明。
        </p>

        <ol aria-label="儀式進度" className="mt-7 flex items-center gap-2 text-[12px] tracking-[0.18em]">
          {["入場", "起盤", "地形", "主河"].map((step, i) => {
            const active = result ? i <= 3 : busy ? i <= 1 : i === 0;
            return (
              <li key={step} className="flex flex-1 items-center gap-2">
                <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[12px] ${active ? "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--seal-paper)]" : "border-[var(--border-subtle)] text-[var(--text-muted)]"}`}>{i + 1}</span>
                <span className={active ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"}>{step}</span>
                {i < 3 ? <span aria-hidden="true" className="h-px flex-1 bg-[var(--accent-gold-ornament)] opacity-50" /> : null}
              </li>
            );
          })}
        </ol>
        <div className="relative mt-6 border [transform-style:preserve-3d] shadow-[0_24px_60px_-24px_var(--accent-brand)] border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-6 shadow-[inset_0_0_0_1px_var(--card-inner-sheen)] sm:px-8 sm:py-8">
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
            {busy ? "正在起盤…" : "免費查詢 2027 流年"}
          </button>
          <p className="mt-4 text-center text-[13px] text-[var(--text-muted)]">
            不用註冊・資料不離開這台裝置・不同流派標明來源
          </p>
          {error ? (
            <p role="alert" className="mt-3 text-center text-[14px] text-[var(--accent-brand)]">{error}</p>
          ) : null}
        </div>

        {/* 起盤儀式：三系統逐一點亮 */}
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
          {/* 第三章・{result.name}的地形 */}
          <section aria-label="2027 年度總覽" className="relative text-center">
            <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">第三章・{result.name}的地形</p>
            <p aria-hidden="true" className="font-serif-editorial mt-6 text-[64px] font-semibold leading-none text-[var(--accent-brand)] sm:text-[84px]">
              屬{result.zodiac}
            </p>
            <h2 className="font-serif-editorial mt-4 text-[24px] font-medium leading-snug">
              {result.name}，丁未年你的地形長這樣
            </h2>
            {result.baziSummary ? (
              <p className="mx-auto mt-5 max-w-xl text-left text-[15px] leading-[1.95] text-[var(--text-secondary)]">
                {result.baziSummary}
              </p>
            ) : null}
            {result.unknownTime ? (
              <p className="mx-auto mt-4 max-w-xl text-left text-[13px] leading-relaxed text-[var(--text-muted)]">
                出生時間未填，以正午估算；紫微命宮與占星上升相關判讀僅供參考，補上時間會更準。
              </p>
            ) : null}
            <span aria-hidden="true" className="mx-auto mt-9 block h-px w-24 bg-[var(--accent-gold-ornament)]" />
          </section>

          <section aria-label="三系統並列" className="space-y-14">
            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] transition-transform duration-500 [transform:perspective(900px)_rotateX(1.5deg)] hover:[transform:perspective(900px)_rotateX(0deg)_translateY(-4px)] sm:p-7">
              <ChapterHead mark="壹" eyebrow="八字・流年" title={`流年${result.baziGanZhi}，與你的日主相遇`} />
              <p className="mt-5 text-[14px] tracking-wide text-[var(--text-muted)]">
                日主{result.dayMaster}・{result.baziTenGods}
                {result.baziFavorability ? `・${result.baziFavorability}` : ""}
              </p>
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

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] transition-transform duration-500 [transform:perspective(900px)_rotateX(1.5deg)] hover:[transform:perspective(900px)_rotateX(0deg)_translateY(-4px)] sm:p-7">
              <ChapterHead mark="貳" eyebrow="紫微・流年" title={`流年命宮行入${result.ziweiPalace}`} />
              <p className="mt-5 text-[14px] tracking-wide text-[var(--text-muted)]">
                大限行{result.ziweiDecadal}
                {result.ziweiMutagens.length ? `・流年四化：${result.ziweiMutagens.join("、")}` : ""}
              </p>
              {result.ziweiMutagens.length ? (
                <ul aria-label="流年四化" className="mt-5 flex flex-wrap gap-2.5">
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

            <article className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-[0_20px_50px_-28px_var(--accent-brand)] transition-transform duration-500 [transform:perspective(900px)_rotateX(1.5deg)] hover:[transform:perspective(900px)_rotateX(0deg)_translateY(-4px)] sm:p-7">
              <ChapterHead mark="參" eyebrow="占星・行運" title="木星與土星，今年走在哪裡" />
              <div className="mt-7 [transform:perspective(800px)_rotateX(12deg)]">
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

          {/* 第四章・十二月主河 */}
          {result.months.length ? (
            <section aria-label="十二流月節奏">
              <p className="text-[12px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">第四章・主河</p>
              <h3 className="font-serif-editorial mt-2 text-[26px] font-medium leading-snug">十二個月，一條河</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-muted)]">
                依節氣流月干支排列，立春換年。朱砂是旺運、青瓷是平穩、金是宜守——顏色說完，話就不用重說。
              </p>
              <ol className="relative mt-9 space-y-0 pl-10 sm:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 left-[9px] top-2 w-[2px] sm:left-[13px]"
                  style={{
                    background:
                      "linear-gradient(to bottom, var(--accent-brand), var(--accent-gold-ornament), var(--accent-cinnabar), var(--accent-brand))",
                    opacity: 0.55,
                  }}
                />
                {result.months.map((month, i) => (
                  <li key={`${month.solarApprox}-${month.ganZhi}`} className="relative pb-7 last:pb-1 [transform:perspective(700px)_rotateX(2deg)]">
                    <span
                      aria-hidden="true"
                      className="absolute -left-10 top-1.5 block rounded-full sm:-left-14"
                      style={{
                        width: month.favorability === "旺運" ? 20 : 14,
                        height: month.favorability === "旺運" ? 20 : 14,
                        marginLeft: month.favorability === "旺運" ? 0 : 3,
                        background: favorColor(month.favorability),
                        boxShadow: "0 0 0 4px var(--bg-page)",
                      }}
                    />
                    <div className={i % 2 === 1 ? "sm:pl-10" : ""}>
                      <p className="flex flex-wrap items-baseline gap-x-3">
                        <span className="font-serif-editorial text-[18px] font-medium">{month.solarApprox}</span>
                        <span className="text-[13px] tracking-wide text-[var(--text-muted)]">
                          {month.ganZhi}・{month.favorability}
                        </span>
                      </p>
                      <p className="mt-1.5 max-w-xl text-[15px] leading-[1.9] text-[var(--text-secondary)]">{month.tip}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section aria-label="分享與延伸" className="space-y-5">
            <button
              type="button"
              onClick={downloadShareCard}
              className="min-h-[54px] w-full rounded-full border border-[var(--accent-brand)] text-[16px] font-semibold tracking-[0.1em] text-[var(--accent-brand)]"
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
              三套系統各自怎麼說，都攤開在上面，不強行統一成一個答案。單次深度報告規劃中，免費查詢先看再說。
            </p>
          </section>
        </div>
      ) : null}
    </div>
  );
}
