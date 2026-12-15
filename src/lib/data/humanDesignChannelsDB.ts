import type { HDChannelInfo } from "../types";

/**
 * Human Design 36 Channels Database (人類圖 36 條閘門通道資料庫)
 * Pure data layer extracted from humanDesignEngine for clean layer separation.
 * Enriched with authentic Ra Uru Hu Circuitry (個體／家族／集體邏輯／集體抽象／整合迴路),
 * Channel Type (顯示型／生產型／投射型), and practical collaboration keynotes.
 */
export const ALL_CHANNELS: HDChannelInfo[] = [
  { id: "64-47", gates: [64, 47], centers: ["head", "ajna"], name: "抽象通道", theme: "從混亂靈感中提煉洞見與故事", circuit: "集體抽象迴路", channelType: "投射型", keynote: "擅長從過往片段拼出意義，適合在靜心沉澱後再向他人分享洞見" },
  { id: "61-24", gates: [61, 24], centers: ["head", "ajna"], name: "察覺通道", theme: "獨立思考、反覆推敲深層真相", circuit: "個體迴路", channelType: "投射型", keynote: "原創思辨極強，避免陷入無止境反芻，將靈光轉為作品即能啟發眾人" },
  { id: "63-4", gates: [63, 4], centers: ["head", "ajna"], name: "邏輯通道", theme: "質疑驗證、以系統公式找答案", circuit: "集體邏輯迴路", channelType: "投射型", keynote: "天生懷疑論與驗證者，最適合用來檢驗模型與流程，而非用來懷疑自己" },
  { id: "17-62", gates: [17, 62], centers: ["ajna", "throat"], name: "組織通道", theme: "把抽象架構轉化為精準細節與條理", circuit: "集體邏輯迴路", channelType: "投射型", keynote: "意見與事實細節兼備，適合擔任架構師、編輯與策略簡報主講" },
  { id: "43-23", gates: [43, 23], centers: ["ajna", "throat"], name: "架構通道", theme: "獨特反共識洞見，一針見血的天才視角", circuit: "個體迴路", channelType: "投射型", keynote: "發言前先確認對方有興趣聽，能避免被誤解，讓破框觀點直接驚艷全場" },
  { id: "11-56", gates: [11, 56], centers: ["ajna", "throat"], name: "好奇通道", theme: "說故事高手、點子豐沛具啟發力", circuit: "集體抽象迴路", channelType: "投射型", keynote: "天生說書人，你的想法是用來啟發別人與打開視野，不必每個點子都親自執行" },
  { id: "16-48", gates: [16, 48], centers: ["throat", "spleen"], name: "波長通道", theme: "透過深度練習累積硬核專業才華", circuit: "集體邏輯迴路", channelType: "投射型", keynote: "精準重複練習造就大師級技藝，選擇值得長期深耕的單一領域報酬最高" },
  { id: "20-57", gates: [20, 57], centers: ["throat", "spleen"], name: "腦波通道", theme: "當下直覺極快，憑本能趨吉避凶", circuit: "整合迴路", channelType: "投射型", keynote: "第一秒的直覺反應最準確，過多理性猶豫反而會錯過關鍵窗口" },
  { id: "20-10", gates: [20, 10], centers: ["throat", "g"], name: "覺醒通道", theme: "活出真實自我、帶動周遭覺察", circuit: "整合迴路", channelType: "投射型", keynote: "無須刻意說教，只要誠實展現自我狀態，就能自然成為旁人的典範" },
  { id: "20-34", gates: [20, 34], centers: ["throat", "sacral"], name: "魅力通道", theme: "超強行動力與磁場，邊做邊閃耀", circuit: "整合迴路", channelType: "顯示型", keynote: "唯一直接連通薦骨與喉嚨的高速引擎，忙於自己熱愛的事時最具說服力" },
  { id: "31-7", gates: [31, 7], centers: ["throat", "g"], name: "領袖通道", theme: "順應趨勢與民意引導方向的民主領袖", circuit: "集體邏輯迴路", channelType: "投射型", keynote: "適合被團隊推舉掌舵，用清晰數據與未來路線圖凝聚長期共識" },
  { id: "8-1", gates: [8, 1], centers: ["throat", "g"], name: "靈感通道", theme: "原創個人風格、用創意引領潮流", circuit: "個體迴路", channelType: "投射型", keynote: "越不模仿主流、越具影響力，適合打造辨識度極高的個人品牌與美學" },
  { id: "33-13", gates: [33, 13], centers: ["throat", "g"], name: "浪子通道", theme: "善於覆盤歷史經驗、提煉智慧傳承", circuit: "集體抽象迴路", channelType: "投射型", keynote: "天生傾聽者與歷史見證人，固定保留獨處覆盤時間能將經歷轉為珍貴資產" },
  { id: "45-21", gates: [45, 21], centers: ["throat", "heart"], name: "金錢通道", theme: "天生掌控資源與商業主導權的財富線", circuit: "家族迴路", channelType: "顯示型", keynote: "需要充分的資源自主權與決策空間，適合當創辦人、主理人或獨立掌權者" },
  { id: "12-22", gates: [12, 22], centers: ["throat", "solarPlexus"], name: "開放通道", theme: "極具情緒感染力的表達與藝術魅力", circuit: "個體迴路", channelType: "顯示型", keynote: "情緒到位時一句話就能撼動人心；狀態低落時則宜退場休養，不必勉強社交" },
  { id: "35-36", gates: [35, 36], centers: ["throat", "solarPlexus"], name: "無常通道", theme: "熱愛多元體驗、在變化中快速成長", circuit: "集體抽象迴路", channelType: "顯示型", keynote: "人生價值來自跨界歷練，接納過程中的情緒起伏，最終都能化為豐富故事" },
  { id: "10-57", gates: [10, 57], centers: ["g", "spleen"], name: "完美形式通道", theme: "直覺導航生存與美感的高敏銳度", circuit: "整合迴路", channelType: "投射型", keynote: "對空間美感與環境氣場極為敏銳，處於舒適美觀的環境中決策品質最高" },
  { id: "10-34", gates: [10, 34], centers: ["g", "sacral"], name: "探索通道", theme: "堅定走自己的路、不受外界動搖", circuit: "整合迴路", channelType: "生產型", keynote: "依照自身原則投入熱愛之事便能生出強大動能，切忌為了討好他人而偏航" },
  { id: "25-51", gates: [25, 51], centers: ["g", "heart"], name: "發起通道", theme: "勇於躍入未知、激發自我與他人突破", circuit: "個體迴路", channelType: "投射型", keynote: "天生破冰者與競爭催化劑，適度挑戰極限能喚醒最深層的純粹熱情" },
  { id: "15-5", gates: [15, 5], centers: ["g", "sacral"], name: "韻律通道", theme: "順應自然週期與節奏的強大磁場", circuit: "集體邏輯迴路", channelType: "生產型", keynote: "尊重自己的日常節律與作息，你的穩定磁場會自然帶動身邊人的步調" },
  { id: "2-14", gates: [2, 14], centers: ["g", "sacral"], name: "脈動通道", theme: "自帶資源與方向鑰匙的豐盛引擎", circuit: "個體迴路", channelType: "生產型", keynote: "當你做真心熱愛的事，資源與方向會同步對齊；切勿只為金錢出賣熱情" },
  { id: "46-29", gates: [46, 29], centers: ["g", "sacral"], name: "發現通道", theme: "全心投入所愛事務，在過程中遇見好運", circuit: "集體抽象迴路", channelType: "生產型", keynote: "對真正點頭答應的專案全情投入，往往會在半途迎來意想不到的機緣" },
  { id: "26-44", gates: [26, 44], centers: ["heart", "spleen"], name: "傳遞通道", theme: "頂級商業談判、行銷說服與識人天賦", circuit: "家族迴路", channelType: "投射型", keynote: "精準辨識人才與產品亮點，適合商務拓展、談判包裝與高效衝刺後休整" },
  { id: "40-37", gates: [40, 37], centers: ["heart", "solarPlexus"], name: "社群通道", theme: "重承諾與團隊歸屬感，建立忠誠圈層", circuit: "家族迴路", channelType: "投射型", keynote: "合作重在白紙黑字與公平互惠，既要照顧夥伴也要保留獨處充電的界線" },
  { id: "34-57", gates: [34, 57], centers: ["sacral", "spleen"], name: "力量通道", theme: "直覺與爆發力結合，關鍵時刻反應神速", circuit: "整合迴路", channelType: "生產型", keynote: "具備極強的抗壓與臨場反應力，信任身體當下的直覺閃避與果斷出手" },
  { id: "27-50", gates: [27, 50], centers: ["sacral", "spleen"], name: "保存通道", theme: "守護核心價值、照顧團隊與長期穩健", circuit: "家族迴路", channelType: "生產型", keynote: "天生的守護者與制度建立者，先照顧好自身能量再承擔團隊責任最能長久" },
  { id: "59-6", gates: [59, 6], centers: ["sacral", "solarPlexus"], name: "親密通道", theme: "快速打破人際隔閡、創造深度合作與產出", circuit: "家族迴路", channelType: "生產型", keynote: "極強的破冰與共創磁場，無論感情或事業都能催化出實質成果，宜慎選合作對象" },
  { id: "32-54", gates: [32, 54], centers: ["spleen", "root"], name: "蛻變通道", theme: "極具野心與敏銳商業嗅覺的攀升引擎", circuit: "家族迴路", channelType: "投射型", keynote: "能一眼看穿哪件事具備長期複利價值，善用貴人提攜與務實布局實現階層躍升" },
  { id: "28-38", gates: [28, 38], centers: ["spleen", "root"], name: "掙扎通道", theme: "為有意義的目標迎難而上、極具韌性", circuit: "個體迴路", channelType: "投射型", keynote: "挑對值得打的仗是核心關鍵，別為了無謂的消耗戰浪費你的頑強意志" },
  { id: "18-58", gates: [18, 58], centers: ["spleen", "root"], name: "批判修正通道", theme: "一眼揪出系統漏洞並持續優化到極致", circuit: "集體邏輯迴路", channelType: "投射型", keynote: "天生的品管與流程優化專家，對事不對人且在受邀時給建議能贏得高度敬重" },
  { id: "42-53", gates: [42, 53], centers: ["sacral", "root"], name: "成熟通道", theme: "完整走完一個又一個階段週期累積大成", circuit: "集體抽象迴路", channelType: "生產型", keynote: "擅長啟動也重視漂亮收尾，每完成一段完整專案週期都會帶來明顯蛻變" },
  { id: "3-60", gates: [3, 60], centers: ["sacral", "root"], name: "突變通道", theme: "在限制中醞釀跳躍式創新的變革節奏", circuit: "個體迴路", channelType: "生產型", keynote: "突破呈階梯式爆發，低潮停滯期正是內在重組醞釀期，耐心等待脈動到來" },
  { id: "9-52", gates: [9, 52], centers: ["sacral", "root"], name: "專注通道", theme: "超強定力與細節專注，適合深度研究", circuit: "集體邏輯迴路", channelType: "生產型", keynote: "能在喧囂中穩坐釣魚台，把精力鎖定在最具槓桿效益的核心細節上威力驚人" },
  { id: "19-49", gates: [19, 49], centers: ["root", "solarPlexus"], name: "整合通道", theme: "敏銳感知群體需求與原則邊界", circuit: "家族迴路", channelType: "投射型", keynote: "對情緒氛圍與資源公平極為敏感，清楚表達底線能讓關係既親密又不委屈" },
  { id: "39-55", gates: [39, 55], centers: ["root", "solarPlexus"], name: "情緒通道", theme: "強烈情感張力與創意爆發，在高低潮中產出靈感", circuit: "個體迴路", channelType: "投射型", keynote: "情緒低谷常伴隨深刻創作靈感，學會與波浪共舞而非急著找外在理由歸咎" },
  { id: "41-30", gates: [41, 30], centers: ["root", "solarPlexus"], name: "夢想通道", theme: "想像力豐富、追尋深刻生命體驗", circuit: "集體抽象迴路", channelType: "投射型", keynote: "一次專注實現一個核心願景，享受過程中的體驗張力而非執著於預設劇本" },
];
