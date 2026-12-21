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
      <div className="surface-card rounded-[3px] p-6 space-y-4">
        <div className="h-5 w-48 rounded skeleton-shimmer" />
        <div className="h-64 w-full rounded-[3px] skeleton-shimmer" />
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
        sealLabel="卷十八・五行礦石"
        title="五行開運水晶手串工坊"
        subtitle="依你的喜用神配礦石手串，匯出規格卡。"
        icon={<Gem className="w-4 h-4 tone-gold" />}
        actions={
          <InfoExplainer
            compact
            label="開運要訣"
            title="五行水晶手串挑選與配戴原則"
            summary="主石依你的喜用神，顆數依手圍排版。"
            details={[
              "優先選擇對應「本命喜用神」的主石（木：綠幽靈／橄欖石；火：紫水晶／紅紋石；土：黃水晶／鈦晶；金：白水晶／月光石；水：海藍寶／黑曜石）。",
              "傳統「左進右出」配戴原則：招財、人緣、事業補運系水晶通常戴於左手；避邪、排濁、防護系（如黑曜石、茶晶）多戴於右手。",
              "可依喜用自動配珠，或自己微調；完成後下載規格卡給店家製作。",
            ]}
          />
        }
        tags={
          <>
            <span className="tier-tag-static pill-gold font-semibold">
              日主：{data.bazi.dayMaster.gan}（{data.bazi.dayMaster.element} · {data.bazi.dayMaster.strengthLabel}）
            </span>
            <span className="tier-tag-static pill-jade font-semibold">
              本命喜用：{baziXiYong.join("、")}
            </span>
            {baziWeakElements.length > 0 && (
              <span className="tier-tag-static">
                原局偏弱：{baziWeakElements.join("、")}
              </span>
            )}
          </>
        }
      />

      <CrystalBraceletStudio
        userName={userName}
        baziXiYong={baziXiYong}
        baziWeakElements={baziWeakElements}
      />
    </div>
  );
}
