#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — Automated Project State & Multi-Doc SSOT Sync (`npm run docs:sync`)
 *
 * 1. Scans live codebase & static assets to generate `docs/PROJECT_STATE.generated.md`.
 * 2. Syncs `<!-- AUTO-SYNC:<ID>:START --> ... <!-- AUTO-SYNC:<ID>:END -->` managed
 *    baseline blocks across core living docs (`README.md`, `docs/AI_DEVELOPER_GUIDE.md`,
 *    `docs/BUSINESS_BLUEPRINT.md`, `docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`).
 * 3. Supports `--check` mode for CI / `npm run sync:audit` zero-drift enforcement.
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
const shortVer = `v${pkg.version.replace(/\.0$/, "")}`;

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
const quizDirRel = "src/features/tarot/core/quiz";
const quizDirAbs = path.join(ROOT, quizDirRel);
const quizSrcParts = [readUtf8("src/features/tarot/core/academyQuizDB.ts")];
if (fs.existsSync(quizDirAbs)) {
  for (const f of fs.readdirSync(quizDirAbs).sort()) {
    if (f.endsWith(".ts")) quizSrcParts.push(readUtf8(path.join(quizDirRel, f)));
  }
}
const quizSrc = quizSrcParts.join("\n");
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

// 5. APIs, Engines, Components, Assets, Skills & Tests
const apiRoutes = listFiles("src/app/api", (_, name) => name === "route.ts")
  .map((f) => `/api/${f.replace(/\/route\.ts$/, "")}`)
  .sort();

const engineFiles = listFiles("src/lib/engines", (f) => f.endsWith(".ts") && !f.endsWith("index.ts"));
// TarotCardCatalogPicker.tsx 為遠端孤兒檔（本機已刪、snapshot 推送無法刪遠端、無引用），
// 計數排除之，否則 CI 面板數比文件多 1 造成 Sync audit 漂移（2026-12-23 查明）。
// 2026-12-24 檢視再刪四孤兒（DestinyShareCardModal 在 common 不計面板；
// WuxingRing／LivingOneRiverPrototype／AiChartExportCard 遠端殘留同法排除，待手動刪）。
const REMOTE_ORPHAN_PANELS = new Set([
  "tarot/TarotCardCatalogPicker.tsx",
  "WuxingRing.tsx",
  "overview/AiChartExportCard.tsx",
]);
const panelFiles = listFiles(
  "src/components/panels",
  (f) => f.endsWith(".tsx") && !REMOTE_ORPHAN_PANELS.has(f),
);
const mascotSvgs = listFiles("public/mascot", (f) => !f.includes("/") && f.endsWith(".svg"));
const emblemSvgs = listFiles("public/mascot/emblems", (f) => f.endsWith(".svg"));
const tarotCards = listFiles("public/tarot", (f) => !f.includes("/") && f.endsWith(".jpg"));
const tarotAudio = listFiles("public/tarot/audio", (f) => f.endsWith(".mp3"));
const skills = listFiles("skills", (_, name) => name === "SKILL.md").map((f) => f.replace(/\/SKILL\.md$/, ""));
const testSuites = listFiles("scripts/tests", (f) => f.endsWith(".mjs"));
const mcpManifestSrc = readUtf8("src/lib/mcp/manifest.ts");
const mcpManifestBlock = (mcpManifestSrc.match(/export const MCP_TOOLS_MANIFEST[\s\S]*?\n\];/) || [""])[0];
const mcpToolCount = [...mcpManifestBlock.matchAll(/name:\s*"mingli_[^"]+"/g)].length;
const hallIconSrc = readUtf8("src/components/brand/GenshuHallIcons.tsx");
const hallMetaBlock = (hallIconSrc.match(/export const HALL_ICON_META[\s\S]*?\n\] as const;/) || [""])[0];
const hallIconCount = [...hallMetaBlock.matchAll(/id:\s*"/g)].length;

const corePublicBlock = (seoSrc.match(/export const CORE_PUBLIC_ROUTES[\s\S]*?\] as const;/) || [""])[0];
const corePublicRoutes = [...corePublicBlock.matchAll(/path:\s*"([^"]+)"/g)].length;
// Core sitemap entries: /, /brand, /onboarding, /wiki, /privacy, /terms,
// /support (=7) + CORE_PUBLIC_ROUTES. /home removed in SEO batch D (noindex launcher).
const coreRouteCount = 7 + corePublicRoutes;
// Wiki article pages (/wiki/[slug]) counted from the source DBs, mirroring
// src/lib/wikiArticles.ts: 83 patterns + 14 stars + 12 palaces + 28 mansions.
const wikiPatternCount = [...readUtf8("src/lib/data/ziwei83PatternsDB.ts").matchAll(/^\s*p\("P\d+"/gm)].length;
const palaceCanonSrc = readUtf8("src/lib/data/ziweiPalaceCanonDB.ts");
const wikiStarCount = [...palaceCanonSrc.matchAll(/starName: "[^"]+"/g)].length;
const wikiPalaceCount = [...palaceCanonSrc.matchAll(/palaceName: "[^"]+"/g)].length;
const wikiMansionCount = [...readUtf8("src/lib/data/almanacDailyGodsDB.ts").matchAll(/fullName: "[^"]+"/g)].length;
const wikiArticleCount = wikiPatternCount + wikiStarCount + wikiPalaceCount + wikiMansionCount;
const totalStaticSitemapRoutes =
  coreRouteCount + studioRoutes.length + childApps.length + tarotCards.length + wikiArticleCount;
const nextVer = (pkg.dependencies?.next || "16.5.1").replace(/^[\^~]/, "");
const reactVer = (pkg.dependencies?.react || "19.1.0").replace(/^[\^~]/, "");
const tsVer = (pkg.devDependencies?.typescript || "5.8.3").replace(/^[\^~]/, "");
const twVer = (pkg.devDependencies?.tailwindcss || "4.3.5").replace(/^[\^~]/, "");

// 6. Generate Live Project State Snapshot
const markdown = `# GENSHU · 玄樞 — Live Project State Snapshot (Auto-Generated)

> **DO NOT HAND-EDIT.** Generated automatically by \`npm run docs:sync\` (\`scripts/sync-docs.mjs\`) and enforced by \`npm run sync:audit\`.
> **AI Onboarding Step 1**: Read this file first for 100% accurate live counts, routes, APIs, and module trees, then read \`AGENTS.md\` for hard invariants and \`.agent/CATALOG.md\` for task-specific skills.

## 1. Live Ground-Truth Metrics

| Metric | Live Value | Source of Truth |
| :--- | :--- | :--- |
| **Package Version / SW Cache** | \`${pkg.version}\` (\`${shortVer}\`) / \`${swVersion}\` | \`package.json\` · \`public/sw.js\` |
| **SEO Release Timestamp** | \`${releaseLastmod}\` | \`src/lib/seoRoutes.ts\` (\`SITE_RELEASE_LASTMOD\`) |
| **Audited Classical & Narrative DBs** | **${kbCount} modules** (\`${kbSize} KB\` / \`${kbLines.toLocaleString()} lines\`) | \`src/lib/data/kbManifest.generated.ts\` |
| **Deterministic Engine Modules** | **${engineFiles.length} files** | \`src/lib/engines/**/*.ts\` |
| **Serverless API Endpoints** | **${apiRoutes.length} routes** (+ \`/auth/callback\`) | \`src/app/api/**/route.ts\` |
| **MCP JSON-RPC Tools** | **${mcpToolCount} tools** | \`src/lib/mcp/manifest.ts\` (\`MCP_TOOLS_MANIFEST\`) |
| **Canonical Studio Modules** | **${studioRoutes.length} modules** · **${hallIconCount} hall icons** | \`src/lib/seoRoutes.ts\` (\`STUDIO_ROUTES\`) · \`src/components/brand/GenshuHallIcons.tsx\` |
| **Standalone Child Apps** | **${childApps.length} PWA** (${childApps.map((a) => `\`${a.path}\``).join(", ")}) | \`src/lib/seoRoutes.ts\` (\`STANDALONE_CHILD_APPS\`) |
| **Static Tarot Card SEO Pages** | **${tarotCards.length} pages** (\`/tarot-app/cards/[cardId]\`) | \`src/app/tarot-app/cards/[cardId]/page.tsx\` |
| **Static Wiki Article Pages** | **${wikiArticleCount} pages** (\`/wiki/[slug]\`: patterns ${wikiPatternCount} + stars ${wikiStarCount} + palaces ${wikiPalaceCount} + mansions ${wikiMansionCount}) | \`src/lib/wikiArticles.ts\` |
| **Total Sitemap Public Routes** | **${totalStaticSitemapRoutes} URLs** (core ${coreRouteCount} + studio ${studioRoutes.length} + child ${childApps.length} + cards ${tarotCards.length} + wiki ${wikiArticleCount}) | \`src/app/sitemap.ts\` |
| **Tarot Academy Handcrafted Quiz** | **${tarotQuizCount} questions** · **${decanCount} Golden Dawn Decans** | \`academyQuizDB.ts\` · \`goldenDawnDecansDB.ts\` |
| **Curated Static Assets** | **${tarotCards.length}** Tarot JPGs · **${tarotAudio.length}** AI Audio MP3s · **${mascotSvgs.length}** Mascot SVGs · **${emblemSvgs.length}** Emblem SVGs | \`public/tarot/\` · \`public/mascot/\` |
| **Agent Skills & Test Suites** | **${skills.length} skills** · **5 modular test suites (37 tests) + story helper** | \`skills/*/SKILL.md\` · \`scripts/tests/*.mjs\` |

## 2. Mandatory Verification & Release Commands (\`package.json\`)

- \`npm run release\` → \`${pkg.scripts.release || "node scripts/release-bump.mjs"}\`
- \`npm run verify\` → \`${pkg.scripts.verify}\`
- \`npm run docs:sync\` → \`${pkg.scripts["docs:sync"]}\`
- \`npm run kb:audit\` → \`${pkg.scripts["kb:audit"]}\`
- \`npm run tarot:audit\` → \`${pkg.scripts["tarot:audit"]}\`
- \`npm run sync:audit\` → \`${pkg.scripts["sync:audit"]}\`
- \`npm run test:e2e\` → \`${pkg.scripts["test:e2e"]}\`

## 3. Standalone Child Apps & Canonical Studio Routes (\`src/lib/seoRoutes.ts\`)

- **Child PWAs**: ${childApps.map((a) => `\`${a.path}\` (${a.brandName} ${a.brandNameZh})`).join(" · ")}
- **Flagship ${studioRoutes.length} Modules**: ${studioRoutes.map((r) => `\`${r.path}\` (${r.name})`).join(" · ")}

## 4. Active Standalone Tarot Module Tree (\`src/features/tarot/\`)

${tarotTreeLines.join("\n")}

## 5. Active Serverless API Endpoints (\`src/app/api/\`)

${apiRoutes.map((r) => `- \`${r}\``).join("\n")}

## 6. Active Agent Skills & Test Suites

- **Skills (${skills.length})**: ${skills.map((s) => `\`${s}\``).join(", ")}
- **Test Suites (5 run + 1 helper)**: ${testSuites.map((t) => `\`scripts/tests/${t}\``).join(", ")}

## 7. Five-Layer Documentation Map (L0–L4)

- **L0 · Auto-Generated Live Snapshots (Never Hand-Edit)**: \`docs/PROJECT_STATE.generated.md\`, \`src/lib/data/kbManifest.generated.ts\`
- **L1 · AI Entry Contracts & Guardrails**: \`AGENTS.md\`, \`GEMINI.md\`, \`.cursor/rules/genshu-core.mdc\`, \`.agent/rules/genshu-core.md\`, \`.agent/CATALOG.md\`, \`docs/AGENT_ROUTING.md\`, \`CONTRIBUTING.md\`, \`docs/README.md\`
- **L2 · System & Module Architecture**: \`ARCHITECTURE.md\`, \`docs/AI_DEVELOPER_GUIDE.md\`, \`docs/TAROT_APP_ARCHITECTURE.md\`, \`docs/ALGORITHM_SPEC_ATLAS.md\`, \`docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md\`, \`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md\`, \`docs/CONTENT_AND_COPY_ARCHITECTURE.md\`, \`docs/SCORING_AND_CROSS_VERIFICATION.md\`, \`docs/API_AND_MCP_CONTRACT.md\`, \`docs/LEXICON_TAXONOMY_108.md\`, \`docs/FRONTEND_ROUTES_AND_PERSISTENCE.md\`, \`docs/TESTING_AND_BENCHMARKS.md\`, \`docs/SCORE_THRESHOLDS.md\`, \`docs/DATABASE_ROADMAP.md\`, \`docs/DEVIATIONS.md\`, \`docs/WORKFLOW_AUDIT_RAG.md\`
- **L3 · Computational & Mathematical Research (Stable)**: \`docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md\`, \`docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md\`, \`docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md\`
- **L4 · Brand, Compliance & Commercialization**: \`BRAND_CIS.md\`, \`docs/BRAND_VOICE_AND_TONE.md\`, \`docs/APP_STORE_COMPLIANCE.md\`, \`docs/BUSINESS_BLUEPRINT.md\`, \`docs/PITCH_DECK_SCRIPT.md\`, \`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md\`, \`docs/BRAND_STORY.md\`, \`docs/BRAND_ASSET_INDEX.md\`, \`docs/HERO_ASSET_MANIFEST.md\`, \`docs/AI_SHORT_VIDEO_BLUEPRINT.md\`, \`docs/SEO_CRAWLER_POLICY_AND_SUBMISSION.md\`, \`docs/LIVING_CHART_FREE_PRO_SPLIT.md\`, \`docs/TAROT_PRINT_SPEC.md\`, \`brand/README.md\`, \`README.md\`
`;

// 7. Managed AUTO-SYNC Baseline Blocks across Core Living Docs
const managedBlocks = [
  {
    file: "README.md",
    marker: "README-BASELINE",
    content: `**目前版本**：\`${shortVer}\`（\`package.json ${pkg.version}\` · SW \`${swVersion}\` · **${engineFiles.length}** 座確定性引擎 · **${kbCount}** 座已稽核原典與敘事詞庫 \`${kbSize} KB / ${kbLines.toLocaleString()} 行\` · 主站 sitemap **${totalStaticSitemapRoutes}** 個公開 SEO/GEO 路由（story 子站另計） · **${apiRoutes.length}** 支 API · **${tarotQuizCount}** 題塔羅測驗）`,
  },
  {
    file: "docs/AI_DEVELOPER_GUIDE.md",
    marker: "DEV-BASELINE",
    content: `> **Live Baseline (${shortVer} · \`package.json ${pkg.version}\` · SW \`${swVersion}\`)**: **3-Tier Top-Level Architecture (\`/\` Product Intro × \`/home\` APP Home × \`/brand\` Brand Story) + 6 Layers × ${studioRoutes.length} Canonical Studio Pages + \`/tarot-app\` + ${tarotCards.length} static \`/tarot-app/cards/[cardId]\` pages (${totalStaticSitemapRoutes} public sitemap URLs), \`/pricing\`, \`/research\`, \`/home-direction\`, \`/trust\`, \`/wiki\`, \`/onboarding\`, \`/story\`, \`/login\`, \`/auth/callback\`, \`/privacy\`, \`/terms\`, \`/support\`** ｜ **${apiRoutes.length} Serverless API Routes + \`src/proxy.ts\` (Supabase SSR Session Refresh)** ｜ **${engineFiles.length} Deterministic Engine Modules & ${panelFiles.length} Modular Panel Components** ｜ **${kbCount} Audited Knowledge DBs (\`kbManifest.generated.ts\`: \`${kbSize} KB / ${kbLines.toLocaleString()} lines\`)** ｜ **GENSHU \\| TAROT Standalone (\`src/features/tarot/\`, ${tarotCards.length} Borderless Cards, ${tarotAudio.length} AI Audio Tracks, ${tarotQuizCount}q Quiz + ${decanCount} Decans)** ｜ **${skills.length} Agent Skills & 5 Modular Test Suites (37 tests) + story helper + Playwright Smoke Suite (\`npm run test:e2e\`)**.`,
  },
  {
    file: "docs/BUSINESS_BLUEPRINT.md",
    marker: "BIZ-BASELINE",
    content: `> **對應基準**：GENSHU · 玄樞 \`${shortVer}\`（\`package.json ${pkg.version}\`｜Next.js ${nextVer} × React ${reactVer} × TypeScript ${tsVer} × Tailwind CSS ${twVer}｜**${engineFiles.length} 座確定性推演引擎**｜**${kbCount} 座已稽核古典與白話詞庫模組 ${kbSize} KB / ${kbLines.toLocaleString()} 行**｜**${panelFiles.length} 座介面面板元件**｜**${totalStaticSitemapRoutes} 個公開 SEO/GEO 路由（含 \`/tarot-app\` 與 ${tarotCards.length} 張塔羅牌典頁） × ${apiRoutes.length} 個 API 端點**｜**\`GENSHU | TAROT\` 獨立子品牌 App（\`/tarot-app\`）**｜**Supabase Auth + PostgreSQL RLS 雲端帳號底座**｜**活盤實驗室動態心理校準儀式**）  `,
  },
  {
    file: "docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md",
    marker: "ROADMAP-BASELINE",
    content: `## 1. 現行系統基準（${shortVer}）與待解瓶頸\n\n截至 \`${shortVer}\`（\`package.json ${pkg.version}\` · SW \`${swVersion}\` · ${engineFiles.length} 座引擎 · ${kbCount} 座詞庫 \`${kbSize} KB / ${kbLines.toLocaleString()} 行\` · ${totalStaticSitemapRoutes} 個公開路由 · ${apiRoutes.length} 支 API），專案已完成以下關鍵地基：`,
  },
];

function applyManagedBlock(src, marker, body) {
  const startTag = `<!-- AUTO-SYNC:${marker}:START -->`;
  const endTag = `<!-- AUTO-SYNC:${marker}:END -->`;
  const startIdx = src.indexOf(startTag);
  const endIdx = src.indexOf(endTag);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    return { ok: false, next: src, error: `Missing markers ${startTag} ... ${endTag}` };
  }
  const next = `${src.slice(0, startIdx + startTag.length)}\n${body}\n${src.slice(endIdx)}`;
  return { ok: true, next };
}

const drifted = [];
let syncedCount = 0;

// Check or write PROJECT_STATE.generated.md
if (CHECK_ONLY) {
  if (!fs.existsSync(OUT_ABS) || fs.readFileSync(OUT_ABS, "utf8") !== markdown) {
    drifted.push(OUT_REL);
  }
} else {
  fs.writeFileSync(OUT_ABS, markdown, "utf8");
  syncedCount++;
}

// Check or write all managed AUTO-SYNC blocks
for (const item of managedBlocks) {
  const abs = path.join(ROOT, item.file);
  if (!fs.existsSync(abs)) {
    drifted.push(`${item.file} (missing file)`);
    continue;
  }
  const current = fs.readFileSync(abs, "utf8");
  const res = applyManagedBlock(current, item.marker, item.content);
  if (!res.ok) {
    drifted.push(`${item.file} (${res.error})`);
    continue;
  }
  if (CHECK_ONLY) {
    if (res.next !== current) {
      drifted.push(`${item.file} [${item.marker}]`);
    }
  } else if (res.next !== current) {
    fs.writeFileSync(abs, res.next, "utf8");
    syncedCount++;
  }
}

if (CHECK_ONLY) {
  if (drifted.length > 0) {
    console.error(`✗ Out-of-sync docs detected:\n${drifted.map((d) => `  - ${d}`).join("\n")}\nRun: npm run docs:sync`);
    process.exit(1);
  }
  console.log(`✓ ${OUT_REL} + ${managedBlocks.length} AUTO-SYNC living docs are 100% synchronized (${shortVer})`);
  process.exit(0);
}

console.log(
  `✓ Synced ${OUT_REL} + ${managedBlocks.length} AUTO-SYNC docs (${shortVer} / pkg ${pkg.version} / ${swVersion} / ${kbCount} DBs / ${apiRoutes.length} APIs / ${mcpToolCount} MCP tools / ${tarotQuizCount} Tarot Qs / ${totalStaticSitemapRoutes} Sitemap URLs; ${syncedCount} files updated)`
);
