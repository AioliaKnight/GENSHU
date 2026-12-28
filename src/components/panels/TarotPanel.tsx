"use client";

import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import { toast } from "sonner";
import { getTarotArtworkPath, TAROT_78_DECK } from "@/lib/data/tarot78DB";
import { analyzeKabbalahSpread } from "@/lib/data/kabbalahTreeDB";
import { lookupThothPollackMajor } from "@/lib/data/tarotThothPollackCanonDB";
import { findTarotModernInsights } from "@/lib/data/tarotModernGreerWenDB";
import { analyzePictorialInteractions } from "@/lib/data/tarotPictorialInteractionDB";
import { TarotDeckPicker, type ShuffledDeckSlot } from "./TarotDeckPicker";
import {
  buildShuffledFullDeck,
  EL_PILL,
  SAMPLE_TAROT_QUESTIONS,
  secureRandomFloat,
  type RitualStage,
  type TarotLightboxCard,
  type TarotReadingTab,
} from "./tarot/tarotHelpers";
import { TarotRitualStage } from "./tarot/TarotRitualStage";
import { TarotSpreadTable } from "./tarot/TarotSpreadTable";
import {
  buildFullSpreadReading,
  buildSpreadPositionReadings,
} from "@/lib/data/tarotPositionReadingDB";
import { TarotCardInspector } from "./tarot/TarotCardInspector";
import { TarotFullSpreadReadingCard } from "./tarot/TarotFullSpreadReadingCard";
import { TarotReadingTabs } from "./tarot/TarotReadingTabs";

const KabbalahTreeVisualizer = dynamic(
  () => import("./KabbalahTreeVisualizer").then((m) => m.KabbalahTreeVisualizer),
  { ssr: false }
);
const TarotPictorialInteractionDeck = dynamic(
  () => import("./TarotPictorialInteractionDeck").then((m) => m.TarotPictorialInteractionDeck),
  { ssr: false }
);
const TarotLineageDialog = dynamic(
  () => import("./tarot/TarotLineageDialog").then((m) => m.TarotLineageDialog),
  { ssr: false }
);
const TarotDeckAtlasModal = dynamic(
  () => import("./tarot/TarotDeckAtlasModal").then((m) => m.TarotDeckAtlasModal),
  { ssr: false }
);
const TarotPhysicalDeckModal = dynamic(
  () => import("./tarot/TarotPhysicalDeckModal").then((m) => m.TarotPhysicalDeckModal),
  { ssr: false }
);
const TarotAstroResonanceTab = dynamic(
  () => import("./tarot/TarotAstroResonanceTab").then((m) => m.TarotAstroResonanceTab),
  { ssr: false }
);
const DailyTarotCard = dynamic(
  () => import("./tarot/DailyTarotCard").then((m) => m.DailyTarotCard),
  { ssr: false }
);

import {
  buildClarifierInsight,
  drawTarotSpread,
  evaluateChoiceComparison,
  TAROT_SPREADS,
} from "@/lib/engines/tarotEngine";
import { TarotAppShell } from "@/features/tarot/app/TarotAppShell";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import type {
  DrawnTarotCard,
  ElementName,
  NatalChartResult,
  NatalTarotSummary,
  TarotClarifierCard,
  TarotSpreadId,
  TarotSpreadResult,
} from "@/lib/types";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { MultiSchoolCompareCard } from "@/components/common/MultiSchoolCompareCard";
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Eye,
  Film,
  HelpCircle,
  Layers,
  Orbit,
  PenLine,
  Scale,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";

export function TarotDivinationWorkspace({
  natalTarot,
  natalChart,
  targetYear,
  userXiYong,
  onOpenKabbalah,
  onOpenNatal,
  embeddedInAppShell = false,
  defaultAllowReversed = true,
  presetSpreadId,
  presetQuestion,
  presetNonce,
  onConsumePreset,
  onReadingComplete,
}: {
  natalTarot?: NatalTarotSummary;
  natalChart?: NatalChartResult;
  targetYear?: number;
  userXiYong?: ElementName[];
  onOpenKabbalah?: () => void;
  onOpenNatal?: () => void;
  embeddedInAppShell?: boolean;
  defaultAllowReversed?: boolean;
  presetSpreadId?: TarotSpreadId;
  presetQuestion?: string;
  presetNonce?: number;
  onConsumePreset?: () => void;
  onReadingComplete?: (data: TarotSpreadResult) => void;
}) {
  const [stage, setStage] = useState<RitualStage>("setup");
  const [spreadId, setSpreadId] = useState<TarotSpreadId>(presetSpreadId || "three_time");
  const [deckMode, setDeckMode] = useState<"full78" | "major22">("full78");
  const [allowReversed, setAllowReversed] = useState(defaultAllowReversed);
  const [question, setQuestion] = useState(presetQuestion || SAMPLE_TAROT_QUESTIONS[0]);

  useEffect(() => {
    setAllowReversed(defaultAllowReversed);
  }, [defaultAllowReversed]);

  useEffect(() => {
    if (!presetNonce || !presetSpreadId) return;
    setSpreadId(presetSpreadId);
    if (presetQuestion) setQuestion(presetQuestion);
    setStage("setup");
    onConsumePreset?.();
  }, [presetNonce, presetSpreadId, presetQuestion, onConsumePreset]);
  const [customSeed, setCustomSeed] = useState("");
  const [showSeedInput, setShowSeedInput] = useState(false);
  const ritualAnchorRef = useRef<HTMLDivElement | null>(null);
  const tableRailRef = useRef<HTMLDivElement | null>(null);
  const cardElRefs = useRef<(HTMLDivElement | null)[]>([]);
  const clarifierElRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageTimerRef = useRef<number | null>(null);
  const revealTimersRef = useRef<number[]>([]);

  const clearRitualTimers = () => {
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
      stageTimerRef.current = null;
    }
    if (revealTimersRef.current.length > 0) {
      revealTimersRef.current.forEach((id) => window.clearTimeout(id));
      revealTimersRef.current = [];
    }
  };

  const scrollToRitualAnchor = () => {
    window.requestAnimationFrame(() => {
      const anchor = ritualAnchorRef.current;
      if (!anchor) return;
      const rect = anchor.getBoundingClientRect();
      // Only scroll gently if the altar header is out of comfortable view
      if (rect.top < 40 || rect.top > window.innerHeight * 0.45) {
        anchor.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const scrollRailElementToCenter = (el: HTMLDivElement | null) => {
    const rail = tableRailRef.current;
    if (!rail || !el) return;
    if (rail.scrollWidth <= rail.clientWidth) return;
    const targetLeft = el.offsetLeft - (rail.clientWidth - el.offsetWidth) / 2;
    rail.scrollTo({
      left: Math.max(0, Math.min(rail.scrollWidth - rail.clientWidth, targetLeft)),
      behavior: "smooth",
    });
  };

  const scrollTableRail = (dir: -1 | 1) => {
    tableRailRef.current?.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  const focusAndScrollCard = (idx: number) => {
    if (!flippedIndices.includes(idx)) {
      setFlippedIndices((prev) => [...prev, idx]);
    }
    setSelectedClarifierIdx(null);
    setSelectedCardIdx(idx);
    scrollRailElementToCenter(cardElRefs.current[idx]);
  };

  const focusAndScrollClarifier = (cIdx: number) => {
    setSelectedClarifierIdx(cIdx);
    scrollRailElementToCenter(clarifierElRefs.current[cIdx]);
  };

  const [shuffledDeck, setShuffledDeck] = useState<ShuffledDeckSlot[]>([]);
  const [pickedFanSlots, setPickedFanSlots] = useState<number[]>([]);
  const [committingPick, setCommittingPick] = useState(false);
  const [result, setResult] = useState<TarotSpreadResult | null>(null);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [selectedCardIdx, setSelectedCardIdx] = useState(0);
  const [drawnClarifiers, setDrawnClarifiers] = useState<TarotClarifierCard[]>([]);
  const [selectedClarifierIdx, setSelectedClarifierIdx] = useState<number | null>(null);
  const [clarifierTargetIdx, setClarifierTargetIdx] = useState<number>(0);
  const [history, setHistory] = useState<TarotSpreadResult[]>([]);
  const [readingTab, setReadingTab] = useState<TarotReadingTab>("summary");
  const [cardInspectorTab, setCardInspectorTab] = useState<"meaning" | "pictorial" | "esoteric">("meaning");
  const [showLineageDialog, setShowLineageDialog] = useState(false);
  const [showPhysicalModal, setShowPhysicalModal] = useState(false);
  const [manualSlots, setManualSlots] = useState<{ cardId: string; isReversed: boolean }[]>([]);
  const [submittingManual, setSubmittingManual] = useState(false);
  useEffect(() => () => {
    clearRitualTimers();
  }, []);
  const [showDeckAtlasModal, setShowDeckAtlasModal] = useState(false);
  const [journalNote, setJournalNote] = useState("");
  const [mounted, setMounted] = useState(false);
  const [lightboxCard, setLightboxCard] = useState<TarotLightboxCard | null>(null);

  useEffect(() => {
    setMounted(true);
    const saved = readStorage<TarotSpreadResult[]>(STORAGE_KEYS.TAROT_HISTORY, []);
    if (Array.isArray(saved) && saved.length > 0) {
      setHistory(saved);
    }
  }, []);

  useEffect(() => {
    if (!lightboxCard) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxCard(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxCard]);

  const activeSpreadMeta = useMemo(
    () => TAROT_SPREADS.find((s) => s.id === spreadId) || TAROT_SPREADS[1],
    [spreadId]
  );

  const openPhysicalDeckModal = () => {
    const count = activeSpreadMeta.cardCount;
    const emptySlots = Array.from({ length: count }, () => ({
      cardId: "",
      isReversed: false,
    }));
    setManualSlots(emptySlots);
    setShowPhysicalModal(true);
  };

  const submitPhysicalDeck = async () => {
    const count = activeSpreadMeta.cardCount;
    const trimmed = manualSlots.slice(0, count);
    if (trimmed.length < count || trimmed.some((s) => !s?.cardId)) {
      toast.error("尚有未放入的牌位，請先完成全部牌位入陣");
      return;
    }
    const ids = trimmed.map((s) => s.cardId);
    if (new Set(ids).size !== ids.length) {
      toast.error("同一副實體牌陣中不可重複選擇相同的牌，請調整重複牌位");
      return;
    }
    setSubmittingManual(true);
    try {
      const data = drawTarotSpread({
        spreadId,
        question: question.trim() || SAMPLE_TAROT_QUESTIONS[0],
        deckMode: spreadId === "shadow_work" ? "major22" : "full78",
        allowReversed: true,
        userXiYong,
        manualCards: trimmed,
        drawSource: "physical_deck",
      });
      commitReading(data, true);
      setShowPhysicalModal(false);
      toast.success(`已完成「${activeSpreadMeta.name.split("（")[0]}」實體牌入陣解讀`);
    } catch {
      toast.error("實體牌解讀失敗，請稍後再試");
    } finally {
      setSubmittingManual(false);
    }
  };

  const handleSaveJournalNote = (nextNote: string) => {
    setJournalNote(nextNote);
    if (!result) return;
    const updated: TarotSpreadResult = { ...result, userNote: nextNote };
    setResult(updated);
    setHistory((prev) => {
      const next = prev.map((h) => (h.castTime === updated.castTime ? updated : h));
      writeStorage(STORAGE_KEYS.TAROT_HISTORY, next);
      return next;
    });
  };

  const commitReading = (data: TarotSpreadResult, autoRevealAll = false) => {
    setResult(data);
    setFlippedIndices(autoRevealAll ? data.cards.map((_, i) => i) : []);
    setSelectedCardIdx(0);
    setDrawnClarifiers([]);
    setSelectedClarifierIdx(null);
    setClarifierTargetIdx(data.clarifierRecommendation?.suggestedTargetIndex ?? 0);
    setJournalNote(data.userNote || "");
    setReadingTab("summary");
    setStage("reading");
    scrollToRitualAnchor();
    setHistory((prev) => {
      const next = [data, ...prev.filter((h) => h.castTime !== data.castTime)].slice(0, 24);
      writeStorage(STORAGE_KEYS.TAROT_HISTORY, next);
      return next;
    });
    onReadingComplete?.(data);
  };

  const finalizePickedSlots = async (slotIndices: number[], deckSnapshot: ShuffledDeckSlot[]) => {
    setCommittingPick(true);
    try {
      const manualCards = slotIndices.map((slotIdx) => {
        const chosen = deckSnapshot.find((s) => s.slotIndex === slotIdx) || deckSnapshot[slotIdx];
        return {
          cardId: chosen.cardId,
          isReversed: chosen.isReversed,
        };
      });
      const data = drawTarotSpread({
        spreadId,
        question: question.trim() || SAMPLE_TAROT_QUESTIONS[0],
        deckMode,
        allowReversed,
        userXiYong,
        seed: customSeed.trim() || undefined,
        manualCards,
        drawSource: "digital_fan",
      });
      commitReading(data);
    } catch {
      toast.error("牌陣推演失敗，請稍後重試");
      setStage("setup");
    } finally {
      setCommittingPick(false);
    }
  };

  const startShuffleRitual = () => {
    clearRitualTimers();
    const freshDeck = buildShuffledFullDeck(deckMode, allowReversed);
    setShuffledDeck(freshDeck);
    setPickedFanSlots([]);
    setCommittingPick(false);
    setStage("shuffling");
    scrollToRitualAnchor();
    stageTimerRef.current = window.setTimeout(() => {
      stageTimerRef.current = null;
      setStage("cutting");
    }, 1550);
  };

  const handleCutDeck = (pileIndex: 0 | 1 | 2) => {
    setShuffledDeck((prev) => {
      const len = prev.length;
      if (len < 3) return prev;
      const cutBase =
        pileIndex === 0
          ? Math.floor(len * 0.28)
          : pileIndex === 1
          ? Math.floor(len * 0.52)
          : Math.floor(len * 0.74);
      const jitter = Math.floor((secureRandomFloat() - 0.5) * 4);
      const cutAt = Math.max(1, Math.min(len - 1, cutBase + jitter));
      const reordered = [...prev.slice(cutAt), ...prev.slice(0, cutAt)].map((item, idx) => ({
        ...item,
        slotIndex: idx,
      }));
      return reordered;
    });
    setPickedFanSlots([]);
    setStage("picking");
    toast.success(`已完成三疊切牌定氣，展開完整 ${deckMode === "major22" ? 22 : 78} 張牌組`);
  };

  const handleSkipCut = () => {
    setPickedFanSlots([]);
    setStage("picking");
  };

  const handlePickFromFan = (slotIndex: number) => {
    if (committingPick || pickedFanSlots.includes(slotIndex)) return;
    const targetCount = activeSpreadMeta.cardCount;
    if (pickedFanSlots.length >= targetCount) return;

    const nextPicked = [...pickedFanSlots, slotIndex];
    setPickedFanSlots(nextPicked);

    if (nextPicked.length >= targetCount) {
      window.setTimeout(() => {
        void finalizePickedSlots(nextPicked, shuffledDeck);
      }, 320);
    }
  };

  const handleAutoPickRemaining = () => {
    if (committingPick || shuffledDeck.length === 0) return;
    const targetCount = activeSpreadMeta.cardCount;
    const available = shuffledDeck
      .map((s) => s.slotIndex)
      .filter((idx) => !pickedFanSlots.includes(idx));
    const needed = Math.max(0, targetCount - pickedFanSlots.length);
    const autoAdded: number[] = [];
    const pool = [...available];
    for (let i = 0; i < needed && pool.length > 0; i++) {
      const r = Math.floor(secureRandomFloat() * pool.length);
      autoAdded.push(pool.splice(r, 1)[0]);
    }
    const finalSlots = [...pickedFanSlots, ...autoAdded];
    setPickedFanSlots(finalSlots);
    window.setTimeout(() => {
      void finalizePickedSlots(finalSlots, shuffledDeck);
    }, 260);
  };

  const revealAllSequentially = (count: number) => {
    revealTimersRef.current.forEach((id) => window.clearTimeout(id));
    revealTimersRef.current = [];
    for (let i = 0; i < count; i++) {
      const id = window.setTimeout(() => {
        setFlippedIndices((prev) => (prev.includes(i) ? prev : [...prev, i]));
        scrollRailElementToCenter(cardElRefs.current[i]);
        if (i === count - 1) setSelectedCardIdx(count - 1);
      }, i * 210);
      revealTimersRef.current.push(id);
    }
  };

  const remainingClarifiers = useMemo(() => {
    if (!result?.clarifierPool) return 0;
    const cap = Math.min(1, result.clarifierPool.length);
    return Math.max(0, cap - drawnClarifiers.length);
  }, [result, drawnClarifiers.length]);

  const liveChoiceComparison = useMemo(() => {
    if (!result || result.spreadId !== "choice_two") return undefined;
    return evaluateChoiceComparison(result.cards, userXiYong, drawnClarifiers) || result.choiceComparison;
  }, [result, userXiYong, drawnClarifiers]);

  const handleDrawClarifier = (overrideTargetIdx?: number) => {
    if (!result?.clarifierPool) return;
    const nextIdx = drawnClarifiers.length;
    if (nextIdx >= Math.min(1, result.clarifierPool.length)) return;

    const targetIdx = overrideTargetIdx !== undefined ? overrideTargetIdx : clarifierTargetIdx;
    const rawClarifier = result.clarifierPool[nextIdx];
    const targetCard =
      targetIdx > 0 ? result.cards.find((c) => c.positionIndex === targetIdx) : undefined;
    const customLabel =
      targetIdx === 0
        ? result.spreadId === "choice_two"
          ? "最終破局建議位"
          : "全陣破局建議位"
        : undefined;
    const insightMeta = buildClarifierInsight(rawClarifier, targetCard, customLabel, result.spreadId);

    const enriched: TarotClarifierCard = {
      ...rawClarifier,
      positionLabel: `補牌 #${nextIdx + 1} · ${
        targetCard ? targetCard.positionLabel : "破局建議"
      }`,
      targetPositionIndex: targetIdx,
      targetLabel: insightMeta.targetLabel,
      dignityWithTarget: insightMeta.dignityWithTarget,
      clarifierInsight: insightMeta.clarifierInsight,
    };

    const nextList = [...drawnClarifiers, enriched];
    setDrawnClarifiers(nextList);
    setSelectedClarifierIdx(nextIdx);
    setClarifierTargetIdx(targetIdx);
    toast.success(`已從剩餘牌堆補出「${enriched.name}（${enriched.isReversed ? "逆位" : "正位"}）」`);

    window.setTimeout(() => {
      scrollRailElementToCenter(clarifierElRefs.current[nextIdx]);
    }, 80);
  };

  const livePictorialReport = useMemo(() => {
    if (!result) return null;
    return result.pictorialInteraction || analyzePictorialInteractions(result.cards);
  }, [result]);

  const liveKabbalahReport = useMemo(
    () => (result?.cards?.length ? analyzeKabbalahSpread(result.cards) : null),
    [result]
  );

  const livePositionReadings = useMemo(() => {
    if (!result?.cards?.length) return [];
    const hasAll = result.cards.every((c) => Boolean(c.positionReading));
    if (hasAll) return result.cards.map((c) => c.positionReading!);
    return buildSpreadPositionReadings(
      result.spreadId,
      result.cards,
      result.seed || result.castTime || "tarot"
    );
  }, [result]);

  const liveFullSpreadReading = useMemo(() => {
    if (!result?.cards?.length) return null;
    if (result.fullSpreadReading) return result.fullSpreadReading;
    return buildFullSpreadReading(
      result.spreadId,
      result.spreadName,
      result.question,
      result.cards,
      livePositionReadings,
      result.seed || result.castTime || "tarot"
    );
  }, [result, livePositionReadings]);

  const handleCardClick = (idx: number) => {
    if (!flippedIndices.includes(idx)) {
      setFlippedIndices((prev) => [...prev, idx]);
    }
    setSelectedClarifierIdx(null);
    setSelectedCardIdx(idx);
  };

  const handleSelectHistory = (h: TarotSpreadResult) => {
    setResult(h);
    setQuestion(h.question);
    setSpreadId(h.spreadId);
    setFlippedIndices(h.cards.map((_, idx) => idx));
    setSelectedCardIdx(h.cards.length - 1);
    setDrawnClarifiers([]);
    setSelectedClarifierIdx(null);
    setClarifierTargetIdx(h.clarifierRecommendation?.suggestedTargetIndex ?? 0);
    setStage("reading");
  };

  const allFlipped = Boolean(result && flippedIndices.length >= result.cards.length);
  const activeClarifier: TarotClarifierCard | undefined =
    selectedClarifierIdx !== null ? drawnClarifiers[selectedClarifierIdx] : undefined;
  const resolvedCardIdx =
    result && flippedIndices.includes(selectedCardIdx)
      ? selectedCardIdx
      : result && flippedIndices.length > 0
      ? flippedIndices[flippedIndices.length - 1]
      : -1;
  const rawActiveCard: (DrawnTarotCard & Partial<TarotClarifierCard>) | undefined = activeClarifier
    ? activeClarifier
    : result && resolvedCardIdx >= 0
    ? result.cards[resolvedCardIdx]
    : undefined;
  const activeCard: (DrawnTarotCard & Partial<TarotClarifierCard>) | undefined =
    rawActiveCard && !rawActiveCard.clarifierIndex && !rawActiveCard.positionReading && resolvedCardIdx >= 0
      ? { ...rawActiveCard, positionReading: livePositionReadings[resolvedCardIdx] }
      : rawActiveCard;

  const tendencyPill =
    result?.overallTendency === "順風顯化"
      ? "pill-jade"
      : result?.overallTendency === "防風控險"
      ? "pill-cinnabar"
      : result?.overallTendency === "轉折契機"
      ? "pill-gold"
      : "pill-indigo";

  const currentStepNum =
    stage === "setup"
      ? 1
      : stage === "shuffling" || stage === "cutting" || stage === "picking"
      ? 2
      : allFlipped
      ? 4
      : 3;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* 0. Unified Song-Edition Folio Masthead (hidden when hosted inside GENSHU | TAROT App Shell) */}
      {!embeddedInAppShell && (
        <SongFolioHero
          eyebrow="11 · RIDER-WAITE-SMITH TAROT"
          sealLabel="卷十一・偉特塔羅"
          title="偉特塔羅親手抽牌 × 實圖三軸互動"
          subtitle="靜心想好問題，親手抽牌看清現況與下一步方向。"
          backdropMotif="celestial"
        />
      )}

      {/* 1. Compact Natal Tarot Soul Card & Annual Year Card Banner */}
      {natalTarot && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4">
          <div className="lg:col-span-6 antique-frame rounded-2xl p-4 sm:p-4.5 flex items-center gap-3.5 sm:gap-4 card-interactive">
            <button
              type="button"
              onClick={() =>
                setLightboxCard({
                  src: getTarotArtworkPath(`major-${natalTarot.soulCard.number}`),
                  title: `${natalTarot.soulCard.roman}. ${natalTarot.soulCard.name}（${natalTarot.soulCard.nameEn}）`,
                  subtitle: `本命靈魂牌 · ${natalTarot.soulCard.element}象 · ${natalTarot.soulCard.astro}`,
                })
              }
              className="w-20 sm:w-24 aspect-[100/171] rounded-lg overflow-hidden bg-[#0e0d0b] shrink-0 relative group cursor-pointer focus:outline-none"
              title="點擊放大鑑賞原畫"
            >
              <img
                src={getTarotArtworkPath(`major-${natalTarot.soulCard.number}`)}
                alt={natalTarot.soulCard.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" />
              <div className="absolute top-1 right-1 p-1 rounded-full bg-black/55 text-[#ece7de] opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3 h-3" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-1 py-1 text-center">
                <div className="text-xs font-serif-editorial text-[#f8ecd4] font-semibold">
                  {natalTarot.soulCard.roman}. {natalTarot.soulCard.name}
                </div>
              </div>
            </button>

            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[length:var(--type-meta)] font-semibold tone-cinnabar tracking-wider">
                  本命靈魂牌（Soul Card）
                </span>
                <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${EL_PILL[natalTarot.soulCard.element]}`}>
                  {natalTarot.soulCard.element}象 · {natalTarot.soulCard.astro}
                </span>
              </div>
              <div className="font-serif-editorial text-base sm:text-lg font-bold tone-gold">
                {natalTarot.soulCard.roman}. {natalTarot.soulCard.name}
                <span className="text-xs text-[var(--text-muted)] font-normal ml-1.5">
                  {natalTarot.soulCard.nameEn}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-main)]/90 line-clamp-3">
                {natalTarot.soulCard.meaning}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 surface-card rounded-2xl p-4 sm:p-4.5 flex items-center gap-3.5 sm:gap-4 border border-[var(--border-subtle)] card-interactive">
            <button
              type="button"
              onClick={() =>
                setLightboxCard({
                  src: getTarotArtworkPath(`major-${natalTarot.yearCard.number}`),
                  title: `${natalTarot.yearCard.roman}. ${natalTarot.yearCard.name}（${natalTarot.yearCard.nameEn}）`,
                  subtitle: `${targetYear || new Date().getFullYear()} 流年年度牌 · ${natalTarot.yearCard.element}象 · ${natalTarot.yearCard.astro}`,
                })
              }
              className="w-20 sm:w-24 aspect-[100/171] rounded-lg overflow-hidden bg-[#0e0d0b] shrink-0 relative group cursor-pointer focus:outline-none"
              title="點擊放大鑑賞原畫"
            >
              <img
                src={getTarotArtworkPath(`major-${natalTarot.yearCard.number}`)}
                alt={natalTarot.yearCard.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" />
              <div className="absolute top-1 right-1 p-1 rounded-full bg-black/55 text-[#ece7de] opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3 h-3" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-1 py-1 text-center">
                <div className="text-xs font-serif-editorial text-[#f8ecd4] font-semibold">
                  {natalTarot.yearCard.roman}. {natalTarot.yearCard.name}
                </div>
              </div>
            </button>

            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[length:var(--type-meta)] font-semibold tone-indigo tracking-wider">
                  {targetYear || new Date().getFullYear()} 流年年度牌（Year Card）
                </span>
                <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${EL_PILL[natalTarot.yearCard.element]}`}>
                  {natalTarot.yearCard.element}象 · {natalTarot.yearCard.astro}
                </span>
              </div>
              <div className="font-serif-editorial text-base sm:text-lg font-bold">
                {natalTarot.yearCard.roman}. {natalTarot.yearCard.name}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-main)]/90 line-clamp-2">
                {natalTarot.yearCard.meaning}
              </p>
              <div className="text-xs px-2 py-1 rounded-lg pill-gold font-medium truncate">
                ✦ {natalTarot.tarotElementAdvice}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. Sacred 4-Step Ritual Progress Bar */}
      <div
        ref={ritualAnchorRef}
        className="scroll-mt-20 surface-card rounded-2xl px-4 sm:px-5 py-3 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2.5"
      >
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-3 text-[length:var(--type-meta)]">
          {(
            [
              [1, "選牌陣"],
              [2, "抽牌"],
              [3, "翻牌"],
              [4, "看解讀"],
            ] as const
          ).map(([num, lbl], idx) => {
            const done = currentStepNum > num;
            const active = currentStepNum === num;
            return (
              <React.Fragment key={num}>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-5 h-5 rounded-full font-mono text-[length:var(--type-meta)] font-semibold flex items-center justify-center ${
                      active
                        ? "btn-imperial"
                        : done
                        ? "pill-jade"
                        : "surface-elevated text-[var(--text-muted)]"
                    }`}
                  >
                    {done ? "✓" : num}
                  </span>
                  <span
                    className={
                      active
                        ? "font-bold tone-brand"
                        : done
                        ? "font-semibold text-[var(--text-main)]"
                        : "text-[var(--text-muted)]"
                    }
                  >
                    {lbl}
                  </span>
                </div>
                {idx < 3 && <span className="text-[var(--border-strong)]">─</span>}
              </React.Fragment>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {stage !== "setup" && (
            <button
              type="button"
              onClick={() => setStage("setup")}
              className="text-[length:var(--type-meta)] px-2.5 py-1.5 rounded-md btn-secondary font-semibold shrink-0 cursor-pointer active:scale-95"
            >
              重新抽牌
            </button>
          )}
          <InfoExplainer
            compact
            label="解牌要訣"
            title="塔羅抽牌與解讀怎麼看？"
            summary="先看每張牌在該牌位的白話意思，再看全牌陣整合解盤與總斷；進階分頁另外提供牌面視線互動、元素平衡與卡巴拉補充。"
            details={[
              "第一步・看單張牌位：每張牌會依它抽到的位置（例如阻力、助力或未來），直接告訴你它在這裡代表什麼、該怎麼做。",
              "第二步・看全盤總結：下方會把整副牌陣串成完整解盤，並用「好壞明講」整理優勢、風險與 48 小時行動建議。",
              "進階・牌面互動與元素：想看更深可切換「牌面互動」看人物視線因果，或到「元素尊貴」看四元素平衡與古典互動。",
              "補牌規則：若對某個位置還有疑問，每局最多可從剩餘牌堆補抽 1 張說明牌，避免反覆抽牌干擾判斷。",
            ]}
          />
        </div>
      </div>

      {/* 3. PHASE 1: SETUP (Primary Ritual Altar first + Daily Companion Card below) */}
      {stage === "setup" && (
        <div className="space-y-5">
          <TarotRitualStage
            spreadId={spreadId}
            onChangeSpreadId={setSpreadId}
            deckMode={deckMode}
            onChangeDeckMode={setDeckMode}
            allowReversed={allowReversed}
            onChangeAllowReversed={setAllowReversed}
            question={question}
            onChangeQuestion={setQuestion}
            customSeed={customSeed}
            onChangeCustomSeed={setCustomSeed}
            showSeedInput={showSeedInput}
            onToggleSeedInput={() => setShowSeedInput((v) => !v)}
            history={history}
            onOpenPhysicalDeck={openPhysicalDeckModal}
            onOpenDeckAtlas={() => setShowDeckAtlasModal(true)}
            onOpenLineage={() => setShowLineageDialog(true)}
            onStartShuffle={startShuffleRitual}
            onSelectHistory={handleSelectHistory}
          />
          {!embeddedInAppShell && (
            <DailyTarotCard
              userSeed={`${natalTarot?.soulCard?.number ?? "0"}|${natalTarot?.yearCard?.number ?? "0"}|${natalChart?.sunSign ?? ""}`}
            />
          )}
        </div>
      )}

      {/* 4 & 5. PHASE 2: FULL 78-CARD (OR 22-CARD) SHUFFLE, 3-PILE CUT & INTERACTIVE DECK PICKER */}
      {(stage === "shuffling" || stage === "cutting" || stage === "picking") && (
        <TarotDeckPicker
          stage={stage}
          question={question.trim() || SAMPLE_TAROT_QUESTIONS[0]}
          spreadName={activeSpreadMeta.name}
          positions={activeSpreadMeta.positions}
          shuffledDeck={shuffledDeck}
          pickedSlotIndices={pickedFanSlots}
          onCutDeck={handleCutDeck}
          onSkipCut={handleSkipCut}
          onPickSlot={handlePickFromFan}
          onAutoPickRemaining={handleAutoPickRemaining}
          onReshuffle={startShuffleRitual}
          isCommitting={committingPick}
        />
      )}

      {/* 6. PHASE 3 & 4: 3D FLIP TABLE + FOCUSED CARD SHOWCASE + SYNTHESIS */}
      {stage === "reading" && result && (
        <div className="space-y-5 animate-scroll-reveal">
          <TarotSpreadTable
            result={result}
            allFlipped={allFlipped}
            tendencyPill={tendencyPill}
            flippedIndices={flippedIndices}
            selectedCardIdx={selectedCardIdx}
            drawnClarifiers={drawnClarifiers}
            selectedClarifierIdx={selectedClarifierIdx}
            remainingClarifiers={remainingClarifiers}
            clarifierTargetIdx={clarifierTargetIdx}
            liveChoiceComparison={liveChoiceComparison}
            tableRailRef={tableRailRef}
            cardElRefs={cardElRefs}
            clarifierElRefs={clarifierElRefs}
            onRevealAll={revealAllSequentially}
            onReshuffle={startShuffleRitual}
            onFocusCard={focusAndScrollCard}
            onFocusClarifier={focusAndScrollClarifier}
            onScrollRail={scrollTableRail}
            onCardClick={handleCardClick}
            onDrawClarifier={handleDrawClarifier}
            onChangeClarifierTarget={setClarifierTargetIdx}
          />

          {/* Active Card Deep Interpretation with Art Showcase & Motion Crossfade */}
          {activeCard && (
            <TarotCardInspector
              activeCard={activeCard}
              spreadCards={result.cards}
              flippedIndices={flippedIndices}
              selectedCardIdx={resolvedCardIdx}
              onSelectCardIndex={(idx) => handleCardClick(idx)}
              cardInspectorTab={cardInspectorTab}
              onChangeTab={setCardInspectorTab}
              allFlipped={allFlipped}
              remainingClarifiers={remainingClarifiers}
              onDrawClarifier={handleDrawClarifier}
              onOpenPictorialTab={() => setReadingTab("pictorial")}
              onOpenLightbox={setLightboxCard}
            />
          )}

          {/* Clean Master Reading Synthesis Desk (Zero Clutter, Zero Lineage Conflict!) */}
          {allFlipped && (
            <section className="surface-card rounded-xl p-4 sm:p-6 space-y-5 animate-scroll-reveal">
              {/* Top Synthesis Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
                <div>
                  <h4 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2 flex-wrap">
                    <Sparkles className="w-4 h-4 tone-gold" />
                    主牌陣綜合解牌總評
                    {result.energyMotto && (
                      <span className="text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full seal-stamp font-serif-editorial font-semibold tracking-widest">
                        {result.energyMotto}
                      </span>
                    )}
                  </h4>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-1 flex items-center gap-2 flex-wrap">
                    <span>
                      大主牌 <strong className="tone-gold">{result.majorCount}/{result.cards.length}</strong>
                    </span>
                    <span>·</span>
                    <span>
                      逆位 <strong className="tone-cinnabar">{result.reversedCount}/{result.cards.length}</strong>
                    </span>
                    <span>·</span>
                    <span>
                      {result.elementalDignityEligible
                        ? "含相鄰元素互動解讀"
                        : "全牌位綜合解讀"}
                    </span>
                    {result.drawSource === "physical_deck" && (
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                        實體牌入陣
                      </span>
                    )}
                    <span className="font-mono text-[length:var(--type-meta)] opacity-75">#{result.seed}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowLineageDialog(true)}
                  className="text-[length:var(--type-meta)] px-3 py-1.5 rounded-xl surface-elevated hover:border-[var(--accent-gold)] font-semibold tone-indigo inline-flex items-center gap-1.5 cursor-pointer shrink-0 active:scale-95"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  流派分層說明
                </button>
              </div>

              {/* Clean 7-Tab Reading Switcher (includes Pictorial Interaction Storyboard & Kabbalah Tree of Life!) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs">
                {(
                  [
                    ["summary", "總評直斷", Sparkles],
                    ["pictorial", "牌面互動", Film],
                    ["elements", "元素尊貴", Layers],
                    ["narrative", "敘事脈絡", Scale],
                    ["astro", "星盤共振", Orbit],
                    ["kabbalah", "生命之樹", Compass],
                    ["hidden", "隱藏輔助", Eye],
                  ] as const
                ).map(([k, lbl, Icon]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setReadingTab(k)}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-lg font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                      readingTab === k
                        ? "btn-imperial "
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{lbl}</span>
                  </button>
                ))}
              </div>

              {/* READING TAB: Interactive Pictorial & Gaze Interaction Storyboard */}
              {readingTab === "pictorial" && livePictorialReport && (
                <TarotPictorialInteractionDeck
                  cards={result.cards}
                  report={livePictorialReport}
                  onSelectCard={(idx) => focusAndScrollCard(idx)}
                />
              )}

              {/* READING TAB: Astrology × Tarot Natal Chart Resonance Projection */}
              {readingTab === "astro" && (
                <TarotAstroResonanceTab
                  cards={result.cards}
                  natalChart={natalChart}
                  onOpenNatal={onOpenNatal}
                  onSelectCard={(idx) => focusAndScrollCard(idx)}
                />
              )}

              {/* READING TAB: Interactive Kabbalah Tree of Life × Lurianic Kabbalah */}
              {readingTab === "kabbalah" && (
                <div className="animate-tab-enter">
                  <KabbalahTreeVisualizer cards={result.cards} />
                </div>
              )}

              {/* READING TAB 1: Comprehensive Master Synthesis (Candid Good/Bad Verdict) + Yes/No + Timing + Action Plan */}
              {readingTab === "summary" && (
                <div className="space-y-4 animate-tab-enter">
                  {/* Candid Balanced Verdict Ledger (好壞明講・必有結論) */}
                  {result.honestVerdict && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)] flex items-center gap-2">
                          <span className="seal-stamp seal-stamp-hanko">直斷</span>
                          塔羅客觀總斷・好壞明講
                        </h3>
                        <span className="tag-verdict pill-gold">
                          {result.honestVerdict.stanceLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-[13px]">
                        <div className="editorial-callout callout-jade space-y-1.5">
                          <div className="font-semibold tone-jade flex items-center gap-1.5 text-xs tracking-wide">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            牌面助力
                          </div>
                          <p className="leading-[1.85] text-[var(--text-main)]/93">
                            {result.honestVerdict.brightSide}
                          </p>
                        </div>
                        <div className="editorial-callout callout-cinnabar space-y-1.5">
                          <div className="font-semibold tone-cinnabar flex items-center gap-1.5 text-xs tracking-wide">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            眼下阻力
                          </div>
                          <p className="leading-[1.85] text-[var(--text-main)]/93">
                            {result.honestVerdict.hardTruth}
                          </p>
                        </div>
                      </div>
                      <div className="antique-frame rounded-xl px-4 py-3 text-[13.5px] font-semibold leading-[1.82] text-[var(--text-main)]">
                        <strong className="tone-cinnabar mr-1.5">▸ 直斷結論：</strong>
                        {result.honestVerdict.decisiveConclusion}
                      </div>
                    </div>
                  )}

                  {/* Full-Spread Structural Synthesis & All-Positions Reading Walkthrough */}
                  {liveFullSpreadReading && (
                    <TarotFullSpreadReadingCard
                      spreadName={result.spreadName}
                      cards={result.cards}
                      positionReadings={livePositionReadings}
                      fullSpreadReading={liveFullSpreadReading}
                      selectedCardIdx={resolvedCardIdx}
                      onSelectCard={(idx) => focusAndScrollCard(idx)}
                    />
                  )}

                  {!liveFullSpreadReading && (
                    <div className="editorial-callout callout-gold editorial-prose">
                      {result.synthesisVerdict}
                    </div>
                  )}

                  {/* Practical Yes/No Polarity + Suit Timing Velocity */}
                  {(result.yesNoSignal || result.timingEstimate) && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {result.yesNoSignal && (
                        <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-bold text-[var(--text-muted)]">是非傾向參考</span>
                            <span
                              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                                result.yesNoSignal.verdict.includes("是")
                                  ? "pill-jade"
                                  : result.yesNoSignal.verdict.includes("否")
                                  ? "pill-cinnabar"
                                  : "pill-gold"
                              }`}
                            >
                              {result.yesNoSignal.verdict}
                            </span>
                          </div>
                          <p className="leading-relaxed text-[var(--text-main)]/92">
                            {result.yesNoSignal.conditionNote}
                          </p>
                        </div>
                      )}

                      {result.timingEstimate && (
                        <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-bold text-[var(--text-muted)]">牌組流速與應期參考</span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-semibold">
                              {result.timingEstimate.pace}
                            </span>
                          </div>
                          <div className="font-semibold tone-cinnabar">
                            參考窗口：{result.timingEstimate.windowLabel}
                          </div>
                          <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                            {result.timingEstimate.plainNote}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* 48-Hour Action Checklist */}
                  <div className="rounded-xl p-4 surface-elevated border border-[var(--border-subtle)] space-y-2.5">
                    <div className="text-xs font-semibold tone-jade">
                      實戰行動指引（48 小時可驗證步驟・依主牌陣定調）
                    </div>
                    <div className="space-y-2">
                      {result.actionChecklist.map((tip, idx) => (
                        <div key={idx} className="text-[13px] leading-[1.8] flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Bridge to Coherent Pictorial Causal Chain */}
                  {livePictorialReport && (
                    <div className="surface-elevated rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="text-xs font-semibold tone-gold flex items-center gap-1.5">
                          <Film className="w-3.5 h-3.5 shrink-0" />
                          牌面因果主線速覽（起承轉合）
                        </div>
                        <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                          {livePictorialReport.storyboardNarrative}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setReadingTab("pictorial")}
                        className="px-3 py-1.5 rounded-lg btn-imperial text-xs font-semibold shrink-0 cursor-pointer self-start sm:self-center"
                      >
                        展開牌面互動因果鏈 →
                      </button>
                    </div>
                  )}

                  {/* Thoth Tarot × 78 Degrees of Wisdom Major Arcana Dual-Lineage Insight */}
                  {(() => {
                    const majorCanons = result.cards
                      .map((dc) => lookupThothPollackMajor(dc.name))
                      .filter((x): x is NonNullable<typeof x> => Boolean(x))
                      .filter((v, i, arr) => arr.findIndex((a) => a.ruleId === v.ruleId) === i)
                      .slice(0, 3);
                    if (majorCanons.length === 0) return null;
                    return (
                      <div className="surface-elevated rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-2">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-serif-editorial font-semibold tone-gold">
                            《托特塔羅之書》×《七十八度的智慧》大阿爾克那深層對照（本陣出現 {majorCanons.length} 張）
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                          {majorCanons.map((mc) => (
                            <div key={mc.ruleId} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                              <div className="flex items-center justify-between gap-1.5 flex-wrap">
                                <span className="font-bold text-[var(--text-main)]">{mc.waiteNameZh}</span>
                                <span className="text-[length:var(--type-meta)] font-mono pill-gold px-1.5 py-0.5 rounded-md font-semibold">{mc.pollackArc}</span>
                              </div>
                              <div className="text-[length:var(--type-meta)] tone-indigo font-medium">{mc.thothTitle} · {mc.hermeticAttribution}</div>
                              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{mc.pollackWisdom}</p>
                              <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                                <strong className="tone-jade">轉化建議：</strong>{mc.modernAction}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Modern Analytical Tarot (Mary K. Greer × Benebell Wen) */}
                  {(() => {
                    const modernTarot = findTarotModernInsights(
                      result.cards.map((c) => c.name),
                      result.cards.some((c) => c.isReversed),
                      2
                    );
                    return (
                      <div className="surface-elevated rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-2">
                        <div className="text-xs font-serif-editorial font-semibold tone-indigo">
                          當代分析式塔羅（Mary K. Greer × Benebell Wen）實戰視角
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                          {modernTarot.map((mt) => (
                            <div key={mt.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                              <div className="flex items-center justify-between gap-1.5 flex-wrap">
                                <span className="font-bold text-[var(--text-main)]">{mt.title}</span>
                                <span className="text-[length:var(--type-meta)] font-mono pill-indigo px-1.5 py-0.5 rounded-md font-semibold">{mt.category}</span>
                              </div>
                              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{mt.analyticFramework}</p>
                              <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                                <strong className="tone-jade">行動提示：</strong>{mt.actionPrompt}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Compact Bridge to Dedicated Kabbalah Tree of Life Tab */}
                  {liveKabbalahReport && (
                    <div className="surface-elevated rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="text-xs font-semibold tone-brand flex items-center gap-1.5 flex-wrap">
                          <Compass className="w-3.5 h-3.5 shrink-0" />
                          <span>卡巴拉生命之樹・本陣能量解碼</span>
                          <span className="pill-brand text-[length:var(--type-meta)]">
                            {liveKabbalahReport.dominantWorld.zhName} · {liveKabbalahReport.flowRoute.label}
                          </span>
                        </div>
                        <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                          {liveKabbalahReport.dominantPillarVerdict}；{liveKabbalahReport.lurianic.phaseTitle}。
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          type="button"
                          onClick={() => setReadingTab("kabbalah")}
                          className="px-3 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
                        >
                          查看生命之樹分頁 →
                        </button>
                        {onOpenKabbalah && (
                          <button
                            type="button"
                            onClick={onOpenKabbalah}
                            className="px-2.5 py-1.5 rounded-lg btn-secondary text-xs font-semibold cursor-pointer"
                          >
                            對照本命 →
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Personal Tarot Reflection Journal (Auto-Saved per Reading) */}
                  <div className="rounded-xl p-4 surface-card border border-[var(--border-strong)]/60 text-[13px] leading-[1.8] space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="font-serif-editorial font-bold tone-cinnabar flex items-center gap-1.5">
                        <PenLine className="w-3.5 h-3.5" />
                        歸還主權・占卜當下覺察筆記
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                          自動保存在本機歷史紀錄，方便日後回顧對照
                        </span>
                      </div>
                    </div>
                    {(result.journalPrompts && result.journalPrompts.length > 0
                      ? result.journalPrompts
                      : result.reflectionPrompt
                      ? [result.reflectionPrompt]
                      : []
                    ).length > 0 && (
                      <div className="space-y-1">
                        {(result.journalPrompts && result.journalPrompts.length > 0
                          ? result.journalPrompts
                          : result.reflectionPrompt
                          ? [result.reflectionPrompt]
                          : []
                        ).map((jp, idx) => (
                          <div
                            key={idx}
                            className="text-[length:var(--type-meta)] text-[var(--text-main)]/90 px-2.5 py-1.5 rounded-lg surface-elevated"
                          >
                            ▸ {jp}
                          </div>
                        ))}
                      </div>
                    )}
                    <textarea
                      rows={2}
                      value={journalNote}
                      onChange={(e) => handleSaveJournalNote(e.target.value)}
                      placeholder="寫下你看到這副牌陣的第一直覺、觸動你的畫面細節，或決定在 48 小時內執行的第一步…"
                      className="w-full rounded-xl px-3 py-2 text-xs surface-elevated border border-[var(--border-subtle)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)] resize-y"
                    />
                  </div>
                </div>
              )}

              {/* READING TABS: Elements, Narrative & Hidden Auxiliary Cards */}
              {(readingTab === "elements" ||
                readingTab === "narrative" ||
                readingTab === "hidden") && (
                <TarotReadingTabs
                  readingTab={readingTab}
                  result={result}
                  onOpenPictorialTab={() => setReadingTab("pictorial")}
                  onOpenLightbox={setLightboxCard}
                />
              )}
            </section>
          )}
        </div>
      )}

      <TarotPhysicalDeckModal
        open={showPhysicalModal}
        onOpenChange={setShowPhysicalModal}
        spreadId={spreadId}
        spreadName={activeSpreadMeta.name}
        positions={activeSpreadMeta.positions}
        questionDisplay={question.trim() || SAMPLE_TAROT_QUESTIONS[0]}
        manualSlots={manualSlots}
        onChangeSlots={setManualSlots}
        submitting={submittingManual}
        onSubmit={submitPhysicalDeck}
      />

      <TarotDeckAtlasModal
        open={showDeckAtlasModal}
        onOpenChange={setShowDeckAtlasModal}
        onOpenLightbox={(c) => setLightboxCard(c)}
      />


      <TarotLineageDialog
        open={showLineageDialog}
        onOpenChange={setShowLineageDialog}
      />

      {/* Full-Size Art Appreciation Lightbox (Portaled directly to document.body — zero transform trap!) */}
      {mounted &&
        lightboxCard &&
        createPortal(
          <div
            className="fixed inset-0 z-[95] bg-black/84 backdrop-blur-md flex items-center justify-center p-4 animate-scroll-reveal"
            onClick={() => setLightboxCard(null)}
            role="dialog"
            aria-modal="true"
            aria-label="塔羅牌原畫鑑賞"
          >
            <div
              className="relative max-w-sm w-full space-y-3 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxCard(null)}
                className="absolute -top-11 right-0 p-2 rounded-full bg-white/15 text-[#fbf9f4] hover:bg-white/25 cursor-pointer"
                aria-label="關閉大圖鑑賞"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="rounded-2xl overflow-hidden border-2 border-[#dfc79a] bg-[#181714]">
                <img
                  src={lightboxCard.src}
                  alt={lightboxCard.title}
                  className={`w-full aspect-[100/171] object-cover bg-[#0e0d0b] ${lightboxCard.isReversed ? "rotate-180" : ""}`} loading="lazy" decoding="async" />
              </div>
              <div className="space-y-0.5">
                <div className="font-serif-editorial font-bold text-lg text-[#ece7de] tracking-wider">
                  {lightboxCard.title}
                </div>
                <div className="text-xs text-[#e5cfa4]">{lightboxCard.subtitle}</div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}


/**
 * Host Entry Point for mingli-studio ("塔羅" tab & /tarot route).
 * Renders the full 5-tab GENSHU | TAROT App Shell with optional host natal bridge.
 */
export function TarotPanel({
  natalTarot,
  natalChart,
  targetYear,
  userXiYong,
  onOpenKabbalah,
  onOpenNatal,
}: {
  natalTarot?: NatalTarotSummary;
  natalChart?: NatalChartResult;
  targetYear?: number;
  userXiYong?: ElementName[];
  onOpenKabbalah?: () => void;
  onOpenNatal?: () => void;
}) {
  return (
    <div className="space-y-4">
      <TarotAppShell
        mode="embedded"
        initialTab="divination"
        hostBridge={{
          natalTarot,
          natalChart,
          targetYear,
          userXiYong,
          onOpenKabbalah,
          onOpenNatal,
        }}
      />
      <div className="max-w-6xl mx-auto px-4 pb-6">
        <MultiSchoolCompareCard system="tarot" />
      </div>
    </div>
  );
}
