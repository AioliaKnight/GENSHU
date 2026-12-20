/**
 * Suite: CIS Design System, Plain-Language Guides & Zero-Emoji Policy (8 tests)
 */
export async function run(ctx) {
  const { assert, fs, path, ROOT, SRC, sampleInput, test } = ctx;
  void SRC;
  void ROOT;


  await test("23. Tone & Anti-Determinism / Zero Dev-Leak Regression Audit", async () => {
    const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
    const res = runUnifiedAnalysis(sampleInput);
    const proseCorpus = [
      res.masterSynthesis.archetypeTitle,
      res.masterSynthesis.honestVerdict?.decisiveConclusion || "",
      res.crossVerification.executiveSummary,
      res.crossVerification.userLifeSynthesis?.coreEdge || "",
      res.crossVerification.userLifeSynthesis?.wealthAndCareerPlaybook || "",
      res.crossVerification.userLifeSynthesis?.loveAndSocialGuide || "",
      res.natalChart.qizhengSiyu?.plainSummary || "",
      res.natalChart.astrocartography?.headline || "",
    ].join("\n");

    const forbiddenFatalism = ["必然破產", "注定離婚", "必死無疑", "命中注定失敗", "undefined", "NaN", "[object Object]"];
    for (const bad of forbiddenFatalism) {
      assert.equal(proseCorpus.includes(bad), false, `Output prose must not contain forbidden token: ${bad}`);
    }
  });
  await test("25. Brand Identity, Human Manual Positioning & Zero Stale Commercial Copy Audit", async () => {
    const { BRAND_IDENTITY } = await import("@/lib/brand");
    const { PRICING_PLANS } = await import("@/lib/entitlements");
    const { KB_MANIFEST } = await import("@/lib/data/kbManifest.generated");

    assert.equal(BRAND_IDENTITY.pillars.length, 4, "Brand identity must define all 4 foundational pillars");
    const storyCorpus = [BRAND_IDENTITY.manifestoLead, BRAND_IDENTITY.manifestoBody, ...BRAND_IDENTITY.brandStory.paragraphs].join("\n");
    assert.ok(BRAND_IDENTITY.manifestoLead.includes("安靜明鏡") || BRAND_IDENTITY.manifestoLead.includes("讀懂自己"), "Brand manifesto must anchor quiet-mirror self-understanding positioning");
    assert.ok(storyCorpus.includes("交互驗證") && (storyCorpus.includes("分歧") || storyCorpus.includes("差異")), "Brand story must articulate East-West cross-verification and divergence");
    assert.equal(PRICING_PLANS.length, 3, "Commercial architecture must define 3 tiers (Free/Pro/Master)");
    const pricingCorpus = JSON.stringify(PRICING_PLANS);
    assert.equal(pricingCorpus.includes("29 座"), false, "Pricing plans must not contain stale 29-DB copy");
    assert.equal(pricingCorpus.includes("七脈"), false, "Pricing plans must not contain stale 7-system copy");
    assert.ok(KB_MANIFEST.dbFileCount >= 40, "KB manifest must track 40+ classical DB modules");

    // Commercial Formalization Guard: zero open-source repo names / GitHub links leaked into user-facing UI
    const ossLeakRe = /github\.com|GitHub|開源驗證|開源專案|開源演算法|open_777|liber777json|avi-perl|dajiaohuang|fbosch|astronomy-engine|紫微·iztro/;
    for (const uiFile of [
      "src/app/opengraph-image.tsx",
      "src/components/common/GlossaryModal.tsx",
      "src/components/panels/CrossVerificationPanel.tsx",
      "src/components/panels/KabbalahTreeVisualizer.tsx",
      "src/components/panels/NatalChartPanel.tsx",
      "src/components/panels/RunesPanel.tsx",
      "src/components/panels/tarot/TarotLineageDialog.tsx",
      "src/lib/conventions.ts",
    ]) {
      const raw = fs.readFileSync(uiFile, "utf-8").replace(/\/\*[\s\S]*?\*\//g, "");
      const nonComment = raw.split("\n").filter((l) => !l.trim().startsWith("//") && !l.trim().startsWith("import ")).join("\n");
      assert.equal(ossLeakRe.test(nonComment), false, `${uiFile} must not expose open-source repo names or GitHub references in user-facing copy`);
    }
  });
  await test("33. Birth Profile Studio 3-Tab UX, Safe 2-Step Deletion & Gallery Visual Primitives Audit", async () => {
    const fs = await import("node:fs");
    const formSrc = fs.readFileSync("src/components/common/BirthProfileForm.tsx", "utf-8");
    const cssSrc = fs.readFileSync("src/app/globals.css", "utf-8");
    const pageSrc = fs.readFileSync("src/components/StudioAppClient.tsx", "utf-8");

    for (const token of [
      'role="tablist"',
      "生成 / 編輯",
      "收藏命造庫",
      "備份與金庫",
      "新增空白",
      "確認刪除",
      "sticky bottom-0",
      "HOT_CITY_NAMES",
    ]) {
      assert.ok(formSrc.includes(token), `BirthProfileForm.tsx must include UX primitive: ${token}`);
    }

    for (const cssToken of [
      ".mingli-field",
      ".segmented-track",
      ".studio-step-card",
      ".profile-vault-card",
      ".monogram-seal-male",
      ".monogram-seal-female",
      ".masthead-ornament",
    ]) {
      assert.ok(cssSrc.includes(cssToken), `globals.css must define visual token: ${cssToken}`);
    }

    assert.ok(pageSrc.includes("openBirthStudio"), "page.tsx must support direct tab opening for birth studio & saved collection");
    assert.ok(pageSrc.includes("handleUpdateProfile"), "page.tsx must support inline saved profile metadata updates");
  });
  await test("34. Site-Wide Beginner Onboarding, 11-Module Plain Guides & Instant Jargon Translation Audit", async () => {
    const fs = await import("node:fs");
    const {
      PLAIN_TERM_DICTIONARY,
      SECTION_PLAIN_GUIDES,
      extractMatchingPlainTerms,
    } = await import("@/lib/plainGuides");

    const expectedTabs = [
      "overview",
      "cross",
      "personal",
      "bazi",
      "ziwei",
      "natal",
      "humandesign",
      "kabbalah",
      "tarot",
      "runes",
      "liuyao",
      "kline",
      "compat",
      "tools",
    ];
    for (const key of expectedTabs) {
      const g = SECTION_PLAIN_GUIDES[key];
      assert.ok(Boolean(g), `SECTION_PLAIN_GUIDES must define plain-language guide for tab: ${key}`);
      assert.ok(g.oneLiner.length >= 16 && g.analogy.length >= 16, `Guide ${key} must include rich oneLiner and analogy`);
      assert.equal(g.readingSteps.length, 3, `Guide ${key} must provide 3 concrete beginner reading steps`);
      assert.ok(g.avoidPitfall.length >= 16, `Guide ${key} must include anti-fatalism avoidPitfall note`);
      for (const tk of g.keyTerms) {
        assert.ok(Boolean(PLAIN_TERM_DICTIONARY[tk]), `Guide ${key} references unknown PLAIN_TERM_DICTIONARY key: ${tk}`);
      }
    }

    for (const modernTerm of [
      "四參合定用",
      "人類原廠使用說明書",
      "水星逆行",
      "七政四餘",
      "地理占星ACG",
      "人類圖四箭頭",
      "紫微四化互飛",
      "西洋比較盤",
    ]) {
      assert.ok(Boolean(PLAIN_TERM_DICTIONARY[modernTerm]), `PLAIN_TERM_DICTIONARY must cover 2026 term: ${modernTerm}`);
    }

    const autoMatched = extractMatchingPlainTerms("先看喜用神與三方四正，再對照四參合定用與水星逆行");
    assert.ok(autoMatched.includes("喜用神") && autoMatched.includes("四參合定用"), "extractMatchingPlainTerms must auto-detect jargon terms");

    const onboardingSrc = fs.readFileSync("src/components/common/OnboardingGuide.tsx", "utf-8");
    assert.ok(onboardingSrc.includes("我現在想看什麼？") || onboardingSrc.includes("我想先看什麼？"), "OnboardingTourDialog must provide intent-based quick-start router");
    assert.ok(onboardingSrc.includes('variant="chip"'), "OnboardingTourDialog must include interactive TermExplain chip demos");
    assert.equal(onboardingSrc.includes("墨玉金箋"), false, "OnboardingGuide must use current theme name 玄玉夜覽");

    const pageSrc = fs.readFileSync("src/components/StudioAppClient.tsx", "utf-8");
    assert.ok(pageSrc.includes("SECTION_PLAIN_GUIDES"), "page.tsx must wire contextual 11-module plain-language guides");
    assert.ok(pageSrc.includes("新手導覽・場景快導"), "page.tsx sidebar must provide permanent re-entry to beginner onboarding tour");
  });
  await test("35. GENSHU Flat Wabi-Sabi CIS, Taiji Polarity, Unified AppDialog & Pigment Purity Audit", async () => {
    const fs = await import("node:fs");

    for (const requiredArtFile of [
      "BRAND_CIS.md",
      "src/lib/palette.ts",
      "src/components/common/BrandEmblem.tsx",
      "src/components/common/TaijiThemeToggle.tsx",
      "src/components/common/EditorialPrimitives.tsx",
      "public/brand/sumi-ink-day.jpg",
      "public/brand/sumi-ink-night.jpg",
    ]) {
      assert.ok(fs.existsSync(requiredArtFile), `GENSHU CIS asset must exist: ${requiredArtFile}`);
    }

    // Ensure deprecated 3D red-gold assets remain purged
    for (const deprecatedAsset of [
      "public/brand/emblem-seal.png",
      "public/brand/hero-art-day.jpg",
      "public/brand/hero-art-night.jpg",
    ]) {
      assert.equal(fs.existsSync(deprecatedAsset), false, `Deprecated 3D artwork must stay removed: ${deprecatedAsset}`);
    }

    const emblemSrc = fs.readFileSync("src/components/common/BrandEmblem.tsx", "utf-8");
    assert.ok(
      emblemSrc.includes("<svg") &&
        emblemSrc.includes("/brand/sumi-ink-day.jpg") &&
        emblemSrc.includes("/brand/sumi-ink-night.jpg"),
      "BrandEmblem.tsx must render pure flat monochrome Enso-Taiji SVG & monochrome sumi-ink backdrops"
    );

    const brandSrc = fs.readFileSync("src/lib/brand.ts", "utf-8");
    assert.ok(brandSrc.includes('enName: "GENSHU"'), "brand.ts must define official English brand name GENSHU");
    const pageSrc = fs.readFileSync("src/components/StudioAppClient.tsx", "utf-8");
    const headerSrc = fs.readFileSync("src/components/layout/StudioHeader.tsx", "utf-8");
    assert.ok(
      (pageSrc.includes("GENSHU") || pageSrc.includes("BrandLockup")) && headerSrc.includes("TaijiThemeToggle"),
      "StudioAppClient + StudioHeader must integrate GENSHU wordmark and TaijiThemeToggle"
    );

    // All 4 primary common modals must be unified onto AppDialog (zero hand-rolled createPortal drift)
    for (const modalFile of [
      "src/components/common/PricingModal.tsx",
      "src/components/common/CommercialInfoModal.tsx",
      "src/components/common/GlossaryModal.tsx",
    ]) {
      const src = fs.readFileSync(modalFile, "utf-8");
      assert.ok(src.includes("AppDialog"), `${modalFile} must use unified AppDialog primitive`);
      assert.equal(src.includes("createPortal"), false, `${modalFile} must not hand-roll createPortal overlays`);
    }

    // Verify Flat Song-Wabi-Sabi, Unified Brand Accent, 4-Tier Tag & 5-Tier Typography CSS tokens exist
    const cssSrc = fs.readFileSync("src/app/globals.css", "utf-8");
    for (const token of [
      "--accent-brand",
      "--wuxing-wood",
      "--wuxing-fire",
      "--wuxing-earth",
      "--wuxing-metal",
      "--wuxing-water",
      ".wuxing-wood",
      "--shadow-card: none",
      ".song-couplet-plate",
      ".vertical-seal-tag",
      ".tag-neutral",
      ".btn-secondary",
      ".type-display",
      ".type-heading",
      ".type-body",
      "mix-blend-mode: multiply",
      "mix-blend-mode: screen",
      ".gallery-stage-dark",
      ".archival-corner-frame",
      ".editorial-eyebrow",
    ]) {
      assert.ok(cssSrc.includes(token), `globals.css must define GENSHU Song-Wabi-Sabi token: ${token}`);
    }
    assert.ok(fs.existsSync("src/components/common/WuXingGlazePrimitives.tsx"), "WuXingGlazePrimitives.tsx must exist");
    const bindruneEngineSrc = fs.readFileSync("src/lib/engines/bindruneEngine.ts", "utf-8");
    assert.equal(
      bindruneEngineSrc.includes("#10b981") || bindruneEngineSrc.includes("#0ea5e9"),
      false,
      "bindruneEngine.ts WUXING_THEME_COLORS must use Song five-kiln ceramic tones instead of neon Tailwind hexes"
    );
    assert.equal(
      cssSrc.includes("hue-rotate(172deg)"),
      false,
      "globals.css must not tint pure-white sumi-ink backdrop with hue-rotate (causes grey-blue rectangle artifact)"
    );

    // Verify external brand touchpoints carry GENSHU (no stale MingLi Studio brand drift)
    for (const touchpoint of [
      "src/lib/renderers/shareCardRenderer.ts",
      "src/components/common/DestinyShareCardModal.tsx",
      "src/lib/reportExporter.ts",
      "public/offline.html",
    ]) {
      const src = fs.readFileSync(touchpoint, "utf-8");
      assert.ok(src.includes("GENSHU"), `${touchpoint} must carry official GENSHU brand identity`);
      assert.equal(src.includes("MingLi Studio"), false, `${touchpoint} must not contain stale MingLi Studio label`);
    }

    // CIS v4.0 Cross-Touchpoint Token Synchronization Guard (zero surface hex drift)
    const paletteSrc = fs.readFileSync("src/lib/palette.ts", "utf-8");
    const layoutSrc = fs.readFileSync("src/app/layout.tsx", "utf-8");
    const manifestSrc = fs.readFileSync("src/app/manifest.ts", "utf-8");
    const offlineSrc = fs.readFileSync("public/offline.html", "utf-8");
    const ogSrc = fs.readFileSync("src/app/opengraph-image.tsx", "utf-8");
    assert.ok(cssSrc.includes("--bg-page: #e3dcd0") && paletteSrc.includes('canvas: "#e3dcd0"'), "CIS v4.0 Yang canvas (#e3dcd0) must match between globals.css and palette.ts");
    assert.ok(cssSrc.includes("--bg-page: #11100e") && paletteSrc.includes('canvas: "#11100e"'), "CIS v4.0 Yin canvas (#11100e) must match between globals.css and palette.ts");
    assert.ok(layoutSrc.includes("#e3dcd0") && layoutSrc.includes("#11100e"), "layout.tsx viewport themeColor must match CIS v4.0 Yang/Yin canvas");
    assert.ok(manifestSrc.includes("GENSHU_PALETTE.yang.canvas") && manifestSrc.includes("GENSHU_PALETTE.yang.brand"), "src/app/manifest.ts must bind directly to GENSHU_PALETTE Yang canvas & Ru-Ware Celadon");
    assert.equal(fs.existsSync("public/manifest.webmanifest"), false, "public/manifest.webmanifest must not collide with dynamic src/app/manifest.ts");
    assert.ok(offlineSrc.includes("#e3dcd0") && offlineSrc.includes("#11100e"), "offline.html must match CIS v4.0 Yang/Yin canvas");
    assert.ok(ogSrc.includes("GENSHU_PALETTE"), "opengraph-image.tsx must bind directly to GENSHU_PALETTE");

    // Verify BrandEmblem & CelestialArchivalBackdrop are anchored across Shell, Hero & 404
    for (const brandHost of [
      "src/components/StudioAppClient.tsx",
      "src/components/panels/MasterOverviewPanel.tsx",
      "src/app/not-found.tsx",
      "src/app/error.tsx",
    ]) {
      const src = fs.readFileSync(brandHost, "utf-8");
      assert.ok(src.includes("BrandEmblem"), `${brandHost} must render unified BrandEmblem`);
    }

    // Verify purged panels contain zero hardcoded Tailwind rainbow hue drift
    const driftRe = /\b(bg|text|border)-(emerald|amber|rose|violet|sky|slate)-[0-9]{2,3}\b/;
    for (const cleanPanel of [
      "src/components/panels/RunesPanel.tsx",
      "src/components/panels/LiuYaoPanel.tsx",
      "src/components/panels/FengShuiLuopan.tsx",
      "src/components/panels/BindruneStudio.tsx",
      "src/components/panels/KabbalahTreeVisualizer.tsx",
      "src/components/panels/KabbalahTree3DCanvas.tsx",
    ]) {
      const src = fs.readFileSync(cleanPanel, "utf-8");
      assert.equal(driftRe.test(src), false, `${cleanPanel} must use semantic mineral pigment tokens instead of hardcoded Tailwind hues`);
    }

    // Verify unified SongFolioHero CIS framing & zero duplicate full-width InfoExplainer banners across sub-page panels
    const editorialPrimSrc = fs.readFileSync("src/components/common/EditorialPrimitives.tsx", "utf-8");
    assert.ok(editorialPrimSrc.includes("export function SongFolioHero"), "EditorialPrimitives.tsx must export unified SongFolioHero");
    const nonCompactInfoRe = /<InfoExplainer(?![^>]*compact)/;
    for (const folioPanel of [
      "src/components/panels/PersonalDossierPanel.tsx",
      "src/components/panels/CrossVerificationPanel.tsx",
      "src/components/panels/BaziPanel.tsx",
      "src/components/panels/ZiWeiGrid.tsx",
      "src/components/panels/NatalChartPanel.tsx",
      "src/components/panels/HumanDesignPanel.tsx",
      "src/components/panels/FortuneKLineChart.tsx",
      "src/components/panels/RunesPanel.tsx",
      "src/components/panels/LiuYaoPanel.tsx",
      "src/components/panels/QimenStudioPanel.tsx",
    ]) {
      const src = fs.readFileSync(folioPanel, "utf-8");
      assert.ok(src.includes("SongFolioHero"), `${folioPanel} must adopt unified SongFolioHero CIS framing`);
      assert.equal(
        nonCompactInfoRe.test(src),
        false,
        `${folioPanel} must embed compact InfoExplainer inside its Folio header instead of duplicating full-width banners`
      );
    }
  });
  await test("45. Expanded Glossary (+18 entries), Unified Full-Text Search & 14-Book Classical Encyclopedia (v7.3)", async () => {
    const { GLOSSARY_LIST } = await import("@/lib/glossary");
    const { searchUnifiedKnowledge } = await import("@/lib/data/unifiedKnowledgeRegistry");

    assert.ok(GLOSSARY_LIST.length >= 90, `Glossary must have >= 90 rich entries, found ${GLOSSARY_LIST.length}`);
    const termSet = new Set(GLOSSARY_LIST.map((g) => g.term));
    assert.equal(termSet.size, GLOSSARY_LIST.length, "All glossary terms must be unique");
    assert.ok(termSet.has("三奇貴人（天上・地下・人中三奇）"), "Glossary must include 三奇貴人");
    assert.ok(termSet.has("同柱合沖並見（《子平真詮》貪合忘沖辨證）"), "Glossary must include 同柱合沖並見");
    assert.ok(termSet.has("卡巴拉生命之樹（10 質點 × 22 路徑 × 32 智慧之道）"), "Glossary must include 卡巴拉生命之樹");

    const sanQiHits = searchUnifiedKnowledge("三奇貴人", 10);
    assert.ok(sanQiHits.some((h) => h.id.startsWith("ss56-")), "Unified search must index 56-star BaZi ShenSha DB");
    const siHuaHits = searchUnifiedKnowledge("化忌", 15);
    assert.ok(siHuaHits.some((h) => h.id.startsWith("zwsh-")), "Unified search must index ZiWei 48 Flying SiHua DB");
    const kabHits = searchUnifiedKnowledge("生命之樹", 15);
    assert.ok(kabHits.some((h) => h.id.startsWith("kab-s-")), "Unified search must index Kabbalah Sephiroth DB");
    const p9Hits = searchUnifiedKnowledge("九運", 15);
    assert.ok(p9Hits.some((h) => h.id.startsWith("xk-p9-")), "Unified search must index Period-9 Xuan Kong 24 Mountains DB");
  });
  await test("48. GENSHU CIS v6.2: Official SVG Brand Kit, SVG Favicon, Per-Module OG Images, Commercial Thesis & Complete BI/EI Guidelines", async () => {
    const requiredBrandAssets = [
      "public/favicon.svg",
      "public/brand/genshu-mark-yang.svg",
      "public/brand/genshu-mark-yin.svg",
      "public/brand/genshu-lockup-yang.svg",
      "public/brand/genshu-lockup-yin.svg",
      "src/app/opengraph-image.tsx",
      "src/app/[module]/opengraph-image.tsx",
      "public/brand/sumi-ink-day.jpg",
      "public/brand/sumi-ink-night.jpg",
      "public/brand/celestial-armillary-day.jpg",
      "public/brand/celestial-armillary-night.jpg",
      "public/brand/iching-plum-day.jpg",
      "public/brand/iching-plum-night.jpg",
      "public/brand/tarot-tree-day.jpg",
      "public/brand/tarot-tree-night.jpg",
      "public/brand/fengshui-mountain-day.jpg",
      "public/brand/fengshui-mountain-night.jpg",
      "public/fonts/Erilaz-Regular.woff2",
    ];
    for (const rel of requiredBrandAssets) {
      assert.ok(fs.existsSync(path.join(process.cwd(), rel)), `Missing CIS v6.2 brand asset: ${rel}`);
    }

    // Verify OG images use the F6 pure-flat sculptural Enso-Taiji SVG path & single-source Song kiln palette
    const rootOg = fs.readFileSync(path.join(process.cwd(), "src/app/opengraph-image.tsx"), "utf8");
    const modOg = fs.readFileSync(path.join(process.cwd(), "src/app/[module]/opengraph-image.tsx"), "utf8");
    assert.ok(
      rootOg.includes("M36.37 15.92") && rootOg.includes("M 23.07 10.54"),
      "Root OG image must render official F6 sculptural Enso-Taiji Pivot Mark SVG"
    );
    assert.ok(
      modOg.includes("M36.37 15.92") &&
        modOg.includes("M 23.07 10.54") &&
        modOg.includes("generateStaticParams") &&
        (modOg.includes("TRI_GROUND_VI_SPECS") || modOg.includes("SUB_BRAND_KILN_PALETTE")) &&
        (modOg.includes("GENSHU_PALETTE.yang.brand") || modOg.includes("GENSHU_PALETTE.yang.gold")),
      "Module OG image must statically prerender F6 Enso-Taiji cards using single-source Song kiln palette"
    );

    // Verify BrandEmblem F6 sculptural paths, Same-Kiln Distinct-Glaze matrix & WCAG AA calibrated lockup SVG
    const emblemSrc = fs.readFileSync(path.join(process.cwd(), "src/components/common/BrandEmblem.tsx"), "utf8");
    assert.ok(
      emblemSrc.includes("GENSHU_ENSO_PATH") &&
        emblemSrc.includes("GENSHU_TAIJI_PATH") &&
        emblemSrc.includes("SUB_BRAND_KILN_PALETTE") &&
        emblemSrc.includes('kiln === "tarot"') &&
        emblemSrc.includes('kiln === "bazi"') &&
        emblemSrc.includes('kiln === "ziwei"'),
      "BrandEmblem must export F6 sculptural paths and support Same-Kiln Distinct-Glaze sub-brand emblems (tarot/bazi/ziwei)"
    );
    const lockupYangSvg = fs.readFileSync(path.join(process.cwd(), "public/brand/genshu-lockup-yang.svg"), "utf8");
    assert.ok(
      lockupYangSvg.includes("#82602d") && !lockupYangSvg.includes("#94723d"),
      "genshu-lockup-yang.svg must use WCAG 2.2 AA calibrated Tea-Gold (#82602d)"
    );

    // Verify layout registers /favicon.svg
    const layoutSrc = fs.readFileSync(path.join(process.cwd(), "src/app/layout.tsx"), "utf8");
    assert.ok(layoutSrc.includes("/favicon.svg"), "layout.tsx must register /favicon.svg");

    // Verify BRAND_CIS.md includes CIS v6.2 Commercial Thesis, EI/BI & Cross-platform sections
    const cisSrc = fs.readFileSync(path.join(process.cwd(), "BRAND_CIS.md"), "utf8");
    assert.ok(
      cisSrc.includes("CIS v6.2") &&
        cisSrc.includes("商業邏輯與投資價值主張") &&
        cisSrc.includes("EI 編輯與語調識別") &&
        cisSrc.includes("BI 行為與動效識別") &&
        cisSrc.includes("零 Emoji") &&
        cisSrc.includes("genshu-lockup-yang.svg") &&
        cisSrc.includes("Erilaz-Regular.woff2"),
      "BRAND_CIS.md must include CIS v6.2 Commercial Thesis, EI/BI, Zero-Emoji & official SVG/font asset guidelines"
    );

    // Verify PaywallGate & PricingModal CIS v5.0 alignment & zero-clipping layout
    const paywallSrc = fs.readFileSync(path.join(process.cwd(), "src/components/common/PaywallGate.tsx"), "utf8");
    assert.ok(paywallSrc.includes("BrandEmblem") && paywallSrc.includes("PRICING_PLANS"), "PaywallGate must use BrandEmblem & dynamic PRICING_PLANS");
    assert.equal(paywallSrc.includes("max-h-[360px]"), false, "PaywallGate must not clip unlock card with fixed max-h-[360px]");

    const checkoutSrc = fs.readFileSync(path.join(process.cwd(), "src/app/api/checkout/route.ts"), "utf8");
    assert.ok(checkoutSrc.includes("深度覺察版 Pro") && checkoutSrc.includes("顧問旗艦版 Master"), "checkout API must use official CIS tier names");
  });
  // Test #62: Zero-Emoji Editorial Policy Regression Guard (v9.21)
  await test("62. Zero-Emoji Editorial Policy: Zero Pictorial Emojis Across src/ & Policy Documented", async () => {
    const emojiRe = /[\u{1F300}-\u{1F6FF}\u{1F900}-\u{1FAFF}\u26A0\u26A1\u2702-\u2705\u2728\u274C\u274E\u2753-\u2755\u2757\u2764\u2B50\u2B55\u23F0-\u23F3]/u;
    const violations = [];
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walk(full);
        } else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) {
          const content = fs.readFileSync(full, "utf8");
          const match = content.match(emojiRe);
          if (match) violations.push(`${path.relative(process.cwd(), full)} (${match[0]})`);
        }
      }
    };
    walk(path.join(process.cwd(), "src"));
    assert.equal(violations.length, 0, `Found forbidden pictorial emojis in src/: ${violations.join(", ")}`);

    const archDoc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
    assert.ok(archDoc.includes("Zero-Emoji Editorial Policy"), "Architecture doc must document Zero-Emoji Editorial Policy");
  });

  // Test #66: Clean Architecture Layer Boundary Guard (app -> components -> engines -> data -> types)
  await test("66. Clean Architecture Layer Boundary Guard (0 cross-layer violations)", async () => {
    const violations = [];
    const impRe = /from\s+["']([^"']+)["']/g;
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(entry.name)) {
          const rel = path.relative(process.cwd(), full).replace(/\\/g, "/");
          const content = fs.readFileSync(full, "utf8");
          let m;
          while ((m = impRe.exec(content)) !== null) {
            const target = m[1];
            if (rel.startsWith("src/lib/") && (target.includes("/components") || target.includes("@/app"))) {
              violations.push(`${rel} -> ${target} (lib must not import components/app)`);
            }
            if (rel.startsWith("src/lib/data/") && (target.includes("/engines") || target.startsWith("../engines"))) {
              violations.push(`${rel} -> ${target} (data must not import engines)`);
            }
            if (rel.startsWith("src/components/") && target.startsWith("@/app/")) {
              violations.push(`${rel} -> ${target} (components must not import app routes)`);
            }
          }
        }
      }
    };
    walk(path.join(process.cwd(), "src"));
    assert.equal(violations.length, 0, `Architecture layer violations found:\n${violations.join("\n")}`);
  });

  // Test #68: Zhouyi 384 XiaoXiang & Ten Wings Completeness Guard (v9.35)
  await test("68. Zhouyi 384 XiaoXiang & Ten Wings (繫辭・說卦・序卦・雜卦・文言) Completeness Guard", async () => {
    const yaoSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/data/iching384YaoCiDB.ts"), "utf8");
    const xxMatches = yaoSrc.match(/xiaoXiang:\s*"[^"]+"/g) || [];
    assert.ok(xxMatches.length >= 384 && xxMatches.length <= 386, `Expected 384-386 xiaoXiang entries (384 Yao + YongJiu/YongLiu), found ${xxMatches.length}`);

    const twSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/data/ichingTenWingsDB.ts"), "utf8");
    for (const slug of ["xici-shang", "xici-xia", "shuogua", "xugua", "zagua"]) {
      assert.ok(twSrc.includes(`"slug": "${slug}"`), `ichingTenWingsDB.ts must contain treatise ${slug}`);
    }
    assert.ok(twSrc.includes("乾・文言傳") && twSrc.includes("坤・文言傳"), "ichingTenWingsDB.ts must include Qian & Kun Wenyan");
  });

  // Test #69: Runes Engine Manual Casting, Multi-Dialect Transliterator & Epigraphic Canon Guard (v9.37-v9.39)
  await test("69. Runes Engine Manual Casting, Multi-Dialect Transliterator & Epigraphic Canon Guard", async () => {
    const runesEngineSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/engines/runesEngine.ts"), "utf8");
    for (const fn of ["export function evaluateManualRunes", "export function transliterateToRunes", "export function decodeRunesToLatin"]) {
      assert.ok(runesEngineSrc.includes(fn), `runesEngine.ts must export ${fn}`);
    }
    const runesDbSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/data/runesElderFutharkDB.ts"), "utf8");
    assert.equal((runesDbSrc.match(/protoGermanic:/g) || []).length, 24, "All 24 runes must define protoGermanic");
    assert.equal((runesDbSrc.match(/epigraphicNote:/g) || []).length, 24, "All 24 runes must define epigraphicNote");
    const runesPanelSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/RunesPanel.tsx"), "utf8");
    assert.ok(runesPanelSrc.includes("實體自選排盤") && runesPanelSrc.includes("古字轉寫・銘文"), "RunesPanel.tsx must render manual picking and transliterator tabs");
    assert.equal(runesPanelSrc.includes("genshu-norns-preview"), true, "RunesPanel.tsx must use deterministic initial preview seed to avoid SSR hydration mismatch");

    // Epigraphic SVG & Bindrune geometry invariants (all 24 runes in-bounds + key stroke topology)
    const { ELDER_FUTHARK_24 } = await import("@/lib/data/runesElderFutharkDB");
    const { buildChiseledRunePaths } = await import("@/lib/engines/runesEngine");
    const { BINDRUNE_RUNE_META } = await import("@/lib/engines/bindruneEngine");
    assert.equal(ELDER_FUTHARK_24.length, 24);
    assert.ok(
      runesPanelSrc.includes('filterUnits="userSpaceOnUse"'),
      "RunesPanel.tsx rune drop-shadow filter must use filterUnits='userSpaceOnUse' so zero-width vertical Isa never clips out",
    );
    const bindruneSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/engines/bindruneEngine.ts"), "utf8");
    assert.ok(
      bindruneSrc.includes('id="bindruneEmbossDark" filterUnits="userSpaceOnUse"'),
      "bindruneEngine.ts filters must use filterUnits='userSpaceOnUse' for solo vertical Isa safety",
    );
    assert.ok(
      fs.existsSync(path.join(process.cwd(), "public/fonts/Erilaz-Regular.woff2")) &&
        fs.existsSync(path.join(process.cwd(), "public/fonts/Erilaz-OFL.txt")),
      "Self-hosted Erilaz-Regular.woff2 & SIL OFL 1.1 license must exist in public/fonts/",
    );
    const globalsCss = fs.readFileSync(path.join(process.cwd(), "src/app/globals.css"), "utf8");
    assert.ok(
      globalsCss.includes('font-family: "Erilaz"') && globalsCss.includes("unicode-range: U+16A0-16FF"),
      "globals.css must declare scoped @font-face for Erilaz Runic block U+16A0-16FF",
    );
    for (const r of ELDER_FUTHARK_24) {
      assert.ok(r.svgPaths.length >= 1, `${r.id} must define svgPaths`);
      assert.ok(
        typeof r.svgOutlinePath === "string" && r.svgOutlinePath.includes("C") && r.svgOutlinePath.includes("Z"),
        `${r.id} must define sculpted cubic-Bezier svgOutlinePath`,
      );
      const oNums = r.svgOutlinePath.match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      assert.ok(oNums.length >= 16 && oNums.length % 2 === 0, `${r.id} svgOutlinePath must contain valid coordinate pairs`);
      const oxs = oNums.filter((_, idx) => idx % 2 === 0);
      const oys = oNums.filter((_, idx) => idx % 2 === 1);
      assert.ok(Math.min(...oxs) >= 8 && Math.max(...oxs) <= 52, `${r.id} svgOutlinePath x out of 60px viewBox safe margin`);
      assert.ok(Math.min(...oys) >= 12 && Math.max(...oys) <= 78, `${r.id} svgOutlinePath y out of 90px viewBox safe margin`);
      assert.ok(Math.max(...oxs) - Math.min(...oxs) >= 3.5, `${r.id} svgOutlinePath must have non-zero width (Isa visibility guard)`);
      const nums = r.svgPaths.join(" ").match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      assert.ok(nums.length >= 4 && nums.length % 2 === 0, `${r.id} svgPaths must contain valid coordinate pairs`);
      for (let i = 0; i < nums.length; i += 2) {
        assert.ok(nums[i] >= 6 && nums[i] <= 54, `${r.id} x=${nums[i]} out of 60px viewBox safe margin`);
        assert.ok(nums[i + 1] >= 12 && nums[i + 1] <= 78, `${r.id} y=${nums[i + 1]} out of 90px viewBox safe margin`);
      }
      const chiseled = buildChiseledRunePaths(r.svgPaths, 3.2);
      assert.ok(chiseled.length >= 1, `${r.id} must generate chiseled filled polygons`);
      const cNums = chiseled.join(" ").match(/-?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
      const xs = cNums.filter((_, idx) => idx % 2 === 0);
      assert.ok(Math.max(...xs) - Math.min(...xs) >= 2.5, `${r.id} chiseled contour must have non-zero width (Isa safety)`);
      const meta = BINDRUNE_RUNE_META[r.id];
      assert.ok(meta && meta.segments.length >= 1, `BINDRUNE_RUNE_META must define segments for ${r.id}`);
    }
    const byId = Object.fromEntries(ELDER_FUTHARK_24.map((r) => [r.id, r]));
    // Fehu: strictly parallel 45° upward branches flush to top
    assert.deepEqual(byId.fehu.svgPaths, ["M16 22 L16 68", "M16 37 L31 22", "M16 50 L44 22"]);
    // Raidho: single continuous mitered path + Bindrune leg synced to Erilaz lower-bowl junction
    assert.deepEqual(byId.raidho.svgPaths, ["M18 68 L18 23 L41 34 L18 46 L42 68"]);
    assert.ok(
      BINDRUNE_RUNE_META.raidho.segments[3][0] >= 0 && BINDRUNE_RUNE_META.raidho.segments[3][0] <= 0.2,
      "Bindrune Raidho leg must anchor near stave / Erilaz lower-bowl junction",
    );
    // Jera: interlocking 180°-symmetric chevrons
    assert.deepEqual(byId.jera.svgPaths, ["M31 24 L14 38 L31 52", "M29 38 L46 52 L29 66"]);
    // Hagalaz: gentle 32.5° diagonal bar (not steep N-like slope)
    assert.deepEqual(byId.hagalaz.svgPaths, ["M19 22 L19 68", "M41 22 L41 68", "M19 38 L41 52"]);
    // Othala: mathematically collinear diamond + crossed legs
    assert.deepEqual(byId.othala.svgPaths, ["M18 67 L44 39 L30 23 L16 39 L42 67"]);
    // Sowilo: canonical 3-stroke Gallehus/Vadstena lightning bolt ᛋ (true 180° rotational symmetry) & zero raw Unicode codepoint leaks
    assert.equal(byId.sowilo.glyph, "ᛋ", "Sowilo must use canonical 3-stroke lightning glyph ᛋ");
    assert.equal(BINDRUNE_RUNE_META.sowilo.segments.length, 3, "Bindrune Sowilo must be 3-stroke lightning bolt");
    assert.ok(!runesPanelSrc.includes("U+16"), "RunesPanel.tsx must not expose raw Unicode codepoints (U+16xx) to users");
    for (const r of ELDER_FUTHARK_24) {
      assert.ok(!(r.epigraphicNote || "").includes("U+16"), `${r.id} epigraphicNote must not expose raw Unicode codepoints`);
    }
  });

  await test("Modular Pillar Sub-Components Editorial & CIS Purity Guard", () => {
    const driftRe = /\b(bg|text|border)-(emerald|amber|rose|violet|sky|slate)-[0-9]{2,3}\b/;
    const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}]/u;
    const devJargonRe = /\b(v9\.[0-9]+|astronomy-engine|lunar-typescript|iztro)\b/i;

    for (const modFile of [
      "src/components/panels/hd/HumanDesignTransitCard.tsx",
      "src/components/panels/qimen/DaLiuRenOracleSection.tsx",
      "src/components/panels/astro/AstroPatternsAndProfectionCard.tsx",
      "src/components/panels/compat/VedicAndHdCompatSection.tsx",
      "src/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard.tsx",
      "src/components/panels/iching/LiuYaoYingQiCard.tsx",
      "src/components/panels/timing/DailyAlmanacDeepCard.tsx",
      "src/components/panels/naming/NamePhoneticsAndRecCard.tsx",
      "src/components/panels/fengshui/XuanKongBaZhaiCard.tsx",
      "src/components/panels/kabbalah/KabbalahShem72Card.tsx",
      "src/components/panels/overview/AiChartExportCard.tsx",
    ]) {
      assert.ok(fs.existsSync(modFile), `${modFile} must exist`);
      const src = fs.readFileSync(modFile, "utf-8");
      assert.equal(driftRe.test(src), false, `${modFile} must use semantic CIS pigment tokens`);
      assert.equal(emojiRe.test(src), false, `${modFile} must contain zero pictorial emojis`);
      assert.equal(devJargonRe.test(src), false, `${modFile} must not expose internal versions or library jargon`);
    }
  });

  // Test #70: AI-Readiness, Modular Types Barrel, Inline Script Syntax & Doc-Drift Guard (v9.65)
  await test("70. AI-Readiness: Modular Types Barrel, Inline Layout Script Syntax & Zero Doc-Drift Guard", () => {
    // 1. Verify src/lib/types.ts stays a lightweight barrel re-exporting all 5 domain modules
    const typesBarrel = fs.readFileSync(path.join(process.cwd(), "src/lib/types.ts"), "utf8");
    assert.ok(typesBarrel.split("\n").length <= 60, "src/lib/types.ts must remain a lightweight barrel facade (<= 60 lines)");
    for (const domain of ["core", "eastern", "western", "tarotRunes", "synthesis"]) {
      assert.ok(
        fs.existsSync(path.join(process.cwd(), `src/lib/types/${domain}.ts`)),
        `src/lib/types/${domain}.ts must exist`,
      );
      assert.ok(typesBarrel.includes(`./types/${domain}`), `src/lib/types.ts must re-export ./types/${domain}`);
    }

    // 2. Verify Playwright E2E smoke test script & npm script exist
    assert.ok(fs.existsSync(path.join(process.cwd(), "scripts/smoke-e2e.mjs")), "scripts/smoke-e2e.mjs must exist");
    const pkg = JSON.parse(fs.readFileSync(path.join(process.cwd(), "package.json"), "utf8"));
    assert.ok(pkg.scripts && pkg.scripts["test:e2e"], "package.json must define test:e2e script");

    // 3. Parse inline <script> strings in src/app/layout.tsx to guarantee zero JS syntax errors at runtime
    const layoutSrc = fs.readFileSync(path.join(process.cwd(), "src/app/layout.tsx"), "utf8");
    for (const constName of ["PWA_BOOT_GUARD", "ANTI_COPY_GUARD"]) {
      const m = layoutSrc.match(new RegExp(`const ${constName} = \`([\\s\\S]*?)\`;`));
      assert.ok(m && m[1], `layout.tsx must define inline script constant ${constName}`);
      // Evaluate template-literal unescaping semantics and verify JS syntax parses cleanly
      const scriptBody = m[1].replace(/\\"/g, '"').replace(/\\'/g, "'");
      assert.doesNotThrow(() => new Function(scriptBody), `${constName} in layout.tsx must be valid JS syntax`);
    }

    // 4. Prevent stale legacy count drift in AI/developer contract docs & ensure docs/README.md hub exists
    assert.ok(fs.existsSync(path.join(process.cwd(), "docs/README.md")), "docs/README.md master documentation hub must exist");
    const staleDocCountRe = /\b(54 DBs|55 DBs|55 Classical|58 classical DB|59 Classical|59 DBs|48 engines|69 tests|69\/69|83\/83|52-route|52 條建置路由|52 建置路由|35\/35|16\/16)\b/;
    for (const docFile of [
      "AGENTS.md",
      "README.md",
      "ARCHITECTURE.md",
      "CONTRIBUTING.md",
      "docs/README.md",
      "docs/AI_DEVELOPER_GUIDE.md",
      "docs/BUSINESS_BLUEPRINT.md",
      "docs/PITCH_DECK_SCRIPT.md",
      "src/app/llms.txt/route.ts",
      ".agent/rules/genshu-core.md",
      "skills/mingli-unified/SKILL.md",
      "skills/playwright-e2e-and-tdd/SKILL.md",
      ".github/pull_request_template.md",
    ]) {
      const docSrc = fs.readFileSync(path.join(process.cwd(), docFile), "utf8");
      const match = docSrc.match(staleDocCountRe);
      assert.equal(match, null, `${docFile} contains stale hardcoded count (${match?.[0]}); defer to kbManifest.generated.ts / npm run verify`);
    }
    const skillSrc = fs.readFileSync(path.join(process.cwd(), "skills/mingli-unified/SKILL.md"), "utf8");
    assert.equal(skillSrc.includes("POST /api/consult"), false, "skills/mingli-unified/SKILL.md must not list sunset POST /api/consult endpoint");

    // 5. Verify GEO llms.txt & MCP 2026 read-only deterministic annotations
    assert.ok(fs.existsSync(path.join(process.cwd(), "src/app/llms.txt/route.ts")), "src/app/llms.txt/route.ts must exist for AI search discovery");
    assert.equal(fs.existsSync(path.join(process.cwd(), "public/llms.txt")), false, "public/llms.txt must not collide with dynamic src/app/llms.txt/route.ts");
    const nextCfgSrc = fs.readFileSync(path.join(process.cwd(), "next.config.ts"), "utf8");
    // 5b. Zero Meaningless Developer Codes / Raw Enum Leaks in Consumer UI Guard (v11.24)
    const forbiddenUiCodes = ["SIG-BZ", "SIG-ZW", "SIG-AS", "SIG-HD", "MID_CALIBRATE", "HIGH_LEVERAGE", "LOW_GUARD", "PRACTITIONER SIGNAL VIEW", "Pro Telemetry", "RULE: {active.id}", "六層十九卷"];
    for (const uiFile of [
      "src/components/panels/PersonalDossierPanel.tsx",
      "src/components/common/ProSignalTelemetryDeck.tsx",
      "src/components/common/SchoolConflictArbitrationChamber.tsx",
      "src/components/panels/MasterOverviewPanel.tsx",
      "src/components/StudioAppClient.tsx",
      "src/components/layout/ArchivalBreadcrumb.tsx",
      "src/components/layout/MobileBottomNav.tsx",
    ]) {
      const uiSrc = fs.readFileSync(path.join(process.cwd(), uiFile), "utf8");
      for (const bad of forbiddenUiCodes) {
        assert.equal(uiSrc.includes(bad), false, `${uiFile} must not render meaningless developer code or stale copy: ${bad}`);
      }
    }
    // 5c. Zero Open-Source Project / Repo Handle Leaks in Consumer-Facing Copy Guard (v11.39)
    const forbiddenOpenSourceLeaks = [
      "參照開源專案",
      "jdempcy/hdkit",
      "bodygraph-api",
      "mdnm/kaabalah",
      "katelouie/stellium",
      "g-battaglia/kerykeion",
      "cantian-ai/bazi-mcp",
      "veritasian/colorlife",
      "ZHENYI-ORG/Zhenyi-bazi",
      "mystilight-8char",
      "donma/LunarData",
      "qianye-wuyu/yueyuan-bazi",
      "HeiGeAi/HeiGe-SuanMing",
      "Armillary / Kerykeion",
      "DoWhy 概念",
      "Three.js",
      "lunar-typescript",
    ];
    for (const consumerFile of [
      "src/lib/glossary.ts",
      "src/lib/conventions.ts",
      "src/components/panels/NatalChartPanel.tsx",
      "src/components/panels/RunesPanel.tsx",
      "src/components/common/GlossaryModal.tsx",
      "src/components/common/glossary/GlossaryVaultTab.tsx",
      "src/app/llms.txt/route.ts",
    ]) {
      const srcText = fs.readFileSync(path.join(process.cwd(), consumerFile), "utf8");
      for (const bad of forbiddenOpenSourceLeaks) {
        assert.equal(srcText.includes(bad), false, `${consumerFile} must not expose open-source repo/library name to users: ${bad}`);
      }
    }
    const hdCompSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/data/humanDesignCompositeDB.ts"), "utf8");
    assert.equal(hdCompSrc.includes("參照開源專案"), false, "humanDesignCompositeDB.ts must not expose open-source project references in classicalNote");
    const activeInfSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/engines/living-chart/activeInferenceCausalEngine.ts"), "utf8");
    assert.equal(activeInfSrc.includes("DoWhy 概念"), false, "activeInferenceCausalEngine.ts must not expose DoWhy package name in user-facing provenance");
    assert.ok(nextCfgSrc.includes("Content-Security-Policy") && nextCfgSrc.includes("frame-ancestors 'none'") && nextCfgSrc.includes("object-src 'none'"), "next.config.ts must enforce CSP with frame-ancestors 'none' and object-src 'none'");
    const mcpSrc = fs.readFileSync(path.join(process.cwd(), "src/lib/mcp/manifest.ts"), "utf8");
    assert.ok(
      mcpSrc.includes("readOnlyHint: true") && mcpSrc.includes("idempotentHint: true") && mcpSrc.includes("openWorldHint: false"),
      "src/lib/mcp/manifest.ts must declare MCP readOnly/idempotent/openWorld tool annotations",
    );

    // 6. Verify Algorithm Atlas, Algorithm Skill & modularized core engines stay non-monolithic
    assert.ok(fs.existsSync(path.join(process.cwd(), "docs/ALGORITHM_SPEC_ATLAS.md")), "docs/ALGORITHM_SPEC_ATLAS.md must exist");
    assert.ok(fs.existsSync(path.join(process.cwd(), "skills/metaphysics-algorithms/SKILL.md")), "skills/metaphysics-algorithms/SKILL.md must exist");
    for (const engFile of [
      "src/lib/engines/birthInputResolver.ts",
      "src/lib/engines/crossVerificationEngine.ts",
      "src/lib/engines/compatibilityEngine.ts",
      "src/lib/engines/baziShenShaEngine.ts",
      "src/lib/engines/baziClassicsAndRules.ts",
    ]) {
      assert.ok(fs.existsSync(path.join(process.cwd(), engFile)), `${engFile} must exist`);
    }
    const multiLines = fs.readFileSync(path.join(process.cwd(), "src/lib/engines/multiSystemEngine.ts"), "utf8").split("\n").length;
    assert.ok(multiLines <= 600, `multiSystemEngine.ts must stay a concise orchestrator (<= 600 lines, got ${multiLines})`);
    const baziLines = fs.readFileSync(path.join(process.cwd(), "src/lib/engines/baziEngine.ts"), "utf8").split("\n").length;
    assert.ok(baziLines <= 1300, `baziEngine.ts must stay modular (<= 1300 lines, got ${baziLines})`);

    // 7. Zero Hidden Horizontal-Scroll Studio Feature Menus Guard (role="tablist" must use responsive grid/flex-wrap, never overflow-x-auto)
    const panelsDir = path.join(SRC, "components", "panels");
    const walkTsx = (dir) => {
      const out = [];
      for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) out.push(...walkTsx(full));
        else if (ent.name.endsWith(".tsx")) out.push(full);
      }
      return out;
    };
    const hiddenTablistViolations = [];
    const tablistTagRe = /<div\b[^>]*role="tablist"[^>]*>/gs;
    for (const file of walkTsx(panelsDir)) {
      const src = fs.readFileSync(file, "utf8");
      for (const m of src.matchAll(tablistTagRe)) {
        if (/overflow-x-auto/.test(m[0])) {
          hiddenTablistViolations.push(path.relative(ROOT, file));
        }
      }
    }
    assert.deepEqual(
      hiddenTablistViolations,
      [],
      `Studio feature tablists must never hide tabs behind overflow-x-auto (use responsive grid or flex-wrap): ${hiddenTablistViolations.join(", ")}`,
    );

    // 8. Anti-Template Copy Guard: Zero repetitive "不是...而是" / "並非...而是" loops in guides, glossary & narrative DBs
    const tplRe = /(?:不是|並非)[^。！？\n]{1,28}而是/;
    const copyFiles = [
      path.join(SRC, "lib", "plainGuides.ts"),
      path.join(SRC, "lib", "glossary.ts"),
      ...fs
        .readdirSync(path.join(SRC, "lib", "data"))
        .filter((f) => f.endsWith(".ts") && !f.endsWith(".generated.ts"))
        .map((f) => path.join(SRC, "lib", "data", f)),
    ];
    const tplViolations = [];
    for (const f of copyFiles) {
      const content = fs.readFileSync(f, "utf8");
      if (tplRe.test(content)) {
        tplViolations.push(path.relative(ROOT, f));
      }
    }
    assert.deepEqual(
      tplViolations,
      [],
      `Core guides/glossary/DBs must not use repetitive "不是/並非...而是" template loops: ${tplViolations.join(", ")}`,
    );

    // 9. UI/UX Design Engineering Guard (v9.81): CommandPalette IME-safe + Anti-Smear Theme Switch + Pointer-Fine Hover + Custom Easing
    const cmdPalettePath = path.join(SRC, "components", "common", "CommandPalette.tsx");
    assert.ok(fs.existsSync(cmdPalettePath), "CommandPalette.tsx must exist for instant ⌘K navigation");
    const cmdSrc = fs.readFileSync(cmdPalettePath, "utf8");
    assert.ok(cmdSrc.includes("isComposing"), "CommandPalette must guard IME composition (isComposing)");
    const globalsSrc = fs.readFileSync(path.join(SRC, "app", "globals.css"), "utf8");
    assert.ok(globalsSrc.includes("--ease-out-ui"), "globals.css must define Emil-style --ease-out-ui curve");
    assert.ok(globalsSrc.includes("data-theme-switching"), "globals.css must suppress transition smear during theme switch");
    assert.ok(globalsSrc.includes("@media (hover: hover) and (pointer: fine)"), "globals.css must gate tactile hover to fine pointers");

    // 10. Mobile-First Declutter Guard (v9.82): Single-row mobile onboarding, Vaul iOS drawer spring + thumb-zone search, quiet mobile colophon
    const obSrc = fs.readFileSync(path.join(SRC, "components", "common", "OnboardingWelcomeBanner.tsx"), "utf8");
    assert.ok(obSrc.includes("hidden sm:flex"), "OnboardingWelcomeBanner must hide 3-step micro-rail on mobile");
    const mbnSrc = fs.readFileSync(path.join(SRC, "components", "layout", "MobileBottomNav.tsx"), "utf8");
    assert.ok(mbnSrc.includes("animate-modal-spring") && mbnSrc.includes("onOpenCommandPalette"), "MobileBottomNav must use iOS drawer spring and thumb-zone search");
    assert.ok(globalsSrc.includes("v9.82 Mobile-First Declutter"), "globals.css must include mobile-first declutter rules");

    // 11. Accessible Roving Tabs & All-19-Page Mobile Compactness Guard (v9.83)
    const edSrc = fs.readFileSync(path.join(SRC, "components", "common", "EditorialPrimitives.tsx"), "utf8");
    assert.ok(edSrc.includes("ArrowRight") && edSrc.includes("MobileDisclosureSection"), "EditorialPrimitives must support WAI-ARIA roving tabs & MobileDisclosureSection");
    const rmsSrc = fs.readFileSync(path.join(SRC, "components", "common", "RelatedModulesStrip.tsx"), "utf8");
    assert.ok(rmsSrc.includes("hidden sm:block") && rmsSrc.includes("col-span-2 sm:col-span-1"), "RelatedModulesStrip must use compact mobile 2-col layout & hide verbose copy on < sm");
    const pwaSrc = fs.readFileSync(path.join(SRC, "components", "layout", "PwaInstallBanner.tsx"), "utf8");
    assert.ok(pwaSrc.includes("hidden sm:block"), "PwaInstallBanner must stay single-row on mobile");
    // 12. GENSHU · 玄樞 Side-by-Side Brand & CIS v6.2 Consistency Guard (v9.84)
    const brandSrc = fs.readFileSync(path.join(SRC, "lib", "brand.ts"), "utf8");
    const seoSrc = fs.readFileSync(path.join(SRC, "lib", "seoRoutes.ts"), "utf8");
    assert.ok(brandSrc.includes('enName: "GENSHU"'), "BRAND_IDENTITY.enName must be GENSHU");
    assert.ok(brandSrc.includes('zhName: "玄樞"'), "BRAND_IDENTITY.zhName must be 玄樞");
    assert.ok(brandSrc.includes('fullName: "GENSHU · 玄樞"'), "BRAND_IDENTITY.fullName must be GENSHU · 玄樞");
    assert.ok(seoSrc.includes('SITE_BRAND = "GENSHU · 玄樞"'), "SITE_BRAND must be GENSHU · 玄樞");
    const manifestTs = fs.readFileSync(path.join(ROOT, "src", "app", "manifest.ts"), "utf8");
    assert.ok(manifestTs.includes("BRAND_IDENTITY.fullName") && manifestTs.includes("/icon-192.png") && manifestTs.includes("/icon-512.png"), "src/app/manifest.ts must use BRAND_IDENTITY.fullName and real PNG icons");
    const lockupYang = fs.readFileSync(path.join(ROOT, "public", "brand", "genshu-lockup-yang.svg"), "utf8");
    assert.ok(lockupYang.includes("GENSHU") && lockupYang.includes("玄樞") && !lockupYang.includes("天機玄樞"), "genshu-lockup-yang.svg must use side-by-side GENSHU · 玄樞");
    const studioSrc = fs.readFileSync(path.join(SRC, "components", "StudioAppClient.tsx"), "utf8");
    assert.ok(!studioSrc.includes("天機玄樞"), "StudioAppClient.tsx must not contain legacy 天機玄樞 in active UI");
    // 13. Antigravity .agent/ Skill Catalog, Rules & Workflows Integrity Guard (v9.89)
    const catalogPath = path.join(ROOT, ".agent", "CATALOG.md");
    assert.ok(fs.existsSync(catalogPath), ".agent/CATALOG.md must exist for Antigravity auto-discovery");
    assert.ok(fs.existsSync(path.join(ROOT, ".agent", "rules", "genshu-core.md")), ".agent/rules/genshu-core.md must exist");
    const catalogSrc = fs.readFileSync(catalogPath, "utf8");
    const skillDirs = fs.readdirSync(path.join(ROOT, "skills"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
    for (const sName of skillDirs) {
      assert.ok(catalogSrc.includes(sName), `.agent/CATALOG.md must index skill: ${sName}`);
    }
    for (const wf of ["ship-feature.md", "algorithm-tdd.md", "extract-vertical-app.md", "security-and-cis-audit.md"]) {
      assert.ok(fs.existsSync(path.join(ROOT, ".agent", "workflows", wf)), `.agent/workflows/${wf} must exist`);
    }
    // 14. Site-Wide Share/Copy Removal & Zero Mobile Nested Scroll Traps Guard (v9.92)
    for (const rel of [
      "components/layout/ArchivalBreadcrumb.tsx",
      "components/panels/overview/HumanManualCard.tsx",
      "components/panels/MasterOverviewPanel.tsx",
      "components/common/ProWorkbenchBar.tsx",
      "components/panels/CompatibilityStudioPanel.tsx",
      "components/panels/FortuneKLineChart.tsx",
      "components/panels/RunesPanel.tsx",
      "components/panels/TarotPanel.tsx",
      "components/panels/tarot/TarotSpreadTable.tsx",
      "components/panels/tarot/DailyTarotCard.tsx",
    ]) {
      const uiSrc = fs.readFileSync(path.join(SRC, rel), "utf8");
      assert.ok(
        !uiSrc.includes("navigator.clipboard") && !uiSrc.includes("navigator.share"),
        `${rel} must not contain active clipboard copy or share triggers`
      );
    }
    const shenshaSrc = fs.readFileSync(path.join(SRC, "components", "panels", "bazi", "BaziShenShaExplorer.tsx"), "utf8");
    assert.ok(shenshaSrc.includes("lg:max-h-[380px]"), "BaziShenShaExplorer must not trap mobile users in nested scroll");
    const pdSrc = fs.readFileSync(path.join(SRC, "components", "panels", "PersonalDossierPanel.tsx"), "utf8");
    assert.ok(
      pdSrc.includes("grid-cols-2 sm:grid-cols-3 xl:grid-cols-6") && !pdSrc.includes("overflow-x-auto"),
      "PersonalDossierPanel 6-topic selector must display all 6 domains in a responsive grid without horizontal scrolling"
    );
    const gmSrc = fs.readFileSync(path.join(SRC, "components", "common", "GlossaryModal.tsx"), "utf8");
    assert.ok(
      !gmSrc.includes("overflow-x-auto") && gmSrc.includes("groupedGlobalHits"),
      "GlossaryModal must expose all library tabs/filters without horizontal scrolling and show grouped search hits"
    );
    const gcSrc = fs.readFileSync(path.join(SRC, "components", "common", "glossary", "GlossaryCanonsTab.tsx"), "utf8");
    assert.ok(
      gcSrc.includes("CANON_LINEAGES") && gcSrc.includes("activeBookMeta"),
      "GlossaryCanonsTab must provide lineage filter pills and active book archival metadata header"
    );
    // 15. Official Production Domain Guard (v9.95: https://www.genshu.app)
    for (const domainFile of [
      path.join(ROOT, ".env.example"),
      path.join(SRC, "app", "layout.tsx"),
      path.join(SRC, "app", "robots.ts"),
      path.join(SRC, "lib", "seoRoutes.ts"),
    ]) {
      const dSrc = fs.readFileSync(domainFile, "utf8");
      assert.ok(
        dSrc.includes("https://www.genshu.app") && !dSrc.includes("mingli-studio.vercel.app"),
        `${path.relative(ROOT, domainFile)} must default to official domain https://www.genshu.app`
      );
    }
    // 16. Dedicated Landing Page, AI Gallery Artworks & Mobile Splash Loader Guard (v9.96)
    for (const art of [
      "public/brand/landing-hero-day.jpg",
      "public/brand/landing-hero-night.jpg",
      "public/brand/landing-dual-mirror.jpg",
    ]) {
      assert.ok(fs.existsSync(path.join(ROOT, art)), `Landing Page AI artwork must exist: ${art}`);
    }
    const pageSrc = fs.readFileSync(path.join(SRC, "app", "page.tsx"), "utf8");
    assert.ok(pageSrc.includes("LandingPageClient"), "Root page.tsx must render dedicated LandingPageClient");
    const layoutSrc2 = fs.readFileSync(path.join(SRC, "app", "layout.tsx"), "utf8");
    assert.ok(layoutSrc2.includes("MobileSplashLoader"), "Root layout.tsx must mount MobileSplashLoader");
  });

  // Test #71: Single-Source Core Hygiene & Direct Barrel Guard (v11.9)
  await test("71. Single-Source Core Hygiene (0 duplicate FNV-1a/Mulberry32 in engines + direct barrel exports)", () => {
    const violations = [];
    const enginesDir = path.join(SRC, "lib", "engines");
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (entry.name.endsWith(".ts")) {
          const rel = path.relative(ROOT, full).replace(/\\/g, "/");
          const code = fs.readFileSync(full, "utf8");
          if (/2166136261|0x811c9dc5|0x6d2b79f5/.test(code)) {
            violations.push(`${rel}: inline FNV-1a/Mulberry32 detected (must import from utils/mathCore)`);
          }
        }
      }
    };
    walk(enginesDir);
    assert.equal(violations.length, 0, `Single-source core violations:\n${violations.join("\n")}`);

    const barrel = fs.readFileSync(path.join(enginesDir, "index.ts"), "utf8");
    assert.ok(
      barrel.includes('../renderers/shareCardRenderer') &&
      barrel.includes('../renderers/crystalBraceletRenderer') &&
      barrel.includes('./living-chart/livingChartFacade'),
      "src/lib/engines/index.ts must export directly from ../renderers/ and ./living-chart/ (not root shims)"
    );
  });

  // Test #72: Living-Chart 4-Step Predictive UX, Dual-Theme Parity & Retired-Card Guard (v12.32)
  await test("72. Living-Chart UX Guard: 01->02->03->04 order, Yang/Yin CSS parity & retired cards absent", () => {
    const navSrc = fs.readFileSync(path.join(SRC, "components", "panels", "LivingChartWorkspaceNav.tsx"), "utf8");
    const tabMatches = [...navSrc.matchAll(/tab:\s*"(radar|pulse|checkup|explore)"/g)].map((m) => m[1]);
    assert.deepEqual(
      tabMatches.slice(0, 4),
      ["radar", "pulse", "checkup", "explore"],
      "LAB_PILLAR_CATALOG must preserve 01 radar -> 02 pulse -> 03 checkup -> 04 explore order",
    );

    const globalsCss = fs.readFileSync(path.join(SRC, "app", "globals.css"), "utf8");
    const labBlock = globalsCss.match(/\.living-lab-stage\s*\{[^}]*\}/)?.[0] ?? "";
    assert.ok(
      !/#ffffff|#fff\b|#111111/i.test(labBlock),
      ".living-lab-stage must inherit dual-theme CSS variables instead of hardcoded light-only colors",
    );

    assert.equal(
      fs.existsSync(path.join(SRC, "components", "panels", "LifeLineOverlayCard.tsx")),
      false,
      "Retired LifeLineOverlayCard.tsx must stay removed",
    );
  });

  // Test #73: Studio Consumer UI Zero System-Code / Benchmark-Jargon Guard (v12.168-v12.169)
  await test("73. Studio Consumer UI Guard: zero internal ruleId/ZPZQ/SFTK/BQA/benchmark jargon rendered to users", () => {
    const uiFiles = [
      "components/panels/bazi/BaziFiveSchoolAuditCard.tsx",
      "components/panels/bazi/BaziBenchmarkDomainLedgerCard.tsx",
      "components/panels/bazi/BaziYongShenTreeCard.tsx",
      "components/panels/bazi/BaziPillarMatrixSection.tsx",
      "components/panels/BaziPanel.tsx",
      "components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx",
      "components/panels/astro/AstroPatternsAndProfectionCard.tsx",
      "components/panels/iching/LiuYaoYingQiCard.tsx",
    ];
    for (const rel of uiFiles) {
      const src = fs.readFileSync(path.join(SRC, rel), "utf8");
      const withoutComments = src.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\/\/.*$/gm, "");
      assert.equal(
        /traceableRuleIds|ZPZQ-|SFTK-|BQA-T|MingLi-Bench|BaziQA\s*v\d|可溯源規則\s*R-01/.test(withoutComments),
        false,
        `${rel} must not expose internal rule IDs or benchmark jargon to users`
      );
      const withoutKeys = withoutComments.replace(/key=\{`[^`\n]*`\}/g, "").replace(/key=\{[^}\n]*\}/g, "");
      const renderedRuleId = withoutKeys.match(/\{[^}\n]*\.ruleId[^}\n]*\}/g) || [];
      assert.equal(
        renderedRuleId.length,
        0,
        `${rel} must not render .ruleId in UI text: ${renderedRuleId.join(", ")}`
      );
    }
  });
}
