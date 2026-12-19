/**
 * Unified Living-Chart v2.0 Engine Facade
 *
 * Single architectural entry point consolidating the Metaphysics-First v2.0
 * core, high-dimensional mathematical modules, and longitudinal backup utility.
 */

export {
  FACIAL_SCAN_STORAGE_KEY,
  METAPHYSICAL_CORE_VERSION,
  extractMetaphysicalPriorState,
  updateMetaphysicalLivingState,
  type FiveElementQiState,
  type MetaphysicalActionPrescription,
  type MetaphysicalLivingCoreResult,
  type MetaphysicalObservationInput,
  type MetaphysicalPriorState,
  type StoredFacialScanSnapshot,
  type TenGodGroupId,
  type TenGodTensionNode,
  type YongShenModeId,
  type YongShenModePosterior,
} from "./metaphysicalLivingCoreEngine";

export {
  computeCrpsAndKohCalibration,
  computeHypergraphAndBalance,
  computeKuramotoPhaseTrigger,
  computeSindySparseRules,
  type CrpsKohCalibrationAudit,
  type HypergraphComboGate,
  type KuramotoPhaseTriggerResult,
  type SignedBalanceAudit,
  type SindySparseRuleItem,
} from "./metaphysicalV2Modules";

export {
  CORE_LIVING_STORAGE_KEYS,
  LIVING_CHART_BACKUP_VERSION,
  createLivingChartBackupPayload,
  exportLivingChartBackupFromBrowser,
  isAllowedLivingChartKey,
  parseAndValidateLivingChartBackup,
  restoreLivingChartBackupToBrowser,
  type LivingChartBackupPayload,
  type LivingChartRestoreResult,
} from "./livingChartBackup";

export {
  DECISION_ITEMS,
  JUNG8_ITEMS,
  OCEAN_ITEMS,
  PSYCH_SUITE_STORAGE_KEY,
  evaluatePsychometricSuite,
  type DecisionScenarioItem,
  type DecisionTestResult,
  type IrtCalibrationSummary,
  type JungFunction,
  type JungScenarioItem,
  type JungStackMatch,
  type JungTestResult,
  type OceanDomain,
  type OceanDomainScore,
  type OceanItem,
  type OceanTestResult,
  type PsychSuiteAnswers,
  type PsychSuiteEvaluation,
  type PsychTestId,
} from "./psychometricLabSuiteEngine";

export {
  buildLivingChartVernacularBrief,
  type LivingChartVernacularBrief,
  type LivingChartVernacularInput,
  type LivingDataMaturityStage,
  type VernacularSignalCard,
} from "./livingChartVernacularEngine";
