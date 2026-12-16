"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import {
  BINGJIAN_FOUR_PILLARS,
  FACE_TWELVE_PALACES,
  type WuXingKey,
} from "@/lib/data/physiognomyCanonDB";
import {
  analyzeFaceSourceWithAi,
  captureFrameFromVideo,
  getFaceModelStatus,
  preloadFaceLandmarker,
  type AiFacialMetrics,
  type FaceModelStatus,
  type FaceScanStage,
} from "@/lib/engines/faceAiVisionEngine";
import {
  analyzeAiPhysiognomy,
  buildAgePalaceContext,
  type AiPhysiognomyReport,
} from "@/lib/engines/physiognomyEngine";
import {
  AlertCircle,
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  EyeOff,
  Loader2,
  RefreshCw,
  ScanFace,
  ShieldCheck,
  Sparkles,
  SwitchCamera,
  Timer,
  Trash2,
  Upload,
  VideoOff,
} from "lucide-react";

type FaceStudioTab = "ai-scan" | "palaces" | "classics";
type FacingMode = "user" | "environment";

interface FaceReadingStudioPageProps {
  userName?: string;
  birthDate?: string;
  data: UnifiedAnalysisResponse;
}

const SCAN_STAGE_META: Record<FaceScanStage, { step: number; label: string }> = {
  normalizing: { step: 1, label: "校準影像解析度與畫面比例..." },
  "loading-model": { step: 2, label: "啟動本機 478 點 3D 臉部模型..." },
  "detecting-mesh": { step: 2, label: "定位 478 個 3D 臉部網格座標..." },
  "measuring-geometry": { step: 3, label: "執行眼軸滾轉補償、髮際線校正與三停幾何..." },
  "sampling-cielab": { step: 4, label: "採樣額頭／雙頰／淚堂 CIELAB 氣色光譜..." },
  done: { step: 4, label: "解析完成" },
};

function calcAgeFromDate(dateStr?: string, targetYear?: number): number {
  if (!dateStr) return 32;
  const year = Number(dateStr.slice(0, 4));
  const refYear = targetYear || new Date().getFullYear();
  if (!Number.isFinite(year) || year < 1920 || year > refYear) return 32;
  return Math.max(15, Math.min(95, refYear - year));
}

export function FaceReadingStudioPage({
  userName,
  birthDate,
  data,
}: FaceReadingStudioPageProps) {
  const [activeSubTab, setActiveSubTab] = useState<FaceStudioTab>("ai-scan");
  const [selectedPalaceId, setSelectedPalaceId] = useState<string>("ming");

  // Model warm-up state
  const [modelStatus, setModelStatus] = useState<FaceModelStatus>(() => getFaceModelStatus());

  // Photo & AI Analysis state
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoIsBlobUrl, setPhotoIsBlobUrl] = useState(false);
  const [photoAspect, setPhotoAspect] = useState<number>(0.75);
  const [showOverlay, setShowOverlay] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanStage, setScanStage] = useState<FaceScanStage>("normalizing");
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [aiMetrics, setAiMetrics] = useState<AiFacialMetrics | null>(null);

  // Live Camera state
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [facingMode, setFacingMode] = useState<FacingMode>("user");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mobileCamInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const countdownTimerRef = useRef<number | null>(null);

  // Quietly pre-warm 478-pt MediaPipe model when entering Face Reading Studio
  useEffect(() => {
    let active = true;
    setModelStatus("loading");
    preloadFaceLandmarker().then((status) => {
      if (active) setModelStatus(status);
    });
    return () => {
      active = false;
    };
  }, []);

  // Revoke blob URLs on change/unmount
  useEffect(() => {
    return () => {
      if (photoUrl && photoIsBlobUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl, photoIsBlobUrl]);

  const stopCameraStream = useCallback(() => {
    if (countdownTimerRef.current !== null) {
      window.clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    setCountdown(null);
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraOpen(false);
    setIsCameraReady(false);
  }, []);

  // Always release camera when leaving tab or unmounting
  useEffect(() => {
    if (activeSubTab !== "ai-scan") {
      stopCameraStream();
    }
  }, [activeSubTab, stopCameraStream]);

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, [stopCameraStream]);

  const startCamera = useCallback(
    async (targetFacing: FacingMode = facingMode) => {
      setCameraError(null);
      setAnalyzeError(null);

      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setCameraError("此瀏覽器不支援網頁即時鏡頭，請直接點擊下方「上傳照片」或手機相機拍攝。");
        return;
      }

      // Stop any previous stream before opening a new one
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) track.stop();
        streamRef.current = null;
      }

      setIsCameraReady(false);
      setIsCameraOpen(true);

      try {
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: {
              facingMode: { ideal: targetFacing },
              width: { ideal: 1280 },
              height: { ideal: 960 },
            },
          });
        } catch {
          // Graceful fallback if device rejects ideal constraints
          stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
          setIsCameraReady(true);
        }
      } catch (err) {
        stopCameraStream();
        const name = err instanceof Error ? err.name : "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          setCameraError(
            "尚未開啟相機權限：請於瀏覽器網址列允許相機存取，或直接點選「上傳照片」進行本機分析。"
          );
        } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
          setCameraError("此裝置未偵測到可用鏡頭，請直接上傳正面人像照片。");
        } else {
          setCameraError("無法啟動即時鏡頭（可能被其他程式佔用），請改用「上傳照片」。");
        }
      }
    },
    [facingMode, stopCameraStream]
  );

  const toggleFacingMode = useCallback(() => {
    const next: FacingMode = facingMode === "user" ? "environment" : "user";
    setFacingMode(next);
    if (isCameraOpen) {
      void startCamera(next);
    }
  }, [facingMode, isCameraOpen, startCamera]);

  const userAge = useMemo(
    () => calcAgeFromDate(birthDate, data.meta?.targetYear),
    [birthDate, data.meta?.targetYear]
  );

  const baziXiYong = useMemo(
    () => (data.bazi?.dayMaster?.xiYong || ["木"]) as WuXingKey[],
    [data.bazi?.dayMaster?.xiYong]
  );

  const ziweiMainStar = useMemo(() => {
    const ming = data.ziwei?.palaces?.find((p) => p.name === "命宮");
    return ming?.majorStars?.[0]?.name || undefined;
  }, [data.ziwei?.palaces]);

  const ageContext = useMemo(() => buildAgePalaceContext(userAge), [userAge]);

  const aiReport: AiPhysiognomyReport | null = useMemo(() => {
    if (!aiMetrics) return null;
    return analyzeAiPhysiognomy(aiMetrics, {
      age: userAge,
      baziXiYong,
      ziweiMainStar,
    });
  }, [aiMetrics, userAge, baziXiYong, ziweiMainStar]);

  const selectedPalace = useMemo(
    () =>
      FACE_TWELVE_PALACES.find((p) => p.id === selectedPalaceId) ||
      FACE_TWELVE_PALACES[0],
    [selectedPalaceId]
  );

  const setPhotoSafely = useCallback((nextUrl: string | null, isBlob: boolean) => {
    setPhotoUrl((prev) => {
      if (prev && photoIsBlobUrl) URL.revokeObjectURL(prev);
      return nextUrl;
    });
    setPhotoIsBlobUrl(isBlob);
  }, [photoIsBlobUrl]);

  const runAiAnalysisOnFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        setAnalyzeError("請選擇 JPG、PNG 或 WebP 格式的正面人像照片。");
        return;
      }
      stopCameraStream();
      setCameraError(null);
      setAnalyzeError(null);
      setIsAnalyzing(true);
      setScanStage("normalizing");
      setAiMetrics(null);

      const objectUrl = URL.createObjectURL(file);
      setPhotoSafely(objectUrl, true);

      try {
        const img = new Image();
        img.decoding = "async";
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("照片載入失敗，請更換一張清晰正面照片。"));
          img.src = objectUrl;
        });

        const nw = img.naturalWidth || 480;
        const nh = img.naturalHeight || 640;
        setPhotoAspect(Math.max(0.45, Math.min(2.2, nw / nh)));

        const metrics = await analyzeFaceSourceWithAi(img, {
          onStage: (stage) => setScanStage(stage),
        });
        setAiMetrics(metrics);
        setModelStatus(metrics.mode === "mediapipe-478-neural" ? "ready" : "fallback");
      } catch (err) {
        setAnalyzeError(
          err instanceof Error
            ? err.message
            : "AI 影像解析發生異常，請重新選擇清晰正面照片。"
        );
      } finally {
        setIsAnalyzing(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
        if (mobileCamInputRef.current) mobileCamInputRef.current.value = "";
      }
    },
    [setPhotoSafely, stopCameraStream]
  );

  const captureAndAnalyzeFromCamera = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !isCameraReady) return;

    setAnalyzeError(null);
    setCameraError(null);
    setIsAnalyzing(true);
    setScanStage("normalizing");
    setAiMetrics(null);

    try {
      const mirror = facingMode === "user";
      const shot = captureFrameFromVideo(video, mirror);
      stopCameraStream();
      setPhotoAspect(Math.max(0.45, Math.min(2.2, shot.width / shot.height)));
      setPhotoSafely(shot.dataUrl, false);

      const metrics = await analyzeFaceSourceWithAi(shot.canvas, {
        onStage: (stage) => setScanStage(stage),
      });
      setAiMetrics(metrics);
      setModelStatus(metrics.mode === "mediapipe-478-neural" ? "ready" : "fallback");
    } catch (err) {
      setAnalyzeError(
        err instanceof Error
          ? err.message
          : "AI 影像解析發生異常，請保持光線均勻並正面平視鏡頭重拍。"
      );
    } finally {
      setIsAnalyzing(false);
    }
  }, [facingMode, isCameraReady, setPhotoSafely, stopCameraStream]);

  const startCountdownShutter = useCallback(() => {
    if (!isCameraReady || countdown !== null) return;
    setCountdown(3);
    let remaining = 3;
    countdownTimerRef.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        if (countdownTimerRef.current !== null) {
          window.clearInterval(countdownTimerRef.current);
          countdownTimerRef.current = null;
        }
        setCountdown(null);
        void captureAndAnalyzeFromCamera();
      } else {
        setCountdown(remaining);
      }
    }, 1000);
  }, [captureAndAnalyzeFromCamera, countdown, isCameraReady]);

  // Clipboard paste support (Ctrl+V / Cmd+V) when on AI Scan tab
  useEffect(() => {
    if (activeSubTab !== "ai-scan") return;
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of Array.from(items)) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            void runAiAnalysisOnFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [activeSubTab, runAiAnalysisOnFile]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void runAiAnalysisOnFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void runAiAnalysisOnFile(file);
  };

  const clearPhoto = () => {
    stopCameraStream();
    setPhotoSafely(null, false);
    setAiMetrics(null);
    setAnalyzeError(null);
    setCameraError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (mobileCamInputRef.current) mobileCamInputRef.current.value = "";
  };

  const stageMeta = SCAN_STAGE_META[scanStage];

  return (
    <div className="space-y-5">
      <SongFolioHero
        eyebrow="LAYER 06 · SEVEN PILLARS · AI 七相工坊"
        sealLabel="卷二十・AI 面相觀氣"
        title="AI 面相觀氣・七相工坊"
        subtitle={`內建即時鏡頭取景與 478 點 3D 神經網格，結合眼軸滾轉補償與 CIELAB 髮際／氣色光譜，為 ${
          userName || "你"
        } 全自動解析三停五官，並對齊本命八字喜用【${baziXiYong.join(
          "、"
        )}】輸出透明易懂的白話養氣處方。`}
        icon={<ScanFace className="w-4 h-4 tone-brand" />}
        actions={
          <InfoExplainer
            compact
            label="AI 演算法說明"
            title="純本機 AI 面相分析與七相定位"
            summary="本館支援即時鏡頭自拍與本機照片上傳，全面採用自動 AI 視覺特徵擷取，不設任何人為手動滑桿，確保每項解說皆有實測數據與原典依據。"
            details={[
              "零上傳隱私架構：鏡頭畫面與照片僅於瀏覽器本機記憶體進行 MediaPipe 478 點 3D 網格偵測與 CIELAB 膚色採樣，絕不傳送至任何伺服器。",
              "眼軸滾轉補償與髮際線校正：自動依雙眼連線角度校正微幅歪頭誤差，並透過正中線 CIELAB 邊界掃描修正上停高度，避免系統性低估上停。",
              "無臉部防幻覺攔截：若照片模糊、逆光嚴重或非正面人臉，AI 會主動提醒重拍而絕不憑空猜測，並提供拍攝品質三維診斷條。",
              "七相合參定位：依「一命二運三風水，四積陰德五讀書，六名七相」古訓，將 AI 面相結果與八字喜用及實歲流年宮位整合為可落地的 7 日調整建議。",
            ]}
          />
        }
        tags={
          <>
            <span className="tier-tag-static pill-brand font-semibold">
              流年主司：{ageContext.age} 歲 · {ageContext.zone}
            </span>
            <span className="tier-tag-static pill-jade font-semibold">
              {modelStatus === "ready"
                ? "478 點 AI 模型已就緒"
                : modelStatus === "loading"
                ? "478 點模型背景預載中"
                : "100% 本機零上傳 AI"}
            </span>
            {aiReport ? (
              <span className="tier-tag-static pill-gold font-semibold">
                AI 實測三停 {aiReport.socialLens.threeZoneRatioLabel}
              </span>
            ) : (
              <span className="tier-tag-static pill-gold font-semibold">
                即時自拍 · 拖曳上傳 · 剪貼簿貼上
              </span>
            )}
          </>
        }
      />

      {/* Compact Non-Deterministic Seven-Stage Philosophy Banner */}
      <div className="surface-elevated rounded-xl px-4 py-3 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-start gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 tone-brand shrink-0 mt-0.5" />
          <p className="text-[var(--text-secondary)] leading-relaxed">
            <span className="font-bold text-[var(--text-main)]">七相定位：</span>
            依「一命二運三風水，四積陰德五讀書，六名七相」古訓，AI 面相解析反映當下神氣、作息狀態與社交第一印象，著重幫你看見可優化的細節與盲區，絕非宿命定論。
          </p>
        </div>
        <span className="text-[11px] font-mono tone-gold shrink-0">
          {aiReport ? aiReport.socialLens.firstImpressionArchetype : "全自動 AI 解析"}
        </span>
      </div>

      {/* Sub-Navigation Tabs */}
      <div
        role="tablist"
        aria-label="AI 面相觀氣專館分頁"
        className="flex flex-wrap gap-1.5 p-1 rounded-xl segmented-track border border-[var(--border-subtle)] text-xs"
      >
        {(
          [
            ["ai-scan", "AI 全自動面相分析", Cpu],
            ["palaces", "十二宮流年相圖", Compass],
            ["classics", "《冰鑑》神骨氣色原典", BookOpen],
          ] as const
        ).map(([id, label, Icon]) => {
          const active = activeSubTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveSubTab(id)}
              className={`min-h-[40px] sm:min-h-[36px] px-3 py-1.5 rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer touch-manipulation transition-all ${
                active
                  ? "surface-card text-[var(--text-main)] border border-[var(--accent-brand)]/40"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] border border-transparent"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${active ? "tone-brand" : "opacity-75"}`} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* TAB 1: 100% Automatic On-Device AI Face Reading                   */}
      {/* ================================================================= */}
      {activeSubTab === "ai-scan" && (
        <div className="space-y-5">
          {/* Hidden File Inputs (standard upload + native mobile front camera fallback) */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <input
            ref={mobileCamInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handlePhotoUpload}
            className="hidden"
          />

          {/* Top Grid: Live Camera / Photo AI Viewport + Executive Reading */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Camera Viewfinder / Aspect-Locked Photo & AI Landmark Overlay */}
            <div className="lg:col-span-5 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
              {/* Top Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] inline-flex items-center gap-1.5">
                  <Camera className="w-4 h-4 tone-brand" />
                  <span>{isCameraOpen ? "即時鏡頭取景框" : "本機 AI 視覺掃描框"}</span>
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {!isCameraOpen ? (
                    <>
                      <button
                        type="button"
                        onClick={() => void startCamera(facingMode)}
                        disabled={isAnalyzing}
                        className="btn-tactile min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-brand)] text-[var(--btn-primary-text)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>{photoUrl ? "重新自拍" : "開啟鏡頭"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isAnalyzing}
                        className="btn-tactile min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-semibold surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)] hover:border-[var(--accent-brand)]/50 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>{photoUrl ? "換照片" : "上傳照片"}</span>
                      </button>
                      {photoUrl && !isAnalyzing && (
                        <>
                          {aiMetrics && (
                            <button
                              type="button"
                              onClick={() => setShowOverlay((v) => !v)}
                              aria-label={showOverlay ? "隱藏 AI 標線" : "顯示 AI 標線"}
                              title={showOverlay ? "隱藏 AI 標線" : "顯示 AI 標線"}
                              className="btn-tactile min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-semibold surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer"
                            >
                              {showOverlay ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={clearPhoto}
                            aria-label="清除本機照片"
                            title="清除本機照片"
                            className="btn-tactile min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-semibold surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-brand)] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={toggleFacingMode}
                        title="切換前後鏡頭"
                        className="btn-tactile min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-semibold surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <SwitchCamera className="w-3.5 h-3.5" />
                        <span>翻轉</span>
                      </button>
                      <button
                        type="button"
                        onClick={stopCameraStream}
                        title="關閉鏡頭"
                        className="btn-tactile min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-semibold surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-brand)] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <VideoOff className="w-3.5 h-3.5" />
                        <span>關閉</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Main Scan Viewport (Live Camera / Aspect-Matched Result / Dropzone) */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!isCameraOpen) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative w-full aspect-[3/4] max-h-[440px] rounded-xl overflow-hidden reading-well border transition-colors flex items-center justify-center ${
                  isDragging
                    ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]/40"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                {/* MODE A: Live Camera Viewfinder with Archival Oval Alignment Guide */}
                {isCameraOpen ? (
                  <div className="relative w-full h-full bg-[#11100e] flex items-center justify-center">
                    <video
                      ref={videoRef}
                      playsInline
                      muted
                      autoPlay
                      onLoadedMetadata={() => setIsCameraReady(true)}
                      className={`w-full h-full object-cover ${
                        facingMode === "user" ? "-scale-x-100" : ""
                      }`}
                    />

                    {/* Song Archival Face Alignment Guide Overlay */}
                    <svg
                      viewBox="0 0 300 400"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      aria-hidden="true"
                    >
                      <defs>
                        <mask id="genshu-face-guide-mask">
                          <rect width="300" height="400" fill="white" />
                          <ellipse cx="150" cy="186" rx="86" ry="116" fill="black" />
                        </mask>
                      </defs>
                      <rect
                        width="300"
                        height="400"
                        fill="rgba(17, 16, 14, 0.42)"
                        mask="url(#genshu-face-guide-mask)"
                      />
                      <ellipse
                        cx="150"
                        cy="186"
                        rx="86"
                        ry="116"
                        fill="none"
                        stroke="var(--accent-gold)"
                        strokeWidth="1.8"
                        strokeDasharray="6 4"
                        opacity="0.92"
                      />
                      {/* Eye-level & Midline alignment hairlines */}
                      <line
                        x1="82"
                        y1="170"
                        x2="218"
                        y2="170"
                        stroke="var(--accent-jade)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.7"
                      />
                      <line
                        x1="150"
                        y1="78"
                        x2="150"
                        y2="294"
                        stroke="var(--accent-jade)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.55"
                      />
                    </svg>

                    {/* Top Alignment Prompt Pill */}
                    <div className="absolute top-3 inset-x-3 flex justify-center pointer-events-none">
                      <span className="px-3 py-1 rounded-full bg-[#11100e]/75 text-[#f7f2e8] text-[11px] font-medium border border-[#f7f2e8]/20">
                        {!isCameraReady
                          ? "正在啟動鏡頭..."
                          : countdown !== null
                          ? `請平視鏡頭保持自然放鬆・${countdown} 秒後拍攝`
                          : "將臉部對準橢圓框、露出額頭並平視鏡頭"}
                      </span>
                    </div>

                    {/* Large Countdown Overlay */}
                    {countdown !== null && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="w-20 h-20 rounded-full bg-[#11100e]/75 border-2 border-[var(--accent-gold)] text-[#f7f2e8] font-serif-editorial text-4xl font-bold flex items-center justify-center">
                          {countdown}
                        </span>
                      </div>
                    )}

                    {/* Bottom Camera Shutter Controls */}
                    <div className="absolute bottom-3 inset-x-3 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => void captureAndAnalyzeFromCamera()}
                        disabled={!isCameraReady || countdown !== null}
                        className="btn-tactile min-h-[40px] px-4 py-2 rounded-full text-xs font-bold bg-[var(--accent-brand)] text-[var(--btn-primary-text)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Camera className="w-4 h-4" />
                        <span>立即拍攝分析</span>
                      </button>
                      <button
                        type="button"
                        onClick={startCountdownShutter}
                        disabled={!isCameraReady || countdown !== null}
                        className="btn-tactile min-h-[40px] px-3.5 py-2 rounded-full text-xs font-semibold bg-[#11100e]/80 text-[#f7f2e8] border border-[#f7f2e8]/30 hover:border-[var(--accent-gold)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                      >
                        <Timer className="w-3.5 h-3.5" />
                        <span>3 秒自拍</span>
                      </button>
                    </div>
                  </div>
                ) : photoUrl ? (
                  /* MODE B: Aspect-Locked Photo + Pixel-Accurate AI Landmark Overlay */
                  <div className="w-full h-full flex items-center justify-center p-1.5">
                    <div
                      className="relative max-w-full max-h-full rounded-lg overflow-hidden"
                      style={{
                        aspectRatio: String(photoAspect),
                        height: photoAspect < 0.75 ? "100%" : "auto",
                        width: photoAspect >= 0.75 ? "100%" : "auto",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoUrl}
                        alt="本機 AI 面相解析照片"
                        className="w-full h-full object-cover block"
                      />

                      {/* Read-Only Pixel-Aligned AI Landmark & Three-Zone Overlay */}
                      {!isAnalyzing && showOverlay && aiMetrics && aiReport && (
                        <svg
                          viewBox="0 0 100 100"
                          preserveAspectRatio="none"
                          className="absolute inset-0 w-full h-full pointer-events-none"
                          aria-hidden="true"
                        >
                          {/* 36-point Neural Face Oval Contour */}
                          {aiMetrics.overlay.ovalContour.length > 4 && (
                            <polygon
                              points={aiMetrics.overlay.ovalContour
                                .map((pt) => `${(pt.x * 100).toFixed(2)},${(pt.y * 100).toFixed(2)}`)
                                .join(" ")}
                              fill="none"
                              stroke="var(--accent-gold)"
                              strokeWidth="0.55"
                              strokeDasharray="1.6 1"
                              opacity="0.88"
                            />
                          )}

                          {/* Vertical Midline */}
                          <line
                            x1={aiMetrics.overlay.faceCenterX * 100}
                            y1={aiMetrics.overlay.hairlineY * 100}
                            x2={aiMetrics.overlay.faceCenterX * 100}
                            y2={aiMetrics.overlay.chinY * 100}
                            stroke="var(--accent-jade)"
                            strokeWidth="0.4"
                            strokeDasharray="1.2 1.2"
                            opacity="0.82"
                          />

                          {/* AI-Detected Three-Zone Horizontal Reference Lines */}
                          {[
                            { y: aiMetrics.overlay.hairlineY * 100, label: "髮際" },
                            { y: aiMetrics.overlay.browY * 100, label: "印堂" },
                            { y: aiMetrics.overlay.noseBaseY * 100, label: "準頭" },
                            { y: aiMetrics.overlay.chinY * 100, label: "地閣" },
                          ].map((line) => (
                            <g key={line.label}>
                              <line
                                x1={Math.max(4, aiMetrics.overlay.leftCheekX * 100 - 8)}
                                y1={line.y}
                                x2={Math.min(96, aiMetrics.overlay.rightCheekX * 100 + 8)}
                                y2={line.y}
                                stroke="var(--accent-brand)"
                                strokeWidth="0.5"
                                strokeDasharray="2 1.2"
                                opacity="0.92"
                              />
                              <text
                                x={Math.min(97, aiMetrics.overlay.rightCheekX * 100 + 10)}
                                y={Math.min(98, Math.max(4, line.y + 1.1))}
                                textAnchor="start"
                                fontSize="3.1"
                                fill="var(--accent-brand)"
                                fontWeight="700"
                              >
                                {line.label}
                              </text>
                            </g>
                          ))}

                          {/* Key AI Landmark Dots (Eyes, Nose Tip, Mouth Corners) */}
                          {[
                            aiMetrics.overlay.leftEye,
                            aiMetrics.overlay.rightEye,
                            aiMetrics.overlay.noseTip,
                            aiMetrics.overlay.mouthLeft,
                            aiMetrics.overlay.mouthRight,
                          ].map((pt, idx) => (
                            <circle
                              key={idx}
                              cx={pt.x * 100}
                              cy={pt.y * 100}
                              r="1.15"
                              fill="var(--accent-jade)"
                              stroke="var(--bg-card)"
                              strokeWidth="0.35"
                            />
                          ))}
                        </svg>
                      )}
                    </div>

                    {/* Staged Live Scanning Overlay */}
                    {isAnalyzing && (
                      <div className="absolute inset-0 bg-[var(--bg-canvas)]/82 backdrop-blur-[2px] flex flex-col items-center justify-center gap-3 p-5 text-center">
                        <Loader2 className="w-7 h-7 tone-brand animate-spin" />
                        <div className="space-y-1 max-w-[260px]">
                          <p className="text-xs font-bold text-[var(--text-main)]">
                            步驟 {stageMeta.step} / 4 · {stageMeta.label}
                          </p>
                          <div className="w-full h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                            <div
                              className="h-full bg-[var(--accent-brand)] transition-all duration-300"
                              style={{ width: `${stageMeta.step * 25}%` }}
                            />
                          </div>
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          全程於瀏覽器記憶體計算，影像絕不離機、不存檔
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  /* MODE C: Clean Idle Entry with Dual Primary Actions + Drag & Paste */
                  <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                    <div className="w-14 h-14 rounded-full surface-card border border-[var(--border-subtle)] flex items-center justify-center">
                      <ScanFace className="w-7 h-7 tone-brand" />
                    </div>
                    <div className="space-y-1.5 max-w-[270px]">
                      <p className="text-sm font-serif-editorial font-bold text-[var(--text-main)]">
                        {isDragging ? "放開滑鼠即可立即分析" : "開啟鏡頭自拍，或上傳正面照片"}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        支援網頁即時自拍、拖曳照片或直接貼上截圖（Ctrl+V）。AI 會自動校準姿態與髮際線，輸出三停五官與氣色報告。
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => void startCamera("user")}
                        className="btn-tactile min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--accent-brand)] text-[var(--btn-primary-text)] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Camera className="w-4 h-4" />
                        <span>開啟鏡頭自拍</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-tactile min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold surface-card border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-brand)] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Upload className="w-4 h-4" />
                        <span>從相簿上傳</span>
                      </button>
                    </div>

                    <span className="tier-tag-static pill-jade text-[11px] font-semibold">
                      100% 瀏覽器本機運算・不離機、不存檔
                    </span>
                  </div>
                )}
              </div>

              {/* Camera Error with Instant Upload / Mobile Camera Fallback */}
              {cameraError && (
                <div className="rounded-lg p-3 border border-[var(--accent-gold)]/50 bg-[var(--bg-elevated)] text-xs text-[var(--text-main)] space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 tone-gold shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{cameraError}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <button
                      type="button"
                      onClick={() => mobileCamInputRef.current?.click()}
                      className="text-xs font-semibold tone-brand hover:underline cursor-pointer"
                    >
                      改用系統相機拍攝
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-semibold text-[var(--text-secondary)] hover:underline cursor-pointer"
                    >
                      從相簿選擇照片
                    </button>
                  </div>
                </div>
              )}

              {/* Analysis Error with One-Tap Retake */}
              {analyzeError && (
                <div className="rounded-lg p-3 border border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] text-xs text-[var(--text-main)] space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 tone-brand shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{analyzeError}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-6">
                    <button
                      type="button"
                      onClick={() => void startCamera(facingMode)}
                      className="inline-flex items-center gap-1 text-xs font-semibold tone-brand hover:underline cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>開啟鏡頭重拍</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-semibold text-[var(--text-secondary)] hover:underline cursor-pointer"
                    >
                      更換其他照片
                    </button>
                  </div>
                </div>
              )}

              {/* 3-Metric Shooting Quality Bar + Provenance Footer */}
              <div className="rounded-lg p-3 reading-well border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-secondary)] leading-relaxed space-y-2">
                {aiReport ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-semibold text-[var(--text-main)]">
                        {aiReport.detectionModeLabel}
                      </span>
                      <span className="font-mono tone-jade font-semibold">
                        信心度 {aiReport.confidencePct}%
                      </span>
                    </div>

                    {/* 3-Metric Capture Quality Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      <span
                        className={`tier-tag-static text-[10.5px] font-semibold ${
                          aiReport.captureQuality.poseStatus === "good" ? "pill-jade" : "pill-gold"
                        }`}
                      >
                        正面姿態：{aiReport.captureQuality.poseStatus === "good" ? "端正" : "已自動校偏"}
                      </span>
                      <span
                        className={`tier-tag-static text-[10.5px] font-semibold ${
                          aiReport.captureQuality.lightingStatus === "good" ? "pill-jade" : "pill-gold"
                        }`}
                      >
                        光線明度：
                        {aiReport.captureQuality.lightingStatus === "good"
                          ? "均勻"
                          : aiReport.captureQuality.lightingStatus === "dim"
                          ? "偏暗"
                          : "偏亮"}
                      </span>
                      <span
                        className={`tier-tag-static text-[10.5px] font-semibold ${
                          aiReport.captureQuality.framingStatus === "good" ? "pill-jade" : "pill-gold"
                        }`}
                      >
                        取景比例：
                        {aiReport.captureQuality.framingStatus === "good"
                          ? "適中"
                          : aiReport.captureQuality.framingStatus === "too-small"
                          ? "偏遠"
                          : "偏近"}
                      </span>
                    </div>

                    <p>{aiReport.poseQualityNote}</p>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {aiReport.hairlineCalibrationNote}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-[var(--text-main)]">
                      3 秒拍出最高 AI 精度的要訣
                    </p>
                    <p>
                      面向自然窗光或室內均勻柔光，正面平視鏡頭、露出額頭與完整眉眼，避開強逆光與重度美顏濾鏡，AI 即可精準判讀三停、五官與真實氣色。
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* Right: Executive Summary & 4 Core Metrics (or Pre-Upload Overview) */}
            <div className="lg:col-span-7 space-y-4">
              {aiReport ? (
                <>
                  {/* Executive Plain-Language Summary */}
                  <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--accent-brand)]/35 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                      <span className="font-serif-editorial font-bold text-base text-[var(--text-main)] inline-flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 tone-brand" />
                        <span>AI 面相白話總斷</span>
                      </span>
                      <span className="tier-tag-static pill-brand text-[11px] font-semibold">
                        {aiReport.socialLens.firstImpressionArchetype}
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-[1.82] text-[var(--text-main)]">
                      {aiReport.executiveSummary}
                    </p>
                  </div>

                  {/* 4 Core AI Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] text-[var(--text-muted)]">
                        三停比例（上：中：下）
                      </div>
                      <div className="text-base font-mono font-bold text-[var(--text-main)]">
                        {aiReport.socialLens.threeZoneRatioLabel}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {aiReport.threeZoneDeepReading.headline.split("——")[1] || "三停均衡"}
                      </div>
                    </div>

                    <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] text-[var(--text-muted)]">
                        黃金比例對齊（1.618）
                      </div>
                      <div className="text-base font-mono font-bold tone-gold">
                        {aiReport.goldenRatioAlignmentPct}%
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        實測長寬比 {aiReport.goldenRatioActual} · 對稱度 {aiReport.socialLens.symmetryScorePct}%
                      </div>
                    </div>

                    <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] text-[var(--text-muted)]">
                        fWHR 社交第一印象
                      </div>
                      <div className="text-base font-mono font-bold tone-brand">
                        {aiReport.socialLens.fwhr}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {aiReport.socialLens.firstImpressionArchetype}
                      </div>
                    </div>

                    <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] text-[var(--text-muted)]">
                        《冰鑑》神氣明潤指數
                      </div>
                      <div className="text-base font-mono font-bold tone-jade">
                        {aiReport.spiritVitalityIndex} / 100
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {aiReport.complexionInference.spiritStatusLabel}
                      </div>
                    </div>
                  </div>

                  {/* Three-Zone & Age Stage Deep Reading */}
                  <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-2.5">
                    <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {aiReport.threeZoneDeepReading.headline}
                    </h3>
                    <p className="text-xs leading-[1.78] text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-main)]">古典依據：</span>
                      {aiReport.threeZoneDeepReading.classicalBasis}
                    </p>
                    <p className="text-xs leading-[1.78] text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-main)]">白話解析：</span>
                      {aiReport.threeZoneDeepReading.plainInterpretation}
                    </p>
                    <div className="reading-well-accent rounded-lg p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-main)]">
                        流年對照（{aiReport.activeAgeStage.age} 歲）：
                      </span>
                      {aiReport.threeZoneDeepReading.ageSynergyNote}
                    </div>
                  </div>
                </>
              ) : (
                /* Pre-Upload Clean Explainer & Current Age Preview */
                <div className="space-y-4">
                  <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
                    <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                      拍照或上傳後，本機 AI 會自動完成 4 層深度解讀
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {[
                        {
                          title: "1. 滾轉補償 × 髮際校正三停",
                          desc: "自動校正微幅歪頭角度，並以 CIELAB 邊界掃描定位髮際線，精準計算三停比例、1.618 黃金比例與左右對稱度。",
                        },
                        {
                          title: "2. 五官實測特徵自動判讀",
                          desc: "依據印堂寬度、眼裂開合比（EAR）、眼尾傾角、鼻翼比例與口唇線條，直接生成《麻衣神相》《冰鑑》原典＋白話雙軌解析。",
                        },
                        {
                          title: "3. CIELAB 氣色光譜採樣",
                          desc: "於額頭、雙頰與淚堂區域採樣真實像素光譜，自動辨識氣色五行與疲勞度，不靠主觀目測猜測。",
                        },
                        {
                          title: "4. 七階命運 × 八字喜用處方",
                          desc: `將 AI 面相訊號對齊你的本命八字喜用【${baziXiYong.join(
                            "、"
                          )}】與 ${ageContext.age} 歲流年停位，給出 3 條可落地調整建議。`,
                        },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className="reading-well rounded-lg p-3 border border-[var(--border-subtle)] space-y-1"
                        >
                          <div className="font-semibold text-[var(--text-main)]">
                            {item.title}
                          </div>
                          <p className="text-[var(--text-secondary)] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Current Age Stage Card (Always Available from Birth Chart) */}
                  <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        你的當下流年停位：{ageContext.zoneLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveSubTab("palaces")}
                        className="text-xs font-semibold tone-brand hover:underline cursor-pointer"
                      >
                        查看十二宮相圖
                      </button>
                    </div>
                    <p className="text-xs leading-[1.75] text-[var(--text-secondary)]">
                      {ageContext.zoneFocusAdvice}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Full AI Analysis Sections (Shown Immediately After AI Scan Completes) */}
          {aiReport && (
            <>
              {/* 5 AI-Inferred Officer Cards */}
              <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                  <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)] inline-flex items-center gap-1.5">
                    <Eye className="w-4 h-4 tone-brand" />
                    <span>AI 五官與輪廓自動判讀（含實測數據與白話深解）</span>
                  </h3>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    全自動幾何推論・零手動調整
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {aiReport.officerInferences.map((item) => (
                    <div
                      key={item.id}
                      className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-mono text-[var(--text-muted)]">
                            {item.classicalTitle}
                          </div>
                          <h4 className="font-serif-editorial font-bold text-sm text-[var(--text-main)] mt-0.5">
                            {item.inferredTitle}
                          </h4>
                        </div>
                        <span className="tier-tag-static pill-gold text-[10.5px] font-mono">
                          {item.measuredMetricLabel}
                        </span>
                      </div>

                      <p className="text-xs leading-[1.76] text-[var(--text-main)]">
                        {item.plainExplanation}
                      </p>

                      <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                        <span className="font-semibold text-[var(--text-secondary)]">
                          原典依據：
                        </span>
                        {item.classicalMeaning}
                      </p>

                      <div className="reading-well rounded-lg px-3 py-2 border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                        <span className="font-semibold tone-jade">實用微調：</span>
                        {item.actionableTip}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI CIELAB Complexion + Seven-Pillars 7-Day Action Plan */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-5 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                    <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      AI 氣色光譜分析（CIELAB）
                    </h3>
                    <span className="tier-tag-static pill-brand text-[11px] font-semibold">
                      {aiReport.complexionInference.canon.element}行 · {aiReport.complexionInference.canon.label}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-[var(--text-muted)] reading-well rounded-lg px-3 py-2 border border-[var(--border-subtle)]">
                    {aiReport.complexionInference.chromaEvidence}
                  </div>

                  <p className="text-xs leading-[1.78] text-[var(--text-secondary)]">
                    {aiReport.complexionInference.plainExplanation}
                  </p>

                  <div className="reading-well-accent rounded-lg p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-main)]">
                      八字喜用合參處方：
                    </span>
                    {aiReport.complexionInference.baziSynergyPrescription}
                  </div>
                </div>

                <div className="lg:col-span-7 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
                  <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)] pb-2 border-b border-[var(--border-subtle)]">
                    七階命運整合・7 日養氣與氣場行動清單
                  </h3>
                  <div className="space-y-2.5">
                    {aiReport.sevenPillarsActionPlan.map((step) => (
                      <div
                        key={step.pillarTag}
                        className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="tier-tag-static pill-jade text-[10.5px] font-semibold">
                            {step.pillarTag}
                          </span>
                          <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                            {step.title}
                          </span>
                        </div>
                        <p className="text-xs leading-[1.74] text-[var(--text-secondary)]">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: Interactive 12-Palace Archival Face Atlas                  */}
      {/* ================================================================= */}
      {activeSubTab === "palaces" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Archival SVG 12-Palace Blueprint */}
          <div className="lg:col-span-5 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] flex flex-col items-center space-y-3">
            <div className="w-full flex items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                《麻衣神相》十二宮互動相圖
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                點擊宮位檢視原典與建議
              </span>
            </div>

            <div className="w-full max-w-[280px] reading-well rounded-xl p-3 border border-[var(--border-subtle)]">
              <svg
                viewBox="0 0 260 320"
                className="w-full h-auto select-none"
                role="img"
                aria-label="面相十二宮互動示意圖"
              >
                <line x1="26" y1="54" x2="234" y2="54" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <line x1="26" y1="118" x2="234" y2="118" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <line x1="26" y1="184" x2="234" y2="184" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <line x1="26" y1="268" x2="234" y2="268" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <text x="10" y="88" fontSize="9" fill="var(--text-muted)">上停</text>
                <text x="10" y="154" fontSize="9" fill="var(--text-muted)">中停</text>
                <text x="10" y="228" fontSize="9" fill="var(--text-muted)">下停</text>

                <path
                  d="M130 42 C82 42 58 78 58 134 C58 188 76 232 104 256 C115 265 123 268 130 268 C137 268 145 265 156 256 C184 232 202 188 202 134 C202 78 178 42 130 42 Z"
                  fill="var(--bg-card)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.4"
                />
                <path d="M58 122 C48 122 46 154 58 164" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                <path d="M202 122 C212 122 214 154 202 164" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                <path d="M78 115 Q98 107 118 114" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M142 114 Q162 107 182 115" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" />
                <ellipse cx="98" cy="134" rx="14" ry="6" fill="none" stroke="var(--text-muted)" strokeWidth="1.1" />
                <ellipse cx="162" cy="134" rx="14" ry="6" fill="none" stroke="var(--text-muted)" strokeWidth="1.1" />
                <path d="M130 124 L126 172 Q130 179 134 172" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M108 214 Q130 223 152 214" fill="none" stroke="var(--text-muted)" strokeWidth="1.3" strokeLinecap="round" />

                {FACE_TWELVE_PALACES.map((p) => {
                  const isSelected = p.id === selectedPalace.id;
                  const isAgeFocus = ageContext.focusPalaces.some((fp) => fp.id === p.id);
                  return (
                    <g
                      key={p.id}
                      onClick={() => setSelectedPalaceId(p.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={p.cx}
                        cy={p.cy}
                        r={isSelected ? 11 : 8}
                        fill={
                          isSelected
                            ? "var(--accent-brand)"
                            : isAgeFocus
                            ? "var(--accent-gold)"
                            : "var(--bg-elevated)"
                        }
                        fillOpacity={isSelected ? 0.92 : isAgeFocus ? 0.85 : 0.95}
                        stroke={isSelected ? "var(--bg-card)" : "var(--border-strong)"}
                        strokeWidth={isSelected ? 2 : 1}
                      />
                      <text
                        x={p.cx}
                        y={p.cy + 3.2}
                        textAnchor="middle"
                        fontSize="7.5"
                        fontWeight="700"
                        fill={isSelected || isAgeFocus ? "#fff" : "var(--text-main)"}
                      >
                        {p.name.slice(0, 2)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="w-full flex flex-wrap gap-1.5 justify-center">
              {FACE_TWELVE_PALACES.map((p) => {
                const active = p.id === selectedPalace.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPalaceId(p.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      active
                        ? "bg-[var(--accent-brand)] text-[var(--btn-primary-text)]"
                        : "surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Palace Detail + Age-Activated Focus */}
          <div className="lg:col-span-7 space-y-4">
            <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
                <div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">
                    {selectedPalace.zone} · 流年參考 {selectedPalace.ageRangeLabel} · {selectedPalace.anatomicalSite}
                  </div>
                  <h3 className="font-serif-editorial font-bold text-lg text-[var(--text-main)] mt-0.5">
                    {selectedPalace.name}
                  </h3>
                </div>
                <span className="tier-tag-static pill-brand font-semibold text-xs">
                  {selectedPalace.zone}主司
                </span>
              </div>

              <p className="text-xs italic text-[var(--text-secondary)] reading-well rounded-lg px-3 py-2 border-l-2 border-[var(--accent-gold)]">
                {selectedPalace.classicalCitation}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="reading-well rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="font-semibold tone-jade inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>氣色飽滿・順流徵兆</span>
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {selectedPalace.balancedSign}
                  </p>
                </div>
                <div className="reading-well rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="font-semibold tone-brand inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>耗神緊繃・提醒訊號</span>
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {selectedPalace.tensionSign}
                  </p>
                </div>
              </div>

              <div className="reading-well-accent rounded-lg p-3.5 text-xs leading-[1.78] text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-main)]">現代白話養氣建議：</span>
                {selectedPalace.modernGuidance}
              </div>
            </div>

            <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  你的當下流年焦點：{ageContext.zoneLabel}
                </span>
                <span className="text-[11px] font-mono tone-gold">
                  實歲 {ageContext.age} 歲自動對應
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {ageContext.zoneFocusAdvice}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ageContext.focusPalaces.map((fp) => (
                  <button
                    key={fp.id}
                    type="button"
                    onClick={() => setSelectedPalaceId(fp.id)}
                    className="text-left surface-elevated rounded-lg p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/50 transition-colors cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                        {fp.name}
                      </span>
                      <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                        {fp.ageRangeLabel}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[var(--text-secondary)] line-clamp-2">
                      {fp.anatomicalSite}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: 《冰鑑》神・骨・氣・色 Classical Canons                       */}
      {/* ================================================================= */}
      {activeSubTab === "classics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BINGJIAN_FOUR_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                  {pillar.title}
                </h3>
                <span className="tier-tag-static pill-gold text-[11px] font-semibold">
                  《冰鑑》核心綱領
                </span>
              </div>
              <blockquote className="reading-well rounded-lg px-3.5 py-2.5 border-l-2 border-[var(--accent-brand)] text-xs italic text-[var(--text-main)] leading-relaxed">
                「{pillar.quote}」
              </blockquote>
              <p className="text-xs leading-[1.78] text-[var(--text-secondary)]">
                {pillar.modernTranslation}
              </p>
              <div className="text-[11.5px] font-semibold tone-jade">
                現代實踐：{pillar.practiceTip}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
