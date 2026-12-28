"use client";

import { getYaoCiAt } from "@/lib/data/iching384YaoCiDB";
import { ICHING_64_EXTENDED_DB } from "@/lib/data/iching64ExtendedCanonDB";

import React, { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Clock,
  Coins,
  Compass,
  Dices,
  Feather,
  Flame,
  Hash,
  History,
  Maximize2,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";
import { EIGHT_TRIGRAMS_DB, type BaguaKey } from "@/lib/data/iching64Hexagrams";
import type { MeihuaReadingResult } from "@/lib/engines/meihuaTiYongEngine";

export type MeihuaCastMode = "time" | "number" | "text" | "manual";

interface MeihuaYishuStudioProps {
  meihuaMode: MeihuaCastMode;
  setMeihuaMode: (mode: MeihuaCastMode) => void;
  meihuaQuestion: string;
  setMeihuaQuestion: (q: string) => void;
  numA: string;
  setNumA: (v: string) => void;
  numB: string;
  setNumB: (v: string) => void;
  numC: string;
  setNumC: (v: string) => void;
  meihuaTextPhrase: string;
  setMeihuaTextPhrase: (v: string) => void;
  manualUpper: BaguaKey;
  setManualUpper: (v: BaguaKey) => void;
  manualLower: BaguaKey;
  setManualLower: (v: BaguaKey) => void;
  manualMoving: number;
  setManualMoving: (v: number) => void;
  sampleQuestions: readonly string[];
  meihuaResult: MeihuaReadingResult;
  meihuaHistory: MeihuaReadingResult[];
  onRunMeihua: () => void;
  onSelectHistoryItem: (item: MeihuaReadingResult) => void;
  onClearHistory: () => void;
  onOpenReportModal: () => void;
  onOpenHexModal: (kingWen: number) => void;
  onBridgeToLiuyao?: (binary: string, movingMask: boolean[]) => void;
}

const TONE_PILL: Record<"jade" | "gold" | "cinnabar", string> = {
  jade: "pill-jade",
  gold: "pill-gold",
  cinnabar: "pill-cinnabar",
};

const TONE_STROKE: Record<"jade" | "gold" | "cinnabar", string> = {
  jade: "var(--accent-jade)",
  gold: "var(--accent-gold)",
  cinnabar: "var(--accent-cinnabar)",
};

const TEXT_INSPIRATION_CHIPS = ["春風得意", "雲開見月", "破繭而出", "厚積薄發", "水到渠成"];

const LINE_NAMES = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

const SHICHEN_LABELS = [
  "子時", "丑時", "寅時", "卯時", "辰時", "巳時",
  "午時", "未時", "申時", "酉時", "戌時", "亥時",
];

function getCurrentShichenLabel(d: Date): string {
  const h = d.getHours();
  const idx = Math.floor(((h + 1) % 24) / 2);
  return SHICHEN_LABELS[idx] || "子時";
}

/** Animated 6-line SVG Hexagram with bottom-to-top brush stroke reveal & moving-line pulse */
function AnimatedMeihuaHexagram({
  binary,
  movingLine,
  tiPosition,
  revealEpoch,
  compact = false,
}: {
  binary: string;
  movingLine?: number;
  tiPosition?: "upper" | "lower";
  revealEpoch: number;
  compact?: boolean;
}) {
  // binary is bottom-to-top (index 0 = 初爻, index 5 = 上爻); render top-to-bottom visually
  const linesTopDown = [5, 4, 3, 2, 1, 0];
  const width = compact ? 58 : 74;
  const height = compact ? 64 : 78;
  const barH = compact ? 5.5 : 6.5;
  const gap = compact ? 10 : 12.2;

  return (
    <div className="relative inline-flex items-center gap-1.5 shrink-0">
      <svg
        key={`${binary}-${revealEpoch}`}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
        aria-label="梅花卦象六爻圖"
      >
        {linesTopDown.map((bitIdx, visualRow) => {
          const lineNumber = bitIdx + 1; // 1..6 bottom-to-top
          const isYang = binary[bitIdx] === "1";
          const isMoving = movingLine === lineNumber;
          const y = 4 + visualRow * gap;
          const fill = isMoving
            ? "var(--accent-cinnabar)"
            : isYang
            ? "var(--text-main)"
            : "var(--accent-indigo)";
          // Stagger bottom-to-top: bitIdx 0 draws first, bitIdx 5 last
          const delayMs = bitIdx * 65;

          return (
            <g
              key={lineNumber}
              className="meihua-yao-draw"
              style={{ animationDelay: `${delayMs}ms` }}
            >
              {isYang ? (
                <rect
                  x={2}
                  y={y}
                  width={width - 4}
                  height={barH}
                  rx={barH / 2}
                  fill={fill}
                  opacity={isMoving ? 1 : 0.9}
                />
              ) : (
                <>
                  <rect
                    x={2}
                    y={y}
                    width={(width - 14) / 2}
                    height={barH}
                    rx={barH / 2}
                    fill={fill}
                    opacity={isMoving ? 1 : 0.85}
                  />
                  <rect
                    x={width - 2 - (width - 14) / 2}
                    y={y}
                    width={(width - 14) / 2}
                    height={barH}
                    rx={barH / 2}
                    fill={fill}
                    opacity={isMoving ? 1 : 0.85}
                  />
                </>
              )}
              {isMoving && (
                <circle
                  cx={width + 5}
                  cy={y + barH / 2}
                  r={3.2}
                  fill="var(--accent-cinnabar)"
                  className="meihua-moving-pulse"
                />
              )}
            </g>
          );
        })}
      </svg>
      {tiPosition && (
        <div className="flex flex-col justify-between h-[64px] text-[length:var(--type-meta)] font-semibold leading-none select-none">
          <span
            className={`px-1 py-0.5 rounded ${
              tiPosition === "upper"
                ? "bg-[var(--accent-gold)]/18 tone-gold"
                : "bg-[var(--accent-cinnabar)]/14 tone-cinnabar"
            }`}
          >
            {tiPosition === "upper" ? "體" : "用"}
          </span>
          <span
            className={`px-1 py-0.5 rounded ${
              tiPosition === "lower"
                ? "bg-[var(--accent-gold)]/18 tone-gold"
                : "bg-[var(--accent-cinnabar)]/14 tone-cinnabar"
            }`}
          >
            {tiPosition === "lower" ? "體" : "用"}
          </span>
        </div>
      )}
    </div>
  );
}

/** Mini 3-line SVG Trigram */
function TrigramMiniSvg({
  binary,
  accent,
}: {
  binary: string;
  accent: string;
}) {
  return (
    <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true" className="shrink-0">
      {[2, 1, 0].map((idx, row) => {
        const isYang = binary[idx] === "1";
        const y = 2 + row * 8.5;
        return isYang ? (
          <rect key={idx} x={1} y={y} width={32} height={4.2} rx={2.1} fill={accent} />
        ) : (
          <g key={idx}>
            <rect x={1} y={y} width={13} height={4.2} rx={2.1} fill={accent} />
            <rect x={20} y={y} width={13} height={4.2} rx={2.1} fill={accent} />
          </g>
        );
      })}
    </svg>
  );
}

/** Animated SVG Circular Score Gauge */
function MeihuaScoreGauge({
  score,
  tone,
  revealEpoch,
}: {
  score: number;
  tone: "jade" | "gold" | "cinnabar";
  revealEpoch: number;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped / 100);
  const strokeColor = TONE_STROKE[tone];

  return (
    <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
      <svg width="80" height="80" viewBox="0 0 80 80" className="-rotate-90">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="6"
          opacity="0.55"
        />
        <circle
          key={revealEpoch}
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: "stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
        <span className="font-serif-editorial font-bold text-lg text-[var(--text-main)] tabular-nums">
          {clamped}
        </span>
        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">體用分</span>
      </div>
    </div>
  );
}

/** Subtle Rotating Bagua Seal Watermark */
function BaguaHaloWatermark({ spinningFast }: { spinningFast: boolean }) {
  const trigrams = ["☰", "☱", "☲", "☳", "☴", "☵", "☶", "☷"];
  return (
    <svg
      viewBox="0 0 220 220"
      className={`w-48 h-48 pointer-events-none select-none opacity-[0.09] ${
        spinningFast ? "meihua-bagua-cast-spin opacity-[0.22]" : "meihua-bagua-spin"
      } transition-opacity duration-300`}
      aria-hidden="true"
    >
      <circle cx="110" cy="110" r="98" fill="none" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="110" cy="110" r="68" fill="none" stroke="var(--accent-jade)" strokeWidth="1" />
      <circle cx="110" cy="110" r="24" fill="none" stroke="var(--accent-gold)" strokeWidth="1" />
      {trigrams.map((sym, i) => {
        const angle = (i * 45 - 90) * (Math.PI / 180);
        const x = 110 + Math.cos(angle) * 82;
        const y = 110 + Math.sin(angle) * 82;
        return (
          <text
            key={sym}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="var(--text-main)"
            fontSize="16"
          >
            {sym}
          </text>
        );
      })}
    </svg>
  );
}

export function MeihuaYishuStudio({
  meihuaMode,
  setMeihuaMode,
  meihuaQuestion,
  setMeihuaQuestion,
  numA,
  setNumA,
  numB,
  setNumB,
  numC,
  setNumC,
  meihuaTextPhrase,
  setMeihuaTextPhrase,
  manualUpper,
  setManualUpper,
  manualLower,
  setManualLower,
  manualMoving,
  setManualMoving,
  sampleQuestions,
  meihuaResult,
  meihuaHistory,
  onRunMeihua,
  onSelectHistoryItem,
  onClearHistory,
  onOpenReportModal,
  onOpenHexModal,
  onBridgeToLiuyao,
}: MeihuaYishuStudioProps) {
  const [isCasting, setIsCasting] = useState(false);
  const [revealEpoch, setRevealEpoch] = useState(1);
  const [nowClock, setNowClock] = useState<Date | null>(null);

  useEffect(() => {
    setNowClock(new Date());
    const id = window.setInterval(() => setNowClock(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const triggerCastWithRitual = () => {
    if (isCasting) return;
    setIsCasting(true);
    window.setTimeout(() => {
      onRunMeihua();
      setRevealEpoch((n) => n + 1);
      setIsCasting(false);
    }, 680);
  };

  const handleRandomNumbers = () => {
    const a = Math.floor(Math.random() * 88) + 11;
    const b = Math.floor(Math.random() * 88) + 11;
    setNumA(String(a));
    setNumB(String(b));
    setNumC("");
  };

  const initialRel = meihuaResult.stages.initial;
  const flowDirection: "yong-to-ti" | "ti-to-yong" | "mutual" =
    initialRel.relation === "yong_produces_ti" || initialRel.relation === "yong_controls_ti"
      ? "yong-to-ti"
      : initialRel.relation === "same_element"
      ? "mutual"
      : "ti-to-yong";

  const flowVerb =
    initialRel.relation === "yong_produces_ti"
      ? "外境生助（用生體）"
      : initialRel.relation === "same_element"
      ? "同氣比和（體用比和）"
      : initialRel.relation === "ti_controls_yong"
      ? "主導可成（體克用）"
      : initialRel.relation === "ti_produces_yong"
      ? "順勢付出（體生用）"
      : "外境考驗（用克體）";

  const MODE_CARDS: Array<{
    key: MeihuaCastMode;
    label: string;
    sub: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { key: "time", label: "農曆時辰", sub: "心動即占・年月日時", icon: Clock },
    { key: "number", label: "靈動數字", sub: "報數成卦・先天取數", icon: Hash },
    { key: "text", label: "康熙測字", sub: "筆畫實查・前少後多", icon: Feather },
    { key: "manual", label: "自選上下卦", sub: "手動排卦・自訂動爻", icon: SlidersHorizontal },
  ];

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* 1. Ceremonial Casting Altar (宋韻梅花心易起卦台) */}
      <section className="relative overflow-hidden surface-card rounded-2xl p-4 sm:p-6 border border-[var(--border-subtle)] space-y-4">
        {/* Ambient Rotating Bagua Watermark + Delicate Plum Petals */}
        <div className="absolute -right-10 -top-10 pointer-events-none">
          <BaguaHaloWatermark spinningFast={isCasting} />
        </div>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <span
            className="meihua-petal absolute top-4 right-24 w-2 h-2 rounded-full bg-[var(--accent-gold)]/35"
            style={{ animationDelay: "0s" }}
          />
          <span
            className="meihua-petal absolute top-8 right-44 w-1.5 h-1.5 rounded-full bg-[var(--accent-cinnabar)]/30"
            style={{ animationDelay: "1.6s" }}
          />
          <span
            className="meihua-petal absolute top-3 right-12 w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)]/35"
            style={{ animationDelay: "3.1s" }}
          />
        </div>

        {/* Header */}
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="section-kicker tone-gold">
              <Sparkles className="w-3.5 h-3.5" />
              宋・邵雍《梅花易數》心易體用起卦台
            </div>
            <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
              一念起卦・觀體用生克與初／中／終三段演變
            </h3>
            <p className="text-[13px] text-[var(--text-muted)] max-w-2xl leading-[1.8]">
              先靜心聚焦單一明確問題，再選擇最順手的起卦方式。靜卦為「體（自己）」、動卦為「用（外境）」，系統即時計算本卦、互卦、變卦、月令旺衰與克應應期。
            </p>
          </div>
        </div>

        {/* 4 Tactile Mode Selector Cards */}
        <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-2">
          {MODE_CARDS.map(({ key, label, sub, icon: Icon }) => {
            const active = meihuaMode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setMeihuaMode(key)}
                className={`rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer border active:scale-[0.99] flex items-start gap-2.5 ${
                  active
                    ? "surface-elevated border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/18"
                    : "surface-elevated/60 border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                }`}
              >
                <span
                  className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                    active
                      ? "bg-[var(--accent-cinnabar)]/12 tone-cinnabar"
                      : "bg-[var(--bg-muted)] text-[var(--text-muted)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-[var(--text-main)] truncate">
                    {label}
                  </span>
                  <span className="block text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                    {sub}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Question Input + Quick Sample Chips */}
        <div className="relative z-10 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
              問占主題（聚焦單一事件，結果更精準）
            </label>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar max-w-full">
              {sampleQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setMeihuaQuestion(q)}
                  className="text-xs px-2.5 py-0.5 rounded-full surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)] shrink-0 cursor-pointer transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
          <input
            type="text"
            value={meihuaQuestion}
            onChange={(e) => setMeihuaQuestion(e.target.value)}
            placeholder="例如：近期合作提案是否適合推進？轉職評估的關鍵轉折？"
            className="w-full px-3.5 py-2.5 rounded-xl mingli-field text-xs sm:text-[13px]"
          />
        </div>

        {/* Mode-Specific Interactive Input Stage */}
        <div className="relative z-10 rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-3">
          {meihuaMode === "time" && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[var(--accent-jade)]/12 tone-jade flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[var(--text-main)]">
                    以當下農曆年月日時自動起卦（含晚子時精準校準）
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-mono mt-0.5">
                    {nowClock
                      ? `${nowClock.getFullYear()}/${String(nowClock.getMonth() + 1).padStart(2, "0")}/${String(nowClock.getDate()).padStart(2, "0")} ${String(nowClock.getHours()).padStart(2, "0")}:${String(nowClock.getMinutes()).padStart(2, "0")} · 當令${getCurrentShichenLabel(nowClock)}`
                      : "同步當下時辰中…"}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={triggerCastWithRitual}
                disabled={isCasting}
                className="btn-imperial px-5 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center disabled:opacity-70"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isCasting ? "animate-spin" : ""}`} />
                {isCasting ? "先天取數推演中…" : "靜心即刻起卦"}
              </button>
            </div>
          )}

          {meihuaMode === "number" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
                  憑直覺輸入兩組數字（上卦數 ÷ 8、下卦數 ÷ 8，動爻預設取兩數之和 ÷ 6）
                </span>
                <button
                  type="button"
                  onClick={handleRandomNumbers}
                  className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer font-semibold"
                >
                  <Dices className="w-3.5 h-3.5 tone-gold" />
                  隨機靈感取數
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)]">上卦數</label>
                  <input
                    type="number"
                    min={1}
                    value={numA}
                    onChange={(e) => setNumA(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg mingli-field text-sm font-mono font-bold text-center"
                  />
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)]">下卦數</label>
                  <input
                    type="number"
                    min={1}
                    value={numB}
                    onChange={(e) => setNumB(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg mingli-field text-sm font-mono font-bold text-center"
                  />
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-xs font-semibold text-[var(--text-muted)]">動爻數（選填）</label>
                  <input
                    type="number"
                    min={1}
                    value={numC}
                    onChange={(e) => setNumC(e.target.value)}
                    placeholder="留空自動加總"
                    className="w-full px-3 py-2 rounded-lg mingli-field text-xs font-mono text-center"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={triggerCastWithRitual}
                    disabled={isCasting}
                    className="btn-imperial px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer w-full justify-center disabled:opacity-70"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCasting ? "animate-spin" : ""}`} />
                    {isCasting ? "推演中…" : "數字起卦"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {meihuaMode === "text" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">
                  輸入心中浮現的漢字或短語（自動查核康熙正字筆畫・古法前少後多取上下卦）
                </span>
                <div className="flex flex-wrap gap-1">
                  {TEXT_INSPIRATION_CHIPS.map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setMeihuaTextPhrase(w)}
                      className="text-xs px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                <div className="sm:col-span-9">
                  <input
                    type="text"
                    value={meihuaTextPhrase}
                    onChange={(e) => setMeihuaTextPhrase(e.target.value)}
                    placeholder="例如：春風得意、合作順利、轉職破局..."
                    className="w-full px-3.5 py-2.5 rounded-xl mingli-field text-sm font-serif-editorial"
                  />
                </div>
                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={triggerCastWithRitual}
                    disabled={isCasting}
                    className="btn-imperial px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer w-full justify-center disabled:opacity-70"
                  >
                    <Feather className={`w-3.5 h-3.5 ${isCasting ? "animate-pulse" : ""}`} />
                    {isCasting ? "數畫成卦…" : "測字起卦"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {meihuaMode === "manual" && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Visual Upper Trigram Picker */}
                <div className="space-y-1.5">
                  <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">選擇上卦（外卦）</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {EIGHT_TRIGRAMS_DB.map((t) => {
                      const active = manualUpper === t.key;
                      return (
                        <button
                          key={`up-${t.key}`}
                          type="button"
                          onClick={() => setManualUpper(t.key as BaguaKey)}
                          className={`py-1.5 px-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer border transition-all text-center ${
                            active
                              ? "btn-imperial border-transparent"
                              : "surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                          }`}
                        >
                          {t.unicode} {t.key}
                          <span className="text-[length:var(--type-meta)] opacity-75 ml-0.5">{t.element}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                {/* Visual Lower Trigram Picker */}
                <div className="space-y-1.5">
                  <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]">選擇下卦（內卦）</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {EIGHT_TRIGRAMS_DB.map((t) => {
                      const active = manualLower === t.key;
                      return (
                        <button
                          key={`lo-${t.key}`}
                          type="button"
                          onClick={() => setManualLower(t.key as BaguaKey)}
                          className={`py-1.5 px-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer border transition-all text-center ${
                            active
                              ? "btn-imperial border-transparent"
                              : "surface-card border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
                          }`}
                        >
                          {t.unicode} {t.key}
                          <span className="text-[length:var(--type-meta)] opacity-75 ml-0.5">{t.element}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] mr-1">動爻：</span>
                  {[1, 2, 3, 4, 5, 6].map((l) => (
                    <button
                      key={`mv-${l}`}
                      type="button"
                      onClick={() => setManualMoving(l)}
                      className={`px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer border transition-all ${
                        manualMoving === l
                          ? "pill-cinnabar border-current"
                          : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {LINE_NAMES[l - 1]}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={triggerCastWithRitual}
                  disabled={isCasting}
                  className="btn-imperial px-5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-70"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isCasting ? "animate-spin" : ""}`} />
                  {isCasting ? "排盤推演中…" : "立即排卦推演"}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Hero Verdict Dashboard + Interactive SVG 體用生克動態圖譜 */}
      <section className="relative surface-card rounded-2xl p-4 sm:p-6 border border-[var(--border-subtle)] space-y-5 overflow-hidden">
        {/* Ritual Casting Shimmer Overlay */}
        {isCasting && (
          <div className="absolute inset-0 z-20 bg-[var(--bg-card)]/88 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 text-center p-6">
            <div className="relative flex items-center justify-center">
              <BaguaHaloWatermark spinningFast />
              <div className="absolute flex flex-col items-center gap-1">
                <Sparkles className="w-6 h-6 tone-gold animate-pulse" />
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  心念感應・先天八卦成象
                </span>
              </div>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              正依體用生克、互卦隱勢與月令旺衰推演三段軌跡…
            </p>
          </div>
        )}

        {/* Top Summary Bar: Score Gauge + Verdict Badges + Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-4 min-w-0">
            <MeihuaScoreGauge
              score={meihuaResult.overallScore}
              tone={meihuaResult.overallTone}
              revealEpoch={revealEpoch}
            />
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="tag-slip text-xs">{meihuaResult.methodLabel}</span>
                <span className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${TONE_PILL[meihuaResult.overallTone]}`}>
                  {meihuaResult.overallTrendLabel}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${TONE_PILL[meihuaResult.tiSeasonStrength.tone]}`}>
                  {meihuaResult.tiSeasonStrength.seasonLabel}・體卦{meihuaResult.tiSeasonStrength.status}
                </span>
              </div>
              <div className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                {meihuaResult.primaryHex.unicode} {meihuaResult.primaryHex.name}
                <span className="mx-2 text-[var(--text-muted)] font-normal text-sm">➔</span>
                {meihuaResult.changedHex.unicode} {meihuaResult.changedHex.name}
                <span className="ml-2 text-xs font-sans font-semibold tone-cinnabar">
                  （動在{meihuaResult.movingLineName}）
                </span>
              </div>
              <div className="text-[11.5px] text-[var(--text-muted)] font-mono truncate">
                {meihuaResult.formulaNote}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenReportModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl btn-imperial text-[length:var(--type-meta)] font-semibold cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              彈出完整體用報告
            </button>
            {onBridgeToLiuyao && (
              <button
                type="button"
                onClick={() => {
                  const mask = [1, 2, 3, 4, 5, 6].map((l) => l === meihuaResult.movingLine);
                  onBridgeToLiuyao(meihuaResult.primaryHex.binary, mask);
                }}
                className="surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] px-3.5 py-2 rounded-xl text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                title="直接將本次梅花本卦與動爻帶入京房六爻納甲盤，驗證六親世應與旬空"
              >
                <Coins className="w-3.5 h-3.5 tone-gold" />
                帶入六爻再驗世應
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive SVG 體用生克五行動態圖譜 */}
        <div className="rounded-2xl p-4 surface-elevated border border-[var(--border-subtle)] space-y-3">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 tone-gold" />
              體用生克五行能量圖譜
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              體為自己與主體定力・用為外境事件與推動力
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
            {/* Ti Trigram Card */}
            <div className="md:col-span-4 rounded-xl p-3.5 surface-card border border-[var(--accent-gold)]/45 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-gold)]/15 tone-gold">
                  體卦・自己（{meihuaResult.tiPosition === "upper" ? "上卦" : "下卦"}）
                </span>
                <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${TONE_PILL[meihuaResult.tiSeasonStrength.tone]}`}>
                  月令{meihuaResult.tiSeasonStrength.status}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <TrigramMiniSvg binary={meihuaResult.tiTrigram.binary} accent="var(--accent-gold)" />
                <div>
                  <div className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                    {meihuaResult.tiTrigram.unicode} {meihuaResult.tiTrigram.key}卦 · 屬{meihuaResult.tiTrigram.element}
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    類象：{meihuaResult.tiTrigram.imageryList.slice(0, 3).join("、")}
                  </div>
                </div>
              </div>
            </div>

            {/* Animated SVG Five-Element Energy Bridge */}
            <div className="md:col-span-3 flex flex-col items-center justify-center py-1 space-y-1.5">
              <span className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${TONE_PILL[initialRel.tone]}`}>
                {flowVerb}
              </span>
              <svg
                viewBox="0 0 180 34"
                className="w-full max-w-[190px] h-8 overflow-visible"
                aria-label={`五行關係：${flowVerb}`}
              >
                <defs>
                  <marker
                    id="meihuaArrowEnd"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill={TONE_STROKE[initialRel.tone]} />
                  </marker>
                </defs>
                {flowDirection === "yong-to-ti" ? (
                  <path
                    d="M 168 17 L 16 17"
                    fill="none"
                    stroke={TONE_STROKE[initialRel.tone]}
                    strokeWidth="2.5"
                    className="meihua-flow-dash"
                    markerEnd="url(#meihuaArrowEnd)"
                  />
                ) : flowDirection === "ti-to-yong" ? (
                  <path
                    d="M 12 17 L 164 17"
                    fill="none"
                    stroke={TONE_STROKE[initialRel.tone]}
                    strokeWidth="2.5"
                    className="meihua-flow-dash"
                    markerEnd="url(#meihuaArrowEnd)"
                  />
                ) : (
                  <path
                    d="M 16 17 L 164 17"
                    fill="none"
                    stroke={TONE_STROKE[initialRel.tone]}
                    strokeWidth="2.5"
                    className="meihua-flow-dash"
                    markerStart="url(#meihuaArrowEnd)"
                    markerEnd="url(#meihuaArrowEnd)"
                  />
                )}
                <circle cx="90" cy="17" r="10" fill="var(--bg-card)" stroke={TONE_STROKE[initialRel.tone]} strokeWidth="1.5" />
                <text
                  x="90"
                  y="17.5"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="10"
                  fontWeight="700"
                  fill={TONE_STROKE[initialRel.tone]}
                >
                  {initialRel.relation.includes("produces")
                    ? "生"
                    : initialRel.relation.includes("controls")
                    ? "克"
                    : "和"}
                </text>
              </svg>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] text-center">
                {meihuaResult.tiTrigram.element}（體）× {meihuaResult.yongTrigram.element}（用）
              </span>
            </div>

            {/* Yong Trigram Card */}
            <div className="md:col-span-4 rounded-xl p-3.5 surface-card border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[var(--bg-muted)] text-[var(--text-main)]">
                  用卦・外境（{meihuaResult.tiPosition === "upper" ? "下卦" : "上卦"}）
                </span>
                <span className="pill-cinnabar text-[length:var(--type-meta)] px-2 py-0.5 font-semibold">
                  動在{meihuaResult.movingLineName}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <TrigramMiniSvg binary={meihuaResult.yongTrigram.binary} accent="var(--accent-cinnabar)" />
                <div>
                  <div className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                    {meihuaResult.yongTrigram.unicode} {meihuaResult.yongTrigram.key}卦 · 屬{meihuaResult.yongTrigram.element}
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    類象：{meihuaResult.yongTrigram.imageryList.slice(0, 3).join("、")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Synthesis + Action Directive + Response Timing Strip */}
        <div className="editorial-callout callout-gold px-4 py-4 space-y-3">
          <p className="text-[13.5px] leading-[1.88] text-[var(--text-main)]">
            {meihuaResult.overallSynthesis}
          </p>
          {meihuaResult.actionDirective && (
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-secondary)] pt-2.5 border-t border-[var(--border-subtle)]/70">
              <strong className="tone-gold">核心行動節奏：</strong>
              {meihuaResult.actionDirective}
            </p>
          )}
          {meihuaResult.responseTiming && (
            <div className="pt-2.5 border-t border-[var(--border-subtle)]/70 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[length:var(--type-meta)]">
              <div className="rounded-lg px-2.5 py-2 surface-card border border-[var(--border-subtle)]/80">
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] block">克應數理基數</span>
                <strong className="tone-gold font-mono text-xs">
                  {meihuaResult.responseTiming.baseResponseNumber}（日／週／月）
                </strong>
              </div>
              <div className="rounded-lg px-2.5 py-2 surface-card border border-[var(--border-subtle)]/80">
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] block">生體助力五行</span>
                <strong className="tone-jade text-xs">
                  {meihuaResult.responseTiming.supportElement}行旺日／方位順勢
                </strong>
              </div>
              <div className="rounded-lg px-2.5 py-2 surface-card border border-[var(--border-subtle)]/80">
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] block">克體風控五行</span>
                <strong className="tone-cinnabar text-xs">
                  {meihuaResult.responseTiming.cautionElement}行日宜審慎緩衝
                </strong>
              </div>
              <p className="sm:col-span-3 text-[13px] text-[var(--text-muted)] leading-[1.8]">
                <Flame className="w-3 h-3 inline mr-1 tone-gold" />
                {meihuaResult.responseTiming.timingHint}
              </p>
            </div>
          )}

          {/* 周易動爻原典爻辭 × 64 卦擴充典籍（盲區與資源節奏） */}
          {(() => {
            const movingYao = getYaoCiAt(meihuaResult.primaryHex.kingWen, meihuaResult.movingLine);
            const ext = ICHING_64_EXTENDED_DB[meihuaResult.primaryHex.kingWen];
            return (
              <div className="pt-2.5 border-t border-[var(--border-subtle)]/70 space-y-2 text-xs">
                <div className="rounded-lg surface-card border border-[var(--accent-gold)]/40 p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-semibold tone-gold text-[length:var(--type-meta)]">
                      本卦動爻原典爻辭（{meihuaResult.primaryHex.name}・{meihuaResult.movingLineName}）
                    </span>
                    <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      判詞傾向：{movingYao.tendency}
                    </span>
                  </div>
                  <p className="font-serif-editorial text-[13.5px] font-semibold text-[var(--text-main)] leading-relaxed">
                    {movingYao.text}
                  </p>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    變卦（之卦）【{meihuaResult.changedHex.name}】卦辭：{meihuaResult.changedHex.guaCi}（{meihuaResult.changedHex.plainMeaning}）
                  </p>
                </div>
                {ext && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[length:var(--type-meta)]">
                    <div className="rounded-lg surface-card border border-[var(--border-subtle)] p-2.5 space-y-0.5">
                      <div className="font-bold text-[var(--accent-brand)]">
                        原型定調：{ext.archetypeTag}・資源節奏
                      </div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{ext.wealthTimingNote}</p>
                    </div>
                    <div className="rounded-lg surface-card border border-[var(--border-subtle)] p-2.5 space-y-0.5">
                      <div className="font-bold tone-cinnabar">潛在盲區提醒</div>
                      <p className="text-[var(--text-secondary)] leading-relaxed">{ext.blindspotWarning}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* 3. Staggered 3-Stage Evolution Track: Primary -> Nuclear -> Changed */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-semibold text-[var(--text-main)]">
              三段演化軌跡：本卦（初段）➔ 互卦（中段）➔ 變卦（終局）
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              點擊任一卦象可展開全 64 卦原典與十翼詳解
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {[
              {
                stepNo: "01",
                stage: "本卦・初段現況",
                hex: meihuaResult.primaryHex,
                moving: meihuaResult.movingLine,
                tiPos: meihuaResult.tiPosition,
                evalItem: meihuaResult.stages.initial,
                badge: `體${meihuaResult.tiTrigram.key}(${meihuaResult.tiTrigram.element}) ／ 用${meihuaResult.yongTrigram.key}(${meihuaResult.yongTrigram.element})`,
                delayMs: 0,
              },
              {
                stepNo: "02",
                stage: "互卦・隱藏過程",
                hex: meihuaResult.nuclearHex,
                moving: undefined,
                tiPos: undefined,
                evalItem: meihuaResult.stages.middleTi,
                badge: `體互${meihuaResult.stages.middleTi.relationZh} ／ 用互${meihuaResult.stages.middleYong.relationZh}`,
                delayMs: 110,
              },
              {
                stepNo: "03",
                stage: "變卦・終局歸宿",
                hex: meihuaResult.changedHex,
                moving: undefined,
                tiPos: undefined,
                evalItem: meihuaResult.stages.final,
                badge: `變用${meihuaResult.stages.final.targetTrigram.key}(${meihuaResult.stages.final.targetTrigram.element}) · ${meihuaResult.stages.final.relationZh}`,
                delayMs: 220,
              },
            ].map((card) => (
              <div
                key={`${card.stepNo}-${revealEpoch}`}
                style={{ animationDelay: `${card.delayMs}ms` }}
                className="meihua-stage-reveal surface-elevated rounded-2xl p-4 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/70 transition-colors space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[length:var(--type-meta)] font-semibold px-1.5 py-0.5 rounded bg-[var(--bg-muted)] text-[var(--text-muted)]">
                        {card.stepNo}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-main)]">{card.stage}</span>
                    </div>
                    <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${TONE_PILL[card.evalItem.tone]}`}>
                      {card.evalItem.relationZh}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 py-1.5 px-2.5 rounded-xl surface-card border border-[var(--border-subtle)]/70">
                    <AnimatedMeihuaHexagram
                      binary={card.hex.binary}
                      movingLine={card.moving}
                      tiPosition={card.tiPos}
                      revealEpoch={revealEpoch}
                      compact
                    />
                    <div className="min-w-0">
                      <div className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                        {card.hex.unicode} {card.hex.name}
                      </div>
                      <div className="text-xs tone-gold font-semibold mt-0.5">
                        {card.badge}
                      </div>
                    </div>
                  </div>

                  <p className="text-[12.5px] leading-[1.82] text-[var(--text-secondary)]">
                    {card.evalItem.plainExplain}
                  </p>
                  <p className="font-serif-editorial text-[13px] text-[var(--text-muted)] leading-[1.8] pt-2 border-t border-[var(--border-subtle)]/70">
                    <strong className="text-[var(--text-main)]">卦辭：</strong>
                    {card.hex.guaCi}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenHexModal(card.hex.kingWen)}
                  className="text-[length:var(--type-meta)] font-semibold tone-gold hover:underline text-left cursor-pointer pt-1 inline-flex items-center gap-1"
                >
                  詳讀【{card.hex.name}】完整原典與十翼
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Lateral Perspective Strip: 錯卦 (Opposite) × 綜卦 (Inverted) */}
        <div className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2">
          <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] flex items-center gap-1.5">
            <ArrowLeftRight className="w-3.5 h-3.5 tone-gold" />
            旁通視野：錯卦（陰陽反觀）× 綜卦（換位省思）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              {
                label: "錯卦・反面鏡照",
                desc: "六爻陰陽全反，看見事情的對立面與盲點備案",
                hex: meihuaResult.oppositeHex,
              },
              {
                label: "綜卦・立場換位",
                desc: "卦象上下翻轉，從對方或合作夥伴視角重看局勢",
                hex: meihuaResult.invertedHex,
              },
            ].map((side) => (
              <button
                key={side.label}
                type="button"
                onClick={() => onOpenHexModal(side.hex.kingWen)}
                className="rounded-xl p-3 surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-semibold tone-gold">{side.label}</span>
                    <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {side.hex.unicode} {side.hex.name}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[var(--text-muted)] truncate">{side.desc}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* 5. Casting History Timeline */}
        {meihuaHistory.length > 0 && (
          <div className="pt-3 border-t border-[var(--border-subtle)]/75 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 tone-gold" />
                近期梅花起卦紀錄（{meihuaHistory.length} 筆）
              </span>
              <button
                type="button"
                onClick={onClearHistory}
                className="text-xs text-[var(--text-muted)] hover:tone-cinnabar cursor-pointer inline-flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                清除紀錄
              </button>
            </div>
            <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
              {meihuaHistory.map((item, idx) => (
                <button
                  key={`${item.formulaNote}-${idx}`}
                  type="button"
                  onClick={() => {
                    onSelectHistoryItem(item);
                    setRevealEpoch((n) => n + 1);
                  }}
                  className="shrink-0 surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl px-3.5 py-2.5 text-left text-[length:var(--type-meta)] space-y-1 cursor-pointer max-w-[240px] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-bold text-[var(--text-main)] truncate">
                      {item.primaryHex.unicode} {item.primaryHex.name} → {item.changedHex.unicode} {item.changedHex.name}
                    </span>
                    <span className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-full font-semibold shrink-0 ${TONE_PILL[item.overallTone]}`}>
                      {item.overallScore}分
                    </span>
                  </div>
                  <div className="text-[11.5px] tone-gold truncate">
                    {item.overallTrendLabel} · 動{item.movingLineName}
                  </div>
                  <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                    {item.question}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
