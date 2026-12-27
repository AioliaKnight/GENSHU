"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./theme/astrolabeTheme.css";
import { createStarterDeck, mapElementToTheme } from "./engine/cardCatalog";
import { buildDailyRunModifier, CAMPAIGN_CHAPTERS } from "./engine/campaignData";
import { CardBattleScene } from "./scenes/CardBattleScene";
import { StarMapScene } from "./scenes/StarMapScene";
import { VisualNovelScene } from "./scenes/VisualNovelScene";
import { ChronicleCodexScene, DeckWorkshopScene } from "./scenes/WorkshopAndCodex";
import type {
  ChapterDef,
  ChineseElement,
  DailyRunModifier,
  ElementKey,
  GameSaveState,
  GameSceneKey,
  NatalGameProfile,
  StoryChoice,
} from "./engine/types";

const SAVE_STORAGE_KEY = "genshu_astrolabe_rpg_v2";
const PROFILE_STORAGE_KEY = "genshu_astrolabe_profile_v2";

const DEFAULT_PROFILE: NatalGameProfile = {
  playerName: "觀星行者",
  birthSummary: "1991-09-17 · 酉時 · 台北",
  dayMasterGan: "壬",
  dayMasterElement: "水",
  dayMasterStrength: "身旺中和",
  defaultTheme: "water",
  soulTarotName: "隱者",
  soulTarotRoman: "IX",
  keyAspectLabel: "太陽合水星",
  qimenJuLabel: "陰遁七局",
  dailyPalace: "大安",
  dominantTenGod: "財星運轉",
};

function createInitialSave(profile: NatalGameProfile): GameSaveState {
  return {
    version: 2,
    activeTheme: profile.defaultTheme,
    level: 1,
    exp: 0,
    stardust: 120,
    harmonyScore: 0,
    defianceScore: 0,
    clearedChapters: [],
    reconciledChapters: [],
    ownedDeck: createStarterDeck(profile),
    unlockedRelics: [],
    equippedRelics: [],
    completedDailyDates: [],
    chronicleNotes: [],
  };
}

export function GenshuGameHost() {
  const [profile, setProfile] = useState<NatalGameProfile>(DEFAULT_PROFILE);
  const [save, setSave] = useState<GameSaveState>(() => createInitialSave(DEFAULT_PROFILE));
  const [hydrated, setHydrated] = useState(false);

  const [scene, setScene] = useState<GameSceneKey>("starmap");
  const [activeChapter, setActiveChapter] = useState<ChapterDef>(CAMPAIGN_CHAPTERS[0]);
  const [storyMode, setStoryMode] = useState<"opening" | "epilogue">("opening");
  const [pendingShieldDelta, setPendingShieldDelta] = useState(0);
  const [lastBattleReconciled, setLastBattleReconciled] = useState(false);
  const [activeDailyModifier, setActiveDailyModifier] = useState<DailyRunModifier | null>(null);

  // Birth Chart Calibration Modal
  const [showBirthModal, setShowBirthModal] = useState(false);
  const [birthName, setBirthName] = useState("觀星行者");
  const [birthDate, setBirthDate] = useState("1991-09-17");
  const [birthTime, setBirthTime] = useState("17:30");
  const [birthGender, setBirthGender] = useState<"male" | "female">("male");
  const [loadingChart, setLoadingChart] = useState(false);
  const [chartNotice, setChartNotice] = useState<string | null>(null);

  // Godot 4 Web Runtime Auto-Detection & Bridge
  const [godotUrl, setGodotUrl] = useState<string | null>(null);
  const [useGodotRuntime, setUseGodotRuntime] = useState(false);
  const [godotReady, setGodotReady] = useState(false);
  const godotIframeRef = useRef<HTMLIFrameElement | null>(null);

  const dailyModifier = useMemo(
    () => buildDailyRunModifier(profile.dailyPalace),
    [profile.dailyPalace],
  );

  // Hydrate save & profile from localStorage
  useEffect(() => {
    try {
      const rawProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
      const loadedProfile: NatalGameProfile = rawProfile ? JSON.parse(rawProfile) : DEFAULT_PROFILE;
      setProfile(loadedProfile);
      setBirthName(loadedProfile.playerName);

      const rawSave = window.localStorage.getItem(SAVE_STORAGE_KEY);
      if (rawSave) {
        const parsed: GameSaveState = JSON.parse(rawSave);
        if (parsed && parsed.version === 2 && Array.isArray(parsed.ownedDeck)) {
          setSave(parsed);
        } else {
          setSave(createInitialSave(loadedProfile));
        }
      } else {
        setSave(createInitialSave(loadedProfile));
      }
    } catch {
      setSave(createInitialSave(DEFAULT_PROFILE));
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist save
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage quota errors
    }
  }, [save, hydrated]);

  // Probe Godot 4 Web Export availability (env URL or local public/living-app/godot/index.html)
  useEffect(() => {
    const envUrl = process.env.NEXT_PUBLIC_GODOT_GAME_URL;
    if (envUrl) {
      setGodotUrl(envUrl);
      return;
    }
    const controller = new AbortController();
    fetch("/living-app/godot/index.html", { method: "HEAD", signal: controller.signal })
      .then((res) => {
        if (!controller.signal.aborted && res.ok) {
          setGodotUrl("/living-app/godot/index.html");
        }
      })
      .catch(() => {
        // Godot web build not exported yet; stay in native 2D Astrolabe engine
      });
    return () => {
      controller.abort();
    };
  }, []);

  const pushContextToGodot = useCallback(
    (targetProfile: NatalGameProfile, targetTheme: ElementKey) => {
      const win = godotIframeRef.current?.contentWindow;
      if (!win) return;
      win.postMessage(
        {
          type: "GENSHU_NATAL_INIT",
          payload: {
            playerName: targetProfile.playerName,
            dayMasterLabel: `${targetProfile.dayMasterGan}${targetProfile.dayMasterElement}`,
            dayMasterElement: targetProfile.dayMasterElement,
            soulTarotName: targetProfile.soulTarotName,
            keyAspectLabel: targetProfile.keyAspectLabel,
            dailyPalace: targetProfile.dailyPalace,
          },
        },
        "*",
      );
      win.postMessage({ type: "GENSHU_SET_THEME", payload: { themeId: targetTheme } }, "*");
    },
    [],
  );

  // Listen to Godot 4 JavaScriptBridge postMessage events
  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      const data = ev.data;
      if (!data || typeof data !== "object" || typeof data.type !== "string") return;
      if (data.type === "GENSHU_GODOT_READY") {
        setGodotReady(true);
        pushContextToGodot(profile, save.activeTheme);
      } else if (data.type === "GENSHU_CHAPTER_CLEAR" && data.payload) {
        const chId = Number(data.payload.chapterId || 0);
        const rec = Boolean(data.payload.reconciled);
        if (chId > 0) {
          setSave((prev) => ({
            ...prev,
            clearedChapters: prev.clearedChapters.includes(chId) ? prev.clearedChapters : [...prev.clearedChapters, chId],
            reconciledChapters: rec && !prev.reconciledChapters.includes(chId) ? [...prev.reconciledChapters, chId] : prev.reconciledChapters,
          }));
        }
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [profile, save.activeTheme, pushContextToGodot]);

  const handleSelectTheme = (theme: ElementKey) => {
    setSave((prev) => ({ ...prev, activeTheme: theme }));
    godotIframeRef.current?.contentWindow?.postMessage(
      { type: "GENSHU_SET_THEME", payload: { themeId: theme } },
      "*",
    );
  };

  const handleCalibrateBirthChart = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingChart(true);
    setChartNotice(null);
    try {
      const [yStr, mStr, dStr] = birthDate.split("-");
      const [hStr, minStr] = birthTime.split(":");
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          year: Number(yStr),
          month: Number(mStr),
          day: Number(dStr),
          hour: Number(hStr),
          minute: Number(minStr),
          gender: birthGender,
          city: "台北",
        }),
      });
      if (!res.ok) throw new Error("命盤計算服務暫時無法回應");
      const data = await res.json();
      const dm = data?.bazi?.dayMaster;
      const el = (dm?.element as ChineseElement) || "水";
      const theme = mapElementToTheme(el);
      const soulCard = data?.natalTarot?.soulCard;
      const firstAspect = Array.isArray(data?.natalChart?.aspects) ? data.natalChart.aspects[0] : null;
      const aspectText = firstAspect ? `${firstAspect.planetA}${firstAspect.type}${firstAspect.planetB}` : "太陽合水星";
      const nextProfile: NatalGameProfile = {
        playerName: birthName.trim() || "觀星行者",
        birthSummary: `${birthDate} · ${birthTime}`,
        dayMasterGan: dm?.gan || "壬",
        dayMasterElement: el,
        dayMasterStrength: dm?.strengthLabel || "中和",
        defaultTheme: theme,
        soulTarotName: soulCard?.name || "隱者",
        soulTarotRoman: soulCard?.roman || "IX",
        keyAspectLabel: aspectText,
        qimenJuLabel: data?.qimen ? `${data.qimen.dunType}${data.qimen.juNumber}局` : "陰遁七局",
        dailyPalace: data?.dailyFortune?.palace || "大安",
        dominantTenGod: "財星運轉",
      };
      setProfile(nextProfile);
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
      setSave((prev) => ({ ...prev, activeTheme: theme }));
      pushContextToGodot(nextProfile, theme);
      setChartNotice(`已完成排盤校準：日主 ${nextProfile.dayMasterGan}${nextProfile.dayMasterElement}，自動套用專屬主題並鑄造本命塔羅【${nextProfile.soulTarotName}】金卡。`);
    } catch {
      setChartNotice("離線模式：已套用預設觀星行者命盤參數，仍可完整遊玩 12 章與卡牌構築。");
    } finally {
      setLoadingChart(false);
    }
  };

  const handleEnterChapter = (chapter: ChapterDef) => {
    setActiveChapter(chapter);
    setActiveDailyModifier(null);
    setPendingShieldDelta(0);
    setStoryMode("opening");
    setScene("story");
  };

  const handleStartDailyRun = () => {
    const idx = new Date().getDate() % CAMPAIGN_CHAPTERS.length;
    setActiveChapter(CAMPAIGN_CHAPTERS[idx]);
    setActiveDailyModifier(dailyModifier);
    setPendingShieldDelta(0);
    setScene("battle");
  };

  const handleFinishOpening = (choice: StoryChoice) => {
    setPendingShieldDelta(choice.bossShieldDelta ?? 0);
    setSave((prev) => {
      const nextDeck =
        choice.grantCardId
          ? [...prev.ownedDeck, { uid: `story_${Date.now()}_${choice.grantCardId}`, cardId: choice.grantCardId, upgraded: false }]
          : prev.ownedDeck;
      return {
        ...prev,
        harmonyScore: prev.harmonyScore + (choice.alignment === "harmony" ? 1 : 0),
        defianceScore: prev.defianceScore + (choice.alignment === "defiance" ? 1 : 0),
        stardust: prev.stardust + (choice.stardustBonus ?? 0),
        ownedDeck: nextDeck,
      };
    });
    setScene("battle");
  };

  const handleBattleComplete = (result: {
    reconciled: boolean;
    draftedCardId: string | null;
    isDailyRun: boolean;
  }) => {
    setLastBattleReconciled(result.reconciled);
    setSave((prev) => {
      const rewardDust = result.isDailyRun ? dailyModifier.rewardStardust : activeChapter.rewardStardust;
      const nextExp = prev.exp + (result.reconciled ? 120 : 95);
      const nextLevel = Math.min(30, 1 + Math.floor(nextExp / 100));
      const nextDeck = result.draftedCardId
        ? [...prev.ownedDeck, { uid: `draft_${Date.now()}_${result.draftedCardId}`, cardId: result.draftedCardId, upgraded: false }]
        : prev.ownedDeck;

      if (result.isDailyRun) {
        return {
          ...prev,
          exp: nextExp,
          level: nextLevel,
          stardust: prev.stardust + rewardDust,
          ownedDeck: nextDeck,
          completedDailyDates: prev.completedDailyDates.includes(dailyModifier.dateKey)
            ? prev.completedDailyDates
            : [...prev.completedDailyDates, dailyModifier.dateKey],
        };
      }

      const relicId = activeChapter.rewardRelicId;
      const unlockedRelics = prev.unlockedRelics.includes(relicId)
        ? prev.unlockedRelics
        : [...prev.unlockedRelics, relicId];
      const equippedRelics =
        !prev.equippedRelics.includes(relicId) && prev.equippedRelics.length < 4
          ? [...prev.equippedRelics, relicId]
          : prev.equippedRelics;

      return {
        ...prev,
        exp: nextExp,
        level: nextLevel,
        stardust: prev.stardust + rewardDust,
        clearedChapters: prev.clearedChapters.includes(activeChapter.id)
          ? prev.clearedChapters
          : [...prev.clearedChapters, activeChapter.id],
        reconciledChapters:
          result.reconciled && !prev.reconciledChapters.includes(activeChapter.id)
            ? [...prev.reconciledChapters, activeChapter.id]
            : prev.reconciledChapters,
        ownedDeck: nextDeck,
        unlockedRelics,
        equippedRelics,
      };
    });

    if (result.isDailyRun) {
      setActiveDailyModifier(null);
      setScene("starmap");
    } else {
      setStoryMode("epilogue");
      setScene("story");
    }
  };

  const handleUpgradeCard = (uid: string) => {
    setSave((prev) => {
      if (prev.stardust < 60) return prev;
      const target = prev.ownedDeck.find((c) => c.uid === uid);
      if (!target || target.upgraded) return prev;
      return {
        ...prev,
        stardust: prev.stardust - 60,
        ownedDeck: prev.ownedDeck.map((c) => (c.uid === uid ? { ...c, upgraded: true } : c)),
      };
    });
  };

  const handleTrimCard = (uid: string) => {
    setSave((prev) => {
      if (prev.stardust < 45 || prev.ownedDeck.length <= 8) return prev;
      return {
        ...prev,
        stardust: prev.stardust - 45,
        ownedDeck: prev.ownedDeck.filter((c) => c.uid !== uid),
      };
    });
  };

  const handleToggleRelic = (relicId: string) => {
    setSave((prev) => {
      if (!prev.unlockedRelics.includes(relicId)) return prev;
      if (prev.equippedRelics.includes(relicId)) {
        return { ...prev, equippedRelics: prev.equippedRelics.filter((r) => r !== relicId) };
      }
      if (prev.equippedRelics.length >= 4) return prev;
      return { ...prev, equippedRelics: [...prev.equippedRelics, relicId] };
    });
  };

  const handleExportSave = () => {
    const blob = new Blob([JSON.stringify({ profile, save }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-chronicles-save-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResetSave = () => {
    const fresh = createInitialSave(profile);
    setSave(fresh);
    setScene("starmap");
  };

  return (
    <div className="ast-root" data-astrolabe-theme={save.activeTheme}>
      {/* Optional Godot 4 Web Runtime Switcher Banner when Godot Web export is detected */}
      {godotUrl && (
        <div
          className="px-4 py-2 flex items-center justify-between text-xs border-b"
          style={{ background: "rgba(14 22 40 / 0.96)", borderColor: "var(--ast-brass-soft)" }}
        >
          <span style={{ color: "var(--ast-brass)" }}>
            偵測到 Godot 4 WebAssembly 執行檔（{godotReady ? "JavaScriptBridge 已連線" : "可即時切換"}）
          </span>
          <button
            type="button"
            onClick={() => setUseGodotRuntime((v) => !v)}
            className="ast-btn-ghost px-3 py-1 text-xs"
          >
            {useGodotRuntime ? "切回原生星圖網頁引擎" : "啟動 Godot 4 Web 引擎"}
          </button>
        </div>
      )}

      {/* Mode 1: Godot 4 WebAssembly Full-Viewport Iframe */}
      {godotUrl && useGodotRuntime ? (
        <div className="w-full h-[calc(100dvh-40px)] relative">
          <iframe
            ref={godotIframeRef}
            src={godotUrl}
            title="GENSHU CHRONICLES Godot 4 Runtime"
            className="w-full h-full border-0"
            allow="fullscreen; autoplay"
            onLoad={() => pushContextToGodot(profile, save.activeTheme)}
          />
        </div>
      ) : (
        /* Mode 2: Native Original Astrolabe 2D Engine (Immediate Zero-Wait Playability) */
        <>
          {scene === "starmap" && (
            <StarMapScene
              profile={profile}
              save={save}
              dailyModifier={dailyModifier}
              onSelectTheme={handleSelectTheme}
              onEnterChapter={handleEnterChapter}
              onStartDailyRun={handleStartDailyRun}
              onOpenWorkshop={() => setScene("workshop")}
              onOpenCodex={() => setScene("codex")}
              onOpenBirthSettings={() => setShowBirthModal(true)}
            />
          )}

          {scene === "story" && (
            <VisualNovelScene
              mode={storyMode}
              chapter={activeChapter}
              profile={profile}
              reconciled={lastBattleReconciled}
              onFinishOpening={handleFinishOpening}
              onFinishEpilogue={() => setScene("starmap")}
              onBackToMap={() => setScene("starmap")}
            />
          )}

          {scene === "battle" && (
            <CardBattleScene
              chapter={activeChapter}
              profile={profile}
              save={save}
              bossShieldDelta={pendingShieldDelta}
              dailyModifier={activeDailyModifier}
              onBattleComplete={handleBattleComplete}
              onRetreat={() => setScene("starmap")}
            />
          )}

          {scene === "workshop" && (
            <DeckWorkshopScene
              profile={profile}
              save={save}
              onUpgradeCard={handleUpgradeCard}
              onTrimCard={handleTrimCard}
              onToggleRelic={handleToggleRelic}
              onBack={() => setScene("starmap")}
            />
          )}

          {scene === "codex" && (
            <ChronicleCodexScene
              profile={profile}
              save={save}
              onExportSave={handleExportSave}
              onResetSave={handleResetSave}
              onBack={() => setScene("starmap")}
            />
          )}
        </>
      )}

      {/* Birth Chart Calibration Modal */}
      {showBirthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(5 8 16 / 0.86)" }}>
          <form onSubmit={handleCalibrateBirthChart} className="ast-plaque max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--ast-brass-soft)" }}>
              <h2 className="ast-heading text-base" style={{ color: "var(--ast-brass)" }}>
                本命星盤校準（串接 GENSHU 排盤引擎）
              </h2>
              <button type="button" onClick={() => setShowBirthModal(false)} className="ast-btn-ghost px-2.5 py-1 text-xs">
                關閉
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span style={{ color: "var(--ast-muted)" }}>行者稱號</span>
                <input
                  type="text"
                  value={birthName}
                  onChange={(e) => setBirthName(e.target.value)}
                  className="w-full px-3 py-2 rounded border text-sm"
                  style={{ background: "rgba(10 14 26 / 0.9)", borderColor: "var(--ast-brass-soft)", color: "var(--ast-ink)" }}
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span style={{ color: "var(--ast-muted)" }}>西元出生日期</span>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-3 py-2 rounded border text-sm"
                    style={{ background: "rgba(10 14 26 / 0.9)", borderColor: "var(--ast-brass-soft)", color: "var(--ast-ink)" }}
                  />
                </label>
                <label className="block space-y-1">
                  <span style={{ color: "var(--ast-muted)" }}>出生時間</span>
                  <input
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="w-full px-3 py-2 rounded border text-sm"
                    style={{ background: "rgba(10 14 26 / 0.9)", borderColor: "var(--ast-brass-soft)", color: "var(--ast-ink)" }}
                  />
                </label>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setBirthGender("male")}
                  className="ast-btn-ghost flex-1 py-2 text-xs"
                  style={{ borderColor: birthGender === "male" ? "var(--ast-brass)" : "var(--ast-brass-soft)" }}
                >
                  乾造（男）
                </button>
                <button
                  type="button"
                  onClick={() => setBirthGender("female")}
                  className="ast-btn-ghost flex-1 py-2 text-xs"
                  style={{ borderColor: birthGender === "female" ? "var(--ast-brass)" : "var(--ast-brass-soft)" }}
                >
                  坤造（女）
                </button>
              </div>
            </div>

            {chartNotice && (
              <div className="p-2.5 rounded border text-xs" style={{ borderColor: "var(--ast-jade)", color: "var(--ast-jade)" }}>
                {chartNotice}
              </div>
            )}

            <button type="submit" disabled={loadingChart} className="ast-btn-brass w-full py-2.5 text-sm">
              {loadingChart ? "正在演算本命星盤..." : "校準本命星盤與專屬金卡"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
