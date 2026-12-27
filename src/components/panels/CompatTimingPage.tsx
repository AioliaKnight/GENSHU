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

export interface CompatPartnerDraft {
  name: string;
  date: string;
  time: string;
  gender: "male" | "female";
  unknownTime: boolean;
}

export interface ComputedCompatSnapshot extends CompatPartnerDraft {
  swapped: boolean;
}

/**
 * Dedicated Standalone Page: 三脈雙人深度合盤 (?tab=compat)
 * Focused purely on East-West three-system compatibility (Bazi × ZiWei SiHua × Western Synastry × 3-Year Shared Transit × Midpoint Composite).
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
  const [partnerName, setPartnerName] = useState("合盤對象");
  const [partnerDate, setPartnerDate] = useState("1994-05-18");
  const [partnerTime, setPartnerTime] = useState("10:30");
  const [partnerGender, setPartnerGender] = useState<"male" | "female">(
    primaryInput.gender === "male" ? "female" : "male"
  );
  const [partnerUnknownTime, setPartnerUnknownTime] = useState(false);
  const [swapped, setSwapped] = useState(false);

  const [compat, setCompat] = useState<CompatibilityResult | null>(null);
  const [computedSnapshot, setComputedSnapshot] = useState<ComputedCompatSnapshot | null>(null);
  const [loadingCompat, setLoadingCompat] = useState(false);
  const [compatError, setCompatError] = useState<string | null>(null);
  const compatAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      compatAbortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const saved = readStorage<Partial<CompatPartnerDraft> | null>(
      STORAGE_KEYS.COMPAT_PARTNER,
      null
    );
    if (saved?.date) {
      setPartnerDate(saved.date);
      if (saved.time) setPartnerTime(saved.time);
      setPartnerGender(saved.gender === "male" ? "male" : "female");
      if (typeof saved.unknownTime === "boolean") setPartnerUnknownTime(saved.unknownTime);
      if (saved.name) setPartnerName(saved.name);
    }
  }, []);

  const updatePartner = (next: Partial<CompatPartnerDraft>) => {
    const merged: CompatPartnerDraft = {
      name: next.name ?? partnerName,
      date: next.date ?? partnerDate,
      time: next.time ?? partnerTime,
      gender: next.gender ?? partnerGender,
      unknownTime: next.unknownTime ?? partnerUnknownTime,
    };
    if (next.name !== undefined) setPartnerName(merged.name);
    if (next.date !== undefined) setPartnerDate(merged.date);
    if (next.time !== undefined) setPartnerTime(merged.time);
    if (next.gender !== undefined) setPartnerGender(merged.gender);
    if (next.unknownTime !== undefined) setPartnerUnknownTime(merged.unknownTime);
    setCompatError(null);
    writeStorage(STORAGE_KEYS.COMPAT_PARTNER, merged);
  };

  const runCompat = async (
    override?: Partial<CompatPartnerDraft> & { swapped?: boolean }
  ) => {
    const draft: CompatPartnerDraft = {
      name: override?.name ?? partnerName,
      date: override?.date ?? partnerDate,
      time: override?.time ?? partnerTime,
      gender: override?.gender ?? partnerGender,
      unknownTime: override?.unknownTime ?? partnerUnknownTime,
    };
    const nextSwapped = override?.swapped ?? swapped;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.date)) {
      setCompatError("請先選擇有效的乙方出生日期（YYYY-MM-DD）。");
      return;
    }

    const partnerInput: BirthInput = {
      name: draft.name,
      date: draft.date,
      time: draft.unknownTime ? "12:00" : draft.time || "12:00",
      unknownTime: draft.unknownTime,
      gender: draft.gender,
      longitude: primaryInput.longitude,
      latitude: primaryInput.latitude,
      timezoneOffset: primaryInput.timezoneOffset,
      targetYear: primaryInput.targetYear,
    };

    const personA = nextSwapped ? partnerInput : primaryInput;
    const personB = nextSwapped ? primaryInput : partnerInput;

    compatAbortRef.current?.abort();
    const controller = new AbortController();
    compatAbortRef.current = controller;
    setLoadingCompat(true);
    setCompatError(null);

    try {
      const res = await fetch("/api/compat-timing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          action: "compatibility",
          personA,
          personB,
        }),
      });
      if (!res.ok) {
        let msg = `合盤推演失敗 (HTTP ${res.status})`;
        try {
          const errJson = (await res.json()) as { error?: string };
          if (errJson?.error) msg = errJson.error;
        } catch {
          // ignore non-json error body
        }
        setCompatError(msg);
        return;
      }
      const result = (await res.json()) as CompatibilityResult;
      setCompat(result);
      setComputedSnapshot({ ...draft, swapped: nextSwapped });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setCompatError("連線異常，無法完成雙人合盤推演，請稍後再試。");
    } finally {
      if (compatAbortRef.current === controller) setLoadingCompat(false);
    }
  };

  const handleToggleSwap = () => {
    const nextSwapped = !swapped;
    setSwapped(nextSwapped);
    if (compat) {
      void runCompat({ swapped: nextSwapped });
    }
  };

  return (
    <div className="space-y-5 animate-tab-enter">
      <SongFolioHero
          backdropMotif="fengshui"
        eyebrow="05 · THREE-SYSTEM COMPATIBILITY"
        sealLabel="卷十六・雙人合盤"
        title="三脈雙人深度合盤"
        subtitle="八字五行互補 × 紫微四化互飛 × 西洋比較盤 × 三年共運與組合中點盤，三鏡頭檢視伴侶與合夥默契。"
        icon={<HeartHandshake className="w-4 h-4 tone-brand" />}
        actions={
          <InfoExplainer
            compact
            label="合盤要訣"
            title="三脈雙人深度合盤閱讀指南"
            summary="結合八字五行互補、紫微四化互飛、西洋比較盤與未來三年共運雷達，同時評估感情伴侶與商業合夥人的互動慣性、推進窗口與溝通盲點。"
            details={[
              "雙人合盤不只看感情，也非常適合檢視創業合夥人與核心夥伴：若對方最旺五行正好補益你的喜用神，合作往往事半功倍。",
              "若只知道對方生日卻不確定出生時辰，可勾選「時辰未知（三柱近似）」，系統會自動對時辰敏感指標採保守折衷權重。",
            ]}
          />
        }
        tags={
          <>
            <span className="tier-tag-static pill-gold font-semibold">
              我方日主：{data.bazi.dayMaster.gan}（{data.bazi.dayMaster.element}）
            </span>
            <span className="tier-tag-static pill-brand font-semibold">
              本命喜用：{data.bazi.dayMaster.xiYong.join("、")}
            </span>
            <span className="tier-tag-static">
              太陽 {data.western.sunSign} · 上升 {data.western.ascendantApprox}
            </span>
          </>
        }
      />

      <PaywallGate
        tier={tier}
        feature="compat_and_timing"
        title="解鎖「三脈雙人深度合盤」完整分析"
        description="計算伴侶、家人或商業合夥人的八字五行互補、紫微四化互飛、西洋比較盤、未來三年共運窗口與組合中點盤，一次看清雙方互補紅利與磨合協議。"
        bullets={[
          "雙人五行互補評分＋天干五合／地支六合六沖與喜用補益解析",
          "紫微斗數四化互飛（化祿／化權／化科／化忌落宮）與西洋比較盤核心相位",
          "未來三年雙人共運雷達、組合中點盤與雙人共同開運五行儀式",
        ]}
        onUpgradeClick={onUpgradeClick}
      >
        <CompatibilityStudioPanel
          primaryInput={primaryInput}
          data={data}
          savedProfiles={savedProfiles}
          partnerName={partnerName}
          partnerDate={partnerDate}
          partnerTime={partnerTime}
          partnerGender={partnerGender}
          partnerUnknownTime={partnerUnknownTime}
          swapped={swapped}
          computedSnapshot={computedSnapshot}
          compatError={compatError}
          onUpdatePartner={updatePartner}
          onToggleSwap={handleToggleSwap}
          compat={compat}
          loadingCompat={loadingCompat}
          onRunCompat={runCompat}
        />
      </PaywallGate>
    </div>
  );
}
