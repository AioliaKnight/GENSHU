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
  analyzeFaceImageWithAi,
  type AiFacialMetrics,
} from "@/lib/engines/faceAiVisionEngine";
import {
  analyzeAiPhysiognomy,
  buildAgePalaceContext,
  type AiPhysiognomyReport,
} from "@/lib/engines/physiognomyEngine";
import {
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  Cpu,
  Eye,
  Loader2,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";

type FaceStudioTab = "ai-scan" | "palaces" | "classics";

interface FaceReadingStudioPageProps {
  userName?: string;
  birthDate?: string;
  data: UnifiedAnalysisResponse;
}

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

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const [aiMetrics, setAiMetrics] = useState<AiFacialMetrics | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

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

  const runAiAnalysisOnFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) {
        setAnalyzeError("請選擇 JPG、PNG 或 WebP 格式的正面人像照片。");
        return;
      }
      setAnalyzeError(null);
      setIsAnalyzing(true);
      setAiMetrics(null);

      const objectUrl = URL.createObjectURL(file);
      setPhotoUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return objectUrl;
      });

      try {
        const img = new Image();
        img.decoding = "async";
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve();
          img.onerror = () => reject(new Error("照片載入失敗，請更換一張清晰正面照片。"));
          img.src = objectUrl;
        });

        const metrics = await analyzeFaceImageWithAi(img);
        setAiMetrics(metrics);
      } catch (err) {
        setAnalyzeError(
          err instanceof Error
            ? err.message
            : "AI 影像解析發生異常，請重新選擇清晰正面照片。"
        );
      } finally {
        setIsAnalyzing(false);
      }
    },
    []
  );

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void runAiAnalysisOnFile(file);
  };

  const clearPhoto = () => {
    setPhotoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setAiMetrics(null);
    setAnalyzeError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-5">
      <SongFolioHero
        eyebrow="LAYER 06 · SEVEN PILLARS · AI 七相工坊"
        sealLabel="卷二十・AI 面相觀氣"
        title="AI 面相觀氣・七相工坊"
        subtitle={`結合 478 點 3D 臉部神經網格與 CIELAB 氣色光譜演算法，為 ${
          userName || "你"
        } 全自動解析三停比例、五官幾何與當下神氣，並對齊本命八字喜用【${baziXiYong.join(
          "、"
        )}】輸出透明易懂的白話養氣處方。`}
        icon={<ScanFace className="w-4 h-4 tone-brand" />}
        actions={
          <InfoExplainer
            compact
            label="AI 演算法說明"
            title="純本機 AI 面相分析與七相定位"
            summary="本館全面採用自動 AI 視覺特徵擷取，不設任何人為手動滑桿或主觀勾選，確保每項解說皆有實測數據與原典依據。"
            details={[
              "零上傳隱私架構：上傳照片僅於瀏覽器本機記憶體進行 MediaPipe 478 點 3D 網格偵測與 CIELAB 膚色採樣，絕不傳送至任何伺服器。",
              "全自動五官與氣色推論：由 AI 實測印堂寬度、眼裂開合比（EAR）、眼尾傾角、鼻翼比例、唇型比例與淚堂暗沉差（ΔL*），自動轉譯為《麻衣神相》《冰鑑》白話解說。",
              "七相合參定位：依「一命二運三風水，四積陰德五讀書，六名七相」古訓，將 AI 面相結果與你的八字喜用及實歲流年宮位整合為可落地的 7 日調整建議。",
            ]}
          />
        }
        tags={
          <>
            <span className="tier-tag-static pill-brand font-semibold">
              流年主司：{ageContext.age} 歲 · {ageContext.zone}
            </span>
            <span className="tier-tag-static pill-jade font-semibold">
              100% 本機零上傳 AI
            </span>
            {aiReport ? (
              <span className="tier-tag-static pill-gold font-semibold">
                AI 實測三停 {aiReport.socialLens.threeZoneRatioLabel}
              </span>
            ) : (
              <span className="tier-tag-static pill-gold font-semibold">
                478 點 3D 網格 + CIELAB 光譜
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

      {/* Sub-Navigation Tabs (Zero Manual Self-Audit Tabs) */}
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
          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />

          {/* Top Grid: Photo AI Viewport + Executive Reading */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left: Photo & Read-Only AI Landmark Overlay */}
            <div className="lg:col-span-5 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] inline-flex items-center gap-1.5">
                  <Camera className="w-4 h-4 tone-brand" />
                  <span>本機 AI 視覺掃描框</span>
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isAnalyzing}
                    className="btn-tactile min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent-brand)] text-[var(--btn-primary-text)] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
                  >
                    {isAnalyzing ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{photoUrl ? "重新上傳分析" : "上傳正面照片"}</span>
                  </button>
                  {photoUrl && !isAnalyzing && (
                    <button
                      type="button"
                      onClick={clearPhoto}
                      aria-label="清除本機照片"
                      className="btn-tactile min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-semibold surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-brand)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="relative w-full aspect-[3/4] max-h-[420px] rounded-xl overflow-hidden reading-well border border-[var(--border-subtle)] flex items-center justify-center">
                {photoUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photoUrl}
                      alt="本機 AI 面相解析照片"
                      className="w-full h-full object-contain"
                    />

                    {/* Scanning State */}
                    {isAnalyzing && (
                      <div className="absolute inset-0 bg-[var(--bg-canvas)]/75 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2.5 p-4 text-center">
                        <Loader2 className="w-7 h-7 tone-brand animate-spin" />
                        <p className="text-xs font-semibold text-[var(--text-main)]">
                          AI 正在本機解析 478 點 3D 臉部網格與 CIELAB 氣色光譜...
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)]">
                          全程於瀏覽器記憶體計算，照片不會上傳任何伺服器
                        </p>
                      </div>
                    )}

                    {/* Read-Only AI Landmark & Three-Zone Leader-Line Overlay */}
                    {!isAnalyzing && aiMetrics && aiReport && (
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="absolute inset-0 w-full h-full pointer-events-none"
                        aria-hidden="true"
                      >
                        {/* 36-point Neural Face Oval Contour (when MediaPipe 478-pt active) */}
                        {aiMetrics.overlay.ovalContour.length > 4 && (
                          <polygon
                            points={aiMetrics.overlay.ovalContour
                              .map((pt) => `${(pt.x * 100).toFixed(2)},${(pt.y * 100).toFixed(2)}`)
                              .join(" ")}
                            fill="none"
                            stroke="var(--accent-gold)"
                            strokeWidth="0.45"
                            strokeDasharray="1.4 1"
                            opacity="0.75"
                          />
                        )}

                        {/* Vertical Midline */}
                        <line
                          x1={aiMetrics.overlay.faceCenterX * 100}
                          y1={aiMetrics.overlay.hairlineY * 100}
                          x2={aiMetrics.overlay.faceCenterX * 100}
                          y2={aiMetrics.overlay.chinY * 100}
                          stroke="var(--accent-jade)"
                          strokeWidth="0.35"
                          strokeDasharray="1.2 1.2"
                          opacity="0.75"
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
                              x1="8"
                              y1={line.y}
                              x2="92"
                              y2={line.y}
                              stroke="var(--accent-brand)"
                              strokeWidth="0.45"
                              strokeDasharray="2 1.2"
                              opacity="0.88"
                            />
                            <text
                              x="94"
                              y={Math.min(98, Math.max(4, line.y + 1.2))}
                              textAnchor="end"
                              fontSize="3"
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
                            r="1.1"
                            fill="var(--accent-jade)"
                            stroke="var(--bg-card)"
                            strokeWidth="0.35"
                          />
                        ))}
                      </svg>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-full flex flex-col items-center justify-center text-center p-6 space-y-3 cursor-pointer hover:bg-[var(--bg-elevated)]/40 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full surface-card border border-[var(--border-subtle)] flex items-center justify-center">
                      <ScanFace className="w-6 h-6 tone-brand" />
                    </div>
                    <div className="space-y-1.5 max-w-[260px]">
                      <p className="text-sm font-serif-editorial font-bold text-[var(--text-main)]">
                        點擊上傳一張正面自然光照片
                      </p>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        AI 會自動偵測 478 個 3D 臉部座標、計算三停與五官幾何，並透過 CIELAB 色彩空間判讀氣色，無須任何手動調整。
                      </p>
                    </div>
                    <span className="tier-tag-static pill-jade text-[11px] font-semibold">
                      100% 瀏覽器本機運算・不離機、不存檔
                    </span>
                  </button>
                )}
              </div>

              {analyzeError && (
                <div className="rounded-lg p-3 border border-[var(--accent-brand)]/40 bg-[var(--accent-brand-bg)] text-xs text-[var(--text-main)]">
                  {analyzeError}
                </div>
              )}

              {/* Shooting Guide / Detection Provenance Footer */}
              <div className="rounded-lg p-3 reading-well border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-secondary)] leading-relaxed space-y-1">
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
                    <p>{aiReport.poseQualityNote}</p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold text-[var(--text-main)]">
                      獲得最高 AI 精度的拍攝要訣
                    </p>
                    <p>
                      正面平視鏡頭、光線均勻自然（避免強逆光或重度美顏濾鏡），露出額頭與完整眉眼輪廓，AI 即可精準判讀三停、五官與真實氣色。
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
                      上傳照片後，AI 會自動為你完成 4 層深度解讀
                    </h3>
                    <p className="text-xs italic text-[var(--text-secondary)] reading-well rounded-lg px-3 py-2 border-l-2 border-[var(--accent-gold)]">
                {selectedPalace.classicalCitation}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {[
                        {
                          title: "1. 三停與黃金比例幾何",
                          desc: "自動鎖定髮際、印堂、鼻準與地閣座標，計算三停佔比、1.618 黃金比例與左右對稱度，解讀早中晚運節奏。",
                        },
                        {
                          title: "2. 五官實測特徵自動判讀",
                          desc: "依據印堂寬度、眼裂開合比（EAR）、眼尾傾角、鼻翼比例與口唇線條，直接生成原典＋白話雙軌解析。",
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
