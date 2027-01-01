# GENSHU · 玄樞 — Codebase Map (Auto-Generated)

> **DO NOT HAND-EDIT.** Generated automatically by `npm run map:sync` (`scripts/gen-codebase-map.mjs`) and enforced by `npm run map:check` / `npm run sync:audit`.
> Agents: never edit a compatibility re-export shim; open the real `living-chart/` or `renderers/` module. Files marked `>1500L` must be filtered with a short script before loading (`skills/context-mode-hygiene/SKILL.md`).

## 1. Compatibility re-export shims (do not edit)

Detected **15** forwarding files under `src/lib/engines/`. Edit the destination module, not the shim.

| Shim | Forwards to |
| :--- | :--- |
| `src/lib/engines/activeInferenceCausalEngine.ts` | `src/lib/engines/living-chart/activeInferenceCausalEngine.ts` |
| `src/lib/engines/adaptivePsychometricsEngine.ts` | `src/lib/engines/living-chart/adaptivePsychometricsEngine.ts` |
| `src/lib/engines/computationalMetaphysicsEngine.ts` | `src/lib/engines/living-chart/computationalMetaphysicsEngine.ts` |
| `src/lib/engines/crystalBraceletRenderer.ts` | `src/lib/renderers/crystalBraceletRenderer.ts` |
| `src/lib/engines/dailyEmaPulseEngine.ts` | `src/lib/engines/living-chart/dailyEmaPulseEngine.ts` |
| `src/lib/engines/forecastAuditLedger.ts` | `src/lib/engines/living-chart/forecastAuditLedger.ts` |
| `src/lib/engines/idiographicDynamicsEngine.ts` | `src/lib/engines/living-chart/idiographicDynamicsEngine.ts` |
| `src/lib/engines/livingChartBackup.ts` | `src/lib/engines/living-chart/livingChartBackup.ts` |
| `src/lib/engines/livingChartFacade.ts` | `src/lib/engines/living-chart/livingChartFacade.ts` |
| `src/lib/engines/metaphysicalLivingCoreEngine.ts` | `src/lib/engines/living-chart/metaphysicalLivingCoreEngine.ts` |
| `src/lib/engines/metaphysicalV2Modules.ts` | `src/lib/engines/living-chart/metaphysicalV2Modules.ts` |
| `src/lib/engines/neuroSymbolicLabEngine.ts` | `src/lib/engines/living-chart/neuroSymbolicLabEngine.ts` |
| `src/lib/engines/nsCmV8DecisionEngine.ts` | `src/lib/engines/living-chart/nsCmV8DecisionEngine.ts` |
| `src/lib/engines/nsCmV9FrontierEngine.ts` | `src/lib/engines/living-chart/nsCmV9FrontierEngine.ts` |
| `src/lib/engines/shareCardRenderer.ts` | `src/lib/renderers/shareCardRenderer.ts` |

## 2. Non-data files > 1,500 lines (`>1500L`)

These files exceed the context-hygiene floor. Do not dump them raw.

| File | Lines |
| :--- | ---: |
| `scripts/tests/01-classic-engines.mjs` | 4031 |
| `src/app/globals.css` | 4001 |
| `src/components/home/CompanionDockCard.tsx` | 1954 |
| `src/components/onboarding/RitualOnboardingClient.tsx` | 1549 |
| `src/components/panels/BaziPanel.tsx` | 1645 |
| `src/components/panels/BindruneStudio.tsx` | 1697 |
| `src/components/panels/CrossVerificationPanel.tsx` | 2079 |
| `src/components/panels/HumanDesignPanel.tsx` | 1810 |
| `src/components/panels/KabbalahStudioPage.tsx` | 1548 |
| `src/components/panels/KabbalahTreeVisualizer.tsx` | 1819 |
| `src/components/panels/LivingChartLabPanel.tsx` | 1557 |
| `src/components/panels/MasterOverviewPanel.tsx` | 2263 |
| `src/components/panels/NatalChartPanel.tsx` | 1766 |
| `src/components/panels/RunesPanel.tsx` | 2107 |
| `src/components/StudioAppClient.tsx` | 1801 |
| `src/features/tarot/views/AcademyView.tsx` | 2493 |
| `src/features/tarot/views/AtlasView.tsx` | 1633 |
| `src/lib/engines/crossVerificationEngine.ts` | 1634 |
| `src/lib/engines/tarotEngine.ts` | 1901 |
| `src/lib/glossary.ts` | 1624 |
| `src/lib/mascot/mascotCompanionBank.ts` | 1718 |
| `src/lib/plainGuides.ts` | 3541 |

## 3. Layer · `src/lib/utils` (10)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `src/lib/utils/astroCore.ts` | 59 | — | 7 | `src/lib/data/vedicJaiminiKarakasDB.ts`, `src/lib/engines/astroDeepAnalysisEngine.ts`, `src/lib/engines/astroPatternsEngine.ts`, `src/lib/engines/classicalConstants.ts` | — | — |
| `src/lib/utils/celestialIcsExporter.ts` | 198 | — | 2 | `src/components/home/HomeLiveSkyStrip.tsx`, `src/components/home/PwaNotificationCenterModal.tsx` | — | — |
| `src/lib/utils/dayMasterStrength.ts` | 115 | — | 6 | `scripts/tests/01-classic-engines.mjs`, `src/lib/engines/baziEngine.ts`, `src/lib/engines/overallSynthesisEngine.ts`, `src/lib/engines/overviewChaptersAssembler.ts` | — | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/02-living-chart.mjs` |
| `src/lib/utils/dedupeNarrative.ts` | 143 | — | 6 | `src/lib/engines/classicalProseComposer.ts`, `src/lib/engines/narrativeComposerEngine.ts`, `src/lib/engines/narrativeSessionEngine.ts`, `src/lib/engines/overallSynthesisEngine.ts` | — | — |
| `src/lib/utils/earthBranchInteractions.ts` | 174 | — | 2 | `scripts/tests/01-classic-engines.mjs`, `src/lib/data/compatibilityNarrativeDB.ts` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/utils/ganZhiCore.ts` | 136 | — | 19 | `src/lib/engines/aiChartExportEngine.ts`, `src/lib/engines/baziBenchmarkDomainEngine.ts`, `src/lib/engines/baziClassicsAndRules.ts`, `src/lib/engines/baziInteractionsEngine.ts` | — | — |
| `src/lib/utils/mathCore.ts` | 53 | — | 41 | `scripts/tests/02-living-chart.mjs`, `src/lib/data/compatibilityNarrativeDB.ts`, `src/lib/data/personalPlaybookDB.ts`, `src/lib/data/studioDeepNarrativeDB.ts` | — | `scripts/tests/02-living-chart.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/utils/organicSvgStroke.ts` | 116 | — | 1 | `src/lib/engines/bindruneEngine.ts` | — | — |
| `src/lib/utils/primaryTrigger.ts` | 64 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/lib/engines/overallSynthesisEngine.ts`, `src/lib/engines/schoolConflictGraphEngine.ts` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/utils/taipeiTime.ts` | 119 | — | 14 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/04-editorial-guards.mjs`, `src/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard.tsx`, `src/lib/engines/dailyHoroscopeEngine.ts` | `src/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard.tsx` | `scripts/tests/04-editorial-guards.mjs` |

## 4. Layer · `src/lib/engines` (108)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `src/lib/engines/activeInferenceCausalEngine.ts` | 2 | shim | 2 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/ActiveInferenceCompassCard.tsx` | `src/components/panels/ActiveInferenceCompassCard.tsx` | `scripts/tests/02-living-chart.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/adaptivePsychometricsEngine.ts` | 2 | shim | 1 | `scripts/tests/02-living-chart.mjs` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/aiChartExportEngine.ts` | 474 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/app/api/mcp-export/route.ts`, `src/components/panels/overview/AiChartExportCard.tsx`, `src/lib/engines/index.ts` | `src/app/api/mcp-export/route.ts`, `src/components/panels/overview/AiChartExportCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/almanacDeepEngine.ts` | 145 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/timing/DailyAlmanacDeepCard.tsx`, `src/lib/engines/dailyHoroscopeEngine.ts`, `src/lib/mcp/manifest.ts` | `src/components/panels/timing/DailyAlmanacDeepCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/analysisCache.ts` | 157 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/03-api-and-routes.mjs`, `src/app/api/analyze/route.ts`, `src/app/api/compat-timing/route.ts` | `src/app/api/analyze/route.ts`, `src/app/api/compat-timing/route.ts` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/03-api-and-routes.mjs` |
| `src/lib/engines/astroDeepAnalysisEngine.ts` | 1025 | — | 7 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/astro/NatalAstrolabeWheelSvg.tsx`, `src/components/panels/astro/ZodiacalReleasingCard.tsx`, `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/astro/NatalAstrolabeWheelSvg.tsx`, `src/components/panels/astro/ZodiacalReleasingCard.tsx`, `src/components/panels/NatalChartPanel.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/astroPatternsEngine.ts` | 342 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs`, `src/components/panels/astro/AstroPatternsAndProfectionCard.tsx`, `src/lib/engines/index.ts` | `src/components/panels/astro/AstroPatternsAndProfectionCard.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs` |
| `src/lib/engines/astroTarotBridgeEngine.ts` | 824 | — | 6 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/astro/AstroTarotBridgeSection.tsx`, `src/components/panels/astro/NatalAstrolabeWheelSvg.tsx`, `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/astro/AstroTarotBridgeSection.tsx`, `src/components/panels/astro/NatalAstrolabeWheelSvg.tsx`, `src/components/panels/NatalChartPanel.tsx`, `src/components/panels/tarot/TarotAstroResonanceTab.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/baziBenchmarkDomainEngine.ts` | 575 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/bazi/BaziBenchmarkDomainLedgerCard.tsx`, `src/lib/engines/aiChartExportEngine.ts` | `src/components/panels/bazi/BaziBenchmarkDomainLedgerCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/baziClassicalMechanismEngine.ts` | 272 | — | 3 | `src/components/panels/BaziPanel.tsx`, `src/lib/engines/aiChartExportEngine.ts`, `src/lib/engines/index.ts` | `src/components/panels/BaziPanel.tsx` | — |
| `src/lib/engines/baziClassicsAndRules.ts` | 617 | — | 4 | `src/lib/engines/baziEngine.ts`, `src/lib/engines/baziLuckDrilldownEngine.ts`, `src/lib/engines/baziPatternStateEngine.ts`, `src/lib/engines/compatibilityEngine.ts` | — | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/baziEngine.ts` | 1285 | — | 15 | `scripts/benchmark-baziqa.mjs`, `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs` | `src/components/panels/NamingStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs`, `scripts/tests/05-golden-and-fuzz.mjs` |
| `src/lib/engines/baziFiveSchoolReasoningEngine.ts` | 529 | — | 5 | `src/components/panels/bazi/BaziBenchmarkDomainLedgerCard.tsx`, `src/components/panels/bazi/BaziFiveSchoolAuditCard.tsx`, `src/lib/engines/aiChartExportEngine.ts`, `src/lib/engines/baziBenchmarkDomainEngine.ts` | `src/components/panels/bazi/BaziBenchmarkDomainLedgerCard.tsx`, `src/components/panels/bazi/BaziFiveSchoolAuditCard.tsx` | — |
| `src/lib/engines/baziInteractionsEngine.ts` | 877 | — | 13 | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/02-living-chart.mjs`, `src/components/panels/bazi/BaziInteractionsCard.tsx`, `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx` | `src/components/panels/bazi/BaziInteractionsCard.tsx`, `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/baziLuckDrilldownEngine.ts` | 944 | — | 7 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/bazi/BaziLuckDrilldownCard.tsx`, `src/components/panels/bazi/BaziYongShenTreeCard.tsx`, `src/components/panels/BaziPanel.tsx` | `src/components/panels/bazi/BaziLuckDrilldownCard.tsx`, `src/components/panels/bazi/BaziYongShenTreeCard.tsx`, `src/components/panels/BaziPanel.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/baziMultiYearEventEngine.ts` | 979 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/lib/engines/aiChartExportEngine.ts`, `src/lib/engines/index.ts`, `src/lib/engines/overallSynthesisEngine.ts` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/baziPatternStateEngine.ts` | 171 | — | 2 | `src/lib/engines/baziEngine.ts`, `src/lib/engines/index.ts` | — | — |
| `src/lib/engines/baziRealLifeCalibrationEngine.ts` | 906 | — | 3 | `src/lib/engines/aiChartExportEngine.ts`, `src/lib/engines/index.ts`, `src/lib/engines/overallSynthesisEngine.ts` | — | — |
| `src/lib/engines/baziReverseAndRectifyEngine.ts` | 449 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/app/api/mcp-export/route.ts`, `src/components/panels/bazi/BaziReverseAndRectifyCard.tsx` | `src/app/api/mcp-export/route.ts`, `src/components/panels/bazi/BaziReverseAndRectifyCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/baziReverseLookupEngine.ts` | 186 | — | 1 | `src/lib/mcp/manifest.ts` | — | — |
| `src/lib/engines/baziShenShaEngine.ts` | 715 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/lib/engines/baziClassicsAndRules.ts`, `src/lib/engines/baziEngine.ts`, `src/lib/engines/index.ts` | — | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/baziSiheEngine.ts` | 349 | — | 5 | `src/components/panels/bazi/BaziSiheAuditCard.tsx`, `src/lib/engines/baziEngine.ts`, `src/lib/engines/baziFiveSchoolReasoningEngine.ts`, `src/lib/engines/index.ts` | `src/components/panels/bazi/BaziSiheAuditCard.tsx` | — |
| `src/lib/engines/bindruneEngine.ts` | 1401 | — | 6 | `scripts/tests/04-editorial-guards.mjs`, `src/components/panels/BindruneStudio.tsx`, `src/components/panels/CrystalBraceletStudio.tsx`, `src/lib/engines/crystalBraceletEngine.ts` | `src/components/panels/BindruneStudio.tsx`, `src/components/panels/CrystalBraceletStudio.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/bindruneTransliterator.ts` | 123 | — | 1 | `src/lib/engines/bindruneEngine.ts` | — | — |
| `src/lib/engines/birthInputResolver.ts` | 30 | — | 4 | `src/components/panels/compat/VedicAndHdCompatSection.tsx`, `src/lib/engines/compatibilityEngine.ts`, `src/lib/engines/index.ts`, `src/lib/engines/multiSystemEngine.ts` | `src/components/panels/compat/VedicAndHdCompatSection.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/classicalConstants.ts` | 155 | — | 11 | `src/lib/engines/astroDeepAnalysisEngine.ts`, `src/lib/engines/astroPatternsEngine.ts`, `src/lib/engines/baziClassicalMechanismEngine.ts`, `src/lib/engines/compatibilityEngine.ts` | — | — |
| `src/lib/engines/classicalProseComposer.ts` | 1456 | — | 21 | `scripts/tests/04-editorial-guards.mjs`, `src/components/panels/fengshui/LuopanInsightTabs.tsx`, `src/components/panels/QimenStudioPanel.tsx`, `src/components/panels/ziwei/ZiWeiClassicsTab.tsx` | `src/components/panels/fengshui/LuopanInsightTabs.tsx`, `src/components/panels/QimenStudioPanel.tsx`, `src/components/panels/ziwei/ZiWeiClassicsTab.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/companyNamingEngine.ts` | 576 | — | 2 | `src/components/panels/naming/CompanyNamingWorkspace.tsx`, `src/lib/engines/index.ts` | `src/components/panels/naming/CompanyNamingWorkspace.tsx` | — |
| `src/lib/engines/compatibilityEngine.ts` | 1367 | — | 4 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `src/lib/engines/index.ts`, `src/lib/engines/multiSystemEngine.ts` | — | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/computationalMetaphysicsEngine.ts` | 2 | shim | 3 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/ActiveInferenceCompassCard.tsx`, `src/lib/engines/living-chart/predictiveForecastEngine.ts` | `src/components/panels/ActiveInferenceCompassCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/crossVerificationEngine.ts` | 1634 | >1500L | 2 | `src/lib/engines/index.ts`, `src/lib/engines/multiSystemEngine.ts` | — | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/crossVerificationProvenance.ts` | 78 | — | 2 | `src/lib/engines/crossVerificationEngine.ts`, `src/lib/engines/overallSynthesisEngine.ts` | — | — |
| `src/lib/engines/crystalBraceletEngine.ts` | 426 | — | 3 | `src/components/panels/CrystalBraceletStudio.tsx`, `src/lib/engines/index.ts`, `src/lib/renderers/crystalBraceletRenderer.ts` | `src/components/panels/CrystalBraceletStudio.tsx` | — |
| `src/lib/engines/crystalBraceletRenderer.ts` | 2 | shim | 0 | — | — | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/dailyEmaPulseEngine.ts` | 2 | shim | 2 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/ActiveInferenceCompassCard.tsx` | `src/components/panels/ActiveInferenceCompassCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/dailyHoroscopeEngine.ts` | 425 | — | 5 | `scripts/tests/01-classic-engines.mjs`, `src/components/common/ZodiacGlyphIcon.tsx`, `src/components/home/AppHomeClient.tsx`, `src/components/home/DailyBriefingCard.tsx` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/dailyTarotEngine.ts` | 108 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/tarot/DailyTarotCard.tsx`, `src/features/tarot/core/index.ts`, `src/lib/engines/index.ts` | `src/components/panels/tarot/DailyTarotCard.tsx`, `src/features/tarot/core/index.ts` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/daliurenEngine.ts` | 562 | — | 6 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `src/components/panels/LiuYaoPanel.tsx`, `src/components/panels/qimen/DaLiuRenOracleSection.tsx` | `src/components/panels/LiuYaoPanel.tsx`, `src/components/panels/qimen/DaLiuRenOracleSection.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/fengShuiAndCyclesEngine.ts` | 643 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/lib/engines/index.ts`, `src/lib/engines/multiSystemEngine.ts`, `src/lib/engines/vedicYogaAndCompatEngine.ts` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/forecastAuditLedger.ts` | 2 | shim | 1 | `scripts/tests/02-living-chart.mjs` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/hecanCounterEvidenceEngine.ts` | 335 | — | 2 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/HecanCounterEvidenceCard.tsx` | `src/components/panels/HecanCounterEvidenceCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/heluoLishuEngine.ts` | 675 | — | 5 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/iching/HeluoLishuStudioTab.tsx`, `src/lib/engines/aiChartExportEngine.ts`, `src/lib/engines/baziMultiYearEventEngine.ts` | `src/components/panels/iching/HeluoLishuStudioTab.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/historicalDstAndDaYunEngine.ts` | 233 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/lib/engines/baziEngine.ts`, `src/lib/engines/hecanCounterEvidenceEngine.ts` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/humanDesignEngine.ts` | 929 | — | 9 | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs`, `src/components/panels/compat/VedicAndHdCompatSection.tsx`, `src/components/panels/hd/HumanDesignCircuitAndSensitivityCard.tsx` | `src/components/panels/compat/VedicAndHdCompatSection.tsx`, `src/components/panels/hd/HumanDesignCircuitAndSensitivityCard.tsx`, `src/components/panels/hd/HumanDesignTransitCard.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs` |
| `src/lib/engines/ichingStructureEngine.ts` | 283 | — | 7 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `src/components/panels/iching/IchingHexagramDossier.tsx`, `src/components/panels/iching/IchingHexagramMatrix.tsx` | `src/components/panels/iching/IchingHexagramDossier.tsx`, `src/components/panels/iching/IchingHexagramMatrix.tsx`, `src/components/panels/iching/IchingReadingModals.tsx`, `src/components/panels/IchingBaguaStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/idiographicDynamicsEngine.ts` | 2 | shim | 2 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/ActiveInferenceCompassCard.tsx` | `src/components/panels/ActiveInferenceCompassCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/index.ts` | 92 | — | 0 | — | — | — |
| `src/lib/engines/kabbalahGematriaEngine.ts` | 380 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/KabbalahStudioPage.tsx`, `src/components/panels/KabbalahTreeVisualizer.tsx`, `src/lib/engines/index.ts` | `src/components/panels/KabbalahStudioPage.tsx`, `src/components/panels/KabbalahTreeVisualizer.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/kabbalahShem72Engine.ts` | 237 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/kabbalah/KabbalahShem72Card.tsx`, `src/components/panels/KabbalahStudioPage.tsx` | `src/components/panels/kabbalah/KabbalahShem72Card.tsx`, `src/components/panels/KabbalahStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/klineQuantEngine.ts` | 241 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/FortuneKLineChart.tsx`, `src/lib/engines/index.ts` | `src/components/panels/FortuneKLineChart.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/liuyaoDaliurenCrossEngine.ts` | 183 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/LiuYaoPanel.tsx`, `src/lib/engines/index.ts` | `src/components/panels/LiuYaoPanel.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/liuyaoEngine.ts` | 701 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/app/api/liuyao/route.ts`, `src/components/panels/iching/LiuYaoYingQiCard.tsx`, `src/lib/engines/index.ts` | `src/app/api/liuyao/route.ts`, `src/components/panels/iching/LiuYaoYingQiCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/living-chart/activeInferenceCausalEngine.ts` | 167 | — | 5 | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/LivingChartLabPanel.tsx`, `src/lib/engines/activeInferenceCausalEngine.ts`, `src/lib/engines/living-chart/index.ts` | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/02-living-chart.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/living-chart/adaptivePsychometricsEngine.ts` | 315 | — | 3 | `src/components/panels/LivingChartLabPanel.tsx`, `src/lib/engines/adaptivePsychometricsEngine.ts`, `src/lib/engines/living-chart/index.ts` | `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/computationalMetaphysicsEngine.ts` | 1266 | — | 26 | `scripts/benchmark-living-rsi.mjs`, `scripts/tests/02-living-chart.mjs`, `src/components/panels/ForecastAuditLedgerCard.tsx`, `src/components/panels/living-chart/LivingChart3DObservatoryHero.tsx` | `src/components/panels/ForecastAuditLedgerCard.tsx`, `src/components/panels/living-chart/LivingChart3DObservatoryHero.tsx`, `src/components/panels/living-chart/LivingChart3DPrimitives.tsx`, `src/components/panels/living-chart/LivingChartPsychCompletionCeremony.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/dailyEmaPulseEngine.ts` | 500 | — | 16 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/DailyPulsePwaWidget.tsx`, `src/components/panels/living-chart/LivingImmersiveJourney.tsx`, `src/components/panels/living-chart/PureWhite3DForecastStage.tsx` | `src/components/panels/DailyPulsePwaWidget.tsx`, `src/components/panels/living-chart/LivingImmersiveJourney.tsx`, `src/components/panels/living-chart/PureWhite3DForecastStage.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/forecastAuditLedger.ts` | 203 | — | 6 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/ForecastAuditLedgerCard.tsx`, `src/components/panels/NsCmV8IntelligenceCard.tsx`, `src/lib/engines/forecastAuditLedger.ts` | `src/components/panels/ForecastAuditLedgerCard.tsx`, `src/components/panels/NsCmV8IntelligenceCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/idiographicDynamicsEngine.ts` | 330 | — | 6 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/SolarTermPixelAndInertiaCard.tsx`, `src/lib/engines/idiographicDynamicsEngine.ts`, `src/lib/engines/living-chart/index.ts` | `src/components/panels/SolarTermPixelAndInertiaCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/index.ts` | 19 | — | 0 | — | — | — |
| `src/lib/engines/living-chart/livingChartBackup.ts` | 160 | — | 4 | `src/lib/engines/index.ts`, `src/lib/engines/living-chart/index.ts`, `src/lib/engines/living-chart/livingChartFacade.ts`, `src/lib/engines/livingChartBackup.ts` | — | — |
| `src/lib/engines/living-chart/livingChartFacade.ts` | 75 | — | 4 | `src/components/panels/LivingChartLabPanel.tsx`, `src/lib/engines/index.ts`, `src/lib/engines/living-chart/index.ts`, `src/lib/engines/livingChartFacade.ts` | `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/02-living-chart.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/living-chart/livingChartVernacularEngine.ts` | 173 | — | 4 | `scripts/benchmark-copy-diversity.mjs`, `src/components/panels/living-chart/LivingChartRitualBar.tsx`, `src/components/panels/LivingChartLabPanel.tsx`, `src/lib/engines/living-chart/livingChartFacade.ts` | `src/components/panels/living-chart/LivingChartRitualBar.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/lib/engines/living-chart/livingPalaceStoryEngine.ts` | 432 | — | 2 | `src/components/panels/living-chart/LivingImmersiveJourney.tsx`, `src/lib/engines/living-chart/index.ts` | `src/components/panels/living-chart/LivingImmersiveJourney.tsx` | — |
| `src/lib/engines/living-chart/metaphysicalLivingCoreEngine.ts` | 646 | — | 4 | `src/components/panels/MetaphysicalLivingCoreCard.tsx`, `src/lib/engines/living-chart/index.ts`, `src/lib/engines/living-chart/livingChartFacade.ts`, `src/lib/engines/metaphysicalLivingCoreEngine.ts` | `src/components/panels/MetaphysicalLivingCoreCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/metaphysicalV2Modules.ts` | 445 | — | 5 | `scripts/tests/02-living-chart.mjs`, `src/lib/engines/living-chart/index.ts`, `src/lib/engines/living-chart/livingChartFacade.ts`, `src/lib/engines/living-chart/metaphysicalLivingCoreEngine.ts` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/neuroSymbolicLabEngine.ts` | 1307 | — | 10 | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/LivingChartLabPanel.tsx`, `src/components/panels/LivingChartStartupFeaturesStage.tsx`, `src/lib/engines/living-chart/activeInferenceCausalEngine.ts` | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/LivingChartLabPanel.tsx`, `src/components/panels/LivingChartStartupFeaturesStage.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/nsCmV8DecisionEngine.ts` | 682 | — | 4 | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/NsCmV8IntelligenceCard.tsx`, `src/lib/engines/living-chart/index.ts`, `src/lib/engines/nsCmV8DecisionEngine.ts` | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/NsCmV8IntelligenceCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/nsCmV9FrontierEngine.ts` | 663 | — | 3 | `src/components/panels/NsCmV9FrontierCard.tsx`, `src/lib/engines/living-chart/index.ts`, `src/lib/engines/nsCmV9FrontierEngine.ts` | `src/components/panels/NsCmV9FrontierCard.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/predictiveForecastEngine.ts` | 992 | — | 6 | `scripts/benchmark-living-rsi.mjs`, `scripts/tests/02-living-chart.mjs`, `src/components/panels/living-chart/LivingImmersiveJourney.tsx`, `src/components/panels/living-chart/PureWhite3DForecastStage.tsx` | `src/components/panels/living-chart/LivingImmersiveJourney.tsx`, `src/components/panels/living-chart/PureWhite3DForecastStage.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/psychometricLabSuiteEngine.ts` | 1197 | — | 8 | `scripts/tests/02-living-chart.mjs`, `src/components/panels/living-chart/LivingChartPsychCompletionCeremony.tsx`, `src/components/panels/living-chart/LivingChartPsychModal.tsx`, `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx` | `src/components/panels/living-chart/LivingChartPsychCompletionCeremony.tsx`, `src/components/panels/living-chart/LivingChartPsychModal.tsx`, `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx`, `src/components/panels/living-chart/LivingImmersiveJourney.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/living-chart/rsiSelfTrainingEngine.ts` | 461 | — | 4 | `scripts/benchmark-living-rsi.mjs`, `scripts/tests/02-living-chart.mjs`, `src/lib/engines/living-chart/index.ts`, `src/lib/engines/living-chart/predictiveForecastEngine.ts` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/livingChartBackup.ts` | 2 | shim | 0 | — | — | — |
| `src/lib/engines/livingChartFacade.ts` | 2 | shim | 1 | `scripts/tests/02-living-chart.mjs` | — | `scripts/tests/02-living-chart.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/meihuaEngine.ts` | 93 | — | 1 | `src/lib/engines/index.ts` | — | — |
| `src/lib/engines/meihuaTiYongEngine.ts` | 629 | — | 6 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/iching/IchingReadingModals.tsx`, `src/components/panels/iching/MeihuaYishuStudio.tsx`, `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/iching/IchingReadingModals.tsx`, `src/components/panels/iching/MeihuaYishuStudio.tsx`, `src/components/panels/IchingBaguaStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/metaphysicalLivingCoreEngine.ts` | 2 | shim | 1 | `scripts/tests/02-living-chart.mjs` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/metaphysicalV2Modules.ts` | 2 | shim | 0 | — | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/monthlyTransitEngine.ts` | 459 | — | 3 | `src/lib/engines/baziEngine.ts`, `src/lib/engines/index.ts`, `src/lib/engines/personalProfileEngine.ts` | — | — |
| `src/lib/engines/multiSystemEngine.ts` | 424 | — | 12 | `scripts/benchmark-copy-diversity.mjs`, `scripts/benchmark-living-rsi.mjs`, `scripts/test-engines.mjs`, `scripts/tests/01-classic-engines.mjs` | `src/app/api/analyze/route.ts`, `src/app/api/compat-timing/route.ts` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/02-living-chart.mjs`, `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs`, `scripts/tests/05-golden-and-fuzz.mjs` |
| `src/lib/engines/nameDiceEngine.ts` | 298 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/naming/NameDiceRollerCard.tsx`, `src/components/panels/NamingStudioPage.tsx` | `src/components/panels/naming/NameDiceRollerCard.tsx`, `src/components/panels/NamingStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/nameologyEngine.ts` | 1027 | — | 8 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs`, `src/components/panels/BaziNameologyTab.tsx` | `src/components/panels/BaziNameologyTab.tsx`, `src/components/panels/NamingStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/namePhoneticsEngine.ts` | 382 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/naming/NamePhoneticsAndRecCard.tsx`, `src/lib/engines/companyNamingEngine.ts`, `src/lib/engines/nameDiceEngine.ts` | `src/components/panels/naming/NamePhoneticsAndRecCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/narrativeComposerEngine.ts` | 532 | — | 3 | `src/lib/engines/index.ts`, `src/lib/engines/overallSynthesisEngine.ts`, `src/lib/types/synthesis.ts` | — | — |
| `src/lib/engines/narrativeSessionEngine.ts` | 155 | — | 3 | `src/lib/engines/narrativeComposerEngine.ts`, `src/lib/engines/overallSynthesisEngine.ts`, `src/lib/engines/overviewChaptersAssembler.ts` | — | — |
| `src/lib/engines/natalChartEngine.ts` | 723 | — | 9 | `scripts/tests/01-classic-engines.mjs`, `src/components/dream/DreamBusiness.tsx`, `src/components/night/NightBusiness.tsx`, `src/lib/engines/compatibilityEngine.ts` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/natalKabbalahEngine.ts` | 505 | — | 6 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/KabbalahStudioPage.tsx`, `src/components/panels/KabbalahTreeVisualizer.tsx`, `src/components/panels/NatalKabbalahTreeSvg.tsx` | `src/components/panels/KabbalahStudioPage.tsx`, `src/components/panels/KabbalahTreeVisualizer.tsx`, `src/components/panels/NatalKabbalahTreeSvg.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/neuroSymbolicLabEngine.ts` | 2 | shim | 1 | `scripts/tests/02-living-chart.mjs` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/nsCmV8DecisionEngine.ts` | 2 | shim | 1 | `scripts/tests/02-living-chart.mjs` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/nsCmV9FrontierEngine.ts` | 2 | shim | 1 | `scripts/tests/02-living-chart.mjs` | — | `scripts/tests/02-living-chart.mjs` |
| `src/lib/engines/overallSynthesisEngine.ts` | 1494 | — | 2 | `src/lib/engines/index.ts`, `src/lib/engines/multiSystemEngine.ts` | — | — |
| `src/lib/engines/overviewChaptersAssembler.ts` | 310 | — | 1 | `src/lib/engines/overallSynthesisEngine.ts` | — | — |
| `src/lib/engines/personalProfileEngine.ts` | 776 | — | 2 | `src/lib/engines/index.ts`, `src/lib/engines/multiSystemEngine.ts` | — | — |
| `src/lib/engines/qimenLiveEngine.ts` | 879 | — | 9 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `src/components/panels/fengshui/LuopanCompassDial.tsx`, `src/components/panels/fengshui/LuopanInsightTabs.tsx` | `src/components/panels/fengshui/LuopanCompassDial.tsx`, `src/components/panels/fengshui/LuopanInsightTabs.tsx`, `src/components/panels/fengshui/LuopanSensorModal.tsx`, `src/components/panels/FengShuiLuopan.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/qizhengAndAcgEngine.ts` | 438 | — | 3 | `src/lib/engines/aiChartExportEngine.ts`, `src/lib/engines/index.ts`, `src/lib/engines/natalChartEngine.ts` | — | — |
| `src/lib/engines/runesEngine.ts` | 1109 | — | 11 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs`, `src/app/api/kb/route.ts` | `src/app/api/kb/route.ts`, `src/components/panels/BindruneStudio.tsx`, `src/components/panels/RunesPanel.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/schoolConflictGraphEngine.ts` | 440 | — | 5 | `src/components/common/SchoolConflictArbitrationChamber.tsx`, `src/lib/engines/index.ts`, `src/lib/engines/narrativeComposerEngine.ts`, `src/lib/engines/overallSynthesisEngine.ts` | — | — |
| `src/lib/engines/shareCardRenderer.ts` | 2 | shim | 0 | — | — | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/engines/tarotDecisionEngine.ts` | 221 | — | 1 | `scripts/tests/01-classic-engines.mjs` | — | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/tarotEngine.ts` | 1901 | >1500L | 10 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `src/app/api/tarot/route.ts`, `src/components/dream/DreamBusiness.tsx` | `src/app/api/tarot/route.ts`, `src/components/panels/tarot/TarotRitualStage.tsx`, `src/components/panels/TarotDeckPicker.tsx`, `src/components/panels/TarotPanel.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/trueSolarTime.ts` | 355 | — | 15 | `scripts/tests/01-classic-engines.mjs`, `src/components/common/birth-profile/BirthProfileFormSteps.tsx`, `src/components/common/birth-profile/birthProfileHelpers.ts`, `src/components/common/birth-profile/QuickBirthChartBar.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/vedicYogaAndCompatEngine.ts` | 838 | — | 9 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `scripts/tests/03-api-and-routes.mjs`, `src/components/panels/astro/AstroPatternsAndProfectionCard.tsx` | `src/components/panels/astro/AstroPatternsAndProfectionCard.tsx`, `src/components/panels/astro/VedicTarabalaCard.tsx`, `src/components/panels/compat/VedicAndHdCompatSection.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/03-api-and-routes.mjs` |
| `src/lib/engines/xuankongAndBazhaiEngine.ts` | 353 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/components/home-direction/HomeDirectionTool.tsx`, `src/components/panels/fengshui/XuanKongBaZhaiCard.tsx`, `src/lib/engines/index.ts` | `src/components/panels/fengshui/XuanKongBaZhaiCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/yangzhaiGuaEngine.ts` | 135 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/fengshui/YangzhaiGuaCard.tsx`, `src/lib/engines/index.ts` | `src/components/panels/fengshui/YangzhaiGuaCard.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/ziweiChartPostureEngine.ts` | 397 | — | 4 | `scripts/benchmark-copy-diversity.mjs`, `scripts/tests/01-classic-engines.mjs`, `src/components/panels/ziwei/ZiWeiChartPostureCard.tsx`, `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ziwei/ZiWeiChartPostureCard.tsx`, `src/components/panels/ZiWeiGrid.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/ziweiEngine.ts` | 653 | — | 9 | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs`, `src/components/night/NightBusiness.tsx`, `src/lib/engines/baziMultiYearEventEngine.ts` | — | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs` |
| `src/lib/engines/ziweiFlyingStarMasterEngine.ts` | 717 | — | 14 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/ziwei/ZiWeiChartPostureCard.tsx`, `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx`, `src/components/panels/ziwei/ZiWeiFlyingTimingTab.tsx` | `src/components/panels/ziwei/ZiWeiChartPostureCard.tsx`, `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx`, `src/components/panels/ziwei/ZiWeiFlyingTimingTab.tsx`, `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/lib/engines/ziweiHoroscopeEngine.ts` | 404 | — | 9 | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs`, `src/components/panels/living-chart/LivingImmersiveJourney.tsx`, `src/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard.tsx` | `src/components/panels/living-chart/LivingImmersiveJourney.tsx`, `src/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard.tsx`, `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx`, `src/components/panels/ziwei/ZiWeiTimingHub.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/05-golden-and-fuzz.mjs` |
| `src/lib/engines/ziweiStressHeatmapEngine.ts` | 195 | — | 4 | `scripts/tests/01-classic-engines.mjs`, `src/components/panels/ziwei/ZiWeiStressHeatmapSection.tsx`, `src/lib/engines/index.ts`, `src/lib/mcp/manifest.ts` | `src/components/panels/ziwei/ZiWeiStressHeatmapSection.tsx` | `scripts/tests/01-classic-engines.mjs` |

## 5. Layer · `src/lib/renderers` (3)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `src/lib/renderers/crystalBraceletRenderer.ts` | 972 | — | 3 | `src/components/panels/CrystalBraceletStudio.tsx`, `src/lib/engines/crystalBraceletRenderer.ts`, `src/lib/engines/index.ts` | `src/components/panels/CrystalBraceletStudio.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/lib/renderers/onboardingMonographRenderer.ts` | 528 | — | 2 | `src/components/onboarding/OnboardingArtCards.tsx`, `src/components/onboarding/RitualOnboardingClient.tsx` | — | `scripts/tests/03-api-and-routes.mjs` |
| `src/lib/renderers/shareCardRenderer.ts` | 400 | — | 3 | `src/components/common/DestinyShareCardModal.tsx`, `src/lib/engines/index.ts`, `src/lib/engines/shareCardRenderer.ts` | — | `scripts/tests/04-editorial-guards.mjs` |

## 6. Layer · `src/components/panels` (145)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `src/components/panels/ActiveInferenceCompassCard.tsx` | 192 | — | 1 | `src/components/panels/LivingChartStartupFeaturesStage.tsx` | `src/components/panels/LivingChartStartupFeaturesStage.tsx` | — |
| `src/components/panels/astro/AstroPatternsAndProfectionCard.tsx` | 424 | — | 1 | `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/NatalChartPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/astro/AstroTarotBridgeSection.tsx` | 392 | — | 1 | `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/NatalChartPanel.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/components/panels/astro/NatalAstrolabeWheelSvg.tsx` | 1226 | — | 1 | `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/NatalChartPanel.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/components/panels/astro/QizhengAcgSection.tsx` | 167 | — | 1 | `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/NatalChartPanel.tsx` | — |
| `src/components/panels/astro/RetrogradeRadarCard.tsx` | 258 | — | 1 | `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/NatalChartPanel.tsx` | — |
| `src/components/panels/astro/VedicTarabalaCard.tsx` | 145 | — | 1 | `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/NatalChartPanel.tsx` | — |
| `src/components/panels/astro/ZodiacalReleasingCard.tsx` | 151 | — | 1 | `src/components/panels/NatalChartPanel.tsx` | `src/components/panels/NatalChartPanel.tsx` | — |
| `src/components/panels/AuspiciousTimingPage.tsx` | 603 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | — |
| `src/components/panels/bazi/BaziBenchmarkDomainLedgerCard.tsx` | 168 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/bazi/BaziClassicalBooksCard.tsx` | 206 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/bazi/BaziFiveSchoolAuditCard.tsx` | 309 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/bazi/baziHelpers.ts` | 156 | — | 4 | `src/components/panels/bazi/BaziLuckDrilldownCard.tsx`, `src/components/panels/bazi/BaziPillarMatrixSection.tsx`, `src/components/panels/bazi/BaziYongShenTreeCard.tsx`, `src/components/panels/BaziPanel.tsx` | `src/components/panels/bazi/BaziLuckDrilldownCard.tsx`, `src/components/panels/bazi/BaziPillarMatrixSection.tsx`, `src/components/panels/bazi/BaziYongShenTreeCard.tsx`, `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/bazi/BaziInteractionsCard.tsx` | 469 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/bazi/BaziLuckDrilldownCard.tsx` | 390 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/bazi/BaziPillarMatrixSection.tsx` | 852 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/bazi/BaziReverseAndRectifyCard.tsx` | 253 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/bazi/BaziShenShaExplorer.tsx` | 713 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/bazi/BaziSiheAuditCard.tsx` | 118 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/bazi/BaziTenGodAndFacetsSection.tsx` | 418 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/bazi/BaziYongShenTreeCard.tsx` | 141 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/BaziBoneWeightCard.tsx` | 173 | — | 1 | `src/components/panels/BaziDaoistLuckTab.tsx` | `src/components/panels/BaziDaoistLuckTab.tsx` | — |
| `src/components/panels/BaziDaoistLuckTab.tsx` | 568 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/BaziNameologyTab.tsx` | 700 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | — |
| `src/components/panels/BaziPanel.tsx` | 1645 | >1500L | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/BindruneAtelierPage.tsx` | 91 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | — |
| `src/components/panels/BindruneStudio.tsx` | 1697 | >1500L | 1 | `src/components/panels/BindruneAtelierPage.tsx` | `src/components/panels/BindruneAtelierPage.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/compat/SharedForecastAndCompositeSection.tsx` | 277 | — | 1 | `src/components/panels/CompatibilityStudioPanel.tsx` | `src/components/panels/CompatibilityStudioPanel.tsx` | — |
| `src/components/panels/compat/VedicAndHdCompatSection.tsx` | 229 | — | 1 | `src/components/panels/CompatibilityStudioPanel.tsx` | `src/components/panels/CompatibilityStudioPanel.tsx` | — |
| `src/components/panels/CompatibilityStudioPanel.tsx` | 1090 | — | 1 | `src/components/panels/CompatTimingPage.tsx` | `src/components/panels/CompatTimingPage.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/CompatTimingPage.tsx` | 246 | — | 2 | `src/components/panels/CompatibilityStudioPanel.tsx`, `src/components/StudioAppClient.tsx` | `src/components/panels/CompatibilityStudioPanel.tsx`, `src/components/StudioAppClient.tsx` | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/CrossAndToolsPanel.tsx` | 143 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | — |
| `src/components/panels/CrossVerificationPanel.tsx` | 2079 | >1500L | 1 | `src/components/panels/CrossAndToolsPanel.tsx` | `src/components/panels/CrossAndToolsPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/CrystalAmuletPage.tsx` | 84 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | — |
| `src/components/panels/CrystalBraceletStudio.tsx` | 620 | — | 1 | `src/components/panels/CrystalAmuletPage.tsx` | `src/components/panels/CrystalAmuletPage.tsx` | — |
| `src/components/panels/DailyPulsePwaWidget.tsx` | 516 | — | 2 | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartExperimentalSections.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/fengshui/LuopanCompassDial.tsx` | 845 | — | 1 | `src/components/panels/FengShuiLuopan.tsx` | `src/components/panels/FengShuiLuopan.tsx` | — |
| `src/components/panels/fengshui/luopanGeometry.ts` | 112 | — | 4 | `src/components/panels/fengshui/LuopanCompassDial.tsx`, `src/components/panels/fengshui/LuopanInsightTabs.tsx`, `src/components/panels/fengshui/LuopanSensorModal.tsx`, `src/components/panels/FengShuiLuopan.tsx` | `src/components/panels/fengshui/LuopanCompassDial.tsx`, `src/components/panels/fengshui/LuopanInsightTabs.tsx`, `src/components/panels/fengshui/LuopanSensorModal.tsx`, `src/components/panels/FengShuiLuopan.tsx` | — |
| `src/components/panels/fengshui/LuopanInsightTabs.tsx` | 664 | — | 1 | `src/components/panels/FengShuiLuopan.tsx` | `src/components/panels/FengShuiLuopan.tsx` | — |
| `src/components/panels/fengshui/LuopanSensorModal.tsx` | 433 | — | 1 | `src/components/panels/FengShuiLuopan.tsx` | `src/components/panels/FengShuiLuopan.tsx` | — |
| `src/components/panels/fengshui/XuanKongBaZhaiCard.tsx` | 273 | — | 1 | `src/components/panels/FengShuiLuopan.tsx` | `src/components/panels/FengShuiLuopan.tsx` | — |
| `src/components/panels/fengshui/YangzhaiGuaCard.tsx` | 99 | — | 1 | `src/components/panels/CrossAndToolsPanel.tsx` | `src/components/panels/CrossAndToolsPanel.tsx` | — |
| `src/components/panels/FengShuiLuopan.tsx` | 1106 | — | 1 | `src/components/panels/CrossAndToolsPanel.tsx` | `src/components/panels/CrossAndToolsPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/ForecastAuditLedgerCard.tsx` | 218 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/FortuneKLineChart.tsx` | 682 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/hd/HumanDesignCenterInspector.tsx` | 660 | — | 1 | `src/components/panels/HumanDesignPanel.tsx` | `src/components/panels/HumanDesignPanel.tsx` | — |
| `src/components/panels/hd/HumanDesignCircuitAndSensitivityCard.tsx` | 131 | — | 1 | `src/components/panels/HumanDesignPanel.tsx` | `src/components/panels/HumanDesignPanel.tsx` | — |
| `src/components/panels/hd/HumanDesignGatesMatrix.tsx` | 351 | — | 1 | `src/components/panels/HumanDesignPanel.tsx` | `src/components/panels/HumanDesignPanel.tsx` | — |
| `src/components/panels/hd/HumanDesignGuideSection.tsx` | 580 | — | 1 | `src/components/panels/HumanDesignPanel.tsx` | `src/components/panels/HumanDesignPanel.tsx` | — |
| `src/components/panels/hd/HumanDesignTransitCard.tsx` | 141 | — | 1 | `src/components/panels/HumanDesignPanel.tsx` | `src/components/panels/HumanDesignPanel.tsx` | — |
| `src/components/panels/HecanCounterEvidenceCard.tsx` | 170 | — | 1 | `src/components/panels/CrossVerificationPanel.tsx` | `src/components/panels/CrossVerificationPanel.tsx` | — |
| `src/components/panels/HumanDesignPanel.tsx` | 1810 | >1500L | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/iching/BaguaCompassSvg.tsx` | 336 | — | 3 | `src/components/panels/iching/IchingBaguaCompassTab.tsx`, `src/components/panels/iching/IchingHexagramQueryBar.tsx`, `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/iching/IchingBaguaCompassTab.tsx`, `src/components/panels/iching/IchingHexagramQueryBar.tsx`, `src/components/panels/IchingBaguaStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/components/panels/iching/BronzeCoinCastRitual.tsx` | 402 | — | 1 | `src/components/panels/LiuYaoPanel.tsx` | `src/components/panels/LiuYaoPanel.tsx` | — |
| `src/components/panels/iching/HeluoLishuStudioTab.tsx` | 646 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | — |
| `src/components/panels/iching/IchingBaguaCompassTab.tsx` | 709 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | — |
| `src/components/panels/iching/IchingHexagramDossier.tsx` | 692 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | — |
| `src/components/panels/iching/IchingHexagramMatrix.tsx` | 287 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | — |
| `src/components/panels/iching/IchingHexagramQueryBar.tsx` | 619 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | — |
| `src/components/panels/iching/IchingReadingModals.tsx` | 1330 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/components/panels/iching/IchingStudioShared.tsx` | 187 | — | 4 | `src/components/panels/iching/IchingBaguaCompassTab.tsx`, `src/components/panels/iching/IchingHexagramDossier.tsx`, `src/components/panels/iching/IchingHexagramQueryBar.tsx`, `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/iching/IchingBaguaCompassTab.tsx`, `src/components/panels/iching/IchingHexagramDossier.tsx`, `src/components/panels/iching/IchingHexagramQueryBar.tsx`, `src/components/panels/IchingBaguaStudioPage.tsx` | — |
| `src/components/panels/iching/LiuYaoYingQiCard.tsx` | 198 | — | 1 | `src/components/panels/LiuYaoPanel.tsx` | `src/components/panels/LiuYaoPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/iching/MeihuaYishuStudio.tsx` | 1220 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | — |
| `src/components/panels/iching/ZhuXiMovingFocusCard.tsx` | 469 | — | 2 | `src/components/panels/iching/IchingHexagramDossier.tsx`, `src/components/panels/LiuYaoPanel.tsx` | `src/components/panels/iching/IchingHexagramDossier.tsx`, `src/components/panels/LiuYaoPanel.tsx` | — |
| `src/components/panels/IchingBaguaStudioPage.tsx` | 882 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/components/panels/kabbalah/KabbalahShem72Card.tsx` | 211 | — | 1 | `src/components/panels/KabbalahStudioPage.tsx` | `src/components/panels/KabbalahStudioPage.tsx` | — |
| `src/components/panels/KabbalahStudioPage.tsx` | 1548 | >1500L | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/components/panels/KabbalahTree3DCanvas.tsx` | 1376 | — | 2 | `src/components/panels/KabbalahStudioPage.tsx`, `src/components/panels/KabbalahTreeVisualizer.tsx` | `src/components/panels/KabbalahStudioPage.tsx`, `src/components/panels/KabbalahTreeVisualizer.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/KabbalahTreeVisualizer.tsx` | 1819 | >1500L | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/LiuYaoPanel.tsx` | 902 | — | 1 | `src/components/panels/IchingBaguaStudioPage.tsx` | `src/components/panels/IchingBaguaStudioPage.tsx` | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/living-chart/LivingChart3DObservatoryHero.tsx` | 536 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/living-chart/LivingChart3DPrimitives.tsx` | 549 | — | 2 | `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/living-chart/LivingChartOnboardingGuide.tsx` | 388 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/living-chart/LivingChartPsychCompletionCeremony.tsx` | 360 | — | 2 | `src/components/panels/living-chart/LivingChartPsychModal.tsx`, `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx` | `src/components/panels/living-chart/LivingChartPsychModal.tsx`, `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx` | — |
| `src/components/panels/living-chart/LivingChartPsychModal.tsx` | 535 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx` | 827 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/living-chart/LivingChartRitualBar.tsx` | 213 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/living-chart/LivingChartSpiritStrip.tsx` | 154 | — | 1 | `src/components/panels/LivingChartWorkspaceNav.tsx` | `src/components/panels/LivingChartWorkspaceNav.tsx` | — |
| `src/components/panels/living-chart/LivingImmersiveJourney.tsx` | 1149 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/living-chart/PsychConstellationCanvas.tsx` | 309 | — | 1 | `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx` | `src/components/panels/living-chart/LivingChartPsychSuiteCard.tsx` | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/living-chart/PureWhite3DForecastStage.tsx` | 1102 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/LivingChartExperimentalSections.tsx` | 1452 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/LivingChartLabPanel.tsx` | 1557 | >1500L | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/02-living-chart.mjs` |
| `src/components/panels/LivingChartStartupFeaturesStage.tsx` | 546 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/LivingChartWorkspaceNav.tsx` | 632 | — | 3 | `src/components/panels/living-chart/LivingChart3DObservatoryHero.tsx`, `src/components/panels/living-chart/LivingChartOnboardingGuide.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/living-chart/LivingChart3DObservatoryHero.tsx`, `src/components/panels/living-chart/LivingChartOnboardingGuide.tsx`, `src/components/panels/LivingChartLabPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/MasterOverviewPanel.tsx` | 2263 | >1500L | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/MetaphysicalLivingCoreCard.tsx` | 347 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/naming/CompanyNamingWorkspace.tsx` | 735 | — | 1 | `src/components/panels/NamingStudioPage.tsx` | `src/components/panels/NamingStudioPage.tsx` | — |
| `src/components/panels/naming/NameDiceRollerCard.tsx` | 619 | — | 1 | `src/components/panels/NamingStudioPage.tsx` | `src/components/panels/NamingStudioPage.tsx` | — |
| `src/components/panels/naming/NamePhoneticsAndRecCard.tsx` | 140 | — | 1 | `src/components/panels/NamingStudioPage.tsx` | `src/components/panels/NamingStudioPage.tsx` | — |
| `src/components/panels/NamingStudioPage.tsx` | 1057 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | — |
| `src/components/panels/NatalChartPanel.tsx` | 1766 | >1500L | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/NatalKabbalahTreeSvg.tsx` | 637 | — | 1 | `src/components/panels/KabbalahStudioPage.tsx` | `src/components/panels/KabbalahStudioPage.tsx` | — |
| `src/components/panels/NsCmV8IntelligenceCard.tsx` | 599 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/NsCmV9FrontierCard.tsx` | 737 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/overview/AiChartExportCard.tsx` | 90 | — | 0 | — | — | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/overview/DailySkyRitualCard.tsx` | 451 | — | 1 | `src/components/panels/MasterOverviewPanel.tsx` | `src/components/panels/MasterOverviewPanel.tsx` | — |
| `src/components/panels/overview/HumanManualCard.tsx` | 225 | — | 1 | `src/components/panels/MasterOverviewPanel.tsx` | `src/components/panels/MasterOverviewPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/overview/OverviewModals.tsx` | 248 | — | 1 | `src/components/panels/MasterOverviewPanel.tsx` | `src/components/panels/MasterOverviewPanel.tsx` | — |
| `src/components/panels/overview/PlainNarrativeCompanionCard.tsx` | 253 | — | 1 | `src/components/panels/MasterOverviewPanel.tsx` | `src/components/panels/MasterOverviewPanel.tsx` | — |
| `src/components/panels/overview/RealLifeCalibrationCard.tsx` | 468 | — | 1 | `src/components/panels/MasterOverviewPanel.tsx` | `src/components/panels/MasterOverviewPanel.tsx` | — |
| `src/components/panels/PersonalDossierPanel.tsx` | 1442 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/qimen/DaLiuRenOracleSection.tsx` | 234 | — | 1 | `src/components/panels/QimenStudioPanel.tsx` | `src/components/panels/QimenStudioPanel.tsx` | — |
| `src/components/panels/QimenStudioPanel.tsx` | 704 | — | 1 | `src/components/panels/CrossAndToolsPanel.tsx` | `src/components/panels/CrossAndToolsPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/RunesPanel.tsx` | 2107 | >1500L | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/SolarTermPixelAndInertiaCard.tsx` | 153 | — | 1 | `src/components/panels/LivingChartLabPanel.tsx` | `src/components/panels/LivingChartLabPanel.tsx` | — |
| `src/components/panels/tarot/DailyTarotCard.tsx` | 382 | — | 2 | `src/components/panels/TarotPanel.tsx`, `src/features/tarot/views/TodayView.tsx` | `src/components/panels/TarotPanel.tsx`, `src/features/tarot/views/TodayView.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/tarot/TarotAstroResonanceTab.tsx` | 316 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/components/panels/tarot/TarotCardCatalogPicker.tsx` | 329 | — | 2 | `src/components/panels/tarot/TarotPhysicalDeckModal.tsx`, `src/features/tarot/components/PhysicalReadingLoggerPanel.tsx` | `src/components/panels/tarot/TarotPhysicalDeckModal.tsx`, `src/features/tarot/components/PhysicalReadingLoggerPanel.tsx` | — |
| `src/components/panels/tarot/TarotCardInspector.tsx` | 569 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/tarot/TarotDeckAtlasModal.tsx` | 439 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | — |
| `src/components/panels/tarot/TarotFullSpreadReadingCard.tsx` | 209 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | — |
| `src/components/panels/tarot/tarotHelpers.tsx` | 400 | — | 5 | `src/components/panels/tarot/TarotCardInspector.tsx`, `src/components/panels/tarot/TarotFullSpreadReadingCard.tsx`, `src/components/panels/tarot/TarotReadingTabs.tsx`, `src/components/panels/tarot/TarotRitualStage.tsx` | `src/components/panels/tarot/TarotCardInspector.tsx`, `src/components/panels/tarot/TarotFullSpreadReadingCard.tsx`, `src/components/panels/tarot/TarotReadingTabs.tsx`, `src/components/panels/tarot/TarotRitualStage.tsx` | — |
| `src/components/panels/tarot/TarotLineageDialog.tsx` | 148 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/tarot/TarotPhysicalDeckModal.tsx` | 341 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | — |
| `src/components/panels/tarot/tarotPickerHelpers.ts` | 273 | — | 1 | `src/components/panels/tarot/TarotCardCatalogPicker.tsx` | `src/components/panels/tarot/TarotCardCatalogPicker.tsx` | — |
| `src/components/panels/tarot/TarotReadingTabs.tsx` | 556 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | — |
| `src/components/panels/tarot/TarotRitualStage.tsx` | 736 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | — |
| `src/components/panels/tarot/TarotSpreadFormationBoard.tsx` | 536 | — | 2 | `src/components/panels/tarot/TarotPhysicalDeckModal.tsx`, `src/features/tarot/components/PhysicalReadingLoggerPanel.tsx` | `src/components/panels/tarot/TarotPhysicalDeckModal.tsx`, `src/features/tarot/components/PhysicalReadingLoggerPanel.tsx` | — |
| `src/components/panels/tarot/TarotSpreadTable.tsx` | 1358 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/TarotDeckPicker.tsx` | 916 | — | 2 | `src/components/panels/tarot/tarotHelpers.tsx`, `src/components/panels/TarotPanel.tsx` | `src/components/panels/tarot/tarotHelpers.tsx`, `src/components/panels/TarotPanel.tsx` | — |
| `src/components/panels/TarotPanel.tsx` | 1383 | — | 2 | `src/components/StudioAppClient.tsx`, `src/features/tarot/app/TarotAppShell.tsx` | `src/components/StudioAppClient.tsx`, `src/features/tarot/app/TarotAppShell.tsx` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/TarotPictorialInteractionDeck.tsx` | 580 | — | 1 | `src/components/panels/TarotPanel.tsx` | `src/components/panels/TarotPanel.tsx` | — |
| `src/components/panels/timing/DailyAlmanacDeepCard.tsx` | 383 | — | 1 | `src/components/panels/AuspiciousTimingPage.tsx` | `src/components/panels/AuspiciousTimingPage.tsx` | — |
| `src/components/panels/WuxingRing.tsx` | 118 | — | 0 | — | — | — |
| `src/components/panels/WuXingSynergyWheel.tsx` | 1099 | — | 1 | `src/components/panels/BaziPanel.tsx` | `src/components/panels/BaziPanel.tsx` | `scripts/tests/03-api-and-routes.mjs` |
| `src/components/panels/ziwei/ZiWeiAdjectivesTab.tsx` | 131 | — | 1 | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | — |
| `src/components/panels/ziwei/ZiWeiCenterMedallion.tsx` | 193 | — | 1 | `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ziwei/ZiWeiChartControls.tsx` | 436 | — | 1 | `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ziwei/ZiWeiChartPostureCard.tsx` | 277 | — | 1 | `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | 204 | — | 1 | `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ZiWeiGrid.tsx` | `scripts/tests/04-editorial-guards.mjs` |
| `src/components/panels/ziwei/ZiWeiClassicsTab.tsx` | 663 | — | 1 | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | — |
| `src/components/panels/ziwei/ZiWeiFlyingTimingTab.tsx` | 413 | — | 1 | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | — |
| `src/components/panels/ziwei/ziweiHelpers.ts` | 201 | — | 11 | `src/components/panels/ziwei/ZiWeiAdjectivesTab.tsx`, `src/components/panels/ziwei/ZiWeiCenterMedallion.tsx`, `src/components/panels/ziwei/ZiWeiChartControls.tsx`, `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | `src/components/panels/ziwei/ZiWeiAdjectivesTab.tsx`, `src/components/panels/ziwei/ZiWeiCenterMedallion.tsx`, `src/components/panels/ziwei/ZiWeiChartControls.tsx`, `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx` | — |
| `src/components/panels/ziwei/ZiWeiMonthlyHoroscopeCard.tsx` | 362 | — | 1 | `src/components/panels/ziwei/ZiWeiTimingHub.tsx` | `src/components/panels/ziwei/ZiWeiTimingHub.tsx` | — |
| `src/components/panels/ziwei/ZiWeiPalaceAuraAdjTab.tsx` | 251 | — | 1 | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | — |
| `src/components/panels/ziwei/ZiWeiPalaceCells.tsx` | 509 | — | 1 | `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | 567 | — | 1 | `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ziwei/ZiWeiPalaceRiskFlyingTab.tsx` | 334 | — | 1 | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | — |
| `src/components/panels/ziwei/ZiWeiPalaceStarsTab.tsx` | 296 | — | 1 | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx` | — |
| `src/components/panels/ziwei/ziweiPlainDictionary.ts` | 215 | — | 4 | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx`, `src/components/panels/ziwei/ZiWeiPalaceRiskFlyingTab.tsx`, `src/components/panels/ziwei/ZiWeiPalaceStarsTab.tsx`, `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ziwei/ZiWeiPalaceInspector.tsx`, `src/components/panels/ziwei/ZiWeiPalaceRiskFlyingTab.tsx`, `src/components/panels/ziwei/ZiWeiPalaceStarsTab.tsx`, `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ziwei/ZiWeiSixDomainsWorkbench.tsx` | 509 | — | 2 | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx`, `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ziwei/ZiWeiClassicsAndSiHuaSection.tsx`, `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ziwei/ZiWeiStressHeatmapSection.tsx` | 302 | — | 1 | `src/components/panels/ziwei/ZiWeiTimingHub.tsx` | `src/components/panels/ziwei/ZiWeiTimingHub.tsx` | — |
| `src/components/panels/ziwei/ZiWeiTimingHub.tsx` | 89 | — | 1 | `src/components/panels/ZiWeiGrid.tsx` | `src/components/panels/ZiWeiGrid.tsx` | — |
| `src/components/panels/ZiWeiGrid.tsx` | 1228 | — | 1 | `src/components/StudioAppClient.tsx` | `src/components/StudioAppClient.tsx` | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |

## 7. Layer · `src/features/tarot` (39)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `src/features/tarot/app/AppSwitcherMenu.tsx` | 251 | — | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/app/standaloneConfig.ts` | 33 | — | 7 | `src/app/tarot-app/manifest.webmanifest/route.ts`, `src/app/tarot-app/page.tsx`, `src/features/tarot/app/AppSwitcherMenu.tsx`, `src/features/tarot/app/TarotAppShell.tsx` | `src/app/tarot-app/manifest.webmanifest/route.ts`, `src/app/tarot-app/page.tsx`, `src/features/tarot/app/AppSwitcherMenu.tsx`, `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/app/TarotAppShell.tsx` | 562 | — | 2 | `src/app/tarot-app/page.tsx`, `src/components/panels/TarotPanel.tsx` | `src/app/tarot-app/page.tsx`, `src/components/panels/TarotPanel.tsx` | — |
| `src/features/tarot/app/TarotProvider.tsx` | 637 | — | 13 | `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/components/GoldenDawnDecanLab.tsx`, `src/features/tarot/components/PhysicalReadingLoggerPanel.tsx`, `src/features/tarot/components/QuickYesNoOracleCard.tsx` | `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/components/GoldenDawnDecanLab.tsx`, `src/features/tarot/components/PhysicalReadingLoggerPanel.tsx`, `src/features/tarot/components/QuickYesNoOracleCard.tsx` | — |
| `src/features/tarot/brand/TarotLogo.tsx` | 197 | — | 3 | `src/features/tarot/app/AppSwitcherMenu.tsx`, `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/views/SettingsDrawer.tsx` | `src/features/tarot/app/AppSwitcherMenu.tsx`, `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/views/SettingsDrawer.tsx` | — |
| `src/features/tarot/brand/TarotSplashLoader.tsx` | 425 | — | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/components/CardComparisonPanel.tsx` | 273 | — | 1 | `src/features/tarot/views/AtlasView.tsx` | `src/features/tarot/views/AtlasView.tsx` | — |
| `src/features/tarot/components/GoldenDawnDecanLab.tsx` | 618 | — | 1 | `src/features/tarot/views/AcademyView.tsx` | `src/features/tarot/views/AcademyView.tsx` | — |
| `src/features/tarot/components/InteractiveCardFan.tsx` | 202 | — | 1 | `src/features/tarot/components/QuickYesNoOracleCard.tsx` | `src/features/tarot/components/QuickYesNoOracleCard.tsx` | — |
| `src/features/tarot/components/PhysicalReadingLoggerPanel.tsx` | 477 | — | 1 | `src/features/tarot/views/JournalView.tsx` | `src/features/tarot/views/JournalView.tsx` | — |
| `src/features/tarot/components/QuickYesNoOracleCard.tsx` | 197 | — | 1 | `src/features/tarot/views/TodayView.tsx` | `src/features/tarot/views/TodayView.tsx` | — |
| `src/features/tarot/components/TarotMascotCompanion.tsx` | 356 | — | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/core/academyCurriculumDB.ts` | 1130 | — | 2 | `src/features/tarot/views/AcademyResourcesLab.tsx`, `src/features/tarot/views/ReversedNineVisualSection.tsx` | `src/features/tarot/views/AcademyResourcesLab.tsx`, `src/features/tarot/views/ReversedNineVisualSection.tsx` | — |
| `src/features/tarot/core/academyQuizDB.ts` | 8 | — | 3 | `src/features/tarot/views/AcademyView.tsx`, `src/features/tarot/views/LightningQuizPanel.tsx`, `src/features/tarot/views/TripleSpreadQuizPanel.tsx` | `src/features/tarot/views/AcademyView.tsx`, `src/features/tarot/views/LightningQuizPanel.tsx`, `src/features/tarot/views/TripleSpreadQuizPanel.tsx` | — |
| `src/features/tarot/core/achievements.ts` | 646 | — | 2 | `src/features/tarot/views/AcademyView.tsx`, `src/features/tarot/views/AchievementsSection.tsx` | `src/features/tarot/views/AcademyView.tsx`, `src/features/tarot/views/AchievementsSection.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/features/tarot/core/flashcardSRS.ts` | 133 | — | 5 | `src/features/tarot/core/achievements.ts`, `src/features/tarot/views/AcademyView.tsx`, `src/features/tarot/views/AchievementsSection.tsx`, `src/features/tarot/views/FlashcardLabSection.tsx` | `src/features/tarot/core/achievements.ts`, `src/features/tarot/views/AcademyView.tsx`, `src/features/tarot/views/AchievementsSection.tsx`, `src/features/tarot/views/FlashcardLabSection.tsx` | — |
| `src/features/tarot/core/goldenDawnDecansDB.ts` | 388 | — | 2 | `src/features/tarot/components/GoldenDawnDecanLab.tsx`, `src/features/tarot/core/index.ts` | `src/features/tarot/components/GoldenDawnDecanLab.tsx`, `src/features/tarot/core/index.ts` | — |
| `src/features/tarot/core/index.ts` | 67 | — | 3 | `src/features/tarot/core/achievements.ts`, `src/features/tarot/core/flashcardSRS.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | `src/features/tarot/core/achievements.ts`, `src/features/tarot/core/flashcardSRS.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | — |
| `src/features/tarot/core/lunarRitual.ts` | 126 | — | 3 | `scripts/tests/01-classic-engines.mjs`, `src/features/tarot/brand/TarotSplashLoader.tsx`, `src/features/tarot/views/TodayView.tsx` | `src/features/tarot/brand/TarotSplashLoader.tsx`, `src/features/tarot/views/TodayView.tsx` | `scripts/tests/01-classic-engines.mjs` |
| `src/features/tarot/core/quiz/scenarioAndComboBank.ts` | 887 | — | 2 | `src/features/tarot/core/academyQuizDB.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | `src/features/tarot/core/academyQuizDB.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | — |
| `src/features/tarot/core/quiz/symbolPositionCourtBank.ts` | 930 | — | 2 | `src/features/tarot/core/academyQuizDB.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | `src/features/tarot/core/academyQuizDB.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | — |
| `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | 778 | — | 1 | `src/features/tarot/core/academyQuizDB.ts` | `src/features/tarot/core/academyQuizDB.ts` | — |
| `src/features/tarot/core/quiz/typesAndGuides.ts` | 183 | — | 4 | `src/features/tarot/core/academyQuizDB.ts`, `src/features/tarot/core/quiz/scenarioAndComboBank.ts`, `src/features/tarot/core/quiz/symbolPositionCourtBank.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | `src/features/tarot/core/academyQuizDB.ts`, `src/features/tarot/core/quiz/scenarioAndComboBank.ts`, `src/features/tarot/core/quiz/symbolPositionCourtBank.ts`, `src/features/tarot/core/quiz/tripleIntruderAndSprint.ts` | — |
| `src/features/tarot/core/tarotAffirmationShadowDB.ts` | 497 | — | 1 | `src/features/tarot/core/index.ts` | `src/features/tarot/core/index.ts` | — |
| `src/features/tarot/platform/capacitorBridge.ts` | 93 | — | 2 | `src/features/tarot/components/InteractiveCardFan.tsx`, `src/features/tarot/platform/webAdapter.ts` | `src/features/tarot/components/InteractiveCardFan.tsx`, `src/features/tarot/platform/webAdapter.ts` | — |
| `src/features/tarot/platform/soundscapeEngine.ts` | 711 | — | 6 | `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/app/TarotProvider.tsx`, `src/features/tarot/platform/types.ts`, `src/features/tarot/platform/webAdapter.ts` | `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/app/TarotProvider.tsx`, `src/features/tarot/platform/types.ts`, `src/features/tarot/platform/webAdapter.ts` | — |
| `src/features/tarot/platform/types.ts` | 99 | — | 5 | `src/features/tarot/app/AppSwitcherMenu.tsx`, `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/app/TarotProvider.tsx`, `src/features/tarot/platform/webAdapter.ts` | `src/features/tarot/app/AppSwitcherMenu.tsx`, `src/features/tarot/app/TarotAppShell.tsx`, `src/features/tarot/app/TarotProvider.tsx`, `src/features/tarot/platform/webAdapter.ts` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/02-living-chart.mjs`, `scripts/tests/04-editorial-guards.mjs` |
| `src/features/tarot/platform/webAdapter.ts` | 190 | — | 1 | `src/features/tarot/app/TarotProvider.tsx` | `src/features/tarot/app/TarotProvider.tsx` | — |
| `src/features/tarot/views/AcademyResourcesLab.tsx` | 517 | — | 1 | `src/features/tarot/views/AcademyView.tsx` | `src/features/tarot/views/AcademyView.tsx` | — |
| `src/features/tarot/views/AcademyView.tsx` | 2493 | >1500L | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/views/AchievementsSection.tsx` | 502 | — | 1 | `src/features/tarot/views/AcademyView.tsx` | `src/features/tarot/views/AcademyView.tsx` | — |
| `src/features/tarot/views/AtlasView.tsx` | 1633 | >1500L | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/views/FlashcardLabSection.tsx` | 502 | — | 1 | `src/features/tarot/views/AcademyView.tsx` | `src/features/tarot/views/AcademyView.tsx` | — |
| `src/features/tarot/views/JournalView.tsx` | 903 | — | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/views/LightningQuizPanel.tsx` | 218 | — | 1 | `src/features/tarot/views/AcademyView.tsx` | `src/features/tarot/views/AcademyView.tsx` | — |
| `src/features/tarot/views/ReversedNineVisualSection.tsx` | 941 | — | 1 | `src/features/tarot/views/AcademyView.tsx` | `src/features/tarot/views/AcademyView.tsx` | — |
| `src/features/tarot/views/SettingsDrawer.tsx` | 694 | — | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/views/TodayView.tsx` | 552 | — | 1 | `src/features/tarot/app/TarotAppShell.tsx` | `src/features/tarot/app/TarotAppShell.tsx` | — |
| `src/features/tarot/views/TripleSpreadQuizPanel.tsx` | 282 | — | 1 | `src/features/tarot/views/AcademyView.tsx` | `src/features/tarot/views/AcademyView.tsx` | — |

## 8. Layer · `src/features/story` (14)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `src/features/story/components/StoryBookDetailView.tsx` | 141 | — | 1 | `src/app/story/[bookSlug]/page.tsx` | `src/app/story/[bookSlug]/page.tsx` | — |
| `src/features/story/components/StoryBookshelfView.tsx` | 91 | — | 1 | `src/app/story/page.tsx` | `src/app/story/page.tsx` | — |
| `src/features/story/components/StoryMarkdown.tsx` | 117 | — | 1 | `src/features/story/components/StoryReaderView.tsx` | — | `scripts/tests/06-story-parser.mjs` |
| `src/features/story/components/StoryMasthead.tsx` | 65 | — | 3 | `src/features/story/components/StoryBookDetailView.tsx`, `src/features/story/components/StoryBookshelfView.tsx`, `src/features/story/components/StoryReaderView.tsx` | — | — |
| `src/features/story/components/StoryReaderView.tsx` | 224 | — | 1 | `src/app/story/[bookSlug]/[chapterSlug]/page.tsx` | `src/app/story/[bookSlug]/[chapterSlug]/page.tsx` | — |
| `src/features/story/components/StoryThemeBoot.tsx` | 21 | — | 3 | `src/features/story/components/StoryBookDetailView.tsx`, `src/features/story/components/StoryBookshelfView.tsx`, `src/features/story/components/StoryReaderView.tsx` | — | — |
| `src/features/story/lib/storyAdminAuth.ts` | 24 | — | 2 | `scripts/tests/06-story-parser.mjs`, `src/app/api/story/admin/chapters/route.ts` | `src/app/api/story/admin/chapters/route.ts` | `scripts/tests/06-story-parser.mjs` |
| `src/features/story/lib/storyHost.ts` | 48 | — | 6 | `scripts/tests/06-story-parser.mjs`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/features/story/lib/storyLinks.ts` | `src/app/robots.ts`, `src/app/sitemap.ts` | `scripts/tests/06-story-parser.mjs` |
| `src/features/story/lib/storyLinks.ts` | 13 | — | 4 | `src/features/story/components/StoryBookDetailView.tsx`, `src/features/story/components/StoryBookshelfView.tsx`, `src/features/story/components/StoryMasthead.tsx`, `src/features/story/components/StoryReaderView.tsx` | — | — |
| `src/features/story/lib/storyMetadata.ts` | 35 | — | 5 | `scripts/tests/06-story-parser.mjs`, `src/app/story/[bookSlug]/[chapterSlug]/page.tsx`, `src/app/story/[bookSlug]/page.tsx`, `src/app/story/layout.tsx` | `src/app/story/[bookSlug]/[chapterSlug]/page.tsx`, `src/app/story/[bookSlug]/page.tsx`, `src/app/story/layout.tsx`, `src/app/story/page.tsx` | `scripts/tests/06-story-parser.mjs` |
| `src/features/story/lib/storyParser.ts` | 302 | — | 4 | `scripts/tests/06-story-parser.mjs`, `src/app/api/story/admin/chapters/route.ts`, `src/features/story/components/StoryReaderView.tsx`, `src/features/story/lib/storyRepository.ts` | `src/app/api/story/admin/chapters/route.ts` | `scripts/tests/06-story-parser.mjs` |
| `src/features/story/lib/storyProgress.ts` | 79 | — | 3 | `src/features/story/components/StoryBookDetailView.tsx`, `src/features/story/components/StoryBookshelfView.tsx`, `src/features/story/components/StoryReaderView.tsx` | — | — |
| `src/features/story/lib/storyRepository.ts` | 223 | — | 5 | `src/app/api/story/admin/chapters/route.ts`, `src/app/sitemap.ts`, `src/app/story/[bookSlug]/[chapterSlug]/page.tsx`, `src/app/story/[bookSlug]/page.tsx` | `src/app/api/story/admin/chapters/route.ts`, `src/app/sitemap.ts`, `src/app/story/[bookSlug]/[chapterSlug]/page.tsx`, `src/app/story/[bookSlug]/page.tsx` | — |
| `src/features/story/types.ts` | 110 | — | 8 | `src/app/api/story/admin/chapters/route.ts`, `src/features/story/components/StoryBookDetailView.tsx`, `src/features/story/components/StoryBookshelfView.tsx`, `src/features/story/components/StoryMarkdown.tsx` | `src/app/api/story/admin/chapters/route.ts` | `scripts/tests/01-classic-engines.mjs`, `scripts/tests/02-living-chart.mjs`, `scripts/tests/04-editorial-guards.mjs` |

## 9. Layer · `src/app/api` (21)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `src/app/api/account/delete/route.ts` | 60 | — | 0 | — | `/api/account/delete` | — |
| `src/app/api/analyze/route.ts` | 47 | — | 0 | — | `/api/analyze` | — |
| `src/app/api/auth/google/callback/route.ts` | 111 | — | 0 | — | `/api/auth/google/callback` | — |
| `src/app/api/auth/google/route.ts` | 87 | — | 0 | — | `/api/auth/google` | — |
| `src/app/api/auth/logout/route.ts` | 42 | — | 0 | — | `/api/auth/logout` | — |
| `src/app/api/auth/session/route.ts` | 56 | — | 0 | — | `/api/auth/session` | — |
| `src/app/api/checkout/route.ts` | 103 | — | 0 | — | `/api/checkout` | — |
| `src/app/api/cloud/backup/route.ts` | 293 | — | 0 | — | `/api/cloud/backup` | — |
| `src/app/api/compat-timing/route.ts` | 100 | — | 0 | — | `/api/compat-timing` | — |
| `src/app/api/health/route.ts` | 45 | — | 0 | — | `/api/health` | — |
| `src/app/api/kb/route.ts` | 372 | — | 0 | — | `/api/kb` | — |
| `src/app/api/liuyao/route.ts` | 83 | — | 0 | — | `/api/liuyao` | — |
| `src/app/api/mcp/route.ts` | 348 | — | 0 | — | `/api/mcp` | — |
| `src/app/api/mcp-export/route.ts` | 94 | — | 0 | — | `/api/mcp-export` | — |
| `src/app/api/push/subscribe/route.ts` | 112 | — | 0 | — | `/api/push/subscribe` | — |
| `src/app/api/story/admin/chapters/route.ts` | 120 | — | 0 | — | `/api/story/admin/chapters` | — |
| `src/app/api/supabase/health/route.ts` | 56 | — | 0 | — | `/api/supabase/health` | — |
| `src/app/api/tarot/route.ts` | 86 | — | 0 | — | `/api/tarot` | — |
| `src/app/api/webhooks/newebpay/return/route.ts` | 80 | — | 0 | — | `/api/webhooks/newebpay/return` | — |
| `src/app/api/webhooks/newebpay/route.ts` | 143 | — | 0 | — | `/api/webhooks/newebpay` | — |
| `src/app/api/webhooks/stripe/route.ts` | 128 | — | 0 | — | `/api/webhooks/stripe` | — |

## 10. Layer · `scripts` (24)

| Module | Lines | Flags | Importers | Key callers | Related routes / panels | Tests |
| :--- | ---: | :--- | ---: | :--- | :--- | :--- |
| `scripts/audit-architecture-sync.mjs` | 451 | — | 0 | — | — | — |
| `scripts/audit-design-tokens.mjs` | 233 | — | 0 | — | — | — |
| `scripts/audit-tarot-quiz.mjs` | 146 | — | 0 | — | — | — |
| `scripts/benchmark-baziqa.mjs` | 202 | — | 0 | — | — | — |
| `scripts/benchmark-copy-diversity.mjs` | 374 | — | 0 | — | — | `scripts/tests/04-editorial-guards.mjs` |
| `scripts/benchmark-living-rsi.mjs` | 229 | — | 0 | — | — | — |
| `scripts/brand-glyphs.mjs` | 48 | — | 1 | `scripts/generate-brand-assets.mjs` | — | — |
| `scripts/compose-tarot-deck.py` | 263 | — | 0 | — | — | — |
| `scripts/gen-codebase-map.mjs` | 310 | — | 0 | — | — | — |
| `scripts/generate-brand-assets.mjs` | 856 | — | 0 | — | — | — |
| `scripts/prepare-tarot-print.py` | 183 | — | 0 | — | — | — |
| `scripts/rag-query.mjs` | 56 | — | 0 | — | — | — |
| `scripts/release-bump.mjs` | 116 | — | 0 | — | — | — |
| `scripts/smoke-e2e.mjs` | 491 | — | 0 | — | — | `scripts/tests/04-editorial-guards.mjs` |
| `scripts/sync-docs.mjs` | 290 | — | 0 | — | — | — |
| `scripts/sync-knowledge-db.mjs` | 1004 | — | 0 | — | — | — |
| `scripts/test-engines.mjs` | 128 | — | 0 | — | — | — |
| `scripts/tests/01-classic-engines.mjs` | 4031 | >1500L | 0 | — | — | — |
| `scripts/tests/02-living-chart.mjs` | 1215 | — | 0 | — | — | — |
| `scripts/tests/03-api-and-routes.mjs` | 764 | — | 0 | — | — | — |
| `scripts/tests/04-editorial-guards.mjs` | 1122 | — | 0 | — | — | — |
| `scripts/tests/05-golden-and-fuzz.mjs` | 489 | — | 0 | — | — | — |
| `scripts/tests/06-story-parser.mjs` | 107 | — | 1 | `scripts/tests/03-api-and-routes.mjs` | — | `scripts/tests/03-api-and-routes.mjs` |
| `scripts/verify.mjs` | 31 | — | 0 | — | — | `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs` |

## 11. npm scripts reference matrix

| Command | Purpose | Token / env? | Gate |
| :--- | :--- | :--- | :--- |
| `npm run brand:check` | 檢查品牌資產是否漂移 | 否 | 品牌資產 |
| `npm run brand:generate` | 產生品牌 SVG 資產 | 否 | 品牌資產 |
| `npm run brand:png` | 重建品牌 PNG（不入庫） | 否 | 品牌資產 |
| `npm run build` | Next.js 正式建置與靜態路由 | 否 | gate |
| `npm run design:audit` | 設計 token 漂移稽核 | 否 | verify / verify:fast |
| `npm run dev` | 本機開發伺服器 | 否 | 本機 |
| `npm run docs:check` | 檢查 L0 快照與 AUTO-SYNC 零漂移 | 否 | docs:check / sync:audit |
| `npm run docs:sync` | 重產 PROJECT_STATE 與 AUTO-SYNC 區塊 | 否 | 文件同步 |
| `npm run gate` | verify + build + test:e2e | 否 | 視覺／路由批 |
| `npm run kb:audit` | 離線稽核典籍模組與條目 | 否 | verify / verify:fast |
| `npm run kb:sync` | 線上同步 GitHub 研究目錄與 manifest | 是（GITHUB_TOKEN 或 gh auth） | 詞庫維運 |
| `npm run lint` | Next.js lint | 否 | 可選 |
| `npm run map:check` | 檢查程式地圖零漂移 | 否 | sync:audit |
| `npm run map:sync` | 重產 CODEBASE_MAP.generated.md | 否 | 地圖同步 |
| `npm run rag` | BM25 檢索 docs／證據，回傳 file:line | 否 | 開工前置 |
| `npm run release` | 遞增版號並 docs:sync | 否 | 發版 |
| `npm run start` | 啟動正式伺服器 | 否 | 本機 |
| `npm run sync:audit` | 母子站 SSOT、文件連結、程式地圖對帳 | 否 | verify / verify:fast |
| `npm run tarot:audit` | 塔羅實踐庫、旬度與題庫稽核 | 否 | verify / verify:fast |
| `npm run test:e2e` | Playwright 全路由雙裝置雙主題 | 否（需已 build） | gate |
| `npm run test:engines` | 5 套引擎／架構／黃金壓測 | 否 | verify |
| `npm run typecheck` | tsc --noEmit | 否 | verify / verify:fast |
| `npm run verify` | 引擎／資料批完整驗證 | 否 | 引擎批閘門 |
| `npm run verify:fast` | 文件／文案批：audits + typecheck | 否 | 文件批閘門 |

