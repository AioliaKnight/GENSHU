"use client";

import React, { useEffect, useState } from "react";
import { TarotProvider, useTarotApp } from "./TarotProvider";
import { AppSwitcherMenu } from "./AppSwitcherMenu";
import { TAROT_APP_CONFIG } from "./standaloneConfig";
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
  Maximize2,
  Moon,
  NotebookPen,
  Settings,
  Sun,
  Volume2,
  VolumeX,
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
    activeTab,
    setActiveTab,
    isInkTheme,
    toggleTheme,
    settings,
    ambientPlaying,
    toggleAmbient,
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

  useEffect(() => {
    platform.hideNativeSplash().catch(() => {});
  }, [platform]);

  useEffect(() => {
    setAvatarBroken(false);
  }, [session.user?.picture]);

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
          ? "min-h-dvh flex flex-col bg-[var(--bg-page)] text-[var(--text-main)]"
          : ""
      }`}
    >
      {/* Standalone-only first-launch splash */}
      <TarotSplashLoader enabled={mode === "standalone"} />

      {/* Mobile-First Sticky App Bar (Standalone) / Framed Sub-Brand Bar (Embedded) */}
      <header
        className={
          mode === "standalone"
            ? "sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] border-t-2 border-t-[var(--accent-starlight)] bg-[var(--bg-card)]/95 backdrop-blur-md"
            : "antique-frame border-t-2 border-t-[var(--accent-starlight)] bg-[var(--bg-card)] px-3.5 py-2.5 sm:px-5 sm:py-3 mb-4 rounded-2xl flex items-center justify-between gap-2"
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
              ? "max-w-6xl mx-auto h-14 px-3 sm:px-6 flex items-center justify-between gap-2"
              : "w-full flex items-center justify-between gap-2"
          }
        >
          {/* Left: Brand & Parent-Child Switcher */}
          <div className="flex items-center gap-2 min-w-0">
            <AppSwitcherMenu mode={mode} />

            {mode === "standalone" && (
              <a
                href="/home"
                title="返回 GENSHU 玄樞主站"
                className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors shrink-0"
              >
                <BrandEmblem size={18} kiln="flagship" />
                玄樞主站
              </a>
            )}
          </div>

          {/* Center: Desktop 5-Tab Navigation */}
          <nav
            aria-label="GENSHU | TAROT 主導覽"
            className="hidden md:flex items-center gap-1 rounded-xl bg-[var(--bg-card-elevated)] p-1 border border-[var(--border-subtle)]"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] border border-transparent"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Clean Single-Row Utility Controls (Never Wraps on 360px Mobile) */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* 1-Tap Healing Soundscape Toggle */}
            <button
              type="button"
              onClick={toggleAmbient}
              aria-label={ambientPlaying ? "關閉療癒背景音樂" : "開啟療癒背景音樂"}
              title={
                ambientPlaying
                  ? `正在播放：${activeTrackLabel}（點擊靜音）`
                  : `開啟療癒背景音樂（${activeTrackLabel}）`
              }
              className={`relative inline-flex items-center justify-center gap-1.5 h-9 min-w-[36px] px-2 sm:px-2.5 rounded-xl border text-[12.5px] font-medium transition-colors touch-manipulation ${
                ambientPlaying
                  ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)]"
              }`}
            >
              {ambientPlaying ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
              {ambientPlaying && (
                <span
                  className="sm:hidden absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#b82931]"
                  aria-hidden="true"
                />
              )}
              <span className="hidden xl:inline">
                {ambientPlaying ? activeTrackLabel : "靜心音樂"}
              </span>
            </button>

            {/* Standalone Mode: Google Account Button + Desktop Theme Toggle */}
            {mode === "standalone" && (
              <>
                {session.user ? (
                  <button
                    type="button"
                    onClick={() => setAccountDialogOpen(true)}
                    title={`已登入 ${session.user.name} · 管理 Google 帳號與雲端同步`}
                    className="inline-flex items-center gap-1.5 h-9 pl-1.5 pr-2 sm:pr-2.5 rounded-xl border border-[var(--accent-starlight)]/45 bg-[var(--bg-card-elevated)] hover:border-[var(--accent-starlight)] text-[12.5px] font-medium text-[var(--text-main)] transition-colors touch-manipulation"
                  >
                    {session.user.picture && !avatarBroken ? (
                      <img
                        src={session.user.picture}
                        alt={session.user.name}
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarBroken(true)}
                        className="w-6 h-6 rounded-full object-cover border border-[var(--border-strong)]"
                      />
                    ) : (
                      <span className="w-6 h-6 rounded-full bg-[#182635] text-[#f7f3eb] text-[11px] font-semibold flex items-center justify-center">
                        {userInitial}
                      </span>
                    )}
                    <span className="hidden sm:inline max-w-[82px] truncate">
                      {session.user.name}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)]" />
                  </button>
                ) : session.loaded ? (
                  <button
                    type="button"
                    onClick={() => setAccountDialogOpen(true)}
                    className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-starlight)] text-[12.5px] font-medium text-[var(--text-main)] transition-colors touch-manipulation"
                  >
                    <LogIn className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                    <span>登入</span>
                  </button>
                ) : (
                  <span
                    aria-busy="true"
                    className="w-14 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/65 animate-pulse"
                  />
                )}

                {/* Desktop quick theme toggle (also accessible inside Settings on mobile) */}
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isInkTheme ? "切換至汝窯素宣（淺色）" : "切換至松煙墨硯（深色）"}
                  title={isInkTheme ? "切換至汝窯素宣（淺色）" : "切換至松煙墨硯（深色）"}
                  className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-starlight)] hover:border-[var(--border-strong)] transition-colors"
                >
                  {isInkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
              </>
            )}

            {/* Embedded Mode: Clean 1-Tap Fullscreen Pop-Out */}
            {mode === "embedded" && (
              <a
                href={TAROT_APP_CONFIG.standalonePath}
                title="以獨立全螢幕塔羅 APP 模式開啟"
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-starlight-bg)] text-[12px] font-medium text-[var(--accent-starlight)] hover:opacity-85 transition-opacity"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                全螢幕 APP
              </a>
            )}

            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              aria-label="開啟 GENSHU | TAROT 設定"
              className="inline-flex items-center justify-center gap-1.5 h-9 min-w-[36px] px-2 sm:px-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors touch-manipulation"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">設定</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area — Natural Document Scroll, Safe Bottom Clearance */}
      <main
        className={`${
          mode === "standalone"
            ? "flex-1 w-full max-w-6xl mx-auto px-3 sm:px-6 pt-3.5 sm:pt-5"
            : ""
        } pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-10`}
      >
        {activeTab === "today" && <TodayView />}
        {activeTab === "divination" && (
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
        )}
        {activeTab === "atlas" && <AtlasView />}
        {activeTab === "academy" && <AcademyView />}
        {activeTab === "journal" && <JournalView />}
      </main>

      {/* Mobile Native-Feel Bottom 5-Tab Navigation Bar */}
      <nav
        aria-label="行動端塔羅導覽"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-[var(--border-strong)] bg-[var(--bg-card)]/96 backdrop-blur-md"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-5 h-[60px] px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={active ? "page" : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 touch-manipulation transition-colors ${
                  active
                    ? "text-[var(--accent-starlight)]"
                    : "text-[var(--text-muted)] active:text-[var(--text-main)]"
                }`}
              >
                {active && (
                  <span
                    className="absolute top-0 inset-x-3 h-[2.5px] rounded-b-full bg-[#b82931]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`inline-flex items-center justify-center w-9 h-6 rounded-full transition-colors ${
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
