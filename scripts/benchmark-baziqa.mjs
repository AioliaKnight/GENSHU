#!/usr/bin/env node
/**
 * Offline deterministic BaZi benchmark harness.
 * Default: built-in classical fixtures (zero network).
 * Optional: --input path/to/baziqa.jsonl (MIT BaziQA-style rows).
 *
 * Usage:
 *   node scripts/benchmark-baziqa.mjs
 *   node scripts/benchmark-baziqa.mjs --input path/to/baziqa.jsonl
 */

import fs from "node:fs";
import path from "node:path";
import module from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");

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

const BUILTIN_FIXTURES = [
  {
    id: "lichun-2024-pre",
    date: "2024-02-04",
    time: "16:10",
    gender: "male",
    longitude: 121.5654,
    latitude: 25.033,
    expectYear: "癸卯",
    expectPatternState: null,
  },
  {
    id: "lichun-2024-post",
    date: "2024-02-04",
    time: "16:45",
    gender: "male",
    longitude: 121.5654,
    latitude: 25.033,
    expectYear: "甲辰",
    expectPatternState: null,
  },
  {
    id: "sample-1992",
    date: "1992-08-18",
    time: "09:30",
    gender: "male",
    longitude: 121.5654,
    latitude: 25.033,
    expectDay: "丙寅",
    expectPatternState: null,
  },
  {
    id: "late-zi-sect1",
    date: "1995-05-20",
    time: "23:30",
    gender: "female",
    longitude: 121.5654,
    latitude: 25.033,
    expectDayEqualsNextEarlyZi: true,
    expectPatternState: null,
  },
];

function parseArgs(argv) {
  const inputIdx = argv.indexOf("--input");
  return { input: inputIdx >= 0 ? argv[inputIdx + 1] : null };
}

function loadJsonl(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const row = JSON.parse(line);
      return {
        id: row.id || row.case_id || `jsonl-${idx + 1}`,
        date: row.date || row.birth_date,
        time: row.time || row.birth_time || "12:00",
        gender: row.gender === "female" || row.gender === "女" ? "female" : "male",
        longitude: Number(row.longitude ?? 121.5654),
        latitude: Number(row.latitude ?? 25.033),
        expectYear: row.year_pillar || row.expectYear || null,
        expectDay: row.day_pillar || row.expectDay || null,
        expectPatternState: row.pattern_state || row.patternState || null,
      };
    });
}

async function main() {
  const { calculateBazi } = await import("../src/lib/engines/baziEngine.ts");
  const { input } = parseArgs(process.argv.slice(2));
  const fixtures = input ? loadJsonl(path.resolve(input)) : BUILTIN_FIXTURES;

  const patternBreakdown = { 正格: 0, 假從: 0, 真從: 0, 專旺: 0, unknown: 0 };
  const rows = [];
  let hits = 0;
  let checks = 0;

  for (const fx of fixtures) {
    const bazi = calculateBazi({
      name: fx.id,
      calendarType: "solar",
      date: fx.date,
      time: fx.time,
      gender: fx.gender,
      longitude: fx.longitude,
      latitude: fx.latitude,
      timezoneOffset: 8,
      targetYear: 2026,
    });
    const kind = bazi.dayMaster.patternState?.kind || "unknown";
    patternBreakdown[kind] = (patternBreakdown[kind] || 0) + 1;

    const result = {
      id: fx.id,
      year: bazi.pillars[0].ganZhi,
      day: bazi.pillars[2].ganZhi,
      strengthScore: bazi.dayMaster.strengthScore,
      patternState: kind,
      checks: [],
    };

    if (fx.expectYear) {
      checks += 1;
      const ok = bazi.pillars[0].ganZhi === fx.expectYear;
      if (ok) hits += 1;
      result.checks.push({ field: "year", ok, expected: fx.expectYear, actual: bazi.pillars[0].ganZhi });
    }
    if (fx.expectDay) {
      checks += 1;
      const ok = bazi.pillars[2].ganZhi === fx.expectDay;
      if (ok) hits += 1;
      result.checks.push({ field: "day", ok, expected: fx.expectDay, actual: bazi.pillars[2].ganZhi });
    }
    if (fx.expectPatternState) {
      checks += 1;
      const ok = kind === fx.expectPatternState;
      if (ok) hits += 1;
      result.checks.push({ field: "patternState", ok, expected: fx.expectPatternState, actual: kind });
    }
    if (fx.expectDayEqualsNextEarlyZi) {
      const next = calculateBazi({
        name: `${fx.id}-next`,
        calendarType: "solar",
        date: "1995-05-21",
        time: "00:15",
        gender: fx.gender,
        longitude: fx.longitude,
        latitude: fx.latitude,
        timezoneOffset: 8,
      });
      checks += 1;
      const ok = bazi.pillars[2].ganZhi === next.pillars[2].ganZhi;
      if (ok) hits += 1;
      result.checks.push({ field: "lateZiDay", ok, expected: next.pillars[2].ganZhi, actual: bazi.pillars[2].ganZhi });
    }
    rows.push(result);
  }

  const report = {
    harness: "genshu-baziqa-offline",
    source: input ? path.resolve(input) : "builtin-classical-fixtures",
    cases: fixtures.length,
    checks,
    hits,
    accuracy: checks === 0 ? 1 : Number((hits / checks).toFixed(4)),
    patternBreakdown,
    rows,
  };
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  if (hits !== checks) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
