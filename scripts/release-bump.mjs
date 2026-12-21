#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — One-Command Release & SSOT Sync (`npm run release`)
 *
 * Atomically updates:
 *   1. `package.json` version (SSOT — default increments middle release number: 12.254.0 -> 12.255.0)
 *   2. Optional `public/sw.js` CACHE_VERSION bump (`--sw`)
 *   3. `src/lib/seoRoutes.ts` SITE_RELEASE_LASTMOD (today UTC date)
 *   4. `npm run kb:sync` (regenerates `kbManifest.generated.ts`)
 *   5. `npm run docs:sync` (regenerates `PROJECT_STATE.generated.md` + all AUTO-SYNC living docs)
 *   6. `npm run sync:audit` (verifies zero drift)
 *
 * Usage:
 *   npm run release                  # Bump release (12.254.0 -> 12.255.0) + full sync
 *   npm run release -- --patch       # Bump patch (12.254.0 -> 12.254.1) + full sync
 *   npm run release -- --set 12.260.0 # Set explicit semver + full sync
 *   npm run release -- --sw          # Also bump public/sw.js CACHE_VERSION (v82 -> v83)
 *   npm run release -- --no-bump     # Refresh date, KB manifest & all docs without bumping version
 */

import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const noBump = args.includes("--no-bump");
const bumpPatch = args.includes("--patch");
const bumpSw = args.includes("--sw");
const onlineKb = args.includes("--online-kb");
const setIdx = args.indexOf("--set");
const explicitVersion = setIdx >= 0 ? args[setIdx + 1] : null;

function runStep(label, scriptRel, extraArgs = []) {
  const res = spawnSync(process.execPath, [path.join(ROOT, scriptRel), ...extraArgs], {
    cwd: ROOT,
    stdio: "inherit",
  });
  if (res.status !== 0) {
    console.error(`✗ Release step failed: ${label}`);
    process.exit(res.status || 1);
  }
}

// 1. Update package.json version (SSOT)
const pkgPath = path.join(ROOT, "package.json");
const pkgRaw = fs.readFileSync(pkgPath, "utf8");
const pkg = JSON.parse(pkgRaw);
const prevVersion = pkg.version;
let nextVersion = prevVersion;

if (explicitVersion) {
  if (!/^\d+\.\d+\.\d+$/.test(explicitVersion)) {
    console.error(`✗ Invalid semver for --set: "${explicitVersion}" (expected X.Y.Z)`);
    process.exit(1);
  }
  nextVersion = explicitVersion;
} else if (!noBump) {
  const parts = prevVersion.split(".").map((n) => Number(n));
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    console.error(`✗ Cannot auto-bump non-semver package.json version: "${prevVersion}"`);
    process.exit(1);
  }
  if (bumpPatch) {
    nextVersion = `${parts[0]}.${parts[1]}.${parts[2] + 1}`;
  } else {
    nextVersion = `${parts[0]}.${parts[1] + 1}.0`;
  }
}

if (nextVersion !== prevVersion) {
  const updatedPkg = pkgRaw.replace(
    /"version":\s*"[^"]+"/,
    `"version": "${nextVersion}"`
  );
  fs.writeFileSync(pkgPath, updatedPkg, "utf8");
  console.log(`✓ Bumped package.json version: ${prevVersion} -> ${nextVersion}`);
} else {
  console.log(`• Keeping package.json version: ${prevVersion}`);
}

// 2. Optional Service Worker cache version bump
if (bumpSw) {
  const swPath = path.join(ROOT, "public/sw.js");
  const swSrc = fs.readFileSync(swPath, "utf8");
  const m = swSrc.match(/CACHE_VERSION\s*=\s*"v(\d+)"/);
  if (m) {
    const prevSw = Number(m[1]);
    const nextSw = `v${prevSw + 1}`;
    const updatedSw = swSrc.replace(/CACHE_VERSION\s*=\s*"v\d+"/, `CACHE_VERSION = "${nextSw}"`);
    fs.writeFileSync(swPath, updatedSw, "utf8");
    console.log(`✓ Bumped public/sw.js CACHE_VERSION: v${prevSw} -> ${nextSw}`);
  }
}

// 3. Refresh SITE_RELEASE_LASTMOD in src/lib/seoRoutes.ts
const seoPath = path.join(ROOT, "src/lib/seoRoutes.ts");
if (fs.existsSync(seoPath)) {
  const seoSrc = fs.readFileSync(seoPath, "utf8");
  const todayIso = `${new Date().toISOString().slice(0, 10)}T00:00:00.000Z`;
  const updatedSeo = seoSrc.replace(
    /SITE_RELEASE_LASTMOD\s*=\s*new Date\("[^"]+"\)/,
    `SITE_RELEASE_LASTMOD = new Date("${todayIso}")`
  );
  if (updatedSeo !== seoSrc) {
    fs.writeFileSync(seoPath, updatedSeo, "utf8");
    console.log(`✓ Updated SITE_RELEASE_LASTMOD -> ${todayIso}`);
  }
}

// 4. Sync Knowledge DB manifest, all living docs & run architecture sync audit
runStep(onlineKb ? "kb:sync" : "kb:audit", "scripts/sync-knowledge-db.mjs", onlineKb ? [] : ["--audit-only"]);
runStep("docs:sync", "scripts/sync-docs.mjs");
runStep("sync:audit", "scripts/audit-architecture-sync.mjs");

console.log(`\n=== GENSHU Release SSOT Sync Complete (v${nextVersion.replace(/\.0$/, "")}) ===`);
