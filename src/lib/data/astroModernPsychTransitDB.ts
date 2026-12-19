/**
 * 當代心理占星與行運實戰專庫：
 * Liz Greene《Saturn》《Relating》× Robert Hand《Planets in Transit》× Stephen Arroyo《Four Elements》
 * -----------------------------------------------------------------------------
 * 補足古典希臘化與中世紀星盤之外的現代心理動力、合盤榮格投射、
 * 外行星行運轉折與四元素失衡補償策略。
 */

export interface AstroModernPsychCanon {
  id: string;
  sourceBook: "Liz Greene《土星與人際占星》" | "Robert Hand《行運中的行星》" | "Stephen Arroyo《四元素心理》";
  category: "土星與陰影轉化" | "現代行運週期" | "合盤心理動力" | "四元素補償";
  title: string;
  matchKeys: string[];
  psychMechanism: string;
  modernManifestation: string;
  growthAction: string;
}

export const ASTRO_MODERN_PSYCH_TRANSIT_20_DB: AstroModernPsychCanon[] = [
  {
    id: "ap-01",
    sourceBook: "Liz Greene《土星與人際占星》",
    category: "土星與陰影轉化",
    title: "土星的真正禮物・從自我懷疑到權威養成",
    matchKeys: ["土星", "Saturn", "摩羯", "水瓶", "十宮", "一宮"],
    psychMechanism: "Liz Greene 指出，土星所在的宮位與相位往往映射早期的匱乏感與過度防禦；正因不覺得自己天生擁有，反而會逼出最紮實的專業功力。",
    modernManifestation: "前半生在該領域常感到壓力重、標準高、進展慢，三十歲後卻最容易成為別人依賴的專家與定海神針。",
    growthAction: "停止用完美主義拖延啟動，把恐懼拆解為可量化的小步驟，每完成一項就記錄一次具體證據。",
  },
  {
    id: "ap-02",
    sourceBook: "Liz Greene《土星與人際占星》",
    category: "土星與陰影轉化",
    title: "土星與金星／月亮相位・情感安全感的成熟功課",
    matchKeys: ["土星", "金星", "月亮", "巨蟹", "天秤", "七宮"],
    psychMechanism: "土星接觸情感行星時，內在渴望深度忠誠卻又害怕受傷，容易透過冷靜克制或過度付出換取被認可。",
    modernManifestation: "感情與親密合作起步偏審慎，一旦建立信任則極為長久可靠，最怕關係裡出現忽冷忽熱的不確定性。",
    growthAction: "練習直接說出真實需求與底線，讓伴侶有機會回應你的脆弱，而非獨自承擔所有責任。",
  },
  {
    id: "ap-03",
    sourceBook: "Liz Greene《土星與人際占星》",
    category: "合盤心理動力",
    title: "榮格投射與下降點（DSC）・我們為何總被特定特質吸引",
    matchKeys: ["七宮", "下降", "對分", "合盤", "天秤"],
    psychMechanism: "星盤下降點與對分相承載了尚未充分整合的潛在面向；當自己壓抑某種特質時，便會透過伴侶或合作夥伴把這股能量活出來。",
    modernManifestation: "關係初期的強烈吸引與後期的摩擦爭執，往往指向同一組需要雙方共同整合的性格互補。",
    growthAction: "遇到伴侶令你特別在意的行為時，先問自己：『這個特質在我身上被壓抑或過度發揮了嗎？』",
  },
  {
    id: "ap-04",
    sourceBook: "Liz Greene《土星與人際占星》",
    category: "合盤心理動力",
    title: "合盤土星黏著力・長期承諾與責任分工的試金石",
    matchKeys: ["合盤", "土星", "承諾", "合作", "摩羯"],
    psychMechanism: "在現代合盤中，缺乏土星連結的關係容易曇花一現；適度的土星互動能提供現實結構、穩定度與共同扛責的耐力。",
    modernManifestation: "過強的土星刑剋則容易演變成互相批評或誰管誰的權力消耗，需要刻意保留彼此喘息空間。",
    growthAction: "把期待轉化為具體分工與定期復盤，多肯定對方已做到九成的部分，少針對細節反覆施壓。",
  },
  {
    id: "ap-05",
    sourceBook: "Liz Greene《土星與人際占星》",
    category: "合盤心理動力",
    title: "冥王星合盤張力・深度轉化與界線覺察",
    matchKeys: ["冥王星", "Pluto", "天蠍", "八宮", "合盤"],
    psychMechanism: "冥王星牽動控制欲、信任危機與徹底蛻變；它揭露表面禮貌底下的真實權力與情感渴望。",
    modernManifestation: "這類關係極具改變人生的張力，健康運作時能彼此成就深度信任，失衡時則易陷入猜忌與情緒角力。",
    growthAction: "建立高度透明的溝通與財務界線，把想控制對方的焦慮轉為自我成長與專業深耕的動力。",
  },
  {
    id: "ap-06",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "土星回歸（約 29 / 58 歲）・人生結構的成年禮與重塑",
    matchKeys: ["土星", "Saturn", "回歸", "行運", "轉折"],
    psychMechanism: "Robert Hand 指出，行運土星回到本命土星位置，會無情檢驗過去二十九年所建構的工作、關係與價值觀是否真正屬於自己。",
    modernManifestation: "凡屬勉強維持、名不副實的承諾會在此期自然剝落，同時為下一個三十年奠定最穩固的個人主軸。",
    growthAction: "主動淘汰消耗心神的無效承諾，把時間與資源集中到願意投入十年的核心事業與關係上。",
  },
  {
    id: "ap-07",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "行運木星過境個人行星・信心擴張與版圖放大窗口",
    matchKeys: ["木星", "Jupiter", "射手", "雙魚", "行運"],
    psychMechanism: "木星行運帶來視野拉寬、貴人支持與資源流動，是一年一度最適合開啟新計畫、進修與跨界曝光的順風期。",
    modernManifestation: "容易獲得升遷、媒體關注、海外機會或營收突破，唯一須防過度樂觀而低估執行細節。",
    growthAction: "趁順風期主動遞出高價值提案並建立長期合約，同時為每個擴張計畫設定明確的預算上限。",
  },
  {
    id: "ap-08",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "行運天王星觸發・突發革新與跳脫舊框架",
    matchKeys: ["天王星", "Uranus", "水瓶", "革新", "行運"],
    psychMechanism: "天王星行運衝擊本命太陽、月亮或上升時，內在對自由與真實自我的渴望會瞬間升高，僵化的規則再也關不住你。",
    modernManifestation: "常出現突然轉職、導入新科技、搬家換環境或打破既有合作模式的戲劇性事件。",
    growthAction: "與其抗拒變化而被迫翻盤，不如主動在生活與工作裡設計可控的新實驗，釋放革新能量。",
  },
  {
    id: "ap-09",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "行運海王星觸發・迷霧沉澱與直覺藝術升級",
    matchKeys: ["海王星", "Neptune", "雙魚", "靈感", "行運"],
    psychMechanism: "海王星過運會暫時溶解過於僵硬的自我防線與明確邊界，讓靈感、同理心與美感大幅提升，但現實判斷容易帶濾鏡。",
    modernManifestation: "創作、療癒、品牌說故事能力爆發，同時在簽約、投資與新關係中必須提防過度理想化。",
    growthAction: "重大財務與合作決定交由冷靜數據與信任顧問覆核，同時把感性靈感落實為具體作品。",
  },
  {
    id: "ap-10",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "行運冥王星深層過運・徹底汰換與權力重組",
    matchKeys: ["冥王星", "Pluto", "天蠍", "行運", "蛻變"],
    psychMechanism: "冥王星行運速度極慢、影響深達骨髓，迫使人放下過期的身份認同與無效控制，從底層長出真正的自主力量。",
    modernManifestation: "職涯跑道徹底升級、核心資產結構重整或心理模式大幅成熟，完成後往往判若兩人。",
    growthAction: "把這段長週期視為深度重塑工程，勇敢放手已無生命力的舊局，專注累積核心不可替代性。",
  },
  {
    id: "ap-11",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "行運火星循環・行動爆發點與衝突節奏管理",
    matchKeys: ["火星", "Mars", "牡羊", "行運", "行動"],
    psychMechanism: "火星行運為所經宮位注入高強度推進力、競爭意識與直率火氣，是把想法化為行動的點火器。",
    modernManifestation: "適合衝刺專案上線、運動體能訓練與正面談判，若缺乏出口則容易轉成急躁爭執或過勞。",
    growthAction: "把高能量引導到具體可交付的清單與規律體能釋放，溝通前先停頓三秒避免語氣過衝。",
  },
  {
    id: "ap-12",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "水星與金星逆行期・回顧、重議與品質打磨",
    matchKeys: ["水星", "金星", "逆行", "處女", "雙子"],
    psychMechanism: "內行星逆行階段的能量指向向內校準：舊人舊案重回視野、合約條款需要微調、價值觀重新排序。",
    modernManifestation: "適合修改舊稿、優化產品流程、聯繫老客戶與重新檢視收支結構，成效往往勝過倉促開新坑。",
    growthAction: "重要發表與簽約預留雙倍校對時間，趁逆行期把擱置已久的系統債一次清乾淨。",
  },
  {
    id: "ap-13",
    sourceBook: "Stephen Arroyo《四元素心理》",
    category: "四元素補償",
    title: "火象能量偏盛或偏弱・願景動能與續航平衡",
    matchKeys: ["火象", "牡羊", "獅子", "射手"],
    psychMechanism: "Stephen Arroyo 強調火象代表自發熱情、信念與開創力；火旺者行動果敢但易忽略細節，缺火者常過度分析而延遲起跑。",
    modernManifestation: "火旺適合開拓市場與鼓舞團隊；缺火者在體能與自信建立上需靠明確的日常儀式點燃動力。",
    growthAction: "火旺者搭配清單與沉澱期以防虎頭蛇尾；缺火者透過規律有氧運動與小步快跑累積正向回饋。",
  },
  {
    id: "ap-14",
    sourceBook: "Stephen Arroyo《四元素心理》",
    category: "四元素補償",
    title: "土象能量偏盛或偏弱・現實落地與彈性調整",
    matchKeys: ["土象", "金牛", "處女", "摩羯"],
    psychMechanism: "土象對應身體感知、資源管理與長期耐力；土旺者務實可靠卻可能抗拒改變，缺土者靈感豐富但易輕忽現實細節。",
    modernManifestation: "土旺在營運、財務與品管表現極穩；缺土者若缺乏外部排程與帳務工具，容易出現過度消耗。",
    growthAction: "土旺者定期安排跨界探索保持彈性；缺土者建立固定作息、自動記帳與視覺化進度表穩住根基。",
  },
  {
    id: "ap-15",
    sourceBook: "Stephen Arroyo《四元素心理》",
    category: "四元素補償",
    title: "風象能量偏盛或偏弱・客觀視角與情緒落地",
    matchKeys: ["風象", "雙子", "天秤", "水瓶"],
    psychMechanism: "風象主管抽象思考、溝通連結與換位視角；風旺者聰敏善辯卻易過度理性抽離，缺風者全心投入卻較難抽身客觀檢視。",
    modernManifestation: "風旺在策略、公關與知識傳播游刃有餘；缺風者在面對人際衝突時容易陷入單一視角。",
    growthAction: "風旺者多透過身體覺察與深度執行落地想法；缺風者善用寫作復盤與跨領域請益拉開客觀視角。",
  },
  {
    id: "ap-16",
    sourceBook: "Stephen Arroyo《四元素心理》",
    category: "四元素補償",
    title: "水象能量偏盛或偏弱・共情直覺與界線防護",
    matchKeys: ["水象", "巨蟹", "天蠍", "雙魚"],
    psychMechanism: "水象承載深層情緒、直覺洞察與滋養連結；水旺者感知細膩卻易吸收他人壓力，缺水者行動乾脆但常忽略內在疲憊。",
    modernManifestation: "水旺在設計、諮商、品牌共鳴與人際洞察極具天賦；缺水者需刻意練習覺察情緒訊號。",
    growthAction: "水旺者建立每日獨處放空與情緒界線；缺水者每週留一段慢節奏時間傾聽內心真實感受。",
  },
  {
    id: "ap-17",
    sourceBook: "Stephen Arroyo《四元素心理》",
    category: "四元素補償",
    title: "南北交點演化軸・從舒適圈天賦走向靈魂成長區",
    matchKeys: ["北交", "南交", "交點", "演化"],
    psychMechanism: "南交點是與生俱來、毫不費力的舊慣性；北交點則是初期陌生卻能帶來真正滿足與格局升級的新方向。",
    modernManifestation: "壓力大時人會本能退回南交點模式，但長遠的突破與貴人運幾乎都集中在勇敢實踐北交點的領域。",
    growthAction: "以南交點的熟練技能作為穩健跳板，每季刻意安排一項對準北交點的新嘗試。",
  },
  {
    id: "ap-18",
    sourceBook: "Liz Greene《土星與人際占星》",
    category: "土星與陰影轉化",
    title: "凱龍星（Chiron）・把個人傷痕轉化為助人導師力",
    matchKeys: ["凱龍", "Chiron", "療癒", "導師"],
    psychMechanism: "凱龍星標記生命中特別敏感的脆弱點；透過接納這份不完美，人會培養出最深刻的理解力與引導他人的智慧。",
    modernManifestation: "許多卓越的顧問、創作者與管理者，其核心方法論都誕生於自己曾經走過的卡關經驗。",
    growthAction: "把過往最費力克服的經驗整理成可分享的指南，脆弱經過淬鍊後就是最真實的信任資產。",
  },
  {
    id: "ap-19",
    sourceBook: "Robert Hand《行運中的行星》",
    category: "現代行運週期",
    title: "太陽回歸年主軸・生日到下一次生日的年度劇本",
    matchKeys: ["太陽", "回歸", "年度", "流年", "上升"],
    psychMechanism: "太陽回歸盤的上升星座與太陽落宮，標示該年度最顯眼的能量焦點與主要生活場景。",
    modernManifestation: "當太陽落入角宮（1/4/7/10）時，該年行動力與可見度最高，特別適合推出代表作與關鍵決定。",
    growthAction: "在生日前後一個月靜心盤點年度三大優先目標，順應回歸盤焦點配置時間與預算。",
  },
  {
    id: "ap-20",
    sourceBook: "Stephen Arroyo《四元素心理》",
    category: "合盤心理動力",
    title: "日月互補結構・理性目標與情感底層的協作節奏",
    matchKeys: ["太陽", "月亮", "合盤", "互補", "伴侶"],
    psychMechanism: "個人星盤中太陽代表自我實現方向、月亮代表情緒安全底座；合盤裡若彼此日月呈和諧相位，日常相處自然省力。",
    modernManifestation: "雙方在生活節奏、壓力反應與核心目標上容易互相托住，能大幅降低長期共事或同居的摩擦成本。",
    growthAction: "尊重彼此不同的充電方式：有人需要獨處靜思、有人需要熱絡交流，先滿足月亮安全感再談太陽目標。",
  },
];

export function findAstroModernPsychInsights(
  sunSign = "",
  moonSign = "",
  focusKeywords: string[] = [],
  limit = 3
): AstroModernPsychCanon[] {
  const tokens = [sunSign, moonSign, ...focusKeywords].filter(Boolean);
  const scored = ASTRO_MODERN_PSYCH_TRANSIT_20_DB.map((item, idx) => {
    let score = 0;
    for (const k of item.matchKeys) {
      if (tokens.some((t) => t.includes(k) || k.includes(t))) {
        score += 3;
      }
    }
    const seed = tokens.join("").length + idx * 11;
    return { item, score: score + ((seed % 9) * 0.01) };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
