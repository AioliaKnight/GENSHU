"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { getActiveDecanForDate, getTarotArtworkPath, TAROT_78_DECK, type TarotSuit } from "../core";
import {
  ACADEMY_COMBO_BANK,
  ACADEMY_COURT_BANK,
  ACADEMY_INTRUDER_BANK,
  ACADEMY_POSITION_BANK,
  ACADEMY_SCENARIO_BANK,
  ACADEMY_SYMBOL_BANK,
  ACADEMY_TRIPLE_BANK,
  shuffleOptionsDeterministic,
  buildDynamicCardQuestion,
  buildSprintExam,
  COURT_ROLES_GUIDE,
  getAcademyMasteryTitle,
  MINOR_NUMEROLOGY_GUIDE,
  type AcademyDifficulty,
  type AcademyQuizMode,
  type SprintExamQuestion,
} from "../core/academyQuizDB";
import { useTarotApp } from "../app/TarotProvider";
import { FlashcardLabSection } from "./FlashcardLabSection";
import { AchievementsSection } from "./AchievementsSection";
import { LightningQuizPanel } from "./LightningQuizPanel";
import { TripleSpreadQuizPanel } from "./TripleSpreadQuizPanel";
import { ReversedNineVisualSection } from "./ReversedNineVisualSection";
import { GoldenDawnDecanLab } from "../components/GoldenDawnDecanLab";
import {
  AcademyStudyResourcesSection,
  RwsSymbolMotifsSection,
  TarotBirthCardLab,
} from "./AcademyResourcesLab";
import { enqueueCardMistakeInSRS } from "../core/flashcardSRS";
import {
  buildAchievementContext,
  evaluateAndPersistAchievements,
  loadAchievementState,
  rarityMeta,
  saveAchievementState,
  type AchievementDef,
  type AchievementProgressState,
} from "../core/achievements";
import type { TarotSpreadId } from "@/lib/types";
import {
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  GraduationCap,
  HelpCircle,
  Layers,
  Lightbulb,
  ListOrdered,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";

type QuizResultStatus = "correct" | "partial" | "wrong";
const QUIZ_RANDOM_PREF_KEY = "genshu_tarot_quiz_random_v1";

function pickQuizIndex(length: number, seed: number, randomOrder: boolean): number {
  if (length <= 1) return 0;
  if (!randomOrder) return (Math.abs(seed - 1)) % length;
  // Deterministic permutation step across the pool using coprime-like hashing
  const h = (Math.imul((seed + 17) >>> 0, 2654435761) >>> 0) % length;
  return h;
}

type AcademySection = "structure" | "spreads" | "practice" | "decans" | "flashcards" | "quiz" | "achievements";
type QuizPool = "all" | "major" | "minor";

const MISTAKE_STORAGE_KEY = "genshu_tarot_academy_mistakes_v1";

const SECTION_TABS: Array<{
  id: AcademySection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "structure", label: "牌組結構", icon: Layers },
  { id: "spreads", label: "牌陣資源", icon: Compass },
  { id: "practice", label: "正逆心法", icon: Sparkles },
  { id: "decans", label: "旬度尊貴", icon: Compass },
  { id: "flashcards", label: "記憶翻卡", icon: BrainCircuit },
  { id: "quiz", label: "互動測驗", icon: HelpCircle },
  { id: "achievements", label: "成就殿堂", icon: Trophy },
];

const QUIZ_MODE_TABS: Array<{
  id: AcademyQuizMode;
  label: string;
  desc: string;
}> = [
  { id: "visual", label: "盲牌認圖", desc: "從 1909 偉特構圖辨識牌名" },
  { id: "reversed", label: "逆位辨析", desc: "辨別逆位核心提醒與失衡徵兆" },
  { id: "combo", label: "雙牌組合", desc: `${ACADEMY_COMBO_BANK.length} 題兩張牌張力與逆轉解讀` },
  { id: "triple", label: "三牌敘事", desc: `${ACADEMY_TRIPLE_BANK.length} 題過去／現況／未來三牌整合` },
  { id: "scenario", label: "個案實戰", desc: `${ACADEMY_SCENARIO_BANK.length} 題高混淆案例（含逆位九式與時機盲點）` },
  { id: "symbol", label: "象徵星象", desc: `${ACADEMY_SYMBOL_BANK.length} 題偉特符號、36 旬度與卡巴拉` },
  { id: "position", label: "牌位尊貴", desc: `${ACADEMY_POSITION_BANK.length} 題牌位語境與元素尊貴互動校準` },
  { id: "intruder", label: "找碴避坑", desc: `${ACADEMY_INTRUDER_BANK.length} 題揪出偏差解讀、過度依賴元素與倫理誤區` },
  { id: "court", label: "宮廷人物", desc: `${ACADEMY_COURT_BANK.length} 題侍者／騎士／皇后／國王實務原型` },
  { id: "lightning", label: "閃電快考", desc: "60 秒限時盲測與逆位直覺衝刺" },
  { id: "sprint", label: "10 題段位考", desc: "橫跨 8 大維度 10 題隨機洗牌模擬檢定" },
];

const QUIZ_MODE_GROUPS: Array<{
  title: string;
  ids: AcademyQuizMode[];
}> = [
  { title: "基礎記憶", ids: ["visual", "reversed"] },
  { title: "牌陣實戰", ids: ["combo", "triple", "scenario", "position", "intruder"] },
  { title: "認證挑戰", ids: ["symbol", "court", "lightning", "sprint"] },
];

const DIFFICULTY_OPTIONS: Array<{
  id: AcademyDifficulty;
  label: string;
}> = [
  { id: "standard", label: "標準" },
  { id: "advanced", label: "進階" },
  { id: "master", label: "大師" },
];

const DECK_PILLARS: Array<{
  suit: TarotSuit;
  title: string;
  count: string;
  element: string;
  desc: string;
  sampleId: string;
}> = [
  {
    suit: "major",
    title: "大阿爾克那",
    count: "22 張",
    element: "靈魂原型",
    desc: "從 0 號《愚者》到 XXI《世界》的生命主軸與重大轉折。",
    sampleId: "major-0",
  },
  {
    suit: "wands",
    title: "權杖牌組",
    count: "14 張",
    element: "火元素",
    desc: "熱情、意志、行動企圖、創意企劃與事業開拓。",
    sampleId: "wands-1",
  },
  {
    suit: "cups",
    title: "聖杯牌組",
    count: "14 張",
    element: "水元素",
    desc: "情感流動、親密關係、直覺夢境與內在療癒。",
    sampleId: "cups-1",
  },
  {
    suit: "swords",
    title: "寶劍牌組",
    count: "14 張",
    element: "風元素",
    desc: "理性思辨、溝通界線、決策取捨與心智考驗。",
    sampleId: "swords-1",
  },
  {
    suit: "pentacles",
    title: "錢幣牌組",
    count: "14 張",
    element: "土元素",
    desc: "務實落地、金錢累積、專業技藝與身體健康。",
    sampleId: "pentacles-1",
  },
];

const FOOL_STAGES = [
  {
    range: "0 – VII",
    title: "外在世界與自我建立",
    desc: "從愚者的純真出發，歷經魔術師、女祭司、皇帝與戀人，到戰車建立掌控現實的意志。",
    sampleIds: ["major-0", "major-1", "major-7"],
  },
  {
    range: "VIII – XIV",
    title: "向內探索與轉折淬鍊",
    desc: "從力量與隱者向內收斂，經命運之輪、吊人、死神與節制，學習臣服、放下與內在重整。",
    sampleIds: ["major-8", "major-12", "major-13"],
  },
  {
    range: "XV – XXI",
    title: "破執覺醒與圓滿整合",
    desc: "直面惡魔與高塔的執念瓦解，在星星、月亮與太陽中重建澄明，最終抵達世界圓滿。",
    sampleIds: ["major-16", "major-17", "major-21"],
  },
];

const SPREAD_GUIDE_CARDS: Array<{
  spreadId: TarotSpreadId;
  title: string;
  countLabel: string;
  whenToUse: string;
  sampleQuestion: string;
}> = [
  {
    spreadId: "single",
    title: "單牌定心占",
    countLabel: "1 張牌",
    whenToUse: "每天開局校準、快速確認單一事件的核心心態與當下行動。",
    sampleQuestion: "面對眼前的這件事，我今天最適合採取什麼態度？",
  },
  {
    spreadId: "three_time",
    title: "三牌時間流",
    countLabel: "3 張牌",
    whenToUse: "梳理前因後果與 1–3 個月短期演化，最適合日常事件與職場專案。",
    sampleQuestion: "這個新機會或合作案接下來三個月的發展走向？",
  },
  {
    spreadId: "choice_two",
    title: "抉擇二選一",
    countLabel: "5 張牌",
    whenToUse: "在兩條路徑猶豫不決（留任或轉職、合作或婉拒）時並排比較代價與結果。",
    sampleQuestion: "選項 A（維持現狀穩健推進）與選項 B（主動轉型嘗試）各自會帶來什麼結果？",
  },
  {
    spreadId: "love_bond",
    title: "關係十字陣",
    countLabel: "6 張牌",
    whenToUse: "剖析曖昧、伴侶或重要合作對象的雙向心態、阻礙點與外在變數。",
    sampleQuestion: "這段重要關係目前的真實狀態、溝通盲點與相處建議？",
  },
];

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export function AcademyView() {
  const {
    settings,
    platform,
    quizStats,
    recordQuizAnswer,
    resetQuizStats,
    favoriteCardIds,
    dailyStreak,
    journal,
    toggleFavoriteCard,
    openAtlasCard,
    openAtlasSuit,
    launchQuickDivination,
  } = useTarotApp();

  const [section, setSection] = useState<AcademySection>("quiz");
  const sectionMountedRef = useRef(false);
  // Switching academy sections replaces content of very different heights
  // (practice alone is ~14k px). Without a reset the nested app scroller
  // keeps the old offset and the new section opens sunk below blank space.
  useEffect(() => {
    if (!sectionMountedRef.current) {
      sectionMountedRef.current = true;
      return;
    }
    const scroller = document.getElementById("tarot-app-scroll-container");
    if (scroller) {
      requestAnimationFrame(() => {
        scroller.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      });
    }
  }, [section]);
  const [quizMode, setQuizMode] = useState<AcademyQuizMode>("scenario");
  const [difficulty, setDifficulty] = useState<AcademyDifficulty>("advanced");
  const [quizPool, setQuizPool] = useState<QuizPool>("all");
  const [quizSeed, setQuizSeed] = useState(1);
  const [randomQuizOrder, setRandomQuizOrder] = useState(false);
  const [modePickerOpen, setModePickerOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [lastResultStatus, setLastResultStatus] = useState<QuizResultStatus | null>(null);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [reviewMistakesOnly, setReviewMistakesOnly] = useState(false);
  const [achState, setAchState] = useState<AchievementProgressState>(() =>
    loadAchievementState()
  );
  const [unlockToast, setUnlockToast] = useState<AchievementDef | null>(null);

  // Sprint 10-question exam state
  const [sprintSeed, setSprintSeed] = useState(1);
  const [sprintIdx, setSprintIdx] = useState(0);
  const [sprintChoice, setSprintChoice] = useState<number | null>(null);
  const [sprintResults, setSprintResults] = useState<
    Array<{ q: SprintExamQuestion; chosen: number; correct: boolean }>
  >([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MISTAKE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setMistakeIds(parsed.filter((x): x is string => typeof x === "string").slice(0, 78));
        }
      }
      const savedRand = localStorage.getItem(QUIZ_RANDOM_PREF_KEY);
      if (savedRand === "1") {
        setRandomQuizOrder(true);
        setQuizSeed(((Date.now() % 900) || 1) + 7);
      }
    } catch {
      // ignore
    }
  }, []);

  const persistMistakes = (next: string[]) => {
    setMistakeIds(next);
    try {
      localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const syncAchievements = (
    updater: (prev: AchievementProgressState) => AchievementProgressState,
    overrides?: { quizAnsweredDelta?: number; quizCorrectDelta?: number; bestStreak?: number }
  ) => {
    setAchState((prev) => {
      const updated = updater(prev);
      saveAchievementState(updated);
      const ctx = buildAchievementContext({
        state: updated,
        quizAnswered: quizStats.answered + (overrides?.quizAnsweredDelta ?? 0),
        quizCorrect: quizStats.correct + (overrides?.quizCorrectDelta ?? 0),
        quizBestStreak: Math.max(quizStats.bestStreak, overrides?.bestStreak ?? 0),
        dailyStreak,
        journalCount: journal.length,
        favoriteCount: favoriteCardIds.length,
      });
      const res = evaluateAndPersistAchievements(ctx);
      if (res.newlyUnlocked.length > 0) {
        const badge = res.newlyUnlocked[0];
        setUnlockToast(badge);
        if (settings.enableSound) platform.playTone("chime");
        if (settings.enableHaptics) platform.haptic("medium").catch(() => {});
        window.setTimeout(() => {
          setUnlockToast((cur) => (cur?.id === badge.id ? null : cur));
        }, 4200);
      }
      return res.state;
    });
  };

  useEffect(() => {
    syncAchievements((p) => p);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dailyStreak, journal.length, favoriteCardIds.length]);

  const trackCardMistake = (cardId: string, isCorrect: boolean) => {
    if (!isCorrect) {
      enqueueCardMistakeInSRS(cardId);
      if (!mistakeIds.includes(cardId)) {
        persistMistakes([cardId, ...mistakeIds].slice(0, 78));
      }
    } else if (mistakeIds.includes(cardId)) {
      persistMistakes(mistakeIds.filter((id) => id !== cardId));
      syncAchievements((p) => ({ ...p, mistakesCleared: p.mistakesCleared + 1 }));
    }
  };

  const poolCards = useMemo(() => {
    if (quizPool === "major") return TAROT_78_DECK.filter((c) => c.suit === "major");
    if (quizPool === "minor") return TAROT_78_DECK.filter((c) => c.suit !== "major");
    return TAROT_78_DECK;
  }, [quizPool]);

  const dynamicQuiz = useMemo(() => {
    if (quizMode !== "visual" && quizMode !== "reversed") return null;
    const forcedId =
      reviewMistakesOnly && mistakeIds.length > 0
        ? mistakeIds[(quizSeed - 1) % mistakeIds.length]
        : undefined;
    const basePool = forcedId ? TAROT_78_DECK : poolCards;
    return buildDynamicCardQuestion(quizMode, basePool, quizSeed, difficulty, forcedId);
  }, [quizMode, poolCards, quizSeed, difficulty, reviewMistakesOnly, mistakeIds]);

  const filteredScenarios = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_SCENARIO_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_SCENARIO_BANK;
  }, [difficulty]);

  const filteredCombos = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_COMBO_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_COMBO_BANK;
  }, [difficulty]);

  const filteredSymbols = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_SYMBOL_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_SYMBOL_BANK;
  }, [difficulty]);

  const scenarioQuiz = useMemo(() => {
    if (quizMode !== "scenario") return null;
    const raw = filteredScenarios[pickQuizIndex(filteredScenarios.length, quizSeed, randomQuizOrder)];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 13 + 3);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredScenarios, randomQuizOrder]);

  const comboQuiz = useMemo(() => {
    if (quizMode !== "combo") return null;
    const raw = filteredCombos[pickQuizIndex(filteredCombos.length, quizSeed, randomQuizOrder)];
    const sh = shuffleOptionsDeterministic(
      raw.options,
      raw.correctIndex,
      quizSeed * 17 + 5,
      raw.partialIndex
    );
    return {
      ...raw,
      options: sh.options,
      correctIndex: sh.correctIndex,
      partialIndex: sh.partialIndex,
    };
  }, [quizMode, quizSeed, filteredCombos, randomQuizOrder]);

  const symbolQuiz = useMemo(() => {
    if (quizMode !== "symbol") return null;
    const raw = filteredSymbols[pickQuizIndex(filteredSymbols.length, quizSeed, randomQuizOrder)];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 19 + 7);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredSymbols, randomQuizOrder]);

  const filteredPositions = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_POSITION_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_POSITION_BANK;
  }, [difficulty]);

  const filteredCourts = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_COURT_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_COURT_BANK;
  }, [difficulty]);

  const positionQuiz = useMemo(() => {
    if (quizMode !== "position") return null;
    const raw = filteredPositions[pickQuizIndex(filteredPositions.length, quizSeed, randomQuizOrder)];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 23 + 11);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredPositions, randomQuizOrder]);

  const courtQuiz = useMemo(() => {
    if (quizMode !== "court") return null;
    const raw = filteredCourts[pickQuizIndex(filteredCourts.length, quizSeed, randomQuizOrder)];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 29 + 13);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredCourts, randomQuizOrder]);

  const filteredIntruders = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_INTRUDER_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_INTRUDER_BANK;
  }, [difficulty]);

  const intruderQuiz = useMemo(() => {
    if (quizMode !== "intruder") return null;
    const raw = filteredIntruders[pickQuizIndex(filteredIntruders.length, quizSeed, randomQuizOrder)];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 31 + 17);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredIntruders, randomQuizOrder]);

  const filteredTriples = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_TRIPLE_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_TRIPLE_BANK;
  }, [difficulty]);

  const tripleQuiz = useMemo(() => {
    if (quizMode !== "triple") return null;
    return filteredTriples[pickQuizIndex(filteredTriples.length, quizSeed, randomQuizOrder)];
  }, [quizMode, quizSeed, filteredTriples, randomQuizOrder]);

  const sprintQuestions = useMemo(() => buildSprintExam(sprintSeed), [sprintSeed]);
  const currentSprintQ = sprintQuestions[sprintIdx];
  const sprintFinished = sprintResults.length >= sprintQuestions.length;

  const accuracyPct =
    quizStats.answered > 0
      ? Math.round((quizStats.correct / quizStats.answered) * 100)
      : 0;
  const mastery = getAcademyMasteryTitle(quizStats.correct);

  const handleChooseAnswer = (
    key: string,
    isCorrect: boolean,
    cardIdForMistake: string,
    partialCredit = false
  ) => {
    if (selectedChoice) return;
    setSelectedChoice(key);
    const status: QuizResultStatus = isCorrect ? "correct" : partialCredit ? "partial" : "wrong";
    setLastResultStatus(status);
    const countsAsRight = isCorrect || partialCredit;
    recordQuizAnswer(countsAsRight);
    if (!partialCredit) {
      trackCardMistake(cardIdForMistake, isCorrect);
    }
    syncAchievements(
      (p) => ({
        ...p,
        dailyQuizCount: p.dailyQuizCount + 1,
        modesTried: p.modesTried.includes(quizMode) ? p.modesTried : [...p.modesTried, quizMode],
      }),
      {
        quizAnsweredDelta: 1,
        quizCorrectDelta: countsAsRight ? 1 : 0,
        bestStreak: countsAsRight ? quizStats.streak + 1 : quizStats.bestStreak,
      }
    );
    if (settings.enableHaptics) {
      platform.haptic(countsAsRight ? "light" : "medium").catch(() => {});
    }
    if (settings.enableSound && isCorrect) {
      platform.playTone("chime");
    } else if (settings.enableSound && partialCredit) {
      platform.playTone("flip");
    }
  };

  const handleNextQuestion = () => {
    setSelectedChoice(null);
    setLastResultStatus(null);
    setShowHint(false);
    setQuizSeed((s) => s + 1);
  };

  const toggleRandomQuizOrder = () => {
    const next = !randomQuizOrder;
    setRandomQuizOrder(next);
    setSelectedChoice(null);
    setLastResultStatus(null);
    setShowHint(false);
    setQuizSeed((s) => (next ? s + ((Date.now() % 97) + 1) : 1));
    try {
      localStorage.setItem(QUIZ_RANDOM_PREF_KEY, next ? "1" : "0");
    } catch {
      // ignore
    }
  };

  // Active curated mode progress counter (for unified progress bar)
  const activeBankProgress = useMemo(() => {
    const map: Partial<Record<AcademyQuizMode, number>> = {
      scenario: filteredScenarios.length,
      combo: filteredCombos.length,
      symbol: filteredSymbols.length,
      position: filteredPositions.length,
      court: filteredCourts.length,
      triple: filteredTriples.length,
      intruder: filteredIntruders.length,
    };
    const total = map[quizMode];
    if (!total) return null;
    const current = pickQuizIndex(total, quizSeed, randomQuizOrder) + 1;
    return { current, total };
  }, [
    quizMode,
    quizSeed,
    randomQuizOrder,
    filteredScenarios.length,
    filteredCombos.length,
    filteredSymbols.length,
    filteredPositions.length,
    filteredCourts.length,
    filteredTriples.length,
    filteredIntruders.length,
  ]);

  // Desktop keyboard shortcuts: 1-4 / A-D to answer, Enter / ArrowRight for next, H for hint
  useEffect(() => {
    if (section !== "quiz" || quizMode === "lightning") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const k = e.key.toLowerCase();
      if (k === "h" && quizMode !== "sprint" && !selectedChoice) {
        e.preventDefault();
        setShowHint((v) => !v);
        return;
      }

      const idxMap: Record<string, number> = {
        "1": 0,
        "2": 1,
        "3": 2,
        "4": 3,
        a: 0,
        b: 1,
        c: 2,
        d: 3,
      };

      if (quizMode === "sprint") {
        if (!sprintFinished && currentSprintQ) {
          if (sprintChoice === null && k in idxMap) {
            const idx = idxMap[k];
            if (idx < currentSprintQ.options.length) {
              e.preventDefault();
              handleSprintAnswer(idx);
            }
          } else if (sprintChoice !== null && (k === "enter" || k === "arrowright")) {
            e.preventDefault();
            handleSprintNext();
          }
        }
        return;
      }

      if (selectedChoice && (k === "enter" || k === "arrowright")) {
        e.preventDefault();
        handleNextQuestion();
        return;
      }

      if (!selectedChoice && k in idxMap) {
        const idx = idxMap[k];
        if (dynamicQuiz && dynamicQuiz.options[idx]) {
          e.preventDefault();
          const opt = dynamicQuiz.options[idx];
          handleChooseAnswer(opt.id, opt.id === dynamicQuiz.target.id, dynamicQuiz.target.id);
        } else if (comboQuiz && comboQuiz.options[idx]) {
          e.preventDefault();
          const isRight = idx === comboQuiz.correctIndex;
          const isPartial = comboQuiz.partialIndex !== undefined && idx === comboQuiz.partialIndex;
          handleChooseAnswer(String(idx), isRight, comboQuiz.cardAId, isPartial);
        } else if (scenarioQuiz && scenarioQuiz.options[idx]) {
          e.preventDefault();
          handleChooseAnswer(String(idx), idx === scenarioQuiz.correctIndex, scenarioQuiz.cardId);
        } else if (symbolQuiz && symbolQuiz.options[idx]) {
          e.preventDefault();
          handleChooseAnswer(String(idx), idx === symbolQuiz.correctIndex, symbolQuiz.cardId);
        } else if (positionQuiz && positionQuiz.options[idx]) {
          e.preventDefault();
          handleChooseAnswer(String(idx), idx === positionQuiz.correctIndex, positionQuiz.cardId);
        } else if (courtQuiz && courtQuiz.options[idx]) {
          e.preventDefault();
          handleChooseAnswer(String(idx), idx === courtQuiz.correctIndex, courtQuiz.cardId);
        } else if (intruderQuiz && intruderQuiz.options[idx]) {
          e.preventDefault();
          handleChooseAnswer(String(idx), idx === intruderQuiz.correctIndex, intruderQuiz.cardId);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleSprintAnswer = (idx: number) => {
    if (sprintChoice !== null || !currentSprintQ) return;
    const isCorrect = idx === currentSprintQ.correctIndex;
    setSprintChoice(idx);
    recordQuizAnswer(isCorrect);
    trackCardMistake(currentSprintQ.cardId, isCorrect);
    syncAchievements(
      (p) => ({ ...p, dailyQuizCount: p.dailyQuizCount + 1 }),
      {
        quizAnsweredDelta: 1,
        quizCorrectDelta: isCorrect ? 1 : 0,
        bestStreak: isCorrect ? quizStats.streak + 1 : quizStats.bestStreak,
      }
    );
    if (settings.enableHaptics) {
      platform.haptic(isCorrect ? "light" : "medium").catch(() => {});
    }
    if (settings.enableSound && isCorrect) {
      platform.playTone("chime");
    }
  };

  const handleSprintNext = () => {
    if (sprintChoice === null || !currentSprintQ) return;
    const isCorrect = sprintChoice === currentSprintQ.correctIndex;
    const nextResults = [
      ...sprintResults,
      { q: currentSprintQ, chosen: sprintChoice, correct: isCorrect },
    ];
    setSprintResults(nextResults);
    setSprintChoice(null);
    if (sprintIdx + 1 < sprintQuestions.length) {
      setSprintIdx((i) => i + 1);
    } else {
      const finalScore = nextResults.filter((r) => r.correct).length;
      syncAchievements((p) => ({
        ...p,
        sprintsCompleted: p.sprintsCompleted + 1,
        bestSprintScore: Math.max(p.bestSprintScore, finalScore),
      }));
    }
  };

  const handleRestartSprint = () => {
    setSprintSeed((s) => s + 1);
    setSprintIdx(0);
    setSprintChoice(null);
    setSprintResults([]);
  };

  const getCardById = (id: string) =>
    TAROT_78_DECK.find((c) => c.id === id) || TAROT_78_DECK[0];

  const activeModeMeta =
    QUIZ_MODE_TABS.find((m) => m.id === quizMode) || QUIZ_MODE_TABS[0];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header + Mastery Rank Badge */}
      <div className="surface-card rounded-[3px] p-3.5 sm:p-5 space-y-3 sm:space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[length:var(--type-meta)] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              TAROT ACADEMY
            </p>
            <h2 className="text-[18px] sm:text-[19px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 leading-snug">
              塔羅學院・系統知識與高階實戰測驗
            </h2>
            <p className="hidden sm:block text-[13.5px] text-[var(--text-secondary)] mt-1 leading-[1.7]">
              結合 1909 偉特圖像化「逆位解讀九式」、四層解牌權重與元素交互、提問改寫教練、Leitner 5 箱隨機翻卡與 112 題 11 模式零套話實戰測驗（含找碴避坑）。
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3 py-2 shrink-0">
            <GraduationCap className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
            <div className="text-left">
              <div className="text-[12.5px] font-semibold text-[var(--text-main)] leading-tight">
                {mastery.title}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tabular-nums">
                累計答對 {quizStats.correct} / {mastery.nextGoal} 題
              </div>
            </div>
          </div>
        </div>

        {/* Active Solar Decan Quick-Jump Strip */}
        {(() => {
          const todayDecan = getActiveDecanForDate(new Date());
          const decanCard = TAROT_78_DECK.find((c) => c.id === todayDecan.cardId);
          return (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[var(--gold-on-dark)]/35 bg-[var(--bg-reading-well)] px-3.5 py-2.5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12.5px]">
                <span className="font-semibold text-[var(--accent-gold)]">今日太陽旬度</span>
                <span className="text-[var(--text-main)] font-medium">
                  {todayDecan.sign} {todayDecan.degreeRange}（{todayDecan.dateRange}）
                </span>
                <span className="text-[var(--text-muted)]">·</span>
                <span className="text-[var(--text-secondary)]">
                  {decanCard?.name ?? todayDecan.cardId}《{todayDecan.bookTTitle}》｜{todayDecan.ruler}主星
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openAtlasCard(todayDecan.cardId)}
                  className="px-2.5 h-7 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[length:var(--type-meta)] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                >
                  看牌典
                </button>
                <button
                  type="button"
                  onClick={() => setSection("decans")}
                  className="px-2.5 h-7 rounded-[4px] bg-[#284664] hover:bg-[#315477] text-[#f7f2e8] text-[length:var(--type-meta)] font-medium transition-colors touch-manipulation"
                >
                  進入旬度輪
                </button>
              </div>
            </div>
          );
        })()}

        {/* 7 Mobile-Friendly Section Tabs */}
        <div className="grid grid-cols-4 lg:grid-cols-7 gap-1 rounded-[3px] bg-[var(--bg-card-elevated)] p-1 border border-[var(--border-subtle)]">
          {SECTION_TABS.map((t) => {
            const Icon = t.icon;
            const active = section === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSection(t.id)}
                className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1.5 rounded-[4px] text-[12px] sm:text-[13px] font-medium transition-colors touch-manipulation ${
                  active
                    ? "bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] border border-transparent"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 1: 78-Card Deck Structure, Numerology & Court Roles */}
      {section === "structure" && (
        <div className="space-y-4">
          <section className="space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] px-0.5">
              五大牌組架構
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DECK_PILLARS.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => openAtlasSuit(p.suit)}
                  className="group text-left surface-card rounded-[3px] p-4 flex gap-3.5 items-start hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                >
                  <img width={900} height={1539}
                    src={getTarotArtworkPath(p.sampleId)}
                    alt={p.title}
                    className="w-18 aspect-[100/171] rounded-[4px] object-cover bg-[#0e0d0b] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[15px] font-semibold text-[var(--text-main)]">
                        {p.title}
                      </div>
                      <span className="tag-slip text-[length:var(--type-meta)] shrink-0">{p.count}</span>
                    </div>
                    <div className="text-[12px] text-[var(--accent-starlight)] mt-0.5">
                      {p.element}
                    </div>
                    <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)] mt-1.5">
                      {p.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              大阿爾克那・愚人之旅三階段
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {FOOL_STAGES.map((stage) => (
                <div
                  key={stage.range}
                  className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="text-[length:var(--type-meta)] font-mono text-[var(--accent-starlight)] tracking-wider">
                      {stage.range}
                    </div>
                    <div className="text-[14.5px] font-semibold text-[var(--text-main)]">
                      {stage.title}
                    </div>
                    <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                      {stage.desc}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                    {stage.sampleIds.map((cid) => {
                      const card = getCardById(cid);
                      return (
                        <button
                          key={cid}
                          type="button"
                          onClick={() => openAtlasCard(cid)}
                          className="group flex flex-col items-center gap-1 touch-manipulation"
                        >
                          <div className="w-full max-w-[60px] aspect-[100/171] rounded-md overflow-hidden bg-[#0e0d0b]">
                            <img width={900} height={1539}
                              src={getTarotArtworkPath(cid)}
                              alt={card.name}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                            />
                          </div>
                          <span className="text-[11.5px] text-[var(--text-muted)] group-hover:text-[var(--accent-starlight)] truncate max-w-full">
                            {card.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Birth Card (Personality, Soul & Year Card) */}
          <TarotBirthCardLab />

          {/* 1909 Rider-Waite Visual Symbol Motifs */}
          <RwsSymbolMotifsSection />

          <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              小阿爾克那・數字能量速查（Ace – X）
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MINOR_NUMEROLOGY_GUIDE.map((item) => (
                <div
                  key={item.num}
                  className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 flex items-start gap-3"
                >
                  <span className="w-10 h-10 rounded-[4px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 flex items-center justify-center font-mono text-[12.5px] font-semibold shrink-0">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[var(--text-main)]">
                      {item.title}
                    </div>
                    <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)] mt-0.5">
                      {item.essence}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              宮廷牌四階角色速查
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {COURT_ROLES_GUIDE.map((c) => (
                <div
                  key={c.rank}
                  className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-semibold text-[var(--text-main)]">
                      {c.rank}
                    </span>
                    <span className="pill-gold text-[length:var(--type-meta)]">{c.role}</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)]">
                    {c.energy}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Section 2: Spread Selection & Question Framing */}
      {section === "spreads" && (
        <div className="space-y-4">
          <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              好問題的三個黃金原則
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5">
                <div className="text-[14px] font-semibold text-[var(--text-main)]">
                  1. 以「我」為主詞
                </div>
                <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                  與其問「他會不會找我」，改問「我目前如何調整互動，能讓關係更健康推進？」
                </p>
              </div>
              <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5">
                <div className="text-[14px] font-semibold text-[var(--text-main)]">
                  2. 加上時間範圍
                </div>
                <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                  塔羅擅長捕捉 1–6 個月內的能量趨勢，加入「未來三個月」能讓解牌更具體可落地。
                </p>
              </div>
              <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5">
                <div className="text-[14px] font-semibold text-[var(--text-main)]">
                  3. 開放式提問
                </div>
                <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                  用「核心阻力與建議是什麼」取代「會不會成功」，才能從牌面收穫真正可執行的行動線索。
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] px-0.5">
              四大核心牌陣選用指南（可直接套用占卜）
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SPREAD_GUIDE_CARDS.map((sp) => (
                <div
                  key={sp.spreadId}
                  className="surface-card rounded-[3px] p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)]">
                        {sp.title}
                      </h4>
                      <span className="pill-gold text-[length:var(--type-meta)]">{sp.countLabel}</span>
                    </div>
                    <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                      {sp.whenToUse}
                    </p>
                    <p className="text-[12.5px] text-[var(--text-muted)] border-l-2 border-[var(--accent-starlight)] pl-2.5 leading-[1.65]">
                      示範提問：{sp.sampleQuestion}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => launchQuickDivination(sp.spreadId, sp.sampleQuestion)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13px] font-medium hover:bg-[#315477] transition-colors touch-manipulation"
                  >
                    立即使用此牌陣占卜
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 5-Step Protocol, 4-Stage Learning Roadmap & Classical/Open-Source Resources */}
          <AcademyStudyResourcesSection
            onJumpSection={(target) => setSection(target)}
          />
        </div>
      )}

      {/* Section 3: Visual 9 Reversed Methods & Interactive Elemental Dignity Lab */}
      {section === "practice" && <ReversedNineVisualSection />}

      {/* Section 3.5: Golden Dawn 36 Decans Wheel & 78-Card Elemental Dignities Engine */}
      {section === "decans" && <GoldenDawnDecanLab />}

      {/* Section 4: 3D Spaced-Repetition Flashcard Lab (Leitner 5-Box SRS) */}
      {section === "flashcards" && (
        <FlashcardLabSection
          onReviewed={() =>
            syncAchievements((p) => ({
              ...p,
              totalSrsReviews: p.totalSrsReviews + 1,
              dailySrsCount: p.dailySrsCount + 1,
            }))
          }
        />
      )}

      {/* Section 6: Achievement Hall, XP Level, Daily Quests & 78-Card Heatmap */}
      {section === "achievements" && (
        <AchievementsSection
          state={achState}
          onTogglePin={(badgeId) =>
            syncAchievements((p) => {
              const exists = p.pinnedIds.includes(badgeId);
              const nextPinned = exists
                ? p.pinnedIds.filter((id) => id !== badgeId)
                : [...p.pinnedIds, badgeId].slice(-3);
              return { ...p, pinnedIds: nextPinned };
            })
          }
        />
      )}

      {/* Section 5: 8-Mode, 3-Tier High-Difficulty Quiz & 7-Dimension Sprint Exam */}
      {section === "quiz" && (
        <section className="space-y-4">
          {/* Stats & Mastery Strip */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            <div className="surface-card rounded-[3px] p-3 text-center">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">已練習</div>
              <div className="text-[17px] font-semibold text-[var(--text-main)] tabular-nums mt-0.5">
                {quizStats.answered}
              </div>
            </div>
            <div className="surface-card rounded-[3px] p-3 text-center">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">正確率</div>
              <div className="text-[17px] font-semibold text-[var(--accent-jade)] tabular-nums mt-0.5">
                {accuracyPct}%
              </div>
            </div>
            <div className="surface-card rounded-[3px] p-3 text-center">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">目前連對</div>
              <div className="text-[17px] font-semibold text-[var(--accent-starlight)] tabular-nums mt-0.5">
                {quizStats.streak}
              </div>
            </div>
            <div className="surface-card rounded-[3px] p-3 text-center">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">最佳紀錄</div>
              <div className="text-[17px] font-semibold text-[var(--accent-gold)] tabular-nums mt-0.5">
                {quizStats.bestStreak}
              </div>
            </div>
          </div>

          <div className="surface-card rounded-[3px] p-3.5 sm:p-6 space-y-4">
            {/* Active Mode Summary Header + Mobile Collapsible 11-Mode Hub */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2.5 rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3.5 py-2.5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] font-serif-editorial font-semibold text-[var(--text-main)]">
                      {activeModeMeta.label}
                    </span>
                    {activeBankProgress && (
                      <span className="text-[length:var(--type-meta)] font-mono text-[var(--accent-starlight)] bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2 py-0.5 rounded-full tabular-nums">
                        {randomQuizOrder ? "隨機" : "順序"} · 第 {activeBankProgress.current} / {activeBankProgress.total} 題
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[var(--text-muted)] mt-0.5 truncate">
                    {activeModeMeta.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setModePickerOpen((v) => !v)}
                  className="sm:hidden inline-flex items-center gap-1 px-2.5 min-h-[40px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[12px] font-medium text-[var(--text-main)] shrink-0 touch-manipulation"
                >
                  切換模式
                  {modePickerOpen ? (
                    <ChevronUp className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                  )}
                </button>
              </div>

              {/* 11-Mode Grouped Navigation Hub (Always open on sm+, collapsible on mobile for instant above-the-fold play) */}
              <div className={`${modePickerOpen ? "block" : "hidden"} sm:block space-y-2`}>
                {QUIZ_MODE_GROUPS.map((group) => (
                  <div key={group.title} className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[length:var(--type-meta)] font-medium text-[var(--text-muted)] w-14 shrink-0">
                      {group.title}
                    </span>
                    {group.ids.map((id) => {
                      const m = QUIZ_MODE_TABS.find((t) => t.id === id);
                      if (!m) return null;
                      const active = quizMode === m.id;
                      const tried = achState.modesTried.includes(m.id);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setQuizMode(m.id);
                            setSelectedChoice(null);
                            setLastResultStatus(null);
                            setShowHint(false);
                            setModePickerOpen(false);
                            setQuizSeed((s) => s + 1);
                            if (m.id !== "visual" && m.id !== "reversed") {
                              setReviewMistakesOnly(false);
                            }
                          }}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] text-[12.5px] font-medium border transition-colors touch-manipulation active:scale-[0.98] ${
                            active
                              ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                              : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          <span>{m.label}</span>
                          {tried && !active && (
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#3c6e67]"
                              title="已練習過此模式"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Unified Thin Progress Bar for Curated Modes */}
              {activeBankProgress && (
                <div className="h-1 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
                  <div
                    className="h-full bg-[#284664] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, Math.round((activeBankProgress.current / activeBankProgress.total) * 100))}%`,
                    }}
                  />
                </div>
              )}
            </div>

            {/* Difficulty + Randomize + Pool Scope + Mistake Notebook Controls */}
            {quizMode !== "sprint" && quizMode !== "lightning" && (
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {/* Difficulty Selector */}
                  <div className="inline-flex items-center rounded-[4px] bg-[var(--bg-reading-well)] p-0.5 border border-[var(--border-subtle)]">
                    {DIFFICULTY_OPTIONS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setDifficulty(d.id);
                          setSelectedChoice(null);
                          setLastResultStatus(null);
                          setShowHint(false);
                          setQuizSeed((s) => s + 1);
                        }}
                        className={`px-2.5 py-1 rounded-md text-[12px] font-medium transition-colors touch-manipulation ${
                          difficulty === d.id
                            ? "bg-[#284664] text-[#f7f2e8]"
                            : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>

                  {/* Random / Sequential Toggle for Curated Banks */}
                  {activeBankProgress && (
                    <button
                      type="button"
                      onClick={toggleRandomQuizOrder}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation ${
                        randomQuizOrder
                          ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                          : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {randomQuizOrder ? (
                        <Shuffle className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
                      ) : (
                        <ListOrdered className="w-3.5 h-3.5" />
                      )}
                      {randomQuizOrder ? "隨機出題" : "順序出題"}
                    </button>
                  )}

                  {/* Pool Filter for visual / reversed */}
                  {(quizMode === "visual" || quizMode === "reversed") && (
                    <div className="flex flex-wrap items-center gap-1">
                      {(
                        [
                          { id: "all", label: "全套 78" },
                          { id: "major", label: "大牌 22" },
                          { id: "minor", label: "小牌 56" },
                        ] as const
                      ).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setQuizPool(p.id);
                            setReviewMistakesOnly(false);
                            setSelectedChoice(null);
                            setLastResultStatus(null);
                            setShowHint(false);
                            setQuizSeed((s) => s + 1);
                          }}
                          className={`px-2.5 py-1 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation ${
                            !reviewMistakesOnly && quizPool === p.id
                              ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                              : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                          }`}
                        >
                          {p.label}
                        </button>
                      ))}

                      {mistakeIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewMistakesOnly((v) => !v);
                            setSelectedChoice(null);
                            setLastResultStatus(null);
                            setShowHint(false);
                            setQuizSeed((s) => s + 1);
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation ${
                            reviewMistakesOnly
                              ? "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]"
                              : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                          }`}
                        >
                          <Flame className="w-3 h-3" />
                          錯題複習 ({mistakeIds.length})
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 ml-auto">
                  <span className="hidden lg:inline text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    快捷鍵 1–4 作答 · Enter 下一題
                  </span>
                  {quizStats.answered > 0 && (
                    <button
                      type="button"
                      onClick={resetQuizStats}
                      className="inline-flex items-center gap-1 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      重置
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent-starlight)] hover:underline"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    換一題
                  </button>
                </div>
              </div>
            )}

            {/* Mode 1 & 2: Visual Blind ID & Reversed Nuance */}
            {dynamicQuiz && (
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                {quizMode === "visual" && (
                  <button
                    type="button"
                    disabled={!selectedChoice}
                    onClick={() => selectedChoice && openAtlasCard(dynamicQuiz.target.id)}
                    className={`w-44 aspect-[100/171] rounded-[3px] overflow-hidden bg-[#0e0d0b] shrink-0 ${
                      selectedChoice ? "cursor-pointer group" : "cursor-default"
                    }`}
                    title={selectedChoice ? `檢視 ${dynamicQuiz.target.name} 牌典` : undefined}
                  >
                    <img width={900} height={1539}
                      src={getTarotArtworkPath(dynamicQuiz.target.id)}
                      alt="認牌題目"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                )}
                <div className="flex-1 w-full space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="pill-gold text-[length:var(--type-meta)]">
                        {difficulty === "master"
                          ? "大師盲測・同花色高混淆"
                          : difficulty === "advanced"
                          ? "進階・同牌組辨析"
                          : "標準入門"}
                      </span>
                      {reviewMistakesOnly && (
                        <span className="pill-cinnabar text-[length:var(--type-meta)]">錯題強化中</span>
                      )}
                    </div>
                    {!selectedChoice && (
                      <button
                        type="button"
                        onClick={() => setShowHint((v) => !v)}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-gold)] hover:underline touch-manipulation"
                      >
                        <Lightbulb className="w-3.5 h-3.5" />
                        {showHint ? "收合提示" : "思維提示"}
                      </button>
                    )}
                  </div>

                  {showHint && !selectedChoice && (
                    <div className="rounded-[3px] bg-[var(--gold-on-dark)]/10 border border-[var(--gold-on-dark)]/40 px-3 py-2 text-[12.5px] text-[var(--text-secondary)] leading-[1.65]">
                      提示線索：屬於「{dynamicQuiz.target.suitLabel} · {dynamicQuiz.target.element}元素」，
                      對應星象為「{dynamicQuiz.target.astro}」。
                    </div>
                  )}

                  <p className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                    {dynamicQuiz.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {dynamicQuiz.options.map((opt, idx) => {
                      const chosen = selectedChoice === opt.id;
                      const isRight = opt.id === dynamicQuiz.target.id;
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]/60";
                      let badgeCls =
                        "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-main)]";
                      if (selectedChoice) {
                        if (isRight) {
                          cls =
                            "border-[#3c6e67] bg-[#3c6e67]/12 text-[var(--text-main)]";
                          badgeCls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
                        } else if (chosen) {
                          cls =
                            "border-[#b04038] bg-[#b04038]/12 text-[var(--text-main)]";
                          badgeCls = "bg-[#b04038] border-[#b04038] text-[#f7f2e8]";
                        } else {
                          cls =
                            "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-muted)] opacity-50";
                        }
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleChooseAnswer(opt.id, isRight, dynamicQuiz.target.id)}
                          className={`text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border text-[14px] transition-all active:scale-[0.99] touch-manipulation flex items-center justify-between gap-2.5 ${cls}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-full border text-[length:var(--type-meta)] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                            >
                              {OPTION_LETTERS[idx]}
                            </span>
                            <div className="min-w-0">
                              <span className="font-semibold">{opt.name}</span>
                              {difficulty === "standard" && quizMode === "visual" && (
                                <span className="ml-2 text-[12px] text-[var(--text-muted)]">
                                  {opt.element} · {opt.uprightKeywords.slice(0, 2).join("、")}
                                </span>
                              )}
                              {difficulty !== "master" && quizMode === "reversed" && (
                                <span className="ml-2 text-[12px] text-[var(--text-muted)]">
                                  {opt.suitLabel} · {opt.roman}
                                </span>
                              )}
                            </div>
                          </div>
                          {selectedChoice && isRight && (
                            <CheckCircle2 className="w-4 h-4 text-[#3c6e67] shrink-0" />
                          )}
                          {selectedChoice && chosen && !isRight && (
                            <XCircle className="w-4 h-4 text-[#b04038] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedChoice && (
                    <QuizFeedbackBox
                      cardId={dynamicQuiz.target.id}
                      status={lastResultStatus ?? "correct"}
                      streak={quizStats.streak}
                      title={`${dynamicQuiz.target.name}（${dynamicQuiz.target.nameEn}）`}
                      explanation={dynamicQuiz.hint}
                      isFavorite={favoriteCardIds.includes(dynamicQuiz.target.id)}
                      onToggleFavorite={() => toggleFavoriteCard(dynamicQuiz.target.id)}
                      onNext={handleNextQuestion}
                      onOpenAtlas={() => openAtlasCard(dynamicQuiz.target.id)}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Mode 3: Dual-Card Combination Quiz (with 3-tier fair partial credit) */}
            {comboQuiz && (() => {
              const cardA = getCardById(comboQuiz.cardAId);
              const cardB = getCardById(comboQuiz.cardBId);
              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => openAtlasCard(cardA.id)}
                        title={`查閱 ${cardA.name} 牌典`}
                        className="group w-28 sm:w-32 text-center space-y-1.5 touch-manipulation"
                      >
                        <div className="w-full aspect-[100/171] rounded-[3px] overflow-hidden bg-[#0e0d0b]">
                          <img width={900} height={1539}
                            src={getTarotArtworkPath(cardA.id)}
                            alt={cardA.name}
                            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                              comboQuiz.cardAReversed ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                        <div className="text-[12px] font-semibold text-[var(--text-main)]">
                          {cardA.name}
                          {comboQuiz.cardAReversed ? "（逆）" : ""}
                        </div>
                      </button>
                      <div className="self-center text-[15px] font-serif-editorial text-[var(--accent-gold)] font-bold">
                        ×
                      </div>
                      <button
                        type="button"
                        onClick={() => openAtlasCard(cardB.id)}
                        title={`查閱 ${cardB.name} 牌典`}
                        className="group w-28 sm:w-32 text-center space-y-1.5 touch-manipulation"
                      >
                        <div className="w-full aspect-[100/171] rounded-[3px] overflow-hidden bg-[#0e0d0b]">
                          <img width={900} height={1539}
                            src={getTarotArtworkPath(cardB.id)}
                            alt={cardB.name}
                            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                              comboQuiz.cardBReversed ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                        <div className="text-[12px] font-semibold text-[var(--text-main)]">
                          {cardB.name}
                          {comboQuiz.cardBReversed ? "（逆）" : ""}
                        </div>
                      </button>
                    </div>

                    <div className="flex-1 min-w-[240px] space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="pill-gold text-[length:var(--type-meta)]">
                          {comboQuiz.difficulty === "master" ? "大師雙牌推演" : "進階雙牌交互"}
                        </span>
                        {!selectedChoice && (
                          <button
                            type="button"
                            onClick={() => setShowHint((v) => !v)}
                            className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-gold)] hover:underline touch-manipulation"
                          >
                            <Lightbulb className="w-3.5 h-3.5" />
                            {showHint ? "收合提示" : "思維提示"}
                          </button>
                        )}
                      </div>
                      {showHint && !selectedChoice && (
                        <div className="rounded-[3px] bg-[var(--gold-on-dark)]/10 border border-[var(--gold-on-dark)]/40 px-3 py-2 text-[12.5px] text-[var(--text-secondary)] leading-[1.65]">
                          提示線索：{cardA.name}（{cardA.element}：{cardA.uprightKeywords.slice(0, 2).join("、")}）× {cardB.name}（{cardB.element}：{cardB.uprightKeywords.slice(0, 2).join("、")}）——試著找兩張牌合起來說的「動態轉折」。
                        </div>
                      )}
                      <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
                        {comboQuiz.spreadContext}
                      </div>
                      <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                        {comboQuiz.question}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {comboQuiz.options.map((opt, idx) => {
                      const key = String(idx);
                      const chosen = selectedChoice === key;
                      const isRight = idx === comboQuiz.correctIndex;
                      const isPartial =
                        comboQuiz.partialIndex !== undefined && idx === comboQuiz.partialIndex;
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]/60";
                      let badgeCls =
                        "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-main)]";
                      if (selectedChoice) {
                        if (isRight) {
                          cls =
                            "border-[#3c6e67] bg-[#3c6e67]/12 text-[var(--text-main)]";
                          badgeCls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
                        } else if (chosen && isPartial) {
                          cls =
                            "border-[var(--gold-on-dark)] bg-[var(--gold-on-dark)]/15 text-[var(--text-main)]";
                          badgeCls = "bg-[var(--gold-on-dark)] border-[var(--gold-on-dark)] text-[#141311]";
                        } else if (chosen) {
                          cls =
                            "border-[#b04038] bg-[#b04038]/12 text-[var(--text-main)]";
                          badgeCls = "bg-[#b04038] border-[#b04038] text-[#f7f2e8]";
                        } else {
                          cls =
                            "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-muted)] opacity-50";
                        }
                      }
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            handleChooseAnswer(key, isRight, comboQuiz.cardAId, isPartial)
                          }
                          className={`text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border text-[13.5px] leading-[1.7] transition-all active:scale-[0.99] touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={`w-6 h-6 mt-0.5 rounded-full border text-[length:var(--type-meta)] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                            >
                              {OPTION_LETTERS[idx]}
                            </span>
                            <span>{opt}</span>
                          </div>
                          {selectedChoice && isRight && (
                            <CheckCircle2 className="w-4 h-4 text-[#3c6e67] shrink-0 mt-1" />
                          )}
                          {selectedChoice && chosen && isPartial && (
                            <Award className="w-4 h-4 text-[var(--gold-on-light)] shrink-0 mt-1" />
                          )}
                          {selectedChoice && chosen && !isRight && !isPartial && (
                            <XCircle className="w-4 h-4 text-[#b04038] shrink-0 mt-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedChoice && (
                    <QuizFeedbackBox
                      cardId={cardA.id}
                      status={lastResultStatus ?? "correct"}
                      streak={quizStats.streak}
                      partialNote={lastResultStatus === "partial" ? comboQuiz.partialNote : undefined}
                      title={`組合心法（${cardA.name} × ${cardB.name}）`}
                      explanation={comboQuiz.explanation}
                      isFavorite={favoriteCardIds.includes(cardA.id)}
                      onToggleFavorite={() => toggleFavoriteCard(cardA.id)}
                      onNext={handleNextQuestion}
                      onOpenAtlas={() => openAtlasCard(cardA.id)}
                    />
                  )}
                </div>
              );
            })()}

            {/* Mode 4: Real-Life High-Difficulty Scenario Quiz (28 curated questions) */}
            {scenarioQuiz && (() => {
              const card = getCardById(scenarioQuiz.cardId);
              return (
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <button
                    type="button"
                    onClick={() => openAtlasCard(card.id)}
                    title={`查閱 ${card.name} 牌典`}
                    className="group w-40 shrink-0 text-center space-y-1.5 touch-manipulation"
                  >
                    <div className="w-full aspect-[100/171] rounded-[3px] overflow-hidden bg-[#0e0d0b]">
                      <img width={900} height={1539}
                        src={getTarotArtworkPath(card.id)}
                        alt={card.name}
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          scenarioQuiz.reversed ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                    <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                      {card.name}
                      {scenarioQuiz.reversed ? "（逆位）" : "（正位）"}
                    </div>
                  </button>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="tag-slip text-[length:var(--type-meta)]">{scenarioQuiz.category}</span>
                        <span
                          className={`text-[length:var(--type-meta)] ${
                            scenarioQuiz.difficulty === "master" ? "pill-cinnabar" : "pill-gold"
                          }`}
                        >
                          {scenarioQuiz.difficulty === "master" ? "大師難度" : "進階實戰"}
                        </span>
                      </div>
                      {!selectedChoice && (
                        <button
                          type="button"
                          onClick={() => setShowHint((v) => !v)}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-gold)] hover:underline touch-manipulation"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          {showHint ? "收合提示" : "思維提示"}
                        </button>
                      )}
                    </div>
                    {showHint && !selectedChoice && (
                      <div className="rounded-[3px] bg-[var(--gold-on-dark)]/10 border border-[var(--gold-on-dark)]/40 px-3 py-2 text-[12.5px] text-[var(--text-secondary)] leading-[1.65]">
                        提示線索：{card.name}核心特質為「{(scenarioQuiz.reversed ? card.reversedKeywords : card.uprightKeywords).slice(0, 3).join("、")}」，先對齊提問者的處境與牌位角色再判斷。
                      </div>
                    )}
                    <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
                      {scenarioQuiz.scenario}
                    </div>
                    <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                      {scenarioQuiz.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {scenarioQuiz.options.map((opt, idx) => {
                        const key = String(idx);
                        const chosen = selectedChoice === key;
                        const isRight = idx === scenarioQuiz.correctIndex;
                        let cls =
                          "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]/60";
                        let badgeCls =
                          "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-main)]";
                        if (selectedChoice) {
                          if (isRight) {
                            cls =
                              "border-[#3c6e67] bg-[#3c6e67]/12 text-[var(--text-main)]";
                            badgeCls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
                          } else if (chosen) {
                            cls =
                              "border-[#b04038] bg-[#b04038]/12 text-[var(--text-main)]";
                            badgeCls = "bg-[#b04038] border-[#b04038] text-[#f7f2e8]";
                          } else {
                            cls =
                              "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-muted)] opacity-50";
                          }
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleChooseAnswer(key, isRight, scenarioQuiz.cardId)}
                            className={`text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border text-[13.5px] leading-[1.7] transition-all active:scale-[0.99] touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span
                                className={`w-6 h-6 mt-0.5 rounded-full border text-[length:var(--type-meta)] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                              >
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {selectedChoice && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-[#3c6e67] shrink-0 mt-1" />
                            )}
                            {selectedChoice && chosen && !isRight && (
                              <XCircle className="w-4 h-4 text-[#b04038] shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <QuizFeedbackBox
                        cardId={card.id}
                        status={lastResultStatus ?? "correct"}
                        streak={quizStats.streak}
                        title={`${card.name}${scenarioQuiz.reversed ? "（逆位）" : "（正位）"}實戰解析`}
                        explanation={scenarioQuiz.explanation}
                        isFavorite={favoriteCardIds.includes(card.id)}
                        onToggleFavorite={() => toggleFavoriteCard(card.id)}
                        onNext={handleNextQuestion}
                        onOpenAtlas={() => openAtlasCard(card.id)}
                      />
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Mode 5: 1909 Rider-Waite Symbolism, Astrology & Kabbalah */}
            {symbolQuiz && (() => {
              const card = getCardById(symbolQuiz.cardId);
              return (
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <button
                    type="button"
                    onClick={() => openAtlasCard(card.id)}
                    title={`查閱 ${card.name} 牌典`}
                    className="group w-40 shrink-0 text-center space-y-1.5 touch-manipulation"
                  >
                    <div className="w-full aspect-[100/171] rounded-[3px] overflow-hidden bg-[#0e0d0b]">
                      <img width={900} height={1539}
                        src={getTarotArtworkPath(card.id)}
                        alt={card.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                      {card.roman} · {card.name}
                    </div>
                  </button>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="pill-indigo text-[length:var(--type-meta)]">{symbolQuiz.category}</span>
                        <span
                          className={`text-[length:var(--type-meta)] ${
                            symbolQuiz.difficulty === "master" ? "pill-cinnabar" : "pill-gold"
                          }`}
                        >
                          {symbolQuiz.difficulty === "master" ? "大師深度題" : "進階專題"}
                        </span>
                      </div>
                      {!selectedChoice && (
                        <button
                          type="button"
                          onClick={() => setShowHint((v) => !v)}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-gold)] hover:underline touch-manipulation"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          {showHint ? "收合提示" : "思維提示"}
                        </button>
                      )}
                    </div>
                    {showHint && !selectedChoice && (
                      <div className="rounded-[3px] bg-[var(--gold-on-dark)]/10 border border-[var(--gold-on-dark)]/40 px-3 py-2 text-[12.5px] text-[var(--text-secondary)] leading-[1.65]">
                        提示線索：仔細觀察《{card.name}》畫面細節，其對應元素為「{card.element}」、星象歸屬為「{card.astro}」。
                      </div>
                    )}
                    <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                      {symbolQuiz.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {symbolQuiz.options.map((opt, idx) => {
                        const key = String(idx);
                        const chosen = selectedChoice === key;
                        const isRight = idx === symbolQuiz.correctIndex;
                        let cls =
                          "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]/60";
                        let badgeCls =
                          "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-main)]";
                        if (selectedChoice) {
                          if (isRight) {
                            cls =
                              "border-[#3c6e67] bg-[#3c6e67]/12 text-[var(--text-main)]";
                            badgeCls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
                          } else if (chosen) {
                            cls =
                              "border-[#b04038] bg-[#b04038]/12 text-[var(--text-main)]";
                            badgeCls = "bg-[#b04038] border-[#b04038] text-[#f7f2e8]";
                          } else {
                            cls =
                              "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-muted)] opacity-50";
                          }
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleChooseAnswer(key, isRight, symbolQuiz.cardId)}
                            className={`text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border text-[13.5px] leading-[1.7] transition-all active:scale-[0.99] touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span
                                className={`w-6 h-6 mt-0.5 rounded-full border text-[length:var(--type-meta)] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                              >
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {selectedChoice && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-[#3c6e67] shrink-0 mt-1" />
                            )}
                            {selectedChoice && chosen && !isRight && (
                              <XCircle className="w-4 h-4 text-[#b04038] shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <QuizFeedbackBox
                        cardId={card.id}
                        status={lastResultStatus ?? "correct"}
                        streak={quizStats.streak}
                        title={`${card.name}・${symbolQuiz.category}重點`}
                        explanation={symbolQuiz.explanation}
                        isFavorite={favoriteCardIds.includes(card.id)}
                        onToggleFavorite={() => toggleFavoriteCard(card.id)}
                        onNext={handleNextQuestion}
                        onOpenAtlas={() => openAtlasCard(card.id)}
                      />
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Mode 6, 7 & 11: Spread Position / Court Archetype / Spot-the-Misreading (找碴避坑) */}
            {(positionQuiz || courtQuiz || intruderQuiz) && (() => {
              const activeQ = positionQuiz || courtQuiz || intruderQuiz!;
              const isCourt = Boolean(courtQuiz);
              const isIntruder = Boolean(intruderQuiz);
              const card = getCardById(activeQ.cardId);
              return (
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <button
                    type="button"
                    onClick={() => openAtlasCard(card.id)}
                    title={`查閱 ${card.name} 牌典`}
                    className="group w-40 shrink-0 text-center space-y-1.5 touch-manipulation"
                  >
                    <div className="w-full aspect-[100/171] rounded-[3px] overflow-hidden bg-[#0e0d0b]">
                      <img width={900} height={1539}
                        src={getTarotArtworkPath(card.id)}
                        alt={card.name}
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          activeQ.reversed ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                    <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                      {card.roman} · {card.name}
                      {activeQ.reversed ? "（逆位）" : ""}
                    </div>
                  </button>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`${
                            isIntruder
                              ? "pill-cinnabar"
                              : isCourt
                                ? "pill-gold"
                                : "pill-indigo"
                          } text-[length:var(--type-meta)]`}
                        >
                          {isIntruder ? `找碴避坑 · ${activeQ.category}` : activeQ.category}
                        </span>
                        <span
                          className={`text-[length:var(--type-meta)] ${
                            activeQ.difficulty === "master" ? "pill-cinnabar" : "tag-slip"
                          }`}
                        >
                          {activeQ.difficulty === "master" ? "大師檢定題" : "進階實戰"}
                        </span>
                        {isIntruder && (
                          <span className="text-[length:var(--type-meta)] text-[#b04038] font-medium">
                            請選出 1 句有偏差或過度武斷的解讀
                          </span>
                        )}
                      </div>
                      {!selectedChoice && (
                        <button
                          type="button"
                          onClick={() => setShowHint((v) => !v)}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--accent-gold)] hover:underline touch-manipulation"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          {showHint ? "收合提示" : "思維提示"}
                        </button>
                      )}
                    </div>
                    {showHint && !selectedChoice && (
                      <div className="rounded-[3px] bg-[var(--gold-on-dark)]/10 border border-[var(--gold-on-dark)]/40 px-3 py-2 text-[12.5px] text-[var(--text-secondary)] leading-[1.65]">
                        {isIntruder
                          ? "提示線索：檢查哪一句犯了「把輔助條件當絕對斷言」「忽略牌位與圖像」或「越過諮詢倫理」的毛病。"
                          : `提示線索：《${card.name}》屬「${card.element}」元素，先對齊牌位語境與原典特質「${card.uprightKeywords.slice(0, 2).join("、")}」。`}
                      </div>
                    )}
                    {activeQ.contextBox && (
                      <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
                        {activeQ.contextBox}
                      </div>
                    )}
                    <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                      {activeQ.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {activeQ.options.map((opt, idx) => {
                        const key = String(idx);
                        const chosen = selectedChoice === key;
                        const isRight = idx === activeQ.correctIndex;
                        let cls =
                          "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]/60";
                        let badgeCls =
                          "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-main)]";
                        if (selectedChoice) {
                          if (isRight) {
                            cls =
                              "border-[#3c6e67] bg-[#3c6e67]/12 text-[var(--text-main)]";
                            badgeCls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
                          } else if (chosen) {
                            cls =
                              "border-[#b04038] bg-[#b04038]/12 text-[var(--text-main)]";
                            badgeCls = "bg-[#b04038] border-[#b04038] text-[#f7f2e8]";
                          } else {
                            cls =
                              "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-muted)] opacity-50";
                          }
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleChooseAnswer(key, isRight, activeQ.cardId)}
                            className={`text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border text-[13.5px] leading-[1.7] transition-all active:scale-[0.99] touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span
                                className={`w-6 h-6 mt-0.5 rounded-full border text-[length:var(--type-meta)] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                              >
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {selectedChoice && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-[#3c6e67] shrink-0 mt-1" />
                            )}
                            {selectedChoice && chosen && !isRight && (
                              <XCircle className="w-4 h-4 text-[#b04038] shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <QuizFeedbackBox
                        cardId={card.id}
                        status={lastResultStatus ?? "correct"}
                        streak={quizStats.streak}
                        title={`${card.name}・${activeQ.category}重點`}
                        explanation={activeQ.explanation}
                        isFavorite={favoriteCardIds.includes(card.id)}
                        onToggleFavorite={() => toggleFavoriteCard(card.id)}
                        onNext={handleNextQuestion}
                        onOpenAtlas={() => openAtlasCard(card.id)}
                      />
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Mode 8: 3-Card Spread Narrative Synthesis */}
            {tripleQuiz && (
              <TripleSpreadQuizPanel
                question={tripleQuiz}
                seed={quizSeed}
                selectedIndex={selectedChoice !== null ? Number(selectedChoice) : null}
                onSelect={(chosenIdx, grade, primaryCardId) => {
                  if (grade === "partial") {
                    // Treat reasonable single-card link as NOT wrong: keep streak & skip mistake notebook
                    if (selectedChoice) return;
                    setSelectedChoice(String(chosenIdx));
                    recordQuizAnswer(true);
                    syncAchievements(
                      (p) => ({
                        ...p,
                        dailyQuizCount: p.dailyQuizCount + 1,
                        modesTried: p.modesTried.includes("triple")
                          ? p.modesTried
                          : [...p.modesTried, "triple"],
                      }),
                      {
                        quizAnsweredDelta: 1,
                        quizCorrectDelta: 1,
                        bestStreak: quizStats.streak + 1,
                      }
                    );
                    if (settings.enableSound) platform.playTone("flip");
                    return;
                  }
                  handleChooseAnswer(String(chosenIdx), grade === "exact", primaryCardId);
                }}
                onNext={handleNextQuestion}
                onOpenAtlas={(cardId) => openAtlasCard(cardId)}
              />
            )}

            {/* Mode 9: 60-Second Timed Lightning Challenge */}
            {quizMode === "lightning" && (
              <LightningQuizPanel
                bestScore={achState.bestLightningScore}
                onAnswer={(isCorrect, cardId) => {
                  recordQuizAnswer(isCorrect);
                  trackCardMistake(cardId, isCorrect);
                  syncAchievements(
                    (p) => ({ ...p, dailyQuizCount: p.dailyQuizCount + 1 }),
                    {
                      quizAnsweredDelta: 1,
                      quizCorrectDelta: isCorrect ? 1 : 0,
                      bestStreak: isCorrect ? quizStats.streak + 1 : quizStats.bestStreak,
                    }
                  );
                }}
                onFinish={(score) => {
                  syncAchievements((p) => ({
                    ...p,
                    bestLightningScore: Math.max(p.bestLightningScore, score),
                  }));
                }}
              />
            )}

            {/* Mode 9: 10-Question 7-Dimension Mixed Mastery Sprint Exam */}
            {quizMode === "sprint" && (
              <div className="space-y-4">
                {!sprintFinished && currentSprintQ ? (
                  <>
                    {/* Progress Bar */}
                    <div className="space-y-2 pb-2 border-b border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between text-[12.5px]">
                        <span className="font-semibold text-[var(--text-main)] tabular-nums">
                          第 {sprintIdx + 1} / {sprintQuestions.length} 題 · {currentSprintQ.badge}
                        </span>
                        <span className="text-[var(--text-muted)] tabular-nums">
                          目前答對 {sprintResults.filter((r) => r.correct).length} 題
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
                        <div
                          className="h-full bg-[#284664] transition-all duration-300"
                          style={{
                            width: `${((sprintIdx + (sprintChoice !== null ? 1 : 0)) / sprintQuestions.length) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                      {!currentSprintQ.hideCardImage && (
                        <div className="flex items-center gap-2.5 shrink-0">
                          <img width={900} height={1539}
                            src={getTarotArtworkPath(currentSprintQ.cardId)}
                            alt="考題牌面"
                            className={`w-36 sm:w-40 aspect-[100/171] rounded-[3px] object-cover bg-[#0e0d0b] ${
                              currentSprintQ.cardReversed ? "rotate-180" : ""
                            }`}
                          />
                          {currentSprintQ.cardBId && (
                            <img width={900} height={1539}
                              src={getTarotArtworkPath(currentSprintQ.cardBId)}
                              alt="考題第二張牌面"
                              className={`w-36 sm:w-40 aspect-[100/171] rounded-[3px] object-cover bg-[#0e0d0b] ${
                                currentSprintQ.cardBReversed ? "rotate-180" : ""
                              }`}
                            />
                          )}
                        </div>
                      )}

                      <div className="flex-1 w-full space-y-3">
                        {currentSprintQ.contextBox && (
                          <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
                            {currentSprintQ.contextBox}
                          </div>
                        )}
                        <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                          {currentSprintQ.prompt}
                        </p>

                        <div className="grid grid-cols-1 gap-2">
                          {currentSprintQ.options.map((opt, idx) => {
                            const chosen = sprintChoice === idx;
                            const isRight = idx === currentSprintQ.correctIndex;
                            let cls =
                              "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]/60";
                            let badgeCls =
                              "bg-[var(--bg-card)] border-[var(--border-strong)] text-[var(--text-main)]";
                            if (sprintChoice !== null) {
                              if (isRight) {
                                cls =
                                  "border-[#3c6e67] bg-[#3c6e67]/12 text-[var(--text-main)]";
                                badgeCls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
                              } else if (chosen) {
                                cls =
                                  "border-[#b04038] bg-[#b04038]/12 text-[var(--text-main)]";
                                badgeCls = "bg-[#b04038] border-[#b04038] text-[#f7f2e8]";
                              } else {
                                cls =
                                  "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-muted)] opacity-50";
                              }
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => handleSprintAnswer(idx)}
                                className={`text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border text-[13.5px] leading-[1.7] transition-all active:scale-[0.99] touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                              >
                                <div className="flex items-start gap-2.5">
                                  <span
                                    className={`w-6 h-6 mt-0.5 rounded-full border text-[length:var(--type-meta)] font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                                  >
                                    {OPTION_LETTERS[idx]}
                                  </span>
                                  <span>{opt}</span>
                                </div>
                                {sprintChoice !== null && isRight && (
                                  <CheckCircle2 className="w-4 h-4 text-[#3c6e67] shrink-0 mt-1" />
                                )}
                                {sprintChoice !== null && chosen && !isRight && (
                                  <XCircle className="w-4 h-4 text-[#b04038] shrink-0 mt-1" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {sprintChoice !== null && (
                          <div
                            className={`rounded-[3px] border p-4 space-y-3 ${
                              sprintChoice === currentSprintQ.correctIndex
                                ? "border-[#3c6e67]/45 bg-[#3c6e67]/8"
                                : "border-[#b04038]/40 bg-[#b04038]/8"
                            }`}
                          >
                            <div className="flex items-center gap-2 text-[13px] font-semibold">
                              {sprintChoice === currentSprintQ.correctIndex ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 text-[#3c6e67]" />
                                  <span className="text-[#3c6e67]">答對了！穩步累積段位分數</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4 text-[#b04038]" />
                                  <span className="text-[#b04038]">答錯了 · 本題已自動收入錯題本</span>
                                </>
                              )}
                            </div>
                            <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                              {currentSprintQ.explanation}
                            </p>
                            <button
                              type="button"
                              onClick={handleSprintNext}
                              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13px] font-medium touch-manipulation"
                            >
                              {sprintIdx + 1 < sprintQuestions.length
                                ? "進入下一題"
                                : "查看段位成績報告"}
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  /* Sprint Exam Final Report Card */
                  (() => {
                    const score = sprintResults.filter((r) => r.correct).length;
                    const grade =
                      score >= 9 ? "S" : score >= 7 ? "A" : score >= 5 ? "B" : "C";
                    const gradeLabel =
                      score >= 9
                        ? "大師級直覺與結構掌控"
                        : score >= 7
                        ? "穩健解讀師水準"
                        : score >= 5
                        ? "已具實戰基礎，可加強逆位與雙牌"
                        : "建議搭配牌典複習本次錯題";
                    const missed = sprintResults.filter((r) => !r.correct);

                    return (
                      <div className="space-y-4 py-2">
                        <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-[3px] bg-[#284664] text-[var(--gold-on-dark)] border border-[var(--gold-on-dark)]/55 flex flex-col items-center justify-center shrink-0">
                              <Trophy className="w-4 h-4 mb-0.5" />
                              <span className="font-display-latin text-[22px] font-bold leading-none">
                                {grade}
                              </span>
                            </div>
                            <div>
                              <div className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)] tabular-nums">
                                段位模擬考完成：{score} / {sprintQuestions.length} 題答對
                              </div>
                              <p className="text-[13.5px] text-[var(--text-secondary)] mt-1">
                                {gradeLabel}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={handleRestartSprint}
                            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13px] font-medium touch-manipulation shrink-0"
                          >
                            <RefreshCw className="w-4 h-4" />
                            再挑戰一輪新題組
                          </button>
                        </div>

                        {missed.length > 0 && (
                          <div className="space-y-2.5">
                            <h4 className="text-[14px] font-semibold text-[var(--text-main)]">
                              本次錯題復盤（共 {missed.length} 題，已自動收入錯題本）
                            </h4>
                            <div className="space-y-2">
                              {missed.map((item) => {
                                const c = getCardById(item.q.cardId);
                                return (
                                  <div
                                    key={item.q.uid}
                                    className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3.5 flex items-start gap-3"
                                  >
                                    <img width={900} height={1539}
                                      src={getTarotArtworkPath(c.id)}
                                      alt={c.name}
                                      className="w-12 aspect-[100/171] rounded-md object-cover bg-[#0e0d0b] shrink-0"
                                    />
                                    <div className="min-w-0 flex-1 space-y-1">
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="text-[13.5px] font-semibold text-[var(--text-main)]">
                                          {item.q.badge} · {c.name}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => openAtlasCard(c.id)}
                                          className="text-[12px] font-medium text-[var(--accent-starlight)] hover:underline shrink-0"
                                        >
                                          查牌典
                                        </button>
                                      </div>
                                      <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.65]">
                                        正解：{item.q.options[item.q.correctIndex]}
                                      </p>
                                      <p className="text-[12px] text-[var(--text-muted)] leading-[1.65]">
                                        {item.q.explanation}
                                      </p>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Achievement Unlock Celebration Toast */}
      {unlockToast && (() => {
        const r = rarityMeta(unlockToast.rarity);
        return (
          <div className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto sm:w-[340px] z-50 rounded-[3px] border border-[var(--gold-on-dark)]/65 ring-1 ring-[var(--gold-on-dark)]/30 bg-[#284664] text-[#f7f2e8] p-4 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="w-10 h-10 rounded-[3px] bg-[var(--gold-on-dark)]/20 border border-[var(--gold-on-dark)]/55 text-[var(--gold-on-dark)] flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:var(--type-meta)] uppercase tracking-[0.16em] text-[var(--gold-on-dark)] font-semibold">
                  解鎖成就 · {r.label}
                </span>
                <span className="text-[length:var(--type-meta)] font-mono text-[var(--gold-on-dark)]">
                  +{unlockToast.xp} XP
                </span>
              </div>
              <div className="text-[14.5px] font-serif-editorial font-semibold leading-snug">
                {unlockToast.title}
              </div>
              <p className="text-[12px] text-[#f7f2e8]/80 leading-relaxed">
                {unlockToast.desc}
              </p>
              <button
                type="button"
                onClick={() => {
                  setUnlockToast(null);
                  setSection("achievements");
                }}
                className="text-[12px] font-medium text-[var(--gold-on-dark)] hover:underline pt-0.5"
              >
                前往成就殿堂查看 →
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

function QuizFeedbackBox({
  status,
  streak,
  partialNote,
  title,
  explanation,
  isFavorite,
  onToggleFavorite,
  onNext,
  onOpenAtlas,
}: {
  cardId: string;
  status: QuizResultStatus;
  streak: number;
  partialNote?: string;
  title: string;
  explanation: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onNext: () => void;
  onOpenAtlas: () => void;
}) {
  const frameCls =
    status === "correct"
      ? "border-[#3c6e67]/45 bg-[#3c6e67]/8"
      : status === "partial"
        ? "border-[var(--gold-on-dark)]/60 bg-[var(--gold-on-dark)]/10"
        : "border-[#b04038]/40 bg-[#b04038]/8";

  return (
    <div className={`rounded-[3px] border p-4 space-y-3 ${frameCls}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
          {status === "correct" && (
            <>
              <CheckCircle2 className="w-4 h-4 text-[#3c6e67]" />
              <span className="text-[#3c6e67]">答對了！掌握得很準確</span>
            </>
          )}
          {status === "partial" && (
            <>
              <Award className="w-4 h-4 text-[var(--gold-on-light)]" />
              <span className="text-[#7a5a26] dark:text-[#e3c995]">
                合理但未全面（不算錯 · 保留連對）
              </span>
            </>
          )}
          {status === "wrong" && (
            <>
              <XCircle className="w-4 h-4 text-[#b04038]" />
              <span className="text-[#b04038]">
                這題差一點 · 已收入錯題本與記憶箱 0
              </span>
            </>
          )}
        </div>

        {(status === "correct" || status === "partial") && streak >= 2 && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[length:var(--type-meta)] font-semibold tabular-nums">
            <Flame className="w-3 h-3 text-[var(--gold-on-dark)]" />
            連對 {streak} 題
          </span>
        )}
      </div>

      {status === "partial" && partialNote && (
        <div className="text-[12.5px] leading-[1.7] text-[#7a5a26] dark:text-[#e3c995] font-medium border-l-2 border-[var(--gold-on-dark)] pl-2.5">
          {partialNote}
        </div>
      )}

      <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
        <Award className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-1" />
        <span>
          <strong className="text-[var(--text-main)]">{title}：</strong>
          {explanation}
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13px] font-medium hover:bg-[#315477] transition-colors touch-manipulation"
        >
          下一題
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] touch-manipulation"
        >
          <BookOpen className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
          查牌典
        </button>
        <button
          type="button"
          onClick={onToggleFavorite}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-[3px] border text-[13px] font-medium touch-manipulation ${
            isFavorite
              ? "border-[#b04038]/55 bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)]"
              : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? "fill-current" : ""}`} />
          {isFavorite ? "已收藏" : "收藏此牌"}
        </button>
      </div>
    </div>
  );
}
