import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export type PlanTier = "free" | "pro" | "master";

export type PremiumFeatureKey =
  | "pro_strategic_dossier"
  | "cross_full_dimensions"
  | "personal_deep_dossier"
  | "bazi_classical_citations"
  | "fortune_kline_full"
  | "ziwei_huaji_alerts"
  | "compat_and_timing"
  | "unlimited_consult"
  | "json_export"
  | "unlimited_profiles"
  | "master_api_playbook";

export interface PricingPlan {
  tier: PlanTier;
  name: string;
  tagline: string;
  monthlyPriceTwd: number;
  yearlyPriceTwd: number;
  monthlyPriceUsd: string;
  badge?: string;
  highlights: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    tier: "free",
    name: "探索入門版",
    tagline: "認識你的原廠設定：體驗東西十脈精準排盤、原廠規格卡與白話原典解讀",
    monthlyPriceTwd: 0,
    yearlyPriceTwd: 0,
    monthlyPriceUsd: "$0",
    highlights: [
      "「人類原廠使用說明書」出廠規格卡、全盤總論、六維雷達與宋版命格分享卡",
      "東西十脈交叉印證（開放前三大核心人生維度對照）",
      "真太陽時八字、紫微十二宮、西洋星盤、人類圖與 78 張實圖偉特塔羅",
      `卡巴拉生命之樹、北歐 24 盧恩、開運水晶／符印鎖屏與 ${KB_MANIFEST.dbFileCount} 部原典百科`,
      "免註冊即可使用，本機私密保存 2 組常用命盤檔案",
    ],
    ctaLabel: "目前使用中",
  },
  {
    tier: "pro",
    name: "深度覺察版 Pro",
    tagline: "你的完整人生說明書：為自我覺察、職涯轉折、財富節奏與親密關係打造的深度全卷",
    monthlyPriceTwd: 299,
    yearlyPriceTwd: 2490,
    monthlyPriceUsd: "$9.9",
    badge: "最受歡迎・年繳省 30%",
    highlights: [
      "解鎖「未來三年年度藍圖 × 四季攻守曆 × 財官節奏」完整深析專卷",
      "解鎖全部六大人生維度十脈交叉印證、分歧張力解析與行動指南",
      "解鎖六大人生專論全開（含財富風控佈局與理想伴侶相處畫像）",
      "解鎖《窮通寶鑑》《滴天髓》《三命通會》調候與六十日柱經典詳批",
      "解鎖 45 年人生運勢曲線、紫微三代疊宮、雙人三脈深度合盤與 7 日專屬擇吉",
      "無限組親友、伴侶與合夥人命盤收藏管理，隨時一鍵切換對照",
    ],
    ctaLabel: "開啟 Pro 完整全卷",
  },
  {
    tier: "master",
    name: "顧問旗艦版 Master",
    tagline: "專為專業命理顧問、生涯諮詢師與深度研究者打造的工作台與命書交付系統",
    monthlyPriceTwd: 699,
    yearlyPriceTwd: 5990,
    monthlyPriceUsd: "$22.9",
    badge: "專業顧問・工作室首選",
    highlights: [
      "完整包含深度覺察版 Pro 全數十脈深析專卷與無限檔案權益",
      "專屬啟用「專業顧問工作台模式」（完整古籍原義・星盤細節・十脈權重明細）",
      "客戶檔案分類與私人論命筆記庫，一鍵切換檢視或進行雙人深度合盤",
      "顧問級命書一鍵匯出：支援自訂工作室署名 PDF 與完整文字版命書交付",
      "開運水晶、符印鎖屏與康熙命名工坊高解析規格卡無限匯出",
    ],
    ctaLabel: "升級 Master 顧問工作台",
  },
];

export const FEATURE_MIN_TIER: Record<PremiumFeatureKey, PlanTier> = {
  pro_strategic_dossier: "pro",
  cross_full_dimensions: "pro",
  personal_deep_dossier: "pro",
  bazi_classical_citations: "pro",
  fortune_kline_full: "pro",
  ziwei_huaji_alerts: "pro",
  compat_and_timing: "pro",
  unlimited_consult: "pro",
  json_export: "master",
  unlimited_profiles: "pro",
  master_api_playbook: "master",
};

const TIER_RANK: Record<PlanTier, number> = {
  free: 0,
  pro: 1,
  master: 2,
};

export function hasFeatureAccess(currentTier: PlanTier, feature: PremiumFeatureKey): boolean {
  return TIER_RANK[currentTier] >= TIER_RANK[FEATURE_MIN_TIER[feature]];
}

export function getRequiredTier(feature: PremiumFeatureKey): PlanTier {
  return FEATURE_MIN_TIER[feature];
}

export function isPaywallEnforced(): boolean {
  return process.env.NEXT_PUBLIC_PAYWALL_MODE === "enforced";
}
