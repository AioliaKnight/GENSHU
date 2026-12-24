/**
 * MingLi Studio — Unified Engine Barrel Export
 * Organized by domain boundary for clean architecture & discoverability.
 */

// 0. Canonical Classical Constants & Pure Math Primitives
export * from "./classicalConstants";

// 1. Time & Astronomical Normalization
export * from "./trueSolarTime";
export * from "./birthInputResolver";

// 2. Eastern Classical Metaphysics (BaZi, ZiWei, IChing, LiuYao, Qimen, FengShui, Nameology)
export * from "./baziEngine";
export * from "./baziSiheEngine";
export * from "./baziFiveSchoolReasoningEngine";
export * from "./baziInteractionsEngine";
export * from "./baziClassicalMechanismEngine";
export * from "./baziLuckDrilldownEngine";
export * from "./baziMultiYearEventEngine";
export * from "./baziShenShaEngine";
export * from "./ziweiEngine";
export * from "./ziweiFlyingStarMasterEngine";
export * from "./ziweiHoroscopeEngine";
export * from "./nameologyEngine";
export * from "./companyNamingEngine";
export * from "./liuyaoEngine";
export * from "./liuyaoDaliurenCrossEngine";
export * from "./meihuaTiYongEngine";
export * from "./ichingStructureEngine";
export * from "./heluoLishuEngine";
export * from "./meihuaEngine";
export * from "./qimenLiveEngine";
export * from "./daliurenEngine";
export * from "./baziPatternStateEngine";
export * from "./classicalProseComposer";
export * from "./fengShuiAndCyclesEngine";
export * from "./xuankongAndBazhaiEngine";
export * from "./yangzhaiGuaEngine";

// 3. Western & Cross-Tradition Astral / Energetic Systems
export * from "./natalChartEngine";
export * from "./astroDeepAnalysisEngine";
export {
  detectChartAspectPatterns,
  calculateSolarReturn,
  calculateAnnualProfectionTimeline,
  type ChartAspectPattern,
  type SolarReturnResult,
  type AnnualProfectionYear,
  type AnnualProfectionOverview,
} from "./astroPatternsEngine";
export * from "./astroTarotBridgeEngine";
export * from "./vedicYogaAndCompatEngine";
export * from "./qizhengAndAcgEngine";
export * from "./humanDesignEngine";
export * from "./tarotEngine";
export * from "./dailyTarotEngine";
export * from "./runesEngine";
export * from "./bindruneEngine";
export * from "./kabbalahGematriaEngine";
export * from "./natalKabbalahEngine";

// 4. Multi-System Synthesis, Narrative, Quant K-Line, Compatibility & Transits
export * from "./multiSystemEngine";
export * from "./overallSynthesisEngine";
export * from "./aiChartExportEngine";
export * from "./personalProfileEngine";
export * from "./monthlyTransitEngine";
export * from "./crossVerificationEngine";
export * from "./compatibilityEngine";
export * from "./klineQuantEngine";
export * from "./schoolConflictGraphEngine";
export * from "./narrativeComposerEngine";
export * from "./crystalBraceletEngine";

// 5. Visual Renderers (direct canonical exports)
export * from "../renderers/crystalBraceletRenderer";
export * from "../renderers/shareCardRenderer";

// 6. Living-Chart & Metaphysics-First v2.0 Unified Facade (direct canonical exports)
export * from "./living-chart/livingChartFacade";
export * from "./living-chart/livingChartBackup";
export * from "./baziRealLifeCalibrationEngine";

export {
  calculateZiWeiStressHeatmap,
  computeBorrowedPalaceDecay,
  type ZiWeiStressHeatmapResult,
  type YearlyStressCell,
  type BorrowedPalaceDecayEntry,
} from "./ziweiStressHeatmapEngine";
