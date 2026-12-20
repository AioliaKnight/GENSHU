"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_78_DECK, type TarotSuit } from "../core";
import {
  ACADEMY_COMBO_BANK,
  ACADEMY_COURT_BANK,
  ACADEMY_POSITION_BANK,
  ACADEMY_SCENARIO_BANK,
  ACADEMY_SYMBOL_BANK,
  ACADEMY_TRIPLE_BANK,
  shuffleOptionsDeterministic,
  buildDynamicCardQuestion,
  buildSprintExam,
  COURT_ROLES_GUIDE,
  ELEMENT_SYNERGY_GUIDE,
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
  Compass,
  Flame,
  GraduationCap,
  HelpCircle,
  Layers,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";

type AcademySection = "structure" | "spreads" | "practice" | "flashcards" | "quiz" | "achievements";
type QuizPool = "all" | "major" | "minor";

const MISTAKE_STORAGE_KEY = "genshu_tarot_academy_mistakes_v1";

const SECTION_TABS: Array<{
  id: AcademySection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "structure", label: "牌組結構", icon: Layers },
  { id: "spreads", label: "提問牌陣", icon: Compass },
  { id: "practice", label: "正逆心法", icon: Sparkles },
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
  { id: "combo", label: "雙牌組合", desc: "13 題兩張牌張力與逆轉解讀" },
  { id: "triple", label: "三牌敘事", desc: "10 題過去／現況／未來三牌整合" },
  { id: "scenario", label: "個案實戰", desc: "28 題高混淆案例（含逆位九式）" },
  { id: "symbol", label: "象徵星象", desc: "19 題偉特符號、旬度與卡巴拉" },
  { id: "position", label: "牌位尊貴", desc: "12 題三牌夾擊與元素尊貴交互" },
  { id: "court", label: "宮廷人物", desc: "8 題侍者／騎士／皇后／國王原型" },
  { id: "lightning", label: "閃電快考", desc: "60 秒限時盲測與逆位直覺衝刺" },
  { id: "sprint", label: "10 題段位考", desc: "橫跨 7 大維度 10 題模擬檢定" },
];

const QUIZ_MODE_GROUPS: Array<{
  title: string;
  ids: AcademyQuizMode[];
}> = [
  { title: "基礎記憶", ids: ["visual", "reversed"] },
  { title: "牌陣實戰", ids: ["combo", "triple", "scenario", "position"] },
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
  },
  {
    range: "VIII – XIV",
    title: "向內探索與轉折淬鍊",
    desc: "從力量與隱者向內收斂，經命運之輪、吊人、死神與節制，學習臣服、放下與內在重整。",
  },
  {
    range: "XV – XXI",
    title: "破執覺醒與圓滿整合",
    desc: "直面惡魔與高塔的執念瓦解，在星星、月亮與太陽中重建澄明，最終抵達世界圓滿。",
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

const REVERSED_NINE_METHODS: Array<{
  num: string;
  title: string;
  tag: string;
  desc: string;
  example: string;
}> = [
  {
    num: "01",
    title: "被壓抑或否認的情緒",
    tag: "心理覺察",
    desc: "當事人不願承認、接受，或極力壓抑的心理狀態。",
    example: "死神逆位：不願接受痛苦的結束；審判逆位：拒絕接受某種召喚。",
  },
  {
    num: "02",
    title: "內在或隱性的潛能",
    tag: "轉正顯化",
    desc: "取自 Gail Fairfield《Choice-Centered Tarot》，指外人看不出甚至連本人也未察覺的隱藏性格面，可透過轉正練習將隱性化為顯性。",
    example: "聖杯騎士逆位：內心藏有浪漫、滿懷理想的一面。",
  },
  {
    num: "03",
    title: "減弱或增強",
    tag: "程度微調",
    desc: "意義仍與正位相同，但附加了強度減弱或增強的訊息，通常不構成嚴重失衡。",
    example: "太陽逆位仍好但程度減輕；塔逆位減輕驟變痛苦；寶劍三逆位減輕悲傷。",
  },
  {
    num: "04",
    title: "過度或不足",
    tag: "失衡警訊",
    desc: "與「減弱或增強」類似但程度更重——「太多」或「太少」已會構成明顯困擾。",
    example: "聖杯三原本歡欣慶祝，若過度則轉為樂極生悲。",
  },
  {
    num: "05",
    title: "時間點的差異",
    tag: "節奏演進",
    desc: "正位多表示運作中且顯而易見；逆位可能代表「才剛開始」「快要結束」或「延遲」。",
    example: "聖杯九逆位願望仍達但稍晚；權杖十逆位即將放下負擔；靜態等待小牌（聖杯四、寶劍四、錢幣七、聖杯七、寶劍八）逆位常代表即將離開等待、開始行動。",
  },
  {
    num: "06",
    title: "濫用或誤用",
    tag: "特定牌卡",
    desc: "代表能量「不恰當的使用」，通常僅出現在特定牌卡上。",
    example: "皇帝／力量逆位：權力濫用；魔術師逆位：聰明才智用錯地方；錢幣六逆位：亂花錢或不恰當的施捨寬容。",
  },
  {
    num: "07",
    title: "相反義",
    tag: "謹慎少用",
    desc: "直接在原牌義前加一個「不」字，但在實務解牌中其實較少使用，宜謹慎判斷。",
    example: "力量逆位：不勇敢、不自信；權杖六逆位：變得不成功。",
  },
  {
    num: "08",
    title: "牌面演繹",
    tag: "圖像直覺",
    desc: "將牌的圖像視為一幅畫，直接把畫面顛倒過來看與正位狀態有什麼具體變化。",
    example: "吊人逆位喪失不同角度智慧；塔逆位雷從下方劈上（驟變來自內心）；聖杯顛倒傾倒；寶劍三劍尖朝向對方；錢幣四錢幣掉落。",
  },
  {
    num: "09",
    title: "前位法",
    tag: "大牌脈絡",
    desc: "因塔羅具前後連貫性，逆位可能表示當事人還沒解決上一張牌的課題（較適用於大牌）。",
    example: "太陽逆位：尚未在月亮牌中放下恐懼、識破幻象，因此成功暫被烏雲籠罩。",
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
  const [quizMode, setQuizMode] = useState<AcademyQuizMode>("scenario");
  const [difficulty, setDifficulty] = useState<AcademyDifficulty>("advanced");
  const [quizPool, setQuizPool] = useState<QuizPool>("all");
  const [quizSeed, setQuizSeed] = useState(1);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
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
    const raw = filteredScenarios[(quizSeed - 1) % filteredScenarios.length];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 13 + 3);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredScenarios]);

  const comboQuiz = useMemo(() => {
    if (quizMode !== "combo") return null;
    const raw = filteredCombos[(quizSeed - 1) % filteredCombos.length];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 17 + 5);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredCombos]);

  const symbolQuiz = useMemo(() => {
    if (quizMode !== "symbol") return null;
    const raw = filteredSymbols[(quizSeed - 1) % filteredSymbols.length];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 19 + 7);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredSymbols]);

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
    const raw = filteredPositions[(quizSeed - 1) % filteredPositions.length];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 23 + 11);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredPositions]);

  const courtQuiz = useMemo(() => {
    if (quizMode !== "court") return null;
    const raw = filteredCourts[(quizSeed - 1) % filteredCourts.length];
    const sh = shuffleOptionsDeterministic(raw.options, raw.correctIndex, quizSeed * 29 + 13);
    return { ...raw, options: sh.options, correctIndex: sh.correctIndex };
  }, [quizMode, quizSeed, filteredCourts]);

  const filteredTriples = useMemo(() => {
    if (difficulty === "master") {
      return ACADEMY_TRIPLE_BANK.filter((q) => q.difficulty === "master");
    }
    return ACADEMY_TRIPLE_BANK;
  }, [difficulty]);

  const tripleQuiz = useMemo(() => {
    if (quizMode !== "triple") return null;
    return filteredTriples[(quizSeed - 1) % filteredTriples.length];
  }, [quizMode, quizSeed, filteredTriples]);

  const sprintQuestions = useMemo(() => buildSprintExam(sprintSeed), [sprintSeed]);
  const currentSprintQ = sprintQuestions[sprintIdx];
  const sprintFinished = sprintResults.length >= sprintQuestions.length;

  const accuracyPct =
    quizStats.answered > 0
      ? Math.round((quizStats.correct / quizStats.answered) * 100)
      : 0;
  const mastery = getAcademyMasteryTitle(quizStats.correct);

  const handleChooseAnswer = (key: string, isCorrect: boolean, cardIdForMistake: string) => {
    if (selectedChoice) return;
    setSelectedChoice(key);
    recordQuizAnswer(isCorrect);
    trackCardMistake(cardIdForMistake, isCorrect);
    syncAchievements(
      (p) => ({
        ...p,
        dailyQuizCount: p.dailyQuizCount + 1,
        modesTried: p.modesTried.includes(quizMode) ? p.modesTried : [...p.modesTried, quizMode],
      }),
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

  const handleNextQuestion = () => {
    setSelectedChoice(null);
    setQuizSeed((s) => s + 1);
  };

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
      <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              TAROT ACADEMY
            </p>
            <h2 className="text-[18px] sm:text-[19px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 leading-snug">
              塔羅學院・系統知識與高階實戰測驗
            </h2>
            <p className="text-[13.5px] text-[var(--text-secondary)] mt-1 leading-[1.7]">
              結合 Leitner 5 箱 3D 記憶翻卡、整合「逆位解讀九式」、90 題長度平衡防猜題庫（含三牌敘事）、無縫 AI 療癒聲景與 24 枚勳章殿堂。
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3 py-2 shrink-0">
            <GraduationCap className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
            <div className="text-left">
              <div className="text-[12.5px] font-semibold text-[var(--text-main)] leading-tight">
                {mastery.title}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] tabular-nums">
                累計答對 {quizStats.correct} / {mastery.nextGoal} 題
              </div>
            </div>
          </div>
        </div>

        {/* 6 Mobile-Friendly Section Tabs */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 rounded-xl bg-[var(--bg-card-elevated)] p-1 border border-[var(--border-subtle)]">
          {SECTION_TABS.map((t) => {
            const Icon = t.icon;
            const active = section === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSection(t.id)}
                className={`inline-flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1.5 rounded-lg text-[12px] sm:text-[13px] font-medium transition-colors touch-manipulation ${
                  active
                    ? "bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45"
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
              五大牌組架構（點擊直達對應牌典）
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DECK_PILLARS.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => openAtlasSuit(p.suit)}
                  className="group text-left surface-card rounded-2xl p-4 flex gap-3.5 items-start hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                >
                  <img
                    src={getTarotArtworkPath(p.sampleId)}
                    alt={p.title}
                    className="w-18 aspect-[2/3] rounded-lg object-cover bg-[#0e0d0b] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[15px] font-semibold text-[var(--text-main)]">
                        {p.title}
                      </div>
                      <span className="tag-slip text-[11px] shrink-0">{p.count}</span>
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

          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              大阿爾克那・愚人之旅三階段
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {FOOL_STAGES.map((stage) => (
                <div
                  key={stage.range}
                  className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5"
                >
                  <div className="text-[11.5px] font-mono text-[var(--accent-starlight)] tracking-wider">
                    {stage.range}
                  </div>
                  <div className="text-[14.5px] font-semibold text-[var(--text-main)]">
                    {stage.title}
                  </div>
                  <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                    {stage.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              小阿爾克那・數字能量速查（Ace – X）
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MINOR_NUMEROLOGY_GUIDE.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 flex items-start gap-3"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 flex items-center justify-center font-mono text-[12.5px] font-semibold shrink-0">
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

          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              宮廷牌四階角色速查
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {COURT_ROLES_GUIDE.map((c) => (
                <div
                  key={c.rank}
                  className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-semibold text-[var(--text-main)]">
                      {c.rank}
                    </span>
                    <span className="pill-gold text-[11.5px]">{c.role}</span>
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
          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              好問題的三個黃金原則
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5">
                <div className="text-[14px] font-semibold text-[var(--text-main)]">
                  1. 以「我」為主詞
                </div>
                <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                  與其問「他會不會找我」，改問「我目前如何調整互動，能讓關係更健康推進？」
                </p>
              </div>
              <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5">
                <div className="text-[14px] font-semibold text-[var(--text-main)]">
                  2. 加上時間範圍
                </div>
                <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                  塔羅擅長捕捉 1–6 個月內的能量趨勢，加入「未來三個月」能讓解牌更具體可落地。
                </p>
              </div>
              <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5">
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
                  className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)]">
                        {sp.title}
                      </h4>
                      <span className="pill-gold text-[11.5px]">{sp.countLabel}</span>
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
                    className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 text-[13px] font-medium hover:bg-[#315477] transition-colors touch-manipulation"
                  >
                    立即使用此牌陣占卜
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Section 3: Reversed & Element Synergy Principles */}
      {section === "practice" && (
        <div className="space-y-4">
          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[16.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                  逆位解讀九式
                </h3>
                <span className="pill-gold text-[11px]">大牌與宮廷牌差異最顯著</span>
              </div>
              <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)] border-l-2 border-[#b04038] pl-3">
                逆位仍是正位能量的變化與補充，不會變成完全不同的另一張牌。建議初學階段先熟練正位，再依語境從以下九式中靈活選用。
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {REVERSED_NINE_METHODS.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 sm:p-4 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-mono font-semibold text-[#c9a66b] bg-[#284664] px-1.5 py-0.5 rounded shrink-0">
                          {item.num}
                        </span>
                        <span className="text-[14.5px] font-semibold text-[var(--text-main)] truncate">
                          {item.title}
                        </span>
                      </div>
                      <span className="tag-slip text-[10.5px] shrink-0">{item.tag}</span>
                    </div>
                    <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                      {item.desc}
                    </p>
                  </div>
                  <p className="text-[12px] leading-[1.65] text-[var(--text-muted)] pt-1.5 border-t border-[var(--border-subtle)]">
                    例：{item.example}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              多張牌並排：四元素交互相生與張力
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ELEMENT_SYNERGY_GUIDE.map((item) => (
                <div
                  key={item.pair}
                  className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="text-[14.5px] font-semibold text-[var(--text-main)]">
                      {item.pair}
                    </span>
                    <span className="tag-slip text-[11.5px]">{item.dynamic}</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                    {item.readingTip}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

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
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">已練習</div>
              <div className="text-[17px] font-semibold text-[var(--text-main)] tabular-nums mt-0.5">
                {quizStats.answered}
              </div>
            </div>
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">正確率</div>
              <div className="text-[17px] font-semibold text-[var(--accent-jade)] tabular-nums mt-0.5">
                {accuracyPct}%
              </div>
            </div>
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">目前連對</div>
              <div className="text-[17px] font-semibold text-[var(--accent-starlight)] tabular-nums mt-0.5">
                {quizStats.streak}
              </div>
            </div>
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">最佳紀錄</div>
              <div className="text-[17px] font-semibold text-[var(--accent-gold)] tabular-nums mt-0.5">
                {quizStats.bestStreak}
              </div>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-3.5 sm:p-6 space-y-4">
            {/* 10-Mode Grouped Quiz Navigation Hub (no horizontal clipping) */}
            <div className="space-y-2.5">
              <div className="space-y-2">
                {QUIZ_MODE_GROUPS.map((group) => (
                  <div key={group.title} className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-medium text-[var(--text-muted)] w-14 shrink-0">
                      {group.title}
                    </span>
                    {group.ids.map((id) => {
                      const m = QUIZ_MODE_TABS.find((t) => t.id === id);
                      if (!m) return null;
                      const active = quizMode === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            setQuizMode(m.id);
                            setSelectedChoice(null);
                            setQuizSeed((s) => s + 1);
                            if (m.id !== "visual" && m.id !== "reversed") {
                              setReviewMistakesOnly(false);
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl text-[12.5px] font-medium border transition-colors touch-manipulation ${
                            active
                              ? "bg-[#284664] text-[#f7f2e8] border-[#c9a66b]/45"
                              : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          {m.label}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--text-muted)] pt-0.5">
                <span>{activeModeMeta.desc}</span>
                <span className="text-[11px] opacity-80">長度平衡＋洗牌｜合理單牌串連不算錯（僅標示不夠全面）</span>
              </div>
            </div>

            {/* Difficulty + Pool Scope + Mistake Notebook Controls */}
            {quizMode !== "sprint" && quizMode !== "lightning" && (
              <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex flex-wrap items-center gap-1.5">
                  {/* Difficulty Selector */}
                  <div className="inline-flex items-center rounded-lg bg-[var(--bg-reading-well)] p-0.5 border border-[var(--border-subtle)]">
                    {DIFFICULTY_OPTIONS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setDifficulty(d.id);
                          setSelectedChoice(null);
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

                  {/* Pool Filter for visual / reversed */}
                  {(quizMode === "visual" || quizMode === "reversed") && (
                    <div className="inline-flex items-center gap-1">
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
                            setQuizSeed((s) => s + 1);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[12px] font-medium border transition-colors touch-manipulation ${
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
                            setQuizSeed((s) => s + 1);
                          }}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-medium border transition-colors touch-manipulation ${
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

                  {quizMode === "scenario" && (
                    <span className="text-[12px] text-[var(--text-muted)] tabular-nums ml-1">
                      第 {((quizSeed - 1) % filteredScenarios.length) + 1} /{" "}
                      {filteredScenarios.length} 題
                    </span>
                  )}
                  {quizMode === "combo" && (
                    <span className="text-[12px] text-[var(--text-muted)] tabular-nums ml-1">
                      第 {((quizSeed - 1) % filteredCombos.length) + 1} /{" "}
                      {filteredCombos.length} 題
                    </span>
                  )}
                  {quizMode === "symbol" && (
                    <span className="text-[12px] text-[var(--text-muted)] tabular-nums ml-1">
                      第 {((quizSeed - 1) % filteredSymbols.length) + 1} /{" "}
                      {filteredSymbols.length} 題
                    </span>
                  )}
                  {quizMode === "position" && (
                    <span className="text-[12px] text-[var(--text-muted)] tabular-nums ml-1">
                      第 {((quizSeed - 1) % filteredPositions.length) + 1} /{" "}
                      {filteredPositions.length} 題
                    </span>
                  )}
                  {quizMode === "court" && (
                    <span className="text-[12px] text-[var(--text-muted)] tabular-nums ml-1">
                      第 {((quizSeed - 1) % filteredCourts.length) + 1} /{" "}
                      {filteredCourts.length} 題
                    </span>
                  )}
                  {quizMode === "triple" && (
                    <span className="text-[12px] text-[var(--text-muted)] tabular-nums ml-1">
                      第 {((quizSeed - 1) % filteredTriples.length) + 1} /{" "}
                      {filteredTriples.length} 題
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 ml-auto">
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
                    換下一題
                  </button>
                </div>
              </div>
            )}

            {/* Mode 1 & 2: Visual Blind ID & Reversed Nuance */}
            {dynamicQuiz && (
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                {quizMode === "visual" && (
                  <img
                    src={getTarotArtworkPath(dynamicQuiz.target.id)}
                    alt="認牌題目"
                    className="w-44 sm:w-44 aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] shrink-0"
                  />
                )}
                <div className="flex-1 w-full space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="pill-gold text-[11.5px]">
                      {difficulty === "master"
                        ? "大師盲測・同花色高混淆"
                        : difficulty === "advanced"
                        ? "進階・同牌組辨析"
                        : "標準入門"}
                    </span>
                    {reviewMistakesOnly && (
                      <span className="pill-cinnabar text-[11.5px]">錯題強化中</span>
                    )}
                  </div>
                  <p className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                    {dynamicQuiz.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {dynamicQuiz.options.map((opt, idx) => {
                      const chosen = selectedChoice === opt.id;
                      const isRight = opt.id === dynamicQuiz.target.id;
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                      if (selectedChoice) {
                        if (isRight) {
                          cls =
                            "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                        } else if (chosen) {
                          cls =
                            "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                        }
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleChooseAnswer(opt.id, isRight, dynamicQuiz.target.id)}
                          className={`text-left px-3.5 py-3 min-h-[48px] rounded-xl border text-[14px] transition-colors touch-manipulation flex items-center justify-between gap-2.5 ${cls}`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-6 h-6 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[11.5px] font-mono font-semibold flex items-center justify-center shrink-0">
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
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0" />
                          )}
                          {selectedChoice && chosen && !isRight && (
                            <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedChoice && (
                    <QuizFeedbackBox
                      cardId={dynamicQuiz.target.id}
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

            {/* Mode 3: Dual-Card Combination Quiz */}
            {comboQuiz && (() => {
              const cardA = getCardById(comboQuiz.cardAId);
              const cardB = getCardById(comboQuiz.cardBId);
              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-28 sm:w-32 text-center space-y-1.5">
                        <img
                          src={getTarotArtworkPath(cardA.id)}
                          alt={cardA.name}
                          className={`w-full aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] ${
                            comboQuiz.cardAReversed ? "rotate-180" : ""
                          }`}
                        />
                        <div className="text-[12px] font-semibold text-[var(--text-main)]">
                          {cardA.name}
                        </div>
                      </div>
                      <div className="self-center text-[15px] font-serif-editorial text-[var(--accent-gold)] font-bold">
                        ×
                      </div>
                      <div className="w-28 sm:w-32 text-center space-y-1.5">
                        <img
                          src={getTarotArtworkPath(cardB.id)}
                          alt={cardB.name}
                          className={`w-full aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] ${
                            comboQuiz.cardBReversed ? "rotate-180" : ""
                          }`}
                        />
                        <div className="text-[12px] font-semibold text-[var(--text-main)]">
                          {cardB.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 min-w-[240px] space-y-2">
                      <span className="pill-gold text-[11.5px]">
                        {comboQuiz.difficulty === "master" ? "大師雙牌推演" : "進階雙牌交互"}
                      </span>
                      <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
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
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                      if (selectedChoice) {
                        if (isRight) {
                          cls =
                            "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                        } else if (chosen) {
                          cls =
                            "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                        }
                      }
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleChooseAnswer(key, isRight, comboQuiz.cardAId)}
                          className={`text-left px-3.5 py-3 min-h-[48px] rounded-xl border text-[13.5px] leading-[1.7] transition-colors touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span className="w-6 h-6 mt-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[11.5px] font-mono font-semibold flex items-center justify-center shrink-0">
                              {OPTION_LETTERS[idx]}
                            </span>
                            <span>{opt}</span>
                          </div>
                          {selectedChoice && isRight && (
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-1" />
                          )}
                          {selectedChoice && chosen && !isRight && (
                            <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0 mt-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedChoice && (
                    <QuizFeedbackBox
                      cardId={cardA.id}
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

            {/* Mode 4: Real-Life High-Difficulty Scenario Quiz (20 curated questions) */}
            {scenarioQuiz && (() => {
              const card = getCardById(scenarioQuiz.cardId);
              return (
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <div className="w-40 shrink-0 text-center space-y-1.5">
                    <img
                      src={getTarotArtworkPath(card.id)}
                      alt={card.name}
                      className={`w-full aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] ${
                        scenarioQuiz.reversed ? "rotate-180" : ""
                      }`}
                    />
                    <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                      {card.name}
                      {scenarioQuiz.reversed ? "（逆位）" : "（正位）"}
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tag-slip text-[11.5px]">{scenarioQuiz.category}</span>
                      <span
                        className={`text-[11.5px] ${
                          scenarioQuiz.difficulty === "master" ? "pill-cinnabar" : "pill-gold"
                        }`}
                      >
                        {scenarioQuiz.difficulty === "master" ? "大師難度" : "進階實戰"}
                      </span>
                    </div>
                    <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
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
                          "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                        if (selectedChoice) {
                          if (isRight) {
                            cls =
                              "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                          } else if (chosen) {
                            cls =
                              "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                          }
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleChooseAnswer(key, isRight, scenarioQuiz.cardId)}
                            className={`text-left px-3.5 py-3 min-h-[48px] rounded-xl border text-[13.5px] leading-[1.7] transition-colors touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="w-6 h-6 mt-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[11.5px] font-mono font-semibold flex items-center justify-center shrink-0">
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {selectedChoice && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-1" />
                            )}
                            {selectedChoice && chosen && !isRight && (
                              <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <QuizFeedbackBox
                        cardId={card.id}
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
                  <div className="w-40 shrink-0 text-center space-y-1.5">
                    <img
                      src={getTarotArtworkPath(card.id)}
                      alt={card.name}
                      className="w-full aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b]"
                    />
                    <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                      {card.roman} · {card.name}
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="pill-indigo text-[11.5px]">{symbolQuiz.category}</span>
                      <span
                        className={`text-[11.5px] ${
                          symbolQuiz.difficulty === "master" ? "pill-cinnabar" : "pill-gold"
                        }`}
                      >
                        {symbolQuiz.difficulty === "master" ? "大師深度題" : "進階專題"}
                      </span>
                    </div>
                    <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                      {symbolQuiz.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {symbolQuiz.options.map((opt, idx) => {
                        const key = String(idx);
                        const chosen = selectedChoice === key;
                        const isRight = idx === symbolQuiz.correctIndex;
                        let cls =
                          "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                        if (selectedChoice) {
                          if (isRight) {
                            cls =
                              "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                          } else if (chosen) {
                            cls =
                              "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                          }
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleChooseAnswer(key, isRight, symbolQuiz.cardId)}
                            className={`text-left px-3.5 py-3 min-h-[48px] rounded-xl border text-[13.5px] leading-[1.7] transition-colors touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="w-6 h-6 mt-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[11.5px] font-mono font-semibold flex items-center justify-center shrink-0">
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {selectedChoice && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-1" />
                            )}
                            {selectedChoice && chosen && !isRight && (
                              <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <QuizFeedbackBox
                        cardId={card.id}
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

            {/* Mode 6 & 7: Spread Position / Elemental Dignity & Court Archetype Psychology */}
            {(positionQuiz || courtQuiz) && (() => {
              const activeQ = positionQuiz || courtQuiz!;
              const isCourt = Boolean(courtQuiz);
              const card = getCardById(activeQ.cardId);
              return (
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <div className="w-40 shrink-0 text-center space-y-1.5">
                    <img
                      src={getTarotArtworkPath(card.id)}
                      alt={card.name}
                      className={`w-full aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] ${
                        activeQ.reversed ? "rotate-180" : ""
                      }`}
                    />
                    <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                      {card.roman} · {card.name}
                      {activeQ.reversed ? "（逆位）" : ""}
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`${isCourt ? "pill-gold" : "pill-indigo"} text-[11.5px]`}>
                        {activeQ.category}
                      </span>
                      <span
                        className={`text-[11.5px] ${
                          activeQ.difficulty === "master" ? "pill-cinnabar" : "tag-slip"
                        }`}
                      >
                        {activeQ.difficulty === "master" ? "大師檢定題" : "進階實戰"}
                      </span>
                    </div>
                    {activeQ.contextBox && (
                      <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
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
                          "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                        if (selectedChoice) {
                          if (isRight) {
                            cls =
                              "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                          } else if (chosen) {
                            cls =
                              "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                          }
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleChooseAnswer(key, isRight, activeQ.cardId)}
                            className={`text-left px-3.5 py-3 min-h-[48px] rounded-xl border text-[13.5px] leading-[1.7] transition-colors touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                          >
                            <div className="flex items-start gap-2.5">
                              <span className="w-6 h-6 mt-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[11.5px] font-mono font-semibold flex items-center justify-center shrink-0">
                                {OPTION_LETTERS[idx]}
                              </span>
                              <span>{opt}</span>
                            </div>
                            {selectedChoice && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-1" />
                            )}
                            {selectedChoice && chosen && !isRight && (
                              <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0 mt-1" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <QuizFeedbackBox
                        cardId={card.id}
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
                          <img
                            src={getTarotArtworkPath(currentSprintQ.cardId)}
                            alt="考題牌面"
                            className={`w-36 sm:w-40 aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] ${
                              currentSprintQ.cardReversed ? "rotate-180" : ""
                            }`}
                          />
                          {currentSprintQ.cardBId && (
                            <img
                              src={getTarotArtworkPath(currentSprintQ.cardBId)}
                              alt="考題第二張牌面"
                              className={`w-36 sm:w-40 aspect-[2/3] rounded-xl object-cover bg-[#0e0d0b] ${
                                currentSprintQ.cardBReversed ? "rotate-180" : ""
                              }`}
                            />
                          )}
                        </div>
                      )}

                      <div className="flex-1 w-full space-y-3">
                        {currentSprintQ.contextBox && (
                          <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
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
                              "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                            if (sprintChoice !== null) {
                              if (isRight) {
                                cls =
                                  "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                              } else if (chosen) {
                                cls =
                                  "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                              }
                            }
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => handleSprintAnswer(idx)}
                                className={`text-left px-3.5 py-3 min-h-[48px] rounded-xl border text-[13.5px] leading-[1.7] transition-colors touch-manipulation flex items-start justify-between gap-2.5 ${cls}`}
                              >
                                <div className="flex items-start gap-2.5">
                                  <span className="w-6 h-6 mt-0.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-strong)] text-[11.5px] font-mono font-semibold flex items-center justify-center shrink-0">
                                    {OPTION_LETTERS[idx]}
                                  </span>
                                  <span>{opt}</span>
                                </div>
                                {sprintChoice !== null && isRight && (
                                  <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-1" />
                                )}
                                {sprintChoice !== null && chosen && !isRight && (
                                  <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0 mt-1" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {sprintChoice !== null && (
                          <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
                            <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                              {currentSprintQ.explanation}
                            </p>
                            <button
                              type="button"
                              onClick={handleSprintNext}
                              className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 text-[13px] font-medium touch-manipulation"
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
                        <div className="rounded-2xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-2xl bg-[#284664] text-[#c9a66b] border border-[#c9a66b]/55 flex flex-col items-center justify-center shrink-0">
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
                            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 text-[13px] font-medium touch-manipulation shrink-0"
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
                                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-3.5 flex items-start gap-3"
                                  >
                                    <img
                                      src={getTarotArtworkPath(c.id)}
                                      alt={c.name}
                                      className="w-12 aspect-[2/3] rounded-md object-cover bg-[#0e0d0b] shrink-0"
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
          <div className="fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto sm:w-[340px] z-50 rounded-2xl border border-[#c9a66b]/65 bg-[#284664] text-[#f7f2e8] shadow-2xl p-4 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="w-10 h-10 rounded-xl bg-[#c9a66b]/20 border border-[#c9a66b]/55 text-[#c9a66b] flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#c9a66b] font-semibold">
                  解鎖成就 · {r.label}
                </span>
                <span className="text-[11px] font-mono text-[#c9a66b]">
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
                className="text-[12px] font-medium text-[#c9a66b] hover:underline pt-0.5"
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
  title,
  explanation,
  isFavorite,
  onToggleFavorite,
  onNext,
  onOpenAtlas,
}: {
  cardId: string;
  title: string;
  explanation: string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onNext: () => void;
  onOpenAtlas: () => void;
}) {
  return (
    <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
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
          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 text-[13px] font-medium touch-manipulation"
        >
          下一題
          <ArrowRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] touch-manipulation"
        >
          <BookOpen className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
          查牌典
        </button>
        <button
          type="button"
          onClick={onToggleFavorite}
          className={`inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl border text-[13px] font-medium touch-manipulation ${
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
