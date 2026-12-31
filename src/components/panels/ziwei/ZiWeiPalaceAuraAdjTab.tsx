"use client";

import React from "react";
import { X } from "lucide-react";
import type { PalaceXingXingFuBrief } from "@/lib/data/ziweiXingXingFuDB";
import type { synthesizePalaceAdjectiveAndGods } from "@/lib/data/ziweiAdjectiveStarsDB";
import {
  getAdjectivePillClass,
  getAdjectiveToneTextClass,
} from "./ziweiHelpers";

export interface ZiWeiPalaceAuraAdjTabProps {
  xingXingFuBrief: PalaceXingXingFuBrief | null;
  activeAdjGods: ReturnType<typeof synthesizePalaceAdjectiveAndGods>;
  showAllAdjectives: boolean;
  inspectedAdjStar: string | null;
  activeAdjDetail: ReturnType<typeof synthesizePalaceAdjectiveAndGods>["stars"][number] | null;
  onToggleShowAllAdjectives: () => void;
  onInspectAdjStar: (starName: string | null) => void;
}

export function ZiWeiPalaceAuraAdjTab({
  xingXingFuBrief,
  activeAdjGods,
  showAllAdjectives,
  inspectedAdjStar,
  activeAdjDetail,
  onToggleShowAllAdjectives,
  onInspectAdjStar,
}: ZiWeiPalaceAuraAdjTabProps) {
  const hasGods = Boolean(
    activeAdjGods.gods.changsheng ||
      activeAdjGods.gods.boshi ||
      activeAdjGods.gods.jiangqian ||
      activeAdjGods.gods.suiqian
  );

  return (
    <div className="space-y-3.5 text-xs">
      {/* 1. First Impression & Temperament (《形性賦》) */}
      {xingXingFuBrief && (
        <div className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2 text-[13px] leading-[1.8]">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-medium text-[13.5px] text-[var(--text-main)]">
              第一印象與處事氣質（{xingXingFuBrief.starNames.join("・")}
              {xingXingFuBrief.isBorrowed ? "借星" : ""}）
            </span>
            <span className="tag-slip pill-gold text-[11.5px] font-medium">《形性賦》</span>
          </div>
          <p className="text-[var(--text-main)]/95">
            <span className="font-medium tone-gold">外在氣場：</span>
            {xingXingFuBrief.auraSummary}
          </p>
          <p className="text-[var(--text-main)]/95">
            <span className="font-medium tone-indigo">思考習慣：</span>
            {xingXingFuBrief.mindsetSummary}
          </p>
          <p className="text-[var(--text-secondary)]">
            <span className="font-medium tone-jade">人際與職場優勢：</span>
            {xingXingFuBrief.socialEdge}
          </p>
          <details className="pt-1 border-t border-[var(--border-subtle)]/50">
            <summary className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer select-none py-1 min-h-[40px] inline-flex items-center">
              查看古書原文
            </summary>
            <p className="text-[12.5px] leading-[1.75] text-[var(--text-muted)] font-serif-editorial pt-1">
              「{xingXingFuBrief.verseLine}」
            </p>
          </details>
        </div>
      )}

      {/* 2. Everyday Detail Stars (Adjective Stars) */}
      {activeAdjGods.stars.length > 0 ? (
        <div className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[13px] text-[var(--text-main)] font-medium">
              影響日常細節的小星（{activeAdjGods.stars.length} 顆）
            </span>
            {activeAdjGods.stars.length > 1 && (
              <button
                type="button"
                onClick={onToggleShowAllAdjectives}
                className="min-h-[40px] px-2.5 text-xs tone-indigo font-medium hover:underline cursor-pointer touch-manipulation"
              >
                {showAllAdjectives ? "收合全部 ▴" : "展開全部詳解 ▾"}
              </button>
            )}
          </div>
          <p className="text-[12px] text-[var(--text-muted)] leading-[1.7]">
            主星決定大方向，這些小星則描繪相處細節、桃花緣分、才藝或小插曲，點任一顆查看說明：
          </p>

          <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)] surface-card rounded-lg px-3 py-2.5 border border-[var(--border-subtle)]/60">
            {activeAdjGods.richNarrative}
          </p>

          {activeAdjGods.matchedCombos.length > 0 && (
            <div className="space-y-1.5">
              {activeAdjGods.matchedCombos.map((cb) => (
                <div
                  key={cb.id}
                  className="rounded-lg px-3 py-2 surface-card border-l-2 border-[var(--accent-gold)] text-[13px] leading-[1.78]"
                >
                  <span className={`font-medium ${getAdjectiveToneTextClass(cb.tone)}`}>
                    組合亮點・{cb.name}：
                  </span>
                  <span className="text-[var(--text-main)]/92">{cb.summary}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {activeAdjGods.stars.map(({ entry }) => {
              const isPicked = inspectedAdjStar === entry.name;
              return (
                <button
                  key={entry.name}
                  type="button"
                  onClick={() => onInspectAdjStar(isPicked ? null : entry.name)}
                  className={`min-h-[40px] text-xs px-3 py-1.5 rounded-full font-medium cursor-pointer touch-manipulation transition-all border inline-flex items-center gap-1 ${
                    isPicked
                      ? "btn-imperial border-transparent"
                      : `surface-card border-[var(--border-subtle)] hover:border-[var(--accent-gold)] ${getAdjectiveToneTextClass(entry.tone)}`
                  }`}
                >
                  <span>{entry.name}</span>
                  <span className="text-[11.5px] opacity-80">· {entry.shortTag}</span>
                </button>
              );
            })}
          </div>

          {activeAdjDetail && !showAllAdjectives && (
            <div className="rounded-lg px-3.5 py-3 surface-card border border-[var(--accent-gold)]/45 text-[13px] leading-[1.78] space-y-1.5 animate-scroll-reveal">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className={`font-medium ${getAdjectiveToneTextClass(activeAdjDetail.entry.tone)}`}>
                    {activeAdjDetail.entry.name}
                  </span>
                  <span
                    className={`tag-slip font-medium text-[11.5px] ${getAdjectivePillClass(activeAdjDetail.entry.tone)}`}
                  >
                    {activeAdjDetail.entry.category} · {activeAdjDetail.entry.shortTag}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectAdjStar(null)}
                  aria-label="收合雜曜解讀"
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-muted)] cursor-pointer touch-manipulation transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[var(--text-main)]/95">
                <span className="font-medium">落在{activeAdjGods.palaceKey}的意思：</span>
                {activeAdjDetail.contextualReading}
              </p>
              <p className="text-[var(--text-muted)]">
                <span className="font-medium">原本特質：</span>
                {activeAdjDetail.entry.classicalEssence}
              </p>
              <p className="pt-1 border-t border-[var(--border-subtle)]/60 tone-jade">
                <span className="font-medium">實用建議：</span>
                {activeAdjDetail.entry.actionTip}
              </p>
            </div>
          )}

          {showAllAdjectives && (
            <div className="grid grid-cols-1 gap-2 pt-0.5">
              {activeAdjGods.stars.map(({ entry, contextualReading }) => (
                <div
                  key={entry.name}
                  className="text-[13px] surface-card rounded-lg px-3 py-2.5 border border-[var(--border-subtle)]/70 leading-[1.78] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`font-medium ${getAdjectiveToneTextClass(entry.tone)}`}>
                      {entry.name}（{entry.shortTag}）
                    </span>
                    <span className="tag-slip text-[11.5px] text-[var(--text-muted)]">
                      {entry.category}
                    </span>
                  </div>
                  <p className="text-[var(--text-main)]/92">{contextualReading}</p>
                  <p className="pt-1 border-t border-[var(--border-subtle)]/50 tone-jade">
                    {entry.actionTip}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] text-[13px] text-[var(--text-muted)] leading-[1.75]">
          這一宮沒有額外小星，日常節奏主要受主星、吉輔與六煞影響。
        </div>
      )}

      {/* 3. Traditional 12-Gods (Collapsed by default) */}
      {hasGods && (
        <details className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)]">
          <summary className="cursor-pointer select-none font-medium text-[13px] text-[var(--text-main)] min-h-[40px] flex items-center justify-between gap-2">
            <span>傳統十二神煞補充（長生 · 博士 · 將前 · 歲前）</span>
            <span className="text-[11.5px] text-[var(--text-muted)]">展開查看</span>
          </summary>
          <div className="pt-3 mt-2 border-t border-[var(--border-subtle)]/60 space-y-2.5">
            <p className="text-[12px] text-[var(--text-muted)] leading-[1.7]">
              傳統命書會多看四組輔助氣機，用來補充這一宮的階段氣氛與環境狀態：
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                activeAdjGods.gods.changsheng,
                activeAdjGods.gods.boshi,
                activeAdjGods.gods.jiangqian,
                activeAdjGods.gods.suiqian,
              ]
                .filter((g): g is NonNullable<typeof g> => Boolean(g))
                .map((g) => (
                  <div
                    key={`${g.group}-${g.name}`}
                    className="surface-card rounded-lg px-3 py-2.5 border border-[var(--border-subtle)]/70 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1.5 text-xs">
                      <span className="text-[var(--text-muted)] font-medium whitespace-nowrap">
                        {g.group.replace("十二神", "")}
                      </span>
                      <span
                        className={`font-medium ${getAdjectiveToneTextClass(g.tone)} whitespace-nowrap`}
                      >
                        {g.name} · {g.shortTag}
                      </span>
                    </div>
                    <p className="text-[12.5px] leading-[1.72] text-[var(--text-secondary)]">
                      {g.plainMeaning}
                    </p>
                    <p className="pt-1 border-t border-[var(--border-subtle)]/50 text-xs leading-[1.6] text-[var(--text-main)]/90">
                      <span className="font-medium tone-jade">做法：</span>
                      {g.actionTip}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        </details>
      )}
    </div>
  );
}
