"use client";

import React, { useEffect, useRef, useState } from "react";
import type {
  BirthInput,
  CompatibilityResult,
  UnifiedAnalysisResponse,
} from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { PaywallGate } from "@/components/common/PaywallGate";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { CompatibilityStudioPanel } from "@/components/panels/CompatibilityStudioPanel";
import { HeartHandshake } from "lucide-react";

/**
 * Dedicated Standalone Page: 三脈雙人深度合盤 (?tab=compat)
 * Focused purely on East-West three-system compatibility (Bazi × ZiWei SiHua × Western Synastry).
 */
export function CompatTimingPage({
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
  const [loadingCompat, setLoadingCompat] = useState(false);
  const compatAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      compatAbortRef.current?.abort();
    };
  }, []);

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
    compatAbortRef.current?.abort();
    const controller = new AbortController();
    compatAbortRef.current = controller;
    setLoadingCompat(true);
    try {
      const res = await fetch("/api/compat-timing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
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
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
    } finally {
      if (compatAbortRef.current === controller) setLoadingCompat(false);
    }
  };

  return (
    <div className="space-y-5 animate-tab-enter">
      <SongFolioHero
          backdropMotif="fengshui"
        eyebrow="05 · THREE-SYSTEM COMPATIBILITY"
        sealLabel="卷十五・雙人合盤"
        title="三脈雙人深度合盤"
        subtitle="融合東方八字五行互補、紫微斗數四化互飛與西洋比較盤相位，支援「全維度／伴侶感情／事業合夥」三種鏡頭交叉檢驗雙方默契與磨合機制。"
        icon={<HeartHandshake className="w-4 h-4 tone-brand" />}
        actions={
          <InfoExplainer
            compact
            label="合盤要訣"
            title="三脈雙人深度合盤閱讀指南"
            summary="結合八字五行互補、紫微四化互飛與西洋比較盤相位，同時評估感情伴侶與商業合夥人的互動慣性、優勢互補與溝通盲點。"
            details={[
              "雙人合盤不只看感情，也非常適合檢視創業合夥人與核心夥伴：若對方最旺五行正好補益你的喜用神，合作往往事半功倍。",
              "合盤分數偏低代表雙方節奏與決策慣性差異較大、需要刻意建立分工與溝通協議，並非不能長期相處。",
            ]}
          />
        }
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-md pill-gold font-semibold">
            我方日主：{data.bazi.dayMaster.gan}（{data.bazi.dayMaster.element}）
          </span>
          <span className="px-2.5 py-1 rounded-md pill-brand font-semibold">
            本命喜用：{data.bazi.dayMaster.xiYong.join("、")}
          </span>
          <span className="px-2.5 py-1 rounded-md surface-elevated font-medium text-[var(--text-secondary)]">
            太陽 {data.western.sunSign} · 上升 {data.western.ascendantApprox}
          </span>
        </div>
      </SongFolioHero>

      <PaywallGate
        tier={tier}
        feature="compat_and_timing"
        title="解鎖「三脈雙人深度合盤」完整分析"
        description="計算伴侶、家人或商業合夥人的八字五行互補、紫微四化互飛與西洋比較盤相位，一次看清雙方互補紅利與磨合協議。"
        bullets={[
          "雙人五行互補評分＋天干五合／地支六合六沖與喜用補益診斷",
          "紫微斗數四化互飛（化祿／化權／化科／化忌落宮）與西洋比較盤核心相位",
          "支援全維度、伴侶感情、事業合夥三鏡頭切換與專屬相處協議",
        ]}
        onUpgradeClick={onUpgradeClick}
      >
        <CompatibilityStudioPanel
          primaryInput={primaryInput}
          data={data}
          savedProfiles={savedProfiles}
          partnerDate={partnerDate}
          partnerTime={partnerTime}
          partnerGender={partnerGender}
          onUpdatePartner={updatePartner}
          compat={compat}
          loadingCompat={loadingCompat}
          onRunCompat={runCompat}
        />
      </PaywallGate>
    </div>
  );
}
