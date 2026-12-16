"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Camera,
  CameraOff,
  Eye,
  HeartPulse,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import type { BayesianLivingChartResult } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  FACIAL_SCAN_STORAGE_KEY,
  type StoredFacialScanSnapshot,
} from "@/lib/engines/metaphysicalLivingCoreEngine";
import {
  computeCraniofacialSocialLens,
  computeFacsAllostaticLoad,
  extractPosRppgVitals,
  fuseFacialWithLivingChart,
  type PosRppgVitalsResult,
  type RgbFrameSample,
} from "@/lib/engines/facialBioSignalEngine";

type ScanPresetId = "rested" | "masking_busy" | "fatigued";
type CameraStatus = "idle" | "requesting" | "scanning" | "completed" | "error";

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
}> = [
  {
    id: "rested",
    label: "情境範例：精神飽滿",
    au4: 0.12,
    au6: 0.65,
    au12: 0.68,
    au15: 0.08,
    jaw: 0.1,
    ear: [0.31, 0.3, 0.32, 0.29, 0.31, 0.3, 0.32, 0.31],
    hrHz: 1.08,
    respHz: 0.22,
  },
  {
    id: "masking_busy",
    label: "情境範例：忙碌緊繃",
    au4: 0.56,
    au6: 0.18,
    au12: 0.68,
    au15: 0.25,
    jaw: 0.58,
    ear: [0.27, 0.26, 0.21, 0.25, 0.24, 0.26, 0.2, 0.25],
    hrHz: 1.38,
    respHz: 0.33,
  },
  {
    id: "fatigued",
    label: "情境範例：專注疲勞",
    au4: 0.72,
    au6: 0.1,
    au12: 0.15,
    au15: 0.62,
    jaw: 0.64,
    ear: [0.22, 0.18, 0.19, 0.23, 0.17, 0.18, 0.2, 0.19],
    hrHz: 1.48,
    respHz: 0.36,
  },
];

function synthesizeCleanRppgFrames(
  hrHz: number,
  respHz: number,
  fps = 30,
  seconds = 10,
): RgbFrameSample[] {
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

  // Real browser camera permission & on-device optical sampling state
  const [camStatus, setCamStatus] = useState<CameraStatus>("idle");
  const [camError, setCamError] = useState<string | null>(null);
  const [scanProgressPct, setScanProgressPct] = useState<number>(0);
  const [liveRppgResult, setLiveRppgResult] = useState<PosRppgVitalsResult | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopCameraStream = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  const handleStartCameraScan = async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCamStatus("error");
      setCamError("目前瀏覽器不支援相機存取（需 HTTPS 安全連線或現代瀏覽器），可先使用下方情境模擬體驗。");
      return;
    }

    stopCameraStream();
    setCamError(null);
    setLiveRppgResult(null);
    setScanProgressPct(0);
    setCamStatus("requesting");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      streamRef.current = stream;
      setCamStatus("scanning");

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      const samples: RgbFrameSample[] = [];
      const startTime = performance.now();
      const targetDurationMs = 8000; // 8 seconds on-device capture

      const sampleFrame = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas || !streamRef.current) return;

        const elapsed = performance.now() - startTime;
        const pct = Math.min(100, Math.round((elapsed / targetDurationMs) * 100));
        setScanProgressPct(pct);

        if (video.readyState >= 2) {
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (ctx) {
            const cw = 64;
            const ch = 64;
            canvas.width = cw;
            canvas.height = ch;
            // Sample center forehead/cheek ROI only, never persist image
            const vw = video.videoWidth || 320;
            const vh = video.videoHeight || 240;
            const sx = Math.round(vw * 0.35);
            const sy = Math.round(vh * 0.25);
            const sw = Math.round(vw * 0.3);
            const sh = Math.round(vh * 0.3);
            ctx.drawImage(video, sx, sy, sw, sh, 0, 0, cw, ch);
            const imgData = ctx.getImageData(0, 0, cw, ch).data;

            let rSum = 0;
            let gSum = 0;
            let bSum = 0;
            const pxCount = imgData.length / 4;
            for (let i = 0; i < imgData.length; i += 4) {
              rSum += imgData[i];
              gSum += imgData[i + 1];
              bSum += imgData[i + 2];
            }
            samples.push({
              r: rSum / pxCount,
              g: gSum / pxCount,
              b: bSum / pxCount,
            });
          }
        }

        if (elapsed < targetDurationMs) {
          rafRef.current = requestAnimationFrame(sampleFrame);
        } else {
          const actualFps = Math.max(12, Math.round(samples.length / (targetDurationMs / 1000)));
          const result = extractPosRppgVitals(samples, actualFps);
          setLiveRppgResult(result);
          stopCameraStream();
          setCamStatus("completed");
        }
      };

      rafRef.current = requestAnimationFrame(sampleFrame);
    } catch (err) {
      stopCameraStream();
      setCamStatus("error");
      const name = err instanceof Error ? err.name : "";
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        setCamError(
          "尚未授予相機權限。若要使用即時光影氣色掃描，請於裝置系統設定或瀏覽器權限設定中允許相機後重試。",
        );
      } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
        setCamError("偵測不到可用的前置鏡頭裝置，可直接點選下方「情境範例」體驗互動解析。");
      } else if (name === "NotReadableError") {
        setCamError("相機目前正被其他應用程式佔用，請關閉後再試一次。");
      } else {
        setCamError("目前無法開啟相機進行取樣，已自動切換為安全情境範例。");
      }
    }
  };

  const handleStopCamera = () => {
    stopCameraStream();
    setCamStatus("idle");
    setScanProgressPct(0);
  };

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

  const simulatedRppg = useMemo(() => {
    const frames = synthesizeCleanRppgFrames(activePreset.hrHz, activePreset.respHz, 30, 10);
    return extractPosRppgVitals(frames, 30);
  }, [activePreset]);

  const activeRppg = liveRppgResult ?? simulatedRppg;

  const fusion = useMemo(
    () => fuseFacialWithLivingChart(living, lens, facs, activeRppg),
    [living, lens, facs, activeRppg],
  );

  // Sync latest facial/rPPG sensor snapshot into Metaphysics-First Living Core
  useEffect(() => {
    try {
      const snapshot: StoredFacialScanSnapshot = {
        capturedAt: new Date().toISOString(),
        energyVerdict: facs.fatigueVerdict,
        eyeFatiguePct: facs.perclosPct,
        browTensionPct: facs.allostaticLoadPct,
        heartRateBpm: activeRppg.heartRateBpm ?? 72,
        respRateRpm: activeRppg.respiratoryRateBpm ?? 15,
        maskingGapPct: facs.duchenneMaskingPct,
      };
      window.localStorage.setItem(FACIAL_SCAN_STORAGE_KEY, JSON.stringify(snapshot));
      window.dispatchEvent(new Event("genshu-sensor-updated"));
    } catch {
      // ignore storage errors
    }
  }, [
    facs.fatigueVerdict,
    facs.perclosPct,
    facs.allostaticLoadPct,
    activeRppg.heartRateBpm,
    activeRppg.respiratoryRateBpm,
    facs.duchenneMaskingPct,
  ]);

  return (
    <section
      id="lab-mod-facial-scan"
      className="scroll-mt-24 antique-frame rounded-2xl p-5 sm:p-6 space-y-5"
    >
      {/* Strict 3-Tier Header — Zero Academic Jargon */}
      <div className="space-y-3">
        <div>
          <p className="text-[11px] tracking-[0.14em] uppercase text-[var(--accent-brand)] font-semibold">
            氣色印象與節律互動（非醫療參考）
          </p>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-2">
            <Eye className="w-4 h-4 text-[var(--accent-brand)]" />
            看看你的第一印象氣場，以及目前是否處於高壓緊繃
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
            可選擇開啟前鏡頭進行 8 秒自然光光影節律互動，或直接點選下方情境範例。系統僅在本機記憶體讀取光影亮度變化並即時銷毀影格，絕不拍照、不錄影、不上傳。
          </p>
        </div>

        {/* Row 1: Camera permission button + demo presets */}
        <div className="flex flex-wrap items-center gap-2">
          {camStatus === "scanning" || camStatus === "requesting" ? (
            <button
              type="button"
              onClick={handleStopCamera}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-cinnabar)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-cinnabar)] bg-[var(--bg-card-elevated)] cursor-pointer"
            >
              <CameraOff className="w-3.5 h-3.5" />
              <span>停止相機取樣 ({scanProgressPct}%)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartCameraScan}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-[var(--btn-primary-text)] cursor-pointer"
              style={{ backgroundColor: "var(--accent-brand)" }}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{liveRppgResult ? "重新開啟鏡頭掃描" : "開啟前置鏡頭・8 秒氣色掃描"}</span>
            </button>
          )}

          {PRESET_SCENARIOS.map((sc) => {
            const active = !liveRppgResult && presetId === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setLiveRppgResult(null);
                  setPresetId(sc.id);
                }}
                className="rounded-full border px-3 py-1.5 text-xs font-medium transition cursor-pointer"
                style={{
                  borderColor: active ? "var(--accent-brand)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--bg-card-elevated)" : "transparent",
                  color: active ? "var(--accent-brand)" : "var(--text-muted)",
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
              color: glareGuard ? "var(--accent-gold)" : "var(--text-muted)",
            }}
          >
            {glareGuard ? "強光防呆：已開啟" : "模擬戶外強光"}
          </button>
        </div>

        {/* Row 2: Static semantic highlight pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="tier-tag-static pill-brand font-medium">
            {lens.firstImpressionArchetype}
          </span>
          <span className="tier-tag-static pill-gold font-medium">
            {facs.fatigueVerdict}
          </span>
          <span className="tier-tag-static">
            身心活力參考 {fusion.calibratedMicroEnergy}/100 · {liveRppgResult ? "實測鏡頭取樣" : "互動情境範例"}
          </span>
        </div>

        {/* Row 3: Simple privacy & non-medical assurance (Apple 1.4.1 / Google Play Health) */}
        <div className="rounded-xl reading-well border border-[var(--border-subtle)] px-3.5 py-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
          <strong className="text-[var(--text-main)]">隱私與非醫療聲明：</strong>
          100% 裝置本機運算，不拍照、不錄影、不留存生物特徵。本互動工具透過光影變化估算節律趨勢，僅供一般身心自我覺察與生活作息參考，並非醫療器材，亦不提供心率監測、醫療診斷或健康處置依據。
        </div>
      </div>

      {/* Live Camera Viewport (only mounted when requesting / scanning) */}
      {(camStatus === "requesting" || camStatus === "scanning") && (
        <div className="rounded-2xl border border-[var(--accent-brand)] bg-[var(--bg-card-elevated)] p-4 flex flex-col sm:flex-row items-center gap-4">
          <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-[var(--accent-brand)] bg-black/20 shrink-0">
            <video
              ref={videoRef}
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
          </div>
          <div className="space-y-2 flex-1 w-full text-xs">
            <div className="font-semibold text-[var(--text-main)]">
              {camStatus === "requesting"
                ? "正在等待瀏覽器相機權限確認…"
                : "請保持臉部在圓框中央、自然呼吸（約 8 秒完成）"}
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--bg-card)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-150"
                style={{
                  width: `${scanProgressPct}%`,
                  backgroundColor: "var(--accent-brand)",
                }}
              />
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              系統僅擷取中心區域的平均光影變化估算節律趨勢（非醫療量測），結束後自動關閉相機。
            </p>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />

      {camStatus === "error" && camError && (
        <div className="rounded-xl border border-[var(--accent-gold)] bg-[var(--bg-card-elevated)] px-4 py-3 text-xs text-[var(--text-main)]">
          {camError}
        </div>
      )}

      {/* Plain-Language 3 Flashcards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {/* Card 1 */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="font-semibold text-[var(--accent-brand)] flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            字卡 1｜別人第一眼怎麼看你
          </div>
          <div className="text-sm font-serif font-bold text-[var(--text-main)]">
            {lens.firstImpressionArchetype}
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
              <span>臉型寬窄比例微調</span>
              <span className="font-mono font-semibold text-[var(--text-main)]">{fwhrSlider.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.55}
              max={2.15}
              step={0.03}
              value={fwhrSlider}
              aria-label="調整臉部寬窄比例"
              onChange={(e) => setFwhrSlider(Number(e.target.value))}
              className="w-full accent-[var(--accent-brand)] cursor-pointer"
            />
          </div>
          <div className="flex flex-wrap gap-1">
            {(
              [
                { id: "balanced", label: "三停均衡" },
                { id: "upper", label: "額頭偏寬" },
                { id: "middle", label: "中庭飽滿" },
                { id: "lower", label: "下顎穩重" },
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

        {/* Card 2 */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="font-semibold text-[var(--accent-gold)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            字卡 2｜眉眼有沒有在硬撐
          </div>
          <div className="text-sm font-serif font-bold text-[var(--text-main)]">
            {facs.fatigueVerdict}
          </div>
          <div className="grid grid-cols-3 gap-2 text-center rounded-lg bg-[var(--bg-card)] p-2">
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">臉部緊繃</div>
              <div className="font-mono font-bold text-[var(--text-main)]">{facs.allostaticLoadPct}%</div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">強顏歡笑</div>
              <div className="font-mono font-bold text-[var(--accent-gold)]">{facs.duchenneMaskingPct}%</div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">眼神疲勞</div>
              <div className="font-mono font-bold text-[var(--accent-brand)]">{facs.perclosPct}%</div>
            </div>
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">{facs.plainSummary}</p>
        </div>

        {/* Card 3 */}
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2.5 text-xs">
          <div className="font-semibold text-[var(--accent-brand)] flex items-center gap-1.5">
            <HeartPulse className="w-3.5 h-3.5" />
            字卡 3｜光影脈動與呼吸節奏參考
          </div>
          <div className="text-sm font-serif font-bold text-[var(--text-main)]">
            {activeRppg.qualityStatus === "valid"
              ? `光影活力參考 ${activeRppg.vitalityScore0to100} / 100`
              : "光線不足・請移至明亮處重測"}
          </div>
          <div className="grid grid-cols-3 gap-2 text-center rounded-lg bg-[var(--bg-card)] p-2">
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">估算脈動/分</div>
              <div className="font-mono font-bold text-[var(--text-main)]">
                {activeRppg.heartRateBpm ?? "--"}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">估算呼吸/分</div>
              <div className="font-mono font-bold text-[var(--accent-brand)]">
                {activeRppg.respiratoryRateBpm ?? "--"}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-[var(--text-muted)]">放鬆恢復</div>
              <div className="font-mono font-bold text-[var(--accent-gold)]">
                {activeRppg.rmssdMs ? `${activeRppg.rmssdMs} ms` : "--"}
              </div>
            </div>
          </div>
          <p className="text-[var(--text-muted)] leading-relaxed">{activeRppg.plainSummary}</p>
        </div>
      </div>

      {/* Actionable One-Line Takeaway */}
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-4 py-3 flex items-center gap-2.5 text-xs text-[var(--text-main)]">
        <ShieldCheck className="w-4 h-4 text-[var(--accent-brand)] shrink-0" />
        <span>
          <strong className="text-[var(--accent-brand)]">今天給你的建議：</strong>
          {fusion.actionableCue}
        </span>
      </div>
    </section>
  );
}
