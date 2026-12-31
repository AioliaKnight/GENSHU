"use client";

import { computeMovingLineTransformation } from "@/lib/data/iching64Hexagrams";
import { ZhuXiMovingFocusCard } from "@/components/panels/iching/ZhuXiMovingFocusCard";
import { LiuYaoYingQiCard } from "@/components/panels/iching/LiuYaoYingQiCard";
import { BronzeCoinCastRitual } from "@/components/panels/iching/BronzeCoinCastRitual";

import { readUrlSubTab, scrollPageToTop, syncUrlSubTab } from "@/lib/urlSync";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { LiuYaoResult } from "@/lib/types";
import {
  analyzeHexagramStructure,
  ZENGSHAN_BUYI_16_RULES,
} from "@/lib/data/ichingClassicsCanonDB";
import { computeIChingFourTransforms } from "@/lib/data/ichingTransformDB";
import { computeLiuYaoDaLiuRenCross } from "@/lib/engines/liuyaoDaliurenCrossEngine";
import {
  DALIUREN_12_GENERALS_DB,
  type DaLiuRenOracleResult,
} from "@/lib/data/daliurenCanonDB";
import { castDaLiuRenOracle } from "@/lib/engines/daliurenEngine";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { LIUYAO_GODS_GUIDE, LIUYAO_RELATIVES_GUIDE } from "@/lib/plainGuides";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { Coins, Compass, Dices, History, RefreshCw, Shield, Sparkles } from "lucide-react";

const SAMPLE_QUESTIONS = [
  "這筆投資或合作案近期適合進場嗎？",
  "未來三個月換跑道／轉職的發展如何？",
  "這段重要關係接下來的走向與建議？",
];

export interface LiuYaoHandoffPayload {
  coinSums: (6 | 7 | 8 | 9)[];
  question?: string;
}

export function LiuYaoPanel({
  pendingCast,
  onConsumePendingCast,
  onOpenIching,
  embedded = false,
}: {
  pendingCast?: LiuYaoHandoffPayload | null;
  onConsumePendingCast?: () => void;
  onOpenIching?: (binary: string, movingLines: number[], openModal?: boolean) => void;
  embedded?: boolean;
} = {}) {
  const [oracleMode, setOracleModeState] = useState<"liuyao" | "daliuren">(() =>
    readUrlSubTab(["liuyao", "daliuren"] as const, "liuyao")
  );
  const setOracleMode = (next: "liuyao" | "daliuren") => {
    if (next !== oracleMode) scrollPageToTop();
    setOracleModeState(next);
    syncUrlSubTab(next === "liuyao" ? null : next);
  };
  const castAbortRef = useRef<AbortController | null>(null);
  useEffect(() => () => castAbortRef.current?.abort(), []);
  const [question, setQuestion] = useState(SAMPLE_QUESTIONS[0]);
  const [method, setMethod] = useState<"coins" | "numbers" | "time">("coins");
  const [num1, setNum1] = useState(3);
  const [num2, setNum2] = useState(7);
  const [num3, setNum3] = useState(5);
  const [result, setResult] = useState<LiuYaoResult | null>(null);
  const [daliurenResult, setDaliurenResult] = useState<DaLiuRenOracleResult | null>(null);
  const [history, setHistory] = useState<LiuYaoResult[]>([]);
  const [loading, setLoading] = useState(false);
  const dualOracleCross = useMemo(() => (result ? computeLiuYaoDaLiuRenCross(result) : null), [result]);

  const runDaLiuRen = (overrideQ?: string) => {
    setDaliurenResult(castDaLiuRenOracle(overrideQ ?? question));
  };

  useEffect(() => {
    const saved = readStorage<LiuYaoResult[]>(STORAGE_KEYS.LIUYAO_HISTORY, []);
    if (Array.isArray(saved) && saved.length > 0) {
      setHistory(saved);
      setResult(saved[0]);
      setQuestion(saved[0].question);
    }
  }, []);

  useEffect(() => {
    if (!pendingCast || pendingCast.coinSums.length !== 6) return;
    setOracleModeState("liuyao");
    setMethod("coins");
    if (pendingCast.question) setQuestion(pendingCast.question);
    void castHexagram("coins", pendingCast.coinSums, pendingCast.question);
    onConsumePendingCast?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingCast]);

  const castHexagram = async (overrideMethod?: "coins" | "numbers" | "time", overrideCoinSums?: (6 | 7 | 8 | 9)[], overrideQuestion?: string) => {
    const activeMethod = overrideMethod || method;
    castAbortRef.current?.abort();
    const controller = new AbortController();
    castAbortRef.current = controller;
    setLoading(true);
    try {
      let coinSums: (6 | 7 | 8 | 9)[] | undefined = overrideCoinSums;
      if (!coinSums && activeMethod === "coins") {
        coinSums = Array.from({ length: 6 }, () => {
          const toss = () => (Math.random() < 0.5 ? 2 : 3);
          return (toss() + toss() + toss()) as 6 | 7 | 8 | 9;
        });
      }
      const res = await fetch("/api/liuyao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          question: overrideQuestion ?? question,
          method: activeMethod,
          coinSums,
          numbers: activeMethod === "numbers" ? [num1, num2, num3] : undefined,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setResult(data);
        setHistory((prev) => {
          const next = [data, ...prev].slice(0, 24);
          writeStorage(STORAGE_KEYS.LIUYAO_HISTORY, next);
          return next;
        });
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
    } finally {
      if (castAbortRef.current === controller) setLoading(false);
    }
  };

  const renderFrame = ({
    backdropMotif,
    eyebrow,
    sealLabel,
    title,
    icon,
    subtitle,
    actions,
    children,
  }: {
    backdropMotif: "iching";
    eyebrow: string;
    sealLabel: string;
    title: string;
    icon: React.ReactNode;
    subtitle: string;
    actions: React.ReactNode;
    children: React.ReactNode;
  }) => {
    if (embedded) {
      return (
        <section className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]/75">
            <div className="space-y-1 min-w-0">
              <h3 className="font-serif-editorial text-base sm:text-lg font-medium text-[var(--text-main)] flex items-center gap-2">
                <span className="tone-brand shrink-0 inline-flex items-center">{icon}</span>
                <span>{title}</span>
              </h3>
              <p className="text-[12.5px] text-[var(--text-muted)] leading-[1.65]">{subtitle}</p>
            </div>
            <div className="shrink-0">{actions}</div>
          </div>
          {children}
        </section>
      );
    }
    return (
      <SongFolioHero
        backdropMotif={backdropMotif}
        eyebrow={eyebrow}
        sealLabel={sealLabel}
        title={title}
        icon={icon}
        subtitle={subtitle}
        actions={actions}
      >
        {children}
      </SongFolioHero>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5 pb-16 md:pb-4 pr-1 sm:pr-0">
      {/* Dual Eastern Oracle Switcher: LiuYao | DaLiuRen */}
      <div className="segmented-track rounded-lg p-0.5 sm:p-1 grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setOracleMode("liuyao")}
          className={`min-h-[40px] py-1.5 sm:py-2 px-3 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            oracleMode === "liuyao"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Coins className="w-4 h-4 shrink-0" />
          京房八宮六爻
        </button>
        <button
          type="button"
          onClick={() => {
            setOracleMode("daliuren");
            if (!daliurenResult) runDaLiuRen();
          }}
          className={`min-h-[40px] py-1.5 sm:py-2 px-3 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            oracleMode === "daliuren"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Shield className="w-4 h-4 shrink-0" />
          大六壬三傳十二將
          <span
            className={`text-xs px-1.5 py-0.5 rounded border hidden lg:inline ${
              oracleMode === "daliuren"
                ? "bg-white/20 text-[var(--btn-primary-text)] border-white/30"
                : "tag-neutral"
            }`}
          >
            三式之首
          </span>
        </button>
      </div>

      {oracleMode === "daliuren" ? (
        <div className="space-y-5 animate-tab-enter">
          {renderFrame({
            backdropMotif: "iching",
            eyebrow: "04 · DA LIU REN ORACLE",
            sealLabel: "卷十三・大六壬課",
            title: "《大六壬指南》即時月將三傳起課",
            icon: <Shield className="w-4 h-4" />,
            subtitle: "節氣月將加臨占時，排出九宗門課體與三傳十二天將。",
            actions: (
              <InfoExplainer
                compact
                label="斷課要訣"
                title="認識大六壬三傳十二天將"
                summary="與太乙、奇門並稱中國古代「三式絕學」：以節氣月將加臨占時，演化出「初傳（起因）→ 中傳（過程）→ 末傳（終局）」並配十二天將（貴人、青龍、六合、白虎、玄武等），專長精準剖析人事互動與事件演進。"
                details={[
                  "三傳看脈絡：初傳看眼下發動的引信，中傳看中途轉折與關鍵變數，末傳看最終收束結果。",
                  "十二天將：貴人、青龍、六合、太常、太陰、天后為六吉將；騰蛇、勾陳、白虎、玄武為風險警戒將，能精準點出隱患來源。",
                ]}
              />
            ),
            children: (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => {
                        setQuestion(q);
                        runDaLiuRen(q);
                      }}
                      className="text-[length:var(--type-meta)] px-2.5 py-1.5 rounded-md btn-secondary cursor-pointer whitespace-normal text-left leading-snug max-w-full"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="輸入想占測的人事合作、事業走向或談判決策..."
                    className="flex-1 px-3.5 py-2.5 rounded-lg mingli-field text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => runDaLiuRen()}
                    className="px-5 py-2.5 rounded-lg btn-imperial font-medium text-sm inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    <Sparkles className="w-4 h-4" />
                    立即起大六壬課
                  </button>
                </div>
              </>
            ),
          })}

          {daliurenResult && (
            <div className="space-y-4">
              <section className="antique-frame rounded-xl p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                  <div>
                    <div className="font-serif-editorial font-bold text-base sm:text-lg tone-cinnabar">
                      課體：{daliurenResult.method.name}
                    </div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      節氣月將：{daliurenResult.monthGeneral} ｜ 占時：{daliurenResult.hourBranch} ｜ 起課：{daliurenResult.castTime}
                    </div>
                  </div>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      daliurenResult.overallTier === "大吉順成"
                        ? "pill-jade"
                        : daliurenResult.overallTier === "先曲後直"
                        ? "pill-gold"
                        : daliurenResult.overallTier === "穩守化解"
                        ? "pill-indigo"
                        : "pill-cinnabar"
                    }`}
                  >
                    {daliurenResult.overallTier}
                  </span>
                </div>

                {/* Three Transmissions (初傳 -> 中傳 -> 末傳) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {daliurenResult.transmissions.map((tr) => (
                    <div
                      key={tr.stage}
                      className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[length:var(--type-meta)] font-semibold tone-gold">{tr.stage}</span>
                        <span
                          className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                            tr.general.auspiciousness === "大吉將"
                              ? "pill-jade"
                              : tr.general.auspiciousness === "中吉將"
                              ? "pill-gold"
                              : tr.general.auspiciousness === "平性將"
                              ? "pill-indigo"
                              : "pill-cinnabar"
                          }`}
                        >
                          {tr.general.auspiciousness}
                        </span>
                      </div>
                      <div className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                        {tr.branch} · {tr.general.name}（{tr.general.element}）
                      </div>
                      <div className="text-[length:var(--type-meta)] font-semibold tone-indigo">{tr.general.domain}</div>
                      <p className="text-xs italic text-[var(--text-muted)]">「{tr.general.classicalNote}」</p>
                      <p className="text-[13px] leading-[1.8] surface-elevated rounded-lg p-2.5 text-[var(--text-main)]/92">
                        ▸ {tr.general.modernAdvice}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="surface-card rounded-xl p-3.5 space-y-2 text-xs sm:text-[13px]">
                  <p className="leading-relaxed">
                    <strong className="tone-gold">✦ 三傳總斷：</strong>
                    {daliurenResult.verdictSummary}
                  </p>
                  <p className="leading-relaxed surface-elevated rounded-lg p-3 border-l-3 border-[var(--accent-gold)]">
                    <strong className="tone-jade">▸ 實戰行動指引：</strong>
                    {daliurenResult.actionGuide}
                  </p>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    《大六壬指南》九宗門取傳法則：{daliurenResult.method.classicalRule}
                  </div>
                  {(daliurenResult.fourClassesSummary || daliurenResult.zongmenExplanation || daliurenResult.classicalCitation) && (
                    <details className="rounded-lg surface-elevated p-3 text-[13px] leading-[1.8]">
                      <summary className="cursor-pointer font-medium tone-gold min-h-[40px] flex items-center">為什麼這樣說</summary>
                      <div className="mt-2 space-y-2 text-[var(--text-muted)]">
                        {daliurenResult.fourClassesSummary && <p>{daliurenResult.fourClassesSummary}</p>}
                        {daliurenResult.zongmenExplanation && <p>{daliurenResult.zongmenExplanation}</p>}
                        {daliurenResult.classicalCitation && (
                          <div className="space-y-1">
                            <div className="font-semibold text-[var(--text-main)]">{daliurenResult.classicalCitation.citationLabel}</div>
                            <p>「{daliurenResult.classicalCitation.originalText}」</p>
                            <p>{daliurenResult.classicalCitation.plainReading}</p>
                          </div>
                        )}
                      </div>
                    </details>
                  )}
                </div>
              </section>

              {/* 12 Celestial Generals Compact Reference Matrix */}
              <section className="surface-card rounded-xl p-4 space-y-2.5">
                <div className="font-serif-editorial font-semibold text-xs sm:text-sm tone-gold">
                  《大六壬指南》十二天將速查典籍（6 吉將 × 2 平將 × 4 警戒將）
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {DALIUREN_12_GENERALS_DB.map((g) => (
                    <div key={g.name} className="surface-elevated rounded-xl p-2.5 text-[length:var(--type-meta)] space-y-0.5">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-[var(--text-main)]">{g.name}（{g.element}）</span>
                        <span
                          className={`text-xs px-1.5 rounded font-semibold ${
                            g.auspiciousness === "大吉將"
                              ? "pill-jade"
                              : g.auspiciousness === "中吉將"
                              ? "pill-gold"
                              : g.auspiciousness === "平性將"
                              ? "pill-indigo"
                              : "pill-cinnabar"
                          }`}
                        >
                          {g.auspiciousness.slice(0, 2)}
                        </span>
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] line-clamp-1">{g.domain}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5 animate-tab-enter">
      {/* Casting Controls */}
      {renderFrame({
        backdropMotif: "iching",
        eyebrow: "04 · LIU YAO HEXAGRAM ORACLE",
        sealLabel: "卷十三・京房六爻",
        title: "京房八宮傳統六爻（納甲筮法）",
        icon: <Coins className="w-4 h-4" />,
        subtitle: "自動完成京房八宮定世應、納甲地支、六親、六神、旬空與動變推算。",
        actions: (
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex rounded-lg p-0.5 segmented-track text-xs">
              {(
                [
                  ["coins", "三枚銅錢"],
                  ["numbers", "報數起卦"],
                  ["time", "時間起卦"],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`min-h-[40px] px-2.5 py-1 rounded-md cursor-pointer font-medium transition-colors ${
                    method === m
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <InfoExplainer
              compact
              label="起卦要訣"
              title="認識京房六爻納甲起卦"
              summary="八字與紫微看「長期大運」，六爻專看「眼前具體一件事」的短期成敗、阻力與最佳行動時機。"
              details={[
                "起卦原則「一事一占、不重複硬搖」：心中專注想著一個明確問題（例如某專案、某次談判），再按下起卦。",
                "「世爻」代表你自己、「應爻」代表對方或大環境；應生世為外部助力，應克世則代表對手盤或大環境阻力偏大。",
                "標記 ○（老陽）或 ×（老陰）的亮金列稱為「動爻」，代表整件事正在發生轉折的核心點；標記 [空] 的「旬空」代表該條件目前還未落地。",
              ]}
            />
          </div>
        ),
        children: (
          <>

        {/* Recent Saved Divination History */}
        {history.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-[length:var(--type-meta)] pt-1 border-t border-[var(--border-subtle)]">
            <span className="text-[var(--text-muted)] shrink-0 flex items-center gap-1 font-semibold">
              <History className="w-3 h-3 tone-gold" />
              最近占卦記憶：
            </span>
            {history.map((h, i) => (
              <button
                key={`${h.castTime}-${i}`}
                type="button"
                onClick={() => {
                  setResult(h);
                  setQuestion(h.question);
                }}
                className={`px-2.5 py-1 rounded-full shrink-0 cursor-pointer ${
                  result?.castTime === h.castTime && result?.baseHexagram.name === h.baseHexagram.name
                    ? "pill-cinnabar font-bold"
                    : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {h.baseHexagram.name}→{h.changedHexagram.name}（{h.castTime.slice(5, 16)}）
              </button>
            ))}
          </div>
        )}

        {/* Quick Question Chips */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {SAMPLE_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuestion(q)}
              className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-full surface-elevated text-[var(--text-muted)] hover:text-[var(--accent-gold)] shrink-0 cursor-pointer"
            >
              範例：{q}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-7 space-y-1">
            <label className="text-xs text-[var(--text-muted)]">占問事項</label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full rounded-xl px-3.5 py-2.5 text-base sm:text-sm mingli-field"
            />
          </div>

          {method === "numbers" && (
            <div className="md:col-span-3 grid grid-cols-3 gap-2">
              {[
                ["下卦數", num1, setNum1],
                ["上卦數", num2, setNum2],
                ["動爻數", num3, setNum3],
              ].map(([lbl, val, setter]) => (
                <div key={lbl as string} className="space-y-1">
                  <label className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{lbl as string}</label>
                  <input
                    type="number"
                    min={1}
                    value={val as number}
                    onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value))}
                    className="w-full rounded-lg px-2 py-2 text-sm mingli-field font-mono"
                  />
                </div>
              ))}
            </div>
          )}

          <div className={method === "numbers" ? "md:col-span-2" : "md:col-span-5"}>
            <button
              type="button"
              disabled={loading}
              onClick={() => castHexagram()}
              className="w-full py-2.5 px-4 rounded-lg btn-imperial font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Dices className="w-4 h-4" />}
              {method === "coins" ? "快速隨機起卦" : "立即起卦排盤"}
            </button>
          </div>
        </div>

        {/* Interactive 3-Bronze-Coin Casting Ritual when in Coins mode */}
        {method === "coins" && (
          <BronzeCoinCastRitual
            loading={loading}
            onCompleteCast={(coinSums) => {
              void castHexagram("coins", coinSums);
            }}
          />
        )}
          </>
        ),
      })}

      {/* Hexagram Display */}
      {result ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 surface-card rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
              <div>
                <div className="text-base sm:text-lg font-bold">
                  本卦：<span className="text-[var(--accent-gold)]">{result.baseHexagram.name}</span>
                  <span className="mx-1.5 text-sm text-[var(--text-muted)]">→</span>
                  變卦：<span className="text-[var(--accent-cyan)]">{result.changedHexagram.name}</span>
                </div>
                <div className="text-xs text-[var(--text-muted)] mt-0.5">
                  {result.baseHexagram.palace}（{result.baseHexagram.palaceElement}·{result.baseHexagram.generation}）｜
                  月建：{result.monthBranch}｜日辰：{result.dayGanZhi}｜旬空：
                  <strong className="tone-cinnabar">{result.xunKong.join("")}</strong>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {onOpenIching && (
                  <button
                    type="button"
                    onClick={() => {
                      const sorted = [...result.lines].sort((a, b) => a.position - b.position);
                      const bin = sorted.map((l) => (l.yinYang === "陽" ? "1" : "0")).join("");
                      const movs = sorted.filter((l) => l.isMoving).map((l) => l.position);
                      onOpenIching(bin, movs, true);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg pill-gold text-[length:var(--type-meta)] font-semibold cursor-pointer hover:opacity-90"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    至易經全典詳讀本卦與變爻
                  </button>
                )}
                <span className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-full surface-elevated font-mono">
                  {result.castTime}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {[...result.lines].reverse().map((line) => (
                <div
                  key={line.position}
                  className={`grid grid-cols-12 items-center gap-1.5 px-2.5 sm:px-3 py-2.5 rounded-xl text-[length:var(--type-meta)] sm:text-xs ${
                    line.isMoving
                      ? "bg-[var(--accent-gold)]/12 border border-[var(--accent-gold)]/50"
                      : "surface-elevated"
                  }`}
                >
                  <div className="col-span-2 font-semibold text-[var(--text-muted)]">{line.sixGod}</div>
                  <div className="col-span-3 font-bold">
                    {line.sixRelative} {line.branch}
                    <span className="opacity-75">({line.element})</span>
                    {line.isKongWang && <span className="ml-0.5 text-[length:var(--type-meta)] tone-cinnabar">[空]</span>}
                  </div>
                  <div className="col-span-3 flex items-center justify-center gap-1">
                    {line.yinYang === "陽" ? (
                      <div className="w-14 sm:w-20 h-2.5 rounded-sm bg-[var(--accent-gold)]" />
                    ) : (
                      <div className="w-14 sm:w-20 flex justify-between">
                        <div className="w-6 sm:w-8 h-2.5 rounded-sm bg-[var(--accent-gold)]" />
                        <div className="w-6 sm:w-8 h-2.5 rounded-sm bg-[var(--accent-gold)]" />
                      </div>
                    )}
                    <span className="w-3.5 text-center font-bold tone-cinnabar">
                      {line.coinSum === 9 ? "○" : line.coinSum === 6 ? "×" : ""}
                    </span>
                  </div>
                  <div className="col-span-1 text-center font-bold">
                    {line.isShi ? (
                      <span className="px-1.5 py-0.5 rounded pill-cinnabar">世</span>
                    ) : line.isYing ? (
                      <span className="px-1.5 py-0.5 rounded pill-indigo">應</span>
                    ) : (
                      <span className="opacity-30">·</span>
                    )}
                  </div>
                  <div className="col-span-3 text-right">
                    {line.isMoving ? (
                      <span className="text-[var(--accent-cyan)] font-semibold">
                        變 {line.changedRelative}
                        {line.changedBranch}
                      </span>
                    ) : (
                      <span className="text-[var(--text-muted)] opacity-60">{line.positionName}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 surface-card rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h4 className="font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
                  納甲斷卦結論
                </h4>
                <span className="text-xs px-3 py-1 rounded-full bg-[var(--accent-gold)]/20 text-[var(--accent-gold)] font-semibold">
                  {result.verdict.tendency}
                </span>
              </div>

              <div className="text-xs text-[var(--text-muted)]">所占事項：{result.question}</div>

              <p className="text-sm leading-relaxed surface-elevated rounded-xl p-3.5">
                {result.verdict.summary}
              </p>

              {result.plainStructureNotes && result.plainStructureNotes.length > 0 && (
                <div className="space-y-1.5 text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                  {result.plainStructureNotes.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                </div>
              )}

              <div className="text-[13px] p-3.5 rounded-xl border border-[var(--accent-gold)]/40 bg-[var(--accent-gold)]/8 leading-[1.8]">
                <strong className="text-[var(--accent-gold)]">白話行動建議：</strong>
                {result.verdict.actionAdvice}
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[var(--text-muted)]">可追溯排盤依據鏈</div>
                <ul className="space-y-1.5 text-xs">
                  {result.verdict.traceBasis.map((b, i) => (
                    <li key={i} className="surface-elevated rounded-lg px-3 py-2">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
          心中默念想問的事情，點擊上方「立即起卦排盤」，系統將免費為你排出完整京房八宮納甲卦盤。
        </div>
      )}

      {/* Classical 《周易・大象傳》 × 錯綜互卦結構透視 × 《增刪卜易》應期法則 */}
      {/* Same-Moment LiuYao × DaLiuRen 4-Dimension Dual-Oracle Cross-Verification */}
      {dualOracleCross && (
        <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3.5 border border-[var(--accent-brand)]/28">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h4 className="font-serif-editorial font-bold text-sm sm:text-base tone-brand flex items-center gap-2">
                <Compass className="w-4 h-4 shrink-0" />
                六爻 × 大六壬・同刻雙盤四維度互證
              </h4>
              <p className="text-[12px] text-[var(--text-secondary)] leading-[1.75]">
                {dualOracleCross.opening}
              </p>
            </div>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold shrink-0 ${
                dualOracleCross.overallAlignment === "高共識同頻" ? "pill-jade" : "pill-gold"
              }`}
            >
              {dualOracleCross.overallAlignment} · {dualOracleCross.daliuren.method.name}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {dualOracleCross.dimensions.map((dim) => (
              <div
                key={dim.id}
                className="rounded-lg p-3.5 bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                    {dim.label}
                  </span>
                  <span
                    className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                      dim.status === "雙盤一致"
                        ? "pill-jade"
                        : dim.status === "雙盤分歧"
                        ? "pill-cinnabar"
                        : "pill-indigo"
                    }`}
                  >
                    {dim.status}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] space-y-0.5">
                  <div>六爻（個人心念）：{dim.liuyaoSignal}</div>
                  <div>六壬（客觀天時）：{dim.daliurenSignal}</div>
                </div>
                <p className="text-[12px] leading-[1.75] text-[var(--text-main)]/90 pt-1 border-t border-[var(--border-subtle)]/70">
                  {dim.synthesis}
                </p>
              </div>
            ))}
          </div>

          <div className="reading-well-accent p-3 text-xs text-[var(--text-main)]/90">
            <strong className="tone-brand">雙盤落地行動：</strong>
            {dualOracleCross.concreteAction}
          </div>
        </section>
      )}

      {result && (() => {
        const struct = analyzeHexagramStructure(result.baseHexagram.binary);
        if (!struct) return null;
        return (
          <section className="antique-frame rounded-xl p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-serif-editorial font-bold text-sm sm:text-base tone-gold">
                《周易・大象傳》第 {struct.number} 卦「{struct.name}」× 錯綜互卦多維透視
              </h4>
              <span className="text-xs px-2.5 py-0.5 rounded-full pill-indigo font-semibold">
                十翼象傳 × 《增刪卜易》
              </span>
            </div>

            <blockquote className="text-xs sm:text-sm font-serif-editorial italic px-3.5 py-2.5 rounded-xl surface-elevated border-l-3 border-[var(--accent-gold)] text-[var(--text-main)]">
              「{struct.daxiang}」
              <span className="block not-italic text-xs text-[var(--text-muted)] mt-1">
                ▸ 現代決策心法：{struct.leadershipLesson}
              </span>
            </blockquote>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {computeIChingFourTransforms(result.baseHexagram.binary).map((hx) => {
                const rolePill =
                  hx.role === "本卦"
                    ? "pill-cinnabar"
                    : hx.role === "互卦"
                    ? "pill-gold"
                    : hx.role === "錯卦"
                    ? "pill-indigo"
                    : "pill-jade";
                return (
                  <div
                    key={hx.role}
                    className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className={`tag-slip font-bold ${rolePill}`}>
                        {hx.role} · {hx.roleTag}
                      </span>
                      <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        第{hx.kingWen}卦
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {hx.name}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {hx.upperTrigram}/{hx.lowerTrigram}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">
                      {hx.plainMeaning}
                    </p>
                    <ClassicalProseBlock
                      bridge={hx.perspectiveTip}
                      action={hx.decisionAdvice}
                    />
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {ZENGSHAN_BUYI_16_RULES.slice(0, 4).map((rule) => (
                <div key={rule.id} className="surface-elevated rounded-xl p-2.5 text-[length:var(--type-meta)] space-y-0.5">
                  <div className="font-bold tone-cinnabar">
                    {rule.sourceBook} · {rule.title}
                  </div>
                  <div className="italic text-[var(--text-main)]/90">「{rule.quote}」</div>
                  <div className="text-[var(--text-muted)]">{rule.plainGuide}</div>
                </div>
              ))}
            </div>
          </section>
        );
      })()}

      {/* 周易本經・朱熹 0-6 變爻對應爻辭速覽（與京房五行六親同卦雙軌對照） */}
      {result && (() => {
        const sortedLines = [...result.lines].sort((a, b) => a.position - b.position);
        const baseBin = sortedLines.map((l) => (l.yinYang === "陽" ? "1" : "0")).join("");
        const movMask = sortedLines.map((l) => l.isMoving);
        const zhouyiTx = computeMovingLineTransformation(baseBin, movMask);
        return (
          <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3 border border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                  同卦雙軌對照：周易本經・朱熹 0～6 變爻對應爻辭
                </h4>
                <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                  上方為京房六爻納甲（五行六親生剋）；下方為同一組本卦與變爻對應的《周易》原典主看爻辭與本卦／變卦並列對照。
                </p>
              </div>
            </div>
            <ZhuXiMovingFocusCard transform={zhouyiTx} compact />
          </section>
        );
      })()}

      {result && <LiuYaoYingQiCard result={result} />}

      {/* Six Relatives & Six Gods Quick Reference Guide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="surface-card rounded-xl p-4 space-y-2.5">
          <h4 className="text-xs font-semibold text-[var(--accent-gold)]">六親用神白話速查（問什麼事看哪個六親？）</h4>
          <div className="space-y-1.5 text-xs">
            {LIUYAO_RELATIVES_GUIDE.map((item) => (
              <div key={item.name} className="surface-elevated rounded-lg px-3 py-2">
                <strong className="text-[var(--accent-gold)] mr-1.5">{item.name}：</strong>
                <span className="text-[var(--text-muted)]">{item.meaning}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="surface-card rounded-xl p-4 space-y-2.5">
          <h4 className="text-xs font-semibold text-[var(--accent-gold)]">六神象義白話速查（判斷事情發生的風格與心態）</h4>
          <div className="space-y-1.5 text-xs">
            {LIUYAO_GODS_GUIDE.map((item) => (
              <div key={item.name} className="surface-elevated rounded-lg px-3 py-2">
                <strong className="text-[var(--accent-cyan)] mr-1.5">{item.name}：</strong>
                <span className="text-[var(--text-muted)]">{item.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
      )}
    </div>
  );
}
