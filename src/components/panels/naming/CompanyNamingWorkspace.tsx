"use client";

import React, { useEffect, useMemo, useState } from "react";
import type { ElementName } from "@/lib/types";
import {
  COMPANY_BRAND_STYLE_META,
  COMPANY_INDUSTRY_WUXING_DB,
  type CompanyBrandStyle,
} from "@/lib/data/naming/companyNamingLexicon";
import {
  COMPANY_SUFFIX_OPTIONS,
  analyzeCompanyName,
  generateCompanyNames,
  type CompanyNameSuggestion,
} from "@/lib/engines/companyNamingEngine";
import {
  Award,
  BookmarkPlus,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Dices,
  Lightbulb,
  Sparkles,
  Trash2,
} from "lucide-react";

const EL_GLAZE_CLASS: Record<ElementName, string> = {
  木: "wuxing-wood",
  火: "wuxing-fire",
  土: "wuxing-earth",
  金: "wuxing-metal",
  水: "wuxing-water",
};

const COMPANY_CANDIDATES_STORAGE_KEY = "mingli_company_naming_candidates_v1";

interface SavedCompanyCandidate {
  id: string;
  coreName: string;
  fullName: string;
  suffix: string;
  industryId: string;
  industryLabel: string;
  score: number;
  coreStrokes: number;
  num81Title: string;
  num81Luck: string;
  isWealthStar: boolean;
  industryRelation: string;
  createdAt: string;
}

function getScorePillClass(score: number): string {
  if (score >= 86) return "pill-jade";
  if (score >= 76) return "pill-gold";
  if (score >= 64) return "pill-indigo";
  return "pill-cinnabar";
}

function getLuckPillClass(luck: string): string {
  if (luck === "大吉") return "pill-jade";
  if (luck === "半吉") return "pill-gold";
  return "pill-cinnabar";
}

export function CompanyNamingWorkspace({
  founderName,
  founderXiYong,
  founderJiShen,
}: {
  founderName?: string;
  founderXiYong: ElementName[];
  founderJiShen: ElementName[];
}) {
  const [industryId, setIndustryId] = useState<string>(COMPANY_INDUSTRY_WUXING_DB[0].id);
  const [companyInput, setCompanyInput] = useState<string>("玄樞");
  const [suffix, setSuffix] = useState<string>("科技有限公司");
  const [alignFounder, setAlignFounder] = useState<boolean>(true);

  // Batch generator controls
  const [brandStyle, setBrandStyle] = useState<CompanyBrandStyle | "all">("all");
  const [brandLength, setBrandLength] = useState<2 | 3 | 4>(2);
  const [fixedChar, setFixedChar] = useState<string>("");
  const [batchSeed, setBatchSeed] = useState<number>(1);

  // Saved PK shortlist
  const [savedList, setSavedList] = useState<SavedCompanyCandidate[]>([]);
  const [justSavedId, setJustSavedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(COMPANY_CANDIDATES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedList(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistSavedList = (next: SavedCompanyCandidate[]) => {
    setSavedList(next);
    try {
      window.localStorage.setItem(COMPANY_CANDIDATES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const selectedIndustry = useMemo(
    () =>
      COMPANY_INDUSTRY_WUXING_DB.find((i) => i.id === industryId) ??
      COMPANY_INDUSTRY_WUXING_DB[0],
    [industryId]
  );

  const analysis = useMemo(
    () =>
      analyzeCompanyName({
        companyName: companyInput,
        industryId,
        explicitSuffix: suffix,
        founderXiYong,
        founderJiShen,
        alignFounder,
      }),
    [companyInput, industryId, suffix, founderXiYong, founderJiShen, alignFounder]
  );

  const suggestions = useMemo(
    () =>
      generateCompanyNames({
        industryId,
        brandStyle,
        length: brandLength,
        suffix,
        fixedChar,
        founderXiYong,
        founderJiShen,
        alignFounder,
        count: 6,
        seed: batchSeed,
      }),
    [
      industryId,
      brandStyle,
      brandLength,
      suffix,
      fixedChar,
      founderXiYong,
      founderJiShen,
      alignFounder,
      batchSeed,
    ]
  );

  const handleIndustryChange = (nextId: string) => {
    setIndustryId(nextId);
    const ind = COMPANY_INDUSTRY_WUXING_DB.find((i) => i.id === nextId);
    if (ind) setSuffix(ind.defaultSuffix);
  };

  const handleSaveAnalysis = () => {
    const id = `${analysis.fullName}:${analysis.industry.id}`;
    const entry: SavedCompanyCandidate = {
      id,
      coreName: analysis.coreName,
      fullName: analysis.fullName,
      suffix: analysis.suffix,
      industryId: analysis.industry.id,
      industryLabel: analysis.industry.label,
      score: analysis.totalScore,
      coreStrokes: analysis.coreStrokes,
      num81Title: analysis.coreNum81.title,
      num81Luck: analysis.coreNum81.luck,
      isWealthStar: analysis.isWealthStar,
      industryRelation: analysis.industryRelation,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const next = [entry, ...savedList.filter((item) => item.id !== id)].slice(0, 12);
    persistSavedList(next);
    setJustSavedId(id);
    window.setTimeout(() => setJustSavedId(null), 1600);
  };

  const handleSaveSuggestion = (item: CompanyNameSuggestion) => {
    const id = `${item.fullName}:${selectedIndustry.id}`;
    const entry: SavedCompanyCandidate = {
      id,
      coreName: item.coreName,
      fullName: item.fullName,
      suffix: item.suffix,
      industryId: selectedIndustry.id,
      industryLabel: selectedIndustry.label,
      score: item.score,
      coreStrokes: item.coreStrokes,
      num81Title: item.num81Title,
      num81Luck: item.num81Luck,
      isWealthStar: item.isWealthStar,
      industryRelation: item.industryRelation,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const next = [entry, ...savedList.filter((x) => x.id !== id)].slice(0, 12);
    persistSavedList(next);
    setJustSavedId(id);
    window.setTimeout(() => setJustSavedId(null), 1600);
  };

  const rankedSaved = useMemo(
    () => [...savedList].sort((a, b) => b.score - a.score),
    [savedList]
  );

  return (
    <div className="space-y-5">
      {/* 1. Company Input & Industry Calibration */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
            <Building2 className="w-4 h-4 tone-gold" />
            公司／品牌商號設定與即時診斷
          </h4>
          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            自動分離商號核心與公司後綴・同步核對 81 商業數理與產業五行
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Industry Select */}
          <div className="md:col-span-5 space-y-1.5">
            <label
              htmlFor="company-industry-select"
              className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]"
            >
              所屬產業（16 大產業五行自動對照）
            </label>
            <select
              id="company-industry-select"
              value={industryId}
              onChange={(e) => handleIndustryChange(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] focus:border-[var(--accent-brand)] focus:outline-none text-xs sm:text-sm text-[var(--text-main)]"
            >
              {COMPANY_INDUSTRY_WUXING_DB.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.label}（{ind.primaryElement}／{ind.secondaryElement}）
                </option>
              ))}
            </select>
          </div>

          {/* Core Name Input */}
          <div className="md:col-span-4 space-y-1.5">
            <label
              htmlFor="company-core-input"
              className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]"
            >
              商號名稱（可輸入簡繁體或完整公司全銜）
            </label>
            <input
              id="company-core-input"
              type="text"
              value={companyInput}
              onChange={(e) => setCompanyInput(e.target.value)}
              placeholder="例如：玄樞、青嵐設計"
              className="w-full min-h-[42px] px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] focus:border-[var(--accent-brand)] focus:outline-none text-xs sm:text-sm font-semibold text-[var(--text-main)]"
            />
          </div>

          {/* Suffix Select */}
          <div className="md:col-span-3 space-y-1.5">
            <label
              htmlFor="company-suffix-select"
              className="block text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]"
            >
              組織型態後綴
            </label>
            <select
              id="company-suffix-select"
              value={suffix}
              onChange={(e) => setSuffix(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-lg surface-elevated border border-[var(--border-subtle)] focus:border-[var(--accent-brand)] focus:outline-none text-xs sm:text-sm text-[var(--text-main)]"
            >
              {COMPANY_SUFFIX_OPTIONS.map((opt) => (
                <option key={opt || "none"} value={opt}>
                  {opt || "純品牌名（無後綴）"}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Industry WuXing Context + Founder BaZi Alignment Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]/70">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[var(--text-muted)]">產業五行：</span>
            <span
              className={`px-2 py-0.5 rounded-md font-semibold text-[length:var(--type-meta)] ${EL_GLAZE_CLASS[selectedIndustry.primaryElement]}`}
            >
              主行・{selectedIndustry.primaryElement}
            </span>
            <span
              className={`px-2 py-0.5 rounded-md font-semibold text-[length:var(--type-meta)] ${EL_GLAZE_CLASS[selectedIndustry.secondaryElement]}`}
            >
              輔行・{selectedIndustry.secondaryElement}
            </span>
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] hidden sm:inline">
              {selectedIndustry.desc}
            </span>
          </div>

          <label className="inline-flex items-center gap-2 text-xs cursor-pointer select-none">
            <input
              type="checkbox"
              checked={alignFounder}
              onChange={(e) => setAlignFounder(e.target.checked)}
              className="rounded accent-[var(--accent-brand)] w-4 h-4"
            />
            <span className="text-[var(--text-secondary)]">
              結合創辦人{founderName ? `（${founderName}）` : ""}八字喜用：
              <strong className="tone-brand ml-1">
                {founderXiYong.length > 0 ? founderXiYong.join("・") : "未設定"}
              </strong>
            </span>
          </label>
        </div>
      </section>

      {/* 2. Live 4-Dimension Commercial Diagnostic Report */}
      <section className="antique-frame rounded-2xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="seal-stamp seal-stamp-hanko text-[length:var(--type-meta)]">商號診斷</span>
              <span className={`text-[length:var(--type-meta)] font-semibold px-2.5 py-0.5 rounded-full ${getScorePillClass(analysis.totalScore)}`}>
                {analysis.grade}
              </span>
              <span className={`text-[length:var(--type-meta)] font-semibold px-2.5 py-0.5 rounded-full ${getLuckPillClass(analysis.coreNum81.luck)}`}>
                商號 {analysis.coreStrokes} 畫 · {analysis.coreNum81.title}
                {analysis.isWealthStar ? "（財旺特吉）" : ""}
              </span>
            </div>
            <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--text-main)] tracking-wide">
              {analysis.fullName}
            </h3>
            <p className="text-[13px] sm:text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              {analysis.commercialSummary}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <div className="text-xs font-mono text-[var(--text-muted)]">商業契合總分</div>
              <div className="font-display-latin text-3xl sm:text-4xl font-bold tone-brand tabular-nums leading-none mt-0.5">
                {analysis.totalScore}
              </div>
            </div>
            <button
              type="button"
              onClick={handleSaveAnalysis}
              className="min-h-[40px] px-3.5 py-2 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {justSavedId === `${analysis.fullName}:${analysis.industry.id}` ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  已收藏
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  加入 PK 榜
                </>
              )}
            </button>
          </div>
        </div>

        {/* 4-Dimension Score Breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { label: "81 商業數理（35%）", val: analysis.dimensions.numerology },
            { label: "產業×創辦人五行（30%）", val: analysis.dimensions.wuxing },
            { label: "聲韻與易記度（20%）", val: analysis.dimensions.phonetics },
            { label: "招牌視覺平衡（15%）", val: analysis.dimensions.visual },
          ].map((dim) => (
            <div
              key={dim.label}
              className="rounded-xl surface-card border border-[var(--border-subtle)] p-3 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-1 text-[length:var(--type-meta)]">
                <span className="text-[var(--text-muted)] truncate">{dim.label}</span>
                <span className="font-mono font-bold text-[var(--text-main)] tabular-nums">
                  {dim.val}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent-brand)] transition-all duration-300"
                  style={{ width: `${Math.max(8, dim.val)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Per-Character Kangxi Breakdown + Full Title Numerology */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          <div className="lg:col-span-7 rounded-xl surface-card border border-[var(--border-subtle)] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                商號核心逐字康熙拆解
              </span>
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                實查 {analysis.verifiedCount}/{analysis.chars.length} 字 · 平均 {analysis.avgStrokes} 畫
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {analysis.chars.map((c, idx) => (
                <div
                  key={`${c.char}-${idx}`}
                  className="rounded-lg surface-elevated border border-[var(--border-subtle)] p-2.5 text-center space-y-1"
                >
                  <div className="font-serif-editorial text-xl font-bold text-[var(--text-main)]">
                    {c.char}
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      {c.strokes} 畫
                    </span>
                    <span
                      className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${EL_GLAZE_CLASS[c.element]}`}
                    >
                      {c.element}
                    </span>
                  </div>
                  {c.meaning && (
                    <div className="text-[11.5px] text-[var(--text-muted)] line-clamp-1">
                      {c.meaning}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl surface-card border border-[var(--border-subtle)] p-3.5 space-y-2.5">
            <div className="font-serif-editorial font-semibold text-xs text-[var(--text-main)] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 tone-gold" />
              雙重 81 數理總格檢核
            </div>
            <div className="space-y-2 text-xs">
              <div className="rounded-lg surface-elevated px-3 py-2 flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-[var(--text-main)]">
                    商號核心（{analysis.coreName}）
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    {analysis.coreStrokes} 畫 · {analysis.coreNum81.title}
                  </div>
                </div>
                <span className={`text-[length:var(--type-meta)] font-semibold px-2 py-0.5 rounded-full shrink-0 ${getLuckPillClass(analysis.coreNum81.luck)}`}>
                  {analysis.coreNum81.luck}
                </span>
              </div>

              {analysis.suffix && (
                <div className="rounded-lg surface-elevated px-3 py-2 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[var(--text-main)]">
                      註冊全銜（含{analysis.suffix}）
                    </div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {analysis.fullStrokes} 畫 · {analysis.fullNum81.title}
                    </div>
                  </div>
                  <span className={`text-[length:var(--type-meta)] font-semibold px-2 py-0.5 rounded-full shrink-0 ${getLuckPillClass(analysis.fullNum81.luck)}`}>
                    {analysis.fullNum81.luck}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Strengths & Actionable Suggestions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {analysis.strengths.length > 0 && (
            <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-3.5 space-y-1.5">
              <div className="text-xs font-semibold tone-jade flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                商號優勢亮點
              </div>
              <ul className="space-y-1 text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                {analysis.strengths.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis.suggestions.length > 0 && (
            <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-3.5 space-y-1.5">
              <div className="text-xs font-semibold tone-gold flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5" />
                進階優化建議
              </div>
              <ul className="space-y-1 text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                {analysis.suggestions.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 3. Smart Company Name Batch Generator */}
      <section className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 tone-brand" />
              智慧商號靈感產生器（81 商業吉數 × 五行相生篩選）
            </h4>
            <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
              自動依「{selectedIndustry.label}」五行與品牌氣質組合高分商號，點選即可帶入深度診斷
            </p>
          </div>

          <button
            type="button"
            onClick={() => setBatchSeed((s) => s + 1)}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Dices className="w-3.5 h-3.5" />
            換一批商號靈感
          </button>
        </div>

        {/* Style, Length, Fixed Char Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setBrandStyle("all")}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border transition-colors ${
                brandStyle === "all"
                  ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] tone-brand"
                  : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              全部氣質
            </button>
            {COMPANY_BRAND_STYLE_META.map((st) => (
              <button
                key={st.key}
                type="button"
                onClick={() => setBrandStyle(st.key)}
                title={st.desc}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border transition-colors ${
                  brandStyle === st.key
                    ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] tone-brand"
                    : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-lg surface-elevated p-0.5 border border-[var(--border-subtle)]">
            {([2, 3, 4] as const).map((len) => (
              <button
                key={len}
                type="button"
                onClick={() => setBrandLength(len)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  brandLength === len
                    ? "bg-[var(--bg-card)] text-[var(--text-main)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {len} 字商號
              </button>
            ))}
          </div>

          <input
            type="text"
            maxLength={2}
            value={fixedChar}
            onChange={(e) => setFixedChar(e.target.value)}
            placeholder="必含指定字（選填）"
            aria-label="必含指定字"
            className="w-36 px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] focus:border-[var(--accent-brand)] focus:outline-none text-xs text-[var(--text-main)]"
          />
        </div>

        {/* Suggestions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {suggestions.map((item) => {
            const savedKey = `${item.fullName}:${selectedIndustry.id}`;
            const isSaved = savedList.some((x) => x.id === savedKey);
            return (
              <div
                key={item.coreName}
                className="rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/60 p-3.5 flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-serif-editorial text-base font-bold text-[var(--text-main)] truncate">
                        {item.coreName}
                        {item.suffix && (
                          <span className="text-xs font-normal text-[var(--text-muted)] ml-1">
                            {item.suffix}
                          </span>
                        )}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] mt-0.5 truncate">
                        {item.meaning}
                      </div>
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-full shrink-0 ${getScorePillClass(item.score)}`}
                    >
                      {item.score}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className={`px-2 py-0.5 rounded-full font-bold ${getLuckPillClass(item.num81Luck)}`}>
                      {item.coreStrokes} 畫・{item.num81Title}
                    </span>
                    <span className="px-2 py-0.5 rounded-full pill-brand font-semibold">
                      {item.industryRelation}
                    </span>
                    <span className="font-mono text-[var(--text-muted)]">
                      {item.elements.join("・")}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]/70">
                  <button
                    type="button"
                    onClick={() => setCompanyInput(item.coreName)}
                    className="flex-1 py-1.5 px-2.5 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                  >
                    帶入診斷
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveSuggestion(item)}
                    className={`py-1.5 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer border transition-colors ${
                      isSaved
                        ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/40 tone-brand"
                        : "surface-card border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {isSaved ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    <span>{isSaved ? "已收" : "收藏"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Saved Company Candidates PK Shortlist */}
      {rankedSaved.length > 0 && (
        <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
              <Award className="w-4 h-4 tone-gold" />
              候選公司商號 PK 評比榜（{rankedSaved.length}）
            </h4>
            <button
              type="button"
              onClick={() => persistSavedList([])}
              className="text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] cursor-pointer"
            >
              清空清單
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {rankedSaved.map((c, idx) => (
              <div
                key={c.id}
                className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3 flex items-center justify-between gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => {
                    setIndustryId(c.industryId);
                    setCompanyInput(c.coreName);
                    setSuffix(c.suffix);
                  }}
                  className="min-w-0 flex-1 text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono font-semibold tone-gold">#{idx + 1}</span>
                    <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-brand)] truncate">
                      {c.fullName}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                    {c.industryLabel} · {c.coreStrokes} 畫 {c.num81Title} · {c.industryRelation}
                  </div>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-full ${getScorePillClass(c.score)}`}>
                    {c.score}
                  </span>
                  <button
                    type="button"
                    onClick={() => persistSavedList(savedList.filter((x) => x.id !== c.id))}
                    aria-label={`移除 ${c.fullName}`}
                    className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
