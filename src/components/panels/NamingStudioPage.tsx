"use client";

import React, { useEffect, useMemo, useState } from "react";
import type {
  BirthInput,
  ElementName,
  Gender,
  NameologyResult,
  NameScriptMode,
  UnifiedAnalysisResponse,
} from "@/lib/types";
import { calculateBazi } from "@/lib/engines/baziEngine";
import { analyzeNameology } from "@/lib/engines/nameologyEngine";
import {
  COMPOUND_SURNAMES_SET,
  VERIFIED_ELEMENT_SAMPLES,
  ZODIAC_RADICAL_RULES,
} from "@/lib/data/nameologyDeepDB";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { NamePhoneticsAndRecCard } from "@/components/panels/naming/NamePhoneticsAndRecCard";
import { NameDiceRollerCard } from "@/components/panels/naming/NameDiceRollerCard";
import { CompanyNamingWorkspace } from "@/components/panels/naming/CompanyNamingWorkspace";
import { KANGXI_CHAR_DB } from "@/lib/data/kangxiAnd81DB";
import { CLASSICAL_NAME_PAIR_DB, COMPANY_INDUSTRY_WUXING_DB, NAMING_CHAR_LEXICON } from "@/lib/data/namingLexiconDB";
import { rollDiceNameBatch, type DiceNameSuggestion } from "@/lib/engines/nameDiceEngine";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import {
  Award,
  Baby,
  BookmarkPlus,
  Building2,
  Check,
  Dices,
  PenTool,
  RotateCcw,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";

const EL_GLAZE_CLASS: Record<ElementName, string> = {
  木: "wuxing-wood",
  火: "wuxing-fire",
  土: "wuxing-earth",
  金: "wuxing-metal",
  水: "wuxing-water",
};

const EL_BAR_COLOR: Record<ElementName, string> = {
  木: "var(--wuxing-wood)",
  火: "var(--wuxing-fire)",
  土: "var(--wuxing-earth)",
  金: "var(--wuxing-metal)",
  水: "var(--wuxing-water)",
};

const SCRIPT_MODE_OPTIONS: { key: NameScriptMode; label: string; desc: string }[] = [
  { key: "auto", label: "自動辨識", desc: "繁體保留正字・簡體自動轉康熙正字" },
  { key: "traditional", label: "繁體正字", desc: "嚴格依繁體康熙正字（保留杰/岩/筑等獨立正字）" },
  { key: "simplified", label: "簡體輸入", desc: "簡體姓名轉康熙正字並提供一簡多繁切換" },
];

type NamingMode = "baby" | "self" | "company";

interface SavedCandidate {
  id: string;
  fullName: string;
  mode: "baby" | "self";
  zodiac: string;
  xiYong: ElementName[];
  score: number;
  sanCai: string;
  sanCaiLuck: string;
  goodGridCount: number;
  zodiacGrade: string;
  createdAt: string;
}

const CANDIDATES_STORAGE_KEY = "mingli_naming_candidates_v1";

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getScoreBadgeClass(score: number): string {
  if (score >= 82) return "pill-jade";
  if (score >= 70) return "pill-gold";
  if (score >= 58) return "pill-indigo";
  return "pill-cinnabar";
}

function getLuckPillClass(luck: string): string {
  if (luck.startsWith("大吉")) return "pill-jade";
  if (luck.startsWith("半吉") || luck.startsWith("中吉") || luck === "吉") return "pill-gold";
  return "pill-cinnabar";
}

function countGoodGrids(res: NameologyResult): number {
  const grids = Object.values(res.fiveGrids);
  return grids.filter((g) => g.luck.startsWith("大吉") || g.luck.startsWith("半吉")).length;
}

/**
 * Dedicated Standalone Page: 康熙五格命名工坊・新生兒取名與改名評測 (?tab=naming)
 * Supports live Baby BaZi calculation + Kangxi 5-Grid + 125 SanCai + Zodiac + Candidate Shortlist PK.
 */
export function NamingStudioPage({
  primaryInput,
  data,
}: {
  primaryInput: BirthInput;
  data: UnifiedAnalysisResponse;
}) {
  const [mode, setMode] = useState<NamingMode>("baby");

  // Baby Naming State
  const [babyDate, setBabyDate] = useState<string>(() => getTodayIso());
  const [babyTime, setBabyTime] = useState<string>("10:30");
  const [babyGender, setBabyGender] = useState<Gender>("male");
  const [babySurname, setBabySurname] = useState<string>(() => {
    const arr = Array.from((primaryInput.name || "").trim());
    if (arr.length >= 3 && COMPOUND_SURNAMES_SET.has(arr[0] + arr[1])) {
      return arr[0] + arr[1];
    }
    return arr.length >= 1 ? arr[0] : "林";
  });
  const [babyGiven, setBabyGiven] = useState<string>("宇宸");

  // Self Rename / Alias State
  const [selfTestName, setSelfTestName] = useState<string>(() => primaryInput.name || "林明宇");

  // Traditional / Simplified Script Mode & One-to-Many Disambiguation Overrides
  const [scriptMode, setScriptMode] = useState<NameScriptMode>("auto");
  const [charOverrides, setCharOverrides] = useState<Record<string, string>>({});

  // Candidate Shortlist State
  const [candidates, setCandidates] = useState<SavedCandidate[]>([]);
  const [justSavedId, setJustSavedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CANDIDATES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCandidates(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistCandidates = (next: SavedCandidate[]) => {
    setCandidates(next);
    try {
      window.localStorage.setItem(CANDIDATES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  // Live Baby BaZi Engine Calculation
  const babyBazi = useMemo(() => {
    try {
      return calculateBazi({
        date: babyDate,
        time: babyTime,
        gender: babyGender,
        longitude: primaryInput.longitude ?? 121.56,
        timezoneOffset: primaryInput.timezoneOffset ?? 8,
      });
    } catch {
      return data.bazi;
    }
  }, [babyDate, babyTime, babyGender, primaryInput.longitude, primaryInput.timezoneOffset, data.bazi]);

  const activeBazi = mode === "baby" ? babyBazi : data.bazi;
  const activeXiYong = activeBazi.dayMaster.xiYong;
  const activeJiShen = activeBazi.dayMaster.jiShen;
  const activeZodiac = activeBazi.zodiac;

  const activeFullName = useMemo(() => {
    if (mode === "baby") {
      const s = babySurname.trim();
      const g = babyGiven.trim();
      return (s + g).trim() || "林宇宸";
    }
    return selfTestName.trim() || primaryInput.name || "緣主";
  }, [mode, babySurname, babyGiven, selfTestName, primaryInput.name]);

  const analysis = useMemo(() => {
    return analyzeNameology(
      activeFullName,
      mode === "self" ? primaryInput.name : undefined,
      activeXiYong,
      activeJiShen,
      activeZodiac,
      { scriptMode, charOverrides }
    );
  }, [activeFullName, mode, primaryInput.name, activeXiYong, activeJiShen, activeZodiac, scriptMode, charOverrides]);

  const selfOriginalScore = useMemo(() => {
    if (mode !== "self" || !primaryInput.name) return null;
    return data.nameology.baziMatchScore;
  }, [mode, primaryInput.name, data.nameology.baziMatchScore]);

  // Curated Auspicious Characters matching XiYong + Zodiac Audit
  const recommendedCharGroups = useMemo(() => {
    const zodiacRule = ZODIAC_RADICAL_RULES[activeZodiac];
    const goodSet = new Set(Array.from(zodiacRule?.goodChars || ""));
    const badSet = new Set(Array.from(zodiacRule?.badChars || ""));

    return activeXiYong.map((el) => {
      const sample = VERIFIED_ELEMENT_SAMPLES[el];
      const chars = sample.sampleChars.map((ch) => ({
        char: ch,
        zodiacGood: goodSet.has(ch),
        zodiacBad: badSet.has(ch),
      }));
      return {
        element: el,
        radicals: sample.radicals,
        chars: chars.filter((c) => !c.zodiacBad),
      };
    });
  }, [activeXiYong, activeZodiac]);

  const activeSurname = useMemo(() => {
    if (mode === "baby") {
      return babySurname.trim() || "林";
    }
    const arr = Array.from((selfTestName.trim() || primaryInput.name || "林").trim());
    if (arr.length >= 2 && COMPOUND_SURNAMES_SET.has(arr[0] + arr[1])) {
      return arr[0] + arr[1];
    }
    return arr[0] || "林";
  }, [mode, babySurname, selfTestName, primaryInput.name]);

  const handleApplyDiceName = (givenName: string, fullName: string) => {
    if (mode === "baby") {
      setBabyGiven(givenName);
    } else {
      setSelfTestName(fullName);
    }
  };

  const handleQuickDiceRoll = () => {
    const rolled = rollDiceNameBatch({
      surname: activeSurname,
      xiYong: activeXiYong,
      jiShen: activeJiShen,
      zodiac: activeZodiac,
      gender: mode === "baby" ? babyGender : "unisex",
      style: "all",
      nameLength: 2,
      strategy: "smart",
      count: 3,
      excludeFullNames: [activeFullName],
    });
    const pick = rolled.suggestions[0];
    if (pick) {
      handleApplyDiceName(pick.givenName, pick.fullName);
    }
  };

  const handleSaveDiceSuggestion = (s: DiceNameSuggestion) => {
    const personalMode: "baby" | "self" = mode === "self" ? "self" : "baby";
    const id = `${personalMode}:${s.fullName}:${activeZodiac}`;
    const entry: SavedCandidate = {
      id,
      fullName: s.fullName,
      mode: personalMode,
      zodiac: activeZodiac,
      xiYong: activeXiYong,
      score: s.score,
      sanCai: s.sanCai,
      sanCaiLuck: s.sanCaiLuck,
      goodGridCount: s.goodGridCount,
      zodiacGrade: s.zodiacGrade,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const filtered = candidates.filter((c) => c.id !== id);
    const next = [entry, ...filtered].slice(0, 12);
    persistCandidates(next);
  };

  const handlePickChar = (ch: string) => {
    if (mode === "baby") {
      const arr = Array.from(babyGiven.trim());
      if (arr.length < 2) {
        setBabyGiven(arr.join("") + ch);
      } else {
        setBabyGiven(arr[1] + ch);
      }
    } else {
      const arr = Array.from(selfTestName.trim());
      const isComp = arr.length >= 2 && COMPOUND_SURNAMES_SET.has(arr[0] + arr[1]);
      const surnameLen = isComp ? 2 : 1;
      const surname = arr.slice(0, surnameLen).join("") || "林";
      const given = arr.slice(surnameLen);
      if (given.length < 2) {
        setSelfTestName(surname + given.join("") + ch);
      } else {
        setSelfTestName(surname + given[1] + ch);
      }
    }
  };

  const handleSaveCandidate = () => {
    const personalMode: "baby" | "self" = mode === "self" ? "self" : "baby";
    const id = `${personalMode}:${activeFullName}:${activeZodiac}`;
    const entry: SavedCandidate = {
      id,
      fullName: analysis.normalizedTraditionalName || activeFullName,
      mode: personalMode,
      zodiac: activeZodiac,
      xiYong: activeXiYong,
      score: analysis.baziMatchScore,
      sanCai: analysis.sanCai,
      sanCaiLuck: analysis.sanCaiFlow?.classicalLuck || analysis.sanCaiFlow?.grade || "平",
      goodGridCount: countGoodGrids(analysis),
      zodiacGrade: analysis.zodiacAudit?.grade || "生肖中和",
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const filtered = candidates.filter((c) => c.id !== id);
    const next = [entry, ...filtered].slice(0, 12);
    persistCandidates(next);
    setJustSavedId(id);
    window.setTimeout(() => setJustSavedId(null), 1800);
  };

  const handleRemoveCandidate = (id: string) => {
    persistCandidates(candidates.filter((c) => c.id !== id));
  };

  const handleLoadCandidate = (c: SavedCandidate) => {
    setMode(c.mode);
    if (c.mode === "baby") {
      const arr = Array.from(c.fullName);
      if (arr.length >= 3 && COMPOUND_SURNAMES_SET.has(arr[0] + arr[1])) {
        setBabySurname(arr[0] + arr[1]);
        setBabyGiven(arr.slice(2).join(""));
      } else if (arr.length >= 2) {
        setBabySurname(arr[0]);
        setBabyGiven(arr.slice(1).join(""));
      }
    } else {
      setSelfTestName(c.fullName);
    }
  };

  const rankedCandidates = useMemo(
    () => [...candidates].sort((a, b) => b.score - a.score),
    [candidates]
  );

  const deltaFromOriginal =
    selfOriginalScore !== null && activeFullName !== (primaryInput.name || "").trim()
      ? analysis.baziMatchScore - selfOriginalScore
      : null;

  return (
    <div className="space-y-5 animate-tab-enter">
      <SongFolioHero
        eyebrow="06 · KANGXI NAMING, BABY & COMPANY BRAND ATELIER"
        sealLabel="卷二十・命名工坊"
        title="康熙五格與公司品牌命名工坊"
        subtitle="八字喜用 × 康熙五格三才 × 12 生肖，支援新生兒、改名與公司品牌命名。"
        icon={<PenTool className="w-4 h-4 tone-brand" />}
        actions={
          <InfoExplainer
            compact
            label="命名要訣"
            title="個人姓名與公司商號雙軌評測標準"
            summary="個人命名校驗五格 81 數理（30%）、八字喜用（30%）、125 三才（25%）與 12 生肖字根（15%）；公司命名校驗商號 81 商業吉數（35%）、產業×創辦人五行（30%）、聲韻易記（20%）與招牌視覺平衡（15%）。"
            details={[
              "新生兒取名：輸入寶寶出生日期與時辰，自動精算八字喜用五行與生肖喜忌，並支援骰子批量靈感與詩詞名組。",
              "本人改名／藝名：直接承接目前本命八字喜忌，即時顯示與原名的分數增減對照。",
              "公司／品牌取名：自動拆解商號核心與公司組織後綴，比對 16 大產業五行、81 財旺數理與創辦人八字，並可一鍵生成高分商號靈感與 PK 評比。",
            ]}
          />
        }
      >
        <div className="space-y-3">
          <div className="segmented-track rounded-xl p-1 grid grid-cols-1 sm:grid-cols-3 gap-1">
            <button
              type="button"
              onClick={() => setMode("baby")}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                mode === "baby"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Baby className="w-4 h-4 shrink-0" />
              新生兒／小孩取名
            </button>
            <button
              type="button"
              onClick={() => setMode("self")}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                mode === "self"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <UserCheck className="w-4 h-4 shrink-0" />
              個人改名／藝名
            </button>
            <button
              type="button"
              onClick={() => setMode("company")}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                mode === "company"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <span>公司／品牌取名</span>
              <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-full bg-[var(--accent-gold)]/18 text-[var(--accent-gold)] font-semibold">
                商號
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] px-0.5">
            <span>
              康熙實查字庫 {Object.keys(KANGXI_CHAR_DB).length.toLocaleString()} 字 · 個人雅字 {NAMING_CHAR_LEXICON.length} 字 · 詩詞名組 {CLASSICAL_NAME_PAIR_DB.length} 組 · {COMPANY_INDUSTRY_WUXING_DB.length} 大產業商號庫
            </span>
          </div>
        </div>
      </SongFolioHero>

      {mode === "company" ? (
        <CompanyNamingWorkspace
          founderName={primaryInput.name}
          founderXiYong={data.bazi.dayMaster.xiYong}
          founderJiShen={data.bazi.dayMaster.jiShen}
        />
      ) : (
        <>
      {/* Input & Live BaZi Calibration Card */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
        {mode === "baby" ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                <Baby className="w-4 h-4 tone-gold" />
                寶寶生辰與候選姓名設定
              </h4>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  系統即時精算寶寶八字四柱與生肖喜忌
                </span>
                <button
                  type="button"
                  onClick={handleQuickDiceRoll}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg pill-gold text-[length:var(--type-meta)] font-semibold cursor-pointer hover:opacity-85 transition-opacity touch-manipulation"
                >
                  <Dices className="w-3.5 h-3.5" />
                  手氣擲骰換名
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <label className="space-y-1">
                <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">寶寶出生日期</span>
                <input
                  type="date"
                  value={babyDate}
                  onChange={(e) => e.target.value && setBabyDate(e.target.value)}
                  className="mingli-field w-full px-3 py-2 rounded-lg text-xs font-medium"
                />
              </label>

              <label className="space-y-1">
                <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">出生時間</span>
                <input
                  type="time"
                  value={babyTime}
                  onChange={(e) => e.target.value && setBabyTime(e.target.value)}
                  className="mingli-field w-full px-3 py-2 rounded-lg text-xs font-medium"
                />
              </label>

              <div className="space-y-1">
                <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">寶寶性別</span>
                <div className="segmented-track grid grid-cols-2 rounded-lg p-0.5 text-xs">
                  {(["male", "female"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setBabyGender(g)}
                      className={`py-1.5 rounded-md font-semibold cursor-pointer transition-colors ${
                        babyGender === g
                          ? "surface-card text-[var(--text-main)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {g === "male" ? "男寶" : "女寶"}
                    </button>
                  ))}
                </div>
              </div>

              <label className="space-y-1">
                <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">姓氏（支援複姓）</span>
                <input
                  type="text"
                  maxLength={2}
                  value={babySurname}
                  onChange={(e) => setBabySurname(e.target.value)}
                  placeholder="例：林、歐陽、黄"
                  className="mingli-field w-full min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold"
                />
              </label>

              <label className="space-y-1">
                <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">測試名字（1～2 字・繁簡皆可）</span>
                <input
                  type="text"
                  maxLength={2}
                  value={babyGiven}
                  onChange={(e) => setBabyGiven(e.target.value)}
                  placeholder="例：宇宸、杰伦"
                  className="mingli-field w-full min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold"
                />
              </label>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                <UserCheck className="w-4 h-4 tone-brand" />
                本人改名／藝名／工作別名即時評測
              </h4>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleQuickDiceRoll}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg pill-gold text-[length:var(--type-meta)] font-semibold cursor-pointer hover:opacity-85 transition-opacity touch-manipulation"
                >
                  <Dices className="w-3.5 h-3.5" />
                  手氣擲骰試新名
                </button>
                {primaryInput.name && (
                  <button
                    type="button"
                    onClick={() => setSelfTestName(primaryInput.name || "")}
                    className="inline-flex items-center gap-1 text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    還原為本名（{primaryInput.name}）
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <label className="sm:col-span-6 space-y-1">
                <span className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
                  輸入欲測算之全名（2～4 字，全面支援繁體與簡體姓名分析）
                </span>
                <input
                  type="text"
                  maxLength={4}
                  value={selfTestName}
                  onChange={(e) => setSelfTestName(e.target.value)}
                  placeholder="例：周杰倫、周杰伦、黄志明、歐陽宇宸"
                  className="mingli-field w-full min-h-[42px] px-3.5 py-2 rounded-lg text-sm font-semibold"
                />
              </label>
              <div className="sm:col-span-6 text-[13px] text-[var(--text-muted)] leading-[1.8]">
                已自動套用當前命盤的八字喜用（<strong className="tone-jade">{activeXiYong.join("、")}</strong>）與生肖（<strong className="text-[var(--text-main)]">{activeZodiac}</strong>）進行對照評分。
              </div>
            </div>
          </div>
        )}

        {/* Traditional / Simplified Script Mode Switcher */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
          <div className="space-y-0.5 min-w-0">
            <div className="font-semibold text-[var(--text-main)]">
              繁體／簡體姓名分析模式
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              {SCRIPT_MODE_OPTIONS.find((o) => o.key === scriptMode)?.desc}
            </div>
          </div>
          <div className="grid grid-cols-3 sm:inline-flex rounded-xl p-1 segmented-track gap-1 w-full sm:w-auto shrink-0">
            {SCRIPT_MODE_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => {
                  setScriptMode(opt.key);
                  setCharOverrides({});
                }}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer touch-manipulation active:scale-[0.98] transition-colors ${
                  scriptMode === opt.key
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active BaZi Calibration Bar */}
        <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-md surface-elevated font-semibold text-[var(--text-main)]">
            四柱：{activeBazi.pillars.map((p) => p.ganZhi).join(" · ")}
          </span>
          <span className="px-2.5 py-1 rounded-md pill-gold font-semibold">
            生肖屬{activeZodiac} ｜ 日主 {activeBazi.dayMaster.gan}（{activeBazi.dayMaster.element}·{activeBazi.dayMaster.strengthLabel}）
          </span>
          <span className="px-2.5 py-1 rounded-md pill-jade font-semibold">
            喜用補益：{activeXiYong.join("、")}
          </span>
          <span className="px-2.5 py-1 rounded-md pill-cinnabar font-semibold">
            宜避忌神：{activeJiShen.join("、")}
          </span>
        </div>

        {/* Interactive Kangxi Auspicious Character Picker */}
        <div className="reading-well rounded-xl p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold flex items-center gap-1.5 text-[var(--text-main)]">
              <Sparkles className="w-3.5 h-3.5 tone-gold" />
              康熙喜用吉字快選（已自動排除犯生肖「{activeZodiac}」忌根之字）
            </div>
          </div>
          <div className="space-y-2">
            {recommendedCharGroups.map((grp) => (
              <div key={grp.element} className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="px-2 py-0.5 rounded-md pill-gold font-semibold text-[length:var(--type-meta)] shrink-0">
                  補{grp.element}（{grp.radicals}）
                </span>
                {grp.chars.map((item) => (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => handlePickChar(item.char)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      item.zodiacGood
                        ? "pill-jade hover:opacity-85"
                        : "surface-card hover:border-[var(--accent-gold)] text-[var(--text-main)]"
                    }`}
                    title={item.zodiacGood ? `補${grp.element}且生肖屬${activeZodiac}亦大吉` : `補${grp.element}康熙實查吉字`}
                  >
                    {item.char}
                    {item.zodiacGood && <span className="ml-0.5 text-[length:var(--type-meta)]">★</span>}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dice Random Naming Engine & Classical Poetry Lexicon */}
      <NameDiceRollerCard
        surname={activeSurname}
        xiYong={activeXiYong}
        jiShen={activeJiShen}
        zodiac={activeZodiac}
        defaultGender={mode === "baby" ? babyGender : "unisex"}
        onApplyName={handleApplyDiceName}
        onSaveSuggestion={handleSaveDiceSuggestion}
      />

      {/* Real-Time Comprehensive Nameology Diagnosis */}
      <section className="antique-frame archival-corner-frame rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="editorial-eyebrow">LIVE KANGXI 5-GRID & BAZI EVALUATION</div>
            <h4 className="font-serif-editorial text-lg sm:text-xl font-bold tracking-[0.06em] flex items-center gap-2 flex-wrap">
              <span>{analysis.analyzedName}</span>
              {analysis.normalizedTraditionalName && (
                <span className="px-2 py-0.5 rounded-md pill-indigo text-[length:var(--type-meta)] font-semibold">
                  康熙正字：{analysis.normalizedTraditionalName}
                </span>
              )}
              <span className="px-2 py-0.5 rounded-md tag-neutral text-xs font-semibold">
                {analysis.detectedScript === "simplified"
                  ? "簡體輸入"
                  : analysis.detectedScript === "mixed"
                  ? "繁簡混用"
                  : "繁體正字"}
              </span>
              <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${getScoreBadgeClass(analysis.baziMatchScore)}`}>
                綜合契合 {analysis.baziMatchScore} 分
              </span>
              {deltaFromOriginal !== null && (
                <span
                  className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold ${
                    deltaFromOriginal > 0
                      ? "pill-jade"
                      : deltaFromOriginal < 0
                      ? "pill-cinnabar"
                      : "tag-neutral"
                  }`}
                >
                  較原名 {deltaFromOriginal >= 0 ? `+${deltaFromOriginal}` : deltaFromOriginal} 分
                </span>
              )}
            </h4>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
              <span>{analysis.isCompoundSurname ? "複姓剖象" : "單姓剖象"}</span>
              <span>·</span>
              <span>
                三才【{analysis.sanCai}】
                {analysis.sanCaiFlow?.classicalLuck ? `（${analysis.sanCaiFlow.classicalLuck} · ${analysis.sanCaiFlow.grade}）` : ""}
              </span>
              {analysis.zodiacAudit && (
                <>
                  <span>·</span>
                  <span className="tone-gold font-semibold">{analysis.zodiacAudit.grade}</span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSaveCandidate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg btn-imperial text-xs font-semibold cursor-pointer shrink-0"
          >
            {justSavedId ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
            {justSavedId ? "已加入評比榜" : "加入候選評比"}
          </button>
        </div>

        {/* One-to-Many Simplified->Traditional Disambiguation Bar (一簡多繁正字即時切換) */}
        {analysis.ambiguousChars && analysis.ambiguousChars.length > 0 && (
          <div className="reading-well-accent rounded-xl p-3.5 space-y-2 text-xs">
            <div className="font-bold tone-brand">
              一簡多繁／同形異字正字確認（點擊即可切換康熙正字並即時重算五格）
            </div>
            <div className="space-y-2">
              {analysis.ambiguousChars.map((amb) => (
                <div
                  key={amb.inputChar}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1.5 first:pt-0 border-t first:border-t-0 border-[var(--border-subtle)]/70"
                >
                  <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                    「<strong className="text-[var(--text-main)]">{amb.inputChar}</strong>」：{amb.alternatives[0]?.note}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {amb.alternatives.map((alt) => {
                      const active = amb.chosenTrad === alt.char;
                      return (
                        <button
                          key={alt.char}
                          type="button"
                          onClick={() =>
                            setCharOverrides((prev) => ({ ...prev, [amb.inputChar]: alt.char }))
                          }
                          className={`min-h-[40px] px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation active:scale-[0.98] border transition-colors ${
                            active
                              ? "btn-imperial"
                              : "surface-card border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]"
                          }`}
                        >
                          {alt.char}（{alt.strokes}畫・{alt.element}）
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Character-by-character Kangxi Breakdown (Dual-Axis WuXing Transparency) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {analysis.charBreakdown.map((c, idx) => (
            <div key={`${c.char}-${idx}`} className="surface-card rounded-xl p-3 space-y-1.5">
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-baseline gap-1 min-w-0">
                  <span className="font-serif-editorial text-xl font-bold text-[var(--text-main)]">
                    {c.char}
                  </span>
                  {c.convertedFromSimplified && c.tradChar && (
                    <span className="text-[length:var(--type-meta)] font-serif-editorial font-semibold tone-indigo shrink-0">
                      →{c.tradChar}
                    </span>
                  )}
                </div>
                <span className={`px-2 py-0.5 rounded-md text-xs font-semibold shrink-0 ${EL_GLAZE_CLASS[c.element]}`}>
                  {c.strokes}畫·{c.element}
                </span>
              </div>
              <div className="text-xs text-[var(--text-muted)]">
                {c.elementBasis || "康熙部首字義實查"}
                {c.strokeElement && c.strokeElement !== c.element
                  ? `（畫數尾數屬${c.strokeElement}）`
                  : ""}
              </div>
              {c.radicalEtymology && (
                <ClassicalProseBlock
                  canon={c.radicalEtymology.shuowenGloss}
                  citation={c.radicalEtymology.citationShuowen}
                  bridge={`${c.radicalEtymology.kangxiGloss} ${c.radicalEtymology.namingHint}`}
                  action={c.radicalEtymology.namingHint}
                  collapsibleCanon
                  canonDrawerTitle={`${c.radicalEtymology.radical}部字源`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Dual-Axis WuXing Energy Distribution vs BaZi XiYong */}
        {analysis.elementDistribution && (
          <div className="surface-elevated rounded-xl p-3.5 space-y-2.5 border border-[var(--border-subtle)] text-xs">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-bold text-[var(--text-main)]">
                姓名五行氣場分佈（單字字義 × 五格數理雙軸核計）
              </span>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                喜用：{activeXiYong.join("、")} ｜ 忌神：{activeJiShen.join("、")}
              </span>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {(["木", "火", "土", "金", "水"] as ElementName[]).map((el) => {
                const pct = analysis.elementDistribution?.[el] ?? 0;
                const isXi = activeXiYong.includes(el);
                const isJi = activeJiShen.includes(el);
                return (
                  <div
                    key={el}
                    className={`rounded-lg p-2 surface-card border text-center space-y-1 ${
                      isXi
                        ? "border-[var(--accent-jade)]/55"
                        : isJi
                        ? "border-[var(--accent-cinnabar)]/45"
                        : "border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span className={`px-1.5 py-0.5 rounded text-xs font-semibold ${EL_GLAZE_CLASS[el]}`}>
                        {el}
                      </span>
                      {isXi && <span className="text-[length:var(--type-meta)] font-semibold tone-jade">喜</span>}
                      {isJi && <span className="text-[length:var(--type-meta)] font-semibold tone-cinnabar">忌</span>}
                    </div>
                    <div className="font-mono font-semibold text-xs text-[var(--text-main)]">{pct}%</div>
                    <div className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${Math.max(4, pct)}%`, backgroundColor: EL_BAR_COLOR[el] }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            {analysis.wuxingMethodNote && (
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                {analysis.wuxingMethodNote}
              </p>
            )}
          </div>
        )}

        {/* 4-Pillar Score Breakdown */}
        {analysis.scoreBreakdown && analysis.scoreBreakdown.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {analysis.scoreBreakdown.map((pillar) => {
              const pct = Math.round((pillar.score / Math.max(1, pillar.maxScore)) * 100);
              return (
                <div key={pillar.key} className="surface-elevated rounded-xl p-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between font-semibold">
                    <span className="text-[var(--text-main)]">{pillar.label}</span>
                    <span className="font-mono tone-gold">
                      {pillar.score}/{pillar.maxScore}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[var(--bg-card)] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        pct >= 78
                          ? "bg-[var(--accent-jade)]"
                          : pct >= 55
                          ? "bg-[var(--accent-gold)]"
                          : "bg-[var(--accent-cinnabar)]"
                      }`}
                      style={{ width: `${Math.max(8, Math.min(100, pct))}%` }}
                    />
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{pillar.detail}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Five Grids 81 Numerology */}
        {analysis.fiveGridsDetailed && analysis.fiveGridsDetailed.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {analysis.fiveGridsDetailed.map((g) => (
              <div key={g.label} className="surface-card rounded-xl p-3 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-[var(--text-main)]">
                    {g.label} {g.num}
                  </span>
                  <span className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${getLuckPillClass(g.luck)}`}>
                    {g.luck.split("·")[0]}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  五行屬{g.element} · {g.domain}
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                  {g.commentary}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Synthesis & Zodiac Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="reading-well rounded-xl p-3.5 space-y-1.5">
            <div className="font-bold tone-jade">八字喜用 × 三才綜合總評</div>
            <p className="leading-relaxed text-[var(--text-secondary)]">{analysis.baziMatchSummary}</p>
            <p className="leading-relaxed text-[var(--text-muted)]">{analysis.namingAdvice}</p>
          </div>
          <div className="reading-well rounded-xl p-3.5 space-y-1.5">
            <div className="font-bold tone-gold">
              生肖「{activeZodiac}」姓名學字根稽核
            </div>
            <p className="leading-relaxed text-[var(--text-secondary)]">
              {analysis.zodiacAudit?.summary || analysis.zodiacHint || "生肖字根平穩中和，無顯著沖害。"}
            </p>
            {analysis.zodiacAudit?.tip && (
              <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                {analysis.zodiacAudit.tip}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Candidate Shortlist PK Table */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
              <Award className="w-4 h-4 tone-gold" />
              候選姓名綜合評比榜（本機自動保存）
            </h4>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              將多個備選名字加入清單即可自動依綜合契合分高低排序，方便與家人對照決策。
            </p>
          </div>
          {candidates.length > 0 && (
            <button
              type="button"
              onClick={() => persistCandidates([])}
              className="text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] cursor-pointer"
            >
              清空候選榜
            </button>
          )}
        </div>

        {rankedCandidates.length === 0 ? (
          <div className="reading-well rounded-xl p-5 text-center text-xs text-[var(--text-muted)]">
            候選名單還空著。先把心裡念過幾遍的名字放進來，筆畫音韻排在一起慢慢比。
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  <th className="py-2 pr-3 font-semibold">排名</th>
                  <th className="py-2 px-3 font-semibold">候選姓名</th>
                  <th className="py-2 px-3 font-semibold">類型／生肖</th>
                  <th className="py-2 px-3 font-semibold">綜合分</th>
                  <th className="py-2 px-3 font-semibold">三才配置</th>
                  <th className="py-2 px-3 font-semibold">五格吉數</th>
                  <th className="py-2 px-3 font-semibold">生肖評定</th>
                  <th className="py-2 pl-3 text-right font-semibold">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]/70">
                {rankedCandidates.map((c, idx) => (
                  <tr key={c.id} className="hover:bg-[var(--bg-elevated)]/60 transition-colors">
                    <td className="py-2.5 pr-3 font-mono font-bold tone-gold">#{idx + 1}</td>
                    <td className="py-2.5 px-3 font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      {c.fullName}
                    </td>
                    <td className="py-2.5 px-3 text-[var(--text-muted)]">
                      {c.mode === "baby" ? "新生兒取名" : "改名／藝名"} · 屬{c.zodiac}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded-md font-semibold text-[length:var(--type-meta)] ${getScoreBadgeClass(c.score)}`}>
                        {c.score} 分
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[var(--text-secondary)]">
                      {c.sanCai}（{c.sanCaiLuck}）
                    </td>
                    <td className="py-2.5 px-3 font-mono text-[var(--text-secondary)]">
                      {c.goodGridCount} / 5 格吉
                    </td>
                    <td className="py-2.5 px-3 text-[var(--text-secondary)]">{c.zodiacGrade}</td>
                    <td className="py-2.5 pl-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleLoadCandidate(c)}
                          className="px-2 py-1 rounded-md surface-elevated text-[length:var(--type-meta)] font-semibold hover:text-[var(--text-main)] cursor-pointer"
                        >
                          檢視
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveCandidate(c.id)}
                          aria-label={`移除 ${c.fullName}`}
                          className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Phonetic Tone Cadence & BaZi XiYong Curated Character Recommendations (Zodiac-Safe) */}
      <NamePhoneticsAndRecCard
        name={mode === "baby" ? `${babySurname}${babyGiven}` : selfTestName}
        xiYong={activeXiYong}
        zodiac={activeZodiac}
        onPickChar={handlePickChar}
      />
        </>
      )}
    </div>
  );
}
