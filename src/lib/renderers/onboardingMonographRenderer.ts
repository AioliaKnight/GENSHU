import type { ElementName, UnifiedAnalysisResponse } from "../types";
import { GENSHU_PALETTE } from "../palette";
import { GENSHU_ENSO_PATH, GENSHU_TAIJI_PATH } from "../../components/common/BrandEmblem";

export type MonographCardVariant = "origin" | "axiom" | "harmonic";

export interface MonographRenderOptions {
  variant: MonographCardVariant;
  isYin: boolean;
  userName: string;
  birthSummary: string;
  cityShort: string;
}

const ELEMENT_LATIN_META: Record<ElementName, { latin: string; motto: string }> = {
  木: { latin: "LIGNUM · SPRING GROWTH", motto: "生發向上・破土成林" },
  火: { latin: "IGNIS · SOLAR RADIANCE", motto: "明照四方・熱烈清明" },
  土: { latin: "TERRA · CENTERED ANCHOR", motto: "厚德載物・穩居中樞" },
  金: { latin: "METALLUM · PURE CLARITY", motto: "清剛斷決・去蕪存菁" },
  水: { latin: "AQUA · DEEP CURRENT", motto: "潤下通變・靜水流深" },
};

export function getElementLatinMeta(el: ElementName): { latin: string; motto: string } {
  return ELEMENT_LATIN_META[el] ?? ELEMENT_LATIN_META["水"];
}

export function extractMingPalaceLabel(analysis: UnifiedAnalysisResponse): string {
  const ming =
    analysis.ziwei.palaces.find((p) => p.name === "命宮" || p.isOriginalPalace) ??
    analysis.ziwei.palaces[0];
  if (!ming) return analysis.ziwei.fiveElementsClass || "紫微命宮";
  const stars = ming.majorStars.map((s) => s.name).filter(Boolean).slice(0, 2);
  if (stars.length > 0) return stars.join("・");
  return ming.borrowedFrom ? `借${ming.borrowedFrom}` : analysis.ziwei.soulMaster || "空宮借星";
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const chars = Array.from(text.replace(/\s+/g, " ").trim());
  const lines: string[] = [];
  let cur = "";
  for (const ch of chars) {
    const test = cur + ch;
    if (ctx.measureText(test).width > maxWidth && cur.length > 0) {
      lines.push(cur);
      cur = ch;
      if (lines.length >= maxLines) break;
    } else {
      cur = test;
    }
  }
  if (lines.length < maxLines && cur) {
    lines.push(cur);
  } else if (lines.length === maxLines && cur) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
  }
  return lines;
}

function drawStippleHalo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string,
  accent: string
) {
  ctx.save();
  // Outer hairline circle
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Concentric stipple / halftone dot ring (analog monograph aesthetic)
  for (let ring = 0; ring < 3; ring++) {
    const r = radius - 18 - ring * 20;
    const count = 48 - ring * 10;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.21;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      const dotR = (i + ring) % 3 === 0 ? 2.4 : 1.3;
      ctx.globalAlpha = 0.16 + ((i * 7 + ring * 3) % 5) * 0.05;
      ctx.fillStyle = (i + ring) % 11 === 0 ? accent : color;
      ctx.beginPath();
      ctx.arc(x, y, dotR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Cardinal crosshair ticks
  ctx.globalAlpha = 0.45;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (radius - 10), cy + Math.sin(a) * (radius - 10));
    ctx.lineTo(cx + Math.cos(a) * (radius + 14), cy + Math.sin(a) * (radius + 14));
    ctx.stroke();
  }
  ctx.restore();
}

function drawFlatGenshuSeal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  isYin: boolean
) {
  ctx.save();
  const r = Math.round(size * 0.22);
  const tileBg = isYin ? "#161513" : "#3a6d66";
  const ensoColor = isYin ? "#c8b08a" : "#f8f5ee";
  const pivotColor = "#dc6046";

  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + size, y, x + size, y + size, r);
  ctx.arcTo(x + size, y + size, x, y + size, r);
  ctx.arcTo(x, y + size, x, y, r);
  ctx.arcTo(x, y, x + size, y, r);
  ctx.closePath();
  ctx.fillStyle = tileBg;
  ctx.fill();

  if (isYin) {
    ctx.strokeStyle = "rgba(200, 176, 138, 0.42)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Authentic CIS v7.2 Enso-Taiji Pivot Mark (40x40 coordinate system)
  const pad = size * 0.1;
  const scale = (size - pad * 2) / 40;
  ctx.translate(x + pad, y + pad);
  ctx.scale(scale, scale);

  if (typeof Path2D !== "undefined") {
    ctx.fillStyle = ensoColor;
    ctx.fill(new Path2D(GENSHU_ENSO_PATH));
    ctx.fill(new Path2D(GENSHU_TAIJI_PATH));
  } else {
    ctx.strokeStyle = ensoColor;
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(20, 20, 15, -0.25, Math.PI * 2 - 0.85, false);
    ctx.stroke();
  }

  // Upper cinnabar pivot eye
  ctx.fillStyle = pivotColor;
  ctx.beginPath();
  ctx.arc(21.55, 15.24, 2.22, 0, Math.PI * 2);
  ctx.fill();

  // Lower negative-space eye cutout
  ctx.fillStyle = tileBg;
  ctx.beginPath();
  ctx.arc(18.45, 24.76, 1.7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Renders a crisp 1080x1920 (9:16 IG Story / Threads) Song-Edition Editorial Monograph PNG card.
 * Pure client-side HTML5 Canvas — zero external network requests.
 */
export function renderOnboardingMonographPng(
  analysis: UnifiedAnalysisResponse,
  opts: MonographRenderOptions
): string | null {
  if (typeof document === "undefined") return null;
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const pal = opts.isYin ? GENSHU_PALETTE.yin : GENSHU_PALETTE.yang;
  const bg = pal.canvas;
  const folio = pal.card;
  const ink = pal.ink;
  const secondary = pal.secondaryInk;
  const muted = pal.muted;
  const brand = opts.isYin ? "#c8b08a" : "#3a6d66";
  const gold = pal.gold;
  const cinnabar = opts.isYin ? "#dc6850" : "#dc6046";
  const hairline = opts.isYin ? "rgba(237,232,223,0.18)" : "rgba(46,38,29,0.18)";

  // 1. Background canvas & double-hairline Song monograph folio
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const pad = 64;
  ctx.fillStyle = folio;
  ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

  ctx.strokeStyle = hairline;
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
  ctx.lineWidth = 1;
  ctx.strokeRect(pad + 14, pad + 14, W - (pad + 14) * 2, H - (pad + 14) * 2);

  // Top celadon brand hairline
  ctx.fillStyle = brand;
  ctx.fillRect(pad, pad, W - pad * 2, 6);

  const innerX = pad + 64;
  const innerW = W - innerX * 2;
  const serif = '"Noto Serif TC", "Songti TC", Georgia, serif';
  const sans = '"Inter", "Noto Sans TC", -apple-system, sans-serif';
  const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';

  // 2. Top archival header row
  const issueLabel =
    opts.variant === "origin"
      ? "NO. 01 · ORIGIN SEAL"
      : opts.variant === "axiom"
      ? "NO. 02 · DAILY AXIOM"
      : "NO. 03 · TEN-PULSE HARMONIC";

  ctx.fillStyle = gold;
  ctx.font = `700 24px ${mono}`;
  ctx.textAlign = "left";
  ctx.fillText(issueLabel, innerX, pad + 92);

  ctx.fillStyle = muted;
  ctx.font = `500 22px ${mono}`;
  ctx.textAlign = "right";
  ctx.fillText(
    `${opts.cityShort} · 真太陽時 ${analysis.bazi.trueSolar.trueSolarTime}`,
    W - innerX,
    pad + 92
  );

  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerX, pad + 120);
  ctx.lineTo(W - innerX, pad + 120);
  ctx.stroke();

  const elMeta = getElementLatinMeta(analysis.bazi.dayMaster.element);
  const mingLabel = extractMingPalaceLabel(analysis);
  const dayMasterFull = `${analysis.bazi.dayMaster.gan}${analysis.bazi.dayMaster.element}`;

  // 3. Variant-specific editorial centerpiece
  if (opts.variant === "origin") {
    drawStippleHalo(ctx, W / 2, 620, 250, ink, cinnabar);

    ctx.fillStyle = muted;
    ctx.font = `600 26px ${mono}`;
    ctx.textAlign = "center";
    ctx.fillText(elMeta.latin, W / 2, 465);

    ctx.fillStyle = ink;
    ctx.font = `700 220px ${serif}`;
    ctx.fillText(dayMasterFull, W / 2, 690);

    // Subtle cinnabar seal dot
    ctx.fillStyle = cinnabar;
    ctx.beginPath();
    ctx.arc(W / 2 + 230, 520, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = brand;
    ctx.font = `600 34px ${serif}`;
    ctx.fillText(analysis.masterSynthesis.archetypeTitle || elMeta.motto, W / 2, 790);

    // Horizontal editorial rule
    ctx.strokeStyle = hairline;
    ctx.beginPath();
    ctx.moveTo(innerX + 120, 860);
    ctx.lineTo(W - innerX - 120, 860);
    ctx.stroke();

    // Poetic manifesto
    const manifesto =
      analysis.personalProfile.personaTagline ||
      analysis.masterSynthesis.poeticCouplet.join("，");
    ctx.fillStyle = secondary;
    ctx.font = `500 38px ${serif}`;
    const lines = wrapLines(ctx, manifesto, innerW - 40, 3);
    lines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, 955 + idx * 62);
    });

    // Three-column seal strip
    const stripY = 1230;
    const stripH = 260;
    ctx.strokeStyle = hairline;
    ctx.strokeRect(innerX, stripY, innerW, stripH);

    const cols = [
      { k: "八字日主", v: dayMasterFull, s: analysis.bazi.dayMaster.patternName },
      { k: "紫微命宮", v: mingLabel, s: analysis.ziwei.fiveElementsClass },
      {
        k: "星盤三印",
        v: analysis.natalChart.sunSign,
        s: `月${analysis.natalChart.moonSign} · 升${analysis.natalChart.ascendantSign}`,
      },
    ];
    const colW = innerW / 3;
    cols.forEach((col, i) => {
      const cx = innerX + colW * i + colW / 2;
      if (i > 0) {
        ctx.beginPath();
        ctx.moveTo(innerX + colW * i, stripY + 34);
        ctx.lineTo(innerX + colW * i, stripY + stripH - 34);
        ctx.stroke();
      }
      ctx.textAlign = "center";
      ctx.fillStyle = gold;
      ctx.font = `700 22px ${mono}`;
      ctx.fillText(col.k, cx, stripY + 74);

      ctx.fillStyle = ink;
      ctx.font = `700 38px ${serif}`;
      const vLines = wrapLines(ctx, col.v, colW - 32, 1);
      ctx.fillText(vLines[0] || col.v, cx, stripY + 148);

      ctx.fillStyle = muted;
      ctx.font = `500 22px ${sans}`;
      const sLines = wrapLines(ctx, col.s, colW - 30, 1);
      ctx.fillText(sLines[0] || col.s, cx, stripY + 206);
    });
  } else if (opts.variant === "axiom") {
    // Editorial Broadsheet Quote + Do / Don't Ledger
    const couplet = analysis.masterSynthesis.poeticCouplet;
    ctx.textAlign = "left";
    ctx.fillStyle = brand;
    ctx.font = `700 24px ${mono}`;
    ctx.fillText(`${opts.userName} · ${analysis.masterSynthesis.currentPhaseTag}`, innerX, 340);

    ctx.fillStyle = ink;
    ctx.font = `700 66px ${serif}`;
    const quoteText = `${couplet[0]}，${couplet[1]}。`;
    const qLines = wrapLines(ctx, quoteText, innerW, 4);
    qLines.forEach((line, idx) => {
      ctx.fillText(line, innerX, 460 + idx * 102);
    });

    const ruleY = 460 + qLines.length * 102 + 40;
    ctx.strokeStyle = hairline;
    ctx.beginPath();
    ctx.moveTo(innerX, ruleY);
    ctx.lineTo(W - innerX, ruleY);
    ctx.stroke();

    // Two-column DO / DON'T
    const doList = (analysis.personalProfile.practicalTopDo ?? []).slice(0, 3);
    const dontList = (analysis.personalProfile.practicalTopDont ?? []).slice(0, 3);
    const colMid = W / 2;
    const colTop = ruleY + 84;

    ctx.fillStyle = brand;
    ctx.font = `700 28px ${mono}`;
    ctx.fillText("宜 · DO", innerX, colTop);
    ctx.fillStyle = cinnabar;
    ctx.fillText("忌 · DON'T", colMid + 28, colTop);

    ctx.strokeStyle = hairline;
    ctx.beginPath();
    ctx.moveTo(colMid, colTop - 26);
    ctx.lineTo(colMid, colTop + 420);
    ctx.stroke();

    ctx.fillStyle = secondary;
    ctx.font = `500 28px ${sans}`;
    doList.forEach((item, idx) => {
      const wrapped = wrapLines(ctx, item, innerW / 2 - 44, 2);
      wrapped.forEach((l, li) => {
        ctx.fillText(l, innerX, colTop + 76 + idx * 124 + li * 40);
      });
    });
    dontList.forEach((item, idx) => {
      const wrapped = wrapLines(ctx, item, innerW / 2 - 44, 2);
      wrapped.forEach((l, li) => {
        ctx.fillText(l, colMid + 28, colTop + 76 + idx * 124 + li * 40);
      });
    });

    // Bottom xiYong + Human Design bar
    ctx.fillStyle = muted;
    ctx.font = `600 24px ${mono}`;
    ctx.fillText(
      `喜用五行：${analysis.bazi.dayMaster.xiYong.join("・")}   ｜   人類圖：${analysis.humanDesign.type} ${analysis.humanDesign.profile}`,
      innerX,
      1520
    );
  } else {
    // Harmonic 6-Axis Constellation Geometry Card
    const dims = analysis.masterSynthesis.radarAxes.slice(0, 6);
    const cx = W / 2;
    const cy = 670;
    const maxR = 260;

    // Guide polygons
    ctx.save();
    ctx.strokeStyle = hairline;
    ctx.lineWidth = 1.5;
    [0.35, 0.68, 1].forEach((scale) => {
      ctx.beginPath();
      dims.forEach((_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / dims.length;
        const x = cx + Math.cos(a) * maxR * scale;
        const y = cy + Math.sin(a) * maxR * scale;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();
    });

    // Data polygon
    ctx.beginPath();
    dims.forEach((d, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / dims.length;
      const ratio = Math.max(0.2, Math.min(1, d.score / 100));
      const x = cx + Math.cos(a) * maxR * ratio;
      const y = cy + Math.sin(a) * maxR * ratio;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = opts.isYin ? "rgba(142,194,184,0.18)" : "rgba(58,109,102,0.14)";
    ctx.fill();
    ctx.strokeStyle = brand;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Vertices & labels
    dims.forEach((d, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / dims.length;
      const ratio = Math.max(0.2, Math.min(1, d.score / 100));
      const px = cx + Math.cos(a) * maxR * ratio;
      const py = cy + Math.sin(a) * maxR * ratio;
      ctx.fillStyle = cinnabar;
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();

      const lx = cx + Math.cos(a) * (maxR + 68);
      const ly = cy + Math.sin(a) * (maxR + 54);
      ctx.textAlign = "center";
      ctx.fillStyle = ink;
      ctx.font = `700 28px ${serif}`;
      ctx.fillText(d.shortLabel, lx, ly);
      ctx.fillStyle = gold;
      ctx.font = `700 22px ${mono}`;
      ctx.fillText(String(d.score), lx, ly + 32);
    });
    ctx.restore();

    // Resonance index & keywords
    ctx.textAlign = "center";
    ctx.fillStyle = muted;
    ctx.font = `600 24px ${mono}`;
    ctx.fillText("EAST × WEST RESONANCE INDEX", W / 2, 1130);

    ctx.fillStyle = ink;
    ctx.font = `700 112px ${serif}`;
    ctx.fillText(`${analysis.crossVerification.overallResonanceScore}%`, W / 2, 1255);

    const keywords = analysis.personalProfile.coreKeywords.slice(0, 4).join("  ·  ");
    ctx.fillStyle = brand;
    ctx.font = `600 32px ${serif}`;
    ctx.fillText(keywords, W / 2, 1365);

    const summary = analysis.crossVerification.smartArbitration?.overallActionPosture
      ? `當前總勢：${analysis.crossVerification.smartArbitration.overallActionPosture}`
      : analysis.masterSynthesis.overallGrade;
    ctx.fillStyle = secondary;
    ctx.font = `500 28px ${sans}`;
    ctx.fillText(summary, W / 2, 1445);
  }

  // 4. Archival Colophon Footer
  const footY = H - pad - 148;
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerX, footY);
  ctx.lineTo(W - innerX, footY);
  ctx.stroke();

  drawFlatGenshuSeal(ctx, innerX, footY + 34, 68, opts.isYin);

  // CIS v7.2 Proposal 01 Vertical-Hairline Wordmark (GENSHU | 玄樞)
  const wordX = innerX + 90;
  ctx.textAlign = "left";
  ctx.fillStyle = opts.isYin ? "#c8b08a" : ink;
  ctx.font = `700 29px "Cinzel", ${serif}`;
  ctx.fillText("GENSHU", wordX, footY + 66);
  const latinWidth = ctx.measureText("GENSHU").width;

  ctx.fillStyle = opts.isYin ? "#dc6046" : brand;
  ctx.globalAlpha = opts.isYin ? 0.85 : 0.65;
  ctx.fillRect(wordX + latinWidth + 14, footY + 42, 2, 26);
  ctx.globalAlpha = 1;

  ctx.fillStyle = opts.isYin ? "#f0ebe2" : secondary;
  ctx.font = `700 27px ${serif}`;
  ctx.fillText("玄樞", wordX + latinWidth + 28, footY + 66);

  ctx.fillStyle = muted;
  ctx.font = `500 21px ${sans}`;
  ctx.fillText(`${opts.userName} ｜ ${opts.birthSummary}`, wordX, footY + 102);

  ctx.textAlign = "right";
  ctx.fillStyle = gold;
  ctx.font = `600 22px ${mono}`;
  ctx.fillText("genshu.app", W - innerX, footY + 78);

  return canvas.toDataURL("image/png");
}
