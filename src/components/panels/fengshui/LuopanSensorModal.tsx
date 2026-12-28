"use client";

import React from "react";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import type { FengShuiAnnualPalace, FengShuiProfile } from "@/lib/types";
import type { TwentyFourMountainEntry } from "@/lib/data/fengShuiAndCyclesDB";
import type {
  DailyShichenSlot,
  LiveQimenBoard,
  QimenPalaceLive,
} from "@/lib/engines/qimenLiveEngine";
import type { Qimen81PatternEntry } from "@/lib/data/qimen81PatternsDB";
import type {
  DegreePrecisionReadout,
  LuopanMasterVerdict,
  MonthlyFlyingStarPalace,
  Period9MountainEntry,
  StarComboVerdict,
} from "@/lib/data/fengShuiXuanKongDB";
import { AppDialog } from "@/components/common/AppDialog";
import type { CompassModalTab, SensorMode } from "@/components/panels/fengshui/luopanGeometry";
import {
  ArrowUp,
  CheckCircle2,
  Compass,
  ShieldAlert,
  Smartphone,
  Sparkles,
} from "lucide-react";

export interface LuopanSensorModalProps {
  mounted: boolean;
  isStageVisible: boolean;
  showDetailModal: boolean;
  onShowDetailModalChange: (open: boolean) => void;
  showCompassModal: boolean;
  onShowCompassModalChange: (open: boolean) => void;
  modalTab: CompassModalTab;
  onModalTabChange: (tab: CompassModalTab) => void;
  sensorMode: SensorMode;
  onRequestMobileCompass: () => void;
  onKeepSimMode: () => void;
  onUnlockAndCloseDetail: () => void;
  onOpenLockedDetailModal: () => void;
  onScrollToStage: () => void;
  heading: number;
  facingMountain: TwentyFourMountainEntry;
  sittingMountain: TwentyFourMountainEntry;
  plainVerdict: LuopanMasterVerdict;
  activePalace: FengShuiAnnualPalace;
  activeMonthlyPalace: MonthlyFlyingStarPalace;
  activeStarCombo: StarComboVerdict;
  period9Mountain: Period9MountainEntry;
  degreePrecision: DegreePrecisionReadout;
  activeQimenPalace: QimenPalaceLive;
  activeQimenPattern81: Qimen81PatternEntry | null;
  activeSlot: DailyShichenSlot;
  liveQimen: LiveQimenBoard;
  fengShui: FengShuiProfile;
}

export function LuopanSensorModal({
  mounted,
  isStageVisible,
  showDetailModal,
  onShowDetailModalChange,
  showCompassModal,
  onShowCompassModalChange,
  modalTab,
  onModalTabChange,
  sensorMode,
  onRequestMobileCompass,
  onKeepSimMode,
  onUnlockAndCloseDetail,
  onOpenLockedDetailModal,
  onScrollToStage,
  heading,
  facingMountain,
  sittingMountain,
  plainVerdict,
  activePalace,
  activeMonthlyPalace,
  activeStarCombo,
  period9Mountain,
  degreePrecision,
  activeQimenPalace,
  activeQimenPattern81,
  activeSlot,
  liveQimen,
  fengShui,
}: LuopanSensorModalProps) {
  const spatialScore = plainVerdict.spatialScore;
  const qimenScore = plainVerdict.qimenScore;

  return (
    <>
      {/* Smart Floating Mini-Luopan Capsule via Portal to document.body (100% immune to ancestor transforms!) */}
      {mounted &&
        !isStageVisible &&
        !showDetailModal &&
        !showCompassModal &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed z-40 flex items-center gap-2 animate-sheet-up touch-manipulation border border-[var(--border-strong)]
              left-3 right-3 bottom-[calc(5.35rem+env(safe-area-inset-bottom))] rounded-full px-2 py-1.5
              sm:left-auto sm:right-5 sm:bottom-5 sm:w-[356px] sm:rounded-2xl sm:p-2.5 sm:gap-2.5 sm:z-50"
            style={{ backgroundColor: "color-mix(in srgb, var(--bg-card) 96%, transparent)" }}
            role="region"
            aria-label="浮動即時羅盤快報"
          >
            {/* Live Rotating Miniature Brass Compass SVG */}
            <button
              type="button"
              onClick={onScrollToStage}
              className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-full shrink-0 bg-[#1b140e] border-2 border-[#dfc79a] flex items-center justify-center cursor-pointer"
              title="點擊平滑捲回完整羅盤"
            >
              <svg viewBox="0 0 40 40" className="w-7 h-7 sm:w-9 sm:h-9">
                <circle cx="20" cy="20" r="18" fill="none" stroke="#b3976c" strokeWidth="0.7" strokeOpacity="0.55" />
                <text x="20" y="7" textAnchor="middle" fill="#f48a7a" fontSize="5.5" fontWeight="900">北</text>
                <g style={{ transform: `rotate(${Math.round(heading)}deg)`, transformOrigin: "20px 20px", transition: "transform 280ms ease-out" }}>
                  <polygon points="20,5 17.5,20 22.5,20" fill="#d94938" />
                  <polygon points="20,35 18,20 22,20" fill="#e6c478" />
                  <circle cx="20" cy="20" r="2.2" fill="#fff3d2" />
                </g>
              </svg>
            </button>

            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex items-center gap-1.5 text-[length:var(--type-meta)] min-w-0">
                <span className="font-mono font-bold text-[var(--text-main)] truncate">
                  {String(Math.round(heading)).padStart(3, "0")}° {facingMountain.dir}·{facingMountain.name}山
                </span>
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full font-semibold shrink-0 ${
                    plainVerdict.tone === "cinnabar"
                      ? "pill-cinnabar"
                      : plainVerdict.tone === "jade"
                      ? "pill-jade"
                      : "pill-gold"
                  }`}
                >
                  {plainVerdict.badgeLabel}
                </span>
              </div>
              <p className="hidden sm:block text-[11.5px] text-[var(--text-muted)] truncate">
                {plainVerdict.hudOneLiner}
              </p>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={onOpenLockedDetailModal}
                className="min-h-[40px] px-2.5 py-1.5 rounded-full sm:rounded-xl btn-imperial text-xs font-semibold cursor-pointer active:scale-95"
              >
                詳解
              </button>
              <button
                type="button"
                onClick={onScrollToStage}
                className="p-1.5 rounded-full sm:rounded-xl surface-elevated border border-[var(--border-subtle)] text-[var(--text-main)] cursor-pointer hover:border-[var(--border-strong)] active:scale-95"
                title="回到羅盤"
                aria-label="回到羅盤"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>,
          document.body
        )}

      {/* Zero-Scroll Live Direction Detail Popup Modal (Auto-locks heading while reading!) */}
      <AppDialog
        open={showDetailModal}
        onOpenChange={onShowDetailModalChange}
        title={`${facingMountain.dir}・${facingMountain.name}山（${Math.round(heading)}°）方位詳解`}
        description={`坐${sittingMountain.name}向${facingMountain.name} · ${facingMountain.yuanLong} · 已自動鎖定讀數方便細讀`}
        icon={<Compass className="w-4 h-4" />}
        maxWidthClass="sm:max-w-2xl"
      >
        <div className="p-5 space-y-4 text-xs">
          {/* Top Verdict + Dual Score */}
          <div
            className={`rounded-2xl p-4 border space-y-2.5 ${
              plainVerdict.tone === "cinnabar"
                ? "bg-[var(--accent-cinnabar)]/7 border-[var(--accent-cinnabar)]/35"
                : plainVerdict.tone === "jade"
                ? "bg-[var(--accent-jade)]/7 border-[var(--accent-jade)]/35"
                : "surface-elevated border-[var(--border-strong)]/60"
            }`}
          >
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="space-y-1">
                <span
                  className={`inline-block text-xs px-2 py-0.5 rounded-full font-semibold ${
                    plainVerdict.tone === "cinnabar"
                      ? "pill-cinnabar"
                      : plainVerdict.tone === "jade"
                      ? "pill-jade"
                      : "pill-gold"
                  }`}
                >
                  {plainVerdict.badgeLabel} · 建議定位：{plainVerdict.roomHint}
                </span>
                <h4 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                  {plainVerdict.headline}
                </h4>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="surface-card rounded-xl px-2.5 py-1.5 border border-[var(--border-subtle)] text-center min-w-[66px]">
                  <div className="text-xs text-[var(--text-muted)]">長期空間</div>
                  <div className="font-mono font-bold text-sm tone-jade">{spatialScore}分</div>
                </div>
                <div className="surface-card rounded-xl px-2.5 py-1.5 border border-[var(--border-subtle)] text-center min-w-[66px]">
                  <div className="text-xs text-[var(--text-muted)]">此刻奇門</div>
                  <div className="font-mono font-bold text-sm tone-indigo">{qimenScore}分</div>
                </div>
              </div>
            </div>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-main)]/95">{plainVerdict.explanation}</p>
          </div>

          {/* 3-Col Practical Action Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
              <div className="font-semibold tone-jade flex items-center gap-1 text-[length:var(--type-meta)]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                適合做什麼
              </div>
              <p className="leading-relaxed text-[var(--text-main)]/90">{plainVerdict.bestFor}</p>
            </div>
            <div className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
              <div className="font-semibold tone-cinnabar flex items-center gap-1 text-[length:var(--type-meta)]">
                <ShieldAlert className="w-3.5 h-3.5" />
                避坑提醒
              </div>
              <p className="leading-relaxed text-[var(--text-main)]/90">{plainVerdict.avoidAction}</p>
            </div>
            <div className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
              <div className="font-semibold tone-gold flex items-center gap-1 text-[length:var(--type-meta)]">
                <Sparkles className="w-3.5 h-3.5" />
                開運／化煞佈置
              </div>
              <p className="leading-relaxed text-[var(--text-main)]/90">{plainVerdict.decorTip}</p>
            </div>
          </div>

          {/* Classical 45-Pair Star Combo + Period-9 Mountain + Qimen 81 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="surface-elevated rounded-xl p-3 space-y-1.5 border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between gap-2">
                <strong className="tone-gold">流年{activePalace.starNumber} × 流月{activeMonthlyPalace.starNum} 紫白訣</strong>
                <span className="tag-slip pill-gold">{activeStarCombo.tier}</span>
              </div>
              <div className="font-bold text-[var(--text-main)]">{activeStarCombo.title}</div>
              <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">{activeStarCombo.plainAdvice}</p>
              <p className="text-xs text-[var(--text-muted)] italic">{activeStarCombo.classicalHint}</p>
            </div>

            <div className="surface-elevated rounded-xl p-3 space-y-1.5 border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between gap-2">
                <strong className="tone-cinnabar">九運・{facingMountain.name}山與分金</strong>
                <span className="tag-slip pill-indigo">{degreePrecision.status}</span>
              </div>
              <div className="font-bold text-[var(--text-main)]">{period9Mountain.period9Pattern}</div>
              <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">{period9Mountain.wealthActivation}</p>
              <p className="text-xs text-[var(--text-muted)]">{degreePrecision.actionTip}</p>
            </div>
          </div>

          <div className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <strong className="tone-indigo">
                即時奇門（{activeSlot.label}・{activeQimenPalace.door}／{activeQimenPalace.deity}／{activeQimenPalace.star}）
              </strong>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                天{activeQimenPalace.heavenStem} / 地{activeQimenPalace.earthStem} · 本命 {fengShui.kuaName}
              </span>
            </div>
            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
              {activeQimenPalace.plainAction}
              {activeQimenPattern81 && `（剋應【${activeQimenPattern81.patternName}】：${activeQimenPattern81.modernDecision}）`}
            </p>
            <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">本命契合：{activePalace.personalNote}</p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                onUnlockAndCloseDetail();
                toast.info("已解除鎖定，可繼續轉動羅盤測向");
              }}
              className="min-h-[40px] px-4 rounded-xl btn-imperial font-bold cursor-pointer active:scale-[0.98]"
            >
              解鎖並繼續轉盤測向
            </button>
            <button
              type="button"
              onClick={() => onShowDetailModalChange(false)}
              className="min-h-[40px] px-4 rounded-xl surface-elevated font-semibold cursor-pointer active:scale-[0.98]"
            >
              維持鎖定關閉
            </button>
          </div>
        </div>
      </AppDialog>

      {/* Accessible Radix UI Dialog for Mobile Compass Launch & 6-Ring Guide */}
      <AppDialog
        open={showCompassModal}
        onOpenChange={onShowCompassModalChange}
        title="實景手機羅盤 × 六層圖鑑"
        description="油浸穩流磁力計・內建氣泡水平儀・自動校正螢幕方向"
        icon={<Compass className="w-4 h-4" />}
      >
        <div className="p-5 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onModalTabChange("sensor")}
              className={`min-h-[40px] rounded-xl font-bold cursor-pointer transition-all ${
                modalTab === "sensor" ? "btn-imperial" : "surface-elevated text-[var(--text-muted)]"
              }`}
            >
              <span className="inline-flex items-center justify-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                實景感測步驟
              </span>
            </button>
            <button
              type="button"
              onClick={() => onModalTabChange("guide")}
              className={`min-h-[40px] rounded-xl font-bold cursor-pointer transition-all ${
                modalTab === "guide" ? "btn-imperial" : "surface-elevated text-[var(--text-muted)]"
              }`}
            >
              <span className="inline-flex items-center justify-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                六層羅盤圖鑑
              </span>
            </button>
          </div>

          {modalTab === "sensor" ? (
            <div className="space-y-3">
              {[
                {
                  step: "①",
                  title: "進入頁面自動開啟實景感測（無須重複設定）",
                  desc: "Android 手機進入羅盤頁即自動啟動磁力計；iPhone（iOS Safari）依蘋果系統安全規範，輕點畫面上方「立即開啟」授權一次即可啟動；桌機無磁力計時自動無縫切為互動模擬轉盤。",
                },
                {
                  step: "②",
                  title: "水平持握手機・讓氣泡居綠圈中央",
                  desc: "螢幕朝上平放掌心並觀察羅盤右上角水平儀氣泡，避開磁吸手機殼、車架與金屬桌面以免干擾磁場。",
                },
                {
                  step: "③",
                  title: "畫 ∞ 字校準・對準目標後點「鎖定」",
                  desc: "若讀數精度高於 ±20°，空中緩慢畫兩次「8」字即可穩在 ±5° 內；對準大門或書桌方位後點「鎖定」，即可安心細讀白話佈局建議。若手動拖曳盤面會自動切為預覽模式，隨時可一鍵恢復實景感測。",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="surface-elevated rounded-xl p-3 flex items-start gap-2.5 border border-[var(--border-subtle)]"
                >
                  <span className="font-serif-editorial font-bold text-sm tone-cinnabar shrink-0">
                    {item.step}
                  </span>
                  <div className="space-y-0.5">
                    <div className="font-bold text-[var(--text-main)]">{item.title}</div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{item.desc}</p>
                  </div>
                </div>
              ))}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <button
                  type="button"
                  onClick={onRequestMobileCompass}
                  className="flex-1 min-h-[44px] px-4 rounded-xl btn-imperial font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.98]"
                >
                  <Smartphone className="w-4 h-4" />
                  {sensorMode === "live" ? "目前實景感測中（點此暫停）" : "立即授權並啟動實景羅盤"}
                </button>
                <button
                  type="button"
                  onClick={onKeepSimMode}
                  className="min-h-[44px] px-4 rounded-xl surface-elevated font-semibold cursor-pointer active:scale-[0.98]"
                >
                  維持模擬轉盤
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {[
                { ring: "第一層・360° 黃銅刻度與四正方", desc: "標示北東南西四正與 5° 細刻，直覺鎖定建築大門與辦公桌夾角。" },
                { ring: "第二層・二十四山（每山 15°）", desc: "細分 24 山向與三元龍（地元／天元／人元）定精細坐向。" },
                { ring: "第三層・後天八卦與能量色塊", desc: "翡翠＝雙吉疊旺／奇門三吉門、泥金＝旺星、硃砂＝五黃／二黑避煞。" },
                { ring: "第四層・玄空流年九宮飛星", desc: `${fengShui.targetYear} 年流年飛星（九紫喜慶、八白正財、四綠文昌、五黃避煞）。` },
                { ring: "第五層・即時時家奇門遁甲", desc: `隨所選時辰（${activeSlot.label}・${liveQimen.dunType}${liveQimen.juNumber}局）動態排布八門八神九星。` },
                { ring: "第六層（天池）・藍寶石穹頂讀數", desc: `中央恆正顯示坐向、長期空間評分與此刻奇門評分，一眼辨別能量狀態。` },
              ].map((r) => (
                <div
                  key={r.ring}
                  className="surface-elevated rounded-xl p-3 space-y-0.5 border border-[var(--border-subtle)]"
                >
                  <div className="font-bold tone-gold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0" />
                    {r.ring}
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{r.desc}</p>
                </div>
              ))}
              <button
                type="button"
                onClick={() => onShowCompassModalChange(false)}
                className="w-full min-h-[44px] rounded-xl btn-imperial font-bold cursor-pointer active:scale-[0.98]"
              >
                我明白了，返回操作羅盤
              </button>
            </div>
          )}
        </div>
      </AppDialog>
    </>
  );
}
