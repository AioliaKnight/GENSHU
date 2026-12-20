"use client";

import React, { useEffect } from "react";
import { TarotProvider, useTarotApp } from "./TarotProvider";
import { TAROT_APP_CONFIG } from "./standaloneConfig";
import { TarotLogo } from "../brand/TarotLogo";
import { TarotSplashLoader } from "../brand/TarotSplashLoader";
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
  BookOpen,
  ExternalLink,
  GraduationCap,
  Layers,
  NotebookPen,
  Settings,
  Sun,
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
    setSettingsOpen,
    replaySplashNonce,
    platform,
    hostBridge,
    quickStartPreset,
    consumeQuickStartPreset,
    addJournalEntry,
  } = useTarotApp();

  useEffect(() => {
    platform.hideNativeSplash().catch(() => {});
  }, [platform]);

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

  return (
    <div
      className={`w-full ${
        mode === "standalone"
          ? "min-h-screen bg-[#F6F2EA] dark:bg-[#0C0B0A] text-stone-900 dark:text-stone-100"
          : ""
      }`}
    >
      {/* Launch / Splash Animation */}
      <TarotSplashLoader
        key={replaySplashNonce}
        enabled={settings.enableSplash || replaySplashNonce > 0}
        forceShow={replaySplashNonce > 0}
      />

      {/* Brand Top Header Bar */}
      <header
        className={`rounded-2xl border border-amber-700/30 bg-[#12110F] text-stone-100 px-4 py-3 sm:px-5 sm:py-3.5 mb-4 flex flex-wrap items-center justify-between gap-3 ${
          mode === "standalone" ? "rounded-none sm:rounded-2xl border-x-0 sm:border-x" : ""
        }`}
        style={
          mode === "standalone"
            ? { paddingTop: "max(0.85rem, env(safe-area-inset-top))" }
            : undefined
        }
      >
        <div className="flex items-center gap-3">
          <TarotLogo variant="horizontal" size="md" />
        </div>

        {/* Desktop 5-Tab Navigation */}
        <nav
          aria-label="GENSHU | TAROT 主導覽"
          className="hidden md:flex items-center gap-1 rounded-xl bg-stone-900/90 p-1 border border-stone-800"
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
                    ? "bg-amber-200/90 text-stone-950"
                    : "text-stone-300 hover:text-amber-100 hover:bg-stone-800/80"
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
          {mode === "embedded" && (
            <a
              href={TAROT_APP_CONFIG.standalonePath}
              title="以獨立全螢幕塔羅 APP 模式開啟"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-700/45 text-[11.5px] font-medium text-amber-200 hover:bg-amber-950/50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              獨立 APP
            </a>
          )}
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label="開啟 GENSHU | TAROT 設定"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-stone-700/80 bg-stone-900/80 text-[12px] text-stone-200 hover:border-amber-600/60 hover:text-amber-100 transition-colors"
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

      {/* Mobile Native-Feel Bottom 5-Tab Navigation Bar (Capacitor Safe-Area Ready) */}
      <nav
        aria-label="行動端塔羅導覽"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-amber-700/30 bg-[#12110F]/95 backdrop-blur-md"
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
                className={`flex flex-col items-center justify-center gap-0.5 touch-manipulation transition-colors ${
                  active ? "text-amber-300" : "text-stone-400"
                }`}
              >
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
