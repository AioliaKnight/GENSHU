"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { TarotSpreadId } from "@/lib/types";
import { TAROT_APP_CONFIG } from "./standaloneConfig";
import { createTarotPlatformAdapter } from "../platform/webAdapter";
import {
  DEFAULT_TAROT_SETTINGS,
  type TarotAppMode,
  type TarotAppSettings,
  type TarotAppTab,
  type TarotHostBridge,
  type TarotJournalEntry,
  type TarotPlatformAdapter,
  type TarotSoundscapeId,
} from "../platform/types";

export interface TarotQuickStartPreset {
  spreadId: TarotSpreadId;
  question: string;
  nonce: number;
}

interface TarotContextValue {
  mode: TarotAppMode;
  activeTab: TarotAppTab;
  setActiveTab: (tab: TarotAppTab) => void;
  settings: TarotAppSettings;
  updateSettings: (patch: Partial<TarotAppSettings>) => void;
  ambientPlaying: boolean;
  toggleAmbient: () => void;
  selectAmbientTrack: (track: TarotSoundscapeId) => void;
  setAmbientVolume: (volume: number) => void;
  journal: TarotJournalEntry[];
  addJournalEntry: (entry: Omit<TarotJournalEntry, "id" | "createdAt">) => void;
  updateJournalEntry: (
    id: string,
    patch: Partial<Pick<TarotJournalEntry, "note" | "verifiedStatus">>
  ) => void;
  deleteJournalEntry: (id: string) => void;
  replaceJournalEntries: (entries: TarotJournalEntry[]) => void;
  quickStartPreset: TarotQuickStartPreset | null;
  launchQuickDivination: (spreadId: TarotSpreadId, question: string) => void;
  consumeQuickStartPreset: () => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  platform: TarotPlatformAdapter;
  hostBridge: TarotHostBridge;
}

const TarotContext = createContext<TarotContextValue | null>(null);

export function TarotProvider({
  mode,
  hostBridge = {},
  initialTab = "today",
  children,
}: {
  mode: TarotAppMode;
  hostBridge?: TarotHostBridge;
  initialTab?: TarotAppTab;
  children: React.ReactNode;
}) {
  const platform = useMemo(() => createTarotPlatformAdapter(), []);
  const [activeTab, setActiveTabState] = useState<TarotAppTab>(initialTab);
  const [settings, setSettings] = useState<TarotAppSettings>(DEFAULT_TAROT_SETTINGS);
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [journal, setJournal] = useState<TarotJournalEntry[]>([]);
  const [quickStartPreset, setQuickStartPreset] =
    useState<TarotQuickStartPreset | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Hydrate persisted settings & journal through TarotPlatformAdapter (Web or Capacitor Preferences)
  useEffect(() => {
    let active = true;
    platform.configureStatusBarDark().catch(() => {});
    (async () => {
      const [rawSettings, rawJournal] = await Promise.all([
        platform.getItem(TAROT_APP_CONFIG.storageKeys.settings),
        platform.getItem(TAROT_APP_CONFIG.storageKeys.journal),
      ]);
      if (!active) return;
      if (rawSettings) {
        try {
          const parsed = JSON.parse(rawSettings) as Partial<TarotAppSettings>;
          setSettings((prev) => ({ ...prev, ...parsed }));
        } catch {
          // Ignore malformed storage
        }
      }
      if (rawJournal) {
        try {
          const parsed = JSON.parse(rawJournal);
          if (Array.isArray(parsed)) {
            setJournal(parsed.slice(0, 120));
          }
        } catch {
          // Ignore malformed storage
        }
      }
    })();
    return () => {
      active = false;
      platform.stopAmbient();
    };
  }, [platform]);

  const setActiveTab = useCallback(
    (tab: TarotAppTab) => {
      setActiveTabState(tab);
      if (settings.enableHaptics) {
        platform.haptic("selection").catch(() => {});
      }
    },
    [platform, settings.enableHaptics]
  );

  const updateSettings = useCallback(
    (patch: Partial<TarotAppSettings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        platform
          .setItem(TAROT_APP_CONFIG.storageKeys.settings, JSON.stringify(next))
          .catch(() => {});
        return next;
      });
    },
    [platform]
  );

  const toggleAmbient = useCallback(() => {
    setAmbientPlaying((prev) => {
      const next = !prev;
      if (next) {
        platform.startAmbient(settings.ambientTrack, settings.ambientVolume);
      } else {
        platform.stopAmbient();
      }
      return next;
    });
  }, [platform, settings.ambientTrack, settings.ambientVolume]);

  const selectAmbientTrack = useCallback(
    (track: TarotSoundscapeId) => {
      updateSettings({ ambientTrack: track });
      setAmbientPlaying(true);
      platform.startAmbient(track, settings.ambientVolume);
    },
    [platform, settings.ambientVolume, updateSettings]
  );

  const setAmbientVolume = useCallback(
    (volume: number) => {
      const clamped = Math.max(0.05, Math.min(1, volume));
      updateSettings({ ambientVolume: clamped });
      if (ambientPlaying) {
        platform.setAmbientVolume(clamped);
      }
    },
    [ambientPlaying, platform, updateSettings]
  );

  const persistJournal = useCallback(
    (next: TarotJournalEntry[]) => {
      platform
        .setItem(TAROT_APP_CONFIG.storageKeys.journal, JSON.stringify(next))
        .catch(() => {});
    },
    [platform]
  );

  const addJournalEntry = useCallback(
    (entry: Omit<TarotJournalEntry, "id" | "createdAt">) => {
      const newEntry: TarotJournalEntry = {
        ...entry,
        id: `gt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      };
      setJournal((prev) => {
        const next = [newEntry, ...prev].slice(0, 120);
        persistJournal(next);
        return next;
      });
    },
    [persistJournal]
  );

  const updateJournalEntry = useCallback(
    (
      id: string,
      patch: Partial<Pick<TarotJournalEntry, "note" | "verifiedStatus">>
    ) => {
      setJournal((prev) => {
        const next = prev.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        );
        persistJournal(next);
        return next;
      });
    },
    [persistJournal]
  );

  const deleteJournalEntry = useCallback(
    (id: string) => {
      setJournal((prev) => {
        const next = prev.filter((item) => item.id !== id);
        persistJournal(next);
        return next;
      });
    },
    [persistJournal]
  );

  const replaceJournalEntries = useCallback(
    (entries: TarotJournalEntry[]) => {
      const cleaned = entries.slice(0, 120);
      setJournal(cleaned);
      persistJournal(cleaned);
    },
    [persistJournal]
  );

  const launchQuickDivination = useCallback(
    (spreadId: TarotSpreadId, question: string) => {
      if (settings.enableSound) {
        platform.playTone("shuffle");
      }
      setQuickStartPreset({ spreadId, question, nonce: Date.now() });
      setActiveTab("divination");
    },
    [platform, setActiveTab, settings.enableSound]
  );

  const consumeQuickStartPreset = useCallback(() => {
    setQuickStartPreset(null);
  }, []);

  const value = useMemo<TarotContextValue>(
    () => ({
      mode,
      activeTab,
      setActiveTab,
      settings,
      updateSettings,
      ambientPlaying,
      toggleAmbient,
      selectAmbientTrack,
      setAmbientVolume,
      journal,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      replaceJournalEntries,
      quickStartPreset,
      launchQuickDivination,
      consumeQuickStartPreset,
      settingsOpen,
      setSettingsOpen,
      platform,
      hostBridge,
    }),
    [
      mode,
      activeTab,
      setActiveTab,
      settings,
      updateSettings,
      ambientPlaying,
      toggleAmbient,
      selectAmbientTrack,
      setAmbientVolume,
      journal,
      addJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      replaceJournalEntries,
      quickStartPreset,
      launchQuickDivination,
      consumeQuickStartPreset,
      settingsOpen,
      platform,
      hostBridge,
    ]
  );

  return <TarotContext.Provider value={value}>{children}</TarotContext.Provider>;
}

export function useTarotApp(): TarotContextValue {
  const ctx = useContext(TarotContext);
  if (!ctx) {
    throw new Error("useTarotApp must be used inside TarotProvider");
  }
  return ctx;
}
