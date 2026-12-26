#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — Deterministic codebase map (`npm run map:sync` / `map:check`)
 * Never hand-edit `docs/CODEBASE_MAP.generated.md`.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_REL = "docs/CODEBASE_MAP.generated.md";
const OUT_ABS = path.join(ROOT, OUT_REL);
const CHECK_ONLY = process.argv.includes("--check");
const LINE_FLAG = 1500;

const LAYERS = [
  { id: "utils", title: "Layer · `src/lib/utils`", dir: "src/lib/utils", exts: [".ts"] },
  { id: "engines", title: "Layer · `src/lib/engines`", dir: "src/lib/engines", exts: [".ts"] },
  { id: "renderers", title: "Layer · `src/lib/renderers`", dir: "src/lib/renderers", exts: [".ts"] },
  { id: "panels", title: "Layer · `src/components/panels`", dir: "src/components/panels", exts: [".tsx", ".ts"] },
  { id: "tarot", title: "Layer · `src/features/tarot`", dir: "src/features/tarot", exts: [".ts", ".tsx"] },
  { id: "story", title: "Layer · `src/features/story`", dir: "src/features/story", exts: [".ts", ".tsx"] },
  { id: "api", title: "Layer · `src/app/api`", dir: "src/app/api", exts: [".ts"] },
  { id: "scripts", title: "Layer · `scripts`", dir: "scripts", exts: [".mjs", ".js", ".py"] },
];

const SCRIPT_META = {
  rag: { purpose: "BM25 檢索 docs／證據，回傳 file:line", env: "否", gate: "開工前置" },
  "docs:sync": { purpose: "重產 PROJECT_STATE 與 AUTO-SYNC 區塊", env: "否", gate: "文件同步" },
  "docs:check": { purpose: "檢查 L0 快照與 AUTO-SYNC 零漂移", env: "否", gate: "docs:check / sync:audit" },
  "map:sync": { purpose: "重產 CODEBASE_MAP.generated.md", env: "否", gate: "地圖同步" },
  "map:check": { purpose: "檢查程式地圖零漂移", env: "否", gate: "sync:audit" },
  "kb:audit": { purpose: "離線稽核典籍模組與條目", env: "否", gate: "verify / verify:fast" },
  "kb:sync": { purpose: "線上同步 GitHub 研究目錄與 manifest", env: "是（GITHUB_TOKEN 或 gh auth）", gate: "詞庫維運" },
  "tarot:audit": { purpose: "塔羅實踐庫、旬度與題庫稽核", env: "否", gate: "verify / verify:fast" },
  "sync:audit": { purpose: "母子站 SSOT、文件連結、程式地圖對帳", env: "否", gate: "verify / verify:fast" },
  "design:audit": { purpose: "設計 token 漂移稽核", env: "否", gate: "verify / verify:fast" },
  "test:engines": { purpose: "5 套引擎／架構／黃金壓測", env: "否", gate: "verify" },
  typecheck: { purpose: "tsc --noEmit", env: "否", gate: "verify / verify:fast" },
  "verify:fast": { purpose: "文件／文案批：audits + typecheck", env: "否", gate: "文件批閘門" },
  verify: { purpose: "引擎／資料批完整驗證", env: "否", gate: "引擎批閘門" },
  build: { purpose: "Next.js 正式建置與靜態路由", env: "否", gate: "gate" },
  "test:e2e": { purpose: "Playwright 全路由雙裝置雙主題", env: "否（需已 build）", gate: "gate" },
  gate: { purpose: "verify + build + test:e2e", env: "否", gate: "視覺／路由批" },
  release: { purpose: "遞增版號並 docs:sync", env: "否", gate: "發版" },
  "brand:generate": { purpose: "產生品牌 SVG 資產", env: "否", gate: "品牌資產" },
  "brand:check": { purpose: "檢查品牌資產是否漂移", env: "否", gate: "品牌資產" },
  "brand:png": { purpose: "重建品牌 PNG（不入庫）", env: "否", gate: "品牌資產" },
  lint: { purpose: "Next.js lint", env: "否", gate: "可選" },
  dev: { purpose: "本機開發伺服器", env: "否", gate: "本機" },
  start: { purpose: "啟動正式伺服器", env: "否", gate: "本機" },
};

function listFiles(relDir, exts) {
  const full = path.join(ROOT, relDir);
  if (!fs.existsSync(full)) return [];
  const results = [];
  function walk(dir, prefix) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const nextRel = prefix ? `${prefix}/${entry.name}` : entry.name;
      const nextFull = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(nextFull, nextRel);
      else if (exts.some((ext) => entry.name.endsWith(ext))) results.push(`${relDir}/${nextRel}`.replace(/\\/g, "/"));
    }
  }
  walk(full, "");
  return results;
}

function readUtf8(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

function lineCount(rel) {
  const txt = readUtf8(rel);
  if (!txt) return 0;
  return txt.split(/\n/).length - (txt.endsWith("\n") ? 1 : 0);
}

function isShim(rel, txt) {
  if (!rel.startsWith("src/lib/engines/") || rel.includes("/living-chart/")) return false;
  const body = txt
    .split("\n")
    .map((ln) => ln.trim())
    .filter((ln) => ln && !ln.startsWith("//") && !ln.startsWith("*") && !ln.startsWith("/*"));
  return (
    body.length <= 3 &&
    /export \* from ["'](\.\/living-chart\/|\.\.\/renderers\/)/.test(txt)
  );
}

function walkSourceFiles() {
  const roots = ["src", "scripts"];
  const files = [];
  function walk(rel) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) return;
    for (const entry of fs.readdirSync(full, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const next = `${rel}/${entry.name}`.replace(/\\/g, "/");
      if (entry.isDirectory()) {
        if (entry.name === "node_modules" || entry.name === ".next") continue;
        walk(next);
      } else if (/\.(ts|tsx|mjs|js)$/.test(entry.name)) {
        files.push(next);
      }
    }
  }
  for (const r of roots) walk(r);
  return files;
}

function resolveImport(fromRel, spec) {
  if (spec.startsWith("@/")) return `src/${spec.slice(2)}`;
  if (spec.startsWith(".")) {
    const base = path.posix.normalize(path.posix.join(path.posix.dirname(fromRel), spec));
    return base;
  }
  return null;
}

function stripExt(p) {
  return p.replace(/\.(ts|tsx|mjs|js)$/, "");
}

function collectImportIndex(sourceFiles) {
  const importers = new Map();
  const importRe = /(?:from\s+|import\s*\(\s*)['"]([^'"]+)['"]/g;
  for (const rel of sourceFiles) {
    const txt = readUtf8(rel);
    for (const m of txt.matchAll(importRe)) {
      const resolved = resolveImport(rel, m[1]);
      if (!resolved) continue;
      const keys = new Set([resolved, stripExt(resolved), `${stripExt(resolved)}.ts`, `${stripExt(resolved)}.tsx`]);
      for (const key of keys) {
        if (!importers.has(key)) importers.set(key, new Set());
        importers.get(key).add(rel);
      }
    }
  }
  return importers;
}

function importersOf(index, rel) {
  const keys = [rel, stripExt(rel)];
  const set = new Set();
  for (const key of keys) {
    const found = index.get(key);
    if (found) for (const item of found) if (item !== rel) set.add(item);
  }
  return [...set].sort((a, b) => a.localeCompare(b));
}

function relatedSurface(rel, importerList) {
  if (rel.startsWith("src/app/api/") && rel.endsWith("/route.ts")) {
    return `\`/api/${rel.slice("src/app/api/".length, -"/route.ts".length)}\``;
  }
  const hits = importerList.filter(
    (p) =>
      p.startsWith("src/app/") ||
      p.includes("StudioAppClient") ||
      p.startsWith("src/components/panels/") ||
      p.startsWith("src/features/tarot/"),
  );
  return hits.slice(0, 4).map((p) => `\`${p}\``).join(", ") || "—";
}

function relatedTests(rel, testFiles) {
  const base = path.posix.basename(rel).replace(/\.(ts|tsx|mjs|js|py)$/, "");
  if (base === "index" || base === "route" || base.length < 4) return "—";
  const hits = [];
  for (const t of testFiles) {
    const txt = readUtf8(t);
    if (txt.includes(base)) hits.push(t);
  }
  return hits.map((t) => `\`${t}\``).join(", ") || "—";
}

function mdEscape(s) {
  return String(s).replace(/\|/g, "\\|");
}

function generate() {
  const sourceFiles = walkSourceFiles();
  const importIndex = collectImportIndex(sourceFiles);
  const testFiles = listFiles("scripts/tests", [".mjs"]);
  const pkg = JSON.parse(readUtf8("package.json"));

  const layerFiles = [];
  for (const layer of LAYERS) {
    for (const rel of listFiles(layer.dir, layer.exts)) {
      layerFiles.push({ layer, rel });
    }
  }

  const shims = [];
  const oversized = [];
  for (const rel of sourceFiles) {
    if (!rel.startsWith("src/") && !rel.startsWith("scripts/")) continue;
    const txt = readUtf8(rel);
    const lines = lineCount(rel);
    if (isShim(rel, txt)) shims.push(rel);
    if (lines > LINE_FLAG && !rel.startsWith("src/lib/data/")) oversized.push({ rel, lines });
  }
  shims.sort((a, b) => a.localeCompare(b));
  oversized.sort((a, b) => a.rel.localeCompare(b.rel));

  const extraOversized = [];
  function walkAll(relDir) {
    const full = path.join(ROOT, relDir);
    if (!fs.existsSync(full)) return;
    for (const entry of fs.readdirSync(full, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const next = `${relDir}/${entry.name}`.replace(/\\/g, "/");
      if (entry.isDirectory()) {
        if (["node_modules", ".next", ".git"].includes(entry.name)) continue;
        walkAll(next);
      } else if (/\.(ts|tsx|mjs|js|css)$/.test(entry.name) && !next.startsWith("src/lib/data/")) {
        const lines = lineCount(next);
        if (lines > LINE_FLAG && !oversized.some((x) => x.rel === next)) extraOversized.push({ rel: next, lines });
      }
    }
  }
  walkAll("src");
  walkAll("scripts");
  const allOversized = [...oversized, ...extraOversized].sort((a, b) => a.rel.localeCompare(b.rel));

  const lines = [];
  lines.push("# GENSHU · 玄樞 — Codebase Map (Auto-Generated)");
  lines.push("");
  lines.push("> **DO NOT HAND-EDIT.** Generated automatically by `npm run map:sync` (`scripts/gen-codebase-map.mjs`) and enforced by `npm run map:check` / `npm run sync:audit`.");
  lines.push("> Agents: never edit a compatibility re-export shim; open the real `living-chart/` or `renderers/` module. Files marked `>1500L` must be filtered with a short script before loading (`skills/context-mode-hygiene/SKILL.md`).");
  lines.push("");
  lines.push("## 1. Compatibility re-export shims (do not edit)");
  lines.push("");
  lines.push(`Detected **${shims.length}** forwarding files under \`src/lib/engines/\`. Edit the destination module, not the shim.`);
  lines.push("");
  lines.push("| Shim | Forwards to |");
  lines.push("| :--- | :--- |");
  for (const rel of shims) {
    const txt = readUtf8(rel);
    const dest = (txt.match(/export \* from ["']([^"']+)["']/) || [])[1] || "?";
    const resolved = dest.startsWith(".")
      ? path.posix.normalize(path.posix.join(path.posix.dirname(rel), dest)) + (dest.endsWith(".ts") ? "" : ".ts")
      : dest;
    lines.push(`| \`${rel}\` | \`${resolved}\` |`);
  }
  lines.push("");
  lines.push("## 2. Non-data files > 1,500 lines (`>1500L`)");
  lines.push("");
  lines.push("These files exceed the context-hygiene floor. Do not dump them raw.");
  lines.push("");
  lines.push("| File | Lines |");
  lines.push("| :--- | ---: |");
  for (const item of allOversized) {
    lines.push(`| \`${item.rel}\` | ${item.lines} |`);
  }
  lines.push("");

  let section = 3;
  for (const layer of LAYERS) {
    const files = layerFiles.filter((f) => f.layer.id === layer.id).map((f) => f.rel);
    lines.push(`## ${section}. ${layer.title} (${files.length})`);
    lines.push("");
    lines.push("| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |");
    lines.push("| :--- | ---: | :--- | ---: | :--- | :--- | :--- |");
    for (const rel of files) {
      const txt = readUtf8(rel);
      const n = lineCount(rel);
      const flags = [];
      if (isShim(rel, txt)) flags.push("shim");
      if (n > LINE_FLAG && !rel.startsWith("src/lib/data/")) flags.push(">1500L");
      const importers = importersOf(importIndex, rel);
      const callers = importers.slice(0, 4).map((p) => `\`${p}\``).join(", ") || "—";
      lines.push(
        `| \`${rel}\` | ${n} | ${flags.join(", ") || "—"} | ${importers.length} | ${mdEscape(callers)} | ${mdEscape(relatedSurface(rel, importers))} | ${mdEscape(relatedTests(rel, testFiles))} |`,
      );
    }
    lines.push("");
    section += 1;
  }

  lines.push(`## ${section}. npm scripts reference matrix`);
  lines.push("");
  lines.push("| Command | Purpose | Token / env? | Gate |");
  lines.push("| :--- | :--- | :--- | :--- |");
  for (const name of Object.keys(pkg.scripts || {}).sort((a, b) => a.localeCompare(b))) {
    const meta = SCRIPT_META[name] || { purpose: pkg.scripts[name], env: "否", gate: "見 package.json" };
    lines.push(`| \`npm run ${name}\` | ${meta.purpose} | ${meta.env} | ${meta.gate} |`);
  }
  lines.push("");
  return `${lines.join("\n")}\n`;
}

const markdown = generate();

if (CHECK_ONLY) {
  if (!fs.existsSync(OUT_ABS) || fs.readFileSync(OUT_ABS, "utf8") !== markdown) {
    console.error(`✗ ${OUT_REL} is out of sync. Run: npm run map:sync`);
    process.exit(1);
  }
  console.log(`✓ ${OUT_REL} is 100% synchronized`);
  process.exit(0);
}

fs.writeFileSync(OUT_ABS, markdown, "utf8");
console.log(`✓ Wrote ${OUT_REL} (${shimsSafeCount(markdown)} shim rows scanned)`);

function shimsSafeCount(md) {
  const m = md.match(/Detected \*\*(\d+)\*\* forwarding files/);
  return m ? m[1] : "?";
}
