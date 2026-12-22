"use client";

import React, { useEffect, useId, useMemo, useState } from "react";
import type {
  BirthRuneProfile,
  DrawnRuneItem,
  ElementName,
  NumerologyProfile,
  RuneAett,
  RuneDefinition,
  RuneSpreadId,
  RuneSpreadResult,
} from "@/lib/types";
import {
  buildChiseledRunePaths,
  castRunes,
  decodeRunesToLatin,
  ELDER_FUTHARK_24,
  evaluateManualRunes,
  RUNE_PRONUNCIATION_MAP,
  RUNE_SPREAD_META,
  transliterateToRunes,
  type RunicDialect,
  type RunicSeparator,
} from "@/lib/engines/runesEngine";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { formatScoreWithBand, SCORE_BASELINE_NOTE } from "@/lib/scoreBands";
import { XI_YONG_BASIS_LABEL } from "@/lib/xiYongSource";
import { ResultShareBar } from "@/components/common/ResultShareBar";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import {
  ArrowLeftRight,
  BookOpen,
  Compass,
  Dices,
  Hand,
  Hash,
  History,
  Languages,
  LayoutGrid,
  RotateCw,
  Rows3,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Volume2,
  Wand2,
  X,
} from "lucide-react";

type RunesSubTab = "oracle" | "lexicon" | "transliterate" | "numerology";

const SAMPLE_RUNE_QUESTIONS = [
  "這個合作案或專案，接下來三個月該如何破局？",
  "選項 A（穩守升級）vs 選項 B（跨界開新局），哪條路更順？",
  "此刻最需要我看清的核心盲點與行動密碼是什麼？",
];

type RuneQuestionTabId = "recommended" | "career" | "love" | "choice" | "inner";

const RUNE_SPREAD_RECOMMENDED_QUESTIONS: Record<RuneSpreadId, string[]> = {
  single: [
    "此刻最需要我看清的核心盲點與行動密碼是什麼？",
    "今天這件事我該採取什麼心態與節奏最順？",
    "目前卡住的關鍵，破局的第一步是什麼？",
  ],
  norns: [
    "這個合作案或專案，接下來三個月該如何破局？",
    "這件事從過去累積到現在，未來會走向哪裡？",
    "我目前的財務與事業節奏，接下來一季的演變趨勢？",
  ],
  cross: [
    "這個目標目前的阻力、助力、底層因果與最終落點？",
    "這段合作或關係卡住的真正原因與破局關鍵？",
    "我現在最想推進的計畫，整體成敗關鍵是什麼？",
  ],
  choice_two: [
    "選項 A（穩守升級）與選項 B（跨界開新局）各自的過程與結果怎麼選？",
    "選項 A（主動表態）與選項 B（先觀望蓄勢）哪條路更有利？",
    "選項 A（接受邀約）與選項 B（婉拒保留餘裕）哪個發展更穩？",
  ],
  nine_worlds: [
    "接下來半年我在事業、財務與內在成長的全景演變？",
    "這個重要人生轉折，從過去根源到未來顯化的完整佈局？",
    "這段長期關係或創業藍圖，內外九宮位的深層局勢？",
  ],
  casting_cloth: [
    "請古弗薩克符布映照我近期最核心的機運與外緣變數？",
    "目前圍繞在這件事周遭，什麼是真正核心、什麼只是外部雜訊？",
    "我接下來一個月該守住哪個核心、避開哪個外圍干擾？",
  ],
};

const RUNE_QUESTION_CATEGORIES: { id: Exclude<RuneQuestionTabId, "recommended">; label: string; questions: string[] }[] = [
  {
    id: "career",
    label: "事業財運",
    questions: [
      "這個合作案或專案，接下來三個月該如何破局？",
      "近期工作與收入的阻力在哪裡，該怎麼放大優勢？",
      "我目前適合擴張進攻，還是先穩固基本盤？",
    ],
  },
  {
    id: "love",
    label: "感情人際",
    questions: [
      "我與對方目前的互動張力與後續發展趨勢？",
      "這段重要人際或夥伴關係裡，我忽略了什麼關鍵訊號？",
      "該怎麼調整相處界線，讓彼此更有默契？",
    ],
  },
  {
    id: "choice",
    label: "抉擇方向",
    questions: [
      "選項 A（穩守升級）與選項 B（跨界開新局）各自的過程與結果怎麼選？",
      "現在該果斷止損轉向，還是再給這件事一次機會？",
      "兩個機會同時出現時，哪一條更符合我的長線資源？",
    ],
  },
  {
    id: "inner",
    label: "內心覺察",
    questions: [
      "此刻最需要我看清的核心盲點與行動密碼是什麼？",
      "最近讓我猶豫或內耗的深層根源是什麼？",
      "我身上有哪些還沒善用的天賦，可以幫我走出低潮？",
    ],
  },
];

const RUNE_CHOICE_PRESETS: { label: string; a: string; b: string }[] = [
  { label: "穩守 vs 跨界", a: "穩守現況升級", b: "跨界開創新局" },
  { label: "表態 vs 觀望", a: "主動溝通表態", b: "暫緩觀望蓄勢" },
  { label: "接受 vs 婉拒", a: "接受此邀約", b: "婉拒另覓機會" },
];

const RUNE_SPREAD_RULE_NOTES: Record<RuneSpreadId, string> = {
  single: "單符直指核心；24 符中僅 15 符具 Merkstave 逆位，其餘 9 枚對稱符永遠以正統能量顯化。",
  norns: "由左至右依序讀：烏爾德（過去因）→ 薇兒丹蒂（現在軸）→ 詩蔻蒂（未來果）；可對照三組 Ætt 能量移轉。",
  cross: "先讀中央 #1 現況核心，再對照左 #2 阻力與右 #3 助力，最後由下 #4 底層因果貫穿至頂 #5 最終走向。",
  choice_two: "抽前先鎖定 A／B 選項：底中 #1 現狀分岔左翼 #2→#3（A 過程與結果）與右翼 #4→#5（B 過程與結果）。",
  nine_worlds: "直欄看時間（過去／現在／未來），橫列看層次（內在／現實／顯化），正中 #5 為整局樞紐核心。",
  casting_cloth: "依北歐傳統符布法則：越靠近圓心（內環核心）影響越直接，中環為近期運作，外環為環境氛圍與背景條件。",
};

const AETT_ORDER: { key: RuneAett; subtitle: string; tone: string }[] = [
  { key: "弗雷亞之組", subtitle: "第一組（1–8）· 財富・資源・開創顯化", tone: "tone-gold" },
  { key: "海姆達爾之組", subtitle: "第二組（9–16）· 變局・耐力・守護轉化", tone: "tone-indigo" },
  { key: "提爾之組", subtitle: "第三組（17–24）· 策略・協作・傳承基業", tone: "tone-cinnabar" },
];

const SAMPLE_RUNIC_PHRASES = [
  { label: "Futhark", text: "futhark" },
  { label: "Strength & Wisdom", text: "strength and wisdom" },
  { label: "Alu (古保護銘文)", text: "alu" },
  { label: "Thor & Odin", text: "thor and odin" },
];

/**
 * Museum-grade Sharp Carved Elder Futhark Stone SVG
 * Strictly honors sharp angular historical geometry (no rounded fonts)
 * and authentic 15-Reversible (Merkstave 180deg) vs 9-Symmetrical rules.
 */
function CarvedRuneStone({
  rune,
  orientation = "正位",
  size = "md",
  selected = false,
}: {
  rune: RuneDefinition;
  orientation?: DrawnRuneItem["orientation"];
  size?: "sm" | "md" | "lg";
  selected?: boolean;
}) {
  const filterUid = useId().replace(/:/g, "");
  const isReversed = orientation === "逆位" && rune.reversible;
  const dims =
    size === "sm"
      ? "w-[56px] h-[74px]"
      : size === "lg"
      ? "w-[104px] h-[138px]"
      : "w-[86px] h-[116px]";

  const strokeColor = isReversed ? "#d97757" : "#cfc5a8";
  const baseWidth = size === "sm" ? 3.5 : size === "lg" ? 3.1 : 3.2;
  const fallbackPaths = useMemo(
    () => (rune.svgOutlinePath ? null : buildChiseledRunePaths(rune.svgPaths, baseWidth)),
    [rune.svgOutlinePath, rune.svgPaths, baseWidth],
  );

  return (
    <div
      className={`relative ${dims} shrink-0 rounded-[18px] flex items-center justify-center select-none transition-transform duration-300 ${
        selected ? "scale-[1.04]" : ""
      }`}
      style={{
        background:
          "radial-gradient(circle at 30% 22%, #3a342c 0%, #231e19 64%, #15120f 100%)",
        boxShadow: selected
          ? "0 0 0 2px #a62c22, 0 10px 22px -10px rgba(21,18,15,0.75), inset 0 1px 1px rgba(230,195,122,0.45)"
          : "0 8px 18px -10px rgba(21,18,15,0.65), inset 0 1px 1px rgba(230,195,122,0.28)",
        border: "1px solid rgba(196, 159, 89, 0.42)",
      }}
    >
      <div
        className="absolute inset-[4px] rounded-[13px] pointer-events-none"
        style={{ border: "1px solid rgba(230, 195, 122, 0.16)" }}
      />
      <svg
        viewBox="0 0 60 90"
        preserveAspectRatio="xMidYMid meet"
        className={`w-[80%] h-[78%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isReversed ? "rotate-180" : ""
        }`}
        aria-label={`${rune.nameEn} ${rune.nameZh}`}
      >
        <defs>
          <filter
            id={`rune-glow-${rune.id}-${filterUid}`}
            filterUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="60"
            height="90"
          >
            <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed={rune.index} result="stoneGrain" />
            <feDisplacementMap in="SourceGraphic" in2="stoneGrain" scale="0.65" xChannelSelector="R" yChannelSelector="G" result="chiseled" />
            <feDropShadow in="chiseled" dx="0" dy="1.1" stdDeviation="1.15" floodColor="#000000" floodOpacity="0.9" />
          </filter>
        </defs>
        {/* Subtle recessed dark groove beneath carved stroke for 3D slate engraving depth */}
        <g transform="translate(0, 0.8)" opacity="0.45">
          {rune.svgOutlinePath ? (
            <path d={rune.svgOutlinePath} fill="#0c0a08" fillRule="nonzero" />
          ) : (
            fallbackPaths?.map((d, idx) => (
              <path key={idx} d={d} fill="#0c0a08" fillRule="nonzero" />
            ))
          )}
        </g>
        <g filter={`url(#rune-glow-${rune.id}-${filterUid})`}>
          {rune.svgOutlinePath ? (
            <path d={rune.svgOutlinePath} fill={strokeColor} fillRule="nonzero" />
          ) : (
            fallbackPaths?.map((d, idx) => (
              <path key={idx} d={d} fill={strokeColor} fillRule="nonzero" />
            ))
          )}
        </g>
      </svg>

      <span className="absolute top-1.5 left-2 text-[11.5px] font-mono text-[#cfc5a8]/65">
        {String(rune.index).padStart(2, "0")}
      </span>
      {isReversed && (
        <span
          className="absolute top-1.5 right-1.5 text-[11.5px] font-bold px-1 rounded bg-[#a62c22]/85 text-[#f6eee0] leading-tight"
          title="Merkstave 逆位（符石翻轉 180°）"
        >
          逆
        </span>
      )}
      <span className="absolute bottom-1.5 inset-x-1 text-center text-[11.5px] tracking-widest uppercase font-semibold text-[#cfc5a8]/85 truncate">
        {rune.nameEn}
      </span>
    </div>
  );
}

export function RunesPanel({
  birthRune,
  numerology,
  baziXiYong,
  userName,
  onOpenBindrune,
}: {
  birthRune?: BirthRuneProfile;
  numerology?: NumerologyProfile;
  baziXiYong?: ElementName[];
  baziWeakElements?: ElementName[];
  userName?: string;
  onOpenBindrune?: () => void;
}) {
  const [subTab, setSubTab] = useState<RunesSubTab>("oracle");

  // Oracle Casting State (Deterministic initial seed avoids SSR hydration mismatch)
  const [castMode, setCastMode] = useState<"random" | "manual">("random");
  const [spreadId, setSpreadId] = useState<RuneSpreadId>("norns");
  const [question, setQuestion] = useState(SAMPLE_RUNE_QUESTIONS[0]);
  const [allowMerkstave, setAllowMerkstave] = useState(true);
  const [customSeed, setCustomSeed] = useState("");
  // 儀式不預渲染：未擲石前不顯示任何結果（無 preview seed 假結果）
  const [result, setResult] = useState<RuneSpreadResult | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [history, setHistory] = useState<RuneSpreadResult[]>([]);

  // Enhanced UI State: Layout toggle, question tabs, choice lock, copy & speech feedback
  const [layoutMode, setLayoutMode] = useState<"authentic" | "linear">("authentic");
  const [questionTab, setQuestionTab] = useState<RuneQuestionTabId>("recommended");
  const [choiceOptA, setChoiceOptA] = useState("穩守現況升級");
  const [choiceOptB, setChoiceOptB] = useState("跨界開創新局");
  const [speechSupported, setSpeechSupported] = useState(false);
  const [speakingRuneId, setSpeakingRuneId] = useState<string | null>(null);

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
  }, []);

  const speakRuneName = (rune: RuneDefinition) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const pron = RUNE_PRONUNCIATION_MAP[rune.id];
      const utter = new SpeechSynthesisUtterance(pron?.speechText || rune.nameEn);
      utter.lang = "en-US";
      utter.rate = 0.85;
      utter.onstart = () => setSpeakingRuneId(rune.id);
      utter.onend = () => setSpeakingRuneId(null);
      utter.onerror = () => setSpeakingRuneId(null);
      window.speechSynthesis.speak(utter);
    } catch {
      setSpeakingRuneId(null);
    }
  };

  const handleCraftBindruneFromReading = () => {
    if (!result) return;
    // Pick up to 3 core upright / symmetrical runes (fallback to first 3 drawn if all reversed)
    const preferred = result.drawn
      .filter((d) => d.orientation !== "逆位")
      .map((d) => d.rune.id);
    const uniquePreferred = Array.from(new Set(preferred)).slice(0, 3);
    const chosenIds =
      uniquePreferred.length >= 2
        ? uniquePreferred
        : Array.from(new Set(result.drawn.map((d) => d.rune.id))).slice(0, 3);
    const title = `${result.spreadName.split("（")[0]}・專屬守護符印`;

    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(
          "mingli_bindrune_prefill_v1",
          JSON.stringify({ runeIds: chosenIds, title })
        );
      } catch {
        // Ignore storage errors
      }
    }
    if (onOpenBindrune) {
      onOpenBindrune();
    } else if (typeof window !== "undefined") {
      window.location.href = `/?tab=bindrune&runes=${encodeURIComponent(chosenIds.join(","))}`;
    }
  };

  const syncChoiceQuestion = (nextA: string, nextB: string) => {
    setChoiceOptA(nextA);
    setChoiceOptB(nextB);
    const aTxt = nextA.trim() || "方案 A";
    const bTxt = nextB.trim() || "方案 B";
    setQuestion(`選項 A（${aTxt}）與選項 B（${bTxt}）各自的過程與結果怎麼選？`);
  };

  // Manual Physical Stone Picking State (9 defaults to cover Odin's Nine)
  const [manualPicks, setManualPicks] = useState<Array<{ runeId: string; reversed: boolean }>>([
    { runeId: "fehu", reversed: false },
    { runeId: "ansuz", reversed: false },
    { runeId: "sowilo", reversed: false },
    { runeId: "raidho", reversed: false },
    { runeId: "othala", reversed: false },
    { runeId: "algiz", reversed: false },
    { runeId: "jera", reversed: false },
    { runeId: "tiwaz", reversed: false },
    { runeId: "dagaz", reversed: false },
  ]);
  const [activeManualSlot, setActiveManualSlot] = useState<number>(0);

  // 24-Rune Lexicon Search & Filters
  const [lexiconQuery, setLexiconQuery] = useState("");
  const [lexiconAett, setLexiconAett] = useState<RuneAett | "all">("all");
  const [lexiconElement, setLexiconElement] = useState<"all" | "火" | "土" | "風" | "水">("all");
  const [lexiconRevFilter, setLexiconRevFilter] = useState<"all" | "reversible" | "symmetrical">("all");
  const [lexiconRune, setLexiconRune] = useState<RuneDefinition>(
    birthRune?.rune || ELDER_FUTHARK_24[0]
  );

  // Multi-Dialect Runic Transliterator State
  const defaultLatinName =
    numerology?.englishNameNumerology?.rawName ||
    (userName && /^[a-zA-Z\s'-]+$/.test(userName) ? userName : "futhark wisdom");
  const [transInput, setTransInput] = useState(defaultLatinName);
  const [transDialect, setTransDialect] = useState<RunicDialect>("elder");
  const [transPhonetic, setTransPhonetic] = useState(true);
  const [transSeparator, setTransSeparator] = useState<RunicSeparator>("double");
  const [reverseRunicInput, setReverseRunicInput] = useState("ᚠᚢᚦᚨᚱᚲ");

  useEffect(() => {
    const saved = readStorage<RuneSpreadResult[]>(STORAGE_KEYS.RUNES_HISTORY, []);
    if (Array.isArray(saved) && saved.length > 0) {
      setHistory(saved);
    }
  }, []);

  const handleCast = (overrideSpread?: RuneSpreadId) => {
    const activeSpread = overrideSpread || spreadId;
    if (overrideSpread) setSpreadId(overrideSpread);
    const next = castRunes({
      spreadId: activeSpread,
      question,
      seed: customSeed.trim() || undefined,
      allowMerkstave,
      baziXiYong,
      birthRuneId: birthRune?.rune.id,
    });
    setResult(next);
    setSelectedIdx(0);
    setHistory((prev) => {
      const updated = [next, ...prev.filter((h) => h.seed !== next.seed)].slice(0, 24);
      writeStorage(STORAGE_KEYS.RUNES_HISTORY, updated);
      return updated;
    });
  };

  const handleEvaluateManual = () => {
    const slotCount = RUNE_SPREAD_META[spreadId].count;
    const next = evaluateManualRunes({
      spreadId,
      question,
      picks: manualPicks.slice(0, slotCount),
      baziXiYong,
      birthRuneId: birthRune?.rune.id,
    });
    setResult(next);
    setSelectedIdx(0);
    setHistory((prev) => {
      const updated = [next, ...prev.filter((h) => h.seed !== next.seed)].slice(0, 24);
      writeStorage(STORAGE_KEYS.RUNES_HISTORY, updated);
      return updated;
    });
  };

  const handlePickManualRune = (rune: RuneDefinition) => {
    const slotCount = RUNE_SPREAD_META[spreadId].count;
    setManualPicks((prev) => {
      const next = [...prev];
      const existingIdx = next.findIndex(
        (p, idx) => idx < slotCount && idx !== activeManualSlot && p.runeId === rune.id
      );
      if (existingIdx !== -1) {
        const currentPick = next[activeManualSlot] ?? { runeId: "fehu", reversed: false };
        const currentDef = ELDER_FUTHARK_24.find((r) => r.id === currentPick.runeId);
        next[existingIdx] = {
          runeId: currentPick.runeId,
          reversed: currentDef?.reversible ? currentPick.reversed : false,
        };
      }
      next[activeManualSlot] = {
        runeId: rune.id,
        reversed: rune.reversible ? next[activeManualSlot]?.reversed ?? false : false,
      };
      return next;
    });
    if (activeManualSlot < slotCount - 1) {
      setActiveManualSlot(activeManualSlot + 1);
    }
  };

  const handleToggleManualReverse = (slotIdx: number) => {
    setManualPicks((prev) =>
      prev.map((p, idx) => {
        if (idx !== slotIdx) return p;
        const def = ELDER_FUTHARK_24.find((r) => r.id === p.runeId);
        if (!def?.reversible) return { ...p, reversed: false };
        return { ...p, reversed: !p.reversed };
      })
    );
  };

  const filteredLexicon = useMemo(() => {
    const q = lexiconQuery.trim().toLowerCase();
    return ELDER_FUTHARK_24.filter((r) => {
      if (lexiconAett !== "all" && r.aett !== lexiconAett) return false;
      if (lexiconElement !== "all" && r.element !== lexiconElement) return false;
      if (lexiconRevFilter === "reversible" && !r.reversible) return false;
      if (lexiconRevFilter === "symmetrical" && r.reversible) return false;
      if (!q) return true;
      const hay = `${r.index} ${r.glyph} ${r.nameEn} ${r.nameZh} ${r.protoGermanic ?? ""} ${r.oldNorseMeaning} ${r.modernTheme ?? ""} ${r.runePoem} ${r.runePoemSource ?? ""} ${r.epigraphicNote ?? ""} ${r.uprightKeywords.join(" ")} ${r.merkstaveKeywords.join(" ")} ${r.uprightPlain}`.toLowerCase();
      return hay.includes(q);
    });
  }, [lexiconQuery, lexiconAett, lexiconElement, lexiconRevFilter]);

  // Keyboard navigation (← / →) for Oracle spread stones & 24-Rune Lexicon
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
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
      const delta = e.key === "ArrowRight" ? 1 : -1;
      if (subTab === "oracle" && result && result.drawn.length > 1) {
        e.preventDefault();
        setSelectedIdx((prev) => (prev + delta + result.drawn.length) % result.drawn.length);
      } else if (subTab === "lexicon" && filteredLexicon.length > 1) {
        e.preventDefault();
        setLexiconRune((curr) => {
          const idx = filteredLexicon.findIndex((r) => r.id === curr.id);
          const base = idx === -1 ? 0 : idx;
          return filteredLexicon[(base + delta + filteredLexicon.length) % filteredLexicon.length];
        });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [subTab, result, filteredLexicon]);

  const transResult = useMemo(
    () =>
      transliterateToRunes(transInput, {
        dialect: transDialect,
        phonetic: transPhonetic,
        separator: transSeparator,
      }),
    [transInput, transDialect, transPhonetic, transSeparator]
  );

  const reverseLatinDecoded = useMemo(
    () => decodeRunesToLatin(reverseRunicInput),
    [reverseRunicInput]
  );

  const focusedItem: DrawnRuneItem | null =
    result?.drawn[selectedIdx] || result?.drawn[0] || null;

  const subTabs: Array<{ id: RunesSubTab; label: string; icon: React.ReactNode }> = [
    { id: "oracle", label: "神諭抽石・解陣", icon: <Compass className="w-3.5 h-3.5" /> },
    { id: "lexicon", label: "24 盧恩圖鑑・查符", icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: "transliterate", label: "古字轉寫・銘文", icon: <Languages className="w-3.5 h-3.5" /> },
    ...(numerology
      ? [{ id: "numerology" as const, label: "生命靈數・高峰", icon: <Hash className="w-3.5 h-3.5" /> }]
      : []),
  ];

  return (
    <div className="space-y-5 animate-tab-enter">
      {/* Personal Birth Rune Song Folio Hero */}
      {birthRune && (
        <SongFolioHero
          backdropMotif="tarot"
          eyebrow="04 · ELDER FUTHARK BIRTH RUNE"
          sealLabel="卷十二・盧恩符文"
          title={`${birthRune.rune.glyph} ${birthRune.rune.nameEn} · ${birthRune.rune.nameZh}`}
          subtitle={`當令半月 ${birthRune.solarWindow} · ${birthRune.rune.aett} · ${birthRune.rune.element}象`}
          actions={
            <InfoExplainer
              compact
              label="符文要訣"
              title="認識北歐古弗薩克盧恩符文"
              summary="只用 Elder Futhark 24 古符，不用現代空符；15 枚可逆、9 枚對稱不可逆。"
              details={[
                "24 枚古弗薩克符文分為三大群組（Aettir）：弗雷亞之組（物質財富與啟動）、海姆達爾之組（變局洗牌與守護）、提爾之組（策略行動與基業傳承）。",
                "正統符文禮制中，有 9 枚幾何對稱符文（蓋博ᚷ、哈格拉茲ᚺ、諾蒂茲ᚾ、伊薩ᛁ、耶拉ᛃ、伊瓦茲ᛇ、索維羅ᛋ、英格瓦茲ᛜ、達格茲ᛞ）旋轉 180° 仍不變，故永無幾何逆位，僅其餘 15 枚具 Merkstave 逆位。",
                "支援可重現抽石、實體符石手動反查排盤，以及古弗薩克／維京小弗薩克／盎格魯-撒克遜三體系古字轉寫。",
              ]}
            />
          }
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-1 border-t border-[var(--border-subtle)]/75">
            <CarvedRuneStone rune={birthRune.rune} size="sm" selected />
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-main)]/92 flex-1 min-w-0">
              {birthRune.plainSummary}
            </p>
          </div>
        </SongFolioHero>
      )}

      {/* Clean 4-Subtab Workspace Switcher */}
      <div className="surface-card rounded-[3px] p-1.5 border border-[var(--border-subtle)] flex flex-wrap gap-1">
        {subTabs.map((t) => {
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-[4px] text-xs font-bold cursor-pointer transition-colors ${
                active
                  ? "btn-imperial"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-elevated)]/60"
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ==================== TAB 1: ORACLE CASTING & MANUAL PHYSICAL STONES ==================== */}
      {subTab === "oracle" && (
        <div className="space-y-4 animate-tab-enter">
          <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                  <Compass className="w-4 h-4 tone-gold" />
                  北歐古弗薩克 24 盧恩神諭抽石
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  {RUNE_SPREAD_META[spreadId].subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex p-0.5 rounded-[4px] segmented-track gap-0.5 text-[11.5px]">
                  <button
                    type="button"
                    onClick={() => setCastMode("random")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      castMode === "random" ? "btn-imperial" : "text-[var(--text-muted)]"
                    }`}
                  >
                    <Dices className="w-3.5 h-3.5" />
                    隨機抽石
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCastMode("manual");
                      setActiveManualSlot(0);
                    }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                      castMode === "manual" ? "btn-imperial" : "text-[var(--text-muted)]"
                    }`}
                  >
                    <Hand className="w-3.5 h-3.5" />
                    實體自選排盤
                  </button>
                </div>

                {castMode === "random" && (
                  <label className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-[4px] surface-elevated cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={allowMerkstave}
                      onChange={(e) => setAllowMerkstave(e.target.checked)}
                      className="accent-[var(--accent-cinnabar)]"
                    />
                    <span className="font-semibold">啟用逆位（15 符）</span>
                  </label>
                )}
              </div>
            </div>

            {/* 6 Spread Buttons (including Odin's Nine & Casting Cloth) */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {(
                Object.entries(RUNE_SPREAD_META) as [
                  RuneSpreadId,
                  (typeof RUNE_SPREAD_META)[RuneSpreadId],
                ][]
              ).map(([id, meta]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    if (id !== spreadId) {
                      setSpreadId(id);
                      setActiveManualSlot(0);
                      setResult(null);
                      setSelectedIdx(0);
                    }
                  }}
                  className={`text-left rounded-[3px] p-2.5 sm:p-3 transition-all cursor-pointer border active:scale-[0.98] ${
                    spreadId === id
                      ? "btn-imperial border-transparent"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="font-bold text-xs sm:text-sm">{meta.name}</div>
                  <div
                    className={`text-[11.5px] mt-0.5 line-clamp-1 ${
                      spreadId === id ? "text-white/85" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {meta.subtitle}
                  </div>
                </button>
              ))}
            </div>

            {/* Pre-Draw Option A / B Lock Panel for choice_two */}
            {spreadId === "choice_two" && (
              <div className="rounded-[3px] p-3 sm:p-3.5 surface-elevated border border-[var(--accent-gold)]/45 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold tone-gold flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5" />
                    抽石前先鎖定選項 A / B（避免抽完心裡對調）
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {RUNE_CHOICE_PRESETS.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => syncChoiceQuestion(p.a, p.b)}
                        className="text-[11.5px] px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={choiceOptA}
                    onChange={(e) => syncChoiceQuestion(e.target.value, choiceOptB)}
                    placeholder="輸入選項 A（例如：留在原團隊）"
                    className="rounded-[4px] px-3 py-1.5 text-base sm:text-xs mingli-field"
                  />
                  <input
                    type="text"
                    value={choiceOptB}
                    onChange={(e) => syncChoiceQuestion(choiceOptA, e.target.value)}
                    placeholder="輸入選項 B（例如：跨界接新案）"
                    className="rounded-[4px] px-3 py-1.5 text-base sm:text-xs mingli-field"
                  />
                </div>
              </div>
            )}

            {/* Multi-Category Plain-Language Question Menu */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setQuestionTab("recommended")}
                  className={`text-[11.5px] px-2.5 py-1 rounded-full font-semibold shrink-0 cursor-pointer border transition-colors ${
                    questionTab === "recommended"
                      ? "pill-gold border-[var(--accent-gold)]/50"
                      : "surface-elevated border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  此陣推薦
                </button>
                {RUNE_QUESTION_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setQuestionTab(cat.id)}
                    className={`text-[11.5px] px-2.5 py-1 rounded-full font-semibold shrink-0 cursor-pointer border transition-colors ${
                      questionTab === cat.id
                        ? "pill-gold border-[var(--accent-gold)]/50"
                        : "surface-elevated border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(questionTab === "recommended"
                  ? RUNE_SPREAD_RECOMMENDED_QUESTIONS[spreadId]
                  : RUNE_QUESTION_CATEGORIES.find((c) => c.id === questionTab)?.questions || []
                ).map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuestion(q)}
                    className={`text-[11.5px] px-2.5 py-1 rounded-full border cursor-pointer transition-colors text-left ${
                      question.trim() === q
                        ? "pill-brand border-[var(--accent-cinnabar)]/50 font-semibold"
                        : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Mode A: Random CSPRNG Casting */}
            {castMode === "random" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                <div className="md:col-span-6 space-y-1">
                  <label className="text-xs text-[var(--text-muted)]">
                    占問焦點（心中默念單一明確問題）
                  </label>
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    className="w-full rounded-[3px] px-3.5 py-2.5 text-base sm:text-sm mingli-field"
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs text-[var(--text-muted)]">
                    自訂抽石編號（選填）
                  </label>
                  <input
                    type="text"
                    value={customSeed}
                    onChange={(e) => setCustomSeed(e.target.value)}
                    placeholder="留空即隨機洗石"
                    className="w-full rounded-[3px] px-3 py-2.5 text-base sm:text-xs font-mono mingli-field"
                  />
                </div>
                <div className="md:col-span-3">
                  <button
                    type="button"
                    onClick={() => handleCast()}
                    className="w-full py-2.5 px-4 rounded-[3px] btn-imperial font-bold text-sm flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
                  >
                    <Dices className="w-4 h-4" />
                    抽取盧恩石
                  </button>
                </div>
              </div>
            )}

            {/* Mode B: Manual Physical Stone Picker */}
            {castMode === "manual" && (
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--text-secondary)]">
                    選好陣位後，指定你抽出的符石，正／逆位可切換：
                  </span>
                  <button
                    type="button"
                    onClick={handleEvaluateManual}
                    className="px-4 py-1.5 rounded-[4px] btn-imperial font-bold text-xs cursor-pointer"
                  >
                    解析實體牌陣 →
                  </button>
                </div>

                {/* Slots Row */}
                <div
                  className={
                    RUNE_SPREAD_META[spreadId].count === 1
                      ? "grid grid-cols-1 max-w-[260px] gap-2"
                      : RUNE_SPREAD_META[spreadId].count === 3
                      ? "grid grid-cols-1 sm:grid-cols-3 gap-2"
                      : RUNE_SPREAD_META[spreadId].count === 9
                      ? "grid grid-cols-3 gap-2"
                      : "grid grid-cols-2 sm:grid-cols-5 gap-2"
                  }
                >
                  {RUNE_SPREAD_META[spreadId].slots.map((slot, idx) => {
                    const pick = manualPicks[idx] || { runeId: "fehu", reversed: false };
                    const rune = ELDER_FUTHARK_24.find((r) => r.id === pick.runeId) || ELDER_FUTHARK_24[0];
                    const isFocused = activeManualSlot === idx;
                    return (
                      <div
                        key={slot.label}
                        onClick={() => setActiveManualSlot(idx)}
                        className={`rounded-[3px] p-2.5 border cursor-pointer transition-colors space-y-1.5 ${
                          isFocused
                            ? "surface-card border-[var(--accent-cinnabar)]"
                            : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                        }`}
                      >
                        <div className="text-[11.5px] font-bold text-[var(--text-muted)] truncate">
                          {slot.label}
                        </div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                            {rune.glyph} {rune.nameZh.split("（")[0]}
                          </span>
                          {rune.reversible ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleManualReverse(idx);
                              }}
                              className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11.5px] font-bold cursor-pointer ${
                                pick.reversed ? "pill-brand" : "pill-gold"
                              }`}
                              title="切換正位／逆位"
                            >
                              <RotateCw className="w-2.5 h-2.5" />
                              {pick.reversed ? "逆位" : "正位"}
                            </button>
                          ) : (
                            <span className="px-1.5 py-0.5 rounded pill-jade text-[11.5px] font-semibold">
                              對稱
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 24-Rune Quick Picker Grid */}
                <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-12 gap-1.5">
                  {ELDER_FUTHARK_24.map((r) => {
                    const slotCount = RUNE_SPREAD_META[spreadId].count;
                    const assignedSlotIdx = manualPicks
                      .slice(0, slotCount)
                      .findIndex((p) => p.runeId === r.id);
                    const isCurrent = assignedSlotIdx === activeManualSlot;
                    const isAssignedElsewhere =
                      assignedSlotIdx !== -1 && assignedSlotIdx !== activeManualSlot;
                    return (
                      <button
                        key={`pick-${r.id}`}
                        type="button"
                        onClick={() => handlePickManualRune(r)}
                        className={`relative rounded-[4px] py-1.5 px-1 flex flex-col items-center gap-0.5 border cursor-pointer transition-colors ${
                          isCurrent
                            ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                            : isAssignedElsewhere
                            ? "surface-card border-[var(--accent-gold)]/70"
                            : "surface-elevated border-transparent hover:border-[var(--accent-gold)]"
                        }`}
                        title={
                          isAssignedElsewhere
                            ? `${r.nameEn} ${r.nameZh}（已配置於第 ${assignedSlotIdx + 1} 位，點選可與當前陣位對調）`
                            : `${r.nameEn} ${r.nameZh}`
                        }
                      >
                        {assignedSlotIdx !== -1 && (
                          <span className="absolute top-0.5 right-0.5 text-[11.5px] leading-none font-mono tone-gold">
                            #{assignedSlotIdx + 1}
                          </span>
                        )}
                        <span className="font-runic text-lg tone-gold leading-none">{r.glyph}</span>
                        <span className="text-[11.5px] font-semibold truncate w-full text-center">
                          {r.nameZh.split("（")[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recent Saved Rune Casting History */}
            {history.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-[11.5px] pt-2 border-t border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)] shrink-0 flex items-center gap-1 font-semibold">
                  <History className="w-3 h-3 tone-gold" />
                  最近抽符記憶：
                </span>
                {history.map((h, i) => (
                  <button
                    key={`${h.seed}-${i}`}
                    type="button"
                    onClick={() => {
                      setResult(h);
                      setSpreadId(h.spreadId);
                      setQuestion(h.question);
                      setSelectedIdx(0);
                    }}
                    className={`px-2.5 py-1 rounded-full shrink-0 cursor-pointer ${
                      result?.seed === h.seed
                        ? "pill-brand font-bold"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {h.drawn.map((d) => d.rune.glyph).join("")} · {h.spreadName.split("（")[0]}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Active Spread Display */}
          {!result && (
            <section className="antique-frame rounded-[3px] p-6 text-center space-y-2" aria-label="尚未擲石">
              <p className="font-serif-editorial text-base text-[var(--text-main)]">符石尚未擲出</p>
              <p className="text-[12.5px] text-[var(--text-muted)] leading-[1.8]">
                默念問題後按下擲石，結果才會在此展開。{baziXiYong?.length ? XI_YONG_BASIS_LABEL : ""}
              </p>
            </section>
          )}
          {result && (
            <div className="space-y-4">
              <section className="antique-frame rounded-[3px] p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <div>
                    <h4 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
                      <Sparkles className="w-4 h-4 tone-gold" />
                      {result.spreadName}
                    </h4>
                    <div className="text-[11.5px] text-[var(--text-muted)] font-mono mt-0.5">
                      抽石編號：{result.seed} · {result.castTime} · 點擊任一符石或按 ← / → 鍵切位
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {result.spreadId !== "single" && (
                      <div className="inline-flex p-0.5 rounded-[4px] segmented-track gap-0.5 text-[11.5px]">
                        <button
                          type="button"
                          onClick={() => setLayoutMode("authentic")}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-semibold cursor-pointer ${
                            layoutMode === "authentic" ? "btn-imperial" : "text-[var(--text-muted)]"
                          }`}
                        >
                          <LayoutGrid className="w-3 h-3" />
                          實景排陣
                        </button>
                        <button
                          type="button"
                          onClick={() => setLayoutMode("linear")}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-semibold cursor-pointer ${
                            layoutMode === "linear" ? "btn-imperial" : "text-[var(--text-muted)]"
                          }`}
                        >
                          <Rows3 className="w-3 h-3" />
                          橫排檢視
                        </button>
                      </div>
                    )}
                    <span className="font-mono font-bold text-lg tone-gold" title={SCORE_BASELINE_NOTE}>
                      {formatScoreWithBand(result.overallScore)}
                    </span>
                  </div>
                </div>

                <ResultShareBar title={`GENSHU 盧恩 · ${result.spreadName}`} conclusion={`${result.spreadName}：${formatScoreWithBand(result.overallScore)}，${result.tendency}。`} />

                {/* Authentic Geometric Spread Formations & Linear Fallback */}
                {(() => {
                  const renderStoneCard = (
                    idx: number,
                    opts?: { compact?: boolean; tag?: { text: string; toneClass: string } }
                  ) => {
                    const item = result.drawn[idx];
                    if (!item) return null;
                    const isSelected = idx === selectedIdx;
                    const oriClass =
                      item.orientation === "逆位"
                        ? "pill-brand"
                        : item.orientation === "對稱不可逆"
                        ? "pill-jade"
                        : "pill-gold";
                    return (
                      <button
                        key={`${item.rune.id}-${idx}`}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={`${
                          opts?.compact
                            ? "w-[104px] sm:w-[126px] p-2 gap-1.5"
                            : "w-[122px] sm:w-[142px] p-2.5 sm:p-3 gap-1.5 sm:gap-2"
                        } shrink-0 rounded-[3px] flex flex-col items-center transition-all cursor-pointer border text-center ${
                          isSelected
                            ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/25"
                            : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {opts?.tag && (
                          <span className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold leading-none ${opts.tag.toneClass}`}>
                            {opts.tag.text}
                          </span>
                        )}
                        <span className="text-[11.5px] font-bold text-[var(--text-muted)] line-clamp-1 w-full">
                          {item.positionLabel}
                        </span>
                        <CarvedRuneStone
                          rune={item.rune}
                          orientation={item.orientation}
                          size={opts?.compact ? "sm" : "md"}
                          selected={isSelected}
                        />
                        <div className="space-y-0.5 w-full">
                          <div className="font-serif-editorial font-bold text-xs truncate">
                            {item.rune.nameZh.split("（")[0]}
                          </div>
                          <span
                            className={`inline-block text-[11.5px] px-2 py-0.5 rounded-full font-bold ${oriClass}`}
                          >
                            {item.orientation}
                          </span>
                        </div>
                      </button>
                    );
                  };

                  if (layoutMode === "authentic" && result.spreadId === "norns" && result.drawn.length >= 3) {
                    return (
                      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 py-1">
                        {renderStoneCard(0, { tag: { text: "過去・烏爾德", toneClass: "pill-gold" } })}
                        <span className="hidden sm:inline font-serif-editorial text-lg tone-gold opacity-70">→</span>
                        {renderStoneCard(1, { tag: { text: "現在・薇兒丹蒂", toneClass: "pill-brand" } })}
                        <span className="hidden sm:inline font-serif-editorial text-lg tone-gold opacity-70">→</span>
                        {renderStoneCard(2, { tag: { text: "未來・詩蔻蒂", toneClass: "pill-jade" } })}
                      </div>
                    );
                  }

                  if (layoutMode === "authentic" && result.spreadId === "cross" && result.drawn.length >= 5) {
                    return (
                      <div className="relative max-w-[560px] mx-auto py-2">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-1/2 top-8 bottom-8 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[var(--accent-gold)]/40 to-transparent"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-8 right-8 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[var(--accent-gold)]/40 to-transparent"
                        />
                        <div className="relative grid grid-cols-3 gap-2 sm:gap-4 items-center justify-items-center">
                          <div className="col-start-2 row-start-1">{renderStoneCard(4, { compact: true, tag: { text: "最終走向", toneClass: "pill-jade" } })}</div>
                          <div className="col-start-1 row-start-2">{renderStoneCard(1, { compact: true, tag: { text: "外在阻力", toneClass: "pill-brand" } })}</div>
                          <div className="col-start-2 row-start-2">{renderStoneCard(0, { compact: true, tag: { text: "現狀核心", toneClass: "pill-gold" } })}</div>
                          <div className="col-start-3 row-start-2">{renderStoneCard(2, { compact: true, tag: { text: "內在助力", toneClass: "pill-brand" } })}</div>
                          <div className="col-start-2 row-start-3">{renderStoneCard(3, { compact: true, tag: { text: "底層因果", toneClass: "surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)]" } })}</div>
                        </div>
                      </div>
                    );
                  }

                  if (layoutMode === "authentic" && result.spreadId === "choice_two" && result.drawn.length >= 5) {
                    const mA = result.question.match(/選項\s*A[（(「]([^）)」]+)[）)」]/);
                    const mB = result.question.match(/選項\s*B[（(「]([^）)」]+)[）)」]/);
                    const optATitle = mA?.[1] ? `選項 A：${mA[1]}` : "左翼・選項 A 路徑";
                    const optBTitle = mB?.[1] ? `選項 B：${mB[1]}` : "右翼・選項 B 路徑";
                    return (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 max-w-[700px] mx-auto px-2 text-[11.5px] font-bold">
                          <span className="px-2.5 py-1 rounded-full pill-jade truncate max-w-[46%]">↖ {optATitle}</span>
                          <span className="px-2.5 py-1 rounded-full pill-brand truncate max-w-[46%]">{optBTitle} ↗</span>
                        </div>
                        <div className="hidden sm:block relative max-w-[720px] mx-auto py-1">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 720 420"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
                          >
                            <polyline points="360,350 230,210 95,75" fill="none" stroke="var(--accent-jade)" strokeWidth="2" strokeDasharray="6 5" />
                            <polyline points="360,350 490,210 625,75" fill="none" stroke="var(--accent-cyan)" strokeWidth="2" strokeDasharray="6 5" />
                          </svg>
                          <div className="relative space-y-3">
                            <div className="flex items-start justify-between px-2">
                              {renderStoneCard(2, { compact: true, tag: { text: "路徑 A・結果", toneClass: "pill-jade" } })}
                              {renderStoneCard(4, { compact: true, tag: { text: "路徑 B・結果", toneClass: "pill-brand" } })}
                            </div>
                            <div className="flex items-start justify-between px-16 md:px-24">
                              {renderStoneCard(1, { compact: true, tag: { text: "路徑 A・過程", toneClass: "pill-jade" } })}
                              {renderStoneCard(3, { compact: true, tag: { text: "路徑 B・過程", toneClass: "pill-brand" } })}
                            </div>
                            <div className="flex justify-center">
                              {renderStoneCard(0, { compact: true, tag: { text: "V 字起點・現況", toneClass: "pill-gold" } })}
                            </div>
                          </div>
                        </div>
                        <div className="sm:hidden space-y-2.5 max-w-[340px] mx-auto">
                          <div className="grid grid-cols-2 gap-2.5 justify-items-center">
                            {renderStoneCard(2, { compact: true, tag: { text: "A 結果", toneClass: "pill-jade" } })}
                            {renderStoneCard(4, { compact: true, tag: { text: "B 結果", toneClass: "pill-brand" } })}
                          </div>
                          <div className="grid grid-cols-2 gap-2.5 justify-items-center px-3">
                            {renderStoneCard(1, { compact: true, tag: { text: "A 過程", toneClass: "pill-jade" } })}
                            {renderStoneCard(3, { compact: true, tag: { text: "B 過程", toneClass: "pill-brand" } })}
                          </div>
                          <div className="flex justify-center">
                            {renderStoneCard(0, { compact: true, tag: { text: "V 字起點", toneClass: "pill-gold" } })}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  if (layoutMode === "authentic" && result.spreadId === "nine_worlds" && result.drawn.length >= 9) {
                    return (
                      <div className="max-w-[540px] mx-auto space-y-2 py-1">
                        <div className="grid grid-cols-3 gap-2 text-center text-[11.5px] font-bold text-[var(--text-muted)]">
                          <span>過去軸</span>
                          <span className="tone-gold">現在軸</span>
                          <span className="tone-jade">未來軸</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 sm:gap-3 justify-items-center">
                          {result.drawn.slice(0, 9).map((_, i) =>
                            renderStoneCard(i, {
                              compact: true,
                              tag:
                                i === 4
                                  ? { text: "九界樞紐", toneClass: "pill-brand" }
                                  : i === 8
                                  ? { text: "最終顯化", toneClass: "pill-jade" }
                                  : undefined,
                            })
                          )}
                        </div>
                      </div>
                    );
                  }

                  if (layoutMode === "authentic" && result.spreadId === "casting_cloth" && result.drawn.length >= 5) {
                    return (
                      <div className="space-y-2.5">
                        <div className="relative mx-auto w-[310px] h-[310px] sm:w-[400px] sm:h-[400px] rounded-full surface-elevated border-2 border-[var(--accent-gold)]/55 overflow-hidden">
                          {/* Concentric Casting Cloth Rings */}
                          <div className="pointer-events-none absolute inset-[14%] rounded-full border border-dashed border-[var(--accent-gold)]/40" />
                          <div className="pointer-events-none absolute inset-[33%] rounded-full border border-dashed border-[var(--accent-cinnabar)]/45" />
                          <div className="pointer-events-none absolute left-1/2 top-3 bottom-3 w-px -translate-x-1/2 bg-[var(--border-subtle)]/60" />
                          <div className="pointer-events-none absolute top-1/2 left-3 right-3 h-px -translate-y-1/2 bg-[var(--border-subtle)]/60" />
                          <span className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 text-[11.5px] font-bold text-[var(--text-muted)] bg-[var(--bg-surface)]/80 px-1.5 rounded">
                            外環環境
                          </span>
                          <span className="pointer-events-none absolute top-[17%] left-1/2 -translate-x-1/2 text-[11.5px] font-bold tone-gold bg-[var(--bg-surface)]/80 px-1.5 rounded">
                            中環運作
                          </span>
                          <span className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[11.5px] font-bold tone-cinnabar opacity-65">
                            內環核心
                          </span>

                          {result.drawn.map((item, idx) => {
                            const isSelected = idx === selectedIdx;
                            const x = item.clothX ?? 50;
                            const y = item.clothY ?? 50;
                            const angle = item.clothAngle ?? 0;
                            return (
                              <button
                                key={`cloth-${item.rune.id}-${idx}`}
                                type="button"
                                onClick={() => setSelectedIdx(idx)}
                                style={{
                                  left: `${x}%`,
                                  top: `${y}%`,
                                  transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                                }}
                                title={`${item.positionLabel}：${item.rune.nameZh}（${item.orientation}）`}
                                className={`absolute cursor-pointer transition-transform duration-200 hover:scale-110 focus:outline-none ${
                                  isSelected ? "z-30 scale-110" : "z-10"
                                }`}
                              >
                                <div className="flex flex-col items-center gap-0.5">
                                  <CarvedRuneStone
                                    rune={item.rune}
                                    orientation={item.orientation}
                                    size="sm"
                                    selected={isSelected}
                                  />
                                  <span
                                    className={`text-[11.5px] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap ${
                                      isSelected
                                        ? "bg-[var(--accent-cinnabar)] text-white"
                                        : "bg-[#181714]/88 text-[#ece7de]"
                                    }`}
                                  >
                                    #{idx + 1} {item.rune.nameZh.split("（")[0]}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                        <div className="flex flex-wrap justify-center gap-1.5 text-[11.5px] text-[var(--text-muted)]">
                          {result.drawn.map((item, idx) => (
                            <button
                              key={`cloth-chip-${idx}`}
                              type="button"
                              onClick={() => setSelectedIdx(idx)}
                              className={`px-2 py-0.5 rounded-full cursor-pointer border ${
                                idx === selectedIdx
                                  ? "pill-brand border-[var(--accent-cinnabar)]/50 font-bold"
                                  : "surface-elevated border-[var(--border-subtle)]"
                              }`}
                            >
                              #{idx + 1} {item.rune.glyph} {item.rune.nameZh.split("（")[0]}（{item.clothRing || "核心"}）
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  }

                  // Default / Single / Linear Horizontal Tray
                  return (
                    <div className="flex flex-nowrap overflow-x-auto sm:justify-center gap-3 pb-2 px-1 no-scrollbar">
                      {result.drawn.map((_, idx) => renderStoneCard(idx))}
                    </div>
                  );
                })()}

                {/* Spread Reading Rule Strip */}
                <div className="surface-elevated rounded-[3px] px-3.5 py-2 border border-[var(--border-subtle)] text-[11.5px] text-[var(--text-muted)] leading-relaxed flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center">
                  <span className="font-bold tone-gold">解符要訣</span>
                  <span>{RUNE_SPREAD_RULE_NOTES[result.spreadId]}</span>
                </div>

                {/* Two-Choice A vs B Live Showdown Bar */}
                {result.choiceComparison && (
                  <div className="surface-card rounded-[3px] p-4 space-y-3 border border-[var(--accent-gold)]/50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-serif-editorial font-bold text-sm flex items-center gap-1.5">
                        <Scale className="w-4 h-4 tone-cinnabar" />
                        盧恩二選一 A / B 能量對決儀表板
                      </div>
                      <span className="text-xs px-3 py-0.5 rounded-full pill-brand font-bold">
                        {result.choiceComparison.verdict}（分差 {result.choiceComparison.margin}）
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="surface-elevated rounded-[3px] p-3 space-y-1.5">
                        <div className="flex items-center justify-between font-bold">
                          <span className="tone-jade">選項 A 路線能量</span>
                          <span className="font-mono tone-gold">
                            {result.choiceComparison.optionAScore} / 100
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent-jade)] rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{ width: `${result.choiceComparison.optionAScore}%` }}
                          />
                        </div>
                        <p className="leading-relaxed text-[var(--text-main)]/90">
                          {result.choiceComparison.optionASummary}
                        </p>
                      </div>
                      <div className="surface-elevated rounded-[3px] p-3 space-y-1.5">
                        <div className="flex items-center justify-between font-bold">
                          <span className="tone-indigo">選項 B 路線能量</span>
                          <span className="font-mono tone-gold">
                            {result.choiceComparison.optionBScore} / 100
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent-cyan)] rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            style={{ width: `${result.choiceComparison.optionBScore}%` }}
                          />
                        </div>
                        <p className="leading-relaxed text-[var(--text-main)]/90">
                          {result.choiceComparison.optionBSummary}
                        </p>
                      </div>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">
                      <strong className="tone-gold">定調建議：</strong>
                      {result.choiceComparison.tieBreakAdvice}
                    </p>
                  </div>
                )}

                {/* Focused Rune Deep Inspector */}
                {focusedItem && (
                  <div className="surface-card rounded-[3px] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center border border-[var(--border-strong)]/60">
                    <div className="md:col-span-3 flex flex-col items-center gap-2 text-center">
                      <CarvedRuneStone
                        rune={focusedItem.rune}
                        orientation={focusedItem.orientation}
                        size="lg"
                        selected
                      />
                      <div className="text-xs font-bold tone-cinnabar">
                        {focusedItem.positionLabel}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)]">
                        {focusedItem.positionDesc}
                      </div>
                    </div>

                    <div className="md:col-span-9 space-y-3 text-xs sm:text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h5 className="font-serif-editorial font-bold text-base sm:text-lg">
                            {focusedItem.rune.glyph} {focusedItem.rune.nameEn} ·{" "}
                            {focusedItem.rune.nameZh}
                          </h5>
                          <div className="text-xs text-[var(--text-muted)]">
                            {focusedItem.rune.aett} ｜ {focusedItem.rune.element}象
                            {focusedItem.rune.protoGermanic ? ` ｜ ${focusedItem.rune.protoGermanic}` : ""}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          {speechSupported && (
                            <button
                              type="button"
                              onClick={() => speakRuneName(focusedItem.rune)}
                              className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-semibold cursor-pointer transition-colors ${
                                speakingRuneId === focusedItem.rune.id
                                  ? "pill-brand border-[var(--accent-cyan)]/60"
                                  : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                              }`}
                              title={`朗讀古北歐發音 ${RUNE_PRONUNCIATION_MAP[focusedItem.rune.id]?.phonetic || ""}`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>
                                {speakingRuneId === focusedItem.rune.id ? "朗讀中..." : "聽發音"}
                                {RUNE_PRONUNCIATION_MAP[focusedItem.rune.id]?.phonetic
                                  ? ` ${RUNE_PRONUNCIATION_MAP[focusedItem.rune.id].phonetic}`
                                  : ""}
                              </span>
                            </button>
                          )}
                          <span
                            className={`text-xs px-3 py-1 rounded-full font-bold ${
                              focusedItem.orientation === "逆位"
                                ? "pill-brand"
                                : focusedItem.orientation === "對稱不可逆"
                                ? "pill-jade"
                                : "pill-gold"
                            }`}
                          >
                          {focusedItem.orientation === "逆位"
                            ? "Merkstave 逆位"
                            : focusedItem.orientation === "對稱不可逆"
                            ? "對稱不可逆（9 符正統規則）"
                            : "正位顯化"}
                          </span>
                        </div>
                      </div>

                      <div className="surface-elevated rounded-[3px] p-3 text-xs space-y-1.5 border border-[var(--border-subtle)]">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <strong className="tone-gold shrink-0">古北歐原義（歷史本字）：</strong>
                          <span className="text-[var(--text-main)]">{focusedItem.rune.oldNorseMeaning}</span>
                        </div>
                        {focusedItem.rune.modernTheme && (
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-1 border-t border-[var(--border-subtle)]/70">
                            <strong className="tone-indigo shrink-0">現代延伸意象（占卜詮釋）：</strong>
                            <span className="text-[var(--text-secondary)]">{focusedItem.rune.modernTheme}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {focusedItem.activeKeywords.map((kw) => (
                          <span
                            key={kw}
                            className="text-[11.5px] px-2.5 py-0.5 rounded-full surface-elevated font-semibold tone-gold"
                          >
                            #{kw}
                          </span>
                        ))}
                      </div>

                      <div className="surface-elevated rounded-[3px] p-3 text-xs text-[var(--text-muted)] border-l-3 border-[var(--accent-gold)] space-y-1.5">
                        <div className="italic">
                          <strong className="not-italic tone-gold">古盧恩詩原典：</strong>「
                          {focusedItem.rune.runePoem}」
                        </div>
                        {(focusedItem.rune.protoGermanic || focusedItem.rune.runePoemSource) && (
                          <div className="text-[11.5px] opacity-80 flex flex-wrap gap-x-3 gap-y-0.5">
                            {focusedItem.rune.protoGermanic && <span>語源：{focusedItem.rune.protoGermanic}</span>}
                            {focusedItem.rune.runePoemSource && <span>出處：{focusedItem.rune.runePoemSource}</span>}
                          </div>
                        )}
                        {focusedItem.rune.epigraphicNote && (
                          <div className="text-[11.5px] text-[var(--text-main)]/80">
                            <strong className="tone-gold">碑文字形：</strong>
                            {focusedItem.rune.epigraphicNote}
                          </div>
                        )}
                      </div>

                      <p className="leading-relaxed text-[var(--text-main)]/95">
                        <strong className="tone-cinnabar">現代白話解碼：</strong>
                        {focusedItem.activePlain}
                      </p>

                      <div className="rounded-[3px] p-3 border border-[var(--accent-jade)]/40 bg-[var(--accent-jade-bg)] text-xs leading-relaxed">
                        <strong className="tone-jade">落地行動一步：</strong>
                        {focusedItem.rune.actionAdvice}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Synthesis, Pair Synergies, Aettir Balance & East-West Cross-Link */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
                  <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 tone-jade" />
                    全陣總論・雙符組合神諭與行動清單
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed surface-elevated rounded-[3px] p-3.5">
                    {result.synthesisVerdict}
                  </p>

                  {result.pairSynergies && result.pairSynergies.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-bold tone-gold">
                        雙符組合神諭（Rune Pair Synergy）
                      </div>
                      {result.pairSynergies.map((syn) => (
                        <div
                          key={syn.pairLabel}
                          className="surface-elevated rounded-[3px] p-3 text-xs space-y-0.5 border-l-3 border-[var(--accent-cinnabar)]"
                        >
                          <div className="font-bold tone-cinnabar">
                            {syn.pairLabel} · {syn.title}
                          </div>
                          <p className="leading-relaxed text-[var(--text-main)]/90">
                            {syn.insight}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {result.eastWestLinkNote && (
                    <div className="rounded-[3px] p-3 border border-[var(--accent-cyan)]/40 surface-elevated text-xs leading-relaxed">
                      <strong className="tone-indigo">東西跨系統連動校驗：</strong>
                      {result.eastWestLinkNote}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
                  <div className="text-xs font-bold tone-gold">三大符文群組（Aettir）能量分布</div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    {(["弗雷亞之組", "海姆達爾之組", "提爾之組"] as RuneAett[]).map((aett) => (
                      <div key={aett} className="surface-elevated rounded-[3px] p-2.5 space-y-0.5">
                        <div className="text-[11.5px] font-bold">{aett.replace("之組", "組")}</div>
                        <div className="text-lg font-mono font-bold tone-gold">
                          {result.aettCounts[aett]}
                        </div>
                        <div className="text-[11.5px] text-[var(--text-muted)]">
                          {aett === "弗雷亞之組"
                            ? "資源財富"
                            : aett === "海姆達爾之組"
                            ? "考驗轉化"
                            : "策略傳承"}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 text-center text-[11.5px]">
                    {(["火", "土", "風", "水"] as const).map((el) => (
                      <div key={el} className="surface-elevated rounded-[4px] py-1.5">
                        <span className="text-[var(--text-muted)]">{el}象 </span>
                        <strong className="font-mono tone-cinnabar">
                          {result.elementCounts[el]}
                        </strong>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                    <div className="text-xs font-bold tone-jade">可逆小步行動清單</div>
                    <ul className="space-y-1.5 text-xs">
                      {result.actionChecklist.map((act, i) => (
                        <li
                          key={i}
                          className="surface-elevated rounded-[4px] px-3 py-2 leading-relaxed"
                        >
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct Bridge to Bindrune Studio */}
                  <div className="pt-2 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={handleCraftBindruneFromReading}
                      className="w-full py-2.5 px-3.5 rounded-[3px] btn-imperial font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99]"
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                      以本局關鍵符文鑄造專屬綁定符文（Bindrune）→
                    </button>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: SEARCHABLE 24 ELDER FUTHARK LEXICON ==================== */}
      {subTab === "lexicon" && (
        <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 animate-tab-enter">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={lexiconQuery}
                onChange={(e) => setLexiconQuery(e.target.value)}
                placeholder="搜尋符文名稱、古北歐原義、現代延伸或古詩（如 Fehu、牲畜、財富、冰雹）..."
                className="w-full pl-9 pr-8 py-2 rounded-[3px] mingli-field text-base sm:text-xs"
              />
              {lexiconQuery && (
                <button
                  type="button"
                  onClick={() => setLexiconQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex p-0.5 rounded-[4px] segmented-track gap-0.5 text-[11.5px]">
              {(["all", "火", "土", "風", "水"] as const).map((el) => (
                <button
                  key={el}
                  type="button"
                  onClick={() => setLexiconElement(el)}
                  className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                    lexiconElement === el ? "btn-imperial" : "text-[var(--text-muted)]"
                  }`}
                >
                  {el === "all" ? "全元素" : `${el}象`}
                </button>
              ))}
            </div>

            <div className="inline-flex p-0.5 rounded-[4px] segmented-track gap-0.5 text-[11.5px]">
              {(
                [
                  ["all", "全 24 符"],
                  ["reversible", "可逆 15 符"],
                  ["symmetrical", "對稱 9 符"],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLexiconRevFilter(k)}
                  className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                    lexiconRevFilter === k ? "btn-imperial" : "text-[var(--text-muted)]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
            <button
              type="button"
              onClick={() => setLexiconAett("all")}
              className={`px-2.5 py-1 rounded-[4px] font-semibold cursor-pointer ${
                lexiconAett === "all" ? "pill-gold" : "surface-elevated text-[var(--text-muted)]"
              }`}
            >
              全部三組（{filteredLexicon.length} 符）
            </button>
            {AETT_ORDER.map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() => setLexiconAett(g.key)}
                className={`px-2.5 py-1 rounded-[4px] font-semibold cursor-pointer ${
                  lexiconAett === g.key
                    ? "btn-imperial"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {g.key}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-5 grid grid-cols-3 sm:grid-cols-4 gap-2">
              {filteredLexicon.map((r) => {
                const active = lexiconRune.id === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setLexiconRune(r)}
                    className={`rounded-[3px] p-2 flex flex-col items-center gap-1 cursor-pointer border transition-all ${
                      active
                        ? "antique-frame border-[var(--accent-cinnabar)]"
                        : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <span className="font-runic text-2xl tone-gold leading-none">{r.glyph}</span>
                    <span className="text-[11.5px] font-bold truncate w-full text-center">
                      {r.nameZh.split("（")[0]}
                    </span>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      {r.element} · {r.reversible ? "可逆" : "對稱"}
                    </span>
                  </button>
                );
              })}
              {filteredLexicon.length === 0 && (
                <div className="col-span-4 reading-well p-6 text-center text-xs text-[var(--text-muted)]">
                  查無符合條件之符文，請重設搜尋條件。
                </div>
              )}
            </div>

            {/* Detailed Right Inspector */}
            <div className="lg:col-span-7 surface-elevated rounded-[3px] p-4 sm:p-5 border border-[var(--border-strong)]/50 space-y-3.5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <CarvedRuneStone rune={lexiconRune} size="md" selected />
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-serif-editorial font-bold text-[var(--text-main)]">
                      #{String(lexiconRune.index).padStart(2, "0")} {lexiconRune.glyph}{" "}
                      {lexiconRune.nameEn} · {lexiconRune.nameZh}
                    </h4>
                    {speechSupported && (
                      <button
                        type="button"
                        onClick={() => speakRuneName(lexiconRune)}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5 tone-gold" />
                        <span>
                          {speakingRuneId === lexiconRune.id ? "朗讀中..." : "古北歐發音"}{" "}
                          {RUNE_PRONUNCIATION_MAP[lexiconRune.id]?.phonetic || ""}
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                    <span className="px-2 py-0.5 rounded-full pill-gold font-semibold">
                      本命半月：{lexiconRune.solarRange}
                    </span>
                    <span className="px-2 py-0.5 rounded-full surface-card font-semibold">
                      {lexiconRune.aett} · {lexiconRune.element}象
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold ${
                        lexiconRune.reversible ? "pill-brand" : "pill-jade"
                      }`}
                    >
                      {lexiconRune.reversible ? "可逆符（具 Merkstave 逆位）" : "對稱不可逆符"}
                    </span>
                  </div>
                  <div className="surface-card rounded-[3px] p-2.5 text-xs space-y-1 border border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <strong className="tone-gold shrink-0">古北歐原義（歷史本字）：</strong>
                      <span className="text-[var(--text-main)]">{lexiconRune.oldNorseMeaning}</span>
                    </div>
                    {lexiconRune.modernTheme && (
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-1 border-t border-[var(--border-subtle)]/70">
                        <strong className="tone-indigo shrink-0">現代延伸意象（占卜詮釋）：</strong>
                        <span className="text-[var(--text-secondary)]">{lexiconRune.modernTheme}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="surface-card rounded-[3px] p-3 text-xs text-[var(--text-muted)] border-l-3 border-[var(--accent-gold)] space-y-1.5">
                <div className="italic">
                  <strong className="not-italic tone-gold">古盧恩詩原典：</strong>「
                  {lexiconRune.runePoem}」
                </div>
                {(lexiconRune.protoGermanic || lexiconRune.runePoemSource) && (
                  <div className="text-[11.5px] opacity-80 flex flex-wrap gap-x-3 gap-y-0.5">
                    {lexiconRune.protoGermanic && <span>語源：{lexiconRune.protoGermanic}</span>}
                    {lexiconRune.runePoemSource && <span>出處：{lexiconRune.runePoemSource}</span>}
                  </div>
                )}
                {lexiconRune.epigraphicNote && (
                  <div className="text-[11.5px] text-[var(--text-main)]/80">
                    <strong className="tone-gold">碑文字形：</strong>
                    {lexiconRune.epigraphicNote}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="surface-card rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                  <div className="font-bold tone-jade">正位顯化</div>
                  <div className="flex flex-wrap gap-1">
                    {lexiconRune.uprightKeywords.map((kw) => (
                      <span key={kw} className="px-2 py-0.5 rounded surface-elevated text-[11.5px]">
                        #{kw}
                      </span>
                    ))}
                  </div>
                  <p className="leading-relaxed text-[var(--text-main)]/90">
                    {lexiconRune.uprightPlain}
                  </p>
                </div>

                <div className="surface-card rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                  <div className="font-bold tone-cinnabar">
                    {lexiconRune.reversible ? "Merkstave 逆位警示" : "阻滯面提醒（無幾何逆位）"}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {lexiconRune.merkstaveKeywords.map((kw) => (
                      <span key={kw} className="px-2 py-0.5 rounded surface-elevated text-[11.5px]">
                        #{kw}
                      </span>
                    ))}
                  </div>
                  <p className="leading-relaxed text-[var(--text-main)]/90">
                    {lexiconRune.merkstavePlain}
                  </p>
                </div>
              </div>

              <div className="rounded-[3px] p-3 border border-[var(--accent-jade)]/40 bg-[var(--accent-jade-bg)] text-xs leading-relaxed">
                <strong className="tone-jade">落地行動指引：</strong>
                {lexiconRune.actionAdvice}
              </div>
            </div>
          </div>

          {/* Curated Epigraphic Lore, Historical Milestones & Mythic Origins */}
          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2 text-[var(--text-main)]">
                <BookOpen className="w-4 h-4 tone-gold" />
                古弗薩克碑文考據、神話典故與字形補充
              </h4>
              <span className="text-[11.5px] text-[var(--text-muted)]">
                字形考據溯源：Kylver 盧恩石・Gallehus 黃金角・Vadstena 金片・古北歐碑銘字形
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
              {/* Card 1: Odin & Mythic Origin */}
              <div className="surface-elevated rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="font-bold tone-gold">
                  一、神話起源：奧丁倒吊世界樹九夜得符（《高人之歌》）
                </div>
                <p className="text-[var(--text-secondary)]">
                  古北歐語 <span className="font-mono">rún</span> 原意為「秘密、低語與深層知識」。據《詩體埃達・高人之歌（Hávamál）》第 138–139 節記載，主神奧丁為求洞悉宇宙法則，自願以長矛刺傷自己、倒吊於世界之樹（Yggdrasil）九日九夜不食不飲，終在深淵盡頭拾起盧恩符文，自此開啟文字、詩歌與預兆智慧的傳承。
                </p>
              </div>

              {/* Card 2: Three Archaeological Milestones */}
              <div className="surface-elevated rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="font-bold tone-gold">
                  二、三大歷史碑文與「無水平筆畫」刻木工藝
                </div>
                <p className="text-[var(--text-secondary)]">
                  古弗薩克（西元 2–8 世紀）多以刀鑿刻於木片、獸骨與石碑，為免順著木紋劈裂，全 24 符皆以垂直主幹配斜向分支構成。現存三大關鍵文物為：<strong>瑞典 Kylver 盧恩石</strong>（約 400 CE，最早完整 24 符序列）、<strong>丹麥 Gallehus 黃金角</strong>（約 400–450 CE，原始北歐語頭韻銘文），以及首次以分隔點標示三大群組（Ættir）的<strong>瑞典 Vadstena 與 Grumpan 金片</strong>（約 500–600 CE）。
                </p>
              </div>

              {/* Card 3: Sowilo ᛋ vs ᛊ & Three Rune Poems */}
              <div className="surface-elevated rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="font-bold tone-gold">
                  三、字形演變補充：為何 Sowilo 有 <span className="font-runic text-sm">ᛋ</span> 與 <span className="font-runic text-sm">ᛊ</span> 兩種寫法？
                </div>
                <p className="text-[var(--text-secondary)]">
                  太陽符 <strong>Sowilo</strong> 源自古希臘字母 Σ，早期 Kylver 盧恩石刻為四筆三折古體 <span className="font-runic text-sm">ᛊ</span>；至中晚期古弗薩克（如 Gallehus 黃金角、Vadstena 金片）即簡化為今日最廣為人知的三筆閃電體 <span className="font-runic text-sm">ᛋ</span>，並延續至盎格魯-撒克遜 <em>Sigel</em> 與維京長枝體 <em>Sól</em>。本館統一採用 180° 旋轉完全中心對稱的三筆體 <span className="font-runic text-sm">ᛋ</span>，同時於古字轉寫器雙向相容 <span className="font-runic text-sm">ᛊ</span>。
                </p>
              </div>

              {/* Card 4: Three Medieval Rune Poems & Why No Blank Rune */}
              <div className="surface-elevated rounded-[3px] p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="font-bold tone-gold">
                  四、三首中世紀古盧恩詩與「為何不設空白符（Wyrd）」
                </div>
                <p className="text-[var(--text-secondary)]">
                  今日學術界對各符原義的還原，主要憑藉三首中世紀詩篇：唯一涵蓋全 24 古符的<strong>《古盎格魯-撒克遜盧恩詩》</strong>（約 10 世紀），以及以精練隱喻（Kenning）傳世的<strong>《古挪威盧恩詩》</strong>（13 世紀）與<strong>《古冰島盧恩詩》</strong>（15 世紀）。至於坊間偶見的第 25 枚「空白符（Wyrd）」，實為 1982 年現代作者 Ralph Blum 所創，並無古北歐文物依據，故本館嚴格遵循正統 24 符禮制（15 可逆／9 中心對稱不可逆）。
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== TAB 3: MULTI-DIALECT RUNIC TRANSLITERATOR ==================== */}
      {subTab === "transliterate" && (
        <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 animate-tab-enter">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                <Languages className="w-4 h-4 tone-gold" />
                北歐盧恩古字雙向轉寫與銘文解析
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                輸入英文名字、祝福語或銘文，自動依歷史音韻規則轉刻為三大盧恩體系並拆解各符能量
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="inline-flex p-0.5 rounded-[4px] segmented-track gap-0.5 text-[11.5px]">
              {(
                [
                  ["elder", "古弗薩克 24 符"],
                  ["younger", "維京小弗薩克 16 符"],
                  ["futhorc", "盎格魯-撒克遜 Futhorc"],
                ] as const
              ).map(([d, lbl]) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setTransDialect(d)}
                  className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                    transDialect === d ? "btn-imperial" : "text-[var(--text-muted)]"
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] surface-elevated cursor-pointer select-none text-[11.5px]">
              <input
                type="checkbox"
                checked={transPhonetic}
                onChange={(e) => setTransPhonetic(e.target.checked)}
                className="accent-[var(--accent-gold)]"
              />
              <span>音韻雙字母合併（th→ᚦ, ng→ᛜ）</span>
            </label>

            <div className="inline-flex items-center gap-1 text-[11.5px] ml-auto">
              <span className="text-[var(--text-muted)]">詞間符號：</span>
              {(
                [
                  ["double", "᛬"],
                  ["single", "᛫"],
                  ["cross", "᛭"],
                  ["space", "空白"],
                ] as const
              ).map(([sep, sym]) => (
                <button
                  key={sep}
                  type="button"
                  onClick={() => setTransSeparator(sep)}
                  className={`px-2 py-0.5 rounded font-mono font-bold cursor-pointer ${
                    transSeparator === sep
                      ? "pill-gold"
                      : "surface-elevated text-[var(--text-muted)]"
                  }`}
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
            <span className="text-[var(--text-muted)]">範例銘文：</span>
            {SAMPLE_RUNIC_PHRASES.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setTransInput(p.text)}
                className="px-2 py-0.5 rounded-md surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Latin -> Runes */}
            <div className="surface-elevated rounded-[3px] p-4 space-y-3 border border-[var(--border-subtle)]">
              <label className="text-xs font-bold text-[var(--text-main)] block">
                拉丁字母 / 英文名輸入 → 盧恩古字銘刻
              </label>
              <input
                type="text"
                value={transInput}
                onChange={(e) => setTransInput(e.target.value)}
                placeholder="輸入英文名、古北歐語（如 Fé, Sól, Týr）或短語..."
                className="w-full px-3.5 py-2.5 rounded-[3px] mingli-field text-base sm:text-sm"
              />
              <div className="surface-card rounded-[3px] p-4 border border-[var(--accent-gold)]/45 space-y-2">
                <div className="text-[11.5px] text-[var(--text-muted)]">
                  <span>{transResult.dialectLabel}</span>
                </div>
                <div className="font-runic text-2xl sm:text-3xl tracking-[0.18em] tone-gold break-all leading-relaxed py-1">
                  {transResult.runicText || "—"}
                </div>
                <div className="text-[11.5px] font-mono text-[var(--text-muted)]">
                  音韻回譯參考：{transResult.latinBack || "—"}
                </div>
              </div>
            </div>

            {/* Runes -> Latin Reverse Decoder */}
            <div className="surface-elevated rounded-[3px] p-4 space-y-3 border border-[var(--border-subtle)]">
              <label className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <ArrowLeftRight className="w-3.5 h-3.5 tone-gold" />
                盧恩古字反查解碼 → 拉丁音值
              </label>
              <input
                type="text"
                value={reverseRunicInput}
                onChange={(e) => setReverseRunicInput(e.target.value)}
                placeholder="貼上盧恩符文（如 ᚠᚢᚦᚨᚱᚲ）..."
                className="w-full px-3.5 py-2.5 rounded-[3px] mingli-field font-runic text-lg tracking-widest"
              />
              <div className="surface-card rounded-[3px] p-4 border border-[var(--border-subtle)] space-y-1.5">
                <div className="text-[11.5px] text-[var(--text-muted)]">解碼拉丁拼寫：</div>
                <div className="text-lg font-mono font-bold text-[var(--text-main)] tracking-wide">
                  {reverseLatinDecoded || "—"}
                </div>
                <div className="text-[11.5px] text-[var(--text-muted)]">
                  支援古弗薩克、維京小弗薩克與盎格魯-撒克遜混合古銘文自動轉譯。
                </div>
              </div>
            </div>
          </div>

          {/* Rune-by-Rune Energetic Breakdown of Transliterated Name/Phrase */}
          {transResult.matchedRunes.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
              <div className="text-xs font-bold tone-gold">
                {transDialect === "elder"
                  ? `本組銘文蘊含的古弗薩克符石能量（共 ${transResult.matchedRunes.length} 枚不重複古符）`
                  : `本組銘文對應回溯的古弗薩克同源符石（共 ${transResult.matchedRunes.length} 枚不重複根符）`}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {transResult.matchedRunes.map((r) => (
                  <button
                    key={`tr-${r.id}`}
                    type="button"
                    onClick={() => {
                      setLexiconRune(r);
                      setSubTab("lexicon");
                    }}
                    className="surface-elevated rounded-[3px] p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left flex items-start gap-3 cursor-pointer transition-colors"
                  >
                    <span className="font-runic text-2xl tone-gold shrink-0 leading-none pt-0.5">
                      {r.glyph}
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-bold text-[var(--text-main)] truncate">
                        {r.nameEn} · {r.nameZh}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)]">
                        {r.element}象 · {r.uprightKeywords.slice(0, 2).join("、")}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 4: PYTHAGOREAN NUMEROLOGY & PINNACLES ==================== */}
      {subTab === "numerology" && numerology && (
        <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 animate-tab-enter">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11.5px] px-2.5 py-0.5 rounded-full pill-gold font-bold">
                畢達哥拉斯生命靈數 · Numerology
              </span>
              <h3 className="font-serif-editorial font-bold text-sm sm:text-base">
                主命數 {numerology.lifePathNumber} · {numerology.lifePathTitle}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 text-[11.5px] font-mono">
              <span className="px-2 py-0.5 rounded-full pill-jade font-bold">
                流年數 {numerology.personalYearNumber}（{numerology.personalYearTheme}）
              </span>
              {numerology.personalMonthNumber && (
                <span className="px-2 py-0.5 rounded-full surface-elevated text-[var(--text-muted)]">
                  本月流月 {numerology.personalMonthNumber}
                </span>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-main)]">
            {numerology.lifePathTrait} {numerology.personalYearGuide}
          </p>

          {numerology.englishNameNumerology && (
            <div className="reading-well-accent p-3.5 sm:p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-display-latin text-[11.5px] font-bold tracking-[0.18em] uppercase tone-gold">
                    PYTHAGOREAN NAME NUMEROLOGY
                  </span>
                  <span className="font-serif-editorial font-bold text-xs sm:text-sm text-[var(--text-main)]">
                    英文名「{numerology.englishNameNumerology.rawName}」三軸靈數共振
                  </span>
                </div>
                <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                  {numerology.englishNameNumerology.normalizedLetters}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  {
                    label: "表達數 · Expression",
                    num: numerology.englishNameNumerology.expressionNumber,
                    title: numerology.englishNameNumerology.expressionTitle,
                    trait: numerology.englishNameNumerology.expressionTrait,
                    pill: "pill-brand",
                  },
                  {
                    label: "靈魂渴望 · Soul Urge",
                    num: numerology.englishNameNumerology.soulUrgeNumber,
                    title: numerology.englishNameNumerology.soulUrgeTitle,
                    trait: numerology.englishNameNumerology.soulUrgeTrait,
                    pill: "pill-gold",
                  },
                  {
                    label: "外在人格 · Personality",
                    num: numerology.englishNameNumerology.personalityNumber,
                    title: numerology.englishNameNumerology.personalityTitle,
                    trait: numerology.englishNameNumerology.personalityTrait,
                    pill: "pill-brand",
                  },
                ].map((card) => (
                  <div key={card.label} className="surface-card rounded-[3px] p-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11.5px] text-[var(--text-muted)] font-semibold">
                        {card.label}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[11.5px] font-mono font-bold ${card.pill}`}>
                        {card.num} · {card.title}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                      {card.trait}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {numerology.pinnacles && numerology.pinnacles.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-[var(--text-muted)]">
                人生四大高峰期 × 四大挑戰課題（Pythagorean Pinnacles &amp; Challenges）
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {numerology.pinnacles.map((pin, idx) => {
                  const chal = numerology.challenges?.[idx];
                  return (
                    <div
                      key={pin.stage}
                      className={`rounded-[3px] p-3 space-y-1.5 border ${
                        pin.isCurrent
                          ? "surface-elevated border-[var(--accent-gold)]"
                          : "surface-elevated border-[var(--border-subtle)] opacity-85"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[11.5px]">
                        <span className="font-mono font-bold text-[var(--text-muted)]">
                          第 {pin.stage} 高峰 · {pin.ageRange}
                        </span>
                        {pin.isCurrent && (
                          <span className="px-1.5 py-0.5 rounded-full pill-gold text-[11.5px] font-bold">
                            當前
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-mono font-bold tone-gold">
                          高峰 {pin.number}
                        </span>
                        {chal && (
                          <span className="text-[11.5px] font-mono tone-cinnabar font-semibold">
                            挑戰 {chal.number}
                          </span>
                        )}
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]">
                        {pin.theme}
                      </p>
                      {chal && (
                        <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
                          課題：{chal.lesson}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {numerology.karmicDebtNumbers && numerology.karmicDebtNumbers.length > 0 && (
            <div className="rounded-[3px] p-3 pill-brand space-y-1 text-xs">
              <div className="font-bold">偵測到業力債數提醒（Karmic Debt）</div>
              {numerology.karmicDebtNumbers.map((kd) => (
                <p key={kd.number} className="leading-relaxed">
                  <strong>{kd.title}：</strong>
                  {kd.lesson}
                </p>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
