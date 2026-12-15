#!/usr/bin/env node
/**
 * GENSHU · 天機玄樞 — Playwright 19-Route Browser Smoke Test
 *
 * Verifies real browser rendering across all canonical routes (Desktop + Mobile, Yang + Yin):
 *   1. HTTP 200 & substantive rendered content
 *   2. Zero uncaught page errors
 *   3. Zero console errors & zero React hydration warnings
 *   4. Zero horizontal viewport overflow (scrollWidth <= innerWidth + 2px)
 *
 * Usage:
 *   npm run build && npm run test:e2e
 *   E2E_BASE_URL=http://localhost:3000 npm run test:e2e
 */

import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const ROOT = process.cwd();
const EXTERNAL_BASE_URL = process.env.E2E_BASE_URL || "";

function loadCanonicalRoutePaths() {
  const src = fs.readFileSync(path.join(ROOT, "src/lib/seoRoutes.ts"), "utf8");
  const paths = [];
  const re = /\bpath:\s*"(\/[^"]*)"/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    if (!paths.includes(m[1])) paths.push(m[1]);
  }
  if (paths.length < 19) {
    throw new Error(`Expected >= 19 canonical routes in src/lib/seoRoutes.ts, found ${paths.length}`);
  }
  return paths;
}

function resolveChromeExecutable() {
  const candidates = [
    process.env.PLAYWRIGHT_CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);

  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      const port = typeof addr === "object" && addr ? addr.port : 3456;
      srv.close(() => resolve(port));
    });
    srv.on("error", reject);
  });
}

async function waitForServer(url, timeoutMs = 25000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(`${url}/api/health`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return;
    } catch {
      // server still booting
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

async function startLocalNextServer() {
  if (!fs.existsSync(path.join(ROOT, ".next", "BUILD_ID"))) {
    throw new Error("Missing .next production build. Run `npm run build` before `npm run test:e2e`.");
  }
  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;
  const proc = spawn("npx", ["next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NODE_ENV: "production" },
  });

  let stderrBuf = "";
  proc.stderr?.on("data", (d) => {
    stderrBuf += d.toString();
  });

  try {
    await waitForServer(baseUrl);
  } catch (err) {
    proc.kill("SIGTERM");
    throw new Error(`${err.message}\nServer stderr: ${stderrBuf.slice(-500)}`);
  }

  return {
    baseUrl,
    stop: () =>
      new Promise((resolve) => {
        if (proc.killed || proc.exitCode !== null) return resolve();
        proc.once("exit", () => resolve());
        proc.kill("SIGTERM");
        setTimeout(() => {
          try {
            proc.kill("SIGKILL");
          } catch {
            // ignore
          }
          resolve();
        }, 3000);
      }),
  };
}

function isIgnorableConsoleError(text) {
  // Ignore external font/CDN fetch noise in offline/sandboxed CI environments
  return /fonts\.googleapis\.com|fonts\.gstatic\.com|net::ERR_INTERNET_DISCONNECTED|Failed to load resource.*favicon/i.test(
    text,
  );
}

async function auditRoute(context, baseUrl, routePath, label) {
  const page = await context.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  const hydrationWarnings = [];

  page.on("pageerror", (err) => {
    pageErrors.push(err.message || String(err));
  });
  page.on("console", (msg) => {
    const type = msg.type();
    const text = msg.text();
    if (/hydrat|did not match|text content does not match/i.test(text)) {
      hydrationWarnings.push(text);
    } else if (type === "error" && !isIgnorableConsoleError(text)) {
      consoleErrors.push(text);
    }
  });

  try {
    const res = await page.goto(`${baseUrl}${routePath}`, {
      waitUntil: "networkidle",
      timeout: 30000,
    });
    const status = res ? res.status() : 0;
    // Allow lazy-loaded panels & effects to settle
    await page.waitForTimeout(350);

    const metrics = await page.evaluate(() => ({
      textLen: (document.body?.innerText || "").trim().length,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      title: document.title,
    }));

    const issues = [];
    if (status < 200 || status >= 400) {
      issues.push(`HTTP ${status}`);
    }
    if (metrics.textLen < 120) {
      issues.push(`Thin/empty body (${metrics.textLen} chars)`);
    }
    if (metrics.scrollWidth > metrics.innerWidth + 2) {
      issues.push(`Horizontal overflow (${metrics.scrollWidth}px > ${metrics.innerWidth}px)`);
    }
    if (pageErrors.length > 0) {
      issues.push(`pageerror: ${pageErrors[0].slice(0, 140)}`);
    }
    if (hydrationWarnings.length > 0) {
      issues.push(`hydration: ${hydrationWarnings[0].slice(0, 140)}`);
    }
    if (consoleErrors.length > 0) {
      issues.push(`console.error: ${consoleErrors[0].slice(0, 140)}`);
    }

    return { routePath, label, ok: issues.length === 0, issues, metrics };
  } finally {
    await page.close();
  }
}

async function runSuite() {
  const executablePath = resolveChromeExecutable();
  const server = EXTERNAL_BASE_URL
    ? { baseUrl: EXTERNAL_BASE_URL.replace(/\/$/, ""), stop: async () => {} }
    : await startLocalNextServer();

  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  const allPaths = loadCanonicalRoutePaths();
  const yinSamplePaths = ["/", "/bazi", "/ziwei", "/tarot", "/timing", "/kabbalah", "/living-chart"];

  const matrices = [
    {
      label: "Desktop·Yang (1440×900)",
      viewport: { width: 1440, height: 900 },
      theme: "paper",
      paths: allPaths,
    },
    {
      label: "Mobile·Yang (390×844)",
      viewport: { width: 390, height: 844 },
      theme: "paper",
      paths: allPaths,
    },
    {
      label: "Desktop·Yin (1440×900)",
      viewport: { width: 1440, height: 900 },
      theme: "ink",
      paths: yinSamplePaths,
    },
  ];

  let passed = 0;
  let failed = 0;
  const failures = [];

  console.log(`\n=== GENSHU Playwright Browser Smoke Suite (${allPaths.length} canonical routes) ===`);
  console.log(`Target: ${server.baseUrl} | Browser: ${executablePath || "playwright-bundled"}\n`);

  try {
    for (const m of matrices) {
      console.log(`[Matrix] ${m.label} — ${m.paths.length} routes`);
      const context = await browser.newContext({ viewport: m.viewport });
      await context.addInitScript((themeVal) => {
        try {
          window.localStorage.setItem("mingli_theme_v1", JSON.stringify(themeVal));
          window.localStorage.setItem("mingli_onboarding_done_v1", "true");
        } catch {
          // ignore
        }
      }, m.theme);

      for (const routePath of m.paths) {
        const res = await auditRoute(context, server.baseUrl, routePath, m.label);
        if (res.ok) {
          passed++;
          console.log(
            `  ✓ ${routePath.padEnd(16)} (${res.metrics.textLen} chars, ${res.metrics.scrollWidth}/${res.metrics.innerWidth}px)`,
          );
        } else {
          failed++;
          failures.push(res);
          console.error(`  ✗ ${routePath.padEnd(16)} -> ${res.issues.join(" | ")}`);
        }
      }
      await context.close();
    }
  } finally {
    await browser.close();
    await server.stop();
  }

  console.log(`\n=== PLAYWRIGHT SMOKE COMPLETE: ${passed}/${passed + failed} passed ===`);
  if (failed > 0) {
    console.error("\nFailed checks:");
    for (const f of failures) {
      console.error(`- [${f.label}] ${f.routePath}: ${f.issues.join(" | ")}`);
    }
    process.exit(1);
  }
}

runSuite().catch((err) => {
  console.error("Playwright smoke suite crashed:", err);
  process.exit(1);
});
