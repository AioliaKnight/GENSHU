"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import {
  BINGJIAN_FOUR_PILLARS,
  FACE_COMPLEXION_WUXING,
  FACE_FIVE_OFFICERS,
  FACE_TWELVE_PALACES,
  type ComplexionCanon,
  type WuXingKey,
} from "@/lib/data/physiognomyCanonDB";
import {
  analyzePhysiognomyProfile,
  DEFAULT_PHYSIOGNOMY_INPUT,
  type PhysiognomyCalibrationInput,
} from "@/lib/engines/physiognomyEngine";
import {
  BookOpen,
  Camera,
  CheckCircle2,
  Compass,
  Eye,
  RotateCcw,
  ScanFace,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from "lucide-react";

type FaceStudioTab = "palaces" | "calibrate" | "officers" | "classics";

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
  const [activeSubTab, setActiveSubTab] = useState<FaceStudioTab>("palaces");
  const [selectedPalaceId, setSelectedPalaceId] = useState<string>("ming");
  const [calibration, setCalibration] = useState<PhysiognomyCalibrationInput>(
    DEFAULT_PHYSIOGNOMY_INPUT
  );
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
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

  const analysis = useMemo(
    () =>
      analyzePhysiognomyProfile({
        ...calibration,
        age: userAge,
        baziXiYong,
      }),
    [calibration, userAge, baziXiYong]
  );

  const selectedPalace = useMemo(
    () =>
      FACE_TWELVE_PALACES.find((p) => p.id === selectedPalaceId) ||
      FACE_TWELVE_PALACES[0],
    [selectedPalaceId]
  );

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
    setActiveSubTab("calibrate");
  };

  const clearPhoto = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const updateOfficer = (
    organ: keyof PhysiognomyCalibrationInput["selectedOfficers"],
    optionId: string
  ) => {
    setCalibration((prev) => ({
      ...prev,
      selectedOfficers: {
        ...prev.selectedOfficers,
        [organ]: optionId,
      },
    }));
  };

  const updateComplexion = (complexionId: ComplexionCanon["id"]) => {
    setCalibration((prev) => ({ ...prev, complexionId }));
  };

  return (
    <div className="space-y-5">
      <SongFolioHero
        eyebrow="LAYER 06 · SEVEN PILLARS · 七相工坊"
        sealLabel="卷二十・面相觀氣"
        title="面相觀氣・七相工坊"
        subtitle={`承襲《麻衣神相》《冰鑑》與開源幾何量測範式，為 ${
          userName || "你"
        } 結合「十二宮互動相圖、本機零上傳三停量測、五官氣色自檢」與本命八字喜用【${baziXiYong.join(
          "、"
        )}】，讀懂外在神態與氣色節律。`}
        icon={<ScanFace className="w-4 h-4 tone-brand" />}
        actions={
          <InfoExplainer
            compact
            label="觀相要訣"
            title="《冰鑑》觀相四綱與七相定位"
            summary="玄樞依「一命二運三風水，四積陰德五讀書，六名七相」框架定位面相：相由心生且隨作息流轉，著重當下神氣校準與社交第一印象覺察。"
            details={[
              "十二宮相圖：點擊臉部各宮查看流年歲數與現代生活建議，系統會依你的實歲自動標記當下主司宮位。",
              "本機三停量測：匯入正面照片僅於瀏覽器記憶體繪製疊層，100% 不上傳任何影像至伺服器，透過滑桿即可算出三停比例與 fWHR 社交第一印象。",
              "五官氣色自檢：免拍照即可紀錄眉眼鼻口耳與近期氣色，並自動對齊你的八字喜用五行給出調養處方。",
            ]}
          />
        }
        tags={
          <>
            <span className="tier-tag-static pill-brand font-semibold">
              當前流年：{userAge} 歲 · {analysis.activeAgeStage.zone}
            </span>
            <span className="tier-tag-static pill-gold font-semibold">
              三停比例 {analysis.socialLens.threeZoneRatioLabel}
            </span>
            <span className="tier-tag-static pill-jade font-semibold">
              100% 本機零上傳
            </span>
          </>
        }
      />

      {/* Compact Non-Deterministic Seven-Stage Philosophy Banner */}
      <div className="surface-elevated rounded-xl px-4 py-3 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-start gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 tone-brand shrink-0 mt-0.5" />
          <p className="text-[var(--text-secondary)] leading-relaxed">
            <span className="font-bold text-[var(--text-main)]">七相定位：</span>
            {analysis.sevenAgencyReminder}
          </p>
        </div>
        <span className="text-[11px] font-mono tone-gold shrink-0">
          {analysis.socialLens.firstImpressionArchetype}
        </span>
      </div>

      {/* Sub-Navigation Tabs */}
      <div
        role="tablist"
        aria-label="面相觀氣專館分頁"
        className="flex flex-wrap gap-1.5 p-1 rounded-xl segmented-track border border-[var(--border-subtle)] text-xs"
      >
        {(
          [
            ["palaces", "十二宮互動相圖", Compass],
            ["calibrate", "本機照片三停量測", Camera],
            ["officers", "五官與氣色自檢", Eye],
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
      {/* TAB 1: Interactive 12-Palace Archival Face Atlas                  */}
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
                {/* Three-Zone Horizontal Reference Guides */}
                <line x1="26" y1="54" x2="234" y2="54" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <line x1="26" y1="118" x2="234" y2="118" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <line x1="26" y1="184" x2="234" y2="184" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <line x1="26" y1="268" x2="234" y2="268" stroke="var(--border-subtle)" strokeDasharray="3 3" strokeWidth="1" />
                <text x="10" y="88" fontSize="9" fill="var(--text-muted)">上停</text>
                <text x="10" y="154" fontSize="9" fill="var(--text-muted)">中停</text>
                <text x="10" y="228" fontSize="9" fill="var(--text-muted)">下停</text>

                {/* Minimalist Song-Editorial Face Line Drawing */}
                <path
                  d="M130 42 C82 42 58 78 58 134 C58 188 76 232 104 256 C115 265 123 268 130 268 C137 268 145 265 156 256 C184 232 202 188 202 134 C202 78 178 42 130 42 Z"
                  fill="var(--bg-card)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.4"
                />
                {/* Ears */}
                <path d="M58 122 C48 122 46 154 58 164" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                <path d="M202 122 C212 122 214 154 202 164" fill="none" stroke="var(--border-strong)" strokeWidth="1.2" />
                {/* Brows */}
                <path d="M78 115 Q98 107 118 114" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M142 114 Q162 107 182 115" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" />
                {/* Eyes */}
                <path d="M82 134 Q98 126 114 134 Q98 140 82 134 Z" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" />
                <path d="M146 134 Q162 126 178 134 Q162 140 146 134 Z" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" />
                {/* Nose */}
                <path d="M130 132 L126 172 Q130 179 134 172 L130 132" fill="none" stroke="var(--text-muted)" strokeWidth="1.1" />
                <path d="M118 174 Q130 182 142 174" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" strokeLinecap="round" />
                {/* Mouth */}
                <path d="M106 210 Q130 203 154 210 Q130 222 106 210 Z" fill="none" stroke="var(--text-muted)" strokeWidth="1.2" />

                {/* 12 Interactive Palace Hotspots */}
                {FACE_TWELVE_PALACES.map((p) => {
                  const isSelected = p.id === selectedPalace.id;
                  const isCurrentAgeFocus = analysis.activeAgeStage.focusPalaces.some(
                    (fp) => fp.id === p.id
                  );
                  return (
                    <g
                      key={p.id}
                      onClick={() => setSelectedPalaceId(p.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${p.name}（${p.anatomicalSite}）`}
                      onKeyDown={(ev) => {
                        if (ev.key === "Enter" || ev.key === " ") {
                          ev.preventDefault();
                          setSelectedPalaceId(p.id);
                        }
                      }}
                    >
                      <circle
                        cx={p.cx}
                        cy={p.cy}
                        r={isSelected ? 12 : 9}
                        fill={
                          isSelected
                            ? "var(--accent-brand)"
                            : isCurrentAgeFocus
                            ? "var(--accent-gold-bg)"
                            : "var(--bg-card)"
                        }
                        stroke={
                          isSelected
                            ? "var(--accent-brand)"
                            : isCurrentAgeFocus
                            ? "var(--accent-gold)"
                            : "var(--border-strong)"
                        }
                        strokeWidth={isSelected ? 2 : 1.2}
                      />
                      <text
                        x={p.cx}
                        y={p.cy + 3.2}
                        textAnchor="middle"
                        fontSize="7.5"
                        fontWeight="700"
                        fill={isSelected ? "#f7f3eb" : "var(--text-main)"}
                      >
                        {p.name.slice(0, 2)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="w-full flex flex-wrap justify-center gap-1.5 pt-1">
              {FACE_TWELVE_PALACES.map((p) => {
                const active = p.id === selectedPalace.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPalaceId(p.id)}
                    className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer touch-manipulation border transition-colors ${
                      active
                        ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/50 tone-brand"
                        : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Palace Detail & Age Focus */}
          <div className="lg:col-span-7 space-y-4">
            <div className="surface-card rounded-xl p-5 border border-[var(--border-subtle)] space-y-3.5">
              <div className="flex items-start justify-between gap-2 flex-wrap border-b border-[var(--border-subtle)] pb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-serif-editorial font-bold text-lg text-[var(--text-main)]">
                      {selectedPalace.name}
                    </h3>
                    <span className="text-[11px] px-2 py-0.5 rounded pill-brand font-semibold">
                      {selectedPalace.zone}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)]">
                      {selectedPalace.ageRangeLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    對應部位：{selectedPalace.anatomicalSite}
                  </p>
                </div>
              </div>

              <blockquote className="text-xs sm:text-[13px] text-[var(--text-main)]">
                {selectedPalace.classicalCitation}
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-lg bg-[var(--accent-jade-bg)]/55 border border-[var(--accent-jade)]/25 p-3 space-y-1">
                  <div className="font-bold tone-jade">明潤平衡之象</div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {selectedPalace.balancedSign}
                  </p>
                </div>
                <div className="rounded-lg bg-[var(--accent-cinnabar-bg)]/50 border border-[var(--accent-cinnabar)]/25 p-3 space-y-1">
                  <div className="font-bold tone-cinnabar">氣色緊繃警訊</div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {selectedPalace.tensionSign}
                  </p>
                </div>
              </div>

              <div className="reading-well rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-1 text-xs">
                <div className="font-bold tone-brand">玄樞白話日常調養</div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {selectedPalace.modernGuidance}
                </p>
              </div>
            </div>

            {/* Chronological Age Stage & BaZi Synergy Card */}
            <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  依你的流年歲數（{userAge} 歲）鎖定當前焦點
                </span>
                <span className="text-[11px] font-mono tone-gold">
                  {analysis.activeAgeStage.zone}
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {analysis.activeAgeStage.zoneLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {analysis.activeAgeStage.focusPalaces.map((fp) => (
                  <button
                    key={fp.id}
                    type="button"
                    onClick={() => setSelectedPalaceId(fp.id)}
                    className="px-2.5 py-1 rounded-lg surface-elevated border border-[var(--accent-gold)]/35 text-xs font-semibold text-[var(--text-main)] cursor-pointer hover:border-[var(--accent-brand)] transition-colors"
                  >
                    {fp.name} · {fp.anatomicalSite.split("（")[0]}
                  </button>
                ))}
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] leading-relaxed">
                <span className="font-bold tone-brand">八字喜用聯動：</span>
                {analysis.baziSynergyNote}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: Zero-Upload On-Device Photo & Three-Zone Ratio Calibrator  */}
      {/* ================================================================= */}
      {activeSubTab === "calibrate" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Live Overlay Canvas */}
          <div className="lg:col-span-6 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  本機零上傳三停標註預覽
                </h3>
                <p className="text-[11px] text-[var(--text-muted)]">
                  相片僅在瀏覽器記憶體渲染，關閉分頁即清除，絕不傳送至任何伺服器
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg btn-imperial text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer touch-manipulation"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{photoUrl ? "更換正面照" : "載入本機正面照"}</span>
                </button>
                {photoUrl && (
                  <button
                    type="button"
                    onClick={clearPhoto}
                    className="min-h-[36px] px-2.5 py-1.5 rounded-lg btn-secondary text-xs inline-flex items-center gap-1 cursor-pointer touch-manipulation"
                    aria-label="清除相片"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="relative w-full max-w-[340px] mx-auto aspect-[4/5] rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-reading-well)]">
              {photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoUrl}
                  alt="本機面相比例校準預覽"
                  className="w-full h-full object-cover select-none"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <ScanFace className="w-16 h-16 text-[var(--border-strong)] mb-2" />
                  <p className="text-xs font-semibold text-[var(--text-main)]">
                    未載入相片（目前使用預設黃金比例模型）
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1">
                    點右上角「載入本機正面照」或直接拖動右側滑桿體驗三停與 fWHR 計算
                  </p>
                </div>
              )}

              {/* Live SVG Calibration Lines & Leader Callouts */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {/* Vertical Symmetry Axis */}
                <line x1="50" y1="5" x2="50" y2="95" stroke="var(--accent-brand)" strokeWidth="0.45" strokeDasharray="2 2" opacity="0.85" />
                {/* Cheekbone Width Span */}
                <line
                  x1={50 - calibration.cheekSpanPct / 2}
                  y1={(calibration.browY + calibration.noseBaseY) / 2}
                  x2={50 + calibration.cheekSpanPct / 2}
                  y2={(calibration.browY + calibration.noseBaseY) / 2}
                  stroke="var(--accent-gold)"
                  strokeWidth="0.8"
                />
                {/* 4 Horizontal Three-Zone Boundaries */}
                {[
                  { y: calibration.hairlineY, label: "髮際" },
                  { y: calibration.browY, label: "眉心" },
                  { y: calibration.noseBaseY, label: "鼻準" },
                  { y: calibration.chinY, label: "地閣" },
                ].map((line) => (
                  <g key={line.label}>
                    <line
                      x1="8"
                      y1={line.y}
                      x2="92"
                      y2={line.y}
                      stroke="var(--accent-brand)"
                      strokeWidth="0.7"
                    />
                    <rect
                      x="2"
                      y={Math.max(1, line.y - 3.6)}
                      width="14"
                      height="6.2"
                      rx="1.2"
                      fill="var(--bg-card)"
                      fillOpacity="0.88"
                    />
                    <text
                      x="9"
                      y={Math.max(5.5, line.y + 0.8)}
                      textAnchor="middle"
                      fontSize="3.4"
                      fontWeight="700"
                      fill="var(--text-main)"
                    >
                      {line.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Right: Sliders + Instant Geometry Readout */}
          <div className="lg:col-span-6 space-y-4">
            <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  <SlidersHorizontal className="w-4 h-4 tone-brand" />
                  <span>標記線微調（對齊相片位置）</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCalibration(DEFAULT_PHYSIOGNOMY_INPUT)}
                  className="text-[11px] px-2.5 py-1 rounded-md btn-secondary inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  重設預設
                </button>
              </div>

              <div className="space-y-3 text-xs">
                {(
                  [
                    ["hairlineY", "髮際線高度（上停起點）", 5, 32],
                    ["browY", "印堂眉心高度（上／中停分界）", 26, 56],
                    ["noseBaseY", "鼻準下緣高度（中／下停分界）", 52, 80],
                    ["chinY", "下巴地閣底緣（下停終點）", 74, 97],
                    ["cheekSpanPct", "雙顴骨橫向跨度（fWHR 計算）", 32, 76],
                  ] as const
                ).map(([field, label, min, max]) => (
                  <label key={field} className="block space-y-1">
                    <div className="flex justify-between text-[11.5px]">
                      <span className="text-[var(--text-secondary)] font-medium">{label}</span>
                      <span className="font-mono tone-gold font-semibold">
                        {calibration[field]}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      step={1}
                      value={calibration[field]}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setCalibration((prev) => ({ ...prev, [field]: val }));
                      }}
                      className="w-full accent-[var(--accent-brand)] cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>

            {/* Real-Time Geometry & Social Lens Readout */}
            <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="surface-elevated rounded-lg p-2.5 border border-[var(--border-subtle)]">
                  <div className="text-[10.5px] text-[var(--text-muted)]">三停比例</div>
                  <div className="font-mono font-bold text-xs sm:text-sm tone-brand mt-0.5">
                    {analysis.socialLens.threeZoneRatioLabel}
                  </div>
                </div>
                <div className="surface-elevated rounded-lg p-2.5 border border-[var(--border-subtle)]">
                  <div className="text-[10.5px] text-[var(--text-muted)]">面寬高比 fWHR</div>
                  <div className="font-mono font-bold text-xs sm:text-sm tone-gold mt-0.5">
                    {analysis.socialLens.fwhr}
                  </div>
                </div>
                <div className="surface-elevated rounded-lg p-2.5 border border-[var(--border-subtle)]">
                  <div className="text-[10.5px] text-[var(--text-muted)]">黃金長寬比契合</div>
                  <div className="font-mono font-bold text-xs sm:text-sm tone-jade mt-0.5">
                    {analysis.goldenRatioAlignmentPct}%
                  </div>
                </div>
              </div>

              <div className="reading-well rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--text-main)]">
                    第一印象濾鏡：{analysis.socialLens.firstImpressionArchetype}
                  </span>
                  <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                    長寬比 {analysis.goldenRatioActual} : 1
                  </span>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {analysis.socialLens.plainTakeaway}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: 5-Officer & Complexion Self-Audit (No Photo Required)      */}
      {/* ================================================================= */}
      {activeSubTab === "officers" && (
        <div className="space-y-4">
          {/* Complexion WuXing Selector */}
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
            <div className="flex items-baseline justify-between gap-2 flex-wrap">
              <h3 className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                近期氣色自檢（相隨心轉・每週變化的活指標）
              </h3>
              <span className="text-[11px] tone-gold font-semibold">
                對應本命喜用：{baziXiYong.join("、")}行
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {FACE_COMPLEXION_WUXING.map((comp) => {
                const active = calibration.complexionId === comp.id;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => updateComplexion(comp.id)}
                    className={`text-left rounded-lg p-3 border cursor-pointer touch-manipulation transition-colors space-y-1 ${
                      active
                        ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/50"
                        : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-xs text-[var(--text-main)]">
                        {comp.label}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] text-[var(--text-muted)]">
                        {comp.element}行
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">{comp.tcmSignal}</p>
                  </button>
                );
              })}
            </div>

            <div className="reading-well rounded-lg p-3.5 border border-[var(--border-subtle)] text-xs space-y-1">
              <div className="font-bold tone-brand flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>八字喜用 × 當下氣色調候處方</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {analysis.baziSynergyNote}
              </p>
            </div>
          </div>

          {/* 5 Officers Interactive Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FACE_FIVE_OFFICERS.map((officer) => {
              const currentId = calibration.selectedOfficers[officer.id];
              const picked =
                officer.options.find((o) => o.id === currentId) || officer.options[0];
              return (
                <div
                  key={officer.id}
                  className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {officer.classicalTitle}・{officer.organName}
                    </div>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {officer.coreRole}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] italic">
                    {officer.classicQuote}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {officer.options.map((opt) => {
                      const active = opt.id === picked.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => updateOfficer(officer.id, opt.id)}
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer touch-manipulation border transition-colors ${
                            active
                              ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/50 tone-brand"
                              : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="rounded-lg surface-elevated p-3 border border-[var(--border-subtle)] text-xs space-y-1">
                    <div className="font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0" />
                      <span>{picked.trait}</span>
                    </div>
                    <p className="text-[var(--text-secondary)] leading-relaxed">
                      優勢：{picked.strength}
                    </p>
                    <p className="text-[var(--text-muted)] leading-relaxed">
                      留心：{picked.careNote}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: 《冰鑑》神骨氣色原典                                        */}
      {/* ================================================================= */}
      {activeSubTab === "classics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BINGJIAN_FOUR_PILLARS.map((pillar) => (
            <div
              key={pillar.code}
              className="surface-card rounded-xl p-5 border border-[var(--border-subtle)] space-y-2.5"
            >
              <div className="text-[11px] font-mono tone-gold font-bold">{pillar.code}</div>
              <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                {pillar.title}
              </h3>
              <blockquote className="text-xs text-[var(--text-main)]">{pillar.quote}</blockquote>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {pillar.modernTranslation}
              </p>
              <div className="reading-well rounded-lg px-3 py-2 text-xs text-[var(--text-main)] border border-[var(--border-subtle)]">
                <span className="font-bold tone-brand">日常修煉：</span>
                {pillar.practiceTip}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
