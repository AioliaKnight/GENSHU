/**
 * Suite: Living-Chart & Computational Metaphysics (5 domain suites; retired camera rPPG removed)
 */
export async function run(ctx) {
  const { assert, fs, path, ROOT, SRC, sampleInput, test, getUnified } = ctx;
  void SRC;
  void ROOT;

  await test("02.1 Bayesian 6D Prior, IRT/CAT Psychometrics & Anti-Barnum Calibration", async () => {
    // --- 02.1 Next-Gen Computational Metaphysics Phase 1: 6D Prior Vector, Conjugate Bayesian Living-Chart, Softmax Weights & Anti-Barnum Audit ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        extractTenSystemPriorVector,
        computeBayesianLivingChart,
        computeAntiBarnumDiscriminability,
        buildPhase1DecisionGuardrails,
        BEHAVIOR_AXES,
      } = await import("../../src/lib/engines/computationalMetaphysicsEngine.ts");

      const samples = [
        { name: "甲子男", date: "1984-02-14", time: "08:30", gender: "male", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 },
        { name: "庚午女", date: "1990-07-22", time: "21:15", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 },
        { name: "丙寅男", date: "1986-11-05", time: "14:40", gender: "male", city: "高雄", longitude: 120.31, latitude: 22.62, targetYear: 2026 },
        { name: "癸酉女", date: "1993-04-18", time: "03:20", gender: "female", city: "台中", longitude: 120.68, latitude: 24.14, targetYear: 2026 },
        { name: "戊辰男", date: "1988-09-29", time: "18:55", gender: "male", city: "東京", longitude: 139.69, latitude: 35.68, targetYear: 2026 },
        { name: "乙亥女", date: "1995-12-11", time: "11:05", gender: "female", city: "台北", longitude: 121.56, latitude: 25.03, targetYear: 2026 },
      ];

      const priors = await Promise.all(samples.map(async (s) => extractTenSystemPriorVector(await getUnified(s))));
      for (const pr of priors) {
        assert.ok(pr.consensusScore >= 25 && pr.consensusScore <= 96, "Consensus score in valid range");
        assert.equal(Object.keys(pr.vector).length, 6, "Must output 6D behavior vector");
        for (const ax of BEHAVIOR_AXES) {
          assert.ok(pr.vector[ax.id] >= 15 && pr.vector[ax.id] <= 92, `Axis ${ax.id} prior in valid range`);
        }
      }

      // Anti-Barnum discriminability across 6 distinct birth charts
      const audit = computeAntiBarnumDiscriminability(priors);
      assert.equal(audit.sampleCount, 6);
      assert.equal(audit.pairCount, 15);
      assert.ok(audit.passed, `Anti-Barnum audit must pass (MAD=${audit.meanAbsoluteDivergence}, cosDist=${audit.meanCenteredCosineDistance})`);

      // Conjugate Normal-Normal Bayesian update shrinks uncertainty & shifts posterior toward observation
      const baseLiving = computeBayesianLivingChart(priors[0], {});
      const calLiving = computeBayesianLivingChart(priors[0], {
        psychometricSelfScores: { O: 88, C: 32, E: 82, A: 40, S: 75, R: 86 },
        milestoneEvents: [
          { id: "e1", year: 2023, title: "創業轉折", domain: "career", valence: 2, intensity: 5 },
          { id: "e2", year: 2024, title: "財務回撤", domain: "wealth", valence: -1, intensity: 4 },
        ],
      });
      assert.equal(baseLiving.calibrationStatus, "prior_only");
      assert.equal(calLiving.calibrationStatus, "living_calibrated");
      assert.ok(calLiving.overallConfidencePct > baseLiving.overallConfidencePct, "Calibrated posterior confidence must exceed prior-only");
      assert.ok(calLiving.axes.O.posteriorStd < calLiving.axes.O.priorStd, "Posterior std must strictly decrease after observation");

      // Softmax adapted weights must sum to ~1.0
      const weightSum = calLiving.systemWeights.reduce((acc, s) => acc + s.adaptedWeight, 0);
      assert.ok(Math.abs(weightSum - 1) < 0.02, `Softmax weights must sum to ~1.0 (got ${weightSum})`);

      // Dual-clock counterfactual guardrail preview
      const preview = buildPhase1DecisionGuardrails(calLiving, 35, "entrepreneurship");
      assert.ok(preview.guardrails.length >= 3 && preview.cbtReframePrompt.includes("CBT"), "Must return CBT reframe & guardrails");

      // Verify standalone /living-chart route & architecture spec doc exist
      assert.ok(fs.existsSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md")), "Architecture spec doc must exist");
      assert.ok(fs.existsSync(path.join(process.cwd(), "src/components/panels/LivingChartLabPanel.tsx")), "Standalone LivingChartLabPanel must exist");
      const { getStudioRouteBySlug } = await import("../../src/lib/seoRoutes.ts");
      assert.equal(getStudioRouteBySlug("living-chart")?.tab, "living-chart", "/living-chart route must resolve to living-chart tab");
    }
    // --- 02.2 Computational Metaphysics v2.0: Prior-Initialized IRT/CAT, ECR-R Attachment, Cosinor OLS & SCM DoWhy Refutation ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        extractTenSystemPriorVector,
        computeBayesianLivingChart,
        fitCosinorRhythm,
        buildScmCounterfactualAnalysis,
      } = await import("../../src/lib/engines/computationalMetaphysicsEngine.ts");
      const {
        evaluateCatSession,
        evaluateAttachmentMini,
        IRT_CAT_ITEM_BANK,
      } = await import("../../src/lib/engines/adaptivePsychometricsEngine.ts");

      assert.equal(IRT_CAT_ITEM_BANK.length, 30, "IRT/CAT bank must contain 30 calibrated items (5 per axis)");

      const analysis = await getUnified({
        name: "測試者",
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });
      const prior = extractTenSystemPriorVector(analysis);

      // 1) IRT/CAT adaptive simulation: SE must monotonically decrease & terminate <= 12 items
      let responses = [];
      let session = evaluateCatSession(prior, responses, { maxItems: 12, seThreshold: 0.48 });
      const initialMeanSe = session.meanSe;
      assert.ok(session.nextItem !== null && session.nextItemFisherInfo > 0, "Initial CAT must pick positive Fisher Info item");

      while (!session.isComplete && session.nextItem) {
        responses = [...responses, { itemId: session.nextItem.id, rawChoice: 4 }];
        session = evaluateCatSession(prior, responses, { maxItems: 12, seThreshold: 0.48 });
      }
      assert.ok(session.isComplete && session.totalAnswered <= 12, "CAT must complete within maxItems");
      assert.ok(session.meanSe < initialMeanSe, `CAT mean SE must decrease (${session.meanSe} < ${initialMeanSe})`);

      // 2) ECR-R 4 Bartholomew styles classification
      const sec = evaluateAttachmentMini({ ATT1: 1, ATT2: 1, ATT3: 5, ATT4: 1, ATT5: 1, ATT6: 5 });
      const anx = evaluateAttachmentMini({ ATT1: 5, ATT2: 5, ATT3: 1, ATT4: 1, ATT5: 1, ATT6: 5 });
      const avo = evaluateAttachmentMini({ ATT1: 1, ATT2: 1, ATT3: 5, ATT4: 5, ATT5: 5, ATT6: 1 });
      const fea = evaluateAttachmentMini({ ATT1: 5, ATT2: 5, ATT3: 1, ATT4: 5, ATT5: 5, ATT6: 1 });
      assert.equal(sec?.styleId, "secure");
      assert.equal(anx?.styleId, "anxious");
      assert.equal(avo?.styleId, "avoidant");
      assert.equal(fea?.styleId, "fearful");

      // 3) Cosinor OLS exact recovery on synthetic wave: E(t) = 70 + 15 * cos(2*pi*t/7 - pi/2)
      const w = (2 * Math.PI) / 7;
      const synthetic = [0, 1, 2, 3, 4, 5, 6].map((d) => ({
        id: `d${d}`,
        dayIndex: d,
        energy: 70 + 15 * Math.cos(w * d - Math.PI / 2),
      }));
      const cos = fitCosinorRhythm(synthetic, 7);
      assert.equal(cos.status, "fitted");
      assert.ok(Math.abs(cos.mesor - 70) < 0.5, `Cosinor MESOR recovery error too large: ${cos.mesor}`);
      assert.ok(Math.abs(cos.amplitude - 15) < 0.5, `Cosinor amplitude recovery error too large: ${cos.amplitude}`);
      assert.ok(cos.rSquared > 0.99, `Cosinor R^2 on noiseless wave must be ~1.0 (got ${cos.rSquared})`);

      // 4) SCM Counterfactual & DoWhy-style Refutation sensitivity
      const living = computeBayesianLivingChart(prior, { psychometricSelfScores: session.scores0to100 });
      const scm = buildScmCounterfactualAnalysis(living, 75, "entrepreneurship", cos);
      assert.ok(scm.assumptions.length >= 3, "SCM must state >= 3 explicit causal assumptions");
      assert.ok(scm.ateWithGuardrail > 0 && scm.expectedOutcomeGuarded > scm.expectedOutcomeImpulse, "CBT guardrail intervention must show positive ATE");
      assert.ok(scm.unobservedConfounderFlipThreshold > 0, "Must compute unobserved confounder flip threshold");

      const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
      assert.ok(docSrc.includes("v2.0") && docSrc.includes("Cosinor") && docSrc.toLowerCase().includes("dowhy"), "Architecture doc must reflect v2.0 upgrades");
    }
    // --- 02.15 Psychometric Lab Suite: 3-in-1 battery scoring & monotonic IRT-EAP precision gain ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        OCEAN_ITEMS,
        JUNG8_ITEMS,
        DECISION_ITEMS,
        evaluatePsychometricSuite,
      } = await import("../../src/lib/engines/living-chart/psychometricLabSuiteEngine.ts");

      const analysis = await getUnified(sampleInput);
      const emptyEval = evaluatePsychometricSuite({ ocean: {}, jung8: {}, decision: {} }, analysis);
      assert.equal(emptyEval.irt.answeredTotal, 0);
      assert.equal(emptyEval.irt.precisionGainPct, 0);

      const oceanAnswers = Object.fromEntries(OCEAN_ITEMS.map((item, idx) => [item.id, ((idx % 5) + 1)]));
      const jungAnswers = Object.fromEntries(JUNG8_ITEMS.map((item, idx) => [item.id, idx % 2 === 0 ? "A" : "B"]));
      const decisionAnswers = Object.fromEntries(DECISION_ITEMS.map((item, idx) => [item.id, ((idx % 4) + 1)]));

      const fullEval = evaluatePsychometricSuite(
        { ocean: oceanAnswers, jung8: jungAnswers, decision: decisionAnswers },
        analysis,
      );
      assert.equal(fullEval.ocean.isComplete, true);
      assert.equal(fullEval.jung8.isComplete, true);
      assert.equal(fullEval.decision.isComplete, true);
      assert.ok(fullEval.irt.answeredTotal === fullEval.irt.totalQuestions);
      assert.ok(fullEval.irt.precisionGainPct > emptyEval.irt.precisionGainPct, "Answering items must raise IRT-EAP precision gain");
      assert.ok(fullEval.synthesisHeadline.length > 0, "Must generate a synthesis headline");
    }
  });

  await test("02.2 Daily EMA Pulse, Idiographic N=1 Dynamics & PWA Notification SW", async () => {
    // --- 02.5 Daily Rotating EMA Pulse (21-Day Bank), Precision Convergence & PWA Notification SW ---
    {
      const fs = await import("node:fs");
      const path = await import("node:path");
      const {
        DAILY_EMA_QUESTION_BANK,
        getTodayEmaQuestion,
        computeDailyEmaPrecision,
      } = await import("../../src/lib/engines/dailyEmaPulseEngine.ts");

      assert.equal(DAILY_EMA_QUESTION_BANK.length, 21, "Daily EMA bank must have 21 rotating questions");
      const uniqueIds = new Set(DAILY_EMA_QUESTION_BANK.map((q) => q.id));
      assert.equal(uniqueIds.size, 21, "All 21 daily EMA question IDs must be unique");

      const q1 = getTodayEmaQuestion("2026-12-14", []);
      const q2 = getTodayEmaQuestion("2026-12-14", [q1.id]);
      assert.notEqual(q1.id, q2.id, "Answered question must rotate to a different unanswered question");

      const p0 = computeDailyEmaPrecision([]);
      const p7 = computeDailyEmaPrecision(
        Array.from({ length: 7 }, (_, i) => ({
          dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
          questionId: DAILY_EMA_QUESTION_BANK[i].id,
          axis: DAILY_EMA_QUESTION_BANK[i].axis,
          score: 4,
          answeredAt: new Date().toISOString(),
        }))
      );
      const p21 = computeDailyEmaPrecision(
        Array.from({ length: 21 }, (_, i) => ({
          dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
          questionId: DAILY_EMA_QUESTION_BANK[i].id,
          axis: DAILY_EMA_QUESTION_BANK[i].axis,
          score: 4,
          answeredAt: new Date().toISOString(),
        }))
      );

      assert.ok(p7.precisionPct > p0.precisionPct, "7-day precision must exceed Day 0 baseline");
      assert.ok(p21.precisionPct > p7.precisionPct, "21-day precision must exceed 7-day precision");
      assert.equal(p7.streakDays, 7, "Consecutive 7-day entries must yield streakDays = 7");

      const swSrc = fs.readFileSync(path.join(process.cwd(), "public/sw.js"), "utf8");
      assert.ok(swSrc.includes("notificationclick") && swSrc.includes("/living-chart"), "sw.js must handle notificationclick to /living-chart");
    }
    // --- 02.6 Idiographic N=1 Continuous-Time Dynamics, EMA QC, Solar-Term Pixels, Life-Line Overlay & VAPID Web Push ---
    {
      const fs = await import("node:fs");
      const path = await import("node:path");
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        computeIdiographicDynamics,
        buildSolarTermPixelGrid,
        computeLifeLineOverlay,
      } = await import("../../src/lib/engines/idiographicDynamicsEngine.ts");

      // 1) Continuous-time carryover & EMA quality control
      const sampleEntries = [
        { dateKey: "2026-12-01", questionId: "ema_01", axis: "E", score: 2, answeredAt: "2026-12-01T12:00:00Z" },
        { dateKey: "2026-12-02", questionId: "ema_02", axis: "S", score: 3, answeredAt: "2026-12-02T12:00:00Z" },
        { dateKey: "2026-12-04", questionId: "ema_03", axis: "O", score: 4, answeredAt: "2026-12-04T12:00:00Z" },
        { dateKey: "2026-12-05", questionId: "ema_04", axis: "C", score: 5, answeredAt: "2026-12-05T12:00:00Z" },
        { dateKey: "2026-12-06", questionId: "ema_05", axis: "A", score: 4, answeredAt: "2026-12-06T12:00:00Z" },
        { dateKey: "2026-12-06_p1", questionId: "ema_06", axis: "R", score: 5, answeredAt: "2026-12-06T12:05:00Z" },
      ];
      const dyn = computeIdiographicDynamics(sampleEntries);
      assert.equal(dyn.qc.validDailyCount, 5, "Must isolate 5 valid daily check-ins from practice entry");
      assert.equal(dyn.qc.practiceCount, 1, "Must count 1 practice entry separately");
      assert.equal(dyn.qc.lowVarianceFlag, false, "Varied entries must not trigger lowVarianceFlag");
      assert.ok(dyn.recoveryHalfLifeDays >= 0.4 && dyn.recoveryHalfLifeDays <= 8.0, "Recovery half-life must be within valid bounds");

      const flatEntries = Array.from({ length: 5 }, (_, i) => ({
        dateKey: `2026-12-0${i + 1}`,
        questionId: `ema_0${i + 1}`,
        axis: "E",
        score: 3,
        answeredAt: `2026-12-0${i + 1}T12:00:00Z`,
      }));
      assert.equal(computeIdiographicDynamics(flatEntries).qc.lowVarianceFlag, true, "Identical 5-day scores must trigger lowVarianceFlag");

      // 2) Solar-Term Pixel Grid
      const pixels = buildSolarTermPixelGrid(sampleEntries, new Date("2026-12-14T00:00:00Z"), 28);
      assert.equal(pixels.length, 28, "Must render 28-day pixel grid");
      assert.ok(pixels.some((c) => c.solarTermTag === "大雪"), "28-day grid ending Dec 14 must include 大雪 solar term");

      // 3) Life-Line x DaYun Overlay
      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });
      const overlay = computeLifeLineOverlay(analysis, {});
      assert.equal(overlay.points.length, 6, "Life-Line overlay must have 6 age checkpoints");
      assert.ok(overlay.pearsonR >= -1 && overlay.pearsonR <= 1, "Pearson r must be in [-1, 1]");

      // 4) VAPID Web Push SW listener & API route existence
      const swSrc = fs.readFileSync(path.join(process.cwd(), "public/sw.js"), "utf8");
      assert.ok(swSrc.includes('addEventListener("push"'), "sw.js must listen for Web Push background events");
      const pushRoutePath = path.join(process.cwd(), "src/app/api/push/subscribe/route.ts");
      assert.ok(fs.existsSync(pushRoutePath), "VAPID /api/push/subscribe route must exist");
    }
  });

  await test("02.3 Neuro-Symbolic Causal Inference, Worldline Simulator & Decision Bandits", async () => {
    // --- 02.3 NS-CM v5.0 Experimental Neuro-Symbolic & Modern Psychology Lab Engine ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        extractTenSystemPriorVector,
        computeBayesianLivingChart,
      } = await import("../../src/lib/engines/computationalMetaphysicsEngine.ts");
      const {
        computeElementFlowAndYongShen,
        computeZiWeiSihuaGraph,
        computeBirthTimeSensitivity,
        computeDempsterShaferFusion,
        evaluateModernPsychologyV4,
      } = await import("../../src/lib/engines/neuroSymbolicLabEngine.ts");

      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });

      // 1) BaZi Coupled Element Flow & 4-Layer YongShen
      const baziAudit = computeElementFlowAndYongShen(analysis);
      assert.equal(baziAudit.flowRows.length, 5, "Must output 5 element flow rows");
      const postSum = baziAudit.flowRows.reduce((acc, r) => acc + r.postFlowPct, 0);
      assert.ok(Math.abs(postSum - 100) < 1.0, `Post-flow element percentages must sum ~100 (got ${postSum})`);
      assert.ok(baziAudit.fourLayerYongShen.tiaoHou.elements.length >= 1, "TiaoHou layer must be populated");
      assert.ok(baziAudit.provenance.length >= 2, "Must emit BaZi provenance nodes");

      // 2) ZiWei 12-Palace Signed Directed Sihua Multigraph
      const zwGraph = computeZiWeiSihuaGraph(analysis);
      assert.ok(zwGraph.edges.length >= 24, `ZiWei Sihua multigraph must emit >=24 directed edges (got ${zwGraph.edges.length})`);
      assert.ok(
        zwGraph.topPressurePalace.pressureInterval[0] <= zwGraph.topPressurePalace.pressureInterval[1],
        "Annotated pressure interval [l, u] must satisfy l <= u"
      );

      // 3) Birth-Time Perturbation Invariance Sweep
      const sens = computeBirthTimeSensitivity(analysis, 60);
      assert.equal(sens.features.length, 4, "Must evaluate 4 birth-time features");
      assert.ok(sens.overallInvariance >= 0 && sens.overallInvariance <= 100, "Invariance must be in [0, 100]");

      // 4) Dempster-Shafer Conflict-Preserving Fusion
      const ds = computeDempsterShaferFusion(analysis);
      assert.ok(ds.conflictMassK >= 0 && ds.conflictMassK < 1, `Conflict mass K must be in [0, 1) (got ${ds.conflictMassK})`);
      assert.ok(Math.abs(ds.combinedBelief + ds.combinedDisbelief + ds.combinedUncertainty - 1) < 0.05, "DS masses must sum ~1");

      // 5) Modern Psychology v4.0 (HEXACO + Schwartz + SDT/JD-R + Schema/ACT + Safety)
      const prior = extractTenSystemPriorVector(analysis);
      const living = computeBayesianLivingChart(prior, {});
      const psych = evaluateModernPsychologyV4({
        livingVector: living.posteriorVector,
        honestyHumility: 75,
        primaryValue: "autonomy",
        exhaustion: 5,
        cynicism: 5,
        autonomyScore: 1,
        topPressurePalaceName: zwGraph.topPressurePalace.palaceName,
      });
      assert.ok(psych.valueAlignmentPct >= 0 && psych.valueAlignmentPct <= 100, "Value alignment must be 0..100");
      assert.equal(psych.burnoutClassification, "結構性倦怠預警（非命格問題）", "High exhaustion/cynicism + low autonomy must trigger burnout warning");
      assert.equal(psych.safetyAlertTriggered, true, "Extreme distress state must trigger regional safety alert");
      assert.ok(psych.regionalSafetyResources.some((r) => r.phone === "1925"), "Must include Taiwan 1925 safety hotline");
    }
    // --- 02.4 NS-CM v6.0 Bio-Psycho-Cultural Anthropology, Worldline Simulator & Bayesian Birth Rectification ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const { extractTenSystemPriorVector, computeBayesianLivingChart } = await import(
        "../../src/lib/engines/computationalMetaphysicsEngine.ts"
      );
      const {
        computeCulturalEcosystemMatch,
        computeAnthropologicalLifeStage,
        computeWorldlineBranches,
        computeWuYunLiuQiRhythm,
        computeBayesianBirthRectification,
      } = await import("../../src/lib/engines/neuroSymbolicLabEngine.ts");
      const { CULTURAL_HUB_DB, ANTHROPOLOGICAL_LIFE_STAGES, MORAL_FOUNDATIONS_DB } = await import(
        "../../src/lib/data/anthropologyPsychMetaphysicsDb.ts"
      );

      assert.equal(CULTURAL_HUB_DB.length, 12, "Cultural Hub DB must contain 12 global ecosystems");
      assert.ok(ANTHROPOLOGICAL_LIFE_STAGES.length >= 7, "Life-stage DB must cover full lifespan");
      assert.equal(MORAL_FOUNDATIONS_DB.length, 6, "Moral Foundations DB must cover 6 foundations");

      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });
      const living = computeBayesianLivingChart(extractTenSystemPriorVector(analysis), {});

      const cult = computeCulturalEcosystemMatch(living.posteriorVector, 75);
      assert.equal(cult.topMatches.length, 3, "Must return top 3 cultural hub matches");
      assert.ok(cult.topMatches[0].matchScore >= cult.contrastHub.matchScore, "Top match must outrank contrast hub");

      const stage = computeAnthropologicalLifeStage(analysis, living.posteriorVector);
      assert.equal(stage.age, 38, "1988 -> 2026 must compute age 38");
      assert.equal(stage.topMoralFoundations.length, 2, "Must extract top 2 moral foundations");

      const wl = computeWorldlineBranches(analysis, living.posteriorVector, "side_hustle");
      assert.equal(wl.branches.length, 3, "Worldline simulator must output 3 parallel branches");
      assert.equal(wl.branches.filter((b) => b.recommendedTag).length, 1, "Exactly 1 branch must be recommended");

      const wy = computeWuYunLiuQiRhythm(2026, "木");
      assert.equal(wy.ganZhiYear, "丙午年", "2026 must map to 丙午年");
      assert.equal(wy.suiYun, "水運太過", "丙 year must map to 水運太過");

      const rect = computeBayesianBirthRectification(analysis, {
        majorChangeBefore30: "yes",
        stressStyle: "outward",
        achievementSource: "social_network",
      });
      assert.equal(rect.slots.length, 3, "Birth rectification must evaluate 3 adjacent Shichen slots");
      const pctSum = rect.slots.reduce((acc, s) => acc + s.posteriorPct, 0);
      assert.equal(pctSum, 100, `Posterior probabilities must sum to 100 (got ${pctSum})`);
    }
    // --- 02.7 NS-CM v7.0 (v8.9) IRT-EMA + Active Inference + Frozen-Forecast Ledger + WuYun Formula ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const { computeWuYunLiuQiRhythm } = await import("../../src/lib/engines/neuroSymbolicLabEngine.ts");
      const { selectAdaptiveEmaQuestion } = await import("../../src/lib/engines/dailyEmaPulseEngine.ts");
      const { computeActiveInferenceCompass } = await import("../../src/lib/engines/activeInferenceCausalEngine.ts");
      const {
        createFrozenForecastBatch,
        computeBrierCalibration,
      } = await import("../../src/lib/engines/forecastAuditLedger.ts");

      // 1) WuYun LiuQi 2026 Bing-Wu classical formula verification
      const wuyun2026 = computeWuYunLiuQiRhythm(2026, "火");
      assert.equal(wuyun2026.ganZhiYear, "丙午年");
      assert.equal(wuyun2026.suiYun, "水運太過");
      assert.equal(wuyun2026.siTian, "少陰君火司天");
      assert.equal(wuyun2026.zaiQuan, "陽明燥金在泉");
      assert.ok(wuyun2026.classicalFormulaNote.includes("丙辛化水"), "Must explain 丙辛化水 formula");
      assert.equal(wuyun2026.ruleProvenanceCode, "WYLQ-SW-丙午");

      // 2) IRT Adaptive EMA selection prioritizes unobserved axis
      const skewedEntries = [
        { dateKey: "2026-12-10", questionId: "ema_01", axis: "E", score: 4, answeredAt: "2026-12-10T12:00:00Z" },
        { dateKey: "2026-12-11", questionId: "ema_09", axis: "E", score: 4, answeredAt: "2026-12-11T12:00:00Z" },
        { dateKey: "2026-12-12", questionId: "ema_14", axis: "E", score: 4, answeredAt: "2026-12-12T12:00:00Z" },
      ];
      const sel = selectAdaptiveEmaQuestion("2026-12-14", skewedEntries, 0);
      assert.notEqual(sel.question.axis, "E", "IRT selector should prioritize unobserved axis over heavily sampled E");
      assert.ok(sel.uncertaintyReductionPct >= 5 && sel.uncertaintyReductionPct <= 26, "Uncertainty reduction % must be bounded");
      assert.ok(sel.ruleCode.startsWith("EMA-IRT-"), "Rule code must have EMA-IRT prefix");

      // 3) Active Inference & Counterfactual Causal Refutation
      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });
      const vec = { O: 74, C: 66, E: 62, A: 68, S: 58, R: 70 };
      const compass = computeActiveInferenceCompass(analysis, vec, 1.8);
      assert.equal(compass.epistemicPct + compass.pragmaticPct, 100, "Epistemic + Pragmatic must sum to 100%");
      assert.equal(
        compass.causalDecomposition.environmentTailwindPct + compass.causalDecomposition.personalLeveragePct,
        100,
        "Confounder + Treatment must sum to 100%",
      );
      assert.ok(compass.provenanceTags.length >= 3, "Must output at least 3 provenance tags");

      // 4) Frozen-Forecast Audit Ledger & Brier Calibration
      const batch = createFrozenForecastBatch(analysis, vec, "2026-12", "2026-12-01T00:00:00Z");
      assert.ok(batch.fingerprint.startsWith("GS-"), "Fingerprint must start with GS-");
      assert.equal(batch.items.length, 3, "Monthly forecast batch must contain 3 falsifiable claims");
      batch.items[0].outcome = 1;
      batch.items[1].outcome = 0.5;
      batch.items[2].outcome = 1;
      const cal = computeBrierCalibration([batch]);
      assert.equal(cal.totalScored, 3);
      assert.ok(cal.brierScore !== null && cal.brierScore >= 0 && cal.brierScore <= 1, "Brier score must be in [0, 1]");
    }
    // --- 02.8 NS-CM v8.0 (v9.9) Conformal ACI + Page-Hinkley CPD + Contextual UCB1 Bandit + 6D Keystone Network ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        extractTenSystemPriorVector,
        computeBayesianLivingChart,
      } = await import("../../src/lib/engines/computationalMetaphysicsEngine.ts");
      const {
        computeConformalForecastBand,
        detectLifeRegimeChangepoints,
        createEmptyBanditState,
        recordBanditFeedback,
        recommendContextualBanditAction,
        computeSixDimKeystoneNetwork,
      } = await import("../../src/lib/engines/nsCmV8DecisionEngine.ts");

      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });
      const living = computeBayesianLivingChart(extractTenSystemPriorVector(analysis), {});

      // 1) Adaptive Conformal Prediction (cold-start vs empirical ACI & monotonicity)
      const coldBand = computeConformalForecastBand(living, [], [], 0.1);
      assert.equal(coldBand.mode, "prior_bootstrap");
      assert.ok(coldBand.lowerBound <= coldBand.pointEstimate && coldBand.pointEstimate <= coldBand.upperBound, "Point estimate must lie inside conformal bounds");

      const steadyEma = Array.from({ length: 8 }, (_, i) => ({
        dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
        questionId: `ema_0${i + 1}`,
        axis: "E",
        score: i < 4 ? 3 : 4,
        answeredAt: `2026-12-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
      }));
      const emp90 = computeConformalForecastBand(living, steadyEma, [], 0.1);
      const emp75 = computeConformalForecastBand(living, steadyEma, [], 0.25);
      assert.equal(emp90.mode, "empirical_aci");
      assert.equal(emp90.calibrationCount, 8);
      assert.ok(emp90.halfWidth >= emp75.halfWidth, `90% conformal half-width (${emp90.halfWidth}) must be >= 75% half-width (${emp75.halfWidth})`);

      // 2) Online Changepoint Detection (synthetic upward step shift must trigger Page-Hinkley / ADWIN)
      const stepShiftEma = [
        { dateKey: "2026-12-01", questionId: "ema_01", axis: "E", score: 1, answeredAt: "2026-12-01T12:00:00Z" },
        { dateKey: "2026-12-02", questionId: "ema_02", axis: "S", score: 1, answeredAt: "2026-12-02T12:00:00Z" },
        { dateKey: "2026-12-03", questionId: "ema_03", axis: "C", score: 1, answeredAt: "2026-12-03T12:00:00Z" },
        { dateKey: "2026-12-04", questionId: "ema_04", axis: "O", score: 5, answeredAt: "2026-12-04T12:00:00Z" },
        { dateKey: "2026-12-05", questionId: "ema_05", axis: "E", score: 5, answeredAt: "2026-12-05T12:00:00Z" },
        { dateKey: "2026-12-06", questionId: "ema_06", axis: "S", score: 5, answeredAt: "2026-12-06T12:00:00Z" },
        { dateKey: "2026-12-07", questionId: "ema_07", axis: "R", score: 5, answeredAt: "2026-12-07T12:00:00Z" },
      ];
      const cpdShift = detectLifeRegimeChangepoints(analysis, stepShiftEma);
      assert.equal(cpdShift.emaShiftDetected, true, "Sharp step change (1->5) must trigger Page-Hinkley/ADWIN changepoint");
      assert.equal(cpdShift.emaShiftDirection, "upward");
      assert.ok(cpdShift.emaShiftDateKey !== null, "Detected changepoint must carry dateKey");

      // 3) Contextual Multi-Armed Action Bandit (feedback must lift posterior success rate)
      let store = createEmptyBanditState();
      const initialRec = recommendContextualBanditAction(analysis, living.posteriorVector, store);
      assert.equal(initialRec.arms.length, 5, "Bandit must evaluate 5 micro-intervention arms");
      assert.equal(initialRec.arms.filter((a) => a.isTopPick).length, 1, "Exactly 1 arm must be marked isTopPick");

      const targetArmId = initialRec.arms[initialRec.arms.length - 1].armId;
      const beforePct = initialRec.arms.find((a) => a.armId === targetArmId).posteriorSuccessPct;
      for (let k = 0; k < 5; k++) {
        store = recordBanditFeedback(store, initialRec.contextRegime, targetArmId, true);
      }
      const afterRec = recommendContextualBanditAction(analysis, living.posteriorVector, store);
      const afterPct = afterRec.arms.find((a) => a.armId === targetArmId).posteriorSuccessPct;
      assert.ok(afterPct > beforePct, `5 positive feedbacks must lift posterior success rate (${beforePct}% -> ${afterPct}%)`);

      // 4) 6D Psychological Network & Expected-Influence Centrality
      const net = computeSixDimKeystoneNetwork(living);
      assert.equal(net.nodes.length, 6, "Network must contain all 6 Living-Chart axes");
      assert.equal(net.nodes.filter((n) => n.isKeystone).length, 1, "Exactly 1 axis must be the Keystone Leverage Axis");
      assert.ok(net.edges.length >= 4, "Regularized 6D network must preserve >= 4 meaningful partial-correlation edges");
      assert.equal(net.nodes[0].axisId, net.keystoneNode.axisId, "Nodes must be sorted descending by Expected Influence");

      const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
      assert.ok(docSrc.includes("NS-CM v8.0") && docSrc.includes("MAPIE") && docSrc.includes("mabwiser"), "Architecture doc must document NS-CM v8.0 GitHub references");
    }
    // --- 02.9 NS-CM v9.0 (v9.11) tigramite PCMCI+ + CausalImpact BSTS + DML CATE + BoTorch Robust Pareto MVaR ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        extractTenSystemPriorVector,
        computeBayesianLivingChart,
      } = await import("../../src/lib/engines/computationalMetaphysicsEngine.ts");
      const {
        discoverTemporalCausalGraph,
        evaluateCausalImpactEvent,
        estimateHeterogeneousUplift,
        computeRobustParetoWorldlines,
      } = await import("../../src/lib/engines/nsCmV9FrontierEngine.ts");

      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });
      const living = computeBayesianLivingChart(extractTenSystemPriorVector(analysis), {});

      // 1) N=1 Lagged Temporal Causal Discovery (preview vs >=7-day empirical stream)
      const previewGraph = discoverTemporalCausalGraph([], living);
      assert.equal(previewGraph.mode, "insufficient_data");
      assert.equal(previewGraph.edges.length, 0, "Insufficient data must not fabricate causal edges");

      const tenDayEma = Array.from({ length: 10 }, (_, i) => ({
        dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
        questionId: `ema_${String((i % 21) + 1).padStart(2, "0")}`,
        axis: i % 2 === 0 ? "S" : "E",
        score: (i % 4) + 2,
        answeredAt: `2026-12-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
      }));
      const empGraph = discoverTemporalCausalGraph(tenDayEma, living);
      assert.equal(empGraph.mode, "empirical_stream");
      assert.equal(empGraph.dayCount, 10);

      // 2) CausalImpact BSTS Counterfactual Evaluation
      const ciReport = evaluateCausalImpactEvent(analysis, { 35: 88, 45: 90 }, 3);
      assert.equal(ciReport.series.length, 6, "CausalImpact series must cover all 6 age checkpoints");
      assert.ok(ciReport.series.every((pt) => pt.ciLower <= pt.counterfactual && pt.counterfactual <= pt.ciUpper), "Counterfactual must lie inside [ciLower, ciUpper]");
      assert.ok(ciReport.posteriorTailProb > 0 && ciReport.posteriorTailProb <= 0.5, "Posterior tail prob must be in (0, 0.5]");

      // 3) Heterogeneous Treatment Effects (DML / CATE)
      const cate = estimateHeterogeneousUplift(analysis, living);
      assert.equal(cate.strategies.length, 4, "Must evaluate 4 candidate strategies");
      assert.equal(cate.strategies.filter((s) => s.isOptimalPolicy).length, 1, "Exactly 1 strategy must be marked optimal");
      assert.ok(cate.strategies.every((s) => s.ciLower <= s.cateUpliftPts && s.cateUpliftPts <= s.ciUpper), "CATE point estimate must lie inside CI");

      // 4) Multi-Objective Robust Pareto Frontier (BoTorch MVaR)
      const pareto = computeRobustParetoWorldlines(analysis, living);
      assert.equal(pareto.portfolios.length, 7, "Must evaluate 7 strategy portfolios");
      assert.ok(pareto.paretoFront.length >= 2, "Pareto frontier must contain >= 2 non-dominated solutions");
      assert.equal(pareto.portfolios.filter((x) => x.isKneePick).length, 1, "Exactly 1 Pareto knee pick must be selected");
      assert.ok(pareto.kneePoint.isParetoOptimal, "Knee pick must belong to the non-dominated Pareto front");

      const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
      assert.ok(docSrc.includes("NS-CM v9.0") && docSrc.includes("tigramite") && docSrc.includes("CausalImpact") && docSrc.includes("EconML") && docSrc.includes("botorch"), "Architecture doc must document NS-CM v9.0 GitHub benchmarks");
    }
  });

  await test("02.4 Metaphysics-First Living Core, Modern v2.0 Modules & Backup Checksum", async () => {
    // --- 02.11 Metaphysics-First Living Core: Five Elements, Ten Gods & Sensor-Driven YongShen Shift ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        extractMetaphysicalPriorState,
        updateMetaphysicalLivingState,
      } = await import("../../src/lib/engines/metaphysicalLivingCoreEngine.ts");

      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });

      const prior = extractMetaphysicalPriorState(analysis);
      assert.equal(prior.fiveElements.length, 5, "Must output all 5 elements");
      assert.equal(prior.tenGods.length, 5, "Must output all 5 Ten-God groups");
      assert.equal(prior.yongShenModes.length, 4, "Must output all 4 YongShen modes");
      const priorSum = prior.fiveElements.reduce((a, b) => a + b.classicalPct, 0);
      assert.ok(Math.abs(priorSum - 100) <= 1.0, `Five elements must sum to ~100, got ${priorSum}`);

      // Baseline without sensors
      const baseline = updateMetaphysicalLivingState(analysis, {});
      assert.equal(baseline.observationCount, 0);

      // High-stress EMA should elevate guansha & shift YongShen/Qi
      const stressed = updateMetaphysicalLivingState(analysis, {
        emaEntries: [
          { dateKey: "2026-12-10", questionId: "q1", axis: "S", score: 1, answeredAt: "2026-12-10T10:00:00Z" },
          { dateKey: "2026-12-11", questionId: "q2", axis: "R", score: 1, answeredAt: "2026-12-11T10:00:00Z" },
          { dateKey: "2026-12-12", questionId: "q3", axis: "S", score: 2, answeredAt: "2026-12-12T10:00:00Z" },
        ],
        milestoneEvents: [
          { id: "m1", year: 2025, title: "高壓專案", domain: "health", valence: -1, intensity: 4 },
        ],
      });

      assert.equal(stressed.observationCount, 4);
      assert.equal(stressed.hasEmaSensor, true);
      const baseGuan = baseline.liveTenGods.find((g) => g.id === "guansha").liveScore;
      const stressGuan = stressed.liveTenGods.find((g) => g.id === "guansha").liveScore;
      assert.ok(stressGuan > baseGuan, `Stressed sensor must raise guansha tension (${stressGuan} > ${baseGuan})`);
      assert.ok(stressed.dayMasterStrengthPosteriorPct <= baseline.dayMasterStrengthPosteriorPct, "Fatigue + stress must not inflate day-master strength");

      const docSrc = fs.readFileSync(path.join(process.cwd(), "docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md"), "utf8");
      assert.ok(docSrc.includes("Metaphysics-First Living Core"), "Architecture doc must document Section 15 Metaphysics-First Living Core");
    }
    // --- 02.12 Modern Metaphysics v2.0: Kuramoto Phase Trigger, Hypergraph Balance, PySINDy Rules & CRPS+KOH ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        METAPHYSICAL_CORE_VERSION,
        updateMetaphysicalLivingState,
      } = await import("../../src/lib/engines/metaphysicalLivingCoreEngine.ts");

      const analysis = await getUnified({
        date: "1988-09-29",
        time: "18:55",
        gender: "male",
        city: "台北",
        longitude: 121.56,
        latitude: 25.03,
        targetYear: 2026,
      });

      const baseline = updateMetaphysicalLivingState(analysis, {});
      assert.equal(baseline.engineVersion, METAPHYSICAL_CORE_VERSION);
      assert.ok(baseline.v2Dynamics, "Must include v2Dynamics");
      assert.ok(
        baseline.v2Dynamics.kuramoto.orderParameterR >= 0 && baseline.v2Dynamics.kuramoto.orderParameterR <= 1,
        "Kuramoto order parameter R must be in [0, 1]",
      );
      assert.ok(baseline.v2Dynamics.kuramoto.criticalCouplingKc > 0, "Critical coupling Kc must be positive");
      assert.ok(baseline.v2Dynamics.hypergraphBalance.hyperedges.length >= 1, "Must include at least ZiWei 三方四正 hyperedge");
      assert.ok(baseline.v2Dynamics.sindyRules.length >= 1 && baseline.v2Dynamics.sindyRules.length <= 3, "PySINDy must select 1..3 sparse active rules");
      assert.equal(baseline.v2Dynamics.calibrationAudit.hasObservation, false);
      assert.equal(baseline.v2Dynamics.calibrationAudit.crpsScore, null);

      const observed = updateMetaphysicalLivingState(analysis, {
        emaEntries: [
          { dateKey: "2026-12-13", questionId: "q1", axis: "S", score: 1, answeredAt: "2026-12-13T10:00:00Z" },
          { dateKey: "2026-12-14", questionId: "q2", axis: "R", score: 2, answeredAt: "2026-12-14T10:00:00Z" },
        ],
      });

      assert.equal(observed.v2Dynamics.calibrationAudit.hasObservation, true);
      assert.ok(
        observed.v2Dynamics.calibrationAudit.crpsScore !== null && observed.v2Dynamics.calibrationAudit.crpsScore >= 0,
        "Observed CRPS score must be non-negative",
      );
      assert.ok(
        observed.v2Dynamics.kuramoto.effectiveCouplingKeff >= baseline.v2Dynamics.kuramoto.effectiveCouplingKeff,
        "Sensor tension must raise Kuramoto effective coupling",
      );
    }
    // --- 02.13 Living-Chart v2.0 Facade & JSON Backup/Restore Checksum + Allowlist Guard ---
    {
      const {
        LIVING_CHART_BACKUP_VERSION,
        createLivingChartBackupPayload,
        parseAndValidateLivingChartBackup,
      } = await import("../../src/lib/engines/livingChartFacade.ts");

      const payload = createLivingChartBackupPayload({
        genshu_daily_ema_entries_v1: JSON.stringify([{ dateKey: "2026-12-14", axis: "S", score: 4 }]),
        genshu_facial_scan_latest_v1: JSON.stringify({ heartRateBpm: 72, eyeFatiguePct: 30 }),
        genshu_living_chart_demo: JSON.stringify({ ok: true }),
        unrelated_evil_key: "should_be_stripped",
      });

      assert.equal(payload.schemaVersion, LIVING_CHART_BACKUP_VERSION);
      assert.equal(payload.keyCount, 2, "Must filter out retired facial keys and non-genshu keys");
      assert.equal("unrelated_evil_key" in payload.records, false);
      assert.equal("genshu_facial_scan_latest_v1" in payload.records, false);

      const valid = parseAndValidateLivingChartBackup(JSON.stringify(payload));
      assert.equal(valid.valid, true, "Valid backup JSON must pass checksum");
      assert.equal(valid.payload.keyCount, 2);

      const { fnv1a32 } = await import("../../src/lib/utils/mathCore.ts");
      const legacyRecords = {
        genshu_daily_ema_entries_v1: JSON.stringify([{ dateKey: "2026-12-14", axis: "S", score: 4 }]),
        genshu_facial_scan_latest_v1: JSON.stringify({ heartRateBpm: 72, eyeFatiguePct: 30 }),
        genshu_living_chart_demo: JSON.stringify({ ok: true }),
      };
      const legacyCanonical = JSON.stringify(
        Object.keys(legacyRecords).sort().map((k) => [k, legacyRecords[k]]),
      );
      const legacyBackup = {
        schemaVersion: LIVING_CHART_BACKUP_VERSION,
        exportedAt: "2026-12-14T09:00:00.000Z",
        keyCount: 3,
        checksum: fnv1a32(legacyCanonical).toString(16).padStart(8, "0"),
        records: legacyRecords,
      };
      const legacyRestored = parseAndValidateLivingChartBackup(JSON.stringify(legacyBackup));
      assert.equal(legacyRestored.valid, true, "Older backups containing retired facial keys must still restore");
      assert.equal(legacyRestored.payload.keyCount, 2, "Retired facial keys must be ignored on restore");
      assert.equal("genshu_facial_scan_latest_v1" in legacyRestored.payload.records, false);

      const tampered = { ...payload, records: { ...payload.records, genshu_living_chart_demo: "tampered" } };
      const invalid = parseAndValidateLivingChartBackup(JSON.stringify(tampered));
      assert.equal(invalid.valid, false, "Tampered backup JSON must fail checksum verification");
    }
  });

  await test("02.5 Predictive Forecast Engine: Online Hedge, Brier Shift & 30-Day Timeline", async () => {
    // --- 02.14 Predictive Forecast Engine: Online Hedge 100% sum, Brier shift, 30-day timeline & 3 falsifiable cards ---
    {
      const { runUnifiedAnalysis } = await import("../../src/lib/engines/multiSystemEngine.ts");
      const {
        extractTenSystemPriorVector,
        computeBayesianLivingChart,
        fitCosinorRhythm,
      } = await import("../../src/lib/engines/computationalMetaphysicsEngine.ts");
      const {
        computeOnlineHedgeWeights,
        buildPredictiveForecastBundle,
        computeZiWeiDailyTransit,
        FORECAST_ENGINE_VERSION,
      } = await import("../../src/lib/engines/living-chart/predictiveForecastEngine.ts");
      const V = FORECAST_ENGINE_VERSION;

      const baseHedge = computeOnlineHedgeWeights({});
      assert.equal(baseHedge.verifiedCount, 0);
      assert.equal(baseHedge.tracks.reduce((sum, t) => sum + t.weightPct, 0), 100, "Baseline Hedge weights must sum to 100%");
      assert.equal(baseHedge.tracks.length, 5, "Five real tracks");
      assert.equal(baseHedge.overallAccuracyPct, null, "No fake accuracy at zero verifications");
      assert.ok(baseHedge.tracks.every((t) => t.weightPct === 20), "Uniform 20% start");
      const legacyHedge = computeOnlineHedgeWeights({
        old1: { outcome: "hit", recordedAt: "2026-01-01T00:00:00Z", trackProbs: { bazi: 0.9, ziwei: 0.5, astro: 0.5, rhythm: 0.5 } },
      });
      assert.equal(legacyHedge.verifiedCount, 0, "Legacy four-track records reset");
      assert.equal(legacyHedge.resetExcludedCount, 1, "Reset count disclosed");
      const catHedge = computeOnlineHedgeWeights({
        "fc-friction-2026-12-29": { outcome: "hit", recordedAt: "2026-12-29T00:00:00Z", engineVersion: V, trackProbs: { bazi: 0.9, ziwei: 0.5, astro: 0.5, hd: 0.5, rhythm: 0.5 } },
      });
      assert.equal(catHedge.byCategory.friction.verifiedCount, 1, "Category scoring separate");
      assert.equal(catHedge.byCategory.breakthrough.verifiedCount, 0, "Categories do not mix");

      // Simulate one verified forecast where bazi was confident & right while astro was wrong
      const trainedHedge = computeOnlineHedgeWeights({
        f1: {
          outcome: "hit",
          recordedAt: "2026-12-17T12:00:00Z",
          engineVersion: V, trackProbs: { bazi: 0.9, ziwei: 0.5, astro: 0.15, hd: 0.5, rhythm: 0.6 },
        },
      });
      assert.equal(trainedHedge.verifiedCount, 1);
      assert.equal(trainedHedge.tracks.reduce((sum, t) => sum + t.weightPct, 0), 100, "Updated Hedge weights must sum to 100%");
      const baziW = trainedHedge.tracks.find((t) => t.id === "bazi").weightPct;
      const astroW = trainedHedge.tracks.find((t) => t.id === "astro").weightPct;
      assert.ok(baziW > astroW, `Accurate track bazi (${baziW}%) must outweigh inaccurate astro (${astroW}%)`);
      assert.equal(trainedHedge.bestTrack.id, "bazi");
      const trimmedHedge = computeOnlineHedgeWeights({
        v1: { outcome: "hit", recordedAt: "2026-12-01T00:00:00Z", engineVersion: V, trackProbs: { bazi: 0.9, ziwei: 0.85, astro: 0.8, hd: 0.8, rhythm: 0.8 } },
        v2: { outcome: "hit", recordedAt: "2026-12-02T00:00:00Z", engineVersion: V, trackProbs: { bazi: 0.85, ziwei: 0.8, astro: 0.75, hd: 0.8, rhythm: 0.8 } },
        v3: { outcome: "hit", recordedAt: "2026-12-03T00:00:00Z", engineVersion: V, trackProbs: { bazi: 0.88, ziwei: 0.82, astro: 0.78, hd: 0.8, rhythm: 0.79 } },
        v4: { outcome: "hit", recordedAt: "2026-12-04T00:00:00Z", engineVersion: V, trackProbs: { bazi: 0.86, ziwei: 0.81, astro: 0.76, hd: 0.8, rhythm: 0.82 } },
        v5: { outcome: "miss", recordedAt: "2026-12-05T00:00:00Z", engineVersion: V, trackProbs: { bazi: 0.95, ziwei: 0.95, astro: 0.95, hd: 0.95, rhythm: 0.95 } },
      });
      assert.ok(
        trimmedHedge.trimmedAccuracyPct > trimmedHedge.overallAccuracyPct,
        `Trimmed accuracy (${trimmedHedge.trimmedAccuracyPct}%) must resist single extreme miss vs raw (${trimmedHedge.overallAccuracyPct}%)`,
      );

      const analysis = await getUnified(sampleInput);
      const prior = extractTenSystemPriorVector(analysis);
      const living = computeBayesianLivingChart(prior, {});
      const cosinor = fitCosinorRhythm([], 7, 68);
      const bundle = buildPredictiveForecastBundle({
        analysis,
        living,
        cosinor,
        verifications: {},
      });

      assert.equal(bundle.timeline.length, 30, "Timeline must span exactly 30 days");
      for (const day of bundle.timeline) {
        assert.ok(day.breakthroughPct >= 5 && day.breakthroughPct <= 95);
        assert.ok(day.frictionPct >= 5 && day.frictionPct <= 95);
        assert.ok(day.rechargePct >= 5 && day.rechargePct <= 95);
        assert.ok(day.resonanceIndex >= 0 && day.resonanceIndex <= 100);
        assert.equal(day.transitDayGanZhi.length, 2, "Each forecast day must compute exact 2-char Sexagenary Day Pillar");
        assert.ok(day.transitSeverityLevel >= 0 && day.transitSeverityLevel <= 3);
        assert.ok(day.cues.breakthrough.length > 0 && day.cues.friction.length > 0 && day.cues.recharge.length > 0);
      }
      assert.equal(bundle.forecasts.length, 4, "Must output exactly 4 falsifiable forecasts (incl. mood)");
      assert.equal(bundle.calibration.length, 5, "Five-track calibration disclosed");
      assert.ok(bundle.calibration.every((c) => c.windowDays === 365), "One-year calibration window");
      assert.equal(bundle.calibration.find((c) => c.id === "ziwei").centerKind, "mean", "ZiWei daily varies, mean-centered");
      for (const day of bundle.timeline) {
        for (const id of ["bazi", "astro", "hd", "ziwei", "rhythm"]) {
          assert.ok(day.trackScores[id] >= 5 && day.trackScores[id] <= 95, `Calibrated ${id} in range`);
        }
      }
      const ziweiScores = new Set(bundle.timeline.map((d) => d.trackScores.ziwei));
      assert.ok(ziweiScores.size >= 3, "ZiWei monthly base + daily rhythm varies by day");
      assert.ok(bundle.timeline.every((d) => d.mainRiverPct === d.breakthroughPct), "One main river line");
      assert.ok(bundle.peaks.breakthrough && bundle.peaks.friction && bundle.peaks.recharge);
      assert.ok(
        bundle.natalConflictSeverity &&
          bundle.natalConflictSeverity.maxLevel >= 0 &&
          bundle.natalConflictSeverity.maxLevel <= 3 &&
          bundle.natalConflictSeverity.weightedTensionScore >= 0,
        "Predictive forecast bundle must expose graded natalConflictSeverity"
      );
      // Verify cross-chart forecast statement diversity (distinct Day Master / xiYong yields distinct copy)
      const altAnalysis = await getUnified({
        ...sampleInput,
        date: "1986-03-14",
        time: "15:20",
        gender: "female",
      });
      const altPrior = extractTenSystemPriorVector(altAnalysis);
      const altLiving = computeBayesianLivingChart(altPrior, {});
      const altBundle = buildPredictiveForecastBundle({
        analysis: altAnalysis,
        living: altLiving,
        cosinor,
        verifications: {},
      });
      assert.notEqual(
        bundle.forecasts.map((f) => f.statement).join("|"),
        altBundle.forecasts.map((f) => f.statement).join("|"),
        "Distinct natal charts must produce personalized, non-boilerplate forecast statements"
      );
      // --- 紫微流日交叉驗證：自寫口徑 vs iztro 公開口徑（MIT，只核對不抄碼）---
      {
        const { astro } = await import("iztro");
        const { Solar } = await import("lunar-typescript");
        const { computeSexagenaryDayPillar } = await import("../../src/lib/engines/baziInteractionsEngine.ts");
        const astrolabe = astro.bySolar("1991-8-4", 5, "male", true, "zh-TW");
        for (const [y, m, d] of [[2026, 12, 24], [2026, 12, 25], [2027, 1, 8], [2027, 1, 22], [2027, 2, 17]]) {
          const h = astrolabe.horoscope(`${y}-${m}-${d}`, 6);
          const lunar = Solar.fromYmd(y, m, d).getLunar();
          const mine = computeZiWeiDailyTransit({
            monthlyPalaceIndex: h.monthly.index,
            lunarDay: lunar.getDay(),
            dayStem: computeSexagenaryDayPillar(y, m, d).slice(0, 1),
          });
          assert.equal(mine.dailyPalaceIndex, h.daily.index, `ZiWei daily palace must match iztro ${y}-${m}-${d}`);
          assert.deepEqual(mine.mutagens, [...h.daily.mutagen], `ZiWei daily mutagens must match iztro ${y}-${m}-${d}`);
        }
        // 心情天氣分類記分不混其他類
        assert.ok(bundle.forecasts.some((f) => f.category === "mood"), "Mood forecast card exists");
        assert.ok(bundle.timeline.every((day) => day.moodPct >= 5 && day.moodPct <= 95), "Mood pct in range");
        assert.ok(bundle.timeline[0].cues.mood.length > 0, "Mood cue plain language");
        const moodHedge = computeOnlineHedgeWeights({
          "fc-mood-2026-12-29": { outcome: "hit", recordedAt: "2026-12-29T00:00:00Z", engineVersion: V, trackProbs: { bazi: 0.8, ziwei: 0.6, astro: 0.5, hd: 0.5, rhythm: 0.7 } },
        });
        assert.equal(moodHedge.byCategory.mood.verifiedCount, 1, "Mood scored separately");
        assert.equal(moodHedge.byCategory.friction.verifiedCount, 0, "Mood does not mix into friction");
        // 舊版（無版本標記）歸零排除
        const oldV = computeOnlineHedgeWeights({
          x: { outcome: "hit", recordedAt: "2026-12-01T00:00:00Z", trackProbs: { bazi: 0.9, ziwei: 0.5, astro: 0.5, hd: 0.5, rhythm: 0.5 } },
        });
        assert.equal(oldV.verifiedCount, 0, "Old engine-version records reset");
        assert.equal(oldV.resetExcludedCount, 1, "Reset disclosed");
      }
      // --- 共振真事件：R 邊界 + 無雜湊種子 ---
      {
        const { kuramotoOrderParameter } = await import("../../src/lib/engines/living-chart/metaphysicalV2Modules.ts");
        assert.ok(Math.abs(kuramotoOrderParameter([0, 0, 0, 0, 0]) - 1) < 1e-9, "Same phase R=1");
        const spread = [0, 1, 2, 3, 4].map((i) => (i / 5) * 2 * Math.PI);
        assert.ok(kuramotoOrderParameter(spread) < 0.01, "Uniform spread R~0");
        const src = fs.readFileSync(path.join(process.cwd(), "src/lib/engines/living-chart/metaphysicalV2Modules.ts"), "utf8");
        assert.ok(!src.includes("fnv1a32"), "Resonance must not use hash seed phases");
      }
      // --- 心情 EMA 二軸 ---
      {
        const { computeMoodWeather } = await import("../../src/lib/engines/living-chart/dailyEmaPulseEngine.ts");
        const few = computeMoodWeather([{ dateKey: "2026-12-24", valence: 0.8, arousal: 0.6, answeredAt: "2026-12-24T10:00:00Z" }]);
        assert.equal(few.status, "insufficient_data", "No synthetic mood sequence");
        assert.equal(few.valenceEma, null);
        const ready = computeMoodWeather([
          { dateKey: "2026-12-22", valence: 0.2, arousal: 0.3, answeredAt: "2026-12-22T10:00:00Z" },
          { dateKey: "2026-12-23", valence: 0.3, arousal: 0.4, answeredAt: "2026-12-23T10:00:00Z" },
          { dateKey: "2026-12-24", valence: 0.9, arousal: 0.8, answeredAt: "2026-12-24T10:00:00Z" },
        ]);
        assert.equal(ready.status, "ready");
        assert.ok(ready.valenceEma > 0.3 && ready.valenceEma < 0.9, "EMA smooths, not last value");
      }
      // --- Living-Chart Mathematical Calibration Regressions (Cosinor phase, OU CLS, Prequential Hedge, ECE) ---
      {
        const { computeIdiographicDynamics, buildSolarTermPixelGrid } = await import(
          "../../src/lib/engines/living-chart/idiographicDynamicsEngine.ts"
        );
        const { createFrozenForecastBatch, computeBrierCalibration } = await import(
          "../../src/lib/engines/living-chart/forecastAuditLedger.ts"
        );

        // 1) Cosinor phase sign: peak at dayOffset=2 must score higher than opposite trough at dayOffset=5
        const w7 = (2 * Math.PI) / 7;
        const peakAt2Samples = [0, 1, 2, 3, 4, 5, 6].map((d) => ({
          id: `c${d}`,
          dayIndex: d,
          energy: 65 + 20 * Math.cos(w7 * (d - 2)),
        }));
        const fittedPeak2 = fitCosinorRhythm(peakAt2Samples, 7, 65);
        assert.equal(fittedPeak2.status, "fitted");
        const fittedBundle = buildPredictiveForecastBundle({
          analysis,
          living,
          cosinor: fittedPeak2,
          verifications: {},
          baseDate: new Date("2026-12-27T04:00:00Z"),
        });
        assert.ok(
          fittedBundle.timeline[2].trackScores.rhythm > fittedBundle.timeline[5].trackScores.rhythm + 15,
          `Cosinor phase peak at d=2 (${fittedBundle.timeline[2].trackScores.rhythm}) must clearly exceed trough at d=5 (${fittedBundle.timeline[5].trackScores.rhythm})`
        );

        // Cache key must invalidate when fitted Cosinor parameters change on the same day
        const peakAt5Samples = [0, 1, 2, 3, 4, 5, 6].map((d) => ({
          id: `p${d}`,
          dayIndex: d,
          energy: 65 + 20 * Math.cos(w7 * (d - 5)),
        }));
        const fittedPeak5 = fitCosinorRhythm(peakAt5Samples, 7, 65);
        const fittedBundle5 = buildPredictiveForecastBundle({
          analysis,
          living,
          cosinor: fittedPeak5,
          verifications: {},
          baseDate: new Date("2026-12-27T04:00:00Z"),
        });
        assert.ok(
          fittedBundle5.timeline[5].trackScores.rhythm > fittedBundle5.timeline[2].trackScores.rhythm + 15,
          "Cache key must differentiate distinct fitted Cosinor parameters on same calendar day"
        );

        // 2) Unfitted rhythm must not dilute 4 real tracks toward 50
        const unfittedDay0 = bundle.timeline[0];
        const mean4 =
          (unfittedDay0.trackScores.bazi +
            unfittedDay0.trackScores.astro +
            unfittedDay0.trackScores.hd +
            unfittedDay0.trackScores.ziwei) /
          4;
        assert.ok(
          Math.abs(unfittedDay0.breakthroughPct - Math.round(mean4)) <= 1,
          `Unfitted breakthroughPct (${unfittedDay0.breakthroughPct}) must equal 4-track renormalized mean (${Math.round(mean4)})`
        );

        // 3) Prequential Online Hedge must outperform uniform 5-track average when one track is consistently accurate
        const seqVerif = Object.fromEntries(
          Array.from({ length: 8 }, (_, idx) => [
            `fc-breakthrough-2026-11-${String(idx + 1).padStart(2, "0")}`,
            {
              outcome: "hit",
              recordedAt: `2026-11-${String(idx + 1).padStart(2, "0")}T12:00:00Z`,
              engineVersion: V,
              trackProbs: { bazi: 0.92, ziwei: 0.2, astro: 0.2, hd: 0.2, rhythm: 0.2 },
            },
          ])
        );
        const seqHedge = computeOnlineHedgeWeights(seqVerif);
        const uniformBrier = Math.pow((0.92 + 0.2 * 4) / 5 - 1, 2); // ~0.430
        assert.ok(
          seqHedge.brierScore !== null && seqHedge.brierScore < uniformBrier - 0.1,
          `Prequential Online Hedge Brier (${seqHedge.brierScore}) must improve sharply over static uniform average (${uniformBrier.toFixed(3)})`
        );

        // 4) OU Conditional Least Squares must separate alternating noise from persistent regime
        const persistent = Array.from({ length: 14 }, (_, i) => ({
          dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
          questionId: `ema_${String(i + 1).padStart(2, "0")}`,
          axis: "E",
          score: i < 7 ? 1 : 5,
          answeredAt: `2026-12-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
        }));
        const alternating = Array.from({ length: 14 }, (_, i) => ({
          dateKey: `2026-12-${String(i + 1).padStart(2, "0")}`,
          questionId: `ema_${String(i + 1).padStart(2, "0")}`,
          axis: "E",
          score: i % 2 === 0 ? 1 : 5,
          answeredAt: `2026-12-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
        }));
        const dynPersist = computeIdiographicDynamics(persistent);
        const dynAlt = computeIdiographicDynamics(alternating);
        assert.ok(
          dynPersist.dailyCarryoverPhi >= 0.7 && dynAlt.dailyCarryoverPhi <= 0.2,
          `OU CLS must cleanly separate persistent (${dynPersist.dailyCarryoverPhi}) vs alternating (${dynAlt.dailyCarryoverPhi})`
        );

        // 5) Exact astronomical solar terms via lunar-typescript (2024 leap year 冬至 = 12/21)
        const leapGrid = buildSolarTermPixelGrid([], new Date("2024-12-25T04:00:00Z"), 10);
        assert.equal(
          leapGrid.find((c) => c.dateKey === "2024-12-21")?.solarTermTag,
          "冬至",
          "Astronomical solar term grid must place 2024 冬至 on 2024-12-21"
        );

        // 6) Deterministic Frozen Forecast batchId & ECE calculation
        const b1 = createFrozenForecastBatch(analysis, living.posteriorVector, "2026-12", "2026-12-01T00:00:00Z");
        const b2 = createFrozenForecastBatch(analysis, living.posteriorVector, "2026-12", "2026-12-01T00:00:00Z");
        assert.equal(b1.batchId, b2.batchId, "Frozen forecast batchId must be deterministic for same frozenAt");
        b1.items[0].outcome = 1;
        b1.items[1].outcome = 0;
        b1.items[2].outcome = 1;
        const brierCal = computeBrierCalibration([b1]);
        assert.ok(
          brierCal.expectedCalibrationError !== null &&
            brierCal.expectedCalibrationError >= 0 &&
            brierCal.expectedCalibrationError <= 1,
          "Brier calibration must report valid ECE in [0, 1]"
        );

        // 7) Dual-Harmonic Ridge Cosinor (7d social + 29.53d synodic cycle when n >= 14)
        const {
          evaluateCosinorAtDay,
          LUNAR_SYNODIC_PERIOD_DAYS,
        } = await import("../../src/lib/engines/living-chart/computationalMetaphysicsEngine.ts");
        const wLunar = (2 * Math.PI) / LUNAR_SYNODIC_PERIOD_DAYS;
        const dualSamples = Array.from({ length: 28 }, (_, d) => ({
          id: `dh_${d}`,
          dayIndex: d,
          energy: 64 + 10 * Math.cos(w7 * d - 0.5) + 14 * Math.cos(wLunar * d - 1.2),
        }));
        const dualFit = fitCosinorRhythm(dualSamples, 7, 64);
        assert.equal(dualFit.modelKind, "dual_harmonic_ridge", "28-day dual-frequency signal must activate dual_harmonic_ridge");
        assert.ok(dualFit.lunarHarmonic !== null && dualFit.lunarHarmonic.rSquaredGain >= 0.25, "Lunar harmonic must explain substantial variance gain");
        assert.ok(dualFit.rSquared > 0.95, `Dual-harmonic Ridge R^2 must be > 0.95 (got ${dualFit.rSquared})`);
        const evalD5 = evaluateCosinorAtDay(dualFit, 5);
        assert.ok(Math.abs(evalD5 - dualSamples[5].energy) < 4, `evaluateCosinorAtDay must recover dual-harmonic signal (${evalD5} vs ${dualSamples[5].energy})`);

        // 8) Discounted Online Hedge adapts faster across regime shift than non-discounted (gamma=1.0)
        const regimeVerifs = {};
        for (let i = 0; i < 12; i++) {
          regimeVerifs[`r_early_${i}`] = {
            outcome: "hit",
            recordedAt: `2026-08-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
            engineVersion: V,
            trackProbs: { bazi: 0.92, astro: 0.15, ziwei: 0.5, hd: 0.5, rhythm: 0.5 },
          };
        }
        for (let i = 0; i < 12; i++) {
          regimeVerifs[`r_late_${i}`] = {
            outcome: "hit",
            recordedAt: `2026-10-${String(i + 1).padStart(2, "0")}T12:00:00Z`,
            engineVersion: V,
            trackProbs: { bazi: 0.15, astro: 0.92, ziwei: 0.5, hd: 0.5, rhythm: 0.5 },
          };
        }
        const discountedHedge = computeOnlineHedgeWeights(regimeVerifs, 1.65, 0.92);
        const flatMemoryHedge = computeOnlineHedgeWeights(regimeVerifs, 1.65, 1.0);
        const discAstro = discountedHedge.tracks.find((t) => t.id === "astro").weightPct;
        const flatAstro = flatMemoryHedge.tracks.find((t) => t.id === "astro").weightPct;
        assert.ok(
          discAstro > flatAstro,
          `Discounted Hedge (${discAstro}%) must shift faster to newly accurate track than undiscounted (${flatAstro}%)`
        );

        // 9) Two-Axis Mood Weather closed loop adjusts near-term moodPct & rechargePct with horizon decay
        const lowMoodEntries = Array.from({ length: 5 }, (_, i) => ({
          dateKey: `2026-12-${String(23 + i).padStart(2, "0")}`,
          valence: 0.12,
          arousal: 0.14,
          answeredAt: `2026-12-${String(23 + i).padStart(2, "0")}T12:00:00Z`,
        }));
        const baseMoodBundle = buildPredictiveForecastBundle({
          analysis,
          living,
          cosinor,
          verifications: {},
          moodEntries: [],
          baseDate: new Date("2026-12-27T04:00:00Z"),
        });
        const lowMoodBundle = buildPredictiveForecastBundle({
          analysis,
          living,
          cosinor,
          verifications: {},
          moodEntries: lowMoodEntries,
          baseDate: new Date("2026-12-27T04:00:00Z"),
        });
        assert.ok(
          lowMoodBundle.timeline[0].moodPct < baseMoodBundle.timeline[0].moodPct - 5,
          `Low-valence mood loop must lower Day-0 moodPct (${lowMoodBundle.timeline[0].moodPct} < ${baseMoodBundle.timeline[0].moodPct})`
        );
        assert.ok(
          lowMoodBundle.timeline[0].rechargePct > baseMoodBundle.timeline[0].rechargePct + 5,
          `Low-arousal mood loop must raise Day-0 rechargePct (${lowMoodBundle.timeline[0].rechargePct} > ${baseMoodBundle.timeline[0].rechargePct})`
        );
        assert.ok(
          Math.abs(lowMoodBundle.timeline[0].moodPct - baseMoodBundle.timeline[0].moodPct) >
            Math.abs(lowMoodBundle.timeline[15].moodPct - baseMoodBundle.timeline[15].moodPct),
          "Mood loop effect must exponentially decay across forecast horizon"
        );

        // 10) BaZi XunKong (60-Jiazi void branches) classical exactness
        const { computeXunKongBranches } = await import(
          "../../src/lib/engines/living-chart/predictiveForecastEngine.ts"
        );
        assert.deepEqual(computeXunKongBranches("甲子"), ["戌", "亥"]);
        assert.deepEqual(computeXunKongBranches("甲戌"), ["申", "酉"]);
        assert.deepEqual(computeXunKongBranches("庚午"), ["戌", "亥"]);

        // 11) Level-2 Deterministic RSI Self-Training Meta-Optimizer (cold-start, evolution & zero-overfit gate)
        const {
          calibrateProbabilityLogit,
          runRsiSelfTrainingCycle,
          DEFAULT_RSI_META_POLICY,
        } = await import("../../src/lib/engines/living-chart/rsiSelfTrainingEngine.ts");
        assert.equal(calibrateProbabilityLogit(0.7, 1.0, 0), 0.7, "Identity temperature/bias must preserve probability");
        assert.ok(calibrateProbabilityLogit(0.85, 1.5, 0) < 0.85, "Temperature > 1 must soften overconfident probabilities");
        assert.equal(bundle.rsi.status, "observing", "Zero verifications must stay in honest observing mode");
        assert.equal(bundle.rsi.generation, 0);

        const mkObs = (id, idx, outcomeY, trackProbs) => ({
          id,
          recordedAt: `2026-${String(1 + Math.floor(idx / 28)).padStart(2, "0")}-${String(1 + (idx % 28)).padStart(2, "0")}T12:00:00Z`,
          outcomeY,
          trackProbs,
        });
        // Overconfident stream must evolve T > 1 and slash ECE
        const overconfObs = Array.from({ length: 24 }, (_, i) => {
          const high = i % 2 === 0;
          const hit = high ? (i % 5 !== 0 ? 1 : 0) : (i % 5 === 1 ? 1 : 0);
          const p = high ? 0.9 : 0.12;
          return mkObs(`oc_${i}`, i, hit, { bazi: p, astro: p, hd: p, ziwei: p, rhythm: 0.5 });
        });
        const overconfRep = runRsiSelfTrainingCycle(overconfObs);
        assert.equal(overconfRep.status, "evolved");
        assert.ok(overconfRep.generation >= 1 && overconfRep.activePolicy.temperature > 1.05, "RSI must raise temperature on overconfident stream");
        assert.ok(overconfRep.activeEval.ece < overconfRep.baselineEval.ece * 0.5, "RSI must sharply reduce ECE on overconfident stream");

        // Truly calibrated stream must remain stable_champion (anti-overfitting gate)
        const trueCalObs = Array.from({ length: 24 }, (_, i) => {
          const high = i % 2 === 0;
          const groupIdx = Math.floor(i / 2) % 4;
          const hit = high ? (groupIdx < 3 ? 1 : 0) : (groupIdx === 0 ? 1 : 0);
          const p = high ? 0.75 : 0.25;
          return mkObs(`tc_${i}`, i, hit, { bazi: p, astro: p, hd: p, ziwei: p, rhythm: p });
        });
        const trueCalRep = runRsiSelfTrainingCycle(trueCalObs);
        assert.equal(trueCalRep.status, "stable_champion", "Well-calibrated stream must not overfit");
        assert.equal(trueCalRep.generation, 0);
        assert.deepEqual(trueCalRep.activePolicy, DEFAULT_RSI_META_POLICY);
      }
    }
  });

}
