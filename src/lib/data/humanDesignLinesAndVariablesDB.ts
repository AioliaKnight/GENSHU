/**
 * 人類圖「十二人生角色實戰 × 七大迴路系統 × 四箭頭變數」深層專庫
 * Pure data layer: zero imports from engines or UI.
 * Sources: 《The Definitive Book of Human Design》《Rave I'Ching》結構化現代繁體詮釋
 */

export interface HdProfileDeepEntry {
  ruleId: string;
  profileCode: string; // e.g. "1/3"
  zhTitle: string;
  consciousLine: number;
  unconsciousLine: number;
  workAndStartupEdge: string;
  collaborationStyle: string;
  watchout: string;
}

export interface HdCircuitryEntry {
  ruleId: string;
  circuitKey: "tribal_ego" | "tribal_defense" | "collective_logic" | "collective_abstract" | "individual_knowing" | "individual_centering" | "integration";
  groupZh: "家族迴路" | "集體迴路" | "個體迴路" | "整合迴路";
  zhName: string;
  channelIds: readonly string[];
  coreTheme: string;
  workValue: string;
  balanceTip: string;
}

export interface HdVariableDimensionEntry {
  ruleId: string;
  arrow: "消化模式（PHS）" | "最佳環境" | "觀看視角" | "內在動機";
  tonePair: string;
  zhTitle: string;
  plainMeaning: string;
  dailyHabit: string;
}

export const HD_TWELVE_PROFILES_DEEP_DB: readonly HdProfileDeepEntry[] = [
  { ruleId: "HD-P01", profileCode: "1/3", zhTitle: "探究者／烈士（實證研究家）", consciousLine: 1, unconsciousLine: 3, workAndStartupEdge: "先把底層原理挖透再親手試錯，最擅長從真實踩坑中煉出紮實方法論。", collaborationStyle: "需要容許小步實驗的環境，靠真材實料與實戰數據贏得信任。", watchout: "別把一次實驗失敗解讀成個人不夠格，每條走不通的路都是資產。" },
  { ruleId: "HD-P02", profileCode: "1/4", zhTitle: "探究者／機會主義者（圈內權威）", consciousLine: 1, unconsciousLine: 4, workAndStartupEdge: "深度研究底子結合高信任人脈網，最容易在熟人圈與口碑社群裡成為首選專家。", collaborationStyle: "重視長期穩定關係與清楚底氣，機會幾乎都來自既有人脈介紹。", watchout: "避免在還沒站穩下一個安全網前倉促切斷舊連結。" },
  { ruleId: "HD-P03", profileCode: "2/4", zhTitle: "隱士／機會主義者（自然天賦派）", consciousLine: 2, unconsciousLine: 4, workAndStartupEdge: "獨處時自然長出驚人手感，被信任的圈內夥伴點名呼喚時最能發揮魔力。", collaborationStyle: "交際與獨處必須交替平衡，選對懂你價值的少數盟友勝過廣撒名片。", watchout: "別因害怕錯過而把行程塞滿社交，留足獨處充電才能維持靈感。" },
  { ruleId: "HD-P04", profileCode: "2/5", zhTitle: "隱士／異端者（低調解題高手）", consciousLine: 2, unconsciousLine: 5, workAndStartupEdge: "容易被外界投射為關鍵救火隊，擅長以簡潔務實方案解決棘手問題。", collaborationStyle: "先核對對方期待是否合理再接案，避免替別人的幻想買單。", watchout: "對消耗型求救適度設下門檻，把精力留給真正重視專業的對象。" },
  { ruleId: "HD-P05", profileCode: "3/5", zhTitle: "烈士／異端者（實戰破局者）", consciousLine: 3, unconsciousLine: 5, workAndStartupEdge: "天生具備高強度試錯與危機修復力，最能把混亂現場改造成可複製的實務解法。", collaborationStyle: "直接坦誠、看重實效，在轉型期與新創環境極具領導號召力。", watchout: "先說清楚實驗階段的不確定性，避免外部投射過高帶來無謂壓力。" },
  { ruleId: "HD-P06", profileCode: "3/6", zhTitle: "烈士／人生典範（歷練智慧型）", consciousLine: 3, unconsciousLine: 6, workAndStartupEdge: "三十歲前透過大量嘗試累積厚度，中段沉澱全局視角，後期成為以身作則的顧問典範。", collaborationStyle: "重真實不愛虛禮，願意跟同樣坦率成長的夥伴長線同行。", watchout: "接受不同年齡階段有不同節奏，不必拿早年標準苛責當下。" },
  { ruleId: "HD-P07", profileCode: "4/6", zhTitle: "機會主義者／人生典範（信賴橋樑）", consciousLine: 4, unconsciousLine: 6, workAndStartupEdge: "結合溫暖社群影響力與高維度遠見，擅長串聯資源打造高信任生態圈。", collaborationStyle: "重承諾、講格調，合夥前特別看重長期人品與價值一致性。", watchout: "適度區分工作角色與私交界線，避免替朋友扛下過度責任。" },
  { ruleId: "HD-P08", profileCode: "4/1", zhTitle: "機會主義者／探究者（固定軌道專家）", consciousLine: 4, unconsciousLine: 1, workAndStartupEdge: "少見的固定命運軌跡，一旦鎖定深度專業與核心圈，便能沿單一主軸走得極遠。", collaborationStyle: "立場穩定可靠、不易隨風搖擺，適合擔任組織核心骨幹與標準制定者。", watchout: "遇到外部強行要求改軌時先守住底盤，再溫和說明自己的做法。" },
  { ruleId: "HD-P09", profileCode: "5/1", zhTitle: "異端者／探究者（實用策略將軍）", consciousLine: 5, unconsciousLine: 1, workAndStartupEdge: "兼具 1 爻硬核功底與 5 爻大眾影響力，天生適合端出可規模化的實用方案。", collaborationStyle: "準備充分時說服力極強，特別擅長向陌生市場打開局面。", watchout: "只在自己真正研究透徹的題目上承諾出手，名聲護城河最值錢。" },
  { ruleId: "HD-P10", profileCode: "5/2", zhTitle: "異端者／隱士（精準策動者）", consciousLine: 5, unconsciousLine: 2, workAndStartupEdge: "平時低調精煉自我技藝，關鍵時刻被召喚出手往往一擊破題。", collaborationStyle: "需要高度自主權與獨立空間，不宜長期陷入瑣碎微管理。", watchout: "清楚告知夥伴你的工作與靜心時段，減少被無端打斷的摩擦。" },
  { ruleId: "HD-P11", profileCode: "6/2", zhTitle: "人生典範／隱士（從容定調者）", consciousLine: 6, unconsciousLine: 2, workAndStartupEdge: "自帶抽離高空的清醒視角與天然專才，不靠硬拚音量就能成為眾人請益的座標。", collaborationStyle: "重質不重量，等待真正看懂你高度的舞台與合作夥伴。", watchout: "別因過度旁觀而忘了偶爾下場享受生活與真實連結。" },
  { ruleId: "HD-P12", profileCode: "6/3", zhTitle: "人生典範／烈士（動態先驅者）", consciousLine: 6, unconsciousLine: 3, workAndStartupEdge: "終身保持更新與實驗活力，把每一次變動都活成替別人照亮新路的活教材。", collaborationStyle: "開放靈活、不懼變局，極適合高迭代產業與跨界創新團隊。", watchout: "替財務與生活保留穩定錨點，讓冒險永遠在可控安全網內進行。" },
];

export const HD_CIRCUITRY_7_DB: readonly HdCircuitryEntry[] = [
  {
    ruleId: "HD-C01",
    circuitKey: "tribal_ego",
    groupZh: "家族迴路",
    zhName: "家族意志支援迴路（Ego）",
    channelIds: ["19-49", "37-40", "21-45", "26-44", "32-54"],
    coreTheme: "資源交換、契約信用、社區歸屬與物質保障。",
    workValue: "擅長談條件、顧團隊、管預算與建立長久互惠的商業盟約。",
    balanceTip: "所有付出與回報都講在明處，公平契約才是長久溫情的基礎。",
  },
  {
    ruleId: "HD-C02",
    circuitKey: "tribal_defense",
    groupZh: "家族迴路",
    zhName: "家族防衛養育迴路（Defense）",
    channelIds: ["27-50", "59-6"],
    coreTheme: "深度親密、價值守護、照顧責任與長線孵化。",
    workValue: "在產品育養、客戶深耕、團隊照顧與風險守護上極具穩定力。",
    balanceTip: "照顧別人之前先確認自己的精力存量，避免過度承擔超出界線的責任。",
  },
  {
    ruleId: "HD-C03",
    circuitKey: "collective_logic",
    groupZh: "集體迴路",
    zhName: "集體邏輯理解迴路（Logic）",
    channelIds: ["63-4", "17-62", "16-48", "18-58", "9-52", "5-15", "7-31"],
    coreTheme: "模式驗證、公式預測、標準流程與持續修正。",
    workValue: "天生適合架構設計、品質稽核、數據模型、專業教學與長線策略規劃。",
    balanceTip: "把挑錯雷達對準系統流程而非身邊親友，人際關係會輕鬆許多。",
  },
  {
    ruleId: "HD-C04",
    circuitKey: "collective_abstract",
    groupZh: "集體迴路",
    zhName: "集體抽象體驗迴路（Sensing）",
    channelIds: ["64-47", "11-56", "35-36", "30-41", "42-53", "29-46", "13-33"],
    coreTheme: "親身經歷、敘事反思、歷史洞察與文化共鳴。",
    workValue: "擅長品牌敘事、內容策展、經驗轉譯與捕捉時代情緒脈動。",
    balanceTip: "允許事件完整走完再下結論，過程中的起伏本身就是最珍貴的故事素材。",
  },
  {
    ruleId: "HD-C05",
    circuitKey: "individual_knowing",
    groupZh: "個體迴路",
    zhName: "個體知曉突變迴路（Knowing）",
    channelIds: ["61-24", "43-23", "8-1", "2-14", "3-60", "28-38", "39-55", "12-22"],
    coreTheme: "獨創頓悟、風格辨識、節奏突變與賦權啟發。",
    workValue: "不走尋常路，最能在創作、原創產品與關鍵轉型期端出讓人耳目一新的破格之作。",
    balanceTip: "接納靈感呈脈衝式出現，低潮靜默期用來蓄積創作而非自我懷疑。",
  },
  {
    ruleId: "HD-C06",
    circuitKey: "individual_centering",
    groupZh: "個體迴路",
    zhName: "個體居中定位迴路（Centering）",
    channelIds: ["10-34", "25-51"],
    coreTheme: "忠於自我、勇氣試煉、獨立自主與行動熱忱。",
    workValue: "專注走好自己的路就能自然激勵周遭，極適合獨立品牌與先鋒開創。",
    balanceTip: "把比較心收回到自身標準，做對自己誠實的選擇最具影響力。",
  },
  {
    ruleId: "HD-C07",
    circuitKey: "integration",
    groupZh: "整合迴路",
    zhName: "個體整合自強迴路（Integration）",
    channelIds: ["10-20", "10-57", "20-34", "20-57", "34-57"],
    coreTheme: "當下直覺反應、自我生存韌性與即刻行動力。",
    workValue: "臨場應變速度極快、獨立作戰力強，能憑直覺瞬間抓住最省力的出路。",
    balanceTip: "團隊協作時記得多說一句背景說明，讓夥伴跟得上你的高速節奏。",
  },
];

export const HD_VARIABLES_CORE_8_DB: readonly HdVariableDimensionEntry[] = [
  { ruleId: "HD-V01", arrow: "消化模式（PHS）", tonePair: "左箭頭・主動規律", zhTitle: "規律攝取與固定節律", plainMeaning: "大腦與身體偏好穩定時間表、清楚菜單與固定專注區段。", dailyHabit: "把深度工作與三餐排在相對固定時段，專注效率最穩。" },
  { ruleId: "HD-V02", arrow: "消化模式（PHS）", tonePair: "右箭頭・被動順流", zhTitle: "彈性攝取與自然吸收", plainMeaning: "身體與資訊吸收偏向無壓力順流狀態，不適合硬塞高壓填鴨。", dailyHabit: "在放鬆不趕時間的氛圍下進食與閱讀，靈感吸收度翻倍。" },
  { ruleId: "HD-V03", arrow: "最佳環境", tonePair: "洞穴・市集・廚房", zhTitle: "內聚型與互動型工作場域", plainMeaning: "部分人需要背後有靠、視線可控的安靜洞穴，部分人則在適度交流的市集／共創場更有活力。", dailyHabit: "觀察哪種咖啡廳或書房座位讓你最容易進入心流，刻意複製該空間條件。" },
  { ruleId: "HD-V04", arrow: "最佳環境", tonePair: "山谷・高山・海岸", zhTitle: "資訊流與視野型場域", plainMeaning: "山谷偏好近距離實務資訊、高山需要抽離全局的開闊視野、海岸則在兩種節奏交界處最具創意。", dailyHabit: "陷入瓶頸時換一個高度或光線環境散步十分鐘，思考盲區常隨即打開。" },
  { ruleId: "HD-V05", arrow: "觀看視角", tonePair: "聚焦策略（左）", zhTitle: "目標導向與線性追蹤", plainMeaning: "擅長鎖定單一關鍵指標、拆解清單並一路推進到交付。", dailyHabit: "每週只保留三個核心量化目標放在桌面最顯眼處。" },
  { ruleId: "HD-V06", arrow: "觀看視角", tonePair: "廣角掃描（右）", zhTitle: "全局感知與隱性模式捕捉", plainMeaning: "擅長吸收大量氛圍與旁枝細節，在被提問時瞬間給出精準全景洞見。", dailyHabit: "多用自由筆記與語音整理靈感，不必強迫自己套進僵硬大綱。" },
  { ruleId: "HD-V07", arrow: "內在動機", tonePair: "需求・希望・慾望", zhTitle: "務實驅動與主動策動", plainMeaning: "對「解決具體痛點」或「帶領團隊升級」最有感，避免退回盲目恐懼或被動妥協。", dailyHabit: "啟動新專案前確認自己是出於真實需求或願景，而非為了討好他人。" },
  { ruleId: "HD-V08", arrow: "內在動機", tonePair: "恐懼（求知）・內疚（修復）・純真", zhTitle: "深研求真、修補與無為順流", plainMeaning: "健康的求知欲讓人把事查明、健康的修復欲讓人解決漏洞、純真則在不強求時迎來最對的機緣。", dailyHabit: "覺察動機是否轉成無效自責或過度控制，回到本然好奇心即回正軌。" },
];
