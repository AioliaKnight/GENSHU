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
 * 《夜間營業》情境流程：一晚一煩惱、只走一扇門、一份報告。
 * 判語必須在選完煩惱、門、五幕對話並登記生辰後才揭曉。
 * 生辰只在這台裝置上用既有真引擎計算（登記時才 lazy import 引擎），不送出、不儲存。
 * 收款尚未開放：付費牆誠實標示，不假裝解鎖、不呼叫未啟用的 checkout。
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
  cover: "封面",
  worry: "選煩惱",
  door: "選一扇門",
  dialogue: "對話",
  birth: "登記生辰",
  reveal: "判語揭曉",
  report: "今晚報告",
  dawn: "天亮收尾",
};

export function NightBusiness() {
  const [stage, setStage] = useState<Stage>("cover");
  const [worry, setWorry] = useState<NightWorry | null>(null);
  const [door, setDoor] = useState<NightDoor | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [act, setAct] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [unknownTime, setUnknownTime] = useState(false);
  const [gender, setGender] = useState<"male" | "female">("female");
  const [reading, setReading] = useState<NightReading | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [plan, setPlan] = useState<"report" | "reportLiving">("report");
  const panelRef = useRef<HTMLDivElement>(null);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage, act]);

  const worryMeta = NIGHT_WORRIES.find((w) => w.id === worry);
  const doorMeta = NIGHT_DOORS.find((d) => d.id === door);
  const heroImage =
    stage === "cover" || !worryMeta ? "/night/cover.svg" : worryMeta.image;

  function back() {
    setError("");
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
    const next = [...answers.slice(0, act), option];
    setAnswers(next);
    if (act < NIGHT_ACTS.length - 1) setAct(act + 1);
    else setStage("birth");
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
    "flex min-h-[52px] w-full items-center rounded-[16px] border border-[var(--gold-on-dark)]/35 px-4 py-3 text-left text-[15px] leading-relaxed text-[var(--seal-paper)] transition-colors hover:border-[var(--gold-on-dark)] hover:bg-[var(--gold-on-dark)]/10 focus-visible:outline-2 focus-visible:outline-[var(--gold-on-dark)]";
  const primaryClass =
    "inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--gold-on-dark)] px-7 text-[15px] font-medium text-[var(--bg-page)] transition-opacity hover:opacity-90 disabled:opacity-50";

  return (
    <div
      ref={panelRef}
      className="surface-obsidian-astrolabe scroll-mt-20 overflow-hidden rounded-[28px]"
    >
      {/* 主圖：首屏只載封面一張，選煩惱後才換對應情境圖 */}
      <div
        className={`relative w-full overflow-hidden transition-all duration-700 ${
          stage === "cover"
            ? "aspect-[4/5] max-h-[560px] sm:aspect-[16/10]"
            : "aspect-[16/9] max-h-[250px]"
        }`}
      >
        <Image
          key={heroImage}
          src={heroImage}
          alt="雨夜裡還亮著燈的店，主人看著你"
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          priority={stage === "cover"}
          className="object-cover object-[center_28%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4 text-[12.5px] tracking-[0.2em] text-[var(--seal-paper)]">
          <span>GENSHU</span>
          <span aria-label={`目前進度：${STAGE_LABEL[stage]}`}>
            {STAGE_LABEL[stage]}
            {stage === "dialogue" ? `・第${act + 1}幕` : ""}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 px-5 pb-5">
          <p className="text-[12.5px] tracking-[0.3em] text-[var(--gold-on-dark)]">
            玄樞・情境世界
          </p>
          <h2 className="mt-2 font-serif-editorial text-[34px] font-medium leading-tight text-[var(--seal-paper)]">
            夜間營業
          </h2>
          <p className="mt-2 max-w-md text-[14.5px] leading-[1.9] text-[var(--seal-paper)]/85">
            一晚一煩惱，只走一扇門。一份報告，天亮前給你。
          </p>
        </div>
      </div>

      <div key={`${stage}-${act}`} className="animate-tab-enter px-5 py-7 sm:px-7">
        {stage !== "cover" && (
          <button
            type="button"
            onClick={back}
            className="mb-5 inline-flex min-h-[40px] items-center gap-1 text-[14px] text-[var(--gold-on-dark)] hover:underline"
          >
            ← 返回上一步
          </button>
        )}

        {stage === "cover" && (
          <div>
            <p className="text-[15.5px] leading-[1.95] text-[var(--text-main)]">
              凌晨三點，雨還沒停。這條街只剩一家店亮著燈。主人不問你為什麼睡不著，只問：今晚，你想先放下哪一件？
            </p>
            <p className="mt-4 text-[13.5px] leading-[1.9] text-[var(--text-muted)]">
              免費判語完整交付，不用註冊。生辰只在這台裝置上計算，不送出、不儲存。情境圖為
              AI 生成，盤面由真引擎計算。
            </p>
            <button
              type="button"
              className={`${primaryClass} mt-6`}
              onClick={() => setStage("worry")}
            >
              推門進去
            </button>
          </div>
        )}

        {stage === "worry" && (
          <div>
            <h3 className="font-serif-editorial text-[22px] text-[var(--text-main)]">
              今晚，先放下哪一件？
            </h3>
            <div className="mt-5 space-y-3">
              {NIGHT_WORRIES.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  className={optionClass}
                  onClick={() => {
                    setWorry(w.id);
                    setStage("door");
                  }}
                >
                  <span>
                    <span className="font-medium">{w.label}</span>
                    <span className="mt-0.5 block text-[13.5px] text-[var(--seal-paper)]/70">
                      {w.line}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === "door" && worryMeta && (
          <div>
            <h3 className="font-serif-editorial text-[22px] text-[var(--text-main)]">
              {worryMeta.label}這件事，今晚只走一扇門。
            </h3>
            <p className="mt-2 text-[14px] leading-[1.9] text-[var(--text-muted)]">
              三扇門是三種看法，今晚選一扇就好。其他門留給下一個雨夜。
            </p>
            <div className="mt-5 space-y-3">
              {NIGHT_DOORS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={optionClass}
                  onClick={() => {
                    setDoor(d.id);
                    setAct(0);
                    setAnswers([]);
                    setStage("dialogue");
                  }}
                >
                  <span>
                    <span className="font-medium">
                      {d.name}
                      <span className="ml-2 text-[12.5px] tracking-[0.15em] text-[var(--gold-on-dark)]">
                        {d.system}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-[13.5px] text-[var(--seal-paper)]/70">
                      {d.line}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === "dialogue" && door && doorMeta && worry && (
          <div>
            <p className="text-[13px] tracking-[0.2em] text-[var(--gold-on-dark)]">
              {doorMeta.name}・{doorMeta.host}・第{act + 1}幕／共五幕
            </p>
            <p className="mt-3 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              {NIGHT_HOST_LINES[door][act]}
            </p>
            <h3 className="mt-4 font-serif-editorial text-[22px] leading-snug text-[var(--text-main)]">
              {NIGHT_ACTS[act].question}
            </h3>
            <div className="mt-5 space-y-3">
              {(NIGHT_ACTS[act].byWorry?.[worry] ?? NIGHT_ACTS[act].options ?? []).map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    className={optionClass}
                    onClick={() => chooseAnswer(option)}
                  >
                    {option}
                  </button>
                )
              )}
            </div>
          </div>
        )}

        {stage === "birth" && doorMeta && (
          <div>
            <h3 className="font-serif-editorial text-[22px] text-[var(--text-main)]">
              登記生辰，{doorMeta.host}才開盤。
            </h3>
            <p className="mt-2 text-[14px] leading-[1.9] text-[var(--text-muted)]">
              判語要用你的真盤面算，不用猜的。生辰只在這台裝置上計算，不送出、不儲存、不給第三方。
            </p>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="text-[13.5px] text-[var(--text-secondary)]">出生日期</span>
                <input
                  type="date"
                  value={date}
                  max={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => setDate(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-[12px] border border-[var(--gold-on-dark)]/35 bg-transparent px-4 text-base text-[var(--text-main)]"
                />
              </label>
              <label className="block">
                <span className="text-[13.5px] text-[var(--text-secondary)]">出生時間</span>
                <input
                  type="time"
                  value={time}
                  disabled={unknownTime}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1.5 min-h-[48px] w-full rounded-[12px] border border-[var(--gold-on-dark)]/35 bg-transparent px-4 text-base text-[var(--text-main)] disabled:opacity-40"
                />
              </label>
              <label className="flex min-h-[44px] items-center gap-3 text-[14.5px] text-[var(--text-main)]">
                <input
                  type="checkbox"
                  checked={unknownTime}
                  onChange={(e) => setUnknownTime(e.target.checked)}
                  className="h-5 w-5 accent-[var(--accent-brand)]"
                />
                不知道出生時間（以中午排盤，時柱與上升僅供參考）
              </label>
              <div>
                <span className="text-[13.5px] text-[var(--text-secondary)]">
                  性別（排大運順逆需要）
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-3">
                  {(
                    [
                      ["female", "女"],
                      ["male", "男"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={gender === value}
                      onClick={() => setGender(value)}
                      className={`min-h-[48px] rounded-[12px] border text-[15px] ${
                        gender === value
                          ? "border-[var(--gold-on-dark)] bg-[var(--gold-on-dark)]/15 text-[var(--seal-paper)]"
                          : "border-[var(--gold-on-dark)]/35 text-[var(--text-secondary)]"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            {error && (
              <p role="alert" className="mt-4 text-[14px] text-[var(--gold-on-dark)]">
                {error}
              </p>
            )}
            <button
              type="button"
              disabled={busy}
              className={`${primaryClass} mt-6`}
              onClick={submitBirth}
            >
              {busy ? "開盤中…" : "揭曉判語"}
            </button>
          </div>
        )}

        {stage === "reveal" && reading && (
          <div>
            <p className="text-[13px] tracking-[0.2em] text-[var(--gold-on-dark)]">
              {reading.doorName}・{reading.hostName}的判語
            </p>
            <h3 className="mt-3 font-serif-editorial text-[26px] leading-snug text-[var(--text-main)]">
              {reading.verdictTitle}
            </h3>
            <div className="mt-5 space-y-4">
              {reading.verdict.map((line, i) => (
                <p key={i} className="text-[15.5px] leading-[1.95] text-[var(--text-main)]">
                  {line}
                </p>
              ))}
            </div>
            <dl className="mt-7 space-y-2 border-t border-[var(--gold-on-dark)]/25 pt-5">
              {reading.evidence.map((row) => (
                <div key={row.label} className="flex flex-wrap gap-x-3 text-[13.5px] leading-relaxed">
                  <dt className="shrink-0 text-[var(--gold-on-dark)]">{row.label}</dt>
                  <dd className="text-[var(--text-secondary)]">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
              來源：{reading.sourceLabel}。今晚只用這一套系統，不跨系統重複計票；判語是自我探索參考，不是醫療、諮商、投資或法律建議。
            </p>
            <button
              type="button"
              className={`${primaryClass} mt-6`}
              onClick={() => setStage("report")}
            >
              看今晚的小票與報告
            </button>
          </div>
        )}

        {stage === "report" && reading && (
          <div>
            {/* 小票 */}
            <div className="rounded-[16px] bg-[var(--bg-card)] px-5 py-5 text-[var(--text-main)]">
              <p className="text-center font-serif-editorial text-[17px] tracking-[0.25em]">
                夜間營業・小票
              </p>
              <dl className="mt-4 space-y-2 border-t border-dashed border-[var(--text-muted)]/50 pt-4 text-[14px]">
                {reading.receiptLines.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-[var(--text-muted)]">{row.label}</dt>
                    <dd className="text-right font-medium">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 border-t border-dashed border-[var(--text-muted)]/50 pt-3 text-center text-[12.5px] text-[var(--text-muted)]">
                看完命盤，關掉頁面，好好生活。
              </p>
            </div>

            <h3 className="mt-8 font-serif-editorial text-[22px] text-[var(--text-main)]">
              今晚報告・六章
            </h3>
            <p className="mt-2 text-[14px] leading-[1.9] text-[var(--text-muted)]">
              第一章免費讀完；其餘五章是今晚報告的完整版。
            </p>
            <div className="mt-5 space-y-3">
              {reading.chapters.map((chapter, i) => (
                <article
                  key={chapter.no}
                  className="rounded-[16px] border border-[var(--gold-on-dark)]/30 px-4 py-4"
                >
                  <h4 className="text-[15.5px] font-medium text-[var(--text-main)]">
                    {chapter.no}・{chapter.title}
                    {i > 0 && (
                      <span className="ml-2 text-[12.5px] font-normal tracking-[0.15em] text-[var(--gold-on-dark)]">
                        完整版
                      </span>
                    )}
                  </h4>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                    {chapter.teaser}
                  </p>
                  {i === 0 &&
                    chapter.body.map((line, j) => (
                      <p
                        key={j}
                        className="mt-3 text-[15px] leading-[1.95] text-[var(--text-main)]"
                      >
                        {line}
                      </p>
                    ))}
                </article>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                className={primaryClass}
                onClick={() => setPaywallOpen(true)}
              >
                解鎖完整六章
              </button>
              <button
                type="button"
                className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--gold-on-dark)]/40 px-6 text-[15px] text-[var(--seal-paper)]"
                onClick={() => setStage("dawn")}
              >
                先這樣，天亮了
              </button>
            </div>
          </div>
        )}

        {stage === "dawn" && reading && (
          <div>
            <h3 className="font-serif-editorial text-[26px] leading-snug text-[var(--text-main)]">
              天亮了，雨停了。
            </h3>
            <p className="mt-4 text-[15.5px] leading-[1.95] text-[var(--text-main)]">
              {reading.hostName}把燈關了，說：今晚的判語你帶著走，其他兩扇門留給下一個雨夜。看完命盤，關掉頁面，好好生活。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                className={primaryClass}
                onClick={() => {
                  setStage("cover");
                  setWorry(null);
                  setDoor(null);
                  setAnswers([]);
                  setReading(null);
                }}
              >
                回到貨架
              </button>
              <Link
                href="/overview"
                className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--gold-on-dark)]/40 px-6 text-[15px] text-[var(--seal-paper)]"
              >
                免費排完整命盤
              </Link>
            </div>
            <p className="mt-6 text-[13px] leading-[1.9] text-[var(--text-muted)]">
              難受的時候先找真人：1925 安心專線・1995 生命線・1980 張老師。
            </p>
          </div>
        )}
      </div>

      {/* 付費牆：收款未開放，誠實標示，不假裝解鎖 */}
      {paywallOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="今晚報告方案"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
        >
          <div className="animate-tab-enter max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-[24px] bg-[var(--bg-card)] px-6 py-6 text-[var(--text-main)]">
            <button
              type="button"
              onClick={() => setPaywallOpen(false)}
              className="inline-flex min-h-[40px] items-center text-[14px] text-[var(--accent-brand)] hover:underline"
            >
              ← 返回報告
            </button>
            <h3 className="mt-2 font-serif-editorial text-[24px]">今晚報告・完整六章</h3>
            <div className="mt-5 space-y-3">
              <button
                type="button"
                aria-pressed={plan === "report"}
                onClick={() => setPlan("report")}
                className={`w-full rounded-[16px] border px-4 py-4 text-left ${
                  plan === "report"
                    ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                    : "border-[var(--text-muted)]/40"
                }`}
              >
                <span className="flex items-baseline justify-between">
                  <span className="text-[15.5px] font-medium">今晚報告</span>
                  <span className="font-serif-editorial text-[20px]">NT$399</span>
                </span>
                <span className="mt-1 block text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                  六章完整版，今晚這一件煩惱、這一扇門，一次讀完。
                </span>
              </button>
              <button
                type="button"
                aria-pressed={plan === "reportLiving"}
                onClick={() => setPlan("reportLiving")}
                className={`w-full rounded-[16px] border px-4 py-4 text-left ${
                  plan === "reportLiving"
                    ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                    : "border-[var(--text-muted)]/40"
                }`}
              >
                <span className="flex items-baseline justify-between">
                  <span className="text-[15.5px] font-medium">今晚報告＋活盤 30 天</span>
                  <span className="font-serif-editorial text-[20px]">NT$499</span>
                </span>
                <span className="mt-1 block text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                  六章完整版，再陪你三十天：每天十五秒打卡，看自己的節律。
                </span>
              </button>
            </div>
            <button
              type="button"
              disabled
              className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[var(--text-muted)]/30 px-6 text-[15px] font-medium text-[var(--text-main)]"
            >
              即將開放收款
            </button>
            <p className="mt-4 text-[13.5px] leading-[1.9] text-[var(--text-muted)]">
              收款通道還在審核，尚未開放付款。現在不會扣款，也不會假裝解鎖——免費判語與第一章你已經完整拿到了。開放後，這裡會接上正式結帳。
            </p>
            <Link
              href="/living-chart"
              className="mt-4 inline-flex min-h-[44px] items-center text-[14.5px] font-medium text-[var(--accent-brand)] hover:underline"
            >
              先免費體驗活盤 →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
