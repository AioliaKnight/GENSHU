"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";
import type { BaziResult } from "@/lib/types";
import {
  analyzeBaziBranchInteractions,
  computeSexagenaryYearPillar,
  computeTransitNatalCollisions,
} from "@/lib/engines/baziInteractionsEngine";

type FacetFilterMode = "all" | "strengths" | "watchouts";

export function BaziTenGodAndFacetsSection({ bazi }: { bazi: BaziResult }) {
  const [selectedTenGodKey, setSelectedTenGodKey] = useState<string>(
    () =>
      [...(bazi.tenGodDistribution || [])].sort((a, b) => b.pct - a.pct)[0]?.key || "guanSha"
  );
  const [facetFilter, setFacetFilter] = useState<FacetFilterMode>("all");

  const spouseCalibration = useMemo(() => {
    const branchRep = analyzeBaziBranchInteractions(bazi.pillars.map((p) => p.zhi));
    const dayZhi = bazi.pillars[2]?.zhi || "";
    const natalDayTension = branchRep.tensions.find((t) => t.title.includes(dayZhi));
    const yr = bazi.annualTransit?.year || new Date().getFullYear();
    const dy = bazi.daYun.find((d) => yr >= d.startYear && yr <= d.endYear)?.ganZhi;
    const transit = computeTransitNatalCollisions({
      natalPillars: bazi.pillars.map((p) => ({ label: p.label, ganZhi: p.ganZhi })),
      dayMasterGan: bazi.dayMaster.gan,
      transitGanZhi: computeSexagenaryYearPillar(yr),
      transitLabel: `${yr}流年`,
      daYunGanZhi: dy,
    });
    const daySlot = transit.slots.find((sl) => sl.pillarLabel === "日柱");
    const dayRels = daySlot ? daySlot.relations.filter((r) => r !== "無") : [];
    return {
      yr,
      natalTensionLabel: natalDayTension
        ? `原局日支 L${natalDayTension.severityLevel ?? 1} ${natalDayTension.title}`
        : "原局日支無緊貼沖刑",
      transitLabel: dayRels.length > 0 ? `${yr}流年感應：${dayRels.join("、")}` : `${yr}流年日支平順無沖`,
      hasTension: Boolean(natalDayTension || dayRels.some((r) => /沖|刑|害|破|伏吟/.test(r))),
    };
  }, [bazi]);

  const activeTenGodCluster =
    (bazi.tenGodDistribution || []).find((c) => c.key === selectedTenGodKey) ||
    bazi.tenGodDistribution?.[0];

  const facetStats = useMemo(() => {
    const list = bazi.facetCommentaries || [];
    if (list.length === 0) return null;
    const sorted = [...list].sort((a, b) => b.score - a.score);
    const avg = Math.round(list.reduce((acc, item) => acc + item.score, 0) / list.length);
    return {
      avg,
      top: sorted[0],
      bottom: sorted[sorted.length - 1],
      highCount: list.filter((f) => f.score >= 78).length,
      watchCount: list.filter((f) => f.score < 78).length,
    };
  }, [bazi.facetCommentaries]);

  const filteredFacets = useMemo(() => {
    const list = bazi.facetCommentaries || [];
    if (facetFilter === "strengths") return list.filter((f) => f.score >= 78);
    if (facetFilter === "watchouts") return list.filter((f) => f.score < 78);
    return list;
  }, [bazi.facetCommentaries, facetFilter]);

  return (
    <>
      {/* 3C. Interactive Five Ten-God Cluster Distribution */}
      {bazi.tenGodDistribution && bazi.tenGodDistribution.length > 0 && (
        <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]">
          <div>
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 tone-cinnabar" />
              五類十神心性能量分佈（點擊切換深度心性與職涯槓桿）
            </h3>
            <p className="text-[11.5px] text-[var(--text-muted)] mt-0.5">
              以四柱透干與地支本中餘氣藏干加權計算，量化你的自我、才華、變現、掌權與貴人驅動力。
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-7 space-y-2">
              {bazi.tenGodDistribution.map((cluster, idx) => {
                const isSel = activeTenGodCluster?.key === cluster.key;
                return (
                  <button
                    key={cluster.key}
                    type="button"
                    onClick={() => setSelectedTenGodKey(cluster.key)}
                    className={`w-full text-left rounded-[3px] px-3 py-2 border transition-all cursor-pointer ${
                      isSel
                        ? "surface-elevated border-[var(--accent-cinnabar)]/70 "
                        : "surface-elevated/50 border-transparent hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold flex items-center gap-1.5">
                        <span>{cluster.label}</span>
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded font-bold ${
                            cluster.status === "旺相主導"
                              ? "pill-cinnabar"
                              : cluster.status === "中和適度"
                              ? "pill-jade"
                              : "surface-card text-[var(--text-muted)]"
                          }`}
                        >
                          {cluster.status}
                        </span>
                      </span>
                      <span className="font-mono font-bold tone-gold">{cluster.pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bar-track overflow-hidden">
                      <m.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(5, cluster.pct)}%` }}
                        transition={{ duration: 0.55, delay: idx * 0.05 }}
                        style={{
                          backgroundColor:
                            cluster.status === "旺相主導"
                              ? "var(--accent-cinnabar)"
                              : cluster.status === "中和適度"
                              ? "var(--accent-jade)"
                              : "var(--accent-gold)",
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5">
              <AnimatePresence initial={false}>
                {activeTenGodCluster && (
                  <m.div
                    key={activeTenGodCluster.key}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="surface-elevated rounded-[3px] p-4 space-y-2.5 border-l-2 border-[var(--accent-cinnabar)] text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm tone-cinnabar">
                        {activeTenGodCluster.label}
                      </span>
                      <span className="font-mono font-bold pill-gold px-2 py-0.5 rounded-md">
                        能量 {activeTenGodCluster.pct}%
                      </span>
                    </div>
                    <p className="leading-relaxed text-[var(--text-main)]/92">
                      {activeTenGodCluster.trait}
                    </p>
                    <div className="text-[11.5px] px-2.5 py-1.5 rounded-[4px] pill-jade leading-relaxed">
                      <strong>適配職涯與場景：</strong>
                      {activeTenGodCluster.careerCue}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* 3C.2 Dedicated Spouse Palace × ZhengYuan Windows + Ten-God Monetization Blueprint */}
      {(bazi.spousePalaceInsight || bazi.wealthMonetization) && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {bazi.spousePalaceInsight && (
            <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3 border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                  <Sparkles className="w-4 h-4 tone-cinnabar" />
                  日支夫妻宮【{bazi.spousePalaceInsight.branch}】伴侶氣質 × 未來良緣窗口
                </h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full pill-cinnabar font-bold">
                  {bazi.spousePalaceInsight.archetype}
                </span>
              </div>
              <div className="surface-elevated rounded-[3px] p-3 space-y-1.5 text-xs">
                <p className="text-[var(--text-main)]/92">
                  <strong className="tone-gold">外顯氣質：</strong>
                  {bazi.spousePalaceInsight.appearanceVibe}
                </p>
                <p className="text-[var(--text-main)]/92">
                  <strong className="tone-gold">內在性格：</strong>
                  {bazi.spousePalaceInsight.temperament}
                </p>
                <div className="text-[11.5px] px-2.5 py-1.5 rounded-[4px] pill-jade font-medium">
                  ▸ 相處密碼：{bazi.spousePalaceInsight.harmonyKey}
                </div>
                <div
                  className={`text-[11.5px] px-2.5 py-1.5 rounded-[4px] leading-relaxed ${
                    spouseCalibration.hasTension ? "pill-ochre" : "pill-indigo"
                  }`}
                >
                  <strong>實盤夫妻宮校準：</strong>
                  {spouseCalibration.natalTensionLabel}｜{spouseCalibration.transitLabel}。
                </div>
              </div>
              {bazi.spousePalaceInsight.windows.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11.5px] font-bold text-[var(--text-muted)]">
                    未來 6 年紅鸞／天喜／夫妻宮合動良緣年份：
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {bazi.spousePalaceInsight.windows.map((w) => (
                      <div key={w.year} className="surface-elevated rounded-[3px] p-2.5 text-[11.5px] space-y-1 border border-[var(--border-subtle)]/70">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                            {w.year}（{w.ganZhi}）
                          </span>
                          <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${w.strength === "強良緣窗口" ? "pill-cinnabar" : "pill-gold"}`}>
                            {w.strength}
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] leading-snug">
                          {w.reasons.join("；")}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {bazi.wealthMonetization && (
            <div className="surface-card rounded-[3px] p-4 sm:p-5 flex flex-col justify-between gap-3 border border-[var(--border-subtle)]">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                    <Flame className="w-4 h-4 tone-gold" />
                    十神生財賽道與專屬變現模型
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-bold">
                    主導十神：{bazi.wealthMonetization.primaryTenGod}
                  </span>
                </div>
                <div className="surface-elevated rounded-[3px] p-3.5 space-y-2 border-l-2 border-[var(--accent-gold)] text-xs">
                  <div className="font-serif-editorial font-bold text-sm tone-cinnabar">
                    {bazi.wealthMonetization.modeTitle}
                  </div>
                  <p className="text-[var(--text-main)]/92 leading-relaxed">
                    <strong className="tone-jade">核心變現槓桿：</strong>
                    {bazi.wealthMonetization.coreLeverage}
                  </p>
                  <p className="text-[var(--text-main)]/90 leading-relaxed">
                    <strong className="tone-cinnabar">財務避坑提醒：</strong>
                    {bazi.wealthMonetization.pitfall}
                  </p>
                </div>
              </div>
              <div className="surface-elevated rounded-[3px] p-3 text-xs leading-relaxed text-[var(--text-main)]/90 border border-[var(--border-subtle)]/70">
                <strong className="tone-gold">身強／身弱致富心法：</strong>
                {bazi.wealthMonetization.strengthNote}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 3D. BaZi Six-Facet Deep Commentary Grid with Quick Filter & Scan Summary */}
      {bazi.facetCommentaries && bazi.facetCommentaries.length > 0 && (
        <section className="space-y-3.5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h3 className="font-serif-editorial text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 tone-cinnabar" />
                八字原局・六大人生面向深度評析
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                依據你的四柱十神、六十甲子日柱、月令透干格局與五行強弱，逐一剖析六大生活面向。
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1 rounded-[3px] segmented-track text-[11.5px] gap-1 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setFacetFilter("all")}
                className={`px-2.5 py-1 rounded-[4px] font-semibold cursor-pointer transition-colors touch-manipulation ${
                  facetFilter === "all"
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                全部（{bazi.facetCommentaries.length}）
              </button>
              <button
                type="button"
                onClick={() => setFacetFilter("strengths")}
                className={`px-2.5 py-1 rounded-[4px] font-semibold cursor-pointer transition-colors touch-manipulation ${
                  facetFilter === "strengths"
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                優勢亮點（{facetStats?.highCount ?? 0}）
              </button>
              <button
                type="button"
                onClick={() => setFacetFilter("watchouts")}
                className={`px-2.5 py-1 rounded-[4px] font-semibold cursor-pointer transition-colors touch-manipulation ${
                  facetFilter === "watchouts"
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                結構提醒（{facetStats?.watchCount ?? 0}）
              </button>
            </div>
          </div>

          {facetStats && (
            <div className="surface-elevated rounded-[3px] px-3.5 py-2.5 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tag-neutral font-mono">六面向均分 {facetStats.avg}</span>
                <span className="pill-jade px-2 py-0.5 rounded font-semibold">
                  最高優勢：{facetStats.top.title}（{facetStats.top.score}分）
                </span>
                <span className="pill-gold px-2 py-0.5 rounded font-semibold">
                  優先補強：{facetStats.bottom.title}（{facetStats.bottom.score}分）
                </span>
              </div>
              <span className="text-[11.5px] text-[var(--text-muted)]">
                以 78 分為優勢與結構提醒分界
              </span>
            </div>
          )}

          {filteredFacets.length === 0 ? (
            <div className="surface-elevated rounded-[3px] p-4 text-xs text-[var(--text-muted)] text-center border border-[var(--border-subtle)]">
              目前篩選條件下無對應面向，請切換「全部」檢視完整六大面向。
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFacets.map((f, idx) => (
                <m.article
                  key={f.key}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.045 }}
                  className="surface-card rounded-[3px] p-4 sm:p-5 flex flex-col justify-between gap-3 card-interactive"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-serif-editorial font-bold text-base">{f.title}</h4>
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md pill-gold">
                        {f.score} 分
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bar-track overflow-hidden">
                      <m.div
                        className="h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, Math.max(15, f.score))}%` }}
                        transition={{ duration: 0.6, delay: 0.1 + idx * 0.04 }}
                        style={{
                          backgroundColor:
                            f.score >= 82
                              ? "var(--accent-jade)"
                              : f.score >= 70
                              ? "var(--accent-gold)"
                              : "var(--accent-cinnabar)",
                        }}
                      />
                    </div>
                    <span className="inline-block text-[11.5px] px-2.5 py-0.5 rounded-full pill-cinnabar font-bold">
                      {f.badge}
                    </span>
                    <p className="text-xs sm:text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                      {f.analysis}
                    </p>

                    {(f.pros || f.cons) && (
                      <div className="space-y-1.5 pt-1 text-xs leading-relaxed">
                        {f.pros && (
                          <div className="surface-elevated rounded-[4px] px-3 py-2 border-l-3 border-[var(--accent-jade)]">
                            <span className="font-bold tone-jade mr-1.5">【好】優勢明牌：</span>
                            <span className="text-[var(--text-main)]/92">{f.pros}</span>
                          </div>
                        )}
                        {f.cons && (
                          <div className="surface-elevated rounded-[4px] px-3 py-2 border-l-3 border-[var(--accent-cinnabar)]">
                            <span className="font-bold tone-cinnabar mr-1.5">【壞】結構硬傷：</span>
                            <span className="text-[var(--text-main)]/92">{f.cons}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 pt-2.5 border-t border-[var(--border-subtle)]">
                    {f.verdict && (
                      <div className="antique-frame rounded-[4px] px-3 py-2 text-xs font-semibold leading-relaxed text-[var(--text-main)]">
                        <strong className="tone-cinnabar mr-1">▸ 結論：</strong>
                        {f.verdict.replace(/^直斷：/, "")}
                      </div>
                    )}
                    <div className="text-xs px-3 py-2 rounded-[4px] pill-jade leading-relaxed font-medium">
                      <strong>▸ 實戰建議：</strong>
                      {f.advice}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">依據：{f.basis}</div>
                  </div>
                </m.article>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
