"use client";

import React, { useEffect, useState } from "react";
import { TarotProvider, useTarotApp } from "./TarotProvider";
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
import type {
  TarotAppMode,
  TarotAppTab,
  TarotHostBridge,
} from "../platform/types";
import type { TarotSpreadResult } from "@/lib/types";
import {
  ArrowLeft,
  BookOpen,
  ExternalLink,
  GraduationCap,
  Layers,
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
  { id: "academy", label: "學院", icon: GraduationCap },
  { id: "atlas", label: "牌典", icon: BookOpen },
  { id: "journal", label: "日誌", icon: NotebookPen },
];

function TarotAppShellInner() {
  const {
    mode,
    activeTab,
    setActiveTab,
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

  const [isInkTheme, setIsInkTheme] = useState(false);

  useEffect(() => {
    platform.hideNativeSplash().catch(() => {});
  }, [platform]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    setIsInkTheme(document.documentElement.classList.contains("theme-ink"));
  }, []);

  const handleToggleTheme = () => {
    if (typeof document === "undefined") return;
    const nextInk = !document.documentElement.classList.contains("theme-ink");
    document.documentElement.classList.toggle("theme-ink", nextInk);
    setIsInkTheme(nextInk);
    try {
      window.localStorage.setItem("genshu_theme_mode", nextInk ? "ink" : "paper");
    } catch {
      // Ignore storage restrictions
    }
  };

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
    "療癒聲景";

  return (
    <div
      className={`w-full ${
        mode === "standalone"
          ? "min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]"
          : ""
      }`}
    >
      {/* Standalone-only first-launch splash (zero settings clutter) */}
      <TarotSplashLoader enabled={mode === "standalone"} />

      {/* CIS v7.5 Harmonized Sub-Brand Header Bar */}
      <header
        className={`antique-frame border-t-2 border-t-[var(--accent-starlight)] bg-[var(--bg-card)] px-4 py-3 sm:px-5 sm:py-3.5 mb-4 flex flex-wrap items-center justify-between gap-3 ${
          mode === "standalone"
            ? "rounded-none sm:rounded-2xl border-x-0 sm:border-x max-w-6xl sm:mx-auto sm:mt-4"
            : "rounded-2xl"
        }`}
        style={
          mode === "standalone"
            ? { paddingTop: "max(0.85rem, env(safe-area-inset-top))" }
            : undefined
        }
      >
        <div className="flex items-center gap-3">
          {mode === "standalone" && (
            <a
              href="/"
              title="返回玄樞主站"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-starlight)] hover:border-[var(--border-strong)] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </a>
          )}
          <TarotLogo variant="horizontal" size="md" />
        </div>

        {/* Desktop 5-Tab Navigation */}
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
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[12.5px] font-medium transition-colors ${
                  active
                    ? "bg-[#284664] text-[#f7f3eb] border border-[#c9a66b]/40"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] border border-transparent"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2">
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
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[12px] font-medium transition-colors ${
              ambientPlaying
                ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)]"
            }`}
          >
            {ambientPlaying ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden lg:inline">
              {ambientPlaying ? activeTrackLabel : "靜心音樂"}
            </span>
          </button>

          {mode === "standalone" && (
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={isInkTheme ? "切換至汝窯素宣（淺色）" : "切換至松煙墨硯（深色）"}
              title={isInkTheme ? "切換至汝窯素宣（淺色）" : "切換至松煙墨硯（深色）"}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-starlight)] hover:border-[var(--border-strong)] transition-colors"
            >
              {isInkTheme ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          )}

          {mode === "embedded" && (
            <a
              href={TAROT_APP_CONFIG.standalonePath}
              title="以獨立全螢幕塔羅 APP 模式開啟"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--accent-starlight-bg)] text-[11.5px] font-medium text-[var(--accent-starlight)] hover:opacity-85 transition-opacity"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              獨立 APP
            </a>
          )}

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="開啟 GENSHU | TAROT 設定"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[12px] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)] transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">設定</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        className={`${
          mode === "standalone" ? "max-w-6xl mx-auto px-3 sm:px-6" : ""
        } pb-24 md:pb-8`}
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
        {activeTab === "academy" && <AcademyView />}
        {activeTab === "atlas" && <AtlasView />}
        {activeTab === "journal" && <JournalView />}
      </main>

      {/* Mobile Native-Feel Bottom 5-Tab Navigation Bar */}
      <nav
        aria-label="行動端塔羅導覽"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-[var(--border-strong)] bg-[var(--bg-card)]/95 backdrop-blur-md"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-5 h-14">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 touch-manipulation transition-colors ${
                  active
                    ? "text-[var(--accent-starlight)]"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {active && (
                  <span
                    className="absolute top-0 inset-x-4 h-[2px] bg-[var(--accent-starlight)]"
                    aria-hidden="true"
                  />
                )}
                <Icon className="w-4 h-4" />
                <span className="text-[11px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Slide-over Preferences Drawer */}
      <SettingsDrawer />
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
