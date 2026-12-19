/**
 * 當代人類圖與基因天命實戰專庫：
 * Ra Uru Hu & Lynda Bunnell《人類圖：區分的科學》× Richard Rudd《基因天命黃金路徑》
 * -----------------------------------------------------------------------------
 * 補足 9 大能量中心「空白制約 vs 定義智慧」、5 大類型非自己主題即時拆解、
 * 以及黃金路徑（啟動／維納斯／珍珠三序列）在現代職場與關係中的落地實踐。
 */

export interface HdGeneKeysModernCanon {
  id: string;
  sourceBook: "Ra Uru Hu《區分的科學》" | "Richard Rudd《基因天命黃金路徑》";
  category: "九大中心制約與智慧" | "類型非自己拆解" | "黃金路徑三序列";
  title: string;
  matchKeys: string[];
  conditioningTrap: string;
  authenticWisdom: string;
  dailyPractice: string;
}

export const HD_GENEKEYS_MODERN_18_DB: HdGeneKeysModernCanon[] = [
  {
    id: "hdg-01",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白頭腦中心・停止替別人解決不屬於你的煩惱",
    matchKeys: ["head", "頭腦", "空白"],
    conditioningTrap: "容易被周遭人的焦慮與雜訊帶著走，花大量精力思考根本與自己無關的問題。",
    authenticWisdom: "天生具備極佳的靈感雷達，能敏銳辨識哪些想法真正值得深入、哪些只是噪音。",
    dailyPractice: "感到腦袋超載時問自己：『這個念頭真的是我現在要解決的嗎？』把無關焦慮寫下即放下。",
  },
  {
    id: "hdg-02",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白邏輯中心・擁抱多重視角、不必假裝事事篤定",
    matchKeys: ["ajna", "邏輯", "空白"],
    conditioningTrap: "害怕看起來不夠專業，反而硬逼自己對每件事都裝出百分之百確定的答案。",
    authenticWisdom: "思維彈性極高，能同時理解不同立場與系統模型，是天生的跨界整合與顧問人才。",
    dailyPractice: "大方承認『我需要收集更多資料再回覆』，善用開放心智幫團隊看見單一框架外的解法。",
  },
  {
    id: "hdg-03",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白喉嚨中心・等待聚焦再發聲，話語分量倍增",
    matchKeys: ["throat", "喉嚨", "空白"],
    conditioningTrap: "為了吸引注意而搶話、過度解釋，或急於在沒被詢問時強行推銷想法。",
    authenticWisdom: "能隨對象自動調頻出最精準的表達方式；一旦在被邀請或焦點聚集時開口，極具穿透力。",
    dailyPractice: "開會時先專心傾聽兩分鐘，等對方點名或話題收斂時給出最精準的一句定錨。",
  },
  {
    id: "hdg-04",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白 G 中心・選對環境與同行者，比盲目努力更關鍵",
    matchKeys: ["g", "G中心", "自我方向", "空白"],
    conditioningTrap: "拼命追問『我到底該成為誰』，或在錯誤的環境裡勉強自己硬撐而失去方向感。",
    authenticWisdom: "對空間氛圍與人際品質有雷達級敏感度，身處對的圈子與場域時，機會會自動向你靠攏。",
    dailyPractice: "定期檢視常待的辦公空間與社群名單，主動遠離讓你一進門就覺得窒息的場域。",
  },
  {
    id: "hdg-05",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白意志力中心・永遠不需要向任何人證明自己的價值",
    matchKeys: ["heart", "意志", "空白"],
    conditioningTrap: "為了證明自己夠格而亂下過度承諾、壓低報價，或硬撐不合適的競爭目標。",
    authenticWisdom: "最懂得客觀衡量什麼真正有商業價值與誠信，能幫別人定出最公允的市場定位。",
    dailyPractice: "報價與接案前先停頓一晚，凡是出於『怕別人看輕我』才答應的事一律先暫緩。",
  },
  {
    id: "hdg-06",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白薦骨中心・懂得何時該收工，避免透支續航力",
    matchKeys: ["sacral", "薦骨", "投射者", "顯示者", "反映者"],
    conditioningTrap: "吸收周圍生產者的工作熱度而跟著加班硬拚，卻在事後陷入長時間疲勞耗竭。",
    authenticWisdom: "天生能看清別人把精力浪費在哪裡，擅長用策略、系統與引導取代蠻力苦幹。",
    dailyPractice: "每天在還沒累垮前就先躺平或離線休息 30 分鐘，讓吸收來的外來動能徹底排空。",
  },
  {
    id: "hdg-07",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白情緒中心・分清自己的情緒與別人的情緒波浪",
    matchKeys: ["solar", "情緒", "太陽神經叢", "空白"],
    conditioningTrap: "極度害怕衝突與氣氛尷尬，習慣吞下真話、處處迎合，結果把別人的怒氣全吸進心裡。",
    authenticWisdom: "情緒清澈如鏡，能精準讀懂團隊與客戶的真實狀態，是極佳的協調者與洞察者。",
    dailyPractice: "情緒突然起波瀾時先離開現場三分鐘，確認這份緊繃是自己真實感受或吸收自他人。",
  },
  {
    id: "hdg-08",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白直覺中心・放下緊抓不放的舊安全感",
    matchKeys: ["spleen", "直覺", "空白"],
    conditioningTrap: "明知一段關係、工作或習慣已經不再健康，卻因為害怕失去熟悉感而遲遲不放手。",
    authenticWisdom: "對環境健康度、產品細節與潛在風險的感知極為敏銳，能即時嗅出異常訊號。",
    dailyPractice: "每季做一次『不健康依賴清單』斷捨離，主動告別早已無法滋養你的舊習慣。",
  },
  {
    id: "hdg-09",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "九大中心制約與智慧",
    title: "空白根部中心・不必為了擺脫壓力而倉促趕工",
    matchKeys: ["root", "根部", "空白"],
    conditioningTrap: "一感受到外界催促就腎上腺素飆升，急著把清單清空卻因倉促而頻頻出錯。",
    authenticWisdom: "懂得辨識哪些截止日真正急迫、哪些只是他人製造的假性焦慮，從容掌控節奏。",
    dailyPractice: "接到急件先深呼吸十秒並確認真實期限，把『緊急』與『重要』拆開排程。",
  },
  {
    id: "hdg-10",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "類型非自己拆解",
    title: "生產者／顯示生產者・把『挫敗感』當成重新校準的羅盤",
    matchKeys: ["生產者", "顯示生產者", "Generator", "薦骨"],
    conditioningTrap: "單憑頭腦覺得『應該做』就硬啟動，缺乏身體真實回應，越忙越覺得卡頓與挫敗。",
    authenticWisdom: "一旦回應真正點燃熱情的題目，薦骨會源源不絕供能，帶來高度滿足感與驚人產出。",
    dailyPractice: "遇到新邀約先感受身體是『躍躍欲試』還是『沉重退縮』，只把時間留給真心想回應的事。",
  },
  {
    id: "hdg-11",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "類型非自己拆解",
    title: "投射者・等待真正看見你價值的邀請，遠離苦澀消耗",
    matchKeys: ["投射者", "Projector"],
    conditioningTrap: "在沒被詢問時熱心給建議，或硬跟別人比拼工時長度，結果不被領情而深感苦澀。",
    authenticWisdom: "專注深耕一套獨特系統與洞察力，一旦被對的人正式邀請，能以極高槓桿帶領全局。",
    dailyPractice: "把精力投資在打磨個人專業與公開作品，讓真正欣賞你的伯樂主動敲門邀請。",
  },
  {
    id: "hdg-12",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "類型非自己拆解",
    title: "顯示者・行動前『告知』關鍵夥伴，消融阻力與憤怒",
    matchKeys: ["顯示者", "Manifestor"],
    conditioningTrap: "習慣自己想好就直接衝刺，突如其來的舉動讓周遭人措手不及而反彈阻攔，引發憤怒。",
    authenticWisdom: "天生具備開創破局的衝擊力；出發前簡單告知受影響的人，即可暢行無阻並獲得平靜。",
    dailyPractice: "啟動新計畫前發一則簡短通知：『我即將推進 X，預計會影響 Y』，告知是同步而非請示。",
  },
  {
    id: "hdg-13",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "類型非自己拆解",
    title: "反映者・給重大決定一個完整月亮週期的試水溫",
    matchKeys: ["反映者", "Reflector"],
    conditioningTrap: "被迫在匆忙壓力下立刻表態，事後發現環境品質與當初想像落差極大而感到失望。",
    authenticWisdom: "如實映照團隊與社群的健康度，當身處高質感群體時，生活處處充滿驚喜與靈感。",
    dailyPractice: "重大職涯或合作決定拉長至 28 天反覆觀察與對話，挑出在整個週期裡都讓你舒展的選項。",
  },
  {
    id: "hdg-14",
    sourceBook: "Ra Uru Hu《區分的科學》",
    category: "類型非自己拆解",
    title: "情緒權威實戰守則・當下沒有真相，睡一覺再拍板",
    matchKeys: ["情緒權威", "情緒", "Emotional"],
    conditioningTrap: "在情緒高點衝動答應過度承諾，或在情緒低谷悲觀喊停原本的好機會。",
    authenticWisdom: "等待情緒波浪走過高峰與低谷後留下的平靜清明，決策品質與長遠穩定度極高。",
    dailyPractice: "建立口頭禪：『這個提議很有意思，我消化 24 至 48 小時後給你明確答覆。』",
  },
  {
    id: "hdg-15",
    sourceBook: "Richard Rudd《基因天命黃金路徑》",
    category: "黃金路徑三序列",
    title: "啟動序列（Activation Sequence）・穩定身體根基與天命志業",
    matchKeys: ["啟動", "太陽", "地球", "志業", "基因天命"],
    conditioningTrap: "長期忽略睡眠、身體節奏與核心天賦，陷入盲目追逐外部標準的陰影頻率。",
    authenticWisdom: "透過接納陰影、活出天賦，個人氣場自然站穩，事業主軸與日常體能同步進入心流。",
    dailyPractice: "每日記錄一次自己從『緊繃防禦』轉為『好奇創造』的微瞬間，把天賦頻率練成肌肉記憶。",
  },
  {
    id: "hdg-16",
    sourceBook: "Richard Rudd《基因天命黃金路徑》",
    category: "黃金路徑三序列",
    title: "維納斯序列（Venus Sequence）・打開心扉與改寫關係劇本",
    matchKeys: ["維納斯", "關係", "金星", "火星", "情緒"],
    conditioningTrap: "在親密關係與團隊合作裡反覆上演防禦、討好或逃避的童年舊模式。",
    authenticWisdom: "把每一次人際摩擦視為照見內在防禦的鏡子，卸下盔甲後關係反而建立起真正的信任與親密。",
    dailyPractice: "關係起摩擦時先暫停指責，改說：『剛才這件事觸發了我心裡的擔心，我希望我們可以一起調整。』",
  },
  {
    id: "hdg-17",
    sourceBook: "Richard Rudd《基因天命黃金路徑》",
    category: "黃金路徑三序列",
    title: "珍珠序列（Pearl Sequence）・簡化焦點與自然繁盛",
    matchKeys: ["珍珠", "木星", "繁盛", "事業", "品牌"],
    conditioningTrap: "把商業成功想得過度複雜，同時塞入太多不屬於自己的業務線，反而稀釋影響力。",
    authenticWisdom: "當個人天賦精準對接真正需要它的社群文化，服務價值與財務豐盛會呈現自然複利。",
    dailyPractice: "檢視目前提供的服務或工作產出，聚焦在『做起來最省力、客戶回饋最高』的核心 20%。",
  },
  {
    id: "hdg-18",
    sourceBook: "Richard Rudd《基因天命黃金路徑》",
    category: "黃金路徑三序列",
    title: "沉思的藝術（Contemplation）・用溫和停頓轉化陰影頻率",
    matchKeys: ["沉思", "陰影", "天賦", "頻率"],
    conditioningTrap: "急於強行壓抑或消滅自己的缺點，結果反而讓內在抗拒更劇烈。",
    authenticWisdom: "Rudd 提倡『允許、接納、擁抱』三步沉思法：只要持續溫和覺察，陰影本身就藏著天賦的燃料。",
    dailyPractice: "每天花五分鐘靜坐，溫和觀察一個今天浮現的煩躁或恐懼，不急著批判，看它背後想保護什麼。",
  },
];

export function findHdGeneKeysModernInsights(
  hdType = "",
  authority = "",
  openCenters: string[] = [],
  limit = 3
): HdGeneKeysModernCanon[] {
  const tokens = [hdType, authority, ...openCenters].filter(Boolean);
  const scored = HD_GENEKEYS_MODERN_18_DB.map((item, idx) => {
    let score = 0;
    for (const k of item.matchKeys) {
      if (tokens.some((t) => t.toLowerCase().includes(k.toLowerCase()) || k.toLowerCase().includes(t.toLowerCase()))) {
        score += 3;
      }
    }
    const seed = tokens.join("").length + idx * 7;
    return { item, score: score + ((seed % 7) * 0.01) };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
