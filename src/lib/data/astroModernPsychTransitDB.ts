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

/**
 * 西洋占星三視角並列對照專庫：古典希臘占星 × 現代心理占星 × 演化占星
 * 對應 DATABASE_ROADMAP 中期目標：三視角並列標來源與古今時代語境（eraNote）。
 */
export interface AstroThreeLensesComparison {
  id: string;
  topic: string;
  keywords: string[];
  hellenisticClassical: string;
  modernPsychological: string;
  evolutionaryAstrology: string;
  eraNote: string;
  practicalIntegration: string;
}

export const ASTRO_THREE_LENSES_12_DB: AstroThreeLensesComparison[] = [
  {
    id: "a3l-01",
    topic: "太陽落點與生命核心動能",
    keywords: ["太陽", "Sun", "自我", "晝夜派", "核心"],
    hellenisticClassical: "日間盤主光體，重點檢視廟旺失勢、宮位得力與是否受吉星接納，定社會能見度與事業支撐。",
    modernPsychological: "象徵意識核心、自我認同與想在世界活出的主導原型，需透過具體創造逐步長出自信。",
    evolutionaryAstrology: "代表此生用來整合靈魂意圖的當下發光載具，連結南北交點主軸以活出真實使命。",
    eraNote: "古典多從外在地位與父系資源論太陽，現代心理與演化視角更強調自我實現與內在主權。",
    practicalIntegration: "確認太陽所在宮位領域，每週固定投入時間在能讓你感到坦然發光的核心作品上。",
  },
  {
    id: "a3l-02",
    topic: "月亮落點與情緒安全底座",
    keywords: ["月亮", "Moon", "情緒", "安全感", "夜間盤"],
    hellenisticClassical: "夜間盤主光體，掌管身體節律、日常生活起伏與財富留存，並以新月滿月盈虧判盛衰。",
    modernPsychological: "反映早期依附模式、情緒反射與身心充電需求，月亮安頓後理性決策才能穩定運作。",
    evolutionaryAstrology: "承載潛意識情感記憶與慣性安撫策略，透過覺察情緒觸發點逐步走出重複循環。",
    eraNote: "結合現代神經科學與依附理論，月亮視角成為情緒減壓與日常節律設計的核心指標。",
    practicalIntegration: "建立符合月亮星座氣質的每日下班儀式，先安撫身心疲勞再回應高張力訊息。",
  },
  {
    id: "a3l-03",
    topic: "土星相位與長期結構養成",
    keywords: ["土星", "Saturn", "紀律", "壓力", "結構"],
    hellenisticClassical: "夜間盤較易顯現阻滯與延遲，日間盤得位則主長久根基、工程實業與時間累積之權威。",
    modernPsychological: "指向內在嚴苛評審與自卑防禦，經過刻意練習後往往成為個人最紮實的專業護城河。",
    evolutionaryAstrology: "象徵現實界線的雕塑者，要求把抽象理想落地為負責任的承諾與可持續秩序。",
    eraNote: "古典將土星列為外在考驗之星，當代則視其為長期複利與成熟專家必經的養成期。",
    practicalIntegration: "把土星所在宮位當作十年長線修煉場，用穩定可執行的每週習慣取代短期衝刺。",
  },
  {
    id: "a3l-04",
    topic: "木星相位與資源擴張邊界",
    keywords: ["木星", "Jupiter", "擴張", "貴人", "機會"],
    hellenisticClassical: "日間盤第一吉星，落角宮或廟旺處主貴人提攜、名望放大與財務豐厚。",
    modernPsychological: "代表意義感、探索熱情與樂觀信念，同時提醒過旺時可能低估執行細節與風險上限。",
    evolutionaryAstrology: "引導個體透過跨文化學習、哲學視野與真誠分享，突破狹隘的恐懼與匱乏敘事。",
    eraNote: "現代商業環境機會與雜訊並存，木星優勢須搭配篩選標準才能把機會轉成淨利。",
    practicalIntegration: "善用木星宮位建立跨界連結與教學分享，同時為每個擴張行動設下資源停損線。",
  },
  {
    id: "a3l-05",
    topic: "火星相位與行動／衝突管理",
    keywords: ["火星", "Mars", "行動", "衝突", "界線"],
    hellenisticClassical: "夜間盤得時者主果斷勇氣與開創執行力；日間盤失勢則須防急躁摩擦與意外損耗。",
    modernPsychological: "象徵健康攻擊性、界線主張與追求欲望的動能，壓抑過久易轉為被動攻擊或內耗。",
    evolutionaryAstrology: "作為靈魂意願的前鋒執行官，透過每一次主動選擇與試錯來釐清真正渴望的方向。",
    eraNote: "現代團隊協作強調「對事不對人的界線表達」，火星能量轉向目標推進即可大幅降低人際摩擦。",
    practicalIntegration: "透過規律體能運動與明確任務截止日疏導火星動能，遇到分歧先對齊共同目標。",
  },
  {
    id: "a3l-06",
    topic: "金星相位與價值定價／親密關係",
    keywords: ["金星", "Venus", "關係", "美學", "定價"],
    hellenisticClassical: "夜間盤第一吉星，掌管人緣和諧、藝術品位、合作締約與順暢收益。",
    modernPsychological: "反映個人自我價值感、審美偏好與關係裡期待被珍惜的方式，決定定價與互動底氣。",
    evolutionaryAstrology: "引導個體從依賴他人認可走向穩固的自我傾聽，建立對等且彼此滋養的深度連結。",
    eraNote: "現代創作者與品牌經濟高度重視美學辨識度與信任感，金星落點直接對應產品品味與定價策略。",
    practicalIntegration: "清楚定義自身專業的合理定價與合作條件，不為維繫表面和氣而過度讓渡底線。",
  },
  {
    id: "a3l-07",
    topic: "水星相位與思考、溝通及交易",
    keywords: ["水星", "Mercury", "溝通", "寫作", "合約"],
    hellenisticClassical: "掌管商業貿易、文書契據、算數與技能傳播，重視是否受太陽焦傷或處於逆行檢核期。",
    modernPsychological: "描繪資訊吸收與邏輯組織風格，決定一個人如何學習、說服他人與處理複雜對話。",
    evolutionaryAstrology: "協助把深層直覺與經驗轉譯為清澈語言，破除舊有認知偏見並開啟彈性思考。",
    eraNote: "數位與 AI 時代裡，清晰提問、結構化寫作與合約審閱能力已成為水星的核心變現管道。",
    practicalIntegration: "重要溝通與報價一律保留書面紀錄，並依自身水星節奏安排閱讀與輸出的黃金時段。",
  },
  {
    id: "a3l-08",
    topic: "南北交點軸線（Rahu / Ketu）",
    keywords: ["北交點", "南交點", "月交點", "慣性", "成長"],
    hellenisticClassical: "視北交點為放大增勢點、南交點為收斂減損點，觀察行星合軸對名利消長之影響。",
    modernPsychological: "南交點對應早已熟練的舒適圈能力，北交點指向略有生疏卻能帶來鮮明活力的新領域。",
    evolutionaryAstrology: "演化占星核心軸線：以南交點既有底氣為起點，有意識地跨向北交點完成此生平衡整合。",
    eraNote: "成熟成長同時保留南交點天賦，帶著既有專長升級至北交點的新舞台。",
    practicalIntegration: "盤點南交點讓你駕輕就熟的舊工具，刻意將其中 20% 時間投入北交點對應的新能力。",
  },
  {
    id: "a3l-09",
    topic: "冥王星與深度轉化課題",
    keywords: ["冥王星", "Pluto", "轉化", "權力", "蛻變"],
    hellenisticClassical: "古典七政體系不含三王星，實務上對應八宮資源重組與火星／土星高強度轉折格局。",
    modernPsychological: "揭露深層控制焦慮、心理陰影與高強度專注力，適合深度研究、心理洞察與危機翻盤。",
    evolutionaryAstrology: "代表深層安全感執著與徹底蛻變軸心，透過放下過度掌控長出不可動搖的內在力量。",
    eraNote: "將冥王星張力導向深度專研、結構改造與資產風控，能避免在人際裡演成權力拔河。",
    practicalIntegration: "察覺自己對某件事產生強烈焦慮或控制欲時，先拆解可控與不可控項目並建立透明規則。",
  },
  {
    id: "a3l-10",
    topic: "上升點（ASC）與命主星定位",
    keywords: ["上升", "ASC", "命主星", "第一宮", "形象"],
    hellenisticClassical: "上升點與命主星為全盤舵手，命主星飛入之宮位即指出人生最自然投入的核心戰場。",
    modernPsychological: "代表面對陌生環境時的第一反應面具與行動風格，也是他人對你的第一眼氣場印象。",
    evolutionaryAstrology: "作為靈魂探索外在世界的介面，幫助個體在嘗試與回饋中逐步校準真實自我定位。",
    eraNote: "現代個人品牌與職場第一印象高度吻合上升點與命主星落宮，善用它能降低溝通阻力。",
    practicalIntegration: "把命主星所在宮位視為自我充電與主導發力的核心場域，主動為自己設計合拍舞台。",
  },
  {
    id: "a3l-11",
    topic: "天頂（MC）與社會志業舞台",
    keywords: ["天頂", "MC", "十宮", "事業", "志業"],
    hellenisticClassical: "第十宮為最高顯耀角宮，檢視十宮主與中天附近行星，判社會聲譽、職位高度與公眾交付。",
    modernPsychological: "象徵渴望對社會留下的可見貢獻與成就感來源，常在三十歲土星回歸前後日益清晰。",
    evolutionaryAstrology: "指向將內在成長轉譯為公共服務與群體價值的實踐出口，平衡個人抱負與社會責任。",
    eraNote: "現代職涯不再綁定單一職稱，天頂對應的是你長期累積的個人信譽、代表作與影響力半徑。",
    practicalIntegration: "定期檢視目前工作是否正在累積你的長期公共代表作，讓每年努力都能疊加成口碑資產。",
  },
  {
    id: "a3l-12",
    topic: "歲運推進（Annual Profections）與行運疊合",
    keywords: ["歲運推進", "Profections", "行運", "流年主星", "週期"],
    hellenisticClassical: "每年依年齡順移一宮找出當年度「歲主星（Lord of the Year）」，精準聚焦該年核心主題與行運觸發。",
    modernPsychological: "結合外行星行運（土星、木星、三王星），解讀當年度內在心理議題與外在生活事件之同步共振。",
    evolutionaryAstrology: "將重要行運與交點回歸視為階段成長考題，提醒順應生命節奏做減法或升級。",
    eraNote: "歲運推進＋現代行運雙軌並看，能把龐雜的流年相位收斂為 1–2 個最值得關注的年度主線。",
    practicalIntegration: "每年先看當年歲主星落宮與行運土／木重點，把年度三個最大目標對齊當季順風窗口。",
  },
];

export function findAstroThreeLenses(keyword = "", limit = 4): AstroThreeLensesComparison[] {
  const q = keyword.trim().toLowerCase();
  if (!q) return ASTRO_THREE_LENSES_12_DB.slice(0, limit);
  return ASTRO_THREE_LENSES_12_DB.filter(
    (row) =>
      row.topic.toLowerCase().includes(q) ||
      row.keywords.some((k) => k.toLowerCase().includes(q)) ||
      row.hellenisticClassical.includes(q) ||
      row.modernPsychological.includes(q) ||
      row.evolutionaryAstrology.includes(q)
  ).slice(0, limit);
}
