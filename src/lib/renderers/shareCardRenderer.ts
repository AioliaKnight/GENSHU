import type { UnifiedAnalysisResponse } from "../types";
import { GENSHU_PALETTE, GENSHU_ENSO_PATH, GENSHU_TAIJI_PATH, SHARE_CARD_MATERIALS, CANVAS_SEAL_BG, CANVAS_SEAL_INK, WUXING_SONG_GLAZE } from "../palette";

export type ShareCardTheme = "celadon" | "parchment" | "obsidian";

export interface ShareCardOptions {
  theme: ShareCardTheme;
  anonymous: boolean;
  userName?: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const chars = Array.from(text.replace(/\s+/g, " ").trim());
  const lines: string[] = [];
  let current = "";
  for (const ch of chars) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
      if (lines.length >= maxLines) break;
    } else {
      current = test;
    }
  }
  if (lines.length < maxLines && current) {
    lines.push(current);
  } else if (lines.length === maxLines && current.length > 0) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, -1) + "…";
  }
  return lines;
}

/** Draw the authentic original GENSHU calligraphic Enso-Taiji Vector Emblem directly on HTML5 Canvas (CIS v7.0) */
function drawGenshuEmblem(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  tileBg: string,
  strokeInk: string,
  cinnabar: string,
  borderStroke: string
) {
  ctx.save();
  drawRoundedRect(ctx, x, y, size, size, 16);
  ctx.fillStyle = tileBg;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = borderStroke;
  ctx.stroke();

  const pad = size * 0.1;
  const scale = (size - pad * 2) / 40;
  ctx.translate(x + pad, y + pad);
  ctx.scale(scale, scale);

  ctx.fillStyle = strokeInk;
  ctx.fill(new Path2D(GENSHU_ENSO_PATH));
  ctx.fill(new Path2D(GENSHU_TAIJI_PATH));

  ctx.beginPath();
  ctx.arc(21.55, 15.24, 2.22, 0, Math.PI * 2);
  ctx.fillStyle = cinnabar;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(18.45, 24.76, 1.7, 0, Math.PI * 2);
  ctx.fillStyle = tileBg;
  ctx.fill();
  ctx.restore();
}

/**
 * Renders a high-resolution 1080×1350 (4:5) GENSHU Flat Wabi-Sabi Destiny Quote Card PNG.
 * Pure client-side HTML5 Canvas — aligned 100% with GENSHU CIS v1.2 Mineral Pigments.
 */
export function renderDestinyShareCardDataUrl(
  analysis: UnifiedAnalysisResponse,
  options: ShareCardOptions
): string {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("瀏覽器不支援 Canvas 2D 繪圖");

  const isDark = options.theme === "obsidian";
  const isCeladon = options.theme === "celadon";
  const og = GENSHU_PALETTE.obsidianGold;
  const pal = isDark
    ? {
        ...GENSHU_PALETTE.yin,
        canvas: og.canvas,
        card: og.card,
        elevated: og.elevated,
        ink: og.ink,
        gold: og.gold,
        cinnabar: og.cinnabar,
        borderSubtle: og.borderSoft,
      }
    : isCeladon
    ? { ...GENSHU_PALETTE.yin, ...SHARE_CARD_MATERIALS.celadon }
    : GENSHU_PALETTE.yang;

  // 1. Pure Flat Mineral Canvas (Zero blurry glow orbs)
  ctx.fillStyle = pal.canvas;
  ctx.fillRect(0, 0, W, H);

  // 1B. 節氣小字（行楷）＋宣紙冰裂紋低密度底紋（≤20%，僅 parchment）
  const termTable: Array<[number, number, string]> = [[1,5,"小寒"],[1,20,"大寒"],[2,4,"立春"],[2,19,"雨水"],[3,5,"驚蟄"],[3,20,"春分"],[4,4,"清明"],[4,20,"穀雨"],[5,5,"立夏"],[5,21,"小滿"],[6,5,"芒種"],[6,21,"夏至"],[7,7,"小暑"],[7,22,"大暑"],[8,7,"立秋"],[8,23,"處暑"],[9,7,"白露"],[9,23,"秋分"],[10,8,"寒露"],[10,23,"霜降"],[11,7,"立冬"],[11,22,"小雪"],[12,7,"大雪"],[12,21,"冬至"]];
  const now = new Date(); const md = (now.getMonth()+1)*100+now.getDate();
  let term = "冬至"; for (const [m,d,n] of termTable) if (md >= m*100+d) term = n;
  if (!isDark && !isCeladon) {
    ctx.save(); ctx.strokeStyle = "rgba(58,109,102,0.16)"; ctx.lineWidth = 1;
    let seed = 42; const rnd = () => { seed = (seed*1103515245+12345)%2147483648; return seed/2147483648; };
    for (let i=0;i<70;i++){ const x=rnd()*W,y=rnd()*H; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+(rnd()-0.5)*160,y+(rnd()-0.5)*160); ctx.lineTo(x+(rnd()-0.5)*260,y+(rnd()-0.5)*260); ctx.stroke(); }
    ctx.restore();
  }

  // 2. Song-Edition Woodblock Double-Rule Archival Frame
  drawRoundedRect(ctx, 50, 50, W - 100, H - 100, 22);
  ctx.fillStyle = pal.card;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = isDark ? "rgba(215, 180, 114, 0.36)" : isCeladon ? "rgba(223, 199, 154, 0.42)" : "rgba(145, 106, 46, 0.42)";
  ctx.stroke();

  drawRoundedRect(ctx, 62, 62, W - 124, H - 124, 16);
  ctx.lineWidth = 1;
  ctx.strokeStyle = pal.borderSubtle;
  ctx.stroke();

  // 2B. Archival 4-Corner Song Micro-Registration Ticks (Matches .archival-corner-frame)
  const tickInset = 76;
  const tickLen = 22;
  ctx.strokeStyle = isDark ? "rgba(142, 194, 184, 0.42)" : isCeladon ? "rgba(223, 199, 154, 0.52)" : "rgba(58, 109, 102, 0.42)";
  ctx.lineWidth = 1.6;
  const corners: Array<[number, number, number, number]> = [
    [tickInset, tickInset, 1, 1],
    [W - tickInset, tickInset, -1, 1],
    [tickInset, H - tickInset, 1, -1],
    [W - tickInset, H - tickInset, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx + dx * tickLen, cy);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx, cy + dy * tickLen);
    ctx.stroke();
  }

  // 2C. 喜用主調：頂部釉光與左脊以喜用第一五行礦物色為主調
  const xiEl = analysis.bazi.dayMaster.xiYong[0];
  const xiTone = xiEl ? WUXING_SONG_GLAZE[xiEl].yangHex : pal.jade;
  const topGlaze = ctx.createLinearGradient(108, 0, W - 108, 0);
  topGlaze.addColorStop(0, isDark || isCeladon ? "#dfc79a" : xiTone);
  topGlaze.addColorStop(0.36, pal.gold);
  topGlaze.addColorStop(0.72, isDark ? "rgba(142, 194, 184, 0.28)" : "rgba(58, 109, 102, 0.24)");
  topGlaze.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = topGlaze;
  ctx.fillRect(108, 92, W - 216, 3);

  // 3. Top Header: Authentic CIS v7.0 GENSHU Enso-Taiji Seal + Proposal 01 Bilingual Lockup
  drawGenshuEmblem(
    ctx,
    108,
    124,
    74,
    isDark ? "#1f1d1a" : isCeladon ? "#315f59" : "#ffffff",
    isDark ? "#dfc79a" : isCeladon ? "#f8f5ee" : GENSHU_PALETTE.yang.brand,
    og.cinnabar,
    isDark ? "rgba(223, 199, 154, 0.45)" : isCeladon ? "rgba(248, 245, 238, 0.35)" : "rgba(60, 110, 103, 0.28)"
  );

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = pal.gold;
  ctx.font = '600 17px "Cinzel", Georgia, serif';
  ctx.fillText(
    isDark ? "OBSIDIAN GOLD EDITION  ·  DESTINY FOLIO" : isCeladon ? "RU-WARE CELADON GROUND  ·  FLAGSHIP FOLIO" : "WHITE & XUAN EDITION  ·  ARCHIVAL FOLIO",
    204,
    144
  );

  ctx.fillStyle = isDark ? "#dfc79a" : pal.ink;
  ctx.font = '600 32px "Cinzel", Georgia, serif';
  ctx.fillText("GENSHU", 204, 188);

  ctx.fillStyle = isDark ? "rgba(220, 96, 70, 0.78)" : isCeladon ? "rgba(223, 199, 154, 0.72)" : "rgba(60, 110, 103, 0.62)";
  ctx.fillRect(436, 162, 2, 28);

  ctx.fillStyle = pal.ink;
  ctx.font = '600 30px "Noto Serif TC", serif';
  ctx.fillText("玄樞 · 命格金句卡", 456, 187);

  ctx.fillStyle = pal.muted;
  ctx.font = '500 20px "Noto Sans TC", sans-serif';
  const displayName = options.anonymous
    ? "匿名緣主"
    : options.userName?.trim() || "緣主";
  ctx.fillText(
    `${displayName}  ·  ${analysis.meta.targetYear} 流年卷  ·  東西同頻 ${analysis.crossVerification.eastWestDimSyncScore ?? analysis.crossVerification.overallResonanceScore}%`,
    108,
    236
  );

  ctx.textAlign = "right"; ctx.fillStyle = pal.gold;
  ctx.font = '600 30px "LXGW WenKai TC", "Noto Serif TC", serif';
  ctx.fillText(term, W - 108, 188); ctx.textAlign = "left";

  // Song-Edition Architectural Divider (Celadon Lead + Rotated Tea-Gold Diamond + Trailing Rule)
  ctx.fillStyle = isDark ? "#8ec2b8" : isCeladon ? "#dfc79a" : "#3a6d66";
  ctx.fillRect(108, 259, 44, 2.5);
  ctx.save();
  ctx.translate(166, 260);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = pal.gold;
  ctx.fillRect(-4, -4, 8, 8);
  ctx.restore();
  const ruleGrad = ctx.createLinearGradient(182, 0, W - 108, 0);
  ruleGrad.addColorStop(0, pal.gold);
  ruleGrad.addColorStop(0.55, pal.borderSubtle);
  ruleGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = ruleGrad;
  ctx.fillRect(182, 259.5, W - 290, 1.5);

  // 4. Core Four-System Identity Book-Slips (with distinct mineral left spines)
  const sunSign = analysis.natalChart.sunSign || "—";
  const ascSign = analysis.natalChart.ascendantSign || "—";
  const mingMain =
    analysis.ziwei.palaces.find((p) => p.name.includes("命"))?.majorStars?.[0]?.name || "命宮主星";

  const badges = [
    {
      label: "子平日主",
      value: `${analysis.bazi.dayMaster.gan}${analysis.bazi.dayMaster.element} · ${analysis.bazi.dayMaster.strengthLabel}`,
      spine: pal.cinnabar,
    },
    {
      label: "紫微命主",
      value: `${mingMain} · ${analysis.ziwei.fiveElementsClass}`,
      spine: pal.gold,
    },
    {
      label: "西洋星盤",
      value: `太陽${sunSign} · 上昇${ascSign}`,
      spine: pal.indigo,
    },
    {
      label: "人類圖設計",
      value: `${analysis.humanDesign.type} · ${analysis.humanDesign.profile}`,
      spine: pal.jade,
    },
  ];

  const colW = 418;
  const rowH = 104;
  badges.forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 108 + col * (colW + 28);
    const by = 292 + row * (rowH + 22);
    drawRoundedRect(ctx, bx, by, colW, rowH, 12);
    ctx.fillStyle = pal.elevated;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = pal.borderSubtle;
    ctx.stroke();

    // Mineral left spine
    ctx.fillStyle = b.spine;
    ctx.fillRect(bx, by + 18, 4, rowH - 36);

    ctx.fillStyle = b.spine;
    ctx.font = '600 18px "Noto Sans TC", sans-serif';
    ctx.fillText(b.label, bx + 24, by + 38);

    ctx.fillStyle = pal.ink;
    let badgeSize = 24;
    ctx.font = `700 ${badgeSize}px "Noto Serif TC", serif`;
    while (ctx.measureText(b.value).width > colW - 48 && badgeSize > 16) {
      badgeSize -= 1;
      ctx.font = `700 ${badgeSize}px "Noto Serif TC", serif`;
    }
    ctx.fillText(b.value, bx + 24, by + 78);
  });

  // 5. Featured Destiny Headline Quote
  const quoteY = 566;
  ctx.fillStyle = pal.cinnabar;
  ctx.font = '700 20px "Noto Sans TC", sans-serif';
  ctx.fillText("01 · 本命核心定調", 108, quoteY);

  const headline =
    analysis.masterSynthesis.archetypeTitle ||
    analysis.crossVerification.userLifeSynthesis?.coreEdge ||
    "東西十脈本命全盤";
  ctx.fillStyle = pal.ink;
  ctx.font = '700 34px "Noto Serif TC", serif';
  const headlineLines = wrapText(ctx, headline, W - 216, 3);
  headlineLines.forEach((line, idx) => {
    ctx.fillText(line, 108, quoteY + 54 + idx * 48);
  });

  // 6. Plain-Language Essence Callout (Song Celadon left spine)
  const boxY = 758;
  drawRoundedRect(ctx, 108, boxY, W - 216, 296, 14);
  ctx.fillStyle = pal.elevated;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = pal.borderSubtle;
  ctx.stroke();

  ctx.fillStyle = isDark || isCeladon ? pal.gold : xiTone;
  ctx.fillRect(108, boxY + 20, 5, 256);

  ctx.fillStyle = isDark || isCeladon ? pal.gold : xiTone;
  ctx.font = '700 20px "Noto Sans TC", sans-serif';
  ctx.fillText("02 · 十脈白話關鍵錦囊", 142, boxY + 46);

  const guidanceText =
    analysis.crossVerification.userLifeSynthesis?.wealthAndCareerPlaybook ||
    analysis.masterSynthesis.honestVerdict?.decisiveConclusion ||
    (Array.isArray(analysis.masterSynthesis.poeticCouplet)
      ? analysis.masterSynthesis.poeticCouplet.join("，")
      : String(analysis.masterSynthesis.poeticCouplet || ""));
  ctx.fillStyle = pal.ink;
  ctx.font = '500 24px "Noto Sans TC", sans-serif';
  const bodyLines = wrapText(ctx, guidanceText, W - 290, 5);
  bodyLines.forEach((line, idx) => {
    ctx.fillText(line, 142, boxY + 94 + idx * 40);
  });

  // 7. Action Directive Anchor
  const tipY = 1100;
  ctx.fillStyle = pal.muted;
  ctx.font = '600 20px "Noto Sans TC", sans-serif';
  const xiYong = analysis.bazi.dayMaster.xiYong.join("、");
  const directive =
    analysis.crossVerification.smartArbitration?.actionDirectives?.[0] ||
    `喜用五行：${xiYong}`;
  const dirLines = wrapText(ctx, `年度行動錨點：${directive}`, W - 216, 2);
  dirLines.forEach((line, idx) => {
    ctx.fillText(line, 108, tipY + idx * 34);
  });

  // 8. Colophon Footer
  ctx.strokeStyle = pal.borderSubtle;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(108, 1196);
  ctx.lineTo(W - 108, 1196);
  ctx.stroke();

  ctx.fillStyle = isDark || isCeladon ? pal.gold : pal.ink;
  ctx.font = '600 22px "Cinzel", "Noto Serif TC", serif';
  ctx.fillText("GENSHU | 玄樞", 108, 1242);

  ctx.textAlign = "right";
  ctx.fillStyle = pal.muted;
  ctx.font = '500 18px "Noto Sans TC", sans-serif';
  ctx.fillText("GENSHU.APP · 天文實算 × 東西十脈", W - 216, 1242);

  // 玄樞之印朱砂白文方印（CIS §6 定案，每卡一枚）
  ctx.save();
  ctx.fillStyle = CANVAS_SEAL_BG;
  ctx.beginPath(); ctx.roundRect(W - 196, 1172, 88, 88, 6); ctx.fill();
  ctx.fillStyle = CANVAS_SEAL_INK; ctx.textAlign = "center";
  ctx.font = '600 34px "LXGW WenKai TC", "Noto Serif TC", serif';
  ctx.fillText("樞", W - 174, 1212); ctx.fillText("印", W - 174, 1250);
  ctx.fillText("玄", W - 130, 1212); ctx.fillText("之", W - 130, 1250);
  ctx.restore();

  return canvas.toDataURL("image/png");
}
