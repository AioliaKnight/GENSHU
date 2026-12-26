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
import type { TarotSuit } from "../core";
import { TAROT_APP_CONFIG } from "./standaloneConfig";
import { createTarotPlatformAdapter } from "../platform/webAdapter";
import { onTarotAmbientTrackChange } from "../platform/soundscapeEngine";
import {
  DEFAULT_TAROT_QUIZ_STATS,
  DEFAULT_TAROT_SETTINGS,
  type TarotAppMode,
  type TarotAppSettings,
  type TarotAppTab,
  type TarotHostBridge,
  type TarotJournalEntry,
  type TarotPlatformAdapter,
  type TarotQuizStats,
  type TarotSoundscapeId,
} from "../platform/types";

export interface TarotQuickStartPreset {
  spreadId: TarotSpreadId;
  question: string;
  nonce: number;
}

export interface TarotAtlasTarget {
  cardId?: string;
  suit?: "all" | TarotSuit;
  openSheetOnMobile?: boolean;
  nonce: number;
}

interface TarotContextValue {
  mode: TarotAppMode;
  /** True only when embedded inside GENSHU parent app or launched from parent app (?from=genshu) */
  hasParentHost: boolean;
  activeTab: TarotAppTab;
  setActiveTab: (tab: TarotAppTab) => void;
  isInkTheme: boolean;
  toggleTheme: () => void;
  settings: TarotAppSettings;
  updateSettings: (patch: Partial<TarotAppSettings>) => void;
  ambientPlaying: boolean;
  toggleAmbient: () => void;
  selectAmbientTrack: (track: TarotSoundscapeId) => void;
  setAmbientVolume: (volume: number) => void;
  journal: TarotJournalEntry[];
  addJournalEntry: (entry: Omit<TarotJournalEntry, "id" | "createdAt">) => void;
  upsertDailyJournalEntry: (
    dateKey: string,
    entry: Omit<TarotJournalEntry, "id" | "createdAt">
  ) => void;
  updateJournalEntry: (
    id: string,
    patch: Partial<Pick<TarotJournalEntry, "note" | "verifiedStatus">>
  ) => void;
  deleteJournalEntry: (id: string) => void;
  replaceJournalEntries: (entries: TarotJournalEntry[]) => void;
  favoriteCardIds: string[];
  toggleFavoriteCard: (cardId: string) => void;
  quizStats: TarotQuizStats;
  recordQuizAnswer: (isCorrect: boolean) => void;
  resetQuizStats: () => void;
  atlasTarget: TarotAtlasTarget | null;
  openAtlasCard: (cardId: string) => void;
  openAtlasSuit: (suit: "all" | TarotSuit) => void;
  consumeAtlasTarget: () => void;
  quickStartPreset: TarotQuickStartPreset | null;
  launchQuickDivination: (spreadId: TarotSpreadId, question: string) => void;
  consumeQuickStartPreset: () => void;
  focusMode: boolean;
  toggleFocusMode: () => void;
  dailyStreak: number;
  recordDailyRitual: () => void;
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
  const [hasParentHost, setHasParentHost] = useState<boolean>(mode === "embedded");
  const [activeTab, setActiveTabState] = useState<TarotAppTab>(initialTab);
  const [isInkTheme, setIsInkTheme] = useState(false);
  const [settings, setSettings] = useState<TarotAppSettings>(DEFAULT_TAROT_SETTINGS);
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [journal, setJournal] = useState<TarotJournalEntry[]>([]);
  const [favoriteCardIds, setFavoriteCardIds] = useState<string[]>([]);
  const [quizStats, setQuizStats] = useState<TarotQuizStats>(DEFAULT_TAROT_QUIZ_STATS);
  const [atlasTarget, setAtlasTarget] = useState<TarotAtlasTarget | null>(null);
  const [quickStartPreset, setQuickStartPreset] =
    useState<TarotQuickStartPreset | null>(null);
  const [focusMode, setFocusMode] = useState(false);
  const [dailyStreak, setDailyStreak] = useState(0);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Detect whether standalone visitor arrived from parent GENSHU app (?from=genshu)
  // Direct /tarot-app visitors stay 100% pure standalone without parent-app UI leaks.
  useEffect(() => {
    if (mode === "embedded") {
      setHasParentHost(true);
      return;
    }
    if (typeof window === "undefined") return;
    try {
      const url = new URL(window.location.href);
      const fromParam = url.searchParams.get("from");
      const tabParam = url.searchParams.get("tab") as TarotAppTab | null;
      const cardParam = url.searchParams.get("card");
      let urlChanged = false;

      if (fromParam === "genshu") {
        window.sessionStorage.setItem(TAROT_APP_CONFIG.storageKeys.parentHostSession, "1");
        setHasParentHost(true);
        url.searchParams.delete("from");
        urlChanged = true;
      } else if (
        window.sessionStorage.getItem(TAROT_APP_CONFIG.storageKeys.parentHostSession) === "1"
      ) {
        setHasParentHost(true);
      } else {
        setHasParentHost(false);
      }

      if (
        tabParam &&
        (["today", "divination", "atlas", "academy", "journal"] as const).includes(tabParam)
      ) {
        setActiveTabState(tabParam);
        url.searchParams.delete("tab");
        urlChanged = true;
      }

      if (cardParam) {
        setActiveTabState("atlas");
        setAtlasTarget({
          cardId: cardParam,
          openSheetOnMobile: true,
          nonce: Date.now(),
        });
        url.searchParams.delete("card");
        urlChanged = true;
      }

      if (urlChanged) {
        const cleanPath = `${url.pathname}${url.search}${url.hash}`;
        window.history.replaceState({}, "", cleanPath);
      }
    } catch {
      setHasParentHost(false);
    }
  }, [mode]);

  // Sync initial theme from the shared site key (legacy tarot key tolerated)
  useEffect(() => {
    if (typeof document === "undefined") return;
    try {
      const raw =
        window.localStorage.getItem("mingli_theme_v1") ??
        window.localStorage.getItem("genshu_theme_mode");
      const ink = (raw ?? "").replace(/^"+|"+$/g, "") === "ink";
      document.documentElement.classList.toggle("theme-ink", ink);
      setIsInkTheme(ink);
    } catch {
      setIsInkTheme(document.documentElement.classList.contains("theme-ink"));
    }
  }, []);

  // Hydrate persisted settings, journal, favorites & quiz stats via TarotPlatformAdapter
  useEffect(() => {
    let active = true;
    platform.configureStatusBarDark().catch(() => {});
    (async () => {
      const [rawSettings, rawJournal, rawFavorites, rawQuiz] = await Promise.all([
        platform.getItem(TAROT_APP_CONFIG.storageKeys.settings),
        platform.getItem(TAROT_APP_CONFIG.storageKeys.journal),
        platform.getItem(TAROT_APP_CONFIG.storageKeys.favorites),
        platform.getItem(TAROT_APP_CONFIG.storageKeys.quizStats),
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
      if (rawFavorites) {
        try {
          const parsed = JSON.parse(rawFavorites);
          if (Array.isArray(parsed)) {
            setFavoriteCardIds(
              parsed.filter((x): x is string => typeof x === "string").slice(0, 78)
            );
          }
        } catch {
          // Ignore malformed storage
        }
      }
      if (rawQuiz) {
        try {
          const parsed = JSON.parse(rawQuiz) as Partial<TarotQuizStats>;
          setQuizStats((prev) => ({ ...prev, ...parsed }));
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

  const toggleTheme = useCallback(() => {
    if (typeof document === "undefined") return;
    const nextInk = !document.documentElement.classList.contains("theme-ink");
    document.documentElement.classList.toggle("theme-ink", nextInk);
    setIsInkTheme(nextInk);
    try {
      window.localStorage.setItem("mingli_theme_v1", nextInk ? "ink" : "paper");
      window.localStorage.removeItem("genshu_theme_mode");
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setActiveTab = useCallback(
    (tab: TarotAppTab) => {
      setActiveTabState(tab);
      if (settings.enableHaptics) {
        platform.haptic("selection").catch(() => {});
      }
      if (mode === "standalone" && typeof window !== "undefined") {
        const scroller = document.getElementById("tarot-app-scroll-container");
        if (scroller) {
          scroller.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          // Re-assert after the new tab commits: on iOS Safari a retained
          // scroll offset on the nested scroller can leave the new tab
          // sunk below a blank half-screen.
          requestAnimationFrame(() => {
            scroller.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          });
        }
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    },
    [mode, platform, settings.enableHaptics]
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

  useEffect(() => {
    onTarotAmbientTrackChange((nextTrack) => {
      updateSettings({ ambientTrack: nextTrack });
    });
    return () => onTarotAmbientTrackChange(null);
  }, [updateSettings]);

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

  const upsertDailyJournalEntry = useCallback(
    (dateKey: string, entry: Omit<TarotJournalEntry, "id" | "createdAt">) => {
      const dailyId = `gt_daily_${dateKey}`;
      setJournal((prev) => {
        const exists = prev.some((item) => item.id === dailyId);
        const next = exists
          ? prev.map((item) =>
              item.id === dailyId ? { ...item, ...entry } : item
            )
          : [
              {
                ...entry,
                id: dailyId,
                createdAt: new Date().toISOString(),
              },
              ...prev,
            ].slice(0, 120);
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

  const toggleFavoriteCard = useCallback(
    (cardId: string) => {
      if (settings.enableHaptics) {
        platform.haptic("light").catch(() => {});
      }
      setFavoriteCardIds((prev) => {
        const exists = prev.includes(cardId);
        const next = exists ? prev.filter((id) => id !== cardId) : [cardId, ...prev];
        platform
          .setItem(TAROT_APP_CONFIG.storageKeys.favorites, JSON.stringify(next))
          .catch(() => {});
        return next;
      });
    },
    [platform, settings.enableHaptics]
  );

  const recordQuizAnswer = useCallback(
    (isCorrect: boolean) => {
      setQuizStats((prev) => {
        const nextStreak = isCorrect ? prev.streak + 1 : 0;
        const next: TarotQuizStats = {
          answered: prev.answered + 1,
          correct: prev.correct + (isCorrect ? 1 : 0),
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
        platform
          .setItem(TAROT_APP_CONFIG.storageKeys.quizStats, JSON.stringify(next))
          .catch(() => {});
        return next;
      });
    },
    [platform]
  );

  const resetQuizStats = useCallback(() => {
    setQuizStats(DEFAULT_TAROT_QUIZ_STATS);
    platform
      .setItem(
        TAROT_APP_CONFIG.storageKeys.quizStats,
        JSON.stringify(DEFAULT_TAROT_QUIZ_STATS)
      )
      .catch(() => {});
  }, [platform]);

  const openAtlasCard = useCallback(
    (cardId: string) => {
      setAtlasTarget({ cardId, openSheetOnMobile: true, nonce: Date.now() });
      setActiveTab("atlas");
    },
    [setActiveTab]
  );

  const openAtlasSuit = useCallback(
    (suit: "all" | TarotSuit) => {
      setAtlasTarget({ suit, openSheetOnMobile: false, nonce: Date.now() });
      setActiveTab("atlas");
    },
    [setActiveTab]
  );

  const consumeAtlasTarget = useCallback(() => {
    setAtlasTarget(null);
  }, []);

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

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem("genshu_tarot_daily_streak_v1");
      if (raw) {
        const parsed = JSON.parse(raw) as { count?: number };
        if (typeof parsed.count === "number") setDailyStreak(parsed.count);
      }
    } catch {
      // ignore
    }
  }, []);

  const recordDailyRitual = useCallback(() => {
    if (typeof window === "undefined") return;
    const taipeiKey = (d: Date) =>
      new Intl.DateTimeFormat("en-CA", {
        year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Taipei",
      }).format(d);
    const now = new Date();
    const todayKey = taipeiKey(now);
    const yestKey = taipeiKey(new Date(now.getTime() - 86400000));
    try {
      const raw = window.localStorage.getItem("genshu_tarot_daily_streak_v1");
      const prev = raw ? (JSON.parse(raw) as { lastDate?: string; count?: number }) : {};
      if (prev.lastDate === todayKey) return;
      const nextCount = prev.lastDate === yestKey ? (prev.count || 0) + 1 : 1;
      setDailyStreak(nextCount);
      window.localStorage.setItem(
        "genshu_tarot_daily_streak_v1",
        JSON.stringify({ lastDate: todayKey, count: nextCount })
      );
    } catch {
      // ignore
    }
  }, []);

  const toggleFocusMode = useCallback(() => {
    setFocusMode((v) => !v);
    if (settings.enableHaptics) {
      platform.haptic("selection").catch(() => {});
    }
  }, [platform, settings.enableHaptics]);

  const value = useMemo<TarotContextValue>(
    () => ({
      mode,
      hasParentHost,
      activeTab,
      setActiveTab,
      isInkTheme,
      toggleTheme,
      settings,
      updateSettings,
      ambientPlaying,
      toggleAmbient,
      selectAmbientTrack,
      setAmbientVolume,
      journal,
      addJournalEntry,
      upsertDailyJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      replaceJournalEntries,
      favoriteCardIds,
      toggleFavoriteCard,
      quizStats,
      recordQuizAnswer,
      resetQuizStats,
      atlasTarget,
      openAtlasCard,
      openAtlasSuit,
      consumeAtlasTarget,
      quickStartPreset,
      launchQuickDivination,
      consumeQuickStartPreset,
      focusMode,
      toggleFocusMode,
      dailyStreak,
      recordDailyRitual,
      settingsOpen,
      setSettingsOpen,
      platform,
      hostBridge,
    }),
    [
      mode,
      hasParentHost,
      activeTab,
      setActiveTab,
      isInkTheme,
      toggleTheme,
      settings,
      updateSettings,
      ambientPlaying,
      toggleAmbient,
      selectAmbientTrack,
      setAmbientVolume,
      journal,
      addJournalEntry,
      upsertDailyJournalEntry,
      updateJournalEntry,
      deleteJournalEntry,
      replaceJournalEntries,
      favoriteCardIds,
      toggleFavoriteCard,
      quizStats,
      recordQuizAnswer,
      resetQuizStats,
      atlasTarget,
      openAtlasCard,
      openAtlasSuit,
      consumeAtlasTarget,
      quickStartPreset,
      launchQuickDivination,
      consumeQuickStartPreset,
      focusMode,
      toggleFocusMode,
      dailyStreak,
      recordDailyRitual,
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
