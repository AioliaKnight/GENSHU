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
} from "@/components/panels/iching/IchingReadingModals";
import { MeihuaYishuStudio } from "@/components/panels/iching/MeihuaYishuStudio";
import {
  BaguaCompassSvg,
  type BaguaArrangement,
} from "@/components/panels/iching/BaguaCompassSvg";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { LiuYaoPanel, type LiuYaoHandoffPayload } from "@/components/panels/LiuYaoPanel";
import { HeluoLishuStudioTab } from "@/components/panels/iching/HeluoLishuStudioTab";
import { ZhuXiMovingFocusCard } from "@/components/panels/iching/ZhuXiMovingFocusCard";
import {
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  ChevronDown,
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
  X,
  ArrowLeftRight,
} from "lucide-react";

export type IchingStudioTab = "liuyao" | "heluo" | "meihua" | "hexagrams" | "bagua";

const ICHING_TAB_GUIDES: Record<
  IchingStudioTab,
  {
    title: string;
    shortSub: string;
    bestFor: string;
    method: string;
    difference: string;
  }
> = {
  liuyao: {
    title: "京房六爻・大六壬",
    shortSub: "問具體事・成敗應期",
    bestFor: "針對單一明確問題（投資進場、轉職、談判、感情走向）判斷具體成敗與時間點。",
    method: "以銅錢、數字或時間起卦，排定八宮、世應、六親、六神、月日旺衰與《增刪卜易》16 條實戰法則，並可切換大六壬三傳十二將。",
    difference: "最偏實戰吉凶與應期精算，不單看卦辭字面，重點在六親生剋與動變力量。",
  },
  heluo: {
    title: "河洛理數・命卦",
    shortSub: "八字轉卦・先後天大運",
    bestFor: "依出生四柱天干地支換算「先天命卦、元堂爻、後天命卦」，鳥瞰前半生與後半生 12 步大運軌跡。",
    method: "以宋代陳摶、邵雍《河洛理數》起例：天干配洛書數、地支配河圖生成數，滿 25/30 遞減與三元五數寄宮定先天卦，安元堂爻後翻出後天卦，並以陽爻管 9 年、陰爻管 6 年推演歲運。",
    difference: "銜接八字四柱與《周易》64 卦的本命長線推命法，適合看人生上下半場結構轉折。",
  },
  meihua: {
    title: "梅花易數・體用",
    shortSub: "靈感速斷・趨勢轉折",
    bestFor: "臨時起念、想用靈感數字、字數或當下時間，三秒掌握事件大方向與發展脈絡。",
    method: "依宋代邵雍心法，將無動爻之卦定為「體（自己）」、含動爻之卦定為「用（外境）」，以五行生剋看初段、中段（互卦）與終局（變卦）。",
    difference: "起卦最輕快、門檻最低，適合快速掌握趨勢與互動強弱。",
  },
  hexagrams: {
    title: "64 卦全典・變爻",
    shortSub: "查原典白話・朱熹變爻",
    bestFor: "查詢特定一卦的古籍原文與白話解析，或把手上已知的六爻線型反查卦象與動爻。",
    method: "收錄完整 64 卦《卦辭・彖傳・大象傳・雜卦傳》、錯綜互卦四變結構，並內建朱熹多動爻斷法與本機紀錄收藏。",
    difference: "偏重經典義理研究與深度閱讀，也可一鍵將起出的卦送進「京房六爻」做納甲驗證。",
  },
  bagua: {
    title: "先後天八卦羅盤",
    shortSub: "基礎意象・手動組卦",
    bestFor: "從零認識乾兌離震巽坎艮坤八個基本符號，並自由組合上下卦觀察 64 卦如何形成。",
    method: "提供伏羲先天八卦（自然本體）與文王後天八卦（時空方位）雙模式切換，點選任意兩卦即時對應合成 64 卦。",
    difference: "屬於易理基礎百科與視覺羅盤，適合打底理解八卦原型與方位屬性。",
  },
};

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
  const [finderMode, setFinderMode] = useState<"none" | "trigrams" | "palace" | "sixline">("none");
  const [upperQuickFilter, setUpperQuickFilter] = useState<BaguaKey | "all">("all");
  const [lowerQuickFilter, setLowerQuickFilter] = useState<BaguaKey | "all">("all");
  const [dossierTab, setDossierTab] = useState<"classics" | "moving" | "transforms">("classics");
  const [localLiuyaoCast, setLocalLiuyaoCast] = useState<LiuYaoHandoffPayload | null>(null);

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
  const [tenWingsModalOpen, setTenWingsModalOpen] = useState(false);
  const [matrixOrder, setMatrixOrder] = useState<"kingwen" | "bagong">("kingwen");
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
      const yongEntry = h.kingWen === 1 ? YONG_JIU_YONG_LIU_DB[1] : h.kingWen === 2 ? YONG_JIU_YONG_LIU_DB[2] : null;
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
      setSelectedKingWen(filteredHexagrams[0].kingWen);
    }
  }, [effectiveSixLinePattern, upperQuickFilter, lowerQuickFilter, filteredHexagrams]);

  // Consume bidirectional handoff from LiuYaoPanel (restore exact 6 lines + moving lines)
  useEffect(() => {
    if (!pendingInspect || pendingInspect.binary.length !== 6) return;
    const targetHex = getHexagramByBinary(pendingInspect.binary);
    setActiveTab("hexagrams");
    setSearchQuery("");
    setSelectedKingWen(targetHex.kingWen);
    setSixLineSlots(pendingInspect.binary.split("") as SixLineSlot[]);
    setMovingMask([1, 2, 3, 4, 5, 6].map((l) => pendingInspect.movingLines.includes(l)));
    if (pendingInspect.movingLines.length > 0) setDossierTab("moving");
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
    setSelectedKingWen(targetHex.kingWen);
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
      {/* Unified Zhouyi & Divination Studio Masthead */}
      <section className="antique-frame archival-corner-frame rounded-xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="tier-tag-static font-serif-editorial text-[11px] tracking-[0.08em]">
                周易占卜與六爻專館
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                六爻納甲 · 河洛理數 · 梅花易數 · 64 卦全典 · 八卦羅盤
              </span>
            </div>
            <h2 className="type-heading text-lg sm:text-xl text-[var(--text-main)]">
              東方易占整合工坊
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowMethodCompare((v) => !v)}
            className="btn-ghost-utility rounded-lg px-2.5 py-1.5 text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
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

        {/* 5 Intent-Driven Zero-Overlap Studio Tabs */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5 p-1 rounded-xl segmented-track text-xs"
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
          ).map(([k, lbl, sub, Icon]) => {
            const active = activeTab === k;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(k)}
                className={`min-h-[46px] px-3 py-2 rounded-lg flex flex-col items-start sm:items-center justify-center gap-0.5 cursor-pointer transition-all text-left sm:text-center ${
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
                  className={`text-[10.5px] leading-tight ${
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
                  className={`text-left rounded-lg p-2.5 border transition-colors cursor-pointer space-y-1 ${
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
                      <span className="text-[10px] font-semibold text-[var(--accent-brand)]">
                        檢視中
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                    {g.bestFor}
                  </p>
                  <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed">
                    {g.difference}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>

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

      {/* TAB 2: Complete 64-Hexagram Classical Archive & Zhu Xi Moving-Line Studio */}
      {activeTab === "hexagrams" && (
        <div className="space-y-4 animate-tab-enter">
          {/* User-Centric Clean Query Bar (Search-First, Collapsible Pickers) */}
          <div className="surface-card rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-2.5">
            {/* Row 1: Prominent Search Input + Section Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[230px]">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="輸入卦名、卦號、關鍵字、384 爻辭（如 潛龍、飛龍在天）或六爻（797686）..."
                  className="w-full pl-9 pr-8 py-2.5 rounded-xl mingli-field text-[12.5px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    aria-label="清除搜尋"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
                {(["all", "上經", "下經"] as const).map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setSectionFilter(sec)}
                    className={`px-2.5 py-1.5 rounded-md font-semibold cursor-pointer ${
                      sectionFilter === sec
                        ? "btn-imperial"
                        : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {sec === "all" ? "全 64 卦" : sec}
                  </button>
                ))}
              </div>
            </div>

            {/* Row 2: Compact Collapsible Filter Triggers (Left) & Utility Tools (Right) */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[var(--text-muted)] font-semibold mr-0.5">找卦方式：</span>
                {(
                  [
                    {
                      mode: "trigrams" as const,
                      label: "上下卦組卦",
                      activeCount: (upperQuickFilter !== "all" ? 1 : 0) + (lowerQuickFilter !== "all" ? 1 : 0),
                    },
                    {
                      mode: "sixline" as const,
                      label: "六爻陰陽",
                      activeCount: hasVisualSixLineFilter ? 1 : 0,
                    },
                    {
                      mode: "palace" as const,
                      label: "京房八宮",
                      activeCount: palaceFilter !== "all" ? 1 : 0,
                    },
                  ]
                ).map((item) => {
                  const isOpen = finderMode === item.mode;
                  return (
                    <button
                      key={item.mode}
                      type="button"
                      onClick={() => setFinderMode(isOpen ? "none" : item.mode)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold cursor-pointer transition-colors ${
                        isOpen || item.activeCount > 0
                          ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] text-[var(--accent-brand)]"
                          : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.activeCount > 0 && (
                        <span className="px-1 rounded-full bg-[var(--accent-brand)] text-white text-[9.5px] leading-tight">
                          {item.activeCount}
                        </span>
                      )}
                      <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  );
                })}

                {(upperQuickFilter !== "all" ||
                  lowerQuickFilter !== "all" ||
                  palaceFilter !== "all" ||
                  hasVisualSixLineFilter ||
                  sectionFilter !== "all" ||
                  searchQuery.trim() !== "") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSectionFilter("all");
                      setUpperQuickFilter("all");
                      setLowerQuickFilter("all");
                      setPalaceFilter("all");
                      setSixLineSlots(["*", "*", "*", "*", "*", "*"]);
                    }}
                    className="px-2 py-1 rounded-lg pill-cinnabar text-[10.5px] font-semibold cursor-pointer"
                  >
                    重設篩選
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setCoinModalTab("coins");
                    setCoinModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg pill-gold font-bold cursor-pointer hover:opacity-90"
                  title="使用三枚銅錢模擬起出完整六爻與變爻"
                >
                  <Coins className="w-3.5 h-3.5" />
                  三錢起卦
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCoinModalTab("zhuxi");
                    setCoinModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
                  title="檢視南宋朱熹《易學啟蒙》0～6 爻變占斷法速查表"
                >
                  <HelpCircle className="w-3.5 h-3.5 tone-gold" />
                  變爻斷法
                </button>
                <button
                  type="button"
                  onClick={() => setTenWingsModalOpen(true)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
                  title="通讀《繫辭上下》《說卦》《序卦》《雜卦》《乾坤文言》十翼原典"
                >
                  <BookOpen className="w-3.5 h-3.5 tone-gold" />
                  十翼通讀
                </button>
              </div>
            </div>

            {/* Subtle Quick-Example Row (Only when search is empty and no finder drawer is open) */}
            {finderMode === "none" && !searchQuery.trim() && (
              <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-[var(--text-muted)] pt-0.5">
                <span>試試搜尋：</span>
                {[
                  { label: "潛龍", q: "潛龍", toMoving: false },
                  { label: "飛龍在天", q: "飛龍在天", toMoving: false },
                  { label: "履霜", q: "履霜", toMoving: false },
                  { label: "用九", q: "用九", toMoving: false },
                  { label: "797686（含變爻）", q: "797686", toMoving: true },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setSearchQuery(chip.q);
                      if (chip.toMoving) setDossierTab("moving");
                    }}
                    className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[var(--text-secondary)] cursor-pointer transition-colors"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}

            {parsedTextSixLines && (
              <div className="flex items-center gap-2 text-[11px]">
                <span className="pill-jade text-[10.5px] px-2 py-0.5 font-mono font-bold">
                  已辨識六爻：{parsedTextSixLines.join("")}（初→上）
                </span>
              </div>
            )}

            {/* Collapsible Drawer 1: 2-Click Upper × Lower Trigram Quick Picker */}
            {finderMode === "trigrams" && (
              <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 space-y-2 text-[11px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[var(--text-muted)] font-semibold w-16 shrink-0">上卦（外）：</span>
                  <button
                    type="button"
                    onClick={() => setUpperQuickFilter("all")}
                    className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                      upperQuickFilter === "all"
                        ? "pill-gold"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    全部
                  </button>
                  {EIGHT_TRIGRAMS_DB.map((t) => (
                    <button
                      key={`uq-${t.key}`}
                      type="button"
                      onClick={() => setUpperQuickFilter(t.key)}
                      className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                        upperQuickFilter === t.key
                          ? "btn-imperial"
                          : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {t.unicode} {t.key}（{t.nature}）
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[var(--text-muted)] font-semibold w-16 shrink-0">下卦（內）：</span>
                  <button
                    type="button"
                    onClick={() => setLowerQuickFilter("all")}
                    className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                      lowerQuickFilter === "all"
                        ? "pill-gold"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    全部
                  </button>
                  {EIGHT_TRIGRAMS_DB.map((t) => (
                    <button
                      key={`lq-${t.key}`}
                      type="button"
                      onClick={() => setLowerQuickFilter(t.key)}
                      className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                        lowerQuickFilter === t.key
                          ? "btn-imperial"
                          : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {t.unicode} {t.key}（{t.nature}）
                    </button>
                  ))}

                  {(upperQuickFilter !== "all" || lowerQuickFilter !== "all") && (
                    <div className="flex items-center gap-1.5 ml-auto">
                      {upperQuickFilter !== "all" && lowerQuickFilter !== "all" && (
                        <button
                          type="button"
                          onClick={() => {
                            const u = upperQuickFilter;
                            const l = lowerQuickFilter;
                            setUpperQuickFilter(l);
                            setLowerQuickFilter(u);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] hover:border-[var(--accent-gold)] text-[10.5px] font-semibold cursor-pointer"
                          title="互換上下卦（綜／反對參考）"
                        >
                          <ArrowLeftRight className="w-3 h-3 tone-gold" />
                          上下互換
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setUpperQuickFilter("all");
                          setLowerQuickFilter("all");
                        }}
                        className="px-2 py-0.5 rounded-md pill-cinnabar text-[10.5px] font-semibold cursor-pointer"
                      >
                        清除上下卦
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Collapsible Drawer 2: Jing Fang Eight Palaces */}
            {finderMode === "palace" && (
              <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 flex flex-wrap items-center gap-1.5 text-[11px]">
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
            )}

            {/* Collapsible Drawer 3: 6-Line Binary Pattern Finder */}
            {finderMode === "sixline" && (
              <div className="pt-2.5 border-t border-[var(--border-subtle)]/80 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="text-[var(--text-muted)]">
                    依初爻至上爻陰陽快速篩選符合卦象
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div className="inline-flex p-0.5 rounded-md segmented-track text-[10px]">
                      <button
                        type="button"
                        onClick={() => setSixLineInputOrder("bottom-to-top")}
                        className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                          sixLineInputOrder === "bottom-to-top"
                            ? "btn-imperial"
                            : "text-[var(--text-muted)]"
                        }`}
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
                      >
                        輸入：上→初
                      </button>
                    </div>
                    {hasVisualSixLineFilter && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setSixLineSlots((prev) =>
                              prev.map((v) => (v === "1" ? "0" : v === "0" ? "1" : "*"))
                            )
                          }
                          className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-soft)] text-[10.5px] font-semibold cursor-pointer"
                        >
                          反轉陰陽
                        </button>
                        <button
                          type="button"
                          onClick={() => setSixLineSlots(["*", "*", "*", "*", "*", "*"])}
                          className="px-2 py-0.5 rounded-md pill-cinnabar text-[10.5px] font-semibold cursor-pointer"
                        >
                          清除篩選
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {[
                    { idx: 0, label: "初爻", group: "下卦" },
                    { idx: 1, label: "二爻", group: "下卦" },
                    { idx: 2, label: "三爻", group: "下卦" },
                    { idx: 3, label: "四爻", group: "上卦" },
                    { idx: 4, label: "五爻", group: "上卦" },
                    { idx: 5, label: "上爻", group: "上卦" },
                  ].map(({ idx, label, group }) => {
                    const val = sixLineSlots[idx];
                    return (
                      <div
                        key={idx}
                        className={`rounded-lg p-1.5 border ${
                          val !== "*"
                            ? "surface-card border-[var(--accent-gold)]"
                            : "surface-elevated border-[var(--border-subtle)]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[9.5px] text-[var(--text-muted)] mb-1">
                          <span className="font-semibold text-[var(--text-main)]">{label}</span>
                          <span>{group}</span>
                        </div>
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
                              className={`py-1 rounded font-semibold cursor-pointer ${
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
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: 64-Hexagram Archival Index (4 cols for balanced reading space) */}
            <div className="lg:col-span-4 surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/75">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                  <Grid3X3 className="w-4 h-4 tone-gold" />
                  {matrixOrder === "kingwen" ? "文王六十四卦矩陣" : "京房八宮歸魂矩陣"}
                  <span className="text-xs font-sans font-normal text-[var(--text-muted)]">
                    （{filteredHexagrams.length} 卦）
                  </span>
                </span>
                <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[10.5px]">
                  <button
                    type="button"
                    onClick={() => setMatrixOrder("kingwen")}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      matrixOrder === "kingwen" ? "btn-imperial" : "text-[var(--text-muted)]"
                    }`}
                  >
                    文王序
                  </button>
                  <button
                    type="button"
                    onClick={() => setMatrixOrder("bagong")}
                    className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
                      matrixOrder === "bagong" ? "btn-imperial" : "text-[var(--text-muted)]"
                    }`}
                  >
                    八宮序
                  </button>
                </div>
              </div>

              {filteredHexagrams.length === 0 ? (
                <div className="reading-well p-6 text-center space-y-2.5">
                  <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    目前篩選條件下無符合卦象
                  </div>
                  <p className="text-xs text-[var(--text-muted)]">
                    請檢查搜尋關鍵字、上下卦／八宮篩選或六爻陰陽組合是否衝突。
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSectionFilter("all");
                      setUpperQuickFilter("all");
                      setLowerQuickFilter("all");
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
                <div
                  className={
                    Object.keys(matchedYaoByKingWen).length > 0
                      ? "space-y-2 max-h-[680px] overflow-y-auto pr-1"
                      : "grid grid-cols-3 gap-1.5 max-h-[720px] overflow-y-auto pr-1"
                  }
                >
                  {filteredHexagrams.map((h) => {
                    const isSel = h.kingWen === activeHex.kingWen;
                    const yaoHits = matchedYaoByKingWen[h.kingWen] ?? [];
                    if (Object.keys(matchedYaoByKingWen).length > 0) {
                      return (
                        <button
                          key={h.kingWen}
                          type="button"
                          onClick={() => setSelectedKingWen(h.kingWen)}
                          onDoubleClick={() => openHexagramModal(h.kingWen)}
                          className={`w-full p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            isSel
                              ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                              : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-xl tone-gold shrink-0">{h.unicode}</span>
                              <span className="font-serif-editorial font-bold text-[13.5px] text-[var(--text-main)] truncate">
                                #{String(h.kingWen).padStart(2, "0")} {h.name}
                              </span>
                            </div>
                            <span className="text-[10.5px] text-[var(--text-muted)] shrink-0">
                              {h.upperTrigram}上{h.lowerTrigram}下 · {h.palace}宮
                            </span>
                          </div>
                          {yaoHits.length > 0 && (
                            <div className="mt-1.5 space-y-1">
                              {yaoHits.slice(0, 2).map((yh) => (
                                <div
                                  key={`${h.kingWen}-hit-${yh.line}`}
                                  className="text-[11.5px] font-serif-editorial leading-relaxed bg-[var(--bg-surface)]/70 px-2 py-1 rounded-md space-y-0.5"
                                >
                                  <div className="tone-gold">{yh.text}</div>
                                  <div className="text-[10.5px] text-[var(--text-muted)]">
                                    《小象》：{yh.xiaoXiang}
                                  </div>
                                </div>
                              ))}
                              {yaoHits.length > 2 && (
                                <div className="text-[10px] text-[var(--text-muted)] pl-1">
                                  另有 {yaoHits.length - 2} 條符合爻辭⋯
                                </div>
                              )}
                            </div>
                          )}
                        </button>
                      );
                    }

                    return (
                      <button
                        key={h.kingWen}
                        type="button"
                        onClick={() => setSelectedKingWen(h.kingWen)}
                        onDoubleClick={() => openHexagramModal(h.kingWen)}
                        className={`group p-2 rounded-xl border text-center transition-colors cursor-pointer active:scale-[0.98] ${
                          isSel
                            ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                            : "surface-elevated border-transparent hover:border-[var(--accent-gold)]"
                        }`}
                        title={`點擊選取第 ${h.kingWen} 卦 ${h.name}`}
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
                          <span>#{String(h.kingWen).padStart(2, "0")}</span>
                          <span>
                            {matrixOrder === "bagong"
                              ? `${h.palace}·${computeJingFangPalaceMeta(h.binary).rankName.replace("卦", "")}`
                              : `${h.palace}宮`}
                          </span>
                        </div>
                        <div className="text-[24px] leading-tight tone-gold my-0.5">{h.unicode}</div>
                        <div className="text-[12.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
                          {h.name}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)] truncate">
                          {h.upperTrigram}上{h.lowerTrigram}下
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Spacious 8-Col Hexagram Reading & Moving-Line Studio */}
            <div className="lg:col-span-8 space-y-4">
              <div className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
                <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-[var(--border-subtle)]">
                  <div className="space-y-1.5 min-w-0 flex-1">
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

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setHexModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg btn-imperial text-xs font-bold cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        全六爻沉浸詳讀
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

                  <div className="surface-elevated rounded-xl p-3 pr-5 border border-[var(--border-subtle)] shrink-0 text-center space-y-1.5">
                    <HexagramLinesVisual
                      binary={activeHex.binary}
                      movingLines={activeMovingTransform.movingLines}
                      onToggleLine={toggleMovingAt}
                    />
                    <div className="text-[10px] text-[var(--text-muted)]">點擊爻線標記變爻</div>
                  </div>
                </div>

                {/* Always-Visible 1-Click Moving-Line Strip (初爻～上爻) */}
                <div className="surface-elevated rounded-xl p-2.5 border border-[var(--border-subtle)] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-1.5 font-bold text-[var(--text-main)] flex-wrap">
                      <Sparkles className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
                      <span>設定變爻：</span>
                      <span className="font-normal text-[var(--text-secondary)]">
                        {activeMovingTransform.movingLines.length === 0
                          ? "目前為靜卦（點任一爻即可推演變卦）"
                          : `${activeMovingTransform.zhuxiRuleTitle} → ${activeMovingTransform.transformedHex.unicode} ${activeMovingTransform.transformedHex.name}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {activeMovingTransform.movingLines.length > 0 && dossierTab !== "moving" && (
                        <button
                          type="button"
                          onClick={() => setDossierTab("moving")}
                          className="px-2 py-0.5 rounded-md btn-imperial text-[10.5px] font-semibold cursor-pointer"
                        >
                          看朱熹斷法 →
                        </button>
                      )}
                      {hasAnyMovingLine && (
                        <button
                          type="button"
                          onClick={() => setMovingMask([false, false, false, false, false, false])}
                          className="px-2 py-0.5 rounded-md surface-card border border-[var(--border-soft)] hover:border-[var(--accent-cinnabar)] text-[10.5px] font-semibold cursor-pointer"
                        >
                          清除變爻
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {[0, 1, 2, 3, 4, 5].map((idx) => {
                      const bit = (activeHex.binary[idx] === "1" ? "1" : "0") as "1" | "0";
                      const title = formatZhouyiLineTitle(idx, bit);
                      const isMov = effectiveMovingMask[idx];
                      const sym = bit === "1" ? "○" : "×";
                      return (
                        <button
                          key={`quick-mov-${idx}`}
                          type="button"
                          onClick={() => toggleMovingAt(idx)}
                          className={`py-1.5 px-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                            isMov
                              ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] tone-cinnabar"
                              : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-gold)] hover:text-[var(--text-main)]"
                          }`}
                        >
                          {title}
                          {isMov ? ` ${sym}` : ""}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dossier Sub-Tabs */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl segmented-track text-xs">
                  {(
                    [
                      ["classics", "原典十翼與白話"],
                      [
                        "moving",
                        `變爻斷卦${
                          activeMovingTransform.movingLines.length > 0
                            ? `（${activeMovingTransform.movingLines.length} 變）`
                            : "（本／變卦）"
                        }`,
                      ],
                      ["transforms", "錯綜互卦與紀錄"],
                    ] as const
                  ).map(([k, lbl]) => {
                    const active = dossierTab === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setDossierTab(k)}
                        className={`py-2 px-2 rounded-lg font-bold cursor-pointer transition-colors ${
                          active
                            ? "btn-imperial"
                            : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {lbl}
                      </button>
                    );
                  })}
                </div>

                {dossierTab === "classics" && (
                  <div className="space-y-4 animate-tab-enter">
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

                    {/* Full 6-Line Original YaoCi Index (Click any line to toggle as moving line) */}
                    <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-editorial font-bold text-[13px] tone-gold">
                          本卦全六爻原典爻辭
                        </span>
                        <span className="text-[10.5px] text-[var(--text-muted)]">
                          點擊任一爻辭即標記為動爻並推演變卦
                        </span>
                      </div>
                      <div className="divide-y divide-[var(--border-subtle)]/70">
                        {activeYaoCiList.map((entry, idx) => {
                          const isMov = effectiveMovingMask[idx];
                          const qLower = searchQuery.trim().toLowerCase();
                          const isSearchHit = qLower.length > 0 && (entry.text.toLowerCase().includes(qLower) || entry.xiaoXiang.toLowerCase().includes(qLower));
                          return (
                            <button
                              key={`classic-yao-${activeHex.kingWen}-${entry.line}`}
                              type="button"
                              onClick={() => toggleMovingAt(idx)}
                              className={`w-full py-2 px-2.5 text-left flex items-start justify-between gap-2.5 rounded-lg transition-colors cursor-pointer ${
                                isMov
                                  ? "bg-[var(--accent-cinnabar-bg)]"
                                  : isSearchHit
                                  ? "bg-[var(--accent-gold-bg)]"
                                  : "hover:bg-[var(--bg-surface)]/70"
                              }`}
                            >
                              <div className="space-y-0.5 min-w-0">
                                <div className="font-serif-editorial text-[13px] leading-[1.78] text-[var(--text-main)]">
                                  {entry.text}
                                </div>
                                <div className="font-serif-editorial text-[11.5px] tone-gold leading-[1.65]">
                                  《小象》：{entry.xiaoXiang}
                                </div>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                                {isSearchHit && (
                                  <span className="pill-gold text-[10px] px-1.5 py-0.5 font-semibold">
                                    符合
                                  </span>
                                )}
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                                    isMov
                                      ? "pill-cinnabar"
                                      : entry.tendency === "吉"
                                      ? "pill-jade"
                                      : entry.tendency === "凶"
                                      ? "pill-cinnabar"
                                      : "surface-card text-[var(--text-muted)]"
                                  }`}
                                >
                                  {isMov ? "已設動爻" : entry.tendency}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                        {activeYongEntry && (
                          <div className="pt-2 mt-1 text-[12.5px] font-serif-editorial leading-[1.78] tone-gold px-2.5">
                            <strong>{activeYongEntry.title}：</strong>
                            {activeYongEntry.text}（{activeYongEntry.plainGuide}）
                          </div>
                        )}
                      </div>
                    </div>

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
                  </div>
                )}

                {dossierTab === "moving" && (
                  <div className="space-y-3.5 animate-tab-enter">
                    <ZhuXiMovingFocusCard
                      transform={activeMovingTransform}
                      onInspectHexagram={(kingWen) =>
                        openHexagramModal(kingWen, { resetMoving: false })
                      }
                    />
                  </div>
                )}

                {dossierTab === "transforms" && (
                  <div className="space-y-4 animate-tab-enter">
                    <div className="space-y-2.5">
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

                    <div className="pt-3 border-t border-[var(--border-subtle)]/75 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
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

                      {savedRecords.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                              <History className="w-3.5 h-3.5 tone-gold" />
                              已紀錄的六爻變卦（{savedRecords.length} 筆）
                            </span>
                            <span className="text-[10.5px] text-[var(--text-muted)]">點擊還原至變爻斷卦</span>
                          </div>
                          <div className="space-y-1.5 max-h-[200px] overflow-y-auto pr-1">
                            {savedRecords.map((rec) => {
                              const bHex = getHexagramByKingWen(rec.baseKingWen);
                              const tHex = getHexagramByKingWen(rec.transformedKingWen);
                              return (
                                <div
                                  key={rec.id}
                                  className="surface-elevated rounded-lg px-3 py-2 border border-[var(--border-subtle)] flex items-center justify-between gap-2 text-xs"
                                >
                                  <button
                                    type="button"
                                    onClick={() => {
                                      handleRestoreRecord(rec);
                                      setDossierTab("moving");
                                    }}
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
                  </div>
                )}
              </div>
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

      <TenWingsReaderModal
        open={tenWingsModalOpen}
        onClose={() => setTenWingsModalOpen(false)}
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
