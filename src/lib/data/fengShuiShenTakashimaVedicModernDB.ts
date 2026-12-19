/**
 * 跨系當代實戰專庫：
 * 沈竹礽《沈氏玄空學》現代六空間宅局 × 高島吞象《高島易斷》商戰決策 × Hart de Fouw《Light on Life》白話吠陀
 * -----------------------------------------------------------------------------
 * 補足現代住宅六空間佈局、近代商戰易占進退實例與現代白話吠陀大運解讀。
 */

export interface ModernCrossSystemPracticeCanon {
  id: string;
  sourceBook: "沈竹礽《沈氏玄空學》" | "高島吞象《高島易斷》" | "Hart de Fouw《生命之光・吠陀》";
  domain: "現代風水宅局" | "高島商戰易斷" | "白話吠陀大運";
  title: string;
  matchKeys: string[];
  corePrinciple: string;
  modernApplication: string;
  practicalStep: string;
}

export const FENGSHUI_TAKASHIMA_VEDIC_MODERN_18_DB: ModernCrossSystemPracticeCanon[] = [
  {
    id: "ftv-01",
    sourceBook: "沈竹礽《沈氏玄空學》",
    domain: "現代風水宅局",
    title: "玄關納氣口・下元九運首重明亮通透",
    matchKeys: ["玄關", "大門", "九紫", "風水", "納氣"],
    corePrinciple: "沈氏玄空極重『氣口』，大門與玄關決定整宅旺氣能否順暢入室，雜物堆積與昏暗最易阻斷財氣流通。",
    modernApplication: "現代公寓與工作室的大門玄關應保持開門見明、鞋櫃封閉整潔，避免一進門直視廁所或零亂堆疊。",
    practicalStep: "在玄關配置暖白感應燈並每日清空門後雜物，讓氣口保持暢通清爽。",
  },
  {
    id: "ftv-02",
    sourceBook: "沈竹礽《沈氏玄空學》",
    domain: "現代風水宅局",
    title: "客廳明堂與財位・聚氣藏風不穿堂",
    matchKeys: ["客廳", "明堂", "財位", "穿堂", "風水"],
    corePrinciple: "玄空以寬敞明亮為內明堂；若大門與陽台落地窗呈一直線直通，氣流穿堂直出，容易出現進帳快但存不住的現象。",
    modernApplication: "現代小坪數常見開門見窗格局，可透過透光屏風、高株闊葉植栽或收納櫃做柔性緩衝。",
    practicalStep: "將沙發背靠實牆擺放並保持客廳動線開闊，在斜對角明財位放置常綠植物或溫潤燈飾。",
  },
  {
    id: "ftv-03",
    sourceBook: "沈竹礽《沈氏玄空學》",
    domain: "現代風水宅局",
    title: "書房與辦公桌・文昌星與背後靠山佈局",
    matchKeys: ["書房", "辦公", "文昌", "四綠", "一白"],
    corePrinciple: "書房重靜與聚神，沈氏主張『山星宜靜、向星宜動』，座位背後有實牆靠山、前方留出視野緩衝最利專注決策。",
    modernApplication: "遠距工作者與創業者若背對門窗或過道，潛意識易長期處於警覺消耗，影響深度思考品質。",
    practicalStep: "調整書桌朝向避開背門與橫樑正壓，桌面左側（青龍方）擺放常翻參考書或柔和檯燈。",
  },
  {
    id: "ftv-04",
    sourceBook: "沈竹礽《沈氏玄空學》",
    domain: "現代風水宅局",
    title: "主臥室安神格局・避開二黑五黃動土與鏡面沖床",
    matchKeys: ["臥室", "主臥", "二黑", "五黃", "健康"],
    corePrinciple: "人一天有三分之一時間在臥室修復；流年二黑病符或五黃廉貞飛臨臥位時，最忌敲打裝修、紅光刺眼或強烈動態電器。",
    modernApplication: "現代臥室常堆放過多3C充電器、跑步機或正對床鋪的大鏡子，導致淺眠與神經長期緊繃。",
    practicalStep: "臥室以低飽和溫潤大地色為主，流年煞位改放靜態銅器或素雅陶瓷並保持整潔安靜。",
  },
  {
    id: "ftv-05",
    sourceBook: "沈竹礽《沈氏玄空學》",
    domain: "現代風水宅局",
    title: "廚房水火既濟・爐灶與水槽的安全距離",
    matchKeys: ["廚房", "爐灶", "水火", "財庫"],
    corePrinciple: "陽宅三要以灶為食祿與家宅健康核心；若爐火與水槽緊貼或正對冰箱，易引發水火相沖與家人情緒躁動。",
    modernApplication: "現代開放式廚房若受限空間無法改管線，可在爐灶與水槽之間放置木質砧板或小型綠色香草盆栽作通關。",
    practicalStep: "維持抽油煙機與爐面潔淨通暢，減少在灶台旁堆放雜物與過期食材。",
  },
  {
    id: "ftv-06",
    sourceBook: "沈竹礽《沈氏玄空學》",
    domain: "現代風水宅局",
    title: "下元九運（2024–2043）離火大勢・科技、美學與精神內容崛起",
    matchKeys: ["九運", "九紫", "離卦", "2024", "2043"],
    corePrinciple: "下元九運由九紫離火當令，氣運從八運的實體土建轉向光電、人工智慧、文化美學、心理療癒與中女領導力。",
    modernApplication: "住宅與品牌空間皆宜強化自然採光、視覺美感與數位基礎設施，順應離火『明麗、快速、重體驗』的時代脈動。",
    practicalStep: "盤點自家或辦公室正南與正北軸線的採光與通風，把老舊昏暗燈具升級為高顯色溫潤光源。",
  },
  {
    id: "ftv-07",
    sourceBook: "高島吞象《高島易斷》",
    domain: "高島商戰易斷",
    title: "乾坤潛龍與履霜・商業啟動前的風險壓力測試",
    matchKeys: ["乾", "坤", "潛龍", "啟動", "風險", "初爻"],
    corePrinciple: "高島吞象解乾初九『潛龍勿用』與坤初六『履霜堅冰至』，強調新事業萌芽期重在驗證底層假設，切忌過早曝光大舉燒錢。",
    modernApplication: "在市場需求與毛利結構尚未跑通前，低調打磨原型、從小規模異常訊號提前堵漏，才是最高勝率做法。",
    practicalStep: "為新專案設定三個明確的『繼續／止損』量化驗證指標，達標後再放大行銷預算。",
  },
  {
    id: "ftv-08",
    sourceBook: "高島吞象《高島易斷》",
    domain: "高島商戰易斷",
    title: "需卦與屯卦・資源未齊時的等待藝術與策略儲備",
    matchKeys: ["需", "屯", "等待", "時機", "草創"],
    corePrinciple: "《高島易斷》屢次以需卦斷商機：險在前而能耐心蓄勢、飲食宴樂以養精銳，待對手耗盡或時機成熟時一舉收網。",
    modernApplication: "市場景氣混沌或法規未明期，強行硬衝只會消耗現金；保留彈藥與人脈信任，反而能在轉折點低價拿籌碼。",
    practicalStep: "把等待期排成具體的『儲備清單』：優化產品、維護老客戶、保持充裕流動資金。",
  },
  {
    id: "ftv-09",
    sourceBook: "高島吞象《高島易斷》",
    domain: "高島商戰易斷",
    title: "同人與大有・跨陣營結盟與共享紅利的格局",
    matchKeys: ["同人", "大有", "合作", "結盟", "團隊"],
    corePrinciple: "高島解同人於野與大有之象：格局愈公心、愈願讓利給盟友，所能匯聚的資源與市場規模就愈龐大。",
    modernApplication: "現代商戰早已超越單打獨鬥，透過生態系結盟、交叉導流與透明分潤，能迅速打開原本進不去的市場。",
    practicalStep: "盤點三位互補型異業夥伴，主動提出一份雙方皆能明確受益的試點合作方案。",
  },
  {
    id: "ftv-10",
    sourceBook: "高島吞象《高島易斷》",
    domain: "高島商戰易斷",
    title: "剝復與否泰・景氣谷底反轉的精準抄底心法",
    matchKeys: ["剝", "復", "否", "泰", "反轉", "循環"],
    corePrinciple: "高島重視卦象轉折點：『碩果不食』代表極端低迷中仍留有一線生機，『七日來復』則象徵新動能已悄悄萌芽。",
    modernApplication: "在行業低潮期守住核心團隊與現金流，往往能在市場回暖初期收割競爭對手退場留下的份額。",
    practicalStep: "當整體氣氛最悲觀時，反過來檢視自家最抗跌的核心產品並提前佈局下一波需求。",
  },
  {
    id: "ftv-11",
    sourceBook: "高島吞象《高島易斷》",
    domain: "高島商戰易斷",
    title: "損益與革鼎・果斷砍掉冗餘、建立新秩序",
    matchKeys: ["損", "益", "革", "鼎", "轉型", "改版"],
    corePrinciple: "革卦『巳日乃孚』提醒變革須等到時機與信任成熟再宣布；鼎卦則強調破舊之後必須迅速端出穩定可口的新成果。",
    modernApplication: "組織改組或產品大改版最忌只拆不建，先用小範圍成功案例建立信心，再全面推廣新制度。",
    practicalStep: "每季主動砍掉一項低回報的舊專案（損），將省下的時間全數集中到高成長主軸（益）。",
  },
  {
    id: "ftv-12",
    sourceBook: "高島吞象《高島易斷》",
    domain: "高島商戰易斷",
    title: "既濟與未濟・高峰期防微杜漸與持續迭代",
    matchKeys: ["既濟", "未濟", "高峰", "收尾", "迭代"],
    corePrinciple: "高島解既濟卦『初吉終亂』：事情剛大功告成時最容易鬆懈失防；唯有保持未濟的謙遜與警覺，才能長保勝果。",
    modernApplication: "業績創高或專案順利上線後，正是建立備援機制、培養接班人與啟動下一代研發的最佳時點。",
    practicalStep: "每次重大里程碑達成後一週內召開復盤會，把成功經驗固化成標準文件並排查潛在單點風險。",
  },
  {
    id: "ftv-13",
    sourceBook: "Hart de Fouw《生命之光・吠陀》",
    domain: "白話吠陀大運",
    title: "木星大運（Guru Mahadasha・16年）・智慧擴張與貴人護持期",
    matchKeys: ["木星", "Guru", "Jupiter", "大運", "吠陀"],
    corePrinciple: "《生命之光》將木星視為帶來意義感、導師緣與正道豐盛的吉星，此大運常伴隨視野提升、學業成就與財務成長。",
    modernApplication: "極適合深造、教學傳承、建立長線口碑品牌與拓展國際市場，越秉持誠信利他回報越大。",
    practicalStep: "趁木星大運主動尋找高階導師或發表系統化作品，將專業聲譽轉化為長期複利。",
  },
  {
    id: "ftv-14",
    sourceBook: "Hart de Fouw《生命之光・吠陀》",
    domain: "白話吠陀大運",
    title: "土星大運（Shani Mahadasha・19年）・深耕耐力與延遲收成期",
    matchKeys: ["土星", "Shani", "Saturn", "大運", "吠陀"],
    corePrinciple: "土星大運講求紀律、誠實面對現實與長期累積；前期看似節奏偏慢，後期卻往往交付最扎實且難以撼動的成就。",
    modernApplication: "忌走捷徑與短線投機，凡事講求基本功、法遵與穩定交付者，會在中後段迎來驚人的複利成果。",
    practicalStep: "建立每日固定工作節奏與長期資產定投紀律，用時間和穩定品質贏得市場最高信任。",
  },
  {
    id: "ftv-15",
    sourceBook: "Hart de Fouw《生命之光・吠陀》",
    domain: "白話吠陀大運",
    title: "羅睺大運（Rahu Mahadasha・18年）・跨界顛覆與非傳統爆紅期",
    matchKeys: ["羅睺", "Rahu", "北交", "大運", "吠陀"],
    corePrinciple: "羅睺代表強烈渴望、科技浪潮、海外與打破常規；它會迅速放大野心與曝光度，同時考驗分辨虛實的定力。",
    modernApplication: "極利於投入新興科技、自媒體、跨國市場與顛覆式創新，最忌被泡沫幻象牽著走而忽略風險控管。",
    practicalStep: "大膽擁抱新工具與跨界機會，同時為每項高成長專案配一位冷靜務實的財務／法務把關者。",
  },
  {
    id: "ftv-16",
    sourceBook: "Hart de Fouw《生命之光・吠陀》",
    domain: "白話吠陀大運",
    title: "計都大運（Ketu Mahadasha・7年）・去蕪存菁與深度洞察期",
    matchKeys: ["計都", "Ketu", "南交", "大運", "吠陀"],
    corePrinciple: "計都大運傾向剝離表面浮華與無效社交，引導人回到核心本質、專業研究與內在清明。",
    modernApplication: "這七年特別適合做減法、精煉核心技術、研究冷門高壁壘領域或完成深度個人轉型。",
    practicalStep: "主動簡化生活與業務線，把有限精力聚焦在真正能代表你靈魂深度的少數精品上。",
  },
  {
    id: "ftv-17",
    sourceBook: "Hart de Fouw《生命之光・吠陀》",
    domain: "白話吠陀大運",
    title: "金星大運（Shukra Mahadasha・20年）・美學品牌與質感豐盛期",
    matchKeys: ["金星", "Shukra", "Venus", "大運", "吠陀"],
    corePrinciple: "金星大運為長達二十年的感官、藝術、人際和諧與物質享受週期，極利於美學產業、關係經營與品牌升級。",
    modernApplication: "透過設計美感、優質服務體驗與高信任人脈網絡變現，能讓事業與生活品質同步躍升。",
    practicalStep: "提升作品視覺與客戶體驗細節，同時留意節制過度消費，讓豐盛轉化為長期淨資產。",
  },
  {
    id: "ftv-18",
    sourceBook: "Hart de Fouw《生命之光・吠陀》",
    domain: "白話吠陀大運",
    title: "水星大運（Budha Mahadasha・17年）・知識變現、商務與數位系統期",
    matchKeys: ["水星", "Budha", "Mercury", "大運", "吠陀"],
    corePrinciple: "水星掌管語言、商業交易、分析寫作與資訊連結，此大運特別利於學習新技能、創業媒合與內容輸出。",
    modernApplication: "軟體開發、顧問服務、出版寫作、電商營運與跨領域溝通者在此期間極易開出亮眼成績。",
    practicalStep: "建立系統化的知識輸出與商務溝通管道，把專業腦力打包成可規模化複製的數位資產。",
  },
];

export function findModernFengShuiTakashimaVedicInsights(
  domain?: ModernCrossSystemPracticeCanon["domain"],
  keywords: string[] = [],
  limit = 3
): ModernCrossSystemPracticeCanon[] {
  const pool = domain
    ? FENGSHUI_TAKASHIMA_VEDIC_MODERN_18_DB.filter((item) => item.domain === domain)
    : FENGSHUI_TAKASHIMA_VEDIC_MODERN_18_DB;
  const tokens = keywords.filter(Boolean);
  const scored = pool.map((item, idx) => {
    let score = 0;
    for (const k of item.matchKeys) {
      if (tokens.some((t) => t.includes(k) || k.includes(t))) {
        score += 3;
      }
    }
    const seed = tokens.join("").length + idx * 5;
    return { item, score: score + ((seed % 7) * 0.01) };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
