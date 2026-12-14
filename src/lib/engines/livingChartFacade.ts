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
} from "@/lib/engines/metaphysicalLivingCoreEngine";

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
} from "@/lib/engines/metaphysicalV2Modules";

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
} from "@/lib/engines/livingChartBackup";
