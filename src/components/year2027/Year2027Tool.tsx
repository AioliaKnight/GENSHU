"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";

/**
 * 2027 丁未流年免費查詢：八字流年、紫微流年命宮四化、占星行運
 * 三系統並列標來源，引擎動態載入、資料不離開裝置。
 * 不給未驗證分數；錢的節奏無真引擎，不上畫面。
 */

interface MonthItem {
  solarApprox: string;
  ganZhi: string;
  favorability: string;
  tip: string;
}

interface Year2027Result {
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

function signOf(longitude: number): string {
  return SIGNS[Math.floor((((longitude % 360) + 360) % 360) / 30)];
}

export function Year2027Tool() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [gender, setGender] = useState<"female" | "male">("female");
  const [result, setResult] = useState<Year2027Result | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));

  async function runQuery() {
    if (!validDate || busy) return;
    setBusy(true);
    setError("");
    try {
      const [{ calculateBazi }, { calculateZiWei }, { calculateZiWeiMonthlyHoroscope }, natal] =
        await Promise.all([
          import("@/lib/engines/baziEngine"),
          import("@/lib/engines/ziweiEngine"),
          import("@/lib/engines/ziweiHoroscopeEngine"),
          import("@/lib/engines/natalChartEngine"),
        ]);
      const input = {
        date,
        time: time || "12:00",
        gender,
        unknownTime: !time,
        targetYear: 2027,
      };
      const bazi = calculateBazi(input);
      const ziwei = calculateZiWei(input);
      const horoscope = calculateZiWeiMonthlyHoroscope(ziwei, gender);
      const chart = natal.calculateNatalChart(input);

      const astroLines: string[] = [];
      const astroAspects: string[] = [];
      for (const [body, label] of [["Jupiter", "木星"], ["Saturn", "土星"]] as const) {
        const jan = natal.getGeocentricLongitude(body, new Date("2027-01-15T12:00:00+08:00"));
        const mid = natal.getGeocentricLongitude(body, new Date("2027-07-01T12:00:00+08:00"));
        const dec = natal.getGeocentricLongitude(body, new Date("2027-12-15T12:00:00+08:00"));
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
              astroAspects.push(
                `行運${label}與本命${planet.name}${aspect.name}（容許度 ${orb.toFixed(1)}°）`
              );
            }
          }
        }
      }

      const annual = bazi.annualTransit;
      setResult({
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
        ziweiFlowStars: horoscope.flowStars.map((s) => ({
          name: s.name,
          palaceName: s.palaceName,
          meaning: s.meaning,
        })),
        astroLines,
        astroAspects: astroAspects.slice(0, 6),
        unknownTime: !time,
      });
      requestAnimationFrame(() =>
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      );
    } catch {
      setError("查詢沒有完成，請確認出生日期後再試一次。");
    } finally {
      setBusy(false);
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
    ctx.fillStyle = "rgb(220,96,70)";
    ctx.beginPath();
    ctx.arc(880, 240, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgb(58,109,102)";
    ctx.font = "600 300px Georgia, serif";
    ctx.fillText("2027", 90, 430);
    ctx.fillStyle = "rgb(20,19,17)";
    ctx.font = "600 64px 'Noto Serif TC', serif";
    ctx.fillText("新的一年，先看清地形。", 96, 560);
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
    <div className="space-y-8">
      <section aria-label="免費查詢 2027 流年" className="space-y-5">
        <div className="space-y-4">
          <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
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
          <label className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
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
                      ? "bg-[var(--accent-brand)] text-[var(--bg-page)] font-semibold"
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
          disabled={!validDate || busy}
          className="min-h-[56px] w-full rounded-full bg-[var(--text-main)] text-[17px] font-semibold tracking-wide text-[var(--bg-page)] disabled:opacity-40"
        >
          {busy ? "正在排盤…" : "免費查詢 2027 流年"}
        </button>
        <p className="text-center text-[13px] text-[var(--text-muted)]">
          不用註冊・資料不離開這台裝置・不同流派標明來源
        </p>
        {error ? (
          <p role="alert" className="text-center text-[14px] text-[var(--accent-brand)]">{error}</p>
        ) : null}
      </section>

      {result ? (
        <div ref={resultRef} className="scroll-mt-24 space-y-8">
          <section aria-label="2027 年度總覽" className="space-y-3">
            <p className="text-[13px] tracking-[0.18em] text-[var(--accent-gold)]">2027 丁未年</p>
            <h2 className="font-serif-editorial text-[26px] font-semibold leading-snug">
              屬{result.zodiac}的你，今年的地形長這樣
            </h2>
            {result.baziSummary ? (
              <p className="text-[15px] leading-[1.9] text-[var(--text-secondary)]">{result.baziSummary}</p>
            ) : null}
            {result.unknownTime ? (
              <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
                出生時間未填，以正午估算；紫微命宮與占星上升相關判讀僅供參考，補上時間會更準。
              </p>
            ) : null}
          </section>

          <section aria-label="三系統並列" className="space-y-0">
            <article className="border-t border-[var(--border-subtle)] py-5 space-y-2">
              <h3 className="font-serif-editorial text-[18px] font-semibold">八字・流年{result.baziGanZhi}</h3>
              <p className="text-[14px] text-[var(--text-muted)]">
                日主{result.dayMaster}・{result.baziTenGods}
                {result.baziFavorability ? `・${result.baziFavorability}` : ""}
              </p>
              {result.baziOpportunities ? (
                <p className="text-[15px] leading-[1.9]"><span className="font-medium">適合推進：</span>{result.baziOpportunities}</p>
              ) : null}
              {result.baziRisks ? (
                <p className="text-[15px] leading-[1.9]"><span className="font-medium">慢行留意：</span>{result.baziRisks}</p>
              ) : null}
            </article>

            <article className="border-t border-[var(--border-subtle)] py-5 space-y-2">
              <h3 className="font-serif-editorial text-[18px] font-semibold">紫微・流年命宮行入{result.ziweiPalace}</h3>
              <p className="text-[14px] text-[var(--text-muted)]">
                大限行{result.ziweiDecadal}
                {result.ziweiMutagens.length ? `・流年四化：${result.ziweiMutagens.join("、")}` : ""}
              </p>
              <ul className="space-y-1.5">
                {result.ziweiFlowStars.map((star) => (
                  <li key={star.name} className="text-[15px] leading-[1.85]">
                    <span className="font-medium">{star.name}入{star.palaceName}</span>
                    <span className="text-[var(--text-secondary)]">——{star.meaning}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="border-y border-[var(--border-subtle)] py-5 space-y-2">
              <h3 className="font-serif-editorial text-[18px] font-semibold">占星・2027 行運</h3>
              {result.astroLines.map((line) => (
                <p key={line} className="text-[15px] leading-[1.9]">{line}</p>
              ))}
              {result.astroAspects.length ? (
                <ul className="space-y-1.5">
                  {result.astroAspects.map((line) => (
                    <li key={line} className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">{line}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-[15px] leading-[1.9] text-[var(--text-secondary)]">
                  年中木星、土星與本命行星沒有緊密相位，今年的推力多半來自日常選擇，慢慢走也算數。
                </p>
              )}
            </article>
          </section>

          {result.months.length ? (
            <section aria-label="十二流月節奏" className="space-y-3">
              <h3 className="font-serif-editorial text-[20px] font-semibold">十二個月，一條河</h3>
              <p className="text-[14px] text-[var(--text-muted)]">依節氣流月干支排列，立春換年。</p>
              <ol className="space-y-0">
                {result.months.map((month) => (
                  <li
                    key={`${month.solarApprox}-${month.ganZhi}`}
                    className="flex gap-4 border-t border-[var(--border-subtle)] py-3.5"
                  >
                    <div className="w-24 shrink-0">
                      <p className="text-[15px] font-semibold">{month.solarApprox}</p>
                      <p className="text-[13px] text-[var(--text-muted)]">{month.ganZhi}・{month.favorability}</p>
                    </div>
                    <p className="text-[15px] leading-[1.85] text-[var(--text-secondary)]">{month.tip}</p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section aria-label="分享與延伸" className="space-y-4">
            <button
              type="button"
              onClick={downloadShareCard}
              className="min-h-[52px] w-full rounded-full border border-[var(--accent-brand)] text-[16px] font-semibold text-[var(--accent-brand)]"
            >
              下載我的 2027 分享卡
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
