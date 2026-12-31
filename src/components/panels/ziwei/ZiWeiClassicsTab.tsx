"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { ZiWeiResult } from "@/lib/types";
import { MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionPrimitives";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { MobileDisclosureSection } from "@/components/common/EditorialPrimitives";
import type { matchZiWeiClassicalVerses } from "@/lib/data/ziweiClassicsCanonDB";
import {
  auditZiweiDualStars,
  type ZiweiDualStarAuditResult,
} from "@/lib/data/ziweiDualStar24DB";
import { auditZhongzhouSixtySystem } from "@/lib/data/ziweiSixtyStarSystemsDB";
import { matchTaiweiGusuiCanons } from "@/lib/data/ziweiTaiweiGusuiCanonDB";
import { buildTaiweiDeepCanonViews } from "@/lib/engines/classicalProseComposer";
import { findZiweiQintianInsights } from "@/lib/data/ziweiQintianZihuaModernDB";
import { buildPalaceXingXingFuBrief } from "@/lib/data/ziweiXingXingFuDB";
import { matchZiWeiXuanWeiCanons } from "@/lib/data/ziweiXuanWeiCanonDB";
import { evaluateZiWei83Patterns } from "@/lib/data/ziwei83PatternsDB";

export interface ZiWeiClassicsTabProps {
  ziwei: ZiWeiResult;
  canonMatch: ReturnType<typeof matchZiWeiClassicalVerses>;
  dualStarAudit?: ZiweiDualStarAuditResult;
  onJumpToPalaceAndFocus: (idx: number) => void;
}

export function ZiWeiClassicsTab({
  ziwei,
  canonMatch,
  dualStarAudit: dualStarAuditProp,
  onJumpToPalaceAndFocus,
}: ZiWeiClassicsTabProps) {
  const [classicFilter, setClassicFilter] = useState<string>("全部");
  const [classicLens, setClassicLens] = useState<
    "patterns83" | "verses" | "dual24" | "zhongzhou" | "xuanwei_xing"
  >("patterns83");

  const matchedPatterns83 = useMemo(() => evaluateZiWei83Patterns(ziwei), [ziwei]);

  const dualStarAudit = useMemo(
    () => dualStarAuditProp ?? auditZiweiDualStars(ziwei.palaces),
    [dualStarAuditProp, ziwei.palaces]
  );
  const zhongzhouAudit = useMemo(
    () => auditZhongzhouSixtySystem(ziwei.palaces),
    [ziwei.palaces]
  );
  const xuanWeiHits = useMemo(
    () => matchZiWeiXuanWeiCanons(ziwei.palaces),
    [ziwei.palaces]
  );
  const auraTargets = useMemo(() => {
    const picks = [
      ziwei.palaces.find((p) => p.name.includes("命宮")),
      ziwei.palaces.find((p) => p.name.includes("遷移")),
      ziwei.palaces.find((p) => p.isBodyPalace),
    ].filter((p): p is NonNullable<typeof p> => Boolean(p));
    const seen = new Set<number>();
    return picks
      .filter((p) => {
        if (seen.has(p.index)) return false;
        seen.add(p.index);
        return true;
      })
      .map((p) => ({ palace: p, brief: buildPalaceXingXingFuBrief(p) }))
      .filter((x) => Boolean(x.brief));
  }, [ziwei.palaces]);

  const classicCategories = useMemo(() => {
    const cats = Array.from(new Set(canonMatch.matched.map((v) => v.category)));
    return ["全部", ...cats];
  }, [canonMatch.matched]);

  const filteredVerses = useMemo(() => {
    if (classicFilter === "全部") return canonMatch.matched;
    return canonMatch.matched.filter((v) => v.category === classicFilter);
  }, [canonMatch.matched, classicFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
        <span className="text-xs text-[var(--text-muted)]">
          依典籍視角切換檢視，每次聚焦單一原典體系：
        </span>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="紫微原典分層切換">
          <button
            type="button"
            role="tab"
            aria-selected={classicLens === "patterns83"}
            onClick={() => setClassicLens("patterns83")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer touch-manipulation transition-all ${
              classicLens === "patterns83"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            古典 83 格局核驗（{matchedPatterns83.length}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={classicLens === "verses"}
            onClick={() => setClassicLens("verses")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer touch-manipulation transition-all ${
              classicLens === "verses"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            骨髓／太微古賦（{canonMatch.matched.length}）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={classicLens === "dual24"}
            onClick={() => setClassicLens("dual24")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer touch-manipulation transition-all ${
              classicLens === "dual24"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            諸星問答雙星（{dualStarAudit.totalHits}宮）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={classicLens === "zhongzhou"}
            onClick={() => setClassicLens("zhongzhou")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer touch-manipulation transition-all ${
              classicLens === "zhongzhou"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            中州派六十星系（三階段）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={classicLens === "xuanwei_xing"}
            onClick={() => setClassicLens("xuanwei_xing")}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer touch-manipulation transition-all ${
              classicLens === "xuanwei_xing"
                ? "btn-imperial"
                : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            形性賦 × 斗數宣微（{xuanWeiHits.length}）
          </button>
        </div>
      </div>

      {classicLens === "patterns83" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[var(--text-muted)]">
              以你的本命原局對照古典 83 格局條件，同步檢查「成格、破格煞忌與現代救應做法」：
            </span>
            <Link
              href="/wiki?tab=patterns"
              className="inline-flex min-h-[40px] items-center text-xs font-medium tone-brand hover:underline touch-manipulation"
            >
              瀏覽完整 83 格百科圖譜 ▸
            </Link>
          </div>

          {matchedPatterns83.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {matchedPatterns83.map((pat) => {
                const stPill =
                  pat.status === "純格成局"
                    ? "pill-jade"
                    : pat.status === "險格警訊"
                    ? "pill-cinnabar"
                    : pat.status === "帶煞有破" || pat.status === "空劫折損"
                    ? "pill-gold"
                    : "pill-indigo";
                const patternHref = pat.id ? `/wiki/pattern-${pat.id.toLowerCase()}` : "/wiki";
                return (
                  <article
                    key={pat.id}
                    className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Link
                          href={patternHref}
                          className="inline-flex min-h-[40px] items-center font-serif-editorial font-medium text-[14px] text-[var(--text-main)] hover:text-[var(--accent-brand)] touch-manipulation"
                        >
                          {pat.name}
                        </Link>
                        <span className={`tag-slip text-[length:var(--type-meta)] font-medium ${stPill}`}>
                          {pat.status}
                        </span>
                      </div>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        {pat.source}
                      </span>
                    </div>
                    <p className="text-[13px] tone-jade leading-[1.8]">
                      救應解方：{pat.remedyGuidance}
                    </p>
                    {pat.brokenBy.length > 0 && (
                      <div className="text-[12px] tone-cinnabar font-medium">
                        破格煞忌：{pat.brokenBy.join("、")}
                      </div>
                    )}
                    <details className="pt-1 border-t border-[var(--border-subtle)]/50">
                      <summary className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer select-none py-1 min-h-[40px] inline-flex items-center">
                        查看古書原文
                      </summary>
                      <p className="text-[12.5px] leading-[1.75] text-[var(--text-muted)] font-serif-editorial pt-1">
                        「{pat.verse}」
                      </p>
                    </details>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="text-[13px] text-[var(--text-muted)] py-3 leading-[1.75]">
              此盤不落入極端古典奇格或險格，屬於穩健均衡的結構，建議直接參考「星盤與宮位白話」的主星組合。
            </p>
          )}
        </div>
      )}

      {classicLens === "verses" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[var(--text-muted)]">
              依據命宮主星（{canonMatch.mingStars.join("、") || "空宮借星"}）與三方四正星群，自 36 條古賦原典精準檢索：
            </span>
            <div className="flex flex-wrap gap-1">
              {classicCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setClassicFilter(cat)}
                  className={`min-h-[40px] px-3 py-1 rounded-full text-xs font-semibold cursor-pointer touch-manipulation transition-all ${
                    classicFilter === cat
                      ? "btn-imperial"
                      : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredVerses.length > 0 ? (
            <MotionStaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredVerses.slice(0, 6).map((v) => (
                <MotionStaggerItem key={v.id}>
                  <article className="surface-card card-interactive rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-serif-editorial font-bold text-sm sm:text-[15px] text-[var(--text-main)] tracking-wide">
                          {v.name}
                        </span>
                        <span
                          className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${
                            v.category === "定貴局"
                              ? "pill-gold"
                              : v.category === "定富局"
                              ? "pill-jade"
                              : v.category === "定才藝與異途"
                              ? "pill-indigo"
                              : "pill-cinnabar"
                          }`}
                        >
                          {v.category}
                        </span>
                      </div>
                      <blockquote className="text-xs px-3 py-2 rounded-lg surface-elevated border-l-3 border-[var(--accent-gold)] text-[var(--text-main)]/95">
                        「{v.originalVerse}」
                      </blockquote>
                      <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                        {v.plainMeaning}
                      </p>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[13px] px-3 py-2 rounded-lg surface-elevated leading-[1.8]">
                        <strong className="tone-jade">▸ 現代應用：</strong>
                        {v.modernAdvice}
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tracking-wide">
                        典籍出處：{v.sourceBook}
                      </div>
                    </div>
                  </article>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGrid>
          ) : (
            <p className="text-xs text-[var(--text-muted)] py-4 text-center">
              這一類先空著，看看「全部」裡其他流派怎麼說。
            </p>
          )}
        </div>
      )}

      {classicLens === "dual24" &&
        (dualStarAudit.allHits.length > 0 ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  《紫微斗數全書・諸星問答論》全盤雙星同宮專席
                </h4>
                <p className="text-[13px] text-[var(--text-muted)] mt-0.5 leading-[1.8]">
                  {dualStarAudit.summary}
                </p>
              </div>
              <span className="text-[length:var(--type-meta)] font-mono px-2.5 py-0.5 rounded-full pill-indigo font-semibold">
                命中 {dualStarAudit.totalHits} 組雙星（核心六宮 {dualStarAudit.coreHits.length} 組）
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {dualStarAudit.allHits.map((hit) => (
                <article
                  key={`${hit.palaceIdx}-${hit.canon.ruleId}`}
                  className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {hit.palaceName}（{hit.palaceStem}
                        {hit.palaceBranch}）· {hit.canon.pairKey}
                      </span>
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                        {hit.canon.patternName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToPalaceAndFocus(hit.palaceIdx)}
                      className="min-h-[40px] text-xs px-3 rounded-md border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer touch-manipulation transition-colors"
                    >
                      定位宮位
                    </button>
                  </div>
                  <blockquote className="text-xs px-3 py-1.5 rounded-lg surface-elevated border-l-3 border-[var(--accent-gold)] text-[var(--text-main)]/95">
                    「{hit.canon.classicalQuote}」
                  </blockquote>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                    <strong className="tone-indigo">雙星化學：</strong>
                    {hit.canon.chemistry}
                  </p>
                  <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                    <strong className="tone-gold">四化引動：</strong>
                    {hit.canon.sihuaTrigger}
                  </p>
                  <div className="text-[13px] px-3 py-2 rounded-lg surface-elevated leading-[1.8]">
                    <strong className="tone-jade">▸ 現代落地：</strong>
                    {hit.canon.modernGuidance}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-xs text-[var(--text-muted)] py-4 text-center">
            {dualStarAudit.summary}
          </p>
        ))}

      {classicLens === "zhongzhou" && zhongzhouAudit.lifeSystem && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                王亭之《中州派六十星系》本命 × 官祿三階段演化
              </h4>
              <p className="text-[13px] text-[var(--text-muted)] mt-0.5 leading-[1.8]">
                {zhongzhouAudit.summary}
              </p>
            </div>
            <span className="text-[length:var(--type-meta)] font-mono px-2.5 py-0.5 rounded-full pill-gold font-semibold">
              {zhongzhouAudit.lifeSystem.entry.polarity}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[zhongzhouAudit.lifeSystem, zhongzhouAudit.careerSystem]
              .filter(Boolean)
              .map((item) => {
                const hit = item!;
                return (
                  <article
                    key={`${hit.palaceName}-${hit.entry.ruleId}`}
                    className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {hit.palaceName}（{hit.stem}
                        {hit.branch}）· {hit.entry.systemTitle}
                      </span>
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                        {hit.entry.polarity}
                      </span>
                    </div>
                    <p className="text-[var(--text-muted)] leading-relaxed">
                      {hit.entry.classicalEssence}
                    </p>
                    <div className="grid grid-cols-1 gap-1.5 surface-elevated rounded-lg p-2.5">
                      <div>
                        <strong className="tone-gold">早期涉世：</strong>
                        {hit.entry.earlyStage}
                      </div>
                      <div>
                        <strong className="tone-indigo">中年轉折：</strong>
                        {hit.entry.midStage}
                      </div>
                      <div>
                        <strong className="tone-jade">晚年歸宿：</strong>
                        {hit.entry.lateStage}
                      </div>
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      <strong className="tone-jade">喜見輔星：</strong>
                      {hit.entry.favoredStars}　｜　
                      <strong className="tone-cinnabar">忌見煞忌：</strong>
                      {hit.entry.cautionStars}
                    </div>
                    <div className="text-[13px] px-3 py-2 rounded-lg surface-elevated leading-[1.8]">
                      <strong className="tone-jade">▸ 中州實戰建議：</strong>
                      {hit.entry.modernAction}
                    </div>
                  </article>
                );
              })}
          </div>
          {(() => {
            const mingP = ziwei.palaces.find((p) => p.name.includes("命宮"));
            const careerP = ziwei.palaces.find((p) => p.name.includes("官祿"));
            const wealthP = ziwei.palaces.find((p) => p.name.includes("財帛"));
            const getNames = (p?: typeof mingP) =>
              p
                ? [...p.majorStars.map((s) => s.name), ...p.minorStars.map((s) => s.name)]
                : [];
            const matchedTw = matchTaiweiGusuiCanons(
              getNames(mingP),
              getNames(careerP),
              getNames(wealthP)
            );
            return matchedTw.length > 0 ? (
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-xs font-serif-editorial font-semibold tone-gold">
                  《紫微斗數全書・太微賦 × 骨髓賦》本命三方格局原典印證（{matchedTw.length} 條）
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                  {matchedTw.map((tw) => (
                    <div
                      key={tw.ruleId}
                      className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold text-[var(--text-main)]">
                          {tw.patternName}（{tw.sourceBook}）
                        </span>
                        <span className="text-[length:var(--type-meta)] font-mono pill-gold px-2 py-0.5 rounded-full font-semibold">
                          {tw.polarity}
                        </span>
                      </div>
                      <div className="text-[length:var(--type-meta)] tone-indigo italic">
                        「{tw.classicalVerse}」
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                        {tw.vernacularMeaning}
                      </p>
                      <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                        <strong className="tone-jade">實戰策略：</strong>
                        {tw.modernStrategy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null;
          })()}
          {(() => {
            const mingP = ziwei.palaces.find((p) => p.name.includes("命宮"));
            const careerP = ziwei.palaces.find((p) => p.name.includes("官祿"));
            const wealthP = ziwei.palaces.find((p) => p.name.includes("財帛"));
            const getNames = (p?: typeof mingP) =>
              p
                ? [...p.majorStars.map((s) => s.name), ...p.minorStars.map((s) => s.name)]
                : [];
            const deepHits = buildTaiweiDeepCanonViews(
              getNames(mingP),
              getNames(careerP),
              getNames(wealthP)
            );
            return deepHits.length > 0 ? (
              <MobileDisclosureSection
                title="《太微賦》《骨髓賦》深讀原典"
                badge={`${deepHits.length} 條`}
              >
                <div className="space-y-2.5">
                  {deepHits.map((row, idx) => (
                    <ClassicalProseBlock
                      key={`${row.citation || "twx"}-${idx}`}
                      canon={row.canon}
                      citation={row.citation}
                      bridge={row.bridge}
                      fallbackText={row.fallbackText}
                    />
                  ))}
                </div>
              </MobileDisclosureSection>
            ) : null;
          })()}
          {(() => {
            const mingP = ziwei.palaces.find((pl) => pl.name.includes("命宮"));
            const mingStarNames = mingP ? mingP.majorStars.map((s) => s.name) : [];
            const sihuaNames = ziwei.palaces.flatMap((pl) =>
              pl.majorStars.map((s) => s.mutagen || "").filter(Boolean)
            );
            const qtList = findZiweiQintianInsights(
              mingStarNames,
              sihuaNames,
              ["命宮", "官祿", "財帛"],
              2
            );
            return (
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-xs font-serif-editorial font-semibold tone-indigo">
                  當代實戰派：欽天四化（來因與自化）× 中州深造過宮指引
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                  {qtList.map((qt) => (
                    <div
                      key={qt.id}
                      className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-bold text-[var(--text-main)]">{qt.title}</span>
                        <span className="text-[length:var(--type-meta)] font-mono pill-indigo px-2 py-0.5 rounded-full font-semibold">
                          {qt.sourceBook}
                        </span>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                        {qt.modernLifeManifestation}
                      </p>
                      <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                        <strong className="tone-jade">策略落點：</strong>
                        {qt.practicalStrategy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {classicLens === "xuanwei_xing" && (
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-serif-editorial text-sm text-[var(--text-main)]">
              《紫微斗數全書・形性賦》命遷身氣質畫像
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {auraTargets.map(({ palace, brief }) => (
                <article
                  key={`xxf-${palace.index}`}
                  className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2 text-[12.5px] leading-[1.72]"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial text-sm text-[var(--text-main)]">
                      {palace.name.endsWith("宮") ? palace.name : `${palace.name}宮`}
                      {palace.isBodyPalace ? "（身宮）" : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => onJumpToPalaceAndFocus(palace.index)}
                      className="min-h-[40px] px-2.5 text-xs rounded-md border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer touch-manipulation"
                    >
                      跳宮 ▸
                    </button>
                  </div>
                  <p className="font-serif-editorial text-[var(--text-muted)]">
                    「{brief!.verseLine}」
                  </p>
                  <p className="text-[var(--text-main)]/92">
                    <strong className="tone-gold">氣場：</strong>
                    {brief!.auraSummary}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    <strong className="tone-indigo">心性：</strong>
                    {brief!.mindsetSummary}
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    <strong className="tone-jade">優勢：</strong>
                    {brief!.socialEdge}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
            <h4 className="font-serif-editorial text-sm text-[var(--text-main)]">
              《斗數宣微 × 太微賦・例曰》全盤實盤印證（命中 {xuanWeiHits.length} 條）
            </h4>
            {xuanWeiHits.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {xuanWeiHits.map((hit) => {
                  const toneCls =
                    hit.entry.tone === "jade"
                      ? "pill-jade"
                      : hit.entry.tone === "cinnabar"
                      ? "pill-cinnabar"
                      : hit.entry.tone === "indigo"
                      ? "pill-indigo"
                      : "pill-gold";
                  return (
                    <article
                      key={`xw-${hit.entry.ruleId}`}
                      className="surface-card rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-[12.5px] leading-[1.72]"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="font-medium text-[var(--text-main)]">
                          {hit.entry.title}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className={`tag-slip text-[11.5px] font-medium ${toneCls}`}>
                            {hit.entry.sourceBook}
                          </span>
                          <button
                            type="button"
                            onClick={() => onJumpToPalaceAndFocus(hit.palaceIndex)}
                            className="min-h-[40px] px-2.5 text-xs rounded-md border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer touch-manipulation"
                          >
                            {hit.palaceName} ▸
                          </button>
                        </div>
                      </div>
                      <p className="font-serif-editorial text-[var(--text-muted)]">
                        「{hit.entry.originalVerse}」
                      </p>
                      <p className="text-[var(--text-main)]/92">{hit.plainReading}</p>
                      <p className="text-[12px] tone-jade">實戰：{hit.entry.modernAction}</p>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)] py-3">
                本盤十二宮結構平實，未觸發特殊夾局或沖破條目，順應主星與三方四正節奏即可。
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
