#!/usr/bin/env node
/**
 * GENSHU RAG retrieval layer (`npm run rag -- "關鍵詞"`)
 * 先檢索再動手: BM25-ish ranking over project docs/evidence.
 * Corpus: AGENTS.md, GEMINI.md, BRAND_CIS.md, CONTRIBUTING.md, ARCHITECTURE.md,
 * CHANGELOG.md, docs/*.md, nested src AGENTS.md contracts, .agent/**, skills SKILL.md
 * Output: top snippets with file:line so claims trace to source.
 */
import fs from "node:fs";
import path from "node:path";
const ROOT = process.cwd();
const query = process.argv.slice(2).join(" ").trim();
if (!query) { console.error('Usage: npm run rag -- "關鍵詞或問題"'); process.exit(1); }
const files = [];
const add = (rel) => { if (fs.existsSync(path.join(ROOT, rel))) files.push(rel); };
["AGENTS.md","GEMINI.md","BRAND_CIS.md","CONTRIBUTING.md","ARCHITECTURE.md","CHANGELOG.md","README.md"].forEach(add);
const walk = (dir, pred) => { const abs = path.join(ROOT, dir); if (!fs.existsSync(abs)) return;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) walk(rel, pred); else if (pred(rel)) files.push(rel); } };
walk("docs", (f) => f.endsWith(".md") && !f.includes("/archive/"));
walk(".agent", (f) => f.endsWith(".md"));
walk("skills", (f) => f.endsWith("SKILL.md"));
walk("src", (f) => f.endsWith("/AGENTS.md") || f.endsWith("AGENTS.md"));
walk(".cursor/rules", (f) => f.endsWith(".mdc") || f.endsWith(".md"));
// tokenize: latin words + CJK bigrams
const tokens = (s) => { const t = [];
  for (const m of s.toLowerCase().matchAll(/[a-z0-9_.-]{2,}/g)) {
    const raw = m[0].replace(/^[._-]+|[._-]+$/g, "");
    if (raw.length < 2) continue;
    t.push(raw);
    const stem = raw.replace(/\.(?:tsx?|mjs|mdc?|json|css)$/i, "");
    if (stem !== raw && stem.length >= 2) t.push(stem);
    if (raw.includes("-")) for (const part of raw.split("-")) if (part.length >= 2) t.push(part);
  }
  const cjk = s.replace(/[^一-鿿]/g, "");
  for (let i = 0; i + 1 < cjk.length; i++) t.push(cjk.slice(i, i + 2));
  return t; };
const q = [...new Set(tokens(query))];
const docs = files.map((rel) => { const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
  const lines = text.split("\n"); const tf = new Map();
  for (const tok of tokens(text)) tf.set(tok, (tf.get(tok) || 0) + 1);
  return { rel, lines, tf, len: Math.max(1, tokens(text).length) }; });
const N = docs.length, avgLen = docs.reduce((a, d) => a + d.len, 0) / N;
const idf = new Map(q.map((tok) => { const df = docs.filter((d) => d.tf.has(tok)).length;
  return [tok, Math.log(1 + (N - df + 0.5) / (df + 0.5))]; }));
const scored = docs.map((d) => { let s = 0;
  for (const tok of q) { const f = d.tf.get(tok) || 0; if (!f) continue;
    s += idf.get(tok) * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * d.len / avgLen)); }
  return { ...d, s }; }).filter((d) => d.s > 0).sort((a, b) => b.s - a.s).slice(0, 8);
if (!scored.length) { console.log("無命中。換關鍵詞，或此事尚未記錄——不要憑記憶編造。"); process.exit(0); }
for (const d of scored) { console.log(`\n## ${d.rel} (score ${d.s.toFixed(2)})`);
  let shown = 0;
  d.lines.forEach((line, i) => { if (shown >= 3) return;
    const lt = new Set(tokens(line));
    if (q.some((tok) => lt.has(tok)) && line.trim()) { console.log(`  ${d.rel}:${i + 1} ${line.trim().slice(0, 160)}`); shown++; } }); }
