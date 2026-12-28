"use client";

import { getHexagramYaoCi, getYongJiuYongLiu } from "@/lib/data/iching384YaoCiDB";
import {
  ICHING_TEN_WINGS_DB,
  WENYAN_QIAN_KUN_DB,
  getTrigramShuoGuaProfile,
  searchTenWings,
  type ShuoGuaTrigramKey,
} from "@/lib/data/ichingTenWingsDB";

import React, { useMemo, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import {
  computeMovingLineTransformation,
  getHexagramByKingWen,
  ICHING_64_LIST,
  TRIGRAM_BY_KEY,
  type BaguaElement,
  type BaguaTrigramEntry,
  type HexagramClassicEntry,
  type SixLineSlot,
} from "@/lib/data/iching64Hexagrams";
import { computeIChingFourTransforms } from "@/lib/data/ichingTransformDB";
import {
  analyzeHexagramStructure,
  tossFullSixLines,
  tossThreeCoinsLine,
  ZHUXI_MOVING_RULES_TABLE,
  type CoinTossLineResult,
} from "@/lib/engines/ichingStructureEngine";
import type { MeihuaReadingResult } from "@/lib/engines/meihuaTiYongEngine";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Coins,
  Compass,
  HelpCircle,
  Layers,
  RefreshCw,
  Sparkles,
} from "lucide-react";

const EL_PILL: Record<BaguaElement, string> = {
  金: "pill-gold",
  木: "wuxing-wood",
  水: "wuxing-water",
  火: "wuxing-fire",
  土: "wuxing-earth",
};

const TONE_PILL: Record<"jade" | "gold" | "cinnabar", string> = {
  jade: "pill-jade",
  gold: "pill-gold",
  cinnabar: "pill-cinnabar",
};

/** Compact 6-line visual strip for modal folio header */
function ModalHexagramGlyph({
  binary,
  movingMask,
}: {
  binary: string;
  movingMask: boolean[];
}) {
  return (
    <div className="inline-flex flex-col items-center gap-[5px]" aria-hidden="true">
      {[5, 4, 3, 2, 1, 0].map((idx) => {
        const isYang = binary[idx] === "1";
        const isMoving = movingMask[idx];
        const fill = isMoving
          ? "bg-[var(--accent-cinnabar)]"
          : idx >= 3
          ? "bg-[var(--accent-gold)]"
          : "bg-[var(--text-main)]";
        return (
          <div key={idx} className="w-[54px] h-[5px] flex items-center justify-between">
            {isYang ? (
              <span className={`w-full h-full rounded-[2px] ${fill}`} />
            ) : (
              <>
                <span className={`w-[42%] h-full rounded-[2px] ${fill}`} />
                <span className={`w-[42%] h-full rounded-[2px] ${fill}`} />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
 * 1. 六十四卦沉浸式原典詳解視窗 (Hexagram Deep-Read Modal — Song-Edition CIS)
 * ========================================================================== */
export function HexagramDeepReadModal({
  open,
  onOpenChange,
  kingWen,
  onSelectKingWen,
  movingMask,
  onToggleMovingAt,
  onClearMoving,
  onSendToLiuyao,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kingWen: number;
  onSelectKingWen: (kw: number) => void;
  movingMask: boolean[];
  onToggleMovingAt: (idx: number) => void;
  onClearMoving?: () => void;
  onSendToLiuyao?: (binary: string, movingMask: boolean[]) => void;
}) {
  const [section, setSection] = useState<"classics" | "structure" | "transforms">("classics");
  const report = useMemo(() => analyzeHexagramStructure(kingWen), [kingWen]);
  const transforms = useMemo(
    () => computeIChingFourTransforms(report.hexagram.binary),
    [report.hexagram.binary]
  );
  const movingTransform = useMemo(
    () => computeMovingLineTransformation(report.hexagram.binary, movingMask),
    [report.hexagram.binary, movingMask]
  );

  const hex = report.hexagram;
  const prevKw = kingWen <= 1 ? 64 : kingWen - 1;
  const nextKw = kingWen >= 64 ? 1 : kingWen + 1;
  const prevHex = getHexagramByKingWen(prevKw);
  const nextHex = getHexagramByKingWen(nextKw);

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      maxWidthClass="sm:max-w-3xl"
      icon={<BookOpen className="w-4 h-4" />}
      title={`第 ${hex.kingWen} 卦・${hex.unicode} ${hex.name}`}
      description={`${hex.section} · ${report.jingFang.palace}宮${report.jingFang.rankName}（世${report.jingFang.shiLine}應${report.jingFang.yingLine}） · 原型：${report.extended.archetypeTag}`}
      footer={
        <div className="flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onSelectKingWen(prevKw)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>
              上一卦：{prevHex.unicode} {prevHex.name}
            </span>
          </button>
          <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] hidden sm:inline tracking-wider">
            第 {String(hex.kingWen).padStart(2, "0")} / 64 卦
          </span>
          <button
            type="button"
            onClick={() => onSelectKingWen(nextKw)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer transition-colors"
          >
            <span>
              下一卦：{nextHex.unicode} {nextHex.name}
            </span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      }
    >
      <div className="p-4 sm:p-6 space-y-5">
        {/* Song-Edition Folio Identity Strip */}
        <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="surface-card rounded-xl px-3.5 py-2.5 border border-[var(--border-subtle)] flex flex-col items-center gap-1.5 shrink-0">
              <ModalHexagramGlyph binary={hex.binary} movingMask={movingMask} />
              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                {hex.upperTrigram}上{hex.lowerTrigram}下
              </span>
            </div>
            <div className="min-w-0 space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-serif-editorial font-bold text-lg sm:text-xl text-[var(--text-main)]">
                  {hex.name}
                </span>
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  {hex.pinyin}
                </span>
                <span className="pill-gold text-xs px-2 py-0.5 font-semibold">
                  {report.extended.archetypeTag}
                </span>
              </div>
              <div className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                {TRIGRAM_BY_KEY[hex.upperTrigram].unicode} {hex.upperTrigram}（
                {TRIGRAM_BY_KEY[hex.upperTrigram].nature}）上 ／{" "}
                {TRIGRAM_BY_KEY[hex.lowerTrigram].unicode} {hex.lowerTrigram}（
                {TRIGRAM_BY_KEY[hex.lowerTrigram].nature}）下 · {report.yangCount} 陽{" "}
                {report.yinCount} 陰 · 當位 {report.dangWeiCount}/6 · 正應{" "}
                {report.zhengYingPairCount}/3 對
              </div>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {hex.keywords.map((kw) => (
                  <span key={kw} className="tag-slip text-xs">
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectKingWen(report.kingWenPartner.kingWen)}
            className="surface-card rounded-xl px-3.5 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left cursor-pointer transition-colors shrink-0 sm:min-w-[148px]"
            title="點擊切換檢視文王序對偶卦"
          >
            <div className="text-[length:var(--type-meta)] tracking-wider text-[var(--text-muted)]">
              文王序對偶卦（{report.kingWenPairType}）
            </div>
            <div className="font-serif-editorial font-bold text-sm tone-gold mt-0.5 flex items-center justify-between gap-2">
              <span>
                {report.kingWenPartner.unicode} {report.kingWenPartner.name}
              </span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </div>
          </button>
        </div>

        {/* Inner Reading Tabs */}
        <div className="inline-flex p-1 rounded-xl segmented-track gap-1 text-xs w-full sm:w-auto">
          {[
            { id: "classics" as const, label: "原典四經與實戰" },
            { id: "structure" as const, label: "六爻象數與變爻" },
            { id: "transforms" as const, label: "錯綜互變四維" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
                section === t.id
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {section === "classics" && (
          <div className="space-y-4">
            {/* Primary Zhouyi Canon Verse */}
            <div className="editorial-callout callout-gold px-4 sm:px-5 py-3.5 space-y-1">
              <div className="text-[length:var(--type-meta)] font-semibold tracking-[0.12em] tone-gold">
                周易經文・卦辭
              </div>
              <p className="font-serif-editorial text-[15.5px] sm:text-base text-[var(--text-main)] leading-[1.95] tracking-[0.04em]">
                {hex.guaCi}
              </p>
            </div>

            {/* Structured Ten-Wings Classical Commentary (Song-Edition Hairline Table) */}
            <div className="reading-well px-4 sm:px-5 py-1 divide-y divide-[var(--border-subtle)]/75">
              {[
                { label: "《彖傳》", tone: "tone-cinnabar", text: hex.tuanZhuan, serif: true },
                { label: "《大象傳》", tone: "tone-gold", text: hex.xiangZhuan, serif: true },
                { label: "《雜卦傳》", tone: "tone-indigo", text: hex.zaGua, serif: true },
                { label: "《序卦傳》", tone: "tone-jade", text: report.extended.xuGuaZhuan, serif: false },
                {
                  label: "《說卦傳》",
                  tone: "tone-gold",
                  text:
                    hex.upperTrigram === hex.lowerTrigram
                      ? `${getTrigramShuoGuaProfile(hex.upperTrigram).virtueCanon}${getTrigramShuoGuaProfile(hex.upperTrigram).broadImageryCanon[0]}`
                      : `上${hex.upperTrigram}：${getTrigramShuoGuaProfile(hex.upperTrigram).summaryQuote} 下${hex.lowerTrigram}：${getTrigramShuoGuaProfile(hex.lowerTrigram).summaryQuote}`,
                  serif: true,
                },
                { label: "京房宮位", tone: "text-[var(--text-main)]", text: report.jingFang.rankPlainTip, serif: false },
              ].map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                >
                  <span
                    className={`font-serif-editorial font-semibold text-[12.5px] shrink-0 sm:w-[5.25rem] ${row.tone}`}
                  >
                    {row.label}
                  </span>
                  <p
                    className={`text-[13.5px] leading-[1.88] ${
                      row.serif
                        ? "font-serif-editorial text-[var(--text-main)] tracking-[0.025em]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {row.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Signature Iconic Yao Quote */}
            <div className="reading-well-accent p-4 sm:p-5 space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[length:var(--type-meta)] font-semibold tracking-[0.1em] tone-brand">
                  本卦代表名爻原典
                </span>
                <span className="pill-gold text-xs px-2.5 py-0.5 font-semibold">
                  原型：{report.extended.archetypeTag}
                </span>
              </div>
              <div className="font-serif-editorial font-bold text-[15px] sm:text-base text-[var(--text-main)] tracking-[0.03em] leading-[1.8]">
                「{report.extended.iconicYaoQuote}」
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.85]">
                {report.extended.iconicYaoInsight}
              </p>
            </div>

            {/* Complete 6-Line Original YaoCi (384 YaoCi DB + YongJiu/YongLiu) */}
            {(() => {
              const allYao = getHexagramYaoCi(hex.kingWen);
              const yong = getYongJiuYongLiu(hex.kingWen);
              return (
                <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      《周易》全六爻原典爻辭（初爻～上爻{yong ? `・含${yong.title}` : ""}）
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      共 {allYao.length} 爻原典全文
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {allYao.map((y) => {
                      const isMov = movingMask[y.line - 1];
                      return (
                        <div
                          key={`modal-yao-${y.line}`}
                          className={`rounded-lg px-3 py-2 text-xs border ${
                            isMov
                              ? "bg-[var(--accent-cinnabar-bg)]/70 border-[var(--accent-cinnabar)]/45"
                              : "surface-elevated border-transparent"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <span className="text-xs font-mono text-[var(--text-muted)]">
                              第 {y.line} 爻{isMov ? "・目前標記變爻" : ""}
                            </span>
                            <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                              判詞傾向：{y.tendency}
                            </span>
                          </div>
                          <p className="font-serif-editorial text-[13px] text-[var(--text-main)] leading-relaxed">
                            {y.text}
                          </p>
                          <p className="font-serif-editorial text-[13px] tone-gold leading-[1.8] mt-0.5">
                            《小象》：{y.xiaoXiang}
                          </p>
                        </div>
                      );
                    })}
                    {yong && (
                      <div className="rounded-lg px-3 py-2 text-xs surface-elevated border border-[var(--accent-gold)]/40 space-y-0.5">
                        <div className="text-xs font-semibold tone-gold">
                          {yong.title}（六爻全變特例）
                        </div>
                        <p className="font-serif-editorial text-[13px] text-[var(--text-main)]">
                          {yong.text}
                        </p>
                        <p className="font-serif-editorial text-[length:var(--type-meta)] tone-gold">
                          《小象》：{yong.xiaoXiang}
                        </p>
                        <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">{yong.plainGuide}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}

                        {/* Modern Practical Reading Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
                <div className="font-serif-editorial font-bold text-sm tone-gold">
                  白話總斷與大象心法
                </div>
                <p className="text-[13px] text-[var(--text-main)] leading-[1.85]">
                  {hex.plainMeaning}
                </p>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.8] pt-2 border-t border-[var(--border-subtle)]/70">
                  {report.leadershipLesson}
                </p>
              </div>

              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
                <div className="font-serif-editorial font-bold text-sm tone-cinnabar">
                  現代決策原則與盲區提醒
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.85]">
                  {hex.decisionAdvice}
                </p>
                <p className="text-[12.5px] tone-cinnabar leading-[1.78] pt-2 border-t border-[var(--border-subtle)]/70">
                  <strong>潛在盲區：</strong>
                  {report.extended.blindspotWarning}
                </p>
              </div>

              <div className="surface-elevated rounded-xl p-4 space-y-1.5">
                <div className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                  事業・專案執行
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">
                  {hex.careerGuidance}
                </p>
              </div>

              <div className="surface-elevated rounded-xl p-4 space-y-1.5">
                <div className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                  財運・資源配置節奏
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">
                  {report.extended.wealthTimingNote}
                </p>
              </div>

              <div className="surface-elevated rounded-xl p-4 space-y-1.5 sm:col-span-2">
                <div className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                  人際・情感互動
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">
                  {hex.relationshipGuidance}
                </p>
              </div>
            </div>
          </div>
        )}

        {section === "structure" && (
          <div className="space-y-3.5">
            <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed">
              由上而下（上爻 → 初爻）呈現本卦六爻象數結構。點擊任一爻右側按鈕即可即時標記或取消「變爻」並推演【之卦】：
            </p>

            <div className="space-y-2.5">
              {[...report.lines].reverse().map((ln) => {
                const isMoving = movingMask[ln.idx];
                const sym = ln.bit === "1" ? "○" : "×";
                return (
                  <div
                    key={ln.line}
                    className={`rounded-xl p-3.5 border transition-colors ${
                      isMoving
                        ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                        : "surface-elevated border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <div className="w-11 h-2 flex items-center justify-between shrink-0">
                          {ln.bit === "1" ? (
                            <span
                              className={`w-full h-full rounded-[2px] ${
                                isMoving ? "bg-[var(--accent-cinnabar)]" : "bg-[var(--accent-gold)]"
                              }`}
                            />
                          ) : (
                            <>
                              <span
                                className={`w-[42%] h-full rounded-[2px] ${
                                  isMoving ? "bg-[var(--accent-cinnabar)]" : "bg-[var(--text-main)]"
                                }`}
                              />
                              <span
                                className={`w-[42%] h-full rounded-[2px] ${
                                  isMoving ? "bg-[var(--accent-cinnabar)]" : "bg-[var(--text-main)]"
                                }`}
                              />
                            </>
                          )}
                        </div>
                        <span className="font-serif-editorial font-bold text-[15px] text-[var(--text-main)]">
                          {ln.zhouyiTitle}
                        </span>
                        {ln.isShi && (
                          <span className="pill-cinnabar text-xs px-2 py-0.5 font-semibold">
                            世爻
                          </span>
                        )}
                        {ln.isYing && (
                          <span className="pill-indigo text-xs px-2 py-0.5 font-semibold">
                            應爻
                          </span>
                        )}
                        {ln.isZhongZheng ? (
                          <span className="pill-jade text-xs px-2 py-0.5 font-semibold">
                            中正
                          </span>
                        ) : (
                          <>
                            {ln.isDeZhong && (
                              <span className="pill-gold text-xs px-2 py-0.5 font-semibold">
                                得中
                              </span>
                            )}
                            <span
                              className={`text-xs px-2 py-0.5 rounded font-semibold ${
                                ln.isDangWei ? "pill-jade" : "tag-neutral"
                              }`}
                            >
                              {ln.isDangWei ? "當位" : "失位"}
                            </span>
                          </>
                        )}
                        <span
                          className={`text-xs px-2 py-0.5 rounded font-semibold ${
                            ln.hasZhengYing ? "pill-gold" : "tag-neutral"
                          }`}
                        >
                          {ln.hasZhengYing ? `正應第${ln.correspondsToLine}爻` : "無應"}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleMovingAt(ln.idx)}
                        className={`px-3 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
                          isMoving
                            ? "btn-imperial"
                            : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cinnabar)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {isMoving ? `變爻 ${sym}` : "設為變爻"}
                      </button>
                    </div>
                    <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.8] mt-2">
                      {ln.plainLineGuide}
                    </p>
                  </div>
                );
              })}
            </div>

            {movingTransform.movingLines.length > 0 && (
              <div className="editorial-callout callout-gold p-4 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    本卦 {hex.unicode} {hex.name} → 之卦 {movingTransform.transformedHex.unicode}{" "}
                    {movingTransform.transformedHex.name}
                  </span>
                  <div className="flex items-center gap-2">
                    {onSendToLiuyao && (
                      <button
                        type="button"
                        onClick={() => {
                          onOpenChange(false);
                          onSendToLiuyao(hex.binary, movingMask);
                        }}
                        className="px-2.5 py-1 rounded-lg pill-gold text-[length:var(--type-meta)] font-semibold cursor-pointer"
                      >
                        帶入六爻納甲排盤
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onClearMoving?.();
                        onSelectKingWen(movingTransform.transformedHex.kingWen);
                        setSection("classics");
                      }}
                      className="px-2.5 py-1 rounded-lg btn-imperial text-[length:var(--type-meta)] font-semibold cursor-pointer"
                    >
                      跳轉詳讀之卦
                    </button>
                  </div>
                </div>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.8]">
                  {movingTransform.zhuxiRuleGuidance}
                </p>
              </div>
            )}
          </div>
        )}

        {section === "transforms" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {transforms.map((t) => (
              <button
                key={t.role}
                type="button"
                onClick={() => {
                  onSelectKingWen(t.kingWen);
                  setSection("classics");
                }}
                className="surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl p-4 text-left space-y-2 cursor-pointer transition-colors group"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold tone-gold">
                    {t.role} · {t.roleTag}
                  </span>
                  <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    第 {t.kingWen} 卦
                  </span>
                </div>
                <div className="font-serif-editorial font-bold text-lg text-[var(--text-main)] flex items-center justify-between">
                  <span>
                    {getHexagramByKingWen(t.kingWen).unicode} {t.name}
                    <span className="text-xs font-normal text-[var(--text-muted)] ml-1.5">
                      （{t.upperTrigram}上 {t.lowerTrigram}下）
                    </span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 tone-gold opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.78]">
                  {t.plainMeaning}
                </p>
                <ClassicalProseBlock
                  bridge={t.perspectiveTip}
                  action={t.decisionAdvice}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </AppDialog>
  );
}

/* ============================================================================
 * 2. 八卦象意全書彈出視窗 (Trigram Encyclopedia Modal)
 * ========================================================================== */
export function TrigramEncyclopediaModal({
  open,
  onOpenChange,
  trigram,
  onOpenHexagram,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigram: BaguaTrigramEntry;
  onOpenHexagram: (kingWen: number) => void;
}) {
  const palaceHexagrams = useMemo(
    () =>
      ICHING_64_LIST.filter((h) => h.palace === trigram.key)
        .map((h) => ({
          hex: h,
          meta: analyzeHexagramStructure(h.kingWen).jingFang,
        }))
        .sort((a, b) => a.meta.rankIndex - b.meta.rankIndex),
    [trigram.key]
  );

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      maxWidthClass="sm:max-w-2xl"
      icon={<Compass className="w-4 h-4" />}
      title={`${trigram.unicode} ${trigram.key}卦（${trigram.nature}・屬${trigram.element}）象意全書`}
      description={`先天數 ${trigram.xiantianNum}（${trigram.xiantianDir}） · 後天洛書數 ${trigram.houtianLuoshu}（${trigram.houtianDir}） · 卦德：${trigram.virtue}`}
    >
      <div className="p-4 sm:p-6 space-y-5">
        {(() => {
          const sg = getTrigramShuoGuaProfile(trigram.key);
          return (
            <div className="editorial-callout callout-gold px-4 py-3.5 space-y-2">
              <div className="text-[length:var(--type-meta)] font-semibold tracking-[0.1em] tone-gold">
                《周易・說卦傳》原典全錄（第七・五・十一章）
              </div>
              <p className="font-serif-editorial text-[13.5px] tone-cinnabar leading-[1.82]">
                {sg.virtueCanon} {sg.houtianCanon}（先天：{sg.xiantianCanon}）
              </p>
              <div className="space-y-1">
                {sg.broadImageryCanon.map((para, idx) => (
                  <p
                    key={`tri-sg-${idx}`}
                    className="font-serif-editorial text-[14.5px] sm:text-[15px] text-[var(--text-main)] leading-[1.92] tracking-[0.03em]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          );
        })()}

        <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.85]">
          {trigram.plainGuide}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
          {[
            ["先天方位・數", `${trigram.xiantianDir}（先天數 ${trigram.xiantianNum}）`],
            ["後天方位・洛書", `${trigram.houtianDir}（洛書數 ${trigram.houtianLuoshu}）`],
            ["五行・季節", `屬${trigram.element}・${trigram.season}`],
            ["六親人物", trigram.familyRole],
            ["身體部位", trigram.bodyPart],
            ["象徵動物", trigram.animal],
          ].map(([k, v]) => (
            <div
              key={k}
              className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)]"
            >
              <div className="text-xs text-[var(--text-muted)]">{k}</div>
              <div className="font-bold text-[var(--text-main)] mt-1">{v}</div>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-[var(--text-main)]">現代生活與職場類象</div>
          <div className="flex flex-wrap gap-1.5">
            {trigram.imageryList.map((img) => (
              <span
                key={img}
                className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${EL_PILL[trigram.element]}`}
              >
                {img}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
              京房「{trigram.key}宮」所屬八卦
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {palaceHexagrams.map(({ hex, meta }) => (
              <button
                key={hex.kingWen}
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onOpenHexagram(hex.kingWen);
                }}
                className="surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl p-3 text-left cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>{meta.rankName}</span>
                  <span className="font-mono">#{hex.kingWen}</span>
                </div>
                <div className="font-serif-editorial font-bold text-[15px] text-[var(--text-main)] mt-1">
                  {hex.unicode} {hex.name}
                </div>
                <div className="text-xs tone-gold mt-0.5">
                  世{meta.shiLine}・應{meta.yingLine}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppDialog>
  );
}

/* ============================================================================
 * 3. 三枚銅錢模擬起卦 × 朱熹變占法則視窗 (Coin Casting & Zhu Xi Guide Modal)
 * ========================================================================== */
export function CoinCastAndZhuxiModal({
  open,
  onOpenChange,
  initialTab = "coins",
  onApplySixLines,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialTab?: "coins" | "zhuxi";
  onApplySixLines: (
    slots: SixLineSlot[],
    movingMask: boolean[],
    baseHex: HexagramClassicEntry
  ) => void;
}) {
  const [tab, setTab] = useState<"coins" | "zhuxi">(initialTab);
  const [tossedLines, setTossedLines] = useState<CoinTossLineResult[]>([]);

  React.useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  const handleTossNext = () => {
    if (tossedLines.length >= 6) return;
    setTossedLines((prev) => [...prev, tossThreeCoinsLine()]);
  };

  const handleTossAll = () => {
    setTossedLines(tossFullSixLines());
  };

  const completeTransform = useMemo(() => {
    if (tossedLines.length !== 6) return null;
    const bin = tossedLines.map((l) => l.bit).join("");
    const mask = tossedLines.map((l) => l.isMoving);
    return computeMovingLineTransformation(bin, mask);
  }, [tossedLines]);

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      maxWidthClass="sm:max-w-2xl"
      icon={tab === "coins" ? <Coins className="w-4 h-4" /> : <HelpCircle className="w-4 h-4" />}
      title="三枚銅錢模擬起卦 × 朱熹《易學啟蒙》變占指南"
      description="遵循古法三錢機率（老陰6=1/8、少陽7=3/8、少陰8=3/8、老陽9=1/8），起卦後可一鍵帶入六爻與變爻紀錄"
    >
      <div className="p-4 sm:p-6 space-y-4">
        <div className="inline-flex p-1 rounded-xl segmented-track gap-1 text-xs">
          <button
            type="button"
            onClick={() => setTab("coins")}
            className={`px-3.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              tab === "coins" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            三錢電子起卦
          </button>
          <button
            type="button"
            onClick={() => setTab("zhuxi")}
            className={`px-3.5 py-1.5 rounded-lg font-semibold cursor-pointer ${
              tab === "zhuxi" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            朱熹 0～6 變爻斷法速查
          </button>
        </div>

        {tab === "coins" ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTossNext}
                disabled={tossedLines.length >= 6}
                className="px-4 py-2 rounded-xl btn-imperial text-xs font-semibold cursor-pointer disabled:opacity-50"
              >
                {tossedLines.length < 6
                  ? `擲第 ${tossedLines.length + 1} 爻（三枚銅錢）`
                  : "六爻已起畢"}
              </button>
              <button
                type="button"
                onClick={handleTossAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl pill-gold text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                一鍵起滿六爻
              </button>
              {tossedLines.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTossedLines([])}
                  className="px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
                >
                  清空重擲
                </button>
              )}
            </div>

            <div className="space-y-2">
              {[5, 4, 3, 2, 1, 0].map((idx) => {
                const res = tossedLines[idx];
                const posNames = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
                return (
                  <div
                    key={idx}
                    className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-2 text-xs ${
                      res?.isMoving
                        ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                        : "surface-elevated border-[var(--border-subtle)]"
                    }`}
                  >
                    <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] w-12">
                      {posNames[idx]}
                    </span>
                    {res ? (
                      <>
                        <div className="flex items-center gap-1.5 font-mono text-[length:var(--type-meta)]">
                          {res.coins.map((c, ci) => (
                            <span
                              key={ci}
                              className={`px-2 py-0.5 rounded ${
                                c === 3 ? "pill-gold" : "tag-neutral"
                              }`}
                            >
                              {c === 3 ? "背(3)" : "字(2)"}
                            </span>
                          ))}
                        </div>
                        <span
                          className={`font-bold ${
                            res.isMoving ? "tone-cinnabar" : "text-[var(--text-secondary)]"
                          }`}
                        >
                          {res.sum} · {res.label}
                        </span>
                      </>
                    ) : (
                      <span className="text-[var(--text-muted)] flex-1 text-right">待擲…</span>
                    )}
                  </div>
                );
              })}
            </div>

            {completeTransform && (
              <div className="surface-card rounded-xl p-4 border border-[var(--accent-gold)] space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-serif-editorial font-bold text-base">
                    <span>
                      本卦：{completeTransform.baseHex.unicode} {completeTransform.baseHex.name}
                    </span>
                    {completeTransform.movingLines.length > 0 && (
                      <>
                        <ArrowRight className="w-3.5 h-3.5 tone-cinnabar" />
                        <span className="tone-gold">
                          之卦：{completeTransform.transformedHex.unicode}{" "}
                          {completeTransform.transformedHex.name}
                        </span>
                      </>
                    )}
                  </div>
                  <span className="pill-cinnabar text-[length:var(--type-meta)] px-2.5 py-0.5 font-semibold">
                    {completeTransform.zhuxiRuleTitle}
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  {completeTransform.zhuxiRuleGuidance}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onApplySixLines(
                      tossedLines.map((l) => l.bit) as SixLineSlot[],
                      tossedLines.map((l) => l.isMoving),
                      completeTransform.baseHex
                    );
                    onOpenChange(false);
                  }}
                  className="w-full py-2.5 rounded-xl btn-imperial text-xs font-semibold cursor-pointer"
                >
                  套用此六爻與變爻至典籍與紀錄面板
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">
              當六爻中出現多條變爻時，南宋朱熹於《易學啟蒙》整理出最通用的「0～6 爻變占斷法」，系統會依據你標記的變爻條數自動套用對應口訣：
            </p>
            <div className="space-y-2.5">
              {ZHUXI_MOVING_RULES_TABLE.map((row) => (
                <div
                  key={row.count}
                  className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-sm tone-cinnabar">
                      {row.count}（{row.title}）
                    </span>
                    <span className="pill-gold text-[length:var(--type-meta)] px-2.5 py-0.5 font-semibold">
                      斷卦重心：{row.primaryFocus}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.78]">
                    {row.plainNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppDialog>
  );
}

/* ============================================================================
 * 4. 梅花易數完整體用推演報告視窗 (Meihua Full Report Modal)
 * ========================================================================== */
export function MeihuaReportModal({
  open,
  onOpenChange,
  result,
  onOpenHexagram,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  result: MeihuaReadingResult;
  onOpenHexagram: (kingWen: number) => void;
}) {
  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      maxWidthClass="sm:max-w-3xl"
      icon={<Sparkles className="w-4 h-4" />}
      title={`梅花易數體用報告・${result.primaryHex.name} → ${result.changedHex.name}`}
      description={`${result.methodLabel} · 體卦 ${result.tiTrigram.key}（${result.tiTrigram.element}・月令${result.tiSeasonStrength.status}） · 動在${result.movingLineName}`}
    >
      <div className="p-4 sm:p-6 space-y-5">
        <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
          <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
            {result.formulaNote}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${TONE_PILL[result.overallTone]}`}
            >
              總體走勢：{result.overallTrendLabel}
              {typeof result.overallScore === "number" ? `（綜合勢能 ${result.overallScore} 分）` : ""}
            </span>
            <span
              className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${TONE_PILL[result.tiSeasonStrength.tone]}`}
            >
              {result.tiSeasonStrength.seasonLabel} · 體卦呈「{result.tiSeasonStrength.status}」
            </span>
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82] pt-1">
            {result.tiSeasonStrength.summary}
          </p>
        </div>

        <div className="editorial-callout callout-gold px-4 py-3.5 space-y-2">
          <p className="text-[13.5px] leading-[1.88] text-[var(--text-main)]">
            {result.overallSynthesis}
          </p>
          {result.actionDirective && (
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)]/70">
              <strong className="tone-gold">核心行動節奏：</strong>
              {result.actionDirective}
            </p>
          )}
          {result.responseTiming && (
            <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
              <strong className="text-[var(--text-main)]">克應應期參考：</strong>
              {result.responseTiming.timingHint}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            result.stages.initial,
            result.stages.middleTi,
            result.stages.middleYong,
            result.stages.final,
          ].map((st) => (
            <div
              key={st.stageLabel}
              className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                  {st.stageLabel}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-semibold ${TONE_PILL[st.tone]}`}
                >
                  {st.relationZh}
                </span>
              </div>
              <div className="text-xs tone-gold font-semibold">
                {st.targetTrigram.unicode} {st.targetTrigram.key}（{st.targetTrigram.element}）·{" "}
                {st.classicVerdict}
              </div>
              <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.8]">
                {st.plainExplain}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
          <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
            <Layers className="w-4 h-4 tone-gold" />
            五卦全覽（點擊任一卦開啟完整典籍視窗）
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {(
              [
                ["本卦（現況）", result.primaryHex],
                ["互卦（過程）", result.nuclearHex],
                ["變卦（終局）", result.changedHex],
                ["錯卦（反觀）", result.oppositeHex],
                ["綜卦（換位）", result.invertedHex],
              ] as const
            ).map(([label, h]) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onOpenHexagram(h.kingWen);
                }}
                className="surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl p-3 text-center cursor-pointer transition-colors"
              >
                <div className="text-xs text-[var(--text-muted)]">{label}</div>
                <div className="text-2xl tone-gold my-1">{h.unicode}</div>
                <div className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                  {h.name}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppDialog>
  );
}


export type TenWingsTabKey =
  | "xici-shang"
  | "xici-xia"
  | "shuogua"
  | "xugua"
  | "zagua"
  | "wenyan";

export function TenWingsReaderModal({
  open,
  onClose,
  initialTab = "xici-shang",
  focusTrigram = null,
}: {
  open: boolean;
  onClose: () => void;
  initialTab?: TenWingsTabKey;
  focusTrigram?: ShuoGuaTrigramKey | null;
}) {
  const [activeKey, setActiveKey] = useState<TenWingsTabKey>(initialTab);
  const [selectedTrigramChip, setSelectedTrigramChip] = useState<ShuoGuaTrigramKey | null>(focusTrigram);
  const [query, setQuery] = useState("");

  React.useEffect(() => {
    if (open) {
      setActiveKey(initialTab);
      setSelectedTrigramChip(focusTrigram);
      setQuery("");
    }
  }, [open, initialTab, focusTrigram]);

  const searchHits = useMemo(() => searchTenWings(query), [query]);
  const activeTreatise = ICHING_TEN_WINGS_DB.find((t) => t.slug === activeKey);

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="《周易・十翼》通論全典（繫辭・說卦・序卦・雜卦・文言）"
    >
      <div className="p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex flex-wrap p-1 rounded-xl segmented-track gap-1 text-xs">
            {(
              [
                ["xici-shang", "繫辭上"],
                ["xici-xia", "繫辭下"],
                ["shuogua", "說卦傳"],
                ["xugua", "序卦傳"],
                ["zagua", "雜卦傳"],
                ["wenyan", "乾坤文言"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setActiveKey(k);
                  setQuery("");
                }}
                className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
                  activeKey === k && !query.trim()
                    ? "btn-imperial"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="檢索十翼名句（如 積善之家、窮則變、太極）..."
            className="flex-1 min-w-[200px] px-3 py-1.5 rounded-lg mingli-field text-xs"
          />
        </div>

        {query.trim() ? (
          <div className="space-y-2.5 max-h-[60dvh] overflow-y-auto pr-1">
            <div className="text-xs text-[var(--text-muted)]">
              檢索「{query.trim()}」共命中 {searchHits.length} 段：
            </div>
            {searchHits.length === 0 ? (
              <div className="reading-well p-6 text-center text-xs text-[var(--text-muted)]">
                未找到符合之十翼經文，請嘗試其他關鍵字。
              </div>
            ) : (
              searchHits.slice(0, 40).map((hit, idx) => (
                <div
                  key={`tw-hit-${idx}`}
                  className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1"
                >
                  <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                    {hit.sourceTitle} · {hit.chapterTitle}
                  </div>
                  <p className="font-serif-editorial text-[13.5px] leading-[1.85] text-[var(--text-main)]">
                    {hit.paragraph}
                  </p>
                </div>
              ))
            )}
          </div>
        ) : activeKey === "wenyan" ? (
          <div className="space-y-4 max-h-[60dvh] overflow-y-auto pr-1">
            {([1, 2] as const).map((kw) => {
              const wy = WENYAN_QIAN_KUN_DB[kw];
              return (
                <div
                  key={`wy-${kw}`}
                  className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="font-serif-editorial font-bold text-sm tone-gold">
                    {wy.hexName}・{wy.title}
                  </div>
                  <div className="space-y-2">
                    {wy.paragraphs.map((p, i) => (
                      <p
                        key={`wy-${kw}-${i}`}
                        className="font-serif-editorial text-[13.5px] leading-[1.9] text-[var(--text-main)]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          activeTreatise && (
            <div className="space-y-4 max-h-[60dvh] overflow-y-auto pr-1">
              <div className="text-xs text-[var(--text-secondary)]">
                {activeTreatise.description}
              </div>
              {activeTreatise.slug === "shuogua" && (
                <div className="flex flex-wrap items-center gap-1.5 pb-1">
                  <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
                    單卦高亮聚焦：
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedTrigramChip(null)}
                    className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
                      selectedTrigramChip === null
                        ? "btn-imperial"
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    全篇
                  </button>
                  {(["乾", "兌", "離", "震", "巽", "坎", "艮", "坤"] as const).map((tk) => (
                    <button
                      key={`sg-chip-${tk}`}
                      type="button"
                      onClick={() =>
                        setSelectedTrigramChip((prev) => (prev === tk ? null : tk))
                      }
                      className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
                        selectedTrigramChip === tk
                          ? "btn-imperial"
                          : "surface-elevated text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {TRIGRAM_BY_KEY[tk].unicode} {tk}
                    </button>
                  ))}
                </div>
              )}
              {activeTreatise.chapters.map((ch, idx) => (
                <div
                  key={`${activeTreatise.slug}-${idx}`}
                  className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="font-serif-editorial font-bold text-sm tone-gold">
                    {ch.chapterTitle}
                  </div>
                  <div className="space-y-2">
                    {ch.paragraphs.map((p, pi) => {
                      const isFocused =
                        activeTreatise.slug === "shuogua" &&
                        Boolean(selectedTrigramChip) &&
                        p.includes(selectedTrigramChip as string);
                      return (
                        <p
                          key={`${activeTreatise.slug}-${idx}-${pi}`}
                          className={`font-serif-editorial text-[13.5px] leading-[1.9] rounded-lg transition-colors ${
                            isFocused
                              ? "bg-[var(--accent-gold-bg)] border-l-2 border-[var(--accent-gold)] px-3 py-1.5 text-[var(--text-main)] font-semibold"
                              : "text-[var(--text-main)]"
                          }`}
                        >
                          {p}
                        </p>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </AppDialog>
  );
}
