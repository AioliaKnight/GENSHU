"use client";

import React, { useState } from "react";
import type {
  BirthInput,
  CompatibilityResult,
  UnifiedAnalysisResponse,
  ZiWeiFlyingSiHuaEntry,
} from "@/lib/types";
import {
  Briefcase,
  CheckCircle2,
  Compass,
  Coins,
  Flame,
  Heart,
  HeartHandshake,
  ShieldAlert,
  Sparkles,
  Stars,
  Users,
} from "lucide-react";

type LensMode = "all" | "romance" | "business";
type DeskTab = "playbook" | "east" | "west";

interface SavedProfileLite {
  id: string;
  name: string;
  date: string;
  time?: string;
  gender: "male" | "female";
}

interface CompatibilityStudioPanelProps {
  primaryInput: BirthInput;
  data: UnifiedAnalysisResponse;
  savedProfiles: SavedProfileLite[];
  partnerDate: string;
  partnerTime: string;
  partnerGender: "male" | "female";
  onUpdatePartner: (next: { date?: string; time?: string; gender?: "male" | "female" }) => void;
  compat: CompatibilityResult | null;
  loadingCompat: boolean;
  onRunCompat: () => void;
}

const SIHUA_BADGE_STYLES: Record<
  ZiWeiFlyingSiHuaEntry["siHua"],
  { bg: string; text: string; border: string }
> = {
  化祿: {
    bg: "bg-[var(--accent-jade-bg)]",
    text: "tone-jade",
    border: "border-[var(--accent-jade)]/30",
  },
  化科: {
    bg: "bg-[var(--accent-indigo-bg)]",
    text: "tone-indigo",
    border: "border-[var(--accent-indigo)]/30",
  },
  化權: {
    bg: "bg-[var(--accent-gold-bg)]",
    text: "tone-gold",
    border: "border-[var(--accent-gold)]/30",
  },
  化忌: {
    bg: "bg-[var(--accent-cinnabar-bg)]",
    text: "tone-cinnabar",
    border: "border-[var(--accent-cinnabar)]/30",
  },
};

function getScoreTone(score: number): { text: string; bar: string } {
  if (score >= 82) return { text: "tone-jade", bar: "bg-[var(--accent-jade)]" };
  if (score >= 70) return { text: "tone-gold", bar: "bg-[var(--accent-gold)]" };
  if (score >= 58) return { text: "tone-ochre", bar: "bg-[var(--accent-ochre)]" };
  return { text: "tone-cinnabar", bar: "bg-[var(--accent-cinnabar)]" };
}

function getFeedBadgeStyle(status: "補喜用" | "偏忌神" | "中性平穩"): string {
  if (status === "補喜用") return "bg-[var(--accent-jade-bg)] tone-jade border-[var(--accent-jade)]/30";
  if (status === "偏忌神") return "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border-[var(--accent-cinnabar)]/30";
  return "surface-elevated text-[var(--text-muted)] border-[var(--border-subtle)]";
}

export function CompatibilityStudioPanel({
  primaryInput,
  data,
  savedProfiles,
  partnerDate,
  partnerTime,
  partnerGender,
  onUpdatePartner,
  compat,
  loadingCompat,
  onRunCompat,
}: CompatibilityStudioPanelProps) {
  const [lens, setLens] = useState<LensMode>("all");
  const [deskTab, setDeskTab] = useState<DeskTab>("playbook");
  const [selectedPartnerName, setSelectedPartnerName] = useState<string>("合盤對象");

  const primaryLabel = primaryInput.name?.trim() || "甲方（本人）";

  const renderSiHuaColumn = (
    title: string,
    subtitle: string,
    entries: ZiWeiFlyingSiHuaEntry[] | undefined,
    fallbackNotes: string[]
  ) => (
    <div className="surface-card rounded-xl p-3.5 sm:p-4 space-y-2.5 border border-[var(--border-subtle)]">
      <div>
        <div className="text-xs sm:text-sm font-bold text-[var(--text-main)]">{title}</div>
        <div className="text-[11px] text-[var(--text-muted)]">{subtitle}</div>
      </div>
      {entries && entries.length > 0 ? (
        <div className="space-y-2">
          {entries.map((item, idx) => {
            const st = SIHUA_BADGE_STYLES[item.siHua];
            return (
              <div
                key={`${item.siHua}-${item.palace}-${idx}`}
                className="rounded-lg surface-elevated p-2.5 space-y-1.5 border border-[var(--border-subtle)]"
              >
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span
                    className={`px-2 py-0.5 rounded-md font-bold border ${st.bg} ${st.text} ${st.border}`}
                  >
                    {item.siHua}・{item.star}
                  </span>
                  <span className="text-[var(--text-muted)]">飛入對方</span>
                  <span className="px-2 py-0.5 rounded-md font-semibold bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-main)]">
                    {item.palace}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">{item.reading}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-1.5">
          {fallbackNotes.map((n, i) => (
            <p key={i} className="text-xs text-[var(--text-muted)] leading-relaxed">
              • {n}
            </p>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-6 space-y-5">
      {/* Header & Relationship Lens Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent-gold)] shrink-0" />
            <h4 className="font-bold text-base sm:text-lg text-[var(--text-main)]">
              東西三脈雙人深度合盤工作台
            </h4>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            整合八字五行喜忌互補、紫微 48 宮四化互飛與西洋比較盤 10 星相位，產出專屬相處劇本與分工指南。
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] self-start sm:self-auto">
          {(
            [
              { id: "all", label: "全維度" },
              { id: "romance", label: "伴侶感情" },
              { id: "business", label: "事業合夥" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLens(item.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                lens === item.id
                  ? "bg-[var(--bg-card)] text-[var(--text-main)] shadow-xs border border-[var(--border-subtle)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dual Profile Setup Strip */}
      <div className="rounded-xl surface-elevated p-3.5 sm:p-4 space-y-3.5 border border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-[var(--accent-gold-bg)] tone-gold font-bold">
              甲方
            </span>
            <span className="font-semibold text-[var(--text-main)]">{primaryLabel}</span>
            <span className="text-[var(--text-muted)]">
              日主 {data.bazi.dayMaster.gan}
              {data.bazi.dayMaster.element}・喜用 {data.bazi.dayMaster.xiYong.join("、")}
            </span>
          </div>
          <span className="text-[11px] text-[var(--text-muted)]">
            配對對象：{selectedPartnerName}（{partnerDate}）
          </span>
        </div>

        {savedProfiles.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-[var(--text-muted)] font-semibold flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              快速帶入本機命造：
            </span>
            {savedProfiles.slice(0, 6).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSelectedPartnerName(p.name);
                  onUpdatePartner({
                    date: p.date,
                    time: p.time || "12:00",
                    gender: p.gender,
                  });
                }}
                className="px-2.5 py-1 rounded-lg bg-[var(--bg-card)] hover:border-[var(--border-strong)] border border-[var(--border-subtle)] font-semibold cursor-pointer active:scale-95"
              >
                {p.name}（{p.date}）
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div className="space-y-1">
            <label className="text-xs text-[var(--text-muted)]">乙方出生日期（陽曆）</label>
            <input
              type="date"
              value={partnerDate}
              onChange={(e) => {
                setSelectedPartnerName("自訂對象");
                onUpdatePartner({ date: e.target.value });
              }}
              className="w-full rounded-xl px-3 py-2 text-sm bg-[var(--bg-card)] border border-[var(--border-subtle)]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-[var(--text-muted)]">乙方出生時間</label>
            <input
              type="time"
              value={partnerTime}
              onChange={(e) => onUpdatePartner({ time: e.target.value })}
              className="w-full rounded-xl px-3 py-2 text-sm bg-[var(--bg-card)] border border-[var(--border-subtle)]"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-[var(--text-muted)]">乙方性別</label>
            <select
              value={partnerGender}
              onChange={(e) => onUpdatePartner({ gender: e.target.value as "male" | "female" })}
              className="w-full rounded-xl px-3 py-2 text-sm bg-[var(--bg-card)] border border-[var(--border-subtle)]"
            >
              <option value="female">女命（坤造）</option>
              <option value="male">男命（乾造）</option>
            </select>
          </div>
          <button
            type="button"
            onClick={onRunCompat}
            disabled={loadingCompat}
            className="py-2.5 px-4 rounded-xl btn-imperial font-extrabold text-sm cursor-pointer disabled:opacity-50"
          >
            {loadingCompat ? "三脈合盤推演中..." : "開始三脈深度合盤"}
          </button>
        </div>
      </div>

      {/* Results Area */}
      {compat && (
        <div className="space-y-5">
          {/* Hero Archetype & Score Banner */}
          <div className="rounded-2xl surface-elevated p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[var(--accent-gold-bg)] tone-gold border border-[var(--accent-gold)]/30">
                    {compat.grade}
                  </span>
                  {compat.archetype?.relationTag && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-jade-bg)] tone-jade border border-[var(--accent-jade)]/30">
                      {compat.archetype.relationTag}
                    </span>
                  )}
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {compat.personA.dayMaster}
                    {compat.personA.element} × {compat.personB.dayMaster}
                    {compat.personB.element}
                  </span>
                </div>
                <h5 className="text-lg sm:text-xl font-extrabold text-[var(--text-main)] tracking-tight">
                  {compat.archetype?.title || `三脈共振合盤・${compat.grade}`}
                </h5>
                {compat.archetype?.subtitle && (
                  <p className="text-xs sm:text-sm font-medium tone-gold">
                    {compat.archetype.subtitle}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {compat.archetype?.chemistryStory || compat.overallAdvice}
                </p>
              </div>

              {/* Score Block & 4 Sub-System Pills */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 lg:min-w-[200px]">
                <div className="text-left lg:text-right">
                  <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    三脈綜合共振
                  </div>
                  <div className="flex items-baseline gap-1 lg:justify-end">
                    <span className={`text-4xl font-black tabular-nums ${getScoreTone(compat.score).text}`}>
                      {compat.score}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">/ 100</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[11px] w-full max-w-[230px]">
                  <div className="rounded-lg bg-[var(--bg-card)] px-2.5 py-1.5 border border-[var(--border-subtle)] flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">五行互補</span>
                    <span className="font-bold tabular-nums">{compat.elementComplementScore}</span>
                  </div>
                  <div className="rounded-lg bg-[var(--bg-card)] px-2.5 py-1.5 border border-[var(--border-subtle)] flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">日柱契合</span>
                    <span className="font-bold tabular-nums">{compat.pillarHarmonyScore}</span>
                  </div>
                  {compat.ziweiMutualSiHua && (
                    <div className="rounded-lg bg-[var(--bg-card)] px-2.5 py-1.5 border border-[var(--border-subtle)] flex items-center justify-between">
                      <span className="text-[var(--text-muted)]">紫微互飛</span>
                      <span className="font-bold tabular-nums">{compat.ziweiMutualSiHua.score}</span>
                    </div>
                  )}
                  {compat.westernSynastry && (
                    <div className="rounded-lg bg-[var(--bg-card)] px-2.5 py-1.5 border border-[var(--border-subtle)] flex items-center justify-between">
                      <span className="text-[var(--text-muted)]">西洋比較</span>
                      <span className="font-bold tabular-nums">{compat.westernSynastry.score}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Five-Dimension Visual Meters */}
            {compat.fiveDimensions && compat.fiveDimensions.length > 0 && (
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                <div className="text-xs font-bold text-[var(--text-main)] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                  五維相處雷達指標
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {compat.fiveDimensions.map((dim) => {
                    const tone = getScoreTone(dim.score);
                    const isSpotlight =
                      (lens === "romance" && (dim.id === "attraction" || dim.id === "emotion")) ||
                      (lens === "business" && (dim.id === "career" || dim.id === "wealth"));
                    return (
                      <div
                        key={dim.id}
                        className={`rounded-xl bg-[var(--bg-card)] p-3 space-y-1.5 border ${
                          isSpotlight
                            ? "border-[var(--accent-gold)]/50"
                            : "border-[var(--border-subtle)]"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[var(--text-main)]">{dim.label}</span>
                          <span className={`font-extrabold tabular-nums ${tone.text}`}>
                            {dim.score} 分
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${tone.bar}`}
                            style={{ width: `${dim.score}%` }}
                          />
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                          {dim.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 3-Tab Clean Reading Desk (Instant Switch, Zero Height-Collapse Jump) */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              {(
                [
                  { id: "playbook", label: "實戰相處劇本與鐵律", icon: Heart },
                  { id: "east", label: "八字五行 × 紫微四化互飛", icon: Compass },
                  { id: "west", label: "西洋比較盤 Synastry", icon: Stars },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = deskTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDeskTab(tab.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer border transition-colors ${
                      active
                        ? "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border-[var(--accent-cinnabar)]/30"
                        : "surface-elevated text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* TAB 1: Playbook & Highlights/Cautions */}
            {deskTab === "playbook" && (
              <div className="space-y-4">
                {compat.deepPlaybook && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div
                      className={`surface-elevated rounded-xl p-4 space-y-1.5 border ${
                        lens === "romance"
                          ? "border-[var(--accent-cinnabar)]/45"
                          : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="text-xs font-bold tone-cinnabar flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5" />
                        感情互動與親密升溫
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-muted)]">
                        {compat.deepPlaybook.romance}
                      </p>
                    </div>

                    <div
                      className={`surface-elevated rounded-xl p-4 space-y-1.5 border ${
                        lens === "business"
                          ? "border-[var(--accent-gold)]/55"
                          : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="text-xs font-bold tone-gold flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        事業合夥與分工建議
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-muted)]">
                        {compat.deepPlaybook.business}
                      </p>
                    </div>

                    <div
                      className={`surface-elevated rounded-xl p-4 space-y-1.5 border ${
                        lens === "business"
                          ? "border-[var(--accent-jade)]/45"
                          : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="text-xs font-bold tone-jade flex items-center gap-1.5">
                        <Coins className="w-3.5 h-3.5" />
                        財務觀念與共同理財
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-muted)]">
                        {compat.deepPlaybook.money}
                      </p>
                    </div>

                    <div
                      className={`surface-elevated rounded-xl p-4 space-y-1.5 border ${
                        lens === "romance"
                          ? "border-[var(--accent-indigo)]/45"
                          : "border-[var(--border-subtle)]"
                      }`}
                    >
                      <div className="text-xs font-bold tone-indigo flex items-center gap-1.5">
                        <Flame className="w-3.5 h-3.5" />
                        吵架降溫與修復暗號
                      </div>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-muted)]">
                        {compat.deepPlaybook.conflictReset}
                      </p>
                    </div>
                  </div>
                )}

                {compat.deepPlaybook?.actionRules && compat.deepPlaybook.actionRules.length > 0 && (
                  <div className="rounded-xl bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/25 p-4 space-y-2">
                    <div className="text-xs font-bold tone-gold">給你們的 3 條專屬相處鐵律</div>
                    <ol className="space-y-1.5 text-xs sm:text-[13px] text-[var(--text-main)] leading-relaxed">
                      {compat.deepPlaybook.actionRules.map((rule, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-extrabold tone-gold shrink-0">0{idx + 1}.</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="surface-elevated rounded-xl p-4 space-y-2 border border-[var(--border-subtle)]">
                    <div className="font-bold tone-jade flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      三脈共振亮點
                    </div>
                    <ul className="space-y-1.5 text-[var(--text-muted)] leading-relaxed">
                      {compat.highlights.map((h, i) => (
                        <li key={i}>• {h}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="surface-elevated rounded-xl p-4 space-y-2 border border-[var(--border-subtle)]">
                    <div className="font-bold tone-ochre flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      磨合盲點提醒
                    </div>
                    <ul className="space-y-1.5 text-[var(--text-muted)] leading-relaxed">
                      {compat.cautions.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {compat.overallAdvice && (
                  <div className="surface-elevated rounded-xl p-4 text-xs sm:text-[13px] leading-relaxed border border-[var(--border-subtle)]">
                    <span className="font-bold tone-gold">三脈合參總評：</span>
                    <span className="text-[var(--text-main)]">{compat.overallAdvice}</span>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: BaZi Element Flow & ZiWei Mutual SiHua */}
            {deskTab === "east" && (
              <div className="space-y-4">
                <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
                      八字雙向五行補給與日柱合沖
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      五行互補 {compat.elementComplementScore} 分 ｜ 日柱契合 {compat.pillarHarmonyScore} 分
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-[var(--bg-card)] p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[var(--text-main)]">
                          甲方：{compat.personA.dayMaster}
                          {compat.personA.element}（日支 {compat.personA.dayBranch || "—"}）
                        </span>
                        {compat.baziDetails && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${getFeedBadgeStyle(
                              compat.baziDetails.aFeedsB
                            )}`}
                          >
                            甲→乙：{compat.baziDetails.aFeedsB}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        最旺五行：{compat.personA.topElement || compat.personA.element} ｜ 喜用神：
                        {compat.personA.xiYong.join("、")}
                      </div>
                    </div>

                    <div className="rounded-xl bg-[var(--bg-card)] p-3.5 border border-[var(--border-subtle)] space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[var(--text-main)]">
                          乙方：{compat.personB.dayMaster}
                          {compat.personB.element}（日支 {compat.personB.dayBranch || "—"}）
                        </span>
                        {compat.baziDetails && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${getFeedBadgeStyle(
                              compat.baziDetails.bFeedsA
                            )}`}
                          >
                            乙→甲：{compat.baziDetails.bFeedsA}
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        最旺五行：{compat.personB.topElement || compat.personB.element} ｜ 喜用神：
                        {compat.personB.xiYong.join("、")}
                      </div>
                    </div>
                  </div>

                  {compat.baziDetails && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-[var(--bg-card)] px-3 py-2 border border-[var(--border-subtle)]">
                        <span className="text-[var(--text-muted)]">日干互動：</span>
                        <span className="font-semibold text-[var(--text-main)]">
                          {compat.baziDetails.dayGanRelation}
                        </span>
                      </div>
                      <div className="rounded-lg bg-[var(--bg-card)] px-3 py-2 border border-[var(--border-subtle)]">
                        <span className="text-[var(--text-muted)]">夫妻宮（日支）：</span>
                        <span className="font-semibold text-[var(--text-main)]">
                          {compat.baziDetails.dayZhiRelation}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {compat.ziweiMutualSiHua && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold tone-cinnabar">
                        紫微斗數雙盤四化互飛（{compat.ziweiMutualSiHua.score} 分）
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        甲命宮：{compat.ziweiMutualSiHua.aMingStars} ｜ 乙命宮：
                        {compat.ziweiMutualSiHua.bMingStars}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                      {renderSiHuaColumn(
                        "甲盤飛化 → 乙盤十二宮",
                        "看你帶給對方的感覺、資源助力與執念觸發點",
                        compat.ziweiMutualSiHua.aToBEntries,
                        compat.ziweiMutualSiHua.aToB
                      )}
                      {renderSiHuaColumn(
                        "乙盤飛化 → 甲盤十二宮",
                        "看對方對你的影響力、情緒價值與你在意的互動點",
                        compat.ziweiMutualSiHua.bToAEntries,
                        compat.ziweiMutualSiHua.bToA
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: Western Synastry */}
            {deskTab === "west" && compat.westernSynastry && (
              <div className="space-y-4">
                <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-bold tone-indigo">
                      西洋比較盤 Synastry（{compat.westernSynastry.score} 分）
                    </span>
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      <span className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        甲：{compat.westernSynastry.aSunMoon}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        乙：{compat.westernSynastry.bSunMoon}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                    {compat.westernSynastry.summary}
                  </p>
                </div>

                {compat.westernSynastry.aspects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {compat.westernSynastry.aspects.map((asp, i) => {
                      const natureStyle =
                        asp.nature === "和諧"
                          ? "bg-[var(--accent-jade-bg)] tone-jade border-[var(--accent-jade)]/30"
                          : asp.nature === "融合"
                          ? "bg-[var(--accent-indigo-bg)] tone-indigo border-[var(--accent-indigo)]/30"
                          : "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border-[var(--accent-cinnabar)]/30";
                      return (
                        <div
                          key={`${asp.planetA}-${asp.planetB}-${asp.type}-${i}`}
                          className="surface-elevated rounded-xl p-3.5 space-y-1.5 border border-[var(--border-subtle)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[var(--text-main)]">
                              甲{asp.planetA} × 乙{asp.planetB}・{asp.type}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${natureStyle}`}
                              >
                                {asp.nature}
                              </span>
                              <span className="text-[11px] text-[var(--text-muted)] tabular-nums">
                                容許度 {asp.orb}°
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                            {asp.meaning}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="surface-elevated rounded-xl p-4 text-xs text-[var(--text-muted)] border border-[var(--border-subtle)]">
                    雙方太陽、月亮、金星與火星未形成緊密硬相位或合相，屬於較少戲劇化情緒拉扯的清爽獨立型互動。
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
