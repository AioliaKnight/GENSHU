"use client";

import React, { useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, Sparkles } from "lucide-react";
import {
  formatZhouyiLineTitle,
  type MovingLineTransformation,
} from "@/lib/data/iching64Hexagrams";
import {
  getHexagramYaoCi,
  getYongJiuYongLiu,
  type YaoTendencyTag,
} from "@/lib/data/iching384YaoCiDB";

interface ZhuXiMovingFocusCardProps {
  transform: MovingLineTransformation;
  /** Optional click handler to inspect either hexagram in full reading modal */
  onInspectHexagram?: (kingWen: number) => void;
  /** Compact mode for embedding inside Jing Fang LiuYao panel */
  compact?: boolean;
}

function tendencyBadgeClass(tag?: YaoTendencyTag): string {
  if (tag === "吉") {
    return "bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] border border-[var(--accent-brand)]/35";
  }
  if (tag === "凶") {
    return "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border border-[var(--accent-cinnabar)]/35";
  }
  return "bg-[var(--bg-card-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)]";
}

function MiniHexagramLines({
  binary,
  highlightLines,
  highlightTone,
}: {
  binary: string;
  highlightLines: number[];
  highlightTone: "cinnabar" | "gold";
}) {
  const hlSet = new Set(highlightLines);
  const rows = [5, 4, 3, 2, 1, 0];
  return (
    <div className="flex flex-col gap-1 w-14 shrink-0" aria-hidden="true">
      {rows.map((idx) => {
        const isYang = binary[idx] === "1";
        const isHl = hlSet.has(idx + 1);
        const color = isHl
          ? highlightTone === "cinnabar"
            ? "bg-[var(--accent-cinnabar)]"
            : "bg-[var(--accent-gold)]"
          : "bg-[var(--text-main)]/75";
        return (
          <div key={idx} className="h-[5px] flex items-center">
            {isYang ? (
              <div className={`w-full h-full rounded-[1px] ${color}`} />
            ) : (
              <div className="w-full h-full flex justify-between">
                <div className={`w-[43%] h-full rounded-[1px] ${color}`} />
                <div className={`w-[43%] h-full rounded-[1px] ${color}`} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function ZhuXiMovingFocusCard({
  transform,
  onInspectHexagram,
  compact = false,
}: ZhuXiMovingFocusCardProps) {
  const { baseHex, transformedHex, movingLines, staticLines, zhuxiFocus } = transform;
  const hasMoving = movingLines.length > 0;
  const [showAllBaseLines, setShowAllBaseLines] = useState(!compact);
  const [showAllChangedLines, setShowAllChangedLines] = useState(!compact);

  const baseYaoList = getHexagramYaoCi(baseHex.kingWen);
  const changedYaoList = getHexagramYaoCi(transformedHex.kingWen);
  const baseYong = getYongJiuYongLiu(baseHex.kingWen);

  const primaryLineLookup = new Map<string, "主看" | "次看">();
  for (const ref of zhuxiFocus.primaryRefs) {
    if (ref.kind === "爻辭" && ref.lineNumber) {
      primaryLineLookup.set(`${ref.source}-${ref.lineNumber}`, ref.role === "次看" ? "次看" : "主看");
    }
  }

  return (
    <div className="space-y-3">
      {/* 1. 本局朱熹 0-6 變爻斷卦焦點卡 */}
      <div className="rounded-xl border border-[var(--accent-gold)]/50 bg-[var(--bg-reading-well)] p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-main)]">
            <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0" />
            <span>
              {compact ? "周易本經・朱熹變爻對應斷辭" : "朱熹變占斷卦焦點（依 0～6 變爻自動取辭）"}
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold bg-[var(--accent-brand-bg)] text-[var(--accent-brand)] border border-[var(--accent-brand)]/35">
              主角：{zhuxiFocus.protagonist}
            </span>
            <span className="px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
              {movingLines.length} 個變爻
            </span>
          </div>
        </div>

        <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
          {zhuxiFocus.quickRule}
        </p>

        {/* Primary & Secondary Focused Clauses */}
        <div className="space-y-2">
          {zhuxiFocus.primaryRefs.map((ref, idx) => (
            <div
              key={`${ref.source}-${ref.label}-${idx}`}
              className={`rounded-lg p-3 border space-y-1 ${
                ref.role === "主看"
                  ? "bg-[var(--bg-card)] border-[var(--accent-cinnabar)]/45"
                  : "bg-[var(--bg-card)]/80 border-[var(--border-subtle)]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`px-1.5 py-0.5 rounded text-xs font-semibold ${
                      ref.role === "主看"
                        ? "bg-[var(--accent-cinnabar-bg)] tone-cinnabar"
                        : "bg-[var(--accent-gold-bg)] tone-gold"
                    }`}
                  >
                    {ref.role}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-main)]">{ref.label}</span>
                </div>
                {ref.tendencyTag && (
                  <span
                    className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${tendencyBadgeClass(
                      ref.tendencyTag
                    )}`}
                  >
                    判詞傾向：{ref.tendencyTag}
                  </span>
                )}
              </div>
              <p className="font-serif-editorial text-sm sm:text-[15px] font-semibold text-[var(--text-main)] leading-relaxed pt-0.5">
                {ref.originalText}
              </p>
              {(() => {
                if (ref.kind === "爻辭" && ref.lineNumber) {
                  const list = ref.source === "變卦" ? changedYaoList : baseYaoList;
                  const entry = list[ref.lineNumber - 1];
                  if (entry?.xiaoXiang) {
                    return (
                      <p className="font-serif-editorial text-[13px] tone-gold leading-[1.8]">
                        《小象》：{entry.xiaoXiang}
                      </p>
                    );
                  }
                }
                if ((ref.kind === "用九" || ref.kind === "用六") && baseYong?.xiaoXiang) {
                  return (
                    <p className="font-serif-editorial text-[13px] tone-gold leading-[1.8]">
                      《小象》：{baseYong.xiaoXiang}
                    </p>
                  );
                }
                return null;
              })()}
              {ref.plainHint && (
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                  {ref.plainHint}
                </p>
              )}
            </div>
          ))}

          {/* Auxiliary Reference (usually 變卦卦辭) */}
          {zhuxiFocus.auxiliaryRef && (
            <div className="rounded-lg p-2.5 bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] space-y-1">
              <div className="flex items-center gap-1.5 flex-wrap text-[length:var(--type-meta)]">
                <span className="px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                  輔助參考
                </span>
                <span className="font-semibold text-[var(--text-main)]">
                  {zhuxiFocus.auxiliaryRef.label}
                </span>
              </div>
              <p className="font-serif-editorial text-[13px] sm:text-[13px] text-[var(--text-main)] leading-[1.8]">
                {zhuxiFocus.auxiliaryRef.originalText}
              </p>
              {zhuxiFocus.auxiliaryRef.plainHint && (
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  {zhuxiFocus.auxiliaryRef.plainHint}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 2. 本卦 vs 變卦（之卦）雙卦並列對照（0 變爻顯示本卦完整六爻；1-6 變爻固定並列顯示本卦＋變卦） */}
      <div className={`grid grid-cols-1 ${hasMoving ? "lg:grid-cols-2" : ""} gap-3`}>
        {/* 左卡：本卦 */}
        <div
          className={`rounded-xl border p-3.5 space-y-2.5 bg-[var(--bg-card)] ${
            zhuxiFocus.protagonist !== "變卦"
              ? "border-[var(--accent-brand)]/45"
              : "border-[var(--border-subtle)]"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3 min-w-0">
              <MiniHexagramLines
                binary={baseHex.binary}
                highlightLines={movingLines}
                highlightTone="cinnabar"
              />
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]">
                    本卦
                  </span>
                  {zhuxiFocus.protagonist !== "變卦" && (
                    <span className="text-[length:var(--type-meta)] font-semibold text-[var(--accent-brand)]">
                      本局重心
                    </span>
                  )}
                </div>
                <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)] truncate">
                  {baseHex.unicode} 第 {baseHex.kingWen} 卦・{baseHex.name}
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  {baseHex.upperTrigram}上{baseHex.lowerTrigram}下・{baseHex.palace}宮
                </div>
              </div>
            </div>
            {onInspectHexagram && (
              <button
                type="button"
                onClick={() => onInspectHexagram(baseHex.kingWen)}
                className="px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--accent-brand)] cursor-pointer shrink-0"
              >
                詳讀本卦
              </button>
            )}
          </div>

          <div className="rounded-lg bg-[var(--bg-card-elevated)] p-2.5 text-xs space-y-1">
            <div className="font-serif-editorial font-semibold text-[var(--text-main)]">
              卦辭：{baseHex.guaCi}
            </div>
            <div className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              {baseHex.plainMeaning}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAllBaseLines((v) => !v)}
            className="w-full flex items-center justify-between text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] pt-0.5 cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
              本卦六爻原典爻辭（初爻～上爻{baseYong ? `・含${baseYong.title}` : ""}）
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform ${showAllBaseLines ? "rotate-180" : ""}`}
            />
          </button>

          {showAllBaseLines && (
            <div className="space-y-1.5 pt-1 border-t border-[var(--border-subtle)]/70">
              {baseYaoList.map((yao) => {
                const isMov = movingLines.includes(yao.line);
                const focusRole = primaryLineLookup.get(`本卦-${yao.line}`);
                const bit = (baseHex.binary[yao.line - 1] === "1" ? "1" : "0") as "1" | "0";
                const sym = bit === "1" ? "○" : "×";
                return (
                  <div
                    key={`base-yao-${yao.line}`}
                    className={`rounded-lg px-2.5 py-2 text-xs border transition-colors ${
                      focusRole
                        ? "bg-[var(--accent-cinnabar-bg)]/70 border-[var(--accent-cinnabar)]/50"
                        : isMov
                        ? "bg-[var(--bg-reading-well)] border-[var(--accent-cinnabar)]/30"
                        : "bg-[var(--bg-card-elevated)]/60 border-transparent"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                          第 {yao.line} 爻
                        </span>
                        {isMov && (
                          <span className="px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold bg-[var(--accent-cinnabar-bg)] tone-cinnabar">
                            變爻 {sym}
                          </span>
                        )}
                        {focusRole && (
                          <span className="px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold bg-[var(--accent-gold-bg)] tone-gold">
                            朱熹{focusRole}
                          </span>
                        )}
                      </div>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-medium ${tendencyBadgeClass(
                          yao.tendency
                        )}`}
                      >
                        {yao.tendency}
                      </span>
                    </div>
                    <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-relaxed">
                      {yao.text}
                    </p>
                  </div>
                );
              })}
              {baseYong && (
                <div
                  className={`rounded-lg px-2.5 py-2 text-xs border ${
                    movingLines.length === 6
                      ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/55"
                      : "bg-[var(--bg-card-elevated)]/60 border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-xs font-semibold tone-gold">{baseYong.title}（六爻全變特例）</span>
                  </div>
                  <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)]">
                    {baseYong.text}
                  </p>
                  <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">{baseYong.plainGuide}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 右卡：變卦（之卦）— 只要有 >= 1 條變爻即固定出現 */}
        {hasMoving && (
          <div
            className={`rounded-xl border p-3.5 space-y-2.5 bg-[var(--bg-card)] ${
              zhuxiFocus.protagonist === "變卦"
                ? "border-[var(--accent-gold)]/60"
                : "border-[var(--border-subtle)]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <MiniHexagramLines
                  binary={transformedHex.binary}
                  highlightLines={movingLines.length === 4 || movingLines.length === 5 ? staticLines : movingLines}
                  highlightTone={movingLines.length === 4 || movingLines.length === 5 ? "gold" : "cinnabar"}
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-[var(--accent-gold-bg)] tone-gold inline-flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />
                      變卦（之卦）
                    </span>
                    {zhuxiFocus.protagonist === "變卦" && (
                      <span className="text-[length:var(--type-meta)] font-semibold tone-gold">本局重心</span>
                    )}
                  </div>
                  <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)] truncate">
                    {transformedHex.unicode} 第 {transformedHex.kingWen} 卦・{transformedHex.name}
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    {transformedHex.upperTrigram}上{transformedHex.lowerTrigram}下・{transformedHex.palace}宮
                  </div>
                </div>
              </div>
              {onInspectHexagram && (
                <button
                  type="button"
                  onClick={() => onInspectHexagram(transformedHex.kingWen)}
                  className="px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--accent-gold)] cursor-pointer shrink-0"
                >
                  詳讀變卦
                </button>
              )}
            </div>

            <div className="rounded-lg bg-[var(--bg-card-elevated)] p-2.5 text-xs space-y-1">
              <div className="font-serif-editorial font-semibold text-[var(--text-main)]">
                卦辭：{transformedHex.guaCi}
              </div>
              <div className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                {transformedHex.plainMeaning}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAllChangedLines((v) => !v)}
              className="w-full flex items-center justify-between text-[length:var(--type-meta)] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] pt-0.5 cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 tone-gold" />
                變卦六爻原典爻辭（初爻～上爻）
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showAllChangedLines ? "rotate-180" : ""}`}
              />
            </button>

            {showAllChangedLines && (
              <div className="space-y-1.5 pt-1 border-t border-[var(--border-subtle)]/70">
                {changedYaoList.map((yao) => {
                  const isStatic = staticLines.includes(yao.line);
                  const focusRole = primaryLineLookup.get(`變卦-${yao.line}`);
                  const bit = (transformedHex.binary[yao.line - 1] === "1" ? "1" : "0") as "1" | "0";
                  const title = formatZhouyiLineTitle(yao.line - 1, bit);
                  return (
                    <div
                      key={`changed-yao-${yao.line}`}
                      className={`rounded-lg px-2.5 py-2 text-xs border transition-colors ${
                        focusRole
                          ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]/55"
                          : isStatic && (movingLines.length === 4 || movingLines.length === 5)
                          ? "bg-[var(--bg-reading-well)] border-[var(--accent-gold)]/35"
                          : "bg-[var(--bg-card-elevated)]/60 border-transparent"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-xs font-mono text-[var(--text-muted)]">
                            第 {yao.line} 爻・{title}
                          </span>
                          {isStatic && (movingLines.length === 4 || movingLines.length === 5) && (
                            <span className="px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold bg-[var(--accent-brand-bg)] text-[var(--accent-brand)]">
                              不變靜爻
                            </span>
                          )}
                          {focusRole && (
                            <span className="px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold bg-[var(--accent-gold-bg)] tone-gold">
                              朱熹{focusRole}
                            </span>
                          )}
                        </div>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-medium ${tendencyBadgeClass(
                            yao.tendency
                          )}`}
                        >
                          {yao.tendency}
                        </span>
                      </div>
                      <p className="font-serif-editorial text-[12.5px] text-[var(--text-main)] leading-relaxed">
                        {yao.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
