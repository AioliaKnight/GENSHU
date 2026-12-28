"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Compass,
  HeartHandshake,
  Layers,
  Moon,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { HDCenterKey, HumanDesignResult } from "@/lib/types";
import {
  HD_AUTHORITY_GUIDES,
  HD_DEFINITION_GUIDES,
  HD_LINE_GUIDES,
  HD_TYPE_GUIDES,
  matchAuthorityGuideId,
  type HDTypeKey,
} from "@/lib/data/humanDesignGuideDB";

export type HDGuideSubTab = "types" | "authorities" | "definitions" | "lines";

export interface CenterQuickSpec {
  key: HDCenterKey;
  name: string;
  short: string;
  en: string;
  definedColor: string;
  definedText: string;
  undefinedText: string;
}

export interface HumanDesignGuideSectionProps {
  hd: HumanDesignResult;
  centersMeta: readonly CenterQuickSpec[];
  definedSet: Set<HDCenterKey>;
  selectedCenter: HDCenterKey;
  onFocusCenter: (key: HDCenterKey) => void;
  requestedSubTab?: HDGuideSubTab | null;
  requestedSubTabSeq?: number;
}

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export function HumanDesignGuideSection({
  hd,
  centersMeta,
  definedSet,
  selectedCenter,
  onFocusCenter,
  requestedSubTab,
  requestedSubTabSeq,
}: HumanDesignGuideSectionProps) {
  const [subTab, setSubTab] = useState<HDGuideSubTab>("types");
  const [selectedType, setSelectedType] = useState<HDTypeKey>(hd.type);

  // Sync selected type whenever chart changes
  useEffect(() => {
    setSelectedType(hd.type);
  }, [hd.type]);

  // Honor Hero KPI jump requests (e.g. clicking "內在權威" jumps straight to authorities sub-tab)
  useEffect(() => {
    if (requestedSubTab) {
      setSubTab(requestedSubTab);
      if (requestedSubTab === "types") {
        setSelectedType(hd.type);
      }
    }
  }, [requestedSubTab, requestedSubTabSeq, hd.type]);

  const userAuthId = useMemo(() => matchAuthorityGuideId(hd.authority), [hd.authority]);
  const activeTypeSpec = useMemo(
    () => HD_TYPE_GUIDES.find((t) => t.type === selectedType) ?? HD_TYPE_GUIDES[0],
    [selectedType]
  );

  // Parse user's conscious / unconscious lines from hd.profile (e.g. "3/5")
  const [consciousLine, unconsciousLine] = useMemo(() => {
    const parts = hd.profile.split("/").map((n) => Number(n.trim()));
    return [parts[0] || 0, parts[1] || 0] as const;
  }, [hd.profile]);

  return (
    <div className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
      {/* Section Header + 4-Category Sub-Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2 text-[var(--text-main)]">
            <BookOpen className="w-4 h-4 tone-brand shrink-0" />
            讀懂你的能量使用說明書
          </h4>
          <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            已自動標註你的原廠設定（{hd.type} · {hd.authority.split("（")[0]} · {hd.definition} · {hd.profile}），也可自由切換對照親友與同事類型。
          </p>
        </div>

        <div
          role="tablist"
          aria-label="人類圖全書分類"
          className="inline-flex flex-wrap p-0.5 rounded-xl segmented-track text-[length:var(--type-meta)] gap-0.5 self-start sm:self-auto"
        >
          {(
            [
              ["types", "我的能量怎麼運作？"],
              ["authorities", "我該怎麼做決定？"],
              ["definitions", "能量哪裡容易耗竭？"],
              ["lines", "我的人生角色怎麼演？"],
            ] as const
          ).map(([key, label]) => {
            const active = subTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(key)}
                className={`px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
                  active
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* === SUB-TAB 1: FIVE ENERGY TYPES === */}
      {subTab === "types" && (
        <div className="space-y-4">
          {/* Interactive 5-Type Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {HD_TYPE_GUIDES.map((item) => {
              const isSelected = item.type === selectedType;
              const isMine = item.type === hd.type;
              return (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => setSelectedType(item.type)}
                  className={`relative rounded-xl p-2.5 text-left border transition-all cursor-pointer active:scale-[0.98] ${
                    isSelected
                      ? "bg-[var(--bg-card)] border-[var(--accent-brand)] ring-1 ring-[var(--accent-brand)]/45"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-serif-editorial font-semibold text-xs sm:text-[13px] ${
                        isSelected ? "tone-brand" : "text-[var(--text-main)]"
                      }`}
                    >
                      {item.type}
                    </span>
                    <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0">
                      {item.populationShare}
                    </span>
                  </div>
                  <div className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                    {item.typeEn}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1">
                    <span className="text-[11.5px] text-[var(--text-secondary)] truncate">
                      {item.strategy.split("（")[0]}
                    </span>
                    {isMine && (
                      <span className="px-1.5 py-0.5 rounded pill-cinnabar text-[length:var(--type-meta)] font-semibold shrink-0">
                        你
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Deep Detail Card for Currently Selected Type */}
          <AnimatePresence mode="wait">
            <m.div
              key={activeTypeSpec.type}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: SONG_EASE }}
              className="rounded-xl surface-elevated border border-[var(--accent-gold)]/45 p-4 sm:p-5 space-y-4"
            >
              {/* Type Header */}
              <div className="flex flex-wrap items-start justify-between gap-2.5 pb-3 border-b border-[var(--border-subtle)]">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h5 className="font-serif-editorial font-bold text-base sm:text-lg tone-brand">
                      {activeTypeSpec.type}（{activeTypeSpec.typeEn}）
                    </h5>
                    <span className="px-2 py-0.5 rounded-full pill-gold text-xs font-mono font-semibold">
                      人口佔比 {activeTypeSpec.populationShare}
                    </span>
                    {activeTypeSpec.type === hd.type && (
                      <span className="px-2 py-0.5 rounded-full pill-cinnabar text-xs font-semibold">
                        你的能量類型
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    {activeTypeSpec.archetypeTitle} · {activeTypeSpec.auraType}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
                  <span className="px-2.5 py-1 rounded-lg pill-jade font-bold">
                    滿足訊號：{activeTypeSpec.signature}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg pill-cinnabar font-bold">
                    非我警示：{activeTypeSpec.notSelf}
                  </span>
                </div>
              </div>

              {/* 6-Dimension Practical Guide Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-bold tone-brand flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    氣場運作機制
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    {activeTypeSpec.auraMechanics}
                  </p>
                </div>

                <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-bold tone-gold flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 shrink-0" />
                    人生策略：{activeTypeSpec.strategy}
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    {activeTypeSpec.strategyAction}
                  </p>
                </div>

                <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-bold tone-indigo flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 shrink-0" />
                    能量節奏與職場定位
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    {activeTypeSpec.energyPattern} {activeTypeSpec.careerStrengths}
                  </p>
                </div>

                <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-bold tone-cinnabar flex items-center gap-1.5">
                    <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
                    感情與人際相處
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    {activeTypeSpec.relationshipTip}
                  </p>
                </div>

                <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-bold tone-jade flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    如何與{activeTypeSpec.type}合作共事
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    {activeTypeSpec.howToWorkWithThem}
                  </p>
                </div>

                <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                    <Moon className="w-3.5 h-3.5 tone-gold shrink-0" />
                    日常充電與睡眠衛生
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                    {activeTypeSpec.sleepAndRestGuide}
                  </p>
                </div>
              </div>
            </m.div>
          </AnimatePresence>

          {/* Scannable 5-Type Side-by-Side Comparison Matrix */}
          <div className="rounded-xl border border-[var(--border-subtle)] overflow-hidden">
            <div className="px-3.5 py-2 surface-elevated border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)]">
                五大能量類型速查對照表（點擊任一列切換上方詳解）
              </span>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">適合快速比對伴侶與團隊</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[length:var(--type-meta)]">
                <thead>
                  <tr className="bg-[var(--bg-card)] border-b border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                    <th className="py-2 px-3 font-bold">類型</th>
                    <th className="py-2 px-2.5 font-bold">佔比</th>
                    <th className="py-2 px-2.5 font-bold">核心策略</th>
                    <th className="py-2 px-2.5 font-bold">滿足訊號</th>
                    <th className="py-2 px-2.5 font-bold">非我警示</th>
                  </tr>
                </thead>
                <tbody>
                  {HD_TYPE_GUIDES.map((row) => {
                    const isSel = row.type === selectedType;
                    const isMine = row.type === hd.type;
                    return (
                      <tr
                        key={row.type}
                        onClick={() => setSelectedType(row.type)}
                        className={`border-b last:border-b-0 border-[var(--border-subtle)]/70 cursor-pointer transition-colors ${
                          isSel
                            ? "bg-[var(--accent-brand)]/10"
                            : "hover:bg-[var(--bg-elevated)]/65"
                        }`}
                      >
                        <td className="py-2 px-3 font-serif-editorial font-bold whitespace-nowrap">
                          <span className={isSel ? "tone-brand" : "text-[var(--text-main)]"}>
                            {row.type}
                          </span>
                          {isMine && (
                            <span className="ml-1.5 px-1.5 py-0.5 rounded pill-cinnabar text-[length:var(--type-meta)] font-sans">
                              你的類型
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-2.5 font-mono text-[11.5px] text-[var(--text-muted)] whitespace-nowrap">
                          {row.populationShare}
                        </td>
                        <td className="py-2 px-2.5 text-[var(--text-main)] whitespace-nowrap">
                          {row.strategy.split("（")[0]}
                        </td>
                        <td className="py-2 px-2.5 tone-jade font-semibold whitespace-nowrap">
                          {row.signature.split("（")[0]}
                        </td>
                        <td className="py-2 px-2.5 tone-cinnabar font-semibold whitespace-nowrap">
                          {row.notSelf.split("（")[0]}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* === SUB-TAB 2: SEVEN INNER AUTHORITIES === */}
      {subTab === "authorities" && (
        <div className="space-y-3">
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
            人類圖認為頭腦適合分析與整理資訊，但<strong className="text-[var(--text-main)]">重大人生決定應交給身體的「內在權威」</strong>。下方已高亮你的原廠決策導航系統：
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {HD_AUTHORITY_GUIDES.map((auth) => {
              const isMine = auth.id === userAuthId;
              return (
                <div
                  key={auth.id}
                  className={`rounded-xl p-3.5 border space-y-2 text-xs ${
                    isMine
                      ? "bg-[var(--bg-card)] border-[var(--accent-brand)] ring-1 ring-[var(--accent-brand)]/35"
                      : "surface-elevated border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isMine ? "tone-brand" : "text-[var(--text-muted)]"
                        }`}
                      />
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {auth.name}
                      </span>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{auth.en}</span>
                    </div>
                    {isMine ? (
                      <span className="px-2 py-0.5 rounded-full pill-cinnabar text-[length:var(--type-meta)] font-semibold">
                        你的內在權威
                      </span>
                    ) : (
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{auth.centerLabel}</span>
                    )}
                  </div>
                  <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                    決策節奏：{auth.decisionTempo}
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    <strong className="text-[var(--text-main)]">身體訊號：</strong>
                    {auth.howItFeels}
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    <strong className="tone-jade">實戰心法：</strong>
                    {auth.practicalRule}
                  </p>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8] pt-1 border-t border-[var(--border-subtle)]/70">
                    <strong className="tone-cinnabar">常見誤區：</strong>
                    {auth.commonTrap}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* === SUB-TAB 3: FIVE DEFINITIONS + 9 CENTERS QUICK OVERVIEW === */}
      {subTab === "definitions" && (
        <div className="space-y-4">
          <div className="space-y-2.5">
            <div className="font-serif-editorial font-semibold text-xs sm:text-sm tone-gold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              五種能量定義結構（Definition）— 你的結構：{hd.definition}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
              {HD_DEFINITION_GUIDES.map((def) => {
                const isMine = def.id === hd.definition;
                return (
                  <div
                    key={def.id}
                    className={`rounded-xl p-3.5 border space-y-1.5 ${
                      isMine
                        ? "bg-[var(--bg-card)] border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/35"
                        : "surface-elevated border-[var(--border-subtle)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {def.name}（{def.en}）
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">{def.share}</span>
                        {isMine && (
                          <span className="px-1.5 py-0.5 rounded pill-cinnabar text-[length:var(--type-meta)] font-semibold">
                            你的定義
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                      {def.processingStyle}
                    </p>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                      <strong className="tone-brand">實用建議：</strong>
                      {def.practicalTip}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 9-Center Scannable Status Overview (Click to focus on BodyGraph) */}
          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-serif-editorial font-semibold text-xs sm:text-sm text-[var(--text-main)]">
                九大能量中心總覽（已定義 {hd.definedCenters.length} 處 · 空白開放 {9 - hd.definedCenters.length} 處）
              </div>
              <span className="text-xs text-[var(--text-muted)]">
                有色＝穩定輸出 ｜ 空白＝高敏吸收智慧（點擊可同步定位人體圖）
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {centersMeta.map((c) => {
                const isDef = definedSet.has(c.key);
                const isSel = selectedCenter === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => onFocusCenter(c.key)}
                    className={`rounded-xl p-3 border text-left space-y-1.5 transition-all cursor-pointer ${
                      isSel
                        ? "bg-[var(--bg-card)] border-[var(--accent-cinnabar)]"
                        : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="font-serif-editorial font-semibold text-xs text-[var(--text-main)] flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-xs shrink-0"
                          style={{
                            backgroundColor: isDef ? c.definedColor : "transparent",
                            border: `1.8px solid ${c.definedColor}`,
                          }}
                        />
                        {c.name}
                      </span>
                      <span
                        className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold shrink-0 ${
                          isDef ? "pill-gold" : "pill-indigo"
                        }`}
                      >
                        {isDef ? "有色" : "空白"}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                      {isDef ? c.definedText : c.undefinedText}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* === SUB-TAB 4: SIX PROFILE LINES === */}
      {subTab === "lines" && (
        <div className="space-y-3">
          <div className="rounded-xl surface-elevated border border-[var(--accent-gold)]/40 px-3.5 py-2.5 text-[13px] leading-[1.8]">
            <strong className="tone-gold">
              你的人生角色是 {hd.profile}（{hd.profileName}）：
            </strong>
            前爻「{consciousLine} 爻」代表你<strong className="text-[var(--text-main)]">有意識認同的顯性作風</strong>，後爻「{unconsciousLine} 爻」代表你<strong className="text-[var(--text-main)]">身體本能流露、別人常一眼看到的潛意識氣質</strong>。
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {HD_LINE_GUIDES.map((item) => {
              const isConscious = item.line === consciousLine;
              const isUnconscious = item.line === unconsciousLine;
              const isMine = isConscious || isUnconscious;
              return (
                <div
                  key={item.line}
                  className={`rounded-xl p-3.5 border space-y-1.5 ${
                    isMine
                      ? "bg-[var(--bg-card)] border-[var(--accent-gold)] ring-1 ring-[var(--accent-gold)]/35"
                      : "surface-elevated border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {item.title}
                      </span>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{item.en}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {isConscious && (
                        <span className="px-1.5 py-0.5 rounded pill-gold text-[length:var(--type-meta)] font-semibold">
                          你的前爻（意識）
                        </span>
                      )}
                      {isUnconscious && (
                        <span className="px-1.5 py-0.5 rounded pill-cinnabar text-[length:var(--type-meta)] font-semibold">
                          你的後爻（潛意識）
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                    {item.coreDrive}
                  </p>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    {isUnconscious && !isConscious ? item.unconsciousRole : item.consciousRole}
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8] pt-1 border-t border-[var(--border-subtle)]/70">
                    <strong className="tone-jade">成長關鍵：</strong>
                    {item.growthKey}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
