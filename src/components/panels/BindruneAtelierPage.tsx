"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { ElementName, UnifiedAnalysisResponse } from "@/lib/types";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { Wand2 } from "lucide-react";

const BindruneStudio = dynamic(
  () => import("./BindruneStudio").then((m) => m.BindruneStudio),
  {
    loading: () => (
      <div className="surface-card rounded-xl p-6 space-y-4">
        <div className="h-5 w-48 rounded skeleton-shimmer" />
        <div className="h-64 w-full rounded-xl skeleton-shimmer" />
      </div>
    ),
  }
);

/**
 * Dedicated Standalone Page: 合體盧恩符印・刺青＆開運鎖屏工坊 (?tab=bindrune)
 * Decoupled from RunesPanel into Layer 06 (開運造物・命名工坊).
 */
export function BindruneAtelierPage({
  userName,
  data,
}: {
  userName?: string;
  data: UnifiedAnalysisResponse;
}) {
  const baziXiYong: ElementName[] = data.bazi.dayMaster.xiYong;
  const baziWeakElements: ElementName[] = (["木", "火", "土", "金", "水"] as ElementName[]).filter(
    (el) => (data.bazi.elements[el]?.pct ?? 0) <= 15
  );
  const birthRune = data.birthRune;

  return (
    <div className="space-y-5 animate-tab-enter">
      <SongFolioHero
        eyebrow="06 · BINDRUNE TALISMAN & WALLPAPER ATELIER"
        sealLabel="卷十八・符印鎖屏"
        title="合體盧恩符印・刺青＆開運鎖屏工坊"
        subtitle="以北歐正統 Bandrúnir 共柱結合技法，自動對齊你的本命半月盧恩與八字喜用五行，自由客製對稱刺青線稿、燙金護符與高解析手機開運鎖屏桌布。"
        icon={<Wand2 className="w-4 h-4 tone-brand" />}
        actions={
          <InfoExplainer
            compact
            label="造符要訣"
            title="合體盧恩（Bindrune）設計與使用指南"
            summary="合體盧恩將 2 至 4 枚古弗薩克符文沿中軸共柱或鏡像疊合，凝聚單一明確意圖（如財富、守護、專注或感情），可作為刺青線稿或每日手機鎖屏視覺錨點。"
            details={[
              "系統已自動帶入你的八字喜用五行與本命半月盧恩，建議以 2～3 枚符文為主，線條最簡潔有力且不易產生能量干擾。",
              "提供左右鏡像、古典中軸共柱、脊椎／前臂長柱與維京羅盤圓盾四種構圖，並內建五種質感風格（黑墨、朱砂、曜石燙金、手刻古石、五行靈光）。",
              "完成後可直接下載無損 SVG 刺青線稿或高解析度 9:19.5 手機鎖屏桌布，隨時喚醒正向行動意圖。",
            ]}
          />
        }
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {birthRune && (
            <span className="px-2.5 py-1 rounded-md pill-gold font-semibold">
              本命半月符：{birthRune.rune.glyph} {birthRune.rune.nameZh}（{birthRune.rune.element}象）
            </span>
          )}
          <span className="px-2.5 py-1 rounded-md pill-jade font-semibold">
            本命喜用：{baziXiYong.join("、")}
          </span>
          {baziWeakElements.length > 0 && (
            <span className="px-2.5 py-1 rounded-md surface-elevated font-medium text-[var(--text-secondary)]">
              原局偏弱：{baziWeakElements.join("、")}
            </span>
          )}
        </div>
      </SongFolioHero>

      <BindruneStudio
        userName={userName}
        birthRune={birthRune}
        baziXiYong={baziXiYong}
        baziWeakElements={baziWeakElements}
      />
    </div>
  );
}
