"use client";

import { SongFolioRunningLine } from "@/components/common/EditorialPrimitives";
import { ResultShareBar } from "@/components/common/ResultShareBar";
import { warningSentence } from "@/lib/data/narrativeDiversificationDB";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { readUrlSubTab, syncUrlSubTab } from "@/lib/urlSync";
import {
  computeMovingLineTransformation,
  getHexagramByBinary,
  getHexagramByKingWen,
  getHexagramByTrigrams,
  ICHING_64_LIST,
  matchHexagramBySixLinePattern,
  parseSixLineDetailed,
  TRIGRAM_BY_KEY,
  type BaguaKey,
  type SixLineSlot,
} from "@/lib/data/iching64Hexagrams";
import {
  getHexagramYaoCi,
  getYongJiuYongLiu,
  ICHING_384_YAOCI_DB,
  YONG_JIU_YONG_LIU_DB,
  type HexagramYaoCiEntry,
} from "@/lib/data/iching384YaoCiDB";
import { computeIChingFourTransforms } from "@/lib/data/ichingTransformDB";
import {
  castMeihuaByNumbers,
  castMeihuaByText,
  castMeihuaByTime,
  evaluateMeihuaHexagram,
  type MeihuaReadingResult,
} from "@/lib/engines/meihuaTiYongEngine";
import { analyzeHexagramStructure, computeJingFangPalaceMeta } from "@/lib/engines/ichingStructureEngine";
import {
  CoinCastAndZhuxiModal,
  HexagramDeepReadModal,
  MeihuaReportModal,
  TenWingsReaderModal,
  TrigramEncyclopediaModal,
  type TenWingsTabKey,
} from "@/components/panels/iching/IchingReadingModals";
import { MeihuaYishuStudio } from "@/components/panels/iching/MeihuaYishuStudio";
import type { BaguaArrangement } from "@/components/panels/iching/BaguaCompassSvg";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { LiuYaoPanel, type LiuYaoHandoffPayload } from "@/components/panels/LiuYaoPanel";
import { HeluoLishuStudioTab } from "@/components/panels/iching/HeluoLishuStudioTab";
import {
  ICHING_RECORDS_STORAGE_KEY,
  ICHING_TAB_GUIDES,
  MEIHUA_HISTORY_STORAGE_KEY,
  MEIHUA_SAMPLE_QUESTIONS,
  type HexagramDossierTab,
  type HexagramFinderMode,
  type IchingHandoffPayload,
  type IchingStudioTab,
  type SavedIchingRecord,
} from "@/components/panels/iching/IchingStudioShared";
import { IchingBaguaCompassTab } from "@/components/panels/iching/IchingBaguaCompassTab";
import { IchingHexagramQueryBar } from "@/components/panels/iching/IchingHexagramQueryBar";
import { IchingHexagramMatrix } from "@/components/panels/iching/IchingHexagramMatrix";
import { IchingHexagramDossier } from "@/components/panels/iching/IchingHexagramDossier";
import {
  BookOpen,
  ChevronDown,
  Coins,
  Compass,
  HelpCircle,
  Layers,
  Sparkles,
} from "lucide-react";

export type { IchingHandoffPayload, IchingStudioTab };

export interface IchingBaguaStudioPageProps {
  analysis?: UnifiedAnalysisResponse | null;
  userGender?: "male" | "female";
  initialTab?: IchingStudioTab;
  onOpenLiuyao?: () => void;
  onSendToLiuyao?: (coinSums: (6 | 7 | 8 | 9)[], question?: string) => void;
  pendingInspect?: IchingHandoffPayload | null;
  onConsumeInspect?: () => void;
  pendingLiuyaoCast?: LiuYaoHandoffPayload | null;
  onConsumePendingLiuyaoCast?: () => void;
}

export function IchingBaguaStudioPage({
  analysis,
  userGender = "male",
  initialTab = "liuyao",
  onOpenLiuyao,
  onSendToLiuyao,
  pendingInspect,
  onConsumeInspect,
  pendingLiuyaoCast,
  onConsumePendingLiuyaoCast,
}: IchingBaguaStudioPageProps) {
  const [activeTab, setActiveTabState] = useState<IchingStudioTab>(() =>
    readUrlSubTab(["liuyao", "heluo", "meihua", "hexagrams", "bagua"] as const, initialTab)
  );
  const [showMethodCompare, setShowMethodCompare] = useState(false);
  const [finderMode, setFinderMode] = useState<HexagramFinderMode>("none");
  const [upperQuickFilter, setUpperQuickFilter] = useState<BaguaKey | "all">("all");
  const [lowerQuickFilter, setLowerQuickFilter] = useState<BaguaKey | "all">("all");
  const [dossierTab, setDossierTab] = useState<HexagramDossierTab>("classics");
  const [localLiuyaoCast, setLocalLiuyaoCast] = useState<LiuYaoHandoffPayload | null>(null);
  const dossierRef = useRef<HTMLDivElement | null>(null);

  const scrollToDossierOnMobile = () => {
    if (typeof window !== "undefined" && window.innerWidth < 1024 && dossierRef.current) {
      dossierRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    if (initialTab === "liuyao") {
      setActiveTabState("liuyao");
    }
  }, [initialTab]);

  useEffect(() => {
    if (pendingLiuyaoCast && pendingLiuyaoCast.coinSums.length === 6) {
      setActiveTabState("liuyao");
    }
  }, [pendingLiuyaoCast]);

  const setActiveTab = (next: IchingStudioTab) => {
    setActiveTabState(next);
    syncUrlSubTab(next === "liuyao" ? null : next);
  };

  // Tab 1: Bagua Compass & Interactive Trigram Combiner (Synced 1:1 with selectedKingWen)
  const [arrangement, setArrangement] = useState<BaguaArrangement>("xiantian");
  const [selectedTrigram, setSelectedTrigram] = useState<BaguaKey>("乾");
  const [upperTrigram, setUpperTrigram] = useState<BaguaKey>("乾");
  const [lowerTrigram, setLowerTrigram] = useState<BaguaKey>("乾");

  // Tab 2: 64-Hexagram Complete Classic Explorer + Interactive 6-Line Search
  const [selectedKingWen, setSelectedKingWen] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sectionFilter, setSectionFilter] = useState<"all" | "上經" | "下經">("all");
  const [palaceFilter, setPalaceFilter] = useState<"all" | BaguaKey>("all");
  const [sixLineSlots, setSixLineSlots] = useState<SixLineSlot[]>(["*", "*", "*", "*", "*", "*"]);
  const [movingMask, setMovingMask] = useState<boolean[]>([false, false, false, false, false, false]);
  const [sixLineInputOrder, setSixLineInputOrder] = useState<"bottom-to-top" | "top-to-bottom">("bottom-to-top");
  const [recordNote, setRecordNote] = useState("");
  const [savedRecords, setSavedRecords] = useState<SavedIchingRecord[]>([]);

  // Modals (Unified AppDialog popups for focused reading & coin casting)
  const [hexModalOpen, setHexModalOpen] = useState(false);
  const [trigramModalOpen, setTrigramModalOpen] = useState(false);
  const [coinModalOpen, setCoinModalOpen] = useState(false);
  const [tenWingsModalOpen, setTenWingsModalOpen] = useState(false);
  const [tenWingsInitialTab, setTenWingsInitialTab] = useState<TenWingsTabKey>("xici-shang");
  const [tenWingsFocusTrigram, setTenWingsFocusTrigram] = useState<BaguaKey | null>(null);
  const [matrixOrder, setMatrixOrder] = useState<"kingwen" | "bagong">("kingwen");
  const [coinModalTab, setCoinModalTab] = useState<"coins" | "zhuxi">("coins");
  const [meihuaModalOpen, setMeihuaModalOpen] = useState(false);

  // Tab 3: Meihua Yishu Casting Lab
  const [meihuaMode, setMeihuaMode] = useState<"time" | "number" | "text" | "manual">("time");
  const [meihuaQuestion, setMeihuaQuestion] = useState("");
  const [meihuaTextPhrase, setMeihuaTextPhrase] = useState("GENSHU 玄樞");
  const [numA, setNumA] = useState("18");
  const [numB, setNumB] = useState("27");
  const [numC, setNumC] = useState("");
  const [manualUpper, setManualUpper] = useState<BaguaKey>("離");
  const [manualLower, setManualLower] = useState<BaguaKey>("坤");
  const [manualMoving, setManualMoving] = useState<number>(5);
  const [meihuaResult, setMeihuaResult] = useState<MeihuaReadingResult>(() =>
    castMeihuaByTime(new Date(), "當前階段局勢與行動參考")
  );
  const [meihuaHistory, setMeihuaHistory] = useState<MeihuaReadingResult[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(MEIHUA_HISTORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setMeihuaHistory(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const selectedTrigramEntry = TRIGRAM_BY_KEY[selectedTrigram];
  const combinedHex = useMemo(
    () => getHexagramByTrigrams(upperTrigram, lowerTrigram),
    [upperTrigram, lowerTrigram]
  );

  const activeHex = useMemo(
    () => getHexagramByKingWen(selectedKingWen),
    [selectedKingWen]
  );
  const activeTransforms = useMemo(
    () => computeIChingFourTransforms(activeHex.binary),
    [activeHex.binary]
  );
  const activeStructure = useMemo(
    () => analyzeHexagramStructure(activeHex.kingWen),
    [activeHex.kingWen]
  );

  // Bidirectional sync between 64-Hexagram Canon (selectedKingWen) and Bagua Compass (upper/lowerTrigram)
  const selectHexagramWithSync = (kw: number) => {
    const h = getHexagramByKingWen(kw);
    setSelectedKingWen(h.kingWen);
    setUpperTrigram(h.upperTrigram);
    setLowerTrigram(h.lowerTrigram);
    setSelectedTrigram(h.upperTrigram);
  };

  const handleSetUpperTrigram = (nextUpper: BaguaKey) => {
    setUpperTrigram(nextUpper);
    const nextHex = getHexagramByTrigrams(nextUpper, lowerTrigram);
    setSelectedKingWen(nextHex.kingWen);
  };

  const handleSetLowerTrigram = (nextLower: BaguaKey) => {
    setLowerTrigram(nextLower);
    const nextHex = getHexagramByTrigrams(upperTrigram, nextLower);
    setSelectedKingWen(nextHex.kingWen);
  };

  const handleSwapUpperLower = () => {
    const nextUpper = lowerTrigram;
    const nextLower = upperTrigram;
    setUpperTrigram(nextUpper);
    setLowerTrigram(nextLower);
    const nextHex = getHexagramByTrigrams(nextUpper, nextLower);
    setSelectedKingWen(nextHex.kingWen);
  };

  const handleOpenShuoGuaModal = (focusTrigram?: BaguaKey) => {
    setTenWingsInitialTab("shuogua");
    setTenWingsFocusTrigram(focusTrigram ?? selectedTrigram);
    setTenWingsModalOpen(true);
  };

  const handleInspectTrigramInCompass = (key: BaguaKey) => {
    setUpperTrigram(activeHex.upperTrigram);
    setLowerTrigram(activeHex.lowerTrigram);
    setSelectedTrigram(key);
    setActiveTab("bagua");
  };

  const handleJumpToHexagramArchive = (kw: number) => {
    setSearchQuery("");
    setSectionFilter("all");
    setUpperQuickFilter("all");
    setLowerQuickFilter("all");
    setPalaceFilter("all");
    setSixLineSlots(["*", "*", "*", "*", "*", "*"]);
    selectHexagramWithSync(kw);
    setDossierTab("classics");
    setActiveTab("hexagrams");
  };

  // Load saved 6-line moving-line records safely on client
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ICHING_RECORDS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedRecords(parsed);
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const persistRecords = (next: SavedIchingRecord[]) => {
    setSavedRecords(next);
    try {
      window.localStorage.setItem(ICHING_RECORDS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const parsedTextDetailed = useMemo(
    () => parseSixLineDetailed(searchQuery, sixLineInputOrder),
    [searchQuery, sixLineInputOrder]
  );
  const parsedTextSixLines = parsedTextDetailed ? parsedTextDetailed.slots : null;

  const hasVisualSixLineFilter = sixLineSlots.some((slot) => slot !== "*");
  const hasAnyMovingLine = movingMask.some(Boolean);

  const effectiveSixLinePattern: SixLineSlot[] | null = useMemo(() => {
    if (parsedTextSixLines) return parsedTextSixLines;
    if (hasVisualSixLineFilter) return sixLineSlots;
    return null;
  }, [parsedTextSixLines, hasVisualSixLineFilter, sixLineSlots]);

  const effectiveMovingMask: boolean[] = useMemo(() => {
    if (parsedTextDetailed?.hasMovingFromInput) return parsedTextDetailed.movingMask;
    return movingMask;
  }, [parsedTextDetailed, movingMask]);

  const activeMovingTransform = useMemo(
    () => computeMovingLineTransformation(activeHex.binary, effectiveMovingMask),
    [activeHex.binary, effectiveMovingMask]
  );

  const toggleMovingAt = (idx: number) => {
    setDossierTab("moving");
    if (parsedTextDetailed?.hasMovingFromInput) {
      const synced = [...parsedTextDetailed.movingMask];
      synced[idx] = !synced[idx];
      setMovingMask(synced);
      setSixLineSlots(parsedTextDetailed.slots);
      setSearchQuery("");
      return;
    }
    setMovingMask((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleSaveCurrentRecord = () => {
    const rec: SavedIchingRecord = {
      id: `iching-${Date.now()}`,
      createdAt: new Date().toLocaleString("zh-TW", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      baseKingWen: activeHex.kingWen,
      binary: activeHex.binary,
      movingLines: activeMovingTransform.movingLines,
      transformedKingWen: activeMovingTransform.transformedHex.kingWen,
      note:
        recordNote.trim() ||
        `${activeHex.name}${
          activeMovingTransform.movingLines.length > 0
            ? `（第 ${activeMovingTransform.movingLines.join("、")} 爻變）`
            : "（靜卦）"
        }`,
    };
    persistRecords([rec, ...savedRecords].slice(0, 30));
    setRecordNote("");
  };

  const handleRestoreRecord = (rec: SavedIchingRecord) => {
    setSearchQuery("");
    setSelectedKingWen(rec.baseKingWen);
    setSixLineSlots(rec.binary.split("") as SixLineSlot[]);
    setMovingMask([1, 2, 3, 4, 5, 6].map((line) => rec.movingLines.includes(line)));
  };

  const handleDeleteRecord = (id: string) => {
    persistRecords(savedRecords.filter((r) => r.id !== id));
  };

  const { filteredHexagrams, matchedYaoByKingWen } = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const yaoMatches: Record<number, HexagramYaoCiEntry[]> = {};
    const list = ICHING_64_LIST.filter((h) => {
      if (sectionFilter !== "all" && h.section !== sectionFilter) return false;
      if (upperQuickFilter !== "all" && h.upperTrigram !== upperQuickFilter) return false;
      if (lowerQuickFilter !== "all" && h.lowerTrigram !== lowerQuickFilter) return false;
      if (palaceFilter !== "all" && h.palace !== palaceFilter) return false;
      if (effectiveSixLinePattern) {
        if (!matchHexagramBySixLinePattern(h.binary, effectiveSixLinePattern)) return false;
        if (parsedTextSixLines) return true;
      }
      if (!q) return true;
      const yaoList = ICHING_384_YAOCI_DB[h.kingWen] ?? [];
      const hitYao = yaoList.filter(
        (y) => y.text.toLowerCase().includes(q) || y.xiaoXiang.toLowerCase().includes(q)
      );
      if (hitYao.length > 0) {
        yaoMatches[h.kingWen] = hitYao;
      }
      const yongEntry =
        h.kingWen === 1 ? YONG_JIU_YONG_LIU_DB[1] : h.kingWen === 2 ? YONG_JIU_YONG_LIU_DB[2] : null;
      const hitYong = yongEntry
        ? `${yongEntry.title} ${yongEntry.text} ${yongEntry.xiaoXiang}`.toLowerCase().includes(q)
        : false;
      const hay = `${h.kingWen} ${h.name} ${h.shortName} ${h.pinyin} ${h.binary} ${h.guaCi} ${h.xiangZhuan} ${h.plainMeaning} ${h.keywords.join(" ")}`.toLowerCase();
      return hay.includes(q) || hitYao.length > 0 || hitYong;
    });
    const sortedList =
      matrixOrder === "bagong"
        ? [...list].sort((a, b) => {
            const palaceSeq = ["乾", "兌", "離", "震", "巽", "坎", "艮", "坤"];
            const ma = computeJingFangPalaceMeta(a.binary);
            const mb = computeJingFangPalaceMeta(b.binary);
            const pa = palaceSeq.indexOf(ma.palace) * 8 + ma.rankIndex;
            const pb = palaceSeq.indexOf(mb.palace) * 8 + mb.rankIndex;
            return pa - pb;
          })
        : list;
    return { filteredHexagrams: sortedList, matchedYaoByKingWen: yaoMatches };
  }, [
    searchQuery,
    sectionFilter,
    upperQuickFilter,
    lowerQuickFilter,
    palaceFilter,
    effectiveSixLinePattern,
    parsedTextSixLines,
    matrixOrder,
  ]);

  const activeYaoCiList = useMemo(() => getHexagramYaoCi(activeHex.kingWen), [activeHex.kingWen]);
  const activeYongEntry = useMemo(() => getYongJiuYongLiu(activeHex.kingWen), [activeHex.kingWen]);

  // Auto-select exact hexagram when 6-line search or Upper×Lower filter pinpoints a unique match
  useEffect(() => {
    if (
      (effectiveSixLinePattern || (upperQuickFilter !== "all" && lowerQuickFilter !== "all")) &&
      filteredHexagrams.length === 1
    ) {
      selectHexagramWithSync(filteredHexagrams[0].kingWen);
    }
  }, [effectiveSixLinePattern, upperQuickFilter, lowerQuickFilter, filteredHexagrams]);

  // Consume bidirectional handoff from LiuYaoPanel (restore exact 6 lines + moving lines)
  useEffect(() => {
    if (!pendingInspect || pendingInspect.binary.length !== 6) return;
    const targetHex = getHexagramByBinary(pendingInspect.binary);
    setActiveTab("hexagrams");
    setSearchQuery("");
    selectHexagramWithSync(targetHex.kingWen);
    setSixLineSlots(pendingInspect.binary.split("") as SixLineSlot[]);
    setMovingMask([1, 2, 3, 4, 5, 6].map((l) => pendingInspect.movingLines.includes(l)));
    if (pendingInspect.movingLines.length > 0) setDossierTab("moving");
    if (pendingInspect.openModal) {
      setHexModalOpen(true);
    }
    onConsumeInspect?.();
  }, [pendingInspect, onConsumeInspect]);

  const openHexagramModal = (kingWen: number, options?: { resetMoving?: boolean }) => {
    selectHexagramWithSync(kingWen);
    if (options?.resetMoving) {
      setMovingMask([false, false, false, false, false, false]);
      setSearchQuery("");
    }
    setHexModalOpen(true);
  };

  const handleBridgeToLiuyao = (binary: string, mask: boolean[]) => {
    const coinSums = [0, 1, 2, 3, 4, 5].map((i) =>
      binary[i] === "1" ? (mask[i] ? 9 : 7) : mask[i] ? 6 : 8
    ) as (6 | 7 | 8 | 9)[];
    const q = recordNote.trim() || `${activeHex.name}・六爻納甲驗證`;
    setLocalLiuyaoCast({ coinSums, question: q });
    setActiveTab("liuyao");
    if (onSendToLiuyao) {
      onSendToLiuyao(coinSums, q);
    } else if (onOpenLiuyao) {
      onOpenLiuyao();
    }
  };

  const handleOpenHexagramFromLiuyao = (
    binary: string,
    movingLines: number[],
    openModal?: boolean
  ) => {
    if (binary.length !== 6) return;
    const targetHex = getHexagramByBinary(binary);
    setActiveTab("hexagrams");
    setSearchQuery("");
    selectHexagramWithSync(targetHex.kingWen);
    setSixLineSlots(binary.split("") as SixLineSlot[]);
    setMovingMask([1, 2, 3, 4, 5, 6].map((l) => movingLines.includes(l)));
    if (openModal) {
      setHexModalOpen(true);
    }
  };

  const handleRunMeihua = () => {
    let nextRes: MeihuaReadingResult;
    if (meihuaMode === "time") {
      nextRes = castMeihuaByTime(new Date(), meihuaQuestion);
    } else if (meihuaMode === "number") {
      const a = Number(numA) || 1;
      const b = Number(numB) || 1;
      const c = numC.trim() ? Number(numC) : undefined;
      nextRes = castMeihuaByNumbers(a, b, c, meihuaQuestion);
    } else if (meihuaMode === "text") {
      nextRes = castMeihuaByText(meihuaTextPhrase, meihuaQuestion);
    } else {
      nextRes = evaluateMeihuaHexagram({
        upper: manualUpper,
        lower: manualLower,
        movingLine: manualMoving,
        method: "manual",
        methodLabel: "自選上下卦・動爻推演",
        formulaNote: `上卦 ${manualUpper} × 下卦 ${manualLower} · 第 ${manualMoving} 爻動`,
        question: meihuaQuestion,
      });
    }
    setMeihuaResult(nextRes);
    setMeihuaHistory((prev) => {
      const updated = [nextRes, ...prev].slice(0, 15);
      try {
        window.localStorage.setItem(MEIHUA_HISTORY_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Unified Song-Edition Zhouyi & Divination Studio Masthead (卷七・周易八卦) */}
      <section className="relative antique-frame archival-corner-frame rounded-[3px] p-4 sm:p-6 space-y-3.5 overflow-hidden">
        <div className="song-hero-glaze" aria-hidden="true" />
        <CelestialArchivalBackdrop align="right" motif="sumi" />
        <div
          className="hidden sm:flex items-center justify-center absolute top-5 right-5 pointer-events-none select-none song-folio-watermark"
          aria-hidden="true"
        >
          <BrandEmblem size={42} variant="outline" className="!bg-transparent border-[var(--accent-gold)]/35" />
        </div>
        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3 sm:pr-12">
          <div className="space-y-1.5 min-w-0">
            <SongFolioRunningLine label="卷七・周易八卦" />
            <h2 className="folio-title">
              東方易占整合工坊
            </h2>
            <div className="text-[11.5px] text-[var(--text-muted)]">
              六爻納甲 · 河洛理數 · 梅花易數 · 64 卦全典 · 八卦羅盤
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowMethodCompare((v) => !v)}
            className="btn-ghost-utility rounded-[4px] px-2.5 py-1.5 text-[11.5px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5 tone-gold" />
            <span>{showMethodCompare ? "收合五法定位" : "怎麼選？五大體系對照"}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${
                showMethodCompare ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* 5 Intent-Driven Zero-Hidden Studio Tabs (All 5 Features Always Visible on Mobile & Desktop) */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5 p-1 rounded-[3px] segmented-track text-xs"
          role="tablist"
          aria-label="周易占卜與六爻專館分頁"
        >
          {(
            [
              ["liuyao", "京房六爻・大六壬", "問具體事・成敗應期", Coins],
              ["heluo", "河洛理數・命卦", "八字轉卦・先後天大運", Layers],
              ["meihua", "梅花易數・體用", "靈感起卦・快速看勢", Sparkles],
              ["hexagrams", "64 卦全典・變爻", "384 爻辭・朱熹變爻", BookOpen],
              ["bagua", "先後天八卦羅盤", "基礎意象・手動組卦", Compass],
            ] as const
          ).map(([k, lbl, sub, Icon], idx) => {
            const active = activeTab === k;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(k)}
                className={`${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                } min-h-[46px] px-2.5 sm:px-3 py-2 rounded-[4px] flex flex-col items-start lg:items-center justify-center gap-0.5 cursor-pointer transition-all text-left lg:text-center ${
                  active
                    ? "btn-imperial"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)]/60"
                }`}
              >
                <span className="font-bold inline-flex items-center gap-1.5 leading-tight">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{lbl}</span>
                </span>
                <span
                  className={`text-xs leading-tight ${
                    active ? "opacity-85" : "text-[var(--text-muted)]"
                  }`}
                >
                  {sub}
                </span>
              </button>
            );
          })}
        </div>

        {showMethodCompare && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 pt-2 border-t border-[var(--border-subtle)]">
            {(["liuyao", "heluo", "meihua", "hexagrams", "bagua"] as const).map((tabKey) => {
              const g = ICHING_TAB_GUIDES[tabKey];
              const isCurrent = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`text-left rounded-[4px] p-2.5 border transition-colors cursor-pointer space-y-1 ${
                    isCurrent
                      ? "bg-[var(--bg-card)] border-[var(--accent-brand)]"
                      : "bg-[var(--bg-card)]/75 border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-[12px] text-[var(--text-main)]">
                      {g.title}
                    </span>
                    {isCurrent && (
                      <span className="text-[11.5px] font-semibold text-[var(--accent-brand)]">
                        檢視中
                      </span>
                    )}
                  </div>
                  <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                    {g.bestFor}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {g.difference}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>
      <p className="curator-note text-xs">{warningSentence("iching", String(selectedKingWen))}</p>
      <ResultShareBar title="GENSHU 易經" conclusion={`目前檢視第 ${selectedKingWen} 卦，詳見頁面卦辭與變爻解析。`} />

      {/* TAB 0: Jing Fang LiuYao & Da Liu Ren Practical Divination */}
      {activeTab === "liuyao" && (
        <div className="animate-tab-enter">
          <LiuYaoPanel
            pendingCast={localLiuyaoCast ?? pendingLiuyaoCast}
            onConsumePendingCast={() => {
              setLocalLiuyaoCast(null);
              onConsumePendingLiuyaoCast?.();
            }}
            onOpenIching={handleOpenHexagramFromLiuyao}
          />
        </div>
      )}

      {/* TAB 0.5: Heluo Lishu (河洛理數) Natal Xiantian / Houtian Hexagram & Dayun */}
      {activeTab === "heluo" && (
        <HeluoLishuStudioTab
          analysis={analysis}
          userGender={userGender}
          onInspectHexagram={(kw) => openHexagramModal(kw, { resetMoving: true })}
        />
      )}

      {/* TAB 1: Interactive Xiantian / Houtian Bagua Compass + Live Trigram Combiner */}
      {activeTab === "bagua" && (
        <IchingBaguaCompassTab
          arrangement={arrangement}
          setArrangement={setArrangement}
          selectedTrigram={selectedTrigram}
          setSelectedTrigram={setSelectedTrigram}
          selectedTrigramEntry={selectedTrigramEntry}
          upperTrigram={upperTrigram}
          setUpperTrigram={handleSetUpperTrigram}
          lowerTrigram={lowerTrigram}
          setLowerTrigram={handleSetLowerTrigram}
          onSwapUpperLower={handleSwapUpperLower}
          combinedHex={combinedHex}
          onOpenTrigramModal={() => setTrigramModalOpen(true)}
          onOpenShuoGuaModal={handleOpenShuoGuaModal}
          onOpenHexagramModal={(kw) => openHexagramModal(kw)}
          onJumpToHexagramArchive={handleJumpToHexagramArchive}
        />
      )}

      {/* TAB 2: Complete 64-Hexagram Classical Archive & Zhu Xi Moving-Line Studio */}
      {activeTab === "hexagrams" && (
        <div className="space-y-4 animate-tab-enter">
          <IchingHexagramQueryBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            filteredCount={filteredHexagrams.length}
            sectionFilter={sectionFilter}
            setSectionFilter={setSectionFilter}
            finderMode={finderMode}
            setFinderMode={setFinderMode}
            upperQuickFilter={upperQuickFilter}
            setUpperQuickFilter={setUpperQuickFilter}
            lowerQuickFilter={lowerQuickFilter}
            setLowerQuickFilter={setLowerQuickFilter}
            palaceFilter={palaceFilter}
            setPalaceFilter={setPalaceFilter}
            sixLineSlots={sixLineSlots}
            setSixLineSlots={setSixLineSlots}
            hasVisualSixLineFilter={hasVisualSixLineFilter}
            sixLineInputOrder={sixLineInputOrder}
            setSixLineInputOrder={setSixLineInputOrder}
            parsedTextSixLines={parsedTextSixLines}
            arrangement={arrangement}
            setArrangement={setArrangement}
            activeHex={activeHex}
            onCompassSetUpper={(key) => {
              handleSetUpperTrigram(key);
              setSelectedTrigram(key);
            }}
            onCompassSetLower={(key) => {
              handleSetLowerTrigram(key);
              setSelectedTrigram(key);
            }}
            onCompassSwap={handleSwapUpperLower}
            onOpenFullCompassTab={() => setActiveTab("bagua")}
            onOpenCoinModal={(tab) => {
              setCoinModalTab(tab);
              setCoinModalOpen(true);
            }}
            onOpenTenWingsModal={() => {
              setTenWingsInitialTab("xici-shang");
              setTenWingsFocusTrigram(null);
              setTenWingsModalOpen(true);
            }}
            onSwitchToMovingDossier={() => setDossierTab("moving")}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <IchingHexagramMatrix
              filteredHexagrams={filteredHexagrams}
              matchedYaoByKingWen={matchedYaoByKingWen}
              activeHex={activeHex}
              palaceFilter={palaceFilter}
              setPalaceFilter={setPalaceFilter}
              matrixOrder={matrixOrder}
              setMatrixOrder={setMatrixOrder}
              onSelectKingWen={(kw) => {
                selectHexagramWithSync(kw);
                scrollToDossierOnMobile();
              }}
              onOpenHexagramModal={(kw) => openHexagramModal(kw)}
              onResetAllFilters={() => {
                setSearchQuery("");
                setSectionFilter("all");
                setUpperQuickFilter("all");
                setLowerQuickFilter("all");
                setPalaceFilter("all");
                setSixLineSlots(["*", "*", "*", "*", "*", "*"]);
                setMovingMask([false, false, false, false, false, false]);
              }}
            />

            <div ref={dossierRef} className="lg:col-span-8 scroll-mt-4">
              <IchingHexagramDossier
              activeHex={activeHex}
              activeStructure={activeStructure}
              activeTransforms={activeTransforms}
              activeMovingTransform={activeMovingTransform}
              activeYaoCiList={activeYaoCiList}
              activeYongEntry={activeYongEntry}
              effectiveMovingMask={effectiveMovingMask}
              hasAnyMovingLine={hasAnyMovingLine}
              searchQuery={searchQuery}
              dossierTab={dossierTab}
              setDossierTab={setDossierTab}
              recordNote={recordNote}
              setRecordNote={setRecordNote}
              savedRecords={savedRecords}
              canBridgeToLiuyao={Boolean(onSendToLiuyao || onOpenLiuyao)}
              onToggleMovingAt={toggleMovingAt}
              onClearMoving={() => setMovingMask([false, false, false, false, false, false])}
              onOpenHexagramModal={openHexagramModal}
              onOpenActiveHexModal={() => setHexModalOpen(true)}
              onBridgeToLiuyao={handleBridgeToLiuyao}
              onSaveCurrentRecord={handleSaveCurrentRecord}
              onRestoreRecord={handleRestoreRecord}
              onDeleteRecord={handleDeleteRecord}
              onInspectTrigramInCompass={handleInspectTrigramInCompass}
              onOpenShuoGuaModal={handleOpenShuoGuaModal}
            />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Shao Yong Meihua Yishu (梅花易數・體用生克起卦) */}
      {activeTab === "meihua" && (
        <MeihuaYishuStudio
          meihuaMode={meihuaMode}
          setMeihuaMode={setMeihuaMode}
          meihuaQuestion={meihuaQuestion}
          setMeihuaQuestion={setMeihuaQuestion}
          numA={numA}
          setNumA={setNumA}
          numB={numB}
          setNumB={setNumB}
          numC={numC}
          setNumC={setNumC}
          meihuaTextPhrase={meihuaTextPhrase}
          setMeihuaTextPhrase={setMeihuaTextPhrase}
          manualUpper={manualUpper}
          setManualUpper={setManualUpper}
          manualLower={manualLower}
          setManualLower={setManualLower}
          manualMoving={manualMoving}
          setManualMoving={setManualMoving}
          sampleQuestions={MEIHUA_SAMPLE_QUESTIONS}
          meihuaResult={meihuaResult}
          meihuaHistory={meihuaHistory}
          onRunMeihua={handleRunMeihua}
          onSelectHistoryItem={(item) => setMeihuaResult(item)}
          onClearHistory={() => {
            setMeihuaHistory([]);
            try {
              window.localStorage.removeItem(MEIHUA_HISTORY_STORAGE_KEY);
            } catch {
              // Ignore
            }
          }}
          onOpenReportModal={() => setMeihuaModalOpen(true)}
          onOpenHexModal={(kw) => {
            setSelectedKingWen(kw);
            setHexModalOpen(true);
          }}
          onBridgeToLiuyao={
            onSendToLiuyao || onOpenLiuyao
              ? (bin, mask) => handleBridgeToLiuyao(bin, mask)
              : undefined
          }
        />
      )}

      {/* Unified AppDialog Modals for Spacious Reading & Interactive Coin Casting */}
      <HexagramDeepReadModal
        open={hexModalOpen}
        onOpenChange={setHexModalOpen}
        kingWen={activeHex.kingWen}
        onSelectKingWen={(kw) => selectHexagramWithSync(kw)}
        movingMask={effectiveMovingMask}
        onToggleMovingAt={toggleMovingAt}
        onClearMoving={() => {
          setMovingMask([false, false, false, false, false, false]);
          setSearchQuery("");
        }}
        onSendToLiuyao={(bin, mask) => handleBridgeToLiuyao(bin, mask)}
      />

      <TrigramEncyclopediaModal
        open={trigramModalOpen}
        onOpenChange={setTrigramModalOpen}
        trigram={selectedTrigramEntry}
        onOpenHexagram={(kw) => {
          setSelectedKingWen(kw);
          setActiveTab("hexagrams");
          setHexModalOpen(true);
        }}
      />

      <TenWingsReaderModal
        open={tenWingsModalOpen}
        onClose={() => setTenWingsModalOpen(false)}
        initialTab={tenWingsInitialTab}
        focusTrigram={tenWingsFocusTrigram}
      />

      <CoinCastAndZhuxiModal
        open={coinModalOpen}
        onOpenChange={setCoinModalOpen}
        initialTab={coinModalTab}
        onApplySixLines={(slots, mask, baseHex) => {
          setSearchQuery("");
          setSixLineSlots(slots);
          setMovingMask(mask);
          setSelectedKingWen(baseHex.kingWen);
        }}
      />

      <MeihuaReportModal
        open={meihuaModalOpen}
        onOpenChange={setMeihuaModalOpen}
        result={meihuaResult}
        onOpenHexagram={(kw) => {
          setSelectedKingWen(kw);
          setActiveTab("hexagrams");
          setHexModalOpen(true);
        }}
      />
    </div>
  );
}
