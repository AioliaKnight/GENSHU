"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Solar } from "lunar-typescript";
import { ArrowLeft, Copy, Check, RotateCcw, Home } from "lucide-react";
import "./p5Theme.css";
import type { BirthInput, UnifiedAnalysisResponse } from "@/lib/types";
import { runUnifiedAnalysis } from "@/lib/engines/multiSystemEngine";
import { readStorage, writeStorage, STORAGE_KEYS } from "@/lib/storage";
import {
  buildScmCounterfactualAnalysis,
  computeBayesianLivingChart,
  extractTenSystemPriorVector,
  fitCosinorRhythm,
  type DecisionScenarioId,
} from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import { computeActiveInferenceCompass } from "@/lib/engines/living-chart/activeInferenceCausalEngine";
import {
  evaluatePsychometricSuite,
  PSYCH_SUITE_STORAGE_KEY,
  type PsychSuiteAnswers,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import {
  buildPredictiveForecastBundle,
  computeZiWeiDailyTransit,
  type ForecastCategoryId,
} from "@/lib/engines/living-chart/predictiveForecastEngine";
import {
  getLocalDateKey,
  type DailyEmaEntry,
} from "@/lib/engines/living-chart/dailyEmaPulseEngine";
import { calculateZiWeiMonthlyHoroscope } from "@/lib/engines/ziweiHoroscopeEngine";
import { taipeiToday } from "@/lib/seasonalGreetings";
import { HERO_VARIANTS } from "@/components/home/GenshuHero";
import {
  buildProtagonistStoryContext,
  getPalaceRoomProgress,
  matchPalaceRoomByName,
  PALACE_STORY_ROOMS,
  resolveRoomQuestion,
  STORY_SPIRITS,
  type PalaceStoryRoom,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import {
  buildPrologueScript,
  composeNegotiationReaction,
  computeConfidantRoster,
  computeSocialStats,
  deriveProtagonistClass,
  type PrologueReplyOption,
} from "./rpgGameplayEngine";
import { DualGateCampaignMap } from "./P5BattleArena";
import { CardBattleArena, ThemeAndDeckPanel } from "./CardBattleArena";
import { buildStarterDeckIds, elementToThemeId, type NatalThemeId } from "./deckBattleEngine";
import type { ResolvedChapterEncounter } from "./fiveElementBattleEngine";
import { CampaignProgressionPanel, ChapterStoryPlayer } from "./ChapterStoryPlayer";
import { buildChapterStoryEpisode, computePlayerProgression, type ChronicleEntry, type StoryBranchChoice } from "./chronicleStoryEngine";

type RpgTab = "river" | "palaces" | "lamp" | "tactics" | "bonds";
type PrologueAct = 1 | 2 | 3 | 4;

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";
const PROLOGUE_DONE_KEY = "genshu_chronicles_prologue_done_v1";
const SEALS_STORAGE_KEY = "genshu_chronicles_seals_v1";
const EQUIPPED_SEALS_KEY = "genshu_chronicles_equipped_seals_v1";
const CHRONICLE_STORAGE_KEY = "genshu_chronicles_log_v1";
const DECK_STORAGE_KEY = "genshu_chronicles_deck_v1";
const THEME_STORAGE_KEY = "genshu_chronicles_theme_v1";

const DEFAULT_BIRTH: BirthInput = {
  date: "1991-07-15",
  time: "10:30",
  gender: "male",
  calendarType: "solar",
  city: "台北",
  longitude: 121.56,
  latitude: 25.03,
  timezoneOffset: 8,
};

const OCEAN_RPG_CHOICES: ReadonlyArray<{ val: 1 | 2 | 3 | 4 | 5; key: string; label: string }> = [
  { val: 5, key: "A", label: "完全就是我，毫無疑問" },
  { val: 4, key: "B", label: "多半會這麼做" },
  { val: 3, key: "C", label: "看當下局勢決定" },
  { val: 2, key: "D", label: "平常不太這樣" },
  { val: 1, key: "E", label: "完全不是我的作風" },
];

const SCENARIO_TABS: ReadonlyArray<{ id: DecisionScenarioId; label: string }> = [
  { id: "career_pivot", label: "職涯轉軌" },
  { id: "entrepreneurship", label: "創業啟動" },
  { id: "partnership", label: "合夥關係" },
  { id: "wealth_leverage", label: "資產槓桿" },
];

const CATEGORY_PLAIN: Record<ForecastCategoryId, string> = {
  breakthrough: "順風的日子",
  friction: "容易卡住的日子",
  recharge: "回血的日子",
  mood: "心情天氣",
};

function smoothPath(pts: Array<[number, number]>): string {
  if (pts.length < 2) return "";
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

function stateWord(v: number): string {
  return v >= 58 ? "順風" : v <= 42 ? "低潮" : "平穩";
}

export function LivingAppShell() {
  const [hydrated, setHydrated] = useState(false);
  const [birthInput, setBirthInput] = useState<BirthInput | null>(null);
  const [draftYear, setDraftYear] = useState(1991);
  const [draftMonth, setDraftMonth] = useState(7);
  const [draftDay, setDraftDay] = useState(15);
  const [draftHour, setDraftHour] = useState(10);
  const [draftGender, setDraftGender] = useState<"male" | "female">("male");

  const [psychAnswers, setPsychAnswers] = useState<PsychSuiteAnswers>({
    ocean: {},
    jung8: {},
    decision: {},
  });
  const [emaEntries, setEmaEntries] = useState<DailyEmaEntry[]>([]);
  const [inPrologue, setInPrologue] = useState(false);
  const [prologueAct, setPrologueAct] = useState<PrologueAct>(1);
  const [act2Reply, setAct2Reply] = useState<PrologueReplyOption | null>(null);
  const [prologueStepIdx, setPrologueStepIdx] = useState<0 | 1>(0);

  const [activeTab, setActiveTab] = useState<RpgTab>("river");
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [lastReaction, setLastReaction] = useState<{
    moodPop: string;
    line: string;
    statGainLabel: string;
  } | null>(null);

  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [lampEnergy, setLampEnergy] = useState<number>(72);
  const [scenario, setScenario] = useState<DecisionScenarioId>("career_pivot");
  const [selectedCmd, setSelectedCmd] = useState<"steady" | "push" | "scout">("steady");
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [clearedSeals, setClearedSeals] = useState<string[]>([]);
  const [equippedSeals, setEquippedSeals] = useState<string[]>([]);
  const [chronicle, setChronicle] = useState<ChronicleEntry[]>([]);
  const [deckCardIds, setDeckCardIds] = useState<string[] | null>(null);
  const [customTheme, setCustomTheme] = useState<NatalThemeId | null>(null);
  const [activeChapterRun, setActiveChapterRun] = useState<{
    stage: "opening" | "battle" | "epilogue";
    encounter: ResolvedChapterEncounter;
    answeredRatio: number;
    pickedChoice: StoryBranchChoice | null;
    victoryRoute: "combat" | "negotiation";
  } | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 2600);
  };

  useEffect(() => {
    const savedForm = readStorage<Partial<BirthInput> | null>(STORAGE_KEYS.LAST_FORM, null);
    if (savedForm && typeof savedForm.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(savedForm.date)) {
      setBirthInput({
        ...DEFAULT_BIRTH,
        ...savedForm,
        date: savedForm.date,
        time: typeof savedForm.time === "string" && /^\d{2}:\d{2}$/.test(savedForm.time) ? savedForm.time : "12:00",
        gender: savedForm.gender === "female" ? "female" : "male",
        calendarType: savedForm.calendarType === "lunar" ? "lunar" : "solar",
      });
    } else {
      setBirthInput(null);
    }

    try {
      const rawPsych = window.localStorage.getItem(PSYCH_SUITE_STORAGE_KEY);
      if (rawPsych) {
        const parsed = JSON.parse(rawPsych) as Partial<PsychSuiteAnswers>;
        setPsychAnswers({
          ocean: parsed.ocean ?? {},
          jung8: parsed.jung8 ?? {},
          decision: parsed.decision ?? {},
        });
      }
      const rawEma = window.localStorage.getItem(EMA_STORAGE_KEY);
      if (rawEma) {
        const parsedEma = JSON.parse(rawEma);
        if (Array.isArray(parsedEma)) setEmaEntries(parsedEma);
      }
      const rawSeals = window.localStorage.getItem(SEALS_STORAGE_KEY);
      if (rawSeals) {
        const parsedSeals = JSON.parse(rawSeals);
        if (Array.isArray(parsedSeals)) setClearedSeals(parsedSeals);
      }
      const rawEq = window.localStorage.getItem(EQUIPPED_SEALS_KEY);
      if (rawEq) {
        const parsedEq = JSON.parse(rawEq);
        if (Array.isArray(parsedEq)) setEquippedSeals(parsedEq.slice(0, 3));
      }
      const rawChr = window.localStorage.getItem(CHRONICLE_STORAGE_KEY);
      if (rawChr) {
        const parsedChr = JSON.parse(rawChr);
        if (Array.isArray(parsedChr)) setChronicle(parsedChr);
      }
      const rawDeck = window.localStorage.getItem(DECK_STORAGE_KEY);
      if (rawDeck) {
        const parsedDeck = JSON.parse(rawDeck);
        if (Array.isArray(parsedDeck) && parsedDeck.length >= 6) setDeckCardIds(parsedDeck);
      }
      const rawTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (rawTheme === "fire" || rawTheme === "wood" || rawTheme === "earth" || rawTheme === "metal" || rawTheme === "water") {
        setCustomTheme(rawTheme);
      }
      const done = window.localStorage.getItem(PROLOGUE_DONE_KEY) === "1";
      setInPrologue(!done);
    } catch {
      setInPrologue(true);
    }
    setHydrated(true);
  }, []);

  const persistPsychAnswers = (next: PsychSuiteAnswers) => {
    setPsychAnswers(next);
    try {
      window.localStorage.setItem(PSYCH_SUITE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota */
    }
  };

  const handleSaveBirthProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const yy = Math.max(1930, Math.min(2025, draftYear));
    const mm = String(Math.max(1, Math.min(12, draftMonth))).padStart(2, "0");
    const dd = String(Math.max(1, Math.min(31, draftDay))).padStart(2, "0");
    const hh = String(Math.max(0, Math.min(23, draftHour))).padStart(2, "0");
    const next: BirthInput = {
      ...DEFAULT_BIRTH,
      date: `${yy}-${mm}-${dd}`,
      time: `${hh}:00`,
      gender: draftGender,
    };
    writeStorage(STORAGE_KEYS.LAST_FORM, next);
    setBirthInput(next);
    setInPrologue(true);
    setPrologueAct(1);
  };

  const analysis: UnifiedAnalysisResponse | null = useMemo(() => {
    if (!birthInput) return null;
    try {
      return runUnifiedAnalysis(birthInput);
    } catch {
      return null;
    }
  }, [birthInput]);

  const prior = useMemo(
    () => (analysis ? extractTenSystemPriorVector(analysis) : null),
    [analysis],
  );
  const psychEval = useMemo(
    () => (analysis ? evaluatePsychometricSuite(psychAnswers, analysis) : null),
    [analysis, psychAnswers],
  );
  const living = useMemo(() => {
    if (!prior || !psychEval) return null;
    return computeBayesianLivingChart(prior, {
      psychometricSelfScores: psychEval.irt.calibratedVector,
    });
  }, [prior, psychEval]);

  const cosinor = useMemo(() => {
    const pts = emaEntries.map((e, i) => ({
      id: `${e.dateKey}-${i}`,
      dayIndex: i,
      energy: Math.round(((e.score ?? 3) / 5) * 100),
      label: e.dateKey,
    }));
    return fitCosinorRhythm(pts);
  }, [emaEntries]);

  const forecastBundle = useMemo(() => {
    if (!analysis || !living) return null;
    return buildPredictiveForecastBundle({ analysis, living, cosinor, verifications: {} });
  }, [analysis, living, cosinor]);

  const protagonist = useMemo(
    () => (analysis ? buildProtagonistStoryContext(analysis, psychEval ?? undefined) : null),
    [analysis, psychEval],
  );

  const classProfile = useMemo(
    () => (analysis && protagonist ? deriveProtagonistClass(analysis, protagonist) : null),
    [analysis, protagonist],
  );

  const prologueScript = useMemo(
    () => (analysis ? buildPrologueScript(analysis, psychEval ?? undefined) : null),
    [analysis, psychEval],
  );

  const socialStats = useMemo(() => {
    if (!living || !psychEval) return [];
    return computeSocialStats({
      living,
      checkinCount: emaEntries.length,
      psychAnsweredCount: psychEval.irt.answeredTotal,
      prologueBonusStat: act2Reply?.statBoost ?? null,
    });
  }, [living, psychEval, emaEntries.length, act2Reply]);

  const confidants = useMemo(
    () => computeConfidantRoster(psychAnswers, emaEntries.length),
    [psychAnswers, emaEntries.length],
  );

  const mapInfo = useMemo(() => {
    if (!analysis || !forecastBundle) {
      return { monthlyRoomId: "self", dailyRoomId: "spouse", majorStarByRoom: {} as Record<string, string | undefined> };
    }
    const t = taipeiToday();
    const lunar = Solar.fromYmd(t.getFullYear(), t.getMonth() + 1, t.getDate()).getLunar();
    const gender: "male" | "female" =
      analysis.bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）" ? "female" : "male";
    const ziweiForYear = {
      ...analysis.ziwei,
      targetYearInfo: { ...analysis.ziwei.targetYearInfo, year: lunar.getYear(), yearlyStem: "" },
    };
    const slot = calculateZiWeiMonthlyHoroscope(ziweiForYear, gender).months[
      Math.abs(lunar.getMonth()) - 1
    ];
    const dayStem = forecastBundle.timeline[0]?.transitDayGanZhi.slice(0, 1) || "";
    const daily = slot
      ? computeZiWeiDailyTransit({
          monthlyPalaceIndex: slot.palaceIndex,
          lunarDay: lunar.getDay(),
          dayStem,
        })
      : null;
    const mPal = slot ? analysis.ziwei.palaces[slot.palaceIndex] : undefined;
    const dPal = daily ? analysis.ziwei.palaces[daily.dailyPalaceIndex] : undefined;
    const majorStarByRoom: Record<string, string | undefined> = {};
    for (const p of analysis.ziwei.palaces) {
      const rm = matchPalaceRoomByName(p.name);
      if (!majorStarByRoom[rm.id]) majorStarByRoom[rm.id] = p.majorStars[0]?.name;
    }
    return {
      monthlyRoomId: mPal ? matchPalaceRoomByName(mPal.name).id : "self",
      dailyRoomId: dPal ? matchPalaceRoomByName(dPal.name).id : "spouse",
      majorStarByRoom,
    };
  }, [analysis, forecastBundle]);

  const compass = useMemo(() => {
    if (!analysis || !living) return null;
    return computeActiveInferenceCompass(analysis, living.posteriorVector);
  }, [analysis, living]);

  const scmResult = useMemo(() => {
    if (!living) return null;
    return buildScmCounterfactualAnalysis(living, lampEnergy, scenario, cosinor);
  }, [living, lampEnergy, scenario, cosinor]);

  // Cold-start Birth Profile Onboarding Gate inside /living-app
  if (!hydrated) {
    return (
      <div className="p5-root min-h-dvh flex items-center justify-center p-6">
        <div className="p5-card px-6 py-4 text-sm p5-title-heavy">星門啟動中…</div>
      </div>
    );
  }

  if (!birthInput || !analysis || !living || !forecastBundle || !protagonist || !classProfile || !prologueScript || !psychEval) {
    return (
      <main className="p5-root min-h-dvh flex flex-col items-center justify-center p-5">
        <div className="w-full max-w-md p5-card p-6 space-y-5">
          <div>
            <span className="p5-ribbon text-xs">GENSHU CHRONICLES · 星門登錄</span>
            <h1 className="font-serif-editorial text-2xl p5-title-heavy mt-3">
              報上你的出生時刻，推開專屬星門
            </h1>
            <p className="text-sm p5-text-muted mt-1.5 leading-relaxed">
              靈獸會依你的八字四柱、星座、紫微十二宮與人類圖即時生成專屬序章與主角角色卡。所有資料僅存在本機。
            </p>
          </div>
          <form onSubmit={handleSaveBirthProfile} className="space-y-4">
            <div className="grid grid-cols-3 gap-2.5">
              <label className="space-y-1 text-xs p5-text-gold">
                <span>西元年</span>
                <input
                  type="number"
                  value={draftYear}
                  onChange={(e) => setDraftYear(Number(e.target.value))}
                  className="w-full bg-black border border-white/40 px-3 py-2 text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs p5-text-gold">
                <span>月</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={draftMonth}
                  onChange={(e) => setDraftMonth(Number(e.target.value))}
                  className="w-full bg-black border border-white/40 px-3 py-2 text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs p5-text-gold">
                <span>日</span>
                <input
                  type="number"
                  min={1}
                  max={31}
                  value={draftDay}
                  onChange={(e) => setDraftDay(Number(e.target.value))}
                  className="w-full bg-black border border-white/40 px-3 py-2 text-sm text-white"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1 text-xs p5-text-gold">
                <span>小時（0-23）</span>
                <input
                  type="number"
                  min={0}
                  max={23}
                  value={draftHour}
                  onChange={(e) => setDraftHour(Number(e.target.value))}
                  className="w-full bg-black border border-white/40 px-3 py-2 text-sm text-white"
                />
              </label>
              <label className="space-y-1 text-xs p5-text-gold">
                <span>命盤性別</span>
                <select
                  value={draftGender}
                  onChange={(e) => setDraftGender(e.target.value === "female" ? "female" : "male")}
                  className="w-full bg-black border border-white/40 px-3 py-2 text-sm text-white"
                >
                  <option value="male">乾造（男）</option>
                  <option value="female">坤造（女）</option>
                </select>
              </label>
            </div>
            <button type="submit" className="w-full p5-opt-hot py-3 text-sm cursor-pointer">
              建立主角命盤・推開星門 ▶
            </button>
          </form>
          <div className="text-center">
            <Link href="/home" className="text-xs p5-text-muted hover:text-white underline">
              返回 GENSHU 玄樞主站
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const days = forecastBundle.timeline.slice(0, 30);
  const today = days[0];
  const selDay = days[selectedDayIdx] ?? today;
  const todayKey = getLocalDateKey();
  const todayLampDone = emaEntries.some((e) => e.dateKey === todayKey);
  const todayRoom =
    PALACE_STORY_ROOMS.find((r) => r.id === mapInfo.dailyRoomId) ?? PALACE_STORY_ROOMS[0];
  const activeRoom: PalaceStoryRoom | null =
    PALACE_STORY_ROOMS.find((r) => r.id === activeRoomId) ?? null;

  const xuanhuPerk = confidants.find((c) => c.spiritId === "xuanhu")?.perkUnlocked ?? false;
  const shuhePerk = confidants.find((c) => c.spiritId === "shuhe")?.perkUnlocked ?? false;
  const yaoniPerk = confidants.find((c) => c.spiritId === "yaoni")?.perkUnlocked ?? false;

  const peakDayIdx = days.reduce(
    (best, d, i) => (d.mainRiverPct > days[best].mainRiverPct ? i : best),
    0,
  );

  const finishPrologue = () => {
    setInPrologue(false);
    try {
      window.localStorage.setItem(PROLOGUE_DONE_KEY, "1");
    } catch {
      /* ignore */
    }
    triggerToast(`主角覺醒：${classProfile.classTitle} · 契約成立！`);
  };

  const handleLightDailyLamp = () => {
    const score1to5 = Math.max(1, Math.min(5, Math.round(lampEnergy / 20))) as 1 | 2 | 3 | 4 | 5;
    const entry: DailyEmaEntry = {
      dateKey: todayKey,
      questionId: "living_app_star_lamp",
      axis: "S",
      score: score1to5,
      answeredAt: new Date().toISOString(),
    };
    const next = [...emaEntries.filter((e) => e.dateKey !== todayKey), entry];
    setEmaEntries(next);
    try {
      window.localStorage.setItem(EMA_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    triggerToast("今日星燈點亮！定力 ▲▲ +2 · 記分本已同步");
  };

  const progression = computePlayerProgression({
    clearedCount: clearedSeals.length,
    answeredPsychCount: psychEval.irt.answeredTotal,
    checkinCount: emaEntries.length,
    negotiationClears: chronicle.filter((c) => c.victoryRoute === "negotiation").length,
  });

  const handleToggleEquipSeal = (roomId: string) => {
    setEquippedSeals((prev) => {
      const exists = prev.includes(roomId);
      const next = exists ? prev.filter((id) => id !== roomId) : [...prev, roomId].slice(-3);
      try {
        window.localStorage.setItem(EQUIPPED_SEALS_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const natalThemeId: NatalThemeId = elementToThemeId(analysis.bazi.dayMaster?.element);
  const activeTheme: NatalThemeId = customTheme ?? natalThemeId;
  const effectiveDeckIds = deckCardIds ?? buildStarterDeckIds(analysis);
  const soulCardLabel = analysis.natalTarot?.soulCard
    ? `本命塔羅・${analysis.natalTarot.soulCard.roman} ${analysis.natalTarot.soulCard.name}`
    : "本命塔羅・VII 戰車";

  const handleSelectTheme = (t: NatalThemeId) => {
    setCustomTheme(t);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, t);
    } catch {
      /* ignore */
    }
    triggerToast("已切換個性化命盤主題！");
  };

  const handleRemoveCard = (idx: number) => {
    const next = effectiveDeckIds.filter((_, i) => i !== idx);
    if (next.length < 8) return;
    setDeckCardIds(next);
    try {
      window.localStorage.setItem(DECK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    triggerToast("已從本命牌庫精簡 1 張牌");
  };

  const handleCompleteCardBattle = (
    enc: ResolvedChapterEncounter,
    route: "combat" | "negotiation",
    draftedCardId: string | null,
  ) => {
    if (draftedCardId) {
      const nextDeck = [...effectiveDeckIds, draftedCardId];
      setDeckCardIds(nextDeck);
      try {
        window.localStorage.setItem(DECK_STORAGE_KEY, JSON.stringify(nextDeck));
      } catch {
        /* ignore */
      }
    }
    handleBattleVictory(enc, route);
  };

  const handleBattleVictory = (enc: ResolvedChapterEncounter, route: "combat" | "negotiation") => {
    setClearedSeals((prev) => {
      if (prev.includes(enc.roomId)) return prev;
      const next = [...prev, enc.roomId];
      try {
        window.localStorage.setItem(SEALS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    const choiceTag = activeChapterRun?.pickedChoice?.tag ?? "直入星門";
    setChronicle((prev) => {
      const entry: ChronicleEntry = {
        roomId: enc.roomId,
        chapterNo: enc.chapterNo,
        sealName: enc.sealName,
        choiceTag,
        victoryRoute: route,
        clearedAt: new Date().toISOString(),
      };
      const next = [entry, ...prev.filter((c) => c.roomId !== enc.roomId)];
      try {
        window.localStorage.setItem(CHRONICLE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
    setActiveChapterRun((prev) =>
      prev ? { ...prev, stage: "epilogue", victoryRoute: route } : null,
    );
    triggerToast(`${enc.sealName}點亮！獲得 +120 EXP · 進入終幕劇情`);
  };

  const handleCopyRpgJson = async () => {
    const payload = {
      schemaVersion: "1.0.0",
      exportedAt: new Date().toISOString(),
      protagonist,
      classProfile,
      socialStats,
      confidants,
      clearedChapterSeals: clearedSeals,
      psychAnsweredTotal: psychEval.irt.answeredTotal,
      todayTransit: {
        dateKey: today.dateKey,
        mainRiverPct: today.mainRiverPct,
        dailyRoomId: mapInfo.dailyRoomId,
        monthlyRoomId: mapInfo.monthlyRoomId,
      },
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopiedJson(true);
      triggerToast("已複製主角 RPG JSON（可直接匯入外部遊戲引擎）");
      window.setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      triggerToast("複製失敗，請改用 /api/living-story-context");
    }
  };

  // ==================== 4-ACT OMNISCIENT PROLOGUE ====================
  if (inPrologue) {
    const o1Item = resolveRoomQuestion({ kind: "ocean", id: "o1" });
    const j9Item = resolveRoomQuestion({ kind: "jung8", id: "j9" });

    return (
      <main className="p5-root min-h-dvh flex flex-col">
        <header className="p5-topbar px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p5-title-heavy text-xl">{today.dateLabel}</span>
            <span className="p5-badge-bone text-xs">PROLOGUE · ACT 0{prologueAct}</span>
          </div>
          <button
            type="button"
            onClick={finishPrologue}
            className="text-xs p5-text-muted hover:text-white border border-white/30 px-2.5 py-1 cursor-pointer"
          >
            略過進入大廳
          </button>
        </header>

        <div className="flex-1 max-w-2xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-between gap-4">
          {prologueAct === 1 && (
            <>
              <div className="relative aspect-[4/4] sm:aspect-[16/10] w-full overflow-hidden border-2 border-white/80">
                <Image
                  src={prologueScript.spiritArt}
                  alt={prologueScript.spiritName}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover object-top"
                />
                <div className="absolute left-3 top-3 p5-badge-gold text-xs">CHAPTER 00 · 星門覺醒</div>
              </div>
              <div className="text-center space-y-3">
                <div className="flex justify-center gap-2 flex-wrap">
                  {protagonist.fourPillars.map((p) => (
                    <span
                      key={p.label}
                      className={p.isDay ? "p5-ribbon text-xs" : "p5-card-soft px-2.5 py-1 text-xs p5-text-jade"}
                    >
                      {p.ganZhi}{p.isDay ? "・日主" : ""}
                    </span>
                  ))}
                </div>
                <h1 className="font-serif-editorial text-3xl p5-title-heavy">玄樞物語</h1>
                <p className="text-xs tracking-[0.26em] p5-text-gold">GENSHU CHRONICLES</p>
                <p className="text-[15px] p5-text-muted leading-relaxed">
                  你的八字、星盤與十二聖殿已經就位。推開這扇門，靈獸早已認得你是誰。
                </p>
              </div>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setPrologueAct(2)}
                  className="w-full p5-opt-hot py-3.5 text-[15px] cursor-pointer"
                >
                  推開星門・開啟專屬序章 ▶
                </button>
              </div>
            </>
          )}

          {prologueAct === 2 && (
            <>
              <div className="relative aspect-[4/4] sm:aspect-[16/10] w-full overflow-hidden border-2 border-white/80">
                <Image
                  src={prologueScript.spiritArt}
                  alt={prologueScript.spiritName}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover object-top"
                />
                <div className="absolute left-3 top-3 p5-badge-gold text-xs">ACT 02 · 靈獸喚名</div>
              </div>

              <div className="p5-speech p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="p5-nameplate text-sm">{prologueScript.spiritName}</span>
                  <span className="p5-ribbon text-xs">
                    {act2Reply ? act2Reply.moodPop : prologueScript.act2MoodPop}
                  </span>
                </div>
                <p className="text-[15.5px] leading-relaxed">
                  {act2Reply ? act2Reply.spiritRetort : prologueScript.act2Line}
                </p>
              </div>

              {!act2Reply ? (
                <div className="space-y-2.5">
                  {prologueScript.act2Replies.map((rep, idx) => (
                    <button
                      key={rep.id}
                      type="button"
                      onClick={() => {
                        setAct2Reply(rep);
                        triggerToast(`${rep.statBoost} ▲▲ +3`);
                      }}
                      className={`w-full text-left px-4 py-3 text-[15px] flex items-center justify-between cursor-pointer ${
                        idx === 0 ? "p5-opt-hot" : "p5-opt"
                      }`}
                    >
                      <span>{rep.label}</span>
                      <span>▶</span>
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPrologueStepIdx(0);
                    setPrologueAct(3);
                  }}
                  className="w-full p5-opt-hot py-3.5 text-[15px] cursor-pointer"
                >
                  走進命宮・接受初試 ▶
                </button>
              )}
            </>
          )}

          {prologueAct === 3 && (
            <>
              <div className="p5-speech p-4 sm:p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="p5-nameplate text-sm">{prologueScript.spiritName}</span>
                  <span className="p5-badge-gold text-xs">命宮初試 {prologueStepIdx + 1} / 2</span>
                </div>
                <p className="text-[15px] leading-relaxed">{prologueScript.act3Intro}</p>
              </div>

              {prologueStepIdx === 0 && o1Item?.kind === "ocean" && (
                <div className="space-y-3">
                  <p className="font-serif-editorial text-lg p5-title-heavy leading-snug">
                    「{o1Item.item.prompt}」
                  </p>
                  <div className="space-y-2">
                    {OCEAN_RPG_CHOICES.map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => {
                          persistPsychAnswers({
                            ...psychAnswers,
                            ocean: { ...psychAnswers.ocean, o1: opt.val },
                          });
                          setPrologueStepIdx(1);
                          triggerToast("洞察 ▲ +1 · 命宮第一句已記下");
                        }}
                        className="w-full text-left p5-opt px-4 py-3 text-[15px] cursor-pointer"
                      >
                        <span className="mr-2 p5-text-crimson">{opt.key}</span>
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {prologueStepIdx === 1 && j9Item?.kind === "jung8" && (
                <div className="space-y-3">
                  <p className="font-serif-editorial text-lg p5-title-heavy leading-snug">
                    「{j9Item.item.prompt}」
                  </p>
                  <div className="space-y-2.5">
                    {(["A", "B"] as const).map((side) => {
                      const opt = side === "A" ? j9Item.item.optionA : j9Item.item.optionB;
                      return (
                        <button
                          key={side}
                          type="button"
                          onClick={() => {
                            persistPsychAnswers({
                              ...psychAnswers,
                              jung8: { ...psychAnswers.jung8, j9: side },
                            });
                            setPrologueAct(4);
                            triggerToast("共鳴 ▲▲ +2 · 主角角色卡覺醒！");
                          }}
                          className={`w-full text-left px-4 py-3.5 cursor-pointer space-y-1 ${
                            side === "A" ? "p5-opt-hot" : "p5-opt"
                          }`}
                        >
                          <div className="text-[15px]">{side} · {opt.label}</div>
                          <div className="text-xs opacity-85">{opt.sub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}

          {prologueAct === 4 && (
            <>
              <div className="p5-card-gold p-5 space-y-4">
                <div className="flex items-center gap-4 border-b border-white/20 pb-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden border-2 border-white">
                    <Image
                      src={prologueScript.spiritArt}
                      alt={prologueScript.spiritName}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="p5-ribbon text-xs">PROTAGONIST CLASS</span>
                    <h2 className="font-serif-editorial text-2xl p5-title-heavy mt-1">
                      {classProfile.classTitle}
                    </h2>
                    <p className="text-xs p5-text-jade mt-0.5">{classProfile.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {socialStats.map((st) => (
                    <div key={st.id} className="flex items-center gap-3 text-sm">
                      <span className="w-12 p5-text-gold">{st.label}</span>
                      <div className="flex-1 h-2 bg-white/10 overflow-hidden">
                        <div
                          className="h-full"
                          style={{
                            width: `${st.score}%`,
                            background: "linear-gradient(90deg, rgb(217 43 43), rgb(242 201 76))",
                          }}
                        />
                      </div>
                      <span className="w-8 text-right p5-text-gold">{st.score}</span>
                    </div>
                  ))}
                </div>

                <div className="p5-card-soft p-3.5 text-sm leading-relaxed">
                  <span className="p5-text-gold">專屬天賦・{classProfile.talentName}：</span>
                  {classProfile.talentLine}
                </div>

                <p className="text-sm p5-text-muted">{prologueScript.act4SealLine}</p>
              </div>

              <button
                type="button"
                onClick={finishPrologue}
                className="w-full p5-opt-hot py-3.5 text-[15px] cursor-pointer"
              >
                踏入三十天星河・開啟第一章 ▶
              </button>
            </>
          )}
        </div>
      </main>
    );
  }

  // ==================== FULL-SCREEN PALACE VN NEGOTIATION ====================
  if (activeRoom) {
    const prog = getPalaceRoomProgress(activeRoom, psychAnswers);
    const spirit = STORY_SPIRITS[activeRoom.spiritId];
    const majorStar = mapInfo.majorStarByRoom[activeRoom.id];
    const conf = confidants.find((c) => c.spiritId === activeRoom.spiritId);
    const nextQ = prog.nextQuestion;

    const recordAnswerAndReact = (nextAnswers: PsychSuiteAnswers) => {
      persistPsychAnswers(nextAnswers);
      const reaction = composeNegotiationReaction({
        spiritId: activeRoom.spiritId,
        roomPlainTitle: activeRoom.plainTitle,
        majorStar,
      });
      setLastReaction(reaction);
      triggerToast(`${reaction.statGainLabel} · ${spirit.name}羈絆上升`);
    };

    return (
      <main className="p5-root min-h-dvh flex flex-col">
        <header className="p5-topbar px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setActiveRoomId(null);
              setLastReaction(null);
            }}
            className="inline-flex items-center gap-1.5 text-sm cursor-pointer hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>撤出聖殿</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="p5-badge-gold text-xs">{activeRoom.palaceLabel}</span>
            <span className="text-xs p5-text-muted">
              {prog.answeredCount}/{prog.totalCount} 句 · RANK {conf?.rank ?? 1}
            </span>
          </div>
        </header>

        <div className="flex-1 max-w-2xl w-full mx-auto p-4 sm:p-6 flex flex-col justify-between gap-4">
          <div className="relative aspect-[4/4] sm:aspect-[16/10] w-full overflow-hidden border-2 border-white/80">
            <Image
              src={spirit.artworkSrc}
              alt={spirit.name}
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover object-top"
            />
            <div className="absolute left-3 top-3 p5-badge-bone text-xs">
              {activeRoom.plainTitle}聖殿 · {majorStar ? `${majorStar}坐鎮` : "空房借光"}
            </div>
          </div>

          <div className="p5-speech p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="p5-nameplate text-sm">{spirit.name}</span>
              <span className="p5-ribbon text-xs">
                {lastReaction ? lastReaction.moodPop : `RANK ${conf?.rank ?? 1}`}
              </span>
            </div>
            <p className="text-[15.5px] leading-relaxed">
              {lastReaction
                ? lastReaction.line
                : nextQ
                  ? `「${nextQ.item.prompt}」`
                  : `「${activeRoom.plainTitle}聖殿的帳全都對完了。你這人比帳面上有趣得多——去下一間逛逛吧。」`}
            </p>
          </div>

          {nextQ ? (
            <div className="space-y-2.5">
              {nextQ.kind === "ocean" &&
                OCEAN_RPG_CHOICES.map((opt, idx) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() =>
                      recordAnswerAndReact({
                        ...psychAnswers,
                        ocean: { ...psychAnswers.ocean, [nextQ.item.id]: opt.val },
                      })
                    }
                    className={`w-full text-left px-4 py-3 text-[15px] cursor-pointer ${
                      idx === 0 ? "p5-opt-hot" : "p5-opt"
                    }`}
                  >
                    <span className="mr-2">{opt.key}</span>
                    {opt.label}
                  </button>
                ))}

              {nextQ.kind === "jung8" &&
                (["A", "B"] as const).map((side) => {
                  const opt = side === "A" ? nextQ.item.optionA : nextQ.item.optionB;
                  return (
                    <button
                      key={side}
                      type="button"
                      onClick={() =>
                        recordAnswerAndReact({
                          ...psychAnswers,
                          jung8: { ...psychAnswers.jung8, [nextQ.item.id]: side },
                        })
                      }
                      className={`w-full text-left px-4 py-3.5 cursor-pointer space-y-1 ${
                        side === "A" ? "p5-opt-hot" : "p5-opt"
                      }`}
                    >
                      <div className="text-[15px]">{side} · {opt.label}</div>
                      <div className="text-xs opacity-85">{opt.sub}</div>
                    </button>
                  );
                })}

              {nextQ.kind === "decision" &&
                nextQ.item.options.map((opt, idx) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      recordAnswerAndReact({
                        ...psychAnswers,
                        decision: { ...psychAnswers.decision, [nextQ.item.id]: opt.value },
                      })
                    }
                    className={`w-full text-left px-4 py-3 cursor-pointer space-y-0.5 ${
                      idx === 0 ? "p5-opt-hot" : "p5-opt"
                    }`}
                  >
                    <div className="text-[15px]">
                      {String.fromCharCode(65 + idx)} · {opt.label}
                    </div>
                    <div className="text-xs opacity-85">{opt.detail}</div>
                  </button>
                ))}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setActiveRoomId(null);
                setLastReaction(null);
              }}
              className="w-full p5-opt-hot py-3.5 text-[15px] cursor-pointer"
            >
              收下星輝印記・返回十二聖殿 ▶
            </button>
          )}
        </div>
      </main>
    );
  }

  // ==================== MAIN P5 RPG STANDALONE HUB ====================
  const W = 600;
  const H = 160;
  const padX = 16;
  const x = (i: number) => padX + (i / Math.max(1, days.length - 1)) * (W - padX * 2);
  const maxDev = Math.max(14, ...days.map((d) => Math.abs(d.mainRiverPct - 50) * 1.35));
  const y = (v: number) =>
    H / 2 - ((Math.max(50 - maxDev, Math.min(50 + maxDev, v)) - 50) / maxDev) * (H / 2 - 18);
  const riverPath = smoothPath(days.map((d, i) => [x(i), y(d.mainRiverPct)] as [number, number]));

  const tacticalCommands = [
    {
      id: "steady" as const,
      label: "固守蓄力（穩健推進）",
      winRate: Math.min(92, Math.max(48, Math.round(scmResult ? scmResult.expectedOutcomeGuarded + 8 : 74))),
      desc: shuhePerk
        ? "樞鶴提示：反噬風險最低，先交出關鍵成果再談下一階段條件。"
        : "穩定累積籌碼，適合把眼前的核心任務做深。",
    },
    {
      id: "push" as const,
      label: "強攻破局（主動出擊）",
      winRate: Math.min(89, Math.max(40, Math.round(scmResult ? scmResult.expectedOutcomeImpulse : 64))),
      desc: shuhePerk
        ? "樞鶴警戒線：高回報高耗能，連衝超過三天易觸發過勞反噬。"
        : "主動爭取突破口，建議預先設好停損點。",
    },
    {
      id: "scout" as const,
      label: "潛行偵察（先觀望修正）",
      winRate: Math.min(85, Math.max(45, Math.round(58 + (compass?.epistemicPct ?? 50) * 0.25))),
      desc: "低耗損蒐集情報，等下個星河順風高峰再一口氣出手。",
    },
  ];

  // P5 Pentagon Social Stats SVG Points
  const pentagonPts = socialStats
    .map((st, idx) => {
      const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
      const r = 18 + (st.score / 100) * 48;
      return `${(90 + Math.cos(angle) * r).toFixed(1)},${(82 + Math.sin(angle) * r).toFixed(1)}`;
    })
    .join(" ");

  return (
    <div
      data-theme={activeTheme}
      className="p5-root fixed inset-0 overflow-hidden flex flex-col md:static md:min-h-dvh md:overflow-visible"
    >
      {/* Live Stat-Up / Rank-Up Toast */}
      {toastMsg && (
        <div
          role="status"
          className="p5-toast-pop fixed top-16 inset-x-4 sm:inset-x-auto sm:right-6 z-50 p5-card-gold px-4 py-2.5 text-sm p5-title-heavy"
        >
          {toastMsg}
        </div>
      )}

      {/* P5 Top Calendar HUD */}
      <header className="p5-topbar shrink-0 px-4 py-2.5 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-8 h-8 shrink-0 border-2 border-white overflow-hidden bg-black">
              <Image
                src="/living-app/protagonist-awakened.webp"
                alt={classProfile.classTitle}
                fill
                sizes="32px"
                className="object-cover object-top"
              />
            </div>
            <span className="p5-title-heavy text-2xl leading-none whitespace-nowrap">
              {today.dateLabel}
            </span>
            <span className="p5-badge-bone text-xs whitespace-nowrap">{today.weekdayLabel}</span>
            <span className="hidden sm:inline p5-badge-gold text-xs whitespace-nowrap">
              {classProfile.classTitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs p5-text-gold whitespace-nowrap">
              星印 {clearedSeals.length}/12
            </span>
            <span className="text-xs p5-text-muted whitespace-nowrap">
              心測 {psychEval.irt.answeredTotal}/52
            </span>
            <Link
              href="/living-chart"
              className="inline-flex items-center gap-1 border border-white/35 px-2.5 py-1 text-xs text-white hover:border-white whitespace-nowrap"
            >
              <Home className="h-3.5 w-3.5" />
              <span>主站</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 pb-6">
        <div className="max-w-5xl mx-auto space-y-5">
          {/* TAB 1: 星河主大廳 */}
          {activeTab === "river" && (
            <div className="space-y-4">
              {/* Today Main Quest Banner */}
              <div className="p5-card p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden border-2 border-white">
                  <Image
                    src={STORY_SPIRITS[todayRoom.spiritId].artworkSrc}
                    alt={STORY_SPIRITS[todayRoom.spiritId].name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <span className="p5-ribbon text-xs">今日主線委託</span>
                  <h2 className="font-serif-editorial text-xl p5-title-heavy">
                    潛入「{todayRoom.plainTitle}・{todayRoom.palaceLabel}」，與
                    {STORY_SPIRITS[todayRoom.spiritId].name}交鋒
                  </h2>
                  <p className="text-sm p5-text-muted">
                    流日亮燈聖殿 · 聊一句即累積羈絆並即時校準活盤
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveRoomId(todayRoom.id);
                    setLastReaction(null);
                  }}
                  className="p5-opt-hot px-5 py-3 text-sm shrink-0 cursor-pointer"
                >
                  出發 ▶
                </button>
              </div>

              {/* 30-Day Star River Panel */}
              <div className="p5-card-gold p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="p5-badge-gold text-xs">STAR RIVER · 30 日星軌</span>
                    <div className="text-sm p5-text-muted mt-1">
                      今日星潮：{stateWord(today.mainRiverPct)}（點任一星點查看那天）
                    </div>
                  </div>
                  {xuanhuPerk && (
                    <span className="text-xs p5-text-jade border border-white/30 px-2.5 py-1">
                      玄小狐預警：高峰落在 {days[peakDayIdx]?.dateLabel}
                    </span>
                  )}
                </div>

                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto select-none">
                  <line
                    x1={padX}
                    y1={y(50)}
                    x2={W - padX}
                    y2={y(50)}
                    stroke="rgb(130 140 165)"
                    strokeDasharray="5 5"
                  />
                  <path
                    d={riverPath}
                    fill="none"
                    stroke="rgb(242 201 76)"
                    strokeWidth={3.2}
                    strokeLinecap="round"
                  />
                  {days.map((d, i) => {
                    const isPeak = xuanhuPerk && i === peakDayIdx;
                    return (
                      <circle
                        key={d.dateKey}
                        cx={x(i)}
                        cy={y(d.mainRiverPct)}
                        r={i === selectedDayIdx ? 7.5 : isPeak ? 6 : i === 0 ? 5.5 : 3}
                        fill={
                          i === selectedDayIdx
                            ? "rgb(217 43 43)"
                            : isPeak
                              ? "rgb(76 201 176)"
                              : "rgb(246 243 235)"
                        }
                        stroke="rgb(11 12 16)"
                        strokeWidth={2}
                        className="cursor-pointer"
                        onClick={() => setSelectedDayIdx(i)}
                      />
                    );
                  })}
                </svg>

                <div className="flex items-center justify-between text-xs p5-text-muted">
                  <span>今天 {today.dateLabel}</span>
                  <span className="p5-text-gold">
                    已選：{selDay.dateLabel}（{selDay.weekdayLabel}）・{stateWord(selDay.mainRiverPct)}
                  </span>
                  <span>{days[days.length - 1]?.dateLabel}</span>
                </div>
              </div>

              {/* Spirit Whisper & Quick Actions */}
              <div className="p5-speech p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="p5-nameplate text-xs">{protagonist.companionSpirit.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAct2Reply(null);
                      setPrologueAct(1);
                      setInPrologue(true);
                    }}
                    className="inline-flex items-center gap-1 text-xs p5-text-muted hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>重播專屬序章</span>
                  </button>
                </div>
                <p className="text-[15px] leading-relaxed">
                  {today.mainRiverPct <= 42 && yaoniPerk
                    ? "「曜猊護盾啟動：今天星潮偏低，別硬碰硬。做完眼前一件小事就早點收工回血。」"
                    : today.mainRiverPct >= 58
                      ? "「今天順風！有想推的事直接往前壓，別浪費這股勢頭。」"
                      : "「河面平穩，沒什麼妖風。先把最重要的一件事敲定，有空再進聖殿聊兩句。」"}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("lamp")}
                    className="p5-opt py-2.5 text-sm cursor-pointer"
                  >
                    {todayLampDone ? "今日星燈已亮" : "點亮星燈・15 秒"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("tactics")}
                    className="p5-opt-hot py-2.5 text-sm cursor-pointer"
                  >
                    開啟戰術沙盤 ▶
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: 十二聖殿・完整章節劇情 -> 五層互動戰鬥 -> 破執終幕 */}
          {activeTab === "palaces" && activeChapterRun && activeChapterRun.stage === "opening" && (
            <ChapterStoryPlayer
              mode="opening"
              episode={buildChapterStoryEpisode(activeChapterRun.encounter, analysis)}
              encounter={activeChapterRun.encounter}
              onBack={() => setActiveChapterRun(null)}
              onEnterBattle={(choice) =>
                setActiveChapterRun((prev) =>
                  prev ? { ...prev, stage: "battle", pickedChoice: choice } : null,
                )
              }
            />
          )}

          {activeTab === "palaces" && activeChapterRun && activeChapterRun.stage === "battle" && (
            <CardBattleArena
              encounter={activeChapterRun.encounter}
              analysis={analysis}
              classProfile={classProfile}
              deckCardIds={effectiveDeckIds}
              socialStats={socialStats}
              equippedSeals={equippedSeals}
              progression={progression}
              storyBuff={activeChapterRun.pickedChoice?.buffId ?? null}
              onExit={() => setActiveChapterRun(null)}
              onCompleteWithDraft={handleCompleteCardBattle}
            />
          )}

          {activeTab === "palaces" && activeChapterRun && activeChapterRun.stage === "epilogue" && (
            <ChapterStoryPlayer
              mode="epilogue"
              episode={buildChapterStoryEpisode(activeChapterRun.encounter, analysis)}
              encounter={activeChapterRun.encounter}
              victoryRoute={activeChapterRun.victoryRoute}
              onBack={() => setActiveChapterRun(null)}
              onFinishEpilogue={() => setActiveChapterRun(null)}
            />
          )}

          {activeTab === "palaces" && !activeChapterRun && (
            <div className="space-y-5">
              <ThemeAndDeckPanel
                activeTheme={activeTheme}
                natalThemeId={natalThemeId}
                deckCardIds={effectiveDeckIds}
                soulCardLabel={soulCardLabel}
                onSelectTheme={handleSelectTheme}
                onRemoveCard={handleRemoveCard}
              />
              <CampaignProgressionPanel
                progression={progression}
                clearedSeals={clearedSeals}
                equippedSeals={equippedSeals}
                chronicle={chronicle}
                socialStats={socialStats}
                classProfile={classProfile}
                onToggleEquipSeal={handleToggleEquipSeal}
              />
              <DualGateCampaignMap
                analysis={analysis}
                psychAnswers={psychAnswers}
                monthlyRoomId={mapInfo.monthlyRoomId}
                dailyRoomId={mapInfo.dailyRoomId}
                clearedSeals={clearedSeals}
                onOpenDialogue={(roomId) => {
                  setActiveRoomId(roomId);
                  setLastReaction(null);
                }}
                onStartBattle={(encounter, answeredRatio) => {
                  setActiveChapterRun({
                    stage: "opening",
                    encounter,
                    answeredRatio,
                    pickedChoice: null,
                    victoryRoute: "combat",
                  });
                }}
              />
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="p5-ribbon text-xs">TWELVE PALACES · 聖殿潛入</span>
                  <h2 className="font-serif-editorial text-xl p5-title-heavy mt-1.5">
                    走進任一聖殿與靈獸交鋒（52 句心測）
                  </h2>
                </div>
                <span className="text-xs p5-text-gold">
                  已收錄 {psychEval.irt.answeredTotal} / 52 句
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {PALACE_STORY_ROOMS.map((room) => {
                  const prog = getPalaceRoomProgress(room, psychAnswers);
                  const isToday = room.id === mapInfo.dailyRoomId;
                  const isMonth = room.id === mapInfo.monthlyRoomId;
                  const star = mapInfo.majorStarByRoom[room.id];
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => {
                        setActiveRoomId(room.id);
                        setLastReaction(null);
                      }}
                      className={`text-left p-3.5 min-h-[108px] flex flex-col justify-between cursor-pointer ${
                        isToday ? "p5-cmd-hot" : isMonth ? "p5-card-gold" : "p5-card-soft"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-serif-editorial text-base p5-title-heavy">
                            {room.plainTitle}
                          </span>
                          {isToday && <span className="p5-badge-bone text-xs">今日</span>}
                          {!isToday && isMonth && <span className="p5-badge-gold text-xs">本月</span>}
                        </div>
                        <div className="text-xs opacity-80 mt-0.5">
                          {room.palaceLabel}
                          {star ? `・${star}` : ""}
                        </div>
                      </div>
                      <div className="text-xs pt-2">
                        {room.financePending
                          ? `節奏準備中 · ${prog.answeredCount}/${prog.totalCount}`
                          : prog.answeredCount === 0
                            ? "尚未潛入"
                            : `已記住 ${prog.answeredCount}/${prog.totalCount}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: 點星與記分本 */}
          {activeTab === "lamp" && (
            <div className="space-y-4">
              <div className="p5-card p-5 space-y-4">
                <span className="p5-ribbon text-xs">DAILY STAR LAMP · 15 秒微驗證</span>
                <h2 className="font-serif-editorial text-xl p5-title-heavy">
                  今天此刻的精力與狀態如何？
                </h2>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: "偏累", val: 30 },
                    { label: "平常", val: 55 },
                    { label: "穩健", val: 75 },
                    { label: "充沛", val: 95 },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setLampEnergy(opt.val)}
                      className={`py-3 text-sm cursor-pointer ${
                        lampEnergy === opt.val ? "p5-opt-hot" : "p5-opt"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleLightDailyLamp}
                  className="w-full p5-opt-hot py-3 text-[15px] cursor-pointer"
                >
                  {todayLampDone ? "更新今日星燈紀錄 ▶" : "點亮今日星燈・寫入對帳本 ▶"}
                </button>
              </div>

              <div className="p5-card-gold p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="p5-badge-gold text-xs">月度預測記分本（事前寫死）</span>
                  <span className="text-xs p5-text-muted">已累計 {emaEntries.length} 天實測</span>
                </div>
                <p className="text-xs p5-text-muted">{forecastBundle.resetNotice}</p>
                <div className="divide-y divide-white/15 text-sm">
                  {(Object.keys(CATEGORY_PLAIN) as ForecastCategoryId[]).map((cat) => {
                    const st = forecastBundle.hedge.byCategory[cat];
                    return (
                      <div key={cat} className="flex justify-between py-2.5">
                        <span>{CATEGORY_PLAIN[cat]}</span>
                        <span className="p5-text-gold">
                          {st.accuracyPct === null ? "尚未開始驗證" : `核對 ${st.verifiedCount} 次`}
                        </span>
                      </div>
                    );
                  })}
                  <div className="flex justify-between py-2.5">
                    <span>錢的節奏</span>
                    <span className="p5-text-muted">準備中（誠實留白）</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: 戰術沙盤 */}
          {activeTab === "tactics" && (
            <div className="space-y-4">
              <div className="p5-card p-4 sm:p-5 space-y-3">
                <span className="p5-ribbon text-xs">TACTICAL COMPASS · 戰術風向</span>
                <div className="font-serif-editorial text-xl p5-title-heavy">
                  蓄力 {compass?.pragmaticPct ?? 58}% ／ 突襲 {compass?.epistemicPct ?? 42}%
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {SCENARIO_TABS.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setScenario(sc.id)}
                      className={`px-3 py-1.5 text-xs cursor-pointer ${
                        scenario === sc.id ? "p5-badge-gold" : "p5-card-soft text-white"
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {tacticalCommands.map((cmd) => {
                  const active = selectedCmd === cmd.id;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => {
                        setSelectedCmd(cmd.id);
                        triggerToast(`戰術模擬：${cmd.label} · 順流勝率 ${cmd.winRate}%`);
                      }}
                      className={`w-full text-left p-4 flex items-center justify-between gap-3 cursor-pointer ${
                        active ? "p5-cmd-hot" : "p5-cmd"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="text-base p5-title-heavy">
                          {active ? "▶ " : ""}
                          {cmd.label}
                        </div>
                        <p className="text-xs opacity-90 leading-relaxed">{cmd.desc}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-2xl p5-title-heavy p5-text-gold">{cmd.winRate}%</div>
                        <div className="text-xs opacity-80">順流勝率</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: 五維心性、靈獸羈絆與 RPG 匯出 */}
          {activeTab === "bonds" && (
            <div className="space-y-4">
              <div className="p5-card p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="p5-ribbon text-xs">SOCIAL STATS · 五維心性</span>
                  <span className="text-xs p5-text-gold">{classProfile.classTitle}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                  <svg viewBox="-22 0 224 162" className="w-full max-w-[240px] mx-auto h-auto">
                    <polygon
                      points="90,16 154,62 130,138 50,138 26,62"
                      fill="none"
                      stroke="rgb(80 86 106)"
                      strokeWidth="1.5"
                    />
                    <polygon
                      points={pentagonPts}
                      fill="rgb(217 43 43 / 0.45)"
                      stroke="rgb(242 201 76)"
                      strokeWidth="2.2"
                    />
                    <text x="90" y="11" textAnchor="middle" fill="rgb(246 243 235)" fontSize="11">
                      洞察
                    </text>
                    <text x="162" y="65" textAnchor="start" fill="rgb(246 243 235)" fontSize="11">
                      破局
                    </text>
                    <text x="136" y="154" textAnchor="middle" fill="rgb(246 243 235)" fontSize="11">
                      共鳴
                    </text>
                    <text x="44" y="154" textAnchor="middle" fill="rgb(246 243 235)" fontSize="11">
                      膽識
                    </text>
                    <text x="18" y="65" textAnchor="end" fill="rgb(246 243 235)" fontSize="11">
                      定力
                    </text>
                  </svg>
                  <div className="space-y-2 text-sm">
                    {socialStats.map((st) => (
                      <div key={st.id} className="flex justify-between border-b border-white/10 pb-1.5">
                        <span className="p5-text-gold">
                          {st.label} Lv.{st.rank}
                        </span>
                        <span className="p5-text-muted">
                          {st.rankTitle}（{st.score}）
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 Spirit Confidants */}
              <div className="space-y-3">
                {confidants.map((c) => (
                  <div key={c.spiritId} className="p5-card p-3.5 flex items-center gap-3.5">
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden border border-white/70">
                      <Image
                        src={c.artworkSrc}
                        alt={c.name}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-base p5-title-heavy">
                          {c.name} · {c.arcanaLabel}
                        </span>
                        <span className="p5-badge-gold text-xs">RANK {c.rank}</span>
                      </div>
                      <p className="text-xs p5-text-muted">
                        {c.perkUnlocked ? `已解鎖技能：${c.perkName} — ${c.perkDescription}` : `Rank 2 解鎖：${c.perkName}`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* External Game Engine JSON Export */}
              <div className="p5-card-gold p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-sm p5-title-heavy p5-text-gold">
                    外部遊戲引擎介面（現有立繪池 {HERO_VARIANTS.length} 幅）
                  </div>
                  <p className="text-xs p5-text-muted mt-0.5">
                    一鍵複製目前主角命盤、五維心性、靈獸羈絆與 52 題校準 JSON。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyRpgJson}
                  className="p5-opt-hot px-4 py-2.5 text-xs inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedJson ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedJson ? "已複製 RPG JSON" : "複製 RPG JSON"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Fixed P5 5-Tab Bottom Dock */}
      <nav
        aria-label="玄樞物語五分頁導覽"
        className="p5-dock shrink-0 px-2 py-2"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        <div className="max-w-lg mx-auto grid grid-cols-5 gap-1.5 text-center">
          {(
            [
              { id: "river", label: "星河" },
              { id: "palaces", label: "十二殿" },
              { id: "lamp", label: "點星" },
              { id: "tactics", label: "沙盤" },
              { id: "bonds", label: "羈絆" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`py-2 text-xs cursor-pointer ${
                activeTab === t.id ? "p5-dock-btn-on" : "p5-dock-btn"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
