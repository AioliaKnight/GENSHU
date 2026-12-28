"use client";

import { findModernFengShuiTakashimaVedicInsights } from "@/lib/data/fengShuiShenTakashimaVedicModernDB";
import React, { useMemo, useState } from "react";
import { Compass, Home, Layers } from "lucide-react";
import { auditYangzhaiSanyao, computeDailyJianchuOfficer } from "@/lib/data/fengShuiXiejiSanyaoDB";
import {
  calculateBaZhaiMansions,
  calculateXuanKongHouseChart,
  MOUNTAINS_24,
  type TrigramHouse,
  type XuanKongPeriod,
} from "@/lib/engines/xuankongAndBazhaiEngine";

const TRIGRAM_HOUSES: { key: TrigramHouse; label: string }[] = [
  { key: "坎", label: "坐北朝南（坎宅）" },
  { key: "離", label: "坐南朝北（離宅）" },
  { key: "震", label: "坐東朝西（震宅）" },
  { key: "巽", label: "坐東南朝西北（巽宅）" },
  { key: "乾", label: "坐西北朝東南（乾宅）" },
  { key: "坤", label: "坐西南朝東北（坤宅）" },
  { key: "艮", label: "坐東北朝西南（艮宅）" },
  { key: "兌", label: "坐西朝東（兌宅）" },
];

export function XuanKongBaZhaiCard() {
  const [period, setPeriod] = useState<XuanKongPeriod>(9);
  const [facingMountain, setFacingMountain] = useState<string>("午");
  const [sittingTrigram, setSittingTrigram] = useState<TrigramHouse>("坎");

  const xuanKong = useMemo(
    () => calculateXuanKongHouseChart(period, facingMountain),
    [period, facingMountain]
  );
  const baZhai = useMemo(
    () => calculateBaZhaiMansions(sittingTrigram),
    [sittingTrigram]
  );
  const todayOfficer = useMemo(() => computeDailyJianchuOfficer(), []);
  const sanyaoAudit = useMemo(() => auditYangzhaiSanyao(sittingTrigram), [sittingTrigram]);

  const formPill =
    xuanKong.formationTone === "jade"
      ? "pill-jade"
      : xuanKong.formationTone === "cinnabar"
      ? "pill-cinnabar"
      : xuanKong.formationTone === "gold"
      ? "pill-gold"
      : "pill-indigo";

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-6">
      {/* Section 1: XuanKong Natal House Chart (山星 × 向星) */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Layers className="w-4 h-4 tone-gold" />
              <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                玄空飛星元運宅盤（運盤 × 山星 × 向星）
              </h3>
              <span className={`px-2.5 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold ${formPill}`}>
                {xuanKong.formation}
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">{xuanKong.formationSummary}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 text-xs w-full sm:w-auto">
            <div className="grid grid-cols-3 sm:inline-flex rounded-xl p-1 surface-elevated border border-[var(--border-subtle)] gap-1">
              {([7, 8, 9] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg font-bold cursor-pointer touch-manipulation active:scale-[0.98] transition-all ${
                    period === p
                      ? "pill-gold"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {p}運宅
                </button>
              ))}
            </div>

            <label className="flex sm:inline-flex items-center justify-between sm:justify-start gap-2 text-[var(--text-muted)] font-semibold w-full sm:w-auto">
              <span className="shrink-0">朝向二十四山：</span>
              <select
                value={facingMountain}
                onChange={(e) => setFacingMountain(e.target.value)}
                className="mingli-field min-h-[40px] flex-1 sm:flex-none px-2.5 py-1.5 rounded-xl font-bold"
              >
                {MOUNTAINS_24.map((m) => (
                  <option key={m.name} value={m.name}>
                    坐{m.opposite}向{m.name}（{m.yuanDragon}元龍）
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* 3x3 Lo Shu XuanKong Grid (Mobile-Optimized 360px+ Safe) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
          {xuanKong.palaces.map((cell) => {
            const borderCls =
              cell.tone === "jade"
                ? "border-[var(--accent-jade)]/50"
                : cell.tone === "cinnabar"
                ? "border-[var(--accent-cinnabar)]/45"
                : cell.tone === "gold"
                ? "border-[var(--accent-gold)]/55"
                : "border-[var(--border-subtle)]";
            return (
              <div
                key={cell.palaceNum}
                className={`rounded-xl p-2 sm:p-3 surface-elevated border ${borderCls} space-y-1.5 text-xs min-w-0 flex flex-col justify-between`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[length:var(--type-meta)] sm:text-xs min-w-0">
                  <span className="font-bold text-[var(--text-muted)] truncate">{cell.direction}</span>
                  {(cell.isSitting || cell.isFacing) && (
                    <div className="flex items-center gap-1 shrink-0">
                      {cell.isSitting && (
                        <span className="px-1.5 py-0.5 rounded pill-indigo font-semibold text-[length:var(--type-meta)] leading-none">
                          坐山
                        </span>
                      )}
                      {cell.isFacing && (
                        <span className="px-1.5 py-0.5 rounded pill-gold font-semibold text-[length:var(--type-meta)] leading-none">
                          朝向
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-3 text-center items-baseline font-mono pt-0.5 gap-0.5">
                  <span className="text-xs sm:text-sm font-semibold tone-jade" title="山星（人丁／健康）">
                    山{cell.mountainStar}
                  </span>
                  <span className="text-[length:var(--type-meta)] sm:text-xs text-[var(--text-muted)]" title="運盤星">
                    運{cell.baseStar}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold tone-gold" title="向星（財運／事業）">
                    向{cell.waterStar}
                  </span>
                </div>

                <p className="text-xs sm:text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug break-words">{cell.verdict}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: BaZhai Eight Mansions Wandering Stars (八宅遊年九星) */}
      <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Home className="w-4 h-4 tone-indigo" />
              <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
                八宅明鏡・遊年九星室別配對
              </h4>
              <span className="px-2 py-0.5 rounded-full pill-indigo text-xs font-semibold">
                {baZhai.houseGroup}
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">{baZhai.summary}</p>
          </div>

          <label className="flex sm:inline-flex items-center justify-between sm:justify-start gap-2 text-xs text-[var(--text-muted)] font-semibold w-full sm:w-auto">
            <span className="inline-flex items-center gap-1.5 shrink-0">
              <Compass className="w-3.5 h-3.5 tone-gold" />
              宅卦坐向：
            </span>
            <select
              value={sittingTrigram}
              onChange={(e) => setSittingTrigram(e.target.value as TrigramHouse)}
              className="mingli-field min-h-[40px] flex-1 sm:flex-none px-2.5 py-1.5 rounded-xl font-bold"
            >
              {TRIGRAM_HOUSES.map((h) => (
                <option key={h.key} value={h.key}>
                  {h.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          {baZhai.sectors.map((sec) => (
            <div
              key={sec.trigram}
              className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-bold text-[var(--text-main)]">
                  {sec.direction}（{sec.trigram}）
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold ${
                    sec.isAuspicious ? "pill-jade" : "pill-cinnabar"
                  }`}
                >
                  {sec.starName}
                </span>
              </div>
              <div className="text-[length:var(--type-meta)] font-medium tone-gold">{sec.domain}</div>
              <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">{sec.roomAdvice}</p>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                《協紀辨方書》今日建除值神：{todayOfficer.name}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold ${todayOfficer.tier === "黃道吉日" ? "pill-jade" : todayOfficer.tier === "平和可用" ? "pill-gold" : "pill-cinnabar"}`}>
                {todayOfficer.tier}
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{todayOfficer.classicalQuote}</p>
            <div className="text-[length:var(--type-meta)] text-[var(--text-main)]/90">
              <strong className="tone-jade">宜：</strong>{todayOfficer.auspiciousFor}
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              <strong className="tone-cinnabar">忌：</strong>{todayOfficer.avoidFor}
            </div>
          </div>
          <div className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                《陽宅三要》門主灶配卦：{sanyaoAudit.starType}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold pill-indigo">
                {sanyaoAudit.group}
              </span>
            </div>
            <div className="text-[length:var(--type-meta)] font-medium tone-gold">{sanyaoAudit.comboName}</div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{sanyaoAudit.classicalVerdict}</p>
            <div className="text-[length:var(--type-meta)] text-[var(--text-main)]/90">
              <strong className="tone-jade">▸ 空間佈局：</strong>{sanyaoAudit.remedyOrLayoutTip}
            </div>
          </div>
        </div>

        {(() => {
          const shenList = findModernFengShuiTakashimaVedicInsights("現代風水宅局", ["九運", "玄關", "書房", "客廳"], 2);
          return (
            <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {shenList.map((sh) => (
                <div key={sh.id} className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-[var(--text-main)]">{sh.title}</span>
                    <span className="px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold pill-gold">{sh.sourceBook}</span>
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{sh.modernApplication}</p>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-main)]/90">
                    <strong className="tone-jade">▸ 現代調整：</strong>{sh.practicalStep}
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </div>
    </section>
  );
}
