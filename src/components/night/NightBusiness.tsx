"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  NIGHT_ACTS,
  NIGHT_DOORS,
  NIGHT_HOST_LINES,
  NIGHT_WORRIES,
  buildBaziReading,
  buildNatalReading,
  buildZiweiReading,
  type NightDoor,
  type NightReading,
  type NightWorry,
} from "@/lib/night/nightReport";
import type { BirthInput } from "@/lib/types";

/**
 * 《夜間營業》— 以 Space 定版為內容真相來源對齊：
 * 全屏雨夜主圖、序章選煩惱、選門、五幕打字對話、登記生辰後才給判語、
 * 小票蓋章、付款可返回、啟封儀式、六章報告、天亮收尾。
 * 判語接真引擎（八字／紫微／占星，演算法零改動）；收款未開放不假解鎖。
 */

type Stage =
  | "cover"
  | "worry"
  | "door"
  | "dialogue"
  | "birth"
  | "reveal"
  | "report"
  | "dawn";

const STAGE_LABEL: Record<Stage, string> = {
  cover: "23:47・雨夜巷口",
  worry: "序章・今晚放不下的事",
  door: "序章・三扇門後",
  dialogue: "對話",
  birth: "登記簿",
  reveal: "判語揭曉",
  report: "今晚報告",
  dawn: "05:58・雨停了",
};

const DOOR_STAMP: Record<NightDoor, string> = {
  canteen: "湯",
  train: "票",
  greenhouse: "星",
};

export function NightBusiness() {
  const [stage, setStage] = useState<Stage>("cover");
  const [worry, setWorry] = useState<NightWorry | null>(null);
  const [door, setDoor] = useState<NightDoor | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [act, setAct] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [unknownTime, setUnknownTime] = useState(false);
  const [gender, setGender] = useState<"male" | "female">("female");
  const [reading, setReading] = useState<NightReading | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [plan, setPlan] = useState<"report" | "reportLiving">("report");
  const [sealPressed, setSealPressed] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  const worryMeta = NIGHT_WORRIES.find((w) => w.id === worry);
  const doorMeta = NIGHT_DOORS.find((d) => d.id === door);
  const hostLine = door ? NIGHT_HOST_LINES[door][act] : "";

  const heroImage =
    stage === "cover"
      ? "/night/cover.svg"
      : stage === "worry"
        ? "/night/city.svg"
        : stage === "door" || stage === "report"
          ? "/night/hall.svg"
          : stage === "birth"
            ? "/night/threshold.svg"
            : stage === "dawn"
              ? "/night/dawn.svg"
              : (doorMeta?.image ?? "/night/cover.svg");

  useEffect(() => {
    topRef.current?.scrollIntoView({ block: "start" });
  }, [stage]);

  useEffect(() => {
    setTyped(0);
    if (stage !== "dialogue") return;
    const timer = window.setInterval(() => {
      setTyped((n) => {
        if (n >= hostLine.length) {
          window.clearInterval(timer);
          return n;
        }
        return n + 1;
      });
    }, 42);
    return () => window.clearInterval(timer);
  }, [stage, act, hostLine]);

  function back() {
    setError("");
    setSelected(null);
    if (stage === "worry") setStage("cover");
    else if (stage === "door") setStage("worry");
    else if (stage === "dialogue") {
      if (act > 0) {
        setAct(act - 1);
        setAnswers(answers.slice(0, act - 1));
      } else setStage("door");
    } else if (stage === "birth") {
      setAct(NIGHT_ACTS.length - 1);
      setAnswers(answers.slice(0, NIGHT_ACTS.length - 1));
      setStage("dialogue");
    } else if (stage === "reveal") setStage("birth");
    else if (stage === "report") setStage("reveal");
    else if (stage === "dawn") setStage("report");
  }

  function chooseAnswer(option: string) {
    if (selected) return;
    setSelected(option);
    window.setTimeout(() => {
      const next = [...answers.slice(0, act), option];
      setAnswers(next);
      setSelected(null);
      if (act < NIGHT_ACTS.length - 1) setAct(act + 1);
      else setStage("birth");
    }, 680);
  }

  async function submitBirth() {
    if (!worry || !door) return;
    if (!date) {
      setError("先填出生日期，判語才算得出來。");
      return;
    }
    const year = Number(date.slice(0, 4));
    if (!Number.isFinite(year) || year < 1900 || year > new Date().getFullYear()) {
      setError("出生日期看起來不對，再確認一次。");
      return;
    }
    if (!unknownTime && !time) {
      setError("填出生時間，或勾選「不知道出生時間」。");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const input: BirthInput = {
        date,
        time: unknownTime ? "12:00" : time,
        gender,
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
        unknownTime,
      };
      const choice = { worry, door, answers };
      let result: NightReading;
      if (door === "canteen") {
        const { calculateBazi } = await import("@/lib/engines/baziEngine");
        result = buildBaziReading(choice, calculateBazi(input));
      } else if (door === "train") {
        const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
        result = buildZiweiReading(choice, calculateZiWei(input));
      } else {
        const { calculateNatalChart } = await import(
          "@/lib/engines/natalChartEngine"
        );
        result = buildNatalReading(choice, calculateNatalChart(input));
      }
      setReading(result);
      setStage("reveal");
    } catch {
      setError("排盤時出了點狀況，確認日期時間後再試一次。");
    } finally {
      setBusy(false);
    }
  }

  const optionClass =
    "relative flex min-h-[54px] w-full items-center rounded-[16px] border border-[var(--gold-on-dark)]/40 bg-black/35 px-4 py-3 text-left text-[15px] leading-relaxed text-[var(--seal-paper)] backdrop-blur transition-all duration-300 hover:border-[var(--gold-on-dark)] hover:bg-[var(--gold-on-dark)]/15 focus-visible:outline-2 focus-visible:outline-[var(--gold-on-dark)]";
  const primaryClass =
    "inline-flex min-h-[52px] items-center justify-center rounded-full bg-[var(--gold-on-dark)] px-8 text-[15.5px] font-medium text-neutral-900 transition-opacity hover:opacity-90 disabled:opacity-50";

  return (
    <div ref={topRef} className="relative isolate overflow-hidden bg-black text-[var(--seal-paper)]">
      <style>{`
        @keyframes nightZoom { from { transform: scale(1.02); } to { transform: scale(1.12); } }
        @keyframes nightRain { from { background-position: 0 -120px; } to { background-position: -60px 120px; } }
        @keyframes nightRise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        @keyframes nightStamp { 0% { transform: scale(2.2) rotate(-14deg); opacity: 0; } 60% { transform: scale(.92) rotate(-8deg); opacity: 1; } 100% { transform: scale(1) rotate(-8deg); opacity: 1; } }
        .night-hero { animation: nightZoom 18s cubic-bezier(.22,.61,.36,1) forwards; }
        .night-rain { background-image: repeating-linear-gradient(105deg, transparent 0 46px, rgba(247,242,232,.13) 46px 47px, transparent 47px 92px); background-size: 120px 240px; animation: nightRain 1.15s linear infinite; }
        .night-rise { animation: nightRise .7s cubic-bezier(.22,.61,.36,1) both; }
        .night-stamp { animation: nightStamp .38s cubic-bezier(.22,.61,.36,1) both; }
        @media (prefers-reduced-motion: reduce) { .night-hero,.night-rain,.night-rise,.night-stamp { animation: none; } }
      `}</style>

      <div className="absolute inset-0 -z-10">
        <Image
          key={heroImage}
          src={heroImage}
          alt="雨夜裡還亮著燈的店"
          fill
          sizes="100vw"
          priority={stage === "cover"}
          className="night-hero object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/28 to-black/35" />
        {stage !== "dawn" && <div aria-hidden="true" className="night-rain absolute inset-0 opacity-60" />}
      </div>

      <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pb-8 pt-5 sm:px-6">
        <header className="flex items-center justify-between text-[12.5px] tracking-[0.22em] text-[var(--seal-paper)]/90">
          <span className="whitespace-nowrap">
            GENSHU <span className="ml-1 tracking-[0.35em] text-[var(--gold-on-dark)]">玄樞</span>
          </span>
          <span>{STAGE_LABEL[stage]}{stage === "dialogue" ? `・第${act + 1}幕／五幕` : ""}</span>
        </header>

        <div key={`${stage}-${act}`} className="night-rise mt-auto pt-40">
          {stage !== "cover" && (
            <button type="button" onClick={back} className="mb-4 inline-flex min-h-[44px] items-center text-[14px] text-[var(--gold-on-dark)] hover:underline">
              ← 返回上一步
            </button>
          )}

          {stage === "cover" && (
            <div className="pb-4">
              <p className="text-[13px] tracking-[0.35em] text-[var(--gold-on-dark)]">只在雨夜開門</p>
              <h1 className="mt-3 font-serif-editorial text-[46px] font-medium leading-[1.15]">夜間營業</h1>
              <p className="mt-4 max-w-md text-[16px] leading-[1.95] text-[var(--seal-paper)]/92">
                雨停之前，先坐一會兒。凌晨三點，這條街只剩一家店亮著燈——主人不問你為什麼睡不著，只問今晚想先放下哪一件。
              </p>
              <p className="mt-4 text-[13.5px] leading-[1.9] text-[var(--seal-paper)]/75">
                一晚一件事・判語免費・一煩惱一報告・其他門留給下一個雨夜。生辰只在這台裝置上計算，不送出、不儲存；情境圖為 AI 生成，盤面由真引擎計算。
              </p>
              <button type="button" className={`${primaryClass} mt-7`} onClick={() => setStage("worry")}>
                走進這一夜
              </button>
            </div>
          )}

          {stage === "worry" && (
            <div className="rounded-[24px] bg-black/45 p-5 backdrop-blur-md">
              <p className="text-[13px] tracking-[0.25em] text-[var(--gold-on-dark)]">23:47・雨還沒停</p>
              <h2 className="mt-2 font-serif-editorial text-[26px] leading-snug">今晚，先放下哪一件？</h2>
              <div className="mt-5 space-y-3">
                {NIGHT_WORRIES.map((w) => (
                  <button key={w.id} type="button" className={optionClass} onClick={() => { setWorry(w.id); setStage("door"); }}>
                    <span>
                      <span className="font-medium">{w.label}</span>
                      <span className="mt-0.5 block text-[13.5px] text-[var(--seal-paper)]/70">{w.line}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {stage === "door" && worryMeta && (
            <div className="rounded-[24px] bg-black/45 p-5 backdrop-blur-md">
              <p className="text-[13px] tracking-[0.25em] text-[var(--gold-on-dark)]">門後傳來三種聲音</p>
              <h2 className="mt-2 font-serif-editorial text-[26px] leading-snug">{worryMeta.label}這件事，今晚只走一扇門。</h2>
              <p className="mt-2 text-[14px] leading-[1.9] text-[var(--seal-paper)]/75">判語先不說——等你坐下、聊完、登記生辰，才算得準。其他門留給下一個雨夜。</p>
              <div className="mt-5 space-y-3">
                {NIGHT_DOORS.map((d) => (
                  <button key={d.id} type="button" className={optionClass} onClick={() => { setDoor(d.id); setAct(0); setAnswers([]); setStage("dialogue"); }}>
                    <span>
                      <span className="font-medium">{d.name}<span className="ml-2 text-[12.5px] tracking-[0.15em] text-[var(--gold-on-dark)]">{d.host}・{d.system}</span></span>
                      <span className="mt-0.5 block text-[13.5px] text-[var(--seal-paper)]/70">{d.sound}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {stage === "dialogue" && door && doorMeta && worry && (
            <div className="rounded-[24px] bg-black/45 p-5 backdrop-blur-md">
              <p className="text-[13px] tracking-[0.2em] text-[var(--gold-on-dark)]">{doorMeta.name}・{doorMeta.host}</p>
              <button type="button" className="mt-3 block min-h-[44px] text-left text-[16px] leading-[1.95]" onClick={() => setTyped(hostLine.length)} aria-label="顯示完整對話">
                「{hostLine.slice(0, typed)}{typed < hostLine.length ? "▍" : ""}」
              </button>
              <h2 className="mt-3 font-serif-editorial text-[24px] leading-snug">{NIGHT_ACTS[act].question}</h2>
              <div className="mt-5 space-y-3">
                {(NIGHT_ACTS[act].byWorry?.[worry] ?? NIGHT_ACTS[act].options ?? []).map((option) => (
                  <button
                    key={option}
                    type="button"
                    disabled={!!selected}
                    className={`${optionClass} ${selected === option ? "border-[var(--gold-on-dark)] bg-[var(--gold-on-dark)]/25" : selected ? "opacity-40" : ""}`}
                    onClick={() => chooseAnswer(option)}
                  >
                    <span className="pr-10">{option}</span>
                    {selected === option && (
                      <span aria-hidden="true" className="night-stamp absolute right-3 flex h-9 w-9 items-center justify-center rounded-[4px] bg-[var(--seal-cinnabar)] font-serif-editorial text-[15px] text-[var(--seal-paper)]">選</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {stage === "birth" && doorMeta && (
            <div className="rounded-[24px] bg-black/50 p-5 backdrop-blur-md">
              <p className="text-[13px] tracking-[0.25em] text-[var(--gold-on-dark)]">登記簿</p>
              <h2 className="mt-2 font-serif-editorial text-[26px] leading-snug">登記生辰，{doorMeta.host}才開盤。</h2>
              <p className="mt-2 text-[14px] leading-[1.9] text-[var(--seal-paper)]/75">判語要用你的真盤面算，不用猜的。生辰只在這台裝置上計算，不送出、不儲存、不給第三方。</p>
              <div className="mt-6 space-y-4">
                <label className="block">
                  <span className="text-[13.5px] text-[var(--seal-paper)]/80">出生日期</span>
                  <input type="date" value={date} max={new Date().toISOString().slice(0, 10)} onChange={(e) => setDate(e.target.value)} className="mt-1.5 min-h-[52px] w-full rounded-[12px] border border-[var(--gold-on-dark)]/40 bg-black/40 px-4 text-base text-[var(--seal-paper)]" />
                </label>
                <label className="block">
                  <span className="text-[13.5px] text-[var(--seal-paper)]/80">出生時間</span>
                  <input type="time" value={time} disabled={unknownTime} onChange={(e) => setTime(e.target.value)} className="mt-1.5 min-h-[52px] w-full rounded-[12px] border border-[var(--gold-on-dark)]/40 bg-black/40 px-4 text-base text-[var(--seal-paper)] disabled:opacity-40" />
                </label>
                <label className="flex min-h-[44px] items-center gap-3 text-[14.5px]">
                  <input type="checkbox" checked={unknownTime} onChange={(e) => setUnknownTime(e.target.checked)} className="h-5 w-5 accent-[var(--accent-brand)]" />
                  不知道出生時間（以中午排盤，時柱與上升僅供參考）
                </label>
                <div>
                  <span className="text-[13.5px] text-[var(--seal-paper)]/80">性別（排大運順逆需要）</span>
                  <div className="mt-1.5 grid grid-cols-2 gap-3">
                    {([["female", "女"], ["male", "男"]] as const).map(([value, label]) => (
                      <button key={value} type="button" aria-pressed={gender === value} onClick={() => setGender(value)} className={`min-h-[52px] rounded-[12px] border text-[15px] ${gender === value ? "border-[var(--gold-on-dark)] bg-[var(--gold-on-dark)]/20" : "border-[var(--gold-on-dark)]/40 text-[var(--seal-paper)]/75"}`}>{label}</button>
                    ))}
                  </div>
                </div>
              </div>
              {error && <p role="alert" className="mt-4 text-[14px] text-[var(--gold-on-dark)]">{error}</p>}
              <button type="button" disabled={busy} className={`${primaryClass} mt-6 w-full`} onClick={submitBirth}>
                {busy ? "開盤中…" : "揭曉判語"}
              </button>
            </div>
          )}

          {stage === "reveal" && reading && (
            <div className="rounded-[24px] bg-black/50 p-5 backdrop-blur-md">
              <p className="text-[13px] tracking-[0.2em] text-[var(--gold-on-dark)]">{reading.doorName}・{reading.hostName}親筆</p>
              <h2 className="mt-3 font-serif-editorial text-[28px] leading-snug">{reading.verdictTitle}</h2>
              <div className="mt-5 space-y-4">
                {reading.verdict.map((line, i) => <p key={i} className="text-[15.5px] leading-[1.95]">{line}</p>)}
              </div>
              <dl className="mt-7 space-y-2 border-t border-[var(--gold-on-dark)]/25 pt-5">
                {reading.evidence.map((row) => (
                  <div key={row.label} className="flex flex-wrap gap-x-3 text-[13.5px] leading-relaxed">
                    <dt className="shrink-0 text-[var(--gold-on-dark)]">{row.label}</dt>
                    <dd className="text-[var(--seal-paper)]/80">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[12.5px] leading-relaxed text-[var(--seal-paper)]/60">
                來源：{reading.sourceLabel}。今晚只用這一套系統，不跨系統重複計票；判語是自我探索參考，不是醫療、諮商、投資或法律建議。
              </p>
              <button type="button" className={`${primaryClass} mt-6`} onClick={() => setStage("report")}>看今晚的小票與報告</button>
            </div>
          )}

          {stage === "report" && reading && door && (
            <div className="rounded-[24px] bg-black/50 p-5 backdrop-blur-md">
              <div className="relative rounded-[16px] bg-[var(--seal-paper)] px-5 py-5 text-neutral-900">
                <span aria-hidden="true" className="night-stamp absolute right-4 top-4 flex h-11 w-11 rotate-[-8deg] items-center justify-center rounded-[4px] bg-[var(--seal-cinnabar)] font-serif-editorial text-[18px] text-[var(--seal-paper)]">{DOOR_STAMP[door]}</span>
                <p className="text-center font-serif-editorial text-[17px] tracking-[0.25em]">夜間營業・小票</p>
                <dl className="mt-4 space-y-2 border-t border-dashed border-neutral-900/30 pt-4 text-[14px]">
                  {reading.receiptLines.map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4">
                      <dt className="text-neutral-900/60">{row.label}</dt>
                      <dd className="text-right font-medium">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 border-t border-dashed border-neutral-900/30 pt-3 text-center text-[12.5px] text-neutral-900/60">看完命盤，關掉頁面，好好生活。</p>
              </div>

              <h2 className="mt-8 font-serif-editorial text-[24px]">今晚報告・六章</h2>
              <p className="mt-2 text-[14px] leading-[1.9] text-[var(--seal-paper)]/75">第一章免費讀完；其餘五章封緘在今晚報告裡，啟封後一次讀完。</p>
              <div className="mt-5 space-y-3">
                {reading.chapters.map((chapter, i) => (
                  <article key={chapter.no} className="rounded-[16px] border border-[var(--gold-on-dark)]/30 bg-black/30 px-4 py-4">
                    <h3 className="text-[15.5px] font-medium">
                      {chapter.no}・{chapter.title}
                      {i > 0 && <span className="ml-2 text-[12.5px] font-normal tracking-[0.15em] text-[var(--gold-on-dark)]">封緘</span>}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--seal-paper)]/65">{chapter.teaser}</p>
                    {i === 0 && chapter.body.map((line, j) => <p key={j} className="mt-3 text-[15px] leading-[1.95]">{line}</p>)}
                  </article>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" className={primaryClass} onClick={() => { setSealPressed(false); setPaywallOpen(true); }}>啟封完整六章</button>
                <button type="button" className="inline-flex min-h-[52px] items-center rounded-full border border-[var(--gold-on-dark)]/50 px-6 text-[15px]" onClick={() => setStage("dawn")}>先這樣，天亮了</button>
              </div>
            </div>
          )}

          {stage === "dawn" && reading && (
            <div className="rounded-[24px] bg-black/45 p-5 backdrop-blur-md">
              <h2 className="font-serif-editorial text-[28px] leading-snug">天亮了，雨停了。</h2>
              <p className="mt-4 text-[15.5px] leading-[1.95]">
                {reading.hostName}把燈關了，說：今晚的判語你帶著走，其他兩扇門留給下一個雨夜。看完命盤，關掉頁面，好好生活。
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" className={primaryClass} onClick={() => { setStage("cover"); setWorry(null); setDoor(null); setAnswers([]); setReading(null); }}>再走進這一夜</button>
                <Link href="/overview" className="inline-flex min-h-[52px] items-center rounded-full border border-[var(--gold-on-dark)]/50 px-6 text-[15px]">免費排完整命盤</Link>
              </div>
              <p className="mt-6 text-[13px] leading-[1.9] text-[var(--seal-paper)]/65">難受的時候先找真人：1925 安心專線・1995 生命線・1980 張老師。</p>
            </div>
          )}
        </div>
      </div>

      {paywallOpen && reading && (
        <div role="dialog" aria-modal="true" aria-label="今晚報告啟封" className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center sm:p-4">
          <div className="night-rise max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-black px-6 pb-8 pt-5 text-[var(--seal-paper)] sm:rounded-[28px]">
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => setPaywallOpen(false)} className="inline-flex min-h-[44px] items-center text-[14px] text-[var(--gold-on-dark)] hover:underline">← 返回報告</button>
              <button type="button" aria-label="關閉" onClick={() => setPaywallOpen(false)} className="flex h-11 w-11 items-center justify-center text-[20px] text-[var(--seal-paper)]/70">×</button>
            </div>
            <p className="mt-2 text-[12.5px] tracking-[0.3em] text-[var(--gold-on-dark)]">GENSHU 玄樞・啟封儀式</p>
            <h2 className="mt-2 font-serif-editorial text-[26px]">今晚報告・完整六章</h2>
            <p className="mt-2 text-[14px] leading-[1.9] text-[var(--seal-paper)]/75">「{reading.verdictTitle}」——後面五章，把這句話說完。</p>
            <div className="mt-5 space-y-3">
              <button type="button" aria-pressed={plan === "report"} onClick={() => setPlan("report")} className={`w-full rounded-[16px] border px-4 py-4 text-left ${plan === "report" ? "border-[var(--gold-on-dark)] bg-[var(--gold-on-dark)]/15" : "border-[var(--seal-paper)]/25"}`}>
                <span className="flex items-baseline justify-between"><span className="text-[15.5px] font-medium">今晚報告</span><span className="font-serif-editorial text-[22px]">NT$399</span></span>
                <span className="mt-1 block text-[13.5px] leading-relaxed text-[var(--seal-paper)]/65">六章完整版，今晚這一件煩惱、這一扇門，一次讀完，永久回看。</span>
              </button>
              <button type="button" aria-pressed={plan === "reportLiving"} onClick={() => setPlan("reportLiving")} className={`w-full rounded-[16px] border px-4 py-4 text-left ${plan === "reportLiving" ? "border-[var(--gold-on-dark)] bg-[var(--gold-on-dark)]/15" : "border-[var(--seal-paper)]/25"}`}>
                <span className="flex items-baseline justify-between"><span className="text-[15.5px] font-medium">今晚報告＋活盤 30 天</span><span className="font-serif-editorial text-[22px]">NT$499</span></span>
                <span className="mt-1 block text-[13.5px] leading-relaxed text-[var(--seal-paper)]/65">六章完整版，再陪你三十天：每天十五秒，看自己的節律。不自動續訂。</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSealPressed(true)}
              className="mx-auto mt-7 flex h-24 w-24 rotate-[-6deg] items-center justify-center rounded-[10px] bg-[var(--seal-cinnabar)] font-serif-editorial text-[17px] leading-[1.4] tracking-[0.2em] text-[var(--seal-paper)] shadow-lg transition-transform active:scale-95"
            >
              玄樞<br />之印
            </button>
            <p className="mt-3 text-center text-[13px] text-[var(--seal-paper)]/65">{sealPressed ? "印章落下了——但收款通道還在審核，今晚先不收你的錢。" : "親手按印，啟封今晚報告"}</p>

            <button type="button" disabled className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center rounded-full bg-[var(--seal-paper)]/20 px-6 text-[15px] font-medium">
              即將開放收款・{plan === "report" ? "NT$399" : "NT$499"}
            </button>
            <p className="mt-4 text-[13.5px] leading-[1.9] text-[var(--seal-paper)]/65">
              收款通道還在審核，尚未開放付款。現在不會扣款，也不會假裝解鎖——免費判語與第一章你已經完整拿到了。開放後，這裡接上正式結帳，按印即啟封。
            </p>
            <Link href="/living-chart" className="mt-3 inline-flex min-h-[44px] items-center text-[14.5px] font-medium text-[var(--gold-on-dark)] hover:underline">先免費體驗活盤 →</Link>
          </div>
        </div>
      )}
    </div>
  );
}
