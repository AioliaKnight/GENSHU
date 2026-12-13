/**
 * MingLi Studio (天機玄樞) — Brand Identity, Philosophy & Commercial Positioning Single Source of Truth
 *
 * Core Philosophy:
 * Metaphysics is grounded in astronomical science and classical textual dialectics.
 * By comparing where Eastern and Western systems converge (resonances) and diverge (productive tensions),
 * this platform serves as a "Human Factory Manual & Operating Guide" — decoding your innate factory
 * settings so you can cultivate deeper self-awareness and elevate your spiritual clarity.
 */

import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export interface BrandPillar {
  id: "science" | "classics" | "dialectics" | "manual";
  code: string;
  title: string;
  english: string;
  summary: string;
  evidence: string;
}

export const BRAND_IDENTITY = {
  zhName: "天機玄樞",
  enName: "GENSHU",
  legacyEnName: "MingLi Studio",
  fullName: "GENSHU · 天機玄樞",
  tagline: "人類原廠使用說明書｜東西十脈科學與古典交叉論證平台",
  shortSubtitle: "人類原廠使用說明書 · 東西十脈論證",
  englishTagline: "GENSHU — The Human Operating Manual · East-West Scientific & Classical Synthesis",
  cisMotto: "一陰一陽之謂道，去繁存真謂之樞。",
  themeNames: {
    yang: "陽 · 素絹青墨",
    yin: "陰 · 玄青黛夜",
  },
  manifestoLead:
    "命理不是宿命論的劇本，而是一本結合天文曆法科學與千年古典實證的「人類出廠使用說明書」。",
  manifestoBody:
    "天機玄樞將東方五脈（八字、紫微、姓名、奇門、風水）與西方五脈（西洋星盤、人類圖、塔羅、吠陀月宿、靈數盧恩）置於同一套確定性運算座標中。我們不只呈現「共通之處」以確認你的原廠天賦底牌，更刻意保留並剖析各派之間的「矛盾與張力」——因為真正能提升心靈層次與自由意志的，往往正是系統分歧處的自我覺察。",
  coreMetaphor: {
    label: "核心產品隱喻",
    title: "你的出生時刻，就是一份「原廠設定規格書」",
    description:
      "就像精密儀器附帶原廠手冊：了解自己的硬體特性（天賦強項）、最佳運行環境（喜用與節奏）、過熱警訊（壓力盲點）與升級路徑（心靈修煉），你才能用最省力、最清醒的方式駕馭人生。",
  },
  pillars: [
    {
      id: "science",
      code: "01 · SCIENTIFIC BASIS",
      title: "天文曆法與確定性演算法",
      english: "Astronomical Precision",
      summary:
        "以秒級天文真太陽時（均時差 EoT）、歷史夏令時校準、NASA VSOP87 星曆與牛頓迭代 88° 太陽弧為底層，拒絕隨機亂數與恐嚇話術。",
      evidence: "確定性推演・相同生辰 100% 重現一致盤面",
    },
    {
      id: "classics",
      code: "02 · CLASSICAL CANON",
      title: "歷代典籍原義交叉考證",
      english: "Classical Dialectics",
      summary: `完整結構化收錄 ${KB_MANIFEST.dbFileCount} 座東西方經典資料庫（《窮通寶鑑》《滴天髓》《三命通會》《紫微全書》《周易》《Liber 777》等），每一句白話斷語皆可溯源典籍原義。`,
      evidence: `${KB_MANIFEST.dbFileCount} 座結構化原典庫・可追溯盤面證據鏈`,
    },
    {
      id: "dialectics",
      code: "03 · CONVERGENCE & TENSION",
      title: "東西方共通與矛盾雙軌論證",
      english: "East-West Comparison",
      summary:
        "不神化單一門派。東西十脈在六大人生維度同台投票：高共識處確認你的核心優勢，分歧矛盾處則標示出內在拉扯與自由意志可介入的成長空間。",
      evidence: "6 大維度 × 10 大體系同頻率與離散度實算",
    },
    {
      id: "manual",
      code: "04 · HUMAN OPERATING MANUAL",
      title: "以自我覺察與心靈成長為歸宿",
      english: "Self-Mastery & Clarity",
      summary:
        "將晦澀命理術語轉譯為現代人看得懂的「原廠規格、排錯指南與行動協議」，協助你理解天性、接納限制，進而提升內在覺察與心靈層次。",
      evidence: "去宿命論原則・零恐嚇語彙自動化稽核",
    },
  ] as BrandPillar[],
  commercialStandards: [
    "隱私優先：生辰與客戶檔案 100% 採本機 IndexedDB 雙軌加密留存，免註冊不外流",
    "雙軌定位：同時滿足「大眾自我探索（白話模式）」與「專業命理／諮詢師（專業工作台）」",
    "透明合規：明確標示天文演算法邊界、未知時辰降權機制與理性決策免責聲明",
  ],
} as const;
