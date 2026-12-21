#!/usr/bin/env node
/**
 * MingLi Studio — Modular Deterministic Engine Regression Orchestrator
 *
 * Runs all 5 domain test suites directly on Node 22+/25+
 * with zero external test framework bloat.
 *
 * Commands:
 *   npm run test:engines                 (run all 5 suites)
 *   npm run test:engines -- living       (run only Living-Chart v2.0 suite)
 *   npm run test:engines -- classic      (run only Classic Engines suite)
 *   npm run test:engines -- api          (run only API & Routes suite)
 *   npm run test:engines -- editorial    (run only Editorial & Zero-Emoji guards)
 *   npm run test:engines -- golden       (run only Golden Benchmark & 100-Chart Fuzz suite)
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import module from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

// Zero-dependency TypeScript + @/ alias resolver hook for Node 22.15+/25+
module.registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const base = path.join(SRC, specifier.slice(2));
      for (const cand of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
          return { url: pathToFileURL(cand).href, shortCircuit: true };
        }
      }
    }
    if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL?.startsWith("file:")) {
      const parentDir = path.dirname(fileURLToPath(context.parentURL));
      const base = path.resolve(parentDir, specifier);
      for (const cand of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts")]) {
        if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
          return { url: pathToFileURL(cand).href, shortCircuit: true };
        }
      }
    }
    return nextResolve(specifier, context);
  },
});

const results = [];
async function test(name, fn) {
  const t0 = Date.now();
  try {
    await fn();
    results.push({ name, ok: true, ms: Date.now() - t0 });
    console.log(`  ✓ ${name} (${Date.now() - t0}ms)`);
  } catch (err) {
    results.push({ name, ok: false, err });
    console.error(`  ✗ ${name}\n    ${err?.stack || err}`);
  }
}

const sampleInput = {
  name: "陳宇軒",
  calendarType: "solar",
  isLeapMonth: false,
  unknownTime: false,
  date: "1992-08-18",
  time: "09:30",
  gender: "male",
  city: "台北",
  longitude: 121.5654,
  latitude: 25.033,
  timezoneOffset: 8,
  targetYear: 2026,
};

const unknownTimeInput = {
  ...sampleInput,
  name: "林清雅",
  gender: "female",
  unknownTime: true,
};

const SUITES = [
  { key: "classic", label: "01 · Classic Engines & Compatibility", file: "./tests/01-classic-engines.mjs" },
  { key: "living", label: "02 · Living-Chart & Metaphysics-First v2.0", file: "./tests/02-living-chart.mjs" },
  { key: "api", label: "03 · API Hardening, Routes & Production Readiness", file: "./tests/03-api-and-routes.mjs" },
  { key: "editorial", label: "04 · CIS Design System & Zero-Emoji Policy", file: "./tests/04-editorial-guards.mjs" },
  { key: "golden", label: "05 · Golden Reference Benchmark & 100-Chart Fuzz Audit", file: "./tests/05-golden-and-fuzz.mjs" },
];

const filterArg = (process.argv[2] || "").trim().toLowerCase();
const selectedSuites = filterArg
  ? SUITES.filter((s) => s.key === filterArg || s.file.includes(filterArg))
  : SUITES;

if (selectedSuites.length === 0) {
  console.error(`Unknown test suite filter "${filterArg}". Available: ${SUITES.map((s) => s.key).join(", ")}`);
  process.exit(1);
}

console.log("=== MingLi Studio Deterministic Engine Regression Suite ===");
const _unifiedMemo = new Map();
let _runUnifiedFn = null;
async function getUnified(input) {
  const key = JSON.stringify(input);
  if (_unifiedMemo.has(key)) return _unifiedMemo.get(key);
  if (!_runUnifiedFn) {
    const mod = await import("../src/lib/engines/multiSystemEngine.ts");
    _runUnifiedFn = mod.runUnifiedAnalysis;
  }
  const res = _runUnifiedFn(input);
  _unifiedMemo.set(key, res);
  return res;
}
const ctx = { assert, fs, path, ROOT, SRC, sampleInput, unknownTimeInput, test, getUnified };

for (const suite of selectedSuites) {
  console.log(`\n[Suite] ${suite.label}`);
  const mod = await import(suite.file);
  await mod.run(ctx);
}

const failed = results.filter((r) => !r.ok);
console.log(`\n=== ENGINE TESTS COMPLETE: ${results.length - failed.length}/${results.length} passed ===`);
if (failed.length > 0) process.exit(1);
