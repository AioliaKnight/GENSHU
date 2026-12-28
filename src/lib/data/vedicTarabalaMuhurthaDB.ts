/**
 * 印度吠陀「九星宿流日順逆（Tarabala）× 十二月宮氣勢（Chandrabala）× 行星值時（Hora）」專庫
 * Pure data layer: zero imports from engines or UI.
 * Sources: 《Brihat Parashara Hora Shastra》《Muhurtha Chintamani》（古典印度擇時原典繁體轉譯）
 */

export interface VedicTarabalaEntry {
  ruleId: string;
  taraNumber: number; // 1..9
  sanskrit: string;
  zhName: string;
  rhythmTier: "推進順風" | "穩健推進" | "審慎校準" | "休整蓄力";
  score: number; // 0..100
  citation: string;
  plainMeaning: string;
  bestFor: string;
  watchout: string;
}

export interface VedicChandrabalaEntry {
  ruleId: string;
  houseFromNatalMoon: number; // 1..12
  rhythmTier: "旺勢" | "平穩" | "收斂";
  citation: string;
  plainMeaning: string;
  actionTip: string;
}

export interface VedicPlanetaryHoraEntry {
  ruleId: string;
  planetKey: "sun" | "venus" | "mercury" | "moon" | "saturn" | "jupiter" | "mars";
  zhName: string;
  sanskrit: string;
  citation: string;
  bestActivities: string;
  pacingTip: string;
}

export const VEDIC_TARABALA_9_DB: readonly VedicTarabalaEntry[] = [
  {
    ruleId: "VT-T01",
    taraNumber: 1,
    sanskrit: "Janma",
    zhName: "本命宿（歸元自省）",
    rhythmTier: "審慎校準",
    score: 62,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "流日月亮回到與本命月宿同頻的位置，內在感受敏銳、自我覺察清晰，但對外界雜音也特別有感。",
    bestFor: "自我覆盤、個人健康照護、調整工作節奏與靜心定調。",
    watchout: "不宜把行程排到滿檔，重要談判預留緩衝以免情緒受干擾。",
  },
  {
    ruleId: "VT-T02",
    taraNumber: 2,
    sanskrit: "Sampat",
    zhName: "豐財宿（資源進帳）",
    rhythmTier: "推進順風",
    score: 90,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "九宿中最利於商業推進與資源匯聚的頻段，容易吸引務實合作、順暢成交與正向財務回饋。",
    bestFor: "報價提案、商務簽約、啟動新營收項目與重要理財規劃。",
    watchout: "順風之際同步核對交付細節與合約條款，把好成果穩穩鎖住。",
  },
  {
    ruleId: "VT-T03",
    taraNumber: 3,
    sanskrit: "Vipat",
    zhName: "阻礙宿（避險改道）",
    rhythmTier: "休整蓄力",
    score: 46,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "外部阻力或溝通摩擦偏多，強行硬闖容易多繞遠路，適合轉向檢查漏洞與修補流程。",
    bestFor: "除錯排雷、整理既有檔案、延後不可逆拍板與保守控管支出。",
    watchout: "少在情緒上頭時回應爭議，把大決定挪到明天或後天更有勝算。",
  },
  {
    ruleId: "VT-T04",
    taraNumber: 4,
    sanskrit: "Kshema",
    zhName: "安康宿（穩健滋養）",
    rhythmTier: "穩健推進",
    score: 82,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "氣場溫潤踏實、安全感充沛，特別利於把正在進行的長期工作做深、修復關係與照顧身心。",
    bestFor: "深度交付、居家與空間整理、老客戶維繫、健康保養與長線學習。",
    watchout: "避免過度安逸而拖延本週核心里程碑，穩定推進即可見效。",
  },
  {
    ruleId: "VT-T05",
    taraNumber: 5,
    sanskrit: "Pratyak",
    zhName: "轉折宿（逆向校對）",
    rhythmTier: "審慎校準",
    score: 54,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "容易出現臨時變數或意見反轉，考驗彈性調整能力；越能預先準備備案，越能從容化險。",
    bestFor: "內部壓力測試、檢討舊方案假設、獨立研究與低風險迭代。",
    watchout: "對外承諾記得多加一層時間緩衝，不輕易口頭擔保極限交期。",
  },
  {
    ruleId: "VT-T06",
    taraNumber: 6,
    sanskrit: "Sadhana",
    zhName: "成就宿（貫徹落地）",
    rhythmTier: "推進順風",
    score: 92,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "九宿裡執行穿透力最強的黃金窗口，適合把構想正式上線、攻克卡關多時的難題並收割成果。",
    bestFor: "產品發表、關鍵面試、核心交付定案、跨部門攻堅與里程碑落地。",
    watchout: "集中火力完成最重要的一兩件大事，別把好窗口浪費在雜務上。",
  },
  {
    ruleId: "VT-T07",
    taraNumber: 7,
    sanskrit: "Naidhana",
    zhName: "休整宿（減壓留白）",
    rhythmTier: "休整蓄力",
    score: 44,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "精力回補與斷捨離的收尾窗口，適合結束無效消耗、清空待辦雜訊並替下一個週期養精蓄銳。",
    bestFor: "斷捨離清理、提早休息、收尾舊案與安靜閱讀沉澱。",
    watchout: "暫緩啟動高風險新計畫或長途奔波，先把體力與專注補滿。",
  },
  {
    ruleId: "VT-T08",
    taraNumber: 8,
    sanskrit: "Mitra",
    zhName: "貴友宿（同盟協作）",
    rhythmTier: "穩健推進",
    score: 84,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "人際氣場友善順暢，容易獲得同儕支援、良性引薦與高共識的團隊對話。",
    bestFor: "夥伴拜訪、跨界交流、團隊對齊會議、社群分享與合作暖身。",
    watchout: "談得愉快之餘順手記下具體下一步與時程，讓好意真正落地。",
  },
  {
    ruleId: "VT-T09",
    taraNumber: 9,
    sanskrit: "Ati-Mitra",
    zhName: "至友宿（高頻共振）",
    rhythmTier: "推進順風",
    score: 94,
    citation: "《Muhurtha Chintamani・Tarabala 九宿篇》",
    plainMeaning: "九宿循環的圓滿高點，兼具人緣助力、心智清明與事半功倍的順勢推力。",
    bestFor: "重要結盟、公開演講、高價值談判、品牌發布與關鍵人生決定。",
    watchout: "把握高共振時段主動敲定關鍵資源，並向支持你的人表達感謝。",
  },
];

export const VEDIC_CHANDRABALA_12_DB: readonly VedicChandrabalaEntry[] = [
  { ruleId: "VT-C01", houseFromNatalMoon: 1, rhythmTier: "旺勢", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "月行本宮，身心主體感強，適合由自己定調當日主軸。", actionTip: "優先處理需要個人判斷與形象展現的事。" },
  { ruleId: "VT-C02", houseFromNatalMoon: 2, rhythmTier: "平穩", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "焦點落在收支、飲食與溝通分寸，務實核對最穩妥。", actionTip: "整理帳目與報價細節，說話保留溫和餘地。" },
  { ruleId: "VT-C03", houseFromNatalMoon: 3, rhythmTier: "旺勢", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "行動膽識與溝通效率高揚，利於主動推進與短線攻堅。", actionTip: "今天就把拖延已久的一通關鍵聯繫打出去。" },
  { ruleId: "VT-C04", houseFromNatalMoon: 4, rhythmTier: "收斂", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "內在需要安頓與熟悉感，過度奔波容易心浮耗神。", actionTip: "優先安排在安靜舒適的熟悉空間完成核心工作。" },
  { ruleId: "VT-C05", houseFromNatalMoon: 5, rhythmTier: "平穩", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "創意與思考活躍，適合發想企劃與教學交流。", actionTip: "把靈感整理成具體草圖，避免過度投入投機冒險。" },
  { ruleId: "VT-C06", houseFromNatalMoon: 6, rhythmTier: "旺勢", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "解題力與紀律感極佳，適合清理積壓雜務與談判破局。", actionTip: "趁狀態俐落把最繁瑣的流程或健檢一次搞定。" },
  { ruleId: "VT-C07", houseFromNatalMoon: 7, rhythmTier: "旺勢", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "一對一合作與伴侶互動流暢，適合商務會面與深度對談。", actionTip: "把重要合作對齊或約會排在今天效果特別好。" },
  { ruleId: "VT-C08", houseFromNatalMoon: 8, rhythmTier: "收斂", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "古典稱為 Chandrashtama 靜守期，情緒易敏感，宜低調深度研究。", actionTip: "少做公開表態與高風險重注，專注幕後覆盤與早睡。" },
  { ruleId: "VT-C09", houseFromNatalMoon: 9, rhythmTier: "平穩", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "視野開闊、利於請益導師與校準長期方向。", actionTip: "跳出眼前瑣事，檢視本季目標是否對準三年藍圖。" },
  { ruleId: "VT-C10", houseFromNatalMoon: 10, rhythmTier: "旺勢", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "事業能見度與實績推進力強，適合交付關鍵成果。", actionTip: "主動向決策層或客戶展示階段性成果與具體數據。" },
  { ruleId: "VT-C11", houseFromNatalMoon: 11, rhythmTier: "旺勢", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "社群人脈與收益回收氣場極旺，容易聽見好消息。", actionTip: "積極聯繫跨領域盟友、催收進度與擴大成果分享。" },
  { ruleId: "VT-C12", houseFromNatalMoon: 12, rhythmTier: "收斂", citation: "《BPHS・Chandrabala 十二月位》", plainMeaning: "適合收束開支、獨處放空與替身心充電。", actionTip: "精簡非必要消費與應酬，保留晚間靜心休息時段。" },
];

export const VEDIC_PANCHANG_HORA_7_DB: readonly VedicPlanetaryHoraEntry[] = [
  { ruleId: "VT-H01", planetKey: "sun", zhName: "太陽值時（Surya Hora）", sanskrit: "Surya", citation: "《Muhurtha Chintamani・Hora 行星時》", bestActivities: "拜會決策者、發表公開聲明、定調長期願景", pacingTip: "語氣篤定大方，直指核心目標。" },
  { ruleId: "VT-H02", planetKey: "venus", zhName: "金星值時（Shukra Hora）", sanskrit: "Shukra", citation: "《Muhurtha Chintamani・Hora 行星時》", bestActivities: "美學設計、品牌溝通、社交約會與協調分歧", pacingTip: "兼顧氛圍溫度與價值定價，柔中帶穩。" },
  { ruleId: "VT-H03", planetKey: "mercury", zhName: "水星值時（Budha Hora）", sanskrit: "Budha", citation: "《Muhurtha Chintamani・Hora 行星時》", bestActivities: "寫作撰稿、合約審閱、程式開發與數據分析", pacingTip: "把複雜資訊拆成清單條列，效率最高。" },
  { ruleId: "VT-H04", planetKey: "moon", zhName: "月亮值時（Chandra Hora）", sanskrit: "Chandra", citation: "《Muhurtha Chintamani・Hora 行星時》", bestActivities: "大眾內容策劃、居家事務、傾聽陪伴與短途移動", pacingTip: "順著直覺與當下體感節奏推進。" },
  { ruleId: "VT-H05", planetKey: "saturn", zhName: "土星值時（Shani Hora）", sanskrit: "Shani", citation: "《Muhurtha Chintamani・Hora 行星時》", bestActivities: "流程風控、長約檢核、系統重構與深度清理", pacingTip: "講求紮實耐心，不追求速成捷徑。" },
  { ruleId: "VT-H06", planetKey: "jupiter", zhName: "木星值時（Guru Hora）", sanskrit: "Guru", citation: "《Muhurtha Chintamani・Hora 行星時》", bestActivities: "簽署重要合作、教學顧問、財務規劃與跨界結盟", pacingTip: "站在共贏與長遠信用角度談條件。" },
  { ruleId: "VT-H07", planetKey: "mars", zhName: "火星值時（Mangala Hora）", sanskrit: "Mangala", citation: "《Muhurtha Chintamani・Hora 行星時》", bestActivities: "運動健身、攻克技術難題、果斷止損與執行開跑", pacingTip: "把銳氣用在解決任務，溝通時放慢語速。" },
];
