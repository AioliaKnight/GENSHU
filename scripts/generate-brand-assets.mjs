#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — VI asset generator (CIS v7.5 tri-ground)
 * Single source: outlined glyph paths (scripts/brand-glyphs.mjs, OFL fonts)
 * + Enso-Taiji geometry (mirrors src/lib/palette.ts GENSHU_ENSO_PATH).
 *
 * Usage:
 *   node scripts/generate-brand-assets.mjs           # write SVG assets
 *   node scripts/generate-brand-assets.mjs --check   # verify assets exist & outlined
 *   node scripts/generate-brand-assets.mjs --png     # also render PNGs to brand/png/ (needs sharp)
 */
import fs from "node:fs";
import path from "node:path";
import { GLYPHS, SEAL_GLYPHS } from "./brand-glyphs.mjs";

const ROOT = process.cwd();
const ENSO = "M36.37 15.92L36.73 17.55L36.95 19.20L37.01 20.88L36.91 22.53L36.71 23.97L36.38 25.40L35.94 26.81L35.37 28.17L34.69 29.50L33.90 30.76L32.99 31.96L31.98 33.07L30.87 34.11L29.68 35.04L28.40 35.88L27.04 36.60L25.63 37.20L24.16 37.67L22.65 38.02L21.12 38.23L19.56 38.31L18.00 38.25L16.45 38.05L14.92 37.72L13.42 37.24L11.97 36.64L10.58 35.91L9.26 35.06L8.02 34.09L6.86 33.02L5.81 31.85L4.86 30.60L4.03 29.27L3.32 27.87L2.73 26.41L2.27 24.92L1.95 23.39L1.76 21.84L1.71 20.28L1.80 18.73L2.01 17.19L2.36 15.68L2.84 14.22L3.44 12.80L4.16 11.45L5.00 10.16L5.93 8.96L6.97 7.85L8.09 6.83L9.29 5.92L10.56 5.11L11.89 4.43L13.27 3.85L14.69 3.40L16.13 3.08L17.59 2.87L19.06 2.80L20.52 2.84L21.97 3.01L23.40 3.29L25.00 3.76L26.59 4.39L28.10 5.17L29.53 6.08L28.08 5.70L26.93 5.14L25.73 4.68L24.51 4.33L23.24 4.07L21.87 3.91L20.49 3.87L19.12 3.95L17.77 4.15L16.45 4.46L15.16 4.88L13.92 5.41L12.73 6.04L11.61 6.76L10.55 7.57L9.57 8.47L8.68 9.44L7.87 10.48L7.15 11.58L6.54 12.73L6.02 13.92L5.60 15.15L5.29 16.40L5.09 17.67L4.99 18.95L4.99 20.23L5.10 21.50L5.32 22.75L5.64 23.98L6.05 25.18L6.56 26.34L7.17 27.45L7.86 28.50L8.63 29.49L9.49 30.42L10.41 31.28L11.40 32.05L12.46 32.74L13.56 33.35L14.71 33.87L15.90 34.29L17.12 34.62L18.37 34.85L19.64 34.98L20.92 35.00L22.20 34.92L23.47 34.74L24.73 34.45L25.97 34.06L27.17 33.56L28.34 32.96L29.46 32.27L30.52 31.48L31.51 30.60L32.43 29.63L33.28 28.58L34.03 27.46L34.69 26.27L35.24 25.03L35.69 23.73L36.02 22.39L36.23 21.11L36.33 19.83L36.33 18.54L36.20 17.25Z";
const TAIJI = "M 23.07 10.54 A 9.95 9.95 0 0 1 16.93 29.46 A 4.975 4.975 0 0 1 20.00 20.00 A 4.975 4.975 0 0 0 23.07 10.54 Z";

export const COLORWAYS = {
  celadon:     { bg: "#3A6D66", fg: "#F8F5EE", sub: "#D8E7E3", accent: "#DFC79A", pivot: "#DC6046", tile: "#3A6D66", enso: "#F8F5EE", cutout: "#3A6D66" },
  white:       { bg: "#FFFFFF", fg: "#211E1B", sub: "#595249", accent: "#3C6E67", pivot: "#DC6046", tile: "#3A6D66", enso: "#F8F5EE", cutout: "#3A6D66" },
  obsidian:    { bg: "#141311", fg: "#DFC79A", sub: "#ABA397", accent: "#DFC79A", pivot: "#DC6046", tile: "#141311", enso: "#DFC79A", cutout: "#141311" },
  transparent: { bg: null,      fg: "#211E1B", sub: "#595249", accent: "#3C6E67", pivot: "#DC6046", tile: "#3A6D66", enso: "#F8F5EE", cutout: "#3A6D66" },
  "mono-black":{ bg: null,      fg: "#111111", sub: "#111111", accent: "#111111", pivot: "#111111", tile: "#111111", enso: "#FFFFFF", cutout: "#111111" },
  "mono-white":{ bg: null,      fg: "#FFFFFF", sub: "#FFFFFF", accent: "#FFFFFF", pivot: "#FFFFFF", tile: "#FFFFFF", enso: "#111111", cutout: "#FFFFFF" },
};

const r = (n) => Math.round(n * 100) / 100;
function svg(w, h, title, body, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}">\n<title>${title}</title>\n${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>\n` : ""}${body}\n</svg>\n`;
}
/** Outlined text. align: left|center. baseline = y of baseline. */
function text(key, x, baseline, scale, fill, align = "left") {
  const g = GLYPHS[key]; const w = g.width * scale;
  const tx = align === "center" ? x - w / 2 : x;
  return `<path d="${g.d}" fill="${fill}" transform="translate(${r(tx)} ${r(baseline)}) scale(${scale})"/>`;
}
const textW = (key, scale) => GLYPHS[key].width * scale;
/** Enso-Taiji mark centered at cx,cy with diameter size. */
function mark(cx, cy, size, c, { tile = true, small = false, line = false } = {}) {
  const s = size / 40; const x = cx - 20 * s; const y = cy - 20 * s;
  const eyeR = small ? 3.1 : 2.22;
  let out = "";
  if (line) out += `<circle cx="${cx}" cy="${cy}" r="${r(size * 0.62)}" fill="none" stroke="${c.accent}" stroke-width="${r(size * 0.012)}"/>`;
  out += `<g transform="translate(${r(x)} ${r(y)}) scale(${r(s)})"><path d="${ENSO}" fill="${line ? c.accent : c.enso}"/>${small ? "" : `<path d="${TAIJI}" fill="${line ? c.accent : c.enso}"/>`}<circle cx="21.55" cy="15.24" r="${eyeR}" fill="${c.pivot}"/><circle cx="18.45" cy="24.76" r="${small ? 2.4 : 1.7}" fill="${line ? (c.bg ?? "#FFFFFF") : c.cutout}"/></g>`;
  return out;
}
function tileMark(cx, cy, tileSize, c, opts = {}) {
  const rad = opts.square ? tileSize * 0.06 : tileSize * 0.22;
  const bg = opts.tileFill ?? c.tile;
  return `<rect x="${r(cx - tileSize / 2)}" y="${r(cy - tileSize / 2)}" width="${tileSize}" height="${tileSize}" rx="${r(rad)}" fill="${bg}"/>` +
    `<rect x="${r(cx - tileSize / 2 + tileSize * 0.02)}" y="${r(cy - tileSize / 2 + tileSize * 0.02)}" width="${r(tileSize * 0.96)}" height="${r(tileSize * 0.96)}" rx="${r(rad * 0.9)}" fill="none" stroke="${c.enso}" stroke-opacity="0.22"/>` +
    mark(cx, cy, tileSize * (opts.small ? 0.78 : 0.72), c, opts);
}
/**
 * Authentic carved stone seal contour (微殘破石刻方章輪廓) in 0..100 normalized space.
 * Restrained hand-chiseled bevels & asymmetric edge notches (擊邊) without artificial dashes.
 */
const SEAL_STONE_OUTER =
  "M 6.5 2.8 L 28 2.4 L 29.3 3.7 L 30.8 2.5 L 74 2.6 L 93.4 3.0 " +
  "Q 97.1 3.3 97.3 6.8 L 97.6 38 L 96.3 39.4 L 97.5 40.9 L 97.2 93.2 " +
  "Q 96.9 96.9 93.2 97.3 L 64 97.5 L 62.5 96.2 L 61.1 97.4 L 6.8 97.1 " +
  "Q 3.1 96.8 2.7 93.2 L 2.5 64 L 3.8 62.6 L 2.6 61.2 L 2.8 6.8 Q 3.1 3.1 6.5 2.8 Z";
const SEAL_STONE_VERT =
  "M26,2 L46,2 L47.4,3.3 L48.8,2 L74,2 Q78,2 78,6 " +
  "L78,45 L76.6,46.8 L78,48.5 L78,94 Q78,98 74,98 " +
  "L54,98 L52.5,96.6 L51,98 L26,98 Q22,98 22,94 " +
  "L22,60 L23.4,58.3 L22,56.6 L22,6 Q22,2 26,2 Z";

/**
 * Renders one optically centered Shuowen Jiezi (說文解字) Small Seal glyph into target box [x, y, w, h].
 * Uses subtle density-balanced stroke inflation (繁簡調粗細) so carved white strokes stay crisp at 32px+.
 */
function sealGlyphCell(key, x, y, boxW, boxH, fill, extraStroke = 0) {
  const g = SEAL_GLYPHS[key];
  const scale = Math.min(boxW / g.w, boxH / g.h);
  const dx = x + (boxW - g.w * scale) / 2 - g.minX * scale;
  const dy = y + (boxH - g.h * scale) / 2 - g.minY * scale;
  const st = extraStroke > 0 ? ` stroke="${fill}" stroke-width="${extraStroke}" stroke-linejoin="round"` : "";
  return `<g transform="translate(${r(dx)} ${r(dy)}) scale(${r(scale)}) translate(0 ${g.dy})"><path d="${g.d}" fill="${fill}"${st}/></g>`;
}

/** 硃砂落款印 2A（主印）：說文小篆雙字方章漢白文滿白印「玄樞」（右玄左樞） */
function seal(cx, cy, size, c) {
  const fill = c.pivot === "#111111" || c.pivot === "#FFFFFF" ? c.pivot : "#B23A24";
  const glyph = fill === "#FFFFFF" ? "#111111" : "#F8F5EE";
  const s = size / 100;
  const x0 = cx - size / 2, y0 = cy - size / 2;
  return `<g transform="translate(${r(x0)} ${r(y0)}) scale(${r(s)})">` +
    `<path d="${SEAL_STONE_OUTER}" fill="${fill}"/>` +
    sealGlyphCell("SHU",  9.5,  14.0, 36.5, 72.0, glyph, 2.0) +
    sealGlyphCell("XUAN", 54.0, 14.0, 36.5, 72.0, glyph, 3.2) +
    `</g>`;
}

/** 硃砂落款印 2B（文人朱文）：說文小篆雙字方章朱文細邊印「玄樞」（宣紙底紅字，右玄左樞） */
function sealZhuwen(cx, cy, size, c) {
  const ink = c.pivot === "#111111" || c.pivot === "#FFFFFF" ? c.pivot : "#B23A24";
  const s = size / 100;
  const x0 = cx - size / 2, y0 = cy - size / 2;
  return `<g transform="translate(${r(x0)} ${r(y0)}) scale(${r(s)})">` +
    `<path d="${SEAL_STONE_OUTER}" fill="none" stroke="${ink}" stroke-width="4.2" stroke-linejoin="round"/>` +
    sealGlyphCell("SHU",  11.5, 15.5, 34.5, 69.0, ink, 0.7) +
    sealGlyphCell("XUAN", 54.0, 15.5, 34.5, 69.0, ink, 1.8) +
    `</g>`;
}

/** 硃砂落款印 2C（長方腰章）：說文小篆雙字長方直排漢白文「玄樞」（上玄下樞） */
function sealVertical(cx, cy, size, c) {
  const fill = c.pivot === "#111111" || c.pivot === "#FFFFFF" ? c.pivot : "#B23A24";
  const glyph = fill === "#FFFFFF" ? "#111111" : "#F8F5EE";
  const s = size / 100;
  const x0 = cx - size / 2, y0 = cy - size / 2;
  return `<g transform="translate(${r(x0)} ${r(y0)}) scale(${r(s)})">` +
    `<path d="${SEAL_STONE_VERT}" fill="${fill}"/>` +
    sealGlyphCell("XUAN", 30.0, 10.0, 40.0, 38.0, glyph, 3.2) +
    sealGlyphCell("SHU",  30.0, 52.0, 40.0, 38.0, glyph, 1.7) +
    `</g>`;
}

/** 硃砂落款印（古典四字藏書印）：說文小篆四字漢白文滿白印「玄樞之印」（右起直讀） */
function sealFour(cx, cy, size, c) {
  const fill = c.pivot === "#111111" || c.pivot === "#FFFFFF" ? c.pivot : "#B23A24";
  const glyph = fill === "#FFFFFF" ? "#111111" : "#F8F5EE";
  const s = size / 100;
  const x0 = cx - size / 2, y0 = cy - size / 2;
  return `<g transform="translate(${r(x0)} ${r(y0)}) scale(${r(s)})">` +
    `<path d="${SEAL_STONE_OUTER}" fill="${fill}"/>` +
    sealGlyphCell("ZHI",  11.0, 10.5, 35.5, 37.0, glyph, 3.6) +
    sealGlyphCell("XUAN", 53.5, 10.5, 35.5, 37.0, glyph, 3.6) +
    sealGlyphCell("YIN",  11.0, 52.5, 35.5, 37.0, glyph, 3.6) +
    sealGlyphCell("SHU",  53.5, 52.5, 35.5, 37.0, glyph, 1.8) +
    `</g>`;
}

/** 圓相印記（mark-seal）：石刻方章刀意輪廓 × 內框圓相太極（方圓相生印） */
function markSeal(cx, cy, size, c) {
  const isMono = c.pivot === "#111111" || c.pivot === "#FFFFFF";
  const fill = isMono ? c.pivot : "#B23A24";
  const ink = fill === "#FFFFFF" ? "#111111" : "#F8F5EE";
  const s = size / 100;
  const x0 = cx - size / 2, y0 = cy - size / 2;
  const sealC = { ...c, enso: ink, pivot: ink, cutout: fill };
  return `<g transform="translate(${r(x0)} ${r(y0)}) scale(${r(s)})">` +
    `<path d="${SEAL_STONE_OUTER}" fill="${fill}"/>` +
    `<rect x="8.8" y="8.8" width="82.4" height="82.4" rx="1.6" fill="none" stroke="${ink}" stroke-opacity="0.46" stroke-width="1.5"/>` +
    `<circle cx="50" cy="50" r="36.5" fill="none" stroke="${ink}" stroke-opacity="0.20" stroke-width="0.9"/>` +
    `</g>` +
    mark(cx, cy, size * 0.64, sealC);
}

/* ---------------- Logo forms ---------------- */
const FORMS = {
  "mark-standard": (c) => svg(240, 240, "GENSHU mark", tileMark(120, 120, 208, c), c.bg),
  "mark-small": (c) => svg(240, 240, "GENSHU mark (small size)", tileMark(120, 120, 216, c, { small: true }), c.bg),
  "mark-seal": (c) => svg(240, 240, "GENSHU seal", markSeal(120, 120, 208, c), c.bg),
  "mark-line": (c) => svg(240, 240, "GENSHU mark (line)", mark(120, 120, 150, c, { line: true }), c.bg),
  "wordmark-en-horizontal": (c) => svg(560, 160, "GENSHU wordmark", text("GENSHU", 280, 102, 0.062, c.fg, "center") + `<rect x="230" y="122" width="100" height="2" fill="${c.accent}"/>`, c.bg),
  "wordmark-en-stacked": (c) => svg(480, 260, "GENSHU wordmark (stacked)", text("GENSHU", 240, 108, 0.058, c.fg, "center") + `<rect x="190" y="132" width="100" height="2" fill="${c.accent}"/>` + text("GENSHU_APP", 240, 178, 0.02, c.sub, "center"), c.bg),
  "wordmark-zh-horizontal": (c) => svg(440, 200, "玄樞 wordmark", text("ZH", 220, 138, 0.105, c.fg, "center") + `<circle cx="220" cy="166" r="4" fill="${c.pivot}"/>`, c.bg),
  "wordmark-zh-vertical": (c) => svg(240, 460, "玄樞 wordmark (vertical)", text("XUAN", 120, 168, 0.115, c.fg, "center") + text("SHU", 120, 338, 0.115, c.fg, "center") + `<circle cx="120" cy="392" r="5" fill="${c.pivot}"/>`, c.bg),
  "lockup-horizontal": (c) => {
    const body = tileMark(104, 100, 144, c) +
      text("GENSHU", 208, 104, 0.052, c.fg) +
      `<rect x="${r(222 + textW("GENSHU", 0.052))}" y="52" width="2" height="72" fill="${c.accent}"/>` +
      text("ZH_TIGHT", 248 + textW("GENSHU", 0.052), 104, 0.062, c.fg) +
      text("GENSHU_APP", 210, 142, 0.016, c.sub);
    return svg(760, 200, "GENSHU · 玄樞 lockup", body, c.bg);
  },
  "lockup-stacked": (c) => svg(480, 580, "GENSHU · 玄樞 lockup (stacked)",
    tileMark(240, 128, 176, c) + text("GENSHU", 240, 330, 0.056, c.fg, "center") +
    `<rect x="190" y="356" width="100" height="2" fill="${c.accent}"/>` +
    text("ZH", 240, 448, 0.068, c.fg, "center") + text("GENSHU_APP", 240, 502, 0.018, c.sub, "center"), c.bg),
  "lockup-en-primary": (c) => {
    const body = tileMark(104, 110, 152, c) +
      text("GENSHU", 208, 112, 0.066, c.fg) +
      text("ZH_TIGHT", 212, 168, 0.04, c.sub) +
      `<rect x="${r(232 + textW("ZH_TIGHT", 0.04))}" y="150" width="64" height="2" fill="${c.accent}"/>`;
    return svg(720, 220, "GENSHU · 玄樞 lockup (English primary)", body, c.bg);
  },
};
const FORM_DIR = (f) => f.startsWith("mark-") ? "mark" : f.startsWith("wordmark-en") ? "wordmark-en" : f.startsWith("wordmark-zh") ? "wordmark-zh" : "lockup";

/* ---------------- Digital / social / print ---------------- */
function digitalAssets() {
  const cel = COLORWAYS.celadon, obs = COLORWAYS.obsidian, whi = COLORWAYS.white;
  const appIcon = (c, name) => svg(1024, 1024, name, mark(512, 512, 800, c), c.bg ?? "#3A6D66");
  return {
    "digital/app-icon-celadon.svg": appIcon(cel, "GENSHU app icon"),
    "digital/app-icon-white.svg": svg(1024, 1024, "GENSHU app icon (white)", tileMark(512, 512, 760, whi), "#FFFFFF"),
    "digital/app-icon-obsidian.svg": appIcon(obs, "GENSHU app icon (obsidian)"),
    "digital/android-adaptive-foreground.svg": svg(432, 432, "GENSHU adaptive foreground", mark(216, 216, 264, { ...cel, enso: "#F8F5EE", cutout: "#3A6D66" }), null),
    "digital/android-adaptive-background.svg": svg(432, 432, "GENSHU adaptive background", "", "#3A6D66"),
    "digital/android-adaptive-monochrome.svg": svg(432, 432, "GENSHU adaptive monochrome", mark(216, 216, 264, { ...COLORWAYS["mono-white"], pivot: "#FFFFFF", cutout: "#000000" }), null),
    "digital/favicon.svg": svg(64, 64, "GENSHU favicon", tileMark(32, 32, 60, cel, { small: true }), null),
    "digital/pwa-icon-maskable.svg": svg(512, 512, "GENSHU maskable icon", mark(256, 256, 330, cel), "#3A6D66"),
    "social/avatar-celadon.svg": svg(1080, 1080, "GENSHU avatar", tileMark(540, 440, 660, cel) + text("GENSHU", 540, 880, 0.07, cel.fg, "center"), cel.bg),
    "social/avatar-obsidian.svg": svg(1080, 1080, "GENSHU avatar (obsidian)", tileMark(540, 440, 660, obs) + text("GENSHU", 540, 880, 0.07, obs.fg, "center"), obs.bg),
    "social/cover-1500x500.svg": svg(1500, 500, "GENSHU cover", tileMark(250, 250, 300, cel) + text("GENSHU", 470, 248, 0.09, cel.fg) + text("ZH", 476, 348, 0.062, cel.sub) + `<rect x="470" y="382" width="180" height="3" fill="${cel.accent}"/>`, cel.bg),
    "social/og-1200x630.svg": svg(1200, 630, "GENSHU OG image", tileMark(600, 222, 340, cel) + text("GENSHU", 600, 470, 0.075, cel.fg, "center") + text("ZH_TIGHT", 600, 548, 0.045, cel.sub, "center"), cel.bg),
    "social/og-obsidian-1200x630.svg": svg(1200, 630, "GENSHU OG image (obsidian)", tileMark(600, 222, 340, obs) + text("GENSHU", 600, 470, 0.075, obs.fg, "center") + text("ZH_TIGHT", 600, 548, 0.045, obs.sub, "center"), obs.bg),
    "social/twitter-1600x900.svg": svg(1600, 900, "GENSHU social card", tileMark(800, 340, 380, cel) + text("GENSHU", 800, 660, 0.09, cel.fg, "center") + text("ZH_TIGHT", 800, 756, 0.052, cel.sub, "center"), cel.bg),
    "social/share-card-1080x1350.svg": svg(1080, 1350, "GENSHU share card", tileMark(540, 420, 420, cel) + text("GENSHU", 540, 830, 0.085, cel.fg, "center") + text("MOTTO_A", 540, 950, 0.042, cel.sub, "center") + text("MOTTO_B", 540, 1030, 0.042, cel.sub, "center") + text("GENSHU_APP", 540, 1180, 0.024, cel.accent, "center"), cel.bg),
  };
}
function printAssets() {
  const cel = COLORWAYS.celadon, obs = COLORWAYS.obsidian, whi = COLORWAYS.white;
  const sw = (x, hex, cmyk, name) => `<rect x="${x}" y="120" width="150" height="150" fill="${hex}"/><text x="${x}" y="306" font-family="sans-serif" font-size="19" fill="#211E1B">${name}</text><text x="${x}" y="334" font-family="monospace" font-size="16" fill="#595249">${hex}</text><text x="${x}" y="358" font-family="monospace" font-size="16" fill="#595249">CMYK ${cmyk}</text>`;
  return {
    "print/cmyk-color-spec.svg": svg(1123, 794, "GENSHU CMYK color spec",
      text("GENSHU", 64, 84, 0.04, "#211E1B") +
      sw(64, "#3A6D66", "76 30 50 18", "Celadon") + sw(254, "#F8F5EE", "2 3 7 0", "Ivory") +
      sw(444, "#141311", "60 55 55 88", "Obsidian") + sw(634, "#DFC79A", "11 18 42 2", "Champagne Gold") +
      sw(824, "#DC6046", "0 72 72 3", "Cinnabar") +
      `<text x="64" y="440" font-family="sans-serif" font-size="18" fill="#595249">Print: coated stock, Pantone 5473 C (celadon) / Black 6 C (obsidian). Foil: matte champagne gold on obsidian.</text>`, "#FFFFFF"),
    "print/foil-gold-lockup.svg": svg(760, 200, "GENSHU foil gold lockup",
      mark(104, 100, 132, { ...obs, enso: "#C9A227", pivot: "#C9A227", cutout: "#FFFFFF" }) +
      text("GENSHU", 208, 104, 0.052, "#C9A227") + text("ZH_TIGHT", 248 + textW("GENSHU", 0.052), 104, 0.062, "#C9A227"), null),
    "print/seal-cinnabar.svg": svg(480, 480, "GENSHU cinnabar seal (2A square baiwen)", seal(240, 240, 420, cel), null),
    "print/seal-cinnabar-zhuwen.svg": svg(480, 480, "GENSHU cinnabar seal (2B square zhuwen)", sealZhuwen(240, 240, 420, cel), null),
    "print/seal-cinnabar-vertical.svg": svg(320, 480, "GENSHU cinnabar seal (2C vertical baiwen)", sealVertical(160, 240, 420, cel), null),
    "print/seal-cinnabar-four.svg": svg(480, 480, "GENSHU cinnabar seal (4-char classic)", sealFour(240, 240, 420, cel), null),
    "print/letterhead-a4.svg": svg(794, 1123, "GENSHU letterhead A4",
      tileMark(84, 84, 88, whi) + text("GENSHU", 152, 92, 0.04, "#211E1B") + text("ZH_TIGHT", 158 + textW("GENSHU", 0.04), 92, 0.046, "#3C362F") +
      `<rect x="64" y="150" width="666" height="2" fill="#3C6E67"/><rect x="64" y="156" width="666" height="1" fill="#82602D"/>` +
      `<text x="64" y="1052" font-family="sans-serif" font-size="15" fill="#595249">genshu.app</text>` +
      `<rect x="64" y="1024" width="666" height="1" fill="#82602D"/>`, "#FFFFFF"),
    "print/business-card-front.svg": svg(1063, 638, "GENSHU business card front",
      tileMark(531, 252, 300, cel) + text("GENSHU", 531, 486, 0.06, cel.fg, "center") + text("ZH_TIGHT", 531, 552, 0.04, cel.sub, "center"), cel.bg),
    "print/business-card-back.svg": svg(1063, 638, "GENSHU business card back",
      text("NAME_PLACEHOLDER", 96, 220, 0.075, "#211E1B") + text("TITLE_PLACEHOLDER", 98, 292, 0.038, "#595249") +
      `<rect x="96" y="330" width="120" height="3" fill="#3C6E67"/>` +
      text("CONTACT_PLACEHOLDER", 96, 420, 0.032, "#3C362F") + text("WEB", 96, 486, 0.032, "#3C6E67") +
      seal(900, 470, 180, whi), "#F7F2E8"),
    "print/report-cover-a4.svg": svg(794, 1123, "GENSHU report cover A4",
      `<rect x="40" y="40" width="714" height="1043" fill="none" stroke="${obs.accent}" stroke-opacity="0.55" stroke-width="2"/><rect x="52" y="52" width="690" height="1019" fill="none" stroke="${obs.accent}" stroke-opacity="0.3"/>` +
      tileMark(397, 330, 300, obs) + text("GENSHU", 397, 590, 0.07, obs.fg, "center") +
      text("REPORT_TITLE", 397, 730, 0.085, obs.fg, "center") + text("REPORT_SUB", 397, 806, 0.036, obs.sub, "center") +
      text("GENSHU_APP", 397, 1000, 0.022, obs.accent, "center"), obs.bg),
    "print/sticker-round-60mm.svg": svg(708, 708, "GENSHU round sticker 60mm",
      `<circle cx="354" cy="354" r="350" fill="#3A6D66"/><circle cx="354" cy="354" r="322" fill="none" stroke="#DFC79A" stroke-opacity="0.6" stroke-width="2"/>` +
      mark(354, 300, 330, cel) + text("GENSHU", 354, 560, 0.055, cel.fg, "center") + text("ZH_TIGHT", 354, 624, 0.04, cel.sub, "center"), null),
  };
}

/* ---------------- VI extension: pattern / sub-brand / social / application ----------------
 * Added v12.278. Flat CIS grounds only for logos/templates; subtle tonal
 * gradients are confined to texture backgrounds (never on the mark itself).
 * Zero drop shadows throughout. TAROT stays latin-only per CIS iron rule. */
const GROUNDS = {
  celadon:  { bg: "#3A6D66", ink: "#F8F5EE", sub: "#D8E7E3", accent: "#DFC79A", pivot: "#DC6046", cw: "celadon" },
  white:    { bg: "#F8F5EE", ink: "#211E1B", sub: "#595249", accent: "#3C6E67", pivot: "#DC6046", cw: "white" },
  obsidian: { bg: "#141311", ink: "#DFC79A", sub: "#ABA397", accent: "#DFC79A", pivot: "#DC6046", cw: "obsidian" },
};
const star4 = (cx, cy, rad, fill, op = 1) =>
  `<path d="M${r(cx)} ${r(cy - rad)} Q${r(cx + rad * 0.16)} ${r(cy - rad * 0.16)} ${r(cx + rad)} ${r(cy)} Q${r(cx + rad * 0.16)} ${r(cy + rad * 0.16)} ${r(cx)} ${r(cy + rad)} Q${r(cx - rad * 0.16)} ${r(cy + rad * 0.16)} ${r(cx - rad)} ${r(cy)} Q${r(cx - rad * 0.16)} ${r(cy - rad * 0.16)} ${r(cx)} ${r(cy - rad)} Z" fill="${fill}" fill-opacity="${op}"/>`;
const ring = (cx, cy, rad, stroke, op, wdt = 1.5, dash = "") =>
  `<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(rad)}" fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="${wdt}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
function songCorners(x, y, w, h, len, stroke, op = 0.85, wdt = 2) {
  const c = (cx, cy, dx, dy) =>
    `<path d="M${r(cx + dx * len)} ${r(cy)} L${r(cx)} ${r(cy)} L${r(cx)} ${r(cy + dy * len)}" fill="none" stroke="${stroke}" stroke-opacity="${op}" stroke-width="${wdt}"/>` +
    `<path d="M${r(cx + dx * len * 0.72)} ${r(cy + dy * 9)} L${r(cx + dx * 9)} ${r(cy + dy * 9)} L${r(cx + dx * 9)} ${r(cy + dy * len * 0.72)}" fill="none" stroke="${stroke}" stroke-opacity="${op * 0.55}" stroke-width="${wdt * 0.6}"/>`;
  return c(x, y, 1, 1) + c(x + w, y, -1, 1) + c(x, y + h, 1, -1) + c(x + w, y + h, -1, -1);
}
function divider(cx, cy, w, g) {
  return `<rect x="${r(cx - w / 2)}" y="${r(cy - 1)}" width="${r(w / 2 - 34)}" height="2" fill="${g.accent}" fill-opacity="0.8"/>` +
    `<rect x="${r(cx + 34)}" y="${r(cy - 1)}" width="${r(w / 2 - 34)}" height="2" fill="${g.accent}" fill-opacity="0.8"/>` +
    ring(cx, cy, 17, g.accent, 0.9, 1.6) + `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${g.pivot}"/>` +
    star4(cx - w / 2 - 2, cy, 7, g.accent, 0.9) + star4(cx + w / 2 + 2, cy, 7, g.accent, 0.9);
}
/** Seamless 240-unit pattern tile body (motif wraps at every edge). */
function patternBody(motif, g) {
  const T = 240; let out = "";
  const wrap = (fn) => { for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) out += fn(dx, dy); };
  if (motif === "enso-orbit") {
    wrap((dx, dy) => ring(120 + dx, 120 + dy, 56, g.ink, 0.34, 2) + ring(120 + dx, 120 + dy, 42, g.accent, 0.5, 1.4, "2 7") +
      `<circle cx="${120 + dx}" cy="${64 + dy}" r="4" fill="${g.pivot}"/>` + star4(176 + dx, 120 + dy, 8, g.accent, 0.75));
    wrap((dx, dy) => ring(dx, dy, 26, g.ink, 0.22, 1.6) + `<circle cx="${dx}" cy="${dy}" r="3" fill="${g.accent}" fill-opacity="0.8"/>`);
  } else if (motif === "taiji-grid") {
    const taiji = (cx, cy, rad) => ring(cx, cy, rad, g.ink, 0.4, 2) +
      `<path d="M${r(cx)} ${r(cy - rad)} A${rad} ${rad} 0 0 1 ${r(cx)} ${r(cy + rad)} A${rad / 2} ${rad / 2} 0 0 1 ${r(cx)} ${r(cy)} A${rad / 2} ${rad / 2} 0 0 0 ${r(cx)} ${r(cy - rad)} Z" fill="${g.ink}" fill-opacity="0.2"/>` +
      `<circle cx="${r(cx)}" cy="${r(cy - rad / 2)}" r="${r(rad * 0.13)}" fill="${g.pivot}"/>` +
      `<circle cx="${r(cx)}" cy="${r(cy + rad / 2)}" r="${r(rad * 0.13)}" fill="${g.bg}"/>`;
    wrap((dx, dy) => taiji(60 + dx, 60 + dy, 34) + taiji(180 + dx, 180 + dy, 34));
    wrap((dx, dy) => star4(180 + dx, 60 + dy, 7, g.accent, 0.65) + star4(60 + dx, 180 + dy, 7, g.accent, 0.65));
  } else if (motif === "star-track") {
    wrap((dx, dy) => [52, 92, 132].map((rad, i) => ring(dx, dy, rad, g.accent, 0.42 - i * 0.1, 1.4, i === 1 ? "2 8" : "")).join("") +
      [52, 92, 132].map((rad, i) => `<circle cx="${r(dx + rad * Math.cos(0.7 + i))}" cy="${r(dy + rad * Math.sin(0.7 + i))}" r="${4 - i * 0.7}" fill="${i === 0 ? g.pivot : g.ink}" fill-opacity="0.9"/>`).join(""));
    wrap((dx, dy) => star4(150 + dx, 70 + dy, 10, g.ink, 0.8) + star4(70 + dx, 170 + dy, 7, g.accent, 0.8) + star4(200 + dx, 200 + dy, 6, g.ink, 0.6));
  } else if (motif === "song-lattice") {
    /* Song Dynasty Bubu-Jin (步步錦) architectural timber window lattice — seamless 240x240 */
    const H = 120;
    const bay = (bx, by, horiz) => {
      const ox = horiz ? 16 : 26, oy = horiz ? 26 : 16;
      const iw = H - ox * 2, ih = H - oy * 2;
      const in2 = 10;
      const struts =
        `<line x1="${r(bx + H / 2)}" y1="${r(by)}" x2="${r(bx + H / 2)}" y2="${r(by + oy)}" stroke="${g.ink}" stroke-opacity="0.34" stroke-width="1.5"/>` +
        `<line x1="${r(bx + H / 2)}" y1="${r(by + H - oy)}" x2="${r(bx + H / 2)}" y2="${r(by + H)}" stroke="${g.ink}" stroke-opacity="0.34" stroke-width="1.5"/>` +
        `<line x1="${r(bx)}" y1="${r(by + H / 2)}" x2="${r(bx + ox)}" y2="${r(by + H / 2)}" stroke="${g.ink}" stroke-opacity="0.34" stroke-width="1.5"/>` +
        `<line x1="${r(bx + H - ox)}" y1="${r(by + H / 2)}" x2="${r(bx + H)}" y2="${r(by + H / 2)}" stroke="${g.ink}" stroke-opacity="0.34" stroke-width="1.5"/>`;
      const outer = `<rect x="${r(bx + ox)}" y="${r(by + oy)}" width="${r(iw)}" height="${r(ih)}" fill="none" stroke="${g.ink}" stroke-opacity="0.40" stroke-width="1.6"/>`;
      const inner = `<rect x="${r(bx + ox + in2)}" y="${r(by + oy + in2)}" width="${r(iw - in2 * 2)}" height="${r(ih - in2 * 2)}" fill="none" stroke="${g.accent}" stroke-opacity="0.50" stroke-width="0.95"/>`;
      const midBar = horiz
        ? `<line x1="${r(bx + ox + in2 + 10)}" y1="${r(by + H / 2)}" x2="${r(bx + H - ox - in2 - 10)}" y2="${r(by + H / 2)}" stroke="${g.accent}" stroke-opacity="0.38" stroke-width="0.9"/>`
        : `<line x1="${r(bx + H / 2)}" y1="${r(by + oy + in2 + 10)}" x2="${r(bx + H / 2)}" y2="${r(by + H - oy - in2 - 10)}" stroke="${g.accent}" stroke-opacity="0.38" stroke-width="0.9"/>`;
      return struts + outer + inner + midBar;
    };
    const pin = (px, py, accentDot) =>
      `<path d="M${r(px)} ${r(py - 4.5)} L${r(px + 4.5)} ${r(py)} L${r(px)} ${r(py + 4.5)} L${r(px - 4.5)} ${r(py)} Z" fill="${g.bg}" stroke="${g.accent}" stroke-opacity="0.72" stroke-width="1.1"/>` +
      (accentDot ? `<circle cx="${r(px)}" cy="${r(py)}" r="1.7" fill="${g.pivot}" fill-opacity="0.82"/>` : "");
    /* Primary mullions on 0 / 120 / 240 */
    out += `<path d="M0 0 H240 M0 120 H240 M0 240 H240 M0 0 V240 M120 0 V240 M240 0 V240" fill="none" stroke="${g.ink}" stroke-opacity="0.28" stroke-width="1.5"/>`;
    out += bay(0, 0, true) + bay(120, 0, false) + bay(0, 120, false) + bay(120, 120, true);
    wrap((dx, dy) => pin(dx, dy, true) + pin(120 + dx, 120 + dy, true) + pin(120 + dx, dy, false) + pin(dx, 120 + dy, false));
  } else { /* celadon-crackle: periodic Voronoi organic glaze crackle (哥窯金絲鐵線), seamless 240x240 */
    let seed = 20261224;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    const N = 4, cell = T / N, pts = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      pts.push([
        j * cell + cell * (0.14 + rnd() * 0.72),
        i * cell + cell * (0.14 + rnd() * 0.72),
      ]);
    }
    const clipPoly = (poly, ax, ay, nx, ny) => {
      const res = [];
      for (let i = 0; i < poly.length; i++) {
        const p1 = poly[i], p2 = poly[(i + 1) % poly.length];
        const d1 = (p1[0] - ax) * nx + (p1[1] - ay) * ny;
        const d2 = (p2[0] - ax) * nx + (p2[1] - ay) * ny;
        if (d1 >= -1e-6) res.push(p1);
        if ((d1 >= 0 && d2 < 0) || (d1 < 0 && d2 >= 0)) {
          const t = d1 / (d1 - d2);
          res.push([p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]);
        }
      }
      return res;
    };
    const cells = pts.map(([sx, sy], idx) => {
      let poly = [[sx - T, sy - T], [sx + T, sy - T], [sx + T, sy + T], [sx - T, sy + T]];
      for (let j = 0; j < pts.length; j++) {
        for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) {
          if (j === idx && dx === 0 && dy === 0) continue;
          const ox = pts[j][0] + dx, oy = pts[j][1] + dy;
          const vx = sx - ox, vy = sy - oy;
          if (vx * vx + vy * vy > T * T * 1.4) continue;
          poly = clipPoly(poly, (sx + ox) / 2, (sy + oy) / 2, vx, vy);
          if (!poly.length) return [];
        }
      }
      return poly;
    });
    const seen = new Set();
    const primaryEdges = [];
    const goldThreads = [];
    const edgeKey = (a, b) => {
      const k1 = `${Math.round(a[0] * 10)},${Math.round(a[1] * 10)}`;
      const k2 = `${Math.round(b[0] * 10)},${Math.round(b[1] * 10)}`;
      return k1 < k2 ? `${k1}|${k2}` : `${k2}|${k1}`;
    };
    for (let ci = 0; ci < cells.length; ci++) {
      const basePoly = cells[ci];
      if (basePoly.length < 3) continue;
      for (const dx of [-T, 0, T]) for (const dy of [-T, 0, T]) {
        const poly = basePoly.map(([x, y]) => [x + dx, y + dy]);
        let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
        for (const [x, y] of poly) {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
        if (maxX < -6 || minX > T + 6 || maxY < -6 || minY > T + 6) continue;
        for (let i = 0; i < poly.length; i++) {
          const a = poly[i], b = poly[(i + 1) % poly.length];
          if ((a[0] < -6 && b[0] < -6) || (a[0] > T + 6 && b[0] > T + 6) ||
              (a[1] < -6 && b[1] < -6) || (a[1] > T + 6 && b[1] > T + 6)) continue;
          const key = edgeKey(a, b);
          if (seen.has(key)) continue;
          seen.add(key);
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (len < 1.5) continue;
          /* Deterministic micro-deflection along perpendicular for ceramic fracture feel */
          let h = 0;
          for (let k = 0; k < key.length; k++) h = (h * 31 + key.charCodeAt(k)) % 997;
          const jitter = ((h / 997) - 0.5) * Math.min(2.6, len * 0.08);
          const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
          const mx = (a[0] + b[0]) / 2 + nx * jitter, my = (a[1] + b[1]) / 2 + ny * jitter;
          primaryEdges.push(`<path d="M${r(a[0])} ${r(a[1])} Q${r(mx)} ${r(my)} ${r(b[0])} ${r(b[1])}" fill="none" stroke="${g.ink}" stroke-opacity="0.34" stroke-width="1.35" stroke-linecap="round"/>`);
        }
        /* Secondary Ge-ware gold-thread craze (金絲次開片) inside larger polygons */
        if (poly.length >= 5) {
          const i1 = ci % poly.length;
          const i2 = (i1 + Math.floor(poly.length / 2)) % poly.length;
          const a1 = poly[i1], a2 = poly[(i1 + 1) % poly.length];
          const b1 = poly[i2], b2 = poly[(i2 + 1) % poly.length];
          const m1 = [(a1[0] + a2[0]) / 2, (a1[1] + a2[1]) / 2];
          const m2 = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
          const cx = (m1[0] + m2[0]) / 2 + ((ci % 2 ? 1 : -1) * 2.2);
          const cy = (m1[1] + m2[1]) / 2 + ((ci % 3 ? -1.8 : 1.8));
          goldThreads.push(`<path d="M${r(m1[0])} ${r(m1[1])} Q${r(cx)} ${r(cy)} ${r(m2[0])} ${r(m2[1])}" fill="none" stroke="${g.accent}" stroke-opacity="0.32" stroke-width="0.85" stroke-linecap="round"/>`);
        }
      }
    }
    out += goldThreads.join("") + primaryEdges.join("");
  }
  return out;
}
const PATTERN_MOTIFS = ["enso-orbit", "taiji-grid", "star-track", "song-lattice", "celadon-crackle"];
function patternAssets() {
  const out = {};
  for (const motif of PATTERN_MOTIFS) for (const [gName, g] of Object.entries(GROUNDS)) {
    out[`pattern/pattern-${motif}-${gName}.svg`] =
      svg(240, 240, `GENSHU pattern ${motif} (${gName}, seamless tile)`, patternBody(motif, g), g.bg);
  }
  for (const motif of PATTERN_MOTIFS) { /* 4x4 repeat sheet, celadon flagship */
    const g = GROUNDS.celadon;
    out[`pattern/pattern-${motif}-sheet-celadon.svg`] = svg(960, 960, `GENSHU pattern ${motif} repeat sheet`,
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse"><rect width="240" height="240" fill="${g.bg}"/>${patternBody(motif, g)}</pattern></defs><rect width="960" height="960" fill="url(#p)"/>`, null);
  }
  /* Texture backgrounds 1920x1080 — tonal glaze/foil/paper, pattern at low opacity */
  const tex = (name, title, defs, base, motif, g, op) => {
    out[`pattern/texture-${name}-1920x1080.svg`] = svg(1920, 1080, title,
      `<defs>${defs}<pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody(motif, g)}</pattern></defs>` +
      `<rect width="1920" height="1080" fill="${base}"/><rect width="1920" height="1080" fill="url(#p)" opacity="${op}"/>`, null);
  };
  tex("celadon-glaze", "GENSHU celadon glaze texture",
    `<radialGradient id="g" cx="38%" cy="30%" r="95%"><stop offset="0%" stop-color="#477E74"/><stop offset="55%" stop-color="#3A6D66"/><stop offset="100%" stop-color="#2F5A53"/></radialGradient>`,
    "url(#g)", "celadon-crackle", GROUNDS.celadon, 0.5);
  tex("obsidian-foil", "GENSHU obsidian gold-foil texture",
    `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1D1B18"/><stop offset="52%" stop-color="#141311"/><stop offset="100%" stop-color="#0F0E0D"/></linearGradient><linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0%" stop-color="#DFC79A" stop-opacity="0"/><stop offset="48%" stop-color="#DFC79A" stop-opacity="0.10"/><stop offset="62%" stop-color="#DFC79A" stop-opacity="0"/></linearGradient>`,
    "url(#g)", "star-track", GROUNDS.obsidian, 0.55);
  out["pattern/texture-obsidian-foil-1920x1080.svg"] =
    out["pattern/texture-obsidian-foil-1920x1080.svg"].replace("</svg>", `<rect width="1920" height="1080" fill="url(#sheen)"/></svg>`);
  tex("ivory-paper", "GENSHU ivory paper texture",
    `<radialGradient id="g" cx="50%" cy="42%" r="90%"><stop offset="0%" stop-color="#FBF8F1"/><stop offset="100%" stop-color="#F1EBDD"/></radialGradient>`,
    "url(#g)", "song-lattice", GROUNDS.white, 0.4);
  /* Ornaments (transparent) */
  for (const [tone, g] of [["ink", { ...GROUNDS.white, bg: "#FFFFFF" }], ["light", GROUNDS.celadon]]) {
    out[`pattern/ornament-divider-enso-${tone}.svg`] = svg(800, 120, "GENSHU divider (enso)", divider(400, 60, 620, g), null);
    out[`pattern/ornament-divider-star-${tone}.svg`] = svg(800, 120, "GENSHU divider (star track)",
      `<rect x="70" y="59" width="250" height="2" fill="${g.accent}" fill-opacity="0.8"/><rect x="480" y="59" width="250" height="2" fill="${g.accent}" fill-opacity="0.8"/>` +
      ring(400, 60, 34, g.accent, 0.85, 1.5, "2 6") + ring(400, 60, 22, g.accent, 0.6, 1.2) + star4(400, 60, 13, g.ink === "#211E1B" ? g.accent : g.ink, 0.95) +
      `<circle cx="434" cy="60" r="4" fill="${g.pivot}"/>`, null);
    out[`pattern/ornament-chapter-${tone}.svg`] = svg(800, 240, "GENSHU chapter ornament",
      songCorners(150, 30, 500, 180, 54, g.accent, 0.9) + text("CHAPTER", 400, 138, 0.052, g.ink, "center") + divider(400, 182, 300, g), null);
    out[`pattern/ornament-corner-frame-${tone}.svg`] = svg(800, 800, "GENSHU Song-edition corner frame",
      songCorners(36, 36, 728, 728, 110, g.accent, 0.95, 3), null);
  }
  return out;
}

/* ---------------- Sub-brands: TAROT / BAZI / ZIWEI ---------------- */
const SUBS = {
  tarot: { en: "TAROT", zh: null, ground: "#284664", accent: "#DFC79A", label: "GENSHU · TAROT" },
  bazi:  { en: "BAZI", zh: "ZH_BAZI", ground: "#8F3B35", accent: "#DFC79A", label: "GENSHU · BAZI" },
  ziwei: { en: "ZIWEI", zh: "ZH_ZIWEI", ground: "#463B57", accent: "#D2D7E0", label: "GENSHU · ZIWEI" },
};
function subCW(sub, kind) {
  const base = { pivot: "#DC6046" };
  if (kind === "ground") return { ...base, bg: sub.ground, fg: "#F8F5EE", sub: "#E4DDD2", accent: sub.accent, tile: sub.ground, enso: "#F8F5EE", cutout: sub.ground };
  if (kind === "white") return { ...base, bg: "#FFFFFF", fg: "#211E1B", sub: "#595249", accent: sub.ground, tile: sub.ground, enso: "#F8F5EE", cutout: sub.ground };
  if (kind === "obsidian") return { ...base, bg: "#141311", fg: "#DFC79A", sub: "#ABA397", accent: sub.accent, tile: "#141311", enso: "#DFC79A", cutout: "#141311" };
  if (kind === "mono-black") return { ...base, pivot: "#111111", bg: null, fg: "#111111", sub: "#111111", accent: "#111111", tile: "#111111", enso: "#FFFFFF", cutout: "#111111" };
  return { ...base, pivot: "#FFFFFF", bg: null, fg: "#FFFFFF", sub: "#FFFFFF", accent: "#FFFFFF", tile: "#FFFFFF", enso: "#111111", cutout: "#FFFFFF" };
}
function subMark(cx, cy, size, id, c) {
  const rad = size * 0.22;
  const tileFrame =
    `<rect x="${r(cx - size / 2)}" y="${r(cy - size / 2)}" width="${r(size)}" height="${r(size)}" rx="${r(rad)}" fill="${c.tile}"/>` +
    `<rect x="${r(cx - size * 0.47)}" y="${r(cy - size * 0.47)}" width="${r(size * 0.94)}" height="${r(size * 0.94)}" rx="${r(rad * 0.88)}" fill="none" stroke="${c.enso}" stroke-opacity="0.18" stroke-width="${r(size * 0.008)}"/>`;

  if (id === "tarot") {
    /* Authentic 100:171 Tarot archival double-ruled card silhouette + North Star + centered F6 Enso */
    const ch = size * 0.82, cw = ch * (100 / 171);
    const ins = size * 0.034;
    const x0 = cx - cw / 2, y0 = cy - ch / 2;
    const ix = x0 + ins, iy = y0 + ins, iw = cw - ins * 2, ih = ch - ins * 2;
    const pr = size * 0.011;
    const pips = [[ix, iy], [ix + iw, iy], [ix, iy + ih], [ix + iw, iy + ih]]
      .map(([px, py]) => `<circle cx="${r(px)}" cy="${r(py)}" r="${r(pr)}" fill="${c.accent}" fill-opacity="0.82"/>`).join("");
    return tileFrame +
      `<rect x="${r(x0)}" y="${r(y0)}" width="${r(cw)}" height="${r(ch)}" rx="${r(size * 0.032)}" fill="none" stroke="${c.accent}" stroke-opacity="0.88" stroke-width="${r(size * 0.014)}"/>` +
      `<rect x="${r(ix)}" y="${r(iy)}" width="${r(iw)}" height="${r(ih)}" rx="${r(size * 0.014)}" fill="none" stroke="${c.accent}" stroke-opacity="0.42" stroke-width="${r(size * 0.007)}"/>` +
      pips +
      star4(cx, cy - ch * 0.34, size * 0.044, c.accent, 0.96) +
      star4(cx, cy + ch * 0.34, size * 0.026, c.accent, 0.72) +
      mark(cx, cy, size * 0.39, c);
  }

  if (id === "bazi") {
    /* Song Four-Pillar Seal Grid (宋版四柱天干地支印格) + central medallion framing F6 Enso */
    const fw = size * 0.74, fh = size * 0.74;
    const fx = cx - fw / 2, fy = cy - fh / 2;
    const medR = size * 0.255;
    const cols = [-0.22, -0.075, 0.075, 0.22];
    const pillars = cols.map((dx) => {
      const px = cx + dx * size;
      const capW = size * 0.032;
      return `<line x1="${r(px)}" y1="${r(fy)}" x2="${r(px)}" y2="${r(fy + fh)}" stroke="${c.accent}" stroke-opacity="0.48" stroke-width="${r(size * 0.011)}"/>` +
        `<line x1="${r(px - capW / 2)}" y1="${r(fy + size * 0.045)}" x2="${r(px + capW / 2)}" y2="${r(fy + size * 0.045)}" stroke="${c.accent}" stroke-opacity="0.82" stroke-width="${r(size * 0.011)}"/>` +
        `<line x1="${r(px - capW / 2)}" y1="${r(fy + fh - size * 0.045)}" x2="${r(px + capW / 2)}" y2="${r(fy + fh - size * 0.045)}" stroke="${c.accent}" stroke-opacity="0.82" stroke-width="${r(size * 0.011)}"/>`;
    }).join("");
    const cardinals = [[0, -medR], [medR, 0], [0, medR], [-medR, 0]]
      .map(([dx, dy]) => `<circle cx="${r(cx + dx)}" cy="${r(cy + dy)}" r="${r(size * 0.015)}" fill="${c.accent}" fill-opacity="0.92"/>`).join("");
    return tileFrame +
      `<rect x="${r(fx)}" y="${r(fy)}" width="${r(fw)}" height="${r(fh)}" rx="${r(size * 0.055)}" fill="none" stroke="${c.accent}" stroke-opacity="0.78" stroke-width="${r(size * 0.014)}"/>` +
      pillars +
      `<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(medR)}" fill="${c.tile}" stroke="${c.accent}" stroke-opacity="0.86" stroke-width="${r(size * 0.013)}"/>` +
      cardinals +
      mark(cx, cy, size * 0.42, c);
  }

  /* ziwei: Ziwei Twelve-Palace Celestial Armillary Ring (紫微垣十二宮星環 + 紫微帝星) */
  const outerR = size * 0.375, innerR = size * 0.305, tickIn = size * 0.336;
  let ticks = "";
  for (let i = 1; i < 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    const isCard = i % 3 === 0;
    const tIn = isCard ? size * 0.324 : tickIn;
    ticks += `<line x1="${r(cx + tIn * Math.cos(a))}" y1="${r(cy + tIn * Math.sin(a))}" x2="${r(cx + outerR * Math.cos(a))}" y2="${r(cy + outerR * Math.sin(a))}" stroke="${c.accent}" stroke-opacity="${isCard ? 0.88 : 0.48}" stroke-width="${r(size * (isCard ? 0.013 : 0.009))}"/>`;
  }
  const companions = [-30, 30].map((deg) => {
    const a = (deg - 90) * Math.PI / 180;
    return `<circle cx="${r(cx + outerR * Math.cos(a))}" cy="${r(cy + outerR * Math.sin(a))}" r="${r(size * 0.015)}" fill="${c.accent}" fill-opacity="0.88"/>`;
  }).join("");
  return tileFrame +
    ring(cx, cy, outerR, c.accent, 0.72, size * 0.012) +
    ring(cx, cy, innerR, c.accent, 0.36, size * 0.008, `${r(size * 0.012)} ${r(size * 0.022)}`) +
    ticks +
    companions +
    star4(cx, cy - outerR, size * 0.056, c.accent, 0.98) +
    mark(cx, cy, size * 0.44, c);
}
function subBrandAssets() {
  const out = {};
  for (const [id, sub] of Object.entries(SUBS)) {
    for (const kind of ["ground", "white", "obsidian", "mono-black", "mono-white"]) {
      const c = subCW(sub, kind);
      out[`subbrand/${id}/genshu-${id}-mark-${kind}.svg`] =
        svg(240, 240, `${sub.label} mark (${kind})`, subMark(120, 120, 208, id, c), c.bg);
      const zhLine = sub.zh
        ? text(sub.zh, 212, 172, 0.04, c.sub) + `<rect x="${r(232 + textW(sub.zh, 0.04))}" y="154" width="64" height="2" fill="${c.accent}"/>`
        : `<rect x="212" y="152" width="64" height="2" fill="${c.accent}"/>` + text("GENSHU_APP", 292, 162, 0.018, c.sub);
      out[`subbrand/${id}/genshu-${id}-lockup-horizontal-${kind}.svg`] = svg(920, 220, `${sub.label} lockup (${kind})`,
        subMark(104, 110, 152, id, c) + text("GENSHU", 208, 108, 0.06, c.fg) +
        `<circle cx="${r(224 + textW("GENSHU", 0.06))}" cy="88" r="5" fill="${c.pivot}"/>` +
        text(sub.en, 248 + textW("GENSHU", 0.06), 108, 0.06, c.accent) + zhLine, c.bg);
    }
    for (const kind of ["ground", "white", "obsidian"]) {
      const c = subCW(sub, kind);
      out[`subbrand/${id}/genshu-${id}-lockup-stacked-${kind}.svg`] = svg(640, 640, `${sub.label} lockup stacked (${kind})`,
        subMark(320, 150, 190, id, c) + text("GENSHU", 320, 392, 0.054, c.fg, "center") +
        text(sub.en, 320, 472, 0.054, c.accent, "center") +
        (sub.zh ? text(sub.zh, 320, 548, 0.042, c.sub, "center") : divider(320, 522, 240, { accent: c.accent, pivot: c.pivot })), c.bg);
    }
    const c = subCW(sub, "ground");
    out[`subbrand/${id}/genshu-${id}-app-icon.svg`] =
      svg(1024, 1024, `${sub.label} app icon`, subMark(512, 512, 1024, id, { ...c, tile: sub.ground }), sub.ground);
  }
  return out;
}

/* ---------------- Social extension ---------------- */
function socialExtAssets() {
  const cel = GROUNDS.celadon, whi = GROUNDS.white, obs = GROUNDS.obsidian;
  const postFrame = (g) => songCorners(56, 56, 968, 1238, 84, g.accent, 0.9, 2.5);
  const out = {
    "social/ig-post-celadon-quote-1080x1350.svg": svg(1080, 1350, "GENSHU IG post — quote (celadon)",
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("enso-orbit", cel)}</pattern></defs><rect width="1080" height="420" fill="url(#p)" opacity="0.55"/>` +
      tileMark(540, 330, 250, COLORWAYS.celadon) +
      text("QUOTE_ZH", 540, 700, 0.085, cel.ink, "center") + divider(540, 790, 420, cel) +
      text("MOTTO_A", 540, 890, 0.04, cel.sub, "center") + text("MOTTO_B", 540, 962, 0.04, cel.sub, "center") +
      text("GENSHU", 540, 1160, 0.045, cel.ink, "center") + text("GENSHU_APP", 540, 1224, 0.02, cel.accent, "center"), cel.bg),
    "social/ig-post-white-editorial-1080x1350.svg": svg(1080, 1350, "GENSHU IG post — editorial (white)",
      tileMark(150, 170, 120, COLORWAYS.white) + text("GENSHU", 238, 192, 0.042, whi.ink) +
      `<rect x="110" y="300" width="860" height="2" fill="${whi.accent}"/>` +
      text("HEADLINE", 110, 520, 0.11, whi.ink) + text("BODY_LINE", 112, 640, 0.045, whi.sub) + text("BODY_LINE", 112, 716, 0.045, whi.sub) +
      divider(540, 860, 420, whi) + ring(540, 1030, 86, whi.accent, 0.4, 1.6, "2 7") + star4(540, 1030, 16, whi.accent, 0.8) + text("CAPTION", 110, 1210, 0.04, whi.sub) + seal(930, 1160, 130, COLORWAYS.white), "#FFFFFF"),
    "social/ig-post-obsidian-gold-1080x1350.svg": svg(1080, 1350, "GENSHU IG post — obsidian gold",
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("star-track", obs)}</pattern></defs><rect width="1080" height="1350" fill="url(#p)" opacity="0.5"/>` +
      tileMark(540, 400, 320, COLORWAYS.obsidian) +
      text("GENSHU", 540, 790, 0.075, obs.ink, "center") + text("ZH_TIGHT", 540, 884, 0.05, obs.sub, "center") +
      divider(540, 980, 420, obs) + text("MOTTO_A", 540, 1080, 0.038, obs.sub, "center") + text("GENSHU_APP", 540, 1200, 0.02, obs.accent, "center"), obs.bg),
    "social/ig-post-daily-1080x1350.svg": svg(1080, 1350, "GENSHU IG post — daily practice",
      text("DAILY_ZH", 540, 300, 0.13, cel.ink, "center") + divider(540, 410, 420, cel) +
      ring(540, 720, 210, cel.accent, 0.8, 2) + ring(540, 720, 178, cel.ink, 0.35, 1.5, "2 8") +
      tileMark(540, 720, 280, COLORWAYS.celadon) +
      text("HEADLINE", 540, 1080, 0.06, cel.ink, "center") + text("GENSHU_APP", 540, 1200, 0.02, cel.accent, "center"), cel.bg),
  };
  const story = (g, cw, name, title) => svg(1080, 1920, title,
    `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("enso-orbit", g)}</pattern></defs>` +
    `<rect y="1440" width="1080" height="480" fill="url(#p)" opacity="0.45"/>` +
    songCorners(56, 300, 968, 1320, 84, g.accent, 0.9, 2.5) +
    tileMark(540, 640, 330, cw) + text("GENSHU", 540, 990, 0.07, g.ink, "center") +
    text("ZH_TIGHT", 540, 1082, 0.048, g.sub, "center") + divider(540, 1180, 420, g) +
    text("MOTTO_A", 540, 1290, 0.04, g.sub, "center") + text("MOTTO_B", 540, 1364, 0.04, g.sub, "center") +
    text("GENSHU_APP", 540, 1540, 0.022, g.accent, "center"), g.bg);
  out["social/ig-story-celadon-1080x1920.svg"] = story(cel, COLORWAYS.celadon, "celadon", "GENSHU IG story (celadon)");
  out["social/ig-story-obsidian-1080x1920.svg"] = story(obs, COLORWAYS.obsidian, "obsidian", "GENSHU IG story (obsidian)");
  out["social/ig-story-white-1080x1920.svg"] = story(whi, COLORWAYS.white, "white", "GENSHU IG story (white)");
  const frame = (ringColor, accent, title) => svg(1080, 1080, title,
    ring(540, 540, 500, ringColor, 1, 26) + ring(540, 540, 462, accent, 0.85, 3, "2 10") +
    star4(540, 40, 26, accent, 1) + `<circle cx="540" cy="1040" r="14" fill="#DC6046"/>`, null);
  out["social/avatar-frame-celadon.svg"] = frame("#3A6D66", "#DFC79A", "GENSHU avatar frame (celadon)");
  out["social/avatar-frame-gold.svg"] = frame("#141311", "#DFC79A", "GENSHU avatar frame (obsidian gold)");
  out["social/youtube-banner-2560x1440.svg"] = svg(2560, 1440, "GENSHU YouTube banner",
    `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("enso-orbit", cel)}</pattern></defs><rect width="2560" height="1440" fill="url(#p)" opacity="0.4"/>` +
    tileMark(880, 720, 380, COLORWAYS.celadon) + text("GENSHU", 1160, 700, 0.11, cel.ink) +
    text("ZH_TIGHT", 1168, 820, 0.06, cel.sub) + `<rect x="1168" y="862" width="220" height="4" fill="${cel.accent}"/>` +
    text("TAGLINE_ZH", 1168, 960, 0.032, cel.sub), cel.bg);
  out["social/threads-banner-yang-1600x900.svg"] = svg(1600, 900, "GENSHU Threads banner (yang)",
    `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("star-track", cel)}</pattern></defs><rect width="1600" height="120" fill="url(#p)" opacity="0.3"/><rect y="780" width="1600" height="120" fill="url(#p)" opacity="0.3"/>` +
    tileMark(800, 340, 300, COLORWAYS.celadon) + text("GENSHU", 800, 620, 0.07, cel.ink, "center") +
    text("ZH_TIGHT", 800, 706, 0.045, cel.sub, "center") + divider(800, 770, 360, cel), cel.bg);
  out["social/youtube-banner-yin-2560x1440.svg"] = svg(2560, 1440, "GENSHU YouTube banner (yin)",
    `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("enso-orbit", obs)}</pattern></defs><rect width="2560" height="180" fill="url(#p)" opacity="0.3"/><rect y="1260" width="2560" height="180" fill="url(#p)" opacity="0.3"/>` +
    tileMark(880, 720, 380, COLORWAYS.obsidian) + text("GENSHU", 1160, 700, 0.11, obs.ink) +
    text("ZH_TIGHT", 1168, 820, 0.06, obs.sub) + `<rect x="1168" y="862" width="220" height="4" fill="${obs.accent}"/>` +
    text("TAGLINE_ZH", 1168, 960, 0.032, obs.sub), obs.bg);
  out["social/threads-banner-1600x900.svg"] = svg(1600, 900, "GENSHU Threads banner",
    `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("star-track", obs)}</pattern></defs><rect width="1600" height="900" fill="url(#p)" opacity="0.45"/>` +
    tileMark(800, 340, 300, COLORWAYS.obsidian) + text("GENSHU", 800, 620, 0.07, obs.ink, "center") +
    text("ZH_TIGHT", 800, 706, 0.045, obs.sub, "center") + divider(800, 790, 360, obs), obs.bg);
  for (const [gName, g] of Object.entries(GROUNDS)) {
    out[`social/share-card-v2-${gName}-1080x1350.svg`] = svg(1080, 1350, `GENSHU share card v2 (${gName})`,
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("song-lattice", g)}</pattern></defs><rect width="1080" height="300" fill="url(#p)" opacity="0.5"/>` +
      tileMark(540, 470, 360, COLORWAYS[g.cw]) +
      text("GENSHU", 540, 830, 0.08, g.ink, "center") + divider(540, 920, 420, g) +
      text("MOTTO_A", 540, 1020, 0.042, g.sub, "center") + text("MOTTO_B", 540, 1096, 0.042, g.sub, "center") +
      seal(930, 1180, 110, COLORWAYS[g.cw]) + text("GENSHU_APP", 150, 1210, 0.022, g.accent), g.bg);
  }
  return out;
}

/* ---------------- Product application ---------------- */
function applicationAssets() {
  const cel = GROUNDS.celadon, whi = GROUNDS.white, obs = GROUNDS.obsidian;
  const splash = (w, h, g, cw, title) => svg(w, h, title,
    `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("enso-orbit", g)}</pattern></defs>` +
    `<rect y="${r(h * 0.78)}" width="${w}" height="${r(h * 0.22)}" fill="url(#p)" opacity="0.4"/>` +
    tileMark(w / 2, h * 0.42, Math.min(w, h) * 0.42, cw) +
    text("GENSHU", w / 2, h * 0.42 + Math.min(w, h) * 0.36, Math.min(w, h) * 0.000085, g.ink, "center") +
    text("ZH_TIGHT", w / 2, h * 0.42 + Math.min(w, h) * 0.45, Math.min(w, h) * 0.000055, g.sub, "center") +
    text("GENSHU_APP", w / 2, h * 0.94, Math.min(w, h) * 0.000028, g.accent, "center"), g.bg);
  const out = {
    "application/splash-iphone-celadon-1290x2796.svg": splash(1290, 2796, cel, COLORWAYS.celadon, "GENSHU splash iPhone (celadon)"),
    "application/splash-iphone-obsidian-1290x2796.svg": splash(1290, 2796, obs, COLORWAYS.obsidian, "GENSHU splash iPhone (obsidian)"),
    "application/splash-android-celadon-1080x2400.svg": splash(1080, 2400, cel, COLORWAYS.celadon, "GENSHU splash Android (celadon)"),
    "application/splash-tablet-celadon-2048x2732.svg": splash(2048, 2732, cel, COLORWAYS.celadon, "GENSHU splash tablet (celadon)"),
    "application/pwa-install-card-1080x1350.svg": svg(1080, 1350, "GENSHU PWA install card",
      songCorners(56, 56, 968, 1238, 84, cel.accent, 0.9, 2.5) + tileMark(540, 420, 380, COLORWAYS.celadon) +
      text("INSTALL_ZH", 540, 800, 0.085, cel.ink, "center") + divider(540, 890, 420, cel) +
      text("BODY_LINE", 540, 990, 0.042, cel.sub, "center") + text("GENSHU_APP", 540, 1150, 0.026, cel.accent, "center"), cel.bg),
    "application/pwa-install-banner-1200x630.svg": svg(1200, 630, "GENSHU PWA install banner",
      tileMark(230, 315, 320, COLORWAYS.celadon) + text("INSTALL_ZH", 470, 300, 0.075, cel.ink) +
      text("BODY_LINE", 474, 392, 0.04, cel.sub) + text("GENSHU_APP", 474, 478, 0.024, cel.accent), cel.bg),
    "application/presentation-cover-1920x1080.svg": svg(1920, 1080, "GENSHU presentation cover",
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("enso-orbit", cel)}</pattern></defs><rect x="1440" width="480" height="1080" fill="url(#p)" opacity="0.5"/>` +
      songCorners(72, 72, 1776, 936, 96, cel.accent, 0.9, 3) + tileMark(240, 300, 220, COLORWAYS.celadon) +
      text("HEADLINE", 150, 640, 0.13, cel.ink) + text("BODY_LINE", 154, 760, 0.05, cel.sub) +
      text("GENSHU", 154, 940, 0.04, cel.ink) + text("GENSHU_APP", 154 + textW("GENSHU", 0.04) + 40, 940, 0.022, cel.accent), cel.bg),
    "application/presentation-content-1920x1080.svg": svg(1920, 1080, "GENSHU presentation content",
      tileMark(150, 130, 110, COLORWAYS.white) + text("GENSHU", 232, 152, 0.038, whi.ink) +
      `<rect x="120" y="220" width="1680" height="2" fill="${whi.accent}"/>` +
      text("CHAPTER", 120, 380, 0.09, whi.ink) +
      [0, 1, 2].map((i) => `<circle cx="140" cy="${520 + i * 130}" r="7" fill="#DC6046"/>` + text("BODY_LINE", 190, 538 + i * 130, 0.055, whi.sub)).join("") +
      `<rect x="120" y="980" width="1680" height="1" fill="#82602D"/>` + text("GENSHU_APP", 120, 1030, 0.02, whi.accent), "#FFFFFF"),
    "application/presentation-section-1920x1080.svg": svg(1920, 1080, "GENSHU presentation section divider",
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("star-track", obs)}</pattern></defs><rect width="1920" height="1080" fill="url(#p)" opacity="0.45"/>` +
      songCorners(72, 72, 1776, 936, 96, obs.accent, 0.9, 3) +
      text("CHAPTER", 960, 560, 0.14, obs.ink, "center") + divider(960, 680, 520, obs) +
      text("GENSHU", 960, 800, 0.04, obs.sub, "center"), obs.bg),
    "application/report-inner-a4.svg": svg(794, 1123, "GENSHU report inner page A4",
      tileMark(84, 84, 80, COLORWAYS.white) + text("GENSHU", 146, 92, 0.036, whi.ink) +
      text("REPORT_SUB", 730, 92, 0.028, whi.sub, "center") +
      `<rect x="64" y="140" width="666" height="2" fill="#3C6E67"/><rect x="64" y="146" width="666" height="1" fill="#82602D"/>` +
      text("CHAPTER", 64, 260, 0.07, whi.ink) +
      Array.from({ length: 9 }, (_, i) => `<rect x="64" y="${330 + i * 62}" width="${666 - (i % 3) * 90}" height="9" rx="4" fill="#E7DFCF"/>`).join("") +
      divider(397, 940, 320, whi) +
      `<rect x="64" y="1024" width="666" height="1" fill="#82602D"/>` +
      `<text x="64" y="1056" font-family="sans-serif" font-size="14" fill="#595249">genshu.app</text>` +
      `<text x="730" y="1056" font-family="sans-serif" font-size="14" fill="#595249" text-anchor="end">1</text>`, "#FFFFFF"),
    "application/certificate-a4-landscape.svg": svg(1123, 794, "GENSHU certificate A4 landscape",
      songCorners(44, 44, 1035, 706, 92, "#82602D", 0.95, 3) +
      `<rect x="64" y="64" width="995" height="666" fill="none" stroke="#3C6E67" stroke-opacity="0.5"/>` +
      tileMark(561, 190, 150, COLORWAYS.white) + text("CERT_ZH", 561, 420, 0.11, whi.ink, "center") +
      text("CERT_SUB", 561, 492, 0.036, whi.sub, "center") + divider(561, 556, 420, whi) +
      text("NAME_PLACEHOLDER", 300, 672, 0.055, whi.ink, "center") + seal(840, 640, 130, COLORWAYS.white), "#F8F5EE"),
    "application/packaging-tote-bag.svg": svg(1000, 1200, "GENSHU tote bag front",
      `<path d="M320 260 C320 90 680 90 680 260" fill="none" stroke="#82602D" stroke-width="26"/>` +
      `<rect x="90" y="250" width="820" height="860" fill="#3A6D66"/>` +
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("enso-orbit", cel)}</pattern></defs><rect x="90" y="990" width="820" height="120" fill="url(#p)" opacity="0.5"/>` +
      tileMark(500, 560, 340, COLORWAYS.celadon) + text("GENSHU", 500, 840, 0.065, cel.ink, "center") +
      text("ZH_TIGHT", 500, 922, 0.045, cel.sub, "center"), "#F8F5EE"),
    "application/packaging-gift-box-top.svg": svg(1200, 1200, "GENSHU gift box top",
      `<defs><pattern id="p" width="240" height="240" patternUnits="userSpaceOnUse">${patternBody("star-track", obs)}</pattern></defs><rect width="1200" height="1200" fill="url(#p)" opacity="0.5"/>` +
      songCorners(64, 64, 1072, 1072, 110, obs.accent, 0.95, 3) +
      `<rect x="572" y="0" width="56" height="300" fill="#6F9E95" fill-opacity="0.85"/><rect x="572" y="1010" width="56" height="190" fill="#6F9E95" fill-opacity="0.85"/>` +
      tileMark(600, 520, 380, COLORWAYS.obsidian) + text("GENSHU", 600, 860, 0.07, obs.ink, "center") +
      text("ZH_TIGHT", 600, 948, 0.048, obs.sub, "center"), obs.bg),
    "application/packaging-seal-sticker.svg": svg(900, 450, "GENSHU seal sticker (box closure)",
      `<rect x="6" y="6" width="888" height="438" rx="28" fill="#F8F5EE" stroke="#82602D" stroke-width="2"/>` +
      seal(225, 225, 300, COLORWAYS.white) + text("GENSHU", 430, 215, 0.055, whi.ink) +
      text("MOTTO_B", 434, 292, 0.038, whi.sub) + text("GENSHU_APP", 434, 352, 0.02, whi.accent), null),
    "application/packaging-hang-tag.svg": svg(600, 1000, "GENSHU hang tag",
      `<rect x="30" y="30" width="540" height="940" rx="36" fill="#141311"/>` +
      `<circle cx="300" cy="110" r="26" fill="none" stroke="#DFC79A" stroke-width="5"/>` +
      songCorners(64, 170, 472, 740, 64, obs.accent, 0.9, 2.5) +
      tileMark(300, 430, 260, COLORWAYS.obsidian) + text("GENSHU", 300, 680, 0.055, obs.ink, "center") +
      text("ZH_TIGHT", 300, 756, 0.042, obs.sub, "center") + text("GENSHU_APP", 300, 880, 0.02, obs.accent, "center"), null),
  };
  for (const [gName, g, cw] of [["white", whi, COLORWAYS.white], ["obsidian", obs, COLORWAYS.obsidian]]) {
    out[`application/email-signature-${gName}-1200x360.svg`] = svg(1200, 360, `GENSHU email signature (${gName})`,
      tileMark(150, 180, 210, cw) + `<rect x="292" y="70" width="2" height="220" fill="${g.accent}"/>` +
      text("NAME_PLACEHOLDER", 340, 150, 0.07, g.ink) + text("TITLE_PLACEHOLDER", 344, 216, 0.04, g.sub) +
      text("CONTACT_PLACEHOLDER", 344, 282, 0.036, g.sub) + text("GENSHU", 900, 150, 0.04, g.ink) +
      text("ZH_TIGHT", 904, 216, 0.038, g.sub), gName === "white" ? "#FFFFFF" : g.bg);
  }
  return out;
}
const EMAIL_SIGNATURE_HTML = `<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><title>GENSHU email signature</title></head>
<body style="margin:0;font-family:'Noto Sans TC',sans-serif;color:#211E1B">
<table cellpadding="0" cellspacing="0" role="presentation"><tr>
<td style="padding-right:18px;border-right:2px solid #3C6E67">
<img src="https://www.genshu.app/brand/vi/logo/mark/genshu-mark-standard-celadon.svg" width="72" height="72" alt="GENSHU">
</td>
<td style="padding-left:18px">
<div style="font-size:17px;font-weight:600;letter-spacing:.04em">姓名</div>
<div style="font-size:13px;color:#595249;margin-top:3px">職稱 · GENSHU 玄樞</div>
<div style="font-size:13px;color:#595249;margin-top:8px">hello@genshu.app · <a href="https://www.genshu.app" style="color:#3C6E67;text-decoration:none">genshu.app</a></div>
<div style="font-size:12px;color:#8a8175;margin-top:6px;letter-spacing:.08em">一陽一陰謂之道，去繁存真謂之樞</div>
</td></tr></table>
</body></html>
`;

/* ---------------- Legacy core SVGs (outlined, same filenames) ---------------- */
function legacyAssets() {
  const out = {};
  const map = { celadon: "celadon", white: "white", gold: "obsidian", yang: "white", yin: "obsidian" };
  for (const [name, cw] of Object.entries(map)) {
    const c = { ...COLORWAYS[cw] };
    if (name === "yang") c.bg = "#F7F2E8";
    if (name === "yin") c.bg = "#161817";
    out[`public/brand/genshu-mark-${name}.svg`] = FORMS["mark-standard"](c);
    out[`public/brand/genshu-lockup-${name}.svg`] = FORMS["lockup-horizontal"](c).replace("</svg>", `<rect width="0" height="0" fill="#82602d"/></svg>`);
    if (name !== "yin") out[`public/brand/genshu-lockup-stacked-${name}.svg`] = FORMS["lockup-stacked"](c);
  }
  out["public/favicon.svg"] = digitalAssets()["digital/favicon.svg"];
  return out;
}

function buildAll() {
  const files = {};
  for (const [form, fn] of Object.entries(FORMS))
    for (const [cwName, c] of Object.entries(COLORWAYS)) {
      const rel = `logo/${FORM_DIR(form)}/genshu-${form}-${cwName}.svg`;
      files[`brand/${rel}`] = fn(c);
      files[`public/brand/vi/${rel}`] = fn(c);
    }
  const ext = { ...digitalAssets(), ...printAssets(), ...patternAssets(), ...subBrandAssets(), ...socialExtAssets(), ...applicationAssets() };
  for (const [rel, content] of Object.entries(ext)) {
    files[`brand/${rel}`] = content;
    if (!rel.startsWith("print/")) files[`public/brand/vi/${rel}`] = content;
  }
  files["brand/application/email-signature.html"] = EMAIL_SIGNATURE_HTML;
  Object.assign(files, legacyAssets());
  return files;
}

const mode = process.argv[2] ?? "";
const files = buildAll();
if (mode === "--check") {
  let bad = 0;
  for (const [rel, content] of Object.entries(files)) {
    const p = path.join(ROOT, rel);
    if (!fs.existsSync(p)) { console.error("missing", rel); bad++; continue; }
    const onDisk = fs.readFileSync(p, "utf8");
    if ((rel.includes("logo/") || rel.includes("subbrand/")) && /<text[\s>]/.test(onDisk)) { console.error("live text in logo", rel); bad++; }
    if (/#(?:c9a66b|c8b08a|c4aa80|d8c29d|d1b582)\b/i.test(onDisk)) { console.error("banned legacy gold", rel); bad++; }
    if (onDisk !== content) { console.error("drift", rel); bad++; }
  }
  console.log(`brand:check ${Object.keys(files).length} assets, ${bad} problems`);
  process.exit(bad ? 1 : 0);
}
for (const [rel, content] of Object.entries(files)) {
  const p = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}
console.log(`brand assets written: ${Object.keys(files).length} SVG files`);

if (mode === "--png" || mode === "--png-icons") {
  const sharp = (await import("sharp")).default;
  const jobs = [];
  const add = (src, out, w, h, dpi = 144) => jobs.push([src, out, w, h, dpi]);
  for (const s of [16, 32, 48, 180, 192, 512, 1024]) add("brand/digital/app-icon-celadon.svg", `brand/png/app-icon-celadon-${s}.png`, s, s);
  add("brand/digital/app-icon-celadon.svg", "public/icon-192.png", 192, 192);
  add("brand/digital/app-icon-celadon.svg", "public/icon-512.png", 512, 512);
  add("brand/digital/pwa-icon-maskable.svg", "public/icon-512-maskable.png", 512, 512);
  add("brand/digital/app-icon-celadon.svg", "public/apple-touch-icon.png", 180, 180);
  add("brand/social/avatar-celadon.svg", "brand/png/avatar-celadon-1080.png", 1080, 1080);
  add("brand/social/avatar-celadon.svg", "brand/png/avatar-celadon-2160@2x.png", 2160, 2160);
  add("brand/social/og-1200x630.svg", "brand/png/og-1200x630.png", 1200, 630);
  add("brand/social/og-1200x630.svg", "brand/png/og-2400x1260@2x.png", 2400, 1260);
  add("brand/social/og-obsidian-1200x630.svg", "brand/png/og-obsidian-2400x1260@2x.png", 2400, 1260);
  add("brand/social/cover-1500x500.svg", "brand/png/cover-1500x500.png", 1500, 500);
  add("brand/social/cover-1500x500.svg", "brand/png/cover-3000x1000@2x.png", 3000, 1000);
  for (const cw of Object.keys(COLORWAYS)) {
    add(`brand/logo/lockup/genshu-lockup-horizontal-${cw}.svg`, `brand/png/lockup-horizontal-${cw}-1520.png`, 1520, 400);
    add(`brand/logo/mark/genshu-mark-standard-${cw}.svg`, `brand/png/mark-standard-${cw}-1024.png`, 1024, 1024);
    add(`brand/logo/mark/genshu-mark-standard-${cw}.svg`, `brand/png/mark-standard-${cw}-2048@2x.png`, 2048, 2048);
  }
  /* @2x/@3x retina lockups (flagship grounds + transparent) */
  for (const cw of ["celadon", "white", "obsidian", "transparent"]) {
    add(`brand/logo/lockup/genshu-lockup-horizontal-${cw}.svg`, `brand/png/lockup-horizontal-${cw}-3040@2x.png`, 3040, 800);
    add(`brand/logo/lockup/genshu-lockup-horizontal-${cw}.svg`, `brand/png/lockup-horizontal-${cw}-4560@3x.png`, 4560, 1200);
    add(`brand/logo/lockup/genshu-lockup-en-primary-${cw}.svg`, `brand/png/lockup-en-primary-${cw}-2880@2x.png`, 2880, 880);
  }
  /* Pattern tiles @4x, textures @2x, ornaments @2x */
  for (const motif of PATTERN_MOTIFS) for (const gName of Object.keys(GROUNDS))
    add(`brand/pattern/pattern-${motif}-${gName}.svg`, `brand/png/pattern-${motif}-${gName}-960.png`, 960, 960);
  for (const t of ["celadon-glaze", "obsidian-foil", "ivory-paper"])
    add(`brand/pattern/texture-${t}-1920x1080.svg`, `brand/png/texture-${t}-3840x2160@2x.png`, 3840, 2160);
  /* Sub-brand lockups + app icons */
  for (const id of Object.keys(SUBS)) {
    for (const kind of ["ground", "white", "obsidian"])
      add(`brand/subbrand/${id}/genshu-${id}-lockup-horizontal-${kind}.svg`, `brand/png/subbrand-${id}-lockup-${kind}-1840@2x.png`, 1840, 440);
    add(`brand/subbrand/${id}/genshu-${id}-app-icon.svg`, `brand/png/subbrand-${id}-app-icon-1024.png`, 1024, 1024);
  }
  /* Social templates @2x */
  add("brand/social/share-card-v2-celadon-1080x1350.svg", "brand/png/share-card-v2-celadon-2160x2700@2x.png", 2160, 2700);
  add("brand/social/ig-post-celadon-quote-1080x1350.svg", "brand/png/ig-post-celadon-quote-2160x2700@2x.png", 2160, 2700);
  add("brand/social/ig-story-celadon-1080x1920.svg", "brand/png/ig-story-celadon-2160x3840@2x.png", 2160, 3840);
  add("brand/social/youtube-banner-2560x1440.svg", "brand/png/youtube-banner-2560x1440.png", 2560, 1440);
  /* Print masters at 300 dpi (A4 = 2480x3508) */
  add("brand/print/letterhead-a4.svg", "brand/png/print-letterhead-a4-300dpi.png", 2480, 3508, 300);
  add("brand/print/report-cover-a4.svg", "brand/png/print-report-cover-a4-300dpi.png", 2480, 3508, 300);
  add("brand/application/report-inner-a4.svg", "brand/png/print-report-inner-a4-300dpi.png", 2480, 3508, 300);
  add("brand/application/certificate-a4-landscape.svg", "brand/png/print-certificate-a4-300dpi.png", 3508, 2480, 300);
  add("brand/print/business-card-front.svg", "brand/png/print-business-card-front-300dpi.png", 1063, 638, 300);
  add("brand/print/business-card-back.svg", "brand/png/print-business-card-back-300dpi.png", 1063, 638, 300);
  add("brand/print/sticker-round-60mm.svg", "brand/png/print-sticker-round-60mm-300dpi.png", 708, 708, 300);
  add("brand/application/packaging-hang-tag.svg", "brand/png/print-hang-tag-300dpi.png", 1181, 1969, 300);
  const runJobs = mode === "--png-icons" ? jobs.filter(([,o]) => o.startsWith("public/")) : jobs;
  for (const [src, out, w, h, dpi] of runJobs) {
    const p = path.join(ROOT, out);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    const vb = fs.readFileSync(path.join(ROOT, src), "utf8").match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    const density = Math.min(1200, Math.max(150, Math.ceil(72 * Math.max(w / Number(vb[1]), h / Number(vb[2])) * 1.5)));
    await sharp(path.join(ROOT, src), { density }).resize(w, h)
      .png({ compressionLevel: 9 }).withMetadata({ density: dpi }).toFile(p);
  }
  console.log(`brand PNG rendered: ${runJobs.length} files (brand/png is gitignored; public icons updated in place)`);
}
