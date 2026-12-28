"use client";

import React, { useMemo, useState } from "react";
import { VedicAndHdCompatSection } from "@/components/panels/compat/VedicAndHdCompatSection";
import { SharedForecastAndCompositeSection } from "@/components/panels/compat/SharedForecastAndCompositeSection";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import type {
  CompatPartnerDraft,
  ComputedCompatSnapshot,
} from "@/components/panels/CompatTimingPage";
import type {
  BirthInput,
  CompatibilityLensId,
  CompatibilityLensProfile,
  CompatibilityResult,
  UnifiedAnalysisResponse,
  ZiWeiFlyingSiHuaEntry,
} from "@/lib/types";
import {
  AlertCircle,
  ArrowLeftRight,
  Briefcase,
  CalendarRange,
  CheckCircle2,
  Compass,
  Flame,
  GitCompareArrows,
  Heart,
  HeartHandshake,
  Layers,
  ShieldAlert,
  Sparkles,
  Stars,
  Users,
} from "lucide-react";

type DeskTab = "playbook" | "forecast_composite" | "east" | "west" | "vedic_hd";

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
  partnerName: string;
  partnerDate: string;
  partnerTime: string;
  partnerGender: "male" | "female";
  partnerUnknownTime: boolean;
  swapped: boolean;
  computedSnapshot: ComputedCompatSnapshot | null;
  compatError: string | null;
  onUpdatePartner: (next: Partial<CompatPartnerDraft>) => void;
  onToggleSwap: () => void;
  compat: CompatibilityResult | null;
  loadingCompat: boolean;
  onRunCompat: (override?: Partial<CompatPartnerDraft> & { swapped?: boolean }) => void;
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

const CARD_TONE_STYLES: Record<
  "cinnabar" | "gold" | "jade" | "indigo",
  { text: string; border: string }
> = {
  cinnabar: { text: "tone-cinnabar", border: "border-[var(--accent-cinnabar)]/30" },
  gold: { text: "tone-gold", border: "border-[var(--accent-gold)]/35" },
  jade: { text: "tone-jade", border: "border-[var(--accent-jade)]/30" },
  indigo: { text: "tone-indigo", border: "border-[var(--accent-indigo)]/30" },
};

const LENS_META: {
  id: CompatibilityLensId;
  label: string;
  shortDesc: string;
  icon: typeof Layers;
  activeClass: string;
  badgeClass: string;
}[] = [
  {
    id: "all",
    label: "全維度",
    shortDesc: "感情・事業・長線綜合評分",
    icon: Layers,
    activeClass: "bg-[var(--accent-gold-bg)] tone-gold border-[var(--accent-gold)]/45",
    badgeClass: "bg-[var(--accent-gold-bg)] tone-gold border-[var(--accent-gold)]/30",
  },
  {
    id: "romance",
    label: "伴侶感情",
    shortDesc: "心動・依附安全・同居與修復",
    icon: Heart,
    activeClass: "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border-[var(--accent-cinnabar)]/45",
    badgeClass: "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border-[var(--accent-cinnabar)]/30",
  },
  {
    id: "business",
    label: "事業合夥",
    shortDesc: "分工權責・分潤・風控防火牆",
    icon: Briefcase,
    activeClass: "bg-[var(--accent-jade-bg)] tone-jade border-[var(--accent-jade)]/45",
    badgeClass: "bg-[var(--accent-jade-bg)] tone-jade border-[var(--accent-jade)]/30",
  },
];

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

function buildFallbackLensProfile(compat: CompatibilityResult): CompatibilityLensProfile {
  return {
    id: "all",
    label: "全維度總評",
    score: compat.score,
    grade: compat.grade,
    roleTag: compat.archetype?.relationTag || "三脈合盤",
    headline: compat.archetype?.title || `三脈共振合盤・${compat.grade}`,
    narrative: compat.archetype?.chemistryStory || compat.overallAdvice || "",
    roleSplit: {
      aRole: `${compat.personA.dayMaster}${compat.personA.element}`,
      bRole: `${compat.personB.dayMaster}${compat.personB.element}`,
      synergyFormula: compat.archetype?.subtitle || "",
    },
    cards: compat.deepPlaybook
      ? [
          { title: "感情互動與親密升溫", tone: "cinnabar", body: compat.deepPlaybook.romance },
          { title: "事業合夥與分工建議", tone: "gold", body: compat.deepPlaybook.business },
          { title: "財務觀念與共同理財", tone: "jade", body: compat.deepPlaybook.money },
          { title: "吵架降溫與修復暗號", tone: "indigo", body: compat.deepPlaybook.conflictReset },
        ]
      : [],
    actionRules: compat.deepPlaybook?.actionRules || [],
    highlights: compat.highlights,
    cautions: compat.cautions,
    summaryVerdict: compat.overallAdvice || "",
    priorityDimensionIds: ["attraction", "emotion", "career", "wealth", "longevity"],
    spotlightPalaces: ["命宮", "夫妻", "財帛", "官祿", "福德"],
    spotlightPlanets: ["太陽", "月亮", "金星", "火星"],
  };
}

export function CompatibilityStudioPanel({
  primaryInput,
  data,
  savedProfiles,
  partnerName,
  partnerDate,
  partnerTime,
  partnerGender,
  partnerUnknownTime,
  swapped,
  computedSnapshot,
  compatError,
  onUpdatePartner,
  onToggleSwap,
  compat,
  loadingCompat,
  onRunCompat,
}: CompatibilityStudioPanelProps) {
  const [lens, setLens] = useState<CompatibilityLensId>("all");
  const [deskTab, setDeskTab] = useState<DeskTab>("playbook");

  const primaryLabel = primaryInput.name?.trim() || "本人";
  const activeSnapshot = computedSnapshot;
  const activeSwapped = activeSnapshot?.swapped ?? swapped;
  const activePartnerLabel = activeSnapshot?.name || partnerName || "合盤對象";
  const displayLabelA = activeSwapped ? activePartnerLabel : primaryLabel;
  const displayLabelB = activeSwapped ? primaryLabel : activePartnerLabel;

  const isStale = Boolean(
    compat &&
      computedSnapshot &&
      (computedSnapshot.date !== partnerDate ||
        computedSnapshot.gender !== partnerGender ||
        computedSnapshot.unknownTime !== partnerUnknownTime ||
        (!partnerUnknownTime && computedSnapshot.time !== partnerTime) ||
        computedSnapshot.swapped !== swapped)
  );

  const isSameBirth =
    primaryInput.date === partnerDate &&
    (partnerUnknownTime
      ? Boolean(primaryInput.unknownTime)
      : (primaryInput.time || "12:00") === (partnerTime || "12:00"));

  const activeLens = useMemo<CompatibilityLensProfile | null>(() => {
    if (!compat) return null;
    return compat.lensProfiles?.[lens] || buildFallbackLensProfile(compat);
  }, [compat, lens]);

  const activeLensMeta = LENS_META.find((m) => m.id === lens) || LENS_META[0];

  const orderedDimensions = useMemo(() => {
    if (!compat?.fiveDimensions || !activeLens) return [];
    const order = activeLens.priorityDimensionIds;
    return [...compat.fiveDimensions].sort((a, b) => {
      const ia = order.indexOf(a.id);
      const ib = order.indexOf(b.id);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  }, [compat, activeLens]);

  const orderedSynastryAspects = useMemo(() => {
    if (!compat?.westernSynastry?.aspects || !activeLens) return [];
    return [...compat.westernSynastry.aspects].sort((a, b) => {
      const aMatch =
        lens === "all"
          ? 0
          : a.domain === lens || activeLens.spotlightPlanets.includes(a.planetA) || activeLens.spotlightPlanets.includes(a.planetB)
          ? -1
          : 1;
      const bMatch =
        lens === "all"
          ? 0
          : b.domain === lens || activeLens.spotlightPlanets.includes(b.planetA) || activeLens.spotlightPlanets.includes(b.planetB)
          ? -1
          : 1;
      if (aMatch !== bMatch) return aMatch - bMatch;
      return a.orb - b.orb;
    });
  }, [compat, activeLens, lens]);

  const renderSiHuaColumn = (
    title: string,
    subtitle: string,
    entries: ZiWeiFlyingSiHuaEntry[] | undefined,
    fallbackNotes: string[]
  ) => (
    <div className="surface-card rounded-xl p-3.5 sm:p-4 space-y-2.5 border border-[var(--border-subtle)]">
      <div>
        <div className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">{title}</div>
        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{subtitle}</div>
      </div>
      {entries && entries.length > 0 ? (
        <div className="space-y-2">
          {entries.map((item, idx) => {
            const st = SIHUA_BADGE_STYLES[item.siHua];
            const isFocusPalace =
              lens !== "all" &&
              Boolean(activeLens?.spotlightPalaces.some((p) => item.palace.includes(p.replace("宮", ""))));
            const lensSpecificTip =
              lens === "romance" ? item.romanceTip : lens === "business" ? item.businessTip : undefined;
            return (
              <div
                key={`${item.siHua}-${item.palace}-${idx}`}
                className={`rounded-lg surface-elevated p-2.5 space-y-1.5 border ${
                  isFocusPalace ? activeLensMeta.activeClass.split(" ").pop() || "border-[var(--accent-gold)]/45" : "border-[var(--border-subtle)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-[length:var(--type-meta)]">
                  <div className="flex flex-wrap items-center gap-1.5">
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
                  {isFocusPalace && (
                    <span className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold border ${activeLensMeta.badgeClass}`}>
                      {lens === "romance" ? "伴侶焦點宮" : "合夥焦點宮"}
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">{item.reading}</p>
                {lensSpecificTip && (
                  <p className="text-[13px] leading-[1.8] text-[var(--text-main)] pt-1 border-t border-[var(--border-subtle)]/70">
                    <span className="font-bold">
                      {lens === "romance" ? "伴侶視角：" : "合夥視角："}
                    </span>
                    {lensSpecificTip}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-1.5">
          {fallbackNotes.map((n, i) => (
            <p key={i} className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              • {n}
            </p>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="surface-card rounded-xl p-4 sm:p-6 space-y-5">
      {/* Header & Interactive 3-Lens Mode Switcher */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <HeartHandshake className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent-gold)] shrink-0" />
              <h4 className="font-bold text-base sm:text-lg text-[var(--text-main)]">
                東西三脈雙人深度合盤工作台
              </h4>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              整合八字 10 天干個性與 12 地支夫妻宮、紫微 48 宮四化互飛、西洋 7 星 28 組比較盤，三種關係視角獨立計分與專屬劇本。
            </p>
          </div>
        </div>

        {/* 3 Distinct Lens Cards with Live Score Preview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {LENS_META.map((item) => {
            const Icon = item.icon;
            const isActive = lens === item.id;
            const previewScore = compat?.lensProfiles?.[item.id]?.score;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLens(item.id)}
                className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left cursor-pointer transition-colors ${
                  isActive
                    ? item.activeClass
                    : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold leading-tight">{item.label}</div>
                    <div className="text-[11.5px] opacity-80 truncate">{item.shortDesc}</div>
                  </div>
                </div>
                {typeof previewScore === "number" && (
                  <span className="text-sm font-bold tabular-nums shrink-0 px-2 py-0.5 rounded-md bg-[var(--bg-card)]/80 border border-[var(--border-subtle)]">
                    {previewScore}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dual Profile Setup Strip */}
      <div className="rounded-xl surface-elevated p-3.5 sm:p-4 space-y-3.5 border border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-[var(--accent-gold-bg)] tone-gold font-bold">
              甲方
            </span>
            <span className="font-semibold text-[var(--text-main)]">
              {swapped ? `${partnerName}（互換視角）` : primaryLabel}
            </span>
            <span className="text-[var(--text-muted)]">
              {swapped
                ? `乙方為 ${primaryLabel}（日主 ${data.bazi.dayMaster.gan}${data.bazi.dayMaster.element}）`
                : `日主 ${data.bazi.dayMaster.gan}${data.bazi.dayMaster.element}・喜用 ${data.bazi.dayMaster.xiYong.join("、")}`}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              對象：{partnerName}（{partnerDate}
              {partnerUnknownTime ? "・時辰未知" : ` ${partnerTime}`}）
            </span>
            <button
              type="button"
              onClick={onToggleSwap}
              className="min-h-[40px] px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              title="互換甲乙視角，檢視對方眼中的你與反向四化飛宮"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 tone-gold" />
              <span>{swapped ? "恢復我為甲方" : "互換甲乙視角"}</span>
            </button>
          </div>
        </div>

        {savedProfiles.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
            <span className="text-[var(--text-muted)] font-semibold flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              一鍵帶入並推演本機命造：
            </span>
            {savedProfiles.slice(0, 6).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  const nextDraft: Partial<CompatPartnerDraft> = {
                    name: p.name,
                    date: p.date,
                    time: p.time || "12:00",
                    gender: p.gender,
                    unknownTime: !p.time,
                  };
                  onUpdatePartner(nextDraft);
                  onRunCompat(nextDraft);
                }}
                className="min-h-[40px] px-2.5 py-1 rounded-lg bg-[var(--bg-card)] hover:border-[var(--border-strong)] border border-[var(--border-subtle)] font-semibold cursor-pointer active:scale-95"
              >
                {p.name}（{p.date}）
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
          <div className="space-y-1">
            <label className="text-xs text-[var(--text-muted)]">對象出生日期（陽曆）</label>
            <input
              type="date"
              value={partnerDate}
              onChange={(e) => {
                onUpdatePartner({ name: "自訂對象", date: e.target.value });
              }}
              className="w-full rounded-xl px-3 py-2 text-sm mingli-field"
            />
          </div>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs text-[var(--text-muted)]">對象出生時間</label>
              <label className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={partnerUnknownTime}
                  onChange={(e) => onUpdatePartner({ unknownTime: e.target.checked })}
                  className="accent-[var(--accent-gold)]"
                />
                <span>時辰未知</span>
              </label>
            </div>
            <input
              type="time"
              value={partnerTime}
              disabled={partnerUnknownTime}
              onChange={(e) => onUpdatePartner({ time: e.target.value })}
              className="w-full rounded-xl px-3 py-2 text-sm mingli-field disabled:opacity-50"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-[var(--text-muted)]">對象性別</label>
            <select
              value={partnerGender}
              onChange={(e) => onUpdatePartner({ gender: e.target.value as "male" | "female" })}
              className="w-full rounded-xl px-3 py-2 text-sm mingli-field"
            >
              <option value="female">女命（坤造）</option>
              <option value="male">男命（乾造）</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() => onRunCompat()}
            disabled={loadingCompat}
            className="min-h-[42px] py-2.5 px-4 rounded-xl btn-imperial font-bold text-sm cursor-pointer disabled:opacity-50"
          >
            {loadingCompat ? "三脈合盤推演中..." : isStale ? "重新推演最新對象" : "開始三脈深度合盤"}
          </button>
        </div>

        {/* Validation Error / Stale Snapshot / Same Birth Notices */}
        {compatError && (
          <div
            role="alert"
            className="rounded-lg px-3 py-2.5 pill-cinnabar text-xs flex items-center justify-between gap-2 flex-wrap"
          >
            <span className="inline-flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{compatError}</span>
            </span>
            <button
              type="button"
              onClick={() => onRunCompat()}
              className="min-h-[40px] px-2.5 py-1 rounded-lg bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-subtle)] text-xs font-medium cursor-pointer"
            >
              重試推演
            </button>
          </div>
        )}

        {isStale && !compatError && (
          <div className="rounded-lg px-3 py-2 pill-gold text-xs flex items-center justify-between gap-2 flex-wrap">
            <span>
              上方對象資料已變更，下方目前顯示的仍是「{activePartnerLabel}（{computedSnapshot?.date}）」的合盤報告。
            </span>
            <button
              type="button"
              onClick={() => onRunCompat()}
              className="min-h-[40px] px-2.5 py-1 rounded-lg bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-strong)] text-xs font-medium cursor-pointer"
            >
              立即更新報告
            </button>
          </div>
        )}

        {isSameBirth && !compatError && (
          <div className="rounded-lg px-3 py-2 surface-card border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
            提醒：目前雙方出生日期與時間相同，結果呈現為「同盤鏡像對照」，可更改上方對象生辰查看真實雙人互動。
          </div>
        )}
      </div>

      {/* Results Area */}
      {compat && activeLens && (
        <div className="space-y-5">
          {compat.timePrecision?.note && (
            <div className="rounded-lg px-3.5 py-2.5 surface-elevated border border-[var(--border-strong)] text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              <span className="font-medium tone-gold">時辰精度說明：</span>
              {compat.timePrecision.note}
            </div>
          )}
          {/* Lens-Driven Hero Banner */}
          <div className="rounded-xl surface-elevated p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`tag-verdict ${activeLensMeta.badgeClass}`}
                  >
                    {activeLens.label}
                  </span>
                  <span className="tag-slip pill-gold">
                    {activeLens.grade}
                  </span>
                  <span className="tag-neutral">
                    {activeLens.roleTag}
                  </span>
                  <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    {compat.personA.dayMaster}
                    {compat.personA.element}
                    {compat.personA.stemPersona ? `(${compat.personA.stemPersona})` : ""} ×{" "}
                    {compat.personB.dayMaster}
                    {compat.personB.element}
                    {compat.personB.stemPersona ? `(${compat.personB.stemPersona})` : ""}
                  </span>
                </div>
                <h5 className="text-lg sm:text-xl font-bold text-[var(--text-main)] tracking-tight">
                  {activeLens.headline}
                </h5>
                <ClassicalProseBlock
                  canon={activeLens.classicalProse?.canon}
                  citation={activeLens.classicalProse?.citation}
                  bridge={activeLens.classicalProse?.bridge}
                  action={activeLens.classicalProse?.action}
                  fallbackText={activeLens.narrative}
                  collapsibleCanon
                />
              </div>

              {/* Active Lens Score & 4 Sub-System Pills */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3 shrink-0 lg:min-w-[220px]">
                <div className="text-left lg:text-right">
                  <div className="text-[length:var(--type-meta)] uppercase tracking-wider text-[var(--text-muted)]">
                    {activeLens.label}指數
                  </div>
                  <div className="flex items-baseline gap-1 lg:justify-end">
                    <span
                      className={`text-4xl font-bold tabular-nums ${getScoreTone(activeLens.score).text}`}
                    >
                      {activeLens.score}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">/ 100</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-[length:var(--type-meta)] w-full max-w-[235px]">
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
                      <span className="text-[var(--text-muted)]">七星比較</span>
                      <span className="font-bold tabular-nums">{compat.westernSynastry.score}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Lens-Specific Role Split Strip */}
            <div className="reading-well p-4 space-y-2.5">
              <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                {lens === "romance"
                  ? "伴侶情感角色定位 × 安全感密碼"
                  : lens === "business"
                  ? "商業合夥職能分工 × 變現協同公式"
                  : "雙人原廠設定定位 × 共振核心"}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg surface-elevated px-3 py-2 border border-[var(--border-subtle)]">
                  <span className="font-bold text-[var(--text-main)]">甲方（{displayLabelA}）：</span>
                  <span className="text-[var(--text-secondary)]">{activeLens.roleSplit.aRole}</span>
                </div>
                <div className="rounded-lg surface-elevated px-3 py-2 border border-[var(--border-subtle)]">
                  <span className="font-bold text-[var(--text-main)]">乙方（{displayLabelB}）：</span>
                  <span className="text-[var(--text-secondary)]">{activeLens.roleSplit.bRole}</span>
                </div>
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">
                <span className="font-semibold text-[var(--text-main)]">協同公式：</span>
                {activeLens.roleSplit.synergyFormula}
              </p>
            </div>

            {/* Five-Dimension Visual Meters (Reordered per Lens!) */}
            {orderedDimensions.length > 0 && (
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[var(--text-main)] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                    五維相處雷達指標（已依「{activeLens.label}」權重排序）
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {orderedDimensions.map((dim, idx) => {
                    const tone = getScoreTone(dim.score);
                    const isCoreForLens = lens !== "all" && idx < 2;
                    return (
                      <div
                        key={dim.id}
                        className={`rounded-xl reading-well p-3.5 space-y-2 border ${
                          isCoreForLens
                            ? "border-[var(--accent-gold)]/55"
                            : "border-[var(--border-subtle)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[var(--text-main)]">{dim.label}</span>
                            {isCoreForLens && (
                              <span
                                className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold border ${activeLensMeta.badgeClass}`}
                              >
                                核心權重
                              </span>
                            )}
                          </div>
                          <span className={`font-bold tabular-nums ${tone.text}`}>
                            {dim.score} 分
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${tone.bar}`}
                            style={{ width: `${dim.score}%` }}
                          />
                        </div>
                        <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.78]">
                          {dim.summary}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 4-Tab Clean Reading Desk (Zero Hidden Horizontal Scroll — All 4 Views Always Visible) */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              {(
                [
                  {
                    id: "playbook",
                    label:
                      lens === "romance"
                        ? "伴侶相處劇本與修復鐵律"
                        : lens === "business"
                        ? "合夥分工劇本與風控鐵律"
                        : "全維度相處劇本與鐵律",
                    icon: lens === "business" ? Briefcase : Heart,
                  },
                  { id: "forecast_composite", label: "三年共運 × 組合中點盤", icon: CalendarRange },
                  { id: "east", label: "八字五行 × 紫微四化互飛", icon: Compass },
                  { id: "west", label: "西洋七星比較盤 Synastry", icon: Stars },
                  ...(data.humanDesign ? [{ id: "vedic_hd" as const, label: "吠陀 36 分 × 人類圖合圖", icon: Sparkles }] : []),
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = deskTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDeskTab(tab.id)}
                    className={`inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer touch-manipulation active:scale-[0.98] border transition-colors ${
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

            {/* TAB 1: Lens-Specific Playbook, Rules, East-West Dialectics & Verdict */}
            {deskTab === "playbook" && (
              <div className="space-y-4">
                {activeLens.cards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeLens.cards.map((card, i) => {
                      const st = CARD_TONE_STYLES[card.tone];
                      return (
                        <div
                          key={`${lens}-${card.title}-${i}`}
                          className={`surface-elevated rounded-xl p-4 space-y-1.5 border ${st.border}`}
                        >
                          <div className={`text-xs font-semibold flex items-center gap-1.5 ${st.text}`}>
                            <Flame className="w-3.5 h-3.5 shrink-0" />
                            {card.title}
                          </div>
                          <p className="text-[13.5px] leading-[1.88] text-[var(--text-secondary)]">
                            {card.body}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeLens.actionRules.length > 0 && (
                  <div className="rounded-xl bg-[var(--accent-gold-bg)]/45 border border-[var(--accent-gold)]/25 p-4 space-y-2">
                    <div className="text-xs font-semibold tone-gold">
                      給你們的 3 條「{activeLens.label}」專屬鐵律
                    </div>
                    <ol className="space-y-2 text-[13.5px] text-[var(--text-main)] leading-[1.85]">
                      {activeLens.actionRules.map((rule, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-bold tone-gold shrink-0">0{idx + 1}.</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* East-West Cross-Verification Dialectics Card */}
                {compat.eastWestSynthesis && (
                  <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs sm:text-sm font-semibold text-[var(--text-main)] flex items-center gap-1.5">
                        <GitCompareArrows className="w-4 h-4 text-[var(--accent-indigo)]" />
                        東西方雙人合盤交叉論證（共通共鳴 × 矛盾修煉）
                      </div>
                      <div className="flex items-center gap-1.5 text-[length:var(--type-meta)]">
                        <span className="px-2 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] font-semibold">
                          東方 {compat.eastWestSynthesis.eastScore} 分
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] font-semibold">
                          西方 {compat.eastWestSynthesis.westScore} 分
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[var(--accent-indigo-bg)] tone-indigo font-bold border border-[var(--accent-indigo)]/30">
                          {compat.eastWestSynthesis.alignmentLevel}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                      <div className="reading-well p-3.5 space-y-1.5">
                        <div className="text-[13px] font-bold tone-jade">東西共通高信心共鳴</div>
                        <p className="text-[13px] text-[var(--text-secondary)] leading-[1.84]">
                          {compat.eastWestSynthesis.convergence}
                        </p>
                      </div>
                      <div className="reading-well p-3.5 space-y-1.5">
                        <div className="text-[13px] font-bold tone-ochre">差異張力與心靈成長課題</div>
                        <p className="text-[13px] text-[var(--text-secondary)] leading-[1.84]">
                          {compat.eastWestSynthesis.contradictionGrowth}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="surface-elevated rounded-xl p-4 space-y-2 border border-[var(--border-subtle)]">
                    <div className="font-bold tone-jade flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {activeLens.label}・共振亮點
                    </div>
                    <ul className="space-y-1.5 text-[var(--text-muted)] leading-relaxed">
                      {activeLens.highlights.map((h, i) => (
                        <li key={i}>• {h}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="surface-elevated rounded-xl p-4 space-y-2 border border-[var(--border-subtle)]">
                    <div className="font-bold tone-ochre flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      {activeLens.label}・風險盲點
                    </div>
                    <ul className="space-y-1.5 text-[var(--text-muted)] leading-relaxed">
                      {activeLens.cautions.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {activeLens.summaryVerdict && (
                  <div className="surface-elevated rounded-xl p-4 text-[13px] sm:text-[13px] leading-[1.8] border border-[var(--border-subtle)]">
                    <span className="font-bold tone-gold">{activeLens.label}總評：</span>
                    <span className="text-[var(--text-main)]">{activeLens.summaryVerdict}</span>
                  </div>
                )}
              </div>
            )}

            {/* TAB 1.5: 3-Year Shared Annual Forecast & Composite Midpoint Archetype */}
            {deskTab === "forecast_composite" && (
              <SharedForecastAndCompositeSection
                compat={compat}
                labelA={displayLabelA}
                labelB={displayLabelB}
              />
            )}

            {/* TAB 2: BaZi Element Flow & ZiWei Mutual SiHua */}
            {deskTab === "east" && (
              <div className="space-y-4">
                <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-[var(--text-main)]">
                      八字雙向五行補給與日柱合沖（10 天干個性 × 12 地支細析）
                    </span>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      五行互補 {compat.elementComplementScore} 分 ｜ 日柱契合 {compat.pillarHarmonyScore} 分
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="reading-well p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[var(--text-main)]">
                          甲方：{compat.personA.dayMaster}
                          {compat.personA.element}
                          {compat.personA.stemPersona ? `・${compat.personA.stemPersona}` : ""}（日支{" "}
                          {compat.personA.dayBranch || "—"}）
                        </span>
                        {compat.baziDetails && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold border shrink-0 ${getFeedBadgeStyle(
                              compat.baziDetails.aFeedsB
                            )}`}
                          >
                            甲→乙：{compat.baziDetails.aFeedsB}
                          </span>
                        )}
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        最旺五行：{compat.personA.topElement || compat.personA.element} ｜ 喜用神：
                        {compat.personA.xiYong.join("、")}
                      </div>
                    </div>

                    <div className="reading-well p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[var(--text-main)]">
                          乙方：{compat.personB.dayMaster}
                          {compat.personB.element}
                          {compat.personB.stemPersona ? `・${compat.personB.stemPersona}` : ""}（日支{" "}
                          {compat.personB.dayBranch || "—"}）
                        </span>
                        {compat.baziDetails && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold border shrink-0 ${getFeedBadgeStyle(
                              compat.baziDetails.bFeedsA
                            )}`}
                          >
                            乙→甲：{compat.baziDetails.bFeedsA}
                          </span>
                        )}
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        最旺五行：{compat.personB.topElement || compat.personB.element} ｜ 喜用神：
                        {compat.personB.xiYong.join("、")}
                      </div>
                    </div>
                  </div>

                  {compat.baziDetails && (
                    <div className="space-y-2 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="reading-well px-3 py-2">
                          <span className="text-[var(--text-muted)]">日干互動：</span>
                          <span className="font-semibold text-[var(--text-main)]">
                            {compat.baziDetails.dayGanRelation}
                          </span>
                        </div>
                        <div className="reading-well px-3 py-2">
                          <span className="text-[var(--text-muted)]">日支（夫妻宮）：</span>
                          <span className="font-semibold text-[var(--text-main)]">
                            {compat.baziDetails.dayZhiRelation}
                          </span>
                        </div>
                      </div>
                      {compat.baziDetails.dayZhiDetail && (
                        <p className="text-[13px] sm:text-xs text-[var(--text-muted)] leading-[1.8] px-1">
                          {compat.baziDetails.dayZhiDetail}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {compat.ziweiMutualSiHua && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold tone-cinnabar">
                        紫微斗數雙盤四化互飛（{compat.ziweiMutualSiHua.score} 分）
                      </span>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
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

            {/* TAB 3: Western 7-Planet Synastry */}
            {deskTab === "west" && compat.westernSynastry && (
              <div className="space-y-4">
                <div className="surface-elevated rounded-xl p-4 space-y-3 border border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold tone-indigo">
                      西洋七星比較盤 Synastry（{compat.westernSynastry.score} 分・涵蓋日月水金火木土 28 組相位）
                    </span>
                    <div className="flex flex-wrap gap-2 text-[length:var(--type-meta)]">
                      <span className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        甲：{compat.westernSynastry.aSunMoon}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)]">
                        乙：{compat.westernSynastry.bSunMoon}
                      </span>
                    </div>
                  </div>
                  <p className="text-[13px] sm:text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    {compat.westernSynastry.summary}
                  </p>
                </div>

                {orderedSynastryAspects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {orderedSynastryAspects.map((asp, i) => {
                      const natureStyle =
                        asp.nature === "和諧"
                          ? "bg-[var(--accent-jade-bg)] tone-jade border-[var(--accent-jade)]/30"
                          : asp.nature === "融合"
                          ? "bg-[var(--accent-indigo-bg)] tone-indigo border-[var(--accent-indigo)]/30"
                          : "bg-[var(--accent-cinnabar-bg)] tone-cinnabar border-[var(--accent-cinnabar)]/30";
                      const isLensSpotlight =
                        lens !== "all" &&
                        (asp.domain === lens ||
                          activeLens.spotlightPlanets.includes(asp.planetA) ||
                          activeLens.spotlightPlanets.includes(asp.planetB));
                      return (
                        <div
                          key={`${asp.planetA}-${asp.planetB}-${asp.type}-${i}`}
                          className={`surface-elevated rounded-xl p-3.5 space-y-1.5 border ${
                            isLensSpotlight
                              ? "border-[var(--accent-indigo)]/45"
                              : "border-[var(--border-subtle)]"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[var(--text-main)]">
                              甲{asp.planetA} × 乙{asp.planetB}・{asp.type}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {isLensSpotlight && (
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold border ${activeLensMeta.badgeClass}`}
                                >
                                  {lens === "romance" ? "伴侶重點" : "合夥重點"}
                                </span>
                              )}
                              <span
                                className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold border ${natureStyle}`}
                              >
                                {asp.nature}
                              </span>
                              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] tabular-nums">
                                容許度 {asp.orb}°
                              </span>
                            </div>
                          </div>
                          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">
                            {asp.meaning}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="surface-elevated rounded-xl p-4 text-xs text-[var(--text-muted)] border border-[var(--border-subtle)]">
                    雙方七大核心行星（太陽、月亮、水星、金星、火星、木星、土星）未形成緊密硬相位或合相，屬於較少戲劇化情緒拉扯的清爽獨立型互動。
                  </div>
                )}
              </div>
            )}
          </div>

          {/* TAB 4: Vedic 36-Point Ashtakoota Guna Milan & Human Design Connection Chart (synced to computedSnapshot!) */}
          {deskTab === "vedic_hd" && data.humanDesign && (
            <VedicAndHdCompatSection
              primaryInput={primaryInput}
              primaryHd={data.humanDesign}
              partnerDate={computedSnapshot?.date ?? partnerDate}
              partnerTime={computedSnapshot?.time ?? partnerTime}
              partnerGender={computedSnapshot?.gender ?? partnerGender}
              partnerUnknownTime={computedSnapshot?.unknownTime ?? partnerUnknownTime}
              swapped={computedSnapshot?.swapped ?? swapped}
            />
          )}
        </div>
      )}
    </div>
  );
}
