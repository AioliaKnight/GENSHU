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
    adoptedStandard: "VSOP87 天文均時差（EoT）+ 台灣 (1945–1979) / 中國大陸 (1986–1991) 歷史夏令時自動校正",
    scientificBasis: "太陽視黃經即時計算與標準經度 (15°/hr) 偏移校正，並標示時辰/午夜 ±5 分鐘交界預警",
  },
  {
    system: "子平八字 (BaZi)",
    parameter: "年柱與月柱分界",
    adoptedStandard: "嚴格依立春與二十四節氣精確交節時刻換年、換月（非農曆正月初一）",
    scientificBasis: "天文二十四節氣精確交節時刻表",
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
    adoptedStandard: "中州／三合紫微標準排盤＋北派宮干四化飛星（48 宮位白話庫）＋空宮借星 70% 標記",
    scientificBasis: "確定性安星訣與三代疊宮（本命／大限／流年）化忌壓力量化",
  },
  {
    system: "紫微斗數 (Zi Wei Dou Shu)",
    parameter: "閏月安星分割",
    adoptedStandard: "現行採閏月分割安星（fixLeap: true）：閏月十五日（含）以前作本月（所閏之月），十六日起作次月。例如閏二月十五日前按二月安星，十六日起按三月安星",
    scientificBasis: "並列派別：《紫微斗數全書》一系將閏月整月作次月安星。本系統固定採用前十五／後十六分割，便於同一生辰重現同一命宮",
  },
  {
    system: "紫微斗數 (Zi Wei Dou Shu)",
    parameter: "晚子時（23:00–23:59）日界",
    adoptedStandard: "紫微晚子時採進日安星：真太陽時落入 23:00–23:59 時，農曆日進至次日，時辰作次日早子安星；命宮與日柱對齊次日早子時，與同日亥時盤分開",
    scientificBasis: "子平八字主盤採子初換日（Sect 1），晚子時日柱亦換次日，與紫微日界對齊。並列派別：夜子時日柱不換、晚子仍作當日安星",
  },
  {
    system: "紫微斗數 (Zi Wei Dou Shu)",
    parameter: "壬干四化表",
    adoptedStandard: "預設十干四化採「壬梁紫左武」：天梁化祿、紫微化權、左輔化科、武曲化忌（北派／《紫微斗數全集》口徑）。可選 siHuaSchool=quanshu 改用全書「壬梁紫府武」",
    scientificBasis: "並列派別：《紫微斗數全書》作「壬梁紫府武」，天府化科。預設計算仍採左輔化科；全書表以可選參數端到端重算，不改寫全域單例",
  },
  {
    system: "西洋占星與印度吠陀 (Astrology & Vedic)",
    parameter: "黃道制與宮位制",
    adoptedStandard: "西洋採回歸黃道（Tropical / VSOP87）；印度吠陀採 Lahiri Ayanamsa 恆星黃道（27 月宿＋120 年 Vimshottari 大運）",
    scientificBasis: "VSOP87 真黃道天文星曆與恆星歲差即時換算",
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
