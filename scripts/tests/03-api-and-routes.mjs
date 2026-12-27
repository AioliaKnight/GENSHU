/**
 * Suite: API Hardening, Routes, SEO, Cache & Production Readiness (6 tests)
 */
export async function run(ctx) {
  const { assert, fs, path, ROOT, SRC, sampleInput, test, getUnified } = ctx;
  void SRC;
  void ROOT;

  await test("03.1 Commercial Dossier Exporter, Store Compliance, Error Boundaries & PWA SW", async () => {
    // --- 03.1 Commercial Dossier Exporter (Human Manual + SiHe) & Manifest/Onboarding Copy ---
    {
      const { buildMarkdownDossier } = await import("@/lib/reportExporter");

      const full = await getUnified(sampleInput);
      const md = buildMarkdownDossier(full, {
        userName: "測試緣主",
        studioSignature: "GENSHU · 玄樞商業測試",
        practitionerNote: "專業覆盤測試備註",
      });
      assert.ok(md.includes("天賦出廠手冊"), "Exported Markdown dossier must carry Human Operating Manual branding");
      assert.ok(md.includes("四參合定用複核"), "Exported Markdown dossier must include Bazi 4-factor SiHe verification");
      assert.ok(md.includes("正向轉化"), "Exported Markdown dossier must include constructive reframing");

      const manifestRaw = fs.readFileSync("src/app/manifest.ts", "utf-8");
      assert.ok(manifestRaw.includes("天賦出廠手冊"), "PWA manifest must carry Human Operating Manual title");
    }
    // --- 03.2 Production Readiness: Store Compliance, Error Boundaries, Sitemap & PWA SW ---
    {
      const { MCP_TOOLS_MANIFEST } = await import("@/lib/mcp/manifest");

      for (const requiredFile of [
        "src/app/error.tsx",
        "src/app/not-found.tsx",
        "src/app/api/health/route.ts",
        "src/app/manifest.ts",
        "src/app/llms.txt/route.ts",
        "src/app/llms-full.txt/route.ts",
        "src/app/api/webhooks/stripe/route.ts",
        "src/app/api/webhooks/newebpay/route.ts",
        "src/app/api/webhooks/newebpay/return/route.ts",
        "src/lib/newebpay.ts",
        "src/app/privacy/page.tsx",
        "src/app/terms/page.tsx",
        "src/app/support/page.tsx",
        "src/lib/legal.ts",
        "docs/APP_STORE_COMPLIANCE.md",
      ]) {
        assert.ok(fs.existsSync(requiredFile), `Production file must exist: ${requiredFile}`);
      }

      const {
        encryptNewebPayTradeInfo,
        computeNewebPayTradeSha,
        verifyNewebPayTradeSha,
        decryptNewebPayTradeInfo,
        validateNewebPayEpgUrl,
        resolveNewebPayEpgCheckoutUrl,
        inferGenshuPlanFromAmount,
      } = await import("../../src/lib/newebpay.ts");
      const testKey = "12345678901234567890123456789012";
      const testIv = "1234567890123456";
      const sampleTradeHex = encryptNewebPayTradeInfo(
        { Status: "SUCCESS", MerchantID: "MS1853535178", Amt: 2490, TradeNo: "26122700001", MerchantOrderNo: "GENSHU_TEST_1" },
        testKey,
        testIv
      );
      const sampleSha = computeNewebPayTradeSha(sampleTradeHex, testKey, testIv);
      assert.equal(verifyNewebPayTradeSha(sampleTradeHex, sampleSha, testKey, testIv), true, "NewebPay TradeSha verification must succeed for authentic payload");
      assert.equal(verifyNewebPayTradeSha(sampleTradeHex, "0".repeat(64), testKey, testIv), false, "NewebPay TradeSha verification must reject tampered signature");
      const decTrade = decryptNewebPayTradeInfo(sampleTradeHex, testKey, testIv);
      assert.equal(decTrade.Status, "SUCCESS", "NewebPay TradeInfo decryption must recover Status");
      assert.equal(decTrade.Result.Amt, 2490, "NewebPay TradeInfo decryption must recover numeric Amt");
      assert.equal(validateNewebPayEpgUrl("https://core.newebpay.com/EPG/genshu/abc123"), "https://core.newebpay.com/EPG/genshu/abc123", "NewebPay EPG URL allowlist must accept official core.newebpay.com HTTPS links");
      assert.equal(validateNewebPayEpgUrl("https://evil.example.com/EPG/genshu"), null, "NewebPay EPG URL allowlist must reject non-NewebPay hosts");
      const resolvedEpg = resolveNewebPayEpgCheckoutUrl("pro", "yearly", { NEWEBPAY_EPG_URL_PRO_YEARLY: "https://core.newebpay.com/EPG/genshu/pro-y" });
      assert.equal(resolvedEpg?.checkoutUrl, "https://core.newebpay.com/EPG/genshu/pro-y", "resolveNewebPayEpgCheckoutUrl must resolve configured plan link");
      assert.equal(inferGenshuPlanFromAmount(299)?.tier, "pro", "inferGenshuPlanFromAmount must map 299 TWD to pro monthly");
      assert.equal(inferGenshuPlanFromAmount(5990)?.tier, "master", "inferGenshuPlanFromAmount must map 5990 TWD to master yearly");
      assert.equal(inferGenshuPlanFromAmount(123), null, "inferGenshuPlanFromAmount must reject unrecognized TWD amounts");

      const { STUDIO_ROUTES } = await import("../../src/lib/seoRoutes.ts");
      const { DATA_SAFETY_MATRIX, SUBSCRIPTION_COMPLIANCE_SUMMARY, LEGAL_META } = await import("../../src/lib/legal.ts");
      assert.ok(DATA_SAFETY_MATRIX.length >= 5, "legal.ts must publish complete Apple/Google Data Safety matrix");
      assert.ok(SUBSCRIPTION_COMPLIANCE_SUMMARY.includes("24 小時") && SUBSCRIPTION_COMPLIANCE_SUMMARY.includes("回復購買"), "legal.ts must include Apple 3.1.2 / Google Play 24h cancellation & Restore Purchases disclosures");
      assert.ok(LEGAL_META.privacyEmail.includes("@genshu.app") && LEGAL_META.supportEmail.includes("@genshu.app"), "legal.ts must publish official @genshu.app contact emails");

      const sitemapSrc = fs.readFileSync("src/app/sitemap.ts", "utf-8");
      assert.equal(sitemapSrc.includes("?tab="), false, "sitemap.ts must use clean canonical path URLs instead of ?tab= queries");
      assert.ok(sitemapSrc.includes("/privacy") && sitemapSrc.includes("/terms") && sitemapSrc.includes("/support"), "sitemap.ts must register /privacy, /terms, and /support store compliance URLs");
      assert.ok(STUDIO_ROUTES.some((r) => r.path === "/humandesign"), "STUDIO_ROUTES must expose canonical /humandesign");

      const commercialSrc = fs.readFileSync("src/components/common/CommercialInfoModal.tsx", "utf-8");
      assert.equal(commercialSrc.includes("Binance Pay"), false, "CommercialInfoModal must not expose unapproved external crypto payment brand for App Store compliance");
      assert.ok(commercialSrc.includes('href="/privacy"') && commercialSrc.includes('href="/terms"'), "CommercialInfoModal must link to standalone /privacy and /terms pages");

      const pricingSrc = fs.readFileSync("src/components/common/PricingModal.tsx", "utf-8");
      assert.ok(pricingSrc.includes("SUBSCRIPTION_COMPLIANCE_SUMMARY") && pricingSrc.includes('href="/terms#subscriptions"') && pricingSrc.includes('href="/privacy"'), "PricingModal must display store subscription compliance disclosure and links to /terms and /privacy");
      assert.ok(pricingSrc.includes("回復購買"), "PricingModal must expose a visible Restore Purchases action (Apple 3.1.1)");
      assert.equal(/binance_pay|加密支付|LINE Pay/.test(pricingSrc), false, "PricingModal must not expose unapproved external/crypto payment steering controls");

      const paywallSrc = fs.readFileSync("src/components/common/PaywallGate.tsx", "utf-8");
      assert.equal(/LINE Pay|Apple Pay/.test(paywallSrc), false, "PaywallGate must use store-neutral billing wording");
      assert.ok(paywallSrc.includes('href="/terms#subscriptions"') && paywallSrc.includes('href="/privacy"'), "PaywallGate must link to /terms#subscriptions and /privacy");

      const checkoutSrc = fs.readFileSync("src/app/api/checkout/route.ts", "utf-8");
      assert.equal(/binance_pay|商業演示模式|STRIPE_SECRET_KEY \/ ECPAY/.test(checkoutSrc), false, "Checkout API must not expose crypto providers or raw developer jargon to consumers");
      assert.ok(checkoutSrc.includes('NEXT_PUBLIC_PAYWALL_MODE === "enforced"') && checkoutSrc.includes("503"), "Checkout API must return 503 in enforced mode until a real gateway session exists (no fake activation)");
      assert.equal(checkoutSrc.includes("live_gateway_ready"), false, "Checkout API must not report live_gateway_ready without a real checkout session");

      assert.equal(fs.existsSync("src/components/panels/FacialBioScanCard.tsx"), false, "Camera/photo FacialBioScanCard must remain removed");
      assert.equal(fs.existsSync("src/lib/engines/facialBioSignalEngine.ts"), false, "facialBioSignalEngine root shim must remain removed");
      assert.equal(fs.existsSync("src/lib/engines/living-chart/facialBioSignalEngine.ts"), false, "facialBioSignalEngine living-chart module must remain removed");

      const livingExpSrc = fs.readFileSync("src/components/panels/LivingChartExperimentalSections.tsx", "utf-8");
      assert.equal(/搶先體驗|・Beta/.test(livingExpSrc), false, "Production UI must not display Beta / early-access badges (Apple 2.2)");

      const landingSrc = fs.readFileSync("src/components/landing/LandingPageClient.tsx", "utf-8");
      assert.equal(landingSrc.includes("ChatGPT"), false, "LandingPageClient must not name third-party AI trademarks");
      assert.equal(landingSrc.includes("約 US${"), false, "LandingPageClient must not render double dollar sign US$$ on pricing cards");

      for (const metaFile of ["src/app/layout.tsx", "src/app/manifest.ts", "src/app/opengraph-image.tsx", "src/lib/seoRoutes.ts"]) {
        const mSrc = fs.readFileSync(metaFile, "utf-8");
        assert.equal(mSrc.includes("NASA"), false, `${metaFile} must use VSOP87/astronomical ephemeris wording without unendorsed NASA trademark`);
      }

      const pushApiSrc = fs.readFileSync("src/app/api/push/subscribe/route.ts", "utf-8");
      const pushLibSrc = fs.readFileSync("src/lib/pwaDailyReminder.ts", "utf-8");
      assert.equal(/VAPID 金鑰|VAPID 雲端金鑰/.test(pushApiSrc + pushLibSrc), false, "Push reminder messages must not expose internal VAPID key jargon to end users");

      const pwaSrc = fs.readFileSync("src/components/layout/PwaInstallBanner.tsx", "utf-8");
      assert.ok(pwaSrc.includes("SW_UPDATE_READY_EVENT") && pwaSrc.includes("isInAppBrowser"), "PwaInstallBanner must coordinate SW updates and detect in-app WebViews");

      assert.ok(fs.existsSync("public/icon-512-maskable.png"), "Dedicated safe-zone maskable icon must exist: public/icon-512-maskable.png");
      assert.ok(fs.existsSync("src/components/layout/PwaServiceWorkerRegistrar.tsx"), "Global PwaServiceWorkerRegistrar must exist");
      const layoutPwaSrc = fs.readFileSync("src/app/layout.tsx", "utf-8");
      assert.ok(layoutPwaSrc.includes("PwaServiceWorkerRegistrar"), "RootLayout must mount PwaServiceWorkerRegistrar for all routes");
      const manifestPwaSrc = fs.readFileSync("src/app/manifest.ts", "utf-8");
      assert.ok(manifestPwaSrc.includes('start_url: "/home?source=pwa"') && manifestPwaSrc.includes("/icon-512-maskable.png"), "PWA manifest must launch /home?source=pwa and point maskable icon to /icon-512-maskable.png");
      const swPwaSrc = fs.readFileSync("public/sw.js", "utf-8");
      assert.ok(swPwaSrc.includes('NO_CACHE_NAV_PATHS = new Set(["/login"])'), "sw.js must never cache /login HTML");
      assert.ok(swPwaSrc.includes("request.url") && swPwaSrc.includes("navigationPreload"), "sw.js must use Safari-safe request.url navigate fetch and enable Navigation Preload");
      assert.ok(swPwaSrc.includes("activeWindows.length === 0"), "sw.js must only auto-skipWaiting when no controlled windows are active");

      const compatTool = MCP_TOOLS_MANIFEST.find((t) => t.name === "mingli_compatibility");
      assert.ok(Boolean(compatTool?.description.includes("28-Pair")), "MCP compatibility tool description must reflect 7-planet 28-pair upgrade");
    }
  });

  await test("03.2 KB Catalog Hygiene & Client Bundle Decoupling (GlossaryModal -> /api/kb)", async () => {
    // --- 03.3 KB Catalog Hygiene & Client Bundle Decoupling (GlossaryModal -> /api/kb) ---
    {
      const { KB_MANIFEST } = await import("@/lib/data/kbManifest.generated");
      const { VERIFIED_GITHUB_REPOS, DISCOVERED_GITHUB_REPOS } = await import(
        "@/lib/data/githubResearchCatalog.generated"
      );

      assert.ok(KB_MANIFEST.dbFileCount >= 44, "KB_MANIFEST must reflect >=44 audited classical DB modules");
      assert.ok(VERIFIED_GITHUB_REPOS.length >= 80, `Expected >=80 live curated GitHub repos, got ${VERIFIED_GITHUB_REPOS.length}`);
      assert.equal(KB_MANIFEST.curatedLiveRepoCount, VERIFIED_GITHUB_REPOS.length, "KB_MANIFEST curatedLiveRepoCount must match VERIFIED_GITHUB_REPOS.length");

      const noiseRe = /(dictatorship|censorship|firewall|\bgfw\b)/i;
      for (const d of DISCOVERED_GITHUB_REPOS) {
        assert.equal(
          noiseRe.test(`${d.repo} ${d.description}`),
          false,
          `DISCOVERED_GITHUB_REPOS must not contain off-topic noise repo: ${d.repo}`
        );
      }

      const modalSrc = fs.readFileSync("src/components/common/GlossaryModal.tsx", "utf-8");
      assert.ok(modalSrc.includes("/api/kb?section="), "GlossaryModal must lazy-load encyclopedia sections via /api/kb");
      assert.ok(modalSrc.includes("/api/kb?q="), "GlossaryModal must run global search via /api/kb?q=");

      // Ensure zero runtime imports of heavy DB modules in GlossaryModal.tsx (import type only)
      const runtimeDataImports = modalSrc
        .split("\n")
        .filter((line) => /^\s*import\s+(?!type\b)/.test(line) && /@\/lib\/(data\/(?!kbManifest\.generated)|glossary)/.test(line));
      assert.equal(
        runtimeDataImports.length,
        0,
        `GlossaryModal.tsx must not statically import heavy DBs at runtime: ${runtimeDataImports.join("; ")}`
      );

      const kbRouteSrc = fs.readFileSync("src/app/api/kb/route.ts", "utf-8");
      assert.ok(kbRouteSrc.includes("VALID_SECTIONS") && kbRouteSrc.includes("VALID_CANON_BOOKS"), "/api/kb must validate section & book query params");
      assert.ok(kbRouteSrc.includes("VALID_SCHOOL_SYSTEMS") && kbRouteSrc.includes('"schools"'), "/api/kb must expose & validate section=schools&system=bazi|ziwei|tarot|astro");
      assert.ok(kbRouteSrc.includes("status: 400"), "/api/kb must reject invalid parameters with HTTP 400");

      const multiSchoolCardSrc = fs.readFileSync("src/components/common/MultiSchoolCompareCard.tsx", "utf-8");
      assert.ok(multiSchoolCardSrc.includes("/api/kb?section=schools&system="), "MultiSchoolCompareCard must lazy-load via /api/kb?section=schools");
      assert.ok(multiSchoolCardSrc.includes("AbortController") && multiSchoolCardSrc.includes("signal"), "MultiSchoolCompareCard must guard fetch() with AbortController");
      const multiSchoolRuntimeDataImports = multiSchoolCardSrc
        .split("\n")
        .filter((line) => /^\s*import\s+(?!type\b)/.test(line) && /@\/lib\/data\//.test(line));
      assert.equal(multiSchoolRuntimeDataImports.length, 0, "MultiSchoolCompareCard must not statically import heavy DBs");
      for (const hostPanel of [
        "src/components/panels/BaziPanel.tsx",
        "src/components/panels/ZiWeiGrid.tsx",
        "src/components/panels/NatalChartPanel.tsx",
        "src/components/panels/TarotPanel.tsx",
      ]) {
        const panelSrc = fs.readFileSync(hostPanel, "utf-8");
        assert.ok(panelSrc.includes("MultiSchoolCompareCard"), `${hostPanel} must wire MultiSchoolCompareCard`);
      }

      // WuXing element selection stability & Living-Chart scroll hygiene guards
      const wuxingSrc = fs.readFileSync("src/components/panels/WuXingSynergyWheel.tsx", "utf-8");
      assert.equal(wuxingSrc.includes("onMouseEnter={() => setActiveEl"), false, "WuXingSynergyWheel must not jump selection on mouse enter");
      assert.equal(wuxingSrc.includes("key={`${subTab}-${activeEl}`}"), false, "WuXingSynergyWheel must not remount right column on activeEl change");
      for (const canvasFile of [
        "src/components/panels/living-chart/PureWhite3DForecastStage.tsx",
        "src/components/panels/living-chart/LivingChart3DObservatoryHero.tsx",
        "src/components/panels/living-chart/PsychConstellationCanvas.tsx",
      ]) {
        const canvasSrc = fs.readFileSync(canvasFile, "utf-8");
        assert.equal(canvasSrc.includes("touch-none"), false, `${canvasFile} must use touch-pan-y instead of touch-none to preserve vertical scroll`);
        assert.ok(canvasSrc.includes("ResizeObserver"), `${canvasFile} must size canvas via ResizeObserver instead of per-frame getBoundingClientRect`);
      }

      // Site-wide AnimatePresence mode="wait", clipboard safety & /2027 ICS/poster contrast guards
      for (const panelFile of [
        "src/components/panels/BaziPanel.tsx",
        "src/components/panels/MasterOverviewPanel.tsx",
        "src/components/panels/NatalChartPanel.tsx",
        "src/components/panels/HumanDesignPanel.tsx",
        "src/components/panels/tarot/TarotCardInspector.tsx",
      ]) {
        const src = fs.readFileSync(panelFile, "utf-8");
        assert.equal(
          /<AnimatePresence(?![^>]*mode=)/.test(src),
          false,
          `${panelFile} must set mode="wait" on AnimatePresence to prevent double-height layout jumps`
        );
      }
      for (const clipFile of [
        "src/components/common/ResultShareBar.tsx",
        "src/components/panels/overview/AiChartExportCard.tsx",
        "src/components/year2027/Year2027Tool.tsx",
      ]) {
        const src = fs.readFileSync(clipFile, "utf-8");
        assert.ok(src.includes("copyTextSafe"), `${clipFile} must use copyTextSafe with legacy fallback`);
      }
      const y2027Src = fs.readFileSync("src/components/year2027/Year2027Tool.tsx", "utf-8");
      assert.ok(y2027Src.includes("SOLAR_TERM_STARTS_2027") && y2027Src.includes("DTEND;VALUE=DATE:"), "Year2027Tool ICS export must map BaZi solar-term months accurately with DTEND");

      // Routing P1 + P2 hygiene guards
      const proxySrc = fs.readFileSync("src/proxy.ts", "utf-8");
      assert.ok(proxySrc.includes("living-app/manifest\\\\.webmanifest"), "proxy.ts matcher must bypass living-app/manifest.webmanifest");
      const pubMastheadSrc = fs.readFileSync("src/components/layout/PublicSiteMasthead.tsx", "utf-8");
      assert.ok(pubMastheadSrc.includes("MASTHEAD_NAV_ITEM_ACTIVE"), "PublicSiteMasthead must apply active-route styling");
      const nextCfgSrc = fs.readFileSync("next.config.ts", "utf-8");
      for (const alias of ['"/hd"', '"/living"', '"/astro"', '"/name"', '"/synastry"', '"/fengshui"']) {
        assert.ok(nextCfgSrc.includes(alias), `next.config.ts must preserve permanent alias redirect for ${alias}`);
      }
      const landingSrc = fs.readFileSync("src/components/landing/LandingPageClient.tsx", "utf-8");
      assert.ok(landingSrc.includes("STUDIO_ROUTES.map"), "LandingPageClient footer must link all 20 STUDIO_ROUTES for internal link equity");

      // PWA hygiene guards (SW manifest bypass, child themeColor preservation, maskable icon, push rate limit)
      const swSrc = fs.readFileSync("public/sw.js", "utf-8");
      assert.ok(swSrc.includes('url.pathname.endsWith("/manifest.webmanifest")'), "sw.js must bypass all root & child manifest.webmanifest routes");
      assert.equal(swSrc.includes("/tarot/card-back.png?v=12185"), false, "sw.js must not prefetch stale 1.8MB card-back.png?v=12185");
      const registrarSrc = fs.readFileSync("src/components/layout/PwaServiceWorkerRegistrar.tsx", "utf-8");
      assert.ok(registrarSrc.includes('pathname.startsWith("/tarot-app")') && registrarSrc.includes('pathname.startsWith("/living-app")'), "PwaServiceWorkerRegistrar must preserve standalone child app themeColor");
      const splashSrc = fs.readFileSync("src/components/common/MobileSplashLoader.tsx", "utf-8");
      assert.ok(splashSrc.includes('pathname?.startsWith("/living-app")'), "MobileSplashLoader must skip /living-app");
      const livingManifestSrc = fs.readFileSync("src/app/living-app/manifest.webmanifest/route.ts", "utf-8");
      assert.ok(livingManifestSrc.includes('purpose: "maskable"') && livingManifestSrc.includes("no-store"), "living-app manifest must declare maskable icon & no-store cache headers");
      const pushRouteSrc = fs.readFileSync("src/app/api/push/subscribe/route.ts", "utf-8");
      assert.ok(pushRouteSrc.includes("checkRateLimit") && pushRouteSrc.includes("parseJsonBody"), "/api/push/subscribe must enforce apiGuard rate limiting & body cap");
    }
  });

  await test("03.3 Runtime Architecture: ErrorBoundary, Code-Split, AbortController & LRU Cache", async () => {
    // --- 03.4 Runtime Architecture: ErrorBoundary, Code-Split, AbortController & LRU Cache ---
    {
      const {
        sharedCompatCache,
        sharedTimingCache,
        buildCompatCacheKey,
        buildTimingCacheKey,
      } = await import("../../src/lib/engines/analysisCache.ts");
      const { calculateCompatibility, calculateAuspiciousDays } = await import("../../src/lib/engines/multiSystemEngine.ts");

      // 1) PanelErrorBoundary exists & is wired in page.tsx + KabbalahTreeVisualizer.tsx
      const ebSrc = fs.readFileSync(path.join(process.cwd(), "src/components/common/PanelErrorBoundary.tsx"), "utf8");
      assert.ok(ebSrc.includes("getDerivedStateFromError"), "PanelErrorBoundary must implement React error boundary");
      const pageSrc = fs.readFileSync(path.join(process.cwd(), "src/components/StudioAppClient.tsx"), "utf8");
      assert.ok(pageSrc.includes("PanelErrorBoundary"), "page.tsx must wrap active panels with PanelErrorBoundary");
      const kabSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/KabbalahTreeVisualizer.tsx"), "utf8");
      assert.ok(kabSrc.includes("PanelErrorBoundary"), "KabbalahTreeVisualizer must isolate 3D WebGL inside PanelErrorBoundary");

      // 2) OnboardingWelcomeBanner code-split guard: page.tsx must NOT statically import OnboardingGuide.tsx
      assert.ok(
        !pageSrc.includes('import { OnboardingWelcomeBanner } from "@/components/common/OnboardingGuide"'),
        "page.tsx must import OnboardingWelcomeBanner from its lightweight standalone module"
      );
      assert.ok(
        pageSrc.includes('from "@/components/common/OnboardingWelcomeBanner"'),
        "page.tsx must use standalone OnboardingWelcomeBanner module"
      );

      // 3) Browser history pushState + popstate navigation sync
      assert.ok(pageSrc.includes("window.history.pushState"), "page.tsx must push tab transitions to browser history");
      assert.ok(pageSrc.includes('"popstate"'), "page.tsx must listen to popstate for Back/Forward tab navigation");

      // 4) All client fetch() call sites must include AbortController / signal protection (TarotPanel is 100% local)
      const clientFetchFiles = [
        "src/components/StudioAppClient.tsx",
        "src/components/common/GlossaryModal.tsx",
        "src/components/common/MultiSchoolCompareCard.tsx",
        "src/components/legal/LocalDataEraserCard.tsx",
        "src/components/panels/CompatTimingPage.tsx",
        "src/components/panels/LiuYaoPanel.tsx",
        "src/components/common/PricingModal.tsx",
      ];
      for (const rel of clientFetchFiles) {
        const src = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
        assert.ok(src.includes("AbortController") && src.includes("signal"), `${rel} must guard fetch() with AbortController`);
      }
      const tarotPanelSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/TarotPanel.tsx"), "utf8");
      assert.equal(tarotPanelSrc.includes("fetch("), false, "TarotPanel.tsx runs 100% locally and must not invoke fetch()");

      // 5) Compat & Timing LRU caches MISS -> HIT determinism + Symmetry + Timezone + New Forecast/Composite
      sharedCompatCache.clear();
      sharedTimingCache.clear();
      const compatSymA = { name: "甲", date: "1996-07-04", time: "14:00", gender: "female", longitude: 121.56, timezoneOffset: 8, targetYear: 2026 };
      const compatSymB = { name: "乙", date: "1985-12-01", time: "03:20", gender: "male", longitude: 121.56, timezoneOffset: 8, targetYear: 2026 };
      const symAB = calculateCompatibility(compatSymA, compatSymB);
      const symBA = calculateCompatibility(compatSymB, compatSymA);
      assert.equal(symAB.score, symBA.score, "calculateCompatibility overall score must be symmetric under A<->B swap");
      assert.equal(
        symAB.fiveDimensions?.find((d) => d.id === "career")?.score,
        symBA.fiveDimensions?.find((d) => d.id === "career")?.score,
        "calculateCompatibility career 5D score must be symmetric under A<->B swap"
      );
      assert.equal(
        symAB.lensProfiles?.business.score,
        symBA.lensProfiles?.business.score,
        "calculateCompatibility business lens score must be symmetric under A<->B swap"
      );
      assert.equal(symAB.sharedAnnualForecast?.years.length, 3, "sharedAnnualForecast must emit 3 annual forecast windows");
      assert.equal(
        symAB.sharedAnnualForecast?.bestWindowYear,
        symBA.sharedAnnualForecast?.bestWindowYear,
        "sharedAnnualForecast bestWindowYear must be symmetric"
      );
      assert.equal(
        symAB.compositeProfile?.compositeSunSign,
        symBA.compositeProfile?.compositeSunSign,
        "compositeProfile Sun midpoint sign must be symmetric"
      );
      assert.equal(
        symAB.compositeProfile?.compositeVenusSign,
        symBA.compositeProfile?.compositeVenusSign,
        "compositeProfile Venus midpoint sign must be symmetric"
      );
      const symUnk = calculateCompatibility(compatSymA, { ...compatSymB, unknownTime: true, time: "12:00" });
      assert.equal(symUnk.timePrecision?.bUnknownTime, true, "unknownTime must be surfaced in timePrecision");
      assert.ok(Boolean(symUnk.timePrecision?.note), "unknownTime must include transparent precision advisory note");

      const { computeSiderealMoonLongitude } = await import("../../src/lib/engines/vedicYogaAndCompatEngine.ts");
      const moonUtc8 = computeSiderealMoonLongitude("1994-05-18", "10:30", 8);
      const moonUtcMinus5 = computeSiderealMoonLongitude("1994-05-18", "10:30", -5);
      assert.ok(Math.abs(moonUtc8 - moonUtcMinus5) > 5, "computeSiderealMoonLongitude must respect timezoneOffset");

      // Compatibility prose anti-repetition & 3-year guidance distinctness guard
      for (const lensId of ["all", "romance", "business"]) {
        const narr = symAB.lensProfiles?.[lensId]?.narrative || "";
        assert.ok(narr.length > 40, `${lensId} narrative must be non-empty`);
        for (let pos = 0; pos <= narr.length - 18; pos++) {
          const slice = narr.slice(pos, pos + 18);
          assert.equal(
            narr.indexOf(slice, pos + 18),
            -1,
            `${lensId} narrative must not contain repeated >=18-char phrase: "${slice}"`
          );
        }
      }
      const yrSkeletons = (symAB.sharedAnnualForecast?.years || []).map((y) =>
        y.milestoneGuidance.replace(/\d{4}\s*[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]年/g, "<YR>")
      );
      assert.equal(new Set(yrSkeletons).size, 3, "3-year sharedAnnualForecast milestoneGuidance must be distinct across consecutive years");
      const a = { name: "甲", date: "1990-05-15", time: "10:30", gender: "male", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 };
      const b = { name: "乙", date: "1992-08-22", time: "14:15", gender: "female", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 };
      const ck = buildCompatCacheKey(a, b);
      const c1 = sharedCompatCache.getOrComputeByKey(ck, () => calculateCompatibility(a, b));
      const c2 = sharedCompatCache.getOrComputeByKey(ck, () => calculateCompatibility(a, b));
      assert.equal(c1.cacheStatus, "MISS", "First compat compute must MISS");
      assert.equal(c2.cacheStatus, "HIT", "Second compat compute must HIT");
      assert.equal(c1.result.overallScore, c2.result.overallScore, "Cached compat score must match");

      const tk = buildTimingCacheKey("2026-12-14", ["木", "火"], ["金", "水"], 7);
      const t1 = sharedTimingCache.getOrComputeByKey(tk, () => calculateAuspiciousDays("2026-12-14", ["木", "火"], ["金", "水"], 7));
      const t2 = sharedTimingCache.getOrComputeByKey(tk, () => calculateAuspiciousDays("2026-12-14", ["木", "火"], ["金", "水"], 7));
      assert.equal(t1.cacheStatus, "MISS", "First timing compute must MISS");
      assert.equal(t2.cacheStatus, "HIT", "Second timing compute must HIT");
      assert.equal(t1.result.length, 7, "Timing result must return 7 days");

    }
  });

  await test("03.4 API Hardening: apiGuard Rate Limiter, Validators & Zero External LLM", async () => {
    // --- 03.5 API Hardening: apiGuard Rate Limiter, Validators & Zero External LLM ---
    {
      const {
        checkRateLimit,
        __resetRateLimitStoreForTests,
        parseJsonBody,
        isValidIsoDate,
        isValidTime24,
        validateBirthInput,
      } = await import("../../src/lib/apiGuard.ts");

      // 1) Rate limiter sliding window enforcement
      __resetRateLimitStoreForTests();
      const makeReq = (ip = "203.0.113.42") =>
        new Request("https://mingli-studio.local/api/analyze", {
          method: "POST",
          headers: { "x-forwarded-for": ip },
        });
      const baseNow = 1_700_000_000_000;
      const r1 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow);
      const r2 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow + 1_000);
      const r3 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow + 2_000);
      assert.equal(r1.allowed, true);
      assert.equal(r1.remaining, 1);
      assert.equal(r2.allowed, true);
      assert.equal(r2.remaining, 0);
      assert.equal(r3.allowed, false);
      assert.ok(Number(r3.headers["Retry-After"]) >= 1, "429 must include Retry-After header");
      const r4 = checkRateLimit(makeReq(), { namespace: "unit-test", limit: 2, windowMs: 10_000 }, baseNow + 10_500);
      assert.equal(r4.allowed, true, "Request after sliding window must be allowed");
      __resetRateLimitStoreForTests();

      // 2) Calendar date & time validators reject impossible dates
      assert.equal(isValidIsoDate("2024-02-29"), true, "Leap day 2024-02-29 must be valid");
      assert.equal(isValidIsoDate("2025-02-29"), false, "Non-leap 2025-02-29 must be rejected");
      assert.equal(isValidIsoDate("2025-02-31"), false, "Impossible 2025-02-31 must be rejected");
      assert.equal(isValidIsoDate("1899-01-01"), false, "Year < 1900 must be rejected");
      assert.equal(isValidTime24("23:59"), true);
      assert.equal(isValidTime24("24:00"), false);

      // 3) Unified BirthInput validator
      const okBirth = validateBirthInput({
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        longitude: 999,
        latitude: -999,
      });
      assert.equal(okBirth.ok, true);
      if (okBirth.ok) {
        assert.equal(okBirth.value.longitude, 180, "Longitude must clamp to [-180, 180]");
        assert.equal(okBirth.value.latitude, -90, "Latitude must clamp to [-90, 90]");
      }
      const badBirth = validateBirthInput({ date: "2025-02-31", time: "10:30" });
      assert.equal(badBirth.ok, false, "Impossible solar date must fail validation");

      // 4) Safe JSON parser returns 400 on malformed JSON and 413 on oversized body
      const badJsonReq = new Request("https://mingli-studio.local/api/analyze", {
        method: "POST",
        body: "{not-json",
      });
      const badRes = await parseJsonBody(badJsonReq, { maxBytes: 1024 });
      assert.equal(badRes.ok, false);
      if (!badRes.ok) assert.equal(badRes.status, 400);

      const bigReq = new Request("https://mingli-studio.local/api/analyze", {
        method: "POST",
        body: JSON.stringify({ pad: "x".repeat(2000) }),
      });
      const bigRes = await parseJsonBody(bigReq, { maxBytes: 512 });
      assert.equal(bigRes.ok, false);
      if (!bigRes.ok) assert.equal(bigRes.status, 413);

      // 5) All 8 remaining API routes wire apiGuard & zero OPENAI / consult remnants
      const expectedRoutes = [
        "src/app/api/analyze/route.ts",
        "src/app/api/checkout/route.ts",
        "src/app/api/compat-timing/route.ts",
        "src/app/api/health/route.ts",
        "src/app/api/kb/route.ts",
        "src/app/api/liuyao/route.ts",
        "src/app/api/mcp/route.ts",
        "src/app/api/tarot/route.ts",
      ];
      for (const rel of expectedRoutes) {
        const src = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
        assert.ok(src.includes("@/lib/apiGuard"), `${rel} must import @/lib/apiGuard`);
        assert.ok(src.includes("checkRateLimit"), `${rel} must enforce checkRateLimit`);
        assert.ok(!src.includes("OPENAI_API_KEY"), `${rel} must not reference OPENAI_API_KEY`);
      }
      assert.equal(fs.existsSync(path.join(process.cwd(), "src/app/api/consult/route.ts")), false, "/api/consult must remain removed");
      assert.equal(fs.existsSync(path.join(process.cwd(), "src/components/common/MasterConsultantModal.tsx")), false, "MasterConsultantModal must remain removed");
    }
  });

  await test("03.5 Navigation Hierarchy, 20-Module Canonical SEO Routes & JSON-LD", async () => {
    // --- 03.6 Navigation Hierarchy, 20-Module Canonical SEO Routes & JSON-LD ---
    {
      const {
        STUDIO_ROUTES,
        MODULE_SLUGS,
        getPathForTab,
        getStudioRouteBySlug,
        resolveTabFromLocation,
        buildRouteMetadata,
        buildRouteJsonLd,
      } = await import("../../src/lib/seoRoutes.ts");

      // 1) All 20 studio routes registered with unique slugs, paths, titles & descriptions
      assert.equal(STUDIO_ROUTES.length, 20, "Must register all 20 studio routes");
      assert.equal(MODULE_SLUGS.length, 20, "Must expose all 20 static studio module slugs including /overview");
      const uniquePaths = new Set(STUDIO_ROUTES.map((r) => r.path));
      const uniqueTitles = new Set(STUDIO_ROUTES.map((r) => r.title));
      assert.equal(uniquePaths.size, 20, "Every route must have a unique canonical path");
      assert.equal(uniqueTitles.size, 20, "Every route must have a unique SEO title");
      for (const r of STUDIO_ROUTES) {
        assert.ok(r.description.length >= 45 && r.description.length <= 165, `Route ${r.path} meta description length out of SEO range`);
        assert.ok(r.keywords.length >= 4, `Route ${r.path} must include >= 4 focused keywords`);
      }

      // 2) Path resolution supports canonical paths & legacy ?tab= links
      assert.equal(getPathForTab("overview"), "/overview");
      assert.equal(getPathForTab("bazi"), "/bazi");
      assert.equal(getStudioRouteBySlug("ziwei")?.tab, "ziwei");
      assert.equal(getStudioRouteBySlug("nonexistent"), null);
      assert.equal(resolveTabFromLocation("/bazi"), "bazi");
      assert.equal(resolveTabFromLocation("/hd"), "humandesign");
      assert.equal(resolveTabFromLocation("/", "?tab=bazi"), "bazi");
      assert.equal(resolveTabFromLocation("/", "?tab=hd"), "humandesign");
      assert.equal(resolveTabFromLocation("/", "?tab=tarot&oracle=runes"), "runes");
      assert.equal(resolveTabFromLocation("/", "?tab=tools&sub=compat_timing"), "compat");

      // 3) Metadata & JSON-LD integrity
      const baziMeta = buildRouteMetadata("bazi");
      assert.equal(baziMeta.alternates?.canonical, "/bazi");
      assert.ok(String(baziMeta.title).includes("八字"), "BaZi route title must mention 八字");
      const baziJsonLd = buildRouteJsonLd("bazi");
      const graphTypes = Array.isArray(baziJsonLd["@graph"]) ? baziJsonLd["@graph"].map((n) => n["@type"]) : [];
      assert.ok(graphTypes.includes("WebPage") && graphTypes.includes("BreadcrumbList"), "JSON-LD must include WebPage + BreadcrumbList");

      // 4) Dynamic [module]/page.tsx uses generateStaticParams + dynamicParams = false
      const modPageSrc = fs.readFileSync(path.join(process.cwd(), "src/app/[module]/page.tsx"), "utf8");
      assert.ok(modPageSrc.includes("generateStaticParams"), "[module]/page.tsx must export generateStaticParams");
      assert.ok(modPageSrc.includes("dynamicParams = false"), "[module]/page.tsx must set dynamicParams = false for clean 404s");
      assert.ok(modPageSrc.includes("generateMetadata"), "[module]/page.tsx must export generateMetadata");

      // 5) PWA manifest shortcuts & not-found.tsx use clean canonical paths (zero ?tab=)
      const manifestSrc = fs.readFileSync(path.join(process.cwd(), "src/app/manifest.ts"), "utf8");
      assert.equal(manifestSrc.includes("?tab="), false, "manifest.webmanifest shortcuts must use canonical paths");
      const notFoundSrc = fs.readFileSync(path.join(process.cwd(), "src/app/not-found.tsx"), "utf8");
      assert.equal(notFoundSrc.includes("?tab="), false, "not-found.tsx must link to canonical paths");

      // 6) Navigation hierarchy & RelatedModulesStrip parity (consolidated from legacy tests #28 & #38)
      const navSrc = fs.readFileSync("src/components/layout/MobileBottomNav.tsx", "utf-8");
      const expectedLayers = ["天賦總覽・十脈映照", "東方五脈・原典精算", "西方五脈・星曆覺察", "即時占決・東西卜筮", "行運合盤・奇門風水", "命理小工具・開運造物"];
      for (const layer of expectedLayers) {
        assert.ok(navSrc.includes(layer), `Navigation hierarchy must include layer: ${layer}`);
      }
      const expectedKeys = [
        "overview", "cross", "personal",
        "bazi", "ziwei", "iching",
        "natal", "humandesign", "kabbalah",
        "tarot", "runes", "liuyao", "kline", "timing", "compat", "tools", "crystal", "bindrune", "naming",
      ];
      for (const k of expectedKeys) {
        assert.ok(navSrc.includes(`key: "${k}"`), `Navigation hierarchy must include module key: ${k}`);
      }
      // Regression guard: ensure all 5 mobile bottom dock slots have strictly disjoint matchKeys (zero dual-highlight!)
      const matchBlocks = [...navSrc.matchAll(/matchKeys:\s*\[([^\]]+)\]/g)].map((m) =>
        [...m[1].matchAll(/"([a-z]+)"/g)].map((x) => x[1])
      );
      const drawerMatch = navSrc.match(/const DRAWER_MATCH_KEYS:\s*TabKey\[\]\s*=\s*\[([^\]]+)\]/);
      assert.ok(drawerMatch, "DRAWER_MATCH_KEYS must be defined in MobileBottomNav.tsx");
      const drawerKeys = [...drawerMatch[1].matchAll(/"([a-z]+)"/g)].map((x) => x[1]);
      const allDockKeys = [...matchBlocks.flat(), ...drawerKeys];
      assert.equal(
        new Set(allDockKeys).size,
        allDockKeys.length,
        `Mobile dock matchKeys must be strictly disjoint (no dual-highlight), found duplicates in: ${allDockKeys.join(",")}`
      );
      assert.equal(
        allDockKeys.length,
        expectedKeys.length,
        "Mobile dock slots must partition all 19 canonical non-hyphen pages with zero gaps"
      );
      const relSrc = fs.readFileSync(path.join(process.cwd(), "src/components/common/RelatedModulesStrip.tsx"), "utf8");
      const expectedTabs = [
        "overview", "cross", "personal",
        "bazi", "ziwei", "iching",
        "natal", "humandesign", "kabbalah",
        "tarot", "runes", "liuyao",
        "kline", "timing", "compat", "tools", "crystal", "bindrune", "naming",
      ];
      for (const tab of expectedTabs) {
        assert.ok(relSrc.includes(`  ${tab}: {`), `RelatedModulesStrip must define cross-navigation for tab: ${tab}`);
      }

      const pageSrc = fs.readFileSync(path.join(process.cwd(), "src/components/StudioAppClient.tsx"), "utf8");
      assert.ok(!pageSrc.includes("westernOracleMode"), "page.tsx must no longer bundle Tarot & Runes behind westernOracleMode");
      assert.ok(pageSrc.includes('activeTab === "runes"'), "page.tsx must render independent runes page");
      assert.ok(pageSrc.includes('activeTab === "timing"'), "page.tsx must render independent timing page");
      assert.ok(pageSrc.includes('activeTab === "compat"'), "page.tsx must render independent compat page");
      assert.ok(pageSrc.includes('activeTab === "crystal"'), "page.tsx must render independent crystal page");
      assert.ok(pageSrc.includes('activeTab === "bindrune"'), "page.tsx must render independent bindrune page");
      assert.ok(pageSrc.includes('activeTab === "naming"'), "page.tsx must render independent naming page");
      assert.ok(pageSrc.includes("resolveTabFromLocation"), "StudioAppClient.tsx must preserve legacy deep-link compatibility via resolveTabFromLocation");
      assert.ok(pageSrc.includes("<RelatedModulesStrip"), "page.tsx must render RelatedModulesStrip");

      for (const requiredSlug of ["runes", "timing", "compat", "crystal", "bindrune", "naming"]) {
        assert.ok(MODULE_SLUGS.includes(requiredSlug), `MODULE_SLUGS must expose canonical /${requiredSlug}`);
      }
    }
  });

  await test("03.6 Google OAuth2 PKCE, AES-256-GCM Session Crypto & Cloud Backup APIs", async () => {
    // --- 03.7 Google OAuth2 PKCE, AES-256-GCM Session Crypto & Cloud Backup APIs ---
    {
      const {
        encryptSessionToken,
        decryptSessionToken,
        generateOAuthState,
        generatePkcePair,
        sanitizeReturnTo,
        timingSafeEqualStr,
      } = await import("../../src/lib/auth/sessionCrypto.ts");
      const { buildGoogleAuthUrl, GOOGLE_OAUTH_SCOPES } = await import("../../src/lib/auth/googleDriveVault.ts");
      const {
        STORAGE_KEYS,
        computeSnapshotChecksum,
        validateVaultSnapshotPayload,
      } = await import("../../src/lib/vaultSnapshot.ts");

      // 1) AES-256-GCM round-trip & tamper rejection
      const secret = "test-secret-material-32-chars-minimum";
      const samplePayload = { user: { sub: "12345", email: "demo@genshu.app", name: "玄樞測試" }, accessToken: "tok", expiresAt: Date.now() + 60_000 };
      const token = encryptSessionToken(samplePayload, secret);
      assert.ok(token.startsWith("v1."), "Encrypted session token must use v1 format");
      const decoded = decryptSessionToken(token, secret);
      assert.deepEqual(decoded, samplePayload, "AES-256-GCM round-trip must preserve payload exactly");
      assert.equal(decryptSessionToken(token + "x", secret), null, "Tampered token must fail authentication");
      assert.equal(decryptSessionToken(token, "wrong-secret-material-32-chars-minimum"), null, "Wrong secret must fail decryption");

      // 2) PKCE S256 & State & Open-Redirect Guard
      const state = generateOAuthState();
      assert.equal(state.length, 64, "OAuth state must be 32 random bytes hex");
      const pkce = generatePkcePair();
      assert.ok(pkce.codeVerifier.length >= 43 && pkce.codeChallenge.length >= 43 && pkce.codeVerifier !== pkce.codeChallenge, "PKCE verifier and S256 challenge must be distinct base64url strings");
      assert.equal(timingSafeEqualStr("abc123", "abc123"), true);
      assert.equal(timingSafeEqualStr("abc123", "abc124"), false);
      assert.equal(sanitizeReturnTo("/bazi"), "/bazi");
      assert.equal(sanitizeReturnTo("//evil.com/phish"), "/overview", "Must block protocol-relative open redirects");
      assert.equal(sanitizeReturnTo("https://evil.com"), "/overview", "Must block absolute URL open redirects");
      assert.equal(sanitizeReturnTo("/javascript:alert(1)"), "/overview", "Must block scheme-injection return paths");

      // 3) Least-privilege Google OAuth URL (drive.appdata only + PKCE S256)
      const authUrl = buildGoogleAuthUrl({
        clientId: "test-client-id.apps.googleusercontent.com",
        redirectUri: "https://www.genshu.app/api/auth/google/callback",
        state,
        codeChallenge: pkce.codeChallenge,
      });
      assert.ok(GOOGLE_OAUTH_SCOPES.includes("drive.appdata"), "Must use hidden appDataFolder scope only");
      assert.equal(GOOGLE_OAUTH_SCOPES.includes("drive.file") || GOOGLE_OAUTH_SCOPES.includes("auth/drive "), false, "Must NOT request broad Google Drive read/write scopes");
      assert.ok(authUrl.includes("code_challenge_method=S256") && authUrl.includes("access_type=offline"), "Auth URL must enforce PKCE S256 & offline refresh");

      // 4) Unified Vault Snapshot integrity & extended keys validation
      const entries = { [STORAGE_KEYS.SAVED_PROFILES]: [{ id: "p1", name: "測試" }], [STORAGE_KEYS.TAROT_HISTORY]: [{ castTime: "2026-12-17 03:00" }] };
      const extendedEntries = { genshu_daily_ema_entries_v1: [{ dateKey: "2026-12-17", score: 4 }], evil_key_injected: "bad" };
      const checksum = computeSnapshotChecksum(entries, extendedEntries);
      const validRes = validateVaultSnapshotPayload({
        schema: "mingli-studio-vault-v3",
        exportedAt: "2026-12-17T03:00:00.000Z",
        checksum,
        entries,
        extendedEntries,
      });
      assert.equal(validRes.ok, true, "Valid v3 snapshot with extendedEntries must pass");
      if (validRes.ok) {
        assert.equal(validRes.profilesCount, 1);
        assert.equal(validRes.recordsCount, 2);
        assert.equal("evil_key_injected" in (validRes.snapshot.extendedEntries || {}), false, "Allowlist must strip unknown injected keys");
      }
      const tamperedRes = validateVaultSnapshotPayload({
        schema: "mingli-studio-vault-v3",
        exportedAt: "2026-12-17T03:00:00.000Z",
        checksum: "DEADBEEF",
        entries,
      });
      assert.equal(tamperedRes.ok, false, "Mismatched checksum must be rejected");

      const legacyExtended = {
        genshu_daily_ema_entries_v1: [{ dateKey: "2026-12-17", score: 4 }],
        genshu_facial_scan_latest_v1: { heartRateBpm: 72, eyeFatiguePct: 30 },
      };
      const legacyChecksum = computeSnapshotChecksum(entries, legacyExtended);
      const legacyRes = validateVaultSnapshotPayload({
        schema: "mingli-studio-vault-v3",
        exportedAt: "2026-12-17T03:00:00.000Z",
        checksum: legacyChecksum,
        entries,
        extendedEntries: legacyExtended,
      });
      assert.equal(legacyRes.ok, true, "Older vault snapshots containing retired facial keys must still restore");
      if (legacyRes.ok) {
        assert.equal(
          "genshu_facial_scan_latest_v1" in (legacyRes.snapshot.extendedEntries || {}),
          false,
          "Retired facial vault keys must be ignored rather than throwing",
        );
        assert.equal("genshu_daily_ema_entries_v1" in (legacyRes.snapshot.extendedEntries || {}), true);
      }

      // 5) All 5 Google Auth & Cloud Backup API routes enforce apiGuard + rate limiting + zero secret leaks
      for (const rel of [
        "src/app/api/auth/session/route.ts",
        "src/app/api/auth/google/route.ts",
        "src/app/api/auth/google/callback/route.ts",
        "src/app/api/auth/logout/route.ts",
        "src/app/api/cloud/backup/route.ts",
      ]) {
        const src = fs.readFileSync(path.join(process.cwd(), rel), "utf8");
        assert.ok(src.includes("@/lib/apiGuard") && src.includes("checkRateLimit"), `${rel} must wire apiGuard & checkRateLimit`);
        assert.ok(src.includes("no-store"), `${rel} must set Cache-Control: no-store on auth/backup responses`);
      }
      const driveLibSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/auth/googleDriveVault.ts"), "utf8");
      assert.ok(driveLibSrc.includes("AbortSignal.timeout"), "Google OAuth/Drive outbound fetches must enforce AbortSignal.timeout");

      // 6) Dedicated App Home (/home) & Sign-In (/login) screens exist & satisfy store compliance
      for (const screenFile of [
        "src/app/home/page.tsx",
        "src/app/login/page.tsx",
        "src/components/home/AppHomeClient.tsx",
        "src/components/auth/LoginScreenClient.tsx",
      ]) {
        assert.ok(fs.existsSync(path.join(process.cwd(), screenFile)), `Required App screen must exist: ${screenFile}`);
      }
      const loginSrc = fs.readFileSync(path.join(process.cwd(), "src/components/auth/LoginScreenClient.tsx"), "utf8");
      assert.ok(loginSrc.includes("/api/auth/google") && loginSrc.includes("先不登入") && loginSrc.includes('href="/privacy"') && loginSrc.includes('href="/terms"'), "Login screen must provide Google sign-in, guest skip (Apple 5.1.1(v)), and /privacy + /terms links");
      const appHomeSrc = fs.readFileSync(path.join(process.cwd(), "src/components/home/AppHomeClient.tsx"), "utf8");
      assert.ok(appHomeSrc.includes("AccountCloudDialog") && (appHomeSrc.includes('href="/login"') || appHomeSrc.includes('"/login?returnTo=/home"')) && !appHomeSrc.includes("overflow-x-auto"), "App Home must wire AccountCloudDialog, /login entry, and zero hidden horizontal scroll");
      assert.ok(appHomeSrc.includes("ShichenCelestialHalo") && appHomeSrc.includes("AnimatePresence") && appHomeSrc.includes("useReducedMotion"), "App Home must include reduced-motion-safe celestial animation & segmented transitions");

      // 7) Minimalist 4-Step Ritual Onboarding (/onboarding) + Collectible Editorial Art Cards & 9:16 PNG Renderer
      for (const ritualFile of [
        "src/app/onboarding/page.tsx",
        "src/components/onboarding/RitualOnboardingClient.tsx",
        "src/components/onboarding/OnboardingArtCards.tsx",
        "src/lib/renderers/onboardingMonographRenderer.ts",
      ]) {
        assert.ok(fs.existsSync(path.join(process.cwd(), ritualFile)), `Ritual onboarding file must exist: ${ritualFile}`);
      }
      const onboardingClientSrc = fs.readFileSync(path.join(process.cwd(), "src/components/onboarding/RitualOnboardingClient.tsx"), "utf8");
      assert.ok(onboardingClientSrc.includes("CelestialCalibrationStage") && onboardingClientSrc.includes("OnboardingArtCards") && onboardingClientSrc.includes("renderOnboardingMonographPng") && !onboardingClientSrc.includes("overflow-x-auto"), "RitualOnboardingClient must wire celestial calibration, art cards, PNG export & zero hidden horizontal scroll");
    }
  });

  const { runStoryChecks } = await import("./06-story-parser.mjs");
  await runStoryChecks(ctx);
}
