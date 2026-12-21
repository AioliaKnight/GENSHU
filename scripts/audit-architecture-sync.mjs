#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — Parent–Child Architecture & SEO/GEO Sync Audit
 * Prevents future drift between Main App, Standalone Tarot Child App,
 * Sitemap, LLMs endpoints, and editorial policies.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];

function readText(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Missing required file: ${relPath}`);
    return "";
  }
  return fs.readFileSync(full, "utf8");
}

function assertIncludes(relPath, content, needle, label) {
  if (!content.includes(needle)) {
    errors.push(`[SYNC] ${relPath} missing ${label} (${needle})`);
  }
}

// 1. Verify SSOT registry in seoRoutes.ts & consumers
const seoRoutes = readText("src/lib/seoRoutes.ts");
assertIncludes("src/lib/seoRoutes.ts", seoRoutes, "export const SITE_RELEASE_LASTMOD", "SITE_RELEASE_LASTMOD");
assertIncludes("src/lib/seoRoutes.ts", seoRoutes, "export const STANDALONE_CHILD_APPS", "STANDALONE_CHILD_APPS");
assertIncludes("src/lib/seoRoutes.ts", seoRoutes, "export function buildTarotAppJsonLd", "buildTarotAppJsonLd");
assertIncludes("src/lib/seoRoutes.ts", seoRoutes, "export function buildTarotCardJsonLd", "buildTarotCardJsonLd");

const sitemap = readText("src/app/sitemap.ts");
assertIncludes("src/app/sitemap.ts", sitemap, "STANDALONE_CHILD_APPS", "STANDALONE_CHILD_APPS consumption");
assertIncludes("src/app/sitemap.ts", sitemap, "SITE_RELEASE_LASTMOD", "deterministic lastModified");
assertIncludes("src/app/sitemap.ts", sitemap, "TAROT_78_DECK", "78-card sitemap generation");
assertIncludes("src/app/sitemap.ts", sitemap, '"x-default"', "hreflang x-default");

const robots = readText("src/app/robots.ts");
assertIncludes("src/app/robots.ts", robots, '"/api/mcp"', "MCP crawler allow rule");
assertIncludes("src/app/robots.ts", robots, '"/tarot-app"', "Tarot child app crawler allow rule");

const llms = readText("src/app/llms.txt/route.ts");
assertIncludes("src/app/llms.txt/route.ts", llms, "STANDALONE_CHILD_APPS", "child app registry in llms.txt");
assertIncludes("src/app/llms.txt/route.ts", llms, "SITE_URL", "SSOT SITE_URL in llms.txt");

const llmsFull = readText("src/app/llms-full.txt/route.ts");
assertIncludes("src/app/llms-full.txt/route.ts", llmsFull, "STANDALONE_CHILD_APPS", "child app registry in llms-full.txt");
assertIncludes("src/app/llms-full.txt/route.ts", llmsFull, "TAROT_78_DECK", "78-card index in llms-full.txt");

// 2. Verify Tarot App SEO & 78-Card Static Pages
const tarotPage = readText("src/app/tarot-app/page.tsx");
assertIncludes("src/app/tarot-app/page.tsx", tarotPage, "buildTarotAppJsonLd", "Tarot App JSON-LD");
assertIncludes("src/app/tarot-app/page.tsx", tarotPage, "canonical", "Tarot App canonical URL");
readText("src/app/tarot-app/opengraph-image.tsx");

const cardPage = readText("src/app/tarot-app/cards/[cardId]/page.tsx");
assertIncludes("src/app/tarot-app/cards/[cardId]/page.tsx", cardPage, "generateStaticParams", "78-card static params");
assertIncludes("src/app/tarot-app/cards/[cardId]/page.tsx", cardPage, "buildTarotCardJsonLd", "Card JSON-LD");

// 3. Verify 78-card Practice DB & 36-Decan DB completeness
const practiceDb = readText("src/features/tarot/core/tarotAffirmationShadowDB.ts");
const expected78 = [
  ...Array.from({ length: 22 }, (_, i) => `major-${i}`),
  ...["wands", "cups", "swords", "pentacles"].flatMap((s) =>
    Array.from({ length: 14 }, (_, i) => `${s}-${i + 1}`)
  ),
];
const missingPractice = expected78.filter((id) => !practiceDb.includes(`"${id}":`));
if (missingPractice.length > 0) {
  errors.push(`[DB] tarotAffirmationShadowDB.ts missing ${missingPractice.length} cards: ${missingPractice.slice(0, 5).join(", ")}`);
}

const decanDb = readText("src/features/tarot/core/goldenDawnDecansDB.ts");
const decanMatches = decanDb.match(/cardId:\s*"(wands|cups|swords|pentacles)-(10|[2-9])"/g) || [];
if (decanMatches.length !== 36) {
  errors.push(`[DB] goldenDawnDecansDB.ts expected 36 decans, found ${decanMatches.length}`);
}

// 4. Verify Zero-Emoji & Zero Open-Source Attribution Leaks in Tarot UI
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const openSourceLeakRe = /github\.com\/|開源專案|開源資料集|開源索引/i;
function walkDir(dir) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full, { withFileTypes: true }).flatMap((entry) => {
    const rel = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkDir(rel);
    if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) return [rel];
    return [];
  });
}

for (const rel of [...walkDir("src/features/tarot/views"), ...walkDir("src/features/tarot/components")]) {
  const txt = fs.readFileSync(path.join(ROOT, rel), "utf8");
  if (emojiRe.test(txt)) errors.push(`[POLICY] Emoji detected in ${rel}`);
  if (openSourceLeakRe.test(txt)) errors.push(`[POLICY] Open-source attribution leak detected in ${rel}`);
}

console.log("=== GENSHU · Parent-Child Architecture & SEO/GEO Sync Audit ===");
if (errors.length > 0) {
  for (const err of errors) console.error(`✗ ${err}`);
  process.exit(1);
}
console.log("✓ Unified SSOT registry (seoRoutes -> sitemap, llms.txt, llms-full.txt)");
console.log("✓ Standalone /tarot-app canonical, OG image & JSON-LD verified");
console.log("✓ 78-card static SEO/GEO pages + 78/78 Practice DB + 36/36 Decans verified");
console.log("✓ Zero-Emoji & Zero Open-Source Attribution policy verified across Tarot UI");
console.log("=== ARCHITECTURE SYNC AUDIT PASSED ===");
