/**
 * MingLi Studio Classical Canon DB — 《三命通會・論十二長生》完整十二運勢原典庫
 * Research lineage: Classical 《三命通會》《淵海子平》《盲派命理》,
 * cross-referenced with live GitHub repos `ZHENYI-ORG/Zhenyi-bazi`, `gaaiyun/FOR-BAZI`,
 * and `qianye-wuyu/yueyuan-bazi`.
 */

export interface TwelveLifeStageCanon {
  stage: string;
  order: number; // 1..12
  energyTier: "旺相" | "生發" | "平穩" | "內斂";
  classicalVerse: string;
  dayBranchInsight: string;
  luckCycleInsight: string;
  actionTip: string;
}

export const TWELVE_LIFE_STAGES_DB: TwelveLifeStageCanon[] = [
  {
    stage: "長生",
    order: 1,
    energyTier: "生發",
    classicalVerse: "如人之初生，方萌新芽，生氣盎然，主仁厚有後勁、遇難每逢生機。",
    dayBranchInsight: "日坐長生，自帶修復力與學習成長動能，伴侶與生活環境多能給予正向滋養。",
    luckCycleInsight: "行長生大運利於開展新事業、換跑道、學新技能與建立長期複利起點。",
    actionTip: "把握起勢窗口投入長期看好的賽道，切忌過早收手。",
  },
  {
    stage: "沐浴",
    order: 2,
    energyTier: "生發",
    classicalVerse: "又名敗地、桃花地，主才藝敏銳、重美感與人際吸引力，亦防情緒波動與反覆。",
    dayBranchInsight: "日坐沐浴，審美佳、重視情感體驗與新鮮感，適合創意、品牌與高互動領域。",
    luckCycleInsight: "行沐浴運人脈桃花與跨界機會增溫，須守住財務紀律與關係邊界。",
    actionTip: "把高敏感度轉化為內容創作或產品品味，重大合約務必落實白紙黑字。",
  },
  {
    stage: "冠帶",
    order: 3,
    energyTier: "旺相",
    classicalVerse: "如人成年加冠束帶，名聲漸起、志氣昂揚，主自尊心強且喜於公開舞台展露頭角。",
    dayBranchInsight: "日坐冠帶，重視形象、體面與專業身分，適合走管理、顧問或個人品牌路線。",
    luckCycleInsight: "行冠帶運利於晉升、考證、公開發表與建立行業辨識度。",
    actionTip: "主動爭取具代表性的指標作品，同時保持傾聽以避免過於好強。",
  },
  {
    stage: "臨官",
    order: 4,
    energyTier: "旺相",
    classicalVerse: "即建祿之地，壯年當權、自力更生，主執行力扎實、扛責有為、名利雙收。",
    dayBranchInsight: "日坐臨官（專祿），骨子裡獨立自主、務實可靠，靠真本事打天下不喜仰人鼻息。",
    luckCycleInsight: "行臨官祿運為實戰收成期，極利獨立掌舵、擴張業務與穩健累積資產。",
    actionTip: "果斷承擔關鍵職務並建立可複製的團隊流程，放大個人產能。",
  },
  {
    stage: "帝旺",
    order: 5,
    energyTier: "旺相",
    classicalVerse: "氣勢登峰造極，威權顯赫、膽識過人，然物極必反，宜居安思危、留有餘地。",
    dayBranchInsight: "日坐帝旺（羊刃／旺氣），主見強、爆發力足、抗壓極高，適合高競爭開創場域。",
    luckCycleInsight: "行帝旺運聲勢與資源達高點，切忌過度槓桿或剛愎自用，懂得居高守盈方為大贏家。",
    actionTip: "趁順風期鎖定長期資產與核心盟友，並刻意安排副手補位細節。",
  },
  {
    stage: "衰",
    order: 6,
    energyTier: "平穩",
    classicalVerse: "盛極轉穩、由衝轉守，主性情溫和、處事老練周全，懂得避鋒芒而求長久。",
    dayBranchInsight: "日坐衰地，外表不張揚卻懂審時度勢，適合策劃、風控、專業深耕與穩健經營。",
    luckCycleInsight: "行衰運不宜盲目擴張硬碰硬，轉以精耕細作、優化利潤率與守成蓄力為上策。",
    actionTip: "把重心放在提高單位時間產出與降低耗損，以穩健節奏勝過蠻衝。",
  },
  {
    stage: "病",
    order: 7,
    energyTier: "內斂",
    classicalVerse: "氣機內收、思慮細密，主同理心與想像力豐沛，善察微末而宜防過度內耗。",
    dayBranchInsight: "日坐病地，心思細膩、對藝術、心理、醫療與細節極為敏感，重內在精神共鳴。",
    luckCycleInsight: "行病運首重作息與情緒修復，適合靜心研究、幕後策劃與整理既有資源。",
    actionTip: "設定每日收工界線與規律運動，將高敏銳度用於洞察需求而非焦慮自責。",
  },
  {
    stage: "死",
    order: 8,
    energyTier: "內斂",
    classicalVerse: "靜極專一、沉潛致遠，主性格安靜專注、不喜浮華，於技術與學術最能鑽研到底。",
    dayBranchInsight: "日坐死地，處事冷靜內斂、原則明確，不愛無效應酬，偏好深耕單一專業。",
    luckCycleInsight: "行死運宜收斂外務、汰弱留強，把精力集中在打磨核心技藝與長線籌碼。",
    actionTip: "避免被短期熱點牽著走，用深度作品與專業不可替代性建立底氣。",
  },
  {
    stage: "墓",
    order: 9,
    energyTier: "平穩",
    classicalVerse: "即庫藏之地，主善於聚財收納、低調沉穩；庫逢刑沖則開庫發跡，靜守則厚積薄發。",
    dayBranchInsight: "日坐墓庫，務實節制、重資源管理與私密空間，懂得為未來默默累積底牌。",
    luckCycleInsight: "行墓庫運為整理資產、鎖定房產或長線儲備的關鍵期，遇開庫流年常有大突破。",
    actionTip: "善用財務規劃與知識沉澱把零散經驗歸檔，靜待開庫時機一舉變現。",
  },
  {
    stage: "絕",
    order: 10,
    energyTier: "內斂",
    classicalVerse: "物極而轉、絕處逢生，主應變極快、不拘舊格，常於破局重啟後開出全新路線。",
    dayBranchInsight: "日坐絕地，思維跳躍、適應力強，對過時模式毫無留戀，擅長跨界與從零重構。",
    luckCycleInsight: "行絕運代表舊週期徹底收官，主動斷捨離低效包袱反而能迎來意想不到的轉機。",
    actionTip: "勇敢切割沉沒成本，把變化當作重新洗牌的機會而非阻力。",
  },
  {
    stage: "胎",
    order: 11,
    energyTier: "生發",
    classicalVerse: "新氣始結、孕育藍圖，主想像力豐富、好奇心強，適合醞釀構想與跨界探索。",
    dayBranchInsight: "日坐胎地，內心保有赤子之心與理想色彩，喜歡探索新事物與規劃未來願景。",
    luckCycleInsight: "行胎運適合孵育新產品、進修充電與低成本試水溫，忌急於求成。",
    actionTip: "替好點子加上明確的里程碑與小步快跑驗證，讓藍圖真正落地。",
  },
  {
    stage: "養",
    order: 12,
    energyTier: "生發",
    classicalVerse: "靜養成形、蓄勢待發，主性情寬和、人緣佳、善於吸收整合並為下一輪大運築基。",
    dayBranchInsight: "日坐養地，待人敦厚、懂得照顧身邊人，容易獲得家族、師長或團隊長期支持。",
    luckCycleInsight: "行養運宜穩步累積人脈、口碑與專業底氣，是下一波起飛前最紮實的蓄水期。",
    actionTip: "重視健康、人脈維護與基礎建設，靜待生機成熟水到渠成。",
  },
];

const STAGE_MAP = new Map<string, TwelveLifeStageCanon>(
  TWELVE_LIFE_STAGES_DB.map((item) => [item.stage, item]),
);

export function lookupLifeStageCanon(stage: string): TwelveLifeStageCanon | undefined {
  return STAGE_MAP.get(stage);
}
