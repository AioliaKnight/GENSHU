"use client";

import React, { useMemo, useState } from "react";
import { Eye, HeartPulse, ShieldCheck, SlidersHorizontal, Sparkles } from "lucide-react";
import type { BayesianLivingChartResult } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  computeCraniofacialSocialLens,
  computeFacsAllostaticLoad,
  extractPosRppgVitals,
  FACIAL_BIOSIGNAL_ENGINE_VERSION,
  fuseFacialWithLivingChart,
  type RgbFrameSample,
} from "@/lib/engines/facialBioSignalEngine";

type ScanPresetId = "rested" | "masking_busy" | "fatigued";

const PRESET_SCENARIOS: Array<{
  id: ScanPresetId;
  label: string;
  au4: number;
  au6: number;
  au12: number;
  au15: number;
  jaw: number;
  ear: number[];
  hrHz: number;
  respHz: number;
  glare: boolean;
}> = [
  {
    id: "rested",
    label: "精神飽滿・神氣清明",
    au4: 0.12,
    au6: 0.65,
    au12: 0.68,
    au15: 0.08,
    jaw: 0.1,
    ear: [0.31, 0.3, 0.32, 0.29, 0.31, 0.3, 0.32, 0.31],
    hrHz: 1.08, // ~65 BPM
    respHz: 0.22, // ~13 breaths/min
    glare: false,
  },
  {
    id: "masking_busy",
    label: "強顏歡笑・硬撐趕工",
    au4: 0.56,
    au6: 0.18,
    au12: 0.68,
    au15: 0.25,
    jaw: 0.58,
    ear: [0.27, 0.26, 0.21, 0.25, 0.24, 0.26, 0.2, 0.25],
    hrHz: 1.38, // ~83 BPM
    respHz: 0.33, // ~20 breaths/min
    glare: false,
  },
  {
    id: "fatigued",
    label: "用腦過度・眼瞼沉重",
    au4: 0.72,
    au6: 0.1,
    au12: 0.15,
    au15: 0.62,
    jaw: 0.64,
    ear: [0.22, 0.18, 0.19, 0.23, 0.17, 0.18, 0.2, 0.19],
    hrHz: 1.48, // ~89 BPM
    respHz: 0.36, // ~22 breaths/min
    glare: false,
  },
];

function synthesizeCleanRppgFrames(hrHz: number, respHz: number, fps = 30, seconds = 10): RgbFrameSample[] {
  const n = fps * seconds;
  const frames: RgbFrameSample[] = [];
  for (let t = 0; t < n; t++) {
    const sec = t / fps;
    const pulse = Math.sin(2 * Math.PI * hrHz * sec);
    const breath = Math.sin(2 * Math.PI * respHz * sec);
    frames.push({
      r: 192 + 0.55 * pulse + 0.3 * breath,
      g: 146 + 1.45 * pulse + 1.15 * breath,
      b: 126 + 0.45 * pulse + 0.2 * breath,
    });
  }
  return frames;
}

export function FacialBioScanCard({
  living,
}: {
  living: BayesianLivingChartResult;
}) {
  const [presetId, setPresetId] = useState<ScanPresetId>("rested");
  const [fwhrSlider, setFwhrSlider] = useState<number>(1.88);
  const [zoneBias, setZoneBias] = useState<"balanced" | "upper" | "middle" | "lower">("balanced");
  const [glareGuard, setGlareGuard] = useState<boolean>(false);

  const activePreset = PRESET_SCENARIOS.find((p) => p.id === presetId) ?? PRESET_SCENARIOS[0];

  const lens = useMemo(() => {
    const zones =
      zoneBias === "upper"
        ? { u: 124, m: 96, l: 92 }
        : zoneBias === "middle"
          ? { u: 94, m: 126, l: 94 }
          : zoneBias === "lower"
            ? { u: 92, m: 96, l: 124 }
            : { u: 102, m: 104, l: 100 };
    return computeCraniofacialSocialLens({
      upperZonePx: zones.u,
      middleZonePx: zones.m,
      lowerZonePx: zones.l,
      bizygomaticWidthPx: Math.round(140 * fwhrSlider),
      upperFaceHeightPx: 140,
      bilateralAsymmetryPct: presetId === "fatigued" ? 6.5 : 3.2,
    });
  }, [zoneBias, fwhrSlider, presetId]);

  const facs = useMemo(
    () =>
      computeFacsAllostaticLoad({
        au4BrowLowerer: activePreset.au4,
        au6CheekRaiser: activePreset.au6,
        au12LipCornerPuller: activePreset.au12,
        au15LipCornerDepressor: activePreset.au15,
        jawClench: activePreset.jaw,
        earSamples: activePreset.ear,
        ambientGlareFlag: glareGuard,
      }),
    [activePreset, glareGuard],
  );

  const rppg = useMemo(() => {
    const frames = synthesizeCleanRppgFrames(activePreset.hrHz, activePreset.respHz, 30, 10);
    return extractPosRppgVitals(frames, 30);
  }, [activePreset]);

  const fusion = useMemo(
    () => fuseFacialWithLivingChart(living, lens, facs, rppg),
    [living, lens, facs, rppg],
  );

  return (
    <section
      id="lab-mod-facial-scan"
      className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5"
    >
      {/* Strict 3-Tier Header */}
      <div className="space-y-3">
        <div>
          <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
            FACIAL &amp; AUTONOMIC SIGNAL LAB · 氣色神韻與疲勞感測
          </p>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
            <Eye className="w-4 h-4 text-[var(--accent-brand)]" />
            看懂你的「外在第一印象濾鏡」與「身體有沒有在硬撐」
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            白話翻譯：把古典面相的「三停骨相」轉成社交氣場參考，再用眉眼張力（FACS / EAR）與非接觸式心跳呼吸（POS rPPG）抓出你問卷填不出來的真實疲勞。
          </p>
        </div>

        {/* Row 1: Interactive scenario & glare controls */}
        <div className="flex flex-wrap items-center gap-2">
          {PRESET_SCENARIOS.map((sc) => {
            const active = presetId === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setPresetId(sc.id)}
                className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer"
                style={{
                  borderColor: active ? "var(--accent-brand)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--accent-brand)" : "var(--bg-card-elevated)",
                  color: active ? "var(--btn-primary-text)" : "var(--text-main)",
                }}
              >
                {sc.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setGlareGuard((v) => !v)}
            className="rounded-full border px-3 py-1.5 text-xs font-medium cursor-pointer"
            style={{
              borderColor: glareGuard ? "var(--accent-gold)" : "var(--border-strong)",
              backgroundColor: glareGuard ? "var(--bg-card-elevated)" : "transparent",
              color: glareGuard ? "var(--accent-gold)" : "var(--text-muted)",
            }}
          >
            {glareGuard ? "強光防呆：已啟動" : "模擬強光防呆"}
          </button>
        </div>

        {/* Row 2: Static semantic highlight pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="tier-tag-static pill-brand font-medium">
            {lens.firstImpressionArchetype}（fWHR {lens.fwhr}）
          </span>
          <span className="tier-tag-static pill-gold font-medium">
            {facs.fatigueVerdict}
          </span>
          <span className="tier-tag-static">
            校準後精力 {fusion.calibratedMicroEnergy}/100 · 自評信任權重 {Math.round(fusion.selfReportTrustWeight * 100)}%
          </span>
        </div>

        {/* Row 3: Internal metadata / privacy colophon */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--text-muted)]">
          <span className="tier-meta-item">{FACIAL_BIOSIGNAL_ENGINE_VERSION}</span>
          <span className="tier-meta-item">
            Zero-Upload 端側記憶體運算・影像絕不上傳（FACS / EAR / POS rPPG）
          </span>
        </div>
      </div>

      {/* Plain-Language Flashcards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Card 1: Static Social Filter */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[var(--accent-brand)] flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              字卡 1｜別人第一眼怎麼看你
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">{lens.ruleCode}</span>
          </div>
          <div className="text-sm font-serif font-bold text-[var(--text-main)]">
            {lens.firstImpressionArchetype}
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
              <span>調整臉型寬高比 fWHR</span>
              <span className="font-mono font-semibold text-[var(--text-main)]">{fwhrSlider.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.55}
              max={2.15}
              step={0.03}
              value={fwhrSlider}
              aria-label="調整臉部寬高比"
              onChange={(e) => setFwhrSlider(Number(e.target.value))}
              className="w-full accent-[var(--accent-brand)] cursor-pointer"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {(
              [
                { id: "balanced", label: "三停均衡" },
                { id: "upper", label: "上停偏寬" },
                { id: "middle", label: "中停飽滿" },
                { id: "lower", label: "下停穩重" },
              ] as const
            ).map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setZoneBias(z.id)}
                className="rounded-md border px-2 py-0.5 text-[10.5px] cursor-pointer"
                style={{
                  borderColor: zoneBias === z.id ? "var(--accent-brand)" : "var(--border-subtle)",
                  color: zoneBias === z.id ? "var(--accent-brand)" : "var(--text-muted)",
                }}
              >
                {z.label}
              </button>
            ))}
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">{fusion.socialFilterGapNote}</p>
        </div>

        {/* Card 2: FACS & EAR Fatigue */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[var(--accent-gold)] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              字卡 2｜眉眼有沒有在硬撐
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">{facs.ruleCode}</span>
          </div>
          <div className="text-sm font-serif font-bold text-[var(--text-main)]">
            {facs.fatigueVerdict}
          </div>
          <div className="grid grid-cols-3 gap-2 text-center rounded-lg bg-[var(--bg-card)] p-2">
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">肌肉負荷</div>
              <div className="font-mono font-bold text-[var(--text-main)]">{facs.allostaticLoadPct}%</div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">掩飾笑差</div>
              <div className="font-mono font-bold text-[var(--accent-gold)]">{facs.duchenneMaskingPct}%</div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">閉眼疲勞</div>
              <div className="font-mono font-bold text-[var(--accent-brand)]">{facs.perclosPct}%</div>
            </div>
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">{facs.plainSummary}</p>
        </div>

        {/* Card 3: Dual-Band POS rPPG */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-[var(--accent-brand)] flex items-center gap-1.5">
              <HeartPulse className="w-3.5 h-3.5" />
              字卡 3｜氣色心跳與呼吸節奏
            </span>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">{rppg.ruleCode}</span>
          </div>
          <div className="text-sm font-serif font-bold text-[var(--text-main)]">
            氣色活力 {rppg.vitalityScore0to100 ?? "--"} / 100
          </div>
          <div className="grid grid-cols-3 gap-2 text-center rounded-lg bg-[var(--bg-card)] p-2">
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">心率 BPM</div>
              <div className="font-mono font-bold text-[var(--text-main)]">{rppg.heartRateBpm ?? "--"}</div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">呼吸/分</div>
              <div className="font-mono font-bold text-[var(--accent-brand)]">{rppg.respiratoryRateBpm ?? "--"}</div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">HRV 恢復</div>
              <div className="font-mono font-bold text-[var(--accent-gold)]">{rppg.rmssdMs ?? "--"} ms</div>
            </div>
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">{rppg.plainSummary}</p>
        </div>
      </div>

      {/* Actionable One-Line Takeaway */}
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-4 py-3 flex items-center gap-2.5 text-xs text-[var(--text-main)]">
        <ShieldCheck className="w-4 h-4 text-[var(--accent-brand)] shrink-0" />
        <span>
          <strong className="text-[var(--accent-brand)]">白話建議：</strong>
          {fusion.actionableCue}
        </span>
      </div>
    </section>
  );
}
