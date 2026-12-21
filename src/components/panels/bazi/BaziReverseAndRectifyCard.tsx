"use client";

import React, { useMemo, useState } from "react";
import { CalendarSearch, Clock3, Compass, Search } from "lucide-react";
import type { BaziResult } from "@/lib/types";
import {
  rectifyBirthShichenByEvents,
  resolveSolarDatesFromFourPillars,
} from "@/lib/engines/baziReverseAndRectifyEngine";

export function BaziReverseAndRectifyCard({ bazi }: { bazi: BaziResult }) {
  const [toolTab, setToolTab] = useState<"reverse" | "rectify">("reverse");

  // Tab 1: Four-Pillar Reverse Date Lookup (pre-filled with current chart's 4 pillars)
  const [yearGZ, setYearGZ] = useState(bazi.pillars[0]?.ganZhi || "辛未");
  const [monthGZ, setMonthGZ] = useState(bazi.pillars[1]?.ganZhi || "戊戌");
  const [dayGZ, setDayGZ] = useState(bazi.pillars[2]?.ganZhi || "丁酉");
  const [hourGZ, setHourGZ] = useState(bazi.pillars[3]?.ganZhi || "癸卯");

  // Tab 2: 12-Shichen Event Rectifier (derived from current chart solar date)
  const defaultDate = useMemo(() => {
    const raw = bazi.trueSolar?.civilTime || "";
    const m = raw.match(/^(\d{4}-\d{2}-\d{2})/);
    return m ? m[1] : "1991-10-18";
  }, [bazi.trueSolar?.civilTime]);

  const [rectifyDate, setRectifyDate] = useState(defaultDate);
  const [rectifyGender, setRectifyGender] = useState<"male" | "female">(
    "male"
  );
  const [eventYearsInput, setEventYearsInput] = useState("2020, 2024");
  const [hasRunRectify, setHasRunRectify] = useState(false);

  const reverseResult = useMemo(
    () =>
      resolveSolarDatesFromFourPillars({
        yearGZ,
        monthGZ,
        dayGZ,
        hourGZ,
        startYear: 1900,
        endYear: 2100,
      }),
    [yearGZ, monthGZ, dayGZ, hourGZ]
  );

  const rectifyReport = useMemo(() => {
    if (!hasRunRectify) return null;
    const years = eventYearsInput
      .split(/[,，、\s]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n >= 1920 && n <= 2100);
    return rectifyBirthShichenByEvents({
      date: rectifyDate,
      gender: rectifyGender,
      eventYears: years,
    });
  }, [hasRunRectify, rectifyDate, rectifyGender, eventYearsInput]);

  return (
    <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/80">
        <div className="space-y-1">
          <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5">
            <Compass className="w-4 h-4 tone-gold shrink-0" />
            四柱反推公曆 × 十二時辰往事定盤器
          </h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            融合確定性曆法反查與八字×紫微雙盤時辰校驗，支援「已知四柱查公曆」與「未知時辰以重大年份比對 12 時辰」。
          </p>
        </div>

        <div className="inline-flex p-0.5 rounded-[3px] segmented-track gap-0.5 text-xs shrink-0">
          <button
            type="button"
            onClick={() => setToolTab("reverse")}
            className={`px-2.5 py-1.5 rounded-[4px] font-bold whitespace-nowrap cursor-pointer transition-all inline-flex items-center gap-1.5 ${
              toolTab === "reverse"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <CalendarSearch className="w-3.5 h-3.5 shrink-0" />
            <span>四柱反推公曆</span>
          </button>
          <button
            type="button"
            onClick={() => setToolTab("rectify")}
            className={`px-2.5 py-1.5 rounded-[4px] font-bold whitespace-nowrap cursor-pointer transition-all inline-flex items-center gap-1.5 ${
              toolTab === "rectify"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Clock3 className="w-3.5 h-3.5 shrink-0" />
            <span>往事定盤器</span>
          </button>
        </div>
      </div>

      {toolTab === "reverse" ? (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { label: "年柱", val: yearGZ, set: setYearGZ },
              { label: "月柱", val: monthGZ, set: setMonthGZ },
              { label: "日柱", val: dayGZ, set: setDayGZ },
              { label: "時柱", val: hourGZ, set: setHourGZ },
            ].map((f) => (
              <label key={f.label} className="space-y-1 block">
                <span className="text-xs font-bold text-[var(--text-muted)]">{f.label}</span>
                <input
                  type="text"
                  maxLength={2}
                  value={f.val}
                  onChange={(e) => f.set(e.target.value)}
                  className="w-full px-3 py-1.5 rounded-[4px] text-sm font-serif-editorial font-bold surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-gold)]"
                />
              </label>
            ))}
          </div>

          <div
            className={`rounded-[3px] px-3.5 py-2.5 border leading-relaxed ${
              reverseResult.isValidCombination
                ? "surface-elevated border-[var(--border-subtle)] text-[var(--text-main)]"
                : "bg-[var(--accent-cinnabar)]/[0.04] border-[var(--accent-cinnabar)]/30 tone-cinnabar"
            }`}
          >
            {reverseResult.validationNote}
          </div>

          {reverseResult.matches.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {reverseResult.matches.map((m) => (
                <div
                  key={`${m.solarDate}-${m.shichenLabel}`}
                  className="rounded-[3px] px-3 py-2.5 surface-elevated border border-[var(--border-subtle)] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="font-mono text-sm text-[var(--text-main)]">
                      {m.solarDate}
                    </strong>
                    <span className="tag-slip pill-gold font-bold">
                      {m.shichenLabel} · {m.timeRange}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    農曆：{m.lunarDate}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
            <label className="space-y-1 block">
              <span className="text-xs font-bold text-[var(--text-muted)]">公曆出生日期</span>
              <input
                type="date"
                value={rectifyDate}
                onChange={(e) => setRectifyDate(e.target.value)}
                className="w-full px-3 py-1.5 rounded-[4px] text-xs surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)]"
              />
            </label>
            <label className="space-y-1 block">
              <span className="text-xs font-bold text-[var(--text-muted)]">性別</span>
              <select
                value={rectifyGender}
                onChange={(e) => setRectifyGender(e.target.value === "female" ? "female" : "male")}
                className="w-full px-3 py-1.5 rounded-[4px] text-xs surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)]"
              >
                <option value="male">乾造（男）</option>
                <option value="female">坤造（女）</option>
              </select>
            </label>
            <label className="space-y-1 block">
              <span className="text-xs font-bold text-[var(--text-muted)]">重大往事年份（逗號分隔）</span>
              <input
                type="text"
                value={eventYearsInput}
                onChange={(e) => setEventYearsInput(e.target.value)}
                placeholder="例如：2018, 2022, 2025"
                className="w-full px-3 py-1.5 rounded-[4px] text-xs surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)]"
              />
            </label>
            <button
              type="button"
              onClick={() => setHasRunRectify(true)}
              className="px-3.5 py-2 rounded-[4px] btn-imperial font-bold cursor-pointer inline-flex items-center justify-center gap-1.5 active:scale-95"
            >
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span>掃描 12 時辰對照</span>
            </button>
          </div>

          {rectifyReport && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 max-h-[420px] overflow-y-auto pr-1">
              {[...rectifyReport.candidates]
                .sort((a, b) => b.totalSignalScore - a.totalSignalScore)
                .map((c) => (
                  <div
                    key={c.zhi}
                    className="rounded-[3px] p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <strong className="font-serif-editorial text-sm text-[var(--text-main)]">
                          {c.label}（{c.timeRange}）
                        </strong>
                        <span className="tag-slip pill-indigo font-bold">
                          時柱 {c.hourPillar} · {c.hourTenGod}
                        </span>
                        {c.hasDayMasterRootInHour && (
                          <span className="tag-slip pill-jade font-bold">時支通根</span>
                        )}
                      </div>
                      {rectifyReport.eventYears.length > 0 && (
                        <span className="tag-metric pill-gold">
                          往事引動 {c.totalSignalScore}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      紫微命宮：<strong>{c.ziweiMingBranch}宮</strong>（{c.ziweiFiveElementsClass}）·{" "}
                      {c.ziweiMingStars.join("、") || "空宮"}
                    </div>
                    {c.hourRelations.length > 0 && (
                      <div className="text-xs text-[var(--text-muted)]">
                        時支原局互動：{c.hourRelations.join("、")}
                      </div>
                    )}
                    {c.eventSignals.length > 0 && (
                      <div className="pt-1.5 border-t border-[var(--border-subtle)]/60 space-y-1">
                        {c.eventSignals.map((sig) => (
                          <div key={sig.year} className="text-xs text-[var(--text-secondary)] leading-relaxed">
                            <strong className="font-mono tone-gold">{sig.year} {sig.yearGanZhi}：</strong>
                            {sig.hourPillarCollision} ｜ 紫微{sig.ziweiYearlyPalace}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
