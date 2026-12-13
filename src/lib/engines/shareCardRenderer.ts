import type { UnifiedAnalysisResponse } from "../types";

export type ShareCardTheme = "parchment" | "obsidian";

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

/**
 * Renders a high-resolution 1080×1350 (4:5) Neo-Oriental Destiny Quote Share Card PNG
 * Pure client-side HTML5 Canvas — protects full report text while encouraging clean sharing.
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

  const bg = isDark ? "#0f0e0d" : "#f7f4ee";
  const cardBg = isDark ? "#181614" : "#ffffff";
  const border = isDark ? "rgba(218, 179, 108, 0.28)" : "rgba(154, 108, 22, 0.22)";
  const textMain = isDark ? "#f4efe6" : "#241b13";
  const textMuted = isDark ? "#a59b8c" : "#6c5f52";
  const accentGold = isDark ? "#d9b36c" : "#9a6c16";
  const accentCinnabar = isDark ? "#e06458" : "#a62c22";
  const pillBg = isDark ? "rgba(217, 179, 108, 0.12)" : "rgba(154, 108, 22, 0.09)";

  // 1. Background + Subtle Ambient Glow
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const orb1 = ctx.createRadialGradient(180, 180, 40, 180, 180, 520);
  orb1.addColorStop(0, isDark ? "rgba(217, 179, 108, 0.13)" : "rgba(154, 108, 22, 0.10)");
  orb1.addColorStop(1, "transparent");
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, W, H);

  const orb2 = ctx.createRadialGradient(900, 1120, 40, 900, 1120, 480);
  orb2.addColorStop(0, isDark ? "rgba(224, 100, 88, 0.12)" : "rgba(166, 44, 34, 0.08)");
  orb2.addColorStop(1, "transparent");
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, W, H);

  // 2. Editorial Inner Frame
  drawRoundedRect(ctx, 56, 56, W - 112, H - 112, 36);
  ctx.fillStyle = cardBg;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = border;
  ctx.stroke();

  // 3. Top Header: Seal Stamp + Title + Year Badge
  drawRoundedRect(ctx, 112, 116, 68, 68, 16);
  ctx.fillStyle = accentCinnabar;
  ctx.fill();
  ctx.fillStyle = "#fffaf2";
  ctx.font = '700 24px "Noto Serif TC", serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("玄樞", 146, 151);

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = textMain;
  ctx.font = '700 34px "Noto Serif TC", serif';
  ctx.fillText("天機玄樞 · 東西十脈命格金句卡", 202, 148);

  ctx.fillStyle = textMuted;
  ctx.font = '500 20px "Noto Sans TC", sans-serif';
  const displayName = options.anonymous
    ? "匿名緣主"
    : (options.userName?.trim() || "緣主");
  ctx.fillText(
    `${displayName}  ·  ${analysis.meta.targetYear} 流年專屬卷  ·  十脈交叉同頻 ${analysis.crossVerification.eastWestDimSyncScore ?? analysis.crossVerification.overallResonanceScore}%`,
    202,
    180
  );

  // Divider line
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(112, 224);
  ctx.lineTo(W - 112, 224);
  ctx.stroke();

  // 4. Core Four-System Identity Badges
  const sunSign = analysis.natalChart.sunSign || "—";
  const ascSign = analysis.natalChart.ascendantSign || "—";
  const mingMain = analysis.ziwei.palaces.find((p) => p.name.includes("命"))?.majorStars?.[0]?.name || "命宮主星";

  const badges = [
    { label: "子平日主", value: `${analysis.bazi.dayMaster.gan}${analysis.bazi.dayMaster.element} · ${analysis.bazi.dayMaster.strengthLabel}` },
    { label: "紫微命主", value: `${mingMain} · ${analysis.ziwei.fiveElementsClass}` },
    { label: "西洋星盤", value: `太陽${sunSign} · 上昇${ascSign}` },
    { label: "人類圖類型", value: `${analysis.humanDesign.type} · ${analysis.humanDesign.profile}` },
  ];

  const colW = 414;
  const rowH = 104;
  badges.forEach((b, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const bx = 112 + col * (colW + 28);
    const by = 262 + row * (rowH + 22);
    drawRoundedRect(ctx, bx, by, colW, rowH, 20);
    ctx.fillStyle = pillBg;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = border;
    ctx.stroke();

    ctx.fillStyle = accentGold;
    ctx.font = '700 18px "Noto Sans TC", sans-serif';
    ctx.fillText(b.label, bx + 24, by + 38);

    ctx.fillStyle = textMain;
    ctx.font = '700 25px "Noto Serif TC", serif';
    ctx.fillText(b.value.slice(0, 16), bx + 24, by + 78);
  });

  // 5. Featured Destiny Headline Quote
  const quoteY = 540;
  ctx.fillStyle = accentCinnabar;
  ctx.font = '700 22px "Noto Sans TC", sans-serif';
  ctx.fillText("✦  本命核心定調", 112, quoteY);

  const headline = analysis.masterSynthesis.archetypeTitle || analysis.crossVerification.userLifeSynthesis?.coreEdge || "東西十脈本命全盤";
  ctx.fillStyle = textMain;
  ctx.font = '700 34px "Noto Serif TC", serif';
  const headlineLines = wrapText(ctx, headline, W - 224, 3);
  headlineLines.forEach((line, idx) => {
    ctx.fillText(line, 112, quoteY + 56 + idx * 50);
  });

  // 6. Plain-Language Essence Box
  const boxY = 740;
  drawRoundedRect(ctx, 112, boxY, W - 224, 300, 24);
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.03)" : "rgba(154, 108, 22, 0.05)";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = border;
  ctx.stroke();

  ctx.fillStyle = accentGold;
  ctx.font = '700 20px "Noto Sans TC", sans-serif';
  ctx.fillText("十脈白話關鍵錦囊", 148, boxY + 46);

  const guidanceText =
    analysis.crossVerification.userLifeSynthesis?.wealthAndCareerPlaybook ||
    analysis.masterSynthesis.honestVerdict?.decisiveConclusion ||
    (Array.isArray(analysis.masterSynthesis.poeticCouplet) ? analysis.masterSynthesis.poeticCouplet.join("，") : String(analysis.masterSynthesis.poeticCouplet || ""));
  ctx.fillStyle = textMain;
  ctx.font = '500 25px "Noto Sans TC", sans-serif';
  const bodyLines = wrapText(ctx, guidanceText, W - 296, 5);
  bodyLines.forEach((line, idx) => {
    ctx.fillText(line, 148, boxY + 96 + idx * 40);
  });

  // 7. Three Action Directives / Lucky Anchor
  const tipY = 1088;
  ctx.fillStyle = textMuted;
  ctx.font = '600 20px "Noto Sans TC", sans-serif';
  const xiYong = analysis.bazi.dayMaster.xiYong.join("、");
  const directive = analysis.crossVerification.smartArbitration?.actionDirectives?.[0] || `喜用五行：${xiYong}`;
  const dirLines = wrapText(ctx, `年度行動錨點：${directive}`, W - 224, 2);
  dirLines.forEach((line, idx) => {
    ctx.fillText(line, 112, tipY + idx * 34);
  });

  // 8. Watermark Footer
  ctx.strokeStyle = border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(112, 1196);
  ctx.lineTo(W - 112, 1196);
  ctx.stroke();

  ctx.fillStyle = accentGold;
  ctx.font = '700 22px "Noto Serif TC", serif';
  ctx.fillText("天機玄樞 · MINGLI STUDIO", 112, 1244);

  ctx.textAlign = "right";
  ctx.fillStyle = textMuted;
  ctx.font = '500 19px "Noto Sans TC", sans-serif';
  ctx.fillText("mingli-studio.vercel.app · 僅供文化研究與自我覺察", W - 112, 1244);

  return canvas.toDataURL("image/png");
}
