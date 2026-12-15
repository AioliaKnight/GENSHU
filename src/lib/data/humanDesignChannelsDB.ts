import type { HDChannelInfo } from "../types";

/**
 * Human Design 36 Channels Database (人類圖 36 條閘門通道資料庫)
 * Pure data layer extracted from humanDesignEngine for clean layer separation.
 */
export const ALL_CHANNELS: HDChannelInfo[] = [
  { id: "64-47", gates: [64, 47], centers: ["head", "ajna"], name: "抽象通道", theme: "從混亂靈感中提煉洞見與故事" },
  { id: "61-24", gates: [61, 24], centers: ["head", "ajna"], name: "察覺通道", theme: "獨立思考、反覆推敲深層真相" },
  { id: "63-4", gates: [63, 4], centers: ["head", "ajna"], name: "邏輯通道", theme: "質疑驗證、以系統公式找答案" },
  { id: "17-62", gates: [17, 62], centers: ["ajna", "throat"], name: "組織通道", theme: "把抽象架構轉化為精準細節與條理" },
  { id: "43-23", gates: [43, 23], centers: ["ajna", "throat"], name: "架構通道", theme: "獨特反共識洞見，一針見血的天才視角" },
  { id: "11-56", gates: [11, 56], centers: ["ajna", "throat"], name: "好奇通道", theme: "說故事高手、點子豐沛具啟發力" },
  { id: "16-48", gates: [16, 48], centers: ["throat", "spleen"], name: "波長通道", theme: "透過深度練習累積硬核專業才華" },
  { id: "20-57", gates: [20, 57], centers: ["throat", "spleen"], name: "腦波通道", theme: "當下直覺極快，憑本能趨吉避凶" },
  { id: "20-10", gates: [20, 10], centers: ["throat", "g"], name: "覺醒通道", theme: "活出真實自我、帶動周遭覺察" },
  { id: "20-34", gates: [20, 34], centers: ["throat", "sacral"], name: "魅力通道", theme: "超強行動力與磁場，邊做邊閃耀" },
  { id: "31-7", gates: [31, 7], centers: ["throat", "g"], name: "領袖通道", theme: "順應趨勢與民意引導方向的民主領袖" },
  { id: "8-1", gates: [8, 1], centers: ["throat", "g"], name: "靈感通道", theme: "原創個人風格、用創意引領潮流" },
  { id: "33-13", gates: [33, 13], centers: ["throat", "g"], name: "浪子通道", theme: "善於覆盤歷史經驗、提煉智慧傳承" },
  { id: "45-21", gates: [45, 21], centers: ["throat", "heart"], name: "金錢通道", theme: "天生掌控資源與商業主導權的財富線" },
  { id: "12-22", gates: [12, 22], centers: ["throat", "solarPlexus"], name: "開放通道", theme: "極具情緒感染力的表達與藝術魅力" },
  { id: "35-36", gates: [35, 36], centers: ["throat", "solarPlexus"], name: "無常通道", theme: "熱愛多元體驗、在變化中快速成長" },
  { id: "10-57", gates: [10, 57], centers: ["g", "spleen"], name: "完美形式通道", theme: "直覺導航生存與美感的高敏銳度" },
  { id: "10-34", gates: [10, 34], centers: ["g", "sacral"], name: "探索通道", theme: "堅定走自己的路、不受外界動搖" },
  { id: "25-51", gates: [25, 51], centers: ["g", "heart"], name: "發起通道", theme: "勇於躍入未知、激發自我與他人突破" },
  { id: "15-5", gates: [15, 5], centers: ["g", "sacral"], name: "韻律通道", theme: "順應自然週期與節奏的強大磁場" },
  { id: "2-14", gates: [2, 14], centers: ["g", "sacral"], name: "脈動通道", theme: "自帶資源與方向鑰匙的豐盛引擎" },
  { id: "46-29", gates: [46, 29], centers: ["g", "sacral"], name: "發現通道", theme: "全心投入所愛事務，在過程中遇見好運" },
  { id: "26-44", gates: [26, 44], centers: ["heart", "spleen"], name: "投降/傳遞通道", theme: "頂級商業談判、行銷說服與識人天賦" },
  { id: "40-37", gates: [40, 37], centers: ["heart", "solarPlexus"], name: "社群通道", theme: "重承諾與團隊歸屬感，建立忠誠圈層" },
  { id: "34-57", gates: [34, 57], centers: ["sacral", "spleen"], name: "力量通道", theme: "直覺與爆發力結合，關鍵時刻反應神速" },
  { id: "27-50", gates: [27, 50], centers: ["sacral", "spleen"], name: "保存通道", theme: "守護核心價值、照顧團隊與長期穩健" },
  { id: "59-6", gates: [59, 6], centers: ["sacral", "solarPlexus"], name: "親密通道", theme: "快速打破人際隔閡、創造深度合作與產出" },
  { id: "32-54", gates: [32, 54], centers: ["spleen", "root"], name: "蛻變通道", theme: "極具野心與敏銳商業嗅覺的攀升引擎" },
  { id: "28-38", gates: [28, 38], centers: ["spleen", "root"], name: "掙扎通道", theme: "為有意義的目標迎難而上、極具韌性" },
  { id: "18-58", gates: [18, 58], centers: ["spleen", "root"], name: "批判修正通道", theme: "一眼揪出系統漏洞並持續優化到極致" },
  { id: "42-53", gates: [42, 53], centers: ["sacral", "root"], name: "成熟通道", theme: "完整走完一個又一個階段週期累積大成" },
  { id: "3-60", gates: [3, 60], centers: ["sacral", "root"], name: "突變通道", theme: "在限制中醞釀跳躍式創新的變革節奏" },
  { id: "9-52", gates: [9, 52], centers: ["sacral", "root"], name: "專注通道", theme: "超強定力與細節專注，適合深度研究" },
  { id: "19-49", gates: [19, 49], centers: ["root", "solarPlexus"], name: "整合通道", theme: "敏銳感知群體需求與原則邊界" },
  { id: "39-55", gates: [39, 55], centers: ["root", "solarPlexus"], name: "情緒通道", theme: "強烈情感張力與創意爆發，在高低潮中產出靈感" },
  { id: "41-30", gates: [41, 30], centers: ["root", "solarPlexus"], name: "夢想通道", theme: "想像力豐富、追尋深刻生命體驗" },
];

