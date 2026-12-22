"use client";

import { CANVAS_GOLD_ON_DARK, CANVAS_SEAL_BG, CANVAS_SEAL_INK, WUXING_SONG_GLAZE } from "@/lib/palette";

import React, { useState } from "react";
import type { MonthlyFortuneItem, PersonalTopicReading, UnifiedAnalysisResponse } from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { PaywallGate } from "@/components/common/PaywallGate";
import { AppDialog } from "@/components/common/AppDialog";
import { MonthlyDetailModalBody } from "@/components/common/MonthlyDetailModalBody";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { GENSHU_ENSO_PATH, GENSHU_TAIJI_PATH } from "@/components/common/BrandEmblem";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Coins,
  Compass,
  Download,
  Heart,
  Milestone,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import type { TabKey } from "@/components/layout/MobileBottomNav";
import { composeTopicConsensusBadge } from "@/lib/data/overviewAndDossierNarrativeDB";

const TOPIC_ICONS: Record<PersonalTopicReading["key"], React.ComponentType<{ className?: string }>> = {
  personality: UserCheck,
  career: Briefcase,
  wealth: Coins,
  love: Heart,
  health: Activity,
  social: Users,
};

type ShareCardEdition = "celadon" | "xuan" | "obsidian";

/** Canvas-safe text fitting: shrink font until text fits maxWidth (never truncate mid-sentence). */
function fitFont(ctx: CanvasRenderingContext2D, text: string, weight: string, size: number, family: string, maxWidth: number, minSize = 15): number {
  let s = size;
  ctx.font = `${weight} ${s}px ${family}`;
  while (ctx.measureText(text).width > maxWidth && s > minSize) {
    s -= 1;
    ctx.font = `${weight} ${s}px ${family}`;
  }
  return s;
}
function wrapCanvasText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const chars = Array.from(text.trim());
  const lines: string[] = [];
  let cur = "";
  for (const ch of chars) {
    if (ctx.measureText(cur + ch).width > maxWidth && cur) {
      lines.push(cur); cur = ch;
      if (lines.length >= maxLines) break;
    } else cur += ch;
  }
  if (lines.length < maxLines && cur) lines.push(cur);
  else if (lines.length === maxLines && cur) lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
  return lines;
}
/** True white-character seal: solid cinnabar ground, white glyphs (one per card). */
function drawWhiteSeal(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.fillStyle = CANVAS_SEAL_BG;
  ctx.beginPath();
  const w = size * 1.9;
  ctx.roundRect(x - (w - size), y, w, size, 6);
  ctx.fill();
  ctx.fillStyle = CANVAS_SEAL_INK;
  ctx.textAlign = "center";
  // CIS §9.1 印章英文為主：GENSHU 單行完整入印，中文小字輔助
  ctx.font = `700 ${Math.round(size * 0.34)}px Cinzel, Georgia, serif`;
  ctx.fillText("GENSHU", x - (w - size) + w / 2, y + size * 0.52);
  ctx.font = `500 ${Math.round(size * 0.2)}px 'Noto Serif TC', serif`;
  ctx.fillText("玄樞", x - (w - size) + w / 2, y + size * 0.84);
  ctx.restore();
}


function drawOriginalEnsoEmblem(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  boxSize: number,
  edition: ShareCardEdition
) {
  const isObsidian = edition === "obsidian";
  const isCeladon = edition === "celadon";
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, boxSize, boxSize, 18);
  ctx.fillStyle = isObsidian ? "#1f1d1a" : isCeladon ? "#315f59" : "#ffffff";
  ctx.fill();
  ctx.strokeStyle = isObsidian
    ? "rgba(223, 199, 154, 0.42)"
    : isCeladon
    ? "rgba(248, 245, 238, 0.34)"
    : "rgba(60, 110, 103, 0.28)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const pad = boxSize * 0.1;
  const scale = (boxSize - pad * 2) / 40;
  ctx.translate(x + pad, y + pad);
  ctx.scale(scale, scale);

  const ensoColor = isObsidian ? CANVAS_GOLD_ON_DARK : isCeladon ? "#f8f5ee" : "#3c6e67";
  const cutoutColor = isObsidian ? "#1f1d1a" : isCeladon ? "#315f59" : "#ffffff";
  ctx.fillStyle = ensoColor;
  ctx.fill(new Path2D(GENSHU_ENSO_PATH));
  ctx.fill(new Path2D(GENSHU_TAIJI_PATH));

  ctx.beginPath();
  ctx.arc(21.55, 15.24, 2.22, 0, Math.PI * 2);
  ctx.fillStyle = "#dc6046";
  ctx.fill();

  ctx.beginPath();
  ctx.arc(18.45, 24.76, 1.7, 0, Math.PI * 2);
  ctx.fillStyle = cutoutColor;
  ctx.fill();
  ctx.restore();
}

function generateAntiqueShareCardPng(
  data: UnifiedAnalysisResponse,
  userName: string,
  edition: ShareCardEdition = "xuan"
) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isObsidian = edition === "obsidian";
  const isCeladon = edition === "celadon";
  const syn = data.masterSynthesis;
  const prof = data.personalProfile;

  const palette = isObsidian
    ? {
        outerBg: "#11100e",
        cardBg: "#161513",
        wellBg: "#1f1d1a",
        borderOuter: "rgba(223, 199, 154, 0.42)",
        borderInner: "rgba(223, 199, 154, 0.18)",
        accentLine: CANVAS_GOLD_ON_DARK,
        accentSubtle: "rgba(223, 199, 154, 0.16)",
        titleInk: CANVAS_GOLD_ON_DARK,
        bodyInk: "#f0ebe2",
        mutedInk: "#a8987e",
        brandTone: CANVAS_GOLD_ON_DARK,
        dividerTone: "rgba(220, 96, 70, 0.78)",
        barTrack: "#2a2621",
        barHigh: CANVAS_GOLD_ON_DARK,
        barMid: "#87bcb2",
        barLow: "#dc6046",
      }
    : isCeladon
    ? {
        outerBg: "#2b544e",
        cardBg: "#3a6d66",
        wellBg: "#315f59",
        borderOuter: "rgba(223, 199, 154, 0.46)",
        borderInner: "rgba(248, 245, 238, 0.22)",
        accentLine: CANVAS_GOLD_ON_DARK,
        accentSubtle: "rgba(248, 245, 238, 0.16)",
        titleInk: "#f8f5ee",
        bodyInk: "#f8f5ee",
        mutedInk: "#d8e7e3",
        brandTone: CANVAS_GOLD_ON_DARK,
        dividerTone: "rgba(223, 199, 154, 0.72)",
        barTrack: "#2a524c",
        barHigh: CANVAS_GOLD_ON_DARK,
        barMid: "#87bcb2",
        barLow: "#f29482",
      }
    : {
        outerBg: "#e3dcd0",
        cardBg: "#f7f2e8",
        wellBg: "#ece5d8",
        borderOuter: "rgba(60, 110, 103, 0.34)",
        borderInner: "rgba(130, 96, 45, 0.22)",
        accentLine: "#3c6e67",
        accentSubtle: "rgba(31, 30, 28, 0.12)",
        titleInk: "#211e1b",
        bodyInk: "#211e1b",
        mutedInk: "#595249",
        brandTone: "#3c6e67",
        dividerTone: "rgba(60, 110, 103, 0.58)",
        barTrack: "#dfd8ca",
        barHigh: "#2e5b55",
        barMid: "#82602d",
        barLow: "#9c3d32",
      };

  // 1. Canvas & Song-Edition Double-Rule Frame (CIS v7.0)
  ctx.fillStyle = palette.outerBg;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(42, 42, 996, 1266);
  ctx.strokeStyle = palette.borderOuter;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(42, 42, 996, 1266);
  ctx.strokeStyle = palette.borderInner;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(54, 54, 972, 1242);

  // 喜用主調：頂部簽名線以喜用第一五行礦物色為主調（黑金版保留金）
  const xiEl = data.bazi.dayMaster.xiYong[0];
  const xiTone = xiEl ? WUXING_SONG_GLAZE[xiEl].yangHex : palette.accentLine;
  ctx.fillStyle = isObsidian ? palette.accentLine : xiTone;
  ctx.fillRect(92, 74, 110, 3);
  if (isObsidian) {
    ctx.fillStyle = "#3c6e67";
    ctx.fillRect(208, 74, 28, 3);
  }
  ctx.fillStyle = palette.accentSubtle;
  ctx.fillRect(isObsidian ? 242 : 208, 75, isObsidian ? 746 : 780, 1.5);

  // Authentic Original Vector Enso-Taiji Logo
  drawOriginalEnsoEmblem(ctx, 92, 96, 86, edition);

  // Brand Header — Proposal 01 Horizontal Lockup (Cinzel GENSHU | Noto Serif TC 玄樞)
  ctx.textAlign = "left";
  ctx.fillStyle = palette.titleInk;
  ctx.font = "600 40px 'Cinzel', 'Cormorant Garamond', Georgia, serif";
  ctx.fillText("GENSHU", 204, 136);

  // Vertical hairline divider
  ctx.fillStyle = palette.dividerTone;
  ctx.fillRect(490, 105, 2, 34);

  ctx.fillStyle = palette.bodyInk;
  ctx.font = "500 24px 'Noto Serif TC', Georgia, serif";
  ctx.fillText(isObsidian ? "玄樞 · 黑金印卡" : "玄樞 · 命格印卡", 512, 133);

  ctx.fillStyle = palette.mutedInk;
  ctx.font = "500 22px 'Noto Sans TC', sans-serif";
  fitFont(ctx, `命造：${userName} ｜ ${data.meta.targetYear} 流年卷 ｜ ${syn.overallGrade}`, "500", 22, "'Noto Sans TC', sans-serif", 784, 15);
  ctx.fillText(`命造：${userName} ｜ ${data.meta.targetYear} 流年卷 ｜ ${syn.overallGrade}`, 204, 176);

  // Divider
  ctx.strokeStyle = palette.accentSubtle;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(92, 218);
  ctx.lineTo(988, 218);
  ctx.stroke();

  // Overall Score Pill & Archetype Title
  ctx.fillStyle = palette.brandTone;
  ctx.font = "bold 27px 'Noto Sans TC', sans-serif";
  ctx.fillText(`全盤綜合氣場 ${syn.overallScore} / 100 · ${syn.currentPhaseTag}`, 92, 274);

  ctx.fillStyle = palette.bodyInk;
  fitFont(ctx, syn.archetypeTitle, "bold", 52, "'Noto Serif TC', Georgia, serif", 896, 30);
  ctx.fillText(syn.archetypeTitle, 92, 350);

  // Classical Poetic Couplet Box
  ctx.fillStyle = palette.wellBg;
  ctx.fillRect(92, 388, 896, 134);
  ctx.fillStyle = palette.accentLine;
  ctx.fillRect(92, 388, 6, 134);
  ctx.fillStyle = isObsidian ? CANVAS_GOLD_ON_DARK : "#82602d";
  ctx.font = "bold 21px 'Noto Sans TC', sans-serif";
  ctx.fillText("典籍判詞 · 命格詩批", 126, 430);
  ctx.fillStyle = palette.bodyInk;
  ctx.font = "bold 32px 'Noto Serif TC', Georgia, serif";
  wrapCanvasText(ctx, `${syn.poeticCouplet[0]}，${syn.poeticCouplet[1]}。`, 828, 2).forEach((ln, i) => {
    ctx.fillText(ln, 126, 478 + i * 42);
  });

  // 4-System Identity Cards (2x2)
  const badges = [
    {
      k: "子平八字",
      v: `${data.bazi.pillars[2].ganZhi}日柱 · ${data.bazi.dayMaster.patternName}`,
      sub: `${data.bazi.dayMaster.strengthLabel} · 喜用${data.bazi.dayMaster.xiYong.join("、")}`,
      col: isObsidian ? CANVAS_GOLD_ON_DARK : "#82602d",
    },
    {
      k: "紫微斗數",
      v: data.ziwei.patternBadges[0],
      sub: `${data.ziwei.fiveElementsClass} · 流年壓力 ${data.ziwei.targetYearInfo.pressureScore}/100`,
      col: isObsidian ? "#e8847a" : "#9c3d32",
    },
    {
      k: "西洋星盤",
      v: `☉${data.natalChart.sunSign} · ☽${data.natalChart.moonSign}`,
      sub: `上升${data.natalChart.ascendantSign} · 天頂${data.natalChart.midheavenSign}`,
      col: isObsidian ? "#8bb4db" : "#465d6e",
    },
    {
      k: "人類圖設計",
      v: `${data.humanDesign.type} ${data.humanDesign.profile}`,
      sub: `${data.humanDesign.authority.split("（")[0]} · ${data.humanDesign.channels.length}條通道`,
      col: isObsidian ? "#87bcb2" : "#2e5b55",
    },
  ];

  badges.forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 92 + col * 462;
    const y = 556 + row * 158;
    ctx.fillStyle = palette.wellBg;
    ctx.fillRect(x, y, 434, 136);
    ctx.strokeStyle = palette.borderInner;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(x, y, 434, 136);

    ctx.fillStyle = palette.mutedInk;
    ctx.font = "bold 20px 'Noto Sans TC', sans-serif";
    ctx.fillText(b.k, x + 24, y + 38);
    ctx.fillStyle = b.col;
    fitFont(ctx, b.v, "bold", 30, "'Noto Serif TC', Georgia, serif", 386, 19);
    ctx.fillText(b.v, x + 24, y + 82);
    ctx.fillStyle = palette.mutedInk;
    fitFont(ctx, b.sub, "500", 20, "'Noto Sans TC', sans-serif", 386, 15);
    ctx.fillText(b.sub, x + 24, y + 116);
  });

  // 6-Dimension Bar Summary
  ctx.fillStyle = palette.bodyInk;
  ctx.font = "bold 27px 'Noto Serif TC', Georgia, serif";
  ctx.fillText("六維盤勢能量指數", 92, 916);

  syn.radarAxes.forEach((ax, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 92 + col * 462;
    const y = 948 + row * 66;
    ctx.fillStyle = palette.bodyInk;
    ctx.font = "bold 21px 'Noto Sans TC', sans-serif";
    ctx.fillText(`${ax.label}`, x, y + 22);
    ctx.fillStyle = palette.brandTone;
    ctx.textAlign = "right";
    ctx.fillText(`${ax.score} 分`, x + 434, y + 22);
    ctx.textAlign = "left";

    ctx.fillStyle = palette.barTrack;
    ctx.fillRect(x, y + 34, 434, 11);
    ctx.fillStyle = palette.barHigh;
    ctx.fillRect(x, y + 34, (434 * ax.score) / 100, 11);
  });

  // Best Months & Lucky Guide Footer
  ctx.fillStyle = palette.wellBg;
  ctx.fillRect(92, 1158, 792, 86);
  ctx.fillStyle = palette.brandTone;
  fitFont(ctx, prof.bestMonthsSummary, "bold", 21, "'Noto Sans TC', sans-serif", 744, 15);
  ctx.fillText(prof.bestMonthsSummary, 116, 1194);
  ctx.fillStyle = isObsidian ? CANVAS_GOLD_ON_DARK : isCeladon ? CANVAS_GOLD_ON_DARK : "#82602d";
  const luckyLine = `開運喜用：${syn.luckyElementsGuide.xiYong.join("、")} ｜ 奇門利方：${data.qimen.auspiciousDirection}`;
  fitFont(ctx, luckyLine, "500", 19, "'Noto Sans TC', sans-serif", 744, 14);
  ctx.fillText(luckyLine, 116, 1228);

  drawWhiteSeal(ctx, 904, 1162, 78);

  // Watermark Colophon
  ctx.fillStyle = palette.mutedInk;
  ctx.font = "18px 'Cinzel', 'Noto Sans TC', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(
    isObsidian
      ? "GENSHU | 玄樞 · SPECIAL OBSIDIAN EDITION · GENSHU.APP"
      : "GENSHU | 玄樞 · 天文實算 × 東西十脈自我覺察書房 · GENSHU.APP",
    540,
    1286
  );

  const link = document.createElement("a");
  link.download = `genshu-${edition}-${userName}-${data.meta.targetYear}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function PersonalDossierPanel({
  data,
  userName,
  tier,
  onUpgradeClick,
  onNavigate,
}: {
  data: UnifiedAnalysisResponse;
  userName: string;
  tier: PlanTier;
  onUpgradeClick: () => void;
  onNavigate?: (tab: TabKey) => void;
}) {
  const prof = data.personalProfile;
  const [activeTopicKey, setActiveTopicKey] = useState<PersonalTopicReading["key"]>("personality");
  const [modalMonthIdx, setModalMonthIdx] = useState<number | null>(null);
  const [modalDecadeIdx, setModalDecadeIdx] = useState<number | null>(null);
  const [rhythmTab, setRhythmTab] = useState<"playbook" | "months" | "decades">("playbook");

  const activeTopicIdx = Math.max(0, prof.topics.findIndex((t) => t.key === activeTopicKey));
  const activeTopic = prof.topics[activeTopicIdx] || prof.topics[0];
  const isProTopic = activeTopic.key === "wealth" || activeTopic.key === "love";

  const TOPIC_SHORT_LABELS: Record<PersonalTopicReading["key"], string> = {
    personality: "性格操作手冊",
    career: "事業與談薪",
    wealth: "財富與風控",
    love: "伴侶與關係",
    health: "健康與精力",
    social: "貴人與人際",
  };
  const radarScoreMap = new Map(data.masterSynthesis.radarAxes.map((ax) => [ax.key, ax.score]));
  const topicCrossScore = (key: PersonalTopicReading["key"]): number | undefined => {
    if (key === "personality") return radarScoreMap.get("foundation");
    if (key === "career") return radarScoreMap.get("career");
    if (key === "wealth") return radarScoreMap.get("wealth");
    if (key === "love" || key === "social") return radarScoreMap.get("relationship");
    if (key === "health") return radarScoreMap.get("resilience");
    return undefined;
  };
  const sortedByScore = [...prof.topics].sort((a, b) => b.score - a.score);
  const highestTopicKey = sortedByScore[0]?.key;
  const lowestTopicKey = sortedByScore[sortedByScore.length - 1]?.key;
  const prevTopicItem = activeTopicIdx > 0 ? prof.topics[activeTopicIdx - 1] : null;
  const nextTopicItem = activeTopicIdx < prof.topics.length - 1 ? prof.topics[activeTopicIdx + 1] : null;
  const modalMonth: MonthlyFortuneItem | null =
    modalMonthIdx !== null ? prof.monthlyForecast[modalMonthIdx] || null : null;
  const modalDecade =
    modalDecadeIdx !== null ? prof.goldenDecades[modalDecadeIdx] || null : null;
  const peakDecade = [...prof.goldenDecades].sort((a, b) => b.score - a.score)[0];

  return (
    <div className="space-y-6">
      {/* 1. Personal Identity Header + One-Click Shareable Fortune Card */}
      <SongFolioHero
        eyebrow="01 · PERSONAL LIFE DOSSIER"
        sealLabel="卷三・人生專論"
        title={prof.personaTagline}
        subtitle={`${userName} 的個人命盤檔案`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => generateAntiqueShareCardPng(data, userName, "celadon")}
              className="text-xs px-3 py-1.5 rounded-md bg-[#3a6d66] text-[#f8f5ee] hover:bg-[#315f59] border border-[#3a6d66] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#dfc79a]" />
              青瓷底印卡
            </button>
            <button
              type="button"
              onClick={() => generateAntiqueShareCardPng(data, userName, "xuan")}
              className="text-xs px-3 py-1.5 rounded-md btn-secondary font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 tone-brand" />
              白底宣紙印卡
            </button>
            <button
              type="button"
              onClick={() => generateAntiqueShareCardPng(data, userName, "obsidian")}
              className="text-xs px-3.5 py-1.5 rounded-md btn-obsidian-gold font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
              黑底鎏金印卡
            </button>
          </div>
        }
        tags={
          <>
            <span className="tier-tag-static pill-brand font-medium">
              {prof.mbtiStyleMapping}
            </span>
            {prof.coreKeywords.map((kw) => (
              <span key={kw} className="tier-tag-static">
                <span className="tone-brand font-bold">#</span>
                {kw}
              </span>
            ))}
          </>
        }
      />

      {/* 2. Six Comprehensive Personal Life Topics (Personality / Career / Wealth / Love / Health / Social) */}
      <section className="space-y-3.5" aria-label="六大人生專論分類">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <span className="text-[11.5px] font-bold tracking-wider uppercase text-[var(--text-muted)]">
            六大人生專論・點選任一領域切換詳解
          </span>
          <span className="text-[11.5px] font-mono tabular-nums text-[var(--text-muted)]">
            {Math.max(1, prof.topics.findIndex((t) => t.key === activeTopicKey) + 1)} / {prof.topics.length}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="六大人生專論切換"
          className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-2 sm:gap-2.5"
        >
          {prof.topics.map((topic) => {
            const Icon = TOPIC_ICONS[topic.key] || UserCheck;
            const active = topic.key === activeTopicKey;
            const lockedHint = (topic.key === "wealth" || topic.key === "love") && tier === "free";
            const shortTitle = TOPIC_SHORT_LABELS[topic.key] || topic.title;
            const isPeak = topic.key === highestTopicKey && prof.topics.length > 1;
            const isWeak = topic.key === lowestTopicKey && prof.topics.length > 1 && highestTopicKey !== lowestTopicKey;
            const barColor = active
              ? "bg-white/80"
              : topic.score >= 76
              ? "bg-[var(--accent-jade)]"
              : topic.score >= 64
              ? "bg-[var(--accent-gold)]"
              : "bg-[var(--accent-cinnabar)]";
            return (
              <button
                key={topic.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTopicKey(topic.key)}
                className={`w-full min-h-[84px] rounded-[3px] p-2.5 sm:p-3 text-left transition-all cursor-pointer touch-manipulation border flex flex-col justify-between ${
                  active
                    ? "btn-imperial border-transparent"
                    : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 btn-tactile"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 w-full">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[var(--btn-primary-text)]" : "tone-brand"}`} />
                    {isPeak && (
                      <span
                        className={`text-[11.5px] font-bold px-1.5 py-0.2 rounded ${
                          active ? "bg-white/20 text-[var(--btn-primary-text)]" : "pill-jade"
                        }`}
                      >
                        王牌
                      </span>
                    )}
                    {isWeak && (
                      <span
                        className={`text-[11.5px] font-bold px-1.5 py-0.2 rounded ${
                          active ? "bg-white/20 text-[var(--btn-primary-text)]" : "pill-cinnabar"
                        }`}
                      >
                        修補
                      </span>
                    )}
                  </div>
                  <span
                    className={`tag-metric px-2 py-0.5 text-xs font-mono tabular-nums shrink-0 ${
                      active ? "bg-black/22 text-[var(--btn-primary-text)] border border-white/15" : "tag-neutral"
                    }`}
                  >
                    {lockedHint ? "Pro" : `${topic.score}分`}
                  </span>
                </div>
                <div className="mt-2 min-w-0 space-y-1.5">
                  <div>
                    <div className="font-serif-editorial font-bold text-[13px] leading-snug truncate">
                      {shortTitle}
                    </div>
                    <div className={`text-xs truncate mt-0.5 ${active ? "opacity-85" : "text-[var(--text-muted)]"}`}>
                      {topic.subtitle.split("×")[0].split("・")[0]}
                    </div>
                  </div>
                  <div className={`h-1 w-full rounded-full overflow-hidden ${active ? "bg-black/20" : "bg-[var(--border-subtle)]/70"}`}>
                    <div
                      className={`h-full rounded-full transition-all ${barColor}`}
                      style={{ width: `${Math.max(12, Math.min(100, topic.score))}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Topic Deep Reading Body */}
        {isProTopic ? (
          <PaywallGate
            tier={tier}
            feature="personal_deep_dossier"
            title={`解鎖「${activeTopic.title}」完整深度專論`}
            description="免費版可看性格剖析與事業收入；升級 Pro 再看守財、伴侶畫像與未來 12 個月逐月詳解。"
            bullets={[
              "紫微三財宮（財帛／兄弟／田宅）× 八字財星投資風控深度解析",
              "理想伴侶／商業合夥人五行互補畫像與情感盲區排雷",
              "解鎖未來 12 個月逐月節奏詳解與個人年度行動指南",
            ]}
            onUpgradeClick={onUpgradeClick}
          >
            <TopicReadingCard
              topic={activeTopic}
              crossAxisScore={topicCrossScore(activeTopic.key)}
              prevTopic={prevTopicItem ? { key: prevTopicItem.key, label: TOPIC_SHORT_LABELS[prevTopicItem.key] } : null}
              nextTopic={nextTopicItem ? { key: nextTopicItem.key, label: TOPIC_SHORT_LABELS[nextTopicItem.key] } : null}
              onSelectTopic={setActiveTopicKey}
              onNavigate={onNavigate}
            />
          </PaywallGate>
        ) : (
          <TopicReadingCard
            topic={activeTopic}
            crossAxisScore={topicCrossScore(activeTopic.key)}
            prevTopic={prevTopicItem ? { key: prevTopicItem.key, label: TOPIC_SHORT_LABELS[prevTopicItem.key] } : null}
            nextTopic={nextTopicItem ? { key: nextTopicItem.key, label: TOPIC_SHORT_LABELS[nextTopicItem.key] } : null}
            onSelectTopic={setActiveTopicKey}
            onNavigate={onNavigate}
          />
        )}
      </section>

      {/* 2B–4 Unified Annual Rhythm & Golden Decades Console (Replaces 3 Stacked Sections!) */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4 border border-[var(--border-strong)]/65">
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--border-subtle)]">
          <div
            role="tablist"
            aria-label="年度節奏與大運總控分頁"
            className="segmented-track inline-flex flex-wrap items-center gap-1 rounded-[4px] p-1 text-xs"
          >
            {([
              { id: "playbook", label: "年度紅綠燈宜忌", badge: "3 宜 / 3 忌" },
              { id: "months", label: "關鍵流月速覽", badge: "旺 3 / 守 3" },
              { id: "decades", label: "黃金十年大運", badge: `${prof.goldenDecades.length} 步大運` },
            ] as const).map((tab) => {
              const active = rhythmTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRhythmTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11.5px] font-mono px-1.5 py-0.5 rounded ${
                      active ? "bg-black/20 text-[var(--btn-primary-text)]" : "surface-card text-[var(--text-muted)]"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              );
            })}
          </div>
          <span className="text-[11.5px] text-[var(--text-muted)]">
            點選分頁快速切換年度行動紅綠燈、旺守流月節點與人生八步大運
          </span>
        </div>

        {/* RHYTHM TAB 1: Annual Executive Traffic-Light Playbook */}
        {rhythmTab === "playbook" && (prof.practicalTopDo?.length || prof.practicalTopDont?.length) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="surface-elevated rounded-[3px] p-4 sm:p-5 space-y-3 border-l-2 border-[#2f635c]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif-editorial text-sm sm:text-base font-bold tone-jade flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  {data.meta.targetYear} 最值得優先落地的 3 件高回報行動
                </h3>
                <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-jade font-bold">立即執行</span>
              </div>
              <div className="space-y-2">
                {(prof.practicalTopDo || []).map((item, idx) => (
                  <div
                    key={idx}
                    className="surface-card rounded-[3px] px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2.5 border border-[var(--border-subtle)]"
                  >
                    <span className="font-mono text-[11.5px] font-bold px-1.5 py-0.5 rounded-md pill-jade shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-[var(--text-main)]/93">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface-elevated rounded-[3px] p-4 sm:p-5 space-y-3 border-l-2 border-[#a62c22]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif-editorial text-sm sm:text-base font-bold tone-cinnabar flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  {data.meta.targetYear} 最容易破財內耗的 3 大必戒紅線
                </h3>
                <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-cinnabar font-bold">嚴守底線</span>
              </div>
              <div className="space-y-2">
                {(prof.practicalTopDont || []).map((item, idx) => (
                  <div
                    key={idx}
                    className="surface-card rounded-[3px] px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2.5 border border-[var(--border-subtle)]"
                  >
                    <span className="font-mono text-[11.5px] font-bold px-1.5 py-0.5 rounded-md pill-cinnabar shrink-0">
                      忌{idx + 1}
                    </span>
                    <span className="text-[var(--text-main)]/93">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RHYTHM TAB 2: Compact High-Signal Key Months Strip */}
        {rhythmTab === "months" && (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif-editorial text-sm sm:text-base font-bold flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 tone-cinnabar" />
                  {data.meta.targetYear} 年關鍵流月速覽
                </h3>
                <p className="text-[11.5px] text-[var(--text-muted)] mt-0.5">
                  精選今年最強 3 個進攻月與最須防守的 3 個月份；完整 12 月柱狀圖請見「全盤總論」。
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("overview")}
                  className="text-[11.5px] px-3 py-1.5 rounded-[3px] surface-elevated font-bold tone-gold hover:border-[var(--border-strong)] inline-flex items-center gap-1 cursor-pointer"
                >
                  看 12 月完整脈動圖 <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>

            {(() => {
              const indexed = prof.monthlyForecast.map((m, idx) => ({ m, idx }));
              const peakTop3 = [...indexed].sort((a, b) => b.m.score - a.m.score).slice(0, 3);
              const lowTop3 = [...indexed].sort((a, b) => a.m.score - b.m.score).slice(0, 3);
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="surface-elevated rounded-[3px] p-3 space-y-2 border border-[var(--border-subtle)]">
                    <div className="text-[11.5px] font-bold tone-jade">✦ 三大黃金衝刺月（提案・談薪・簽約優先）</div>
                    <div className="grid grid-cols-3 gap-2">
                      {peakTop3.map(({ m, idx }) => (
                        <button
                          key={m.month}
                          type="button"
                          onClick={() => setModalMonthIdx(idx)}
                          className="surface-card rounded-[4px] p-2.5 text-left hover:border-[var(--accent-jade)] border border-transparent transition-all cursor-pointer active:scale-[0.98]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-serif-editorial font-bold text-xs">{m.monthLabel}</span>
                            <span className="font-mono text-xs font-bold tone-jade">{m.score}</span>
                          </div>
                          <div className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                            {m.ganZhi} · {m.tenGod}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="surface-elevated rounded-[3px] p-3 space-y-2 border border-[var(--border-subtle)]">
                    <div className="text-[11.5px] font-bold tone-cinnabar flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      三大風控守成月（嚴忌加槓桿與情緒異動）
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {lowTop3.map(({ m, idx }) => (
                        <button
                          key={m.month}
                          type="button"
                          onClick={() => setModalMonthIdx(idx)}
                          className="surface-card rounded-[4px] p-2.5 text-left hover:border-[var(--accent-cinnabar)] border border-transparent transition-all cursor-pointer active:scale-[0.98]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-serif-editorial font-bold text-xs">{m.monthLabel}</span>
                            <span className="font-mono text-xs font-bold tone-cinnabar">{m.score}</span>
                          </div>
                          <div className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                            {m.ganZhi} · {m.tenGod}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* RHYTHM TAB 3: Golden Decades Roadmap */}
        {rhythmTab === "decades" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-serif-editorial text-sm sm:text-base font-bold flex items-center gap-2">
                  <Milestone className="w-4 h-4 tone-gold" />
                  人生黃金十年路線圖（八步大運分齡全景 × 紫微大限合參）
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  依年齡階段、前五年天干 × 後五年地支十神、原局沖合與紫微大限獨立推演；點擊任一步大運即開彈窗詳解。
                </p>
              </div>
              {peakDecade && (
                <button
                  type="button"
                  onClick={() => {
                    const pi = prof.goldenDecades.findIndex((g) => g.ganZhi === peakDecade.ganZhi && g.ageRange === peakDecade.ageRange);
                    if (pi >= 0) setModalDecadeIdx(pi);
                  }}
                  className="text-xs px-3 py-1.5 rounded-[4px] btn-secondary font-semibold flex items-center gap-1.5 shrink-0 cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5 tone-brand" />
                  一生最強十年：{peakDecade.ganZhi}（{peakDecade.ageRange} · {peakDecade.score}分）
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
              {prof.goldenDecades.map((gd, idx) => {
                const [sy, ey] = gd.yearRange.split("–").map(Number);
                const isCurrent = data.meta.targetYear >= sy && data.meta.targetYear <= ey;
                const ratingPill =
                  gd.rating === "黃金爆發運"
                    ? "pill-jade"
                    : gd.rating === "穩步攀升運"
                    ? "pill-gold"
                    : gd.rating === "打底蓄能運"
                    ? "pill-indigo"
                    : "pill-cinnabar";
                return (
                  <button
                    key={gd.ganZhi + gd.ageRange}
                    type="button"
                    onClick={() => setModalDecadeIdx(idx)}
                    className={`text-left rounded-[3px] p-3.5 space-y-2 border transition-colors cursor-pointer active:scale-[0.98] flex flex-col justify-between group ${
                      isCurrent
                        ? "antique-frame border-[var(--accent-brand)]/65"
                        : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45"
                    }`}
                  >
                    <div className="space-y-2 w-full">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-serif-editorial text-lg font-bold tone-gold group-hover:tone-cinnabar">
                            {gd.ganZhi}
                          </span>
                          {isCurrent && (
                            <span className="text-[11.5px] px-1.5 py-0.5 rounded seal-stamp font-bold">現行</span>
                          )}
                        </div>
                        <span className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold ${ratingPill}`}>
                          {gd.rating} · {gd.score}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-1 text-[11.5px]">
                        <span className="font-mono text-[var(--text-muted)]">
                          {gd.ageRange}（{gd.yearRange}）
                        </span>
                        {gd.stageLabel && (
                          <span className="text-[11.5px] font-bold tone-indigo">{gd.stageLabel}</span>
                        )}
                      </div>
                      <div className="h-1.5 rounded-full bar-track overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${gd.score}%`,
                            backgroundColor:
                              gd.score >= 84 ? "#2f635c" : gd.score >= 71 ? "#8c5a14" : gd.score >= 58 ? "#3a5c8f" : "#a62c22",
                          }}
                        />
                      </div>
                      {gd.themeTitle && (
                        <div className="text-[11.5px] font-bold text-[var(--text-main)] leading-snug">
                          {gd.themeTitle}
                        </div>
                      )}
                      <p className="text-[11.5px] leading-relaxed text-[var(--text-muted)] line-clamp-2">
                        {gd.focus}
                      </p>
                    </div>

                    <div className="pt-1.5 border-t border-[var(--border-subtle)]/70 flex items-center justify-between gap-1 text-[11.5px] w-full">
                      <span className="truncate tone-gold font-semibold">
                        {gd.natalTrigger || gd.ziweiDecadal || "前後五年詳解"}
                      </span>
                      <span className="shrink-0 font-bold tone-cinnabar">開啟詳解 ↗</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Modal 1: Monthly Fortune Detail Popup (Zero Scroll + Prev/Next) */}
      <AppDialog
        open={modalMonth !== null}
        onOpenChange={(o) => {
          if (!o) setModalMonthIdx(null);
        }}
        title={
          modalMonth
            ? `${modalMonth.year} 年 ${modalMonth.monthLabel}（${modalMonth.ganZhi}月 · ${modalMonth.tenGod}）`
            : "流月運勢詳解"
        }
        description={modalMonth ? `${modalMonth.level} · 五行屬${modalMonth.element} · ${modalMonth.tag}` : undefined}
        icon={<CalendarDays className="w-4 h-4" />}
        maxWidthClass="sm:max-w-2xl"
        footer={
          modalMonthIdx !== null && (
            <div className="flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() =>
                  setModalMonthIdx((prev) =>
                    prev === null ? 0 : (prev - 1 + prof.monthlyForecast.length) % prof.monthlyForecast.length
                  )
                }
                className="px-3 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                上一月
              </button>
              <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                {modalMonthIdx + 1} / {prof.monthlyForecast.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setModalMonthIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % prof.monthlyForecast.length
                  )
                }
                className="px-3 py-1.5 rounded-[3px] btn-imperial font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                下一月
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        }
      >
        {modalMonth && (
          <MonthlyDetailModalBody
            item={{
              ganZhi: modalMonth.ganZhi,
              ganTenGod: modalMonth.tenGod,
              zhiTenGod: modalMonth.zhiTenGod,
              element: modalMonth.element,
              score: modalMonth.score,
              levelLabel: modalMonth.level,
              levelTone:
                modalMonth.level === "大吉衝刺"
                  ? "jade"
                  : modalMonth.level === "順風上揚"
                  ? "gold"
                  : modalMonth.level === "平穩積累"
                  ? "indigo"
                  : "cinnabar",
              subHeader: `${modalMonth.year} 年 ${modalMonth.monthLabel} · ${modalMonth.tag}`,
              structureTag: modalMonth.structureTag,
              shenShaTags: modalMonth.shenShaTags,
              natalTriggers: modalMonth.natalTriggers,
              monthlyFlyingStar: modalMonth.monthlyFlyingStar,
              personalMonthNum: modalMonth.personalMonthNum,
              domainScores: modalMonth.domainScores,
              doActions: modalMonth.doActions,
              avoidActions: modalMonth.avoidActions,
              luckyElementTip: modalMonth.luckyElementTip,
              tip: modalMonth.tip,
            }}
          />
        )}
      </AppDialog>

      {/* Modal 2: Golden Decade Deep Split Popup (Zero Scroll + Prev/Next) */}
      <AppDialog
        open={modalDecade !== null}
        onOpenChange={(o) => {
          if (!o) setModalDecadeIdx(null);
        }}
        title={
          modalDecade
            ? `${modalDecade.ganZhi} 大運（${modalDecade.ageRange} · ${modalDecade.yearRange}）`
            : "黃金十年大運詳解"
        }
        description={
          modalDecade
            ? `${modalDecade.stageLabel || "人生十年"} · ${modalDecade.themeTitle || modalDecade.rating}`
            : undefined
        }
        icon={<Milestone className="w-4 h-4" />}
        maxWidthClass="sm:max-w-2xl"
        footer={
          modalDecadeIdx !== null && (
            <div className="flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={() =>
                  setModalDecadeIdx((prev) =>
                    prev === null ? 0 : (prev - 1 + prof.goldenDecades.length) % prof.goldenDecades.length
                  )
                }
                className="px-3 py-1.5 rounded-[3px] surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                上一步大運
              </button>
              <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                第 {modalDecadeIdx + 1} 步 / 共 {prof.goldenDecades.length} 步大運
              </span>
              <button
                type="button"
                onClick={() =>
                  setModalDecadeIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % prof.goldenDecades.length
                  )
                }
                className="px-3 py-1.5 rounded-[3px] btn-imperial font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                下一步大運
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )
        }
      >
        {modalDecade && (
          <div className="p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 surface-elevated rounded-[3px] p-4 border border-[var(--border-subtle)]">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {modalDecade.stageLabel && (
                    <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-indigo font-bold">
                      {modalDecade.stageLabel}
                    </span>
                  )}
                  {modalDecade.ganTenGod && modalDecade.zhiTenGod && (
                    <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-gold font-bold">
                      天干{modalDecade.ganTenGod} × 地支{modalDecade.zhiTenGod}
                    </span>
                  )}
                  {modalDecade.natalTrigger && (
                    <span className="text-[11.5px] px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] font-semibold tone-gold">
                      {modalDecade.natalTrigger}
                    </span>
                  )}
                </div>
                {modalDecade.themeTitle && (
                  <div className="font-serif-editorial text-sm font-bold text-[var(--text-main)]">
                    十年核心主題：{modalDecade.themeTitle}
                  </div>
                )}
              </div>
              <div className="surface-card rounded-[3px] px-3.5 py-2 border border-[var(--border-subtle)] text-left sm:text-right shrink-0">
                <div className="text-[11.5px] text-[var(--text-muted)]">大運評級</div>
                <div className="font-mono font-bold text-base tone-cinnabar leading-none mt-0.5 whitespace-nowrap">
                  {modalDecade.score} 分 · {modalDecade.rating}
                </div>
              </div>
            </div>

            <p className="text-sm leading-[1.85] text-[var(--text-main)]/94">{modalDecade.focus}</p>

            {(modalDecade.firstFiveYears || modalDecade.lastFiveYears) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {modalDecade.firstFiveYears && (
                  <div className="surface-elevated rounded-[3px] p-3.5 border-l-2 border-[var(--accent-gold)] space-y-1">
                    <div className="font-bold tone-gold">① 前五年節奏（天干外顯）</div>
                    <p className="leading-relaxed text-[var(--text-main)]/92">{modalDecade.firstFiveYears}</p>
                  </div>
                )}
                {modalDecade.lastFiveYears && (
                  <div className="surface-elevated rounded-[3px] p-3.5 border-l-2 border-[#2f635c] space-y-1">
                    <div className="font-bold tone-jade">② 後五年落實（地支收成）</div>
                    <p className="leading-relaxed text-[var(--text-main)]/92">{modalDecade.lastFiveYears}</p>
                  </div>
                )}
              </div>
            )}

            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)] text-xs">
              <div className="flex flex-wrap items-center gap-2">
                {modalDecade.ziweiDecadal && (
                  <span className="px-2.5 py-1 rounded-full pill-cinnabar font-bold">
                    同期紫微大限：{modalDecade.ziweiDecadal}
                  </span>
                )}
                {modalDecade.peakYears && modalDecade.peakYears.length > 0 && (
                  <span className="px-2.5 py-1 rounded-full pill-jade font-bold">
                    十年最強爆發年：{modalDecade.peakYears.join("、")}
                  </span>
                )}
              </div>
              {modalDecade.caution && (
                <div className="surface-elevated rounded-[3px] px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                  {modalDecade.caution}
                </div>
              )}
            </div>
          </div>
        )}
      </AppDialog>
    </div>
  );
}

function TopicReadingCard({
  topic,
  showNarrative = true,
  showProSignals = true,
  crossAxisScore,
  prevTopic,
  nextTopic,
  onSelectTopic,
  onNavigate,
}: {
  topic: PersonalTopicReading;
  showNarrative?: boolean;
  showProSignals?: boolean;
  crossAxisScore?: number;
  prevTopic?: { key: PersonalTopicReading["key"]; label: string } | null;
  nextTopic?: { key: PersonalTopicReading["key"]; label: string } | null;
  onSelectTopic?: (key: PersonalTopicReading["key"]) => void;
  onNavigate?: (tab: TabKey) => void;
}) {
  const [subTab, setSubTab] = useState<"core" | "stages" | "actions">("core");
  const consensusBadge = composeTopicConsensusBadge(topic.key, crossAxisScore, topic.score);
  const scoreToneClass =
    topic.score >= 76 ? "pill-jade" : topic.score >= 64 ? "pill-gold" : "pill-cinnabar";
  const scoreBarClass =
    topic.score >= 76
      ? "bg-[var(--accent-jade)]"
      : topic.score >= 64
      ? "bg-[var(--accent-gold)]"
      : "bg-[var(--accent-cinnabar)]";

  return (
    <article className="surface-card rounded-[3px] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[var(--border-subtle)]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h3 className="font-serif-editorial text-lg sm:text-xl font-bold tracking-[0.04em]">{topic.title}</h3>
            <span className="tag-verdict pill-cinnabar">{topic.archetypeBadge}</span>
            {consensusBadge && (
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold surface-elevated border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                {consensusBadge}
              </span>
            )}
          </div>
          <p className="text-xs text-[var(--text-muted)] tracking-wide">{topic.subtitle}</p>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className={`tag-metric ${scoreToneClass} text-[13px] px-3 py-1 font-mono`}>
            維度指數 {topic.score}/100
          </span>
          <div className="w-28 h-1.5 rounded-full bg-[var(--border-subtle)]/70 overflow-hidden">
            <div
              className={`h-full rounded-full ${scoreBarClass}`}
              style={{ width: `${Math.max(12, Math.min(100, topic.score))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Classical & Astronomical Basis Citations */}
      {showProSignals && topic.citations.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
          <span className="text-[var(--text-muted)] font-medium mr-0.5">原典依據</span>
          {topic.citations.slice(0, 3).map((c) => (
            <span key={c} className="px-2 py-0.5 rounded surface-elevated border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
              {c}
            </span>
          ))}
        </div>
      )}

      {/* Always-visible Executive Summary & Objective Verdict */}
      <div className="editorial-callout callout-cinnabar text-[14px] font-semibold leading-[1.82] text-[var(--text-main)]">
        {topic.summary}
      </div>

      {topic.verdict && (
        <div className="antique-frame rounded-[3px] px-4 py-2.5 text-[13.5px] font-semibold leading-[1.78] text-[var(--text-main)]">
          <strong className="tone-cinnabar mr-1.5">▸ 客觀結論：</strong>
          {topic.verdict.replace(/^直斷：/, "")}
        </div>
      )}

      {/* 3-Tab Sub-Navigation (Eliminates vertical wall fatigue while preserving 100% depth!) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div
          role="tablist"
          aria-label="專論內容分頁"
          className="segmented-track inline-flex flex-wrap items-center gap-1 rounded-[4px] p-1 text-xs"
        >
          {(
            [
              { id: "core", label: "看懂核心與依據" },
              { id: "stages", label: "生活情境與節奏" },
              { id: "actions", label: "實用建議與留意點" },
            ] as const
          ).map((t) => {
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSubTab(t.id)}
                className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-md font-semibold transition-all cursor-pointer touch-manipulation ${
                  active
                    ? "btn-imperial"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUB-TAB 1: Core Pros/Cons + Deep Narrative + 3-Step Derivation */}
      {subTab === "core" && (
        <div className="space-y-4">
          {(topic.pros || topic.cons) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13px]">
              {topic.pros && (
                <div className="editorial-callout callout-jade space-y-1">
                  <div className="font-bold tone-jade flex items-center gap-1.5 text-xs tracking-wide">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    順風亮點
                  </div>
                  <p className="leading-[1.82] text-[var(--text-main)]/92">{topic.pros}</p>
                </div>
              )}
              {topic.cons && (
                <div className="editorial-callout callout-cinnabar space-y-1">
                  <div className="font-bold tone-cinnabar flex items-center gap-1.5 text-xs tracking-wide">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    容易內耗的地方
                  </div>
                  <p className="leading-[1.82] text-[var(--text-main)]/92">{topic.cons}</p>
                </div>
              )}
            </div>
          )}

          {showNarrative && (
            <div className="editorial-prose pt-0.5">
              {topic.deepParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          )}

          <div className="editorial-callout callout-jade text-[13.5px] font-bold tone-jade flex items-center gap-2">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{topic.idealMatchOrTrack}</span>
          </div>

          {topic.deepDossier && (
            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
              <div className="section-kicker tone-indigo">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-indigo)]" />
                判斷依據
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {topic.deepDossier.derivationSteps.map((ds) => (
                  <div
                    key={ds.step}
                    className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-main)]">
                      <span className="font-mono text-xs px-1.5 py-0.5 rounded pill-indigo shrink-0">
                        {ds.step}
                      </span>
                      <span className="truncate">{ds.label}</span>
                    </div>
                    <p className="text-[12.5px] leading-[1.75] text-[var(--text-secondary)]">
                      {ds.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: 3-Stage 180-Day Roadmap + Real-Life Scenario Contrasts + Self-Check */}
      {subTab === "stages" && topic.deepDossier && (
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="section-kicker tone-jade">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)]" />
              三階段演進與執行節奏（前 30 天 → 90 天 → 180 天）
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {topic.deepDossier.stagedRoadmap.map((st, idx) => (
                <div
                  key={st.stage}
                  className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="font-serif-editorial font-bold text-[12.5px] tone-brand">
                      {st.stage}
                    </span>
                    <span className="font-mono px-1.5 py-0.5 rounded surface-card text-[11.5px] text-[var(--text-muted)]">
                      {st.timeframe}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[var(--text-main)]">
                    {idx + 1}. {st.focus}
                  </div>
                  <p className="text-[12.5px] leading-[1.72] text-[var(--text-secondary)]">
                    {st.concreteAction}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="section-kicker tone-gold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" />
              生活場景對照（常見慣性 vs. 更省力的做法）
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {topic.deepDossier.realLifeCases.map((rc, i) => (
                <div
                  key={i}
                  className="surface-elevated rounded-[3px] p-3.5 border border-[var(--border-subtle)] space-y-2 text-[12.5px]"
                >
                  <div className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                    情境 {i + 1}：{rc.scene}
                  </div>
                  <div className="rounded-[4px] bg-[var(--bg-card)] px-3 py-2 border-l-2 border-[var(--accent-cinnabar)] space-y-0.5">
                    <div className="text-[11.5px] font-bold tone-cinnabar">常不小心落入的慣性</div>
                    <p className="leading-[1.7] text-[var(--text-secondary)]">{rc.commonTrap}</p>
                  </div>
                  <div className="rounded-[4px] bg-[var(--bg-card)] px-3 py-2 border-l-2 border-[var(--accent-jade)] space-y-0.5">
                    <div className="text-[11.5px] font-bold tone-jade">更省力的轉念做法</div>
                    <p className="leading-[1.7] text-[var(--text-main)]/92">{rc.betterMove}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="antique-frame rounded-[3px] px-4 py-3 text-[13px] leading-[1.8] text-[var(--text-main)]">
            <strong className="tone-brand font-serif-editorial mr-1.5">▸ 一分鐘決策自檢：</strong>
            「{topic.deepDossier.selfCheckQuestion}」
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Practical SOP + Red Flags + Action Checklist + Citations */}
      {subTab === "actions" && (
        <div className="space-y-4">
          {(topic.practicalScenario || (topic.redFlags && topic.redFlags.length > 0)) && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
              {topic.practicalScenario && (
                <div className="lg:col-span-7 editorial-callout callout-gold space-y-1.5">
                  <div className="text-xs font-bold tone-gold flex items-center gap-1.5 tracking-wide">
                    <Compass className="w-3.5 h-3.5" />
                    真實情境行動指南（遇到狀況照這步做）
                  </div>
                  <p className="text-[13px] leading-[1.82] text-[var(--text-main)]/93">
                    {topic.practicalScenario}
                  </p>
                </div>
              )}
              {topic.redFlags && topic.redFlags.length > 0 && (
                <div className="lg:col-span-5 editorial-callout callout-cinnabar space-y-1.5">
                  <div className="text-xs font-bold tone-cinnabar flex items-center gap-1.5 tracking-wide">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    先幫你避開的雷區
                  </div>
                  <ul className="space-y-1.5 text-[12.5px] leading-[1.7] text-[var(--text-main)]/90">
                    {topic.redFlags.map((rf, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="tone-cinnabar font-bold shrink-0">✕</span>
                        <span>{rf}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="space-y-2.5">
            <div className="section-kicker tone-gold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)]" />
              專屬實戰行動清單
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {topic.actionTips.map((tip, i) => (
                <div key={i} className="surface-elevated rounded-[3px] p-3.5 text-[12.5px] leading-[1.75] flex items-start gap-2 border border-[var(--border-subtle)]/80">
                  <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0 mt-1" />
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
            {topic.citations.map((c) => (
              <span key={c} className="tag-slip text-xs text-[var(--text-muted)]">
                {c}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Quick-Navigation Bar across the 6 Topics & Master Overview */}
      {(prevTopic || nextTopic || onNavigate) && (
        <div className="pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            {prevTopic && onSelectTopic && (
              <button
                type="button"
                onClick={() => onSelectTopic(prevTopic.key)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                上一專論：{prevTopic.label}
              </button>
            )}
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate("overview")}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
              >
                返回全盤總論
              </button>
            )}
          </div>
          {nextTopic && onSelectTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(nextTopic.key)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 font-semibold tone-brand cursor-pointer transition-colors"
            >
              下一專論：{nextTopic.label}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </article>
  );
}
