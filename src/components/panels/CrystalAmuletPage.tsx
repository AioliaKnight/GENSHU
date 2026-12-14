"use client";

import React from "react";
import dynamic from "next/dynamic";
import type { ElementName, UnifiedAnalysisResponse } from "@/lib/types";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { Gem } from "lucide-react";

const CrystalBraceletStudio = dynamic(
  () => import("./CrystalBraceletStudio").then((m) => m.CrystalBraceletStudio),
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
 * Dedicated Standalone Page: 五行開運水晶手串工坊 (?tab=crystal)
 * Decoupled from RunesPanel into Layer 06 (命理小工具・開運造物).
 */
export function CrystalAmuletPage({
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

  return (
    <div className="space-y-5 animate-tab-enter">
      <SongFolioHero
          backdropMotif="fengshui"
        eyebrow="06 · FIVE-ELEMENT CRYSTAL ATELIER"
        sealLabel="卷十七・開運水晶"
        title="五行開運水晶手串工坊"
        subtitle="自動同步你的八字四參合喜用神與五行偏弱元素，從 15 種天然礦石原礦客製手圍珠數、串珠版型、金屬隔珠與符文銀飾吊墜，並即時匯出高解析客製規格卡。"
        icon={<Gem className="w-4 h-4 tone-gold" />}
        actions={
          <InfoExplainer
            compact
            label="開運要訣"
            title="五行水晶手串挑選與配戴原則"
            summary="水晶手串以你的八字喜用神作為主石能量核心，再依手圍精算顆數與對稱排版，兼具日常配戴美感與五行調候提醒。"
            details={[
              "優先選擇對應「本命喜用神」的主石（木：綠幽靈／橄欖石；火：紫水晶／紅紋石；土：黃水晶／鈦晶；金：白水晶／月光石；水：海藍寶／黑曜石）。",
              "傳統「左進右出」配戴原則：招財、人緣、事業補運系水晶通常戴於左手；避邪、排濁、防護系（如黑曜石、茶晶）多戴於右手。",
              "可點擊下方「依八字喜用一鍵配珠」或自由微調每顆礦石與隔珠，完成後直接下載高解析規格卡供實體訂製參考。",
            ]}
          />
        }
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-md pill-gold font-semibold">
            日主：{data.bazi.dayMaster.gan}（{data.bazi.dayMaster.element} · {data.bazi.dayMaster.strengthLabel}）
          </span>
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

      <CrystalBraceletStudio
        userName={userName}
        baziXiYong={baziXiYong}
        baziWeakElements={baziWeakElements}
      />
    </div>
  );
}
