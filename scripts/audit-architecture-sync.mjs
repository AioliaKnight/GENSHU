#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — Parent–Child Architecture & SEO/GEO Sync Audit
 * Prevents future drift between Main App, Standalone Tarot Child App,
 * Sitemap, LLMs endpoints, and editorial policies.
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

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
assertIncludes("src/app/sitemap.ts", sitemap, "langAlternates", "hreflang zh-Hant + x-default via langAlternates");
assertIncludes("src/lib/seoRoutes.ts", seoRoutes, '"x-default"', "hreflang x-default in langAlternates");
assertIncludes("src/app/sitemap.ts", sitemap, "TAROT_CARD_CONTENT_LASTMOD", "tarot card content lastmod tier");
assertIncludes("src/app/sitemap.ts", sitemap, "WIKI_ARTICLE_CONTENT_LASTMOD", "wiki article content lastmod tier");
assertIncludes("src/app/sitemap.ts", sitemap, "LEGAL_CONTENT_LASTMOD", "legal content lastmod tier");
if (seoRoutes.includes('"zh-TW":') || sitemap.includes('"zh-TW":')) {
  errors.push("[SYNC] redundant zh-TW hreflang entry reintroduced (single-language site: zh-Hant + x-default only)");
}
assertIncludes("src/app/sitemap.ts", sitemap, '"/wiki"', "/wiki sitemap entry");
assertIncludes("src/app/sitemap.ts", sitemap, "CORE_PUBLIC_ROUTES", "core public routes (incl. /pricing) in sitemap");
assertIncludes("src/app/sitemap.ts", sitemap, "WIKI_ARTICLES", "wiki article pages in sitemap");

const wikiArticlePage = readText("src/app/wiki/[slug]/page.tsx");
assertIncludes("src/app/wiki/[slug]/page.tsx", wikiArticlePage, "generateStaticParams", "wiki article static params");
assertIncludes("src/app/wiki/[slug]/page.tsx", wikiArticlePage, "export const dynamicParams = false", "wiki article dynamicParams=false guard");
assertIncludes("src/app/wiki/[slug]/page.tsx", wikiArticlePage, "FAQPage", "wiki article FAQ JSON-LD");
const wikiIndexPage = readText("src/app/wiki/page.tsx");
assertIncludes("src/app/wiki/page.tsx", wikiIndexPage, "WIKI_ARTICLE_GROUPS", "wiki index links to article pages");

const robots = readText("src/app/robots.ts");
assertIncludes("src/app/robots.ts", robots, '"/api/mcp"', "MCP crawler allow rule");
assertIncludes("src/app/robots.ts", robots, '"/auth/"', "/auth/ disallow rule");
// AI crawler policy (batch D): citation allowed, training disallowed.
for (const bot of ["OAI-SearchBot", "PerplexityBot", "Claude-SearchBot", "Applebot"]) {
  assertIncludes("src/app/robots.ts", robots, `"${bot}"`, `${bot} citation crawler listed`);
}
for (const bot of ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"]) {
  assertIncludes("src/app/robots.ts", robots, `"${bot}"`, `${bot} training crawler listed`);
}
assertIncludes("src/app/robots.ts", robots, "AI_TRAINING_CRAWLERS", "training crawler group");
if (sitemap.includes('"/home"')) {
  errors.push("[SYNC] /home must stay out of sitemap (noindex PWA launcher, batch D)");
}
const homePage = readText("src/app/home/page.tsx");
assertIncludes("src/app/home/page.tsx", homePage, "index: false", "/home noindex");
assertIncludes("src/app/home/page.tsx", homePage, "follow: true", "/home follow");

const llms = readText("src/app/llms.txt/route.ts");
assertIncludes("src/app/llms.txt/route.ts", llms, "STANDALONE_CHILD_APPS", "child app registry in llms.txt");
assertIncludes("src/app/llms.txt/route.ts", llms, "SITE_URL", "SSOT SITE_URL in llms.txt");
assertIncludes("src/app/llms.txt/route.ts", llms, "/wiki", "/wiki in llms.txt");
assertIncludes("src/app/llms.txt/route.ts", llms, "/.well-known/mcp.json", "MCP discovery manifest in llms.txt");

const llmsFull = readText("src/app/llms-full.txt/route.ts");
assertIncludes("src/app/llms-full.txt/route.ts", llmsFull, "STANDALONE_CHILD_APPS", "child app registry in llms-full.txt");
assertIncludes("src/app/llms-full.txt/route.ts", llmsFull, "TAROT_78_DECK", "78-card index in llms-full.txt");
assertIncludes("src/app/llms-full.txt/route.ts", llmsFull, "WIKI_ARTICLES", "wiki article directory in llms-full.txt");
assertIncludes("src/app/llms.txt/route.ts", llms, "WIKI_ARTICLES", "wiki article pages in llms.txt");

// 2. Verify Tarot App SEO & 78-Card Static Pages
const tarotPage = readText("src/app/tarot-app/page.tsx");
assertIncludes("src/app/tarot-app/page.tsx", tarotPage, "buildTarotAppJsonLd", "Tarot App JSON-LD");
assertIncludes("src/app/tarot-app/page.tsx", tarotPage, "canonical", "Tarot App canonical URL");
readText("src/app/tarot-app/opengraph-image.tsx");

const cardPage = readText("src/app/tarot-app/cards/[cardId]/page.tsx");
assertIncludes("src/app/tarot-app/cards/[cardId]/page.tsx", cardPage, "generateStaticParams", "78-card static params");
assertIncludes("src/app/tarot-app/cards/[cardId]/page.tsx", cardPage, "buildTarotCardJsonLd", "Card JSON-LD");
assertIncludes("src/app/tarot-app/cards/[cardId]/page.tsx", cardPage, "export const dynamicParams = false", "Card static dynamicParams=false guard");
const proxySrc = readText("src/proxy.ts");
assertIncludes("src/proxy.ts", proxySrc, "sitemap\\\\.xml", "Proxy matcher excludes sitemap.xml");
assertIncludes("src/proxy.ts", proxySrc, "llms\\\\.txt", "Proxy matcher excludes llms.txt");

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


// 5. Verify Core Internal Documentation Alignment (Zero Doc-Drift)
const coreDocsToAudit = [
  "README.md",
  "AGENTS.md",
  "GEMINI.md",
  "ARCHITECTURE.md",
  "CONTRIBUTING.md",
  "BRAND_CIS.md",
  ".agent/rules/genshu-core.md",
  ".agent/workflows/ship-feature.md",
  "skills/mingli-unified/SKILL.md",
  "docs/README.md",
  "docs/AI_DEVELOPER_GUIDE.md",
  "docs/AGENT_ROUTING.md",
  "docs/APP_STORE_COMPLIANCE.md",
  "docs/BUSINESS_BLUEPRINT.md",
  "docs/PITCH_DECK_SCRIPT.md",
  "docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md",
  "docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md",
  "docs/API_AND_MCP_CONTRACT.md",
  "docs/ALGORITHM_SPEC_ATLAS.md",
  "docs/TESTING_AND_BENCHMARKS.md",
  "docs/FRONTEND_ROUTES_AND_PERSISTENCE.md",
  "docs/CONTENT_AND_COPY_ARCHITECTURE.md",
  "docs/SCORE_THRESHOLDS.md",
  "docs/BRAND_VOICE_AND_TONE.md",
  "docs/BRAND_STORY.md",
  ".agent/CATALOG.md",
  "skills/cis-editorial-design/SKILL.md",
  "skills/svg-craft/SKILL.md",
  "skills/metaphysics-algorithms/SKILL.md",
  "skills/geo-mcp-and-pwa/SKILL.md",
  "skills/playwright-e2e-and-tdd/SKILL.md",
  "skills/design-engineering-motion/SKILL.md",
  "skills/mobile-ux-and-a11y/SKILL.md",
  "src/components/AGENTS.md",
  "src/app/api/AGENTS.md",
  "src/lib/engines/AGENTS.md",
];
const staleDocPatterns = [
  { re: /107 座|107 classical/, label: "stale 107 DB count (use live manifest count >= 108)" },
  { re: /102 題|112 題|112q|112-question/, label: "stale Tarot quiz count (should be 132)" },
  { re: /12 套專案工作流 Skill|12 套 Skill/, label: "stale 12 Skill count (should be 15)" },
  { re: /4 套模組化測試/, label: "stale 4 test suites count (should be 5)" },
  { re: /九工具|9 tools|nine MCP/, label: "stale MCP tool count (should be 11)" },
  { re: /101 座/, label: "stale 101 engine count (use L0 snapshot)" },
  { re: /66 classical DB/, label: "stale 66 classical DB count (use live manifest count >= 108)" },
  { re: /all 4 engine\/guard suites/, label: "stale 4 engine/guard suites (should be 5)" },
  { re: /sitemap\.ts` emitting `zh-Hant`, `zh-TW`/, label: "stale sitemap hreflang (zh-Hant + x-default only)" },
];
for (const docPath of coreDocsToAudit) {
  const txt = readText(docPath);
  for (const { re, label } of staleDocPatterns) {
    if (re.test(txt)) errors.push(`[DOC-DRIFT] ${docPath} contains ${label}`);
  }
}
const tarotArchDoc = readText("docs/TAROT_APP_ARCHITECTURE.md");
if (/├── CustomSpreadStudio\.tsx|├── FreeformTabletopStudio\.tsx/.test(tarotArchDoc)) {
  errors.push("[DOC-DRIFT] docs/TAROT_APP_ARCHITECTURE.md active directory tree still lists deleted studios");
}
assertIncludes("AGENTS.md", readText("AGENTS.md"), "sync:audit", "sync:audit in AGENTS.md");
assertIncludes("docs/README.md", readText("docs/README.md"), "sync:audit", "sync:audit in docs/README.md");
assertIncludes("docs/README.md", readText("docs/README.md"), "STANDALONE_CHILD_APPS", "STANDALONE_CHILD_APPS in docs/README.md");
assertIncludes("docs/AGENT_ROUTING.md", readText("docs/AGENT_ROUTING.md"), "hecanCounterEvidenceEngine", "hecan engine in AGENT_ROUTING");
assertIncludes("docs/AGENT_ROUTING.md", readText("docs/AGENT_ROUTING.md"), "crossVerificationEngine", "cross-verification engine in AGENT_ROUTING");
assertIncludes("docs/AGENT_ROUTING.md", readText("docs/AGENT_ROUTING.md"), "schoolConflictGraphEngine", "school-conflict engine in AGENT_ROUTING");
assertIncludes("docs/README.md", readText("docs/README.md"), "十一工具", "11 MCP tools in docs/README.md");
assertIncludes("docs/API_AND_MCP_CONTRACT.md", readText("docs/API_AND_MCP_CONTRACT.md"), "十一個 MCP 工具", "11 MCP tools in API contract");
assertIncludes("docs/API_AND_MCP_CONTRACT.md", readText("docs/API_AND_MCP_CONTRACT.md"), "mingli_ziwei_stress_heatmap", "heatmap MCP tool in API contract");
assertIncludes("docs/API_AND_MCP_CONTRACT.md", readText("docs/API_AND_MCP_CONTRACT.md"), "mingli_pattern_catalog", "pattern catalog MCP tool in API contract");
assertIncludes("docs/ALGORITHM_SPEC_ATLAS.md", readText("docs/ALGORITHM_SPEC_ATLAS.md"), "ziweiStressHeatmapEngine.ts", "heatmap engine in algorithm atlas");
assertIncludes("BRAND_CIS.md", readText("BRAND_CIS.md"), "--accent-gold-ornament", "ornament gold token in BRAND_CIS");
assertIncludes("BRAND_CIS.md", readText("BRAND_CIS.md"), "GenshuHallIcons.tsx", "20-hall V3 icons in BRAND_CIS");
assertIncludes("BRAND_CIS.md", readText("BRAND_CIS.md"), "GenshuMotion.tsx", "Motion VI component in BRAND_CIS");
assertIncludes("src/lib/mcp/manifest.ts", readText("src/lib/mcp/manifest.ts"), "mingli_ziwei_stress_heatmap", "heatmap tool in MCP manifest");
assertIncludes("docs/PROJECT_STATE.generated.md", readText("docs/PROJECT_STATE.generated.md"), "MCP JSON-RPC Tools", "MCP tool count in L0 snapshot");
assertIncludes("docs/CODEBASE_MAP.generated.md", readText("docs/CODEBASE_MAP.generated.md"), "DO NOT HAND-EDIT", "generated map header");
assertIncludes("docs/CODEBASE_MAP.generated.md", readText("docs/CODEBASE_MAP.generated.md"), "npm run map:sync", "map regenerate instruction");

const mapCheck = spawnSync(process.execPath, [path.join(ROOT, "scripts/gen-codebase-map.mjs"), "--check"], {
  cwd: ROOT,
  encoding: "utf8",
});
if (mapCheck.status !== 0) {
  errors.push("[MAP-SYNC] docs/CODEBASE_MAP.generated.md is out of sync (run: npm run map:sync)");
}

function assertMarkdownLinks(relPath) {
  const absMd = path.join(ROOT, relPath);
  if (!fs.existsSync(absMd)) {
    errors.push(`Missing required file: ${relPath}`);
    return;
  }
  const txt = fs.readFileSync(absMd, "utf8");
  const linkRe = /\[[^\]]+\]\(([^)]+)\)/g;
  for (const m of txt.matchAll(linkRe)) {
    const raw = m[1].trim();
    if (/^(https?:|mailto:|#)/.test(raw)) continue;
    const clean = raw.split("#")[0].split("?")[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(absMd), clean);
    if (!fs.existsSync(target)) {
      errors.push(`[BROKEN-LINK] ${relPath} -> ${raw}`);
    }
  }
}
for (const rel of ["AGENTS.md", "GEMINI.md", "docs/README.md", "docs/AGENT_ROUTING.md"]) {
  assertMarkdownLinks(rel);
}


// 6. Verify Auto-Generated Live Project State Snapshot & Zero Broken Markdown Links
const docsCheck = spawnSync(process.execPath, [path.join(ROOT, "scripts/sync-docs.mjs"), "--check"], {
  cwd: ROOT,
  encoding: "utf8",
});
if (docsCheck.status !== 0) {
  errors.push(`[DOCS-SYNC] PROJECT_STATE.generated.md or AUTO-SYNC living docs are out of sync (run: npm run docs:sync)`);
}

function walkMarkdown(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git" || entry.name === "archive") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkMarkdown(full));
    else if (entry.name.endsWith(".md") && entry.name !== "CHANGELOG.md") results.push(full);
  }
  return results;
}
const mdLinkRe = /\[[^\]]+\]\(([^)]+)\)/g;
for (const absMd of walkMarkdown(ROOT)) {
  const relMd = path.relative(ROOT, absMd);
  const txt = fs.readFileSync(absMd, "utf8");
  for (const m of txt.matchAll(mdLinkRe)) {
    const raw = m[1].trim();
    if (/^(https?:|mailto:|#)/.test(raw)) continue;
    const clean = raw.split("#")[0].split("?")[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(absMd), clean);
    if (!fs.existsSync(target)) {
      errors.push(`[BROKEN-LINK] ${relMd} -> ${raw}`);
    }
  }
}

// 6b. Zero-Orphan Active Doc Guard: every active docs/*.md must be indexed in docs/README.md
const docsReadmeTxt = readText("docs/README.md");
for (const entry of fs.readdirSync(path.join(ROOT, "docs"), { withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".md") || entry.name === "README.md") continue;
  if (!docsReadmeTxt.includes(entry.name)) {
    errors.push(`[DOC-ORPHAN] docs/${entry.name} is not indexed in docs/README.md`);
  }
}


// 7. Verify Skills Frontmatter, .agent/CATALOG.md Parity & Nested AGENTS.md Contracts
const catalogTxt = readText(".agent/CATALOG.md");
const skillsDir = path.join(ROOT, "skills");
if (fs.existsSync(skillsDir)) {
  for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillName = entry.name;
    const skillRel = `skills/${skillName}/SKILL.md`;
    const skillTxt = readText(skillRel);
    if (!/^---\n[\s\S]*?name:\s*.+[\s\S]*?description:\s*.+[\s\S]*?---/m.test(skillTxt)) {
      errors.push(`[SKILL] ${skillRel} missing valid YAML frontmatter (name + description)`);
    }
    if (!catalogTxt.includes(`skills/${skillName}/SKILL.md`)) {
      errors.push(`[SKILL] ${skillRel} is not indexed in .agent/CATALOG.md`);
    }
  }
}
const nestedAgentContracts = [
  "src/lib/data/AGENTS.md",
  "src/lib/utils/AGENTS.md",
  "src/lib/engines/AGENTS.md",
  "src/lib/renderers/AGENTS.md",
  "src/components/AGENTS.md",
  "src/app/api/AGENTS.md",
  "src/features/tarot/AGENTS.md",
];
for (const nestedAgents of nestedAgentContracts) {
  readText(nestedAgents);
}

// 8. Vendor-neutral agent entrypoints (AGENTS.md SSOT + thin Gemini/Cursor pointers)
const agentsTxt = readText("AGENTS.md");
const geminiTxt = readText("GEMINI.md");
const cursorRuleTxt = readText(".cursor/rules/genshu-core.mdc");
assertIncludes("AGENTS.md", agentsTxt, "GEMINI.md", "Gemini pointer in AGENTS.md");
assertIncludes("AGENTS.md", agentsTxt, ".cursor/rules/genshu-core.mdc", "Cursor pointer in AGENTS.md");
assertIncludes("AGENTS.md", agentsTxt, "docs/AGENT_ROUTING.md", "task routing in AGENTS.md");
assertIncludes("GEMINI.md", geminiTxt, "AGENTS.md", "AGENTS.md SSOT in GEMINI.md");
assertIncludes("GEMINI.md", geminiTxt, "docs/AGENT_ROUTING.md", "task routing in GEMINI.md");
assertIncludes("GEMINI.md", geminiTxt, "docs/CODEBASE_MAP.generated.md", "codebase map in GEMINI.md");
assertIncludes("GEMINI.md", geminiTxt, "docs/PROJECT_STATE.generated.md", "L0 snapshot in GEMINI.md");
for (const nestedAgents of nestedAgentContracts) {
  assertIncludes("GEMINI.md", geminiTxt, nestedAgents, `${nestedAgents} in GEMINI.md`);
}
assertIncludes(".cursor/rules/genshu-core.mdc", cursorRuleTxt, "AGENTS.md", "AGENTS.md SSOT in Cursor rules");
assertIncludes(".cursor/rules/genshu-core.mdc", cursorRuleTxt, "GEMINI.md", "Gemini pointer in Cursor rules");
assertIncludes("docs/AGENT_ROUTING.md", readText("docs/AGENT_ROUTING.md"), "GEMINI.md", "Gemini pointer in AGENT_ROUTING");
assertIncludes("docs/README.md", readText("docs/README.md"), "GEMINI.md", "Gemini pointer in docs/README.md");

// 9. Dedicated L2 specs, panel filename truth, and dead ReadingLensToggle guard
const dedicatedL2Specs = [
  "docs/CONTENT_AND_COPY_ARCHITECTURE.md",
  "docs/SCORING_AND_CROSS_VERIFICATION.md",
  "docs/API_AND_MCP_CONTRACT.md",
  "docs/LEXICON_TAXONOMY_108.md",
  "docs/FRONTEND_ROUTES_AND_PERSISTENCE.md",
  "docs/TESTING_AND_BENCHMARKS.md",
];
for (const spec of dedicatedL2Specs) {
  readText(spec);
  assertMarkdownLinks(spec);
  assertIncludes("docs/README.md", readText("docs/README.md"), spec.replace("docs/", "./"), `${spec} registered in docs/README.md`);
  assertIncludes("docs/AGENT_ROUTING.md", readText("docs/AGENT_ROUTING.md"), spec.replace("docs/", "./"), `${spec} registered in docs/AGENT_ROUTING.md`);
}

const aiGuide = readText("docs/AI_DEVELOPER_GUIDE.md");
const section2 = (aiGuide.split("## 2. Six-Layer")[1] || "").split("## 3.")[0] || "";
const panelNameRe = /`([A-Za-z0-9_./-]+\.tsx)`/g;
function findComponentFile(fileName) {
  const roots = ["src/components/panels", "src/components"];
  for (const root of roots) {
    const direct = path.join(ROOT, root, fileName);
    if (fs.existsSync(direct)) return direct;
  }
  const base = path.basename(fileName);
  const stack = [path.join(ROOT, "src/components")];
  while (stack.length) {
    const dir = stack.pop();
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.name === base) return full;
    }
  }
  return null;
}
for (const m of section2.matchAll(panelNameRe)) {
  const name = m[1];
  if (name.includes("*")) continue;
  if (!findComponentFile(name)) {
    errors.push(`[DOC-DRIFT] docs/AI_DEVELOPER_GUIDE.md §2 references missing panel ${name}`);
  }
}

function walkActiveMarkdown(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git" || entry.name === "archive") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkActiveMarkdown(full));
    else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdc")) results.push(full);
  }
  return results;
}
for (const absMd of walkActiveMarkdown(ROOT)) {
  const relMd = path.relative(ROOT, absMd);
  const txt = fs.readFileSync(absMd, "utf8");
  if (txt.includes("ReadingLensToggle.tsx")) {
    errors.push(`[DOC-DRIFT] ${relMd} still references deleted ReadingLensToggle.tsx`);
  }
}

const retiredClaudeEntrypoint = ["CLAUDE", "md"].join(".");
if (fs.existsSync(path.join(ROOT, retiredClaudeEntrypoint))) {
  errors.push("[ENTRYPOINT] Retired Claude-specific root entry file must be removed; use vendor-neutral AGENTS.md");
}

function walkActiveTextFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git" || entry.name === "archive") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkActiveTextFiles(full));
    else if (/\.(md|mdc|mjs|js|ts|tsx|json|yml|yaml)$/.test(entry.name)) results.push(full);
  }
  return results;
}
for (const absFile of walkActiveTextFiles(ROOT)) {
  const relFile = path.relative(ROOT, absFile);
  const txt = fs.readFileSync(absFile, "utf8");
  if (txt.includes(retiredClaudeEntrypoint)) {
    errors.push(`[ENTRYPOINT] ${relFile} still references the retired Claude-specific entry file`);
  }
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
console.log("✓ Core internal documentation alignment (Zero Doc-Drift) verified");
console.log("✓ Live PROJECT_STATE.generated.md + 4 AUTO-SYNC living docs & zero broken Markdown links verified");
console.log("✓ CODEBASE_MAP.generated.md sync + AGENTS/README/AGENT_ROUTING internal links verified");
console.log("✓ Skills frontmatter, .agent/CATALOG.md parity & nested AGENTS.md contracts verified");
console.log("✓ Vendor-neutral AGENTS.md + GEMINI.md + Cursor pointer entrypoints verified");
console.log("✓ Dedicated L2 specs, AI guide panel filenames & ReadingLensToggle dead-ref guard verified");
console.log("=== ARCHITECTURE SYNC AUDIT PASSED ===");
