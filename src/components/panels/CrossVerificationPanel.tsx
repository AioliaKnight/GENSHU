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
          aria-label="十脈雙環共振羅盤"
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
            綜合共振
          </span>
          <span className="text-2xl font-mono font-bold tone-gold leading-none mt-0.5">
            {resonance}
          </span>
          <span className="text-[10px] tone-jade font-mono font-bold mt-1">
            同頻 {eastWestSync}%
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 text-[10.5px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-gold)" }} />
          外環共振
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-jade)" }} />
          內環同頻
        </span>
      </div>
    </div>
  );
}

/**
 * Clean 6-Dimension East vs West Resonance Radar Chart (SVG)
 * Visualizes Eastern 5 vs Western 5 scores across all 6 life arenas at a glance.
 */
function SixDimRadarChart({ dimensions }: { dimensions: CrossVerificationItem[] }) {
  const cx = 115;
  const cy = 105;
  const maxR = 66;
  const count = Math.min(6, dimensions.length);
  if (count < 3) return null;

  const pointAt = (idx: number, val: number) => {
    const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / count;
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
        六維東西共振雷達
      </div>
      <svg
        viewBox="0 0 230 210"
        className="w-[205px] h-[186px] select-none"
        role="img"
        aria-label="六維東西方五脈共振雷達圖"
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
          fill="var(--accent-gold)"
          fillOpacity="0.22"
          stroke="var(--accent-gold)"
          strokeWidth="2"
        />
        <polygon
          points={westPoly}
          fill="var(--accent-indigo)"
          fillOpacity="0.18"
          stroke="var(--accent-indigo)"
          strokeWidth="2"
        />
      </svg>
      <div className="flex items-center gap-3 text-[10.5px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-1.5 rounded-sm" style={{ backgroundColor: "var(--accent-gold)" }} />
          東方五脈
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2.5 h-1.5 rounded-sm" style={{ backgroundColor: "var(--accent-indigo)" }} />
          西方五脈
        </span>
      </div>
    </div>
  );
}

function DimensionCardV2({ item }: { item: CrossVerificationItem }) {
  const [expanded, setExpanded] = useState(false);
  const wScore = item.weightedScore ?? item.confidence;
  const agree = item.agreementRate ?? item.confidence;
  const dispersion = item.dispersion;
  const eastAvg = item.eastAvg ?? wScore;
  const westAvg = item.westAvg ?? wScore;
  const voteCount = item.votes?.length ?? item.evidences.length;

  const ewClass =
    item.eastWestStatus === "東西同頻"
      ? "pill-jade"
      : item.eastWestStatus === "東西分歧"
      ? "pill-cinnabar"
      : "pill-indigo";

  const signalClass =
    item.signalType === "強共識信號"
      ? "pill-jade"
      : item.signalType === "矛盾信號"
      ? "pill-cinnabar"
      : "pill-gold";

  const barGradient =
    item.signalType === "強共識信號"
      ? "linear-gradient(90deg, var(--accent-jade), var(--accent-gold))"
      : item.signalType === "矛盾信號"
      ? "linear-gradient(90deg, var(--accent-cinnabar), var(--accent-ochre))"
      : "linear-gradient(90deg, var(--accent-gold), var(--accent-indigo))";

  return (
    <article className="surface-card rounded-xl p-5 flex flex-col justify-between gap-4 card-interactive">
      <div className="space-y-3.5">
        {/* Top Row: Dimension Title + Pills + Score */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-serif-editorial font-bold text-lg tracking-tight">
                {item.dimension}
              </h4>
              {item.eastWestStatus && (
                <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-semibold ${ewClass}`}>
                  {item.eastWestStatus}
                </span>
              )}
              <span className={`text-[10.5px] px-2 py-0.5 rounded-full font-semibold ${signalClass}`}>
                {item.signalType}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[11.5px] text-[var(--text-muted)] flex-wrap">
              <span>
                共識一致率 <strong className="font-mono text-[var(--text-main)]">{agree}%</strong>
              </span>
              {dispersion !== undefined && (
                <span>
                  離散度 <strong className="font-mono text-[var(--text-main)]">±{dispersion}</strong>
                </span>
              )}
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="text-2xl font-mono font-bold tone-gold leading-none">
              {wScore}
            </div>
            <div className="text-[10px] text-[var(--text-muted)] mt-1">加權均分</div>
          </div>
        </div>

        {/* Score Bar + East/West Dual Progress */}
        <div className="space-y-2">
          <div className="h-2 rounded-full bar-track overflow-hidden">
            <div
              className="h-full rounded-full animate-bar-reveal"
              style={{ width: `${wScore}%`, background: barGradient }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-gold)" }} />
              東方五脈 <strong className="text-[var(--text-main)]">{eastAvg}</strong>
            </span>
            <span className="text-[10.5px]">
              差值 {Math.abs(eastAvg - westAvg)} 分
            </span>
            <span className="inline-flex items-center gap-1.5">
              西方五脈 <strong className="text-[var(--text-main)]">{westAvg}</strong>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: "var(--accent-indigo)" }} />
            </span>
          </div>
        </div>

        {/* Plain-Language Consensus Verdict */}
        <p className="editorial-prose text-[13.5px] leading-relaxed text-[var(--text-main)]">
          {item.consensusVerdict}
        </p>

        {/* Actionable Plain Advice */}
        {item.plainActionAdvice && (
          <div className="rounded-xl px-3.5 py-2.5 surface-elevated border border-[var(--border-subtle)] space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-bold tone-jade">
              <Target className="w-3.5 h-3.5 shrink-0" />
              <span>白話行動指南</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-main)]">
              {item.plainActionAdvice}
            </p>
          </div>
        )}

        {/* Counter-Evidence & Voices */}
        <div
          className="rounded-xl px-3.5 py-2.5 border-l-2 space-y-1.5"
          style={{
            borderLeftColor: "var(--accent-cinnabar)",
            backgroundColor: "var(--bg-card-elevated)",
          }}
        >
          <div className="flex items-start gap-2 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
            <Scale className="w-3.5 h-3.5 shrink-0 mt-0.5 tone-cinnabar" />
            <span>{item.counterEvidence}</span>
          </div>
          {(item.strongestVoice || item.sharpestDissent) && (
            <div className="flex items-center gap-2 flex-wrap pt-0.5 text-[10.5px]">
              {item.strongestVoice && (
                <span className="px-2 py-0.5 rounded-md pill-jade font-medium">
                  最強背書：{item.strongestVoice}
                </span>
              )}
              {item.sharpestDissent && (
                <span className="px-2 py-0.5 rounded-md pill-cinnabar font-medium">
                  最嚴警示：{item.sharpestDissent}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Compact East vs West Viewpoint & Net-Benefit Preview */}
      {item.dialectic && (
        <div className="rounded-xl p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap text-[11px]">
            <span className="font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 tone-brand" />
              東西視角與淨收益拆解
            </span>
            <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
              內聚度：東 {item.dialectic.eastCoherence}% · 西 {item.dialectic.westCoherence}%
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11.5px] leading-relaxed">
            <div className="rounded-lg px-2.5 py-2 surface-card border border-[var(--border-subtle)] space-y-0.5">
              <div className="text-[10.5px] font-bold tone-jade">東方切角（外境與格局）</div>
              <p className="text-[var(--text-muted)]">{item.dialectic.eastThesis}</p>
            </div>
            <div className="rounded-lg px-2.5 py-2 surface-card border border-[var(--border-subtle)] space-y-0.5">
              <div className="text-[10.5px] font-bold tone-gold">西方切角（心智與能量）</div>
              <p className="text-[var(--text-muted)]">{item.dialectic.westThesis}</p>
            </div>
          </div>
          <p className="text-[11.5px] leading-relaxed text-[var(--text-main)]">
            <strong className="tone-brand">雙脈合參：</strong>
            {item.dialectic.synthesisProtocol}
          </p>
        </div>
      )}

      {/* Expandable 10-System Votes Drawer (Collapsed by Default) */}
      <div className="pt-2 border-t border-[var(--border-subtle)]">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="w-full flex items-center justify-between text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors py-1 cursor-pointer"
          aria-expanded={expanded}
        >
          <span>
            {expanded ? "收合" : "展開"}十脈逐項投票明細（{voteCount} 系統）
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
              <div className="space-y-1.5 pt-2.5">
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
                              權重 {v.weight}%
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
      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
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
                  <span className="text-[var(--text-muted)]">權重 {sys.weightPct}%</span>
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
                    對齊 {sys.consensusAlignment}%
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
    a.download = `mingli-cross-verification-${data.meta.targetYear}.json`;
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
      ? "東方格局與西方星象高度一致，今年方向明確，順勢推進勝率高。"
      : eastScore > westScore
      ? `東方五脈領先西方 ${eastWestDiff} 分：流年現實機會強於內在心理準備，建議先卡位再邊走邊調。`
      : `西方五脈領先東方 ${eastWestDiff} 分：內在潛能與直覺走在前頭，現實外部條件需要多一點耐心鋪墊。`;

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
      label: "六維全景剖析",
      icon: <Layers className="w-3.5 h-3.5" />,
      badge: `${cv.dimensions.length}`,
    },
    {
      id: "dialectics",
      label: "東西論點詳解",
      icon: <Scale className="w-3.5 h-3.5" />,
      badge: "6 題",
    },
    {
      id: "matrix",
      label: "6×10 熱力矩陣",
      icon: <Grid3X3 className="w-3.5 h-3.5" />,
    },
    {
      id: "systems",
      label: "十脈權重與稽核",
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      badge: cv.consistencyAudit
        ? `${cv.consistencyAudit.passedCount}/${cv.consistencyAudit.totalChecks}`
        : undefined,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Executive Verdict Hero with Dual-Ring Gauge + 6D Radar */}
      <SongFolioHero
        eyebrow="01 · EAST-WEST CROSS VERIFICATION"
        sealLabel="卷二・十脈論證"
        title={
          cv.smartArbitration
            ? `年度總定調：${cv.smartArbitration.overallActionPosture}`
            : "十脈交叉驗證總覽"
        }
        subtitle={
          cv.algorithmVersion
            ? "東西十脈交叉驗證 · 六維真實對齊引擎"
            : "東西十脈交叉驗證 · 六維同頻共識分析"
        }
        actions={
          <button
            type="button"
            onClick={downloadFullJson}
            className="px-3.5 py-1.5 rounded-md text-xs font-semibold btn-secondary transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 tone-brand" />
            {canExport ? "匯出 JSON" : "升級匯出 JSON"}
          </button>
        }
        meta={
          cv.algorithmVersion ? (
            <span className="tier-meta-item">{cv.algorithmVersion}</span>
          ) : undefined
        }
      >
        {data.meta.unknownTimeNotice && (
          <div className="editorial-callout callout-cinnabar text-xs flex items-start gap-2 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 tone-cinnabar" />
            <span>{data.meta.unknownTimeNotice}</span>
          </div>
        )}

        {/* Dual-Ring Gauge + Executive Prose + East/West Bars + 6D Radar */}
        <div className="flex flex-col xl:flex-row items-center xl:items-stretch gap-6">
          <div className="flex items-center justify-center">
            <ResonanceDualRingGauge
              resonance={cv.overallResonanceScore}
              eastWestSync={dimSync}
            />
          </div>

          <div className="flex-1 min-w-0 space-y-4 w-full flex flex-col justify-between">
            <p className="editorial-prose text-sm sm:text-[15px] leading-relaxed text-[var(--text-main)]">
              {cv.executiveSummary}
            </p>

            {/* East vs West Balance Bar (Aligned with Overview: East=Celadon Jade, West=Tea Gold) */}
            <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
              <div className="flex items-center justify-between text-xs flex-wrap gap-2">
                <span className="font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 tone-brand" />
                  東西方陣營對照
                </span>
                <span className="font-mono text-[11px] tone-brand font-bold">
                  六維真實同頻 {dimSync}%
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11.5px]">
                    <span className="text-[var(--text-muted)]">東方五脈（八字·紫微·姓名·奇門·風水）</span>
                    <strong className="font-mono tone-jade">{eastScore}</strong>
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
                    <span className="text-[var(--text-muted)]">西方五脈（星盤·人類圖·塔羅·月宿·靈數）</span>
                    <strong className="font-mono tone-gold">{westScore}</strong>
                  </div>
                  <div className="h-2 rounded-full bar-track overflow-hidden">
                    <div
                      className="h-full rounded-full animate-bar-reveal"
                      style={{ width: `${westScore}%`, backgroundColor: "var(--accent-gold)" }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-[12px] text-[var(--text-muted)] leading-relaxed">
                {eastWestComment}
              </p>
            </div>

            {/* 3 Clean KPI Tiles */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="surface-elevated rounded-xl px-3.5 py-2.5 text-center border border-[var(--border-subtle)]">
                <div className="text-[10.5px] text-[var(--text-muted)]">強共識維度</div>
                <div className="text-lg font-mono font-bold tone-jade mt-0.5">
                  {strongCount}
                  <span className="text-xs font-normal text-[var(--text-muted)]"> / 6</span>
                </div>
              </div>
              <div className="surface-elevated rounded-xl px-3.5 py-2.5 text-center border border-[var(--border-subtle)]">
                <div className="text-[10.5px] text-[var(--text-muted)]">六維同頻率</div>
                <div className="text-lg font-mono font-bold tone-gold mt-0.5">
                  {dimSync}%
                </div>
              </div>
              <div className="surface-elevated rounded-xl px-3.5 py-2.5 text-center border border-[var(--border-subtle)]">
                <div className="text-[10.5px] text-[var(--text-muted)]">分歧張力點</div>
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

      {/* 2. User-Oriented Complete Ten-System Life Synthesis (Always visible, zero jargon) */}
      {cv.userLifeSynthesis && (
        <section className="surface-card rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-serif-editorial font-bold text-lg inline-flex items-center gap-2">
              <BookOpen className="w-4 h-4 tone-gold" />
              給你的十脈白話命理全書
            </h3>
            <span className="text-xs text-[var(--text-muted)]">
              整合八字・紫微・星盤・人類圖・吠陀・靈數・奇門的完整生活版總解
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-bold tone-gold inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                一、你的核心底牌（天賦與性格底色）
              </div>
              <p className="editorial-prose text-[13.5px] leading-relaxed text-[var(--text-main)]">
                {cv.userLifeSynthesis.coreEdge}
              </p>
            </div>

            <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-bold tone-jade inline-flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5" />
                二、事業與財富實戰節奏
              </div>
              <p className="editorial-prose text-[13.5px] leading-relaxed text-[var(--text-main)]">
                {cv.userLifeSynthesis.wealthAndCareerPlaybook}
              </p>
            </div>

            <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-bold tone-cinnabar inline-flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5" />
                三、感情與核心人際邊界
              </div>
              <p className="editorial-prose text-[13.5px] leading-relaxed text-[var(--text-main)]">
                {cv.userLifeSynthesis.loveAndSocialGuide}
              </p>
            </div>

            <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-bold tone-indigo inline-flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5" />
                四、流年時間軸與身心回血節律
              </div>
              <p className="editorial-prose text-[13.5px] leading-relaxed text-[var(--text-main)]">
                {cv.userLifeSynthesis.annualRhythmAndWellness}
              </p>
            </div>
          </div>

          {cv.userLifeSynthesis.quickCheckpoints.length > 0 && (
            <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
              <div className="text-xs font-bold text-[var(--text-muted)]">
                看完就能直接照做的 4 個年度檢核點
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
        </section>
      )}

      {/* 3. Smart Arbitration & 3 Action Directives */}
      {cv.smartArbitration && (
        <section className="surface-card rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-serif-editorial font-bold text-lg inline-flex items-center gap-2">
              <Zap className="w-4 h-4 tone-gold" />
              智慧仲裁與年度行動鐵律
            </h3>
            <span className="text-xs text-[var(--text-muted)]">
              由十脈加權分數與實盤反證自動提煉
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div
              className="rounded-xl p-4 surface-elevated border-l-2 space-y-1.5"
              style={{ borderLeftColor: "var(--accent-jade)" }}
            >
              <div className="text-[11px] font-bold tone-jade tracking-wide">
                核心共振紅利（今年最該加碼）
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-main)]">
                <strong>{cv.smartArbitration.topSynergyDimension}：</strong>
                {cv.smartArbitration.topSynergySummary}
              </p>
            </div>
            <div
              className="rounded-xl p-4 surface-elevated border-l-2 space-y-1.5"
              style={{ borderLeftColor: "var(--accent-cinnabar)" }}
            >
              <div className="text-[11px] font-bold tone-cinnabar tracking-wide">
                首要防禦盲區（今年最該設止損）
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-main)]">
                <strong>{cv.smartArbitration.topBlindSpotDimension}：</strong>
                {cv.smartArbitration.topBlindSpotSummary}
              </p>
            </div>
          </div>

          {cv.smartArbitration.actionDirectives && cv.smartArbitration.actionDirectives.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <div className="text-xs font-bold text-[var(--text-muted)] tracking-wide">
                今年勝率最高的 3 條白話執行鐵律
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
                    <p className="text-xs leading-relaxed text-[var(--text-main)]">{rule}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {cv.smartArbitration.divergenceSummary && (
            <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-2 border-t border-[var(--border-subtle)]">
              <strong className="text-[var(--text-main)]">分歧裁決說明：</strong>
              {cv.smartArbitration.divergenceSummary}
            </p>
          )}
        </section>
      )}

      {/* 4. Segmented 3-Tab Cross-Verification Desk */}
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg segmented-track"
            role="tablist"
            aria-label="十脈交叉驗證檢視模式"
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
                  { id: "strong", label: `強共識 (${strongCount})` },
                  { id: "divergent", label: `分歧張力 (${divergentCount})` },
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

        {/* TAB 1: Six-Dimension Gallery */}
        {deskTab === "dimensions" && (
          <div className="space-y-5">
            {freeDimensions.length === 0 && proDimensions.length === 0 ? (
              <div className="surface-card rounded-xl p-8 text-center text-sm text-[var(--text-muted)]">
                目前篩選條件下沒有符合的維度，請切換回「全部」查看完整六維交叉驗證。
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
                    title="解鎖其餘 3 大人生維度十脈交叉驗證"
                    description="升級專業版即可檢視壓力健康、流年轉折與天賦決策的完整十脈投票與白話行動指南。"
                    bullets={[
                      "十脈加權均分、離散度與東西方陣營對照",
                      "每個維度專屬白話行動建議與實盤反證",
                      "展開 10 大系統逐項評分與推算依據",
                    ]}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
                        <span className="font-semibold">進階三維交叉剖析（健康 · 流年 · 天賦）</span>
                        <span>展開每張卡片可檢視十脈完整投票</span>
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

        {/* TAB 2: East vs West Comparative Dialectics & Epistemology */}
        {deskTab === "dialectics" && (
          <div className="space-y-6">
            {/* Part A: Personalized 6-Dimension East vs West Dialectic Switcher */}
            <section className="surface-card rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div className="space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] tone-brand">
                    EAST VS. WEST DIALECTICS · 你的實盤辯證
                  </div>
                  <h3 className="font-serif-editorial font-bold text-lg sm:text-xl">
                    六大人生維度：東方與西方為何一致或不同調？
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    點選下方任一人生維度，直接對照東方五脈（外境結構・氣數流年）與西方五脈（心理驅力・能量節律）的實盤證據、陣營內聚度與淨收益策略。
                  </p>
                </div>
              </div>

              {/* Zero-Horizontal-Scroll 6-Dimension Selector Grid */}
              <div
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
                role="tablist"
                aria-label="選擇人生維度檢視東西論點對照"
              >
                {cv.dimensions.map((dim, idx) => {
                  const isActive = idx === activeDialecticIdx;
                  const eAvg = dim.eastAvg ?? dim.weightedScore ?? dim.confidence;
                  const wAvg = dim.westAvg ?? dim.weightedScore ?? dim.confidence;
                  return (
                    <button
                      key={dim.dimension}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveDialecticIdx(idx)}
                      className={`rounded-xl px-3 py-2.5 text-left transition-all cursor-pointer border min-h-[72px] flex flex-col justify-between ${
                        isActive
                          ? "btn-imperial border-transparent shadow-sm"
                          : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-accent)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-serif-editorial font-bold text-xs sm:text-[13px]">
                          {dim.dimension}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                            isActive ? "bg-white/20 text-[var(--btn-primary-text)]" : "tag-neutral"
                          }`}
                        >
                          {dim.eastWestStatus || "對照"}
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

              {/* Selected Dimension Deep Side-by-Side Comparison */}
              {(() => {
                const activeDim = cv.dimensions[activeDialecticIdx] || cv.dimensions[0];
                if (!activeDim) return null;
                const d = activeDim.dialectic;
                const eVotes = (activeDim.votes || []).filter((v) => v.camp === "東方");
                const wVotes = (activeDim.votes || []).filter((v) => v.camp === "西方");
                return (
                  <div className="space-y-4 pt-1">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {/* Eastern Camp Viewpoint */}
                      <div
                        className="rounded-xl p-4 sm:p-5 surface-elevated border-l-2 space-y-3"
                        style={{ borderLeftColor: "var(--accent-jade)" }}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold tone-jade">
                            {d?.eastLensTitle || "東方五脈視角（外境結構・氣數時勢）"}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full pill-jade font-bold">
                            均分 {activeDim.eastAvg ?? activeDim.weightedScore} · 內聚 {d?.eastCoherence ?? 80}%
                          </span>
                        </div>
                        <p className="editorial-prose text-[13px] leading-relaxed text-[var(--text-main)]">
                          {d?.eastThesis || activeDim.consensusVerdict}
                        </p>
                        {eVotes.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                            <div className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                              東方參評系統實證（{eVotes.length} 脈）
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

                      {/* Western Camp Viewpoint */}
                      <div
                        className="rounded-xl p-4 sm:p-5 surface-elevated border-l-2 space-y-3"
                        style={{ borderLeftColor: "var(--accent-gold)" }}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-xs font-bold tone-gold">
                            {d?.westLensTitle || "西方五脈視角（心理原型・能量節律）"}
                          </span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full pill-gold font-bold">
                            均分 {activeDim.westAvg ?? activeDim.weightedScore} · 內聚 {d?.westCoherence ?? 80}%
                          </span>
                        </div>
                        <p className="editorial-prose text-[13px] leading-relaxed text-[var(--text-main)]">
                          {d?.westThesis || activeDim.consensusVerdict}
                        </p>
                        {wVotes.length > 0 && (
                          <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                            <div className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                              西方與跨文化參評實證（{wVotes.length} 脈）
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

                    {/* Divergence Cause + Net-Benefit Upside/Cost + Synthesis Protocol */}
                    {d && (
                      <div className="rounded-xl p-4 sm:p-5 surface-elevated border border-[var(--border-subtle)] space-y-3.5">
                        <div className="space-y-1.5">
                          <div className="text-xs font-bold tone-brand inline-flex items-center gap-1.5">
                            <Compass className="w-3.5 h-3.5" />
                            共振與溫差成因解析（{activeDim.eastWestStatus}）
                          </div>
                          <p className="editorial-prose text-[13px] leading-relaxed text-[var(--text-main)]">
                            {d.divergenceCause}
                          </p>
                          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                            {d.coherenceNote}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          <div className="rounded-xl p-3.5 surface-card border border-[var(--border-subtle)] space-y-1">
                            <div className="text-[11px] font-bold tone-jade">淨收益亮點（能贏到什麼）</div>
                            <p className="text-xs leading-relaxed text-[var(--text-main)]">
                              {d.netBenefitUpside}
                            </p>
                          </div>
                          <div className="rounded-xl p-3.5 surface-card border border-[var(--border-subtle)] space-y-1">
                            <div className="text-[11px] font-bold tone-cinnabar">代價與煞車線（風險在哪）</div>
                            <p className="text-xs leading-relaxed text-[var(--text-main)]">
                              {d.netBenefitCost}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl px-4 py-3 surface-card border border-[var(--border-accent)] text-xs leading-relaxed text-[var(--text-main)]">
                          <strong className="tone-brand">實戰合參建議：</strong>
                          {d.synthesisProtocol}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </section>

            {/* Part B: 6 Fundamental East vs West Epistemology & Methodology Chapters */}
            {cv.eastWestEpistemology && cv.eastWestEpistemology.length > 0 && (
              <section className="space-y-4">
                <div className="px-1 space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-[0.18em] tone-brand">
                    COMPARATIVE METAPHYSICS · 東西方底層觀點總覽
                  </div>
                  <h3 className="font-serif-editorial font-bold text-lg sm:text-xl">
                    六大核心命題：一次看懂東西方命理的差異與互補
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    每項命題皆直接錨定你的真實命盤數據，讓你不再困惑「為什麼八字跟星座講的切入點不一樣」，學會把兩套系統合成自己的決策儀表板。
                  </p>
                </div>

                <div className="space-y-4">
                  {cv.eastWestEpistemology.map((topic) => (
                    <article
                      key={topic.id}
                      className="surface-card rounded-xl p-5 sm:p-6 space-y-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-8 h-8 rounded-lg pill-gold font-serif-editorial font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                          {topic.numeral}
                        </span>
                        <div className="space-y-0.5 min-w-0">
                          <h4 className="font-serif-editorial font-bold text-base sm:text-lg">
                            {topic.title}
                          </h4>
                          <p className="text-xs text-[var(--text-muted)]">{topic.subtitle}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                        {/* East Column */}
                        <div
                          className="rounded-xl p-4 surface-elevated border-l-2 space-y-2"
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
                          <p className="text-xs leading-relaxed text-[var(--text-main)]">
                            {topic.eastViewpoint.corePremise}
                          </p>
                          <div className="rounded-lg px-3 py-2 surface-card text-[11.5px] leading-relaxed text-[var(--text-main)]">
                            <strong className="tone-jade">你的實盤印證：</strong>
                            {topic.eastViewpoint.yourChartAnchor}
                          </div>
                        </div>

                        {/* West Column */}
                        <div
                          className="rounded-xl p-4 surface-elevated border-l-2 space-y-2"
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
                          <p className="text-xs leading-relaxed text-[var(--text-main)]">
                            {topic.westViewpoint.corePremise}
                          </p>
                          <div className="rounded-lg px-3 py-2 surface-card text-[11.5px] leading-relaxed text-[var(--text-main)]">
                            <strong className="tone-gold">你的實盤印證：</strong>
                            {topic.westViewpoint.yourChartAnchor}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 border-t border-[var(--border-subtle)] text-xs leading-relaxed">
                        <div className="space-y-1">
                          <span className="font-bold text-[var(--text-main)]">核心差異洞察：</span>
                          <span className="text-[var(--text-muted)]">{topic.comparisonInsight}</span>
                        </div>
                        <div className="space-y-1">
                          <span className="font-bold tone-brand">兩套合起來怎麼用：</span>
                          <span className="text-[var(--text-main)]">{topic.howToUseTogether}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* TAB 3: 6x10 Interactive Voting Matrix */}
        {deskTab === "matrix" && (
          <section className="surface-card rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-serif-editorial font-bold text-lg">
                  6 × 10 東西十脈投票熱力矩陣
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  點擊任意分數格即可檢視該系統的推算依據與白話論斷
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
                      人生維度
                    </th>
                    <th
                      colSpan={5}
                      className="text-center text-[11px] font-bold tone-gold py-1 rounded-lg surface-elevated"
                    >
                      東方五脈
                    </th>
                    <th
                      colSpan={5}
                      className="text-center text-[11px] font-bold tone-indigo py-1 rounded-lg surface-elevated"
                    >
                      西方五脈
                    </th>
                    <th className="text-center text-[11px] font-semibold text-[var(--text-muted)] px-2 py-1">
                      加權 / 離散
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
                                title={`${v.system} · ${v.polarity} ${v.score}（點擊看詳情）`}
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
                              ±{dim.dispersion}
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

        {/* TAB 3: 10-System Weights & Zero-Conflict Audit */}
        {deskTab === "systems" && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <SystemLeaderboardColumn
                title="東方五脈陣營"
                subtitle="格局 · 節氣 · 流年 · 空間"
                accentClass="tone-gold"
                systems={eastSystems}
              />
              <SystemLeaderboardColumn
                title="西方五脈陣營"
                subtitle="星象 · 能量 · 原型 · 週期"
                accentClass="tone-indigo"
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
                      零矛盾一致性稽核
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full pill-jade font-mono font-bold">
                      {cv.consistencyAudit.passedCount} / {cv.consistencyAudit.totalChecks} 項通過
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <span>{auditExpanded ? "收合明細" : "展開明細"}</span>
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
                    本次推算已同步校驗 {data.meta.integratedSkills.length} 套東西方天文曆法與古典命理核心模組
                  </span>
                  <span className="font-mono">Single Source of Truth</span>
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
            : "系統投票明細"
        }
        description={
          selectedCell
            ? `陣營：${selectedCell.vote.camp} ｜ 權重：${selectedCell.vote.weight}% ｜ 依據：${selectedCell.vote.basis}`
            : undefined
        }
      >
        {selectedCell && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between surface-elevated rounded-xl px-4 py-3 border border-[var(--border-subtle)]">
              <span className="text-xs text-[var(--text-muted)]">本維度評分與極性</span>
              <span
                className={`px-3 py-1 rounded-full font-mono font-bold text-xs ${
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
            <p className="editorial-prose leading-relaxed text-[var(--text-main)]">
              {selectedCell.vote.finding}
            </p>
          </div>
        )}
      </AppDialog>
    </div>
  );
}
