/**
 * GENSHU | TAROT — Pure Client-Side Core Barrel
 * Zero dependency on Next.js server modules, host Bazi/Ziwei panels, or /api/* routes.
 * Safe for static export (`output: "export"`) and Capacitor iOS/Android bundles.
 */

export {
  MAJOR_ARCANA,
  MINOR_ARCANA,
  TAROT_78_DECK,
  TAROT_CARD_BACK_IMG,
  getTarotArtworkPath,
  lookupTarotCourtPipRelation,
  type TarotCardDef,
  type TarotElement,
  type TarotSuit,
} from "@/lib/data/tarot78DB";

export {
  TAROT_SPREADS,
  drawTarotSpread,
  buildClarifierInsight,
  evaluateChoiceComparison,
  type DrawTarotInput,
} from "@/lib/engines/tarotEngine";

export { drawDailyTarotCard } from "@/lib/engines/dailyTarotEngine";
export { getTarotEsotericMeta } from "@/lib/data/tarotDeepSystemsDB";
export {
  getMinorNumerologyStage,
  getTarotVisualSymbolism,
} from "@/lib/data/tarotAdvancedMeta";
export {
  analyzeKabbalahSpread,
  getCardKabbalahProfile,
} from "@/lib/data/kabbalahTreeDB";
export { lookupThothPollackMajor } from "@/lib/data/tarotThothPollackCanonDB";
export { findTarotModernInsights } from "@/lib/data/tarotModernGreerWenDB";
export { analyzePictorialInteractions } from "@/lib/data/tarotPictorialInteractionDB";
export {
  buildFullSpreadReading,
  buildSpreadPositionReadings,
} from "@/lib/data/tarotPositionReadingDB";
export {
  TAROT_78_YES_NO_TIMING,
  TAROT_YES_NO_LABEL,
  getTarotYesNoTiming,
  type TarotYesNoPolarity,
  type TarotYesNoTimingMeta,
} from "@/lib/data/tarotYesNoTimingDB";

export {
  GOLDEN_DAWN_36_DECANS,
  getActiveDecanForDate,
  getDecanByCardId,
  evaluateElementPair,
  evaluateThreeCardDignity,
  type ChaldeanPlanet,
  type GoldenDawnDecan,
  type ThreeCardDignityReport,
} from "./goldenDawnDecansDB";

export {
  TAROT_78_PRACTICE_GUIDE,
  getTarotPracticeGuide,
  type TarotPracticeGuide,
} from "./tarotAffirmationShadowDB";
