"use client";

import { CANVAS_GOLD_ON_DARK, CANVAS_SEAL_BG, CANVAS_SEAL_INK } from "@/lib/palette";

import React, { useMemo } from "react";
import { Compass, Download, ShieldAlert, Sparkles } from "lucide-react";
import { computeDailyAlmanacDeep } from "@/lib/engines/almanacDeepEngine";
import { computeDailyAlmanacGods } from "@/lib/data/almanacDailyGodsDB";
import { GENSHU_ENSO_PATH, GENSHU_TAIJI_PATH } from "@/components/common/BrandEmblem";

type AlmanacCardEdition = "celadon" | "xuan" | "obsidian";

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


function exportDailyAlmanacCardPng(
  info: ReturnType<typeof computeDailyAlmanacDeep>,
  gods: ReturnType<typeof computeDailyAlmanacGods>,
  edition: AlmanacCardEdition
) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isObsidian = edition === "obsidian";
  const isCeladon = edition === "celadon";
  const pal = isObsidian
    ? {
        outer: "#11100e",
        card: "#161513",
        well: "#1f1d1a",
        borderOuter: "rgba(223, 199, 154, 0.42)",
        borderInner: "rgba(223, 199, 154, 0.18)",
        gold: CANVAS_GOLD_ON_DARK,
        ink: "#f0ebe2",
        muted: "#a8987e",
        brand: "#87bcb2",
        cinnabar: "#dc6046",
      }
    : isCeladon
    ? {
        outer: "#2b544e",
        card: "#3a6d66",
        well: "#315f59",
        borderOuter: "rgba(223, 199, 154, 0.46)",
        borderInner: "rgba(248, 245, 238, 0.22)",
        gold: CANVAS_GOLD_ON_DARK,
        ink: "#f8f5ee",
        muted: "#d8e7e3",
        brand: "#87bcb2",
        cinnabar: "#f29482",
      }
    : {
        outer: "#e3dcd0",
        card: "#f7f2e8",
        well: "#ece5d8",
        borderOuter: "rgba(60, 110, 103, 0.34)",
        borderInner: "rgba(130, 96, 45, 0.22)",
        gold: "#82602d",
        ink: "#211e1b",
        muted: "#595249",
        brand: "#3c6e67",
        cinnabar: "#b04038",
      };

  // Canvas & Song-Edition Double Frame
  ctx.fillStyle = pal.outer;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = pal.card;
  ctx.fillRect(42, 42, 996, 1266);
  ctx.strokeStyle = pal.borderOuter;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(42, 42, 996, 1266);
  ctx.strokeStyle = pal.borderInner;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(54, 54, 972, 1242);

  // Subtle Astronomical Astrolabe Ring Watermark
  ctx.save();
  ctx.strokeStyle = isObsidian ? "rgba(223, 199, 154, 0.08)" : "rgba(60, 110, 103, 0.08)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(540, 440, 240, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(540, 440, 290, 0, Math.PI * 2);
  ctx.setLineDash([4, 8]);
  ctx.stroke();
  ctx.restore();

  // Centered Original Enso-Taiji Medallion (Proposal 02 Stacked Monograph)
  ctx.save();
  const box = 92;
  const bx = 540 - box / 2;
  const by = 92;
  ctx.beginPath();
  ctx.roundRect(bx, by, box, box, 20);
  ctx.fillStyle = isObsidian ? "#1f1d1a" : isCeladon ? "#315f59" : "#ffffff";
  ctx.fill();
  if (isObsidian) {
    ctx.strokeStyle = "rgba(223, 199, 154, 0.42)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
  const pad = box * 0.1;
  const sc = (box - pad * 2) / 40;
  ctx.translate(bx + pad, by + pad);
  ctx.scale(sc, sc);
  ctx.fillStyle = isObsidian ? "#dfc79a" : isCeladon ? "#f8f5ee" : "#3c6e67";
  ctx.fill(new Path2D(GENSHU_ENSO_PATH));
  ctx.fill(new Path2D(GENSHU_TAIJI_PATH));
  ctx.beginPath();
  ctx.arc(21.55, 15.24, 2.22, 0, Math.PI * 2);
  ctx.fillStyle = "#dc6046";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(18.45, 24.76, 1.7, 0, Math.PI * 2);
  ctx.fillStyle = isObsidian ? "#1f1d1a" : isCeladon ? "#315f59" : "#ffffff";
  ctx.fill();
  ctx.restore();

  // Stacked Brand Wordmark (Original Cinzel + Noto Serif TC)
  ctx.textAlign = "center";
  ctx.fillStyle = isObsidian ? pal.gold : pal.ink;
  ctx.font = "600 34px 'Cinzel', 'Cormorant Garamond', Georgia, serif";
  ctx.fillText("GENSHU", 540, 232);

  // Tapered Gold Diamond Divider
  ctx.strokeStyle = pal.borderOuter;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(410, 254);
  ctx.lineTo(526, 254);
  ctx.moveTo(554, 254);
  ctx.lineTo(670, 254);
  ctx.stroke();
  ctx.save();
  ctx.translate(540, 254);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = pal.gold;
  ctx.fillRect(-4, -4, 8, 8);
  ctx.restore();

  ctx.fillStyle = pal.ink;
  ctx.font = "600 28px 'Noto Serif TC', Georgia, serif";
  ctx.fillText("玄 樞 · 每 日 黃 曆 簽", 540, 298);

  // Date & Day Gan-Zhi Centerpiece
  ctx.fillStyle = pal.muted;
  ctx.font = "500 24px 'Cinzel', 'Noto Sans TC', sans-serif";
  ctx.fillText(`DAILY ALMANAC · ${info.dateStr}`, 540, 366);

  ctx.fillStyle = isObsidian ? pal.gold : pal.brand;
  ctx.font = "700 68px 'Noto Serif TC', Georgia, serif";
  ctx.fillText(`${info.dayGanZhi} 日`, 540, 456);

  // Personal Zodiac Resonance Pill
  const rel = info.personalZodiacRelation;
  ctx.fillStyle = pal.well;
  ctx.beginPath();
  ctx.roundRect(140, 492, 800, 86, 12);
  ctx.fill();
  ctx.strokeStyle = pal.borderInner;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = pal.gold;
  ctx.font = "700 24px 'Noto Sans TC', sans-serif";
  ctx.fillText(`屬${rel.userZodiac}今日感應：${rel.status}`, 540, 528);
  ctx.fillStyle = pal.muted;
  ctx.font = "500 20px 'Noto Sans TC', sans-serif";
  fitFont(ctx, rel.note, "500", 20, "'Noto Sans TC', sans-serif", 744, 14);
  ctx.fillText(rel.note, 540, 562);

  // 28 Lunar Mansion + Modern Tip Card
  ctx.textAlign = "left";
  ctx.fillStyle = pal.well;
  ctx.fillRect(102, 616, 876, 174);
  ctx.fillStyle = isObsidian ? pal.gold : pal.brand;
  ctx.fillRect(102, 616, 6, 174);

  ctx.fillStyle = pal.muted;
  ctx.font = "600 21px 'Noto Sans TC', sans-serif";
  ctx.fillText("二十八宿值日星官", 136, 656);
  ctx.fillStyle = pal.ink;
  ctx.font = "700 34px 'Noto Serif TC', Georgia, serif";
  ctx.fillText(`${info.xiu28}（${info.xiuLuck}）· ${gods.mansion.group}`, 136, 706);
  ctx.fillStyle = pal.brand;
  ctx.font = "500 22px 'Noto Sans TC', sans-serif";
  wrapCanvasText(ctx, gods.mansion.modernTip, 808, 2).forEach((ln, i) => {
    ctx.fillText(i === 0 ? `▸ ${ln}` : `　${ln}`, 136, 744 + i * 32);
  });

  // Compass Gods & Pengzu Taboos (2 Columns)
  const boxes = [
    {
      title: "五神吉方指南",
      lines: [
        `財神：${info.caiShenDir}　喜神：${info.xiShenDir}`,
        `福神：${info.fuShenDir}　陽貴：${gods.directions.yangGui}`,
        `陰貴：${gods.directions.yinGui}　沖${info.chongDesc}・煞${info.shaDir}`,
      ],
    },
    {
      title: "彭祖百忌與胎神",
      lines: [
        gods.pengzuGan,
        gods.pengzuZhi,
        `胎神：${info.taiShen}`,
      ],
    },
  ];

  boxes.forEach((boxItem, i) => {
    const x = 102 + i * 452;
    const y = 824;
    ctx.fillStyle = pal.well;
    ctx.fillRect(x, y, 424, 240);
    ctx.strokeStyle = pal.borderInner;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(x, y, 424, 240);

    ctx.fillStyle = pal.gold;
    ctx.font = "700 22px 'Noto Sans TC', sans-serif";
    ctx.fillText(boxItem.title, x + 28, y + 46);

    ctx.fillStyle = pal.ink;
    boxItem.lines.forEach((ln, li) => {
      fitFont(ctx, ln, "500", 23, "'Noto Serif TC', Georgia, serif", 368, 15);
      ctx.fillText(ln, x + 28, y + 102 + li * 48);
    });
  });

  drawWhiteSeal(ctx, 900, 1126, 78);

  ctx.textAlign = "left";
  ctx.fillStyle = pal.muted;
  ctx.font = "500 20px 'Noto Serif TC', serif";
  ctx.fillText("一陽一陰謂之道，去繁存真謂之樞。", 102, 1166);
  ctx.font = "500 18px 'Cinzel', sans-serif";
  ctx.fillText(
    isObsidian ? "GENSHU | OBSIDIAN DAILY ALMANAC · GENSHU.APP" : "GENSHU | SONG DAILY ALMANAC · GENSHU.APP",
    102,
    1200
  );

  const link = document.createElement("a");
  link.download = `genshu-almanac-${edition}-${info.dateStr}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function DailyAlmanacDeepCard({
  dateStr,
  userZodiac,
}: {
  dateStr: string;
  userZodiac: string;
}) {
  const info = useMemo(
    () => computeDailyAlmanacDeep(dateStr, userZodiac),
    [dateStr, userZodiac]
  );
  const gods = useMemo(() => computeDailyAlmanacGods(dateStr), [dateStr]);

  const rel = info.personalZodiacRelation;
  const relPill =
    rel.tone === "jade"
      ? "pill-jade"
      : rel.tone === "cinnabar"
      ? "pill-cinnabar"
      : rel.tone === "gold"
      ? "pill-gold"
      : "pill-indigo";

  return (
    <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <Compass className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              深度黃曆神煞・財喜方位與個人生肖沖煞（{info.dateStr} · {info.dayGanZhi}日）
            </h3>
            <span className={`px-2.5 py-0.5 rounded-full text-[11.5px] font-bold ${relPill}`}>
              屬{rel.userZodiac}：{rel.status}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">{rel.note}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 no-print">
          <button
            type="button"
            onClick={() => exportDailyAlmanacCardPng(info, gods, "celadon")}
            className="text-[11.5px] px-2.5 py-1.5 rounded-md bg-[#3a6d66] text-[#f8f5ee] hover:bg-[#315f59] border border-[#3a6d66] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Download className="w-3 h-3 text-[#dfc79a]" />
            青瓷底日曆卡
          </button>
          <button
            type="button"
            onClick={() => exportDailyAlmanacCardPng(info, gods, "xuan")}
            className="text-[11.5px] px-2.5 py-1.5 rounded-md btn-secondary font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3 h-3 tone-brand" />
            白底宣紙卡
          </button>
          <button
            type="button"
            onClick={() => exportDailyAlmanacCardPng(info, gods, "obsidian")}
            className="text-[11.5px] px-2.5 py-1.5 rounded-md btn-obsidian-gold font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <Download className="w-3 h-3 text-[var(--gold-on-dark)]" />
            黑底鎏金卡
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
        <div className="rounded-[3px] p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)]">財神／喜神／福神方位</div>
          <div className="font-serif-editorial font-bold text-[var(--text-main)] space-y-0.5">
            <div>財神：{info.caiShenDir} · 喜神：{info.xiShenDir}</div>
            <div>陽貴：{gods.directions.yangGui} · 陰貴：{gods.directions.yinGui} · 福神：{info.fuShenDir}</div>
          </div>
        </div>

        <div className="rounded-[3px] p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)]">二十八宿值日星官</div>
          <div className="font-serif-editorial font-bold text-sm tone-indigo flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 tone-gold" />
            {info.xiu28}（{info.xiuLuck}）
          </div>
          <div className="text-[11.5px] text-[var(--text-muted)]">
            {gods.mansion.group} · 沖{info.chongDesc} · 煞{info.shaDir}
          </div>
          <div className="text-[11.5px] tone-brand font-medium leading-snug">
            ▸ {gods.mansion.modernTip}
          </div>
        </div>

        <div className="rounded-[3px] p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)]">彭祖百忌提醒</div>
          <div className="text-[11.5px] text-[var(--text-main)]/90 leading-relaxed space-y-0.5">
            <div>{gods.pengzuGan}</div>
            <div>{gods.pengzuZhi}</div>
          </div>
        </div>

        <div className="rounded-[3px] p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 tone-cinnabar" />
            今日胎神占方
          </div>
          <div className="text-[11.5px] text-[var(--text-main)]/90 leading-relaxed">
            {info.taiShen}
          </div>
        </div>
      </div>
    </section>
  );
}
