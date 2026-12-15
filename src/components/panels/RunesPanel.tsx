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
  RUNE_SPREAD_META,
  transliterateToRunes,
  type RunicDialect,
  type RunicSeparator,
} from "@/lib/engines/runesEngine";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import {
  ArrowLeftRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  Dices,
  Hand,
  Hash,
  History,
  Languages,
  RotateCw,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

type RunesSubTab = "oracle" | "lexicon" | "transliterate" | "numerology";

const SAMPLE_RUNE_QUESTIONS = [
  "這個合作案或專案，接下來三個月該如何破局？",
  "選項 A（穩守升級）vs 選項 B（跨界開新局），哪條路更順？",
  "此刻最需要我看清的核心盲點與行動密碼是什麼？",
];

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
        className={`w-[80%] h-[78%] transition-transform duration-500 ${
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

      <span className="absolute top-1.5 left-2 text-[10px] font-mono text-[#cfc5a8]/65">
        {String(rune.index).padStart(2, "0")}
      </span>
      {isReversed && (
        <span
          className="absolute top-1.5 right-1.5 text-[9px] font-bold px-1 rounded bg-[#a62c22]/85 text-[#f6eee0] leading-tight"
          title="Merkstave 逆位（符石翻轉 180°）"
        >
          逆
        </span>
      )}
      <span className="absolute bottom-1.5 inset-x-1 text-center text-[10px] tracking-widest uppercase font-semibold text-[#cfc5a8]/85 truncate">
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
}: {
  birthRune?: BirthRuneProfile;
  numerology?: NumerologyProfile;
  baziXiYong?: ElementName[];
  baziWeakElements?: ElementName[];
  userName?: string;
}) {
  const [subTab, setSubTab] = useState<RunesSubTab>("oracle");

  // Oracle Casting State (Deterministic initial seed avoids SSR hydration mismatch)
  const [castMode, setCastMode] = useState<"random" | "manual">("random");
  const [spreadId, setSpreadId] = useState<RuneSpreadId>("norns");
  const [question, setQuestion] = useState(SAMPLE_RUNE_QUESTIONS[0]);
  const [allowMerkstave, setAllowMerkstave] = useState(true);
  const [customSeed, setCustomSeed] = useState("");
  const [result, setResult] = useState<RuneSpreadResult | null>(() =>
    castRunes({
      spreadId: "norns",
      question: SAMPLE_RUNE_QUESTIONS[0],
      seed: "genshu-norns-preview",
      allowMerkstave: true,
      baziXiYong,
      birthRuneId: birthRune?.rune.id,
    })
  );
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [history, setHistory] = useState<RuneSpreadResult[]>([]);
  const [copiedBrief, setCopiedBrief] = useState(false);

  // Manual Physical Stone Picking State
  const [manualPicks, setManualPicks] = useState<Array<{ runeId: string; reversed: boolean }>>([
    { runeId: "fehu", reversed: false },
    { runeId: "ansuz", reversed: false },
    { runeId: "sowilo", reversed: false },
    { runeId: "raidho", reversed: false },
    { runeId: "othala", reversed: false },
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
  const [copiedRunic, setCopiedRunic] = useState(false);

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

  const handleCopyBrief = async () => {
    if (!result) return;
    const lines = [
      `【天機玄樞 · 北歐古弗薩克 24 盧恩神諭】`,
      `陣法：${result.spreadName}｜傾向：${result.tendency}（${result.overallScore}分）`,
      `問題：${result.question}`,
      `Seed：${result.seed}｜時間：${result.castTime}`,
      ...result.drawn.map(
        (d) =>
          `- ${d.positionLabel}：${d.rune.glyph} ${d.rune.nameEn} ${d.rune.nameZh}（${d.orientation}）— ${d.activeKeywords.join("、")}`
      ),
      `總論：${result.synthesisVerdict}`,
      `行動建議：${result.actionChecklist.join(" / ")}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const filteredLexicon = useMemo(() => {
    const q = lexiconQuery.trim().toLowerCase();
    return ELDER_FUTHARK_24.filter((r) => {
      if (lexiconAett !== "all" && r.aett !== lexiconAett) return false;
      if (lexiconElement !== "all" && r.element !== lexiconElement) return false;
      if (lexiconRevFilter === "reversible" && !r.reversible) return false;
      if (lexiconRevFilter === "symmetrical" && r.reversible) return false;
      if (!q) return true;
      const hay = `${r.index} ${r.glyph} ${r.nameEn} ${r.nameZh} ${r.protoGermanic ?? ""} ${r.oldNorseMeaning} ${r.runePoem} ${r.runePoemSource ?? ""} ${r.epigraphicNote ?? ""} ${r.uprightKeywords.join(" ")} ${r.merkstaveKeywords.join(" ")} ${r.uprightPlain}`.toLowerCase();
      return hay.includes(q);
    });
  }, [lexiconQuery, lexiconAett, lexiconElement, lexiconRevFilter]);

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

  const handleCopyRunic = async () => {
    if (!transResult.runicText) return;
    try {
      await navigator.clipboard.writeText(transResult.runicText);
      setCopiedRunic(true);
      setTimeout(() => setCopiedRunic(false), 1800);
    } catch {
      // ignore
    }
  };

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
          sealLabel="卷九・盧恩靈數"
          title={`${birthRune.rune.glyph} ${birthRune.rune.nameEn} · ${birthRune.rune.nameZh}`}
          subtitle={`當令半月 ${birthRune.solarWindow} · ${birthRune.rune.aett} · ${birthRune.rune.element}象`}
          actions={
            <InfoExplainer
              compact
              label="符文要訣"
              title="新手看懂「北歐古弗薩克 24 盧恩符文（Elder Futhark）」"
              summary="嚴格遵循北歐古弗薩克正統學術體系（Elder Futhark 24 符）：僅用歷史傳承之 24 古符、排除現代偽造空符，並精準區分「15 可逆符」與「9 對稱不可逆符」。"
              details={[
                "24 枚古弗薩克符文分為三大群組（Aettir）：弗雷亞之組（物質財富與啟動）、海姆達爾之組（變局洗牌與守護）、提爾之組（策略行動與基業傳承）。",
                "正統符文禮制中，有 9 枚幾何對稱符文（蓋博ᚷ、哈格拉茲ᚺ、諾蒂茲ᚾ、伊薩ᛁ、耶拉ᛃ、伊瓦茲ᛇ、索維羅ᛋ、英格瓦茲ᛜ、達格茲ᛞ）旋轉 180° 仍不變，故永無幾何逆位，僅其餘 15 枚具 Merkstave 逆位。",
                "支援 CSPRNG 可重現種子抽石、實體符石手動反查排盤，以及古弗薩克／維京小弗薩克／盎格魯-撒克遜三體系古字轉寫。",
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
      <div className="surface-card rounded-xl p-1.5 border border-[var(--border-subtle)] flex flex-wrap gap-1">
        {subTabs.map((t) => {
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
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
          <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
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
                <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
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
                  <label className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg surface-elevated cursor-pointer select-none">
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

            {/* 4 Spread Buttons */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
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
                    if (castMode === "random") {
                      handleCast(id);
                    } else {
                      setSpreadId(id);
                      setActiveManualSlot(0);
                    }
                  }}
                  className={`text-left rounded-xl p-2.5 sm:p-3 transition-all cursor-pointer border active:scale-[0.98] ${
                    spreadId === id
                      ? "btn-imperial border-transparent"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="font-bold text-xs sm:text-sm">{meta.name}</div>
                  <div
                    className={`text-[10.5px] mt-0.5 line-clamp-1 ${
                      spreadId === id ? "text-white/85" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {meta.subtitle}
                  </div>
                </button>
              ))}
            </div>

            {/* Sample Question Chips */}
            <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
              {SAMPLE_RUNE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setQuestion(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full surface-elevated text-[var(--text-muted)] hover:text-[var(--accent-gold)] shrink-0 cursor-pointer"
                >
                  範例：{q}
                </button>
              ))}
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
                    className="w-full rounded-xl px-3.5 py-2.5 text-sm mingli-field"
                  />
                </div>
                <div className="md:col-span-3 space-y-1">
                  <label className="text-xs text-[var(--text-muted)]">
                    重現種子 Seed（選填）
                  </label>
                  <input
                    type="text"
                    value={customSeed}
                    onChange={(e) => setCustomSeed(e.target.value)}
                    placeholder="留空即隨機洗石"
                    className="w-full rounded-xl px-3 py-2.5 text-xs font-mono mingli-field"
                  />
                </div>
                <div className="md:col-span-3">
                  <button
                    type="button"
                    onClick={() => handleCast()}
                    className="w-full py-2.5 px-4 rounded-xl btn-imperial font-bold text-sm flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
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
                    點選下方陣位後，從 24 符石中指定你親手抽出的實體符石（可切換正／逆位）：
                  </span>
                  <button
                    type="button"
                    onClick={handleEvaluateManual}
                    className="px-4 py-1.5 rounded-lg btn-imperial font-bold text-xs cursor-pointer"
                  >
                    解析實體牌陣 →
                  </button>
                </div>

                {/* Slots Row */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {RUNE_SPREAD_META[spreadId].slots.map((slot, idx) => {
                    const pick = manualPicks[idx] || { runeId: "fehu", reversed: false };
                    const rune = ELDER_FUTHARK_24.find((r) => r.id === pick.runeId) || ELDER_FUTHARK_24[0];
                    const isFocused = activeManualSlot === idx;
                    return (
                      <div
                        key={slot.label}
                        onClick={() => setActiveManualSlot(idx)}
                        className={`rounded-xl p-2.5 border cursor-pointer transition-colors space-y-1.5 ${
                          isFocused
                            ? "surface-card border-[var(--accent-cinnabar)]"
                            : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                        }`}
                      >
                        <div className="text-[10.5px] font-bold text-[var(--text-muted)] truncate">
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
                              className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                                pick.reversed ? "pill-cinnabar" : "pill-gold"
                              }`}
                              title="切換正位／逆位"
                            >
                              <RotateCw className="w-2.5 h-2.5" />
                              {pick.reversed ? "逆位" : "正位"}
                            </button>
                          ) : (
                            <span className="px-1.5 py-0.5 rounded pill-jade text-[10px] font-semibold">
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
                    const currentId = manualPicks[activeManualSlot]?.runeId;
                    const isCurrent = currentId === r.id;
                    return (
                      <button
                        key={`pick-${r.id}`}
                        type="button"
                        onClick={() => handlePickManualRune(r)}
                        className={`rounded-lg py-1.5 px-1 flex flex-col items-center gap-0.5 border cursor-pointer transition-colors ${
                          isCurrent
                            ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                            : "surface-elevated border-transparent hover:border-[var(--accent-gold)]"
                        }`}
                        title={`${r.nameEn} ${r.nameZh}`}
                      >
                        <span className="font-runic text-lg tone-gold leading-none">{r.glyph}</span>
                        <span className="text-[9.5px] font-semibold truncate w-full text-center">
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
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-[11px] pt-2 border-t border-[var(--border-subtle)]">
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
                        ? "pill-cinnabar font-bold"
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
          {result && (
            <div className="space-y-4">
              <section className="antique-frame rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <div>
                    <h4 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
                      <Sparkles className="w-4 h-4 tone-gold" />
                      {result.spreadName}
                    </h4>
                    <div className="text-[11px] text-[var(--text-muted)] font-mono mt-0.5">
                      Seed: {result.seed} · {result.castTime} · 點擊任一符文石切換深度解碼
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="text-[11px] px-2.5 py-1 rounded-lg surface-elevated font-semibold flex items-center gap-1 cursor-pointer hover:border-[var(--border-strong)]"
                    >
                      {copiedBrief ? (
                        <Check className="w-3.5 h-3.5 tone-jade" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 tone-gold" />
                      )}
                      {copiedBrief ? "已複製神諭" : "複製摘錄"}
                    </button>
                    <span className="font-mono font-bold text-lg tone-gold">
                      {result.overallScore} 分
                    </span>
                    <span
                      className={`text-xs px-3 py-1 rounded-full font-bold ${
                        result.tendency === "順風顯化"
                          ? "pill-jade"
                          : result.tendency === "主動破局"
                          ? "pill-gold"
                          : result.tendency === "沉澱轉化"
                          ? "pill-indigo"
                          : "pill-cinnabar"
                      }`}
                    >
                      {result.tendency}
                    </span>
                  </div>
                </div>

                {/* Single-Row Horizontal Stones Tray */}
                <div className="flex flex-nowrap overflow-x-auto sm:justify-center gap-3 pb-2 px-1 no-scrollbar">
                  {result.drawn.map((item, idx) => {
                    const isSelected = idx === selectedIdx;
                    const oriClass =
                      item.orientation === "逆位"
                        ? "pill-cinnabar"
                        : item.orientation === "對稱不可逆"
                        ? "pill-jade"
                        : "pill-gold";
                    return (
                      <button
                        key={`${item.rune.id}-${idx}`}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={`w-[128px] sm:w-[146px] shrink-0 rounded-2xl p-3 flex flex-col items-center gap-2 transition-all cursor-pointer border text-center ${
                          isSelected
                            ? "surface-card border-[var(--accent-cinnabar)] ring-2 ring-[var(--accent-cinnabar)]/25"
                            : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <span className="text-[10.5px] font-bold text-[var(--text-muted)] line-clamp-1">
                          {item.positionLabel}
                        </span>
                        <CarvedRuneStone
                          rune={item.rune}
                          orientation={item.orientation}
                          size="md"
                          selected={isSelected}
                        />
                        <div className="space-y-1 w-full">
                          <div className="font-serif-editorial font-bold text-xs truncate">
                            {item.rune.nameZh.split("（")[0]}
                          </div>
                          <span
                            className={`inline-block text-[10.5px] px-2 py-0.5 rounded-full font-bold ${oriClass}`}
                          >
                            {item.orientation}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Two-Choice A vs B Live Showdown Bar */}
                {result.choiceComparison && (
                  <div className="surface-card rounded-xl p-4 space-y-3 border border-[var(--accent-gold)]/50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-serif-editorial font-bold text-sm flex items-center gap-1.5">
                        <Scale className="w-4 h-4 tone-cinnabar" />
                        盧恩二選一 A / B 能量對決儀表板
                      </div>
                      <span className="text-xs px-3 py-0.5 rounded-full pill-cinnabar font-bold">
                        {result.choiceComparison.verdict}（分差 {result.choiceComparison.margin}）
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      <div className="surface-elevated rounded-xl p-3 space-y-1.5">
                        <div className="flex items-center justify-between font-bold">
                          <span className="tone-jade">選項 A 路線能量</span>
                          <span className="font-mono tone-gold">
                            {result.choiceComparison.optionAScore} / 100
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent-jade)] rounded-full transition-all duration-500"
                            style={{ width: `${result.choiceComparison.optionAScore}%` }}
                          />
                        </div>
                        <p className="leading-relaxed text-[var(--text-main)]/90">
                          {result.choiceComparison.optionASummary}
                        </p>
                      </div>
                      <div className="surface-elevated rounded-xl p-3 space-y-1.5">
                        <div className="flex items-center justify-between font-bold">
                          <span className="tone-indigo">選項 B 路線能量</span>
                          <span className="font-mono tone-gold">
                            {result.choiceComparison.optionBScore} / 100
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                          <div
                            className="h-full bg-[var(--accent-cyan)] rounded-full transition-all duration-500"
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
                  <div className="surface-card rounded-xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center border border-[var(--border-strong)]/60">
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
                      <div className="text-[11px] text-[var(--text-muted)]">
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
                            古北歐原義：{focusedItem.rune.oldNorseMeaning} ｜{" "}
                            {focusedItem.rune.aett} ｜ {focusedItem.rune.element}象
                          </div>
                        </div>
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-bold ${
                            focusedItem.orientation === "逆位"
                              ? "pill-cinnabar"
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

                      <div className="flex flex-wrap gap-1.5">
                        {focusedItem.activeKeywords.map((kw) => (
                          <span
                            key={kw}
                            className="text-[11px] px-2.5 py-0.5 rounded-full surface-elevated font-semibold tone-gold"
                          >
                            #{kw}
                          </span>
                        ))}
                      </div>

                      <div className="surface-elevated rounded-xl p-3 text-xs text-[var(--text-muted)] border-l-3 border-[var(--accent-gold)] space-y-1.5">
                        <div className="italic">
                          <strong className="not-italic tone-gold">古盧恩詩原典：</strong>「
                          {focusedItem.rune.runePoem}」
                        </div>
                        {(focusedItem.rune.protoGermanic || focusedItem.rune.runePoemSource) && (
                          <div className="text-[11px] opacity-80 flex flex-wrap gap-x-3 gap-y-0.5">
                            {focusedItem.rune.protoGermanic && <span>語源：{focusedItem.rune.protoGermanic}</span>}
                            {focusedItem.rune.runePoemSource && <span>出處：{focusedItem.rune.runePoemSource}</span>}
                          </div>
                        )}
                        {focusedItem.rune.epigraphicNote && (
                          <div className="text-[11px] text-[var(--text-main)]/80">
                            <strong className="tone-gold">碑文字形：</strong>
                            {focusedItem.rune.epigraphicNote}
                          </div>
                        )}
                      </div>

                      <p className="leading-relaxed text-[var(--text-main)]/95">
                        <strong className="tone-cinnabar">現代白話解碼：</strong>
                        {focusedItem.activePlain}
                      </p>

                      <div className="rounded-xl p-3 border border-[var(--accent-jade)]/40 bg-[var(--accent-jade-bg)] text-xs leading-relaxed">
                        <strong className="tone-jade">落地行動一步：</strong>
                        {focusedItem.rune.actionAdvice}
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* Synthesis, Pair Synergies, Aettir Balance & East-West Cross-Link */}
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 surface-card rounded-xl p-4 sm:p-5 space-y-3">
                  <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 tone-jade" />
                    全陣總論・雙符組合神諭與行動清單
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed surface-elevated rounded-xl p-3.5">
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
                          className="surface-elevated rounded-xl p-3 text-xs space-y-0.5 border-l-3 border-[var(--accent-cinnabar)]"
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
                    <div className="rounded-xl p-3 border border-[var(--accent-cyan)]/40 surface-elevated text-xs leading-relaxed">
                      <strong className="tone-indigo">東西跨系統連動校驗：</strong>
                      {result.eastWestLinkNote}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 surface-card rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="text-xs font-bold tone-gold">三大符文群組（Aettir）能量分布</div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    {(["弗雷亞之組", "海姆達爾之組", "提爾之組"] as RuneAett[]).map((aett) => (
                      <div key={aett} className="surface-elevated rounded-xl p-2.5 space-y-0.5">
                        <div className="text-[10.5px] font-bold">{aett.replace("之組", "組")}</div>
                        <div className="text-lg font-mono font-bold tone-gold">
                          {result.aettCounts[aett]}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          {aett === "弗雷亞之組"
                            ? "資源財富"
                            : aett === "海姆達爾之組"
                            ? "考驗轉化"
                            : "策略傳承"}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-4 gap-1.5 text-center text-[11px]">
                    {(["火", "土", "風", "水"] as const).map((el) => (
                      <div key={el} className="surface-elevated rounded-lg py-1.5">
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
                          className="surface-elevated rounded-lg px-3 py-2 leading-relaxed"
                        >
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: SEARCHABLE 24 ELDER FUTHARK LEXICON ==================== */}
      {subTab === "lexicon" && (
        <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4 animate-tab-enter">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={lexiconQuery}
                onChange={(e) => setLexiconQuery(e.target.value)}
                placeholder="搜尋符文名稱、英文、關鍵字或古詩（如 Fehu、財富、守護、雷神）..."
                className="w-full pl-9 pr-8 py-2 rounded-xl mingli-field text-xs"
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

            <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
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

            <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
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

          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={() => setLexiconAett("all")}
              className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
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
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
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
            <div className="lg:col-span-5 grid grid-cols-4 gap-2">
              {filteredLexicon.map((r) => {
                const active = lexiconRune.id === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setLexiconRune(r)}
                    className={`rounded-xl p-2 flex flex-col items-center gap-1 cursor-pointer border transition-all ${
                      active
                        ? "antique-frame border-[var(--accent-cinnabar)]"
                        : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <span className="font-runic text-2xl tone-gold leading-none">{r.glyph}</span>
                    <span className="text-[10.5px] font-bold truncate w-full text-center">
                      {r.nameZh.split("（")[0]}
                    </span>
                    <span className="text-[9.5px] text-[var(--text-muted)]">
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
            <div className="lg:col-span-7 surface-elevated rounded-xl p-4 sm:p-5 border border-[var(--border-strong)]/50 space-y-3.5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <CarvedRuneStone rune={lexiconRune} size="md" selected />
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-lg font-serif-editorial font-bold text-[var(--text-main)]">
                      #{String(lexiconRune.index).padStart(2, "0")} {lexiconRune.glyph}{" "}
                      {lexiconRune.nameEn} · {lexiconRune.nameZh}
                    </h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="px-2 py-0.5 rounded-full pill-gold font-semibold">
                      本命半月：{lexiconRune.solarRange}
                    </span>
                    <span className="px-2 py-0.5 rounded-full surface-card font-semibold">
                      {lexiconRune.aett} · {lexiconRune.element}象
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold ${
                        lexiconRune.reversible ? "pill-cinnabar" : "pill-jade"
                      }`}
                    >
                      {lexiconRune.reversible ? "可逆符（具 Merkstave 逆位）" : "對稱不可逆符"}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    古北歐原義：{lexiconRune.oldNorseMeaning}
                  </p>
                </div>
              </div>

              <div className="surface-card rounded-xl p-3 text-xs text-[var(--text-muted)] border-l-3 border-[var(--accent-gold)] space-y-1.5">
                <div className="italic">
                  <strong className="not-italic tone-gold">古盧恩詩原典：</strong>「
                  {lexiconRune.runePoem}」
                </div>
                {(lexiconRune.protoGermanic || lexiconRune.runePoemSource) && (
                  <div className="text-[11px] opacity-80 flex flex-wrap gap-x-3 gap-y-0.5">
                    {lexiconRune.protoGermanic && <span>語源：{lexiconRune.protoGermanic}</span>}
                    {lexiconRune.runePoemSource && <span>出處：{lexiconRune.runePoemSource}</span>}
                  </div>
                )}
                {lexiconRune.epigraphicNote && (
                  <div className="text-[11px] text-[var(--text-main)]/80">
                    <strong className="tone-gold">碑文字形：</strong>
                    {lexiconRune.epigraphicNote}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="surface-card rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                  <div className="font-bold tone-jade">正位顯化</div>
                  <div className="flex flex-wrap gap-1">
                    {lexiconRune.uprightKeywords.map((kw) => (
                      <span key={kw} className="px-2 py-0.5 rounded surface-elevated text-[10.5px]">
                        #{kw}
                      </span>
                    ))}
                  </div>
                  <p className="leading-relaxed text-[var(--text-main)]/90">
                    {lexiconRune.uprightPlain}
                  </p>
                </div>

                <div className="surface-card rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                  <div className="font-bold tone-cinnabar">
                    {lexiconRune.reversible ? "Merkstave 逆位警示" : "阻滯面提醒（無幾何逆位）"}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {lexiconRune.merkstaveKeywords.map((kw) => (
                      <span key={kw} className="px-2 py-0.5 rounded surface-elevated text-[10.5px]">
                        #{kw}
                      </span>
                    ))}
                  </div>
                  <p className="leading-relaxed text-[var(--text-main)]/90">
                    {lexiconRune.merkstavePlain}
                  </p>
                </div>
              </div>

              <div className="rounded-xl p-3 border border-[var(--accent-jade)]/40 bg-[var(--accent-jade-bg)] text-xs leading-relaxed">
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
              <span className="text-[11px] text-[var(--text-muted)]">
                字形考據溯源：Kylver 盧恩石・Gallehus 黃金角・Vadstena 金片・Erilaz（SIL OFL 1.1）
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
              {/* Card 1: Odin & Mythic Origin */}
              <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="font-bold tone-gold">
                  一、神話起源：奧丁倒吊世界樹九夜得符（《高人之歌》）
                </div>
                <p className="text-[var(--text-secondary)]">
                  古北歐語 <span className="font-mono">rún</span> 原意為「秘密、低語與深層知識」。據《詩體埃達・高人之歌（Hávamál）》第 138–139 節記載，主神奧丁為求洞悉宇宙法則，自願以長矛刺傷自己、倒吊於世界之樹（Yggdrasil）九日九夜不食不飲，終在深淵盡頭拾起盧恩符文，自此開啟文字、詩歌與預兆智慧的傳承。
                </p>
              </div>

              {/* Card 2: Three Archaeological Milestones */}
              <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="font-bold tone-gold">
                  二、三大歷史碑文與「無水平筆畫」刻木工藝
                </div>
                <p className="text-[var(--text-secondary)]">
                  古弗薩克（西元 2–8 世紀）多以刀鑿刻於木片、獸骨與石碑，為免順著木紋劈裂，全 24 符皆以垂直主幹配斜向分支構成。現存三大關鍵文物為：<strong>瑞典 Kylver 盧恩石</strong>（約 400 CE，最早完整 24 符序列）、<strong>丹麥 Gallehus 黃金角</strong>（約 400–450 CE，原始北歐語頭韻銘文），以及首次以分隔點標示三大群組（Ættir）的<strong>瑞典 Vadstena 與 Grumpan 金片</strong>（約 500–600 CE）。
                </p>
              </div>

              {/* Card 3: Sowilo ᛋ vs ᛊ & Three Rune Poems */}
              <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                <div className="font-bold tone-gold">
                  三、字形演變補充：為何 Sowilo 有 <span className="font-runic text-sm">ᛋ</span> 與 <span className="font-runic text-sm">ᛊ</span> 兩種寫法？
                </div>
                <p className="text-[var(--text-secondary)]">
                  太陽符 <strong>Sowilo</strong> 源自古希臘字母 Σ，早期 Kylver 盧恩石刻為四筆三折古體 <span className="font-runic text-sm">ᛊ</span>（U+16CA）；至中晚期古弗薩克（如 Gallehus 黃金角、Vadstena 金片）即簡化為今日最廣為人知的三筆閃電體 <span className="font-runic text-sm">ᛋ</span>（U+16CB），並延續至盎格魯-撒克遜 <em>Sigel</em> 與維京長枝體 <em>Sól</em>。本館統一採用 180° 旋轉完全中心對稱的三筆體 <span className="font-runic text-sm">ᛋ</span>，同時於古字轉寫器雙向相容 <span className="font-runic text-sm">ᛊ</span>。
                </p>
              </div>

              {/* Card 4: Three Medieval Rune Poems & Why No Blank Rune */}
              <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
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
        <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4 animate-tab-enter">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                <Languages className="w-4 h-4 tone-gold" />
                北歐盧恩古字雙向轉寫與銘文解析（Riimut / Runify 標準）
              </h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                輸入英文名字、祝福語或銘文，自動依歷史音韻規則轉刻為三大盧恩體系並拆解各符能量
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[11px]">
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

            <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg surface-elevated cursor-pointer select-none text-[11px]">
              <input
                type="checkbox"
                checked={transPhonetic}
                onChange={(e) => setTransPhonetic(e.target.checked)}
                className="accent-[var(--accent-gold)]"
              />
              <span>音韻雙字母合併（th→ᚦ, ng→ᛜ）</span>
            </label>

            <div className="inline-flex items-center gap-1 text-[11px] ml-auto">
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

          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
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
            <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
              <label className="text-xs font-bold text-[var(--text-main)] block">
                拉丁字母 / 英文名輸入 → 盧恩古字銘刻
              </label>
              <input
                type="text"
                value={transInput}
                onChange={(e) => setTransInput(e.target.value)}
                placeholder="輸入英文名或短語（例如 Leo Lee、Strength）..."
                className="w-full px-3.5 py-2.5 rounded-xl mingli-field text-sm"
              />
              <div className="surface-card rounded-xl p-4 border border-[var(--accent-gold)]/45 space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                  <span>{transResult.dialectLabel}</span>
                  <button
                    type="button"
                    onClick={handleCopyRunic}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md surface-elevated hover:border-[var(--accent-gold)] text-[var(--text-main)] font-semibold cursor-pointer"
                  >
                    {copiedRunic ? (
                      <Check className="w-3 h-3 tone-jade" />
                    ) : (
                      <Copy className="w-3 h-3 tone-gold" />
                    )}
                    {copiedRunic ? "已複製銘文" : "複製古字"}
                  </button>
                </div>
                <div className="font-runic text-2xl sm:text-3xl tracking-[0.18em] tone-gold break-all leading-relaxed py-1">
                  {transResult.runicText || "—"}
                </div>
                <div className="text-[11px] font-mono text-[var(--text-muted)]">
                  音韻回譯參考：{transResult.latinBack || "—"}
                </div>
              </div>
            </div>

            {/* Runes -> Latin Reverse Decoder */}
            <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
              <label className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <ArrowLeftRight className="w-3.5 h-3.5 tone-gold" />
                盧恩古字反查解碼 → 拉丁音值
              </label>
              <input
                type="text"
                value={reverseRunicInput}
                onChange={(e) => setReverseRunicInput(e.target.value)}
                placeholder="貼上盧恩符文（如 ᚠᚢᚦᚨᚱᚲ）..."
                className="w-full px-3.5 py-2.5 rounded-xl mingli-field font-runic text-lg tracking-widest"
              />
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5">
                <div className="text-[11px] text-[var(--text-muted)]">解碼拉丁拼寫：</div>
                <div className="text-lg font-mono font-bold text-[var(--text-main)] tracking-wide">
                  {reverseLatinDecoded || "—"}
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  支援古弗薩克、維京小弗薩克與盎格魯-撒克遜混合古銘文自動轉譯。
                </div>
              </div>
            </div>
          </div>

          {/* Rune-by-Rune Energetic Breakdown of Transliterated Name/Phrase */}
          {transResult.matchedRunes.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
              <div className="text-xs font-bold tone-gold">
                本組銘文蘊含的古弗薩克符石能量（共 {transResult.matchedRunes.length} 枚不重複古符）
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
                    className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left flex items-start gap-3 cursor-pointer transition-colors"
                  >
                    <span className="font-runic text-2xl tone-gold shrink-0 leading-none pt-0.5">
                      {r.glyph}
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-bold text-[var(--text-main)] truncate">
                        {r.nameEn} · {r.nameZh}
                      </div>
                      <div className="text-[10.5px] text-[var(--text-muted)]">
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
        <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4 animate-tab-enter">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] px-2.5 py-0.5 rounded-full pill-gold font-bold">
                畢達哥拉斯生命靈數 · Numerology
              </span>
              <h3 className="font-serif-editorial font-bold text-sm sm:text-base">
                主命數 {numerology.lifePathNumber} · {numerology.lifePathTitle}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono">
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
                  <span className="font-display-latin text-[10.5px] font-bold tracking-[0.18em] uppercase tone-gold">
                    PYTHAGOREAN NAME NUMEROLOGY
                  </span>
                  <span className="font-serif-editorial font-bold text-xs sm:text-sm text-[var(--text-main)]">
                    英文名「{numerology.englishNameNumerology.rawName}」三軸靈數共振
                  </span>
                </div>
                <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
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
                    pill: "pill-indigo",
                  },
                ].map((card) => (
                  <div key={card.label} className="surface-card rounded-xl p-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10.5px] text-[var(--text-muted)] font-semibold">
                        {card.label}
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[11px] font-mono font-bold ${card.pill}`}>
                        {card.num} · {card.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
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
                      className={`rounded-xl p-3 space-y-1.5 border ${
                        pin.isCurrent
                          ? "surface-elevated border-[var(--accent-gold)]"
                          : "surface-elevated border-[var(--border-subtle)] opacity-85"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-[11px]">
                        <span className="font-mono font-bold text-[var(--text-muted)]">
                          第 {pin.stage} 高峰 · {pin.ageRange}
                        </span>
                        {pin.isCurrent && (
                          <span className="px-1.5 py-0.5 rounded-full pill-gold text-[10px] font-bold">
                            當前
                          </span>
                        )}
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-mono font-bold tone-gold">
                          高峰 {pin.number}
                        </span>
                        {chal && (
                          <span className="text-[11px] font-mono tone-cinnabar font-semibold">
                            挑戰 {chal.number}
                          </span>
                        )}
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]">
                        {pin.theme}
                      </p>
                      {chal && (
                        <p className="text-[11px] leading-relaxed text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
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
            <div className="rounded-xl p-3 pill-cinnabar space-y-1 text-xs">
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
