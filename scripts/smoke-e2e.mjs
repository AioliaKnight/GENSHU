#!/usr/bin/env node
/**
 * GENSHU · 玄樞 — Playwright 19-Route Browser Smoke Test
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
    env: { ...process.env, NODE_ENV: "production", GENSHU_E2E_LOCAL_BYPASS: "1" },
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

    const metrics = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      const imgsMissingAlt = imgs.filter((img) => !img.hasAttribute("alt")).length;
      const buttons = Array.from(document.querySelectorAll("button"));
      const unlabeledButtons = buttons.filter((btn) => {
        const style = window.getComputedStyle(btn);
        if (style.display === "none" || style.visibility === "hidden") return false;
        const txt = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || btn.getAttribute("aria-labelledby") || btn.getAttribute("title") || "").trim();
        return txt.length === 0 && aria.length === 0;
      }).length;
      return {
        textLen: (document.body?.innerText || "").trim().length,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        title: document.title,
        hasMainLandmark: Boolean(document.querySelector("main, [role='main']")),
        imgsMissingAlt,
        unlabeledButtons,
      };
    });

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
    if (!metrics.hasMainLandmark) {
      issues.push("a11y: missing <main> landmark");
    }
    if (metrics.imgsMissingAlt > 0) {
      issues.push(`a11y: ${metrics.imgsMissingAlt} <img> missing alt attribute`);
    }
    if (metrics.unlabeledButtons > 0) {
      issues.push(`a11y: ${metrics.unlabeledButtons} visible <button> missing accessible label`);
    }

    return { routePath, label, ok: issues.length === 0, issues, metrics };
  } finally {
    await page.close();
  }
}

async function runInteractiveFlows(browser, baseUrl) {
  const results = [];
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() => {
    try {
      window.localStorage.setItem("mingli_theme_v1", JSON.stringify("paper"));
      window.localStorage.setItem("mingli_onboarding_done_v1", "true");
    } catch {
      // ignore
    }
  });

  const runFlow = async (name, fn) => {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message || String(err)}`));
    page.on("console", (msg) => {
      const text = msg.text();
      if (/hydrat|did not match|text content does not match/i.test(text)) {
        errors.push(`hydration: ${text.slice(0, 140)}`);
      } else if (msg.type() === "error" && !isIgnorableConsoleError(text)) {
        errors.push(`console.error: ${text.slice(0, 140)}`);
      }
    });
    try {
      await fn(page);
      if (errors.length > 0) {
        results.push({ routePath: name, label: "Interactive Flows", ok: false, issues: errors });
        console.error(`  ✗ ${name} -> ${errors.join(" | ")}`);
      } else {
        results.push({ routePath: name, label: "Interactive Flows", ok: true, issues: [] });
        console.log(`  ✓ ${name}`);
      }
    } catch (err) {
      const msg = err?.message || String(err);
      results.push({ routePath: name, label: "Interactive Flows", ok: false, issues: [msg] });
      console.error(`  ✗ ${name} -> ${msg}`);
    } finally {
      await page.close();
    }
  };

  console.log("\n[Interactive Flows] 5 Core User Journeys (Desktop 1440×900)");

  // Flow 1: Birth Profile Form Submission -> Live /api/analyze Recompute
  await runFlow("Flow 1: Birth Form Submit -> /api/analyze", async (page) => {
    await page.goto(`${baseUrl}/overview`, { waitUntil: "networkidle", timeout: 30000 });
    const editBtn = page.getByRole("button", { name: /輸入生辰|編輯生辰/ }).first();
    await editBtn.click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor({ state: "visible", timeout: 8000 });
    const nameInput = dialog.locator('input[type="text"]').first();
    await nameInput.fill("自動驗收命造");
    const [resp] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/analyze") && r.request().method() === "POST", { timeout: 15000 }),
      dialog.locator('button[type="submit"]').click(),
    ]);
    if (resp.status() !== 200) throw new Error(`/api/analyze returned HTTP ${resp.status()}`);
    await page.waitForTimeout(400);
    const bodyText = await page.evaluate(() => document.body.innerText);
    if (!bodyText.includes("自動驗收命造")) throw new Error("Updated profile name did not render after submit");
  });

  // Flow 2: Multi-Module Client Navigation (Sidebar /bazi -> /ziwei -> /compat)
  await runFlow("Flow 2: Sidebar Navigation (/bazi -> /ziwei -> /compat)", async (page) => {
    await page.goto(`${baseUrl}/overview`, { waitUntil: "networkidle", timeout: 30000 });
    const nav = page.locator('nav[aria-label="典籍卷目側欄導覽"]');
    for (const [labelRe, expectedPath] of [
      [/八字/, "/bazi"],
      [/紫微/, "/ziwei"],
      [/合盤/, "/compat"],
    ]) {
      await nav.getByRole("button", { name: labelRe }).first().click();
      await page.waitForTimeout(450);
      const pathname = new URL(page.url()).pathname;
      if (pathname !== expectedPath) {
        throw new Error(`Expected pathname ${expectedPath}, got ${pathname}`);
      }
      const len = await page.evaluate(() => document.body.innerText.trim().length);
      if (len < 300) throw new Error(`Route ${expectedPath} rendered too little content (${len} chars)`);
    }
  });

  // Flow 3: ⌘K Encyclopedia Modal Search -> Live /api/kb?q=
  await runFlow("Flow 3: Glossary Modal -> Live /api/kb Search", async (page) => {
    await page.goto(`${baseUrl}/overview`, { waitUntil: "networkidle", timeout: 30000 });
    await page.locator('button[aria-label="開啟十脈典籍百科"]').first().click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor({ state: "visible", timeout: 8000 });
    const searchInput = dialog.locator('input[placeholder*="全域搜尋"]').first();
    const [kbResp] = await Promise.all([
      page.waitForResponse((r) => r.url().includes("/api/kb?q="), { timeout: 12000 }),
      searchInput.fill("紫微"),
    ]);
    if (kbResp.status() !== 200) throw new Error(`/api/kb search returned HTTP ${kbResp.status()}`);
    await page.waitForTimeout(350);
    const dialogText = await dialog.innerText();
    if (!dialogText.includes("紫微")) throw new Error("Glossary search results did not render 紫微 entries");
  });

  // Flow 4: Tarot Interactive Ritual Launch on /tarot
  await runFlow("Flow 4: Tarot Interactive Draw Ritual (/tarot)", async (page) => {
    await page.goto(`${baseUrl}/tarot`, { waitUntil: "networkidle", timeout: 30000 });
    const drawBtn = page.getByRole("button", { name: /洗牌・展開扇形牌陣/ }).first();
    await drawBtn.waitFor({ state: "visible", timeout: 8000 });
    await drawBtn.click();
    await page.waitForTimeout(500);
    const bodyText = await page.evaluate(() => document.body.innerText);
    if (bodyText.trim().length < 500) throw new Error("Tarot ritual stage rendered empty content");
  });

  // Flow 5: Yang <-> Yin Polarity Theme Toggle + Native color-scheme Sync
  await runFlow("Flow 5: Yang <-> Yin Theme Toggle & color-scheme Parity", async (page) => {
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle", timeout: 30000 });
    const toggle = page.locator('button[role="switch"]').first();
    await toggle.waitFor({ state: "visible", timeout: 8000 });
    const before = await page.evaluate(() => ({
      isInk: document.documentElement.classList.contains("theme-ink"),
      scheme: getComputedStyle(document.documentElement).colorScheme,
    }));
    await toggle.click();
    await page.waitForTimeout(250);
    const after = await page.evaluate(() => ({
      isInk: document.documentElement.classList.contains("theme-ink"),
      scheme: getComputedStyle(document.documentElement).colorScheme,
    }));
    if (before.isInk === after.isInk) throw new Error("Theme toggle did not flip html.theme-ink class");
    if (after.isInk && !after.scheme.includes("dark")) {
      throw new Error(`Expected dark color-scheme in Yin mode, got "${after.scheme}"`);
    }
  });

  await context.close();
  return results;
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

    const flowResults = await runInteractiveFlows(browser, server.baseUrl);
    for (const r of flowResults) {
      if (r.ok) passed++;
      else {
        failed++;
        failures.push(r);
      }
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
