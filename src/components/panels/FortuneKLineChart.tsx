"use client";

import React, { useMemo, useState } from "react";
import type { FortuneKLinePoint } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { PaywallGate } from "@/components/common/PaywallGate";
import { AppDialog } from "@/components/common/AppDialog";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { analyzeFortuneKLine } from "@/lib/engines/klineQuantEngine";
import { composeKLineYearDeepReading } from "@/lib/data/studioDeepNarrativeDB";
import { ChevronLeft, ChevronRight, Download, TrendingUp } from "lucide-react";

export function FortuneKLineChart({
  data,
  targetYear,
  tier,
  onUpgradeClick,
}: {
  data: FortuneKLinePoint[];
  targetYear: number;
  tier: PlanTier;
  onUpgradeClick: () => void;
}) {
  const [asiaColors, setAsiaColors] = useState(true);
  const [showMA, setShowMA] = useState(true);
  const [windowSpan, setWindowSpan] = useState<10 | 25 | 45>(45);
  const [selected, setSelected] = useState<FortuneKLinePoint>(
    () => data.find((d) => d.year === targetYear) || data[Math.floor(data.length / 2)]
  );
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const [bottomView, setBottomView] = useState<"quant" | "decade">("quant");
  const modalPoint = modalIdx !== null ? data[modalIdx] || null : null;
  const selectedDeep = useMemo(() => {
    if (!selected) return null;
    const idx = data.findIndex((d) => d.year === selected.year);
    return composeKLineYearDeepReading(
      selected,
      idx > 0 ? data[idx - 1] : null,
      idx >= 0 && idx < data.length - 1 ? data[idx + 1] : null
    );
  }, [data, selected]);
  const modalDeep = useMemo(() => {
    if (!modalPoint || modalIdx === null) return null;
    return composeKLineYearDeepReading(
      modalPoint,
      modalIdx > 0 ? data[modalIdx - 1] : null,
      modalIdx < data.length - 1 ? data[modalIdx + 1] : null
    );
  }, [data, modalIdx, modalPoint]);

  const visibleData = useMemo(() => {
    if (windowSpan >= 45 || data.length <= windowSpan) return data;
    const tIdx = Math.max(0, data.findIndex((d) => d.year === targetYear));
    const half = Math.floor(windowSpan / 2);
    let start = Math.max(0, tIdx - half);
    if (start + windowSpan > data.length) start = Math.max(0, data.length - windowSpan);
    return data.slice(start, start + windowSpan);
  }, [data, targetYear, windowSpan]);

  const quant = useMemo(() => analyzeFortuneKLine(visibleData, targetYear), [visibleData, targetYear]);

  const width = 920;
  const height = 310;
  const padL = 42;
  const padR = 16;
  const padT = 22;
  const padB = 34;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const yScale = (val: number) => padT + ((100 - val) / 100) * chartH;
  const stepX = chartW / Math.max(1, visibleData.length);
  const candleW = Math.max(6, Math.min(18, stepX * 0.62));

  const bullColor = asiaColors ? "var(--accent-cinnabar)" : "var(--accent-jade)";
  const bearColor = asiaColors ? "var(--accent-jade)" : "var(--accent-cinnabar)";
  const flatColor = "var(--text-muted)";

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fortune-kline-${targetYear}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <PaywallGate
        tier={tier}
        feature="fortune_kline_full"
        title="解鎖 45 年人生運勢曲線與長線大運詳解"
        description="像看金融走勢一樣掌握未來 45 年大運與流年波段，提前標記順風擴張年與高波動防禦年。"
        bullets={[
          "完整 45 年逐年 OHLC 蠟燭圖（支援紅漲綠跌／綠漲紅跌切換）",
          "逐年標記「喜用大運」「沖日支波動」與十神關鍵標籤",
          "一鍵匯出完整運勢數據，方便個人年度覆盤與長期典藏",
        ]}
        onUpgradeClick={onUpgradeClick}
      >
        <SongFolioHero
          backdropMotif="celestial"
          eyebrow="04 · 45-YEAR FORTUNE K-LINE"
          sealLabel="卷十四・運勢K線"
          title="人生運勢 K 線圖（OHLC 45 年走勢）"
          icon={<TrendingUp className="w-4 h-4" />}
          subtitle={`金框標註為當前設定的「${targetYear} 推算流年」；點擊任一根年份 K 棒展開流年深度解析。`}
          actions={
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center rounded-md surface-elevated border border-[var(--border-subtle)] p-0.5 text-[11px]">
                {([10, 25, 45] as const).map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setWindowSpan(sp)}
                    className={`px-2 py-1 rounded font-bold cursor-pointer transition-all ${
                      windowSpan === sp
                        ? "pill-gold"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {sp}年
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowMA((v) => !v)}
                className={`text-xs px-2.5 py-1.5 rounded-md font-semibold cursor-pointer border ${
                  showMA
                    ? "pill-indigo border-[var(--accent-indigo)]/50"
                    : "btn-secondary border-transparent"
                }`}
              >
                {showMA ? "均線 MA5/10：開" : "均線 MA5/10：關"}
              </button>
                            <button
                type="button"
                onClick={() => setAsiaColors((v) => !v)}
                className="text-xs px-3 py-1.5 rounded-md btn-secondary font-semibold cursor-pointer"
              >
                {asiaColors ? "紅漲綠跌" : "綠漲紅跌"}
              </button>
              <button
                type="button"
                onClick={downloadJson}
                className="text-xs px-3 py-1.5 rounded-md btn-secondary font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 tone-brand" />
                下載 JSON
              </button>
              <InfoExplainer
                compact
                label="K線要訣"
                title="怎麼看懂「人生運勢 K 線圖」？"
                summary="把大運與每年流年的喜忌互動轉成金融蠟燭圖：陽線順風擴張、陰線重防禦、長影線代表該年波動劇烈。"
                details={[
                  "K 棒實體（開盤 → 收盤）：收盤高於開盤代表該年干支五行順應你的喜用神，資源與推進阻力較小。",
                  "上下影線長度：當流年地支與你的「日支」發生沖動時，影線會明顯拉長，象徵該年容易出現轉職、搬遷、合作重組或市場劇烈波動。",
                  "手機上可以直接左右滑動圖表，點擊任一根年份 K 棒即可在下方的解讀卡片查看該年詳情。",
                ]}
              />
            </div>
          }
        >

          <div className="sm:hidden text-[11px] text-[var(--text-muted)] flex items-center justify-between px-0.5">
            <span>左右滑動檢視 45 年波段，點擊任一 K 棒查看詳解</span>
            <span className="font-mono tone-gold">← 滑動 →</span>
          </div>
          <div className="w-full overflow-x-auto mobile-scroll-x pb-2 -mx-1 px-1">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full min-w-[680px] h-auto select-none"
              role="img"
              aria-label="人生運勢K線圖"
            >
              {[20, 40, 60, 80].map((v) => (
                <g key={v}>
                  <line
                    x1={padL}
                    y1={yScale(v)}
                    x2={width - padR}
                    y2={yScale(v)}
                    stroke="currentColor"
                    strokeOpacity={0.12}
                    strokeDasharray="4 4"
                  />
                  <text x={padL - 8} y={yScale(v) + 4} textAnchor="end" fontSize="10" fill="currentColor" opacity={0.55}>
                    {v}
                  </text>
                </g>
              ))}

              {visibleData.map((pt, idx) => {
                const cx = padL + idx * stepX + stepX / 2;
                const isSelected = selected?.year === pt.year;
                const isTarget = pt.year === targetYear;
                const color = pt.trend === "bull" ? bullColor : pt.trend === "bear" ? bearColor : flatColor;
                const yHigh = yScale(pt.high);
                const yLow = yScale(pt.low);
                const yOpen = yScale(pt.open);
                const yClose = yScale(pt.close);
                const bodyTop = Math.min(yOpen, yClose);
                const bodyH = Math.max(3, Math.abs(yClose - yOpen));

                return (
                  <g
                    key={pt.year}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelected(pt)}
                    onClick={() => {
                      setSelected(pt);
                      const fullIdx = data.findIndex((d) => d.year === pt.year); setModalIdx(fullIdx >= 0 ? fullIdx : idx);
                    }}
                  >
                    {(isSelected || isTarget) && (
                      <rect
                        x={cx - stepX / 2}
                        y={padT}
                        width={stepX}
                        height={chartH}
                        fill={isTarget ? "var(--accent-gold)" : "var(--text-main)"}
                        fillOpacity={isTarget ? 0.16 : 0.08}
                      />
                    )}
                    <line x1={cx} y1={yHigh} x2={cx} y2={yLow} stroke={color} strokeWidth={1.6} />
                    <rect
                      x={cx - candleW / 2}
                      y={bodyTop}
                      width={candleW}
                      height={bodyH}
                      rx={1.5}
                      fill={color}
                      stroke={isSelected ? "var(--text-main)" : "none"}
                      strokeWidth={isSelected ? 1.3 : 0}
                    />
                    {(idx % 5 === 0 || isTarget) && (
                      <text
                        x={cx}
                        y={height - 10}
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight={isTarget ? "bold" : "normal"}
                        fill={isTarget ? "var(--accent-cinnabar)" : "currentColor"}
                        opacity={isTarget ? 1 : 0.72}
                      >
                        {pt.year}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* MA5 (5-Year Short Trend) & MA10 (10-Year DaYun Trend) Overlays */}
              {showMA && (
                <g pointerEvents="none">
                  {(() => {
                    const ma5Pts = quant.ma5
                      .map((v, i) => (v !== null ? `${padL + i * stepX + stepX / 2},${yScale(v)}` : null))
                      .filter(Boolean)
                      .join(" ");
                    const ma10Pts = quant.ma10
                      .map((v, i) => (v !== null ? `${padL + i * stepX + stepX / 2},${yScale(v)}` : null))
                      .filter(Boolean)
                      .join(" ");
                    return (
                      <>
                        {ma5Pts && (
                          <polyline
                            fill="none"
                            stroke="var(--accent-gold)"
                            strokeWidth={1.8}
                            strokeDasharray="4 3"
                            points={ma5Pts}
                          />
                        )}
                        {ma10Pts && (
                          <polyline
                            fill="none"
                            stroke="var(--accent-indigo)"
                            strokeWidth={2}
                            strokeOpacity={0.88}
                            points={ma10Pts}
                          />
                        )}
                      </>
                    );
                  })()}
                </g>
              )}
            </svg>
          </div>

          {selected && (
            <button
              type="button"
              onClick={() => {
                const idx = data.findIndex((d) => d.year === selected.year);
                if (idx >= 0) setModalIdx(idx);
              }}
              className="w-full text-left surface-elevated rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-transparent hover:border-[var(--accent-gold)] cursor-pointer transition-all"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-base sm:text-lg font-bold text-[var(--accent-gold)]">
                    {selected.year} 年（{selected.ganZhi} · {selected.age} 歲）
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded surface-card">大運：{selected.daYun}</span>
                  {selectedDeep && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full pill-indigo font-bold">
                      {selectedDeep.patternName}
                    </span>
                  )}
                  {selected.tags.map((t) => (
                    <span key={t} className="text-[11px] px-2 py-0.5 rounded-full pill-gold">
                      {t}
                    </span>
                  ))}
                  <span className="text-xs font-bold tone-cinnabar">點擊開啟完整詳解彈窗 ↗</span>
                </div>
                <p className="text-sm line-clamp-2">{selected.highlight}</p>
              </div>
              <div className="w-full sm:w-auto grid grid-cols-4 gap-2 text-center text-xs font-mono tabular-nums shrink-0">
                {[
                  ["開盤", selected.open, false],
                  ["最高", selected.high, false],
                  ["最低", selected.low, false],
                  ["收盤", selected.close, true],
                ].map(([lbl, val, highlight]) => (
                  <div key={lbl as string} className="surface-card rounded-lg px-2.5 py-1.5">
                    <div className="text-[11.5px] text-[var(--text-muted)]">{lbl as string}</div>
                    <div className={`font-bold ${highlight ? "text-[var(--accent-gold)]" : ""}`}>{val as number}</div>
                  </div>
                ))}
              </div>
            </button>
          )}

          {/* Bottom View Switcher: Quant Summary vs 10-Year Turning-Point Table */}
          <div className="flex items-center justify-between gap-2 pt-2 flex-wrap">
            <div className="segmented-track inline-flex rounded-lg p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setBottomView("quant")}
                className={`min-h-[36px] px-3 py-1 rounded-md font-bold cursor-pointer touch-manipulation transition-colors ${
                  bottomView === "quant"
                    ? "surface-card text-[var(--text-main)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                均線量化摘要
              </button>
              <button
                type="button"
                onClick={() => setBottomView("decade")}
                className={`min-h-[36px] px-3 py-1 rounded-md font-bold cursor-pointer touch-manipulation transition-colors ${
                  bottomView === "decade"
                    ? "surface-card text-[var(--text-main)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                近十年關鍵轉折表
              </button>
            </div>
            <span className="text-[11px] text-[var(--text-muted)]">點擊任一年份即可聯動 K 線並開啟流年詳解</span>
          </div>

          {bottomView === "decade" && (
            <div className="space-y-1.5">
          <div className="sm:hidden text-[11px] text-[var(--text-muted)] text-right">左右滑動檢視完整十年波段表</div>
          <div className="overflow-x-auto mobile-scroll-x rounded-xl border border-[var(--border-subtle)] surface-elevated">
              <table className="w-full text-left text-xs min-w-[520px]">
                <thead className="border-b border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold">流年</th>
                    <th className="py-2.5 px-3 font-semibold">大運</th>
                    <th className="py-2.5 px-3 font-semibold">收盤／區間</th>
                    <th className="py-2.5 px-3 font-semibold">關鍵波段重點</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {data
                    .filter((pt) => pt.year >= (selected?.year ?? new Date().getFullYear()) - 2)
                    .slice(0, 10)
                    .map((pt) => {
                      const isCur = selected?.year === pt.year;
                      const ptIdx = data.findIndex((x) => x.year === pt.year);
                      return (
                        <tr
                          key={pt.year}
                          onClick={() => {
                            setSelected(pt);
                            if (ptIdx >= 0) setModalIdx(ptIdx);
                          }}
                          className={`cursor-pointer transition-colors ${
                            isCur
                              ? "bg-[var(--accent-gold)]/10"
                              : "hover:bg-[var(--bg-card)]"
                          }`}
                        >
                          <td className="py-2.5 px-3 font-mono font-bold whitespace-nowrap">
                            {pt.year} {pt.ganZhi}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap text-[var(--text-secondary)]">
                            {pt.daYun}
                          </td>
                          <td className="py-2.5 px-3 font-mono whitespace-nowrap">
                            <span className={pt.close >= 70 ? "tone-jade font-bold" : pt.close < 55 ? "tone-cinnabar font-bold" : "font-bold"}>
                              {pt.close}
                            </span>
                            <span className="text-xs text-[var(--text-muted)] ml-1">
                              ({pt.low}–{pt.high})
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-[var(--text-secondary)] line-clamp-1">
                            {pt.highlight}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
          )}

          {/* Quantitative Trend Summary: MA5/MA10 Signals, Top Golden & Defense Years */}
          {bottomView === "quant" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-xs">
            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="font-serif-editorial font-bold text-sm tone-indigo">
                  區間量化指標（{visibleData.length} 年）
                </div>
                <span
                  className={`text-[11.5px] px-2 py-0.5 rounded font-bold ${
                    quant.regime.regimeTone === "jade"
                      ? "pill-jade"
                      : quant.regime.regimeTone === "cinnabar"
                      ? "pill-cinnabar"
                      : quant.regime.regimeTone === "gold"
                      ? "pill-gold"
                      : "pill-indigo"
                  }`}
                >
                  {quant.regime.regimeTag}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-center">
                <div className="surface-card rounded-lg p-2">
                  <div className="text-[11.5px] text-[var(--text-muted)]">均線中樞</div>
                  <div className="font-mono font-bold tone-gold">{quant.avgScore}</div>
                </div>
                <div className="surface-card rounded-lg p-2">
                  <div className="text-[11.5px] text-[var(--text-muted)]">陽線佔比</div>
                  <div className="font-mono font-bold tone-jade">{quant.bullRatioPct}%</div>
                </div>
                <div className="surface-card rounded-lg p-2">
                  <div className="text-[11.5px] text-[var(--text-muted)]">年均振幅</div>
                  <div className="font-mono font-bold tone-indigo">{quant.volatilityIndex}</div>
                </div>
                <div className="surface-card rounded-lg p-2">
                  <div className="text-[11.5px] text-[var(--text-muted)]">最大回撤</div>
                  <div className="font-mono font-bold tone-cinnabar">-{quant.maxDrawdown.dropPoints}</div>
                </div>
              </div>
              <div className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {quant.regime.regimeSummary} {quant.regime.regimeAction}
              </div>
              <div className="text-[11.5px] text-[var(--text-muted)]">
                最長連陽 {quant.maxBullStreak} 年 · 最大回撤落於 {quant.maxDrawdown.peakYear}–{quant.maxDrawdown.troughYear}。
              </div>
            </div>

            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
              <div className="font-serif-editorial font-bold text-sm tone-jade">
                順風黃金擴張年（點擊跳轉）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quant.topGoldenYears.map((yr) => (
                  <button
                    key={yr.year}
                    type="button"
                    onClick={() => setSelected(yr)}
                    className="min-h-[38px] px-2.5 py-1.5 rounded-lg pill-jade font-bold text-[11px] cursor-pointer touch-manipulation active:scale-[0.98]"
                  >
                    {yr.year}（{yr.ganZhi} · {yr.close}分）
                  </button>
                ))}
              </div>
              <div className="font-serif-editorial font-bold text-xs tone-cinnabar pt-1">
                高波動防禦警戒年
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quant.topDefenseYears.map((yr) => (
                  <button
                    key={yr.year}
                    type="button"
                    onClick={() => setSelected(yr)}
                    className="min-h-[38px] px-2.5 py-1.5 rounded-lg pill-cinnabar font-bold text-[11px] cursor-pointer touch-manipulation active:scale-[0.98]"
                  >
                    {yr.year}（{yr.ganZhi} · 低{yr.low}）
                  </button>
                ))}
              </div>
            </div>

            <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
              <div className="font-serif-editorial font-bold text-sm tone-gold">
                均線拐點與波段訊號
              </div>
              <div className="space-y-1.5 lg:max-h-[140px] lg:overflow-y-auto lg:pr-1">
                {quant.signals.slice(0, 4).map((sig) => (
                  <button
                    key={`${sig.type}-${sig.year}`}
                    type="button"
                    onClick={() => {
                      const hit = data.find((d) => d.year === sig.year);
                      if (hit) setSelected(hit);
                    }}
                    className="w-full min-h-[38px] text-left rounded-lg px-2.5 py-2 surface-card hover:border-[var(--accent-gold)] border border-transparent cursor-pointer touch-manipulation active:scale-[0.98] transition-all"
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px]">
                      <span className="font-bold text-[var(--text-main)]">{sig.label}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[11.5px] font-bold ${
                          sig.tone === "jade"
                            ? "pill-jade"
                            : sig.tone === "cinnabar"
                            ? "pill-cinnabar"
                            : sig.tone === "gold"
                            ? "pill-gold"
                            : "pill-indigo"
                        }`}
                      >
                        {sig.type}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
          )}
        </SongFolioHero>
      </PaywallGate>

      {/* K-Line Year Detail Popup Modal (Prev/Next Year Navigation) */}
      <AppDialog
        open={modalPoint !== null}
        onOpenChange={(o) => {
          if (!o) setModalIdx(null);
        }}
        title={
          modalPoint
            ? `${modalPoint.year} 年（${modalPoint.ganZhi}流年 · ${modalPoint.age} 歲）`
            : "流年 K 線詳解"
        }
        description={modalPoint ? `所屬大運：${modalPoint.daYun} · 收盤指數 ${modalPoint.close}/100` : undefined}
        icon={<TrendingUp className="w-4 h-4" />}
        maxWidthClass="sm:max-w-2xl"
        footer={
          modalIdx !== null && (
            <div className="flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() =>
                  setModalIdx((prev) =>
                    prev === null ? 0 : (prev - 1 + data.length) % data.length
                  )
                }
                className="min-h-[42px] flex-1 sm:flex-none px-3.5 py-2 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-bold inline-flex items-center justify-center gap-1 cursor-pointer touch-manipulation active:scale-[0.98]"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                前一年
              </button>
              <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0 px-1">
                {modalPoint?.year}（{modalIdx + 1}/{data.length}）
              </span>
              <button
                type="button"
                onClick={() =>
                  setModalIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % data.length
                  )
                }
                className="min-h-[42px] flex-1 sm:flex-none px-3.5 py-2 rounded-xl btn-imperial font-bold inline-flex items-center justify-center gap-1 cursor-pointer touch-manipulation active:scale-[0.98]"
              >
                後一年
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        }
      >
        {modalPoint && (
          <div className="p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono">
              {[
                ["開盤 Open", modalPoint.open, false],
                ["最高 High", modalPoint.high, false],
                ["最低 Low", modalPoint.low, false],
                ["收盤 Close", modalPoint.close, true],
              ].map(([lbl, val, isClose]) => (
                <div key={lbl as string} className="surface-elevated rounded-xl py-2.5 px-2 border border-[var(--border-subtle)]">
                  <div className="text-[11.5px] text-[var(--text-muted)]">{lbl as string}</div>
                  <div className={`text-lg font-bold mt-0.5 ${isClose ? "tone-cinnabar" : ""}`}>
                    {val as number}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="text-xs px-2.5 py-0.5 rounded-full pill-indigo font-bold">
                大運：{modalPoint.daYun}
              </span>
              {modalPoint.tags.map((t) => (
                <span key={t} className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-bold">
                  {t}
                </span>
              ))}
            </div>
            {modalDeep ? (
              <div className="space-y-3.5">
                <div className="surface-elevated rounded-xl p-4 border-l-2 border-[var(--accent-gold)] space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="text-xs font-bold tone-gold">流年 K 棒形態與深度解析</div>
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${
                        modalDeep.patternTone === "jade"
                          ? "pill-jade"
                          : modalDeep.patternTone === "gold"
                          ? "pill-gold"
                          : modalDeep.patternTone === "cinnabar"
                          ? "pill-cinnabar"
                          : "pill-indigo"
                      }`}
                    >
                      {modalDeep.patternName}
                    </span>
                  </div>
                  <p className="text-xs leading-[1.75] text-[var(--text-muted)]">
                    {modalDeep.derivationNote}
                  </p>
                  <p className="text-[13.5px] leading-[1.85] text-[var(--text-main)]/94">
                    {modalDeep.yearNarrative}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold tone-brand">該年三階段節奏建議</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {modalDeep.threePhaseRhythm.map((ph) => (
                      <div
                        key={ph.period}
                        className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
                      >
                        <div className="text-[11px] font-bold tone-indigo">{ph.period}</div>
                        <div className="text-xs font-bold text-[var(--text-main)]">{ph.focus}</div>
                        <p className="text-[12px] leading-[1.7] text-[var(--text-secondary)]">
                          {ph.guidance}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="editorial-callout callout-jade space-y-1.5">
                    <div className="font-bold tone-jade">該年優先行動（宜）</div>
                    <ul className="space-y-1 leading-[1.7] text-[var(--text-main)]/92">
                      {modalDeep.doList.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="editorial-callout callout-cinnabar space-y-1.5">
                    <div className="font-bold tone-cinnabar">該年關鍵避雷（忌）</div>
                    <p className="leading-[1.72] text-[var(--text-main)]/92">{modalDeep.avoidItem}</p>
                  </div>
                </div>

                <div className="surface-card rounded-xl px-3.5 py-2.5 border border-[var(--border-subtle)] text-xs leading-[1.75] text-[var(--text-secondary)]">
                  <strong className="text-[var(--text-main)] mr-1">前後年份波段銜接：</strong>
                  {modalDeep.bridgeNote}
                </div>
              </div>
            ) : (
              <div className="surface-elevated rounded-xl p-4 border-l-2 border-[var(--accent-gold)] space-y-1">
                <div className="text-xs font-bold tone-gold">流年波段深度解析</div>
                <p className="text-sm leading-[1.85] text-[var(--text-main)]/94">{modalPoint.highlight}</p>
              </div>
            )}
          </div>
        )}
      </AppDialog>
    </div>
  );
}
