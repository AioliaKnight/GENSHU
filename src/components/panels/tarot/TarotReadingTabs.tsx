"use client";

import React from "react";
import { BookOpen, Compass, Scale } from "lucide-react";
import { getTarotArtworkPath } from "@/lib/data/tarot78DB";
import type { TarotSpreadResult } from "@/lib/types";
import { EL_BAR, EL_PILL, EL_ROLE, type TarotLightboxCard } from "./tarotHelpers";

export interface TarotReadingTabsProps {
  readingTab: "elements" | "narrative" | "hidden";
  result: TarotSpreadResult;
  onOpenPictorialTab: () => void;
  onOpenLightbox: (card: TarotLightboxCard) => void;
}

export function TarotReadingTabs({
  readingTab,
  result,
  onOpenPictorialTab,
  onOpenLightbox,
}: TarotReadingTabsProps) {
  if (readingTab === "elements") {
    return (
      <div className="space-y-4 animate-tab-enter text-xs">
        {/* Compact 4-Tier Map Banner linking seamlessly to Layer 2 (Pictorial Interaction) */}
        <div className="rounded-xl px-3.5 py-2.5 surface-card border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="text-[var(--text-muted)] leading-relaxed">
            <strong className="tone-gold">四層解牌對照：</strong>
            本頁呈現
            <span className="text-[var(--text-main)] font-semibold"> 層次一（單牌古典底色）</span>、
            <span className="text-[var(--text-main)] font-semibold">層次三（Book T 鄰牌尊貴）</span>與
            <span className="text-[var(--text-main)] font-semibold">層次四（現代全陣統計）</span>；
            <span className="text-[var(--text-main)] font-semibold">層次二（實圖三軸牌面互動）</span>
            請至獨立分鏡頁檢視。
          </div>
          <button
            type="button"
            onClick={onOpenPictorialTab}
            className="px-2.5 py-1 rounded-lg pill-indigo font-bold text-xs cursor-pointer hover:opacity-90 shrink-0"
          >
            前往層次二・牌面互動 →
          </button>
        </div>

        {/* Tier 1: Waite Original + Golden Dawn Single-Card Correspondences (Applies to ALL 10 Spreads!) */}
        <div className="rounded-xl p-4 surface-elevated border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-serif-editorial font-bold text-sm tone-gold flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              層次一｜1910 偉特原典 × 黃金黎明單牌占星與卡巴拉底色
            </div>
            <span className="text-[11.5px] px-2.5 py-0.5 rounded-full pill-gold font-bold">
              全 10 牌陣通用・單牌古典對應
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {result.cards.map((c) => (
              <div
                key={c.positionIndex}
                className="surface-card rounded-xl p-2.5 space-y-1 border border-[var(--border-subtle)]"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold truncate">
                    {c.positionIndex}. {c.name}
                    {c.isReversed ? "（逆）" : ""}
                  </span>
                  <span
                    className={`text-[11.5px] px-1.5 py-0.5 rounded font-bold ${EL_PILL[c.element]}`}
                  >
                    {c.element} · {c.astro}
                  </span>
                </div>
                {c.goldenDawnTitle && (
                  <div className="text-xs tone-indigo font-semibold truncate">
                    {c.goldenDawnTitle}
                  </div>
                )}
                {c.kabbalahOrDecan && (
                  <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                    {c.kabbalahOrDecan}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tier 3: Book T Elemental Dignities (Strictly 3-card / Simple Cross / Two-Choice; calm explanation on others!) */}
        <div className="rounded-xl p-4 antique-frame space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-serif-editorial font-bold text-sm tone-indigo flex items-center gap-1.5">
                <Scale className="w-4 h-4 tone-indigo" />
                層次三｜黃金黎明《Book T》・元素尊貴鄰牌夾擊
              </div>
              {result.elementalDignityNote && (
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                  {result.elementalDignityNote}
                </p>
              )}
            </div>
            <span
              className={`text-[11.5px] px-2.5 py-0.5 rounded-full font-bold ${
                result.elementalDignityEligible
                  ? "pill-indigo"
                  : "surface-elevated text-[var(--text-muted)]"
              }`}
            >
              {result.elementalDignityEligible
                ? "已啟用（火風／水土友善・水火／風土敵對）"
                : "本牌陣屬獨立牌位（不套用三元夾擊）"}
            </span>
          </div>

          {result.elementalDignityEligible &&
            result.elementalDignityPaths &&
            result.elementalDignityPaths.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {result.elementalDignityPaths.map((path, pIdx) => {
                  const lvlClass =
                    path.dignityLevel.includes("極強") || path.dignityLevel.includes("尊貴助力")
                      ? "pill-jade"
                      : path.dignityLevel.includes("弱勢")
                      ? "pill-cinnabar"
                      : path.dignityLevel.includes("張力")
                      ? "pill-gold"
                      : "pill-indigo";
                  return (
                    <div
                      key={pIdx}
                      className={`surface-elevated rounded-xl p-3.5 space-y-2 border border-[var(--border-subtle)] ${
                        result.elementalDignityPaths!.length === 1 ? "md:col-span-2" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold text-[var(--text-main)]">{path.pathName}</span>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold ${lvlClass}`}>
                            {path.dignityLevel}
                          </span>
                          {path.effectiveSupportGrade && (
                            <span
                              className={`text-[11.5px] px-2 py-0.5 rounded-full font-medium ${
                                path.effectiveSupportGrade === "順流放大" ||
                                path.effectiveSupportGrade === "外援解凍"
                                  ? "pill-jade"
                                  : path.effectiveSupportGrade === "內外夾壓"
                                  ? "pill-cinnabar"
                                  : path.effectiveSupportGrade === "助力受折"
                                  ? "pill-gold"
                                  : "pill-indigo"
                              }`}
                            >
                              實效助力：{path.effectiveSupportGrade}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        <span className="px-2 py-0.5 rounded surface-card text-[var(--text-muted)]">
                          護衛：{path.leftLabel}
                        </span>
                        <span className="tone-gold font-bold">↔</span>
                        <span className="px-2 py-0.5 rounded pill-cinnabar font-bold">
                          主牌：{path.principalLabel}
                        </span>
                        <span className="tone-gold font-bold">↔</span>
                        <span className="px-2 py-0.5 rounded surface-card text-[var(--text-muted)]">
                          護衛：{path.rightLabel}
                        </span>
                      </div>
                      <div className="text-xs tone-gold font-semibold">
                        左側關係：{path.leftRelation} ｜ 右側關係：{path.rightRelation}
                      </div>
                      {path.reversalModifierNote && (
                        <div className="rounded-[3px] px-2.5 py-1.5 surface-card border-l-2 border-[var(--accent-cinnabar)] text-xs text-[var(--text-secondary)] leading-relaxed">
                          <strong className="tone-cinnabar">逆位折算校準：</strong>
                          {path.reversalModifierNote}
                        </div>
                      )}
                      <p className="text-xs leading-relaxed text-[var(--text-main)]/92">
                        {path.plainInsight}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
        </div>

        {/* Tier 4: Modern Whole-Spread Element Stats + Missing Elements + East-West Extension */}
        <div className="rounded-xl p-4 surface-elevated border border-[var(--border-subtle)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-serif-editorial font-bold text-sm tone-gold">
              層次四｜現代心理全陣元素統計 × 缺失平衡 × 東西五行延伸
            </div>
            <span className="text-[11.5px] px-2.5 py-0.5 rounded-full surface-card text-[var(--text-muted)] font-semibold">
              現代主流派統計（Pollack / Greer / Wen）
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(["火", "水", "風", "土"] as const).map((el, idx) => {
              const count = result.elementDistribution[el];
              const pct = Math.round((count / Math.max(1, result.cards.length)) * 100);
              return (
                <div
                  key={el}
                  className="surface-card rounded-xl p-2.5 space-y-1.5 border border-[var(--border-subtle)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold">
                      {el}象 ·{" "}
                      <span className="text-[11.5px] font-normal text-[var(--text-muted)]">
                        {EL_ROLE[el]}
                      </span>
                    </span>
                    <span className="font-mono font-bold tone-gold">{count} 張</span>
                  </div>
                  <div className="h-1.5 rounded-full bar-track overflow-hidden">
                    <div
                      className={`h-full rounded-full animate-bar-reveal stagger-${idx + 1} ${EL_BAR[el]}`}
                      style={{ width: `${Math.max(count > 0 ? 12 : 0, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {result.missingElementsReport && (
            <div className="space-y-2.5 pt-1">
              <div
                className={`text-[11px] px-3 py-2 rounded-xl ${
                  result.missingElementsReport.isSignificant
                    ? "pill-gold font-semibold"
                    : "surface-card text-[var(--text-muted)]"
                }`}
              >
                {result.missingElementsReport.statisticalNote}
              </div>

              {result.missingElementsReport.allBalancedNote ? (
                <div className="rounded-xl p-3 pill-jade font-semibold">
                  ✦ {result.missingElementsReport.allBalancedNote}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {result.missingElementsReport.missingItems.map((m) => (
                    <div
                      key={m.element}
                      className="surface-card rounded-xl p-3 space-y-1.5 border border-[var(--border-subtle)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold tone-cinnabar">缺席【{m.suitLabel}】</span>
                        <span className="text-[11.5px] px-2 py-0.5 rounded-full surface-elevated text-[var(--text-muted)]">
                          {result.missingElementsReport!.isSignificant ? "顯著盲點" : "溫和對照"}
                        </span>
                      </div>
                      <div>
                        <strong className="tone-gold">核心盲點：</strong>
                        {m.blindSpot}
                      </div>
                      <p className="text-[11px] tone-jade leading-relaxed font-medium">
                        ▸ 平衡補氣：{m.rebalanceAction}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Modern East-West Five-Elements Extension */}
          <div className="rounded-xl px-3.5 py-3 surface-card border-l-3 border-[var(--accent-cyan)] space-y-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-bold tone-indigo">東西五行延伸參考</span>
              <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                跨文化補充視角
              </span>
            </div>
            <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]/92">
              {result.eastWestLinkNote}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (readingTab === "narrative") {
    return (
      <div className="space-y-4 animate-tab-enter text-xs">
        {result.narrativeArc && (
          <div className="space-y-2">
            <div className="font-bold tone-cinnabar">
              五段式故事弧線（起點 → 張力 → 轉折 → 出口 → 回響）
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {(
                [
                  ["① 起點", result.narrativeArc.origin, "pill-gold"],
                  ["② 張力", result.narrativeArc.tension, "pill-cinnabar"],
                  ["③ 轉折", result.narrativeArc.turning, "pill-indigo"],
                  ["④ 出口", result.narrativeArc.exit, "pill-jade"],
                  ["⑤ 回響", result.narrativeArc.echo, "pill-gold"],
                ] as const
              ).map(([title, body, badge]) => (
                <div key={title} className="surface-elevated rounded-xl p-3 space-y-1.5">
                  <span
                    className={`inline-block text-[11.5px] px-2 py-0.5 rounded-full font-bold ${badge}`}
                  >
                    {title}
                  </span>
                  <p className="text-[11px] leading-relaxed text-[var(--text-main)]/90">{body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.cardRelations && result.cardRelations.length > 0 && (
          <div className="space-y-2">
            <div className="font-bold tone-indigo">
              牌間關係解析（經典名組合・對位鏡像・愚人之旅・同花色演進）
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {result.cardRelations.map((rel, rIdx) => {
                const digClass =
                  rel.dignity === "相生助力"
                    ? "pill-jade"
                    : rel.dignity === "相克張力"
                    ? "pill-cinnabar"
                    : rel.dignity === "同象強化"
                    ? "pill-gold"
                    : "pill-indigo";
                return (
                  <div key={rIdx} className="surface-elevated rounded-xl p-3 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-bold text-[var(--text-main)]">
                        {rel.cardsLabel}
                        <span className="text-[11.5px] font-normal text-[var(--text-muted)] ml-1.5">
                          ({rel.pairLabel})
                        </span>
                      </span>
                      <span className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold ${digClass}`}>
                        {rel.relationType} · {rel.dignity}
                      </span>
                    </div>
                    <div className="text-xs tone-gold font-semibold">依據：{rel.basis}</div>
                    <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                      {rel.insight}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Spread-Wide Visual Motif Echoes & Carl Jung Psychological Axis */}
        {result.visualArchetypeSynthesis && (
          <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="font-bold tone-indigo flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                全陣圖像共鳴 × 榮格心理軸線
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-bold">
                {result.visualArchetypeSynthesis.dominantColorAtmosphere}
              </span>
            </div>

            <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]/92">
              {result.visualArchetypeSynthesis.colorAtmosphereNote}
            </p>

            <div className="surface-card rounded-xl p-3 border-l-3 border-[var(--accent-cyan)] space-y-2">
              <div className="font-bold tone-indigo text-[11px]">榮格原型互動對話</div>
              <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]/92">
                {result.visualArchetypeSynthesis.archetypeDialogue}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.visualArchetypeSynthesis.activeJungianFamilies.map((f) => (
                  <span
                    key={f.family}
                    className="text-[11.5px] px-2 py-0.5 rounded-full surface-elevated border border-[var(--border-subtle)] font-semibold"
                  >
                    {f.family} · {f.count} 張（{f.cards.join("、")}）
                  </span>
                ))}
              </div>
            </div>

            {result.visualArchetypeSynthesis.recurringMotifs.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold tone-gold">跨牌重複視覺意象共鳴</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {result.visualArchetypeSynthesis.recurringMotifs.map((m) => (
                    <div
                      key={m.motif}
                      className="surface-card rounded-xl p-2.5 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold tone-cinnabar">✦ {m.motif}</span>
                        <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-gold font-bold">
                          共鳴 ×{m.count}（{m.cards.join("、")}）
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                        {m.insight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 1-10 Minor Arcana Numerological Lifecycle Progression (King7D / julianduque inspired) */}
        {result.numerologyProgression && (
          <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="font-bold tone-gold">小牌 1–10 數字生命週期進程</div>
              <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-bold">
                {result.numerologyProgression.dominantPhase}
              </span>
            </div>
            <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]/92">
              {result.numerologyProgression.stageSummary}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-center text-xs">
              {(
                [
                  ["萌芽 1–3", result.numerologyProgression.counts.seed1to3, "pill-jade"],
                  ["試煉 4–6", result.numerologyProgression.counts.test4to6, "pill-cinnabar"],
                  ["深耕 7–9", result.numerologyProgression.counts.craft7to9, "pill-indigo"],
                  ["收官 10", result.numerologyProgression.counts.climax10, "pill-gold"],
                  ["大阿爾克那", result.numerologyProgression.counts.major, "pill-cinnabar"],
                  ["宮廷人物", result.numerologyProgression.counts.court, "pill-indigo"],
                ] as const
              ).map(([lbl, cnt, cls]) => (
                <div
                  key={lbl}
                  className={`rounded-lg px-2 py-1.5 ${
                    cnt > 0 ? `${cls} font-bold` : "surface-card text-[var(--text-muted)] opacity-60"
                  }`}
                >
                  <div>{lbl}</div>
                  <div className="font-mono text-xs mt-0.5">{cnt} 張</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {result.numerologyPatterns && result.numerologyPatterns.length > 0 && (
          <div className="space-y-1.5">
            {result.numerologyPatterns.map((pat, i) => (
              <div
                key={i}
                className="rounded-xl px-3.5 py-2 pill-gold text-xs leading-relaxed font-medium"
              >
                ✦ {pat}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-tab-enter text-xs">
      <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)] surface-elevated rounded-xl px-3.5 py-2.5">
        <strong className="tone-gold mr-1">輔助說明：</strong>
        {result.auxiliaryRoleNote ||
          "「隱藏牌」就像桌子底下的背景音樂，代表潛意識顧慮或次要氛圍；僅佔 ≤15% 輔助權重，絕不推翻主牌陣本身的好壞與勝負結論。"}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {result.shadowCard && (
          <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] flex items-start gap-3.5">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: getTarotArtworkPath(result.shadowCard!.cardId),
                  title: `${result.shadowCard!.roman}. ${result.shadowCard!.name}（${result.shadowCard!.nameEn}）`,
                  subtitle: `牌底隱藏暗牌（低權重輔助背景）· ${result.shadowCard!.element}象`,
                })
              }
              className="w-20 sm:w-22 aspect-[2/3] rounded-lg overflow-hidden bg-[#0e0d0b] shrink-0 cursor-pointer"
            >
              <img
                src={getTarotArtworkPath(result.shadowCard.cardId)}
                alt={result.shadowCard.name}
                className="w-full h-full object-cover" loading="lazy" decoding="async" />
            </button>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11.5px] font-bold tone-indigo">牌底隱藏暗牌（Shadow Card）</span>
                <span className="text-xs px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)]">
                  低權重 ≤15%
                </span>
              </div>
              <div className="font-serif-editorial font-bold text-sm">
                {result.shadowCard.roman}. {result.shadowCard.name}
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                <strong className="text-[var(--text-main)]">白話定位：</strong>
                藏在幕後的潛意識顧慮或次要環境底色——「
                {result.shadowCard.keywords.slice(0, 2).join("、")}」。
                {result.shadowCard.interpretation}
              </p>
            </div>
          </div>
        )}

        {result.quintessenceCard && (
          <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] flex items-start gap-3.5">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: getTarotArtworkPath(result.quintessenceCard!.cardId),
                  title: `${result.quintessenceCard!.roman}. ${result.quintessenceCard!.name}（${result.quintessenceCard!.nameEn}）`,
                  subtitle: `靈數精髓心法牌（Mary K. Greer 1984 縮算法 · 總數 ${result.quintessenceCard!.sumTotal}）`,
                })
              }
              className="w-20 sm:w-22 aspect-[2/3] rounded-lg overflow-hidden bg-[#0e0d0b] shrink-0 cursor-pointer"
            >
              <img
                src={getTarotArtworkPath(result.quintessenceCard.cardId)}
                alt={result.quintessenceCard.name}
                className="w-full h-full object-cover" loading="lazy" decoding="async" />
            </button>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11.5px] font-bold tone-gold">靈數精髓心法（Quintessence）</span>
                <span className="text-xs px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)]">
                  Mary K. Greer・輔助心法
                </span>
              </div>
              <div className="font-serif-editorial font-bold text-sm">
                {result.quintessenceCard.roman}. {result.quintessenceCard.name}
                <span className="text-[11.5px] font-sans font-normal text-[var(--text-muted)] ml-1.5">
                  總數 {result.quintessenceCard.sumTotal} 縮算
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
                <strong className="text-[var(--text-main)]">白話定位：</strong>
                依主牌數字加總提煉出的處世心法（非實體抽牌位），供作收尾溫和提醒：
                {result.quintessenceCard.meaning}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
