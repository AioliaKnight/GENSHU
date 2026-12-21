"use client";

import React, { useEffect, useState } from "react";
import { TarotProvider, useTarotApp } from "./TarotProvider";
import { AppSwitcherMenu } from "./AppSwitcherMenu";
import { TarotMascotCompanion } from "../components/TarotMascotCompanion";
import { CustomSpreadStudio } from "../components/CustomSpreadStudio";
import { FreeformTabletopStudio } from "../components/FreeformTabletopStudio";
import { TAROT_APP_CONFIG } from "./standaloneConfig";
import { TarotLogo } from "../brand/TarotLogo";
import { TarotSplashLoader } from "../brand/TarotSplashLoader";
import { TAROT_SOUNDSCAPE_CATALOG } from "../platform/soundscapeEngine";
import { TodayView } from "../views/TodayView";
import { AtlasView } from "../views/AtlasView";
import { AcademyView } from "../views/AcademyView";
import { JournalView } from "../views/JournalView";
import { SettingsDrawer } from "../views/SettingsDrawer";
import { TarotDivinationWorkspace } from "@/components/panels/TarotPanel";
import { AccountCloudDialog } from "@/components/common/AccountCloudDialog";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { useAuthSession } from "@/lib/useAuthSession";
import type {
  TarotAppMode,
  TarotAppTab,
  TarotHostBridge,
} from "../platform/types";
import type { TarotSpreadResult } from "@/lib/types";
import {
  BookOpen,
  GraduationCap,
  Layers,
  LogIn,
  Eye,
  EyeOff,
  Maximize2,
  Moon,
  NotebookPen,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const NAV_ITEMS: Array<{
  id: TarotAppTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "today", label: "今日", icon: Sun },
  { id: "divination", label: "占卜", icon: Layers },
  { id: "atlas", label: "牌典", icon: BookOpen },
  { id: "academy", label: "學院", icon: GraduationCap },
  { id: "journal", label: "日誌", icon: NotebookPen },
];

function TarotAppShellInner() {
  const {
    mode,
    hasParentHost,
    activeTab,
    setActiveTab,
    isInkTheme,
    toggleTheme,
    focusMode,
    toggleFocusMode,
    settings,
    ambientPlaying,
    toggleAmbient,
    selectAmbientTrack,
    setSettingsOpen,
    platform,
    hostBridge,
    quickStartPreset,
    consumeQuickStartPreset,
    addJournalEntry,
  } = useTarotApp();

  const { session, refresh: refreshAuthSession } = useAuthSession();
  const [accountDialogOpen, setAccountDialogOpen] = useState(false);
  const [avatarBroken, setAvatarBroken] = useState(false);
  const [divinationMode, setDivinationMode] = useState<"classic" | "custom" | "freeform">("classic");

  useEffect(() => {
    platform.hideNativeSplash().catch(() => {});
  }, [platform]);

  useEffect(() => {
    setAvatarBroken(false);
  }, [session.user?.picture]);

  useEffect(() => {
    if (quickStartPreset?.nonce) {
      setDivinationMode("classic");
    }
  }, [quickStartPreset?.nonce]);

  const handleReadingComplete = (data: TarotSpreadResult) => {
    if (settings.enableHaptics) {
      platform.haptic("medium").catch(() => {});
    }
    if (settings.enableSound) {
      platform.playTone("chime");
    }
    addJournalEntry({
      question: data.question,
      spreadId: data.spreadId,
      spreadName: data.spreadName,
      cards: data.cards.map((c) => ({
        cardId: c.cardId,
        name: c.name,
        nameEn: c.nameEn,
        positionLabel: c.positionLabel,
        reversed: c.isReversed,
        element: c.element,
      })),
      note: data.userNote || "",
      verifiedStatus: "pending",
    });
  };

  const activeTrackLabel =
    TAROT_SOUNDSCAPE_CATALOG.find((t) => t.id === settings.ambientTrack)?.label ??
    "靜心音樂";

  const userInitial = (
    session.user?.name?.trim() ||
    session.user?.email?.trim() ||
    "G"
  )
    .slice(0, 1)
    .toUpperCase();

  return (
    <div
      className={`w-full ${
        mode === "standalone"
          ? "fixed inset-0 overflow-hidden overscroll-none flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] md:static md:inset-auto md:h-auto md:min-h-dvh md:overflow-visible"
          : ""
      }`}
    >
      {/* Standalone-only first-launch splash */}
      <TarotSplashLoader enabled={mode === "standalone"} />

      {/* Mobile-First Sticky App Bar (Hidden in Immersive Focus Mode) */}
      {!focusMode && (
      <header
        className={
          mode === "standalone"
            ? "shrink-0 md:sticky md:top-0 z-40 w-full border-b border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-starlight)] bg-[var(--bg-card)]/95 backdrop-blur-md"
            : "antique-frame border-t-2 border-t-[var(--accent-starlight)] bg-[var(--bg-card)] px-3.5 py-2.5 sm:px-5 sm:py-3 mb-4 rounded-2xl flex flex-col gap-2"
        }
        style={
          mode === "standalone"
            ? { paddingTop: "env(safe-area-inset-top)" }
            : undefined
        }
      >
        <div
          className={
            mode === "standalone"
              ? "max-w-6xl mx-auto h-[60px] px-3 sm:px-6 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-2.5"
              : "w-full flex items-center justify-between gap-2.5"
          }
        >
          {/* Left: Pure Sovereign Brand OR Seamless Parent-Child Switcher */}
          <div className="flex items-center gap-2 min-w-0 justify-self-start">
            {hasParentHost ? (
              <>
                <AppSwitcherMenu mode={mode} />
                {mode === "standalone" && (
                  <a
                    href="/home"
                    title="返回 GENSHU 玄樞主站"
                    className="hidden 2xl:inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/80 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0"
                  >
                    <BrandEmblem size={16} kiln="flagship" />
                    玄樞主站
                  </a>
                )}
              </>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab("today")}
                aria-label="GENSHU | TAROT 返回今日首頁"
                className="inline-flex items-center py-1 min-h-[40px] rounded-xl text-left touch-manipulation shrink-0"
              >
                <span className="sm:hidden">
                  <TarotLogo variant="compact" size="sm" />
                </span>
                <span className="hidden sm:inline-flex">
                  <TarotLogo variant="horizontal" size="md" />
                </span>
              </button>
            )}
          </div>

          {/* Center: Single-Line Mathematically Centered Desktop 5-Tab Navigation */}
          <nav
            aria-label="GENSHU | TAROT 主導覽"
            className="hidden md:flex items-center gap-0.5 rounded-xl bg-[var(--bg-card-elevated)]/90 p-1 border border-[var(--border-subtle)] shrink-0 justify-self-center"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center justify-center gap-1.5 h-8 px-2.5 lg:px-3.5 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 touch-manipulation ${
                    active
                      ? "bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/55 shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] border border-transparent"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "text-[#c9a66b]" : ""}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Grouped Segmented Utility Cluster + Primary Account Pill */}
          <div className="flex items-center gap-2 shrink-0 justify-self-end">
            {/* Embedded Mode: Clean 1-Tap Fullscreen Pop-Out */}
            {mode === "embedded" && (
              <a
                href={TAROT_APP_CONFIG.standaloneFromParentPath}
                title="以獨立全螢幕塔羅 APP 模式開啟"
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-starlight-bg)] text-[12px] font-medium text-[var(--accent-starlight)] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                全螢幕
              </a>
            )}

            {/* Unified Utility Icon Bar (Soundscape · Theme · Focus · Settings) */}
            <div className="inline-flex items-center gap-0.5 p-0.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/90">
              <button
                type="button"
                onClick={toggleAmbient}
                aria-label={ambientPlaying ? "關閉療癒背景音樂" : "開啟療癒背景音樂"}
                title={
                  ambientPlaying
                    ? `正在播放：${activeTrackLabel}（點擊靜音）`
                    : `開啟療癒背景音樂（${activeTrackLabel}）`
                }
                className={`relative inline-flex items-center justify-center w-8 h-8 rounded-lg transition-colors touch-manipulation ${
                  ambientPlaying
                    ? "bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]"
                }`}
              >
                {ambientPlaying ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                {ambientPlaying && (
                  <span
                    className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#3c6e67]"
                    aria-hidden="true"
                  />
                )}
              </button>

              {mode === "standalone" && (
                <>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isInkTheme ? "切換至汝窯素宣（淺色）" : "切換至松煙墨硯（深色）"}
                    title={isInkTheme ? "切換至汝窯素宣（淺色）" : "切換至松煙墨硯（深色）"}
                    className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-starlight)] hover:bg-[var(--bg-card)] transition-colors touch-manipulation"
                  >
                    {isInkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={toggleFocusMode}
                    aria-label="進入沉浸專注模式"
                    title="沉浸專注模式（隱藏導覽列專心抽牌與閱讀）"
                    className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-starlight)] hover:bg-[var(--bg-card)] transition-colors touch-manipulation"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="開啟 GENSHU | TAROT 設定"
                title="偏好設定與牌面顯示"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] transition-colors touch-manipulation"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            {/* Standalone Mode: Primary Google Account / Sign-In Pill (Hidden in Native Capacitor to satisfy Apple 4.8) */}
            {mode === "standalone" && !platform.isNative && (
              session.user ? (
                <button
                  type="button"
                  onClick={() => setAccountDialogOpen(true)}
                  title={`已登入 ${session.user.name} · 管理 Google 帳號與雲端同步`}
                  className="inline-flex items-center gap-1.5 h-9 pl-1.5 pr-2 sm:pr-2.5 rounded-xl border border-[var(--accent-starlight)]/45 bg-[var(--bg-card-elevated)] hover:border-[var(--accent-starlight)] text-[12.5px] font-medium text-[var(--text-main)] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                >
                  {session.user.picture && !avatarBroken ? (
                    <img
                      src={session.user.picture}
                      alt={session.user.name}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarBroken(true)}
                      className="w-6 h-6 rounded-full object-cover border border-[var(--border-strong)] shrink-0"
                    />
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-[#284664] text-[#f7f2e8] text-[11px] font-semibold flex items-center justify-center shrink-0">
                      {userInitial}
                    </span>
                  )}
                  <span className="hidden xl:inline max-w-[82px] truncate">
                    {session.user.name}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)] shrink-0" />
                </button>
              ) : session.loaded ? (
                <button
                  type="button"
                  onClick={() => setAccountDialogOpen(true)}
                  aria-label="登入 Google 帳號"
                  title="登入 Google 帳號與雲端同步"
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl border border-[#c9a66b]/50 bg-[#284664] hover:bg-[#315477] text-[12.5px] font-medium text-[#f7f2e8] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#c9a66b] shrink-0" />
                  <span className="hidden sm:inline">登入</span>
                </button>
              ) : (
                <span
                  aria-busy="true"
                  className="w-9 sm:w-16 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/65 animate-pulse shrink-0"
                />
              )
            )}
          </div>
        </div>

        {/* Embedded Mode Mobile 5-Tab Strip (Avoids colliding with parent Studio MobileBottomNav) */}
        {mode === "embedded" && (
          <nav
            aria-label="塔羅工坊分頁導覽"
            className="md:hidden grid grid-cols-5 gap-1 pt-2 border-t border-[var(--border-subtle)]"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center justify-center gap-0.5 min-h-[42px] py-1 rounded-xl text-[11.5px] leading-none transition-colors touch-manipulation ${
                    active
                      ? "bg-[#284664] text-[#f7f2e8] font-semibold border border-[#c9a66b]/45"
                      : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] font-medium border border-transparent"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </header>
      )}

      {/* Main Content Area — Dedicated App-Shell Scroll on Mobile Standalone (Prevents iOS Safari Fixed Bottom-Nav Float Gap) */}
      <main
        id={mode === "standalone" ? "tarot-app-scroll-container" : undefined}
        className={`${
          mode === "standalone"
            ? "flex-1 min-h-0 overflow-y-auto overscroll-y-contain md:overflow-visible w-full max-w-6xl mx-auto px-3 sm:px-6 pt-3.5 sm:pt-5"
            : ""
        } ${
          ambientPlaying ? "pb-16 md:pb-20" : "pb-4 md:pb-10"
        }`}
      >
        {activeTab === "today" && <TodayView />}
        {activeTab === "divination" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2">
              <div
                role="tablist"
                aria-label="占卜模式切換"
                className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-reading-well)] p-1 border border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={divinationMode === "classic"}
                  onClick={() => setDivinationMode("classic")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors touch-manipulation ${
                    divinationMode === "classic"
                      ? "bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)] border border-transparent"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  經典 10 大牌陣
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={divinationMode === "custom"}
                  onClick={() => setDivinationMode("custom")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors touch-manipulation ${
                    divinationMode === "custom"
                      ? "bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)] border border-transparent"
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  自訂牌陣工坊
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={divinationMode === "freeform"}
                  onClick={() => setDivinationMode("freeform")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors touch-manipulation ${
                    divinationMode === "freeform"
                      ? "bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)] border border-transparent"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  自由桌面
                </button>
              </div>
              <span className="hidden lg:inline text-[12px] text-[var(--text-muted)]">
                {divinationMode === "classic"
                  ? "內建單牌至塞爾特十字 10 組經典牌陣與星盤共振"
                  : divinationMode === "custom"
                  ? "自由編排 1–7 牌位，抽牌結果可一鍵寫入占卜日誌"
                  : "不設固定牌位，逐張直覺抽牌並隨時追加補牌"}
              </span>
            </div>

            {divinationMode === "classic" ? (
              <TarotDivinationWorkspace
                natalTarot={hostBridge.natalTarot}
                natalChart={hostBridge.natalChart}
                targetYear={hostBridge.targetYear}
                userXiYong={hostBridge.userXiYong}
                onOpenKabbalah={hostBridge.onOpenKabbalah}
                onOpenNatal={hostBridge.onOpenNatal}
                embeddedInAppShell
                defaultAllowReversed={settings.allowReversed}
                presetSpreadId={quickStartPreset?.spreadId}
                presetQuestion={quickStartPreset?.question}
                presetNonce={quickStartPreset?.nonce}
                onConsumePreset={consumeQuickStartPreset}
                onReadingComplete={handleReadingComplete}
              />
            ) : divinationMode === "custom" ? (
              <CustomSpreadStudio />
            ) : (
              <FreeformTabletopStudio />
            )}
          </div>
        )}
        {activeTab === "atlas" && <AtlasView />}
        {activeTab === "academy" && <AcademyView />}
        {activeTab === "journal" && <JournalView />}
        {mode === "standalone" && !focusMode && (
          <TarotMascotCompanion activeTab={activeTab} />
        )}
      </main>

      {/* Immersive Floating Soundscape Companion Bar (Visible across all tabs when playing) */}
      {ambientPlaying && (
        <div
          aria-label="正在播放療癒聲景"
          className={`fixed z-40 left-3 right-3 md:left-auto md:right-6 md:bottom-6 md:w-auto ${
            mode === "standalone"
              ? focusMode
                ? "bottom-[calc(0.75rem+clamp(0px,calc(env(safe-area-inset-bottom,0px)*0.55),18px))]"
                : "bottom-[calc(58px+clamp(0px,calc(env(safe-area-inset-bottom,0px)*0.55),18px))]"
              : "bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))]"
          }`}
        >
          <div className="mx-auto max-w-md md:max-w-none rounded-2xl border border-[#c9a66b]/45 bg-[#284664]/95 text-[#f7f2e8] backdrop-blur-md px-3 py-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar min-w-0">
              <Volume2 className="w-4 h-4 text-[#c9a66b] shrink-0" />
              {TAROT_SOUNDSCAPE_CATALOG.map((track) => {
                const active = settings.ambientTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectAmbientTrack(track.id)}
                    className={`px-2.5 py-1 rounded-lg text-[12px] font-medium whitespace-nowrap transition-colors touch-manipulation ${
                      active
                        ? "bg-[#c9a66b]/22 text-[#f7f2e8] border border-[#c9a66b]/55"
                        : "text-[#f7f2e8]/70 hover:text-[#f7f2e8] border border-transparent"
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={toggleAmbient}
              aria-label="停止背景聲景"
              className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[#f7f2e8]/75 hover:text-[#f7f2e8] hover:bg-white/10 shrink-0 touch-manipulation"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Immersive Focus Mode Floating Exit Pill */}
      {focusMode && (
        <div
          className="fixed z-50 right-4"
          style={{ top: "max(0.85rem, env(safe-area-inset-top))" }}
        >
          <button
            type="button"
            onClick={toggleFocusMode}
            className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-full bg-[#284664]/95 text-[#f7f2e8] border border-[#c9a66b]/55 text-[12.5px] font-medium backdrop-blur-md touch-manipulation"
          >
            <EyeOff className="w-3.5 h-3.5 text-[#c9a66b]" />
            退出沉浸模式
          </button>
        </div>
      )}

      {/* Mobile Native-Feel Bottom 5-Tab Navigation Bar (Standalone Only — Tight Vertical Rhythm & Calibrated Safe-Area) */}
      {mode === "standalone" && !focusMode && (
      <nav
        aria-label="行動端塔羅導覽"
        className="md:hidden shrink-0 w-full z-50 border-t border-[var(--border-strong)] bg-[var(--bg-card)]/96 backdrop-blur-md"
        style={{
          paddingBottom:
            "clamp(0px, calc(env(safe-area-inset-bottom, 0px) * 0.55), 18px)",
        }}
      >
        <div className="max-w-lg mx-auto grid grid-cols-5 h-[52px] px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 pt-1 pb-0.5 touch-manipulation transition-colors ${
                  active
                    ? "text-[var(--accent-starlight)]"
                    : "text-[var(--text-muted)] active:text-[var(--text-main)]"
                }`}
              >
                {active && (
                  <span
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-[2px] rounded-b-full bg-[#b04038]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`inline-flex items-center justify-center w-9 h-[22px] rounded-full transition-colors ${
                    active ? "bg-[var(--accent-starlight-bg)]" : ""
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <span
                  className={`text-[11.5px] leading-none ${
                    active ? "font-semibold" : "font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
      )}

      {/* Slide-over Preferences Drawer */}
      <SettingsDrawer
        authSession={session}
        onOpenAccountDialog={() => {
          setSettingsOpen(false);
          setAccountDialogOpen(true);
        }}
        onRefreshAuth={refreshAuthSession}
      />

      {/* Shared GENSHU Google Sign-In & Drive Cloud Sync Dialog */}
      <AccountCloudDialog
        open={accountDialogOpen}
        onClose={() => setAccountDialogOpen(false)}
        session={session}
        onRefreshSession={refreshAuthSession}
      />
    </div>
  );
}

export function TarotAppShell({
  mode = "embedded",
  hostBridge = {},
  initialTab = "divination",
}: {
  mode?: TarotAppMode;
  hostBridge?: TarotHostBridge;
  initialTab?: TarotAppTab;
}) {
  return (
    <TarotProvider mode={mode} hostBridge={hostBridge} initialTab={initialTab}>
      <TarotAppShellInner />
    </TarotProvider>
  );
}
