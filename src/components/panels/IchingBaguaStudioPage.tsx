"use client";

import React, { useEffect, useMemo, useState } from "react";
import { readUrlSubTab, syncUrlSubTab } from "@/lib/urlSync";
import {
  computeMovingLineTransformation,
  EIGHT_TRIGRAMS_DB,
  formatZhouyiLineTitle,
  getHexagramByBinary,
  getHexagramByKingWen,
  getHexagramByTrigrams,
  ICHING_64_LIST,
  matchHexagramBySixLinePattern,
  parseSixLineDetailed,
  TRIGRAM_BY_KEY,
  type BaguaElement,
  type BaguaKey,
  type HexagramClassicEntry,
  type SixLineSlot,
} from "@/lib/data/iching64Hexagrams";
import { computeIChingFourTransforms } from "@/lib/data/ichingTransformDB";
import {
  castMeihuaByNumbers,
  castMeihuaByText,
  castMeihuaByTime,
  evaluateMeihuaHexagram,
  type MeihuaReadingResult,
} from "@/lib/engines/meihuaTiYongEngine";
import { analyzeHexagramStructure } from "@/lib/engines/ichingStructureEngine";
import {
  CoinCastAndZhuxiModal,
  HexagramDeepReadModal,
  MeihuaReportModal,
  TrigramEncyclopediaModal,
} from "@/components/panels/iching/IchingReadingModals";
import {
  BaguaCompassSvg,
  type BaguaArrangement,
} from "@/components/panels/iching/BaguaCompassSvg";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import {
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  Coins,
  Compass,
  Grid3X3,
  History,
  Layers,
  RefreshCw,
  Search,
  HelpCircle,
  Maximize2,
  Sparkles,
  Trash2,
} from "lucide-react";

type IchingStudioTab = "bagua" | "hexagrams" | "meihua";

const EL_PILL: Record<BaguaElement, string> = {
  金: "pill-gold",
  木: "wuxing-wood",
  水: "wuxing-water",
  火: "wuxing-fire",
  土: "wuxing-earth",
};

const TENDENCY_PILL: Record<HexagramClassicEntry["fortuneTendency"], string> = {
  大吉: "pill-jade",
  中吉: "pill-gold",
  平穩: "pill-indigo",
  轉折: "pill-gold",
  慎行: "pill-cinnabar",
};

const TONE_PILL: Record<"jade" | "gold" | "cinnabar", string> = {
  jade: "pill-jade",
  gold: "pill-gold",
  cinnabar: "pill-cinnabar",
};

interface SavedIchingRecord {
  id: string;
  createdAt: string;
  baseKingWen: number;
  binary: string;
  movingLines: number[]; // 1-indexed [1..6]
  transformedKingWen: number;
  note: string;
}

const ICHING_RECORDS_STORAGE_KEY = "mingli_iching_moving_records_v1";

/** Crisp 6-line Hexagram SVG bar visual (binary is bottom-to-top, rendered top-to-bottom) */
function HexagramLinesVisual({
  binary,
  movingLine,
  movingLines,
  onToggleLine,
  compact = false,
}: {
  binary: string;
  movingLine?: number;
  movingLines?: number[];
  onToggleLine?: (idx: number) => void;
  compact?: boolean;
}) {
  const lines = [5, 4, 3, 2, 1, 0]; // top (上爻) down to bottom (初爻)
  const w = compact ? 64 : 96;
  const h = compact ? 6 : 8;
  const gap = compact ? 5 : 7;

  return (
    <div className="inline-flex flex-col items-center" style={{ gap: `${gap}px` }}>
      {lines.map((idx) => {
        const isYang = binary[idx] === "1";
        const isMoving =
          movingLine === idx + 1 || (movingLines ? movingLines.includes(idx + 1) : false);
        const fill = isMoving
          ? "bg-[var(--accent-cinnabar)]"
          : idx >= 3
          ? "bg-[var(--accent-gold)]"
          : "bg-[var(--text-main)]";
        const symbol = isYang ? "○" : "×";
        const lineTitle = formatZhouyiLineTitle(idx, isYang ? "1" : "0");

        return (
          <div
            key={idx}
            role={onToggleLine ? "button" : undefined}
            tabIndex={onToggleLine ? 0 : undefined}
            onClick={onToggleLine ? () => onToggleLine(idx) : undefined}
            onKeyDown={
              onToggleLine
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onToggleLine(idx);
                    }
                  }
                : undefined
            }
            className={`flex items-center justify-between relative ${
              onToggleLine ? "cursor-pointer hover:opacity-80" : ""
            }`}
            style={{ width: `${w}px`, height: `${h}px` }}
            title={`${lineTitle}（${isYang ? "陽爻" : "陰爻"}${
              isMoving ? `・變爻 ${symbol}` : "・靜爻"
            }）${onToggleLine ? " — 點擊切換變爻" : ""}`}
          >
            {isYang ? (
              <span className={`w-full h-full rounded-sm ${fill}`} />
            ) : (
              <>
                <span className={`w-[42%] h-full rounded-sm ${fill}`} />
                <span className={`w-[42%] h-full rounded-sm ${fill}`} />
              </>
            )}
            {isMoving && !compact && (
              <span className="absolute -right-5 text-[11px] font-bold tone-cinnabar leading-none">
                {symbol}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

export interface IchingHandoffPayload {
  binary: string;
  movingLines: number[]; // 1-indexed [1..6]
  openModal?: boolean;
}

const MEIHUA_SAMPLE_QUESTIONS = [
  "近期合作提案的推進節奏如何？",
  "未來三個月換跑道／轉職評估",
  "這筆投資或投入適合進場嗎？",
  "這段重要關係下一步的互動方向",
];

const MEIHUA_HISTORY_STORAGE_KEY = "mingli_meihua_history_v1";

export interface IchingBaguaStudioPageProps {
  onOpenLiuyao?: () => void;
  onSendToLiuyao?: (coinSums: (6 | 7 | 8 | 9)[], question?: string) => void;
  onOpenFengShui?: () => void;
  pendingInspect?: IchingHandoffPayload | null;
  onConsumeInspect?: () => void;
  pendingSubTab?: IchingStudioTab | null;
  onConsumeSubTab?: () => void;
}

export function IchingBaguaStudioPage({
  onOpenLiuyao,
  onSendToLiuyao,
  onOpenFengShui,
  pendingInspect,
  onConsumeInspect,
  pendingSubTab,
  onConsumeSubTab,
}: IchingBaguaStudioPageProps) {
  const [activeTab, setActiveTabState] = useState<IchingStudioTab>(() =>
    readUrlSubTab(["bagua", "hexagrams", "meihua"] as const, "bagua")
  );
  const setActiveTab = (next: IchingStudioTab) => {
    setActiveTabState(next);
    syncUrlSubTab(next === "bagua" ? null : next);
  };

  // Tab 1: Bagua Compass & Interactive Trigram Combiner
  const [arrangement, setArrangement] = useState<BaguaArrangement>("xiantian");
  const [selectedTrigram, setSelectedTrigram] = useState<BaguaKey>("乾");
  const [upperTrigram, setUpperTrigram] = useState<BaguaKey>("乾");
  const [lowerTrigram, setLowerTrigram] = useState<BaguaKey>("坤");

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
  const [coinModalTab, setCoinModalTab] = useState<"coins" | "zhuxi">("coins");
  const [meihuaModalOpen, setMeihuaModalOpen] = useState(false);

  // Tab 3: Meihua Yishu Casting Lab
  const [meihuaMode, setMeihuaMode] = useState<"time" | "number" | "text" | "manual">("time");
  const [meihuaQuestion, setMeihuaQuestion] = useState("");
  const [meihuaTextPhrase, setMeihuaTextPhrase] = useState("天機玄樞");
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

  useEffect(() => {
    if (!pendingSubTab) return;
    setActiveTab(pendingSubTab);
    onConsumeSubTab?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingSubTab]);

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
    // If text input currently supplies moving lines (e.g. 797686), sync them to visual state first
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
      note: recordNote.trim() || `${activeHex.name}${activeMovingTransform.movingLines.length > 0 ? `（第 ${activeMovingTransform.movingLines.join("、")} 爻變）` : "（靜卦）"}`,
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

  const filteredHexagrams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ICHING_64_LIST.filter((h) => {
      if (sectionFilter !== "all" && h.section !== sectionFilter) return false;
      if (palaceFilter !== "all" && h.palace !== palaceFilter) return false;
      if (effectiveSixLinePattern) {
        if (!matchHexagramBySixLinePattern(h.binary, effectiveSixLinePattern)) return false;
        if (parsedTextSixLines) return true;
      }
      if (!q) return true;
      const hay = `${h.kingWen} ${h.name} ${h.shortName} ${h.pinyin} ${h.binary} ${h.guaCi} ${h.xiangZhuan} ${h.plainMeaning} ${h.keywords.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [searchQuery, sectionFilter, palaceFilter, effectiveSixLinePattern, parsedTextSixLines]);

  // Auto-select exact hexagram when 6-line search pinpoints a unique match
  useEffect(() => {
    if (effectiveSixLinePattern && filteredHexagrams.length === 1) {
      setSelectedKingWen(filteredHexagrams[0].kingWen);
    }
  }, [effectiveSixLinePattern, filteredHexagrams]);

  // Consume bidirectional handoff from LiuYaoPanel (restore exact 6 lines + moving lines)
  useEffect(() => {
    if (!pendingInspect || pendingInspect.binary.length !== 6) return;
    const targetHex = getHexagramByBinary(pendingInspect.binary);
    setActiveTab("hexagrams");
    setSearchQuery("");
    setSelectedKingWen(targetHex.kingWen);
    setSixLineSlots(pendingInspect.binary.split("") as SixLineSlot[]);
    setMovingMask([1, 2, 3, 4, 5, 6].map((l) => pendingInspect.movingLines.includes(l)));
    if (pendingInspect.openModal) {
      setHexModalOpen(true);
    }
    onConsumeInspect?.();
  }, [pendingInspect, onConsumeInspect]);

  const openHexagramModal = (kingWen: number, options?: { resetMoving?: boolean }) => {
    setSelectedKingWen(kingWen);
    if (options?.resetMoving) {
      setMovingMask([false, false, false, false, false, false]);
      setSearchQuery("");
    }
    setHexModalOpen(true);
  };

  const handleBridgeToLiuyao = (binary: string, mask: boolean[]) => {
    if (onSendToLiuyao) {
      const coinSums = [0, 1, 2, 3, 4, 5].map((i) =>
        binary[i] === "1" ? (mask[i] ? 9 : 7) : mask[i] ? 6 : 8
      ) as (6 | 7 | 8 | 9)[];
      onSendToLiuyao(coinSums, recordNote.trim() || `${activeHex.name}・六爻納甲驗證`);
    } else {
      onOpenLiuyao?.();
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
      {/* Song-Edition Studio Masthead */}
      <section className="antique-frame archival-corner-frame rounded-xl p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/75">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="editorial-eyebrow">02 · ZHOUYI &amp; BAGUA CANON STUDIO</span>
              <span className="tag-neutral font-serif-editorial text-[10.5px] tracking-[0.14em] px-2 py-0.5 rounded">
                易經八卦・六十四卦全典
              </span>
            </div>
            <h2 className="font-serif-editorial font-bold text-lg sm:text-xl text-[var(--text-main)]">
              周易八卦羅盤 × 六十四卦原典 × 梅花易數體用工坊
            </h2>
            <p className="text-[12.5px] sm:text-[13px] leading-[1.82] text-[var(--text-secondary)]">
              整合伏羲先天八卦（體）與文王後天八卦（用）、全 64 卦《卦辭・彖傳・大象傳・雜卦傳》原典白話檢索，以及宋・邵雍《梅花易數》體用生克起卦推演。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {onOpenLiuyao && (
              <button
                type="button"
                onClick={onOpenLiuyao}
                className="surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)]/60 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Coins className="w-3.5 h-3.5 tone-gold" />
                六爻納甲占卜
              </button>
            )}
            {onOpenFengShui && (
              <button
                type="button"
                onClick={onOpenFengShui}
                className="surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)]/60 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Compass className="w-3.5 h-3.5 tone-gold" />
                八宅風水方位
              </button>
            )}
            <InfoExplainer
              compact
              label="讀易要訣"
              title="《周易》八卦、六十四卦與梅花易數導覽"
              summary="《易經》不是宿命預言，而是觀察「時位變化」的東方決策模型：先天八卦明體（自然本源），後天八卦明用（時空方位），六十四卦由上下兩個八卦相重而成。"
              details={[
                "看懂一卦的四個層次：本卦（當前處境）、互卦（藏在中間的隱藏過程）、錯卦（陰陽全反的對立視角）、綜卦（上下顛倒的換位思考）。",
                "梅花易數採「體用生克」：沒有動爻的那一半為「體卦（自己）」、含動爻的那一半為「用卦（外境與事件）」，以五行生克觀初段、中段（互卦）與終局（變卦）。",
              ]}
            />
          </div>
        </div>

        {/* 3 Zero-Overlap Studio Tabs */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 p-1 rounded-xl segmented-track text-xs"
          role="tablist"
          aria-label="易經八卦工坊分頁"
        >
          {(
            [
              ["bagua", "先後天八卦羅盤・雙輪組卦", Compass],
              ["hexagrams", "六十四卦全典籍（卦辭・十翼）", BookOpen],
              ["meihua", "梅花易數・體用生克起卦", Sparkles],
            ] as const
          ).map(([k, lbl, Icon]) => {
            const active = activeTab === k;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(k)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  active
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{lbl}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: Interactive Xiantian / Houtian Bagua Compass + Live Trigram Combiner */}
      {activeTab === "bagua" && (
        <div className="space-y-5 animate-tab-enter">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Dual-Mode Bagua Compass */}
            <div className="lg:col-span-6 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] flex flex-col items-center space-y-3">
              <div className="w-full flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/70">
                <span className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 tone-gold" />
                  古典上南下北方位羅盤
                </span>
                <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setArrangement("xiantian")}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                      arrangement === "xiantian"
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    先天八卦（體）
                  </button>
                  <button
                    type="button"
                    onClick={() => setArrangement("houtian")}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer transition-colors ${
                      arrangement === "houtian"
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    後天八卦（用）
                  </button>
                </div>
              </div>

              <BaguaCompassSvg
                arrangement={arrangement}
                selectedTrigram={selectedTrigram}
                onSelectTrigram={setSelectedTrigram}
                highlightUpper={upperTrigram}
                highlightLower={lowerTrigram}
              />

              <p className="text-[11px] text-[var(--text-muted)] text-center leading-relaxed">
                {arrangement === "xiantian"
                  ? "伏羲先天八卦（乾南坤北、離東坎西）：呈現陰陽消長與自然本源之「體」，亦為梅花易數「乾1兌2離3震4巽5坎6艮7坤8」取數依據。"
                  : "文王後天八卦（離南坎北、震東兌西）：呈現四季循環與空間方位之「用」，亦為陽宅風水與奇門遁甲洛書九宮之核心盤面。"}
              </p>
            </div>

            {/* Right: Selected Trigram ShuoGua Deep Inspector */}
            <div className="lg:col-span-6 space-y-4">
              <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/70">
                  <span className="text-[11px] font-bold tone-gold">單卦原典與象意速查</span>
                  <button
                    type="button"
                    onClick={() => setTrigramModalOpen(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3 tone-gold" />
                    彈出八卦全書與本宮八卦
                  </button>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-xl surface-elevated border border-[var(--border-strong)] flex items-center justify-center text-3xl tone-gold shrink-0">
                      {selectedTrigramEntry.unicode}
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-serif-editorial font-bold text-lg text-[var(--text-main)]">
                          {selectedTrigramEntry.key}卦・{selectedTrigramEntry.nature}
                        </h3>
                        <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${EL_PILL[selectedTrigramEntry.element]}`}>
                          五行屬{selectedTrigramEntry.element}
                        </span>
                        <span className="tag-slip text-[10px] font-mono">
                          先天 {selectedTrigramEntry.xiantianNum} · 洛書 {selectedTrigramEntry.houtianLuoshu}
                        </span>
                      </div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">
                        卦德：{selectedTrigramEntry.virtue} · {selectedTrigramEntry.familyRole}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="editorial-callout callout-gold px-4 py-3 space-y-1">
                  <div className="text-[10.5px] font-bold tracking-[0.1em] tone-gold">
                    《周易・說卦傳》原典
                  </div>
                  <p className="font-serif-editorial text-[14px] text-[var(--text-main)] leading-[1.9] tracking-[0.03em]">
                    {selectedTrigramEntry.shuoGuaQuote}
                  </p>
                </div>

                <p className="text-[13px] leading-[1.84] text-[var(--text-secondary)]">
                  {selectedTrigramEntry.plainGuide}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                  <div className="surface-elevated rounded-lg p-2">
                    <div className="text-[10px] text-[var(--text-muted)]">先天／後天方位</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.xiantianDir} ／ {selectedTrigramEntry.houtianDir}
                    </div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2">
                    <div className="text-[10px] text-[var(--text-muted)]">節氣時令</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.season}
                    </div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2">
                    <div className="text-[10px] text-[var(--text-muted)]">對應身體</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.bodyPart}
                    </div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2">
                    <div className="text-[10px] text-[var(--text-muted)]">取象動物</div>
                    <div className="font-bold text-[var(--text-main)] mt-0.5">
                      {selectedTrigramEntry.animal}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">現代類象：</span>
                  {selectedTrigramEntry.imageryList.map((tag) => (
                    <span key={tag} className="tag-slip text-[10.5px]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setUpperTrigram(selectedTrigram)}
                    className="btn-imperial px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer"
                  >
                    設為「上卦（外卦）」
                  </button>
                  <button
                    type="button"
                    onClick={() => setLowerTrigram(selectedTrigram)}
                    className="surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-gold)] px-3 py-1.5 rounded-lg text-[11px] font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                  >
                    設為「下卦（內卦）」
                  </button>
                </div>
              </div>

              {/* Interactive Upper × Lower Trigram Combiner -> Live 64 Hexagram Preview */}
              <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="section-kicker tone-gold">
                    <Layers className="w-3.5 h-3.5" />
                    八卦相重・即時合成六十四卦
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openHexagramModal(combinedHex.kingWen)}
                      className="text-[11px] font-bold tone-cinnabar hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3" />
                      彈出詳讀此卦
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedKingWen(combinedHex.kingWen);
                        setActiveTab("hexagrams");
                      }}
                      className="text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      典籍矩陣
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--text-muted)]">上卦（外境／表象）</div>
                    <div className="grid grid-cols-4 gap-1">
                      {EIGHT_TRIGRAMS_DB.map((t) => (
                        <button
                          key={`up-${t.key}`}
                          type="button"
                          onClick={() => setUpperTrigram(t.key)}
                          className={`py-1 rounded-lg font-bold cursor-pointer border transition-colors ${
                            upperTrigram === t.key
                              ? "btn-imperial border-transparent"
                              : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          {t.unicode} {t.key}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--text-muted)]">下卦（內在／本質）</div>
                    <div className="grid grid-cols-4 gap-1">
                      {EIGHT_TRIGRAMS_DB.map((t) => (
                        <button
                          key={`lo-${t.key}`}
                          type="button"
                          onClick={() => setLowerTrigram(t.key)}
                          className={`py-1 rounded-lg font-bold cursor-pointer border transition-colors ${
                            lowerTrigram === t.key
                              ? "btn-imperial border-transparent"
                              : "surface-elevated border-transparent text-[var(--text-main)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          {t.unicode} {t.key}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openHexagramModal(combinedHex.kingWen)}
                  className="w-full text-left surface-elevated hover:border-[var(--accent-gold)] rounded-xl p-4 border border-[var(--border-subtle)] flex items-center gap-4 cursor-pointer transition-colors group"
                >
                  <div className="flex flex-col items-center gap-1.5 shrink-0">
                    <span className="text-3xl leading-none tone-gold">{combinedHex.unicode}</span>
                    <HexagramLinesVisual binary={combinedHex.binary} compact />
                  </div>
                  <div className="min-w-0 space-y-1.5 flex-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                          第 {combinedHex.kingWen} 卦・{combinedHex.name}
                        </span>
                        <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${TENDENCY_PILL[combinedHex.fortuneTendency]}`}>
                          {combinedHex.fortuneTendency}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold tone-gold inline-flex items-center gap-1 opacity-75 group-hover:opacity-100 transition-opacity">
                        點擊詳讀
                        <Maximize2 className="w-3 h-3" />
                      </span>
                    </div>
                    <div className="font-serif-editorial text-[13.5px] tone-gold font-semibold tracking-[0.02em]">
                      卦辭：{combinedHex.guaCi}
                    </div>
                    <div className="text-[12.5px] text-[var(--text-secondary)] leading-[1.78]">
                      {combinedHex.plainMeaning}
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Complete 64-Hexagram Classical Archive & 4-View Transformation Explorer */}
      {activeTab === "hexagrams" && (
        <div className="space-y-5 animate-tab-enter">
          {/* Search & Palace/Section Filters */}
          <div className="surface-card rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋卦名／卦辭，或輸入六爻（111000、797686 含9老陽/6老陰變爻、11*00*）..."
                  className="w-full pl-8 pr-3 py-2 rounded-lg mingli-field text-xs"
                />
              </div>
              <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
                {(["all", "上經", "下經"] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setSectionFilter(sec)}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      sectionFilter === sec
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {sec === "all" ? "全部 64 卦" : sec}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-[var(--text-muted)] font-semibold mr-1">京房八宮：</span>
              <button
                type="button"
                onClick={() => setPalaceFilter("all")}
                className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                  palaceFilter === "all"
                    ? "pill-gold"
                    : "surface-elevated text-[var(--text-muted)]"
                }`}
              >
                全八宮
              </button>
              {EIGHT_TRIGRAMS_DB.map((t) => (
                <button
                  key={`pf-${t.key}`}
                  type="button"
                  onClick={() => setPalaceFilter(t.key)}
                  className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                    palaceFilter === t.key
                      ? "btn-imperial"
                      : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {t.unicode} {t.key}宮（{t.element}）
                </button>
              ))}
            </div>

            {/* Interactive 6-Line Visual & Text Hexagram Finder */}
            <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold tone-gold">六爻輸入與變爻紀錄</span>
                  <span className="text-[var(--text-muted)]">
                    （切換陰陽並勾選變爻；輸入 9/○ 老陽、6/× 老陰會自動標記變爻）
                  </span>
                  {parsedTextSixLines && (
                    <span className="pill-jade text-[10px] px-2 py-0.5 font-mono font-bold">
                      已辨識：{parsedTextSixLines.join("")}（初→上）
                    </span>
                  )}
                  {activeMovingTransform.movingLines.length > 0 && (
                    <span className="pill-cinnabar text-[10px] px-2 py-0.5 font-bold">
                      變爻：第 {activeMovingTransform.movingLines.join("、")} 爻動（共 {activeMovingTransform.movingLines.length} 條）
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCoinModalTab("coins");
                      setCoinModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md pill-gold text-[10.5px] font-bold cursor-pointer hover:opacity-90"
                    title="使用三枚銅錢模擬起出完整六爻與變爻"
                  >
                    <Coins className="w-3 h-3" />
                    三錢起卦
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCoinModalTab("zhuxi");
                      setCoinModalOpen(true);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                    title="檢視南宋朱熹《易學啟蒙》0～6 爻變占斷法速查表"
                  >
                    <HelpCircle className="w-3 h-3 tone-gold" />
                    變爻斷法
                  </button>
                  <div className="inline-flex p-0.5 rounded-md segmented-track text-[10px]">
                    <button
                      type="button"
                      onClick={() => setSixLineInputOrder("bottom-to-top")}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        sixLineInputOrder === "bottom-to-top"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)]"
                      }`}
                      title="傳統周易順序：第 1 字為初爻（最底）、第 6 字為上爻（最頂）"
                    >
                      輸入：初→上
                    </button>
                    <button
                      type="button"
                      onClick={() => setSixLineInputOrder("top-to-bottom")}
                      className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                        sixLineInputOrder === "top-to-bottom"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)]"
                      }`}
                      title="視覺由上而下順序：第 1 字為上爻（最頂）、第 6 字為初爻（最底）"
                    >
                      輸入：上→初
                    </button>
                  </div>
                  {(hasVisualSixLineFilter || hasAnyMovingLine) && (
                    <>
                      {hasVisualSixLineFilter && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setSixLineSlots((prev) =>
                                prev.map((v) => (v === "1" ? "0" : v === "0" ? "1" : "*"))
                              )
                            }
                            className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                            title="將已選六爻陰陽全反（查錯卦）"
                          >
                            反轉陰陽
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSixLineSlots((prev) => [...prev].reverse());
                              setMovingMask((prev) => [...prev].reverse());
                            }}
                            className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                            title="將已選六爻與變爻上下顛倒（查綜卦）"
                          >
                            上下顛倒
                          </button>
                        </>
                      )}
                      {hasAnyMovingLine && (
                        <button
                          type="button"
                          onClick={() => setMovingMask([false, false, false, false, false, false])}
                          className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-cinnabar)] text-[10.5px] font-semibold cursor-pointer"
                        >
                          清除變爻
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setSixLineSlots(["*", "*", "*", "*", "*", "*"]);
                          setMovingMask([false, false, false, false, false, false]);
                        }}
                        className="px-2 py-0.5 rounded-md pill-cinnabar text-[10.5px] font-semibold cursor-pointer"
                      >
                        重設全部
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                {[
                  { idx: 0, label: "初爻（一）", group: "下卦" },
                  { idx: 1, label: "二爻", group: "下卦" },
                  { idx: 2, label: "三爻", group: "下卦" },
                  { idx: 3, label: "四爻", group: "上卦" },
                  { idx: 4, label: "五爻", group: "上卦" },
                  { idx: 5, label: "上爻（六）", group: "上卦" },
                ].map(({ idx, label, group }) => {
                  const val = sixLineSlots[idx];
                  const isMoving = effectiveMovingMask[idx];
                  const nextVal: SixLineSlot = val === "*" ? "1" : val === "1" ? "0" : "*";
                  const movingSym = val === "1" ? "○" : val === "0" ? "×" : "●";
                  return (
                    <div
                      key={idx}
                      className={`rounded-lg p-1.5 border transition-colors ${
                        isMoving
                          ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                          : val !== "*"
                          ? "surface-card border-[var(--accent-gold)]"
                          : "surface-elevated border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[9.5px] text-[var(--text-muted)] mb-1">
                        <span className="font-semibold text-[var(--text-main)]">{label}</span>
                        <span>{group}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setSixLineSlots((prev) =>
                            prev.map((v, i) => (i === idx ? nextVal : v))
                          )
                        }
                        className="w-full h-5 flex items-center justify-center gap-1.5 rounded cursor-pointer mb-1 hover:opacity-85"
                        title="點擊循環切換：不限 → 陽爻 → 陰爻"
                      >
                        {val === "1" ? (
                          <span className="w-full h-2 rounded-sm bg-[var(--accent-gold)]" />
                        ) : val === "0" ? (
                          <>
                            <span className="w-[42%] h-2 rounded-sm bg-[var(--accent-cinnabar)]" />
                            <span className="w-[42%] h-2 rounded-sm bg-[var(--accent-cinnabar)]" />
                          </>
                        ) : (
                          <span className="text-[10px] text-[var(--text-muted)] font-mono">
                            不限 (*)
                          </span>
                        )}
                      </button>
                      <div className="grid grid-cols-3 gap-0.5 text-[9.5px]">
                        {(
                          [
                            ["1", "陽"],
                            ["0", "陰"],
                            ["*", "略"],
                          ] as const
                        ).map(([v, txt]) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() =>
                              setSixLineSlots((prev) =>
                                prev.map((cur, i) => (i === idx ? v : cur))
                              )
                            }
                            className={`py-0.5 rounded font-semibold cursor-pointer ${
                              val === v
                                ? v === "1"
                                  ? "pill-gold"
                                  : v === "0"
                                  ? "pill-cinnabar"
                                  : "surface-card text-[var(--text-main)] border border-[var(--border-soft)]"
                                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                            }`}
                          >
                            {txt}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleMovingAt(idx)}
                        className={`mt-1 w-full py-0.5 rounded text-[9.5px] font-bold transition-colors cursor-pointer ${
                          isMoving
                            ? "btn-imperial"
                            : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cinnabar)] hover:text-[var(--text-main)]"
                        }`}
                        title="標記或取消此爻為變爻（老陽○／老陰×）"
                      >
                        {isMoving ? `變爻 ${movingSym}` : "設為變爻"}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: 64-Hexagram Archival Matrix */}
            <div className="lg:col-span-6 surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/75">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                  <Grid3X3 className="w-4 h-4 tone-gold" />
                  文王六十四卦矩陣
                  <span className="text-xs font-sans font-normal text-[var(--text-muted)]">
                    （符合 {filteredHexagrams.length} 卦）
                  </span>
                </span>
                <span className="text-[11px] tone-gold font-semibold">點擊任一卦卡開啟詳讀視窗</span>
              </div>

              {filteredHexagrams.length === 0 ? (
                <div className="reading-well p-6 text-center space-y-2.5">
                  <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    目前篩選條件下無符合卦象
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    請檢查搜尋關鍵字、八宮篩選或六爻陰陽組合是否衝突。
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSectionFilter("all");
                      setPalaceFilter("all");
                      setSixLineSlots(["*", "*", "*", "*", "*", "*"]);
                      setMovingMask([false, false, false, false, false, false]);
                    }}
                    className="px-3.5 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
                  >
                    重設全部篩選條件
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[640px] overflow-y-auto pr-1">
                  {filteredHexagrams.map((h) => {
                    const isSel = h.kingWen === activeHex.kingWen;
                    return (
                      <button
                        key={h.kingWen}
                        type="button"
                        onClick={() => openHexagramModal(h.kingWen)}
                        className={`group p-2.5 rounded-xl border text-center transition-colors cursor-pointer active:scale-[0.98] ${
                          isSel
                            ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                            : "surface-elevated border-transparent hover:border-[var(--accent-gold)]"
                        }`}
                        title={`點擊彈出詳讀：第 ${h.kingWen} 卦 ${h.name}`}
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
                          <span>#{String(h.kingWen).padStart(2, "0")}</span>
                          <span>{h.palace}宮</span>
                        </div>
                        <div className="text-[26px] leading-tight tone-gold my-1">{h.unicode}</div>
                        <div className="text-[13px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
                          {h.name}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)] truncate mt-0.5 flex items-center justify-center gap-1">
                          <span>{h.upperTrigram}上{h.lowerTrigram}下</span>
                          <Maximize2 className="w-2.5 h-2.5 tone-gold opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Selected Hexagram Complete Classical Dossier (Song-Edition Folio) */}
            <div className="lg:col-span-6 space-y-4">
              <div className="surface-card rounded-xl p-4 sm:p-6 border border-[var(--border-subtle)] space-y-5">
                {/* 1. Song-Edition Folio Header */}
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap text-[11px]">
                      <span className="font-mono font-semibold text-[var(--text-muted)] tracking-wider">
                        周易第 {String(activeHex.kingWen).padStart(2, "0")} 卦 · {activeHex.section}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[10.5px] ${EL_PILL[activeHex.palaceElement]}`}>
                        {activeHex.palace}宮（{activeStructure.jingFang.rankName}・世{activeStructure.jingFang.shiLine}應{activeStructure.jingFang.yingLine}）
                      </span>
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[10.5px] ${TENDENCY_PILL[activeHex.fortuneTendency]}`}>
                        {activeHex.fortuneTendency}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <h3 className="font-serif-editorial font-bold text-2xl text-[var(--text-main)] tracking-[0.03em]">
                        {activeHex.unicode} {activeHex.name}
                      </h3>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {activeHex.pinyin}
                      </span>
                    </div>

                    <div className="text-xs text-[var(--text-secondary)]">
                      上卦 {TRIGRAM_BY_KEY[activeHex.upperTrigram].unicode}
                      {activeHex.upperTrigram}（{TRIGRAM_BY_KEY[activeHex.upperTrigram].nature}） ／ 下卦{" "}
                      {TRIGRAM_BY_KEY[activeHex.lowerTrigram].unicode}
                      {activeHex.lowerTrigram}（{TRIGRAM_BY_KEY[activeHex.lowerTrigram].nature}） · 原型：
                      <strong className="tone-gold font-semibold">
                        {activeStructure.extended.archetypeTag}
                      </strong>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {activeHex.keywords.map((kw) => (
                        <span key={kw} className="tag-slip text-[10.5px]">
                          {kw}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1.5">
                      <button
                        type="button"
                        onClick={() => setHexModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg btn-imperial text-xs font-bold cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        開啟沉浸詳讀・六爻象數
                      </button>
                      {(onSendToLiuyao || onOpenLiuyao) && (
                        <button
                          type="button"
                          onClick={() => handleBridgeToLiuyao(activeHex.binary, effectiveMovingMask)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                          title="將目前本卦六爻與已標記變爻直接帶入京房六爻納甲排盤"
                        >
                          <Coins className="w-3.5 h-3.5 tone-gold" />
                          帶入六爻納甲
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="surface-elevated rounded-xl p-3.5 pr-6 border border-[var(--border-subtle)] shrink-0 text-center space-y-2">
                    <HexagramLinesVisual
                      binary={activeHex.binary}
                      movingLines={activeMovingTransform.movingLines}
                      onToggleLine={toggleMovingAt}
                    />
                    <div className="text-[10px] text-[var(--text-muted)]">點擊爻線標記變爻</div>
                  </div>
                </div>

                {/* 2. Classical Canon Quartet (Song-Edition Typography) */}
                <div className="space-y-3.5">
                  <div className="editorial-callout callout-gold px-4 py-3.5 space-y-1">
                    <div className="text-[10.5px] font-bold tracking-[0.12em] tone-gold">
                      周易經文・卦辭
                    </div>
                    <p className="font-serif-editorial text-[15px] text-[var(--text-main)] leading-[1.95] tracking-[0.04em]">
                      {activeHex.guaCi}
                    </p>
                  </div>

                  <div className="reading-well px-4 py-1 divide-y divide-[var(--border-subtle)]/75">
                    {[
                      { label: "《彖傳》", tone: "tone-cinnabar", text: activeHex.tuanZhuan, serif: true },
                      { label: "《大象傳》", tone: "tone-gold", text: activeHex.xiangZhuan, serif: true },
                      { label: "《雜卦傳》", tone: "tone-indigo", text: activeHex.zaGua, serif: true },
                      { label: "《序卦傳》", tone: "tone-jade", text: activeStructure.extended.xuGuaZhuan, serif: false },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                      >
                        <span className={`font-serif-editorial font-bold text-xs shrink-0 sm:w-[4.75rem] ${row.tone}`}>
                          {row.label}
                        </span>
                        <p
                          className={`text-[13px] leading-[1.85] ${
                            row.serif
                              ? "font-serif-editorial text-[var(--text-main)] tracking-[0.02em]"
                              : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {row.text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="reading-well-accent p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-bold tracking-[0.08em] tone-brand">
                        代表名爻原典
                      </span>
                      <span className="pill-gold text-[10.5px] px-2 py-0.5 font-semibold">
                        {activeStructure.extended.archetypeTag}
                      </span>
                    </div>
                    <div className="font-serif-editorial font-bold text-[14.5px] text-[var(--text-main)] leading-[1.8]">
                      「{activeStructure.extended.iconicYaoQuote}」
                    </div>
                    <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.82]">
                      {activeStructure.extended.iconicYaoInsight}
                    </p>
                    <p className="text-[12px] tone-cinnabar leading-[1.75] pt-1.5 border-t border-[var(--border-subtle)]/70">
                      <strong>盲區提醒：</strong>
                      {activeStructure.extended.blindspotWarning}
                    </p>
                  </div>
                </div>

                {/* 3. Plain Meaning + 3-Dimension Practical Guidance */}
                <div className="space-y-3">
                  <div className="surface-elevated rounded-xl p-4 border-l-2 border-[var(--accent-gold)] space-y-1">
                    <div className="font-serif-editorial font-bold text-[13px] tone-gold">
                      白話卦義精解
                    </div>
                    <p className="text-[13px] leading-[1.85] text-[var(--text-main)]">
                      {activeHex.plainMeaning}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div className="surface-elevated rounded-xl p-3.5 space-y-1.5">
                      <div className="font-serif-editorial font-bold tone-cinnabar text-xs">
                        總體決策
                      </div>
                      <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
                        {activeHex.decisionAdvice}
                      </p>
                    </div>
                    <div className="surface-elevated rounded-xl p-3.5 space-y-1.5">
                      <div className="font-serif-editorial font-bold tone-gold text-xs">
                        事業職場
                      </div>
                      <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
                        {activeHex.careerGuidance}
                      </p>
                    </div>
                    <div className="surface-elevated rounded-xl p-3.5 space-y-1.5">
                      <div className="font-serif-editorial font-bold tone-jade text-xs">
                        感情人際
                      </div>
                      <p className="text-[12.5px] leading-[1.78] text-[var(--text-secondary)]">
                        {activeHex.relationshipGuidance}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 4. Moving-Line Recorder & Resulting Hexagram (本卦 → 之卦) */}
                <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-main)]">
                      <Sparkles className="w-3.5 h-3.5 tone-cinnabar" />
                      <span>變爻標記與之卦推演</span>
                    </div>
                    <span className="text-[11px] font-semibold tone-cinnabar">
                      {activeMovingTransform.zhuxiRuleTitle}
                    </span>
                  </div>

                  {/* Quick 6-line moving selector for the active hexagram */}
                  <div className="grid grid-cols-6 gap-1.5">
                    {[0, 1, 2, 3, 4, 5].map((idx) => {
                      const bit = (activeHex.binary[idx] === "1" ? "1" : "0") as "1" | "0";
                      const title = formatZhouyiLineTitle(idx, bit);
                      const isMov = effectiveMovingMask[idx];
                      const sym = bit === "1" ? "○" : "×";
                      return (
                        <button
                          key={`active-mov-${idx}`}
                          type="button"
                          onClick={() => toggleMovingAt(idx)}
                          className={`py-1.5 px-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                            isMov
                              ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] tone-cinnabar"
                              : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)]"
                          }`}
                          title={`${title}（${bit === "1" ? "陽爻" : "陰爻"}）— 點擊${isMov ? "取消" : "紀錄"}變爻`}
                        >
                          {title}
                          {isMov ? ` ${sym}` : ""}
                        </button>
                      );
                    })}
                  </div>

                  {activeMovingTransform.movingLines.length > 0 ? (
                    <div className="space-y-2.5 pt-1">
                      <div className="flex flex-wrap gap-1.5 text-[11px]">
                        {activeMovingTransform.movingDetails.map((d) => (
                          <span
                            key={d.line}
                            className="pill-cinnabar px-2 py-0.5 font-semibold"
                          >
                            第 {d.line} 爻・{d.title} {d.symbol}（{d.nature}）
                          </span>
                        ))}
                      </div>

                      <div className="surface-card rounded-xl p-3.5 border border-[var(--accent-gold)]/55 flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-1.5 min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap text-xs">
                            <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                              本卦：{activeHex.unicode} {activeHex.name}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
                            <span className="font-serif-editorial font-bold text-sm tone-gold">
                              之卦：{activeMovingTransform.transformedHex.unicode}{" "}
                              {activeMovingTransform.transformedHex.name}（第{" "}
                              {activeMovingTransform.transformedHex.kingWen} 卦）
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.78]">
                            {activeMovingTransform.zhuxiRuleGuidance}
                          </p>
                          <div className="text-xs text-[var(--text-muted)] leading-relaxed">
                            <strong className="tone-gold">之卦卦辭：</strong>
                            {activeMovingTransform.transformedHex.guaCi}（
                            {activeMovingTransform.transformedHex.plainMeaning}）
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            openHexagramModal(activeMovingTransform.transformedHex.kingWen, {
                              resetMoving: true,
                            })
                          }
                          className="px-3 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer shrink-0"
                        >
                          詳讀之卦
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      目前為靜卦（無變爻）。點擊上方「初～上」任一爻位即可標記變爻，系統將即時推演【之卦】並套用朱熹《易學啟蒙》變占法則。
                    </p>
                  )}

                  {/* Save Current 6-Line + Moving Lines Record */}
                  <div className="pt-2.5 border-t border-[var(--border-subtle)]/75 flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={recordNote}
                      onChange={(e) => setRecordNote(e.target.value)}
                      placeholder="選填問事備註（如：Q3 轉職評估）..."
                      className="flex-1 min-w-[160px] px-3 py-1.5 rounded-lg mingli-field text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleSaveCurrentRecord}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg pill-gold text-xs font-bold cursor-pointer hover:opacity-90"
                    >
                      <BookmarkPlus className="w-3.5 h-3.5" />
                      紀錄此卦與變爻
                    </button>
                  </div>

                  {/* Saved 6-Line Moving-Line History List */}
                  {savedRecords.length > 0 && (
                    <div className="pt-2.5 border-t border-[var(--border-subtle)]/75 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                          <History className="w-3.5 h-3.5 tone-gold" />
                          已紀錄的六爻變卦（{savedRecords.length} 筆）
                        </span>
                        <span className="text-[10.5px] text-[var(--text-muted)]">點擊即可還原六爻與變爻</span>
                      </div>
                      <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                        {savedRecords.map((rec) => {
                          const bHex = getHexagramByKingWen(rec.baseKingWen);
                          const tHex = getHexagramByKingWen(rec.transformedKingWen);
                          return (
                            <div
                              key={rec.id}
                              className="surface-card rounded-lg px-3 py-2 border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs"
                            >
                              <button
                                type="button"
                                onClick={() => handleRestoreRecord(rec)}
                                className="min-w-0 flex-1 text-left cursor-pointer hover:opacity-85"
                              >
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                                    {bHex.unicode} {bHex.name}
                                  </span>
                                  {rec.movingLines.length > 0 ? (
                                    <>
                                      <span className="pill-cinnabar text-[10px] px-1.5 py-0 font-semibold">
                                        第 {rec.movingLines.join("、")} 爻變
                                      </span>
                                      <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
                                      <span className="font-serif-editorial font-semibold tone-gold">
                                        {tHex.unicode} {tHex.name}
                                      </span>
                                    </>
                                  ) : (
                                    <span className="tag-neutral text-[10px] px-1.5 py-0">靜卦</span>
                                  )}
                                  <span className="text-[10.5px] text-[var(--text-muted)] font-mono ml-auto">
                                    {rec.createdAt}
                                  </span>
                                </div>
                                <div className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                                  {rec.note}
                                </div>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRecord(rec.id)}
                                className="p-1 rounded text-[var(--text-muted)] hover:tone-cinnabar cursor-pointer shrink-0"
                                title="刪除此筆紀錄"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 5. Interactive 4-View Transformations (本卦・互卦・錯卦・綜卦) */}
                <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-bold text-sm tone-gold">
                      錯綜互卦四維視角
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      點擊任一卦立即開啟詳讀視窗
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {activeTransforms.map((tv) => {
                      const targetHex = getHexagramByBinary(tv.binary);
                      const isCurrent = targetHex.kingWen === activeHex.kingWen;
                      return (
                        <button
                          key={tv.role}
                          type="button"
                          onClick={() => openHexagramModal(targetHex.kingWen)}
                          className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                            isCurrent
                              ? "surface-card border-[var(--accent-gold)]"
                              : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                          }`}
                        >
                          <div className="text-[10.5px] font-bold tone-cinnabar">{tv.role}</div>
                          <div className="text-[15px] font-serif-editorial font-bold text-[var(--text-main)] mt-1">
                            {targetHex.unicode} {targetHex.name}
                          </div>
                          <div className="text-[10.5px] text-[var(--text-muted)] truncate mt-0.5">
                            {tv.roleTag}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Shao Yong Meihua Yishu (梅花易數・體用生克起卦) */}
      {activeTab === "meihua" && (
        <div className="space-y-5 animate-tab-enter">
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="section-kicker tone-gold">
                <Sparkles className="w-3.5 h-3.5" />
                宋・邵雍《梅花易數》體用生克起卦台
              </div>
              <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
                {(
                  [
                    ["time", "農曆時辰起卦"],
                    ["number", "靈動數字起卦"],
                    ["text", "測字語詞起卦"],
                    ["manual", "自選上下卦"],
                  ] as const
                ).map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMeihuaMode(m)}
                    className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      meihuaMode === m
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Sample Question Chips */}
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              {MEIHUA_SAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setMeihuaQuestion(q)}
                  className="text-[10.5px] px-2.5 py-1 rounded-full surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)] shrink-0 cursor-pointer transition-colors"
                >
                  範例：{q}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-5 space-y-1">
                <label className="text-[11px] font-semibold text-[var(--text-muted)]">
                  想釐清的主題（選填）
                </label>
                <input
                  type="text"
                  value={meihuaQuestion}
                  onChange={(e) => setMeihuaQuestion(e.target.value)}
                  placeholder="例如：近期合作提案節奏、轉職評估..."
                  className="w-full px-3 py-2 rounded-lg mingli-field text-xs"
                />
              </div>

              {meihuaMode === "number" && (
                <div className="md:col-span-4 grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10.5px] text-[var(--text-muted)]">上卦數</label>
                    <input
                      type="number"
                      min={1}
                      value={numA}
                      onChange={(e) => setNumA(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg mingli-field text-xs font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10.5px] text-[var(--text-muted)]">下卦數</label>
                    <input
                      type="number"
                      min={1}
                      value={numB}
                      onChange={(e) => setNumB(e.target.value)}
                      className="w-full px-2.5 py-2 rounded-lg mingli-field text-xs font-mono"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10.5px] text-[var(--text-muted)]">動爻數(選)</label>
                    <input
                      type="number"
                      min={1}
                      value={numC}
                      onChange={(e) => setNumC(e.target.value)}
                      placeholder="自動"
                      className="w-full px-2.5 py-2 rounded-lg mingli-field text-xs font-mono"
                    />
                  </div>
                </div>
              )}

              {meihuaMode === "text" && (
                <div className="md:col-span-4 space-y-1">
                  <label className="text-[10.5px] text-[var(--text-muted)]">
                    輸入漢字詞彙（自動實查康熙字典筆畫・前少後多取卦）
                  </label>
                  <input
                    type="text"
                    value={meihuaTextPhrase}
                    onChange={(e) => setMeihuaTextPhrase(e.target.value)}
                    placeholder="例如：天機玄樞、春風得意、轉職..."
                    className="w-full px-3 py-2 rounded-lg mingli-field text-xs"
                  />
                </div>
              )}

              {meihuaMode === "manual" && (
                <div className="md:col-span-4 grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <label className="text-[10.5px] text-[var(--text-muted)]">上卦</label>
                    <select
                      value={manualUpper}
                      onChange={(e) => setManualUpper(e.target.value as BaguaKey)}
                      className="w-full px-2 py-2 rounded-lg mingli-field text-xs"
                    >
                      {EIGHT_TRIGRAMS_DB.map((t) => (
                        <option key={t.key} value={t.key}>
                          {t.unicode} {t.key}({t.element})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10.5px] text-[var(--text-muted)]">下卦</label>
                    <select
                      value={manualLower}
                      onChange={(e) => setManualLower(e.target.value as BaguaKey)}
                      className="w-full px-2 py-2 rounded-lg mingli-field text-xs"
                    >
                      {EIGHT_TRIGRAMS_DB.map((t) => (
                        <option key={t.key} value={t.key}>
                          {t.unicode} {t.key}({t.element})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10.5px] text-[var(--text-muted)]">動爻</label>
                    <select
                      value={manualMoving}
                      onChange={(e) => setManualMoving(Number(e.target.value))}
                      className="w-full px-2 py-2 rounded-lg mingli-field text-xs"
                    >
                      {[1, 2, 3, 4, 5, 6].map((l) => (
                        <option key={l} value={l}>
                          第 {l} 爻動
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div className={meihuaMode === "time" ? "md:col-span-7 flex justify-end" : "md:col-span-3 flex justify-end"}>
                <button
                  type="button"
                  onClick={handleRunMeihua}
                  className="btn-imperial px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  立即起卦推演體用
                </button>
              </div>
            </div>
          </div>

          {/* Meihua 3-Stage Result: Primary -> Nuclear -> Changed */}
          <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="tag-slip text-[10.5px]">{meihuaResult.methodLabel}</span>
                  <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${TONE_PILL[meihuaResult.overallTone]}`}>
                    {meihuaResult.overallTrendLabel}
                    {typeof meihuaResult.overallScore === "number" ? ` · ${meihuaResult.overallScore}分` : ""}
                  </span>
                  <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-semibold ${TONE_PILL[meihuaResult.tiSeasonStrength.tone]}`}>
                    {meihuaResult.tiSeasonStrength.seasonLabel}・體卦{meihuaResult.tiSeasonStrength.status}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-muted)] font-mono">
                  {meihuaResult.formulaNote}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMeihuaModalOpen(true)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg btn-imperial text-[11px] font-bold cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  彈出完整體用報告
                </button>
                {(onSendToLiuyao || onOpenLiuyao) && (
                  <button
                    type="button"
                    onClick={() => {
                      const mask = [1, 2, 3, 4, 5, 6].map((l) => l === meihuaResult.movingLine);
                      handleBridgeToLiuyao(meihuaResult.primaryHex.binary, mask);
                    }}
                    className="surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)]/60 px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                    title="直接將本次梅花本卦與動爻帶入京房六爻納甲盤，驗證六親世應與旬空"
                  >
                    <Coins className="w-3.5 h-3.5 tone-gold" />
                    帶入六爻納甲再驗世應
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Clear Ti (體卦・自己) vs Yong (用卦・外境) Side-by-Side Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="surface-elevated rounded-xl p-3 border border-[var(--accent-gold)]/45 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold tone-gold">
                    體卦（自己・靜卦）：{meihuaResult.tiTrigram.unicode} {meihuaResult.tiTrigram.key}（屬{meihuaResult.tiTrigram.element}）
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${TONE_PILL[meihuaResult.tiSeasonStrength.tone]}`}>
                    月令{meihuaResult.tiSeasonStrength.status}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-secondary)]">
                  位置：{meihuaResult.tiPosition === "upper" ? "上卦" : "下卦"} · 類象：{meihuaResult.tiTrigram.imageryList.slice(0, 3).join("、")}
                </div>
              </div>
              <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--text-main)]">
                    用卦（外境・動卦）：{meihuaResult.yongTrigram.unicode} {meihuaResult.yongTrigram.key}（屬{meihuaResult.yongTrigram.element}）
                  </span>
                  <span className="pill-cinnabar text-[10px] px-2 py-0.5 font-bold">
                    動在 {meihuaResult.movingLineName}
                  </span>
                </div>
                <div className="text-[11px] text-[var(--text-secondary)]">
                  位置：{meihuaResult.tiPosition === "upper" ? "下卦" : "上卦"} · 類象：{meihuaResult.yongTrigram.imageryList.slice(0, 3).join("、")}
                </div>
              </div>
            </div>

            <div className="editorial-callout callout-gold px-4 py-3.5 space-y-2">
              <p className="text-[13.5px] leading-[1.88] text-[var(--text-main)]">
                {meihuaResult.overallSynthesis}
              </p>
              {meihuaResult.actionDirective && (
                <p className="text-[12.5px] leading-[1.8] text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]/70">
                  <strong className="tone-gold">核心行動節奏：</strong>
                  {meihuaResult.actionDirective}
                </p>
              )}
              {meihuaResult.responseTiming && (
                <p className="text-xs leading-[1.75] text-[var(--text-muted)]">
                  <strong className="text-[var(--text-main)]">克應應期與方位：</strong>
                  {meihuaResult.responseTiming.timingHint}
                </p>
              )}
            </div>

            {/* 3-Stage Hexagram Visual Progression */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {[
                {
                  stage: "一、本卦（初段・現況）",
                  hex: meihuaResult.primaryHex,
                  moving: meihuaResult.movingLine,
                  evalItem: meihuaResult.stages.initial,
                  badge: `體：${meihuaResult.tiTrigram.key}(${meihuaResult.tiTrigram.element}) ／ 用：${meihuaResult.yongTrigram.key}(${meihuaResult.yongTrigram.element})`,
                },
                {
                  stage: "二、互卦（中段・隱藏過程）",
                  hex: meihuaResult.nuclearHex,
                  moving: undefined,
                  evalItem: meihuaResult.stages.middleTi,
                  badge: `體互：${meihuaResult.stages.middleTi.relationZh} ／ 用互：${meihuaResult.stages.middleYong.relationZh}`,
                },
                {
                  stage: "三、變卦（終局・演化結果）",
                  hex: meihuaResult.changedHex,
                  moving: undefined,
                  evalItem: meihuaResult.stages.final,
                  badge: `變用：${meihuaResult.stages.final.targetTrigram.key}(${meihuaResult.stages.final.targetTrigram.element}) · ${meihuaResult.stages.final.relationZh}`,
                },
              ].map((card) => (
                <div
                  key={card.stage}
                  className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-bold text-[var(--text-muted)]">
                        {card.stage}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${TONE_PILL[card.evalItem.tone]}`}>
                        {card.evalItem.relationZh}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 py-1">
                      <HexagramLinesVisual binary={card.hex.binary} movingLine={card.moving} compact />
                      <div className="min-w-0">
                        <div className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                          {card.hex.unicode} {card.hex.name}
                        </div>
                        <div className="text-[10.5px] tone-gold font-semibold">
                          {card.badge}
                        </div>
                      </div>
                    </div>

                    <p className="text-[12.5px] leading-[1.8] text-[var(--text-secondary)]">
                      {card.evalItem.plainExplain}
                    </p>
                    <p className="font-serif-editorial text-xs text-[var(--text-muted)] leading-[1.75] pt-1.5 border-t border-[var(--border-subtle)]/70">
                      <strong className="text-[var(--text-main)]">卦辭：</strong>
                      {card.hex.guaCi}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedKingWen(card.hex.kingWen);
                      setHexModalOpen(true);
                    }}
                    className="text-[10.5px] font-semibold tone-gold hover:underline text-left cursor-pointer pt-1"
                  >
                    彈出詳讀【{card.hex.name}】完整原典與十翼 →
                  </button>
                </div>
              ))}
            </div>

            {meihuaHistory.length > 0 && (
              <div className="pt-3 border-t border-[var(--border-subtle)]/75 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                    <History className="w-3.5 h-3.5 tone-gold" />
                    近期梅花起卦紀錄（{meihuaHistory.length} 筆）
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMeihuaHistory([]);
                      try {
                        window.localStorage.removeItem(MEIHUA_HISTORY_STORAGE_KEY);
                      } catch {
                        // Ignore
                      }
                    }}
                    className="text-[10.5px] text-[var(--text-muted)] hover:tone-cinnabar cursor-pointer"
                  >
                    清除紀錄
                  </button>
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                  {meihuaHistory.map((item, idx) => (
                    <button
                      key={`${item.formulaNote}-${idx}`}
                      type="button"
                      onClick={() => setMeihuaResult(item)}
                      className="shrink-0 surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl px-3 py-2 text-left text-[11px] space-y-0.5 cursor-pointer max-w-[220px]"
                    >
                      <div className="font-bold text-[var(--text-main)] truncate">
                        {item.primaryHex.unicode} {item.primaryHex.name} → {item.changedHex.unicode} {item.changedHex.name}
                      </div>
                      <div className="text-[10px] tone-gold truncate">
                        {item.overallTrendLabel} · 動{item.movingLineName}
                      </div>
                      <div className="text-[10px] text-[var(--text-muted)] truncate">
                        {item.question}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Unified AppDialog Modals for Spacious Reading & Interactive Coin Casting */}
      <HexagramDeepReadModal
        open={hexModalOpen}
        onOpenChange={setHexModalOpen}
        kingWen={activeHex.kingWen}
        onSelectKingWen={(kw) => setSelectedKingWen(kw)}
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
