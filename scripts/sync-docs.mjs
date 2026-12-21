#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — Automated Project State Snapshot Generator (`npm run docs:sync`)
 *
 * Scans live codebase & static assets to generate `docs/PROJECT_STATE.generated.md`
 * (Zero hand-edit). Supports `--check` mode for CI / `npm run sync:audit` verification.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_REL = "docs/PROJECT_STATE.generated.md";
const OUT_ABS = path.join(ROOT, OUT_REL);
const CHECK_ONLY = process.argv.includes("--check");

function readUtf8(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

function listFiles(relDir, predicate) {
  const full = path.join(ROOT, relDir);
  if (!fs.existsSync(full)) return [];
  const results = [];
  function walk(dir, prefix) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const nextRel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const nextFull = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(nextFull, nextRel);
      } else if (!predicate || predicate(nextRel, entry.name)) {
        results.push(nextRel);
      }
    }
  }
  walk(full, "");
  return results;
}

// 1. Package & Service Worker versions
const pkg = JSON.parse(readUtf8("package.json"));
const swSrc = readUtf8("public/sw.js");
const swVersion = (swSrc.match(/CACHE_VERSION\s*=\s*"([^"]+)"/) || [])[1] || "unknown";

// 2. Knowledge Base Manifest
const kbSrc = readUtf8("src/lib/data/kbManifest.generated.ts");
const kbCount = Number((kbSrc.match(/"?dbFileCount"?:\s*(\d+)/) || [])[1] || 0);
const kbSize = (kbSrc.match(/"?totalKb"?:\s*([0-9.]+)/) || [])[1] || "0";
const kbLines = Number((kbSrc.match(/"?totalLines"?:\s*(\d+)/) || [])[1] || 0);

// 3. SEO Routes SSOT
const seoSrc = readUtf8("src/lib/seoRoutes.ts");
const releaseLastmod = (seoSrc.match(/SITE_RELEASE_LASTMOD\s*=\s*new Date\("([^"]+)"\)/) || [])[1] || "unknown";
const studioRoutesBlock = (seoSrc.match(/export const STUDIO_ROUTES[\s\S]*?\] as const;/) || [""])[0];
const studioRoutes = [...studioRoutesBlock.matchAll(/path:\s*"([^"]+)",\s*\n\s*name:\s*"([^"]+)"/g)].map((m) => ({
  path: m[1],
  name: m[2],
}));
const childAppsBlock = (seoSrc.match(/export const STANDALONE_CHILD_APPS[\s\S]*?\] as const;/) || [""])[0];
const childApps = [...childAppsBlock.matchAll(/path:\s*"([^"]+)",\s*\n\s*brandName:\s*"([^"]+)",\s*\n\s*brandNameZh:\s*"([^"]+)"/g)].map((m) => ({
  path: m[1],
  brandName: m[2],
  brandNameZh: m[3],
}));

// 4. Tarot Quiz, Decans & Module Tree
const quizSrc = readUtf8("src/features/tarot/core/academyQuizDB.ts");
const quizBlockRe = /id:\s*"([^"]+)"[\s\S]*?options:\s*\[([\s\S]*?)\],\s*correctIndex:\s*(\d+),([\s\S]*?)explanation:/g;
const tarotQuizCount = [...quizSrc.matchAll(quizBlockRe)].length;

const decanSrc = readUtf8("src/features/tarot/core/goldenDawnDecansDB.ts");
const decanCount = (decanSrc.match(/cardId:\s*"(wands|cups|swords|pentacles)-(10|[2-9])"/g) || []).length;

const tarotSubdirs = ["core", "platform", "brand", "views", "components", "app"];
const tarotTreeLines = [];
for (const sub of tarotSubdirs) {
  const files = listFiles(`src/features/tarot/${sub}`, (f) => /\.(ts|tsx)$/.test(f));
  tarotTreeLines.push(`- \`src/features/tarot/${sub}/\` (${files.length}): ${files.map((f) => `\`${f}\``).join(", ")}`);
}

// 5. APIs, Engines, Assets, Skills & Tests
const apiRoutes = listFiles("src/app/api", (_, name) => name === "route.ts")
  .map((f) => `/api/${f.replace(/\/route\.ts$/, "")}`)
  .sort();

const engineFiles = listFiles("src/lib/engines", (f) => f.endsWith(".ts") && !f.endsWith("index.ts"));
const mascotPngs = listFiles("public/mascot", (f) => !f.includes("/") && f.endsWith(".png"));
const mascotSvgs = listFiles("public/mascot/emblems", (f) => f.endsWith(".svg"));
const tarotCards = listFiles("public/tarot", (f) => !f.includes("/") && f.endsWith(".jpg"));
const tarotAudio = listFiles("public/tarot/audio", (f) => f.endsWith(".mp3"));
const skills = listFiles("skills", (_, name) => name === "SKILL.md").map((f) => f.replace(/\/SKILL\.md$/, ""));
const testSuites = listFiles("scripts/tests", (f) => f.endsWith(".mjs"));

const totalStaticSitemapRoutes = 8 + studioRoutes.length + childApps.length + tarotCards.length;

const markdown = `# GENSHU · 玄樞 — Live Project State Snapshot (Auto-Generated)

> **DO NOT HAND-EDIT.** Generated automatically by \`npm run docs:sync\` (\`scripts/sync-docs.mjs\`) and enforced by \`npm run sync:audit\`.
> **AI Onboarding Step 1**: Read this file first for 100% accurate live counts, routes, APIs, and module trees, then read \`AGENTS.md\` for hard invariants and \`.agent/CATALOG.md\` for task-specific skills.

## 1. Live Ground-Truth Metrics

| Metric | Live Value | Source of Truth |
| :--- | :--- | :--- |
| **Package Version / SW Cache** | \`${pkg.version}\` / \`${swVersion}\` | \`package.json\` · \`public/sw.js\` |
| **SEO Release Timestamp** | \`${releaseLastmod}\` | \`src/lib/seoRoutes.ts\` (\`SITE_RELEASE_LASTMOD\`) |
| **Audited Classical & Narrative DBs** | **${kbCount} modules** (\`${kbSize} KB\` / \`${kbLines.toLocaleString()} lines\`) | \`src/lib/data/kbManifest.generated.ts\` |
| **Deterministic Engine Modules** | **${engineFiles.length} files** | \`src/lib/engines/**/*.ts\` |
| **Serverless API Endpoints** | **${apiRoutes.length} routes** (+ \`/auth/callback\`) | \`src/app/api/**/route.ts\` |
| **Canonical Studio Modules** | **${studioRoutes.length} modules** | \`src/lib/seoRoutes.ts\` (\`STUDIO_ROUTES\`) |
| **Standalone Child Apps** | **${childApps.length} PWA** (${childApps.map((a) => `\`${a.path}\``).join(", ")}) | \`src/lib/seoRoutes.ts\` (\`STANDALONE_CHILD_APPS\`) |
| **Static Tarot Card SEO Pages** | **${tarotCards.length} pages** (\`/tarot-app/cards/[cardId]\`) | \`src/app/tarot-app/cards/[cardId]/page.tsx\` |
| **Total Sitemap Public Routes** | **${totalStaticSitemapRoutes} URLs** (core 8 + studio ${studioRoutes.length} + child ${childApps.length} + cards ${tarotCards.length}) | \`src/app/sitemap.ts\` |
| **Tarot Academy Handcrafted Quiz** | **${tarotQuizCount} questions** · **${decanCount} Golden Dawn Decans** | \`academyQuizDB.ts\` · \`goldenDawnDecansDB.ts\` |
| **Curated Static Assets** | **${tarotCards.length}** Tarot JPGs · **${tarotAudio.length}** AI Audio MP3s · **${mascotPngs.length}** Mascot PNGs · **${mascotSvgs.length}** Emblem SVGs | \`public/tarot/\` · \`public/mascot/\` |
| **Agent Skills & Test Suites** | **${skills.length} skills** · **${testSuites.length} modular test suites** | \`skills/*/SKILL.md\` · \`scripts/tests/*.mjs\` |

## 2. Mandatory Verification Commands (\`package.json\`)

- \`npm run verify\` → \`${pkg.scripts.verify}\`
- \`npm run docs:sync\` → \`${pkg.scripts["docs:sync"]}\`
- \`npm run kb:audit\` → \`${pkg.scripts["kb:audit"]}\`
- \`npm run tarot:audit\` → \`${pkg.scripts["tarot:audit"]}\`
- \`npm run sync:audit\` → \`${pkg.scripts["sync:audit"]}\`
- \`npm run test:e2e\` → \`${pkg.scripts["test:e2e"]}\`

## 3. Standalone Child Apps & Canonical Studio Routes (\`src/lib/seoRoutes.ts\`)

- **Child PWAs**: ${childApps.map((a) => `\`${a.path}\` (${a.brandName} ${a.brandNameZh})`).join(" · ")}
- **Flagship 20 Modules**: ${studioRoutes.map((r) => `\`${r.path}\` (${r.name})`).join(" · ")}

## 4. Active Standalone Tarot Module Tree (\`src/features/tarot/\`)

${tarotTreeLines.join("\n")}

## 5. Active Serverless API Endpoints (\`src/app/api/\`)

${apiRoutes.map((r) => `- \`${r}\``).join("\n")}

## 6. Active Agent Skills & Test Suites

- **Skills (${skills.length})**: ${skills.map((s) => `\`${s}\``).join(", ")}
- **Test Suites (${testSuites.length})**: ${testSuites.map((t) => `\`scripts/tests/${t}\``).join(", ")}

## 7. Five-Layer Documentation Map (L0–L4)

- **L0 · Auto-Generated Live Snapshots (Never Hand-Edit)**: \`docs/PROJECT_STATE.generated.md\`, \`src/lib/data/kbManifest.generated.ts\`
- **L1 · AI Entry Contracts & Guardrails**: \`AGENTS.md\`, \`.agent/rules/genshu-core.md\`, \`.agent/CATALOG.md\`, \`CONTRIBUTING.md\`, \`docs/README.md\`
- **L2 · System & Module Architecture**: \`ARCHITECTURE.md\`, \`docs/AI_DEVELOPER_GUIDE.md\`, \`docs/TAROT_APP_ARCHITECTURE.md\`, \`docs/ALGORITHM_SPEC_ATLAS.md\`, \`docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md\`, \`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md\`
- **L3 · Computational & Mathematical Research (Stable)**: \`docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md\`, \`docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md\`, \`docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md\`
- **L4 · Brand, Compliance & Commercialization**: \`BRAND_CIS.md\`, \`docs/BRAND_VOICE_AND_TONE.md\`, \`docs/APP_STORE_COMPLIANCE.md\`, \`docs/BUSINESS_BLUEPRINT.md\`, \`docs/PITCH_DECK_SCRIPT.md\`, \`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md\`, \`README.md\`
`;

if (CHECK_ONLY) {
  if (!fs.existsSync(OUT_ABS)) {
    console.error(`✗ Missing ${OUT_REL}. Run: npm run docs:sync`);
    process.exit(1);
  }
  const existing = fs.readFileSync(OUT_ABS, "utf8");
  if (existing !== markdown) {
    console.error(`✗ ${OUT_REL} is out of sync with live codebase. Run: npm run docs:sync`);
    process.exit(1);
  }
  console.log(`✓ ${OUT_REL} is 100% synchronized with live codebase`);
  process.exit(0);
}

fs.writeFileSync(OUT_ABS, markdown, "utf8");
console.log(`✓ Generated ${OUT_REL} (v${pkg.version} / ${swVersion} / ${kbCount} DBs / ${apiRoutes.length} APIs / ${tarotQuizCount} Tarot Qs / ${totalStaticSitemapRoutes} Sitemap URLs)`);
