"use client";

import React, { useMemo, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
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

/* ============================================================================
 * 1. 六十四卦沉浸式原典詳解視窗 (Hexagram Deep-Read Modal)
 * ========================================================================== */
export function HexagramDeepReadModal({
  open,
  onOpenChange,
  kingWen,
  onSelectKingWen,
  movingMask,
  onToggleMovingAt,
  onSendToLiuyao,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  kingWen: number;
  onSelectKingWen: (kw: number) => void;
  movingMask: boolean[];
  onToggleMovingAt: (idx: number) => void;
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
      title={`第 ${hex.kingWen} 卦・${hex.unicode} ${hex.name}（${report.extended.archetypeTag}）`}
      description={`${hex.section} · ${report.jingFang.palace}宮${report.jingFang.rankName}（世在${report.jingFang.shiLine}爻・應在${report.jingFang.yingLine}爻）`}
      footer={
        <div className="flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onSelectKingWen(prevKw)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            上一卦：{prevHex.unicode} {prevHex.name}
          </button>
          <span className="text-[11px] font-mono text-[var(--text-muted)] hidden sm:inline">
            {hex.kingWen} / 64
          </span>
          <button
            type="button"
            onClick={() => onSelectKingWen(nextKw)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer"
          >
            下一卦：{nextHex.unicode} {nextHex.name}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      }
    >
      <div className="p-4 sm:p-5 space-y-4">
        {/* Top Structural Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="surface-elevated rounded-xl p-2.5 border border-[var(--border-subtle)]">
            <div className="text-[10px] text-[var(--text-muted)]">京房八宮・世應</div>
            <div className="font-bold text-[var(--text-main)] mt-0.5">
              {report.jingFang.palace}宮 {report.jingFang.rankName}
            </div>
            <div className="text-[10.5px] tone-gold mt-0.5">
              世爻第 {report.jingFang.shiLine} 爻 · 應爻第 {report.jingFang.yingLine} 爻
            </div>
          </div>
          <div className="surface-elevated rounded-xl p-2.5 border border-[var(--border-subtle)]">
            <div className="text-[10px] text-[var(--text-muted)]">陰陽與當位度</div>
            <div className="font-bold text-[var(--text-main)] mt-0.5">
              {report.yangCount} 陽 {report.yinCount} 陰
            </div>
            <div className="text-[10.5px] tone-jade mt-0.5">
              當位 {report.dangWeiCount}/6 · 正應 {report.zhengYingPairCount}/3 對
            </div>
          </div>
          <div className="surface-elevated rounded-xl p-2.5 border border-[var(--border-subtle)]">
            <div className="text-[10px] text-[var(--text-muted)]">上下卦結構</div>
            <div className="font-bold text-[var(--text-main)] mt-0.5">
              {TRIGRAM_BY_KEY[hex.upperTrigram].unicode} {hex.upperTrigram}上 ／{" "}
              {TRIGRAM_BY_KEY[hex.lowerTrigram].unicode} {hex.lowerTrigram}下
            </div>
            <div className="text-[10.5px] text-[var(--text-muted)] mt-0.5">
              {TRIGRAM_BY_KEY[hex.upperTrigram].nature}在
              {TRIGRAM_BY_KEY[hex.lowerTrigram].nature}上
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectKingWen(report.kingWenPartner.kingWen)}
            className="surface-elevated rounded-xl p-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left cursor-pointer transition-colors"
            title="點擊切換檢視文王序對偶卦"
          >
            <div className="text-[10px] text-[var(--text-muted)]">文王序對偶卦</div>
            <div className="font-bold tone-gold mt-0.5">
              {report.kingWenPartner.unicode} {report.kingWenPartner.name}
            </div>
            <div className="text-[10px] text-[var(--text-muted)] mt-0.5">
              {report.kingWenPairType}
            </div>
          </button>
        </div>

        {/* Inner Reading Tabs */}
        <div className="inline-flex p-1 rounded-xl segmented-track gap-1 text-xs w-full sm:w-auto">
          {[
            { id: "classics" as const, label: "原典四經與實戰" },
            { id: "structure" as const, label: "六爻象數結構與變爻" },
            { id: "transforms" as const, label: "錯綜互變四維" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg font-semibold cursor-pointer transition-colors ${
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
          <div className="space-y-3.5">
            <div className="editorial-callout callout-gold text-sm sm:text-[15px] font-serif-editorial leading-[1.9]">
              <strong className="tone-gold mr-2">【經文卦辭】</strong>
              {hex.guaCi}
            </div>

            <div className="surface-elevated rounded-xl p-4 space-y-2.5 text-[13px] sm:text-sm leading-[1.85]">
              <div>
                <strong className="tone-cinnabar mr-1.5">《彖傳》：</strong>
                <span className="text-[var(--text-main)]">{hex.tuanZhuan}</span>
              </div>
              <div>
                <strong className="tone-gold mr-1.5">《大象傳》：</strong>
                <span className="text-[var(--text-main)]">{hex.xiangZhuan}</span>
              </div>
              <div>
                <strong className="tone-jade mr-1.5">《雜卦傳》：</strong>
                <span className="text-[var(--text-secondary)]">{hex.zaGua}</span>
              </div>
              <div>
                <strong className="tone-gold mr-1.5">《序卦傳》脈絡：</strong>
                <span className="text-[var(--text-secondary)]">{report.extended.xuGuaZhuan}</span>
              </div>
              <div className="pt-2 border-t border-[var(--border-subtle)]/75 text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-main)]">京房宮位心法：</strong>
                {report.jingFang.rankPlainTip}
              </div>
            </div>

            {/* Signature Iconic Yao Quote */}
            <div className="surface-card rounded-xl p-3.5 border border-[var(--accent-gold)]/55 space-y-1.5 text-xs sm:text-[13px]">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-bold tone-gold">本卦代表名爻原典</span>
                <span className="pill-gold text-[10px] px-2 py-0.5 font-semibold">
                  原型：{report.extended.archetypeTag}
                </span>
              </div>
              <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                「{report.extended.iconicYaoQuote}」
              </div>
              <p className="text-[var(--text-secondary)] leading-[1.78]">
                {report.extended.iconicYaoInsight}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px]">
              <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                <div className="font-bold tone-gold">白話總斷與大象心法</div>
                <p className="text-[var(--text-main)] leading-[1.8]">{hex.plainMeaning}</p>
                <p className="text-[var(--text-secondary)] leading-[1.78]">
                  {report.leadershipLesson}
                </p>
              </div>
              <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                <div className="font-bold tone-cinnabar">現代決策原則與盲區提醒</div>
                <p className="text-[var(--text-secondary)] leading-[1.8]">{hex.decisionAdvice}</p>
                <p className="text-[11.5px] tone-cinnabar leading-[1.72] pt-1 border-t border-[var(--border-subtle)]/70">
                  <strong>潛在盲區：</strong>{report.extended.blindspotWarning}
                </p>
              </div>
              <div className="surface-elevated rounded-xl p-3.5 space-y-1">
                <div className="font-bold text-[var(--text-main)]">事業・專案執行</div>
                <p className="text-[var(--text-secondary)] leading-[1.78]">{hex.careerGuidance}</p>
              </div>
              <div className="surface-elevated rounded-xl p-3.5 space-y-1">
                <div className="font-bold text-[var(--text-main)]">財運・資源配置節奏</div>
                <p className="text-[var(--text-secondary)] leading-[1.78]">
                  {report.extended.wealthTimingNote}
                </p>
              </div>
              <div className="surface-elevated rounded-xl p-3.5 space-y-1 sm:col-span-2">
                <div className="font-bold text-[var(--text-main)]">人際・情感互動</div>
                <p className="text-[var(--text-secondary)] leading-[1.78]">
                  {hex.relationshipGuidance}
                </p>
              </div>
            </div>
          </div>
        )}

        {section === "structure" && (
          <div className="space-y-3">
            <div className="text-xs text-[var(--text-muted)] leading-relaxed">
              由上而下（上爻 → 初爻）呈現本卦六爻象數結構。點擊任一爻右側按鈕可即時標記或取消「變爻」並查看【之卦】演變：
            </div>

            <div className="space-y-2">
              {[...report.lines].reverse().map((ln) => {
                const isMoving = movingMask[ln.idx];
                const sym = ln.bit === "1" ? "○" : "×";
                return (
                  <div
                    key={ln.line}
                    className={`rounded-xl p-3 border transition-colors ${
                      isMoving
                        ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                        : "surface-elevated border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        {/* Mini line bar */}
                        <div className="w-10 h-2 flex items-center justify-between shrink-0">
                          {ln.bit === "1" ? (
                            <span
                              className={`w-full h-full rounded-sm ${
                                isMoving ? "bg-[var(--accent-cinnabar)]" : "bg-[var(--accent-gold)]"
                              }`}
                            />
                          ) : (
                            <>
                              <span
                                className={`w-[42%] h-full rounded-sm ${
                                  isMoving ? "bg-[var(--accent-cinnabar)]" : "bg-[var(--text-main)]"
                                }`}
                              />
                              <span
                                className={`w-[42%] h-full rounded-sm ${
                                  isMoving ? "bg-[var(--accent-cinnabar)]" : "bg-[var(--text-main)]"
                                }`}
                              />
                            </>
                          )}
                        </div>
                        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                          {ln.zhouyiTitle}
                        </span>
                        {ln.isShi && <span className="pill-cinnabar text-[10px] px-1.5 py-0 font-bold">世爻</span>}
                        {ln.isYing && <span className="pill-indigo text-[10px] px-1.5 py-0 font-bold">應爻</span>}
                        {ln.isZhongZheng ? (
                          <span className="pill-jade text-[10px] px-1.5 py-0 font-bold">中正</span>
                        ) : (
                          <>
                            {ln.isDeZhong && <span className="pill-gold text-[10px] px-1.5 py-0 font-semibold">得中</span>}
                            <span
                              className={`text-[10px] px-1.5 py-0 rounded font-semibold ${
                                ln.isDangWei ? "pill-jade" : "tag-neutral"
                              }`}
                            >
                              {ln.isDangWei ? "當位" : "失位"}
                            </span>
                          </>
                        )}
                        <span
                          className={`text-[10px] px-1.5 py-0 rounded font-semibold ${
                            ln.hasZhengYing ? "pill-gold" : "tag-neutral"
                          }`}
                        >
                          {ln.hasZhengYing ? `正應第${ln.correspondsToLine}爻` : "無應"}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleMovingAt(ln.idx)}
                        className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold cursor-pointer ${
                          isMoving
                            ? "btn-imperial"
                            : "surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-cinnabar)]"
                        }`}
                      >
                        {isMoving ? `變爻 ${sym}` : "設為變爻"}
                      </button>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-[1.72] mt-1.5">
                      {ln.plainLineGuide}
                    </p>
                  </div>
                );
              })}
            </div>

            {movingTransform.movingLines.length > 0 && (
              <div className="editorial-callout callout-gold space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-bold text-[var(--text-main)]">
                    本卦 {hex.unicode} {hex.name} → 之卦 {movingTransform.transformedHex.unicode}{" "}
                    {movingTransform.transformedHex.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {onSendToLiuyao && (
                      <button
                        type="button"
                        onClick={() => {
                          onOpenChange(false);
                          onSendToLiuyao(hex.binary, movingMask);
                        }}
                        className="px-2 py-0.5 rounded pill-gold text-[10.5px] font-bold cursor-pointer"
                      >
                        帶入六爻納甲排盤
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectKingWen(movingTransform.transformedHex.kingWen)}
                      className="px-2 py-0.5 rounded btn-imperial text-[10.5px] font-semibold cursor-pointer"
                    >
                      跳轉詳讀之卦
                    </button>
                  </div>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {movingTransform.zhuxiRuleGuidance}
                </p>
              </div>
            )}
          </div>
        )}

        {section === "transforms" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {transforms.map((t) => (
              <button
                key={t.role}
                type="button"
                onClick={() => onSelectKingWen(t.kingWen)}
                className="surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl p-3.5 text-left space-y-1.5 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold tone-gold">
                    {t.role} · {t.roleTag}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                    第 {t.kingWen} 卦
                  </span>
                </div>
                <div className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                  {getHexagramByKingWen(t.kingWen).unicode} {t.name}
                  <span className="text-xs font-normal text-[var(--text-muted)] ml-1.5">
                    （{t.upperTrigram}上 {t.lowerTrigram}下）
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-[1.72]">
                  {t.plainMeaning}
                </p>
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                  {t.perspectiveTip}
                </p>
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
      ICHING_64_LIST.filter((h) => h.palace === trigram.key).map((h) => ({
        hex: h,
        meta: analyzeHexagramStructure(h.kingWen).jingFang,
      })).sort((a, b) => a.meta.rankIndex - b.meta.rankIndex),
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
      <div className="p-4 sm:p-5 space-y-4 text-xs sm:text-[13px]">
        <div className="editorial-callout callout-gold font-serif-editorial leading-[1.85]">
          <strong className="tone-gold mr-1.5">《周易・說卦傳》原典：</strong>
          {trigram.shuoGuaQuote}
        </div>

        <p className="text-[var(--text-secondary)] leading-[1.82]">{trigram.plainGuide}</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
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
              className="surface-elevated rounded-xl p-2.5 border border-[var(--border-subtle)]"
            >
              <div className="text-[10px] text-[var(--text-muted)]">{k}</div>
              <div className="font-bold text-[var(--text-main)] mt-0.5">{v}</div>
            </div>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="font-bold text-[var(--text-main)]">現代生活與職場類象</div>
          <div className="flex flex-wrap gap-1.5">
            {trigram.imageryList.map((img) => (
              <span
                key={img}
                className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${EL_PILL[trigram.element]}`}
              >
                {img}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[var(--text-main)]">
              京房「{trigram.key}宮」所屬八卦（本宮 → 一世～五世 → 遊魂 → 歸魂）
            </span>
            <span className="text-[10.5px] text-[var(--text-muted)]">點擊詳讀原典</span>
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
                className="surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl p-2.5 text-left cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
                  <span>{meta.rankName}</span>
                  <span>#{hex.kingWen}</span>
                </div>
                <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] mt-0.5">
                  {hex.unicode} {hex.name}
                </div>
                <div className="text-[10px] tone-gold mt-0.5">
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
  onApplySixLines: (slots: SixLineSlot[], movingMask: boolean[], baseHex: HexagramClassicEntry) => void;
}) {
  const [tab, setTab] = useState<"coins" | "zhuxi">(initialTab);
  const [tossedLines, setTossedLines] = useState<CoinTossLineResult[]>([]);

  // Keep synced when modal opens with a specific mode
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
      <div className="p-4 sm:p-5 space-y-4">
        <div className="inline-flex p-1 rounded-xl segmented-track gap-1 text-xs">
          <button
            type="button"
            onClick={() => setTab("coins")}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
              tab === "coins" ? "btn-imperial" : "text-[var(--text-muted)]"
            }`}
          >
            三錢電子起卦
          </button>
          <button
            type="button"
            onClick={() => setTab("zhuxi")}
            className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
              tab === "zhuxi" ? "btn-imperial" : "text-[var(--text-muted)]"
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
                className="px-3.5 py-2 rounded-xl btn-imperial text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {tossedLines.length < 6
                  ? `擲第 ${tossedLines.length + 1} 爻（三枚銅錢）`
                  : "六爻已起畢"}
              </button>
              <button
                type="button"
                onClick={handleTossAll}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl pill-gold text-xs font-bold cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                一鍵起滿六爻
              </button>
              {tossedLines.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTossedLines([])}
                  className="px-2.5 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs font-semibold cursor-pointer"
                >
                  清空重擲
                </button>
              )}
            </div>

            {/* 6-line progress display (top-to-bottom 上爻 -> 初爻) */}
            <div className="space-y-1.5">
              {[5, 4, 3, 2, 1, 0].map((idx) => {
                const res = tossedLines[idx];
                const posNames = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
                return (
                  <div
                    key={idx}
                    className={`rounded-xl px-3 py-2 border flex items-center justify-between gap-2 text-xs ${
                      res?.isMoving
                        ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                        : "surface-elevated border-[var(--border-subtle)]"
                    }`}
                  >
                    <span className="font-bold text-[var(--text-main)] w-12">{posNames[idx]}</span>
                    {res ? (
                      <>
                        <div className="flex items-center gap-1 font-mono text-[11px]">
                          {res.coins.map((c, ci) => (
                            <span
                              key={ci}
                              className={`px-1.5 py-0.5 rounded ${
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
                      <span className="text-[var(--text-muted)] flex-1 text-right">待擲...</span>
                    )}
                  </div>
                );
              })}
            </div>

            {completeTransform && (
              <div className="surface-card rounded-xl p-3.5 border border-[var(--accent-gold)] space-y-2.5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-serif-editorial font-bold text-sm">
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
                  <span className="pill-cinnabar text-[10.5px] px-2 py-0.5 font-semibold">
                    {completeTransform.zhuxiRuleTitle}
                  </span>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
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
                  className="w-full py-2 rounded-xl btn-imperial text-xs font-bold cursor-pointer"
                >
                  套用此六爻與變爻至典籍與紀錄面板
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <p className="text-[var(--text-secondary)] leading-relaxed">
              當六爻中出現多條變爻時，南宋朱熹於《易學啟蒙》整理出最通用的「0～6 爻變占斷法」，系統會依據你標記的變爻條數自動套用對應口訣：
            </p>
            <div className="space-y-2">
              {ZHUXI_MOVING_RULES_TABLE.map((row) => (
                <div
                  key={row.count}
                  className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-bold tone-cinnabar">
                      {row.count}（{row.title}）
                    </span>
                    <span className="pill-gold text-[10.5px] px-2 py-0.5 font-semibold">
                      斷卦重心：{row.primaryFocus}
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{row.plainNote}</p>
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
      <div className="p-4 sm:p-5 space-y-4 text-xs sm:text-[13px]">
        <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
          <div className="text-[11px] font-mono text-[var(--text-muted)]">{result.formulaNote}</div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${TONE_PILL[result.overallTone]}`}>
              總體走勢：{result.overallTrendLabel}
            </span>
            <span className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${TONE_PILL[result.tiSeasonStrength.tone]}`}>
              {result.tiSeasonStrength.seasonLabel} · 體卦呈「{result.tiSeasonStrength.status}」
            </span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed pt-1">
            {result.tiSeasonStrength.summary}
          </p>
        </div>

        <div className="editorial-callout callout-gold leading-[1.85]">
          {result.overallSynthesis}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {[
            result.stages.initial,
            result.stages.middleTi,
            result.stages.middleYong,
            result.stages.final,
          ].map((st) => (
            <div
              key={st.stageLabel}
              className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--text-main)]">{st.stageLabel}</span>
                <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-bold ${TONE_PILL[st.tone]}`}>
                  {st.relationZh}
                </span>
              </div>
              <div className="text-[11px] tone-gold font-semibold">
                {st.targetTrigram.unicode} {st.targetTrigram.key}（{st.targetTrigram.element}）·{" "}
                {st.classicVerdict}
              </div>
              <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
                {st.plainExplain}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
          <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 tone-gold" />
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
                className="surface-elevated hover:border-[var(--accent-gold)] border border-[var(--border-subtle)] rounded-xl p-2.5 text-center cursor-pointer transition-colors"
              >
                <div className="text-[10px] text-[var(--text-muted)]">{label}</div>
                <div className="text-xl tone-gold my-0.5">{h.unicode}</div>
                <div className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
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
