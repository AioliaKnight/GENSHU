#!/usr/bin/env node
/**
 * Single verification gate (`npm run verify`, `--fast` for docs/copy-only).
 * Cheap audits run in parallel; engine tests + typecheck run in parallel.
 * Full: kb/tarot/sync/design/brand audits + test:engines + typecheck.
 * Fast: audits + typecheck only (no engine/route/visual surface touched).
 */
import { spawn } from "node:child_process";
const fast = process.argv.includes("--fast");
const run = (label, args) => new Promise((resolve) => {
  const t0 = Date.now(); let out = "";
  const p = spawn(process.execPath, args, { cwd: process.cwd() });
  p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
  p.on("close", (code) => resolve({ label, code, ms: Date.now() - t0, out }));
});
const audits = [
  run("kb:audit", ["scripts/sync-knowledge-db.mjs", "--audit-only"]),
  run("tarot:audit", ["scripts/audit-tarot-quiz.mjs"]),
  run("sync:audit", ["scripts/audit-architecture-sync.mjs"]),
  run("design:audit", ["scripts/audit-design-tokens.mjs"]),
  run("brand:check", ["scripts/generate-brand-assets.mjs", "--check"]),
];
const heavy = fast ? [run("typecheck", ["node_modules/typescript/bin/tsc", "--noEmit"])]
  : [run("test:engines", ["--experimental-strip-types", "scripts/test-engines.mjs"]),
     run("typecheck", ["node_modules/typescript/bin/tsc", "--noEmit"])];
const results = await Promise.all([...audits, ...heavy]);
let failed = false;
for (const r of results) { console.log(`${r.code === 0 ? "✓" : "✗"} ${r.label} ${(r.ms / 1000).toFixed(1)}s`);
  if (r.code !== 0) { failed = true; console.log(r.out.slice(-3000)); } }
console.log(failed ? "VERIFY FAILED" : `VERIFY PASSED${fast ? " (fast)" : ""}`);
process.exit(failed ? 1 : 0);
