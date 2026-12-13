/**
 * MingLi Studio — Deterministic Calculation Conventions Registry
 *
 * Inspired by LouisLin0723/ziwei-bench's transparent convention auditing:
 * Explicitly publishes the exact astronomical, calendrical, and school conventions
 * used by our deterministic engines so researchers, practitioners, and AI agents can
 * reproduce and verify every output.
 */

export interface CalculationConvention {
  system: string;
  parameter: string;
  adoptedStandard: string;
  scientificBasis: string;
}

export const CALCULATION_CONVENTIONS: CalculationConvention[] = [
  {
    system: "天文時間校準 (True Solar Time)",
    parameter: "經度平太陽時＋均時差 (EoT)＋歷史夏令時",
    adoptedStandard: "astronomy-engine 均時差 + 台灣 (1945–1979) / 中國大陸 (1986–1991) 歷史 DST 自動回撥 -60 分鐘",
    scientificBasis: "太陽視黃經即時計算與標準經度 (15°/hr) 偏移校正，並標示時辰/午夜 ±5 分鐘交界預警",
  },
  {
    system: "子平八字 (BaZi)",
    parameter: "年柱與月柱分界",
    adoptedStandard: "嚴格依立春與二十四節氣精確交節時刻換年、換月（非農曆正月初一）",
    scientificBasis: "lunar-typescript 節氣精確時刻表",
  },
  {
    system: "子平八字 (BaZi SiHe)",
    parameter: "用神複核模型",
    adoptedStandard: "四參合定用（旺衰平衡 × 格局成敗 × 窮通調候 × 五行流通）並揭露學派分歧",
    scientificBasis: "《子平真詮》《窮通寶鑑》《滴天髓》跨學派多維投票",
  },
  {
    system: "紫微斗數 (Zi Wei Dou Shu)",
    parameter: "安星流派與飛星四化",
    adoptedStandard: "iztro 中州／三合標準盤＋北派宮干四化飛星（48 宮位白話庫）＋空宮借星 70% 標記",
    scientificBasis: "確定性安星訣與三代疊宮（本命／大限／流年）化忌壓力量化",
  },
  {
    system: "西洋占星與印度吠陀 (Astrology & Vedic)",
    parameter: "黃道制與宮位制",
    adoptedStandard: "西洋採回歸黃道（Tropical / NASA VSOP87）；印度吠陀採 Lahiri Ayanamsa 恆星黃道（27 月宿＋120 年 Vimshottari 大運）",
    scientificBasis: "astronomy-engine 真黃道星曆與恆星歲差即時換算",
  },
  {
    system: "人類圖與基因天命 (Human Design & Gene Keys)",
    parameter: "設計日與閘門輪盤",
    adoptedStandard: "官方 302.25° Rave I-Ching 輪盤起始點＋牛頓迭代法精算太陽回溯 88° 黃經設計時刻",
    scientificBasis: "64 閘門 × 6 爻 × 6 色 × 6 音精確幾何切分（含四箭頭生活變數）",
  },
  {
    system: "未知時辰降權協議 (Unknown Time Degradation)",
    parameter: "十脈交叉驗證權重重分配",
    adoptedStandard: "自動調降時辰高敏體系（紫微／奇門／上升點），提升三柱八字、太陽月亮、人類圖、姓名與本命塔羅權重",
    scientificBasis: "避免不確定輸入造成假精準誤判",
  },
];
