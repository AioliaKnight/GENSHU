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
import { GLYPHS } from "./brand-glyphs.mjs";

const ROOT = process.cwd();
const ENSO = "M36.37 15.92L36.73 17.55L36.95 19.20L37.01 20.88L36.91 22.53L36.71 23.97L36.38 25.40L35.94 26.81L35.37 28.17L34.69 29.50L33.90 30.76L32.99 31.96L31.98 33.07L30.87 34.11L29.68 35.04L28.40 35.88L27.04 36.60L25.63 37.20L24.16 37.67L22.65 38.02L21.12 38.23L19.56 38.31L18.00 38.25L16.45 38.05L14.92 37.72L13.42 37.24L11.97 36.64L10.58 35.91L9.26 35.06L8.02 34.09L6.86 33.02L5.81 31.85L4.86 30.60L4.03 29.27L3.32 27.87L2.73 26.41L2.27 24.92L1.95 23.39L1.76 21.84L1.71 20.28L1.80 18.73L2.01 17.19L2.36 15.68L2.84 14.22L3.44 12.80L4.16 11.45L5.00 10.16L5.93 8.96L6.97 7.85L8.09 6.83L9.29 5.92L10.56 5.11L11.89 4.43L13.27 3.85L14.69 3.40L16.13 3.08L17.59 2.87L19.06 2.80L20.52 2.84L21.97 3.01L23.40 3.29L25.00 3.76L26.59 4.39L28.10 5.17L29.53 6.08L28.08 5.70L26.93 5.14L25.73 4.68L24.51 4.33L23.24 4.07L21.87 3.91L20.49 3.87L19.12 3.95L17.77 4.15L16.45 4.46L15.16 4.88L13.92 5.41L12.73 6.04L11.61 6.76L10.55 7.57L9.57 8.47L8.68 9.44L7.87 10.48L7.15 11.58L6.54 12.73L6.02 13.92L5.60 15.15L5.29 16.40L5.09 17.67L4.99 18.95L4.99 20.23L5.10 21.50L5.32 22.75L5.64 23.98L6.05 25.18L6.56 26.34L7.17 27.45L7.86 28.50L8.63 29.49L9.49 30.42L10.41 31.28L11.40 32.05L12.46 32.74L13.56 33.35L14.71 33.87L15.90 34.29L17.12 34.62L18.37 34.85L19.64 34.98L20.92 35.00L22.20 34.92L23.47 34.74L24.73 34.45L25.97 34.06L27.17 33.56L28.34 32.96L29.46 32.27L30.52 31.48L31.51 30.60L32.43 29.63L33.28 28.58L34.03 27.46L34.69 26.27L35.24 25.03L35.69 23.73L36.02 22.39L36.23 21.11L36.33 19.83L36.33 18.54L36.20 17.25Z";
const TAIJI = "M 23.07 10.54 A 9.95 9.95 0 0 1 16.93 29.46 A 4.975 4.975 0 0 1 20.00 20.00 A 4.975 4.975 0 0 0 23.07 10.54 Z";

export const COLORWAYS = {
  celadon:     { bg: "#3A6D66", fg: "#F8F5EE", sub: "#D8E7E3", accent: "#D8C29D", pivot: "#DC6046", tile: "#3A6D66", enso: "#F8F5EE", cutout: "#3A6D66" },
  white:       { bg: "#FFFFFF", fg: "#211E1B", sub: "#595249", accent: "#3C6E67", pivot: "#DC6046", tile: "#3A6D66", enso: "#F8F5EE", cutout: "#3A6D66" },
  obsidian:    { bg: "#141311", fg: "#DFC79A", sub: "#C8B08A", accent: "#C8B08A", pivot: "#DC6046", tile: "#141311", enso: "#DFC79A", cutout: "#141311" },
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
function seal(cx, cy, size, c) {
  const fill = c.pivot === "#111111" || c.pivot === "#FFFFFF" ? c.pivot : "#B83A26";
  const glyph = fill === "#FFFFFF" ? "#111111" : "#F8F5EE";
  const sc = size * 0.34 / 1000;
  return `<rect x="${r(cx - size / 2)}" y="${r(cy - size / 2)}" width="${size}" height="${size}" rx="${r(size * 0.07)}" fill="${fill}"/>` +
    `<rect x="${r(cx - size / 2 + size * 0.045)}" y="${r(cy - size / 2 + size * 0.045)}" width="${r(size * 0.91)}" height="${r(size * 0.91)}" fill="none" stroke="${glyph}" stroke-opacity="0.55" stroke-width="${r(size * 0.012)}"/>` +
    text("XUAN", cx, cy - size * 0.02, sc, glyph, "center") +
    text("SHU", cx, cy + size * 0.38, sc, glyph, "center");
}

/* ---------------- Logo forms ---------------- */
const FORMS = {
  "mark-standard": (c) => svg(240, 240, "GENSHU mark", tileMark(120, 120, 208, c), c.bg),
  "mark-small": (c) => svg(240, 240, "GENSHU mark (small size)", tileMark(120, 120, 216, c, { small: true }), c.bg),
  "mark-seal": (c) => svg(240, 240, "GENSHU seal", seal(120, 120, 208, c), c.bg),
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
  const appIcon = (c, name) => svg(1024, 1024, name, mark(512, 512, 700, c), c.bg ?? "#3A6D66");
  return {
    "digital/app-icon-celadon.svg": appIcon(cel, "GENSHU app icon"),
    "digital/app-icon-white.svg": svg(1024, 1024, "GENSHU app icon (white)", tileMark(512, 512, 760, whi), "#FFFFFF"),
    "digital/app-icon-obsidian.svg": appIcon(obs, "GENSHU app icon (obsidian)"),
    "digital/android-adaptive-foreground.svg": svg(432, 432, "GENSHU adaptive foreground", mark(216, 216, 264, { ...cel, enso: "#F8F5EE", cutout: "#3A6D66" }), null),
    "digital/android-adaptive-background.svg": svg(432, 432, "GENSHU adaptive background", "", "#3A6D66"),
    "digital/android-adaptive-monochrome.svg": svg(432, 432, "GENSHU adaptive monochrome", mark(216, 216, 264, { ...COLORWAYS["mono-white"], pivot: "#FFFFFF", cutout: "#000000" }), null),
    "digital/favicon.svg": svg(64, 64, "GENSHU favicon", tileMark(32, 32, 60, cel, { small: true }), null),
    "digital/pwa-icon-maskable.svg": svg(512, 512, "GENSHU maskable icon", mark(256, 256, 330, cel), "#3A6D66"),
    "social/avatar-celadon.svg": svg(1080, 1080, "GENSHU avatar", tileMark(540, 470, 560, cel) + text("GENSHU", 540, 880, 0.07, cel.fg, "center"), cel.bg),
    "social/avatar-obsidian.svg": svg(1080, 1080, "GENSHU avatar (obsidian)", tileMark(540, 470, 560, obs) + text("GENSHU", 540, 880, 0.07, obs.fg, "center"), obs.bg),
    "social/cover-1500x500.svg": svg(1500, 500, "GENSHU cover", tileMark(250, 250, 300, cel) + text("GENSHU", 470, 248, 0.09, cel.fg) + text("ZH", 476, 348, 0.062, cel.sub) + `<rect x="470" y="382" width="180" height="3" fill="${cel.accent}"/>`, cel.bg),
    "social/og-1200x630.svg": svg(1200, 630, "GENSHU OG image", tileMark(600, 238, 280, cel) + text("GENSHU", 600, 470, 0.075, cel.fg, "center") + text("ZH_TIGHT", 600, 548, 0.045, cel.sub, "center"), cel.bg),
    "social/og-obsidian-1200x630.svg": svg(1200, 630, "GENSHU OG image (obsidian)", tileMark(600, 238, 280, obs) + text("GENSHU", 600, 470, 0.075, obs.fg, "center") + text("ZH_TIGHT", 600, 548, 0.045, obs.sub, "center"), obs.bg),
    "social/twitter-1600x900.svg": svg(1600, 900, "GENSHU social card", tileMark(800, 340, 380, cel) + text("GENSHU", 800, 660, 0.09, cel.fg, "center") + text("ZH_TIGHT", 800, 756, 0.052, cel.sub, "center"), cel.bg),
    "social/share-card-1080x1350.svg": svg(1080, 1350, "GENSHU share card", `<rect x="48" y="48" width="984" height="1254" fill="none" stroke="${cel.accent}" stroke-opacity="0.5" stroke-width="2"/>` + tileMark(540, 420, 420, cel) + text("GENSHU", 540, 830, 0.085, cel.fg, "center") + text("MOTTO_A", 540, 950, 0.042, cel.sub, "center") + text("MOTTO_B", 540, 1030, 0.042, cel.sub, "center") + text("GENSHU_APP", 540, 1180, 0.024, cel.accent, "center"), cel.bg),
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
    "print/seal-cinnabar.svg": svg(480, 480, "GENSHU cinnabar seal", seal(240, 240, 420, cel), null),
    "print/letterhead-a4.svg": svg(794, 1123, "GENSHU letterhead A4",
      tileMark(84, 84, 88, whi) + text("GENSHU", 152, 92, 0.04, "#211E1B") + text("ZH_TIGHT", 158 + textW("GENSHU", 0.04), 92, 0.046, "#3C362F") +
      `<rect x="64" y="150" width="666" height="2" fill="#3C6E67"/><rect x="64" y="156" width="666" height="1" fill="#D8C29D"/>` +
      `<text x="64" y="1052" font-family="sans-serif" font-size="15" fill="#595249">genshu.app</text>` +
      `<rect x="64" y="1024" width="666" height="1" fill="#D8C29D"/>`, "#FFFFFF"),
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
      `<circle cx="354" cy="354" r="350" fill="#3A6D66"/><circle cx="354" cy="354" r="322" fill="none" stroke="#D8C29D" stroke-opacity="0.6" stroke-width="2"/>` +
      mark(354, 300, 330, cel) + text("GENSHU", 354, 560, 0.055, cel.fg, "center") + text("ZH_TIGHT", 354, 624, 0.04, cel.sub, "center"), null),
  };
}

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
  for (const [rel, content] of Object.entries({ ...digitalAssets(), ...printAssets() })) {
    files[`brand/${rel}`] = content;
    if (rel.startsWith("digital/") || rel.startsWith("social/")) files[`public/brand/vi/${rel}`] = content;
  }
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
    if (rel.includes("logo/") && /<text[\s>]/.test(onDisk)) { console.error("live text in logo", rel); bad++; }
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

if (mode === "--png") {
  const sharp = (await import("sharp")).default;
  const jobs = [];
  const add = (src, out, w, h) => jobs.push([src, out, w, h]);
  for (const s of [16, 32, 48, 180, 192, 512, 1024]) add("brand/digital/app-icon-celadon.svg", `brand/png/app-icon-celadon-${s}.png`, s, s);
  add("brand/digital/app-icon-celadon.svg", "public/icon-192.png", 192, 192);
  add("brand/digital/app-icon-celadon.svg", "public/icon-512.png", 512, 512);
  add("brand/digital/pwa-icon-maskable.svg", "public/icon-512-maskable.png", 512, 512);
  add("brand/digital/app-icon-celadon.svg", "public/apple-touch-icon.png", 180, 180);
  add("brand/social/avatar-celadon.svg", "brand/png/avatar-celadon-1080.png", 1080, 1080);
  add("brand/social/og-1200x630.svg", "brand/png/og-1200x630.png", 1200, 630);
  add("brand/social/cover-1500x500.svg", "brand/png/cover-1500x500.png", 1500, 500);
  for (const cw of Object.keys(COLORWAYS)) {
    add(`brand/logo/lockup/genshu-lockup-horizontal-${cw}.svg`, `brand/png/lockup-horizontal-${cw}-1520.png`, 1520, 400);
    add(`brand/logo/mark/genshu-mark-standard-${cw}.svg`, `brand/png/mark-standard-${cw}-1024.png`, 1024, 1024);
  }
  for (const [src, out, w, h] of jobs) {
    const p = path.join(ROOT, out);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    await sharp(path.join(ROOT, src), { density: 300 }).resize(w, h).png().toFile(p);
  }
  console.log(`brand PNG rendered: ${jobs.length} files (brand/png is gitignored; public icons updated in place)`);
}
