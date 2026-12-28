"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { AuspiciousDayItem, UnifiedAnalysisResponse } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { PaywallGate } from "@/components/common/PaywallGate";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { DailyAlmanacDeepCard } from "@/components/panels/timing/DailyAlmanacDeepCard";
import {
  Award,
  Briefcase,
  Calendar,
  Clock,
  Coins,
  Compass,
  Filter,
  RefreshCw,
  Sparkles,
  Sun,
} from "lucide-react";

type TimingFilterId = "all" | "auspicious" | "contract" | "wealth" | "travel";

const FILTER_OPTIONS: {
  id: TimingFilterId;
  label: string;
  icon: typeof Calendar;
  pattern?: RegExp;
}[] = [
  { id: "all", label: "全部日期", icon: Calendar },
  { id: "auspicious", label: "僅看吉日", icon: Sparkles },
  { id: "contract", label: "簽約合作", icon: Briefcase, pattern: /訂盟|簽約|納采|交易|立券|會親友|嫁娶|開市/ },
  { id: "wealth", label: "求財開市", icon: Coins, pattern: /開市|交易|納財|立券|開倉|栽種/ },
  { id: "travel", label: "出行搬遷", icon: Compass, pattern: /出行|移徙|入宅|動土|安床|修造|赴任/ },
];

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTagBadgeClass(tag: AuspiciousDayItem["personalTag"]): string {
  if (tag === "上吉日") return "pill-jade";
  if (tag === "順遂日") return "pill-gold";
  if (tag === "宜低調") return "pill-cinnabar";
  return "pill-indigo";
}

function getScoreBarColor(tag: AuspiciousDayItem["personalTag"]): string {
  if (tag === "上吉日") return "bg-[var(--accent-jade)]";
  if (tag === "順遂日") return "bg-[var(--accent-gold)]";
  if (tag === "宜低調") return "bg-[var(--accent-cinnabar)]";
  return "bg-[var(--accent-indigo)]";
}

/**
 * Dedicated Standalone Page: 個人化專屬擇吉 (?tab=timing)
 * Weighted by user's Bazi XiYong/JiShen overlaid on traditional Almanac JianChu & Yi/Ji.
 */
export function AuspiciousTimingPage({
  data,
  tier,
  onUpgradeClick,
}: {
  data: UnifiedAnalysisResponse;
  tier: PlanTier;
  onUpgradeClick: () => void;
}) {
  const [startDate, setStartDate] = useState<string>(() => getTodayIso());
  const [selectedAlmanacDate, setSelectedAlmanacDate] = useState<string>(() => getTodayIso());
  const [daysCount, setDaysCount] = useState<7 | 14 | 30>(7);
  const [filterId, setFilterId] = useState<TimingFilterId>("all");
  const [timingDays, setTimingDays] = useState<AuspiciousDayItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const almanacRef = useRef<HTMLDivElement | null>(null);

  const handleInspectAlmanacDay = (targetDate: string, scrollIntoView = false) => {
    setSelectedAlmanacDate(targetDate);
    if (scrollIntoView && almanacRef.current) {
      almanacRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const xiYong = data.bazi.dayMaster.xiYong;
  const jiShen = data.bazi.dayMaster.jiShen;
  const xiYongKey = xiYong.join(",");
  const jiShenKey = jiShen.join(",");

  const fetchTiming = useCallback(
    async (targetDate: string, targetDays: 7 | 14 | 30) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      setLoading(true);
      setErrorMsg(null);
      try {
        const res = await fetch("/api/compat-timing", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            action: "timing",
            startDate: targetDate,
            xiYong,
            jiShen,
            days: targetDays,
          }),
        });
        if (!res.ok) {
          throw new Error("擇吉排算請求失敗，請稍後重試。");
        }
        const json = await res.json();
        setTimingDays(Array.isArray(json.days) ? json.days : []);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setErrorMsg(err instanceof Error ? err.message : "排算時發生異常，請重試。");
      } finally {
        if (abortRef.current === controller) {
          setLoading(false);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [xiYongKey, jiShenKey]
  );

  useEffect(() => {
    fetchTiming(startDate, daysCount);
    return () => {
      abortRef.current?.abort();
    };
  }, [startDate, daysCount, fetchTiming]);

  const bestDay = useMemo(() => {
    if (!timingDays || timingDays.length === 0) return null;
    return timingDays.reduce((best, cur) =>
      cur.personalScore > best.personalScore ? cur : best
    );
  }, [timingDays]);

  const stats = useMemo(() => {
    const counts = { top: 0, good: 0, steady: 0, low: 0 };
    if (!timingDays) return counts;
    for (const d of timingDays) {
      if (d.personalTag === "上吉日") counts.top += 1;
      else if (d.personalTag === "順遂日") counts.good += 1;
      else if (d.personalTag === "平穩日") counts.steady += 1;
      else counts.low += 1;
    }
    return counts;
  }, [timingDays]);

  const filteredDays = useMemo(() => {
    if (!timingDays) return [];
    if (filterId === "all") return timingDays;
    if (filterId === "auspicious") {
      return timingDays.filter((d) => d.personalTag === "上吉日" || d.personalTag === "順遂日");
    }
    const opt = FILTER_OPTIONS.find((f) => f.id === filterId);
    if (!opt?.pattern) return timingDays;
    return timingDays.filter((d) => d.yi.some((item) => opt.pattern!.test(item)));
  }, [timingDays, filterId]);

  const handleResetToday = () => {
    const today = getTodayIso();
    setStartDate(today);
    setSelectedAlmanacDate(today);
    setFilterId("all");
  };

  return (
    <div className="space-y-5 animate-tab-enter">
      <SongFolioHero
          backdropMotif="fengshui"
        eyebrow="05 · PERSONALIZED AUSPICIOUS TIMING"
        sealLabel="卷十五・專屬擇吉"
        title="個人化專屬擇吉・黃曆喜用加權"
        subtitle="結合本命八字喜忌與老黃曆建除十二神，篩選專屬簽約、上線與出行吉日。"
        icon={<Calendar className="w-4 h-4 tone-gold" />}
        actions={
          <InfoExplainer
            compact
            label="擇吉要訣"
            title="個人化擇日擇時計算原則"
            summary="傳統通書黃曆為大眾通用指標；本工坊進一步疊加你個人的八字喜用五行與忌神，篩出對你本人最順風的行動日期與三個黃金時段。"
            details={[
              "若當日干支五行落入你的喜用神且逢建除吉星（如成日、開日、滿日、定日），綜合評分會顯著提升為「上吉日」。",
              "「宜低調」不代表諸事不宜，而是建議將重要談判、簽約或高風險決策改期，當日適合內部整理、盤點與靜心規劃。",
              "若需鎖定特定行動（如簽約合作、求財開市、出行搬遷），可使用下方場景篩選快速定位最佳窗口。",
            ]}
          />
        }
        tags={
          <>
            <span className="tier-tag-static pill-gold font-semibold">
              日主：{data.bazi.dayMaster.gan}（{data.bazi.dayMaster.element} · {data.bazi.dayMaster.strengthLabel}）
            </span>
            <span className="tier-tag-static pill-jade font-semibold">
              本命喜用：{xiYong.join("、")}
            </span>
            <span className="tier-tag-static pill-cinnabar font-semibold">
              宜避忌神：{jiShen.join("、")}
            </span>
          </>
        }
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <label className="space-y-1">
              <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">起始日期</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  if (e.target.value) {
                    setStartDate(e.target.value);
                    setSelectedAlmanacDate(e.target.value);
                  }
                }}
                className="mingli-field px-3 py-1.5 rounded-lg text-xs font-medium"
              />
            </label>

            <div className="space-y-1">
              <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">排算區間</span>
              <div className="segmented-track inline-flex rounded-lg p-0.5 text-xs">
                {([7, 14, 30] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDaysCount(n)}
                    className={`px-3 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                      daysCount === n
                        ? "surface-card text-[var(--text-main)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    未來 {n} 日
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetToday}
              className="px-3 py-1.5 rounded-lg surface-elevated text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
            >
              回到今日
            </button>
            <button
              type="button"
              onClick={() => fetchTiming(startDate, daysCount)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              {loading ? "排算中..." : "重新排算"}
            </button>
          </div>
        </div>
      </SongFolioHero>

      <div ref={almanacRef} className="space-y-2 scroll-mt-20">
        {selectedAlmanacDate !== startDate && (
          <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl surface-elevated border border-[var(--accent-gold)]/35 text-xs">
            <span className="text-[var(--text-secondary)]">
              目前深度黃曆正同步檢視你點選的日期：<strong className="tone-gold font-mono">{selectedAlmanacDate}</strong>
            </span>
            <button
              type="button"
              onClick={() => setSelectedAlmanacDate(startDate)}
              className="px-2.5 py-1 rounded-lg surface-card text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] hover:tone-gold transition-colors cursor-pointer shrink-0"
            >
              切回起始日（{startDate}）
            </button>
          </div>
        )}
        <DailyAlmanacDeepCard dateStr={selectedAlmanacDate} userZodiac={data.bazi.zodiac} />
      </div>

      <PaywallGate
        tier={tier}
        feature="compat_and_timing"
        title="解鎖「個人化專屬擇吉」與 14 日行動窗口"
        description="將你的八字喜用神與忌神權重疊加至傳統黃曆建除十二神與宜忌，精準挑出未來 7 至 14 天最適合簽約、發表、求財與出行的黃金日與每日 3 個專屬吉時。"
        bullets={[
          "依你專屬喜用神（" + xiYong.join("、") + "）加權計算每日個人能量狀態與評級",
          "支援自選起始日期、7 日／14 日區間與五大實戰場景（簽約、開市、出行等）篩選",
          "自動標記期間最佳黃金日與每日 3 個最適合你的專屬行動吉時段",
        ]}
        onUpgradeClick={onUpgradeClick}
      >
        <div className="space-y-5">
          {errorMsg && (
            <div className="editorial-callout callout-cinnabar rounded-xl p-4 flex items-center justify-between gap-3 text-xs">
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => fetchTiming(startDate, daysCount)}
                className="px-3 py-1 rounded-lg surface-card font-semibold cursor-pointer"
              >
                重試
              </button>
            </div>
          )}

          {loading && !timingDays && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="surface-card rounded-xl p-4 h-44 skeleton-shimmer" />
              ))}
            </div>
          )}

          {bestDay && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Best Day Spotlight */}
              <div className="lg:col-span-8 antique-frame archival-corner-frame rounded-xl p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="editorial-eyebrow flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 tone-gold" />
                      PERIOD GOLDEN WINDOW · 期間首選黃金日
                    </div>
                    <h4 className="font-serif-editorial text-base sm:text-lg font-bold tracking-[0.04em] flex items-center gap-2 flex-wrap">
                      <span>
                        {bestDay.date}（{bestDay.weekday}）
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold ${getTagBadgeClass(bestDay.personalTag)}`}>
                        {bestDay.personalTag}
                      </span>
                    </h4>
                    <p className="text-xs text-[var(--text-muted)]">
                      農曆 {bestDay.lunarDate} ｜ 干支 {bestDay.dayGanZhi}（{bestDay.dayElement}） ｜ 建除 {bestDay.jianChu}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-[length:var(--type-meta)] tracking-[0.12em] text-[var(--text-muted)] uppercase">
                      個人契合分
                    </div>
                    <div className="font-serif-editorial text-2xl sm:text-3xl font-bold tone-jade leading-none mt-0.5">
                      {bestDay.personalScore}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="reading-well rounded-lg p-3 space-y-1">
                    <div className="tone-jade font-semibold text-[length:var(--type-meta)]">當日所宜</div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      {bestDay.yi.join("、") || "平常行事、穩健推進"}
                    </p>
                  </div>
                  <div className="reading-well rounded-lg p-3 space-y-1">
                    <div className="tone-cinnabar font-semibold text-[length:var(--type-meta)]">當日所忌</div>
                    <p className="leading-relaxed text-[var(--text-secondary)]">
                      {bestDay.ji.join("、") || "無重大禁忌"}
                    </p>
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 font-semibold tone-gold">
                      <Clock className="w-3.5 h-3.5" />
                      專屬行動吉時：
                    </span>
                    {bestDay.bestHours.map((hr) => (
                      <span key={hr} className="px-2.5 py-0.5 rounded-md pill-gold font-semibold text-[length:var(--type-meta)]">
                        {hr}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleInspectAlmanacDay(bestDay.date, true)}
                    className={`px-3 py-1.5 rounded-lg text-[length:var(--type-meta)] font-semibold transition-colors cursor-pointer shrink-0 ${
                      selectedAlmanacDate === bestDay.date
                        ? "pill-gold"
                        : "surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {selectedAlmanacDate === bestDay.date ? "已開啟此日深度黃曆" : "查看此日深度黃曆"}
                  </button>
                </div>
              </div>

              {/* Distribution Summary */}
              <div className="lg:col-span-4 surface-card rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <div className="editorial-eyebrow flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 tone-gold" />
                    WINDOW OVERVIEW
                  </div>
                  <h5 className="font-serif-editorial font-bold text-sm">
                    {daysCount} 日氣場分布概覽
                  </h5>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">上吉日</div>
                    <div className="font-serif-editorial text-xl font-bold tone-jade mt-0.5">{stats.top} 天</div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">順遂日</div>
                    <div className="font-serif-editorial text-xl font-bold tone-gold mt-0.5">{stats.good} 天</div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">平穩日</div>
                    <div className="font-serif-editorial text-xl font-bold tone-indigo mt-0.5">{stats.steady} 天</div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">宜低調</div>
                    <div className="font-serif-editorial text-xl font-bold tone-cinnabar mt-0.5">{stats.low} 天</div>
                  </div>
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                  重要簽約、發表與對外談判建議優先排在「上吉日／順遂日」的專屬吉時；「宜低調」日則適合盤點與沉澱。
                </p>
              </div>
            </div>
          )}

          {/* Scene Filter Strip */}
          {timingDays && timingDays.length > 0 && (
            <div className="surface-card rounded-xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                <span className="inline-flex items-center gap-1 text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] mr-1">
                  <Filter className="w-3.5 h-3.5" />
                  場景篩選
                </span>
                {FILTER_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = filterId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFilterId(opt.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1 rounded-lg text-xs font-semibold shrink-0 whitespace-nowrap touch-manipulation transition-colors cursor-pointer ${
                        active
                          ? "pill-gold"
                          : "surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                顯示 <strong className="text-[var(--text-main)]">{filteredDays.length}</strong> / {timingDays.length} 日
              </span>
            </div>
          )}

          {/* Daily Calendar Cards */}
          {timingDays && filteredDays.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {filteredDays.map((d) => {
                const isBest = bestDay?.date === d.date;
                const isTop = d.personalTag === "上吉日";
                const isSelectedAlmanac = selectedAlmanacDate === d.date;
                const scoreWidth = Math.max(12, Math.min(100, d.personalScore));
                return (
                  <article
                    key={d.date}
                    onClick={() => handleInspectAlmanacDay(d.date, false)}
                    className={`${
                      isTop ? "antique-frame" : "surface-card"
                    } ${
                      isSelectedAlmanac ? "ring-2 ring-[var(--accent-gold)]/70" : "hover:border-[var(--accent-gold)]/45"
                    } rounded-xl p-4 flex flex-col justify-between gap-3 text-xs transition-all cursor-pointer`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5 flex-wrap">
                            <span>{d.date}</span>
                            <span className="text-xs font-normal text-[var(--text-muted)]">({d.weekday})</span>
                            {isBest && (
                              <span className="tag-slip text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold">
                                期間首選
                              </span>
                            )}
                          </div>
                          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                            農曆 {d.lunarDate} ｜ {d.dayGanZhi}({d.dayElement}) · {d.jianChu}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-md font-semibold text-xs shrink-0 ${getTagBadgeClass(
                            d.personalTag
                          )}`}
                        >
                          {d.personalTag} · {d.personalScore}
                        </span>
                      </div>

                      <div className="h-1.5 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${getScoreBarColor(d.personalTag)}`}
                          style={{ width: `${scoreWidth}%` }}
                        />
                      </div>

                      <div className="space-y-1.5 pt-0.5">
                        <div className="text-[13px] leading-[1.8]">
                          <span className="tone-jade font-bold mr-1">宜</span>
                          <span className="text-[var(--text-secondary)]">
                            {d.yi.join("、") || "平常行事"}
                          </span>
                        </div>
                        <div className="text-[13px] leading-[1.8]">
                          <span className="tone-cinnabar font-bold mr-1">忌</span>
                          <span className="text-[var(--text-muted)]">
                            {d.ji.join("、") || "無大忌"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-semibold tone-gold flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          個人吉時
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleInspectAlmanacDay(d.date, true);
                          }}
                          className={`text-xs font-semibold px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                            isSelectedAlmanac
                              ? "pill-gold"
                              : "text-[var(--text-muted)] hover:tone-gold"
                          }`}
                        >
                          {isSelectedAlmanac ? "黃曆檢視中" : "看深度黃曆"}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {d.bestHours.map((hr) => (
                          <span
                            key={hr}
                            className="px-2 py-0.5 rounded-md surface-elevated text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {hr}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {timingDays && filteredDays.length === 0 && (
            <div className="surface-card rounded-xl p-6 text-center space-y-2.5">
              <p className="text-sm font-semibold text-[var(--text-main)]">
                這一格先空著，換個範圍看看，好日子常在旁邊
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                建議切換為「未來 14 日」擴大搜尋窗口，或檢視全部日期與個人吉時。
              </p>
              <div className="flex items-center justify-center gap-2 pt-1">
                {daysCount === 7 && (
                  <button
                    type="button"
                    onClick={() => setDaysCount(14)}
                    className="px-3.5 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
                  >
                    切換至未來 14 日
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFilterId("all")}
                  className="px-3.5 py-1.5 rounded-lg surface-elevated text-xs font-semibold cursor-pointer"
                >
                  顯示全部日期
                </button>
              </div>
            </div>
          )}
        </div>
      </PaywallGate>
    </div>
  );
}
