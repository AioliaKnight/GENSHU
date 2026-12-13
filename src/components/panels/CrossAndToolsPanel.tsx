"use client";

import React, { useEffect, useState } from "react";
import type {
  AuspiciousDayItem,
  BirthInput,
  CompatibilityResult,
  FengShuiAnnualPalace,
  UnifiedAnalysisResponse,
} from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { PaywallGate } from "@/components/common/PaywallGate";
import { FengShuiLuopan } from "@/components/panels/FengShuiLuopan";
import { QimenStudioPanel } from "@/components/panels/QimenStudioPanel";
import { YangzhaiGuaCard } from "@/components/panels/fengshui/YangzhaiGuaCard";
import { Calendar, Compass, Grid3X3, HeartHandshake, Sparkles } from "lucide-react";

export { CrossVerificationPanel } from "./CrossVerificationPanel";

export function CompatAndTimingPanel({
  primaryInput,
  data,
  tier,
  onUpgradeClick,
  savedProfiles = [],
}: {
  primaryInput: BirthInput;
  data: UnifiedAnalysisResponse;
  tier: PlanTier;
  onUpgradeClick: () => void;
  savedProfiles?: { id: string; name: string; date: string; time?: string; gender: "male" | "female" }[];
}) {
  const [partnerDate, setPartnerDate] = useState("1994-05-18");
  const [partnerTime, setPartnerTime] = useState("10:30");
  const [partnerGender, setPartnerGender] = useState<"male" | "female">(
    primaryInput.gender === "male" ? "female" : "male"
  );
  const [compat, setCompat] = useState<CompatibilityResult | null>(null);
  const [timingDays, setTimingDays] = useState<AuspiciousDayItem[] | null>(null);
  const [loadingCompat, setLoadingCompat] = useState(false);
  const [loadingTiming, setLoadingTiming] = useState(false);
  const [toolsSubTab, setToolsSubTab] = useState<"luopan" | "qimen_studio" | "compat_timing">("luopan");
  const fengShui = data.fengShui;
  const defaultProsperityDir: FengShuiAnnualPalace["direction"] =
    fengShui?.palaces.find((p) => p.starNumber === 9)?.direction || "東南";
  const [selectedPalaceDir, setSelectedPalaceDir] = useState<FengShuiAnnualPalace["direction"]>(
    defaultProsperityDir
  );

  useEffect(() => {
    const saved = readStorage<{ date: string; time: string; gender: "male" | "female" } | null>(
      STORAGE_KEYS.COMPAT_PARTNER,
      null
    );
    if (saved?.date && saved?.time) {
      setPartnerDate(saved.date);
      setPartnerTime(saved.time);
      setPartnerGender(saved.gender === "male" ? "male" : "female");
    }
  }, []);

  const updatePartner = (next: { date?: string; time?: string; gender?: "male" | "female" }) => {
    const d = next.date ?? partnerDate;
    const t = next.time ?? partnerTime;
    const g = next.gender ?? partnerGender;
    if (next.date !== undefined) setPartnerDate(d);
    if (next.time !== undefined) setPartnerTime(t);
    if (next.gender !== undefined) setPartnerGender(g);
    writeStorage(STORAGE_KEYS.COMPAT_PARTNER, { date: d, time: t, gender: g });
  };

  const runCompat = async () => {
    setLoadingCompat(true);
    try {
      const res = await fetch("/api/compat-timing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "compatibility",
          personA: primaryInput,
          personB: {
            date: partnerDate,
            time: partnerTime,
            gender: partnerGender,
            longitude: primaryInput.longitude,
            timezoneOffset: primaryInput.timezoneOffset,
          },
        }),
      });
      if (res.ok) setCompat(await res.json());
    } finally {
      setLoadingCompat(false);
    }
  };

  const runTiming = async () => {
    setLoadingTiming(true);
    try {
      const res = await fetch("/api/compat-timing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "timing",
          startDate: new Date().toISOString().slice(0, 10),
          xiYong: data.bazi.dayMaster.xiYong,
          jiShen: data.bazi.dayMaster.jiShen,
          days: 7,
        }),
      });
      if (res.ok) {
        const j = await res.json();
        setTimingDays(j.days);
      }
    } finally {
      setLoadingTiming(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Clean 3-Tab Pill Switcher: Luopan × Qimen Nine-Palace Studio × Compat/Timing */}
      <div className="inline-flex flex-wrap p-1 rounded-xl surface-card border border-[var(--border-subtle)] gap-1 w-full sm:w-auto">
        <button
          type="button"
          onClick={() => setToolsSubTab("luopan")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
            toolsSubTab === "luopan"
              ? "btn-imperial shadow-xs"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          實景八卦奇門羅盤
        </button>
        <button
          type="button"
          onClick={() => setToolsSubTab("qimen_studio")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
            toolsSubTab === "qimen_studio"
              ? "btn-imperial shadow-xs"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
          奇門遁甲九宮占決
        </button>
        <button
          type="button"
          onClick={() => setToolsSubTab("compat_timing")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
            toolsSubTab === "compat_timing"
              ? "btn-imperial shadow-xs"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
          八字合盤 × 7日擇吉
        </button>
      </div>

      {toolsSubTab === "luopan" ? (
        <div className="space-y-4 animate-tab-enter">
          {/* Unified Minimalist Luopan × Qimen × 12-Shichen Command Card */}
          {fengShui && (
            <section className="surface-card rounded-3xl p-4 sm:p-6">
              <FengShuiLuopan
                fengShui={fengShui}
                selectedDirection={selectedPalaceDir}
                onSelectDirection={setSelectedPalaceDir}
                xiYong={data.bazi.dayMaster.xiYong}
                jiShen={data.bazi.dayMaster.jiShen}
              />
            </section>
          )}

          {/* Quiet Collapsible Birth-Hour Qimen Reference Strip with Quick Link to Full 9-Palace Workbench */}
          <details className="surface-card rounded-2xl px-4 py-3 text-xs group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-2 font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]">
              <span className="flex items-center gap-2 min-w-0">
                <Compass className="w-3.5 h-3.5 tone-gold shrink-0" />
                <span className="truncate">
                  原局出生時家奇門：{data.qimen.dunType}{data.qimen.juNumber}局 · 值使{data.qimen.zhiShiDoor.split("（")[0]} · 本命利方 {data.qimen.auspiciousDirection}
                </span>
              </span>
              <span className="text-[10.5px] tone-gold shrink-0 group-open:hidden">詳解</span>
              <span className="text-[10.5px] tone-gold shrink-0 hidden group-open:inline">收合</span>
            </summary>
            <div className="mt-2.5 pt-2.5 border-t border-[var(--border-subtle)] space-y-2">
              <p className="text-xs leading-relaxed text-[var(--text-main)]/90">
                {data.qimen.strategyNote}
              </p>
              <button
                type="button"
                onClick={() => setToolsSubTab("qimen_studio")}
                className="px-3 py-1.5 rounded-lg pill-indigo text-[11px] font-bold cursor-pointer hover:opacity-90"
              >
                開啟完整奇門遁甲九宮占決盤（主客生剋・擊刑門迫・81剋應）→
              </button>
            </div>
          </details>
          <YangzhaiGuaCard />
        </div>
      ) : toolsSubTab === "qimen_studio" ? (
        <div className="animate-tab-enter">
          <QimenStudioPanel bazi={data.bazi} />
        </div>
      ) : (
        <div className="space-y-5 animate-tab-enter">
          <InfoExplainer
            title="雙人八字合盤配對與未來 7 日個人化擇吉指南"
            summary="將你的八字喜用神用來評估伴侶／商業合夥人的五行互補度，並挑出未來 7 天最適合簽約、發表與行動的專屬吉日吉時。"
            details={[
              "雙人合盤不只看感情，也非常適合檢視創業合夥人：若對方最旺五行正好補益你的喜用神，合作往往事半功倍。",
              "個人化擇日擇時會把你的八字喜用神權重疊加在建除十二神與黃曆宜忌上，算出專屬於你的每日吉凶分與吉時。",
            ]}
          />

          {/* Western Astro Snapshot */}
          <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h4 className="font-bold text-sm sm:text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
              西洋占星流年速覽
            </h4>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg pill-gold font-bold">
                太陽 {data.western.sunSign}（{data.western.sunElement}·{data.western.modality}）
              </span>
              <span className="px-2.5 py-1 rounded-lg surface-elevated">上升 {data.western.ascendantApprox}</span>
            </div>
            <p className="text-sm">{data.western.keyTrait}</p>
            <p className="text-xs text-[var(--text-muted)]">{data.western.transitNote}</p>
          </div>

          {/* Pro Commercial Gate: Dual Compatibility & Personalized 7-Day Timing */}
      <PaywallGate
        tier={tier}
        feature="compat_and_timing"
        title="解鎖「雙人八字合盤配對」與「未來 7 日專屬擇吉」"
        description="計算伴侶或商業合夥人的五行互補與日柱合沖，並依你的專屬喜用神挑出本週最佳簽約、發表與行動吉日吉時。"
        bullets={[
          "雙人五行互補評分＋天干五合／地支六合六沖完整分析",
          "依你專屬喜用神（" + data.bazi.dayMaster.xiYong.join("、") + "）加權計算每日吉凶分數",
          "自動標出每日 3 個最適合你的專屬行動吉時段",
        ]}
        onUpgradeClick={onUpgradeClick}
      >
        <div className="space-y-5">
          <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
            <h4 className="font-bold text-sm sm:text-base flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 text-[var(--accent-gold)]" />
              東西三脈雙人合盤（八字喜用 × 紫微四化互飛 × 西洋比較盤）
            </h4>
            {savedProfiles.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-[var(--text-muted)] font-semibold">從本機命造庫快速帶入對象：</span>
                {savedProfiles.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() =>
                      updatePartner({
                        date: p.date,
                        time: p.time || "12:00",
                        gender: p.gender,
                      })
                    }
                    className="px-2.5 py-1 rounded-lg surface-elevated hover:border-[var(--border-strong)] border border-[var(--border-subtle)] font-semibold cursor-pointer active:scale-95"
                  >
                    {p.name}（{p.date}）
                  </button>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div className="space-y-1">
                <label className="text-xs text-[var(--text-muted)]">對象出生日期（陽曆）</label>
                <input
                  type="date"
                  value={partnerDate}
                  onChange={(e) => updatePartner({ date: e.target.value })}
                  className="w-full rounded-xl px-3 py-2 text-sm surface-elevated"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[var(--text-muted)]">出生時間</label>
                <input
                  type="time"
                  value={partnerTime}
                  onChange={(e) => updatePartner({ time: e.target.value })}
                  className="w-full rounded-xl px-3 py-2 text-sm surface-elevated"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs text-[var(--text-muted)]">對象性別</label>
                <select
                  value={partnerGender}
                  onChange={(e) => updatePartner({ gender: e.target.value as "male" | "female" })}
                  className="w-full rounded-xl px-3 py-2 text-sm surface-elevated"
                >
                  <option value="female">女命（坤造）</option>
                  <option value="male">男命（乾造）</option>
                </select>
              </div>
              <button
                type="button"
                onClick={runCompat}
                disabled={loadingCompat}
                className="py-2.5 px-4 rounded-xl btn-imperial font-extrabold text-sm cursor-pointer disabled:opacity-50"
              >
                {loadingCompat ? "合盤運算中..." : "計算雙人合盤"}
              </button>
            </div>

            {compat && (
              <div className="surface-elevated rounded-xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-base font-bold">
                    合盤總評：<span className="text-2xl tone-gold">{compat.score}</span> 分 ·{" "}
                    <span className="tone-jade">{compat.grade}</span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    五行互補 {compat.elementComplementScore} 分｜日柱契合 {compat.pillarHarmonyScore} 分
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="surface-card rounded-lg p-3 space-y-1">
                    <div className="font-bold tone-jade">共振亮點</div>
                    {compat.highlights.map((h, i) => (
                      <p key={i}>• {h}</p>
                    ))}
                  </div>
                  <div className="surface-card rounded-lg p-3 space-y-1">
                    <div className="font-bold tone-ochre">磨合提醒</div>
                    {compat.cautions.map((c, i) => (
                      <p key={i}>• {c}</p>
                    ))}
                  </div>
                </div>
                {compat.overallAdvice && (
                  <div className="surface-card rounded-lg p-3 text-xs leading-relaxed border border-[var(--border-subtle)]">
                    <span className="font-bold tone-gold">三脈總評建議：</span>
                    {compat.overallAdvice}
                  </div>
                )}
                {compat.ziweiMutualSiHua && (
                  <div className="surface-card rounded-lg p-3 space-y-2 text-xs border border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold tone-cinnabar">
                        紫微雙盤四化互飛（{compat.ziweiMutualSiHua.score}分）
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        甲命宮：{compat.ziweiMutualSiHua.aMingStars} ｜ 乙命宮：{compat.ziweiMutualSiHua.bMingStars}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <div className="font-semibold text-[var(--text-main)]">甲盤飛化 → 乙盤</div>
                        {compat.ziweiMutualSiHua.aToB.map((n, i) => (
                          <p key={i} className="text-[var(--text-muted)] leading-relaxed">• {n}</p>
                        ))}
                      </div>
                      <div className="space-y-1">
                        <div className="font-semibold text-[var(--text-main)]">乙盤飛化 → 甲盤</div>
                        {compat.ziweiMutualSiHua.bToA.map((n, i) => (
                          <p key={i} className="text-[var(--text-muted)] leading-relaxed">• {n}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {compat.westernSynastry && (
                  <div className="surface-card rounded-lg p-3 space-y-2 text-xs border border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold tone-indigo">
                        西洋比較盤 Synastry（{compat.westernSynastry.score}分）
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        甲：{compat.westernSynastry.aSunMoon} ｜ 乙：{compat.westernSynastry.bSunMoon}
                      </span>
                    </div>
                    <p className="text-[var(--text-muted)]">{compat.westernSynastry.summary}</p>
                    {compat.westernSynastry.aspects.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {compat.westernSynastry.aspects.map((asp, i) => (
                          <div key={i} className="rounded-lg surface-elevated px-2.5 py-1.5 text-[11px]">
                            <span className="font-bold text-[var(--text-main)]">
                              甲{asp.planetA}×乙{asp.planetB} {asp.type}
                            </span>
                            <span className="text-[var(--text-muted)]">（{asp.orb}°）</span>
                            <div className="text-[var(--text-muted)] mt-0.5">{asp.meaning}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-sm sm:text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                  未來七日個人化擇日擇時（喜用神：{data.bazi.dayMaster.xiYong.join("、")}）
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  結合老黃曆建除十二神、宜忌與個人八字喜忌自動評分，挑出最適合簽約、上線與重要決策的吉日吉時。
                </p>
              </div>
              <button
                type="button"
                onClick={runTiming}
                disabled={loadingTiming}
                className="py-2 px-4 rounded-xl btn-imperial font-extrabold text-xs cursor-pointer disabled:opacity-50"
              >
                {loadingTiming ? "排算中..." : "生成未來 7 日擇吉表"}
              </button>
            </div>

            {timingDays && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {timingDays.map((d) => (
                  <div key={d.date} className="surface-elevated rounded-xl p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold">
                        {d.date} ({d.weekday})
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          d.personalTag === "上吉日"
                            ? "pill-jade"
                            : d.personalTag === "宜低調"
                            ? "pill-cinnabar"
                            : "pill-gold"
                        }`}
                      >
                        {d.personalTag} · {d.personalScore}
                      </span>
                    </div>
                    <div className="text-[var(--text-muted)]">
                      農曆 {d.lunarDate}｜{d.dayGanZhi}({d.dayElement}) · {d.jianChu}
                    </div>
                    <div>
                      <span className="tone-jade font-semibold">宜：</span>
                      {d.yi.join("、")}
                    </div>
                    <div className="text-[var(--text-muted)]">
                      <span className="tone-cinnabar font-semibold">忌：</span>
                      {d.ji.join("、")}
                    </div>
                    <div className="pt-1.5 border-t border-[var(--border-subtle)] text-[11px]">
                      <span className="text-[var(--accent-gold)] font-semibold">個人吉時：</span>
                      {d.bestHours.join(" / ")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </PaywallGate>
        </div>
      )}
    </div>
  );
}
