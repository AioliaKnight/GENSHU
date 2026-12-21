"use client";

import React from "react";
import { toast } from "sonner";
import type { FengShuiAnnualPalace } from "@/lib/types";
import {
  TWENTY_FOUR_MOUNTAINS_DB as TWENTY_FOUR_MOUNTAINS,
  type TwentyFourMountainEntry,
} from "@/lib/data/fengShuiAndCyclesDB";
import type { LiveQimenBoard, QimenPalaceLive } from "@/lib/engines/qimenLiveEngine";
import type {
  DegreePrecisionReadout,
  LuopanMasterVerdict,
  MonthlyFlyingStarPalace,
  Period9MountainEntry,
  StarComboVerdict,
} from "@/lib/data/fengShuiXuanKongDB";
import {
  BAGUA_SECTORS,
  CARDINAL_BEZEL_MARKS,
  polarToXY,
  sectorPath,
  type LuopanLayerMode,
  type RotationMode,
  type SensorMode,
} from "@/components/panels/fengshui/luopanGeometry";
import {
  Compass,
  Maximize2,
  Navigation,
  Pause,
  Play,
  Smartphone,
} from "lucide-react";

export interface LuopanCompassDialProps {
  stageSectionRef: React.RefObject<HTMLDivElement | null>;
  dialRef: React.RefObject<HTMLDivElement | null>;
  svgDialRef: React.RefObject<SVGSVGElement | null>;
  needleSvgRef: React.RefObject<SVGSVGElement | null>;
  mounted: boolean;
  layerMode: LuopanLayerMode;
  onLayerModeChange: (mode: LuopanLayerMode) => void;
  rotationMode: RotationMode;
  onRotationModeChange: (mode: RotationMode) => void;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  sensorMode: SensorMode;
  hasLiveSignal: boolean;
  signalHealthLabel: string;
  tiltState: { x: number; y: number; isLevel: boolean };
  onRequestMobileCompass: () => void;
  onOpenSensorHelp: () => void;
  heading: number;
  visualDeg: number;
  isLocked: boolean;
  isDragging: boolean;
  lockFlashActive: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
  turnPopoverVisible: boolean;
  showDetailModal: boolean;
  onDismissTurnPopover: () => void;
  onOpenLockedDetailModal: () => void;
  onTianchiTap: () => void;
  onAimAtDirection: (dir: FengShuiAnnualPalace["direction"], toastMsg?: string) => void;
  onSliderChange: (deg: number) => void;
  hudPulseKey: number;
  facingMountain: TwentyFourMountainEntry;
  sittingMountain: TwentyFourMountainEntry;
  palaceByDir: Map<string, FengShuiAnnualPalace>;
  liveQimen: LiveQimenBoard;
  activePalace: FengShuiAnnualPalace;
  activeQimenPalace: QimenPalaceLive;
  activeMonthlyPalace: MonthlyFlyingStarPalace;
  activeStarCombo: StarComboVerdict;
  period9Mountain: Period9MountainEntry;
  degreePrecision: DegreePrecisionReadout;
  plainVerdict: LuopanMasterVerdict;
}

export function LuopanCompassDial({
  stageSectionRef,
  dialRef,
  svgDialRef,
  needleSvgRef,
  mounted,
  layerMode,
  onLayerModeChange,
  rotationMode,
  onRotationModeChange,
  motionEnabled,
  onToggleMotion,
  sensorMode,
  hasLiveSignal,
  signalHealthLabel,
  tiltState,
  onRequestMobileCompass,
  onOpenSensorHelp,
  heading,
  visualDeg,
  isLocked,
  isDragging,
  lockFlashActive,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  turnPopoverVisible,
  showDetailModal,
  onDismissTurnPopover,
  onOpenLockedDetailModal,
  onTianchiTap,
  onAimAtDirection,
  onSliderChange,
  hudPulseKey,
  facingMountain,
  sittingMountain,
  palaceByDir,
  liveQimen,
  activePalace,
  activeQimenPalace,
  activeMonthlyPalace,
  activeStarCombo,
  period9Mountain,
  degreePrecision,
  plainVerdict,
}: LuopanCompassDialProps) {
  const spatialScore = plainVerdict.spatialScore;
  const qimenScore = plainVerdict.qimenScore;
  const isTopAuspicious = plainVerdict.tone === "jade";
  const isWarning = plainVerdict.tone === "cinnabar";
  const auraClass = isWarning
    ? "luopan-aura-cinnabar"
    : isTopAuspicious
    ? "luopan-aura-jade"
    : "luopan-aura-gold";

  const cx = 200;
  const cy = 200;

  return (
    <div
      ref={stageSectionRef}
      className="xl:col-span-5 xl:sticky xl:top-20 flex flex-col items-center space-y-3 luopan-stage-bg rounded-[3px] p-3.5 sm:p-5 border border-[var(--border-subtle)] relative overflow-hidden"
    >
      {/* Compact Stage Toolbar */}
      <div className="w-full flex items-center justify-between gap-1.5 flex-wrap z-10">
        <div className="inline-flex p-0.5 rounded-[4px] surface-card border border-[var(--border-subtle)] text-[11.5px]">
          {(
            [
              ["hybrid", "綜合"],
              ["fengshui", "飛星"],
              ["qimen", "奇門"],
            ] as const
          ).map(([mode, lbl]) => (
            <button
              key={mode}
              type="button"
              onClick={() => onLayerModeChange(mode)}
              className={`px-2 py-1 rounded-md font-bold cursor-pointer transition-all ${
                layerMode === mode ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1.5">
          <div
            className="inline-flex p-0.5 rounded-[4px] surface-card border border-[var(--border-subtle)] text-[11.5px]"
            role="group"
            aria-label="羅盤轉動模式切換"
          >
            <button
              type="button"
              onClick={() => {
                onRotationModeChange("needle");
                toast.info("定盤動針：盤面固定朝北好辨識，紅金磁針指向目標方位");
              }}
              className={`px-2 py-1 rounded-md font-bold cursor-pointer transition-all inline-flex items-center gap-1 ${
                rotationMode === "needle" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Navigation className="w-3 h-3" />
              動針
            </button>
            <button
              type="button"
              onClick={() => {
                onRotationModeChange("dial");
                toast.info("定針動盤：正宗實地轉盤，紅線居頂、天池磁針定北");
              }}
              className={`px-2 py-1 rounded-md font-bold cursor-pointer transition-all inline-flex items-center gap-1 ${
                rotationMode === "dial" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Compass className="w-3 h-3" />
              動盤
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleMotion}
            className="p-1.5 rounded-[4px] surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
            title={motionEnabled ? "暫停羅盤光暈與微浮動效" : "開啟羅盤光暈與微浮動效"}
            aria-label={motionEnabled ? "暫停動效" : "開啟動效"}
          >
            {motionEnabled ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Crisp Telemetry Readout Crest (No misleading North-pointing arrow in 動針 mode!) */}
      <div className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-[3px] surface-card border border-[var(--border-subtle)] text-xs z-10">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isWarning ? "bg-[#a62c22]" : isTopAuspicious ? "bg-[#2f635c]" : "bg-[#8c5a14]"
            }`}
          />
          <span className="font-mono font-bold text-sm text-[var(--text-main)]">
            {String(Math.round(heading)).padStart(3, "0")}°
          </span>
          <span className="font-serif-editorial font-bold text-[var(--text-main)] truncate">
            {facingMountain.dir}・{facingMountain.name}山
          </span>
          <span className="text-[11.5px] text-[var(--text-muted)] hidden sm:inline">
            （坐{sittingMountain.name}向{facingMountain.name}）
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 shrink-0">
          <div
            className={`relative w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
              tiltState.isLevel
                ? "border-[var(--accent-jade)]/60 bg-[var(--accent-jade-bg)]"
                : "border-[var(--accent-gold)]/70 bg-[var(--accent-gold-bg)]"
            }`}
            title="手機水平儀氣泡"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-transform duration-100 ${
                tiltState.isLevel ? "bg-[var(--accent-jade)]" : "bg-[var(--accent-gold)]"
              }`}
              style={{ transform: `translate(${tiltState.x * 0.4}px, ${tiltState.y * 0.4}px)` }}
            />
          </div>
          <span
            className={`text-[11.5px] font-semibold ${
              sensorMode === "live" && hasLiveSignal
                ? "tone-jade"
                : sensorMode === "needs_permission"
                ? "tone-cinnabar"
                : "text-[var(--text-muted)]"
            }`}
          >
            {signalHealthLabel}
          </span>
        </div>
      </div>

      {/* Default-On Sensor Status & 1-Tap iOS Permission Banner */}
      {mounted && sensorMode === "needs_permission" && (
        <button
          type="button"
          onClick={onRequestMobileCompass}
          className="w-full rounded-[3px] px-3 py-2.5 bg-[var(--accent-cinnabar)]/9 border border-[var(--accent-cinnabar)]/35 hover:border-[var(--accent-cinnabar)] text-left flex items-center justify-between gap-2 cursor-pointer transition-all active:scale-[0.99] z-10"
        >
          <div className="space-y-0.5 min-w-0">
            <div className="text-[11.5px] font-bold tone-cinnabar flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              iPhone 實景感測已就緒（需點此授權）
            </div>
            <p className="text-[11.5px] text-[var(--text-muted)]">
              受限於 iOS 系統安全規範，輕觸一次允許方向感測器即自動隨身測向
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-[4px] btn-imperial text-[11.5px] font-bold shrink-0">
            立即開啟
          </span>
        </button>
      )}
      {mounted && sensorMode === "live" && hasLiveSignal && (
        <div className="w-full rounded-[3px] px-3 py-2 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/30 text-[11.5px] flex items-center justify-between gap-2 z-10">
          <span className="tone-jade font-semibold">
            已自動開啟手機實景磁力計 · 平握轉身即同步測向
          </span>
          <button
            type="button"
            onClick={onRequestMobileCompass}
            className="text-[11.5px] font-bold text-[var(--text-muted)] hover:text-[var(--text-main)] underline underline-offset-2 shrink-0 cursor-pointer"
          >
            暫停改手動
          </button>
        </div>
      )}
      {mounted && sensorMode === "sim" && (
        <div className="w-full rounded-[3px] px-3 py-2 surface-card border border-[var(--border-subtle)] text-[11.5px] flex items-center justify-between gap-2 z-10">
          <span className="text-[var(--text-muted)]">
            目前為手動模擬預覽（滑動盤面或點場景卡即可切換）
          </span>
          <button
            type="button"
            onClick={onRequestMobileCompass}
            className="text-[11.5px] font-bold tone-jade hover:underline underline-offset-2 shrink-0 cursor-pointer"
          >
            恢復實景感測
          </button>
        </div>
      )}
      {mounted && sensorMode === "unsupported" && (
        <div className="w-full rounded-[3px] px-3 py-1.5 surface-card/75 border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-muted)] flex items-center justify-between gap-2 z-10">
          <span>預設開啟手機感測｜偵測為桌機環境，已自動切為互動模擬轉盤</span>
          <button
            type="button"
            onClick={onOpenSensorHelp}
            className="tone-indigo font-semibold hover:underline shrink-0 cursor-pointer"
          >
            說明
          </button>
        </div>
      )}

      {/* Interactive Horological Brass Luopan Dial */}
      <div
        ref={dialRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`relative w-full max-w-[336px] sm:max-w-[368px] aspect-square select-none touch-none rounded-full p-2 ${
          lockFlashActive ? "luopan-lock-flash" : ""
        } ${isLocked ? "cursor-not-allowed" : isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        aria-label="互動式天機八卦奇門實景羅盤"
      >
        {/* Dynamic Energy Aura & Specular Brass Sheen */}
        {motionEnabled && (
          <>
            <div className={`absolute -inset-2 rounded-full pointer-events-none ${auraClass}`} />
            <div className="absolute inset-1.5 rounded-full overflow-hidden pointer-events-none opacity-60">
              <div className="w-full h-full luopan-bezel-sheen" />
            </div>
            <div className="absolute inset-3 rounded-full overflow-hidden pointer-events-none opacity-45">
              <div className="w-full h-full luopan-radar-sweep" />
            </div>
          </>
        )}

        {/* Non-Blocking Turn-Triggered Floating Info Popover (Appears smoothly as compass turns into a new sector!) */}
        {mounted && turnPopoverVisible && !showDetailModal && (
          <button
            type="button"
            onClick={(ev) => {
              ev.stopPropagation();
              onDismissTurnPopover();
              onOpenLockedDetailModal();
            }}
            onPointerDown={(ev) => ev.stopPropagation()}
            className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 max-w-[92%] px-3 py-1.5 rounded-full border border-[var(--border-strong)] backdrop-blur-md flex items-center gap-1.5 text-[11.5px] font-bold cursor-pointer animate-sheet-up hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundColor: "color-mix(in srgb, var(--bg-card) 94%, transparent)" }}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                plainVerdict.tone === "cinnabar"
                  ? "bg-[#a62c22]"
                  : plainVerdict.tone === "jade"
                  ? "bg-[#2f635c]"
                  : "bg-[#8c5a14]"
              }`}
            />
            <span className="truncate text-[var(--text-main)]">
              {facingMountain.dir}·{facingMountain.name}山｜{plainVerdict.badgeLabel}（{spatialScore}/{qimenScore}）
            </span>
            <span className="tone-cinnabar shrink-0 underline underline-offset-2">看詳解</span>
          </button>
        )}

        {/* Center Tianchi Quick-Tap Button (Tap heart of Luopan to lock & open full detail popup!) */}
        <button
          type="button"
          onClick={(ev) => {
            ev.stopPropagation();
            onTianchiTap();
          }}
          onPointerDown={(ev) => ev.stopPropagation()}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92px] h-[92px] rounded-full z-40 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)]"
          title="點擊天池中心：自動鎖定並彈出本方位完整詳解"
          aria-label="點擊天池查看本方位完整詳解"
        />

        {/* Top Sighting Caret ONLY in 定針動盤 (Dial) mode where 12 o'clock IS the active reading */}
        {rotationMode === "dial" && (
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center pointer-events-none">
            <div className="w-0 h-0 border-l-[7px] border-r-[7px] border-t-[10px] border-l-transparent border-r-transparent border-t-[var(--accent-cinnabar)] drop-" />
          </div>
        )}

        {/* Layer 1: GPU-Composited Brass Luopan Dial SVG */}
        <svg
          ref={svgDialRef}
          viewBox="0 0 400 400"
          className="w-full h-full relative z-10 luopan-dial-gpu drop-shadow-[0_16px_28px_rgba(36,27,19,0.28)]"
          style={{
            transform:
              rotationMode === "dial"
                ? `rotate3d(0, 0, 1, ${-visualDeg.toFixed(3)}deg)`
                : "rotate3d(0, 0, 1, 0deg)",
          }}
        >
          <defs>
            <radialGradient id="luopanObsidianV11" cx="50%" cy="44%" r="56%">
              <stop offset="0%" stopColor="#31251c" />
              <stop offset="65%" stopColor="#1c150f" />
              <stop offset="100%" stopColor="#110c08" />
            </radialGradient>
            <linearGradient id="luopanBrassBezelV11" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f6e1a7" />
              <stop offset="28%" stopColor="#c89a45" />
              <stop offset="56%" stopColor="#855a1c" />
              <stop offset="82%" stopColor="#e2be70" />
              <stop offset="100%" stopColor="#f7e3aa" />
            </linearGradient>
            <radialGradient id="tianChiPoolV11" cx="50%" cy="38%" r="60%">
              <stop offset="0%" stopColor="#3a2b1e" />
              <stop offset="100%" stopColor="#150f0a" />
            </radialGradient>
            <radialGradient id="activeSectorBeam" cx="50%" cy="50%" r="50%">
              <stop offset="25%" stopColor="#f5d78e" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f5d78e" stopOpacity="0.06" />
            </radialGradient>
          </defs>

          {/* Sculpted Outer Bezel & Cardinal Orientation Ring */}
          <circle cx={cx} cy={cy} r={198} fill="url(#luopanBrassBezelV11)" />
          <circle cx={cx} cy={cy} r={193} fill="#18110c" stroke="#ecd189" strokeWidth="1" strokeOpacity="0.85" />
          <circle cx={cx} cy={cy} r={178} fill="url(#luopanObsidianV11)" stroke="#b3976c" strokeWidth="1.1" />

          {/* Outer Engraved Cardinal Labels (北 0° / 東 90° / 南 180° / 西 270°) */}
          {CARDINAL_BEZEL_MARKS.map((cm) => {
            const pos = polarToXY(cx, cy, 185.5, cm.deg);
            return (
              <g key={cm.label}>
                <text
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${cm.deg}, ${pos.x}, ${pos.y})`}
                  fill={cm.deg === 0 ? "#f48a7a" : "#f3db9a"}
                  fontSize="9.2"
                  fontWeight="900"
                >
                  {cm.label}
                </text>
              </g>
            );
          })}

          {/* Fine 360° Vernier Ticks */}
          {Array.from({ length: 72 }, (_, idx) => {
            const deg = idx * 5;
            if (deg % 90 === 0) return null; // leave clean breathing room for 北東南西
            const rad = ((deg - 90) * Math.PI) / 180;
            const isMajor = deg % 45 === 0;
            const isMed = deg % 15 === 0;
            const r1 = isMajor ? 178 : isMed ? 182 : 185;
            return (
              <line
                key={`tk-${deg}`}
                x1={cx + r1 * Math.cos(rad)}
                y1={cy + r1 * Math.sin(rad)}
                x2={cx + 192 * Math.cos(rad)}
                y2={cy + 192 * Math.sin(rad)}
                stroke={isMajor ? "#cfba91" : "#c49c54"}
                strokeWidth={isMajor ? 1.6 : isMed ? 1.0 : 0.65}
                strokeOpacity={isMajor ? 0.92 : 0.55}
              />
            );
          })}

          {/* Subtle Celestial Counter-Orbit Filigree Rings */}
          {motionEnabled && (
            <>
              <circle
                cx={cx}
                cy={cy}
                r={151}
                fill="none"
                stroke="#f3db9a"
                strokeWidth="0.65"
                strokeOpacity="0.35"
                strokeDasharray="3 9"
                className="luopan-counter-orbit"
              />
              <circle
                cx={cx}
                cy={cy}
                r={68}
                fill="none"
                stroke="#f3db9a"
                strokeWidth="0.85"
                strokeOpacity="0.45"
                strokeDasharray="6 6"
                className="luopan-taiji-orbit"
              />
            </>
          )}

          {/* 8 Bagua Sectors with Active Illumination */}
          {BAGUA_SECTORS.map((sec) => {
            const pal = palaceByDir.get(sec.dir);
            const qm = liveQimen.byDirection[sec.dir];
            const startD = sec.centerDeg - 22.5;
            const endD = sec.centerDeg + 22.5;
            const isFacing = facingMountain.dir === sec.dir;

            const isDoubleGood = pal?.personalMatch === "雙吉疊旺（年度首選）";
            const isStarTop = pal?.starNumber === 9 || pal?.starNumber === 8;
            const isBadStar = pal?.nature === "凶煞須化";
            const isQimenBest = qm?.rating === "大吉奇門";
            const isQimenGood = qm?.rating === "吉門利方";
            const isQimenBad = qm?.rating === "凶門宜守";

            let wedgeFill = "rgba(255, 245, 224, 0.035)";
            if (layerMode === "qimen") {
              wedgeFill = isQimenBest
                ? "rgba(27, 102, 79, 0.44)"
                : isQimenGood
                ? "rgba(201, 154, 73, 0.28)"
                : isQimenBad
                ? "rgba(166, 44, 34, 0.30)"
                : "rgba(59, 91, 132, 0.18)";
            } else {
              wedgeFill = isBadStar
                ? "rgba(166, 44, 34, 0.32)"
                : isDoubleGood
                ? "rgba(27, 102, 79, 0.40)"
                : isStarTop
                ? "rgba(201, 154, 73, 0.26)"
                : "rgba(255, 245, 224, 0.035)";
            }

            const midRad = ((sec.centerDeg - 90) * Math.PI) / 180;
            const baguaX = cx + 132 * Math.cos(midRad);
            const baguaY = cy + 132 * Math.sin(midRad);
            const midInfoX = cx + 109 * Math.cos(midRad);
            const midInfoY = cy + 109 * Math.sin(midRad);
            const innerInfoX = cx + 84 * Math.cos(midRad);
            const innerInfoY = cy + 84 * Math.sin(midRad);

            return (
              <g
                key={sec.dir}
                onClick={(ev) => {
                  ev.stopPropagation();
                  onAimAtDirection(sec.dir);
                }}
                className="cursor-pointer"
              >
                <path
                  d={sectorPath(cx, cy, 62, 152, startD, endD)}
                  fill={wedgeFill}
                  stroke={isFacing ? "#f7de9c" : "#b89048"}
                  strokeWidth={isFacing ? 2.1 : 0.7}
                  strokeOpacity={isFacing ? 1 : 0.48}
                />
                {isFacing && (
                  <path
                    d={sectorPath(cx, cy, 62, 152, startD, endD)}
                    fill="url(#activeSectorBeam)"
                    className={motionEnabled ? "luopan-sector-active pointer-events-none" : "pointer-events-none"}
                  />
                )}
                <text
                  x={baguaX}
                  y={baguaY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${sec.centerDeg}, ${baguaX}, ${baguaY})`}
                  fill={
                    (layerMode === "qimen" ? isQimenBad : isBadStar)
                      ? "#f6b2a6"
                      : (layerMode === "qimen" ? isQimenBest : isDoubleGood)
                      ? "#87bcb2"
                      : isFacing
                      ? "#fff6da"
                      : "#f5dea2"
                  }
                  fontSize="11.2"
                  fontWeight="800"
                >
                  {sec.trigram} {sec.gua}
                </text>

                <text
                  x={midInfoX}
                  y={midInfoY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${sec.centerDeg}, ${midInfoX}, ${midInfoY})`}
                  fill={layerMode === "qimen" ? "#d2d7e0" : "#e3d3b4"}
                  fontSize="8.4"
                  fontWeight="700"
                >
                  {layerMode === "qimen"
                    ? `${qm?.deity || ""}·${qm?.star || ""}`
                    : layerMode === "hybrid"
                    ? `${sec.dir}·${pal?.starName.slice(0, 2) || ""}`
                    : sec.dir}
                </text>

                <text
                  x={innerInfoX}
                  y={innerInfoY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${sec.centerDeg}, ${innerInfoX}, ${innerInfoY})`}
                  fill={
                    layerMode === "fengshui"
                      ? "#d6c096"
                      : isQimenBest || isQimenGood
                      ? "#87bcb2"
                      : isQimenBad
                      ? "#f6b2a6"
                      : "#d6c096"
                  }
                  fontSize="10"
                  fontWeight="800"
                >
                  {layerMode === "fengshui" ? pal?.starName.slice(0, 2) || "" : qm?.door || ""}
                </text>
              </g>
            );
          })}

          {/* Concentric Engraved Gold Rings */}
          <circle cx={cx} cy={cy} r={152} fill="none" stroke="#b3976c" strokeWidth="1.15" strokeOpacity="0.88" />
          <circle cx={cx} cy={cy} r={97} fill="none" stroke="#b3976c" strokeWidth="0.65" strokeOpacity="0.52" strokeDasharray="2 3" />

          {/* 24-Mountain Outer Ring */}
          {TWENTY_FOUR_MOUNTAINS.map((m) => {
            const rad = ((m.deg - 90) * Math.PI) / 180;
            const sepRad = ((m.deg - 7.5 - 90) * Math.PI) / 180;
            const tx = cx + 165 * Math.cos(rad);
            const ty = cy + 165 * Math.sin(rad);
            const isFacingM = facingMountain.name === m.name;
            return (
              <g key={m.name}>
                <line
                  x1={cx + 152 * Math.cos(sepRad)}
                  y1={cy + 152 * Math.sin(sepRad)}
                  x2={cx + 178 * Math.cos(sepRad)}
                  y2={cy + 178 * Math.sin(sepRad)}
                  stroke="#b58d46"
                  strokeWidth="0.55"
                  strokeOpacity="0.45"
                />
                <text
                  x={tx}
                  y={ty}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${m.deg}, ${tx}, ${ty})`}
                  fill={isFacingM ? "#fff5d2" : "#d8be89"}
                  fontSize={isFacingM ? "11.5" : "9.2"}
                  fontWeight={isFacingM ? "900" : "700"}
                >
                  {m.name}
                </text>
              </g>
            );
          })}

          {/* Tianchi Center Basin */}
          <circle cx={cx} cy={cy} r={62} fill="url(#tianChiPoolV11)" stroke="url(#luopanBrassBezelV11)" strokeWidth="2.5" />
          <circle cx={cx} cy={cy} r={56} fill="none" stroke="var(--gold-on-dark)" strokeWidth="0.7" strokeOpacity="0.52" />
        </svg>

        {/* Layer 2: Spring-Damped Sculpted Magnetic Needle & Tracking Rim Beacon */}
        <svg
          ref={needleSvgRef}
          viewBox="0 0 400 400"
          data-needle-mode={rotationMode}
          data-needle-deg={Math.round(rotationMode === "needle" ? visualDeg : -visualDeg)}
          className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] pointer-events-none z-20 luopan-dial-gpu"
          style={{
            transform: `rotate3d(0, 0, 1, ${(rotationMode === "needle" ? visualDeg : -visualDeg).toFixed(3)}deg)`,
          }}
        >
          <defs>
            <linearGradient id="needleCinnabarTipV11" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f36958" />
              <stop offset="50%" stopColor="#a84438" />
              <stop offset="100%" stopColor="#831b12" />
            </linearGradient>
            <linearGradient id="needleGoldTailV11" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fae7b2" />
              <stop offset="50%" stopColor="#c99a49" />
              <stop offset="100%" stopColor="#75511a" />
            </linearGradient>
            <radialGradient id="needleRubyCapV11" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fff6d6" />
              <stop offset="45%" stopColor="#e3b659" />
              <stop offset="100%" stopColor="#7f5417" />
            </radialGradient>
          </defs>

          {rotationMode === "needle" ? (
            <g filter="drop-shadow(0 2px 5px rgba(0,0,0,0.6))">
              {/* Illuminated Target Rim Caret + Pulse Ring tracking exact facing angle */}
              <polygon points="200,2 193,14 207,14" fill="#ef5b4a" stroke="#fff4d6" strokeWidth="1" />
              {motionEnabled && (
                <circle
                  cx={cx}
                  cy={16}
                  r={6.5}
                  fill="none"
                  stroke="#d6c096"
                  strokeWidth="1.2"
                  strokeOpacity="0.7"
                />
              )}

              {/* Full Crosshair Axis (Facing ↔ Sitting) */}
              <line x1={cx} y1={18} x2={cx} y2={382} stroke="#df5444" strokeWidth="1.2" strokeOpacity="0.62" strokeDasharray="3 3" />
              <line x1={52} y1={cy} x2={138} y2={cy} stroke="var(--gold-on-dark)" strokeWidth="0.85" strokeOpacity="0.4" strokeDasharray="2 3" />
              <line x1={262} y1={cy} x2={348} y2={cy} stroke="var(--gold-on-dark)" strokeWidth="0.85" strokeOpacity="0.4" strokeDasharray="2 3" />

              {/* Facing Cinnabar Magnetic Blade */}
              <polygon points="200,15 192.5,155 200,143 207.5,155" fill="url(#needleCinnabarTipV11)" stroke="#fff0cf" strokeWidth="0.85" />
              <line x1={cx} y1={21} x2={cx} y2={142} stroke="#ffd4cc" strokeWidth="0.75" strokeOpacity="0.75" />
              <circle cx={cx} cy={22} r={2.3} fill="#fff5d8" stroke="#a62c22" strokeWidth="0.9" />

              {/* Sitting Antique Gold Counterweight Tail */}
              <polygon points="200,384 194.5,246 200,256 205.5,246" fill="url(#needleGoldTailV11)" stroke="#2c2015" strokeWidth="0.8" />
              <circle cx={cx} cy={366} r={5.2} fill="none" stroke="#cfba91" strokeWidth="1.5" />
              <circle cx={cx} cy={366} r={1.8} fill="#cfba91" />
            </g>
          ) : (
            <g filter="drop-shadow(0 2px 5px rgba(0,0,0,0.72))">
              <line x1={cx} y1={128} x2={cx} y2={272} stroke="#e3b659" strokeWidth="1.0" strokeOpacity="0.58" />
              <circle cx={cx} cy={136} r={3.1} fill="#ef5b4a" stroke="#fff3d2" strokeWidth="0.9" />
              <polygon points="200,122 192.5,196 200,188 207.5,196" fill="url(#needleCinnabarTipV11)" stroke="#fff0cf" strokeWidth="0.95" />
              <polygon points="200,278 193.5,204 200,212 206.5,204" fill="url(#needleGoldTailV11)" stroke="#241a10" strokeWidth="0.9" />
              <circle cx={cx} cy={266} r={3.4} fill="none" stroke="#cfba91" strokeWidth="1.25" />
              <circle cx={cx} cy={cy} r={6.2} fill="url(#needleRubyCapV11)" stroke="#241a10" strokeWidth="1.15" />
              <circle cx={cx} cy={cy} r={2.1} fill="#fff7dd" />
            </g>
          )}
        </svg>

        {/* Layer 3: Fixed Crosshair (in 動盤 mode) + Beveled Sapphire Dome & Upright Center Readout */}
        <svg viewBox="0 0 400 400" className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] pointer-events-none z-30">
          <defs>
            <linearGradient id="sapphireDomeGlint" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="38%" stopColor="#ffffff" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </linearGradient>
          </defs>

          {rotationMode === "dial" && (
            <>
              <line x1={cx} y1={14} x2={cx} y2={138} stroke="#a84438" strokeWidth="1.65" strokeDasharray="4 3" />
              <line x1={cx} y1={262} x2={cx} y2={386} stroke="#a84438" strokeWidth="1.1" strokeOpacity="0.52" strokeDasharray="3 4" />
              <line x1={14} y1={cy} x2={138} y2={cy} stroke="#a84438" strokeWidth="1.1" strokeOpacity="0.42" strokeDasharray="3 4" />
              <line x1={262} y1={cy} x2={386} y2={cy} stroke="#a84438" strokeWidth="1.1" strokeOpacity="0.42" strokeDasharray="3 4" />
            </>
          )}

          {/* Center Obsidian Disc + Sapphire Crystal Glint */}
          <circle
            cx={cx}
            cy={cy}
            r={rotationMode === "needle" ? 51 : 43}
            fill="#17110c"
            fillOpacity={rotationMode === "needle" ? 0.93 : 0.80}
            stroke="#dfc077"
            strokeWidth="1.1"
            strokeOpacity="0.72"
          />
          <ellipse
            cx={cx - 8}
            cy={cy - 18}
            rx={rotationMode === "needle" ? 30 : 24}
            ry={rotationMode === "needle" ? 15 : 12}
            fill="url(#sapphireDomeGlint)"
          />

          <text x={cx} y={cy - 20} textAnchor="middle" fill="#e9cc84" fontSize="8.4" fontWeight="700">
            {facingMountain.dir} · {Math.round(heading)}°
          </text>
          <text x={cx} y={cy - 1} textAnchor="middle" fill="#fff5da" fontSize="13.5" fontWeight="900">
            {layerMode === "qimen" ? activeQimenPalace.door : `${facingMountain.name}山 · ${activePalace.starNumber}星`}
          </text>
          <text
            x={cx}
            y={cy + 15}
            textAnchor="middle"
            fill={isWarning ? "#f6b2a6" : isTopAuspicious ? "#87bcb2" : "#f5dea2"}
            fontSize="8.5"
            fontWeight="700"
          >
            {layerMode === "qimen"
              ? `${activeQimenPalace.deity} · ${activeQimenPalace.score}分`
              : `空間 ${spatialScore} · 奇門 ${qimenScore}`}
          </text>
          <text x={cx} y={cy + 29} textAnchor="middle" fill="#c9b48d" fontSize="7.4" fontWeight="600">
            坐{sittingMountain.name}向{facingMountain.name}
          </text>
        </svg>
      </div>

      {/* 8-Direction Quick Snap Bar */}
      <div className="w-full max-w-[368px] grid grid-cols-8 gap-1 z-10">
        {BAGUA_SECTORS.map((sec) => {
          const isAimed = facingMountain.dir === sec.dir;
          return (
            <button
              key={sec.dir}
              type="button"
              onClick={() => onAimAtDirection(sec.dir)}
              className={`min-h-[34px] rounded-[4px] text-[11.5px] font-bold cursor-pointer transition-all active:scale-95 ${
                isAimed
                  ? "btn-imperial "
                  : "surface-card/90 text-[var(--text-muted)] border border-[var(--border-subtle)] hover:text-[var(--text-main)]"
              }`}
            >
              {sec.shortDir}
            </button>
          );
        })}
      </div>

      {/* 360° Fine-Tune Degree Ruler + Compact Technical Tags */}
      <div className="w-full max-w-[368px] z-10 pt-0.5 space-y-2.5">
        <div className="space-y-1">
          <input
            type="range"
            min={0}
            max={359}
            step={1}
            value={Math.round(heading)}
            disabled={isLocked}
            onChange={(e) => onSliderChange(Number(e.target.value))}
            aria-label="精調羅盤方位角度"
            className="luopan-slider disabled:opacity-45 cursor-pointer"
          />
          <div className="flex justify-between text-[11.5px] font-mono text-[var(--text-muted)] px-0.5">
            <span>0° 北</span>
            <span>90° 東</span>
            <span>180° 南</span>
            <span>270° 西</span>
            <span>359°</span>
          </div>
        </div>

        {/* Zero-Scroll Live HUD Verdict Card (Docked right under the dial — read instant verdicts while turning without scrolling!) */}
        <div
          key={hudPulseKey}
          className={`w-full rounded-[3px] p-3 border transition-all space-y-2 ${
            plainVerdict.tone === "cinnabar"
              ? "bg-[var(--accent-cinnabar)]/8 border-[var(--accent-cinnabar)]/40"
              : plainVerdict.tone === "jade"
              ? "bg-[var(--accent-jade)]/8 border-[var(--accent-jade)]/40"
              : "surface-card border-[var(--border-strong)]/65"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
              <span
                className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold shrink-0 ${
                  plainVerdict.tone === "cinnabar"
                    ? "pill-cinnabar"
                    : plainVerdict.tone === "jade"
                    ? "pill-jade"
                    : "pill-gold"
                }`}
              >
                {plainVerdict.badgeLabel}
              </span>
              <span className="text-[11.5px] font-mono font-bold text-[var(--text-main)]">
                空間 {spatialScore} · 奇門 {qimenScore}
              </span>
            </div>
            <button
              type="button"
              onClick={onOpenLockedDetailModal}
              className="px-2.5 py-1 rounded-[4px] btn-imperial text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 active:scale-[0.97]"
            >
              <Maximize2 className="w-3 h-3" />
              詳解彈窗
            </button>
          </div>
          <p className="text-xs font-bold leading-snug text-[var(--text-main)]">
            {plainVerdict.hudOneLiner}
          </p>
          <div className="flex items-center gap-1.5 flex-wrap text-[11.5px]">
            <span className="px-2 py-0.5 rounded-md pill-jade font-semibold">{plainVerdict.hudDoTag}</span>
            <span className="px-2 py-0.5 rounded-md pill-cinnabar font-semibold">{plainVerdict.hudAvoidTag}</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-1.5 flex-wrap text-[11.5px]">
          <span
            className={`tag-slip ${
              degreePrecision.tone === "jade"
                ? "pill-jade"
                : degreePrecision.tone === "cinnabar"
                ? "pill-cinnabar"
                : "pill-gold"
            }`}
          >
            分金：{degreePrecision.status}
          </span>
          <span className="tag-metric">
            九運·{period9Mountain.period9Pattern.split("（")[0]}
          </span>
          <span
            className={`tag-slip ${
              activeStarCombo.tier === "大吉疊旺"
                ? "pill-jade"
                : activeStarCombo.tier === "煞疊須化"
                ? "pill-cinnabar"
                : "pill-gold"
            }`}
          >
            年{activePalace.starNumber}×月{activeMonthlyPalace.starNum}·{activeStarCombo.tier.slice(0, 2)}
          </span>
        </div>
      </div>
    </div>
  );
}
