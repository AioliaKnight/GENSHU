"use client";

import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { DailyTarotCard } from "@/components/panels/tarot/DailyTarotCard";
import { QuickYesNoOracleCard } from "../components/QuickYesNoOracleCard";
import { getTarotArtworkPath } from "../core";
import {
  getCurrentLunarPhase,
  getSanctuaryTimeContext,
} from "../core/lunarRitual";
import { TAROT_SOUNDSCAPE_CATALOG } from "../platform/soundscapeEngine";
import { useTarotApp } from "../app/TarotProvider";
import type { TarotSpreadId } from "@/lib/types";
import {
  ArrowRight,
  Compass,
  Heart,
  NotebookPen,
  Scale,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
} from "lucide-react";

const INTENT_SPREADS: Array<{
  id: TarotSpreadId;
  label: string;
  badge: string;
  placeholder: string;
  defaultQuestion: string;
  icon: "sparkles" | "compass" | "scale" | "heart";
}> = [
  {
    id: "single",
    label: "單牌快占",
    badge: "1 牌",
    placeholder: "例如：面對眼前的這件事，我現在最該採取什麼態度？",
    defaultQuestion: "此刻我最需要覺察的內在狀態與具體行動提醒是什麼？",
    icon: "sparkles",
  },
  {
    id: "three_time",
    label: "時間流推演",
    badge: "3 牌",
    placeholder: "例如：這個合作或計畫接下來三個月會如何發展？",
    defaultQuestion: "我目前關注的這件事，過去成因、當下關鍵與未來三個月的發展趨勢為何？",
    icon: "compass",
  },
  {
    id: "choice_two",
    label: "抉擇二選一",
    badge: "5 牌",
    placeholder: "例如：選項 A（維持現狀）與選項 B（轉型嘗試）各自會帶來什麼結果？",
    defaultQuestion: "面對眼前兩個選項（A 與 B），各自會帶來什麼發展與提醒？",
    icon: "scale",
  },
  {
    id: "love_bond",
    label: "關係十字",
    badge: "6 牌",
    placeholder: "例如：我們之間目前的真實心態與接下來該如何調整相處節奏？",
    defaultQuestion: "我與對方目前的互動核心是什麼？接下來該如何調整相處節奏？",
    icon: "heart",
  },
];

const BREATH_PHASES = [
  { label: "緩緩吸氣", sec: 4, scale: 1.18, hint: "在心中默念此刻最想釐清的問題" },
  { label: "輕柔停留", sec: 3, scale: 1.18, hint: "讓思緒沉澱，感受當下狀態" },
  { label: "慢慢吐氣", sec: 5, scale: 0.86, hint: "放下預設立場，準備迎接牌面訊息" },
] as const;

function LunarGlyph({
  phaseDeg,
  illuminationPct,
  name,
}: {
  phaseDeg: number;
  illuminationPct: number;
  name: string;
}) {
  // True moon face: continuous terminator from the real phase angle, not
  // eight buckets. Waxing lights the right limb, waning the left; the
  // terminator x at height y is cos(phase) * half-chord (waxing).
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const cx = 24;
  const cy = 24;
  const r = 15;
  const rad = (phaseDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const waxing = phaseDeg <= 180;
  const steps = 28;
  const litPts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const y = -r + (2 * r * i) / steps;
    const half = Math.sqrt(Math.max(0, r * r - y * y));
    const xTerm = waxing ? cos * half : -cos * half;
    litPts.push(`${(cx + xTerm).toFixed(2)},${(cy + y).toFixed(2)}`);
  }
  for (let i = steps; i >= 0; i -= 1) {
    const y = -r + (2 * r * i) / steps;
    const half = Math.sqrt(Math.max(0, r * r - y * y));
    const xLimb = waxing ? half : -half;
    litPts.push(`${(cx + xLimb).toFixed(2)},${(cy + y).toFixed(2)}`);
  }
  const glow = Math.max(0, (illuminationPct - 55) / 45);
  return (
    <svg
      viewBox="0 0 48 48"
      width={48}
      height={48}
      fill="none"
      role="img"
      aria-label={`${name}，月明 ${illuminationPct}%`}
      className="shrink-0"
    >
      <defs>
        <radialGradient id={`moonFace${uid}`} cx="38%" cy="34%" r="80%">
          <stop offset="0%" stopColor="var(--moon-face-hi)" />
          <stop offset="55%" stopColor="var(--moon-face)" />
          <stop offset="100%" stopColor="var(--moon-face-lo)" />
        </radialGradient>
        <clipPath id={`moonLit${uid}`}>
          <polygon points={litPts.join(" ")} />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r="22.5" fill="var(--moon-night)" stroke="var(--gold-on-dark)" strokeWidth="1" />
      {glow > 0 && (
        <circle cx={cx} cy={cy} r="18.5" fill="none" stroke="var(--gold-on-dark)" strokeWidth="2.5" opacity={0.35 * glow} />
      )}
      <circle cx="10" cy="13" r="1" fill="var(--gold-on-dark)" opacity="0.8" />
      <circle cx="39" cy="11" r="0.8" fill="var(--gold-on-dark)" opacity="0.6" />
      <circle cx="41" cy="36" r="1" fill="var(--gold-on-dark)" opacity="0.7" />
      <circle cx="8" cy="37" r="0.8" fill="var(--gold-on-dark)" opacity="0.5" />
      {/* earthshine: the dark limb stays faintly visible */}
      <circle cx={cx} cy={cy} r={r} fill="var(--moon-earthshine)" opacity="0.55" />
      <g clipPath={`url(#moonLit${uid})`}>
        <circle cx={cx} cy={cy} r={r} fill={`url(#moonFace${uid})`} />
        {/* maria: the familiar dark seas of the real moon face */}
        <ellipse cx="19" cy="19" rx="4.6" ry="3.6" fill="var(--moon-maria)" opacity="0.55" />
        <ellipse cx="27.5" cy="16.5" rx="3.4" ry="2.7" fill="var(--moon-maria)" opacity="0.5" />
        <ellipse cx="29" cy="25" rx="4.2" ry="3.4" fill="var(--moon-maria)" opacity="0.5" />
        <ellipse cx="20.5" cy="29.5" rx="3" ry="2.4" fill="var(--moon-maria)" opacity="0.45" />
        <circle cx="24" cy="33" r="1.5" fill="var(--moon-maria-deep)" opacity="0.5" />
        <circle cx="15.5" cy="25" r="1.2" fill="var(--moon-maria-deep)" opacity="0.45" />
      </g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--gold-on-dark)" strokeWidth="0.8" opacity="0.85" />
    </svg>
  );
}

export function TodayView() {
  const {
    hostBridge,
    journal,
    dailyStreak,
    recordDailyRitual,
    settings,
    ambientPlaying,
    toggleAmbient,
    selectAmbientTrack,
    setActiveTab,
    openAtlasCard,
    upsertDailyJournalEntry,
    launchQuickDivination,
    platform,
  } = useTarotApp();

  const [breathing, setBreathing] = useState(false);
  const [breathStep, setBreathStep] = useState(0);
  const [breathSecLeft, setBreathSecLeft] = useState<number>(BREATH_PHASES[0].sec);
  const [selectedSpreadId, setSelectedSpreadId] = useState<TarotSpreadId>("three_time");
  const [customQuestion, setCustomQuestion] = useState("");

  const lunar = useMemo(() => getCurrentLunarPhase(), []);
  const sanctuaryTime = useMemo(() => getSanctuaryTimeContext(), []);

  useEffect(() => {
    if (!breathing) return;
    const timer = window.setInterval(() => {
      setBreathSecLeft((prev) => {
        if (prev > 1) return prev - 1;
        setBreathStep((step) => {
          const nextStep = (step + 1) % BREATH_PHASES.length;
          if (nextStep === 0) {
            setBreathing(false);
            if (settings.enableSound) platform.playTone("chime");
            if (settings.enableHaptics) platform.haptic("medium").catch(() => {});
            return 0;
          }
          if (settings.enableSound) platform.playTone("breath");
          setBreathSecLeft(BREATH_PHASES[nextStep].sec);
          return nextStep;
        });
        return 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [breathing, platform, settings.enableHaptics, settings.enableSound]);

  const handleToggleBreath = () => {
    if (breathing) {
      setBreathing(false);
      return;
    }
    setBreathStep(0);
    setBreathSecLeft(BREATH_PHASES[0].sec);
    setBreathing(true);
    if (settings.enableSound) platform.playTone("breath");
    if (settings.enableHaptics) platform.haptic("light").catch(() => {});
  };

  const userSeed = `${hostBridge.natalTarot?.soulCard?.number ?? "0"}|${hostBridge.natalTarot?.yearCard?.number ?? "0"}|${hostBridge.natalChart?.sunSign ?? "genshu-tarot"}`;
  const currentPhase = BREATH_PHASES[breathStep];
  const activeIntent =
    INTENT_SPREADS.find((s) => s.id === selectedSpreadId) || INTENT_SPREADS[1];

  const pendingEntry = useMemo(
    () => journal.find((item) => (item.verifiedStatus || "pending") === "pending") || journal[0],
    [journal]
  );

  const handleLaunchIntent = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customQuestion.trim() || activeIntent.defaultQuestion;
    launchQuickDivination(activeIntent.id, q);
  };

  return (
    <div className="space-y-3 sm:space-y-5">
      {/* 1. Compact Sanctuary Header + Collapsible 12s Breathing & Soundscape Bar */}
      <section className="antique-frame rounded-[3px] bg-[var(--bg-card)] border-l-[3px] border-l-[#b04038] p-3.5 sm:p-5 space-y-2.5 sm:space-y-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <LunarGlyph phaseDeg={lunar.phaseDeg} illuminationPct={lunar.illuminationPct} name={lunar.name} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11.5px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
                  {sanctuaryTime.periodEn}
                </span>
                <span className="text-[11.5px] font-medium text-[var(--text-muted)] tabular-nums">
                  {lunar.name} · 月明 {lunar.illuminationPct}%
                </span>
                {dailyStreak > 0 && (
                  <span className="pill-gold text-[11.5px] tabular-nums">
                    連續靜心 {dailyStreak} 天
                  </span>
                )}
              </div>
              <h1 className="text-[18px] sm:text-[20px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 leading-snug">
                {sanctuaryTime.greeting}，歡迎回到靜心牌桌
              </h1>
              <p className="text-[13.5px] text-[var(--text-secondary)] mt-1 leading-[1.75]">
                {lunar.tarotCue}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleBreath}
              className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-[3px] text-[12.5px] font-medium border transition-colors touch-manipulation ${
                breathing
                  ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                  : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
              }`}
            >
              <Wind className="w-3.5 h-3.5" />
              {breathing ? `${currentPhase.label} ${breathSecLeft}s` : "12 秒收心"}
            </button>
            <button
              type="button"
              onClick={toggleAmbient}
              className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-[3px] text-[12.5px] font-medium border transition-colors touch-manipulation ${
                ambientPlaying
                  ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                  : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
              }`}
            >
              {ambientPlaying ? (
                <Volume2 className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
              {ambientPlaying ? "聲景中" : "靜心聲景"}
            </button>
          </div>
        </div>

        {/* Mobile compact ritual controls + Soundscape pills */}
        <div className="relative">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 pr-6">
          <button
            type="button"
            onClick={handleToggleBreath}
            className={`sm:hidden inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-[3px] text-[12.5px] font-medium border whitespace-nowrap shrink-0 transition-colors touch-manipulation ${
              breathing
                ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            {breathing ? `${currentPhase.label} ${breathSecLeft}s` : "12 秒收心"}
          </button>
          {TAROT_SOUNDSCAPE_CATALOG.map((track) => {
            const active = ambientPlaying && settings.ambientTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() =>
                  active ? toggleAmbient() : selectAmbientTrack(track.id)
                }
                className={`inline-flex items-center gap-1.5 px-3 min-h-[36px] rounded-[3px] text-[12.5px] font-medium border whitespace-nowrap transition-colors touch-manipulation shrink-0 ${
                  active
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-main)]"
                }`}
              >
                {active ? (
                  <Volume2 className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5 opacity-60" />
                )}
                {track.label}
              </button>
            );
          })}
        </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[var(--bg-card)] to-transparent sm:hidden"
          />
        </div>

        {/* Expandable Concentric Breathing Ring (appears only while active) */}
        {breathing && (
          <div className="flex items-center gap-4 rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5">
            <button
              type="button"
              onClick={handleToggleBreath}
              className="relative w-14 h-14 flex items-center justify-center shrink-0 touch-manipulation focus:outline-none"
              aria-label="結束靜心呼吸"
            >
              <span
                className="absolute inset-0 rounded-full border border-[var(--gold-on-dark)]/60 transition-transform duration-1000 ease-in-out"
                style={{
                  transform: `scale(${currentPhase.scale})`,
                  backgroundColor: "rgba(24, 38, 53, 0.14)",
                }}
              />
              <span className="relative w-10 h-10 rounded-full flex items-center justify-center border bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/65">
                <span className="text-[14px] font-semibold tabular-nums">
                  {breathSecLeft}
                </span>
              </span>
            </button>
            <div className="min-w-0 flex-1">
              <div className="text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                {currentPhase.label} · 剩餘 {breathSecLeft} 秒
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5 leading-[1.6]">
                {currentPhase.hint}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* 2. Daily Tarot Ritual Hero with Borderless 2:3 Card & Inline Reflection */}
      <DailyTarotCard
        userSeed={userSeed}
        onRevealSound={() => {
          recordDailyRitual();
          if (settings.enableSound) platform.playTone("flip");
          if (settings.enableHaptics) platform.haptic("medium").catch(() => {});
        }}
        onInspectCard={(cardId) => openAtlasCard(cardId)}
        onSaveReflection={(payload) => {
          const noteParts = [
            payload.mood ? `【${payload.mood}】` : "",
            payload.reflection,
          ].filter(Boolean);
          upsertDailyJournalEntry(payload.dateKey, {
            question: `今日一牌覺察（${payload.dateStr}）`,
            spreadId: "single",
            spreadName: "每日一牌",
            cards: [
              {
                cardId: payload.cardId,
                name: payload.name,
                nameEn: payload.nameEn,
                positionLabel: "今日定心",
                reversed: payload.reversed,
                element: payload.element,
              },
            ],
            note: noteParts.join(" "),
            verifiedStatus: "pending",
          });
          toast.success("已同步今日覺察筆記至占卜日誌");
        }}
      />

      {/* 2.5 Quick Yes/No & Timing Single-Card Oracle */}
      <QuickYesNoOracleCard />

      {/* 3. Direct Intent-to-Spread Launcher (User enters real question + picks spread) */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              START A READING
            </p>
            <h2 className="text-[17px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 leading-snug">
              帶著你的問題，直接進入占卜牌桌
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("divination")}
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent-starlight)] hover:underline touch-manipulation"
          >
            瀏覽全部 10 種牌陣
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {INTENT_SPREADS.map((item) => {
            const active = selectedSpreadId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedSpreadId(item.id)}
                className={`text-left rounded-[3px] border px-3 py-2.5 transition-colors touch-manipulation ${
                  active
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-main)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold">
                    {item.icon === "sparkles" && (
                      <Sparkles
                        className={`w-3.5 h-3.5 ${
                          active ? "text-[var(--gold-on-dark)]" : "text-[var(--accent-jade)]"
                        }`}
                      />
                    )}
                    {item.icon === "compass" && (
                      <Compass
                        className={`w-3.5 h-3.5 ${
                          active ? "text-[var(--gold-on-dark)]" : "text-[var(--accent-starlight)]"
                        }`}
                      />
                    )}
                    {item.icon === "scale" && (
                      <Scale
                        className={`w-3.5 h-3.5 ${
                          active ? "text-[var(--gold-on-dark)]" : "text-[var(--accent-gold)]"
                        }`}
                      />
                    )}
                    {item.icon === "heart" && (
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          active ? "text-[#e8949a]" : "text-[var(--accent-cinnabar)]"
                        }`}
                      />
                    )}
                    {item.label}
                  </span>
                  <span
                    className={`text-[11.5px] font-mono ${
                      active ? "text-[#e8d5b3]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <form onSubmit={handleLaunchIntent} className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            placeholder={activeIntent.placeholder}
            className="flex-1 min-h-[46px] px-4 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-5 min-h-[46px] rounded-[3px] btn-imperial text-[14px] font-bold cursor-pointer touch-manipulation shrink-0"
          >
            開始洗牌抽牌
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </section>

      {/* 4. Contextual Review Strip (Only shown when user actually has a journal reading to revisit) */}
      {pendingEntry && (
        <section className="surface-card rounded-[3px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex items-center -space-x-2 shrink-0">
              {pendingEntry.cards.slice(0, 3).map((c, idx) => (
                <button
                  key={`${c.cardId}-${idx}`}
                  type="button"
                  onClick={() => openAtlasCard(c.cardId)}
                  title={`在牌典查看 ${c.name}`}
                  className="shrink-0 touch-manipulation"
                >
                  <img
                    src={getTarotArtworkPath(c.cardId)}
                    alt={c.name}
                    className={`w-11 aspect-[100/171] rounded-md object-cover bg-[#0e0d0b] ${
                      c.reversed ? "rotate-180" : ""
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--accent-gold)]">
                <NotebookPen className="w-3.5 h-3.5" />
                上次占卜待復盤 · {pendingEntry.spreadName}
              </div>
              <p className="text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)] line-clamp-1 mt-0.5">
                {pendingEntry.question}
              </p>
              <p className="text-[12px] text-[var(--text-muted)] mt-0.5 tabular-nums">
                {new Date(pendingEntry.createdAt).toLocaleDateString("zh-TW")} · 共 {journal.length} 筆日誌紀錄
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("journal")}
            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[13px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation shrink-0"
          >
            記錄應驗與復盤
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </section>
      )}
    </div>
  );
}
