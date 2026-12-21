"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, ChevronUp, Clock, LayoutGrid, Layers, Sparkles, Table2 } from "lucide-react";
import type { BaziResult } from "@/lib/types";
import { PILLAR_LIFE_STAGE, TEN_GOD_PLAIN } from "@/lib/plainGuides";
import { TermExplain } from "@/components/common/TermExplain";
import {
  EL_COLOR,
  getPillarShenShaList,
  getShenShaDotColor,
  getShenShaToneClass,
} from "./baziHelpers";

export function BaziPillarMatrixSection({
  bazi,
  expandAllPillarShenSha,
  onToggleExpandAllShenSha,
  onExpandAllShenSha,
}: {
  bazi: BaziResult;
  expandAllPillarShenSha: boolean;
  onToggleExpandAllShenSha: () => void;
  onExpandAllShenSha: () => void;
}) {
  const { trueSolar } = bazi;
  const [pillarViewMode, setPillarViewMode] = useState<"classical" | "cards">("classical");
  const [showHourCalibration, setShowHourCalibration] = useState<boolean>(
    Boolean(bazi.adjacentHourAudit?.isBoundarySensitive || bazi.hourPillarExcluded)
  );
  const sanYuanCols = (bazi.threePillarsExtra || []).filter((e) => e.label !== "胎息");

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
            <Layers className="w-4 h-4 tone-cinnabar" />
            四柱八字詳盤（藏干權重・星運自坐・柱內神煞）
          </h3>
          <div className="text-[11.5px] text-[var(--text-muted)] mt-0.5">
            經度修正 {trueSolar.longitudeOffsetMin >= 0 ? "+" : ""}
            {trueSolar.longitudeOffsetMin}m ｜ 天文均時差{" "}
            {trueSolar.equationOfTimeMin >= 0 ? "+" : ""}
            {trueSolar.equationOfTimeMin}m ｜ {trueSolar.shichenName}
            {bazi.startLuckInfo ? ` ｜ ${bazi.startLuckInfo.direction}` : ""}
          </div>
        </div>
        <div className="inline-flex items-center p-1 rounded-[3px] surface-card border border-[var(--border-subtle)] text-[11.5px]">
          <button
            type="button"
            onClick={() => setPillarViewMode("classical")}
            className={`px-2.5 py-1 rounded-[4px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer ${
              pillarViewMode === "classical"
                ? "pill-cinnabar "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Table2 className="w-3 h-3" />
            古法排盤總表
          </button>
          <button
            type="button"
            onClick={() => setPillarViewMode("cards")}
            className={`px-2.5 py-1 rounded-[4px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer ${
              pillarViewMode === "cards"
                ? "pill-cinnabar "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <LayoutGrid className="w-3 h-3" />
            精批卡片
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {pillarViewMode === "classical" ? (
          <m.div
            key="view-classical"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="antique-frame rounded-[3px] p-3 sm:p-4 space-y-3"
          >
            {/* Crisp Sub-Toolbar: Mobile Scroll Hint + ShenSha Expand/Collapse All */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
              <div className="flex items-center gap-2 flex-wrap text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-jade)]" />
                  吉神護佑
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
                  動能魅力
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent-cinnabar)]" />
                  張力提醒
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {bazi.pillars.some((p) => getPillarShenShaList(p, bazi).length > 3) && (
                  <button
                    type="button"
                    onClick={onToggleExpandAllShenSha}
                    className={`px-2.5 py-1 rounded-[4px] text-xs font-bold cursor-pointer transition-all border ${
                      expandAllPillarShenSha
                        ? "pill-gold border-current"
                        : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {expandAllPillarShenSha ? "精簡顯示神煞（每柱 3 顆）" : "展開全部柱內神煞"}
                  </button>
                )}
                <a
                  href="#bazi-shensha-encyclopedia"
                  className="px-2.5 py-1 rounded-[4px] surface-elevated border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
                >
                  56 神煞辨證 ↓
                </a>
              </div>
            </div>

            {/* Fixed-Layout Zero-Warp Classical Four-Pillar Table */}
            <div className="sm:hidden text-[11.5px] text-[var(--text-muted)] text-right mb-1">左右滑動檢視完整四柱矩陣</div>
          <div className="overflow-x-auto mobile-scroll-x rounded-[3px] border border-[var(--border-subtle)] surface-card">
              <table className="w-full min-w-[740px] table-fixed text-center border-collapse text-xs">
                <colgroup>
                  <col className="w-[86px]" />
                  {bazi.pillars.map((p) => (
                    <col key={`col-${p.label}`} className="w-[15.2%]" />
                  ))}
                  {sanYuanCols.map((ep) => (
                    <col key={`col-${ep.label}`} className="w-[10.2%]" />
                  ))}
                </colgroup>
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/70 text-[11.5px] text-[var(--text-muted)]">
                    <th className="py-2.5 px-2.5 text-left font-bold sticky left-0 z-10 bg-[var(--bg-card-elevated)] border-r border-[var(--border-subtle)]/70">
                      排盤項目
                    </th>
                    {bazi.pillars.map((p) => {
                      const isDay = p.label === "日柱";
                      return (
                        <th
                          key={p.label}
                          className={`py-2.5 px-1.5 font-serif-editorial ${
                            isDay
                              ? "bg-[var(--accent-cinnabar)]/8 border-x border-[var(--accent-cinnabar)]/25"
                              : ""
                          }`}
                        >
                          <div
                            className={`font-bold text-xs ${
                              isDay ? "tone-cinnabar" : "text-[var(--text-main)]"
                            }`}
                          >
                            {p.label}
                            {isDay ? " ★" : ""}
                          </div>
                          <div className="text-xs font-sans font-normal text-[var(--text-muted)] mt-0.5">
                            {PILLAR_LIFE_STAGE[p.label]?.age || ""}
                          </div>
                        </th>
                      );
                    })}
                    {sanYuanCols.map((ep, sIdx) => (
                      <th
                        key={ep.label}
                        className={`py-2.5 px-1 font-serif-editorial ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        <div className="font-bold text-xs tone-gold">{ep.label}</div>
                        <div className="text-xs font-sans font-normal text-[var(--text-muted)] mt-0.5">
                          三垣
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/65">
                  <tr>
                    <td className="py-2 px-2.5 text-left text-[11.5px] font-semibold text-[var(--text-muted)] sticky left-0 z-10 bg-[var(--bg-card)] border-r border-[var(--border-subtle)]/70">
                      主星十神
                    </td>
                    {bazi.pillars.map((p) => (
                      <td
                        key={p.label}
                        className={`py-2 px-1.5 ${
                          p.label === "日柱"
                            ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                            : ""
                        }`}
                      >
                        <span
                          className={`inline-block whitespace-nowrap px-2 py-0.5 rounded-md font-bold text-[11.5px] ${
                            p.label === "日柱" ? "pill-cinnabar" : "pill-gold"
                          }`}
                        >
                          {p.tenGod}
                        </span>
                      </td>
                    ))}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-2 px-1 text-[11.5px] text-[var(--text-muted)] ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        先後天
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2.5 text-left text-[11.5px] font-semibold text-[var(--text-muted)] sticky left-0 z-10 bg-[var(--bg-card)] border-r border-[var(--border-subtle)]/70">
                      天干
                    </td>
                    {bazi.pillars.map((p) => (
                      <td
                        key={p.label}
                        className={`py-2.5 px-1.5 ${
                          p.label === "日柱"
                            ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                            : ""
                        }`}
                      >
                        <div className="inline-flex flex-col items-center gap-0.5">
                          <span
                            className={`inline-flex items-center justify-center w-10 h-10 rounded-[3px] font-serif-editorial text-xl font-bold  ${EL_COLOR[p.ganElement]}`}
                          >
                            {p.gan}
                          </span>
                          <span className="text-xs font-medium text-[var(--text-muted)]">
                            {p.ganElement}
                          </span>
                        </div>
                      </td>
                    ))}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-2.5 px-1 font-serif-editorial text-lg font-bold text-[var(--text-main)] ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        {ep.ganZhi[0]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 px-2.5 text-left text-[11.5px] font-semibold text-[var(--text-muted)] sticky left-0 z-10 bg-[var(--bg-card)] border-r border-[var(--border-subtle)]/70">
                      地支
                    </td>
                    {bazi.pillars.map((p) => (
                      <td
                        key={p.label}
                        className={`py-2.5 px-1.5 ${
                          p.label === "日柱"
                            ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                            : ""
                        }`}
                      >
                        <div className="inline-flex flex-col items-center gap-0.5">
                          <span
                            className={`inline-flex items-center justify-center w-10 h-10 rounded-[3px] font-serif-editorial text-xl font-bold  ${EL_COLOR[p.zhiElement]}`}
                          >
                            {p.zhi}
                          </span>
                          <span className="text-xs font-medium text-[var(--text-muted)]">
                            {p.zhiElement}
                          </span>
                        </div>
                      </td>
                    ))}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-2.5 px-1 font-serif-editorial text-lg font-bold text-[var(--text-main)] ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        {ep.ganZhi[1]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 px-2.5 text-left text-[11.5px] font-semibold text-[var(--text-muted)] sticky left-0 z-10 bg-[var(--bg-card)] border-r border-[var(--border-subtle)]/70 align-top">
                      藏干副星
                    </td>
                    {bazi.pillars.map((p) => (
                      <td
                        key={p.label}
                        className={`py-2 px-1.5 align-top ${
                          p.label === "日柱"
                            ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                            : ""
                        }`}
                      >
                        <div className="flex flex-col gap-1 items-center">
                          {p.hiddenStems.map((h) => (
                            <span
                              key={`${h.gan}-${h.tenGod}`}
                              className="text-xs leading-tight whitespace-nowrap"
                            >
                              <strong className="text-[var(--text-main)]">{h.gan}</strong>
                              <span className="text-[var(--text-muted)] ml-0.5">{h.tenGod}</span>
                              {h.weightPct && (
                                <span className="font-mono text-xs tone-gold ml-0.5">{h.weightPct}%</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-2 px-1 text-[11.5px] text-[var(--text-muted)] ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        —
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 px-2.5 text-left text-[11.5px] font-semibold text-[var(--text-muted)] sticky left-0 z-10 bg-[var(--bg-card)] border-r border-[var(--border-subtle)]/70">
                      星運 / 自坐
                    </td>
                    {bazi.pillars.map((p) => (
                      <td
                        key={p.label}
                        className={`py-2 px-1 text-[11.5px] font-medium whitespace-nowrap ${
                          p.label === "日柱"
                            ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                            : ""
                        }`}
                      >
                        {p.lifeStage}
                        <span className="text-[var(--text-muted)]"> / {p.selfLifeStage || "—"}</span>
                      </td>
                    ))}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-2 px-1 text-[11.5px] text-[var(--text-muted)] ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        歸宿
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 px-2.5 text-left text-[11.5px] font-semibold text-[var(--text-muted)] sticky left-0 z-10 bg-[var(--bg-card)] border-r border-[var(--border-subtle)]/70">
                      納音
                    </td>
                    {bazi.pillars.map((p) => (
                      <td
                        key={p.label}
                        className={`py-2 px-1 text-[11.5px] whitespace-nowrap ${
                          p.label === "日柱"
                            ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                            : ""
                        }`}
                      >
                        {p.naYin}
                      </td>
                    ))}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-2 px-1 text-xs tone-gold whitespace-nowrap ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        {ep.naYin}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2 px-2.5 text-left text-[11.5px] font-semibold text-[var(--text-muted)] sticky left-0 z-10 bg-[var(--bg-card)] border-r border-[var(--border-subtle)]/70">
                      旬空
                    </td>
                    {bazi.pillars.map((p) => (
                      <td
                        key={p.label}
                        className={`py-2 px-1 font-mono text-[11.5px] text-[var(--text-muted)] ${
                          p.label === "日柱"
                            ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                            : ""
                        }`}
                      >
                        {p.kongWang}
                      </td>
                    ))}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-2 px-1 text-[11.5px] text-[var(--text-muted)] ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        —
                      </td>
                    ))}
                  </tr>
                  {/* Redesigned Zero-Warp Per-Pillar ShenSha Row: Clean Vertical Stack + Smart Collapse */}
                  <tr className="bg-[var(--bg-card-elevated)]/45">
                    <td className="py-3 px-2.5 text-left text-[11.5px] font-bold tone-cinnabar align-top sticky left-0 z-10 bg-[var(--bg-card-elevated)] border-r border-[var(--border-subtle)]/70">
                      <div>柱內神煞</div>
                      <div className="text-xs font-normal text-[var(--text-muted)] mt-0.5">
                        點擊看原典
                      </div>
                    </td>
                    {bazi.pillars.map((p) => {
                      const pStars = getPillarShenShaList(p, bazi);
                      const visibleStars = expandAllPillarShenSha ? pStars : pStars.slice(0, 3);
                      const hiddenCount = Math.max(0, pStars.length - visibleStars.length);
                      return (
                        <td
                          key={p.label}
                          className={`py-2.5 px-1.5 align-top ${
                            p.label === "日柱"
                              ? "bg-[var(--accent-cinnabar)]/5 border-x border-[var(--accent-cinnabar)]/20"
                              : ""
                          }`}
                        >
                          <div className="flex flex-col items-center gap-1">
                            {visibleStars.length > 0 ? (
                              <>
                                {visibleStars.map((ss) => (
                                  <span
                                    key={ss}
                                    className={`w-full max-w-[96px] inline-flex items-center justify-center gap-1 text-[11.5px] px-1.5 py-0.5 rounded-md font-bold whitespace-nowrap truncate border border-transparent ${getShenShaToneClass(ss)}`}
                                  >
                                    <span
                                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${getShenShaDotColor(ss)}`}
                                    />
                                    <TermExplain term={ss} label={ss} className="font-bold truncate" />
                                  </span>
                                ))}
                                {hiddenCount > 0 && (
                                  <button
                                    type="button"
                                    onClick={onExpandAllShenSha}
                                    className="w-full max-w-[96px] py-0.5 rounded-md text-[11.5px] font-bold text-[var(--text-muted)] hover:text-[var(--text-main)] surface-card border border-dashed border-[var(--border-strong)]/80 hover:border-[var(--accent-gold)] cursor-pointer transition-colors whitespace-nowrap"
                                  >
                                    +{hiddenCount} 顆展開 ▾
                                  </button>
                                )}
                              </>
                            ) : (
                              <span className="text-[11.5px] text-[var(--text-muted)] py-1">清純無雜</span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                    {sanYuanCols.map((ep, sIdx) => (
                      <td
                        key={ep.label}
                        className={`py-3 px-1 text-[11.5px] text-[var(--text-muted)] align-top whitespace-nowrap ${
                          sIdx === 0 ? "border-l border-[var(--border-strong)]/70" : ""
                        }`}
                      >
                        參看四柱
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
              <span>每柱預設依「吉神 → 動能 → 警醒」優先顯示核心 3 顆，確保盤面嚴謹對齊不跑版。</span>
              <span>點選任一神煞可看白話詳解，或展開全部檢視。</span>
            </div>
          </m.div>
        ) : (
          <m.div
            key="view-cards"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 items-stretch"
          >
            {bazi.pillars.map((p, idx) => {
              const isDay = p.label === "日柱";
              const pStars = getPillarShenShaList(p, bazi);
              const visibleCardStars = expandAllPillarShenSha ? pStars : pStars.slice(0, 4);
              const hiddenCardCount = Math.max(0, pStars.length - visibleCardStars.length);
              return (
                <m.div
                  key={p.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, delay: idx * 0.045 }}
                  className={`surface-card rounded-[3px] p-3.5 sm:p-4 flex flex-col justify-between gap-3 h-full card-interactive relative overflow-hidden ${
                    isDay ? "border-[var(--accent-cinnabar)]/70 ring-1 ring-[var(--accent-cinnabar)]/20" : ""
                  }`}
                >
                  {isDay && (
                    <span className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-[var(--accent-cinnabar)]" />
                  )}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <div>
                        <span className={`text-xs font-bold ${isDay ? "tone-cinnabar" : ""}`}>
                          {p.label}
                          {isDay ? " ★" : ""}
                        </span>
                        <span className="ml-1.5 text-[11.5px] text-[var(--text-muted)]">
                          {PILLAR_LIFE_STAGE[p.label]?.age}
                        </span>
                      </div>
                      <span
                        className={`text-[11.5px] px-2 py-0.5 rounded-md font-bold whitespace-nowrap ${
                          isDay ? "pill-cinnabar" : "pill-gold"
                        }`}
                      >
                        {p.tenGod}
                      </span>
                    </div>

                    <div className="text-[11.5px] text-[var(--text-muted)] leading-snug">
                      {PILLAR_LIFE_STAGE[p.label]?.represents}
                    </div>

                    <div className="flex items-center justify-center gap-2.5 py-1">
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[3px] border flex flex-col items-center justify-center  ${EL_COLOR[p.ganElement]}`}
                      >
                        <span className="font-serif-editorial text-xl sm:text-2xl font-bold leading-none">
                          {p.gan}
                        </span>
                        <span className="text-[11.5px] mt-1 opacity-85">{p.ganElement}</span>
                      </div>
                      <div
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-[3px] border flex flex-col items-center justify-center  ${EL_COLOR[p.zhiElement]}`}
                      >
                        <span className="font-serif-editorial text-xl sm:text-2xl font-bold leading-none">
                          {p.zhi}
                        </span>
                        <span className="text-[11.5px] mt-1 opacity-85">{p.zhiElement}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-[11.5px] border-t border-[var(--border-subtle)] pt-2.5">
                      <div className="space-y-1">
                        <span className="text-[11.5px] text-[var(--text-muted)]">地支藏干（本／中／餘氣）</span>
                        <div className="flex flex-wrap gap-1">
                          {p.hiddenStems.map((h) => (
                            <span
                              key={`${h.gan}-${h.tenGod}`}
                              className="text-[11.5px] px-1.5 py-[1px] rounded surface-elevated font-medium inline-flex items-center gap-0.5 whitespace-nowrap"
                            >
                              <strong className="text-[var(--text-main)]">{h.gan}</strong>
                              <span className="text-[var(--text-muted)]">({h.tenGod})</span>
                              {h.weightPct && (
                                <span className="font-mono text-xs tone-gold">{h.weightPct}%</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex justify-between gap-1">
                        <span className="text-[var(--text-muted)] shrink-0">星運・自坐</span>
                        <span className="text-right font-medium whitespace-nowrap">
                          {p.lifeStage}
                          {p.selfLifeStage ? ` / 自坐${p.selfLifeStage}` : ""}
                        </span>
                      </div>
                      <div className="flex justify-between gap-1">
                        <span className="text-[var(--text-muted)] shrink-0">納音・旬空</span>
                        <span className="text-right font-mono text-xs whitespace-nowrap">
                          {p.naYin}・{p.kongWang}
                        </span>
                      </div>
                    </div>

                    {/* Equal-Rhythm Per-Pillar ShenSha Tray (2-col clean grid + smart expand) */}
                    <div className="rounded-[3px] p-2.5 surface-elevated border border-[var(--border-subtle)]/80 space-y-1.5">
                      <div className="text-[11.5px] font-bold tone-cinnabar flex items-center justify-between">
                        <span>柱內神煞</span>
                        <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                          共 {pStars.length} 顆
                        </span>
                      </div>
                      {visibleCardStars.length > 0 ? (
                        <div className="space-y-1.5">
                          <div className="grid grid-cols-2 gap-1">
                            {visibleCardStars.map((ss) => (
                              <span
                                key={ss}
                                className={`inline-flex items-center justify-center gap-1 text-xs px-1.5 py-0.5 rounded-md font-bold whitespace-nowrap truncate ${getShenShaToneClass(ss)}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${getShenShaDotColor(ss)}`} />
                                <TermExplain term={ss} label={ss} className="font-bold truncate" />
                              </span>
                            ))}
                          </div>
                          {hiddenCardCount > 0 && (
                            <button
                              type="button"
                              onClick={onExpandAllShenSha}
                              className="w-full py-0.5 rounded-md text-[11.5px] font-bold text-[var(--text-muted)] hover:text-[var(--text-main)] surface-card border border-dashed border-[var(--border-strong)]/80 hover:border-[var(--accent-gold)] cursor-pointer transition-colors"
                            >
                              展開其餘 +{hiddenCardCount} 顆神煞 ▾
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-[11.5px] text-[var(--text-muted)] block">
                          清純無雜煞，以正格十神論斷
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--border-subtle)]/60 text-xs text-[var(--text-muted)] leading-snug">
                    <strong className="tone-gold">{p.tenGod}白話：</strong>
                    {TEN_GOD_PLAIN[p.tenGod] || "主導此階段互動能量"}
                  </div>
                </m.div>
              );
            })}
          </m.div>
        )}
      </AnimatePresence>

      {/* Three-Yuan Extra Pillars (胎元・胎息・命宮・身宮) + MangPai Work Mechanics */}
      {(bazi.threePillarsExtra || bazi.mangPaiWork) && (
        <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3.5 border border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 tone-gold" />
              三垣歸宿（胎元・胎息・命宮・身宮）× 盲派做功機制
            </div>
            {/* Plain-Language 12 Life Stages x Day XunKong x ShenGong Guide */}
          {(() => {
            const stagePlainMap: Record<string, string> = {
              長生: "剛起跑的生長能量，學習快、適應力強，適合持續開拓新領域",
              沐浴: "敏感直覺與表現欲並存，重視生活美感，記得替情緒留緩衝空間",
              冠帶: "重視體面與專業規格，一步步建立社會認同與個人招牌",
              臨官: "實幹與獨立擔當並重，適合靠真本事在專業位置上站穩腳跟",
              帝旺: "自主意識與推進力處於高點，敢扛責任，但也最需練習適度放權",
              衰: "外放銳氣轉為沉穩內斂，重穩定、懂留餘地，擅長長線經營",
              病: "心思細膩、對細節與趨勢敏感，很適合策劃、研究或照顧型角色",
              死: "專注力深、不喜表面應酬，容易在單一深度專業裡鑽研出門道",
              墓: "能量傾向收藏、盤點與累積資源，默默把底倉做厚最有安全感",
              絕: "不愛墨守成規，遇到瓶頸常能乾脆歸零重開，換賽道反而更亮眼",
              胎: "點子與想像力豐富，構想力強，搭配落地節點就能把靈感變現",
              養: "重視安全感與循序漸進，先把基礎養厚再出手，後勁最穩",
            };
            const dayStage = bazi.pillars[2]?.lifeStage || "";
            const dayStagePlain = stagePlainMap[dayStage] || "能量自成節奏，順應自身步調最省力";
            const xkList: string[] = bazi.dayXunKong ? [...bazi.dayXunKong] : [];
            const hitPillars = bazi.pillars
              .filter((pl, idx) => idx !== 2 && xkList.includes(pl.zhi))
              .map((pl) => `${pl.label}(${pl.zhi})`);
            const shenCol = (bazi.threePillarsExtra || []).find((e) => e.label === "身宮");
            return (
              <div className="reading-well rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-2 text-[12px] leading-[1.78] text-[var(--text-secondary)]">
                <div className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                  白話讀懂：日柱十二長生 × 旬空（空亡）× 身宮
                </div>
                <p>
                  <strong className="font-semibold text-[var(--text-main)]">
                    日柱十二長生【{dayStage || "—"}】：
                  </strong>
                  {dayStagePlain}。
                </p>
                <p>
                  <strong className="font-semibold text-[var(--text-main)]">
                    日柱旬空【{xkList.length > 0 ? xkList.join("、") : "無"}】：
                  </strong>
                  {hitPillars.length > 0
                    ? `原局 ${hitPillars.join("、")} 落空亡——「空」不是沒有，而是該生活領域較不按傳統劇本走，容易經歷先放下執念、改用新方式重組後反而更順。`
                    : "你的原局年月時支均未直接落空，代表生活主軸偏向務實落地、按部就班累積即可見效。"}
                </p>
                {shenCol && (
                  <p>
                    <strong className="font-semibold text-[var(--text-main)]">
                      身宮【{shenCol.ganZhi}】：
                    </strong>
                    代表你中晚年越來越重視的生活重心與內在歸宿，可作為長期職涯與生活風格的參考座標。
                  </p>
                )}
              </div>
            );
          })()}

          {bazi.mangPaiWork && (
              <span className="text-[11.5px] px-2.5 py-0.5 rounded-full pill-gold font-bold">
                {bazi.mangPaiWork.primaryType}
              </span>
            )}
          </div>

          {bazi.threePillarsExtra && bazi.threePillarsExtra.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {bazi.threePillarsExtra.map((ep) => (
                <div
                  key={ep.label}
                  className="surface-elevated rounded-[3px] p-3 space-y-1 border border-[var(--border-subtle)]/70"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11.5px] font-bold tone-gold">{ep.label}</span>
                    <span className="text-[11.5px] text-[var(--text-muted)]">{ep.naYin}</span>
                  </div>
                  <div className="font-serif-editorial text-lg font-bold text-[var(--text-main)] leading-tight">
                    {ep.ganZhi}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-snug">{ep.role}</p>
                </div>
              ))}
            </div>
          )}

          {bazi.mangPaiWork && (
            <div className="rounded-[3px] px-3.5 py-2.5 surface-elevated text-xs leading-relaxed space-y-1.5 border-l-2 border-[var(--accent-cinnabar)]">
              <p className="text-[var(--text-main)]/92">
                <strong className="tone-cinnabar">盲派做功判讀：</strong>
                {bazi.mangPaiWork.mechanism}
              </p>
              {bazi.mangPaiWork.chuanAlerts.length > 0 && (
                <p className="text-[11.5px] text-[var(--text-muted)]">
                  <strong className="tone-gold">盲派六穿留意：</strong>
                  {bazi.mangPaiWork.chuanAlerts.join("；")}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* BaziQA v2.3.0: Late-Zi (23:00-23:59) Dual Day-Pillar Transparency Card (alternatives.day_kept_at_23h) */}
      {bazi.lateZiAlternative && (
        <div className="rounded-[3px] p-3.5 sm:p-4 surface-card border border-[var(--accent-cinnabar)]/45 space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-serif-editorial font-bold text-sm tone-cinnabar flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              晚子時（23:00–23:59）雙派日柱對照
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full pill-gold font-bold">
              子初／夜子雙口徑對照
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="surface-elevated rounded-[4px] p-2.5 border border-[var(--accent-jade)]/40">
              <div className="text-xs font-bold tone-jade">本盤採行・23:00 子初換日（Sect 1）</div>
              <div className="font-serif-editorial font-bold text-sm mt-0.5">
                日柱 {bazi.pillars[2]?.ganZhi}（{bazi.dayMaster.gan}{bazi.dayMaster.element}日主） · 時柱 {bazi.pillars[3]?.ganZhi}
              </div>
            </div>
            <div className="surface-elevated rounded-[4px] p-2.5 border border-[var(--border-subtle)]">
              <div className="text-xs font-bold tone-gold">對照參考・傳統夜子不換日（day_kept_at_23h）</div>
              <div className="font-serif-editorial font-bold text-sm mt-0.5">
                日柱 {bazi.lateZiAlternative.dayGanZhi}（{bazi.lateZiAlternative.dayMasterGan}{bazi.lateZiAlternative.dayMasterElement}日主） · 時柱 {bazi.lateZiAlternative.timeGanZhi}
              </div>
            </div>
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
            {bazi.lateZiAlternative.note}
          </p>
        </div>
      )}

      {/* BaziQA Boundary-Hour & Adjacent 3-Shichen Calibration Drawer */}
      {bazi.adjacentHourAudit && (
        <div className="rounded-[3px] surface-elevated border border-[var(--border-subtle)] overflow-hidden text-xs">
          <button
            type="button"
            onClick={() => setShowHourCalibration((v) => !v)}
            className="w-full px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 cursor-pointer hover:bg-[var(--bg-surface)]/50 transition-colors text-left"
          >
            <div className="flex items-center gap-2 flex-wrap">
              <Clock className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span className="font-bold text-[var(--text-main)]">
                時辰邊界校驗與鄰近三時辰對照
              </span>
              <span
                className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold ${
                  bazi.adjacentHourAudit.isBoundarySensitive ? "pill-cinnabar" : "pill-jade"
                }`}
              >
                {bazi.adjacentHourAudit.isBoundarySensitive
                  ? `邊界敏感（距交界 ${bazi.adjacentHourAudit.minutesToBoundary} 分）`
                  : `時柱穩定（距交界 ${bazi.adjacentHourAudit.minutesToBoundary} 分）`}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[11.5px] text-[var(--text-muted)]">
              {showHourCalibration ? "收合對照" : "展開早／本／晚三時辰"}
              {showHourCalibration ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </span>
          </button>

          {showHourCalibration && (
            <div className="px-3.5 pb-3.5 pt-1 space-y-2.5 border-t border-[var(--border-subtle)]/70">
              <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                {bazi.adjacentHourAudit.boundaryNote}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { ...bazi.adjacentHourAudit.prev, active: false },
                  { ...bazi.adjacentHourAudit.current, dayChanged: false, active: true },
                  { ...bazi.adjacentHourAudit.next, active: false },
                ].map((slot) => (
                  <div
                    key={slot.label}
                    className={`rounded-[4px] p-2.5 border space-y-1 ${
                      slot.active
                        ? "surface-card border-[var(--accent-gold)]/70"
                        : "surface-card/60 border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-xs">
                      <span className={slot.active ? "font-bold tone-gold" : "text-[var(--text-muted)] font-semibold"}>
                        {slot.label}（{slot.shichen}）
                      </span>
                      {slot.dayChanged && (
                        <span className="px-1.5 py-0.5 rounded pill-cinnabar text-[11.5px] font-bold">
                          跨日換柱
                        </span>
                      )}
                    </div>
                    <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                      時柱 {slot.hourGanZhi}
                      <span className="text-[11.5px] font-sans font-semibold text-[var(--text-muted)] ml-1.5">
                        {slot.hourTenGod}
                      </span>
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      日柱：{slot.dayGanZhi}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
