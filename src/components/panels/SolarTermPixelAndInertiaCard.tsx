"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Activity, CalendarDays, ShieldCheck } from "lucide-react";
import type { DailyEmaEntry } from "@/lib/engines/living-chart/dailyEmaPulseEngine";
import {
  buildSolarTermPixelGrid,
  computeIdiographicDynamics,
} from "@/lib/engines/living-chart/idiographicDynamicsEngine";

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";

const PIXEL_COLORS: Record<number, { bg: string; label: string }> = {
  1: { bg: "rgba(185, 65, 55, 0.45)", label: "1・偏耗竭" },
  2: { bg: "rgba(182, 146, 86, 0.35)", label: "2・略低迷" },
  3: { bg: "rgba(182, 146, 86, 0.65)", label: "3・平穩" },
  4: { bg: "rgba(60, 110, 103, 0.55)", label: "4・順暢" },
  5: { bg: "rgba(60, 110, 103, 0.92)", label: "5・高能心流" },
};

export function SolarTermPixelAndInertiaCard() {
  const [entries, setEntries] = useState<DailyEmaEntry[]>([]);

  useEffect(() => {
    const sync = () => {
      try {
        const raw = window.localStorage.getItem(EMA_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setEntries(parsed);
        }
      } catch {
        // Ignore storage read errors
      }
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("genshu-sensor-updated", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("genshu-sensor-updated", sync);
    };
  }, []);

  const dynamics = useMemo(() => computeIdiographicDynamics(entries), [entries]);
  const pixels = useMemo(() => buildSolarTermPixelGrid(entries, new Date(), 28), [entries]);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Left: 28-Day Solar-Term Year in Pixels */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-3.5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <CalendarDays className="h-4 w-4" />
            <span>二十四節氣 × 近 28 天能量牆</span>
          </div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            每天完成上方 15 秒微校準，方格就會自動上色；標有金邊的日期為節氣交界，幫你一眼看出自己在哪些節氣最有精力。
          </p>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {pixels.map((cell) => {
            const colorStyle = cell.score
              ? PIXEL_COLORS[cell.score]?.bg
              : "rgba(0, 0, 0, 0.045)";
            return (
              <div
                key={cell.dateKey}
                title={`${cell.dateKey}${cell.solarTermTag ? `（${cell.solarTermTag}）` : ""}：${
                  cell.score ? `${cell.score}/5` : "尚未打卡"
                }`}
                className="rounded-lg p-1.5 text-center transition border"
                style={{
                  backgroundColor: colorStyle,
                  borderColor: cell.solarTermTag ? "#b69256" : "rgba(0,0,0,0.06)",
                  color: cell.score && cell.score >= 4 ? "var(--btn-primary-text)" : "var(--text-main)",
                }}
              >
                <div className="text-[length:var(--type-meta)] font-mono leading-tight">{cell.dayLabel}</div>
                <div className="text-[11.5px] font-semibold truncate h-3.5">
                  {cell.solarTermTag ?? (cell.score ? `★${cell.score}` : "·")}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[length:var(--type-meta)] text-[var(--text-muted)]">
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4, 5].map((lv) => (
              <span key={lv} className="inline-flex items-center gap-1">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: PIXEL_COLORS[lv].bg }}
                />
                {PIXEL_COLORS[lv].label}
              </span>
            ))}
          </div>
          <span className="text-[var(--accent-gold)] font-medium">金框＝二十四節氣</span>
        </div>
      </div>

      {/* Right: Continuous-Time Carryover Inertia & EMA Quality Control */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <Activity className="h-4 w-4" />
            <span>情緒回彈速度與個人狀態追蹤</span>
          </div>
          <span className="rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)] px-2.5 py-0.5 text-[length:var(--type-meta)] font-semibold">
            {dynamics.qc.qualityBadge}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3.5">
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">低潮回彈半衰期</div>
            <div className="font-serif text-2xl font-bold text-[var(--accent-brand)] mt-0.5">
              {dynamics.recoveryHalfLifeDays} 天
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
              情緒跨日延續度 {Math.round(dynamics.dailyCarryoverPhi * 100)}%
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3.5">
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">正式校準樣本數</div>
            <div className="font-serif text-2xl font-bold text-[var(--text-main)] mt-0.5">
              {dynamics.qc.validDailyCount} 天
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
              已隔離練習樣本：{dynamics.qc.practiceCount} 筆
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1 text-xs">
          <div className="font-bold text-[var(--text-main)]">{dynamics.inertiaLabel}</div>
          <p className="text-[var(--text-muted)] leading-relaxed">{dynamics.inertiaGuidance}</p>
        </div>

        <div className="flex items-start gap-2 rounded-xl bg-[var(--bg-reading-well)] px-3.5 py-2.5 text-[13px] text-[var(--text-muted)] leading-[1.8]">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-brand)] shrink-0 mt-0.5" />
          <span>
            <strong className="text-[var(--text-main)]">防雜訊自動過濾：</strong>
            {dynamics.qc.summary}
          </span>
        </div>
      </div>
    </section>
  );
}
