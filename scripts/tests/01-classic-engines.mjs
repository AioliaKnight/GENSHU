/**
 * Suite: Classic Metaphysics Engines & Compatibility (12 domain suites)
 */
export async function run(ctx) {
  const { assert, fs, path, ROOT, SRC, sampleInput, unknownTimeInput, test, getUnified } = ctx;
  void SRC;
  void ROOT;

  await test("01.1 True Solar Time & Astronomical Ephemeris (Retrograde Radar)", async () => {
    // --- 01.1 True Solar Time: Taipei longitude & equation of time calculation ---
    {
      const { computeTrueSolarTime } = await import("@/lib/engines/trueSolarTime");
      const tst = computeTrueSolarTime("1992-08-18", "09:30", 121.5654, 8);
      assert.ok(tst.trueSolarTime.startsWith("1992-08-18 "), "Expected formatted true solar datetime");
      assert.ok(Math.abs(tst.totalOffsetMin) < 40, "Taipei offset should be within +/-40 minutes");
    }
    // --- 01.18 Live Mercury Retrograde & 8-Planet Retrograde Radar (NASA Ephemeris) ---
    {
      const { calculateNatalChart, calculateLiveRetrogradeRadar } = await import("@/lib/engines/natalChartEngine");
      const chart = calculateNatalChart(sampleInput);
      const liveRadar = chart.liveTransits?.retrogradeRadar;
      assert.ok(Boolean(liveRadar), "NatalChart liveTransits must include retrogradeRadar");
      assert.equal(liveRadar.planets.length, 8, "Retrograde radar must track all 8 planets (Mercury..Pluto)");
      assert.ok(
        ["retrograde", "pre_shadow", "post_shadow", "direct"].includes(liveRadar.mercury.phase),
        "Mercury phase must be valid"
      );
      assert.ok(
        liveRadar.mercury.personalImpact.natalHouse >= 1 && liveRadar.mercury.personalImpact.natalHouse <= 12,
        "Mercury personal impact must map to a valid 1..12 natal house"
      );
      assert.equal(liveRadar.mercury.personalImpact.survivalTips.length, 3, "Must provide 3 house-specific survival tips");

      // Deterministic check on a verified Mercury retrograde date (2025-03-20)
      const retroCheck = calculateLiveRetrogradeRadar(chart.planets, 0, new Date("2025-03-20T12:00:00Z"));
      assert.equal(retroCheck.mercury.phase, "retrograde", "2025-03-20 must be detected as Mercury retrograde");
      // Daily horoscope: true-transit whole-sign mapping, no hash scores.
      // Cross-check: 2026-12-24 Taipei noon Sun is in Capricorn, so for a
      // Capricorn sign the Sun must sit in house 1 and evidence must say so.
      const { computeDailyBriefing } = await import("@/lib/engines/dailyHoroscopeEngine");
      const daily = computeDailyBriefing({ signId: "capricorn", date: new Date("2026-12-24T04:00:00Z") });
      assert.ok(daily.transitEvidence[0].includes("太陽在摩羯座"), "Sun evidence must match true longitude sign");
      assert.ok(daily.transitEvidence[0].includes("自我宮"), "Sun in own sign must be house 1");
      assert.equal(daily.transitEvidence.length, 7, "Seven transiting bodies of evidence");
      assert.ok(daily.luckyNumber >= 1 && daily.luckyNumber <= 12, "Moon house 1..12");
      const dailyAgain = computeDailyBriefing({ signId: "capricorn", date: new Date("2026-12-24T04:00:00Z") });
      assert.deepEqual(daily.scores, dailyAgain.scores, "Same date+sign must be deterministic");
      const otherSign = computeDailyBriefing({ signId: "cancer", date: new Date("2026-12-24T04:00:00Z") });
      assert.ok(otherSign.transitEvidence[0].includes("伴侶合作宮"), "Opposite sign sees Sun in house 7");
      const dailySrc = fs.readFileSync(path.join(process.cwd(), "src/lib/engines/dailyHoroscopeEngine.ts"), "utf8");
      assert.ok(!dailySrc.includes("fnv1a32"), "Daily scores must not use hash pseudo-random");
      // Tarot lunar phase: true ephemeris, not mean-synodic approximation.
      // 2026-12-24 01:28 UTC is exact full moon; 2026-12-01 true illum ~47%
      // (the old approximation said 56%).
      const { getCurrentLunarPhase } = await import("@/features/tarot/core/lunarRitual");
      const full = getCurrentLunarPhase(new Date("2026-12-24T01:28:00Z"));
      assert.equal(full.name, "滿月", "Exact full moon must read 滿月");
      assert.ok(full.illuminationPct >= 99, "Full moon illumination >=99%");
      const dec1 = getCurrentLunarPhase(new Date("2026-12-01T12:00:00Z"));
      assert.ok(Math.abs(dec1.illuminationPct - 47) <= 1, "Illumination must match true ephemeris");
      assert.ok(Boolean(retroCheck.mercury.currentWindow?.endDate), "Retrograde window must include endDate");
    }
  });

  await test("01.2 BaZi Engine: 4 Pillars, 68 ShenSha, 4-Factor SiHe, WuXing & Canons", async () => {
    // --- 01.2 BaZi Engine: 4 pillars, 60 Jiazi, Qiongtong/Sanming/BoneWeight & commentaries ---
    {
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const bazi = calculateBazi(sampleInput);
      assert.equal(bazi.pillars.length, 4, "Must produce exactly 4 pillars");
      assert.equal(bazi.pillars[2].ganZhi, "丙寅", "1992-08-18 09:30 Taipei Day Pillar must be 丙寅");
      assert.ok(bazi.dayMaster.xiYong.length >= 1, "Must determine favorable elements (喜用神)");
      assert.equal(bazi.annualTransit?.monthlyRhythm?.length, 12, "Must compute 12 monthly transits");
      assert.equal(bazi.daoistProfile?.boneWeight?.components?.length, 4, "Must compute 4-pillar bone weight");
      assert.ok((bazi.facetCommentaries?.length ?? 0) >= 4, "Must include balanced facet commentaries");
    }
    // --- 01.11 ZiWei Northern-School Flying-Star SiHua (48 canons) & BaZi 68 ShenSha Canon DB (100% engine coverage) ---
    {
      const { TEN_STEM_SIHUA_TABLE, ZIWEI_SIHUA_48_DB } = await import("@/lib/data/ziweiSiHuaFeiXingDB");
      const { BAZI_SHENSHA_40_DB, lookupBaziShenShaCanon } = await import("@/lib/data/baziShenShaCanonDB");
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");

      assert.equal(Object.keys(TEN_STEM_SIHUA_TABLE).length, 10, "Must cover all 10 Heavenly Stems");
      assert.equal(Object.keys(ZIWEI_SIHUA_48_DB).length, 48, "Must have all 48 SiHua x 12-palace canons");
      assert.equal(Object.keys(BAZI_SHENSHA_40_DB).length, 68, "Must have all 68 classical BaZi ShenSha entries via backwards-compatible alias");
      assert.ok(Boolean(lookupBaziShenShaCanon("天乙")), "Must resolve alias 天乙 -> 天乙貴人");
      assert.ok(Boolean(lookupBaziShenShaCanon("紅豔")), "Must resolve alias 紅豔 -> 紅豔煞");
      assert.ok(Boolean(lookupBaziShenShaCanon("天德合")), "Must resolve 天德合");
      assert.ok(Boolean(lookupBaziShenShaCanon("空亡")), "Must resolve 空亡");

      // Verify exact LiChun boundary (2024-02-04 16:26:53 CST -> 癸卯/乙丑 vs 甲辰/丙寅) & DaYun polarity direction
      const preLC = calculateBazi({ ...sampleInput, date: "2024-02-04", time: "16:00", longitude: 120, timezoneOffset: 8 });
      const postLC = calculateBazi({ ...sampleInput, date: "2024-02-04", time: "16:50", longitude: 120, timezoneOffset: 8 });
      assert.equal(preLC.pillars[0].ganZhi, "癸卯", "Before 2024 LiChun must remain 癸卯年");
      assert.equal(preLC.pillars[1].ganZhi, "乙丑", "Before 2024 LiChun must remain 乙丑月");
      assert.equal(postLC.pillars[0].ganZhi, "甲辰", "After 2024 LiChun must switch to 甲辰年");
      assert.equal(postLC.pillars[1].ganZhi, "丙寅", "After 2024 LiChun must switch to 丙寅月");
      assert.ok(postLC.startLuckInfo?.direction.includes("陽男順排"), "甲辰陽男 must go forward (順排)");
      const postLCFemale = calculateBazi({ ...sampleInput, gender: "female", date: "2024-02-04", time: "16:50", longitude: 120, timezoneOffset: 8 });
      assert.ok(postLCFemale.startLuckInfo?.direction.includes("陽女逆排"), "甲辰陽女 must go backward (逆排)");

      // Verify 100% 1-to-1 coverage & anti-spam rules: EVERY ShenSha emitted by calculateBazi must exist in BAZI_SHENSHA_40_DB
      const testDates = [
        sampleInput,
        { ...sampleInput, date: "1988-03-12", time: "06:15" },
        { ...sampleInput, date: "1995-11-28", time: "21:45" },
      ];
      for (const inp of testDates) {
        const bz = calculateBazi(inp);
        assert.ok(bz.shenSha.length > 0, "Chart must compute ShenSha");
        const deXiuHits = bz.shenSha.filter((s) => s.name === "德秀貴人");
        assert.ok(deXiuHits.length <= 1, "德秀貴人 must only mark primary pillar (no 4-pillar false-positive spam)");
        for (const s of bz.shenSha) {
          const canon = lookupBaziShenShaCanon(s.name);
          assert.ok(Boolean(canon), `Emitted ShenSha '${s.name}' MUST have a canon entry in BAZI_SHENSHA_40_DB`);
          assert.ok(canon.checkRule.length > 5 && canon.classicalVerse.length > 5, `Canon '${s.name}' must have checkRule & classicalVerse`);
        }
      }

      const zw = calculateZiWei(sampleInput);
      assert.equal(zw.flyingSiHua?.mingPalace?.traces.length, 4, "Ming Palace flying SiHua must trace all 4 mutagens");
      assert.equal(zw.flyingSiHua?.yearly?.traces.length, 4, "Yearly flying SiHua must trace all 4 mutagens");
      const jiTrace = zw.flyingSiHua?.mingPalace?.traces.find((t) => t.sihua === "化忌");
      assert.ok(Boolean(jiTrace?.clashPalace), "化忌 trace must compute opposite-palace clash (忌沖對宮)");
    }
    // --- 01.17 GitHub-Integrated Deep DBs: Vedic Panchangam/D9/Sade Sati, BaZi 12 Life Stages & AI-Ready Prompt ---
    {
      const { VEDIC_TITHI_30_DB, VEDIC_YOGA_27_DB, VEDIC_NAVAMSHA_12_DB } = await import("@/lib/data/vedicPanchangDB");
      const { TWELVE_LIFE_STAGES_DB, lookupLifeStageCanon } = await import("@/lib/data/baziTwelveStagesDB");
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const { buildAiReadyPrompt } = await import("@/lib/reportExporter");

      assert.equal(VEDIC_TITHI_30_DB.length, 30, "Must have all 30 Vedic Tithis");
      assert.equal(VEDIC_YOGA_27_DB.length, 27, "Must have all 27 Vedic Nitya Yogas");
      assert.equal(VEDIC_NAVAMSHA_12_DB.length, 12, "Must have all 12 D9 Navamsha signs");
      assert.equal(TWELVE_LIFE_STAGES_DB.length, 12, "Must have all 12 BaZi Life Stages");
      assert.ok(lookupLifeStageCanon("臨官")?.dayBranchInsight.length > 10, "lookupLifeStageCanon must resolve 臨官");

      const res = await getUnified(sampleInput);
      assert.ok(res.vedicNakshatra?.panchang?.tithiIndex >= 1 && res.vedicNakshatra.panchang.tithiIndex <= 30, "Must compute valid Tithi 1..30");
      assert.ok(res.vedicNakshatra?.panchang?.yogaIndex >= 1 && res.vedicNakshatra.panchang.yogaIndex <= 27, "Must compute valid Yoga 1..27");
      assert.ok(Boolean(res.vedicNakshatra?.navamshaMoon?.signZh), "Must compute D9 Navamsha Moon sign");
      assert.ok(["rising", "peak", "setting", "clear"].includes(res.vedicNakshatra?.sadeSati?.phase || ""), "Must compute Sade Sati phase");

      const aiPrompt = buildAiReadyPrompt(res, "測試命造");
      assert.ok(aiPrompt.includes("切勿自行重新推算"), "AI prompt must include anti-hallucination header");
      assert.ok(aiPrompt.includes(res.bazi.pillars[2].ganZhi), "AI prompt must include exact Day Pillar");
      assert.ok(aiPrompt.includes(res.vedicNakshatra.navamshaMoon.signZh), "AI prompt must include D9 Navamsha Moon");
    }
    // --- 01.24 GitHub 2026 Architecture Upgrade: BaZi 4-Factor SiHe Audit, MCP 2026 Executor & Transparent Conventions ---
    {
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const { MCP_TOOLS_MANIFEST, executeMcpTool } = await import("@/lib/mcp/manifest");
      const { CALCULATION_CONVENTIONS } = await import("@/lib/conventions");

      const bz = calculateBazi(sampleInput);
      assert.ok(Boolean(bz.siheAudit), "BaZi engine must compute BAZI_SIHE 4-factor audit");
      assert.equal(bz.siheAudit.fourFactors.length, 4, "BAZI_SIHE must evaluate all 4 classical factors");
      assert.equal(bz.siheAudit.finalYongShen.length, 2, "BAZI_SIHE must output 2 ranked YongShen elements");
      assert.ok(
        bz.siheAudit.constructiveReframing.actionableShift.length > 10,
        "BAZI_SIHE must provide constructive reframing guidance"
      );

      // Verify MCP 2026 unified manifest & live deterministic tool execution (11 canonical tools)
      assert.equal(MCP_TOOLS_MANIFEST.length, 11, "MCP manifest must expose all 11 canonical tools");
      const mcpToolNames = MCP_TOOLS_MANIFEST.map((tool) => tool.name);
      assert.equal(new Set(mcpToolNames).size, mcpToolNames.length, "MCP tool names must be unique");
      for (const requiredTool of ["mingli_ziwei_stress_heatmap", "mingli_pattern_catalog"]) {
        assert.ok(mcpToolNames.includes(requiredTool), `MCP manifest must expose ${requiredTool}`);
      }
      const convRes = executeMcpTool("mingli_conventions", {});
      assert.equal(convRes.conventions.length, CALCULATION_CONVENTIONS.length);
      const convParams = convRes.conventions.map((c) => `${c.parameter} ${c.adoptedStandard} ${c.scientificBasis}`).join("\n");
      assert.ok(convParams.includes("fixLeap: true"), "mingli_conventions must disclose leap-month fixLeap: true");
      assert.ok(convParams.includes("閏月") && convParams.includes("十五"), "mingli_conventions must disclose leap-month 15-day split");
      assert.ok(convParams.includes("晚子時") && convParams.includes("23:00"), "mingli_conventions must disclose late-Zi day boundary");
      assert.ok(convParams.includes("壬梁紫左武") && convParams.includes("左輔"), "mingli_conventions must disclose active 壬干四化 左輔化科");
      assert.ok(convParams.includes("壬梁紫府武") && convParams.includes("天府"), "mingli_conventions must disclose 《全書》 壬干四化 parallel variant");
      const siheRes = executeMcpTool("mingli_bazi_sihe", {
        date: "1992-08-18",
        time: "09:30",
        gender: "male",
      });
      assert.ok(Boolean(siheRes.siheAudit && siheRes.pillars.length === 4), "MCP mingli_bazi_sihe must return 4 pillars + siheAudit");
      assert.ok(Array.isArray(siheRes.daYun) && siheRes.daYun.length >= 6, "MCP mingli_bazi_sihe must include multi-cycle daYun");
      assert.ok(Boolean(siheRes.interactions && siheRes.interactions.severityLevel), "MCP mingli_bazi_sihe must include branch interactions & SRP severityLevel");
      assert.ok(Array.isArray(siheRes.pillars[0].hiddenStems), "MCP mingli_bazi_sihe pillars must include hiddenStems");

      const fullRes = executeMcpTool("mingli_analyze_full", {
        date: "1992-08-18",
        time: "09:30",
        gender: "male",
        targetYear: 2026,
      });
      assert.ok(Array.isArray(fullRes.baziSummary?.daYun) && fullRes.baziSummary.daYun.length >= 6, "MCP mingli_analyze_full must expose baziSummary.daYun");
      assert.ok(Boolean(fullRes.baziSummary?.interactions?.severityLevel), "MCP mingli_analyze_full must expose baziSummary.interactions");
      assert.equal(fullRes.ziweiSummary?.palaces?.length, 12, "MCP mingli_analyze_full must expose all 12 ZiWei palaces");
      assert.ok(typeof fullRes.masterSynthesis?.honestVerdictText === "string" && fullRes.masterSynthesis.honestVerdictText.length > 10, "MCP mingli_analyze_full must expose plain-string honestVerdictText");

      // BaziQA v2.3.0 upgrades: 3-convention time mode, thin/focused MCP modes, and temporal priority ranking
      const thinRes = executeMcpTool("mingli_analyze_full", {
        date: "1992-08-18",
        time: "09:30",
        gender: "male",
        targetYear: 2026,
        detailLevel: "thin",
        focusDomain: "annual",
        timeConvention: "stated",
      });
      assert.equal(thinRes.detailLevel, "thin");
      assert.equal(thinRes.timeConventionMeta?.activeConvention, "stated");
      assert.ok(Boolean(thinRes.domainFocusBrief && thinRes.annualDominantTrigger), "Thin + focusDomain MCP must return domainFocusBrief & annualDominantTrigger");
      assert.equal(thinRes.westernBigThree, undefined, "Thin MCP mode must prune unrelated westernBigThree payload");

      const focusedRes = executeMcpTool("mingli_analyze_full", {
        date: "1992-08-18",
        time: "09:30",
        gender: "male",
        targetYear: 2026,
        detailLevel: "focused",
        focusDomain: "marriage",
      });
      assert.equal(focusedRes.ziweiSummary?.palaces?.length, 1, "Focused MCP mode must prune ZiWei palaces to the target domain palace");
      assert.equal(focusedRes.westernBigThree, undefined, "Focused MCP mode must prune unrelated system blocks");

      // Kuala Lumpur longitude (~ -73 min) differentiates stated vs true_solar hour pillar
      const klStated = executeMcpTool("mingli_bazi_sihe", {
        date: "1988-01-10",
        time: "09:30",
        gender: "male",
        longitude: 101.69,
        timezoneOffset: 8,
        timeConvention: "stated",
      });
      const klTrueSolar = executeMcpTool("mingli_bazi_sihe", {
        date: "1988-01-10",
        time: "09:30",
        gender: "male",
        longitude: 101.69,
        timezoneOffset: 8,
        timeConvention: "true_solar",
      });
      assert.notEqual(
        klStated.pillars[3].ganZhi,
        klTrueSolar.pillars[3].ganZhi,
        "stated vs true_solar must differentiate Kuala Lumpur (-73m) hour pillar"
      );
      assert.equal(klTrueSolar.timeConventionMeta?.conventionVariance?.hourPillarVaries, true);

      // BaziQA temporal hard rules DB & ranked DaYun drilldown
      const { BAZI_TEMPORAL_HARD_RULES } = await import("@/lib/data/baziTemporalHardRulesDB");
      const { buildDaYunDrilldown } = await import("@/lib/engines/baziLuckDrilldownEngine");
      assert.equal(BAZI_TEMPORAL_HARD_RULES.length, 12, "BAZI_TEMPORAL_HARD_RULES must contain 12 verified rules");
      const dyDrill = buildDaYunDrilldown(bz, bz.daYun[0]);
      assert.ok(dyDrill.length >= 1 && typeof dyDrill[0].temporalCompositionSummary === "string");
      for (const ln of dyDrill) {
        for (let i = 1; i < ln.alerts.length; i += 1) {
          assert.ok(
            (ln.alerts[i - 1].priorityScore ?? 0) >= (ln.alerts[i].priorityScore ?? 0),
            "LiuNian alerts must be sorted strictly descending by priorityScore"
          );
        }
      }

      // Late Zi-hour sect=1 vs sect=2 switch (23:30)
      const lateZiSect1 = executeMcpTool("mingli_bazi_sihe", {
        date: "1992-08-18",
        time: "23:30",
        gender: "male",
        sect: 1,
      });
      const lateZiSect2 = executeMcpTool("mingli_bazi_sihe", {
        date: "1992-08-18",
        time: "23:30",
        gender: "male",
        sect: 2,
      });
      assert.notEqual(
        lateZiSect1.pillars[2].ganZhi,
        lateZiSect2.pillars[2].ganZhi,
        "sect=1 (23:00 rollover) and sect=2 (00:00 rollover) must differentiate late Zi-hour day pillar"
      );

      const kbRes = executeMcpTool("mingli_kb_search", { query: "紫微", limit: 5 });
      assert.ok(kbRes.totalDbModules >= 44, "MCP KB search must report 44+ DB modules");

      // Daily Huangli MCP tool
      const huangliRes = executeMcpTool("mingli_huangli_daily", { date: "2026-08-18", zodiac: "猴" });
      assert.ok(Boolean(huangliRes.dayGanZhi && huangliRes.lunarDate && Array.isArray(huangliRes.yi)), "MCP mingli_huangli_daily must return full almanac telemetry");

      // BaZi reverse Gregorian date lookup MCP tool
      const revRes = executeMcpTool("mingli_bazi_reverse_date", {
        yearPillar: siheRes.pillars[0].ganZhi,
        monthPillar: siheRes.pillars[1].ganZhi,
        dayPillar: siheRes.pillars[2].ganZhi,
        startYear: 1990,
        endYear: 1995,
      });
      assert.ok(revRes.count >= 1 && revRes.matches.some((m) => m.date === "1992-08-18"), "MCP mingli_bazi_reverse_date must recover 1992-08-18 from its pillars");

      // Intent router MCP tool
      const routeCompat = executeMcpTool("mingli_intent_router", { question: "我想看我跟伴侶的雙人合盤適不適合結婚" });
      assert.equal(routeCompat.recommendedTool, "mingli_compatibility", "Intent router must route relationship queries to mingli_compatibility");
      const routeHuangli = executeMcpTool("mingli_intent_router", { question: "明天黃曆宜忌與財神方位" });
      assert.equal(routeHuangli.recommendedTool, "mingli_huangli_daily", "Intent router must route almanac queries to mingli_huangli_daily");

      const heatmapArgs = {
        date: "1992-08-18",
        time: "09:30",
        gender: "male",
        startYear: 2026,
        spanYears: 5,
      };
      const heatmapRes = executeMcpTool("mingli_ziwei_stress_heatmap", heatmapArgs);
      const heatmapResAgain = executeMcpTool("mingli_ziwei_stress_heatmap", heatmapArgs);
      assert.equal(heatmapRes.yearlyHeatmap.length, 5, "MCP mingli_ziwei_stress_heatmap must scan the requested year span");
      assert.equal(heatmapRes.startYear, 2026, "MCP mingli_ziwei_stress_heatmap must honor startYear");
      assert.ok(["high", "watch", "calm"].includes(heatmapRes.peakYear?.tier), "MCP heatmap peakYear must expose a stress tier");
      assert.equal(heatmapRes.thresholds.high, 2.5, "MCP heatmap must disclose the 2.5 high-risk overlap threshold");
      assert.equal(heatmapRes.thresholds.borrowedWithSha, 0.5, "MCP heatmap must disclose the 0.50 borrowed-star Sha decay");
      assert.equal(heatmapRes.calculationReceipt?.brand, "GENSHU", "MCP heatmap calculationReceipt must use the Latin brand name");
      assert.equal(
        JSON.stringify(heatmapRes.yearlyHeatmap),
        JSON.stringify(heatmapResAgain.yearlyHeatmap),
        "MCP mingli_ziwei_stress_heatmap must stay deterministic for identical inputs"
      );
      assert.ok(
        heatmapRes.borrowedPalaces.every((entry) => entry.energyMultiplier === 0.7 || entry.energyMultiplier === 0.5),
        "Borrowed-star decay must stay on the 0.70 / 0.50 contract"
      );

      const catalogAll = executeMcpTool("mingli_pattern_catalog", { domain: "all" });
      assert.equal(catalogAll.mode, "catalog", "MCP mingli_pattern_catalog must return catalog mode");
      assert.ok(catalogAll.supportedSystems.length >= 7, "MCP pattern catalog must list the East-West chart systems");
      assert.equal(catalogAll.ziweiThresholds.highRiskOverlap, 2.5, "MCP pattern catalog must disclose ZiWei overlap thresholds");
      const catalogZiwei = executeMcpTool("mingli_pattern_catalog", { domain: "ziwei" });
      assert.equal(catalogZiwei.supportedSystems.length, 1, "MCP pattern catalog domain=ziwei must prune to the ZiWei system");
      assert.ok(String(catalogZiwei.supportedSystems[0]).includes("ZiWei"), "MCP pattern catalog domain=ziwei must keep the ZiWei system label");
      const catalogBazi = executeMcpTool("mingli_pattern_catalog", { domain: "bazi" });
      assert.equal(catalogBazi.ziweiThresholds, null, "MCP pattern catalog domain=bazi must omit ZiWei-only thresholds");

      // Western Astrology astronomical upgrades: True Solar Altitude Sect, Polar-Circle Porphyry Guard & Classical Antiscia
      const { calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
      const { buildAstroDeepAnalysis } = await import("@/lib/engines/astroDeepAnalysisEngine");
      const polarChart = calculateNatalChart({
        ...sampleInput,
        date: "1992-06-21",
        time: "23:30",
        latitude: 69.65,
        longitude: 18.96,
        timezoneOffset: 2,
      });
      assert.equal(typeof polarChart.sunAltitudeDeg, "number", "Natal chart must compute exact astronomical sunAltitudeDeg");
      assert.equal(polarChart.houseSystemMeta?.polarGuardTriggered, true, "Polar latitude (>=66.5°) must trigger polarGuardTriggered");
      assert.equal(polarChart.houseSystemMeta?.porphyryCusps?.length, 12, "Polar guard must provide 12 Porphyry fallback cusps");
      assert.ok(Array.isArray(polarChart.antiscia), "Natal chart must compute classical Antiscia array");
      const polarDeep = buildAstroDeepAnalysis(polarChart, 30);
      assert.equal(polarDeep.sect.sectSource, "astronomical_altitude", "AstroDeepAnalysis must prefer true astronomical solar altitude for Sect");

      // Standard /.well-known/mcp.json & tiered PWA TAROT_CACHE
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/app/.well-known/mcp.json/route.ts")), "/.well-known/mcp.json route must exist");
      const swContent = fs.readFileSync(path.join(process.cwd(), "public/sw.js"), "utf8");
      assert.ok(swContent.includes("TAROT_CACHE") && swContent.includes("mingli-tarot-"), "sw.js must isolate /tarot/ artwork in dedicated TAROT_CACHE");
    }
    // --- 01.32 BaZi 8-Type Branch Interactions, Adjacent Shichen Comparator & Deterministic Daily Tarot Card (v7.0) ---
    {
      const { analyzeBaziBranchInteractions, buildAdjacentShichenPreviews, computeSexagenaryDayPillar, computeTransitNatalCollisions } = await import("@/lib/engines/baziInteractionsEngine");
      const { drawDailyTarotCard } = await import("@/lib/engines/dailyTarotEngine");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");

      // Same-pillar convergence + clash test (1991-10-18 卯時: 未, 戌, 酉, 卯 -> 卯戌六合 + 卯酉六沖)
      const dualReport = analyzeBaziBranchInteractions(["未", "戌", "酉", "卯"]);
      assert.ok(dualReport.harmonies.some((h) => h.kind === "六合"), "Must detect 卯戌六合");
      assert.ok(dualReport.tensions.some((t) => t.kind === "六沖"), "Must detect 卯酉六沖");
      assert.ok(dualReport.samePillarDuals.length >= 1, "Must detect same-pillar 合沖並見 per 子平真詮");
      // BaziQA SRP 3-Tier Conflict Severity Grading assertions
      const mitigatedClash = dualReport.tensions.find((t) => t.kind === "六沖");
      assert.ok(mitigatedClash && mitigatedClash.severityLevel <= 2, "Harmony-mitigated clash must not escalate to Level 3 when mitigated");
      const severeReport = analyzeBaziBranchInteractions(["巳", "亥", "子", "辰"]); // adjacent unmitigated 巳亥六沖 (zero 巳/亥 harmonies or extra tensions)
      const severeClash = severeReport.tensions.find((t) => t.kind === "六沖");
      assert.equal(severeClash?.severityLevel, 3, "Adjacent unmitigated 六沖 must grade as Level 3 (嚴重無解)");
      assert.equal(severeReport.severitySummary.maxLevel, 3);
      const distantReport = analyzeBaziBranchInteractions(["巳", "子", "亥", "辰"]); // non-adjacent unmitigated 巳亥遙沖 (zero 巳/亥 harmonies or extra tensions)
      const distantClash = distantReport.tensions.find((t) => t.kind === "六沖");
      assert.equal(distantClash?.severityLevel, 2, "Non-adjacent unmitigated 六沖 (遙沖) must grade as Level 2 (中度半損)");
      // arXiv:2611.13597v2 Sexagenary Day Pillar anchors & BaziQA 2026 Transit×Natal collision verification
      assert.equal(computeSexagenaryDayPillar(1949, 10, 1), "甲子", "1949-10-01 must be 甲子");
      assert.equal(computeSexagenaryDayPillar(2009, 9, 22), "庚午", "2009-09-22 must be 庚午");
      const c3DoubleClash = computeTransitNatalCollisions({
        natalPillars: [
          { label: "年柱", ganZhi: "丙申" },
          { label: "月柱", ganZhi: "丙申" },
          { label: "日柱", ganZhi: "癸酉" },
          { label: "時柱", ganZhi: "辛酉" },
        ],
        dayMasterGan: "癸",
        transitGanZhi: "己卯",
        transitLabel: "1999流年",
      });
      assert.equal(c3DoubleClash.severityLevel, 3, "BaziQA 2026_C3 1999 己卯 double-clash on 酉 must grade as Level 3");
      assert.equal(c3DoubleClash.slots[0].displayText, "無", "Non-colliding pillar must explicitly render 無");

      // SanHui + SanHe detection
      const sanHuiReport = analyzeBaziBranchInteractions(["寅", "卯", "辰", "亥"]);
      assert.ok(sanHuiReport.harmonies.some((h) => h.kind === "三會方局" && h.element === "木"), "Must detect 寅卯辰三會木局");

      // Adjacent shichen comparator
      const bazi = calculateBazi(sampleInput);
      const previews = buildAdjacentShichenPreviews(bazi);
      assert.equal(previews.length, 3, "Must return previous, current, and next shichen");
      assert.equal(previews[1].offset, 0, "Middle item must be current shichen");
      assert.notEqual(previews[0].hourZhi, previews[1].hourZhi, "Previous shichen must differ from current");
      assert.notEqual(previews[2].hourZhi, previews[1].hourZhi, "Next shichen must differ from current");

      // Deterministic Daily Tarot Card
      const d1a = drawDailyTarotCard("2026-12-14", "user-seed-A");
      const d1b = drawDailyTarotCard("2026-12-14", "user-seed-A");
      const d2 = drawDailyTarotCard("2026-12-15", "user-seed-A");
      assert.equal(d1a.card.id, d1b.card.id, "Daily tarot must be 100% deterministic for same date+seed");
      assert.equal(d1a.orientation, d1b.orientation, "Daily tarot orientation must be deterministic");
      assert.ok(d1a.shareQuote.includes(d1a.card.name), "Daily tarot must include ready-to-share quote");
      assert.ok(Boolean(d2.card.name), "Next calendar day must produce a valid card");
    }
    // --- 01.33 BaZi 56-Star ShenSha Expansion, Pillar-Diversified Readings & Annual Dynamic Activation (v7.1) ---
    {
      const {
        BAZI_SHENSHA_56_DB,
        lookupBaziShenShaCanon,
        composeShenShaContextualReading,
        detectAnnualDynamicShenSha,
      } = await import("@/lib/data/baziShenShaCanonDB");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");

      assert.equal(Object.keys(BAZI_SHENSHA_56_DB).length, 68, "BAZI_SHENSHA_68_DB (alias 56) must contain 68 classical ShenSha");
      assert.equal(lookupBaziShenShaCanon("大耗")?.name, "元辰", "Alias 大耗 must resolve to 元辰");
      assert.equal(lookupBaziShenShaCanon("吊客")?.name, "弔客", "Alias 吊客 must resolve to 弔客");
      assert.equal(lookupBaziShenShaCanon("三奇")?.name, "三奇貴人", "Alias 三奇 must resolve to 三奇貴人");
      assert.equal(lookupBaziShenShaCanon("夾祿")?.name, "拱祿", "Alias 夾祿 must resolve to 拱祿");

      // Scan a spread of dates to confirm new 16-star detections fire cleanly and have 100% DB coverage
      const probeDates = [
        { ...sampleInput, date: "1988-03-12", time: "06:15", gender: "male" },
        { ...sampleInput, date: "1990-07-19", time: "13:30", gender: "female" },
        { ...sampleInput, date: "1992-05-05", time: "09:10", gender: "male" },
        { ...sampleInput, date: "1995-11-28", time: "21:45", gender: "female" },
        { ...sampleInput, date: "1984-04-15", time: "11:20", gender: "male" },
        { ...sampleInput, date: "1998-09-23", time: "17:40", gender: "female" },
      ];
      const observedNewStars = new Set();
      const new16 = new Set([
        "三奇貴人", "日德", "拱祿", "六秀日", "飛刃", "血刃", "元辰", "勾絞煞",
        "喪門", "弔客", "披麻", "八專日", "九醜日", "四廢日", "天轉日", "地轉日",
      ]);
      for (const inp of probeDates) {
        const bz = calculateBazi(inp);
        const seenPairs = new Set();
        for (const s of bz.shenSha) {
          const pairKey = `${s.name}:${s.pillar}`;
          assert.ok(!seenPairs.has(pairKey), `Duplicate ShenSha ${pairKey} must not occur`);
          seenPairs.add(pairKey);
          assert.ok(Boolean(lookupBaziShenShaCanon(s.name)), `Every emitted ShenSha (${s.name}) must resolve in 56-star DB`);
          if (new16.has(s.name)) observedNewStars.add(s.name);
        }
      }
      assert.ok(observedNewStars.size >= 4, `Expected multiple new 16-star ShenSha detections across sample charts, got ${Array.from(observedNewStars).join(",")}`);

      // Diversified pillar x XiYong readings must differ meaningfully
      const favMonth = composeShenShaContextualReading({
        name: "天乙貴人",
        pillar: "月柱",
        pillarElement: "木",
        xiYong: ["木", "火"],
        jiShen: ["金", "水"],
        dayMasterStrength: "偏弱",
      });
      const unfavDay = composeShenShaContextualReading({
        name: "天乙貴人",
        pillar: "日柱",
        pillarElement: "金",
        xiYong: ["木", "火"],
        jiShen: ["金", "水"],
        dayMasterStrength: "偏弱",
      });
      assert.equal(favMonth.verdictTag, "喜用共振");
      assert.equal(unfavDay.verdictTag, "忌神警醒");
      assert.notEqual(favMonth.headline, unfavDay.headline, "Contextual headlines must diversify by pillar & XiYong");
      assert.notEqual(favMonth.body, unfavDay.body, "Contextual bodies must diversify by pillar & XiYong");

      // Annual dynamic ShenSha activation
      const annualHits = detectAnnualDynamicShenSha({
        yearZhi: "申",
        dayGan: "甲",
        dayZhi: "午",
        targetYearZhi: "午",
      });
      assert.ok(annualHits.length >= 1, "Annual dynamic ShenSha detector must trigger on matching target year branch");
      assert.ok(annualHits.some((h) => h.name === "將星" || h.name === "咸池桃花" || h.name === "紅鸞星" || h.name === "驛馬"), "Must detect classical annual ShenSha triggers");

      // 100% TermExplain popover clickability audit across all 56 ShenSha + key aliases
      const { resolveTermExplainEntry } = await import("@/lib/resolveTermExplain");
      for (const name of Object.keys(BAZI_SHENSHA_56_DB)) {
        const resolved = resolveTermExplainEntry(name);
        assert.ok(Boolean(resolved && resolved.classicalOrigin && resolved.plainTranslation && resolved.practicalTip), `TermExplain MUST resolve ShenSha '${name}' to a clickable popover entry`);
      }
      for (const alias of ["大耗", "吊客", "三奇", "紅豔", "天乙", "夾祿"]) {
        assert.ok(Boolean(resolveTermExplainEntry(alias)), `TermExplain MUST resolve ShenSha alias '${alias}'`);
      }
    }
    // --- 01.37 Heluo 12-Month LiuYue Chain & BaZi ClassicalCanon (Qiongtong/Ditiansui/Sanming) Engine Integration ---
    {
      const { calculateHeluoLishu } = await import("@/lib/engines/heluoLishuEngine");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");

      const bazi = calculateBazi({
        name: "河洛測試",
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
      });
      assert.ok(bazi.classicalCanon, "BaZi engine must populate classicalCanon");
      assert.ok(bazi.classicalCanon.qiongtongGrade.length > 0, "classicalCanon must include qiongtongGrade");
      assert.ok(bazi.classicalCanon.ditiansuiQuote.length > 0, "classicalCanon must include ditiansuiQuote");
      assert.ok(bazi.classicalCanon.sanmingHourTitle, "classicalCanon must include sanmingHourTitle");

      const hl = calculateHeluoLishu(bazi, "male", 1990, 2026);
      assert.equal(hl.currentLiuNian.liuYueList.length, 12, "Heluo LiuNian must compute all 12 LiuYue months");
      assert.equal(hl.currentLiuNian.liuYueList[0].monthBranch, "寅", "Month 1 must be Yin");
      assert.equal(hl.currentLiuNian.liuYueList[11].monthBranch, "丑", "Month 12 must be Chou");
      for (const m of hl.currentLiuNian.liuYueList) {
        assert.ok(m.hexagram.kingWen >= 1 && m.hexagram.kingWen <= 64);
        assert.ok(m.activeYaoCi.text.length >= 4);
        assert.ok(["旺", "相", "休", "囚", "死"].includes(m.guaQiState));
      }
    }
    // --- 01.51 BaZi WuXing Precision Audit: Exact 100% Normalization, Zero SiHe/TongGuan JiShen Conflict & Unknown-Time Isolation ---
    {
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const { analyzeWuXingTongGuan, WUXING_TCM_DB } = await import("@/lib/data/wuxingDeepDB");

      // 1. Every element in WUXING_TCM_DB must provide a dedicated balancedNote (13%-27% range)
      for (const el of ["木", "火", "土", "金", "水"]) {
        assert.ok(
          WUXING_TCM_DB[el]?.balancedNote && WUXING_TCM_DB[el].balancedNote.length >= 16,
          `WUXING_TCM_DB[${el}] must include balancedNote for balanced 13%-27% elements`
        );
      }

      // 2. Sweep 40 diverse charts across seasons/decades
      for (let i = 0; i < 40; i++) {
        const y = 1968 + (i * 3) % 52;
        const m = (i * 5) % 12 + 1;
        const d = (i * 7) % 28 + 1;
        const h = (i * 3) % 24;
        const bz = calculateBazi({
          name: "測試",
          date: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
          time: `${String(h).padStart(2, "0")}:30`,
          gender: i % 2 === 0 ? "male" : "female",
          longitude: 121.5,
          timezoneOffset: 8,
        });
        const tg = analyzeWuXingTongGuan(bz);

        // Exact 100% sum on both elements & tenGodDistribution
        const elPctSum = Object.values(bz.elements).reduce((s, v) => s + v.pct, 0);
        assert.equal(elPctSum, 100, `Chart #${i} elements pct must sum to 100%, got ${elPctSum}%`);
        const tgPctSum = (bz.tenGodDistribution || []).reduce((s, v) => s + v.pct, 0);
        assert.equal(tgPctSum, 100, `Chart #${i} tenGodDistribution pct must sum to 100%, got ${tgPctSum}%`);
        for (const [el, v] of Object.entries(bz.elements)) {
          if (v.weight === 0) assert.equal(v.pct, 0, `Zero-weight element ${el} must remain 0%`);
        }

        // Strictly disjoint xiYong vs jiShen
        const xi = bz.dayMaster.xiYong;
        const ji = bz.dayMaster.jiShen;
        assert.equal(xi.some((e) => ji.includes(e)), false, `Chart #${i} xiYong and jiShen must be disjoint`);

        // Zero SiHe vs JiShen conflict & 100% TongGuan sync
        assert.ok(Boolean(bz.siheAudit), "siheAudit must be populated");
        assert.equal(
          bz.siheAudit.finalYongShen.some((e) => ji.includes(e)),
          false,
          `Chart #${i} siheAudit.finalYongShen [${bz.siheAudit.finalYongShen}] must never recommend JiShen [${ji}]`
        );
        const ltFactor = bz.siheAudit.fourFactors.find((f) => f.id === "liutong");
        assert.equal(
          ltFactor?.favored[0],
          tg.bridgeElement,
          `Chart #${i} SiHe liutong (${ltFactor?.favored[0]}) must match analyzeWuXingTongGuan (${tg.bridgeElement})`
        );

        // Follow-Weak label must never contradict weak-support xiYong
        if (bz.dayMaster.strengthLabel === "從格傾向") {
          assert.equal(
            xi.includes(bz.dayMaster.element),
            false,
            `Chart #${i} labeled 從格傾向 must not include Day Master element in xiYong`
          );
        }

        // Soup philosophy note must never recommend a JiShen when deficits include JiShen
        if (tg.deficitElements.some((def) => ji.includes(def))) {
          assert.equal(
            tg.soupPhilosophyNote.includes("正好與核心喜用神"),
            false,
            `Chart #${i} mixed-deficit soupPhilosophyNote must not praise JiShen deficit as aligned with XiYong`
          );
        }
      }

      // 3. Unknown birth time must strictly exclude placeholder Hour Pillar from WuXing & strength
      const unkNoon = calculateBazi({
        name: "無時辰",
        date: "1992-08-18",
        time: "12:00",
        gender: "male",
        unknownTime: true,
        longitude: 121.5,
        timezoneOffset: 8,
      });
      const unkMidnight = calculateBazi({
        name: "無時辰",
        date: "1992-08-18",
        time: "01:00",
        gender: "male",
        unknownTime: true,
        longitude: 121.5,
        timezoneOffset: 8,
      });
      assert.equal(unkNoon.hourPillarExcluded, true, "unknownTime must set hourPillarExcluded = true");
      const unkCount = Object.values(unkNoon.elements).reduce((s, v) => s + v.count, 0);
      assert.equal(unkCount, 6, `unknownTime must count exactly 6 surface chars (年月日三柱), got ${unkCount}`);
      assert.deepEqual(unkNoon.elements, unkMidnight.elements, "Placeholder time must not affect unknownTime WuXing");
      assert.equal(unkNoon.dayMaster.strengthScore, unkMidnight.dayMaster.strengthScore, "Placeholder time must not affect unknownTime strengthScore");

      // 4. Winter-born strong Metal prioritizes Fire (climate warm-up) over already-abundant Water (22:20 Hai-hour stays on 1995-01-10 Xin-Chou under Sect 1 late-Zi)
      const winterMetal = calculateBazi({
        name: "水冷金寒",
        date: "1995-01-10",
        time: "22:20",
        gender: "male",
        longitude: 121.5,
        timezoneOffset: 8,
      });
      assert.equal(winterMetal.dayMaster.xiYong[0], "火", "Winter-born strong Xin-Metal must prioritize Fire ahead of Water");
    }
    // --- 01.52 Global Score Anti-Inflation & Honest Dispersion Audit (Overview, CrossVerif, BaZi Facets, Personal Profile & Phonetics) ---
    {
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const { evaluateNamePhoneticsAndRecommendations } = await import("@/lib/engines/namePhoneticsEngine");

      const sampleNames = [
        "陳宇軒", "林志明", "王淑芬", "張偉", "李思涵", "黃柏翰",
        "吳佳穎", "劉建宏", "周杰倫", "蔡依林", "鄭宇宸", "許雅婷",
        "謝承翰", "楊宗緯", "郭台銘", "馬英九", "高怡萍", "蘇怡君",
        "徐若瑄", "羅志祥", "何欣怡", "孫燕姿", "江蕙", "彭于晏",
      ];
      const overviewScores = [];
      const resonanceScores = [];
      const personalSocialScores = [];
      const personalCareerScores = [];
      const baziPersonalityScores = [];
      const baziLuckScores = [];

      for (let i = 0; i < 24; i++) {
        const y = 1966 + (i * 5) % 52;
        const m = (i * 5) % 12 + 1;
        const d = (i * 7) % 28 + 1;
        const h = (i * 3) % 24;
        const res = runUnifiedAnalysis({
          name: sampleNames[i % sampleNames.length],
          date: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
          time: `${String(h).padStart(2, "0")}:30`,
          gender: i % 2 === 0 ? "male" : "female",
          longitude: 121.5,
          timezoneOffset: 8,
          targetYear: 2026,
        });
        overviewScores.push(res.masterSynthesis.overallScore);
        resonanceScores.push(res.crossVerification.overallResonanceScore);
        personalSocialScores.push(res.personalProfile.topics.find((t) => t.key === "social")?.score ?? 0);
        personalCareerScores.push(res.personalProfile.topics.find((t) => t.key === "career")?.score ?? 0);
        baziPersonalityScores.push(res.bazi.facetCommentaries?.find((f) => f.key === "personality")?.score ?? 0);
        baziLuckScores.push(res.bazi.facetCommentaries?.find((f) => f.key === "luckRhythm")?.score ?? 0);
      }

      const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length;
      const span = (a) => Math.max(...a) - Math.min(...a);

      // Prevent grade inflation: means must sit in realistic 54..72 range (not 78..86!)
      assert.ok(avg(overviewScores) >= 54 && avg(overviewScores) <= 69, `MasterOverview mean must stay honest (54..69), got ${avg(overviewScores).toFixed(1)}`);
      assert.ok(span(overviewScores) >= 12, `MasterOverview must span >=12 pts across 24 charts, got ${span(overviewScores)}`);
      assert.ok(avg(resonanceScores) <= 75, `CrossVerification resonance mean must not inflate above 75, got ${avg(resonanceScores).toFixed(1)}`);

      // Personal Profile must have real variance (especially social which used to be hardcoded 84!)
      assert.ok(span(personalSocialScores) >= 24, `Personal.social must span >=24 pts (was constant 84!), got ${span(personalSocialScores)}`);
      assert.ok(avg(personalSocialScores) >= 52 && avg(personalSocialScores) <= 72, `Personal.social mean must stay honest, got ${avg(personalSocialScores).toFixed(1)}`);
      assert.ok(avg(personalCareerScores) <= 73 && span(personalCareerScores) >= 24, `Personal.career must avoid >=84 inflation, got mean=${avg(personalCareerScores).toFixed(1)} span=${span(personalCareerScores)}`);

      // BaZi facets must span >= 20 pts and avoid 76+ floors
      assert.ok(Math.min(...baziPersonalityScores) < 62 && span(baziPersonalityScores) >= 22, `BaZi.personality must have honest low end & spread`);
      assert.ok(Math.min(...baziLuckScores) < 58 && span(baziLuckScores) >= 22, `BaZi.luckRhythm must penalize heavy JiShen DaYuns`);

      // Name Phonetics must penalize identical-tone flat/sharp names below 60
      const flatTone = evaluateNamePhoneticsAndRecommendations("張家軒", ["木", "火"]);
      assert.ok(flatTone.harmonyScore < 60, `All-first-tone 張家軒 must score <60, got ${flatTone.harmonyScore}`);
    }
    // --- 01.56 Expanded ShenSha (68 BaZi Canons + 18 Annual Triggers) & ZiWei 18 Adjective Combos / 48 Twelve-Gods ActionTips ---
    {
      const {
        BAZI_SHENSHA_68_DB,
        lookupBaziShenShaCanon,
        composeShenShaContextualReading,
        detectAnnualDynamicShenSha,
      } = await import("@/lib/data/baziShenShaCanonDB");
      const {
        ZIWEI_ADJECTIVE_COMBOS_DB,
        ZIWEI_CHANGSHENG_12_DB,
        ZIWEI_BOSHI_12_DB,
        ZIWEI_JIANGQIAN_12_DB,
        ZIWEI_SUIQIAN_12_DB,
      } = await import("@/lib/data/ziweiAdjectiveStarsDB");

      assert.equal(Object.keys(BAZI_SHENSHA_68_DB).length, 68, "BAZI_SHENSHA_68_DB must contain 68 classical ShenSha");
      for (const nm of ["天官貴人", "文譽貴人", "進神", "退神", "日貴", "滾浪桃花", "六厄", "隔角煞", "官符", "白虎煞", "龍德貴人", "暗祿"]) {
        const entry = lookupBaziShenShaCanon(nm);
        assert.ok(Boolean(entry && entry.whenFavorable.length > 10 && entry.whenUnfavorable.length > 10 && entry.modernRemedy.length > 10), `New ShenSha ${nm} must have full favorable/unfavorable/remedy canon`);
      }

      // Diversified contextual readings across pillars/elements
      const r1 = composeShenShaContextualReading({ name: "龍德貴人", pillar: "年柱", pillarElement: "木", xiYong: ["木"], jiShen: ["金"] });
      const r2 = composeShenShaContextualReading({ name: "暗祿", pillar: "月柱", pillarElement: "火", xiYong: ["火"], jiShen: ["水"] });
      const r3 = composeShenShaContextualReading({ name: "天官貴人", pillar: "時柱", pillarElement: "土", xiYong: ["土"], jiShen: ["木"] });
      assert.ok(new Set([r1.headline, r2.headline, r3.headline]).size === 3, "Diversified contextual headlines must vary");

      // Annual dynamic ShenSha new triggers (甲日主逢亥 -> 暗祿; 子年支逢未 -> 龍德貴人, 逢辰 -> 官符, 逢申 -> 白虎煞)
      const anLuHits = detectAnnualDynamicShenSha({ yearZhi: "子", dayGan: "甲", dayZhi: "寅", targetYearZhi: "亥" });
      assert.ok(anLuHits.some((h) => h.name === "暗祿"), "甲日主逢亥年 must trigger 暗祿");
      const longDeHits = detectAnnualDynamicShenSha({ yearZhi: "子", dayGan: "甲", dayZhi: "寅", targetYearZhi: "未" });
      assert.ok(longDeHits.some((h) => h.name === "龍德貴人"), "子年支逢未年 must trigger 龍德貴人");
      const guanFuHits = detectAnnualDynamicShenSha({ yearZhi: "子", dayGan: "甲", dayZhi: "寅", targetYearZhi: "辰" });
      assert.ok(guanFuHits.some((h) => h.name === "官符"), "子年支逢辰年 must trigger 官符");
      const baiHuHits = detectAnnualDynamicShenSha({ yearZhi: "子", dayGan: "甲", dayZhi: "寅", targetYearZhi: "申" });
      assert.ok(baiHuHits.some((h) => h.name === "白虎煞"), "子年支逢申年 must trigger 白虎煞");

      // ZiWei 18 adjective combos & 100% actionTip coverage on all 48 twelve-gods
      assert.equal(ZIWEI_ADJECTIVE_COMBOS_DB.length, 18, "ZIWEI_ADJECTIVE_COMBOS_DB must contain 18 classical synergies");
      for (const db of [ZIWEI_CHANGSHENG_12_DB, ZIWEI_BOSHI_12_DB, ZIWEI_JIANGQIAN_12_DB, ZIWEI_SUIQIAN_12_DB]) {
        const entries = Object.values(db);
        assert.equal(entries.length, 12);
        for (const e of entries) {
          assert.ok(Boolean(e.actionTip && e.actionTip.length >= 10), `Twelve-god ${e.group}/${e.name} must have concrete actionTip`);
        }
      }
    }
    // --- 01.58 Four-Pillar Reverse Date Lookup, 12-Shichen Event Rectifier, Pure-Fact Synastry & Adjective Brightness (v12.143) ---
    {
      const {
        resolveSolarDatesFromFourPillars,
        rectifyBirthShichenByEvents,
        analyzePureFactDualSynastry,
      } = await import("@/lib/engines/baziReverseAndRectifyEngine");
      const { getAdjectiveStarBrightness } = await import("@/lib/data/ziweiAdjectiveStarsDB");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");

      // 1. Reverse lookup for 1991-10-18 06:00 (辛未 戊戌 辛酉 辛卯)
      const rev = resolveSolarDatesFromFourPillars({
        yearGZ: "辛未",
        monthGZ: "戊戌",
        dayGZ: "辛酉",
        hourGZ: "辛卯",
        startYear: 1950,
        endYear: 2050,
      });
      assert.equal(rev.isValidCombination, true);
      assert.ok(rev.matches.some((m) => m.solarDate === "1991-10-18"), "Must recover 1991-10-18 from 辛未戊戌辛酉辛卯");

      const badRev = resolveSolarDatesFromFourPillars({
        yearGZ: "辛未",
        monthGZ: "甲戌",
        dayGZ: "辛酉",
        hourGZ: "辛卯",
      });
      assert.equal(badRev.isValidCombination, false, "Invalid 五虎遁 month stem must be rejected");

      // 2. 12-shichen event rectifier
      const rect = rectifyBirthShichenByEvents({
        date: "1991-10-18",
        gender: "male",
        eventYears: [2020, 2024],
      });
      assert.equal(rect.candidates.length, 12, "Must evaluate all 12 shichen");
      assert.ok(rect.candidates.every((c) => c.eventSignals.length === 2 && c.ziweiMingBranch.length === 1));

      // 3. Pure-fact BaZi × ZiWei dual synastry
      const bA = calculateBazi(sampleInput);
      const zA = calculateZiWei(sampleInput);
      const inputB = { ...sampleInput, name: "合盤測試B", date: "1993-04-12", time: "14:20", gender: "female" };
      const bB = calculateBazi(inputB);
      const zB = calculateZiWei(inputB);
      const syn = analyzePureFactDualSynastry(
        { name: "甲", bazi: bA, ziwei: zA },
        { name: "乙", bazi: bB, ziwei: zB }
      );
      assert.ok(syn.baziFacts.aSeesBDayMaster.includes("見乙"));
      assert.equal(syn.ziweiMutualFlying.aMingToB.length, 4, "Must compute all 4 mutual flying SiHua A->B");
      assert.equal(syn.ziweiMutualFlying.bMingToA.length, 4, "Must compute all 4 mutual flying SiHua B->A");

      // 4. ZiWei adjective star brightness table
      assert.equal(getAdjectiveStarBrightness("天姚", "卯"), "廟");
      assert.equal(getAdjectiveStarBrightness("天刑", "寅"), "廟");
      assert.equal(getAdjectiveStarBrightness("解神", "申"), "廟");
    }
    // --- 01.62 BaZi Ziping/Shenfeng DB Enrichment & 5-Year 4-Domain Zero-Jargon Anti-Boilerplate Audit (v12.168) ---
    {
      const {
        ZIPING_ZHENQUAN_18_PATTERNS,
        SHENFENG_BINGYAO_10_SYNDROMES,
        auditZipingShenfengCanon,
      } = await import("@/lib/data/baziZipingShenfengCanonDB");
      const { computeBenchmarkDomainLedger } = await import("@/lib/engines/baziBenchmarkDomainEngine");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");

      const codeLeakRe = /\b(?:ZPZQ|SFTK|BQA|MP-ZG|YHZP|QLMG)-?[A-Z0-9]+\b|L3\s*主導覆寫|反事實降階|MingLi-Bench|BaziQA\s*v\d/i;

      for (const pat of ZIPING_ZHENQUAN_18_PATTERNS) {
        assert.ok(pat.careerLens.length >= 16, `${pat.patternName} must define rich careerLens`);
        assert.ok(pat.relationshipLens.length >= 16, `${pat.patternName} must define rich relationshipLens`);
        assert.ok(pat.alternateGuidance.length >= 16, `${pat.patternName} must define alternateGuidance`);
      }
      for (const syn of SHENFENG_BINGYAO_10_SYNDROMES) {
        assert.ok(syn.wealthLens.length >= 16, `${syn.syndromeName} must define rich wealthLens`);
        assert.ok(syn.healthRhythmLens.length >= 16, `${syn.syndromeName} must define rich healthRhythmLens`);
      }

      const balancedAudit = auditZipingShenfengCanon({
        patternName: "正印格",
        dayMasterStrength: "中和",
        usefulGods: ["火", "土"],
        avoidGods: ["金"],
        monthBranch: "卯",
      });
      assert.ok(balancedAudit.shenfengPrescription.syndromeName.includes("真神得用"), "Balanced chart must map to 真神得用");
      // Regression（第二期）：正印格＋正官透干不得被子字串誤判為正官格
      const zhengYinAudit = auditZipingShenfengCanon({
        patternName: "正印格",
        dayMasterStrength: "中和",
        usefulGods: ["火"],
        avoidGods: ["金"],
        monthBranch: "卯",
        tenGodSummary: "正官 正印 比肩 偏財",
      });
      assert.equal(zhengYinAudit.zipingPattern.patternName, "正印格", "正印格+正官透干 must stay 正印格");
      const unknownAudit = auditZipingShenfengCanon({
        patternName: "比肩格",
        dayMasterStrength: "身強",
        usefulGods: ["金"],
        avoidGods: ["水"],
        monthBranch: "寅",
        tenGodSummary: "正官 比肩 比肩 正財",
      });
      assert.notEqual(unknownAudit.zipingPattern.patternName, "正官格", "Unknown pattern must not fall back to 正官格");
      assert.equal(codeLeakRe.test(balancedAudit.synthesisBrief), false, `synthesisBrief must not expose system codes: ${balancedAudit.synthesisBrief}`);

      const bz = calculateBazi(sampleInput);
      const ledger = computeBenchmarkDomainLedger({ bazi: bz, targetYear: 2026 });
      assert.equal(codeLeakRe.test(ledger.canonRuleSummary), false, "canonRuleSummary must not expose system codes");

      for (const dom of ["career", "wealth", "marriage", "health"]) {
        const verdicts = new Set();
        const guardrails = new Set();
        const checks = new Set();
        for (const yr of ledger.candidateYears) {
          const entry = ledger.entriesByYear[yr].find((e) => e.domain === dom);
          assert.ok(Boolean(entry), `Missing ${dom} entry for ${yr}`);
          const joined = [entry.verdict, entry.actionGuardrail, entry.falsifiableCheck, entry.counterfactualDowngrade || "", ...entry.factSignals].join(" ");
          assert.equal(codeLeakRe.test(joined), false, `System code/jargon leaked in ${yr} ${dom}: ${joined}`);
          verdicts.add(entry.verdict);
          guardrails.add(entry.actionGuardrail);
          checks.add(entry.falsifiableCheck);
        }
        assert.ok(verdicts.size >= 4, `5-year ${dom} verdicts must be diversified (>=4 unique, got ${verdicts.size})`);
        assert.ok(guardrails.size >= 4, `5-year ${dom} actionGuardrails must be diversified (>=4 unique, got ${guardrails.size})`);
        assert.ok(checks.size >= 4, `5-year ${dom} falsifiableChecks must be diversified (>=4 unique, got ${checks.size})`);
      }
    }
  });

  await test("01.3 ZiWei Dou Shu: 12 Palaces, Flying SiHua, 83 Patterns & Zhongzhou", async () => {
    // --- 01.3 Zi Wei Dou Shu (iztro): 12 palaces, pattern badges & target year pressure ---
    {
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
      const zw = calculateZiWei(sampleInput);
      assert.equal(zw.palaces.length, 12, "Must compute 12 palaces");
      assert.ok(zw.fiveElementsClass.length >= 3, "Must identify 五行局");
      assert.ok(zw.targetYearInfo.pressureScore >= 0 && zw.targetYearInfo.pressureScore <= 100);
    }
    // --- 01.15 ZiWei Contextual Synthesis: 70 Domain-Star Readings, 24 Dual-Star Combos, Clamps, Strict Canons & Native Flying SiHua ---
    {
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
      const { computeZiWeiFlyingSiHua } = await import("@/lib/data/ziweiSiHuaFeiXingDB");
      const { matchZiWeiClassicalVerses } = await import("@/lib/data/ziweiClassicsCanonDB");
      const { ZIWEI_STARS_DB, ZIWEI_PATTERNS_DB } = await import("@/lib/data/ziweiStarsDB");
      const {
        ZIWEI_STAR_DOMAIN_DB,
        ZIWEI_DUAL_STAR_COMBOS,
        findZiWeiPalace,
        getStarContextualReading,
        matchDualStarCombo,
        synthesizePalaceReading,
        buildZiWeiSixDomains,
      } = await import("@/lib/data/ziweiSynthesisDB");

      assert.equal(Object.keys(ZIWEI_STAR_DOMAIN_DB).length, 14, "Must cover all 14 major ZiWei stars");
      assert.equal(ZIWEI_DUAL_STAR_COMBOS.length, 24, "Must cover all 24 canonical dual-star combinations");
      assert.ok(Object.keys(ZIWEI_STARS_DB).length >= 50, "ZIWEI_STARS_DB must include 50+ major/minor/adjective stars");
      assert.ok(ZIWEI_PATTERNS_DB.length >= 22, "ZIWEI_PATTERNS_DB must include 22+ canonical patterns");

      // Verify zero repetition across different palace domains for the same star
      const ziweiSelf = getStarContextualReading("紫微", "命宮");
      const ziweiCareer = getStarContextualReading("紫微", "官祿宮");
      const ziweiWealth = getStarContextualReading("紫微", "財帛宮");
      const ziweiLove = getStarContextualReading("紫微", "夫妻宮");
      const ziweiMove = getStarContextualReading("紫微", "遷移宮");
      assert.equal(new Set([ziweiSelf, ziweiCareer, ziweiWealth, ziweiLove, ziweiMove]).size, 5, "All 5 domains for 紫微 must be distinct");

      const combo = matchDualStarCombo(["廉貞", "七殺"]);
      assert.ok(combo && combo.title.includes("廉殺"), "Must match canonical 廉殺 dual-star synergy");

      const zw = calculateZiWei(sampleInput);

      // CRITICAL: Verify findZiWeiPalace resolves iztro short names ("官祿", "財帛", "夫妻", "疾厄") accurately — NEVER falling back to palaces[0]!
      const careerP = findZiWeiPalace(zw.palaces, "官祿宮");
      const wealthP = findZiWeiPalace(zw.palaces, "財帛宮");
      const spouseP = findZiWeiPalace(zw.palaces, "夫妻宮");
      assert.equal(careerP.name, "官祿", "findZiWeiPalace must resolve 官祿宮 to iztro 官祿");
      assert.equal(wealthP.name, "財帛", "findZiWeiPalace must resolve 財帛宮 to iztro 財帛");
      assert.equal(spouseP.name, "夫妻", "findZiWeiPalace must resolve 夫妻宮 to iztro 夫妻");

      // CRITICAL: Verify Northern-School Flying SiHua ONLY flies to native stars, NEVER borrowed stars in empty palaces!
      // On 1992-08-18, 官祿 (index 5) is EMPTY borrowing 天同/巨門 from 夫妻 (index 11).
      // 癸 stem flies 巨門化權 -> MUST land on 夫妻 (native), NOT 官祿 (borrowed)!
      const mingFly = computeZiWeiFlyingSiHua(zw.palaces, "命宮干", "命宮", "癸");
      const juMenTrace = mingFly?.traces.find((t) => t.star === "巨門");
      assert.equal(juMenTrace?.targetPalaceShort, "夫妻", "Flying SiHua must land on native 夫妻宮, never empty borrowed 官祿宮");

      // CRITICAL: Verify strict classical verse matching does NOT false-trigger 日麗中天 on 太陽 in 卯!
      const canon = matchZiWeiClassicalVerses(zw.palaces);
      assert.ok(!canon.matched.some((v) => v.id === "zw-rili"), "太陽居卯 must NOT false-match 日麗中天格 (午宮 only)");
      assert.ok(!canon.matched.some((v) => v.id === "zw-shouliang"), "天梁居卯 must NOT false-match 壽星入廟格 (午宮 only)");
      assert.ok(!canon.matched.some((v) => v.id === "zw-tanlang-huo"), "Must NOT false-match 火貪格 without 火星/鈴星 + 貪狼 in SanFang");

      // Verify EVERY patternBadge emitted by calculateZiWei matches a concrete entry in ZIWEI_PATTERNS_DB
      for (const badge of zw.patternBadges) {
        const hit = ZIWEI_PATTERNS_DB.find(
          (pt) => pt.name === badge || badge.includes(pt.name.replace("格", "")) || pt.name.includes(badge.replace("格", ""))
        );
        assert.ok(Boolean(hit), `Pattern badge "${badge}" must match a concrete entry in ZIWEI_PATTERNS_DB`);
      }

      const syn = synthesizePalaceReading(zw.palaces, 0);
      assert.ok(syn.strengths.length >= 1 && syn.watchouts.length >= 1 && syn.actionCue.length > 8, "Must output balanced evidence-weighted synthesis");

      // CRITICAL: Verify classical 安星法 placement of all 14 auxiliary & malefic stars on 1992-08-18 09:32 (壬申年 七月 巳時)
      const branchOf = (starName) =>
        zw.palaces.find((p) => p.minorStars.some((s) => s.name === starName))?.earthlyBranch;
      assert.equal(branchOf("祿存"), "亥", "壬年祿存必居亥");
      assert.equal(branchOf("擎羊"), "子", "壬年擎羊必居子");
      assert.equal(branchOf("陀羅"), "戌", "壬年陀羅必居戌");
      assert.equal(branchOf("天魁"), "卯", "壬年天魁必居卯");
      assert.equal(branchOf("天鉞"), "巳", "壬年天鉞必居巳");
      assert.equal(branchOf("天馬"), "寅", "申年天馬必居寅");
      assert.equal(branchOf("左輔"), "戌", "七月左輔必居戌");
      assert.equal(branchOf("右弼"), "辰", "七月右弼必居辰");
      assert.equal(branchOf("文昌"), "巳", "巳時文昌必居巳");
      assert.equal(branchOf("文曲"), "酉", "巳時文曲必居酉");
      assert.equal(branchOf("火星"), "未", "申年巳時火星必居未");
      assert.equal(branchOf("鈴星"), "卯", "申年巳時鈴星必居卯");
      assert.equal(branchOf("地劫"), "辰", "巳時地劫必居辰");
      assert.equal(branchOf("地空"), "午", "巳時地空必居午");

      // CRITICAL: Verify ZERO adjective star truncation & 100% DB coverage across all 12 palaces
      const brotherP = findZiWeiPalace(zw.palaces, "兄弟宮");
      assert.ok(brotherP.adjectiveStars.length >= 7, "兄弟宮 must preserve all 7 adjective stars without truncation");
      for (const p of zw.palaces) {
        for (const s of [...p.majorStars, ...p.minorStars]) {
          assert.ok(Boolean(ZIWEI_STARS_DB[s.name]), `Star ${s.name} must exist in ZIWEI_STARS_DB`);
        }
        for (const adj of p.adjectiveStars) {
          assert.ok(Boolean(ZIWEI_STARS_DB[adj]), `Adjective star ${adj} must exist in ZIWEI_STARS_DB`);
        }
      }

      // Verify all 12 palaces produce unique plain-language summaries
      const plainSet = new Set(zw.palaces.map((_, i) => synthesizePalaceReading(zw.palaces, i).plainSummary));
      assert.equal(plainSet.size, 12, "All 12 palaces must produce unique plain-language summaries");

      const six = buildZiWeiSixDomains(zw);
      assert.equal(six.length, 6, "Must build 6 thematic life arena dossiers");
      assert.equal(new Set(six.map((d) => d.summary)).size, 6, "All 6 life domain summaries must be unique");

      // CRITICAL: Verify Topic-Pure Six Life Domains V2 (84 star-arena profiles + zero cross-domain bleed + 6/6 unique strength/watchout/action)
      const { ZIWEI_STAR_SIX_ARENAS_DB, buildZiWeiSixDomainsV2 } = await import("@/lib/data/ziweiSixDomainsDB");
      assert.equal(Object.keys(ZIWEI_STAR_SIX_ARENAS_DB).length, 14, "Must have 14 major stars in ZIWEI_STAR_SIX_ARENAS_DB");
      for (const [star, entry] of Object.entries(ZIWEI_STAR_SIX_ARENAS_DB)) {
        const vals = [entry.career, entry.wealth, entry.love, entry.migration, entry.mind, entry.assets];
        assert.equal(new Set(vals).size, 6, `Star ${star} must have 6 completely distinct life-arena readings`);
        assert.ok(!entry.migration.includes("健康面") && !entry.migration.includes("用眼過度"), `${star} migration arena must NOT bleed into health copy`);
      }
      const sixV2 = buildZiWeiSixDomainsV2(zw);
      assert.equal(sixV2.length, 6, "V2 must return 6 life arena dossiers");
      assert.equal(new Set(sixV2.map((d) => d.summary)).size, 6, "All 6 V2 summaries must be unique");
      assert.equal(new Set(sixV2.map((d) => d.strength)).size, 6, "All 6 V2 strengths must be topic-specific & unique");
      assert.equal(new Set(sixV2.map((d) => d.watchout)).size, 6, "All 6 V2 watchouts must be topic-specific & unique");
      assert.equal(new Set(sixV2.map((d) => d.action)).size, 6, "All 6 V2 actions must be topic-specific & unique");
      const migrationCard = sixV2.find((d) => d.id === "migration");
      assert.ok(migrationCard && !migrationCard.summary.includes("健康面"), "Migration card must strictly cover external/travel/nobleman arena");

      // CRITICAL: Verify Complete 14 × 12 = 168 Pure Star-in-Palace Matrix & Zero Off-Topic Bleed across ALL 12 Palaces!
      const {
        ZIWEI_STAR_OTHER_SIX_DB,
        getPureStarInPalaceReading,
        getPalacePureStrengthWatchout,
      } = await import("@/lib/data/ziweiTwelvePalacesDB");
      const ALL_12_PALACES = ["命宮", "兄弟宮", "夫妻宮", "子女宮", "財帛宮", "疾厄宮", "遷移宮", "僕役宮", "官祿宮", "田宅宮", "福德宮", "父母宮"];
      assert.equal(Object.keys(ZIWEI_STAR_OTHER_SIX_DB).length, 14, "Must cover all 14 major stars in ZIWEI_STAR_OTHER_SIX_DB");
      for (const star of Object.keys(ZIWEI_STAR_SIX_ARENAS_DB)) {
        const readings12 = ALL_12_PALACES.map((pal) => getPureStarInPalaceReading(star, pal));
        assert.ok(readings12.every((r) => typeof r === "string" && r.length >= 20), `All 12 palace readings for ${star} must be rich & non-empty`);
        assert.equal(new Set(readings12).size, 12, `All 12 palace readings for ${star} must be completely distinct (168/168 unique matrix)`);
        const healthTxt = getPureStarInPalaceReading(star, "疾厄宮") || "";
        const brotherTxt = getPureStarInPalaceReading(star, "兄弟宮") || "";
        const friendsTxt = getPureStarInPalaceReading(star, "僕役宮") || "";
        const parentsTxt = getPureStarInPalaceReading(star, "父母宮") || "";
        assert.ok(!healthTxt.includes("人脈圈層") && !healthTxt.includes("伴侶"), `${star} 疾厄宮 must stay strictly on health/stress`);
        assert.ok(!brotherTxt.includes("甜言蜜語") && !brotherTxt.includes("表達愛意"), `${star} 兄弟宮 must NOT bleed into love copy`);
        assert.ok(!friendsTxt.includes("伴侶") && !friendsTxt.includes("吵架"), `${star} 僕役宮 must NOT bleed into love copy`);
        assert.ok(!parentsTxt.includes("創業破局") && !parentsTxt.includes("業務攻堅"), `${star} 父母宮 must NOT bleed into career entrepreneurship copy`);
      }
      const all12SW = zw.palaces.map((_, i) => getPalacePureStrengthWatchout(zw, i));
      assert.equal(new Set(all12SW.map((x) => x.strength)).size, 12, "All 12 palaces must have unique topic-pure strengths");
      assert.equal(new Set(all12SW.map((x) => x.watchout)).size, 12, "All 12 palaces must have unique topic-pure watchouts");
    }
    // --- 01.41 ZiWei 12-Month Horoscope, Small Limit, Dynamic Flow Stars & School Comparison ---
    {
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
      const { calculateZiWeiMonthlyHoroscope } = await import("@/lib/engines/ziweiHoroscopeEngine");

      const zw = calculateZiWei({
        name: "紫微流月測試",
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      const horo = calculateZiWeiMonthlyHoroscope(zw, "male", "zhongzhou");
      const horoQuanshu = calculateZiWeiMonthlyHoroscope(zw, "male", "quanshu");
      assert.equal(horo.months.length, 12, "Must compute all 12 lunar monthly horoscope slots");
      assert.equal(horo.flowStars.length, 4, "Must compute 4 dynamic yearly flow stars");
      assert.ok(horo.smallLimitPalace.length > 0 && horo.schoolComparison.zhongzhou.length === 4);
      assert.equal(horo.schoolComparison.activeSchool, "zhongzhou");
      assert.equal(horoQuanshu.schoolComparison.activeSchool, "quanshu");
      assert.ok(horo.schoolComparison.monthlyDiffMonths.length >= 3, "2026 must flag >= 3 monthly stems with Zhongzhou vs Quanshu SiHua divergence");
      const diffMonthIdx = horo.months.findIndex((m) => m.hasSchoolDiff);
      assert.ok(diffMonthIdx >= 0, "At least one month must carry hasSchoolDiff=true");
      assert.notEqual(
        horo.months[diffMonthIdx].mutagens.ke,
        horoQuanshu.months[diffMonthIdx].mutagens.ke,
        "Zhongzhou and Quanshu must produce distinct monthly 化科 stars on differing stems"
      );
      assert.ok(Boolean(horoQuanshu.months[diffMonthIdx].kePalace), "Monthly horoscope must resolve kePalace");

      // Regression: Female Small Limit must run backward (opposite direction to male).
      // Use targetYear 2027 (nominalAge 38, stepOffset 1) because 2026 (nominalAge 37, stepOffset 0) is the 12-year cycle return.
      const zw2027 = calculateZiWei({
        name: "紫微流月測試",
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
        targetYear: 2027,
      });
      const horoMale2027 = calculateZiWeiMonthlyHoroscope(zw2027, "male", "zhongzhou");
      const horoFemale2027 = calculateZiWeiMonthlyHoroscope(zw2027, "female", "zhongzhou");
      assert.notEqual(
        horoMale2027.smallLimitBranch,
        horoFemale2027.smallLimitBranch,
        "Small Limit must run forward for males and backward for females on non-return years"
      );

      // Regression: 2028 (戊申年) siHuaSchool must stay consistent across yearlyMutagens & flyingSiHua.yearly
      const base2028 = {
        name: "宗派一致測試",
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
        targetYear: 2028,
      };
      const zwZZ2028 = calculateZiWei({ ...base2028, siHuaSchool: "zhongzhou" });
      const zwQS2028 = calculateZiWei({ ...base2028, siHuaSchool: "quanshu" });
      assert.equal(zwZZ2028.targetYearInfo.yearlyMutagens[2], "右弼化科", "2028 戊年中州派化科應為右弼");
      assert.equal(zwQS2028.targetYearInfo.yearlyMutagens[2], "太陽化科", "2028 戊年全書派化科應為太陽");
      assert.equal(
        zwQS2028.flyingSiHua.yearly.traces.find((t) => t.sihua === "化科")?.star,
        "太陽",
        "2028 全書派 flyingSiHua.yearly 化科必須與 targetYearInfo 一致"
      );

      // Regression: Heatmap yearlyJiStar must strip trailing 化祿/權/科/忌 suffix
      const { calculateZiWeiStressHeatmap } = await import("@/lib/engines/ziweiStressHeatmapEngine");
      const hm = calculateZiWeiStressHeatmap(base2028, { startYear: 2026, spanYears: 5 });
      for (const cell of hm.yearlyHeatmap) {
        assert.ok(
          !cell.yearlyJiStar || !/化[祿權科忌]$/.test(cell.yearlyJiStar),
          `yearlyJiStar "${cell.yearlyJiStar}" must not carry trailing 化X suffix`
        );
      }
    }
    // --- 01.55 Zhongzhou School Heaven/Earth/Human Plates (天盤/地盤/人盤) & Shichen Quarter-Hour Recommendation ---
    {
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");

      // 1. Mid-shichen birth (10:00 at 120E) -> recommends heaven plate, earth Ming == heaven Body, human Ming == heaven Fude
      const mid = calculateZiWei({
        name: "中州三盤測試",
        date: "1990-05-15",
        time: "10:00",
        gender: "male",
        longitude: 120.0,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      assert.ok(Boolean(mid.zhongzhouPlates), "ZiWeiResult must populate zhongzhouPlates");
      assert.equal(mid.zhongzhouPlates.recommendedPlate, "heaven", "Mid-shichen birth must recommend heaven plate");
      assert.ok(mid.zhongzhouPlates.yuanEraNote.includes("下元生人"), "1990 birth must map to Lower Yuan (下元生人)");

      const heavenBody = mid.palaces.find((p) => p.isBodyPalace);
      const heavenFude = mid.palaces.find((p) => p.name === "福德");
      assert.ok(Boolean(heavenBody && heavenFude), "Heaven plate must identify Body & Fude palaces");
      assert.equal(mid.zhongzhouPlates.earth.palaces.length, 12, "Earth plate must have 12 palaces");
      assert.equal(mid.zhongzhouPlates.human.palaces.length, 12, "Human plate must have 12 palaces");
      assert.equal(
        mid.zhongzhouPlates.earth.mingPalaceBranch,
        heavenBody.earthlyBranch,
        "Earth plate Ming branch must equal Heaven plate Body branch (身宮立命)"
      );
      assert.equal(
        mid.zhongzhouPlates.human.mingPalaceBranch,
        heavenFude.earthlyBranch,
        "Human plate Ming branch must equal Heaven plate Fude branch (福德立命)"
      );

      // 2. First-15-min shichen birth (09:05 at 120E) -> recommends earth plate
      const early = calculateZiWei({
        name: "初刻地盤測試",
        date: "1976-05-15",
        time: "09:05",
        gender: "female",
        longitude: 120.0,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      assert.equal(early.zhongzhouPlates.recommendedPlate, "earth", "First-15-min shichen birth must recommend earth plate");
      assert.ok(early.zhongzhouPlates.yuanEraNote.includes("中元生人"), "1976 birth must map to Middle Yuan (中元生人)");

      // 3. Last-15-min shichen birth (10:52 at 120E) -> recommends human plate
      const late = calculateZiWei({
        name: "末刻人盤測試",
        date: "1990-05-15",
        time: "10:52",
        gender: "male",
        longitude: 120.0,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      assert.equal(late.zhongzhouPlates.recommendedPlate, "human", "Last-15-min shichen birth must recommend human plate");
    }
    // --- 01.57 ZiWei 12-Palace Classical Canons, 14-Star Brightness/SiHua Modulation & Diversified Synthesis (v12.142) ---
    {
      const {
        ZIWEI_TWELVE_PALACE_CANONS,
        ZIWEI_STAR_CLASSICAL_BASIS_DB,
        composePalaceStarGroundedReading,
      } = await import("@/lib/data/ziweiPalaceCanonDB");
      const { synthesizePalaceReading } = await import("@/lib/data/ziweiSynthesisDB");
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");

      assert.equal(Object.keys(ZIWEI_TWELVE_PALACE_CANONS).length, 12, "Must cover all 12 ZiWei palaces");
      assert.equal(Object.keys(ZIWEI_STAR_CLASSICAL_BASIS_DB).length, 14, "Must cover all 14 ZiWei major stars");

      for (const [k, c] of Object.entries(ZIWEI_TWELVE_PALACE_CANONS)) {
        assert.ok(c.classicalSource.length >= 4 && c.classicalVerse.length >= 12 && c.palacePrinciple.length >= 15, `Palace canon ${k} incomplete`);
        assert.equal(new Set(c.leadVariants).size, 3, `Palace ${k} must have 3 unique leadVariants`);
        assert.equal(new Set(c.steadyActions).size, 3, `Palace ${k} must have 3 unique steadyActions`);
        assert.equal(new Set(c.cautionActions).size, 3, `Palace ${k} must have 3 unique cautionActions`);
      }

      // Brightness modulation must differ between 廟 and 陷
      const sunBright = composePalaceStarGroundedReading({
        starName: "太陽",
        palaceName: "官祿宮",
        baseReading: "測試基底",
        brightness: "廟",
        mutagen: "祿",
      });
      const sunDim = composePalaceStarGroundedReading({
        starName: "太陽",
        palaceName: "官祿宮",
        baseReading: "測試基底",
        brightness: "陷",
        mutagen: "忌",
      });
      assert.notEqual(sunBright.modulationNote, sunDim.modulationNote, "Brightness/mutagen modulation must differ");
      assert.ok(sunBright.classicalSource.includes("紫微斗數全書"), "Must include classical source");

      // All 12 palaces of a real chart must produce unique diversified plainSummary & classicalBasis
      const zw = calculateZiWei(sampleInput);
      const summaries = new Set();
      for (let i = 0; i < 12; i++) {
        const syn = synthesizePalaceReading(zw.palaces, i);
        assert.ok(syn.classicalBasis && syn.classicalBasis.source.length > 0 && syn.classicalBasis.verse.length > 0, `Palace ${i} missing classicalBasis`);
        summaries.add(syn.plainSummary);
      }
      assert.equal(summaries.size, 12, "All 12 palaces must produce 12 distinct plainSummary readings");
    }
    // --- 01.59 ZiWei Whole-Chart Structural Posture Engine (Archetype, LaiYin, Shen Transition, 3 Axes & Annual Stance) (v12.144) ---
    {
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
      const { analyzeZiWeiChartPosture } = await import("@/lib/engines/ziweiChartPostureEngine");

      const zw = calculateZiWei(sampleInput);
      const posture = analyzeZiWeiChartPosture(zw);

      assert.ok(posture.archetype.name.length > 0 && posture.archetype.classicalBasis.length > 0, "Must classify macro chart archetype with classical basis");
      assert.ok(posture.archetype.strategy.length > 0, "Must provide archetype strategy");
      assert.ok(posture.laiYinPalace !== null && posture.laiYinPalace.palaceIndex >= 0, "Must locate Qintian SiHua LaiYin palace");
      assert.ok(posture.shenTransition.palaceIndex >= 0 && posture.shenTransition.guidance.length > 0, "Must synthesize Shen palace post-35 transition");
      assert.equal(posture.axes.length, 3, "Must diagnose all 3 primary opposite-palace axes (命遷/夫官/財福)");
      const axisKeys = posture.axes.map((a) => a.axisKey);
      assert.deepEqual(axisKeys, ["命遷線", "夫官線", "財福線"]);
      for (const ax of posture.axes) {
        assert.ok(ax.score >= 0 && ax.score <= 100, `Axis ${ax.axisKey} score out of range`);
        assert.ok(["強勢主軸", "穩健平衡", "張力修煉"].includes(ax.status));
        assert.ok(ax.palaceAIndex >= 0 && ax.palaceBIndex >= 0);
      }
      assert.ok(["順勢擴張", "穩中求進", "結構轉型", "先守後攻"].includes(posture.annualStance.stance));
      assert.ok(posture.annualStance.actionLine.length > 0);
    }
    // --- 01.60 ZiWei Six Life-Domain Classical Canon DB (252 Deep Insights) & Enriched Monograph Synthesizer (v12.145) ---
    {
      const {
        SIX_DOMAIN_CANON_DB,
        ZIWEI_STAR_DOMAIN_DEEP_DB,
        SIHUA_SIX_DOMAIN_MATRIX,
      } = await import("@/lib/data/ziweiSixDomainsCanonDB");
      const { buildZiWeiSixDomainsV2 } = await import("@/lib/data/ziweiSixDomainsDB");
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");

      const domainKeys = ["career", "wealth", "love", "migration", "mind", "assets"];
      assert.equal(Object.keys(SIX_DOMAIN_CANON_DB).length, 6, "Must cover all 6 domain canons");
      assert.equal(Object.keys(ZIWEI_STAR_DOMAIN_DEEP_DB).length, 14, "Must cover all 14 major stars");
      let totalInsights = 0;
      for (const [star, map] of Object.entries(ZIWEI_STAR_DOMAIN_DEEP_DB)) {
        for (const dk of domainKeys) {
          const entry = map[dk];
          assert.ok(entry && entry.mechanism.length > 20 && entry.blindspot.length > 15 && entry.leverage.length > 15, `Incomplete insight for ${star}.${dk}`);
          totalInsights += 3;
        }
      }
      assert.equal(totalInsights, 252, "Must provide 14 stars × 6 domains × 3 dimensions = 252 deep insights");
      assert.equal(Object.keys(SIHUA_SIX_DOMAIN_MATRIX).length, 6);

      const zw = calculateZiWei(sampleInput);
      const six = buildZiWeiSixDomainsV2(zw);
      assert.equal(six.length, 6);
      for (const d of six) {
        assert.ok(d.score >= 42 && d.score <= 96, `Score out of range for ${d.id}`);
        assert.ok(d.classicalCanon.verse.length > 10 && d.classicalCanon.heartMethod.length > 20);
        assert.ok(d.deepMonograph.coreMechanism.length > 25 && d.deepMonograph.axisInteraction.length > 25);
        assert.ok(d.deepMonograph.flyingStarNarrative.length > 20 && d.deepMonograph.timingResonance.length > 20);
        assert.equal(d.flyingTraces.length, 4, `Domain ${d.id} must compute all 4 flying-star traces`);
        assert.equal(d.lifeStages.length, 3, `Domain ${d.id} must provide 3 life stages`);
        assert.equal(d.decisionChecklist.length, 3, `Domain ${d.id} must provide 3 decision checkpoints`);
      }
    }
    // --- 01.61 83 ZiWei Patterns Evaluator, Historical DST & Second-Level DaYun, Counter-Evidence Audit, 28 Mansions & Public Catalog (v12.146) ---
    {
      const { ZIWEI_83_PATTERNS_DB, evaluateZiWei83Patterns } = await import("@/lib/data/ziwei83PatternsDB");
      const { detectHistoricalDst, computeSecondLevelDaYunOnset } = await import("@/lib/engines/historicalDstAndDaYunEngine");
      const { runBaziZiWeiCounterEvidenceAudit } = await import("@/lib/engines/hecanCounterEvidenceEngine");
      const { TWENTY_EIGHT_MANSIONS_DB, computeDailyAlmanacGods } = await import("@/lib/data/almanacDailyGodsDB");
      const { getPublicKnowledgeCatalog } = await import("@/lib/data/knowledgeGraphIndex");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");

      assert.equal(ZIWEI_83_PATTERNS_DB.length, 83, "Must define exactly 83 classical ZiWei patterns");
      const zw = calculateZiWei(sampleInput);
      const pats = evaluateZiWei83Patterns(zw);
      assert.ok(Array.isArray(pats) && pats.length >= 1, "Must match at least one classical pattern on sample chart");

      // Algorithm Regression Suite (DouJun, pre-CNY lunarYear, Traditional lunarDate, true clamp, borrowed isolation, P12/P21/天相夾忌, posture decay)
      const { computeZiWeiPatternBadges } = await import("@/lib/engines/ziweiEngine");
      const { calculateZiWeiMonthlyHoroscope } = await import("@/lib/engines/ziweiHoroscopeEngine");
      const { matchZiWeiClassicalVerses } = await import("@/lib/data/ziweiClassicsCanonDB");
      const { analyzeZiWeiChartPosture } = await import("@/lib/engines/ziweiChartPostureEngine");
      const { astro } = await import("iztro");

      // 1. Pre-CNY birth (1991-01-20 = 農曆 1990 庚午年臘月初五) & Traditional lunarDate
      const preCny = calculateZiWei({
        name: "年前生測試",
        date: "1991-01-20",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 120.0,
        latitude: 25.03,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      assert.equal(preCny.lunarMeta?.lunarYear, 1990, "1991-01-20 must resolve lunarYear=1990");
      assert.ok(!preCny.lunarDate.includes("腊") && !preCny.lunarDate.includes("闰"), "lunarDate must be Traditional Chinese (no 腊/闰)");
      const preCnyHoro = calculateZiWeiMonthlyHoroscope(preCny, "male", "zhongzhou");
      const iztroPre = astro.bySolar("1991-1-20", 5, "男", true, "zh-TW").horoscope("2026-02-20", 5);
      assert.equal(
        preCnyHoro.months[0].palaceIndex,
        iztroPre.monthly.index,
        "1991-01-20 2026 正月流月宮位必須對齊 iztro 流年斗君"
      );

      // 2. 1990-05-15 DouJun monthly index exact match with iztro
      const may90 = calculateZiWei({
        name: "斗君測試",
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 120.0,
        latitude: 25.03,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      const may90Horo = calculateZiWeiMonthlyHoroscope(may90, "male", "zhongzhou");
      const iztroMay = astro.bySolar("1990-5-15", 5, "男", true, "zh-TW").horoscope("2026-02-20", 5);
      assert.equal(
        may90Horo.months[0].palaceIndex,
        iztroMay.monthly.index,
        "1990-05-15 2026 正月流月宮位必須對齊 iztro 流年斗君"
      );

      // 3. Synthetic single-side double輔 must NOT falsely trigger 左右夾命得助格
      const synBase = (i, name, branch, extra = {}) => ({
        index: i,
        name,
        heavenlyStem: "甲",
        earthlyBranch: branch,
        isBodyPalace: false,
        isOriginalPalace: false,
        isEmptyPalace: false,
        majorStars: [{ name: "天府", brightness: "旺", borrowed: false }],
        minorStars: [],
        adjectiveStars: [],
        decadalRange: [6 + i * 10, 15 + i * 10],
        sanFangIndices: [i, (i + 6) % 12, (i + 4) % 12, (i + 8) % 12],
        ...extra,
      });
      const branches12 = ["寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥", "子", "丑"];
      const singleSideClampPalaces = branches12.map((br, i) =>
        synBase(i, i === 4 ? "命宮" : i === 3 ? "兄弟宮" : `宮${i}`, br, {
          minorStars: i === 3 ? [{ name: "左輔" }, { name: "右弼" }] : [],
        })
      );
      const singleBadges = computeZiWeiPatternBadges(singleSideClampPalaces);
      assert.ok(!singleBadges.includes("左右夾命得助格"), "左輔右弼同坐單側鄰宮 must NOT trigger 左右夾命得助格");

      // 4. Empty 午命 borrowing 陷太陽 from 子 must NOT falsely trigger 日麗中天
      const emptyWuPalaces = branches12.map((br, i) =>
        synBase(i, i === 4 ? "命宮" : i === 10 ? "遷移宮" : `宮${i}`, br, {
          isEmptyPalace: i === 4,
          borrowedFrom: i === 4 ? "遷移宮" : undefined,
          majorStars:
            i === 4
              ? [{ name: "太陽", brightness: "陷", borrowed: true }]
              : i === 10
              ? [{ name: "太陽", brightness: "陷", borrowed: false }]
              : [{ name: "天府", brightness: "平", borrowed: false }],
        })
      );
      assert.ok(!computeZiWeiPatternBadges(emptyWuPalaces).includes("日麗中天尊榮格"), "空宮午命借子宮陷陽 must NOT trigger 日麗中天尊榮格");
      assert.ok(!matchZiWeiClassicalVerses(emptyWuPalaces).matched.some((v) => v.id === "zw-rili"), "空宮午命借子宮陷陽 must NOT match zw-rili");

      // 5. P12 三奇加會格 must require ALL THREE (祿+權+科), and 天相 without 忌/羊/刑 must NOT trigger zw-tianxiang-people
      const onlyLuPalaces = branches12.map((br, i) =>
        synBase(i, i === 0 ? "命宮" : `宮${i}`, br, {
          majorStars: i === 0 ? [{ name: "天相", brightness: "旺", mutagen: "祿", borrowed: false }] : [{ name: "武曲", brightness: "平", borrowed: false }],
        })
      );
      const onlyLuPats = evaluateZiWei83Patterns({ ...zw, palaces: onlyLuPalaces });
      assert.ok(!onlyLuPats.some((p) => p.id === "P12"), "Only 化祿 in SanFang must NOT trigger P12 三奇加會格");
      assert.ok(!matchZiWeiClassicalVerses(onlyLuPalaces).matched.some((v) => v.id === "zw-tianxiang-people"), "天相 without 化忌/擎羊/天刑 must NOT trigger zw-tianxiang-people");

      // 6. Empty palace axis scoring must attenuate borrowed stars (score strictly lower than native 100%)
      const nativeMingPosture = analyzeZiWeiChartPosture({
        ...zw,
        palaces: branches12.map((br, i) =>
          synBase(i, i === 0 ? "命宮" : i === 6 ? "遷移宮" : `宮${i}`, br, {
            majorStars: i === 0 || i === 6 ? [{ name: "太陽", brightness: "廟", mutagen: "祿", borrowed: false }] : [{ name: "天同", brightness: "平", borrowed: false }],
          })
        ),
      });
      const emptyMingPosture = analyzeZiWeiChartPosture({
        ...zw,
        palaces: branches12.map((br, i) =>
          synBase(i, i === 0 ? "命宮" : i === 6 ? "遷移宮" : `宮${i}`, br, {
            isEmptyPalace: i === 0,
            borrowedFrom: i === 0 ? "遷移宮" : undefined,
            majorStars:
              i === 0
                ? [{ name: "太陽", brightness: "廟", mutagen: "祿", borrowed: true }]
                : i === 6
                ? [{ name: "太陽", brightness: "廟", mutagen: "祿", borrowed: false }]
                : [{ name: "天同", brightness: "平", borrowed: false }],
          })
        ),
      });
      assert.ok(
        emptyMingPosture.axes[0].score < nativeMingPosture.axes[0].score,
        "Empty Ming borrowing opposite 太陽廟祿 must score strictly lower than native double 廟祿"
      );

      const twDst = detectHistoricalDst(1979, 8, 15, "台北", 121.56);
      assert.equal(twDst.isDstActive, true);
      assert.equal(twDst.offsetMinutes, -60);
      const prcDst = detectHistoricalDst(1988, 6, 15, "上海", 121.47);
      assert.equal(prcDst.isDstActive, true);
      const noDst = detectHistoricalDst(1995, 6, 15, "台北", 121.56);
      assert.equal(noDst.isDstActive, false);

      const onset = computeSecondLevelDaYunOnset({
        year: 1991, month: 10, day: 18, hour: 6, minute: 0, gender: "male", yearGan: "辛",
      });
      assert.ok(onset.secondsToJieQi > 0 && onset.exactLabel.includes("小時起運"));

      // BaZi P0/P1/P2 Algorithm Regression Suite (GitHub-verified)
      // 1. Pre-LiChun 7-min onset must anchor to 小寒 (~9 yrs 10 mos, NOT 0 yr 1 day)
      const preLc7 = calculateBazi({
        name: "立春前7分", date: "2024-02-04", time: "16:20", gender: "male",
        city: "台北", longitude: 121.56, latitude: 25.03, timezoneOffset: 8, targetYear: 2026,
      });
      assert.equal(preLc7.secondLevelOnset?.anchorJieQiName, "小寒", "7 min before 2024 LiChun backward must anchor to 小寒");
      assert.ok((preLc7.secondLevelOnset?.years ?? 0) >= 9, "7 min before 2024 LiChun backward onset must be >= 9 years");
      assert.ok(preLc7.startLuckInfo.startSolarDate.startsWith("2033-"), "startSolarDate must align with secondLevelOnset (2033)");

      // 2. Historical DST disambiguation (Shanghai 1979 NOT Taiwan; TW 1960 starts 6/1)
      const sh1979 = calculateBazi({
        name: "上海1979", date: "1979-08-15", time: "10:00", gender: "female",
        city: "上海", longitude: 121.47, latitude: 31.23, timezoneOffset: 8,
      });
      assert.equal(sh1979.historicalDst?.isDstActive, false, "Shanghai 1979-08-15 must NOT trigger Taiwan DST");
      assert.equal(sh1979.trueSolar.dstApplied?.active, false, "Shanghai 1979-08-15 trueSolar DST must be false");
      const tw1960May = calculateBazi({
        name: "台北1960五月", date: "1960-05-01", time: "10:00", gender: "male",
        city: "台北", longitude: 121.56, latitude: 25.03, timezoneOffset: 8,
      });
      const tw1960Jun = calculateBazi({
        name: "台北1960六月", date: "1960-06-15", time: "10:00", gender: "male",
        city: "台北", longitude: 121.56, latitude: 25.03, timezoneOffset: 8,
      });
      assert.equal(tw1960May.trueSolar.dstApplied?.active, false, "Taiwan 1960 DST started June 1, not April/May");
      assert.equal(tw1960Jun.trueSolar.dstApplied?.active, true, "Taiwan 1960-06-15 DST must be active");

      // 3. unknownTime full downstream isolation
      const unkFull = calculateBazi({
        name: "無時辰完整隔離", date: "1990-05-15", time: "12:00", gender: "male",
        unknownTime: true, city: "台北", longitude: 121.56, latitude: 25.03, timezoneOffset: 8,
      });
      assert.equal(unkFull.pillars[3].pillarShenSha?.length, 0, "unknownTime must emit zero hour-pillar ShenSha");
      assert.equal(unkFull.classicalCanon?.sanmingHourTitle, undefined, "unknownTime must omit SanMing hour verdict");
      assert.equal(unkFull.threePillarsExtra?.find((x) => x.label === "命宮")?.ganZhi, "待定", "unknownTime MingGong must be 待定");
      assert.equal(unkFull.threePillarsExtra?.find((x) => x.label === "身宮")?.ganZhi, "待定", "unknownTime ShenGong must be 待定");
      assert.equal(unkFull.daoistProfile?.boneWeight?.components[3]?.sourceLabel, "時辰未定", "unknownTime boneWeight hour must be 時辰未定");

      // 4. baziSect=2 at 23:30 must flip lateZiAlternative to Sect 1 & label correctly
      const sect2Late = calculateBazi({
        name: "夜子Sect2", date: "1990-05-15", time: "23:30", gender: "male",
        baziSect: 2, longitude: 120.0, latitude: 25.0, timezoneOffset: 8, timeConvention: "clock",
      });
      assert.notEqual(sect2Late.lateZiAlternative?.dayGanZhi, sect2Late.pillars[2].ganZhi, "baziSect=2 lateZiAlternative must show opposite Sect 1 day pillar");
      assert.ok(sect2Late.startLuckInfo.paipanRule.includes("Sect 2"), "paipanRule must reflect Sect 2 when chosen");

      // 5. Post-LiChun / Pre-CNY boneWeight must use Lunar year (癸卯年), while BaZi year stays 甲辰 (龍)
      const preCny24 = calculateBazi({
        name: "立春後春節前", date: "2024-02-06", time: "10:00", gender: "male",
        city: "台北", longitude: 121.56, latitude: 25.03, timezoneOffset: 8,
      });
      assert.equal(preCny24.pillars[0].ganZhi, "甲辰", "2024-02-06 BaZi year pillar must be 甲辰 (post-LiChun)");
      assert.equal(preCny24.zodiac, "龍", "2024-02-06 BaZi zodiac must be 龍 (LiChun-anchored)");
      assert.equal(preCny24.daoistProfile?.boneWeight?.components[0]?.sourceLabel, "癸卯年", "2024-02-06 boneWeight must use lunar year 癸卯年");

      // 6. Symmetric 2-XiYong / 2-JiShen (1 Neutral 閒神) for standard strong & weak charts
      const stdStrong = calculateBazi({
        name: "標準身強", date: "1990-05-15", time: "12:00", gender: "male",
        longitude: 121.56, latitude: 25.03, timezoneOffset: 8,
      });
      const stdWeak = calculateBazi({
        name: "標準身弱", date: "1992-07-08", time: "14:00", gender: "female",
        longitude: 121.56, latitude: 25.03, timezoneOffset: 8,
      });
      assert.equal(stdStrong.dayMaster.xiYong.length, 2, "Standard strong chart must pick 2 core XiYong elements");
      assert.equal(stdStrong.dayMaster.jiShen.length, 2, "Standard strong chart must pick 2 core JiShen elements");
      if (stdWeak.dayMaster.patternState?.kind === "正格") {
        assert.equal(stdWeak.dayMaster.xiYong.length, 2, "Standard weak chart must pick 2 core XiYong elements");
        assert.equal(stdWeak.dayMaster.jiShen.length, 2, "Standard weak chart must pick 2 core JiShen elements");
      }

      // 7. Single 庚 stem in 酉 month must NOT self-match 德秀貴人
      const { evaluateBaziShenSha } = await import("@/lib/engines/baziShenShaEngine");
      const mockP = (label, gan, zhi) => ({
        label, gan, zhi, ganZhi: gan + zhi, ganElement: "金", zhiElement: "金",
        tenGod: label === "日柱" ? "日主" : "比肩", hiddenStems: [], naYin: "石榴木",
        lifeStage: "帝旺", selfLifeStage: "帝旺", kongWang: "戌亥", pillarShenSha: [],
      });
      const singleGengSS = evaluateBaziShenSha({
        pillars: [mockP("年柱", "丁", "丑"), mockP("月柱", "庚", "酉"), mockP("日柱", "丙", "午"), mockP("時柱", "甲", "午")],
        gender: "male",
        birthSeason: "秋",
      });
      assert.ok(!singleGengSS.some((s) => s.name === "德秀貴人"), "Single 庚 stem in 酉 month must NOT self-match 德秀貴人");

      const bz = calculateBazi(sampleInput);
      assert.ok(bz.secondLevelOnset && bz.historicalDst, "calculateBazi must attach historicalDst & secondLevelOnset");
      const audit = runBaziZiWeiCounterEvidenceAudit(bz, zw);
      assert.equal(audit.items.length, 6, "Counter-evidence audit must cover 6 arenas");
      assert.equal(audit.confidenceBreakdown.length, 3);
      assert.equal(audit.qaChecklist.length, 4);

      const { buildZiWeiSixDomainsV2 } = await import("@/lib/data/ziweiSixDomainsDB");
      const six = buildZiWeiSixDomainsV2(zw);
      for (const d of six) {
        assert.equal(typeof d.nativeJi, "boolean", `${d.id} must expose nativeJi`);
        assert.equal(typeof d.hasKongJie, "boolean", `${d.id} must expose hasKongJie`);
        assert.equal(typeof d.nativeMal, "boolean", `${d.id} must expose nativeMal`);
        assert.equal(typeof d.dimMajor, "boolean", `${d.id} must expose dimMajor`);
        assert.equal(typeof d.reliefs, "boolean", `${d.id} must expose reliefs`);
        assert.equal(typeof d.nativeBen, "boolean", `${d.id} must expose nativeBen`);
        assert.ok(["順", "中", "逆"].includes(d.polarity), `${d.id} polarity must be 順/中/逆`);
        const tension = d.nativeJi || d.hasKongJie || d.nativeMal || d.dimMajor;
        if (d.score >= 68 && !tension) assert.equal(d.polarity, "順");
        if (d.score <= 54) assert.equal(d.polarity, "逆");
        if (d.score >= 55 && d.score <= 67) assert.equal(d.polarity, "中");
        if (tension && d.score >= 68) assert.equal(d.polarity, "中", `${d.id} structural tension must temper 順`);
        if (tension) {
          assert.notEqual(d.headline, "財星得位・現金流穩", `${d.id} must not keep cash-stable headline under tension`);
          assert.notEqual(d.headline, "心境清明・自癒力佳", `${d.id} must not keep clear-mind headline under tension`);
          assert.notEqual(d.headline, "職涯順風・主導有成", `${d.id} must not keep career-tailwind headline under tension`);
        }
      }

      const wealthItem = audit.items.find((i) => i.domain === "財富現金流");
      const careerItem = audit.items.find((i) => i.domain === "事業官祿");
      const loveItem = audit.items.find((i) => i.domain === "感情伴侶");
      const mindItem = audit.items.find((i) => i.domain === "福德身心");
      const wealthDom = six.find((d) => d.id === "wealth");
      const careerDom = six.find((d) => d.id === "career");
      const loveDom = six.find((d) => d.id === "love");
      const mindDom = six.find((d) => d.id === "mind");
      const migDom = six.find((d) => d.id === "migration");
      const hecanBlob = audit.items.map((i) => `${i.divergenceNote}${i.baziSignal}${i.ziweiSignal}`).join("｜");
      if (!wealthDom.hasKongJie && !careerDom.hasKongJie && !loveDom.hasKongJie && !mindDom.hasKongJie && !migDom.hasKongJie) {
        assert.equal(hecanBlob.includes("空劫"), false, "hecan must not mention 空劫 unless a scanned palace actually has it");
      }
      if (!wealthDom.nativeJi && !careerDom.nativeJi && !loveDom.nativeJi && !mindDom.nativeJi && !migDom.nativeJi) {
        assert.equal(hecanBlob.includes("化忌"), false, "hecan must not mention 化忌 unless a scanned palace actually has it");
      }
      if (wealthDom.headline.includes("財星得位・現金流穩")) {
        assert.equal(
          wealthItem.divergenceNote.includes("弱側落在紫微財帛"),
          false,
          "positive wealth headline must not pair with 顯著反證 claiming a Ziwei wealth breach"
        );
        if (wealthItem.alignment === "顯著反證") {
          assert.ok(wealthItem.divergenceNote.includes("弱側落在八字"), "wealth 顯著反證 with a positive Ziwei headline must name BaZi as the weaker side");
        }
      }
      if (wealthDom.polarity === "中" || careerDom.polarity === "中") {
        if (wealthDom.polarity === "中") assert.notEqual(wealthItem.alignment, "顯著反證");
        if (careerDom.polarity === "中") assert.notEqual(careerItem.alignment, "顯著反證");
      }

      const partialCount = audit.items.filter((i) => i.alignment === "部分分歧").length;
      const consensusDetail = audit.confidenceBreakdown.find((c) => c.label === "八字×紫微共識率")?.detail || "";
      assert.ok(consensusDetail.includes(`${audit.convergenceCount} 項雙盤共振`));
      assert.ok(consensusDetail.includes(`${partialCount} 項部分分歧`));
      assert.ok(consensusDetail.includes(`${audit.divergenceCount} 項顯著反證`));
      assert.equal(audit.convergenceCount + partialCount + audit.divergenceCount, 6, "hecan summary counts must add up to 6");

      const probeInputs = [
        sampleInput,
        { ...sampleInput, date: "1988-03-12", time: "14:20", gender: "female" },
        { ...sampleInput, date: "1976-11-02", time: "21:10" },
        { ...sampleInput, date: "1995-06-21", time: "05:40", gender: "female" },
        { ...sampleInput, date: "1983-01-18", time: "11:05" },
        { ...sampleInput, date: "2001-09-09", time: "18:30", gender: "female" },
        { ...sampleInput, date: "1969-04-27", time: "08:15" },
        { ...sampleInput, date: "1990-12-03", time: "23:20" },
      ];
      let sawSpouseTension = false;
      let sawMindFlipA = false;
      let sawMindFlipB = false;
      let sawNoKongJieChart = false;
      let sawNoJiChart = false;
      for (const input of probeInputs) {
        const pb = calculateBazi(input);
        const pz = calculateZiWei(input);
        const pa = runBaziZiWeiCounterEvidenceAudit(pb, pz);
        const psix = buildZiWeiSixDomainsV2(pz);
        const pWealth = psix.find((d) => d.id === "wealth");
        const pCareer = psix.find((d) => d.id === "career");
        const pLove = psix.find((d) => d.id === "love");
        const pMind = psix.find((d) => d.id === "mind");
        const pMig = psix.find((d) => d.id === "migration");
        const blob = pa.items.map((i) => `${i.divergenceNote}${i.baziSignal}${i.ziweiSignal}`).join("｜");
        const anyKong = [pWealth, pCareer, pLove, pMind, pMig].some((d) => d.hasKongJie);
        const anyJi = [pWealth, pCareer, pLove, pMind, pMig].some((d) => d.nativeJi);
        if (!anyKong) {
          sawNoKongJieChart = true;
          assert.equal(blob.includes("空劫"), false, `chart ${input.date} must not mention 空劫 without the flag`);
        }
        if (!anyJi) {
          sawNoJiChart = true;
          assert.equal(blob.includes("化忌"), false, `chart ${input.date} must not mention 化忌 without the flag`);
        }
        const love = pa.items.find((i) => i.domain === "感情伴侶");
        const dayNotes = pb.branchInteractions || [];
        const dayZhi = pb.pillars[2]?.zhi || "";
        const dayHit = dayNotes.some((n) => {
          const involvesDay = n.includes("日") || (n.includes("三刑") && dayZhi && n.includes(dayZhi));
          return involvesDay && (n.includes("沖") || n.includes("刑") || n.includes("害") || n.includes("破") || n.includes("三刑"));
        });
        if (dayHit) {
          sawSpouseTension = true;
          assert.equal(love.baziSignal.includes("夫妻宮地支安穩"), false, "spouse palace must not be labeled 安穩 under 沖/刑/害/破/三刑");
        }
        const mind = pa.items.find((i) => i.domain === "福德身心");
        const dm = pb.dayMaster.strengthScore;
        const bzBalanced = dm >= 38 && dm <= 68;
        if (bzBalanced && pMind.polarity !== "順") {
          sawMindFlipA = true;
          assert.ok(mind.divergenceNote.includes("弱側落在福德") || mind.alignment === "雙盤共振" || mind.alignment === "部分分歧");
          if (mind.alignment !== "雙盤共振") {
            assert.ok(mind.divergenceNote.includes("福德"), "balanced BaZi + strained Ziwei mind must name 福德 as the weaker side");
          }
        }
        if (!bzBalanced && pMind.polarity === "順") {
          sawMindFlipB = true;
          assert.ok(mind.divergenceNote.includes("弱側落在八字"), "extreme BaZi + smooth Ziwei mind must flip weaker side to BaZi");
        }
        if (pWealth.headline.includes("財星得位・現金流穩")) {
          const wItem = pa.items.find((i) => i.domain === "財富現金流");
          assert.equal(wItem.divergenceNote.includes("弱側落在紫微財帛"), false);
        }
        void pCareer;
      }
      assert.equal(sawNoKongJieChart || sawNoJiChart, true, "probe set must include at least one chart without 空劫 or 化忌 on scanned palaces");
      assert.equal(sawSpouseTension, true, "probe set must catch at least one 日支 沖/刑/害/破/三刑 chart");
      assert.equal(sawMindFlipA || sawMindFlipB, true, "probe set must exercise at least one mind-direction divergence");

      const { calculateLiuYao } = await import("@/lib/engines/liuyaoEngine");
      const stillLy = calculateLiuYao({
        method: "coins",
        coinSums: [7, 8, 7, 8, 7, 8],
        question: "靜卦是否宜進？",
        castDate: "2026-06-15T10:30",
      });
      assert.equal(stillLy.movingPositions.length, 0, "all 7/8 lines must be a still hexagram");
      assert.equal(stillLy.verdict.summary.includes("動爻助益"), false, "0 moving lines must never print 動爻助益");
      const { computeLiuYaoDaLiuRenCross } = await import("@/lib/engines/liuyaoDaliurenCrossEngine");
      const stillCross = computeLiuYaoDaLiuRenCross(stillLy, new Date("2026-06-15T10:30:00+08:00"));
      const timingDim = stillCross.dimensions.find((d) => d.id === "timing");
      assert.equal(timingDim.synthesis.includes("氣勢推進明快"), false, "still hexagram must not be summarized as 氣勢推進明快");

      let kongShi = null;
      outerKong: for (let day = 1; day <= 28; day++) {
        const castDate = `2026-03-${String(day).padStart(2, "0")}T09:00`;
        for (const sums of [
          [7, 7, 7, 7, 7, 7],
          [8, 8, 8, 8, 8, 8],
          [7, 8, 7, 8, 7, 8],
          [8, 7, 8, 7, 8, 7],
          [9, 8, 7, 8, 7, 8],
        ]) {
          const ly = calculateLiuYao({ method: "coins", coinSums: sums, question: "世爻空亡如何？", castDate });
          const shi = ly.lines.find((l) => l.isShi);
          if (shi?.isKongWang) {
            kongShi = ly;
            break outerKong;
          }
        }
      }
      assert.ok(kongShi, "must find a deterministic 世爻旬空 case");
      assert.equal(kongShi.verdict.summary.includes("具備推進條件"), false, "世爻旬空 must not claim 具備推進條件");
      assert.ok(
        kongShi.verdict.summary.includes("旬空") || kongShi.verdict.actionAdvice.includes("旬空") || kongShi.verdict.actionAdvice.includes("觀望"),
        "世爻旬空 advice must stay cautionary"
      );

      const clashMonth = (bz.monthlyRhythm || []).find((m) =>
        (m.natalTriggers || []).some((t) => t.includes("沖")) || (m.tip || "").includes("沖")
      );
      if (clashMonth && clashMonth.score >= 76) {
        const joinedDo = (clashMonth.doActions || []).join("｜");
        assert.equal(joinedDo.includes("跨區拜訪"), false, "沖月 even with high score must temper expansive 宜做");
        assert.ok(joinedDo.includes("沖") || joinedDo.includes("核對"), "沖月 宜做 must align with guard tone");
      }

      const { castDaLiuRenOracle } = await import("@/lib/engines/daliurenEngine");
      for (const hour of [1, 5, 9, 13, 17, 21]) {
        const dlr = castDaLiuRenOracle("總分守門", new Date(`2026-06-15T${String(hour).padStart(2, "0")}:10:00+08:00`));
        if (dlr.overallTier === "先曲後直") {
          const scoreOf = (g) => (g.auspiciousness === "大吉將" ? 2 : g.auspiciousness === "中吉將" ? 1 : g.auspiciousness === "平性將" ? 0 : -2);
          const total = scoreOf(dlr.transmissions[0].general) + scoreOf(dlr.transmissions[1].general) + scoreOf(dlr.transmissions[2].general) * 1.4;
          assert.ok(total >= -1, "strongly negative DaLiuRen total must not be classified as 先曲後直");
        }
      }

      assert.equal(Object.keys(TWENTY_EIGHT_MANSIONS_DB).length, 28);
      const alm = computeDailyAlmanacGods("2026-12-20", ["木", "火"]);
      assert.ok(alm.directions.xiShen.length > 0 && alm.directions.yangGui.length > 0 && alm.pengzuGan.length > 4);

      const cat = getPublicKnowledgeCatalog();
      assert.equal(cat.counts.ziweiPatterns83, 83);
      assert.equal(cat.counts.majorStars, 14);
      assert.equal(cat.counts.twelvePalaces, 12);
      assert.equal(cat.counts.lunarMansions28, 28);
    }
  });

  await test("01.4 Western Natal, Vedic Yogas/Ashtakoota, Qizheng Siyu & ACG", async () => {
    // --- 01.4 Western Natal Chart (NASA VSOP87): 10+ planets, aspects, Big Three & Live Transits ---
    {
      const { calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
      const nc = calculateNatalChart(sampleInput);
      assert.ok(nc.planets.length >= 10, "Must calculate at least 10 planets");
      assert.ok(nc.aspects.length >= 1, "Must compute Ptolemaic aspects");
      assert.ok(nc.sunSign.includes("獅子"), "Aug 18 Sun must be in Leo (獅子座)");
      assert.equal(nc.liveTransits?.skyPositions?.length, 5, "Must compute 5 live NASA outer-planet sky transits");
    }
    // --- 01.13 GitHub-Integrated Engines: Astro Dignities & Hellenistic Lots, I-Ching 4-View Transforms & HD Bridging Gates ---
    {
      const { calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
      const { evaluateClassicalAstroDignities } = await import("@/lib/data/astroDignitySectDB");
      const { computeIChingFourTransforms } = await import("@/lib/data/ichingTransformDB");
      const { calculateHumanDesign } = await import("@/lib/engines/humanDesignEngine");
      const { analyzeHumanDesignStructure } = await import("@/lib/data/humanDesignBridgingDB");

      // 1. Classical Astro Dignities, Sect & Lots
      const natal = calculateNatalChart(sampleInput);
      const astroDig = evaluateClassicalAstroDignities(natal);
      assert.equal(astroDig.dignities.length, 7, "Must audit all 7 classical planets");
      assert.ok(astroDig.lotOfFortune.house >= 1 && astroDig.lotOfFortune.house <= 12, "Lot of Fortune house must be 1..12");
      assert.ok(astroDig.lotOfSpirit.house >= 1 && astroDig.lotOfSpirit.house <= 12, "Lot of Spirit house must be 1..12");

      // 2. I-Ching 錯綜互卦 (地天泰 111000 -> 錯=天地否 000111, 綜=天地否 000111, 互=雷澤歸妹 110100)
      const transforms = computeIChingFourTransforms("111000");
      assert.equal(transforms.length, 4, "Must compute 本卦/互卦/錯卦/綜卦");
      assert.equal(transforms[0].name, "地天泰");
      assert.equal(transforms[1].name, "雷澤歸妹", "Nuclear hexagram of 地天泰 (111000) must be 雷澤歸妹 (110100)");
      assert.equal(transforms[2].name, "天地否", "Opposite hexagram of 地天泰 must be 天地否");
      assert.equal(transforms[3].name, "天地否", "Inverted hexagram of 地天泰 must be 天地否");

      // 3. Human Design Split-Definition Bridging Gates & 4-Gate Cross
      const hd = calculateHumanDesign(sampleInput);
      const hdStruct = analyzeHumanDesignStructure(hd);
      assert.equal(hdStruct.crossPillars.length, 4, "Must decode all 4 Incarnation Cross gates");
      assert.ok(hdStruct.definitionPlainGuide.length > 10, "Must provide plain definition guide");
    }
    // --- 01.20 GitHub Ten-System Deep Upgrades: HD 4-Arrow Variables, Numerology 4 Pinnacles/Karmic Debt, Profection Lord & Vedic Antardasha ---
    {
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const { calculateNumerology } = await import("@/lib/engines/fengShuiAndCyclesEngine");

      const res = await getUnified(sampleInput);

      // 1. Human Design 4-Arrow Variables (PHS Digestion, Environment, Perspective, Motivation)
      const vars = res.humanDesign.variables;
      assert.ok(Boolean(vars && /^P[LR]{2} D[LR]{2}$/.test(vars.code)), `HD Variables code must match P[LR][LR] D[LR][LR], got ${vars?.code}`);
      assert.ok(vars.digestion.color >= 1 && vars.digestion.color <= 6, "Digestion color must be 1..6");
      assert.ok(vars.environment.tone >= 1 && vars.environment.tone <= 6, "Environment tone must be 1..6");
      assert.ok(vars.perspective.plainGuide.length >= 10 && vars.motivation.plainGuide.length >= 10, "Perspective & Motivation must include plain guides");

      // 2. Numerology Four Pinnacles, Four Challenges & Karmic Debt
      assert.equal(res.numerology?.pinnacles?.length, 4, "Numerology must compute 4 Pinnacles");
      assert.equal(res.numerology?.challenges?.length, 4, "Numerology must compute 4 Challenges");
      assert.equal(res.numerology?.pinnacles?.filter((p) => p.isCurrent).length, 1, "Exactly 1 Pinnacle must be marked isCurrent");
      assert.ok((res.numerology?.personalMonthNumber ?? 0) >= 1 && (res.numerology?.personalMonthNumber ?? 0) <= 9, "Personal month must be 1..9");

      const kdCheck = calculateNumerology("1992-08-19", 2026);
      assert.ok(kdCheck.karmicDebtNumbers?.some((k) => k.number === 19), "Birth day 19 must trigger Karmic Debt 19/1");

      // 3. Hellenistic Annual Profection with Natal Lord of the Year tracking
      assert.ok(Boolean(res.annualProfection?.lordNatalHouse && res.annualProfection.lordNatalHouse >= 1 && res.annualProfection.lordNatalHouse <= 12), "Profection must resolve natal house of Lord of the Year");
      assert.ok(Boolean(res.annualProfection?.lordActivationAdvice?.includes("本命盤落於第")), "Profection must provide chart-specific Lord activation advice");

      // 4. Vedic Vimshottari Mahadasha x Antardasha (Bhukti)
      const vim = res.vedicNakshatra?.vimshottari;
      assert.ok(Boolean(vim?.mahadashaRuler && vim?.antardashaRuler), "Vedic Nakshatra must compute both Mahadasha and Antardasha rulers");
      assert.ok(Boolean(vim?.combinedAdvice?.includes("大運 ×")), "Vimshottari must synthesize combined Mahadasha x Antardasha advice");
    }
    // --- 01.40 Vedic Classical Yogas, 36-Point Ashtakoota Guna Milan & Western Aspect Patterns / Annual Profections ---
    {
      const { calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
      const {
        detectVedicYogas,
        computeSiderealMoonLongitude,
        calculateAshtakootaGunaMilan,
      } = await import("@/lib/engines/vedicYogaAndCompatEngine");
      const {
        detectChartAspectPatterns,
        calculateAnnualProfection,
      } = await import("@/lib/engines/astroPatternsEngine");

      const natal = calculateNatalChart({
        name: "星盤測試",
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
      });
      const yogas = detectVedicYogas(natal);
      assert.ok(yogas.siderealLagnaSign.length >= 2 && yogas.siderealMoonSign.length >= 2);
      assert.ok(Array.isArray(yogas.yogas));

      const lonA = computeSiderealMoonLongitude("1990-05-15", "10:30");
      const lonB = computeSiderealMoonLongitude("1992-11-22", "18:15");
      const milan = calculateAshtakootaGunaMilan(lonA, lonB);
      assert.equal(milan.maxScore, 36);
      assert.equal(milan.kootas.length, 8, "Ashtakoota must evaluate all 8 Kootas");
      assert.ok(milan.totalScore >= 0 && milan.totalScore <= 36);

      const patterns = detectChartAspectPatterns(natal.planets, natal.aspects);
      assert.ok(Array.isArray(patterns));

      const prof = calculateAnnualProfection("1990-05-15", natal.ascendantSign, 2026);
      assert.equal(prof.timeline.length, 5, "Annual profection must provide 5-year rolling timeline");
      assert.equal(prof.current.year, 2026);
      assert.ok(prof.current.house >= 1 && prof.current.house <= 12);
    }
  });

  await test("01.5 Human Design, Gene Keys & 36-Channel Connection Charts", async () => {
    // --- 01.5 Human Design + Gene Keys: Type, Profile, Authority & 64-gate alignment ---
    {
      const { calculateHumanDesign } = await import("@/lib/engines/humanDesignEngine");
      const hd = calculateHumanDesign(sampleInput);
      assert.ok(hd.type.length > 0, "Must determine HD type");
      assert.ok(hd.personality.length === 13 && hd.design.length === 13, "Must compute 13 Personality + 13 Design gates");
    }
    // --- 01.38 Human Design 36-Channel Circuit/Type Enrichment, Live Transits & 4-Type Connection Chart ---
    {
      const { ALL_CHANNELS } = await import("@/lib/data/humanDesignChannelsDB");
      const {
        calculateHumanDesign,
        calculateHumanDesignTransits,
        calculateHumanDesignConnection,
      } = await import("@/lib/engines/humanDesignEngine");

      assert.equal(ALL_CHANNELS.length, 36, "Must contain all 36 Human Design channels");
      for (const ch of ALL_CHANNELS) {
        assert.ok(ch.circuit && ch.circuit.length > 0, `Channel ${ch.id} must define circuit`);
        assert.ok(
          ["顯示型", "生產型", "投射型"].includes(ch.channelType),
          `Channel ${ch.id} must define valid channelType`
        );
        assert.ok(ch.keynote && ch.keynote.length >= 2, `Channel ${ch.id} must define keynote`);
      }

      const chartA = calculateHumanDesign({
        name: "HD甲",
        date: "1990-05-15",
        time: "10:30",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
      });
      const chartB = calculateHumanDesign({
        name: "HD乙",
        date: "1992-11-22",
        time: "18:15",
        gender: "female",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
      });

      const transit = calculateHumanDesignTransits(chartA, new Date("2026-06-15T12:00:00Z"));
      assert.equal(transit.transitActivations.length, 13, "Live transit must compute all 13 planetary activations");
      assert.ok(Array.isArray(transit.ephemeralChannels), "Live transit must return ephemeralChannels array");

      const conn = calculateHumanDesignConnection(chartA, chartB);
      assert.ok(conn.definitionFormula.includes("-"), "Connection chart must produce X-Y center formula");
      assert.ok(conn.summaryVerdict.length > 10, "Connection chart must produce summaryVerdict");
      assert.equal(
        conn.compositeDefinedCenters.length + conn.compositeUndefinedCenters.length,
        9,
        "Composite defined + undefined centers must sum to 9"
      );
    }
  });

  await test("01.6 Kabbalah Tree of Life, 72 Names & Multi-System Gematria", async () => {
    // --- 01.28 Kabbalah Tree of Life v4.1: Standalone Studio, Natal Planetary Mapping Engine & Tarot-Kabbalah Spread Decoder ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const { buildNatalKabbalahProfile, buildNatalProjectionCards } = await import("../../src/lib/engines/natalKabbalahEngine.ts");

      const a1 = runUnifiedAnalysis({ name: "甲子男", date: "1984-02-14", time: "08:30", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 });
      const a2 = runUnifiedAnalysis({ name: "庚午女", date: "1990-07-22", time: "21:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 });

      const k1 = buildNatalKabbalahProfile(a1);
      const k2 = buildNatalKabbalahProfile(a2);

      assert.equal(k1.activations.length, 10, "Natal Kabbalah must map all 10 Sephiroth");
      assert.equal(k1.pillars.length, 3, "Natal Kabbalah must compute 3 Pillars");
      assert.equal(k1.worlds.length, 4, "Natal Kabbalah must compute 4 Worlds");
      assert.equal(k1.contemplationSteps.length, 3, "Natal Kabbalah must provide 3 contemplation steps");
      assert.ok(k1.soulPath.pathNumber >= 11 && k1.soulPath.pathNumber <= 32, "Soul path must be a valid 11-32 path");
      assert.ok(k1.tikkunDiagnosis.length >= 40, "Tikkun diagnosis must be substantive");
      assert.notEqual(k1.tikkunDiagnosis, k2.tikkunDiagnosis, "Distinct birth charts must yield distinct Natal Kabbalah Tikkun readings");

      const proj = buildNatalProjectionCards(a1);
      assert.equal(proj.length, 3, "Natal projection must produce 3 DrawnTarotCard entries");

      const tarotSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/TarotPanel.tsx"), "utf8");
      assert.ok(tarotSrc.includes("analyzeKabbalahSpread") && tarotSrc.includes("卡巴拉生命之樹・本陣能量解碼"), "TarotPanel summary must render inline Kabbalah spread decoder");
      const studioSrc = fs.readFileSync(path.join(process.cwd(), "src/components/panels/KabbalahStudioPage.tsx"), "utf8");
      assert.ok(studioSrc.includes("buildNatalKabbalahProfile") && studioSrc.includes("calculateHebrewGematria"), "KabbalahStudioPage must integrate natal profile, Liber 777 & Gematria");
    }
    // --- 01.29 Kabbalah v4.2: Classical 10-Sephiroth & 22-Path Mathematical Audit, Latin Gematria, Dignity/Unknown-Time Guard & Plain Guide ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const { buildNatalKabbalahProfile } = await import("../../src/lib/engines/natalKabbalahEngine.ts");
      const { SEPHIROTH_NODES, KABBALAH_22_PATHS } = await import("../../src/lib/data/kabbalahTreeDB.ts");
      const { calculateHebrewGematria } = await import("../../src/lib/engines/kabbalahGematriaEngine.ts");
      const { KABBALAH_BEGINNER_CHAPTERS, SEPHIROTH_PLAIN_DECODER } = await import("../../src/lib/data/kabbalahPlainGuideDB.ts");

      // 1. Verify every Sephirah's Hebrew Gematria & Liber 777 triangular mystic number mathematically
      assert.equal(SEPHIROTH_NODES.length, 11, "Must contain 10 Sephiroth + hidden Da'ath");
      for (const node of SEPHIROTH_NODES) {
        const calc = calculateHebrewGematria(node.hebrew);
        assert.equal(calc.standard, node.hebrewGematria, `Sephirah ${node.id} Hebrew gematria mismatch`);
        assert.equal((node.number * (node.number + 1)) / 2, node.mysticNumber, `Sephirah ${node.id} triangular mystic number mismatch`);
        assert.ok(SEPHIROTH_PLAIN_DECODER[node.id]?.plainRole, `Sephirah ${node.id} must have plain-language life role`);
      }

      // 2. Verify all 22 Paths (sum = 1495, 3 Mother / 7 Double / 12 Single)
      assert.equal(KABBALAH_22_PATHS.length, 22, "Must contain exactly 22 Paths");
      const pathSum = KABBALAH_22_PATHS.reduce((acc, p) => acc + p.gematria, 0);
      assert.equal(pathSum, 1495, "Sum of all 22 Hebrew letters on Paths must equal 1495");
      assert.equal(KABBALAH_22_PATHS.filter((p) => p.letterType.startsWith("母")).length, 3, "Must have 3 Mother letters");
      assert.equal(KABBALAH_22_PATHS.filter((p) => p.letterType.startsWith("雙")).length, 7, "Must have 7 Double letters");
      assert.equal(KABBALAH_22_PATHS.filter((p) => p.letterType.startsWith("單")).length, 12, "Must have 12 Single letters");

      // 3. Verify Latin transliteration Gematria works accurately
      assert.equal(calculateHebrewGematria("Ahavah").standard, 13, "Ahavah must equal 13");
      assert.equal(calculateHebrewGematria("Echad").standard, 13, "Echad must equal 13");
      assert.equal(calculateHebrewGematria("YHVH").standard, 26, "YHVH must equal 26");
      assert.equal(calculateHebrewGematria("Tiphareth").standard, 1081, "Tiphareth must equal 1081");
      assert.equal(calculateHebrewGematria("Kabbalah").standard, 137, "Kabbalah must equal 137");

      // 4. Verify Essential Dignity + Unknown Birth Time graceful degradation
      const unknownTimeChart = runUnifiedAnalysis({ name: "無時辰測試", date: "1992-05-10", time: "12:00", unknownTime: true, gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 });
      const kUnknown = buildNatalKabbalahProfile(unknownTimeChart);
      assert.equal(kUnknown.timeKnown, false, "Natal Kabbalah must detect timeKnown=false");
      assert.ok(kUnknown.activations.every((a) => a.planetHouse === null), "Unknown birth time must not assign speculative houses");
      assert.ok(KABBALAH_BEGINNER_CHAPTERS.length >= 5, "Must include at least 5 beginner plain-language chapters");
    }
    // --- 01.46 Kabbalah 72 Names of God (Shem HaMephorash) & Multi-System Gematria Engine ---
    {
      const {
        SHEM_72_NAMES_DB,
        lookupNatalShem72,
        calculateMultiGematria,
      } = await import("@/lib/engines/kabbalahShem72Engine");

      assert.equal(SHEM_72_NAMES_DB.length, 72, "Must define all 72 Shem HaMephorash names");
      const shem0 = lookupNatalShem72(0);
      const shem359 = lookupNatalShem72(359.9);
      assert.equal(shem0.index, 1);
      assert.equal(shem359.index, 72);

      const gem = calculateMultiGematria("GENSHU");
      assert.ok(
        gem.englishOrdinal > 0 &&
          gem.pythagoreanReduced >= 1 &&
          gem.sephirahNum >= 1 &&
          gem.sephirahNum <= 10
      );
    }
  });

  await test("01.7 I Ching, 384 YaoCi, Heluo Lishu & LiuYao NaJia / YingQi", async () => {
    // --- 01.9 LiuYao NaJia: deterministic 6-line hexagram casting ---
    {
      const { calculateLiuYao } = await import("@/lib/engines/liuyaoEngine");
      const ly = calculateLiuYao({ method: "numbers", numbers: [7, 13, 5], question: "此合作是否順利？" });
      assert.equal(ly.lines.length, 6, "Must cast 6 lines");
      assert.ok(ly.baseHexagram.name.length > 0);
    }
    // --- 01.31 I Ching & Bagua Studio v4.5: Complete 64 Hexagrams (GuaCi/Tuan/Xiang/ZaGua), 8 Trigrams DB & Meihua Ti-Yong Engine ---
    {
      const {
        ICHING_64_LIST,
        EIGHT_TRIGRAMS_DB,
        getHexagramByKingWen,
        getHexagramByTrigrams,
        parseSixLineQuery,
        parseSixLineDetailed,
        matchHexagramBySixLinePattern,
        computeMovingLineTransformation,
        formatZhouyiLineTitle,
      } = await import("../../src/lib/data/iching64Hexagrams.ts");
      const {
        castMeihuaByTime,
        castMeihuaByNumbers,
        castMeihuaByText,
        evaluateMeihuaHexagram,
      } = await import("../../src/lib/engines/meihuaTiYongEngine.ts");
      const {
        analyzeHexagramStructure,
        computeJingFangPalaceMeta,
        tossFullSixLines,
        ZHUXI_MOVING_RULES_TABLE,
      } = await import("../../src/lib/engines/ichingStructureEngine.ts");
      const { computeIChingFourTransforms } = await import("../../src/lib/data/ichingTransformDB.ts");

      assert.equal(EIGHT_TRIGRAMS_DB.length, 8, "Must define all 8 Bagua trigrams");
      assert.equal(ICHING_64_LIST.length, 64, "Must define all 64 King Wen hexagrams");
      assert.equal(new Set(ICHING_64_LIST.map((h) => h.binary)).size, 64, "All 64 hexagram binaries must be unique");

      for (let i = 1; i <= 64; i++) {
        const h = getHexagramByKingWen(i);
        assert.equal(h.kingWen, i, `Hexagram #${i} King Wen mismatch`);
        assert.ok(h.guaCi.length > 0 && h.tuanZhuan.length > 0 && h.xiangZhuan.length > 0 && h.zaGua.length > 0, `Hexagram #${i} missing classical texts`);
        assert.ok(h.careerGuidance.length > 0 && h.relationshipGuidance.length > 0, `Hexagram #${i} missing practical guidance`);
        assert.equal(h.unicode, String.fromCodePoint(0x4dc0 + i - 1), `Hexagram #${i} Unicode mismatch`);
      }

      // Verify trigram combiner matches canonical bottom-to-top hexagrams
      assert.equal(getHexagramByTrigrams("乾", "坤").name, "天地否", "Upper Qian + Lower Kun must be 天地否");
      assert.equal(getHexagramByTrigrams("坤", "乾").name, "地天泰", "Upper Kun + Lower Qian must be 地天泰");
      assert.equal(getHexagramByTrigrams("坎", "震").name, "水雷屯", "Upper Kan + Lower Zhen must be 水雷屯");

      // Verify Meihua Yishu Ti-Yong engine
      const mTime = castMeihuaByTime(new Date("2026-12-14T10:30:00+08:00"), "專案啟動評估");
      assert.ok(mTime.primaryHex.kingWen >= 1 && mTime.changedHex.kingWen >= 1 && mTime.nuclearHex.kingWen >= 1);
      const mNum = castMeihuaByNumbers(1, 8, 2, "數字測試");
      assert.equal(mNum.primaryHex.name, "天地否", "1(乾) over 8(坤) must be 天地否");
      assert.equal(mNum.tiPosition, "upper", "Moving line 2 (in lower) means upper is Ti");
      assert.equal(mNum.stages.initial.relation, "yong_produces_ti", "Earth (坤) produces Metal (乾) -> 用生體");

      const mManual = evaluateMeihuaHexagram({ upper: "離", lower: "坤", movingLine: 5, method: "manual", methodLabel: "test", formulaNote: "test" });
      assert.equal(mManual.primaryHex.name, "火地晉");
      assert.equal(mManual.tiPosition, "lower", "Moving line 5 (in upper) means lower is Ti");
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/IchingBaguaStudioPage.tsx")));
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/iching/BaguaCompassSvg.tsx")));

      // Verify 6-line hexagram search parser (binary, Chinese Yin/Yang, coin/yarrow 6/7/8/9, Unicode, wildcard, top-to-bottom)
      assert.deepEqual(parseSixLineQuery("111000"), ["1", "1", "1", "0", "0", "0"]);
      assert.deepEqual(parseSixLineQuery("陽陽陽陰陰陰"), ["1", "1", "1", "0", "0", "0"]);
      assert.deepEqual(parseSixLineQuery("797686"), ["1", "1", "1", "0", "0", "0"]);
      assert.deepEqual(parseSixLineQuery("⚊⚊⚊⚋⚋⚋"), ["1", "1", "1", "0", "0", "0"]);
      assert.deepEqual(parseSixLineQuery("111000", "top-to-bottom"), ["0", "0", "0", "1", "1", "1"]);
      assert.equal(parseSixLineQuery("地天泰"), null, "Normal Chinese keyword must not trigger 6-line parser");
      const wild = parseSixLineQuery("111***");
      assert.ok(wild && ICHING_64_LIST.filter((h) => matchHexagramBySixLinePattern(h.binary, wild)).length === 8, "111*** must match exactly 8 hexagrams with lower Qian");

      // Verify moving-line detection (9/○ 老陽, 6/× 老陰) & 本卦 → 之卦 + Zhu Xi moving-line rules
      const det = parseSixLineDetailed("797686");
      assert.ok(det && det.hasMovingFromInput, "797686 must detect moving lines");
      assert.deepEqual(det.movingMask, [false, true, false, true, false, true], "797686 has moving lines at 2, 4, 6");
      const tr3 = computeMovingLineTransformation("111000", det.movingMask);
      assert.equal(tr3.baseHex.name, "地天泰");
      assert.deepEqual(tr3.movingLines, [2, 4, 6]);
      assert.equal(tr3.transformedHex.binary, "101101", "Flipping lines 2,4,6 of 111000 yields 101101 (離為火)");
      assert.equal(tr3.transformedHex.name, "離為火");
      assert.ok(tr3.zhuxiRuleGuidance.includes("貞") && tr3.zhuxiRuleGuidance.includes("悔"));

      // Verify 乾為天 6 moving lines -> 坤為地 & 用九
      const tr6 = computeMovingLineTransformation("111111", [true, true, true, true, true, true]);
      assert.equal(tr6.transformedHex.name, "坤為地");
      assert.ok(tr6.zhuxiRuleGuidance.includes("用九"));
      assert.equal(formatZhouyiLineTitle(0, "1"), "初九");
      assert.equal(formatZhouyiLineTitle(5, "0"), "上六");

      // Verify v4.6 algorithm audit: zero drift in ichingTransformDB (#33 天山遁 included) + Jing Fang 64/64 exact palace match
      for (const h of ICHING_64_LIST) {
        const tf = computeIChingFourTransforms(h.binary);
        assert.equal(tf[0].kingWen, h.kingWen, `TransformDB self KingWen drift on #${h.kingWen} ${h.name}`);
        assert.equal(tf[0].name, h.name, `TransformDB self name drift on #${h.kingWen} ${h.name}`);
        const jf = computeJingFangPalaceMeta(h.binary);
        assert.equal(jf.palace, h.palace, `JingFang palace mismatch on #${h.kingWen} ${h.name}: ${jf.palace} vs ${h.palace}`);
      }
      const jiji = analyzeHexagramStructure(63); // 水火既濟 101010: all 6 DangWei, 3/3 ZhengYing
      assert.equal(jiji.dangWeiCount, 6, "水火既濟 must have 6/6 當位");
      assert.equal(jiji.zhengYingPairCount, 3, "水火既濟 must have 3/3 正應");
      const weiji = analyzeHexagramStructure(64); // 火水未濟 010101: 0/6 DangWei, 3/3 ZhengYing
      assert.equal(weiji.dangWeiCount, 0, "火水未濟 must have 0/6 當位");
      assert.equal(weiji.zhengYingPairCount, 3, "火水未濟 must have 3/3 正應");
      const qianStruct = analyzeHexagramStructure(1);
      assert.equal(qianStruct.kingWenPartner.name, "坤為地");
      assert.equal(qianStruct.jingFang.shiLine, 6);
      assert.equal(qianStruct.jingFang.yingLine, 3);
      assert.equal(ZHUXI_MOVING_RULES_TABLE.length, 7);
      const tossed = tossFullSixLines();
      assert.equal(tossed.length, 6);
      assert.ok(tossed.every((t) => [6, 7, 8, 9].includes(t.sum)));

      // Verify v4.6 Meihua Lunar Time Casting, Ti Season Strength & Text Casting
      assert.ok(mTime.formulaNote.includes("農曆"), "Meihua time casting must use authentic Lunar date");
      assert.ok(["旺", "相", "休", "囚", "死"].includes(mTime.tiSeasonStrength.status));
      const mText = castMeihuaByText("GENSHU 玄樞", "專案方向");
      assert.ok(mText.primaryHex.kingWen >= 1 && mText.changedHex.kingWen >= 1);
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/iching/IchingReadingModals.tsx")));

      // Verify v4.7 Extended 64-Hexagram Canon DB (序卦傳, 名爻, 財運, 盲區 & 100% textual diversity)
      const { ICHING_64_EXTENDED_DB } = await import("../../src/lib/data/iching64ExtendedCanonDB.ts");
      assert.equal(Object.keys(ICHING_64_EXTENDED_DB).length, 64, "Extended DB must cover all 64 hexagrams");
      const tags = new Set();
      const quotes = new Set();
      const warnings = new Set();
      for (let i = 1; i <= 64; i++) {
        const ext = ICHING_64_EXTENDED_DB[i];
        assert.ok(ext && ext.xuGuaZhuan.length > 0 && ext.iconicYaoQuote.length > 0 && ext.wealthTimingNote.length > 0 && ext.blindspotWarning.length > 0, `Extended canon #${i} incomplete`);
        tags.add(ext.archetypeTag);
        quotes.add(ext.iconicYaoQuote);
        warnings.add(ext.blindspotWarning);
      }
      assert.equal(tags.size, 64, "All 64 archetypeTags must be unique");
      assert.equal(quotes.size, 64, "All 64 iconicYaoQuotes must be unique");
      assert.equal(warnings.size, 64, "All 64 blindspotWarnings must be unique");
    }
    // --- 01.34 Heluo Lishu (河洛理數) Classical Canon DB, Xiantian/Houtian Hexagram & 12-Step Dayun Engine ---
    {
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const { calculateHeluoLishu } = await import("@/lib/engines/heluoLishuEngine");
      const { HELUO_CANON_RULES } = await import("@/lib/data/heluoLishuCanonDB");
      const { searchUnifiedKnowledge } = await import("@/lib/data/unifiedKnowledgeRegistry");

      assert.ok(HELUO_CANON_RULES.length >= 9, "HELUO_CANON_RULES must contain full classical derivation rules");
      const bazi = calculateBazi({
        name: "河洛排盤測試",
        calendarType: "solar",
        isLeapMonth: false,
        unknownTime: false,
        date: "1981-02-21",
        time: "18:00",
        gender: "female",
        city: "台北",
        longitude: 121.5654,
        latitude: 25.033,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      const res = calculateHeluoLishu(bazi, "female", 1981, 2026);
      assert.ok(res.heavenSum > 0 && res.earthSum > 0, "Heaven & Earth sums must be positive");
      assert.ok(res.heavenReduced >= 1 && res.heavenReduced <= 9, "Heaven reduced number must be 1..9");
      assert.ok(res.earthReduced >= 1 && res.earthReduced <= 9, "Earth reduced number must be 1..9");
      assert.ok(res.yuanTangLine >= 1 && res.yuanTangLine <= 6, "YuanTang line must be 1..6");
      assert.ok(res.houtianYuanTangLine >= 1 && res.houtianYuanTangLine <= 6, "Houtian YuanTang line must be 1..6");
      assert.equal(res.dayunTimeline.length, 12, "Heluo Dayun timeline must cover 6 Xiantian + 6 Houtian steps");
      assert.ok(res.xiantianSpanYears >= 36 && res.xiantianSpanYears <= 54, "Xiantian span must be 36..54 years");
      assert.ok(res.currentDayun.isCurrent, "Current targetYear must map to an active Dayun step");

      const kbHits = searchUnifiedKnowledge("河洛理數", 10);
      assert.ok(kbHits.some((h) => h.id.startsWith("heluo-")), "⌘K search must index Heluo Lishu classical rules");
    }
    // --- 01.35 384 YaoCi DB Completeness, Zhu Xi 0-6 Moving-Line Focus & Heluo GuaQi/LiuNian Synthesis ---
    {
      const { ICHING_384_YAOCI_DB, getYongJiuYongLiu } = await import("@/lib/data/iching384YaoCiDB");
      const { computeMovingLineTransformation } = await import("@/lib/data/iching64Hexagrams");
      const { calculateHeluoLishu, calculateHeluoLiuNian } = await import("@/lib/engines/heluoLishuEngine");

      const hexKeys = Object.keys(ICHING_384_YAOCI_DB);
      assert.equal(hexKeys.length, 64, "ICHING_384_YAOCI_DB must have all 64 hexagrams");
      let totalLines = 0;
      for (let kw = 1; kw <= 64; kw++) {
        const arr = ICHING_384_YAOCI_DB[kw];
        assert.equal(arr.length, 6, `Hexagram ${kw} must have 6 YaoCi entries`);
        for (const y of arr) {
          assert.ok(y.text && y.text.length >= 4, `Hexagram ${kw} line ${y.line} must have non-empty YaoCi`);
          totalLines++;
        }
      }
      assert.equal(totalLines, 384, "Total YaoCi entries must equal 384");
      assert.ok(getYongJiuYongLiu(1)?.text.includes("用九"), "Qian must have YongJiu");
      assert.ok(getYongJiuYongLiu(2)?.text.includes("用六"), "Kun must have YongLiu");

      const tx0 = computeMovingLineTransformation("111111", [false, false, false, false, false, false]);
      assert.equal(tx0.zhuxiFocus.protagonist, "本卦");
      assert.equal(tx0.zhuxiFocus.primaryRefs[0].kind, "卦辭");
      assert.equal(tx0.zhuxiFocus.auxiliaryRef, null);

      const tx1 = computeMovingLineTransformation("111111", [false, true, false, false, false, false]);
      assert.equal(tx1.zhuxiFocus.protagonist, "本卦");
      assert.equal(tx1.zhuxiFocus.primaryRefs[0].kind, "爻辭");
      assert.equal(tx1.zhuxiFocus.primaryRefs[0].lineNumber, 2);
      assert.ok(tx1.zhuxiFocus.primaryRefs[0].originalText.includes("見龍在田"));

      const tx2 = computeMovingLineTransformation("111111", [true, false, false, false, true, false]);
      assert.equal(tx2.zhuxiFocus.protagonist, "本卦");
      assert.equal(tx2.zhuxiFocus.primaryRefs.length, 2);
      assert.equal(tx2.zhuxiFocus.primaryRefs[0].lineNumber, 5, "2 moving lines must prioritize upper line");
      assert.equal(tx2.zhuxiFocus.primaryRefs[1].lineNumber, 1);

      const tx3 = computeMovingLineTransformation("111111", [true, true, true, false, false, false]);
      assert.equal(tx3.zhuxiFocus.protagonist, "本卦＋變卦");
      assert.equal(tx3.zhuxiFocus.primaryRefs[0].kind, "卦辭");
      assert.equal(tx3.zhuxiFocus.auxiliaryRef?.kind, "卦辭");

      const tx4 = computeMovingLineTransformation("111111", [true, false, true, true, false, true]);
      assert.equal(tx4.zhuxiFocus.protagonist, "變卦");
      assert.equal(tx4.zhuxiFocus.primaryRefs.length, 2);
      assert.equal(tx4.zhuxiFocus.primaryRefs[0].source, "變卦");
      assert.equal(tx4.zhuxiFocus.primaryRefs[0].lineNumber, 2, "4 moving lines must prioritize lower static line");

      const tx5 = computeMovingLineTransformation("111111", [true, true, false, true, true, true]);
      assert.equal(tx5.zhuxiFocus.protagonist, "變卦");
      assert.equal(tx5.zhuxiFocus.primaryRefs[0].source, "變卦");
      assert.equal(tx5.zhuxiFocus.primaryRefs[0].lineNumber, 3);

      const tx6Qian = computeMovingLineTransformation("111111", [true, true, true, true, true, true]);
      assert.equal(tx6Qian.zhuxiFocus.primaryRefs[0].kind, "用九");
      const tx6Kun = computeMovingLineTransformation("000000", [true, true, true, true, true, true]);
      assert.equal(tx6Kun.zhuxiFocus.primaryRefs[0].kind, "用六");
      const tx6Other = computeMovingLineTransformation("100010", [true, true, true, true, true, true]);
      assert.equal(tx6Other.zhuxiFocus.protagonist, "變卦");
      assert.equal(tx6Other.zhuxiFocus.primaryRefs[0].source, "變卦");
      assert.equal(tx6Other.zhuxiFocus.primaryRefs[0].kind, "卦辭");

      const mockBazi = {
        pillars: [
          { gan: "庚", zhi: "午" },
          { gan: "戊", zhi: "寅" },
          { gan: "甲", zhi: "子" },
          { gan: "丙", zhi: "寅" },
        ],
      };
      const hl = calculateHeluoLishu(mockBazi, "male", 1990, 2026);
      assert.ok(hl.xiantianYuanTangYaoCi.text.length >= 4, "Heluo must include Xiantian YuanTang YaoCi");
      assert.ok(["旺", "相", "休", "囚", "死"].includes(hl.guaQi.dominantState), "Heluo must compute valid GuaQi state");
      assert.ok(hl.currentLiuNian.activeYaoCi.text.length >= 4, "Heluo must compute current LiuNian YaoCi");
      const nextLn = calculateHeluoLiuNian(hl.dayunTimeline, 1990, 2027);
      assert.equal(nextLn.year, 2027);
      assert.ok(nextLn.hexagram.kingWen >= 1 && nextLn.hexagram.kingWen <= 64);
    }
    // --- 01.43 LiuYao 30-Day YingQi Calendar Predictor & Deep Almanac Personal Zodiac Clash ---
    {
      const { calculateLiuYao, calculateLiuYaoYingQi } = await import("@/lib/engines/liuyaoEngine");
      const { computeDailyAlmanacDeep } = await import("@/lib/engines/almanacDeepEngine");

      const ly = calculateLiuYao({
        question: "合作簽約時機",
        method: "numbers",
        numbers: [3, 7, 2],
      });
      const yq = calculateLiuYaoYingQi(ly, new Date(2026, 5, 15, 12, 0, 0));
      assert.ok(yq.summary.length > 10);
      assert.ok(yq.windows.length >= 1, "Must find at least one concrete YingQi trigger date within 30 days");

      const alm = computeDailyAlmanacDeep("2026-06-15", "龍");
      assert.ok(alm.pengZuGan.length > 0 && alm.xiu28.length > 0 && alm.caiShenDir.length > 0);
      assert.ok(["本命相沖宜慎", "本命相害留意", "三合六合相助", "平穩無沖"].includes(alm.personalZodiacRelation.status));
    }
  });

  await test("01.8 Tarot 78-Card Engine, Astro-Tarot Bridge & Elder Futhark 24 Runes", async () => {
    // --- 01.7 Tarot v7.8 Engine: 78 unique cards, classicalEssence & 4-tier dignity ---
    {
      const { TAROT_78_DECK } = await import("@/lib/data/tarot78DB");
      const { drawTarotSpread } = await import("@/lib/engines/tarotEngine");
      assert.equal(TAROT_78_DECK.length, 78, "Deck must contain exactly 78 cards");
      assert.equal(new Set(TAROT_78_DECK.map((c) => c.id)).size, 78, "All 78 card IDs must be unique");
      for (const c of TAROT_78_DECK) {
        assert.ok(c.classicalEssence && c.classicalEssence.length >= 8, `Missing classicalEssence on ${c.id}`);
      }

      const cross = drawTarotSpread({ spreadId: "simple_cross", question: "接下來三個月如何突破瓶頸？", seed: "test-seed-1" });
      assert.equal(cross.cards.length, 5);
      assert.equal(cross.elementalDignityEligible, true, "simple_cross must enable Book T dignities");
      assert.equal(cross.clarifierPool.length, 1, "Strict Max-1 clarifier pool");
      assert.ok(cross.pictorialInteraction && cross.pictorialInteraction.pairLinks.length >= 4);

      const usedIds = [
        ...cross.cards.map((c) => c.cardId),
        ...(cross.shadowCard ? [cross.shadowCard.cardId] : []),
        ...cross.clarifierPool.map((c) => c.cardId),
      ];
      assert.equal(new Set(usedIds).size, usedIds.length, "Main, shadow, and clarifier cards must never duplicate");

      const career = drawTarotSpread({ spreadId: "career_wealth", question: "工作轉型方向？", seed: "test-seed-2" });
      assert.equal(career.elementalDignityEligible, false, "career_wealth must NOT force Book T triad clamping");
    }
    // --- 01.8 Elder Futhark 24 Runes: strict 24 runes (15 reversible / 9 symmetrical), no blank rune ---
    {
      const { ELDER_FUTHARK_24, castRunes } = await import("@/lib/engines/runesEngine");
      assert.equal(ELDER_FUTHARK_24.length, 24, "Must have strictly 24 Elder Futhark runes");
      const revCount = ELDER_FUTHARK_24.filter((r) => r.reversible).length;
      assert.equal(revCount, 15, "Must have strictly 15 reversible and 9 symmetrical runes");
      const cast = castRunes({ spreadId: "three_norns", question: "近期方向？", seed: "rune-seed-1" });
      assert.equal(cast.drawn.length, 3);
      for (const item of cast.drawn) {
        if (!item.rune.reversible) {
          assert.notEqual(item.orientation, "逆位", `Symmetrical rune ${item.rune.name} must never be reversed`);
        }
      }
    }
    // --- 01.30 Astro × Tarot Bidirectional Bridge v4.4: 12 Signs, 10 Planets, 36 Decans, Spread Projection & Refactored Astrolabe ---
    {
      const {
        ZODIAC_TO_MAJOR_ID,
        PLANET_TO_MAJOR_ID,
        DECAN_INDEX_TO_MINOR_ID,
        getCardAstroAttribution,
        getDecanTarotCardByLongitude,
        buildNatalToTarotBridge,
        analyzeTarotSpreadOnNatalChart,
      } = await import("../../src/lib/engines/astroTarotBridgeEngine.ts");
      const { TAROT_78_DECK } = await import("../../src/lib/data/tarot78DB.ts");
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");

      assert.equal(Object.keys(ZODIAC_TO_MAJOR_ID).length, 12, "Must map all 12 zodiac signs to Major Arcana");
      assert.equal(DECAN_INDEX_TO_MINOR_ID.length, 36, "Must map all 36 Golden Dawn decans to Minor Arcana 2-10");
      assert.equal(new Set(DECAN_INDEX_TO_MINOR_ID).size, 36, "All 36 decan Minor Arcana IDs must be unique");

      // Verify every single one of 78 Tarot cards resolves cleanly
      for (const card of TAROT_78_DECK) {
        const attr = getCardAstroAttribution(card.id);
        assert.ok(attr.astroLabel.length > 0, `Card ${card.id} must have astroLabel`);
        assert.ok(attr.artworkPath.startsWith("/tarot/"), `Card ${card.id} must have valid artworkPath`);
      }

      // Verify decan boundary math across 360 degrees
      assert.equal(getDecanTarotCardByLongitude(5).card.id, "wands-2", "Aries 5° must map to 2 of Wands");
      assert.equal(getDecanTarotCardByLongitude(135).card.id, "wands-6", "Leo 15° must map to 6 of Wands");
      assert.equal(getDecanTarotCardByLongitude(355).card.id, "cups-10", "Pisces 25° must map to 10 of Cups");

      // Verify Natal -> Tarot bridge & Tarot Spread -> Natal projection
      const sample = runUnifiedAnalysis({
        name: "星盤塔羅測試",
        date: "1990-08-08",
        time: "14:30",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });
      const bridge = buildNatalToTarotBridge(sample.natalChart);
      assert.ok(bridge.planets.length >= 10, "Bridge must cover all natal planets");
      assert.ok(bridge.ascBridge.decanCard.id.length > 0 && bridge.mcBridge.decanCard.id.length > 0);
      assert.equal(bridge.elementSuits.length, 4, "Must compute 4-element suit affinity");

      const sampleSpread = [
        { positionIndex: 0, positionLabel: "核心現況", positionRole: "核心", cardId: "major-8", roman: "VIII", name: "力量", nameEn: "Strength", suitLabel: "大阿爾克那", element: "火", astro: "獅子座", symbol: "♌", isMajor: true, isReversed: false, keywords: [], interpretation: "", loveAdvice: "", careerWealthAdvice: "" },
        { positionIndex: 1, positionLabel: "挑戰阻力", positionRole: "挑戰", cardId: "wands-6", roman: "VI", name: "權杖六", nameEn: "Six of Wands", suitLabel: "權杖", element: "火", astro: "木星在獅子座", symbol: "🜂", isMajor: false, isReversed: false, keywords: [], interpretation: "", loveAdvice: "", careerWealthAdvice: "" },
        { positionIndex: 2, positionLabel: "未來指引", positionRole: "指引", cardId: "major-19", roman: "XIX", name: "太陽", nameEn: "The Sun", suitLabel: "大阿爾克那", element: "火", astro: "太陽", symbol: "☉", isMajor: true, isReversed: true, keywords: [], interpretation: "", loveAdvice: "", careerWealthAdvice: "" },
      ];
      const proj = analyzeTarotSpreadOnNatalChart(sampleSpread, sample.natalChart);
      assert.ok(proj.resonanceScore >= 50 && proj.resonanceScore <= 100, "Resonance score must be 50..100");
      assert.ok(proj.activatedHouses.length >= 1, "Spread must activate at least 1 natal house");
      assert.ok(proj.wheelOverlays.length >= 3, "Spread must produce wheel overlays for Astrolabe SVG");
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/astro/NatalAstrolabeWheelSvg.tsx")));
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/astro/AstroTarotBridgeSection.tsx")));
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/tarot/TarotAstroResonanceTab.tsx")));
    }
    // --- 01.36 Dormant DB Activation: Tarot 78 Visual/Jung Synthesis, 64 Extended DB & ⌘K 384 YaoCi Indexing ---
    {
      const { TAROT_78_VISUAL_JUNG_DB, analyzeSpreadVisualAndArchetypes } = await import("@/lib/data/tarotVisualJungDB");
      const { ICHING_64_EXTENDED_DB } = await import("@/lib/data/iching64ExtendedCanonDB");
      const { searchUnifiedKnowledge } = await import("@/lib/data/unifiedKnowledgeRegistry");

      assert.equal(Object.keys(TAROT_78_VISUAL_JUNG_DB).length, 78, "TAROT_78_VISUAL_JUNG_DB must cover all 78 cards");
      const spreadSyn = analyzeSpreadVisualAndArchetypes([
        { cardId: "major-0", name: "愚者", isReversed: false },
        { cardId: "major-1", name: "魔術師", isReversed: false },
        { cardId: "major-19", name: "太陽", isReversed: false },
      ]);
      assert.ok(spreadSyn.dominantColorAtmosphere.length > 0, "Spread synthesis must produce dominantColorAtmosphere");
      assert.ok(spreadSyn.archetypeDialogue.length > 0, "Spread synthesis must produce archetypeDialogue");

      assert.equal(Object.keys(ICHING_64_EXTENDED_DB).length, 64, "ICHING_64_EXTENDED_DB must cover all 64 hexagrams");

      const yaoHits = searchUnifiedKnowledge("潛龍", 10);
      assert.ok(yaoHits.some((h) => h.id.startsWith("iching-yao-1-1")), "⌘K search must index 384 YaoCi (潛龍)");
      const yongHits = searchUnifiedKnowledge("用九", 10);
      assert.ok(yongHits.some((h) => h.id === "iching-用九"), "⌘K search must index YongJiu");
    }
    // --- 01.48 Tarot Two-Path Decision Spread (A vs B) & 78-Card Element/Court Diagnostics ---
    {
      const { castTwoPathDecisionSpread } = await import("@/lib/engines/tarotDecisionEngine");

      const spread = castTwoPathDecisionSpread("職涯選擇", "方案 A", "方案 B", 42);
      assert.equal(spread.slots.length, 7, "Two-path decision spread must draw exactly 7 unique cards");
      assert.equal(new Set(spread.slots.map((c) => c.card.id)).size, 7, "All 7 drawn cards must be distinct");
      assert.equal(
        spread.diagnostics.elements["火"] +
          spread.diagnostics.elements["水"] +
          spread.diagnostics.elements["風"] +
          spread.diagnostics.elements["土"],
        7,
        "Element counts must sum to 7"
      );
      assert.ok(spread.verdictSummary.length > 10);
    }
  });

  await test("01.9 Feng Shui (XuanKong/BaZhai), Qimen Dunjia & DaLiuRen", async () => {
    // --- 01.12 Feng Shui Period-9 Xuan Kong 24-Mountain, 45 Dual-Star Canon, Monthly Flying Star & Safe 6-Room Guide ---
    {
      const {
        PERIOD9_24_MOUNTAIN_DB,
        SPECIAL_STAR_COMBOS,
        calculateMonthlyFlyingStar,
        evaluateAnnualMonthlyCombo,
        evaluateFengShuiDegree,
        evaluateLuopanMasterVerdict,
        buildSixRoomFengShuiGuide,
      } = await import("@/lib/data/fengShuiXuanKongDB");
      const { calculateFengShui } = await import("@/lib/engines/fengShuiAndCyclesEngine");

      assert.equal(Object.keys(PERIOD9_24_MOUNTAIN_DB).length, 24, "Must cover all 24 Period-9 mountains");
      assert.equal(Object.keys(SPECIAL_STAR_COMBOS).length, 45, "Must cover ALL 45 unordered classical XuanKong dual-star pairs (1-1 through 9-9)");

      // Verify zero generic fallback across all 9x9 = 81 star combinations
      const uniqueTitles = new Set();
      for (let a = 1; a <= 9; a++) {
        for (let b = 1; b <= 9; b++) {
          const c = evaluateAnnualMonthlyCombo(a, b);
          assert.ok(!c.title.includes("流轉漸進格"), `Pair ${a}-${b} must hit classical DB, not fallback`);
          assert.ok(c.classicalHint.length > 8 && c.plainAdvice.length > 10 && c.remedy.length > 6);
          uniqueTitles.add(c.title);
        }
      }
      assert.equal(uniqueTitles.size, 45, "All 45 unordered dual-star pairs must have unique classical titles");

      // 2026 丙午年 (午年屬於子午卯酉 -> 正月寅月起 8 白逆飛)
      const feb2026 = calculateMonthlyFlyingStar(new Date(2026, 1, 10)); // 寅月 (立春後)
      assert.equal(feb2026.centerStar, 8, "2026 午年寅月 must start at 8白中宮");
      assert.equal(feb2026.palaces.length, 9, "Monthly flying star chart must have 9 palaces");
      const mar2026 = calculateMonthlyFlyingStar(new Date(2026, 2, 10)); // 卯月 (驚蟄後)
      assert.equal(mar2026.centerStar, 7, "2026 午年卯月 must reverse-fly to 7赤中宮");

      const combo19 = evaluateAnnualMonthlyCombo(9, 1);
      assert.equal(combo19.tier, "大吉疊旺", "9x1 combo must be 大吉疊旺");
      const combo25 = evaluateAnnualMonthlyCombo(2, 5);
      assert.equal(combo25.tier, "煞疊須化", "2x5 combo must be 煞疊須化");
      const combo69 = evaluateAnnualMonthlyCombo(6, 9);
      assert.ok(combo69.title.includes("火燒天門"), "6x9 combo must identify 火燒天門");

      assert.equal(evaluateFengShuiDegree(180).status, "正線下卦", "180° exact South must be 正線下卦");
      assert.equal(evaluateFengShuiDegree(22.5).status, "大空亡警戒", "22.5° Bagua boundary must warn 大空亡警戒");

      const fsProfile = calculateFengShui(1992, 8, 15, "male", 2026);
      const wuHuangDir = fsProfile.palaces.find((p) => p.starNumber === 5)?.direction;
      const erHeiDir = fsProfile.palaces.find((p) => p.starNumber === 2)?.direction;
      const rooms = buildSixRoomFengShuiGuide({
        facingDir: "東南",
        sittingDir: "西北",
        kuaName: fsProfile.kuaName,
        bestDirections: fsProfile.bestDirections,
        annualPalaces: fsProfile.palaces,
        monthlyChart: feb2026,
        xiYongElement: "火",
      });
      assert.equal(rooms.length, 6, "Must generate all 6 practical living-room Feng Shui cards");
      for (const r of rooms.filter((x) => ["bedroom", "kitchen", "sanctuary"].includes(x.id))) {
        assert.notEqual(r.recommendedDir, wuHuangDir, `${r.roomName} must never recommend 5-Yellow (${wuHuangDir})`);
        assert.notEqual(r.recommendedDir, erHeiDir, `${r.roomName} must never recommend 2-Black (${erHeiDir})`);
      }

      // Verify unified 4-factor master verdict penalizes 大空亡 and builds crisp zero-scroll HUD fields
      const emptyLineVerdict = evaluateLuopanMasterVerdict({
        facingDir: "東北",
        facingMountainName: "丑",
        annualStarNum: 4,
        annualStarName: "四綠文曲",
        annualNature: "吉星",
        personalMatch: "個人吉方",
        isPersonalBest: true,
        starCombo: evaluateAnnualMonthlyCombo(4, 1),
        period9Mountain: PERIOD9_24_MOUNTAIN_DB["丑"],
        degreePrecision: evaluateFengShuiDegree(22.5),
        qimenScore: 78,
        qimenDoor: "開門",
        qimenDeity: "值符",
        qimenRating: "大吉奇門",
        bestQimenDir: "正西",
        bestQimenDoor: "生門",
        shichenLabel: "辰時",
        shichenRange: "07:00–09:00",
      });
      assert.equal(emptyLineVerdict.badgeLabel, "大空亡警戒");
      assert.equal(emptyLineVerdict.tone, "cinnabar");
      assert.ok(emptyLineVerdict.hudOneLiner.length > 10 && emptyLineVerdict.hudDoTag.length > 3);
    }
    // --- 01.14 Qimen Dunjia ChaiBu Rotating Plate: JieQi boundary, TianQin carriedStem, JiXing/MenPo/JiuDun & Host-Guest ---
    {
      const { calculateLiveQimenBoard } = await import("@/lib/engines/qimenLiveEngine");
      const { auditQimenPalaceConditions } = await import("@/lib/data/qimenCanonDeepDB");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const { calculateQimen } = await import("@/lib/engines/multiSystemEngine");

      // 2026-12-07 10:52:32 is exact 大雪 -> 00:30 must still be 小雪, 12:00 must be 大雪
      const preDaXue = calculateLiveQimenBoard(new Date("2026-12-07T00:30:00+08:00"));
      const postDaXue = calculateLiveQimenBoard(new Date("2026-12-07T12:00:00+08:00"));
      assert.equal(preDaXue.jieQi, "小雪", "Before 2026 大雪 moment must stay 小雪");
      assert.equal(postDaXue.jieQi, "大雪", "After 2026 大雪 moment must switch to 大雪");
      assert.equal(postDaXue.dunType, "陰遁", "大雪 must be 陰遁");

      // Authentic 天禽隨天芮寄干: exactly 1 outer palace must carry earthPlate[5] on 天芮(禽)
      const centerEarthStem = postDaXue.palaces.find((p) => p.palaceNum === 5)?.earthStem;
      const tianRuiPalace = postDaXue.palaces.find((p) => p.star === "天芮(禽)");
      assert.ok(Boolean(tianRuiPalace), "Outer ring must include 天芮(禽)");
      assert.equal(tianRuiPalace?.carriedStem, centerEarthStem, "天芮(禽) must carry center palace earth stem as 寄干");

      // Verify 擊刑, 門迫 & 天遁 deterministic canon rules
      const jx = auditQimenPalaceConditions({ palaceNum: 3, heavenStem: "戊", earthStem: "乙", door: "開門", deity: "值符" });
      assert.equal(jx.jiXing, "戊擊刑", "戊 in 震3宮 must trigger 戊擊刑");
      assert.equal(jx.menPo, "開門迫宮", "開門 in 震3宮 must trigger 開門迫宮");
      const td = auditQimenPalaceConditions({ palaceNum: 8, heavenStem: "丙", earthStem: "丁", door: "生門", deity: "九天" });
      assert.ok(td.jiuDun.includes("天遁") && td.jiuDun.includes("神遁"), "丙+丁+生門+九天 must detect 天遁 & 神遁");

      // Verify unified Birth-Hour Qimen never leaks 中宮 as auspiciousDirection
      const bz = calculateBazi(sampleInput);
      const birthQm = calculateQimen(bz);
      assert.ok(!birthQm.auspiciousDirection.includes("中宮"), "Birth Qimen must寄坤二 and never output 中宮");
    }
    // --- 01.39 Qimen YongShen Inquiry Navigator & DaLiuRen Live Oracle Integration ---
    {
      const { calculateLiveQimenBoard, analyzeQimenInquiry } = await import("@/lib/engines/qimenLiveEngine");
      const { castDaLiuRenOracle } = await import("@/lib/engines/daliurenEngine");

      const testDate = new Date("2026-06-15T10:30:00+08:00");
      const board = calculateLiveQimenBoard(testDate);
      for (const topic of ["general", "wealth", "career", "love", "contract", "travel"]) {
        const focus = analyzeQimenInquiry(board, topic);
        assert.ok(focus.primaryPalaceNum >= 1 && focus.primaryPalaceNum <= 9, `Topic ${topic} must locate valid palace`);
        assert.ok(focus.verdict.length > 15, `Topic ${topic} must produce detailed verdict`);
      }

      const dlr = castDaLiuRenOracle("近期合作專案能否順成", testDate);
      assert.equal(dlr.transmissions.length, 3, "DaLiuRen oracle must produce 3 transmissions");
      assert.ok(dlr.monthGeneral.length > 0 && dlr.method.name.length > 0);

      const { SANMING_CORE_PASSAGES_DB, SANMING_RISHI_120_DB } = await import("@/lib/data/sanmingRishi120DB");
      const { DALIUREN_CANON_RULES_DB, BIFA_FU_CORE_DB, DALIUREN_12_GENERALS_DB, DALIUREN_9_METHODS_DB } = await import("@/lib/data/daliurenCanonDB");
      const { QIMEN_YANYI_CORE_DB, YANBO_DIAOSOU_CORE_DB } = await import("@/lib/data/qimenCanonDeepDB");
      const { XIEJI_CORE_PASSAGES_DB, XIEJI_12_JIANCHU_DB, YANGZHAI_SANYAO_8_DB } = await import("@/lib/data/fengShuiXiejiSanyaoDB");
      const { searchUnifiedKnowledge } = await import("@/lib/data/unifiedKnowledgeRegistry");
      const { KB_MANIFEST } = await import("@/lib/data/kbManifest.generated");

      assert.equal(Object.keys(SANMING_RISHI_120_DB).length, 120, "Sanming 120 rishi rows must stay intact");
      assert.equal(DALIUREN_12_GENERALS_DB.length, 12, "DaLiuRen 12 generals must stay intact");
      assert.equal(DALIUREN_9_METHODS_DB.length, 9, "DaLiuRen 9 methods must stay intact");
      assert.equal(XIEJI_12_JIANCHU_DB.length, 12, "Xieji 12 jianchu must stay intact");
      assert.equal(YANGZHAI_SANYAO_8_DB.length, 8, "Yangzhai sanyao 8 must stay intact");
      assert.ok(KB_MANIFEST.dbFileCount >= 108, "Audited lexicon modules must stay at or above 108 baseline");

      assert.equal(SANMING_CORE_PASSAGES_DB.length, 18, "Sanming core passages must be 18");
      assert.equal(DALIUREN_CANON_RULES_DB.length, 12, "Liuren daquan canon rules must be 12");
      assert.equal(BIFA_FU_CORE_DB.length, 12, "Bifa Fu core entries must be 12");
      assert.equal(QIMEN_YANYI_CORE_DB.length, 10, "Dunjia Yanyi core entries must be 10");
      assert.equal(YANBO_DIAOSOU_CORE_DB.length, 8, "Yanbo Diaosou core entries must be 8");
      assert.equal(XIEJI_CORE_PASSAGES_DB.length, 18, "Xieji core passages must be 18");

      for (const row of [
        ...SANMING_CORE_PASSAGES_DB,
        ...DALIUREN_CANON_RULES_DB,
        ...BIFA_FU_CORE_DB,
        ...QIMEN_YANYI_CORE_DB,
        ...YANBO_DIAOSOU_CORE_DB,
        ...XIEJI_CORE_PASSAGES_DB,
      ]) {
        assert.ok(row.citation.includes("《") && row.citation.includes("・"), `${row.ruleId} must cite book and juan`);
        assert.ok(row.classicalQuote.length >= 12, `${row.ruleId} must keep classical original text`);
        assert.ok(row.plainInterpretation.length >= 12, `${row.ruleId} must include plain interpretation`);
        assert.equal(/kanripo|github\.com|開源/i.test(`${row.citation}${row.classicalQuote}${row.plainInterpretation}`), false, `${row.ruleId} must not leak source-repo names`);
      }

      assert.ok(searchUnifiedKnowledge("用神不可損傷", 10).some((h) => h.id.startsWith("smth-")), "KB search must index 三命通會 core passages");
      assert.ok(searchUnifiedKnowledge("十干寄宮", 10).some((h) => h.id.startsWith("dlrq-")), "KB search must index 六壬大全 canon rules");
      assert.ok(searchUnifiedKnowledge("前後引從", 10).some((h) => h.id.startsWith("biff-")), "KB search must index 畢法賦");
      assert.ok(searchUnifiedKnowledge("青龍回首", 10).some((h) => h.id.startsWith("qmdy-")), "KB search must index 遁甲演義");
      assert.ok(searchUnifiedKnowledge("煙波釣叟", 10).some((h) => h.id.startsWith("ybds-")), "KB search must index 煙波釣叟");
      assert.ok(searchUnifiedKnowledge("歲德合", 10).some((h) => h.id.startsWith("xjbf-")), "KB search must index 協紀辨方書");
    }
    // --- 01.45 FengShui XuanKong Natal House Chart (9 Palaces × 3 Stars) & BaZhai Eight Mansions ---
    {
      const {
        calculateXuanKongHouseChart,
        calculateBaZhaiMansions,
        MOUNTAINS_24,
      } = await import("@/lib/engines/xuankongAndBazhaiEngine");

      assert.equal(MOUNTAINS_24.length, 24, "Must define all 24 mountains");
      const chart = calculateXuanKongHouseChart(9, "午");
      assert.equal(chart.palaces.length, 9, "XuanKong chart must compute all 9 LoShu palaces");
      assert.ok(["旺山旺向", "上山下水", "雙星會坐", "雙星會向"].includes(chart.formation));

      const bazhai = calculateBaZhaiMansions("坎");
      assert.equal(bazhai.sectors.length, 8, "BaZhai must map all 8 directional sectors");
      assert.equal(bazhai.sectors.filter((s) => s.isAuspicious).length, 4, "BaZhai must have exactly 4 auspicious stars");
    }
  });

  await test("01.10 Kangxi Nameology, Script Detection, Zero-Conflict & Naming Lexicon", async () => {
    // --- 01.6 Kangxi 5-Grid Nameology: real stroke lookup & SanCai classical luck ---
    {
      const { analyzeNameology } = await import("@/lib/engines/nameologyEngine");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const bazi = calculateBazi(sampleInput);
      const nm = analyzeNameology("陳宇軒", undefined, bazi.dayMaster.xiYong, bazi.dayMaster.jiShen, bazi.zodiac);
      assert.equal(nm.charBreakdown.length, 3, "Must analyze 3 characters for 陳宇軒");
      assert.ok(nm.baziMatchScore >= 0 && nm.baziMatchScore <= 100);
      assert.ok(Boolean(nm.sanCaiFlow?.classicalLuck), "Must include classical SanCai luck");
    }
    // --- 01.44 Expanded Kangxi DB (1500+ Verified Chars) & Name Phonetics / XiYong Recommendations ---
    {
      const { KANGXI_CHAR_DB } = await import("@/lib/data/kangxiAnd81DB");
      const { evaluateNamePhoneticsAndRecommendations } = await import("@/lib/engines/namePhoneticsEngine");

      assert.ok(Object.keys(KANGXI_CHAR_DB).length >= 1500, "KANGXI_CHAR_DB must exceed 1,500 verified characters");
      const ph = evaluateNamePhoneticsAndRecommendations("李品憲", ["木", "火"]);
      assert.equal(ph.chars.length, 3);
      assert.ok(ph.harmonyScore >= 60 && ph.harmonyScore <= 100);
      assert.equal(ph.recommendedChars.length, 2);
      assert.ok(ph.recommendedChars[0].chars.length >= 6, `Expected >= 6 recommended chars, got ${ph.recommendedChars[0].chars.length}`);
    }
    // --- 01.49 Nameology Zero-Conflict Audit: Disjoint Zodiac Radicals, 100% Simp->Trad DB Coverage, Exact 4-Pillar Sum & Zodiac-Safe Phonetics ---
    {
      const { KANGXI_CHAR_DB, SIMPLIFIED_TO_TRADITIONAL_NAME_MAP } = await import("@/lib/data/kangxiAnd81DB");
      const { ZODIAC_RADICAL_RULES, VERIFIED_ELEMENT_SAMPLES, SANCAI_125_DB } = await import("@/lib/data/nameologyDeepDB");
      const { analyzeNameology } = await import("@/lib/engines/nameologyEngine");
      const { evaluateNamePhoneticsAndRecommendations } = await import("@/lib/engines/namePhoneticsEngine");

      // 1. Zero overlap between goodChars and badChars across all 12 zodiacs
      for (const [z, rule] of Object.entries(ZODIAC_RADICAL_RULES)) {
        const goodSet = new Set(Array.from(rule.goodChars));
        const badSet = new Set(Array.from(rule.badChars));
        const overlap = [...goodSet].filter((c) => badSet.has(c));
        assert.equal(overlap.length, 0, `Zodiac ${z} must have zero good/bad overlap, found: ${overlap.join(",")}`);
      }

      // 2. 100% of SIMPLIFIED_TO_TRADITIONAL targets exist in KANGXI_CHAR_DB, zero identity maps, zero Traditional hijacks
      for (const [simp, trad] of Object.entries(SIMPLIFIED_TO_TRADITIONAL_NAME_MAP)) {
        assert.notEqual(simp, trad, `Useless identity mapping in SIMPLIFIED_TO_TRADITIONAL_NAME_MAP: ${simp}`);
        assert.ok(Boolean(KANGXI_CHAR_DB[trad]), `Target char ${trad} (from ${simp}) missing from KANGXI_CHAR_DB`);
        assert.equal(Boolean(KANGXI_CHAR_DB[simp]), false, `Standalone Traditional char ${simp} must not be hijacked by SIMPLIFIED_TO_TRADITIONAL_NAME_MAP`);
      }

      // 3. Canonical Kangxi stroke & element spot checks (standalone Traditional chars preserved)
      assert.deepEqual(KANGXI_CHAR_DB["杰"], [8, "木"]);
      assert.deepEqual(KANGXI_CHAR_DB["岩"], [8, "土"]);
      assert.deepEqual(KANGXI_CHAR_DB["筑"], [12, "木"]);
      assert.deepEqual(KANGXI_CHAR_DB["強"], [12, "木"]);
      assert.deepEqual(KANGXI_CHAR_DB["蓋"], [16, "木"]);
      assert.deepEqual(KANGXI_CHAR_DB["零"], [13, "水"]);
      assert.deepEqual(KANGXI_CHAR_DB["書"], [10, "金"]);

      // 4. Zero SanCai entry with a controlling clash may be labeled 上吉連生 / 大吉
      const CTRL = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
      for (const [k, v] of Object.entries(SANCAI_125_DB)) {
        const [a, b, c] = k;
        const hasClash = CTRL[a] === b || CTRL[b] === a || CTRL[b] === c || CTRL[c] === b;
        if (hasClash) {
          assert.notEqual(v.grade, "上吉連生", `SanCai ${k} has controlling clash and must not be labeled 上吉連生`);
          assert.notEqual(v.luck, "大吉", `SanCai ${k} has controlling clash and must not be labeled 大吉`);
        }
      }

      // 5. 4-pillar scoreBreakdown must sum identically to baziMatchScore (zero rounding/clamp discrepancy)
      for (const testName of ["周杰倫", "歐陽宇宸", "陳宇軒", "林明宇", "王書會"]) {
        const nm = analyzeNameology(testName, undefined, ["木", "火"], ["金", "水"], "鼠");
        const pillarSum = (nm.scoreBreakdown || []).reduce((acc, p) => acc + p.score, 0);
        assert.equal(nm.baziMatchScore, pillarSum, `4-pillar sum (${pillarSum}) must equal baziMatchScore (${nm.baziMatchScore}) for ${testName}`);
      }

      // 6. Verified element samples & zodiac-safe phonetics recommendations must match KANGXI_CHAR_DB & exclude zodiac badChars
      for (const [el, s] of Object.entries(VERIFIED_ELEMENT_SAMPLES)) {
        for (const ch of s.sampleChars) {
          assert.equal(KANGXI_CHAR_DB[ch]?.[1], el, `Sample ${ch} must match element ${el} in KANGXI_CHAR_DB`);
        }
      }
      const ratPh = evaluateNamePhoneticsAndRecommendations("陈宇宸", ["火", "木"], "鼠");
      assert.equal(ratPh.chars[0].toneNum, 2, "Simplified 陈 must normalize to 陳 (tone 2)");
      assert.equal(ratPh.chars[2].toneNum, 2, "宸 must have verified Mandarin tone 2");
      const ratBad = new Set(Array.from(ZODIAC_RADICAL_RULES["鼠"].badChars));
      for (const grp of ratPh.recommendedChars) {
        assert.ok(grp.chars.length >= 6, `Zodiac-filtered pool for ${grp.element} must provide at least 6 chars, got ${grp.chars.length}`);
        for (const item of grp.chars) {
          assert.equal(KANGXI_CHAR_DB[item.char]?.[1], grp.element, `Recommended ${item.char} must match ${grp.element}`);
          assert.equal(ratBad.has(item.char), false, `Recommended ${item.char} must not violate 鼠 zodiac taboo`);
        }
      }
    }
    // --- 01.50 Traditional vs Simplified Script Detection, Ambiguous Disambiguation & Corrected Semantic WuXing Audit ---
    {
      const { KANGXI_CHAR_DB, AMBIGUOUS_SIMPLIFIED_MAP } = await import("@/lib/data/kangxiAnd81DB");
      const { analyzeNameology } = await import("@/lib/engines/nameologyEngine");

      // 1. All AMBIGUOUS_SIMPLIFIED_MAP options must exist in KANGXI_CHAR_DB
      for (const [k, cfg] of Object.entries(AMBIGUOUS_SIMPLIFIED_MAP)) {
        assert.ok(Boolean(KANGXI_CHAR_DB[cfg.defaultInSimp]), `Default trad ${cfg.defaultInSimp} for ${k} must exist in KANGXI_CHAR_DB`);
        for (const opt of cfg.options) {
          assert.ok(Boolean(KANGXI_CHAR_DB[opt]), `Option ${opt} for ${k} must exist in KANGXI_CHAR_DB`);
        }
      }

      // 2. High-frequency Simplified surname 黄 must resolve cleanly to 黃 (12畫土)
      const huangSimp = analyzeNameology("黄志明", undefined, ["火", "土"], ["水"], "龍", { scriptMode: "auto" });
      assert.equal(huangSimp.detectedScript, "simplified");
      assert.equal(huangSimp.normalizedTraditionalName, "黃志明");
      assert.equal(huangSimp.charBreakdown[0].strokes, 12);
      assert.equal(huangSimp.charBreakdown[0].element, "土");

      // 3. Traditional 周杰倫 preserves 杰=8畫木 while Simplified 周杰伦 defaults 杰->傑(12畫木) & allows override back to 杰(8畫)
      const tradJay = analyzeNameology("周杰倫", undefined, ["木", "火"], ["水"], "馬", { scriptMode: "auto" });
      assert.equal(tradJay.detectedScript, "traditional");
      assert.equal(tradJay.charBreakdown[1].tradChar, "杰");
      assert.equal(tradJay.charBreakdown[1].strokes, 8);

      const simpJay = analyzeNameology("周杰伦", undefined, ["木", "火"], ["水"], "馬", { scriptMode: "auto" });
      assert.equal(simpJay.detectedScript, "simplified");
      assert.equal(simpJay.charBreakdown[1].tradChar, "傑");
      assert.equal(simpJay.charBreakdown[1].strokes, 12);
      assert.ok(simpJay.ambiguousChars?.some((a) => a.inputChar === "杰"));

      const simpJayOverride = analyzeNameology("周杰伦", undefined, ["木", "火"], ["水"], "馬", {
        scriptMode: "simplified",
        charOverrides: { 杰: "杰" },
      });
      assert.equal(simpJayOverride.charBreakdown[1].tradChar, "杰");
      assert.equal(simpJayOverride.charBreakdown[1].strokes, 8);

      // 4. Corrected semantic WuXing elements (eliminating phonetic-school contradictions)
      const expectedWuXing = {
        昌: "火", 星: "火", 時: "火", 暉: "火", 輝: "火", 紅: "火", 赤: "火", 馬: "火",
        梁: "木", 綠: "木", 青: "木", 翠: "木", 程: "木", 秀: "木", 萬: "木", 範: "木",
        冬: "水", 零: "水", 準: "水",
        田: "土", 界: "土", 石: "土", 碧: "土",
        劉: "金", 利: "金", 白: "金", 玉: "金", 琪: "金", 琳: "金",
      };
      for (const [ch, el] of Object.entries(expectedWuXing)) {
        assert.equal(KANGXI_CHAR_DB[ch]?.[1], el, `Character ${ch} must have semantic WuXing ${el}`);
      }

      // 5. Dual-axis elementDistribution must be present and cover all 5 elements
      assert.ok(Boolean(huangSimp.elementDistribution));
      const distTotal = Object.values(huangSimp.elementDistribution || {}).reduce((a, b) => a + b, 0);
      assert.ok(distTotal >= 98 && distTotal <= 102, `elementDistribution must sum near 100%, got ${distTotal}`);
    }
    // --- 01.53 Naming Lexicon DB & Dice Random Name Generator: Kangxi Alignment, Zodiac Filtering & Deterministic Batch Roll ---
    {
      const { KANGXI_CHAR_DB } = await import("@/lib/data/kangxiAnd81DB");
      const { ZODIAC_RADICAL_RULES } = await import("@/lib/data/nameologyDeepDB");
      const { NAMING_CHAR_LEXICON, CLASSICAL_NAME_PAIR_DB } = await import("@/lib/data/namingLexiconDB");
      const { rollDiceNameBatch } = await import("@/lib/engines/nameDiceEngine");

      assert.ok(Object.keys(KANGXI_CHAR_DB).length >= 1900, "KANGXI_CHAR_DB must exceed 1,900 verified characters");
      assert.ok(NAMING_CHAR_LEXICON.length >= 240, "NAMING_CHAR_LEXICON must contain >= 240 categorized characters");
      assert.ok(CLASSICAL_NAME_PAIR_DB.length >= 126, "CLASSICAL_NAME_PAIR_DB must contain >= 126 classical poetic pairs");

      // 100% Kangxi element consistency across lexicon & pairs
      for (const item of NAMING_CHAR_LEXICON) {
        assert.equal(KANGXI_CHAR_DB[item.char]?.[1], item.element, `Lexicon char ${item.char} must match KANGXI_CHAR_DB element ${item.element}`);
      }
      for (const p of CLASSICAL_NAME_PAIR_DB) {
        for (const ch of Array.from(p.pair)) {
          assert.ok(Boolean(KANGXI_CHAR_DB[ch]), `Classical pair ${p.pair} char ${ch} must exist in KANGXI_CHAR_DB`);
        }
      }

      // Deterministic seeded RNG test for smart & poetic modes
      let seed = 42;
      const seededRng = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };

      const batch = rollDiceNameBatch({
        surname: "林",
        xiYong: ["水", "木"],
        jiShen: ["火"],
        zodiac: "龍",
        gender: "male",
        style: "all",
        nameLength: 2,
        strategy: "smart",
        count: 6,
        rng: seededRng,
      });

      assert.equal(batch.suggestions.length, 6, "Dice roller must return 6 suggestions");
      const uniqueFullNames = new Set(batch.suggestions.map((s) => s.fullName));
      assert.equal(uniqueFullNames.size, 6, "All 6 rolled names must be distinct");

      const dragonBad = new Set(Array.from(ZODIAC_RADICAL_RULES["龍"].badChars));
      for (const s of batch.suggestions) {
        assert.ok(s.fullName.startsWith("林"), `Full name ${s.fullName} must start with surname 林`);
        assert.equal(Array.from(s.givenName).length, 2, `Given name ${s.givenName} must have 2 characters`);
        assert.ok(s.dieFace >= 1 && s.dieFace <= 6, "dieFace must be in 1..6");
        assert.ok(s.score >= 20 && s.score <= 100, "score must be in 20..100");
        for (const ch of Array.from(s.givenName)) {
          assert.equal(dragonBad.has(ch), false, `Zodiac-filtered rolled char ${ch} must not be in Dragon badChars`);
        }
      }

      // Corpus-locked poetic roll test (e.g., 詩經)
      const shijingBatch = rollDiceNameBatch({
        surname: "林",
        xiYong: ["木", "火"],
        jiShen: ["金"],
        zodiac: "兔",
        gender: "unisex",
        style: "all",
        corpus: "詩經",
        nameLength: 2,
        strategy: "poetic",
        count: 6,
        rng: seededRng,
      });
      assert.equal(shijingBatch.suggestions.length, 6, "Shijing corpus roll must return 6 suggestions");
      const shijingMatches = shijingBatch.suggestions.filter((s) => s.corpus === "詩經");
      assert.ok(shijingMatches.length >= 4, `Shijing corpus roll must prioritize 詩經 pairs, got ${shijingMatches.length}`);

      // Single-character poetic roll & exclusion check
      const singleBatch = rollDiceNameBatch({
        surname: "歐陽",
        xiYong: ["金", "水"],
        jiShen: ["木"],
        zodiac: "猴",
        gender: "female",
        style: "詩詞古風",
        nameLength: 1,
        strategy: "poetic",
        count: 4,
        excludeFullNames: ["歐陽靜"],
        rng: seededRng,
      });
      assert.equal(singleBatch.suggestions.length, 4);
      for (const s of singleBatch.suggestions) {
        assert.equal(Array.from(s.givenName).length, 1);
        assert.notEqual(s.fullName, "歐陽靜");
      }
    }
  });

  await test("01.11 Multi-System Compatibility (3-Lens, Anti-Boilerplate & Calibration)", async () => {
    // --- 01.22 GitHub 2026 Expansion: Qizheng Siyu, Astrocartography ACG, Historical DST/Boundary Guard, Yangzhai Gua & 3-System Compatibility ---
    {
      const { computeTrueSolarTime } = await import("@/lib/engines/trueSolarTime");
      const { runUnifiedAnalysis, calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
      const { evaluateYangzhaiGua } = await import("@/lib/engines/yangzhaiGuaEngine");

      // 1. Historical Taiwan DST (1979-08-15 in Taipei -> -60 min) + Shichen boundary guard
      const dstTest = computeTrueSolarTime("1979-08-15", "14:00", 121.56, 8);
      assert.equal(dstTest.dstApplied?.active, true, "Taiwan 1979 summer must trigger historical DST -60 min");
      assert.equal(dstTest.dstApplied?.offsetMin, -60, "Historical DST offset must be -60 min");

      const boundaryTest = computeTrueSolarTime("1992-08-15", "22:55", 120.0, 8);
      assert.equal(typeof boundaryTest.boundaryGuard?.minutesToEdge, "number", "Boundary guard must compute minutesToEdge");

      // 2. Qizheng Siyu (11 bodies: 7 luminaries + 4 shadow points) & Astrocartography ACG
      const res = await getUnified(sampleInput);
      assert.equal(res.natalChart.qizhengSiyu?.bodies.length, 11, "Qizheng Siyu must compute 7 luminaries + 4 shadow points");
      assert.ok(Boolean(res.natalChart.qizhengSiyu?.mingDuMansion), "Qizheng Siyu must compute MingDu 28-mansion");
      assert.equal(res.natalChart.astrocartography?.lines.length, 6, "Astrocartography must compute 6 planetary MC/IC lines");

      // 3. Yijing Yangzhai 64-Gua Role x Direction
      const yzExact = evaluateYangzhaiGua("qian", "qian");
      assert.equal(yzExact.hexagramName, "乾為天", "Father in NW must yield 乾為天");
      assert.equal(yzExact.status, "名位得正", "Matched role & direction must be 名位得正");

      // 4. 3-System Compatibility (BaZi + ZiWei Mutual SiHua + Western Synastry)
      const compat = calculateCompatibility(sampleInput, {
        ...sampleInput,
        name: "林雅婷",
        date: "1996-11-05",
        time: "21:15",
        gender: "female",
      });
      assert.ok((compat.ziweiMutualSiHua?.aToB.length ?? 0) >= 1, "Compatibility must compute ZiWei mutual SiHua A->B");
      assert.ok(Boolean(compat.westernSynastry?.summary), "Compatibility must compute Western Synastry summary");
      assert.ok(Boolean(compat.overallAdvice), "Compatibility must provide 3-system overallAdvice");
    }
    // --- 01.23 Compatibility Anti-Boilerplate Diversity & 15-Pair / 48-Palace / 10-Synastry DB Coverage ---
    {
      const { calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
      const {
        ELEMENT_PAIR_ARCHETYPES_DB,
        ZIWEI_FLYING_PALACE_DB,
        SYNASTRY_PAIR_DB,
      } = await import("@/lib/data/compatibilityNarrativeDB");

      assert.equal(Object.keys(ELEMENT_PAIR_ARCHETYPES_DB).length, 15, "Must cover all 15 unordered Five-Element pairs");
      const totalZiWeiEntries = Object.values(ZIWEI_FLYING_PALACE_DB).reduce(
        (sum, m) => sum + Object.keys(m).length,
        0
      );
      assert.equal(totalZiWeiEntries, 48, "Must cover all 4 SiHua x 12 palaces = 48 unique ZiWei flying readings");
      assert.equal(Object.keys(SYNASTRY_PAIR_DB).length, 28, "Must cover all 28 7-planet (Sun/Moon/Mercury/Venus/Mars/Jupiter/Saturn) Synastry pairs");

      const c1 = calculateCompatibility(sampleInput, {
        ...sampleInput,
        name: "對象一",
        date: "1994-05-18",
        time: "10:30",
        gender: "female",
      });
      const c2 = calculateCompatibility(sampleInput, {
        ...sampleInput,
        name: "對象二",
        date: "1989-12-03",
        time: "22:15",
        gender: "female",
      });

      assert.equal(c1.fiveDimensions?.length, 5, "Compatibility must compute 5 relationship dimensions");
      assert.equal(c1.deepPlaybook?.actionRules.length, 3, "Compatibility must generate 3 concrete action rules");
      assert.ok(Boolean(c1.archetype?.title && c1.archetype?.chemistryStory), "Compatibility must include archetype story");
      assert.ok((c1.ziweiMutualSiHua?.aToBEntries?.length ?? 0) >= 1, "Compatibility must emit structured ZiWei flying entries");
      assert.notEqual(
        c1.overallAdvice,
        c2.overallAdvice,
        "Different partner charts must produce distinct non-boilerplate overallAdvice"
      );
      assert.notEqual(
        c1.archetype?.title + "|" + (c1.ziweiMutualSiHua?.aToB[0] || ""),
        c2.archetype?.title + "|" + (c2.ziweiMutualSiHua?.aToB[0] || ""),
        "Different partner charts must not emit identical archetype + ZiWei flying prose"
      );
    }
    // --- 01.25 Compatibility 3-Lens Differentiation (All vs Romance vs Business), 10-Stem & East-West Dialectics ---
    {
      const { calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
      const {
        DAY_MASTER_RELATION_TRAITS_DB,
        lookupDayBranchInteraction,
      } = await import("@/lib/data/compatibilityNarrativeDB");

      assert.equal(Object.keys(DAY_MASTER_RELATION_TRAITS_DB).length, 10, "Must cover all 10 Heavenly Stems");
      assert.equal(lookupDayBranchInteraction("子", "丑").type, "六合", "子丑 must resolve to 六合");
      assert.equal(lookupDayBranchInteraction("子", "午").type, "六沖", "子午 must resolve to 六沖");
      assert.equal(lookupDayBranchInteraction("申", "子").type, "三合", "申子 must resolve to 三合");

      const res = calculateCompatibility(sampleInput, {
        ...sampleInput,
        name: "合夥與伴侶測試對象",
        date: "1994-05-18",
        time: "10:30",
        gender: "female",
      });

      assert.ok(Boolean(res.lensProfiles?.all && res.lensProfiles?.romance && res.lensProfiles?.business), "Must emit all 3 lens profiles");
      const { all, romance, business } = res.lensProfiles;

      assert.notEqual(romance.headline, business.headline, "Romance and Business lenses must have distinct headlines");
      assert.notEqual(romance.narrative, business.narrative, "Romance and Business lenses must have distinct narratives");
      assert.notEqual(romance.roleSplit.aRole, business.roleSplit.aRole, "Romance and Business lenses must have distinct role splits");
      assert.notEqual(romance.cards[0].title, business.cards[0].title, "Romance and Business lenses must render distinct playbook cards");
      assert.notEqual(romance.actionRules.join("|"), business.actionRules.join("|"), "Romance and Business lenses must generate distinct action rules");
      assert.notEqual(romance.summaryVerdict, business.summaryVerdict, "Romance and Business lenses must emit distinct summary verdicts");
      assert.notEqual(all.priorityDimensionIds.join(","), business.priorityDimensionIds.join(","), "Business lens must reprioritize career & wealth dimensions");

      assert.ok(Boolean(res.eastWestSynthesis?.convergence && res.eastWestSynthesis?.contradictionGrowth), "Must emit East-West convergence and contradiction growth synthesis");
    }
    // --- 01.26 Compatibility Score Calibration Audit: Honest Low-Score Spread (<58) vs High-Score Spread (>=75) ---
    {
      const { calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
      const base = {
        name: "校準甲",
        date: "1990-06-15",
        time: "12:00",
        gender: "male",
        longitude: 121.56,
        latitude: 25.03,
        timezoneOffset: 8,
      };
      const lowSample = calculateCompatibility(base, {
        ...base,
        name: "張力校準乙",
        date: "1986-03-14",
        time: "11:30",
        gender: "female",
      });
      const highSample = calculateCompatibility(base, {
        ...base,
        name: "契合校準乙",
        date: "2002-09-25",
        time: "20:30",
        gender: "female",
      });

      assert.ok(lowSample.score < 58, `Clashing/JiShen pair must score <58 (got ${lowSample.score})`);
      assert.equal(lowSample.grade, "需多體諒", "Score <58 must classify as 需多體諒");
      assert.ok(highSample.score >= 75, `Harmonious complementary pair must score >=75 (got ${highSample.score})`);
      assert.ok(highSample.score - lowSample.score >= 35, "Score spread between low and high pairs must be >=35 points");
    }
  });

  await test("01.12 Unified 10-System Cross-Verification, K-Line, AI Pack, MCP & Mascot", async () => {
    // --- 01.10 Unified 10-System Analysis (6x10 matrix, 100% zero-conflict audit, unknown-time degradation & zero '。。') ---
    {
      const { runUnifiedAnalysis, calculateCompatibility, calculateAuspiciousDays } = await import(
        "@/lib/engines/multiSystemEngine"
      );
      const full = await getUnified(sampleInput);
      assert.equal(full.crossVerification.dimensions.length, 6, "Must evaluate 6 life dimensions");
      assert.equal(full.crossVerification.systemSummaries?.length, 10, "Must aggregate 10 systems");
      assert.equal(
        full.crossVerification.consistencyAudit?.passedCount,
        full.crossVerification.consistencyAudit?.totalChecks,
        "Consistency audit must pass 100%"
      );
      assert.equal(full.personalProfile.topics.length, 6, "Must generate all 6 personal dossier topics");
      assert.ok(!JSON.stringify(full.personalProfile).includes("。。"), "Personal dossier must have zero double periods (。。)");

      const degraded = runUnifiedAnalysis(unknownTimeInput);
      assert.ok(Boolean(degraded.meta.unknownTimeNotice), "Unknown birth time must emit unknownTimeNotice");
      assert.ok(
        Boolean(degraded.crossVerification.timePrecisionNotice) || Boolean(degraded.meta.unknownTimeNotice),
        "Unknown birth time must propagate degradation notice"
      );

      const compat = calculateCompatibility(sampleInput, unknownTimeInput);
      assert.ok(compat.score >= 0 && compat.score <= 100);
      const timing = calculateAuspiciousDays("2026-12-06", full.bazi.dayMaster.xiYong, full.bazi.dayMaster.jiShen, 7);
      assert.equal(timing.length, 7, "Must compute 7 auspicious timing days");
    }
    // --- 01.16 Cross-Chart Anti-Boilerplate Audit: Astro 48 Lots, Personal 6 Topics, Cross-Verification & Master Overview ---
    {
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const { buildAstroDeepAnalysis } = await import("@/lib/engines/astroDeepAnalysisEngine");

      const chartA = runUnifiedAnalysis({
        ...sampleInput,
        name: "林承翰",
        date: "1992-08-18",
        time: "09:32",
        gender: "male",
      });
      const chartB = runUnifiedAnalysis({
        ...sampleInput,
        name: "周書妍",
        date: "1988-03-04",
        time: "21:40",
        gender: "female",
      });

      // 1. Astro 4 Arabic Lots & Chart Ruler must differ across different birth charts (zero generic Lot copy!)
      const astroA = buildAstroDeepAnalysis(chartA.natalChart, 34);
      const astroB = buildAstroDeepAnalysis(chartB.natalChart, 38);
      assert.notEqual(astroA.chartRuler.summary, astroB.chartRuler.summary, "Chart Ruler summary must be house-specific");
      const distinctLotDiffs = astroA.lots.filter((l, i) => l.meaning !== astroB.lots[i].meaning).length;
      assert.ok(distinctLotDiffs >= 3, "At least 3/4 Arabic Lots must have distinct house/sign interpretations across different charts");

      // 2. Personal Profile 6 topics must NOT reuse static hardcoded pros/cons!
      for (let i = 0; i < 6; i++) {
        assert.notEqual(
          chartA.personalProfile.topics[i].pros,
          chartB.personalProfile.topics[i].pros,
          `Personal topic ${chartA.personalProfile.topics[i].key} pros must be chart-specific, not static boilerplate`
        );
        assert.notEqual(
          chartA.personalProfile.topics[i].cons,
          chartB.personalProfile.topics[i].cons,
          `Personal topic ${chartA.personalProfile.topics[i].key} cons must be chart-specific, not static boilerplate`
        );
      }

      // 3. Cross-Verification counterEvidence must cite real lowest-scoring system votes (zero static boilerplate!)
      for (const dim of chartA.crossVerification.dimensions) {
        assert.ok(
          Boolean(dim.counterEvidence && dim.counterEvidence.length >= 20 && /\d+分/.test(dim.counterEvidence)),
          `Cross dim ${dim.dimension} must cite live counter-evidence with real system score`
        );
      }
      const distinctCounter = chartA.crossVerification.dimensions.filter(
        (d, i) => d.counterEvidence !== chartB.crossVerification.dimensions[i].counterEvidence
      ).length;
      assert.ok(distinctCounter >= 5, "At least 5/6 Cross-Verification counterEvidence strings must differ across charts");

      // 4. Master Overview Chapters 3 & 4 brightSide/hardTruth must be chart-specific
      assert.notEqual(
        chartA.masterSynthesis.chapters[2].hardTruth,
        chartB.masterSynthesis.chapters[2].hardTruth,
        "Overview Chapter 3 hardTruth must be chart-specific"
      );
      assert.notEqual(
        chartA.masterSynthesis.chapters[3].hardTruth,
        chartB.masterSynthesis.chapters[3].hardTruth,
        "Overview Chapter 4 hardTruth must be chart-specific"
      );
    }
    // --- 01.19 Ten-System Cross-Verification v2.0: 6D East-West Dim Sync, Dispersion, Plain Advice, Consensus Alignment & Directives ---
    {
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const res = await getUnified(sampleInput);
      const cv = res.crossVerification;

      assert.equal(cv.algorithmVersion, "v2.1-east-west-dialectics", "Cross-Verification must report algorithmVersion v2.1-east-west-dialectics");
      assert.ok(
        typeof cv.eastWestDimSyncScore === "number" && cv.eastWestDimSyncScore >= 38 && cv.eastWestDimSyncScore <= 99,
        "eastWestDimSyncScore must be computed in [38, 99]"
      );

      for (const dim of cv.dimensions) {
        assert.ok(typeof dim.dispersion === "number" && dim.dispersion >= 0, `Dimension ${dim.dimension} must compute non-negative dispersion`);
        assert.ok(Boolean(dim.plainActionAdvice && dim.plainActionAdvice.length >= 16), `Dimension ${dim.dimension} must include concrete plainActionAdvice`);
        assert.ok(Boolean(dim.strongestVoice), `Dimension ${dim.dimension} must identify strongestVoice`);
        assert.ok(Boolean(dim.sharpestDissent), `Dimension ${dim.dimension} must identify sharpestDissent`);
      }

      assert.equal(cv.systemSummaries?.length, 10, "Must provide 10 system summaries");
      for (const sys of cv.systemSummaries || []) {
        assert.ok(
          typeof sys.consensusAlignment === "number" && sys.consensusAlignment >= 40 && sys.consensusAlignment <= 100,
          `System ${sys.name} must compute consensusAlignment in [40, 100]`
        );
      }

      assert.equal(cv.smartArbitration?.actionDirectives?.length, 3, "smartArbitration must provide exactly 3 concrete actionDirectives");
      assert.ok(Boolean(cv.smartArbitration?.divergenceSummary && cv.smartArbitration.divergenceSummary.length >= 12), "smartArbitration must include divergenceSummary");
    }
    // --- 01.21 User-Oriented Ten-System Life Synthesis & Vernacular Text Diversity Across Distinct Charts ---
    {
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const chartA = await getUnified(sampleInput);
      const chartB = runUnifiedAnalysis({
        ...sampleInput,
        name: "林雅婷",
        date: "1996-11-05",
        time: "21:15",
        gender: "female",
      });

      const synA = chartA.crossVerification.userLifeSynthesis;
      const synB = chartB.crossVerification.userLifeSynthesis;
      assert.ok(Boolean(synA && synB), "Both charts must generate userLifeSynthesis");
      assert.ok(synA.coreEdge.length >= 40 && synA.wealthAndCareerPlaybook.length >= 40, "Synthesis sections must have rich plain-language prose");
      assert.equal(synA.quickCheckpoints.length, 4, "Must provide 4 actionable quickCheckpoints");
      assert.notEqual(synA.coreEdge, synB.coreEdge, "coreEdge must differ across distinct charts (zero boilerplate)");
      assert.notEqual(synA.annualRhythmAndWellness, synB.annualRhythmAndWellness, "annualRhythmAndWellness must differ across distinct charts");
      assert.notEqual(
        chartA.crossVerification.executiveSummary,
        chartB.crossVerification.executiveSummary,
        "Cross-verification executiveSummary must vary across distinct charts"
      );
    }
    // --- 01.27 Engine Architecture v3.4: Deterministic LRU Cache & 12-Chart Narrative Diversity Audit ---
    {
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const { DeterministicAnalysisCache } = await import("@/lib/engines/analysisCache");
      const { STEM_DOMAIN_PLAYBOOK_DB } = await import("@/lib/data/personalPlaybookDB");

      assert.equal(Object.keys(STEM_DOMAIN_PLAYBOOK_DB).length, 10, "personalPlaybookDB must cover all 10 Heavenly Stems");

      const charts = [
        { name: "甲子男", date: "1984-02-15", time: "06:30", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03 },
        { name: "乙丑女", date: "1985-05-22", time: "14:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
        { name: "丙寅男", date: "1986-08-09", time: "11:45", gender: "male", city: "高雄", longitude: 120.30, latitude: 22.62 },
        { name: "丁卯女", date: "1987-11-03", time: "21:20", gender: "female", city: "台中", longitude: 120.67, latitude: 24.14 },
        { name: "戊辰男", date: "1988-03-28", time: "08:05", gender: "male", city: "香港", longitude: 114.17, latitude: 22.32 },
        { name: "己巳女", date: "1989-07-14", time: "16:40", gender: "female", city: "東京", longitude: 139.69, latitude: 35.69 },
        { name: "庚午男", date: "1990-01-19", time: "03:10", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03 },
        { name: "辛未女", date: "1991-09-25", time: "19:50", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
        { name: "壬申男", date: "1992-12-07", time: "00:45", gender: "male", city: "新加坡", longitude: 103.82, latitude: 1.35 },
        { name: "癸酉女", date: "1993-04-11", time: "12:30", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
        { name: "甲戌男", date: "1994-06-30", time: "09:15", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03 },
        { name: "乙亥女", date: "1995-10-18", time: "23:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03 },
      ];

      // Verify LRU cache MISS -> HIT determinism & bounded eviction
      const cache = new DeterministicAnalysisCache(8, 60_000);
      const first = cache.getOrCompute({ ...charts[0], targetYear: 2026 }, runUnifiedAnalysis);
      const second = cache.getOrCompute({ ...charts[0], targetYear: 2026 }, runUnifiedAnalysis);
      assert.equal(first.cacheStatus, "MISS", "First compute must be a cache MISS");
      assert.equal(second.cacheStatus, "HIT", "Second identical compute must be a cache HIT");
      assert.equal(first.result.masterSynthesis.overallScore, second.result.masterSynthesis.overallScore, "Cached output must match computed output");

      const results = charts.map((c) => cache.getOrCompute({ ...c, targetYear: 2026 }, runUnifiedAnalysis).result);
      assert.ok(cache.getStats().size <= 8, "LRU cache must enforce maxEntries bound");

      // Verify dramatic diversity upgrade across all 6 personalProfile topics
      for (const key of ["personality", "career", "wealth", "love", "health", "social"]) {
        const verdicts = new Set(results.map((r) => r.personalProfile.topics.find((t) => t.key === key)?.verdict));
        const tips = new Set(results.map((r) => r.personalProfile.topics.find((t) => t.key === key)?.actionTips?.[0]));
        const flags = new Set(results.map((r) => r.personalProfile.topics.find((t) => t.key === key)?.redFlags?.[0]));
        assert.ok(verdicts.size >= 10, `personal.${key}.verdict diversity must be >= 10/12 (got ${verdicts.size})`);
        assert.ok(tips.size >= 10, `personal.${key}.actionTips[0] diversity must be >= 10/12 (got ${tips.size})`);
        assert.ok(flags.size >= 10, `personal.${key}.redFlags[0] diversity must be >= 10/12 (got ${flags.size})`);
      }

      // Verify cross-verification plainActionAdvice diversity across all 6 dimensions
      for (let i = 0; i < 6; i++) {
        const advices = new Set(results.map((r) => r.crossVerification.dimensions[i]?.plainActionAdvice));
        assert.ok(
          advices.size >= 10,
          `crossVerification.dimensions[${i}].plainActionAdvice diversity must be >= 10/12 (got ${advices.size})`
        );
      }
    }
    // --- 01.42 Fortune K-Line Quantitative Indicator Engine (MA5/MA10, Golden Cross & Max Drawdown) ---
    {
      const { analyzeFortuneKLine } = await import("@/lib/engines/klineQuantEngine");

      const mockSeries = Array.from({ length: 20 }, (_, i) => {
        const close = 50 + Math.round(Math.sin(i / 2.5) * 25);
        return {
          year: 2015 + i,
          age: 25 + i,
          ganZhi: "丙午",
          daYun: "甲寅",
          open: close - 3,
          close,
          high: close + 6,
          low: close - 6,
          trend: close >= 50 ? "bull" : "bear",
          tags: [],
          highlight: "測試",
        };
      });
      const q = analyzeFortuneKLine(mockSeries);
      assert.equal(q.ma5.length, 20);
      assert.equal(q.ma10.length, 20);
      assert.equal(q.ma5[3], null);
      assert.ok(typeof q.ma5[4] === "number");
      assert.equal(q.topGoldenYears.length, 3);
      assert.equal(q.topDefenseYears.length, 3);
      assert.ok(q.signals.length >= 2);
    }
    // --- 01.47 AI-Ready Structured Chart Context Pack (Markdown + JSON Prompt Bundle) ---
    {
      const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
      const { buildAiPromptBundle } = await import("@/lib/engines/aiChartExportEngine");

      const res = await getUnified(sampleInput);
      const bundle = buildAiPromptBundle(res, "緣主", "all");
      assert.ok(bundle.markdownPrompt.includes("GENSHU · 玄樞"), "Markdown bundle must include studio header");
      const jsonStr = JSON.stringify(bundle.structuredJson);
      assert.ok(jsonStr.includes('"bazi"') && jsonStr.includes('"ziwei"'), "JSON bundle must carry structured system blocks");
      assert.ok(
        bundle.markdownPrompt.includes("條件式三階段結構化推理協議") &&
          bundle.markdownPrompt.includes("衝突定級") &&
          bundle.markdownPrompt.includes("應象映射"),
        "AI Export Markdown must embed BaziQA Conditional 3-Stage SRP protocol"
      );
      assert.ok(jsonStr.includes('"conflictSeverity"'), "JSON bundle must include pre-graded conflictSeverity");
      assert.ok(jsonStr.includes('"annualTransitCollisions"'), "JSON bundle must include query-filtered annualTransitCollisions");
      assert.ok(
        bundle.markdownPrompt.includes("流年 × 原局逐柱碰撞事實層"),
        "AI Export Markdown must include strictly separated +rel. Transit×Natal collision block"
      );
      // Verify Three-Convention Time Variance audit on a boundary-crossing birth (Hong Kong 114.17E -> -23.3m lon + 14.7m EoT = -8.6m net offset at 01:05 crosses 丑->早子)
      const { computeTrueSolarTime } = await import("@/lib/engines/trueSolarTime");
      const boundaryTst = computeTrueSolarTime("1991-10-18", "01:05", 114.17, 8, 22.32);
      assert.equal(boundaryTst.conventionVariance?.hourPillarVaries, true, "Boundary-crossing birth must flag hourPillarVaries=true");

      // v12.37: Verify combined BaZi + ZiWei thick-chart pack (v2.2), palace-specific ZiWei self-hua & 3-layer overlay, and BaZi luck drilldown
      assert.ok(jsonStr.includes('"genshu-ai-chart-pack/v2.4"'), "AI Export schema must be genshu-ai-chart-pack/v2.4");
      assert.ok(jsonStr.includes('"dayMasterDamping"'), "AI Export JSON must include dayMasterDamping profile");
      assert.ok(bundle.markdownPrompt.includes("日主阻尼校準"), "AI Export Markdown must include Day-Master Damping guidance");
      assert.equal(bundle.markdownPrompt.includes("[object Object]"), false, "AI Export Markdown must never emit [object Object]");

      // v12.39: Verify deterministic Zero-LLM multi-year event activation & Day-Master pressure damping
      const { computeDayMasterDampingProfile, evaluateMultiYearEventSignals, evaluateEventGivenYearZScores } = await import("@/lib/engines/baziMultiYearEventEngine");
      const damping = computeDayMasterDampingProfile(res);
      assert.ok(damping.dampingFactor >= 0.72 && damping.dampingFactor <= 1.0, "dampingFactor must stay in [0.72, 1.00]");
      assert.equal(damping.tierWeights.tier1Chassis, 0.65, "Tier 1 chassis weight must be 0.65");
      assert.equal(damping.tierWeights.tier2CrossCheck, 0.25, "Tier 2 cross-check weight must be 0.25");
      assert.equal(damping.tierWeights.tier3AuxiliaryCap, 0.10, "Tier 3 auxiliary cap must be 0.10");

      const multiYear = evaluateMultiYearEventSignals(res, [2024, 2025, 2026]);
      assert.equal(multiYear.rows.length, 3, "Multi-year evaluator must return 3 year rows");
      assert.ok(Boolean(multiYear.topActivatedYear && [2024, 2025, 2026].includes(multiYear.topActivatedYear.year)), "topActivatedYear must be one of candidateYears");
      for (const yr of multiYear.rows) {
        assert.ok(yr.eventActivationScore >= 0 && yr.eventActivationScore <= 100, "eventActivationScore must be in 0..100");
      }
      const multiBundle = buildAiPromptBundle(res, "緣主", "all", { candidateYears: [2024, 2025, 2026], includeExtendedEngines: true });
      assert.ok(multiBundle.markdownPrompt.includes("多年份確定性流年碰撞"), "Multi-year AI Export must include multi-year collision matrix");
      assert.equal(multiBundle.markdownPrompt.includes("[object Object]"), false, "Multi-year extended AI Export must never emit [object Object]");

      // v12.40: Verify plain-language digest, 4 jargon translations, radar plainReason & 3-year eventActivationScore
      const digest = res.masterSynthesis.plainLanguageDigest;
      assert.ok(Boolean(digest), "masterSynthesis must include plainLanguageDigest");
      assert.ok(digest.oneLineWhoYouAre.length > 20, "oneLineWhoYouAre must be a complete plain-language portrait");
      assert.equal(digest.jargonTranslations.length, 4, "jargonTranslations must cover all 4 core terms");
      assert.ok(res.masterSynthesis.radarAxes.every((ax) => Boolean(ax.plainReason && ax.plainReason.length > 15)), "Every radar axis must include plainReason");
      const rm = res.masterSynthesis.proStrategicDossier?.threeYearRoadmap || [];
      assert.equal(rm.length, 3, "threeYearRoadmap must have 3 years");
      assert.ok(rm.every((yr) => typeof yr.eventActivationScore === "number" && yr.eventActivationScore >= 18 && yr.eventActivationScore <= 98 && Boolean(yr.plainYearStory)), "Each roadmap year must carry eventActivationScore and plainYearStory");
      assert.equal(res.masterSynthesis.plainTextBrief.includes("。。"), false, "plainTextBrief must not contain double periods");

      // v12.41: Verify BaziQA 2022–2026 real-life calibration engine (event-given-year domains, early-life origin, element stress & marriage 4-quadrant)
      const rlc = res.masterSynthesis.realLifeCalibration;
      assert.ok(Boolean(rlc), "masterSynthesis must include realLifeCalibration");
      assert.equal(rlc.topTriggeredDomains.length, 3, "topTriggeredDomains must return top 3 ranked domains");
      assert.equal(rlc.allDomains.length, 5, "allDomains must score all 5 real-life domains");
      assert.ok(rlc.allDomains[0].score >= rlc.allDomains[4].score, "allDomains must be sorted descending by score");
      assert.ok(["務實互助型", "獨立晚婚型", "現實磨合型", "高張力分合防線"].includes(rlc.marriageReality.quadrant), "Invalid marriage quadrant");
      assert.ok(["高", "中", "低"].includes(rlc.elementStress.stressLevel), "Invalid element stress level");
      assert.ok(rlc.earlyOrigin.learningPlainSummary.length > 20, "earlyOrigin learning summary must be substantive");
      // v12.47: Verify Earthly-Branch zhiMainTenGod, chart-specific domainZScores & 12D lifeEvidenceScores
      assert.ok(Boolean(multiYear.rows[0].zhiMainTenGod && typeof multiYear.rows[0].domainZScores.marriage === "number"), "Multi-year rows must include zhiMainTenGod and domainZScores");
      const egyRow = evaluateEventGivenYearZScores(res, 2026);
      assert.ok(Boolean(egyRow && typeof egyRow.domainZScores.healthLegalCrisis === "number"), "evaluateEventGivenYearZScores must return chart-normalized domainZScores");
      assert.ok(Boolean(rlc.lifeBaselineProfile?.lifeEvidenceScores && typeof rlc.lifeBaselineProfile.lifeEvidenceScores.wealthCapacity === "number"), "realLifeCalibration must expose 12D lifeEvidenceScores");

      // v12.42: Verify Anti-Drama baseline flag, Tier 1 十二長生/旬空 export, and HK 1941–1945 wartime DST
      assert.equal(typeof rlc.isCalmBaselineYear, "boolean", "realLifeCalibration must expose isCalmBaselineYear");
      assert.ok(rlc.antiDramaNote.length > 20, "realLifeCalibration must expose antiDramaNote");
      assert.ok(bundle.markdownPrompt.includes("十二長生與旬空"), "AI Export Markdown must include 十二長生與旬空");
      assert.ok(bundle.markdownPrompt.includes("平淡現實基準線"), "AI Export Markdown must include Anti-Drama Guardrail");
      const { detectHistoricalDst } = await import("@/lib/engines/trueSolarTime");
      const hk1943 = detectHistoricalDst(1943, 8, 15, 114.17, 8, 22.32);
      assert.equal(hk1943.active, true, "Hong Kong 1943 wartime UTC+9/DST must be active");
      assert.equal(hk1943.offsetMin, -60, "Hong Kong 1943 wartime offset must be -60 min");

      // v12.43: Verify dual-shichen ZiWei MingGong comparison (Clock vs True Solar) & dual-polarity Five-Element constitution prompt
      assert.ok(bundle.markdownPrompt.includes("五行失衡雙向體質提示（非醫療）"), "AI Export Markdown must include dual-polarity Five-Element constitution hint");
      assert.ok(jsonStr.includes('"realLifeCalibrationSummary"'), "AI Export JSON must include realLifeCalibrationSummary");
      const sgCross = runUnifiedAnalysis({
        date: "1993-04-08",
        time: "23:34",
        gender: "male",
        longitude: 103.82,
        latitude: 1.35,
        timezoneOffset: 8,
        targetYear: 2025,
      });
      const sgBundle = buildAiPromptBundle(sgCross, "CrossTest", "all", { includeExtendedEngines: false });
      assert.ok(sgBundle.markdownPrompt.includes("紫微雙時辰對照（鐘錶時 vs 真太陽時）"), "Cross-shichen chart must emit dual ZiWei MingGong comparison");
      assert.ok(Boolean(sgBundle.structuredJson.ziwei?.alternateClockZiWei), "Cross-shichen JSON must include ziwei.alternateClockZiWei");
      const hkImbal = runUnifiedAnalysis({
        date: "1956-09-03",
        time: "18:00",
        gender: "male",
        longitude: 114.17,
        latitude: 22.32,
        timezoneOffset: 8,
        targetYear: 2026,
      });
      assert.ok(hkImbal.masterSynthesis.realLifeCalibration.elementStress.wellnessPlainAdvice.includes("過旺主耗") && hkImbal.masterSynthesis.realLifeCalibration.elementStress.wellnessPlainAdvice.includes("偏枯受克"), "Imbalanced chart must output dual-polarity excess + deficiency constitution guidance");
      assert.ok(bundle.markdownPrompt.includes("紫微核心六宮三方四正會照"), "AI Export must include ZiWei tri-square thick layer");
      assert.ok(bundle.markdownPrompt.includes("紫微本命 × 大限 × 流年疊宮四化交會"), "AI Export must include ZiWei 3-layer SiHua overlay");
      const { analyzeZiWeiFlyingStarMaster } = await import("@/lib/engines/ziweiFlyingStarMasterEngine");
      const zwMaster = analyzeZiWeiFlyingStarMaster(res.ziwei);
      assert.equal(zwMaster.triSquareLines.length, 6, "ZiWei thick-chart must output 6 core palace tri-square lines");
      assert.ok(zwMaster.decadalOverlayNote.length > 10, "ZiWei must emit decadal/annual overlay定位 note");
      const selfHuaAll = [...zwMaster.outwardSelfHua, ...zwMaster.inwardSelfHua];
      if (selfHuaAll.length >= 2) {
        assert.ok(new Set(selfHuaAll.map((x) => x.reading)).size >= 2, "ZiWei self-hua readings must be palace-specific, not generic boilerplate");
      }
      assert.equal(zwMaster.hiddenPartners.length, 12, "ZiWei flying master must compute hidden partners for all 12 palaces");
      assert.equal(zwMaster.twoHopChains.length, 12, "ZiWei flying master must compute 2-hop Lu-to-Ji / Ji-to-Ji chains for all 12 palaces");
      assert.ok(
        zwMaster.twoHopChains.every((c) => c.luToJi && c.luToJi.steps.length >= 1 && c.jiToJi && c.jiToJi.steps.length >= 1),
        "Every palace must emit valid 2-hop flying-star steps"
      );

      // Verify XingXingFu 26-star DB & XuanWei 24-rule DB + hidden-partner symmetry + zero banned words
      const { ZIWEI_XINGXINGFU_26_DB, buildPalaceXingXingFuBrief } = await import("@/lib/data/ziweiXingXingFuDB");
      const {
        HIDDEN_BRANCH_PARTNER,
        ZIWEI_XUANWEI_24_DB,
        matchZiWeiXuanWeiCanons,
      } = await import("@/lib/data/ziweiXuanWeiCanonDB");
      const { synthesizePalaceReading } = await import("@/lib/data/ziweiSynthesisDB");

      assert.equal(Object.keys(ZIWEI_XINGXINGFU_26_DB).length, 26, "ZIWEI_XINGXINGFU_26_DB must cover 14 major + 6 benefic + 6 malefic stars");
      for (const entry of Object.values(ZIWEI_XINGXINGFU_26_DB)) {
        const joined = `${entry.originalVerse}${entry.presenceAura}${entry.innerMindset}${entry.templeVsDimShift}${entry.modernSocialEdge}`;
        assert.ok(!["必然破產", "注定離婚", "必死無疑", "命中注定失敗", "無解絕路"].some((bad) => joined.includes(bad)), `XingXingFu ${entry.starName} must stay free of fear-mongering threats`);
      }
      const xxfBrief = buildPalaceXingXingFuBrief(res.ziwei.palaces[0]);
      assert.ok(xxfBrief && xxfBrief.auraSummary.length > 10, "buildPalaceXingXingFuBrief must return a rich profile");

      assert.equal(ZIWEI_XUANWEI_24_DB.length, 24, "ZIWEI_XUANWEI_24_DB must contain 24 classical rules (XW-01..XW-24)");
      for (const [b, p] of Object.entries(HIDDEN_BRANCH_PARTNER)) {
        assert.equal(HIDDEN_BRANCH_PARTNER[p], b, `Hidden partner mapping must be symmetric for ${b}<->${p}`);
      }
      for (const rule of ZIWEI_XUANWEI_24_DB) {
        const joined = `${rule.originalVerse}${rule.plainReadings.join("")}${rule.modernAction}`;
        assert.ok(!["必然破產", "注定離婚", "必死無疑", "命中注定失敗", "無解絕路"].some((bad) => joined.includes(bad)), `XuanWei ${rule.ruleId} must stay free of fear-mongering threats`);
      }
      const xwHits = matchZiWeiXuanWeiCanons(res.ziwei.palaces);
      assert.ok(Array.isArray(xwHits) && xwHits.every((h) => h.plainReading.length > 10), "matchZiWeiXuanWeiCanons must return valid matched items");

      const synthAll = res.ziwei.palaces.map((_, i) => synthesizePalaceReading(res.ziwei.palaces, i));
      assert.equal(new Set(synthAll.map((s) => s.plainSummary)).size, 12, "All 12 palaces must emit distinct upgraded plainSummary prose");
      assert.ok(synthAll.every((s) => Boolean(s.hiddenPartner)), "All 12 synthesized palaces must carry hiddenPartner metadata");
      assert.ok(synthAll.every((s) => !/。[，；、]/.test(s.plainSummary)), "Synthesized palace prose must have zero broken punctuation joins");
      const { buildDaYunDrilldown } = await import("@/lib/engines/baziLuckDrilldownEngine");
      if (res.bazi.daYun.length > 0) {
        const drill = buildDaYunDrilldown(res.bazi, res.bazi.daYun[0]);
        assert.ok(drill.length >= 1 && drill[0].months.length === 12, "BaZi luck drilldown must emit 12 LiuYue months");
        assert.ok(new Set(drill[0].months.map((m) => m.focus)).size >= 6, "LiuYue Ten-God focus narratives must vary across months & favorability");
      }
    }
    // --- 01.54 Classical Canons Expansion (Lanjiang/Yuzhao 24, Doushu Guji 20, Firmicus/Ptolemy/Lilly 18) & Narrative Diversity Bank ---
    {
      const { BAZI_LANJIANG_YUZHAO_24_DB, lookupLanjiangYuzhaoCanons } = await import("@/lib/data/baziLanjiangYuzhaoCanonDB");
      const { ZIWEI_DOUSHU_GUJI_20_DB, lookupDoushuGujiCanons } = await import("@/lib/data/ziweiDoushuGujiCanonDB");
      const { ASTRO_FIRMICUS_MANILIUS_18_DB, lookupFirmicusManiliusCanons } = await import("@/lib/data/astroFirmicusManiliusCanonDB");
      const {
        BAZI_MECHANISM_OPENINGS,
        BAZI_MECHANISM_CLOSINGS,
        CLASSICAL_MECHANISM_VARIANT_BANK,
        DUAL_ORACLE_VERDICT_OPENINGS,
      } = await import("@/lib/data/narrativeDiversificationDB");
      const { searchUnifiedKnowledge } = await import("@/lib/data/unifiedKnowledgeRegistry");
      const { calculateBazi } = await import("@/lib/engines/baziEngine");
      const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");

      assert.equal(BAZI_LANJIANG_YUZHAO_24_DB.length, 24, "BAZI_LANJIANG_YUZHAO_24_DB must contain 24 canons");
      assert.equal(ZIWEI_DOUSHU_GUJI_20_DB.length, 20, "ZIWEI_DOUSHU_GUJI_20_DB must contain 20 canons");
      assert.equal(ASTRO_FIRMICUS_MANILIUS_18_DB.length, 18, "ASTRO_FIRMICUS_MANILIUS_18_DB must contain 18 canons");

      for (const c of BAZI_LANJIANG_YUZHAO_24_DB) {
        assert.equal(c.plainReadings.length, 3, `${c.ruleId} must provide 3 diversified plainReadings`);
        assert.ok(c.mitigationCondition.length >= 8, `${c.ruleId} must define mitigationCondition`);
      }
      for (const c of ZIWEI_DOUSHU_GUJI_20_DB) {
        assert.equal(c.plainReadings.length, 3, `${c.ruleId} must provide 3 diversified plainReadings`);
        assert.ok(c.modernAction.length >= 8, `${c.ruleId} must define modernAction`);
      }
      for (const c of ASTRO_FIRMICUS_MANILIUS_18_DB) {
        assert.equal(c.plainReadings.length, 3, `${c.ruleId} must provide 3 diversified plainReadings`);
        assert.ok(c.modernPractice.length >= 8, `${c.ruleId} must define modernPractice`);
      }

      // Verify expanded narrative diversification bank
      assert.ok(BAZI_MECHANISM_OPENINGS.length >= 14, "BAZI_MECHANISM_OPENINGS must have >= 14 variants");
      assert.ok(BAZI_MECHANISM_CLOSINGS.length >= 12, "BAZI_MECHANISM_CLOSINGS must have >= 12 variants");
      assert.ok(DUAL_ORACLE_VERDICT_OPENINGS.aligned.length >= 10, "DUAL_ORACLE_VERDICT_OPENINGS.aligned must have >= 10 variants");
      assert.ok(DUAL_ORACLE_VERDICT_OPENINGS.divergent.length >= 10, "DUAL_ORACLE_VERDICT_OPENINGS.divergent must have >= 10 variants");
      for (const [k, pack] of Object.entries(CLASSICAL_MECHANISM_VARIANT_BANK)) {
        assert.ok(pack.plainInsights.length >= 5, `Mechanism pack ${k} must provide >= 5 plainInsights`);
        assert.ok(pack.modernActions.length >= 5, `Mechanism pack ${k} must provide >= 5 modernActions`);
      }

      // Verify deterministic cross-seed prose diversity
      const ljTexts = new Set(
        ["seed-alpha-1", "seed-beta-2", "seed-gamma-3", "seed-delta-4", "seed-epsilon-5", "seed-zeta-6"]
          .map((s) => lookupLanjiangYuzhaoCanons("甲", s, 2).map((x) => x.plainReading).join("|"))
      );
      assert.ok(ljTexts.size >= 3, "Lanjiang/Yuzhao lookup must diversify prose across distinct seeds");

      const dzTexts = new Set(
        ["zw-a", "zw-b", "zw-c", "zw-d", "zw-e", "zw-f"]
          .map((s) => lookupDoushuGujiCanons(["紫微", "天府"], s, 2).map((x) => x.plainReading).join("|"))
      );
      assert.ok(dzTexts.size >= 3, "Doushu Guji lookup must diversify prose across distinct seeds");

      const fmTexts = new Set(
        ["fm-1", "fm-2", "fm-3", "fm-4", "fm-5", "fm-6"]
          .map((s) => lookupFirmicusManiliusCanons(["日生", "夜生", "命主"], s, 2).map((x) => x.plainReading).join("|"))
      );
      assert.ok(fmTexts.size >= 3, "Firmicus/Ptolemy/Lilly lookup must diversify prose across distinct seeds");

      // Verify live engine wiring
      const bz = calculateBazi(sampleInput);
      assert.ok(
        bz.citations.some((c) => c.book.includes("攔江網") || c.book.includes("玉照定真經")),
        "BaZi engine citations must include live Lanjiang/Yuzhao canons"
      );
      const zw = calculateZiWei(sampleInput);
      assert.ok(
        Array.isArray(zw.doushuGujiCitations) && zw.doushuGujiCitations.length >= 1,
        "ZiWei engine must populate doushuGujiCitations"
      );

      // Verify unified KB search hits
      assert.ok(searchUnifiedKnowledge("攔江網", 10).some((h) => h.id.startsWith("lj-")), "KB search must index 攔江網");
      assert.ok(searchUnifiedKnowledge("玉照定真經", 10).some((h) => h.id.startsWith("lj-")), "KB search must index 玉照定真經");
      assert.ok(searchUnifiedKnowledge("斗數準繩", 10).some((h) => h.id.startsWith("dz-")), "KB search must index 斗數準繩");
      assert.ok(searchUnifiedKnowledge("Mathesis", 10).some((h) => h.id.startsWith("fm-")), "KB search must index Mathesis");
      assert.ok(searchUnifiedKnowledge("BaziQA", 10).some((h) => h.id.startsWith("bq-")), "KB search must index BaziQA temporal rules");
    }
    // --- 01.63 Mascot Occasion Bank (Birthday, 12 Holidays, 24 Solar Terms, 7 Scenarios) & 32-Achievement Reward System ---
    {
      const {
        resolveActiveMascotOccasion,
        MASCOT_HOLIDAY_BANK,
        MASCOT_SCENARIO_BANK,
      } = await import("../../src/lib/mascot/mascotOccasionBank.ts");
      const {
        COMPANION_ACHIEVEMENTS,
        DEFAULT_COMPANION_STATS,
        evaluateAchievements,
        countUnclaimedAchievementRewards,
      } = await import("../../src/lib/mascot/companionAchievements.ts");

      assert.equal(Object.keys(MASCOT_HOLIDAY_BANK).length, 18, "Must define all 18 holiday occasion sets");
      const { allSeasonalGreetingLines, resolveSeasonalGreeting, activeFestivalHeroName, solarTermInterval, festivalCalendar } = await import("../../src/lib/seasonalGreetings.ts");
      // 節慶限定立繪窗口：前後 3 天含當天才出現（台北日期，UTC+8 換算以 T04:00Z=正午台北）
      assert.equal(activeFestivalHeroName(new Date("2026-12-22T04:00:00Z")), "聖誕節", "Christmas hero window opens 3 days before");
      assert.equal(activeFestivalHeroName(new Date("2026-12-24T04:00:00Z")), "聖誕節", "Christmas Eve inside hero window");
      assert.equal(activeFestivalHeroName(new Date("2026-12-28T04:00:00Z")), "聖誕節", "Christmas hero window closes 3 days after");
      assert.equal(activeFestivalHeroName(new Date("2026-12-21T04:00:00Z")), null, "No festival hero 4 days before Christmas");
      assert.equal(activeFestivalHeroName(new Date("2026-12-29T04:00:00Z")), "元旦", "New Year hero window opens Dec 29");
      assert.equal(activeFestivalHeroName(new Date("2026-07-15T04:00:00Z")), null, "No festival hero on ordinary days");
      assert.equal(activeFestivalHeroName(new Date("2026-02-17T04:00:00Z")), "農曆新年", "Lunar New Year hero on the day");
      assert.equal(activeFestivalHeroName(new Date("2026-10-31T04:00:00Z")), "萬聖節", "Halloween hero on the day");
      const { allHomeCompanionLines } = await import("../../src/lib/mascot/homeCompanionQuoteBank.ts");
      const { allWarmCopyLines } = await import("../../src/lib/warmCopyBank.ts");
      for (const [label, lines, floor] of [["seasonal", allSeasonalGreetingLines(), 212], ["home", allHomeCompanionLines(), 420], ["warm", allWarmCopyLines(), 103]]) {
        assert.ok(lines.length >= floor, `${label} greeting bank expanded`);
        assert.equal(new Set(lines).size, lines.length, `${label} greeting bank has no duplicate lines`);
      }
      assert.notEqual(
        resolveSeasonalGreeting(new Date("2026-12-24T04:00:00Z")).entry.quote,
        resolveSeasonalGreeting(new Date("2027-12-24T04:00:00Z")).entry.quote,
        "Festival greeting alternates by year",
      );
      assert.equal(resolveActiveMascotOccasion({ now: new Date("2026-12-24T04:00:00Z") }).title, "平安夜");
      // 節氣區間不被節日覆蓋：2026 冬至 12/22，平安夜是冬至後第 2 天、小寒（1/5）還有 12 天
      const eve = solarTermInterval(new Date("2026-12-24T04:00:00Z"));
      assert.equal(eve.label, "冬至後第 2 天", "Living term label advances past solstice day");
      assert.equal(eve.next.name, "小寒"); assert.equal(eve.nextDays, 12);
      assert.equal(solarTermInterval(new Date("2026-12-22T04:00:00Z")).label, "冬至", "Term day label is bare name");
      assert.equal(solarTermInterval(new Date("2027-01-05T04:00:00Z")).label, "小寒", "Interval rolls to next term automatically");
      // 整合曆不分東西：平安夜今天、節氣區間不被覆蓋、接下來合併排序（聖誕節明天、跨年夜）
      const cal = festivalCalendar(new Date("2026-12-24T04:00:00Z"));
      assert.deepEqual(cal.today.map((f) => f.label), ["今天是平安夜"], "Integrated calendar shows Christmas Eve today");
      assert.equal(cal.term.label, "冬至後第 2 天", "Term interval not covered by festival");
      assert.equal(cal.upcoming[0].label, "明天是聖誕節", "Upcoming merged by date");
      assert.ok(cal.upcoming.every((f) => !/東方|西方/.test(f.label)), "No east/west labels");
      assert.deepEqual(festivalCalendar(new Date("2026-12-25T04:00:00Z")).today.map((f) => f.name), ["聖誕節"]);
      assert.ok(festivalCalendar(new Date("2026-10-09T04:00:00Z")).upcoming.some((f) => f.name === "國慶日"), "National holiday included");
      assert.equal(resolveSeasonalGreeting(new Date("2026-12-23T04:00:00Z")).entry.name, "平安夜", "Western holiday enters upcoming greeting");
      // dateLabel 永遠是今天，節日日期在 eventDateLabel（2026-12-29 Lee 真機：12/29 顯示 12/31）
      const dec29 = resolveSeasonalGreeting(new Date("2026-12-29T04:00:00Z"));
      assert.equal(dec29.entry.name, "跨年夜", "Dec 29 upcoming node is New Year's Eve");
      assert.equal(dec29.daysUntil, 2, "Dec 29 is 2 days before New Year's Eve");
      assert.equal(dec29.dateLabel, "12 月 29 日", "dateLabel stays today, not the festival date");
      assert.equal(dec29.eventDateLabel, "12 月 31 日", "Festival date lives in eventDateLabel");
      const dec30 = resolveSeasonalGreeting(new Date("2026-12-30T04:00:00Z"));
      assert.equal(dec30.dateLabel, "12 月 30 日", "Dec 30 dateLabel is today");
      assert.equal(dec30.daysUntil, 1, "Dec 30 is 1 day before New Year's Eve");
      const dec31 = resolveSeasonalGreeting(new Date("2026-12-31T04:00:00Z"));
      assert.equal(dec31.daysUntil, 0, "Dec 31 is New Year's Eve itself");
      assert.equal(dec31.dateLabel, "12 月 31 日", "Festival day dateLabel is that day");
      const jan3 = resolveSeasonalGreeting(new Date("2027-01-03T04:00:00Z"));
      assert.equal(jan3.entry.name, "小寒", "Jan 3 upcoming node is Xiaohan term");
      assert.equal(jan3.dateLabel, "1 月 3 日", "Upcoming term dateLabel stays today");
      assert.equal(jan3.eventDateLabel, "1 月 5 日", "Upcoming term date in eventDateLabel");
      // 首頁問候共用層：時辰庫單一來源、台北時間判定（UTC 15:00 = 台北 23:00 子時）
      const { SHICHEN_GREETINGS, computeLiveShichenMeta } = await import("../../src/lib/homeGreeting.ts");
      assert.equal(SHICHEN_GREETINGS.length, 12, "Twelve shichen slots");
      assert.equal(SHICHEN_GREETINGS.reduce((n, g) => n + g.variants.length, 0), 60, "Sixty shichen greeting variants");
      assert.equal(computeLiveShichenMeta(new Date("2026-12-24T15:00:00Z")).shichen, "子時", "Shichen uses Taipei hour");
      assert.equal(computeLiveShichenMeta(new Date("2026-12-24T04:00:00Z")).shichen, "午時", "Taipei noon is wu shichen");
      assert.equal(Object.keys(MASCOT_SCENARIO_BANK).length, 7, "Must define all 7 life scenario sets");

      // Solar Birthday priority over Christmas
      const bday = resolveActiveMascotOccasion({
        now: new Date(2026, 11, 25, 10, 0),
        birth: { month: 12, day: 25, calendarType: "solar" },
        userName: "玄友",
      });
      assert.ok(bday && bday.kind === "birthday" && bday.bonusXp === 8, "Solar birthday must take highest priority with +8 XP");
      assert.ok(bday.linesByMascot.xuanhu[0].includes("玄友"), "Birthday quote must interpolate user name");

      // Christmas holiday detection
      const xmas = resolveActiveMascotOccasion({ now: new Date(2026, 11, 25, 10, 0) });
      assert.ok(xmas && xmas.kind === "holiday" && xmas.title === "冬夜聖禮" && xmas.bonusXp === 5, "Christmas must resolve cleanly");

      // Lunar New Year 2026 (2026-02-17 = 正月初一)
      const cny = resolveActiveMascotOccasion({ now: new Date(2026, 1, 17, 10, 0) });
      assert.ok(cny && cny.kind === "holiday" && cny.title === "新春開泰", "Lunar New Year 2026-02-17 must resolve cleanly");

      // Winter Solstice 2026 (2026-12-22 = 冬至)
      const solstice = resolveActiveMascotOccasion({ now: new Date(2026, 11, 22, 10, 0) });
      assert.ok(solstice && solstice.kind === "solar_term" && solstice.title.includes("冬至"), "Solar term 冬至 must resolve cleanly");

      // Comeback scenario
      const comeback = resolveActiveMascotOccasion({
        now: new Date(2026, 5, 10, 14, 0),
        daysSinceLastVisit: 5,
      });
      assert.ok(comeback && comeback.kind === "scenario" && comeback.title === "久別重逢", "Comeback scenario must trigger after >=3 days away");

      // Zero-Emoji hygiene across all holiday & scenario quotes
      const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
      for (const def of [...Object.values(MASCOT_HOLIDAY_BANK), ...Object.values(MASCOT_SCENARIO_BANK)]) {
        for (const id of ["xuanhu", "shuhe", "yaoni"]) {
          assert.ok(def.lines[id].length >= 2, `${def.id}.${id} must have >=2 quotes`);
          for (const line of def.lines[id]) {
            assert.equal(emojiRe.test(line), false, `Zero-Emoji violation in ${def.id}.${id}: ${line}`);
          }
        }
      }

      // 32-Achievement System & Claimable Rewards
      assert.equal(COMPANION_ACHIEVEMENTS.length, 32, "Must have 32 achievements across 5 categories");
      const uniqueIds = new Set(COMPANION_ACHIEVEMENTS.map((a) => a.id));
      assert.equal(uniqueIds.size, 32, "All 32 achievement IDs must be unique");
      const cats = new Set(COMPANION_ACHIEVEMENTS.map((a) => a.category));
      assert.equal(cats.size, 5, "Must cover all 5 achievement categories including occasion");

      const evaluated = evaluateAchievements({
        metrics: { totalSessions: 1, uniqueDays: 1, currentStreak: 1, bestStreak: 1, todayCount: 1 },
        stats: {
          ...DEFAULT_COMPANION_STATS,
          pets: 5,
          comboTriggers: 1,
          birthdaysCelebrated: 1,
          occasionsCelebrated: 1,
        },
        bondXp: 20,
        maxMascotXp: 20,
        trioMinLevel: 1,
        claimedIds: ["first_seal"],
      });
      const bdayAch = evaluated.find((a) => a.def.id === "birthday_wish");
      const firstSeal = evaluated.find((a) => a.def.id === "first_seal");
      assert.ok(bdayAch && bdayAch.unlocked && !bdayAch.claimed, "birthday_wish must unlock and remain claimable");
      assert.ok(firstSeal && firstSeal.unlocked && firstSeal.claimed, "first_seal must reflect claimed state");
      const unclaimed = countUnclaimedAchievementRewards(evaluated);
      assert.ok(unclaimed.count >= 3 && unclaimed.totalXp >= 35, `Expected >=3 unclaimed rewards (>=35 XP), got ${unclaimed.count} / ${unclaimed.totalXp}`);
    }
  });

  await test("01.40 Plans 1-3: Jie boundary, Sect 1 Taipei, DaLiuRen 九宗門, Jyotish, Ziwei dual-school", async () => {
    const { calculateBazi } = await import("@/lib/engines/baziEngine");
    const { calculateLiveQimenBoard } = await import("@/lib/engines/qimenLiveEngine");
    const { calculateLiuYao } = await import("@/lib/engines/liuyaoEngine");
    const { castDaLiuRenOracle, resolveMonthlyGeneral, computeSolarLongitudeDeg } = await import("@/lib/engines/daliurenEngine");
    const { calculateVedicNakshatra, computeLahiriAyanamsa } = await import("@/lib/engines/fengShuiAndCyclesEngine");
    const { calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
    const { calculateZiWei } = await import("@/lib/engines/ziweiEngine");
    const { analyzeZiWeiFlyingStarMaster } = await import("@/lib/engines/ziweiFlyingStarMasterEngine");
    const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");

    const lichunPre = calculateBazi({ date: "2024-02-04", time: "16:17", gender: "male", longitude: 121.5654, latitude: 25.033, timezoneOffset: 8, timeConvention: "clock" });
    const lichunPost = calculateBazi({ date: "2024-02-04", time: "16:37", gender: "male", longitude: 121.5654, latitude: 25.033, timezoneOffset: 8, timeConvention: "clock" });
    assert.equal(lichunPre.pillars[0].ganZhi, "癸卯", "LiChun -10min must keep 癸卯");
    assert.equal(lichunPost.pillars[0].ganZhi, "甲辰", "LiChun +10min must flip 甲辰");
    assert.equal(lichunPre.monthCommander?.jieName, "小寒", "Before exact LiChun, prev Jie must stay 小寒");
    assert.ok((lichunPre.monthCommander?.daysAfterJie ?? 0) > 1, "Pre-LiChun daysAfterJie must not clamp to 1");
    assert.equal(lichunPost.monthCommander?.jieName, "立春", "After LiChun, commander Jie must be 立春");

    const jingPre = calculateBazi({ date: "2024-03-05", time: "10:12", gender: "female", longitude: 121.5654, latitude: 25.033, timezoneOffset: 8, timeConvention: "clock" });
    const jingPost = calculateBazi({ date: "2024-03-05", time: "10:32", gender: "female", longitude: 121.5654, latitude: 25.033, timezoneOffset: 8, timeConvention: "clock" });
    assert.equal(jingPre.pillars[1].zhi, "寅", "Jingzhe -10min month branch must stay 寅");
    assert.equal(jingPost.pillars[1].zhi, "卯", "Jingzhe +10min month branch must flip 卯");

    const zhuanWang = calculateBazi({ date: "1972-09-18", time: "00:30", gender: "male", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 });
    assert.equal(zhuanWang.dayMaster.patternState?.kind, "專旺", "1972-09-18 00:30 must classify 專旺");
    assert.equal(zhuanWang.dayMaster.patternState?.zhuanWangName, "潤下", "Water dominant chart must be 潤下");
    const cong = calculateBazi({ date: "1971-12-18", time: "00:30", gender: "male", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 });
    assert.equal(cong.dayMaster.patternState?.kind, "真從", "Rootless weak chart must classify 真從");
    const jia = calculateBazi({ date: "1970-07-16", time: "00:30", gender: "male", longitude: 121.56, latitude: 25.03, timezoneOffset: 8 });
    assert.equal(jia.dayMaster.patternState?.kind, "假從", "Weak chart with residual root must classify 假從");
    const sample = calculateBazi(sampleInput);
    assert.ok((sample.dayMaster.patternState?.clashDecay ?? 0) > 0, "Sample chart must expose clash root decay");

    const utcBoard = calculateLiveQimenBoard(new Date("2026-06-15T02:30:00Z"));
    const taipeiBoard = calculateLiveQimenBoard(new Date("2026-06-15T10:30:00+08:00"));
    assert.deepEqual(utcBoard.fourPillars, taipeiBoard.fourPillars, "Qimen must chart the same instant in Taipei time");
    const lateZiQm = calculateLiveQimenBoard(new Date("1995-05-20T23:30:00+08:00"));
    const earlyZiQm = calculateLiveQimenBoard(new Date("1995-05-21T00:15:00+08:00"));
    assert.equal(lateZiQm.fourPillars.day, earlyZiQm.fourPillars.day, "Qimen late-Zi Sect 1 must roll day pillar");
    const chaibu = calculateLiveQimenBoard(new Date("2026-06-15T10:30:00+08:00"), { method: "chaibu" });
    const maoshan = calculateLiveQimenBoard(new Date("2026-06-15T10:30:00+08:00"), { method: "maoshan" });
    const zhirun = calculateLiveQimenBoard(new Date("2026-06-15T10:30:00+08:00"), { method: "zhirun" });
    assert.equal(chaibu.method, "chaibu");
    assert.equal(maoshan.method, "maoshan");
    assert.equal(zhirun.method, "zhirun");
    assert.ok(chaibu.darkStems && Object.keys(chaibu.darkStems).length === 9, "Qimen must expose 9 dark stems");
    assert.notEqual(maoshan.yuanName + maoshan.juNumber, "", "Maoshan must resolve a yuan");

    const lyLate = calculateLiuYao({ method: "numbers", numbers: [7, 13, 5], question: "晚子", castDate: "1995-05-20T23:30" });
    const lyEarly = calculateLiuYao({ method: "numbers", numbers: [7, 13, 5], question: "早子", castDate: "1995-05-21T00:15" });
    assert.equal(lyLate.dayGanZhi, lyEarly.dayGanZhi, "LiuYao late-Zi Sect 1 must match next early-Zi day");
    assert.ok(lyLate.fourSpirits?.chain?.length === 4, "LiuYao must expose 用原忌仇四神鏈");
    assert.ok((lyLate.fuShenEmergence?.length ?? 0) >= 1, "LiuYao must expose 伏神出伏條件");

    const lon = computeSolarLongitudeDeg(new Date("2026-06-15T10:30:00+08:00"));
    assert.equal(resolveMonthlyGeneral(lon).branch, "申", "After 小滿 and before 夏至, 月將 must be 傳送申");
    const dlrCases = [
      ["dlr-zeike", "2026-03-01T05:10:00+08:00"],
      ["dlr-biyong", "2026-03-02T09:10:00+08:00"],
      ["dlr-shehai", "2026-03-01T01:10:00+08:00"],
      ["dlr-yaoke", "2026-03-02T01:10:00+08:00"],
      ["dlr-maoxing", "2026-03-05T13:10:00+08:00"],
      ["dlr-bieze", "2026-03-28T13:10:00+08:00"],
      ["dlr-bazhuan", "2026-02-02T17:20:00+08:00"],
      ["dlr-fuyin", "2026-03-01T21:10:00+08:00"],
      ["dlr-fanyin", "2026-03-04T09:10:00+08:00"],
    ];
    for (const [methodId, iso] of dlrCases) {
      const chart = castDaLiuRenOracle("九宗門基準", new Date(iso));
      assert.equal(chart.method.id, methodId, `${iso} must resolve ${methodId}, got ${chart.method.id}`);
      assert.equal(chart.fourClasses?.length, 4, "DaLiuRen must expose four classes");
      assert.ok(chart.guirenBranch && chart.zongmenRuleId, "DaLiuRen must expose GuiRen and zongmen rule");
    }
    const noonJia = castDaLiuRenOracle("貴人", new Date("2026-06-15T10:30:00+08:00"));
    assert.equal(noonJia.dayStem, "庚", "2026-06-15 must be 庚日");
    assert.equal(noonJia.guirenBranch, "丑", "庚日晝貴必須在丑");
    const nightJia = castDaLiuRenOracle("貴人", new Date("2026-06-15T22:30:00+08:00"));
    assert.equal(nightJia.guirenBranch, "未", "庚日夜貴必須在未");

    const natal = calculateNatalChart(sampleInput);
    const vedic = calculateVedicNakshatra(natal, 1992, 2026, 8, 18);
    const birthAya = computeLahiriAyanamsa(new Date(Date.UTC(1992, 7, 18, 4, 0, 0)));
    const targetAya = computeLahiriAyanamsa(new Date(Date.UTC(2026, 6, 1, 4, 0, 0)));
    assert.ok(targetAya > birthAya, "Target-year Lahiri ayanamsa must exceed birth-year ayanamsa");
    assert.ok(vedic.vimshottari?.mahadashaRuler, "Vimshottari dasha must resolve with birth month/day");
    const vedicHalf = calculateVedicNakshatra(natal, 1992, 2026);
    assert.ok(vedicHalf.vimshottari?.mahadashaPeriod, "Vimshottari remains backward compatible without month/day");

    const zwZ = calculateZiWei({ ...sampleInput, siHuaSchool: "zhongzhou" });
    const zwQ = calculateZiWei({ ...sampleInput, siHuaSchool: "quanshu" });
    const zwZ2 = calculateZiWei({ ...sampleInput, siHuaSchool: "zhongzhou" });
    assert.equal(zwZ.siHuaSchool, "zhongzhou");
    assert.equal(zwQ.siHuaSchool, "quanshu");
    assert.equal(zwZ.siHuaSummary.find((s) => s.mutagen === "科")?.star, "左輔", "壬年中州派化科須為左輔");
    assert.equal(zwQ.siHuaSummary.find((s) => s.mutagen === "科")?.star, "天府", "壬年全書派化科須為天府");
    assert.deepEqual(zwZ.siHuaSummary, zwZ2.siHuaSummary, "Dual-school remap must not leak global iztro state");
    const flyZ = analyzeZiWeiFlyingStarMaster(zwZ);
    const flyQ = analyzeZiWeiFlyingStarMaster(zwQ);
    assert.ok(flyZ.summaryLine.length > 0 && flyQ.summaryLine.length > 0, "Flying-star engine must accept both schools");

    const unified = runUnifiedAnalysis(sampleInput);
    assert.ok((unified.crossVerification.provenance?.length ?? 0) >= 3, "Cross verification must attach 108-lexicon provenance");
    assert.ok((unified.crossVerification.confidenceCalibration?.calibratedConfidence ?? 1) < (unified.crossVerification.confidenceCalibration?.rawConfidence ?? 0), "Collinear confidence must discount shared bases");
    assert.ok((unified.masterSynthesis.provenance?.length ?? 0) >= 3, "Master synthesis must attach provenance");
    const vedicProv = unified.crossVerification.provenance?.find((p) => p.ruleId === "VEDIC-LAHIRI-NAKSHATRA");
    assert.equal(vedicProv?.lexiconId, "vedic-nakshatra-27", "Vedic provenance must not reuse liuyao-jingfang");
    assert.ok((unified.masterSynthesis.provenanceCitations?.length ?? 0) >= 3, "Master synthesis must expose readable provenance citations");
    assert.equal(JSON.stringify(unified.masterSynthesis.provenanceCitations).includes("ruleId"), false, "Consumer citations must omit ruleId");

    const { calculateDailyXiaoLiuRen } = await import("@/lib/engines/nameologyEngine");
    const utcMorning = calculateDailyXiaoLiuRen({ now: new Date("2026-06-15T00:30:00Z"), chartSeed: "a", dayMaster: "甲" });
    const taipeiMorning = calculateDailyXiaoLiuRen({ now: new Date("2026-06-15T08:30:00+08:00"), chartSeed: "a", dayMaster: "甲" });
    assert.equal(utcMorning.dateText, "2026-06-15", "XiaoLiuRen must use Asia/Taipei civil date");
    assert.equal(utcMorning.palace, taipeiMorning.palace, "Same Taipei instant must keep the same palace");
    const otherPerson = calculateDailyXiaoLiuRen({ now: new Date("2026-06-15T08:30:00+08:00"), chartSeed: "b", dayMaster: "丙", favorableElements: ["水"] });
    assert.equal(otherPerson.palace, taipeiMorning.palace, "Palace stays time-based");
    assert.ok(taipeiMorning.dailyActionTip.length > 8 && otherPerson.dailyActionTip.length > 8);

    const dlrA = castDaLiuRenOracle("多樣", new Date("2026-03-01T05:10:00+08:00"));
    const dlrB = castDaLiuRenOracle("多樣", new Date("2026-03-01T05:10:00+08:00"));
    assert.equal(dlrA.verdictSummary, dlrB.verdictSummary, "DaLiuRen prose must be deterministic");
    assert.ok(dlrA.fourClassesSummary && dlrA.zongmenExplanation && dlrA.classicalCitation?.citationLabel.startsWith("依據："));
    assert.equal(JSON.stringify(dlrA.classicalCitation).includes("ruleId"), false, "DaLiuRen citation must omit ruleId");

    const biyong = castDaLiuRenOracle("比用", new Date("2026-03-02T09:10:00+08:00"));
    const biyongClass = (biyong.fourClasses || []).find((c) => c.upper === biyong.transmissions[0].branch);
    assert.ok(biyongClass, "Biyong first transmission must come from a four-class upper spirit");
    assert.ok(
      biyong.fourClassesSummary?.includes(biyongClass.label) && biyong.fourClassesSummary.includes(biyong.transmissions[0].branch),
      "Biyong four-class prose must name the class that actually produced 初傳",
    );
    assert.equal(
      biyong.fourClassesSummary?.includes("先由一課日陽發動") && biyong.transmissions[0].branch !== biyong.fourClasses?.[0]?.upper,
      false,
      "Biyong must not claim the first ke initiated when 初傳 came from another class",
    );

    const shehai = castDaLiuRenOracle("涉害", new Date("2026-03-01T01:10:00+08:00"));
    const shehaiClass = (shehai.fourClasses || []).find((c) => c.upper === shehai.transmissions[0].branch);
    assert.ok(shehaiClass, "Shehai first transmission must come from a four-class upper spirit");
    assert.ok(
      shehai.fourClassesSummary?.includes(shehaiClass.label) && shehai.fourClassesSummary.includes(shehai.transmissions[0].branch),
      "Shehai four-class prose must name the class that actually produced 初傳",
    );
    assert.equal(
      /畢法賦/.test(shehai.classicalCitation?.citationLabel || "") && shehai.classicalCitation?.bookTitle === "前後引從",
      false,
      "Shehai must not cite an unmatched 前後引從 passage",
    );
  });

  await test("01.42 Wave-2A/2B Algorithm & Copy Consistency (刑害破, 3-tier strength, 專旺假從, primaryTrigger)", async () => {
    const { lookupDayBranchInteraction } = await import("@/lib/data/compatibilityNarrativeDB");
    const { calculateCompatibility } = await import("@/lib/engines/multiSystemEngine");
    const { calculateBazi } = await import("@/lib/engines/baziEngine");
    const { runUnifiedAnalysis } = await import("@/lib/engines/multiSystemEngine");
    const { calculateLiveQimenBoard, analyzeQimenInquiry } = await import("@/lib/engines/qimenLiveEngine");
    const { pickPrimaryTrigger, isBenignCombineTrigger } = await import("@/lib/utils/primaryTrigger");
    const { dayMasterStrengthTier } = await import("@/lib/utils/dayMasterStrength");
    const { classifyEarthBranchRelation } = await import("@/lib/utils/earthBranchInteractions");

    assert.equal(lookupDayBranchInteraction("子", "未").type, "害", "子未 must resolve to 害, never 平和並行");
    assert.equal(lookupDayBranchInteraction("子", "卯").type, "刑", "子卯 must resolve to 刑, never 平和並行");
    assert.equal(lookupDayBranchInteraction("寅", "巳").type, "刑", "寅巳 must resolve to 刑");
    assert.equal(lookupDayBranchInteraction("子", "酉").type, "破", "子酉 must resolve to 破");
    assert.equal(lookupDayBranchInteraction("卯", "午").type, "破", "卯午 must resolve to 破");
    assert.equal(lookupDayBranchInteraction("子", "丑").type, "六合", "子丑 must remain 六合");
    assert.equal(lookupDayBranchInteraction("寅", "亥").type, "六合", "寅亥 must remain 六合 even though 破表亦列此對");
    assert.equal(classifyEarthBranchRelation("辰", "辰").selfXing, true, "辰辰 must flag 自刑");

    const ziPerson = { ...sampleInput, name: "子日", date: "1990-01-23", time: "12:00" };
    const weiPerson = { ...sampleInput, name: "未日", date: "1990-01-18", time: "12:00", gender: "female" };
    const maoPerson = { ...sampleInput, name: "卯日", date: "1990-03-03", time: "12:00", gender: "female" };
    const haiCompat = calculateCompatibility(ziPerson, weiPerson);
    const xingCompat = calculateCompatibility(ziPerson, maoPerson);
    const haiBlob = JSON.stringify(haiCompat);
    const xingBlob = JSON.stringify(xingCompat);
    assert.equal(haiBlob.includes("平和並行"), false, "子未害 compatibility must never fall back to 平和並行");
    assert.equal(xingBlob.includes("平和並行"), false, "子卯刑 compatibility must never fall back to 平和並行");
    assert.ok(/害|刑/.test(haiBlob), "子未 compatibility narrative must mention 害");
    assert.ok(/刑/.test(xingBlob), "子卯 compatibility narrative must mention 刑");
    assert.equal(/日支【子未】逢日支【子未】/.test(haiBlob), false, "子未 career copy must not duplicate 日支 labels");

    const mid51 = calculateBazi({ ...sampleInput, name: "中和偏旺51", date: "1993-06-18", time: "09:30" });
    const mid48 = calculateBazi({ ...sampleInput, name: "中和48", date: "1996-06-18", time: "09:30" });
    assert.equal(mid51.dayMaster.strengthScore, 51, "1993-06-18 fixture must stay strength 51");
    assert.equal(dayMasterStrengthTier(51), "中和", "50–51 must classify as 中和");
    assert.equal(dayMasterStrengthTier(48), "中和", "44–49 must classify as 中和");
    assert.equal(mid48.dayMaster.strengthLabel, "中和", "44–49 chart label remains 中和");
    const wealth51 = mid51.facetCommentaries?.find((f) => f.key === "wealth");
    const wealth48 = mid48.facetCommentaries?.find((f) => f.key === "wealth");
    assert.ok(wealth51 && !/身弱借勢/.test(wealth51.badge + wealth51.analysis), "50–51 must not be copied as 身弱借勢");
    assert.ok(wealth48 && !/身弱借勢/.test(wealth48.badge + wealth48.analysis), "44–49 中和 must not be copied as 身弱借勢");
    assert.match(wealth48.badge, /中和/, "44–49 wealth badge must say 中和");

    const profile51 = runUnifiedAnalysis({ ...sampleInput, name: "中和偏旺51", date: "1993-06-18", time: "09:30" });
    const wealthTopic51 = profile51.personalProfile.topics.find((t) => t.key === "wealth");
    const wealthText51 = `${wealthTopic51?.pros || ""} ${wealthTopic51?.deepParagraphs?.join(" ") || ""}`;
    assert.equal(/身偏弱須借力成勢/.test(wealthText51), false, "personalProfile 50–51 must not say 身偏弱須借力成勢");

    const zhuanWang = calculateBazi({ ...sampleInput, name: "專旺", date: "1973-11-15", time: "12:00" });
    assert.equal(zhuanWang.dayMaster.patternState?.kind, "專旺", "1973-11-15 must remain 專旺");
    assert.equal(zhuanWang.dayMaster.xiYong.includes("金"), false, "專旺乙木 喜用不得放入官殺金");
    assert.ok(zhuanWang.dayMaster.xiYong.includes("木") && zhuanWang.dayMaster.xiYong.includes("火"), "專旺須順勢取比劫食傷");

    const jiaCong = calculateBazi({ ...sampleInput, name: "假從", date: "1970-01-15", time: "12:00" });
    assert.equal(jiaCong.dayMaster.patternState?.kind, "假從", "1970-01-15 must remain 假從");
    assert.equal(jiaCong.dayMaster.xiYong.includes("木") || jiaCong.dayMaster.xiYong.includes("水"), false, "假從不得再取扶抑印比");
    assert.ok(jiaCong.dayMaster.xiYong.length >= 2, "假從須順從當令旺勢");

    const ranked = pickPrimaryTrigger([
      "流年地支【丑】與日柱【子】六合合土（利合作結盟與資源匯聚）",
      "流年地支【午】與日柱【子】六沖（夫妻宮／居住或核心節奏變動）",
    ]);
    assert.ok(ranked?.includes("六沖"), "primaryTrigger must prefer 六沖 over 六合");
    assert.equal(isBenignCombineTrigger("流年地支【丑】與日柱【子】六合合土"), true, "六合 must be classified as benign combine");

    const conflictChart = runUnifiedAnalysis(sampleInput);
    const wealthConflict = conflictChart.masterSynthesis.schoolConflictReport?.conflicts?.find(
      (c) => c.id === "EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI",
    );
    if (wealthConflict) {
      assert.equal(/流年四化觸及化忌警示（\d{4} 流年四化/.test(wealthConflict.evidenceB) && !wealthConflict.evidenceB.includes("財帛"), false, "wealth 化忌 evidence must stay palace-specific when quoting alerts");
    }
    const clashConflict = conflictChart.masterSynthesis.schoolConflictReport?.conflicts?.find(
      (c) => c.id === "EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR",
    );
    if (clashConflict) {
      assert.ok(/沖|刑/.test(clashConflict.evidenceB), "clash conflict must quote an actual 沖/刑 trigger");
    }
    const annualVerdict = conflictChart.masterSynthesis.annualPanorama?.annualVerdict || "";
    if (/六合|五合/.test(annualVerdict) && !/六沖|相刑|天剋地沖/.test(annualVerdict)) {
      assert.equal(/變動躲不掉/.test(JSON.stringify(conflictChart.masterSynthesis)), false, "benign 合 must not be narrated as inevitable upheaval");
    }

    const calib = conflictChart.masterSynthesis.realLifeCalibration;
    assert.ok(calib?.allDomains?.length, "realLifeCalibration.allDomains must be present");
    const careerItem = calib.allDomains.find((d) => d.key === "careerMobility");
    assert.ok(careerItem, "careerMobility domain must exist");
    assert.equal(
      /驛馬\([子丑寅卯辰巳午未申酉戌亥]\)沖動原局/.test(careerItem.trigger),
      false,
      "驛馬 trigger must not claim the annual branch itself is the natal 驛馬 when describing natal clash",
    );
    if (/原局驛馬/.test(careerItem.trigger)) {
      assert.match(careerItem.trigger, /原局驛馬支受流年/, "natal 驛馬 activation must name the natal horse branch, not relabel the annual branch as 驛馬");
    }
    for (const domain of calib.allDomains) {
      if (domain.score >= 50 && domain.score <= 59) {
        assert.equal(domain.level, "中度牽動", `${domain.key} score ${domain.score} must be 中度牽動`);
        assert.equal(
          /風險偏低|溫和/.test(domain.phenomenon),
          false,
          `${domain.key} score 50–59 must not pair 中度牽動 with 風險偏低／溫和`,
        );
      }
    }
    const doubleLuCareer = calib.allDomains.find((d) => d.key === "careerMobility" && /雙祿共振/.test(d.trigger) && !/高壓疊忌/.test(d.trigger));
    if (doubleLuCareer) {
      assert.equal(
        /高壓疊忌/.test(doubleLuCareer.phenomenon),
        false,
        "雙祿共振 must not be narrated as 高壓疊忌 pressure",
      );
    }

    const fuYinBoard = calculateLiveQimenBoard(new Date("2026-03-02T09:10:00+08:00"));
    assert.notEqual(fuYinBoard.boardFormation, "常規活局", "2026-03-02 09:10 fixture must be a 伏吟/反吟 formation");
    const fuYinFocus = analyzeQimenInquiry(fuYinBoard, "career");
    assert.ok(fuYinFocus.warnings.some((w) => /伏吟|反吟/.test(w)), "YongShen warnings must include 星門反吟/伏吟");
    assert.notEqual(fuYinFocus.tone, "jade", "active structural warnings must not keep a jade positive badge");

    // 2026-12-31 Cross-Engine Classical Benchmarks (XuanKong, DaLiuRen, DST Parity, Qimen JiGong, Vedic Parihara, FengShui LiChun)
    {
      const { calculateXuanKongHouseChart } = await import("@/lib/engines/xuankongAndBazhaiEngine");
      const { castDaLiuRenOracle } = await import("@/lib/engines/daliurenEngine");
      const { birthInputToUtcDate, calculateNatalChart } = await import("@/lib/engines/natalChartEngine");
      const { detectVedicYogas, calculateAshtakootaGunaMilan } = await import("@/lib/engines/vedicYogaAndCompatEngine");
      const { calculateFengShui } = await import("@/lib/engines/fengShuiAndCyclesEngine");

      // 1. Xuan Kong Period 9 子山午向: Star 5 inherits Period Star 9 Yin flight -> 雙星會坐 (9/9 in Palace 1)
      const xk9 = calculateXuanKongHouseChart(9, "午");
      const xk9P1 = xk9.palaces.find((p) => p.palaceNum === 1);
      assert.equal(xk9.formation, "雙星會坐", "Period 9 子山午向 must resolve 雙星會坐");
      assert.equal(xk9P1?.mountainStar, 9, "Period 9 子山午向 Palace 1 mountain star must be 9");
      assert.equal(xk9P1?.waterStar, 9, "Period 9 子山午向 Palace 1 water star must be 9");

      // 2. DaLiuRen classical Nine Zongmen transmissions
      const dlrMao = castDaLiuRenOracle("虎視", new Date("2026-03-05T13:10:00+08:00"));
      assert.deepEqual(dlrMao.transmissions.map((t) => t.branch), ["丑", "午", "酉"], "陽日昴星虎視轉蓬須為 初=酉上、中=支上、末=干上");
      const dlrBie = castDaLiuRenOracle("別責", new Date("2026-03-28T13:10:00+08:00"));
      assert.equal(dlrBie.transmissions[1].branch, dlrBie.fourClasses?.[0].upper, "別責中傳須取干上神");
      assert.equal(dlrBie.transmissions[2].branch, dlrBie.fourClasses?.[0].upper, "別責末傳須取干上神");
      const dlrBa = castDaLiuRenOracle("八專", new Date("2026-02-02T17:20:00+08:00"));
      assert.equal(dlrBa.transmissions[1].branch, dlrBa.fourClasses?.[0].upper, "八專中傳須取干上神");
      assert.equal(dlrBa.transmissions[2].branch, dlrBa.fourClasses?.[0].upper, "八專末傳須取干上神");
      const dlrFan = castDaLiuRenOracle("井欄", new Date("2026-03-04T09:10:00+08:00"));
      assert.deepEqual(dlrFan.transmissions.map((t) => t.branch), ["亥", "未", "丑"], "無克反吟井欄射須為 初=日驛馬、中=支上、末=干上");

      // 3. Historical DST parity in birthInputToUtcDate / calculateNatalChart
      const shBase = { name: "SH", calendarType: "solar", date: "1988-07-15", time: "10:30", gender: "male", longitude: 121.4737, latitude: 31.2304, timezoneOffset: 8 };
      const shDstUtc = birthInputToUtcDate(shBase);
      const shClockUtc = birthInputToUtcDate({ ...shBase, timeConvention: "clock" });
      assert.equal(shDstUtc.toISOString(), "1988-07-15T01:30:00.000Z", "Shanghai 1988 DST must roll back 1h to 01:30Z");
      assert.equal(shClockUtc.toISOString(), "1988-07-15T02:30:00.000Z", "Clock convention must bypass DST rollback");
      const shDstChart = calculateNatalChart(shBase);
      const shClockChart = calculateNatalChart({ ...shBase, timeConvention: "clock" });
      assert.notEqual(shDstChart.ascendantDegree, shClockChart.ascendantDegree, "DST rollback must shift natal ASC");

      // 4. Qimen jiGong="yinyang" Yang-Dun attaches 天禽 to 天任 (Palace 8)
      const qmYY = calculateLiveQimenBoard(new Date("2026-03-15T10:30:00+08:00"), { jiGong: "yinyang" });
      const hostRen = qmYY.palaces.find((p) => p.star.includes("(禽)"));
      assert.equal(qmYY.dunType, "陽遁");
      assert.equal(hostRen?.star, "天任(禽)", "陽遁陰陽寄宮須寄艮八天任");
      assert.ok(Boolean(hostRen?.carriedStem), "天任(禽) must carry center-5 stem");

      // 5. Vedic epoch-accurate Lahiri & Ashtakoota Nadi Dosha Parihara
      const v1960 = detectVedicYogas(shDstChart, undefined, "1960-06-15");
      const v2026 = detectVedicYogas(shDstChart, undefined, "2026-06-15");
      assert.ok(v1960.ayanamshaDeg < v2026.ayanamshaDeg, "Lahiri ayanamsa must increase with epoch");
      const nadiExempt = calculateAshtakootaGunaMilan(1, 4).kootas.find((k) => k.key === "nadi");
      const nadiSamePada = calculateAshtakootaGunaMilan(1, 1).kootas.find((k) => k.key === "nadi");
      assert.equal(nadiExempt?.score, 8, "Same Nakshatra different Pada must trigger Nadi Dosha Parihara exemption");
      assert.ok(nadiExempt?.detail.includes("同宿異足免煞"));
      assert.equal(nadiSamePada?.score, 0, "Identical Nakshatra and Pada must keep Nadi score 0");

      // 6. FengShui BaZhai MingGua exact LiChun boundary (2025-02-03 vs 2025-02-04)
      const fsPre = calculateFengShui(2025, 2, 3, "male", 2026, 20, 0);
      const fsPost = calculateFengShui(2025, 2, 4, "male", 2026, 12, 0);
      assert.notEqual(fsPre.kuaNumber, fsPost.kuaNumber, "2025-02-03 pre-LiChun vs 2025-02-04 post-LiChun must differ in kuaNumber");

      // 7. Compatibility audit: 僕役 vs 交友 lookup, jointElements===100, strict A<->B symmetry, peer outer-planet discount
      const { lookupZiWeiFlyingNote, lookupZiWeiFlyingLensTips } = await import("@/lib/data/compatibilityNarrativeDB");
      assert.equal(
        lookupZiWeiFlyingNote("化祿", "僕役"),
        lookupZiWeiFlyingNote("化祿", "交友宮"),
        "lookupZiWeiFlyingNote must normalize iztro 僕役 to 交友宮 instead of falling back to 命宮",
      );
      assert.ok(
        lookupZiWeiFlyingLensTips("化祿", "僕役").businessTip.includes("商業帶財核心位"),
        "僕役 must classify as a business palace in lookupZiWeiFlyingLensTips",
      );
      const { calculateCompatibility } = await import("@/lib/engines/compatibilityEngine");
      const cmpA = { name: "對稱甲", calendarType: "solar", date: "1992-08-18", time: "09:30", gender: "male", longitude: 121.56, latitude: 25.03, timezoneOffset: 8, targetYear: 2026 };
      const cmpB = { name: "對稱乙", calendarType: "solar", date: "1995-03-22", time: "18:45", gender: "female", longitude: 121.56, latitude: 25.03, timezoneOffset: 8, targetYear: 2026 };
      const cAB = calculateCompatibility(cmpA, cmpB);
      const cBA = calculateCompatibility(cmpB, cmpA);
      const jointSum = Object.values(cAB.compositeProfile.jointElements).reduce((acc, v) => acc + v, 0);
      assert.equal(jointSum, 100, `compositeProfile.jointElements must sum to 100, got ${jointSum}`);
      assert.equal(cAB.score, cBA.score, "Compat overall score must be strictly symmetric");
      assert.equal(cAB.ziweiMutualSiHua.score, cBA.ziweiMutualSiHua.score, "Compat ziwei score must be strictly symmetric");
      assert.equal(cAB.westernSynastry.score, cBA.westernSynastry.score, "Compat western synastry score must be strictly symmetric");
      assert.equal(cAB.lensProfiles.romance.score, cBA.lensProfiles.romance.score, "Compat romance lens must be strictly symmetric");
      assert.equal(cAB.lensProfiles.business.score, cBA.lensProfiles.business.score, "Compat business lens must be strictly symmetric");
      assert.equal(cAB.compositeProfile.sharedLuckyElement, cBA.compositeProfile.sharedLuckyElement, "Compat sharedLuckyElement must be strictly symmetric");
      assert.deepEqual(
        cAB.fiveDimensions.map((d) => d.score),
        cBA.fiveDimensions.map((d) => d.score),
        "Compat 5D scores must be strictly symmetric",
      );
      assert.deepEqual(
        cAB.sharedAnnualForecast.years.map((y) => y.synchronyScore),
        cBA.sharedAnnualForecast.years.map((y) => y.synchronyScore),
        "Compat 3-year synchrony scores must be strictly symmetric",
      );
      // Same-year peers sharing outer planets should stay well-calibrated (no outer-conjunction spike)
      const peerB = { ...cmpB, date: "1992-08-29", time: "21:15" };
      const cPeer = calculateCompatibility(cmpA, peerB);
      assert.ok(cPeer.westernSynastry.score < 96, `Same-year peer western synastry must not spike to cap (got ${cPeer.westernSynastry.score})`);
    }
  });

}
