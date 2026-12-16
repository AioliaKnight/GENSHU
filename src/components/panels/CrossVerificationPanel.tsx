"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type {
  CrossSystemKey,
  CrossSystemSummary,
  CrossSystemVote,
  CrossVerificationItem,
  UnifiedAnalysisResponse,
} from "@/lib/types";
import { hasFeatureAccess, type PlanTier } from "@/lib/entitlements";
import { PaywallGate } from "@/components/common/PaywallGate";
import { AppDialog } from "@/components/common/AppDialog";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Compass,
  Download,
  Grid3X3,
  Heart,
  HelpCircle,
  Layers,
  Scale,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Zap,
} from "lucide-react";

const MATRIX_SYSTEMS: { key: CrossSystemKey; short: string; camp: "東" | "西" }[] = [
  { key: "bazi", short: "八字", camp: "東" },
  { key: "ziwei", short: "紫微", camp: "東" },
  { key: "nameology", short: "姓名", camp: "東" },
  { key: "qimen", short: "奇門", camp: "東" },
  { key: "fengShui", short: "風水", camp: "東" },
  { key: "natalChart", short: "星盤", camp: "西" },
  { key: "humanDesign", short: "人類圖", camp: "西" },
  { key: "natalTarot", short: "塔羅", camp: "西" },
  { key: "vedicNakshatra", short: "月宿", camp: "西" },
  { key: "numerologyRunes", short: "靈數盧恩", camp: "西" },
];

type CrossDeskTab = "dimensions" | "dialectics" | "matrix" | "systems";

function getPlainStatusBadge(status?: CrossVerificationItem["eastWestStatus"]): {
  label: string;
  pillClass: string;
  hint: string;
} {
  switch (status) {
    case "東西同頻":
      return {
        label: "默契同頻",
        pillClass: "pill-jade",
        hint: "外在機會與內心節奏一致",
      };
    case "東強西緩":
      return {
        label: "機會先敲門",
        pillClass: "pill-gold",
        hint: "外部條件成熟，先接住再暖機",
      };
    case "西強東緩":
      return {
        label: "實力已就位",
        pillClass: "pill-indigo",
        hint: "內在想法充足，外在靜待風起",
      };
    case "東西分歧":
      return {
        label: "內外拉扯期",
        pillClass: "pill-cinnabar",
        hint: "外境與心境步調不同，宜小步試水溫",
      };
    default:
      return {
        label: "平穩推進",
        pillClass: "pill-gold",
        hint: "按部就班累積最安心",
      };
  }
}

function ResonanceDualRingGauge({
  resonance,
  eastWestSync,
}: {
  resonance: number;
  eastWestSync: number;
}) {
  const outerR = 46;
  const innerR = 34;
  const outerC = 2 * Math.PI * outerR;
  const innerC = 2 * Math.PI * innerR;
  const outerOff = outerC * (1 - Math.max(0, Math.min(100, resonance)) / 100);
  const innerOff = innerC * (1 - Math.max(0, Math.min(100, eastWestSync)) / 100);

  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div className="relative w-[132px] h-[132px]">
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full -rotate-90 select-none"
          role="img"
          aria-label="東西方十脈綜合順暢度與默契儀表"
        >
          <circle cx="60" cy="60" r={outerR} fill="none" stroke="var(--bg-track)" strokeWidth="7" />
          <circle cx="60" cy="60" r={innerR} fill="none" stroke="var(--bg-track)" strokeWidth="5.5" />
          <circle
            cx="60"
            cy="60"
            r={outerR}
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={outerC}
            strokeDashoffset={outerOff}
            className="animate-gauge-draw"
          />
          <circle
            cx="60"
            cy="60"
            r={innerR}
            fill="none"
            stroke="var(--accent-jade)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray={innerC}
            strokeDashoffset={innerOff}
            className="animate-gauge-draw"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-[10px] tracking-wider text-[var(--text-muted)] font-medium">
            綜合順暢度
          </span>
          <span className="text-2xl font-mono font-bold tone-gold leading-none mt-0.5">
            {resonance}
          </span>
          <span className="text-[10px] tone-jade font-mono font-bold mt-1">
            默契 {eastWestSync}%
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 text-[10.5px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-gold)" }} />
          外環綜合分
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-jade)" }} />
          內環東西默契
        </span>
      </div>
    </div>
  );
}

/**
 * Clean 6-Dimension East vs West Radar Chart (SVG)
 */
function SixDimRadarChart({ dimensions }: { dimensions: CrossVerificationItem[] }) {
  const cx = 115;
  const cy = 105;
  const maxR = 66;
  const count = Math.min(6, dimensions.length);
  if (count < 3) return null;

  const pointAt = (idx: number, val: number) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / count;
    const r = (Math.max(10, Math.min(100, val)) / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const ringPolys = [35, 65, 100].map((lvl) =>
    dimensions
      .slice(0, count)
      .map((_, i) => {
        const pt = pointAt(i, lvl);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(" ")
  );

  const eastPoly = dimensions
    .slice(0, count)
    .map((d, i) => {
      const pt = pointAt(i, d.eastAvg ?? d.weightedScore ?? d.confidence);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");

  const westPoly = dimensions
    .slice(0, count)
    .map((d, i) => {
      const pt = pointAt(i, d.westAvg ?? d.weightedScore ?? d.confidence);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <div className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] flex flex-col items-center justify-center shrink-0">
      <div className="text-[11px] font-bold text-[var(--text-muted)] mb-1">
        六大生活領域：東方 vs 西方
      </div>
      <svg
        viewBox="0 0 230 210"
        className="w-[205px] h-[186px] select-none"
        role="img"
        aria-label="六大生活領域東西方對照雷達圖"
      >
        {ringPolys.map((pts, i) => (
          <polygon
            key={i}
            points={pts}
            fill="none"
            stroke="var(--border-subtle)"
            strokeWidth={i === 2 ? "1.1" : "0.75"}
            strokeDasharray={i === 2 ? undefined : "2 2"}
          />
        ))}
        {dimensions.slice(0, count).map((d, i) => {
          const outer = pointAt(i, 100);
          const lbl = pointAt(i, 126);
          return (
            <g key={d.dimension}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="var(--border-subtle)"
                strokeWidth="0.8"
              />
              <text
                x={lbl.x}
                y={lbl.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="var(--text-muted)"
                fontSize="10"
                fontWeight="600"
              >
                {d.dimension.slice(0, 2)}
              </text>
            </g>
          );
        })}
        <polygon
          points={eastPoly}
          fill="var(--accent-jade)"
          fillOpacity="0.20"
          stroke="var(--accent-jade)"
          strokeWidth="2"
        />
        <polygon
          points={westPoly}
          fill="var(--accent-gold)"
          fillOpacity="0.20"
          stroke="var(--accent-gold)"
          strokeWidth="2"
        />
      </svg>
      <div className="flex items-center gap-3 text-[10.5px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-1.5 rounded-sm" style={{ backgroundColor: "var(--accent-jade)" }} />
          東方（外在時勢）
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-1.5 rounded-sm" style={{ backgroundColor: "var(--accent-gold)" }} />
          西方（內心節奏）
        </span>
      </div>
    </div>
  );
}

/**
 * Decluttered, Progressive-Disclosure Dimension Card
 * Shows 4 scannable essentials up front; deep East/West breakdown & 10-system votes live in a clean drawer.
 */
function DimensionCardV2({ item }: { item: CrossVerificationItem }) {
  const [expanded, setExpanded] = useState(false);
  const wScore = item.weightedScore ?? item.confidence;
  const eastAvg = item.eastAvg ?? wScore;
  const westAvg = item.westAvg ?? wScore;
  const voteCount = item.votes?.length ?? item.evidences.length;
  const badge = getPlainStatusBadge(item.eastWestStatus);

  const barGradient =
    item.signalType === "強共識信號"
      ? "linear-gradient(90deg, var(--accent-jade), var(--accent-gold))"
      : item.signalType === "矛盾信號"
      ? "linear-gradient(90deg, var(--accent-cinnabar), var(--accent-ochre))"
      : "linear-gradient(90deg, var(--accent-gold), var(--accent-indigo))";

  return (
    <article className="surface-card rounded-xl p-5 flex flex-col justify-between gap-4 card-interactive">
      <div className="space-y-4">
        {/* 1. Scannable Header: Title + Plain Status Badge + Score */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-serif-editorial font-bold text-lg tracking-tight">
                {item.dimension}
              </h4>
              <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${badge.pillClass}`}>
                {badge.label}
              </span>
            </div>
            <p className="text-[11.5px] text-[var(--text-muted)]">
              {badge.hint}
            </p>
          </div>

          <div className="text-right shrink-0">
            <div className="text-2xl font-mono font-bold tone-gold leading-none">
              {wScore}
              <span className="text-xs font-normal text-[var(--text-muted)] ml-0.5">分</span>
            </div>
            <div className="text-[10.5px] text-[var(--text-muted)] mt-1">綜合評分</div>
          </div>
        </div>

        {/* Clean Progress Bar + Plain East/West Comparison */}
        <div className="space-y-2">
          <div className="h-2 rounded-full bar-track overflow-hidden">
            <div
              className="h-full rounded-full animate-bar-reveal"
              style={{ width: `${wScore}%`, background: barGradient }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-jade)" }} />
              外在時勢（東）<strong className="font-mono text-[var(--text-main)]">{eastAvg}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              內心節奏（西）<strong className="font-mono text-[var(--text-main)]">{westAvg}</strong>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-gold)" }} />
            </span>
          </div>
        </div>

        {/* 2. One-Line Plain Verdict */}
        <p className="editorial-prose text-[13.5px] leading-[1.75] text-[var(--text-main)]">
          {item.consensusVerdict}
        </p>

        {/* 3. Two Clear Everyday Takeaways: Do This + Watch Out */}
        <div className="space-y-2.5">
          {(item.plainActionAdvice || item.dialectic?.synthesisProtocol) && (
            <div className="rounded-xl px-3.5 py-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
              <div className="flex items-center gap-1.5 text-[11.5px] font-bold tone-jade">
                <Target className="w-3.5 h-3.5 shrink-0" />
                <span>可以這樣做</span>
              </div>
              <p className="text-[12.5px] leading-relaxed text-[var(--text-main)]">
                {item.plainActionAdvice || item.dialectic?.synthesisProtocol}
              </p>
            </div>
          )}

          <div
            className="rounded-xl px-3.5 py-2.5 border-l-2 space-y-1"
            style={{
              borderLeftColor: "var(--accent-cinnabar)",
              backgroundColor: "var(--bg-card-elevated)",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-bold tone-cinnabar">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>記得先留意</span>
            </div>
            <p className="text-[12px] leading-relaxed text-[var(--text-muted)]">
              {item.counterEvidence}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Single Collapsed Drawer for Deep East/West Viewpoint + Individual Votes */}
      <div className="pt-2 border-t border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="w-full flex items-center justify-between text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors py-1 cursor-pointer"
          aria-expanded={expanded}
        >
          <span>
            {expanded ? "收合" : "看更細："}東西方各自觀點與 {voteCount} 大系統評分
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="space-y-3 pt-3">
                {item.dialectic && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12px] leading-relaxed">
                    <div className="rounded-lg px-3 py-2.5 surface-elevated border border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] font-bold tone-jade">
                        {item.dialectic.eastLensTitle}
                      </div>
                      <p className="text-[var(--text-muted)]">{item.dialectic.eastThesis}</p>
                    </div>
                    <div className="rounded-lg px-3 py-2.5 surface-elevated border border-[var(--border-subtle)] space-y-1">
                      <div className="text-[11px] font-bold tone-gold">
                        {item.dialectic.westLensTitle}
                      </div>
                      <p className="text-[var(--text-muted)]">{item.dialectic.westThesis}</p>
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-[var(--text-muted)]">
                    各系統逐項評分明細
                  </div>
                  {item.votes && item.votes.length > 0
                    ? item.votes.map((v, idx) => (
                        <div
                          key={`${v.systemKey}-${idx}`}
                          className="surface-elevated rounded-xl px-3 py-2 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-[var(--text-main)]">{v.system}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)] font-mono">
                                比重 {v.weight}%
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                  v.polarity === "利好"
                                    ? "pill-jade"
                                    : v.polarity === "警示"
                                    ? "pill-cinnabar"
                                    : "pill-gold"
                                }`}
                              >
                                {v.polarity} {v.score}
                              </span>
                              <span className="text-[10.5px] text-[var(--text-muted)]">
                                {v.basis}
                              </span>
                            </div>
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                            {v.finding}
                          </p>
                        </div>
                      ))
                    : item.evidences.map((ev, idx) => (
                        <div
                          key={idx}
                          className="surface-elevated rounded-xl px-3 py-2 text-xs space-y-0.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-[var(--text-main)]">{ev.system}</span>
                            <span className="text-[10.5px] text-[var(--text-muted)]">{ev.basis}</span>
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)]">{ev.finding}</p>
                        </div>
                      ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

function SystemLeaderboardColumn({
  title,
  subtitle,
  accentClass,
  systems,
}: {
  title: string;
  subtitle: string;
  accentClass: string;
  systems: CrossSystemSummary[];
}) {
  return (
    <div className="surface-card rounded-xl p-5 space-y-4">
      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[var(--border-subtle)] flex-wrap">
        <h4 className={`font-serif-editorial font-bold text-base ${accentClass}`}>{title}</h4>
        <span className="text-[11px] text-[var(--text-muted)]">{subtitle}</span>
      </div>
      <div className="space-y-3">
        {systems.map((sys) => {
          const toneClass =
            sys.tone === "偏吉順勢"
              ? "pill-jade"
              : sys.tone === "須防張力"
              ? "pill-cinnabar"
              : "pill-gold";

          return (
            <div
              key={sys.systemKey}
              className="surface-elevated rounded-xl p-3.5 space-y-2 border border-[var(--border-subtle)]"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[var(--text-main)]">{sys.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${toneClass}`}>
                    {sys.tone}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="text-[var(--text-muted)]">佔比 {sys.weightPct}%</span>
                  <span className="font-bold tone-gold">{sys.avgScore} 分</span>
                </div>
              </div>

              <div className="h-1.5 rounded-full bar-track overflow-hidden">
                <div
                  className="h-full rounded-full animate-bar-reveal"
                  style={{
                    width: `${sys.avgScore}%`,
                    backgroundColor:
                      sys.tone === "偏吉順勢"
                        ? "var(--accent-jade)"
                        : sys.tone === "須防張力"
                        ? "var(--accent-cinnabar)"
                        : "var(--accent-gold)",
                  }}
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                <span className="truncate">{sys.headline}</span>
                {sys.consensusAlignment !== undefined && (
                  <span className="shrink-0 font-mono text-[10.5px] px-1.5 py-0.5 rounded surface-card">
                    貼近大局 {sys.consensusAlignment}%
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CrossVerificationPanel({
  data,
  tier,
  onUpgradeClick,
}: {
  data: UnifiedAnalysisResponse;
  tier: PlanTier;
  onUpgradeClick: () => void;
}) {
  const cv = data.crossVerification;
  const canExport = hasFeatureAccess(tier, "json_export");
  const [deskTab, setDeskTab] = useState<CrossDeskTab>("dimensions");
  const [activeDialecticIdx, setActiveDialecticIdx] = useState<number>(0);
  const [openQaId, setOpenQaId] = useState<string>(
    cv.eastWestEpistemology?.[0]?.id || "time-coordinate"
  );
  const [lifeBookExpanded, setLifeBookExpanded] = useState<boolean>(false);
  const [signalFilter, setSignalFilter] = useState<"all" | "strong" | "divergent">("all");
  const [auditExpanded, setAuditExpanded] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{
    dimension: string;
    vote: CrossSystemVote;
  } | null>(null);

  const downloadFullJson = () => {
    if (!canExport) {
      onUpgradeClick();
      return;
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-cross-verification-${data.meta.targetYear}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const strongCount = cv.dimensions.filter((d) => d.signalType === "強共識信號").length;
  const divergentCount = cv.dimensions.filter(
    (d) => d.signalType === "矛盾信號" || d.eastWestStatus === "東西分歧"
  ).length;
  const dimSync = cv.eastWestDimSyncScore ?? cv.eastWestSyncScore ?? 78;
  const eastScore = cv.eastAvgScore ?? cv.overallResonanceScore;
  const westScore = cv.westAvgScore ?? cv.overallResonanceScore;
  const eastWestDiff = Math.abs(eastScore - westScore);
  const eastWestComment =
    eastWestDiff <= 5
      ? "外在機會（東方）和你的內心狀態（西方）剛好在同一個頻道上，看準目標可以直接放心推進。"
      : eastScore > westScore
      ? `外在時勢（東方）比內心節奏（西方）快了 ${eastWestDiff} 分：好機會已經在敲門，建議先卡位接住，再邊做邊調整心態。`
      : `內心能量（西方）比外在時勢（東方）高出 ${eastWestDiff} 分：你的想法與實力已經到位，現在最適合默默累積作品，等風一來就能起飛。`;

  const matchesFilter = (d: CrossVerificationItem) => {
    if (signalFilter === "strong") return d.signalType === "強共識信號";
    if (signalFilter === "divergent") {
      return d.signalType === "矛盾信號" || d.eastWestStatus === "東西分歧";
    }
    return true;
  };

  const freeDimensions = useMemo(
    () => cv.dimensions.slice(0, 3).filter(matchesFilter),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cv.dimensions, signalFilter]
  );
  const proDimensions = useMemo(
    () => cv.dimensions.slice(3).filter(matchesFilter),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cv.dimensions, signalFilter]
  );

  const eastSystems = useMemo(
    () => (cv.systemSummaries || []).filter((s) => s.camp === "東方"),
    [cv.systemSummaries]
  );
  const westSystems = useMemo(
    () => (cv.systemSummaries || []).filter((s) => s.camp === "西方"),
    [cv.systemSummaries]
  );

  const deskTabs: { id: CrossDeskTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    {
      id: "dimensions",
      label: "六大生活領域",
      icon: <Layers className="w-3.5 h-3.5" />,
      badge: `${cv.dimensions.length}`,
    },
    {
      id: "dialectics",
      label: "東西觀點白話對照",
      icon: <Scale className="w-3.5 h-3.5" />,
      badge: "6 題問答",
    },
    {
      id: "matrix",
      label: "十脈評分總表",
      icon: <Grid3X3 className="w-3.5 h-3.5" />,
    },
    {
      id: "systems",
      label: "系統權重與檢核",
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      badge: cv.consistencyAudit
        ? `${cv.consistencyAudit.passedCount}/${cv.consistencyAudit.totalChecks}`
        : undefined,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Plain-Language Overview Hero */}
      <SongFolioHero
        eyebrow="01 · EAST-WEST LIFE COMPASS"
        sealLabel="卷二・十脈論證"
        title={
          cv.smartArbitration
            ? `今年最適合你的生活步調：${cv.smartArbitration.overallActionPosture}`
            : "十脈交叉驗證總覽"
        }
        subtitle="把東西方 10 套系統放在一起對照，翻譯成聽得懂、馬上用得上的日常建議"
        actions={
          <button
            type="button"
            onClick={downloadFullJson}
            className="px-3.5 py-1.5 rounded-md text-xs font-semibold btn-secondary transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 tone-brand" />
            {canExport ? "匯出完整 JSON" : "升級匯出 JSON"}
          </button>
        }
        meta={
          <span className="tier-meta-item">
            東方 5 脈 × 西方 5 脈交叉校驗
          </span>
        }
      >
        {data.meta.unknownTimeNotice && (
          <div className="editorial-callout callout-cinnabar text-xs flex items-start gap-2 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 tone-cinnabar" />
            <span>{data.meta.unknownTimeNotice}</span>
          </div>
        )}

        <div className="flex flex-col xl:flex-row items-center xl:items-stretch gap-6">
          <div className="flex items-center justify-center">
            <ResonanceDualRingGauge
              resonance={cv.overallResonanceScore}
              eastWestSync={dimSync}
            />
          </div>

          <div className="flex-1 min-w-0 space-y-4 w-full flex flex-col justify-between">
            <p className="editorial-prose text-sm sm:text-[15.5px] leading-[1.8] text-[var(--text-main)]">
              {cv.executiveSummary}
            </p>

            {/* Plain-Language East vs West Mirror */}
            <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between text-xs flex-wrap gap-2">
                <span className="font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 tone-brand" />
                  外在環境（東方）vs. 內心節奏（西方）
                </span>
                <span className="font-mono text-[11px] tone-jade font-bold">
                  兩邊默契度 {dimSync}%
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11.5px]">
                    <span className="text-[var(--text-muted)]">東方五脈・看外在時勢與機會</span>
                    <strong className="font-mono tone-jade">{eastScore} 分</strong>
                  </div>
                  <div className="h-2 rounded-full bar-track overflow-hidden">
                    <div
                      className="h-full rounded-full animate-bar-reveal"
                      style={{ width: `${eastScore}%`, backgroundColor: "var(--accent-jade)" }}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11.5px]">
                    <span className="text-[var(--text-muted)]">西方五脈・看內心狀態與能量</span>
                    <strong className="font-mono tone-gold">{westScore} 分</strong>
                  </div>
                  <div className="h-2 rounded-full bar-track overflow-hidden">
                    <div
                      className="h-full rounded-full animate-bar-reveal"
                      style={{ width: `${westScore}%`, backgroundColor: "var(--accent-gold)" }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-[12.5px] text-[var(--text-muted)] leading-relaxed">
                {eastWestComment}
              </p>
            </div>

            {/* 3 Friendly KPI Tiles */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="surface-elevated rounded-xl px-3 py-2.5 text-center border border-[var(--border-subtle)]">
                <div className="text-[11px] text-[var(--text-muted)]">高默契領域</div>
                <div className="text-lg font-mono font-bold tone-jade mt-0.5">
                  {strongCount}
                  <span className="text-xs font-normal text-[var(--text-muted)]"> / 6</span>
                </div>
              </div>
              <div className="surface-elevated rounded-xl px-3 py-2.5 text-center border border-[var(--border-subtle)]">
                <div className="text-[11px] text-[var(--text-muted)]">東西默契度</div>
                <div className="text-lg font-mono font-bold tone-gold mt-0.5">
                  {dimSync}%
                </div>
              </div>
              <div className="surface-elevated rounded-xl px-3 py-2.5 text-center border border-[var(--border-subtle)]">
                <div className="text-[11px] text-[var(--text-muted)]">需要多留意</div>
                <div className="text-lg font-mono font-bold tone-cinnabar mt-0.5">
                  {divergentCount}
                  <span className="text-xs font-normal text-[var(--text-muted)]"> 處</span>
                </div>
              </div>
            </div>
          </div>

          <SixDimRadarChart dimensions={cv.dimensions} />
        </div>
      </SongFolioHero>

      {/* 2. Action-First Highlight: Top Focus + Top Caution + 3 Practical Steps */}
      {cv.smartArbitration && (
        <section className="surface-card rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-serif-editorial font-bold text-lg inline-flex items-center gap-2">
              <Zap className="w-4 h-4 tone-gold" />
              先抓重點：今年最順手 vs. 最該留意
            </h3>
            <span className="text-xs text-[var(--text-muted)]">
              30 秒掌握今年該往哪裡用力、哪裡先踩煞車
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div
              className="rounded-xl p-4 surface-elevated border-l-2 space-y-1.5"
              style={{ borderLeftColor: "var(--accent-jade)" }}
            >
              <div className="text-[11.5px] font-bold tone-jade tracking-wide">
                今年最順手的主戰場（把時間投在這裡）
              </div>
              <p className="text-[13.5px] leading-relaxed text-[var(--text-main)]">
                <strong>{cv.smartArbitration.topSynergyDimension}：</strong>
                {cv.smartArbitration.topSynergySummary}
              </p>
            </div>
            <div
              className="rounded-xl p-4 surface-elevated border-l-2 space-y-1.5"
              style={{ borderLeftColor: "var(--accent-cinnabar)" }}
            >
              <div className="text-[11.5px] font-bold tone-cinnabar tracking-wide">
                今年最該留意的煞車點（提前預留緩衝）
              </div>
              <p className="text-[13.5px] leading-relaxed text-[var(--text-main)]">
                <strong>{cv.smartArbitration.topBlindSpotDimension}：</strong>
                {cv.smartArbitration.topBlindSpotSummary}
              </p>
            </div>
          </div>

          {cv.smartArbitration.actionDirectives && cv.smartArbitration.actionDirectives.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <div className="text-xs font-bold text-[var(--text-muted)] tracking-wide">
                今年最值得先做的 3 件事
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {cv.smartArbitration.actionDirectives.map((rule, idx) => (
                  <div
                    key={idx}
                    className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] flex items-start gap-2.5"
                  >
                    <span className="w-6 h-6 rounded-full pill-gold font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-[12.5px] leading-relaxed text-[var(--text-main)]">{rule}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Collapsible Full Life Synthesis Book (Prevents Wall-of-Text Fatigue Before Tabs) */}
          {cv.userLifeSynthesis && (
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-3">
              {cv.userLifeSynthesis.quickCheckpoints.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-[var(--text-muted)]">
                    看完就能直接照做的 4 個生活檢核點
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cv.userLifeSynthesis.quickCheckpoints.map((cp, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl px-3.5 py-2.5 surface-elevated border border-[var(--border-subtle)] flex items-start gap-2 text-xs leading-relaxed text-[var(--text-main)]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                        <span>{cp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setLifeBookExpanded((prev) => !prev)}
                className="w-full rounded-xl px-4 py-3 surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-accent)] transition-colors flex items-center justify-between gap-3 text-left cursor-pointer"
                aria-expanded={lifeBookExpanded}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BookOpen className="w-4 h-4 tone-gold shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-[var(--text-main)]">
                      閱讀完整《十脈白話生活全書》（4 章深度總解）
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate">
                      一次讀完你的核心底牌、事業財富、感情界線與年度身心節律
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold tone-brand shrink-0">
                  {lifeBookExpanded ? "收合" : "展開閱讀"}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      lifeBookExpanded ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {lifeBookExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                      <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
                        <div className="text-xs font-bold tone-gold inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          一、你的核心底牌（天賦與性格底色）
                        </div>
                        <p className="editorial-prose text-[13px] leading-[1.75] text-[var(--text-main)]">
                          {cv.userLifeSynthesis.coreEdge}
                        </p>
                      </div>

                      <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
                        <div className="text-xs font-bold tone-jade inline-flex items-center gap-1.5">
                          <Briefcase className="w-3.5 h-3.5" />
                          二、事業與財富實戰節奏
                        </div>
                        <p className="editorial-prose text-[13px] leading-[1.75] text-[var(--text-main)]">
                          {cv.userLifeSynthesis.wealthAndCareerPlaybook}
                        </p>
                      </div>

                      <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
                        <div className="text-xs font-bold tone-cinnabar inline-flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5" />
                          三、感情與核心人際邊界
                        </div>
                        <p className="editorial-prose text-[13px] leading-[1.75] text-[var(--text-main)]">
                          {cv.userLifeSynthesis.loveAndSocialGuide}
                        </p>
                      </div>

                      <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
                        <div className="text-xs font-bold tone-indigo inline-flex items-center gap-1.5">
                          <Sun className="w-3.5 h-3.5" />
                          四、流年時間軸與身心回血節律
                        </div>
                        <p className="editorial-prose text-[13px] leading-[1.75] text-[var(--text-main)]">
                          {cv.userLifeSynthesis.annualRhythmAndWellness}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </section>
      )}

      {/* 3. Plain-Language 4-Tab Explorer */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg segmented-track"
            role="tablist"
            aria-label="十脈論證切換分頁"
          >
            {deskTabs.map((t) => {
              const active = deskTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDeskTab(t.id)}
                  className={`relative px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                    active ? "text-[var(--btn-primary-text)]" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="crossDeskTabPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md btn-imperial"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {t.icon}
                    <span>{t.label}</span>
                    {t.badge && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          active ? "bg-white/20 text-[var(--btn-primary-text)]" : "tag-neutral"
                        }`}
                      >
                        {t.badge}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {deskTab === "dimensions" && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {(
                [
                  { id: "all", label: `全部 (${cv.dimensions.length})` },
                  { id: "strong", label: `高默契順風 (${strongCount})` },
                  { id: "divergent", label: `需要多留意 (${divergentCount})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSignalFilter(f.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    signalFilter === f.id
                      ? "btn-imperial"
                      : "surface-card text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* TAB 1: Six Life Arenas (Decluttered Progressive-Disclosure Cards) */}
        {deskTab === "dimensions" && (
          <div className="space-y-5">
            {freeDimensions.length === 0 && proDimensions.length === 0 ? (
              <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
                目前篩選條件下沒有符合的生活領域，切換回「全部」即可查看完整六大領域。
              </div>
            ) : (
              <>
                {freeDimensions.length > 0 && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {freeDimensions.map((item) => (
                      <DimensionCardV2 key={item.dimension} item={item} />
                    ))}
                  </div>
                )}

                {proDimensions.length > 0 && (
                  <PaywallGate
                    feature="cross_full_dimensions"
                    tier={tier}
                    onUpgradeClick={onUpgradeClick}
                    title="解鎖其餘 3 大生活領域白話對照"
                    description="升級專業版即可檢視壓力健康、流年轉折與天賦決策的完整東西對照與日常行動建議。"
                    bullets={[
                      "東方外在時勢與西方內心節奏雙向對照",
                      "每個領域專屬白話行動建議與煞車提醒",
                      "展開 10 大系統逐項評分與推算依據",
                    ]}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1 flex-wrap gap-2">
                        <span className="font-semibold">進階三大領域（健康 · 流年 · 天賦）</span>
                        <span>點開卡片底部可查看東西觀點與十脈評分</span>
                      </div>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {proDimensions.map((item) => (
                          <DimensionCardV2 key={item.dimension} item={item} />
                        ))}
                      </div>
                    </div>
                  </PaywallGate>
                )}
              </>
            )}
          </div>
        )}

        {/* TAB 2: Plain-Language East vs West Comparison + Interactive 6-Topic Q&A */}
        {deskTab === "dialectics" && (
          <div className="space-y-6">
            {/* Part A: 6-Dimension Side-by-Side Plain Comparison */}
            <section className="surface-card rounded-xl p-5 sm:p-6 space-y-5">
              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] tone-brand">
                  EAST VS. WEST · 白話對照室
                </div>
                <h3 className="font-serif-editorial font-bold text-lg sm:text-xl">
                  東方看外在時勢、西方看內心節奏：點選一個領域直接比較
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  同一件事從不同角度看，常常會有意外收穫。選一個你現在最關心的生活領域，看看兩邊分別怎麼說、合起來怎麼做最划算。
                </p>
              </div>

              {/* Zero-Horizontal-Scroll 6-Dimension Selector Grid */}
              <div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
                role="tablist"
                aria-label="選擇生活領域比較東西觀點"
              >
                {cv.dimensions.map((dim, idx) => {
                  const isActive = idx === activeDialecticIdx;
                  const eAvg = dim.eastAvg ?? dim.weightedScore ?? dim.confidence;
                  const wAvg = dim.westAvg ?? dim.weightedScore ?? dim.confidence;
                  const plainBadge = getPlainStatusBadge(dim.eastWestStatus);
                  return (
                    <button
                      key={dim.dimension}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDialecticIdx(idx)}
                      className={`rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer border min-h-[76px] flex flex-col justify-between ${
                        isActive
                          ? "btn-imperial border-transparent shadow-sm"
                          : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-accent)]"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-serif-editorial font-bold text-xs sm:text-[13px]">
                          {dim.dimension}
                        </div>
                        <span
                          className={`inline-block text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            isActive ? "bg-white/20 text-[var(--btn-primary-text)]" : "tag-neutral"
                          }`}
                        >
                          {plainBadge.label}
                        </span>
                      </div>
                      <div
                        className={`text-[10.5px] font-mono mt-1.5 ${
                          isActive ? "opacity-90" : "text-[var(--text-muted)]"
                        }`}
                      >
                        東 {eAvg} · 西 {wAvg}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Dimension Side-by-Side Plain View */}
              {(() => {
                const activeDim = cv.dimensions[activeDialecticIdx] || cv.dimensions[0];
                if (!activeDim) return null;
                const d = activeDim.dialectic;
                const plainBadge = getPlainStatusBadge(activeDim.eastWestStatus);
                const eVotes = (activeDim.votes || []).filter((v) => v.camp === "東方");
                const wVotes = (activeDim.votes || []).filter((v) => v.camp === "西方");
                return (
                  <div className="space-y-4 pt-1">
                    {/* Plain Translation First: Why do they agree or differ? */}
                    {d && (
                      <div className="rounded-xl p-4 sm:p-5 surface-elevated border border-[var(--border-accent)] space-y-2.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold tone-brand inline-flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            白話翻譯：為什麼兩邊會這樣說？
                          </span>
                          <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${plainBadge.pillClass}`}>
                            {plainBadge.label}
                          </span>
                        </div>
                        <p className="editorial-prose text-[13.5px] leading-[1.8] text-[var(--text-main)]">
                          {d.divergenceCause}
                        </p>
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                          {d.coherenceNote}
                        </p>
                      </div>
                    )}

                    {/* East vs West Side-by-Side */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Eastern Camp */}
                      <div
                        className="rounded-xl p-4 sm:p-5 surface-elevated border-l-2 space-y-3"
                        style={{ borderLeftColor: "var(--accent-jade)" }}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold tone-jade">
                            {d?.eastLensTitle || "東方怎麼看（外在環境與時勢）"}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full pill-jade font-bold">
                            平均 {activeDim.eastAvg ?? activeDim.weightedScore} 分
                          </span>
                        </div>
                        <p className="editorial-prose text-[13px] leading-[1.75] text-[var(--text-main)]">
                          {d?.eastThesis || activeDim.consensusVerdict}
                        </p>
                        {eVotes.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                            <div className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                              東方系統參考依據（{eVotes.length} 項）
                            </div>
                            <div className="space-y-1">
                              {eVotes.map((v, i) => (
                                <div
                                  key={`${v.systemKey}-${i}`}
                                  className="text-[11.5px] flex items-start justify-between gap-2 surface-card rounded-lg px-2.5 py-1.5"
                                >
                                  <span className="text-[var(--text-main)] leading-snug">
                                    <strong>{v.system}：</strong>
                                    {v.finding}
                                  </span>
                                  <span className="font-mono font-bold shrink-0 tone-jade">
                                    {v.score}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Western Camp */}
                      <div
                        className="rounded-xl p-4 sm:p-5 surface-elevated border-l-2 space-y-3"
                        style={{ borderLeftColor: "var(--accent-gold)" }}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold tone-gold">
                            {d?.westLensTitle || "西方怎麼看（內在心態與能量）"}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full pill-gold font-bold">
                            平均 {activeDim.westAvg ?? activeDim.weightedScore} 分
                          </span>
                        </div>
                        <p className="editorial-prose text-[13px] leading-[1.75] text-[var(--text-main)]">
                          {d?.westThesis || activeDim.consensusVerdict}
                        </p>
                        {wVotes.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                            <div className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                              西方與跨文化系統依據（{wVotes.length} 項）
                            </div>
                            <div className="space-y-1">
                              {wVotes.map((v, i) => (
                                <div
                                  key={`${v.systemKey}-${i}`}
                                  className="text-[11.5px] flex items-start justify-between gap-2 surface-card rounded-lg px-2.5 py-1.5"
                                >
                                  <span className="text-[var(--text-main)] leading-snug">
                                    <strong>{v.system}：</strong>
                                    {v.finding}
                                  </span>
                                  <span className="font-mono font-bold shrink-0 tone-gold">
                                    {v.score}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Upside + Risk + Combined Action */}
                    {d && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <div className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-1">
                            <div className="text-[11.5px] font-bold tone-jade">
                              能贏到什麼（最大加分點）
                            </div>
                            <p className="text-[12.5px] leading-relaxed text-[var(--text-main)]">
                              {d.netBenefitUpside}
                            </p>
                          </div>
                          <div className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-1">
                            <div className="text-[11.5px] font-bold tone-cinnabar">
                              風險在哪裡（先踩的煞車）
                            </div>
                            <p className="text-[12.5px] leading-relaxed text-[var(--text-main)]">
                              {d.netBenefitCost}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl px-4 py-3.5 surface-elevated border border-[var(--border-accent)] text-[13px] leading-relaxed text-[var(--text-main)]">
                          <strong className="tone-brand">合起來這樣做最划算：</strong>
                          {d.synthesisProtocol}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </section>

            {/* Part B: Interactive 6-Question Plain-Language Accordion */}
            {cv.eastWestEpistemology && cv.eastWestEpistemology.length > 0 && (
              <section className="surface-card rounded-xl p-5 sm:p-6 space-y-4">
                <div className="space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] tone-brand inline-flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    EAST-WEST Q&A · 新手也秒懂
                  </div>
                  <h3 className="font-serif-editorial font-bold text-lg sm:text-xl">
                    東西方命理 6 個最常見疑問（直接套用你的命盤回答）
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    點選任何一題展開，用生活比喻看懂八字、紫微與星座、人類圖到底差在哪裡。
                  </p>
                </div>

                <div className="space-y-2.5">
                  {cv.eastWestEpistemology.map((topic) => {
                    const isOpen = openQaId === topic.id;
                    return (
                      <article
                        key={topic.id}
                        className="rounded-xl surface-elevated border border-[var(--border-subtle)] overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenQaId(isOpen ? "" : topic.id)}
                          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer hover:bg-[var(--bg-card)]/40 transition-colors"
                          aria-expanded={isOpen}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="w-7 h-7 rounded-lg pill-gold font-serif-editorial font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                              {topic.numeral}
                            </span>
                            <div className="space-y-0.5 min-w-0">
                              <h4 className="font-serif-editorial font-bold text-sm sm:text-[15px] text-[var(--text-main)]">
                                {topic.title}
                              </h4>
                              <p className="text-[11.5px] text-[var(--text-muted)]">
                                {topic.subtitle}
                              </p>
                            </div>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: "easeOut" }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 pb-4 pt-1 space-y-3.5 border-t border-[var(--border-subtle)]">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 pt-2">
                                  <div
                                    className="rounded-xl p-3.5 surface-card border-l-2 space-y-2"
                                    style={{ borderLeftColor: "var(--accent-jade)" }}
                                  >
                                    <div className="flex items-center justify-between gap-2 flex-wrap">
                                      <span className="text-xs font-bold tone-jade">
                                        {topic.eastViewpoint.label}
                                      </span>
                                      <span className="text-[10.5px] text-[var(--text-muted)]">
                                        {topic.eastViewpoint.systems}
                                      </span>
                                    </div>
                                    <p className="text-[12.5px] leading-relaxed text-[var(--text-main)]">
                                      {topic.eastViewpoint.corePremise}
                                    </p>
                                    <div className="rounded-lg px-3 py-2 surface-elevated text-[11.5px] leading-relaxed text-[var(--text-main)]">
                                      <strong className="tone-jade">對應你的命盤：</strong>
                                      {topic.eastViewpoint.yourChartAnchor}
                                    </div>
                                  </div>

                                  <div
                                    className="rounded-xl p-3.5 surface-card border-l-2 space-y-2"
                                    style={{ borderLeftColor: "var(--accent-gold)" }}
                                  >
                                    <div className="flex items-center justify-between gap-2 flex-wrap">
                                      <span className="text-xs font-bold tone-gold">
                                        {topic.westViewpoint.label}
                                      </span>
                                      <span className="text-[10.5px] text-[var(--text-muted)]">
                                        {topic.westViewpoint.systems}
                                      </span>
                                    </div>
                                    <p className="text-[12.5px] leading-relaxed text-[var(--text-main)]">
                                      {topic.westViewpoint.corePremise}
                                    </p>
                                    <div className="rounded-lg px-3 py-2 surface-elevated text-[11.5px] leading-relaxed text-[var(--text-main)]">
                                      <strong className="tone-gold">對應你的命盤：</strong>
                                      {topic.westViewpoint.yourChartAnchor}
                                    </div>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[12.5px] leading-relaxed">
                                  <div className="rounded-lg px-3.5 py-2.5 surface-card">
                                    <span className="font-bold text-[var(--text-main)]">生活比喻：</span>
                                    <span className="text-[var(--text-muted)]">
                                      {topic.comparisonInsight}
                                    </span>
                                  </div>
                                  <div className="rounded-lg px-3.5 py-2.5 surface-card">
                                    <span className="font-bold tone-brand">平常怎麼用：</span>
                                    <span className="text-[var(--text-main)]">
                                      {topic.howToUseTogether}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}
          </div>
        )}

        {/* TAB 3: 6x10 Interactive Score Table */}
        {deskTab === "matrix" && (
          <section className="surface-card rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-serif-editorial font-bold text-lg">
                  6 × 10 十脈評分總表
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  點擊任意分數格，馬上查看該系統的白話解讀與計算依據
                </p>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="px-2 py-0.5 rounded-full pill-jade font-semibold">利好 ≥ 68</span>
                <span className="px-2 py-0.5 rounded-full pill-gold font-semibold">中性 53–67</span>
                <span className="px-2 py-0.5 rounded-full pill-cinnabar font-semibold">警示 ≤ 52</span>
              </div>
            </div>

            <div className="overflow-x-auto -mx-2 px-2">
              <table className="w-full min-w-[780px] border-separate border-spacing-1.5 text-xs">
                <thead>
                  <tr>
                    <th className="text-left text-[11px] font-semibold text-[var(--text-muted)] px-2 py-1">
                      生活領域
                    </th>
                    <th
                      colSpan={5}
                      className="text-center text-[11px] font-bold tone-jade py-1 rounded-lg surface-elevated"
                    >
                      東方五脈（外在時勢）
                    </th>
                    <th
                      colSpan={5}
                      className="text-center text-[11px] font-bold tone-gold py-1 rounded-lg surface-elevated"
                    >
                      西方五脈（內心節奏）
                    </th>
                    <th className="text-center text-[11px] font-semibold text-[var(--text-muted)] px-2 py-1">
                      綜合分
                    </th>
                  </tr>
                  <tr>
                    <th />
                    {MATRIX_SYSTEMS.map((ms) => (
                      <th
                        key={ms.key}
                        className="text-center text-[11px] font-semibold text-[var(--text-muted)] py-1"
                      >
                        {ms.short}
                      </th>
                    ))}
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {cv.dimensions.map((dim) => {
                    const voteMap = new Map(
                      (dim.votes || []).map((v) => [v.systemKey, v] as const)
                    );
                    return (
                      <tr key={dim.dimension}>
                        <td className="font-serif-editorial font-bold text-xs px-2 py-2 whitespace-nowrap">
                          {dim.dimension}
                        </td>
                        {MATRIX_SYSTEMS.map((ms) => {
                          const v = voteMap.get(ms.key);
                          if (!v) {
                            return (
                              <td
                                key={ms.key}
                                className="text-center text-[11px] text-[var(--text-muted)] surface-elevated rounded-xl py-2"
                              >
                                —
                              </td>
                            );
                          }
                          const cellClass =
                            v.polarity === "利好"
                              ? "pill-jade"
                              : v.polarity === "警示"
                              ? "pill-cinnabar"
                              : "pill-gold";

                          return (
                            <td key={ms.key} className="p-0">
                              <button
                                type="button"
                                onClick={() => setSelectedCell({ dimension: dim.dimension, vote: v })}
                                className={`w-full py-2.5 px-1.5 rounded-xl font-mono font-bold text-xs transition-transform hover:scale-[1.04] active:scale-[0.98] cursor-pointer ${cellClass}`}
                                title={`${v.system} · ${v.polarity} ${v.score}（點擊看白話說明）`}
                              >
                                {v.score}
                              </button>
                            </td>
                          );
                        })}
                        <td className="text-center px-2 py-2 surface-elevated rounded-xl font-mono">
                          <div className="font-bold tone-gold">
                            {dim.weightedScore ?? dim.confidence}
                          </div>
                          {dim.dispersion !== undefined && (
                            <div className="text-[10px] text-[var(--text-muted)]">
                              波動 ±{dim.dispersion}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 4: 10-System Weights & Verification Checks */}
        {deskTab === "systems" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <SystemLeaderboardColumn
                title="東方五脈（外在時勢與環境）"
                subtitle="格局 · 節氣 · 流年 · 空間"
                accentClass="tone-jade"
                systems={eastSystems}
              />
              <SystemLeaderboardColumn
                title="西方五脈（內在心態與能量）"
                subtitle="星象 · 能量 · 原型 · 週期"
                accentClass="tone-gold"
                systems={westSystems}
              />
            </div>

            {cv.consistencyAudit && (
              <section className="surface-card rounded-xl p-5 space-y-3">
                <button
                  type="button"
                  onClick={() => setAuditExpanded((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                  aria-expanded={auditExpanded}
                >
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <ShieldCheck className="w-4 h-4 tone-jade shrink-0" />
                    <span className="font-serif-editorial font-bold text-base">
                      系統交叉校驗檢核紀錄
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full pill-jade font-mono font-bold">
                      {cv.consistencyAudit.passedCount} / {cv.consistencyAudit.totalChecks} 項通過
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <span>{auditExpanded ? "收合明細" : "展開檢核明細"}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        auditExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {auditExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2">
                        {cv.consistencyAudit.checks.map((chk) => (
                          <div
                            key={chk.key}
                            className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1 text-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0" />
                                {chk.label}
                              </span>
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                  chk.passed ? "pill-jade" : "pill-cinnabar"
                                }`}
                              >
                                {chk.passed ? "通過" : "校準中"}
                              </span>
                            </div>
                            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                              {chk.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-2 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] flex items-center justify-between flex-wrap gap-2">
                  <span>
                    本次推算已同步核對 {data.meta.integratedSkills.length} 套東西方曆法與命理核心模組
                  </span>
                  <span>全站統一排盤基準</span>
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      {/* Cell Detail Dialog for Matrix Inspection */}
      <AppDialog
        open={Boolean(selectedCell)}
        onOpenChange={(open) => {
          if (!open) setSelectedCell(null);
        }}
        title={
          selectedCell
            ? `${selectedCell.dimension} · ${selectedCell.vote.system}`
            : "系統評分說明"
        }
        description={
          selectedCell
            ? `${selectedCell.vote.camp}陣營 ｜ 比重 ${selectedCell.vote.weight}% ｜ 依據：${selectedCell.vote.basis}`
            : undefined
        }
      >
        {selectedCell && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between surface-elevated rounded-xl px-4 py-3 border border-[var(--border-subtle)]">
              <span className="text-xs text-[var(--text-muted)]">本領域評分與訊號</span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                  selectedCell.vote.polarity === "利好"
                    ? "pill-jade"
                    : selectedCell.vote.polarity === "警示"
                    ? "pill-cinnabar"
                    : "pill-gold"
                }`}
              >
                {selectedCell.vote.polarity} · {selectedCell.vote.score} 分
              </span>
            </div>
            <p className="editorial-prose text-[13.5px] leading-relaxed text-[var(--text-main)]">
              {selectedCell.vote.finding}
            </p>
          </div>
        )}
      </AppDialog>
    </div>
  );
}
