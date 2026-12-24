/**
 * MingLi Studio Classical Canon DB — 印度吠陀占星 Panchangam 五要素 × D9 九分盤 × Sade Sati 土星七年半原典庫
 * Research lineage: Classical Jyotish 《Brihat Parashara Hora Shastra》 & 《Muhurta Chintamani》,
 * cross-referenced with live GitHub repos `prisriorg/jyotish`, `HariEshwar-J-A/node-jhora`,
 * and `fusionstrings/panchangam`.
 */

export interface VedicTithiCanon {
  index: number; // 1..30 (1..15 Shukla 盈月, 16..30 Krishna 虧月)
  paksha: "盈月（白半月）" | "虧月（黑半月）";
  sanskrit: string;
  nameZh: string;
  group: "喜日 Nanda" | "賢日 Bhadra" | "勝日 Jaya" | "空日 Rikta" | "滿日 Purna";
  ruler: string;
  essence: string;
}

export interface VedicYogaCanon {
  index: number; // 1..27
  sanskrit: string;
  nameZh: string;
  quality: "大吉" | "平穩" | "淬鍊";
  essence: string;
}

export interface VedicNavamshaSignCanon {
  signIndex: number; // 0..11 (Aries..Pisces)
  signZh: string;
  sanskrit: string;
  dharmaTheme: string;
  relationshipStyle: string;
}

export interface VedicSadeSatiCanon {
  phase: "rising" | "peak" | "setting" | "clear";
  labelZh: string;
  severity: "高壓淬鍊" | "轉折調整" | "順行無壓";
  summary: string;
  strategy: string;
}

/** All 30 Classical Vedic Tithis (Shukla 1–15 & Krishna 16–30) */
export const VEDIC_TITHI_30_DB: VedicTithiCanon[] = [
  { index: 1, paksha: "盈月（白半月）", sanskrit: "Shukla Pratipada", nameZh: "白月第一日・新芽起點", group: "喜日 Nanda", ruler: "太陽", essence: "天生具開創與從零啟動的火種，重承諾、適合立新局與開展長期事業。" },
  { index: 2, paksha: "盈月（白半月）", sanskrit: "Shukla Dwitiya", nameZh: "白月第二日・積累成長", group: "賢日 Bhadra", ruler: "月亮", essence: "思維細膩、善於累積資源與人脈，重視穩步打底與生活美感。" },
  { index: 3, paksha: "盈月（白半月）", sanskrit: "Shukla Tritiya", nameZh: "白月第三日・才華顯化", group: "勝日 Jaya", ruler: "火星", essence: "行動果決、表現欲與創造力強，擅長將創意快速落實為可見成果。" },
  { index: 4, paksha: "盈月（白半月）", sanskrit: "Shukla Chaturthi", nameZh: "白月第四日・破障試煉", group: "空日 Rikta", ruler: "水星", essence: "直覺敏銳且敢於打破舊框架，愈在複雜競爭中愈能激發解題智慧。" },
  { index: 5, paksha: "盈月（白半月）", sanskrit: "Shukla Panchami", nameZh: "白月第五日・福慧滋養", group: "滿日 Purna", ruler: "木星", essence: "具學習天賦與人緣福報，適合知識型工作、顧問教學與長期品牌經營。" },
  { index: 6, paksha: "盈月（白半月）", sanskrit: "Shukla Shashthi", nameZh: "白月第六日・攻堅勝出", group: "喜日 Nanda", ruler: "金星", essence: "企圖心與抗壓度兼備，對美感與資源整合敏感，適合主導高難度專案。" },
  { index: 7, paksha: "盈月（白半月）", sanskrit: "Shukla Saptami", nameZh: "白月第七日・遠行開拓", group: "賢日 Bhadra", ruler: "土星", essence: "偏好自主空間與跨界視野，適合遠端協作、跨國市場或獨立專業路線。" },
  { index: 8, paksha: "盈月（白半月）", sanskrit: "Shukla Ashtami", nameZh: "白月第八日・深謀果斷", group: "勝日 Jaya", ruler: "羅睺", essence: "格局敢於放大、不畏爭議，能看穿檯面下籌碼並在關鍵時刻拍板。" },
  { index: 9, paksha: "盈月（白半月）", sanskrit: "Shukla Navami", nameZh: "白月第九日・烈火鍛造", group: "空日 Rikta", ruler: "太陽", essence: "個性剛直、責任感重，人生常在承擔重任與直面挑戰後迎來大躍升。" },
  { index: 10, paksha: "盈月（白半月）", sanskrit: "Shukla Dashami", nameZh: "白月第十日・正道成名", group: "滿日 Purna", ruler: "月亮", essence: "講求原則與信用，易獲長輩與制度背書，適合走正統專業與管理路線。" },
  { index: 11, paksha: "盈月（白半月）", sanskrit: "Shukla Ekadashi", nameZh: "白月第十一日・澄明覺察", group: "喜日 Nanda", ruler: "火星", essence: "精神自律與洞察力高，懂得取捨誘惑，能在混亂資訊中抓出核心主軸。" },
  { index: 12, paksha: "盈月（白半月）", sanskrit: "Shukla Dwadashi", nameZh: "白月第十二日・厚德載物", group: "賢日 Bhadra", ruler: "水星", essence: "待人寬厚且重視長期關係，擅長整合團隊與維繫高品質商業信任。" },
  { index: 13, paksha: "盈月（白半月）", sanskrit: "Shukla Trayodashi", nameZh: "白月第十三日・魅力共振", group: "勝日 Jaya", ruler: "木星", essence: "親和力與說服力出色，容易吸引志同道合的合作夥伴與舞台機會。" },
  { index: 14, paksha: "盈月（白半月）", sanskrit: "Shukla Chaturdashi", nameZh: "白月第十四日・臨門聚勢", group: "空日 Rikta", ruler: "金星", essence: "追求極致與深層意義，前期常反覆打磨，一旦成熟便具高度爆發力。" },
  { index: 15, paksha: "盈月（白半月）", sanskrit: "Purnima", nameZh: "滿月望日・圓滿顯化", group: "滿日 Purna", ruler: "土星", essence: "情緒張力與感受力豐沛，具備面向公眾的影響力與高度理想主義光環。" },
  { index: 16, paksha: "虧月（黑半月）", sanskrit: "Krishna Pratipada", nameZh: "黑月第一日・沉澱轉化", group: "喜日 Nanda", ruler: "太陽", essence: "外柔內剛，善於從過往經驗提煉系統方法，適合優化既有事業與流程。" },
  { index: 17, paksha: "虧月（黑半月）", sanskrit: "Krishna Dwitiya", nameZh: "黑月第二日・務實守護", group: "賢日 Bhadra", ruler: "月亮", essence: "重視實際安全感與穩健財務紀律，是團隊裡最可靠的執行與守成核心。" },
  { index: 18, paksha: "虧月（黑半月）", sanskrit: "Krishna Tritiya", nameZh: "黑月第三日・精準切入", group: "勝日 Jaya", ruler: "火星", essence: "不愛空談、重視效率與實績，懂得在資源有限時集中火力打穿單點。" },
  { index: 19, paksha: "虧月（黑半月）", sanskrit: "Krishna Chaturthi", nameZh: "黑月第四日・逆向解題", group: "空日 Rikta", ruler: "水星", essence: "具備偵探般的風險嗅覺，擅長危機處理、查核漏洞與高門檻技術工作。" },
  { index: 20, paksha: "虧月（黑半月）", sanskrit: "Krishna Panchami", nameZh: "黑月第五日・內斂博學", group: "滿日 Purna", ruler: "木星", essence: "低調好學且洞察人性，善於幕後策劃、研究寫作與深層顧問服務。" },
  { index: 21, paksha: "虧月（黑半月）", sanskrit: "Krishna Shashthi", nameZh: "黑月第六日・韌性突圍", group: "喜日 Nanda", ruler: "金星", essence: "耐力極佳、能扛長線壓力，越經過市場洗牌越能站穩核心位置。" },
  { index: 22, paksha: "虧月（黑半月）", sanskrit: "Krishna Saptami", nameZh: "黑月第七日・獨立遠見", group: "賢日 Bhadra", ruler: "土星", essence: "思考獨立不隨波逐流，適合建立個人專業壁壘與長週期複利資產。" },
  { index: 23, paksha: "虧月（黑半月）", sanskrit: "Krishna Ashtami", nameZh: "黑月第八日・深層洞察", group: "勝日 Jaya", ruler: "羅睺", essence: "對權力結構、心理動機與玄學哲理具強烈直覺，適合高深度策略角色。" },
  { index: 24, paksha: "虧月（黑半月）", sanskrit: "Krishna Navami", nameZh: "黑月第九日・破釜革新", group: "空日 Rikta", ruler: "太陽", essence: "不甘平庸、具改革者氣質，關鍵時刻敢於壯士斷腕以換取格局升級。" },
  { index: 25, paksha: "虧月（黑半月）", sanskrit: "Krishna Dashami", nameZh: "黑月第十日・制度實踐", group: "滿日 Purna", ruler: "月亮", essence: "兼具同理心與執行紀律，能把抽象願景轉化為可落地執行的制度。" },
  { index: 26, paksha: "虧月（黑半月）", sanskrit: "Krishna Ekadashi", nameZh: "黑月第十一日・去蕪存菁", group: "喜日 Nanda", ruler: "火星", essence: "擅長斷捨離與聚焦核心，不願浪費精力在無效社交，重視真實價值。" },
  { index: 27, paksha: "虧月（黑半月）", sanskrit: "Krishna Dwadashi", nameZh: "黑月第十二日・慈悲遠謀", group: "賢日 Bhadra", ruler: "水星", essence: "心胸開闊且具跨界包容力，常透過助人、公益或知識分享獲得意外貴人。" },
  { index: 28, paksha: "虧月（黑半月）", sanskrit: "Krishna Trayodashi", nameZh: "黑月第十三日・靜水深流", group: "勝日 Jaya", ruler: "木星", essence: "外表溫和而內心有定見，越進入中年後越能展現沉穩威望與資源號召力。" },
  { index: 29, paksha: "虧月（黑半月）", sanskrit: "Krishna Chaturdashi", nameZh: "黑月第十四日・幽微直覺", group: "空日 Rikta", ruler: "金星", essence: "第六感與危機預警能力極強，適合心理、療癒、研究、風控與幕後決策。" },
  { index: 30, paksha: "虧月（黑半月）", sanskrit: "Amavasya", nameZh: "新月朔日・歸零重塑", group: "滿日 Purna", ruler: "計都", essence: "內在世界深邃、思維不受俗套束縛，擅長深度自省與從底層重塑人生方向。" },
];

/** All 27 Classical Vedic Nitya Yogas (Luni-Solar Combinations) */
export const VEDIC_YOGA_27_DB: VedicYogaCanon[] = [
  { index: 1, sanskrit: "Vishkumbha", nameZh: "支持瑜伽", quality: "淬鍊", essence: "早年需靠自身撐起局面，一旦過關便能獲得長久資源與團隊向心力。" },
  { index: 2, sanskrit: "Priti", nameZh: "親愛瑜伽", quality: "大吉", essence: "天生帶好人緣與美學品味，善於合作共贏並以魅力凝聚支持者。" },
  { index: 3, sanskrit: "Ayushman", nameZh: "長壽瑜伽", quality: "大吉", essence: "生命續航力與恢復力佳，適合打長線戰役與累積跨十年複利。" },
  { index: 4, sanskrit: "Saubhagya", nameZh: "福運瑜伽", quality: "大吉", essence: "重視生活品質與關係和諧，常在關鍵轉折處遇見雪中送炭的貴人。" },
  { index: 5, sanskrit: "Shobhana", nameZh: "光華瑜伽", quality: "大吉", essence: "外在氣場亮眼、具品牌辨識度，利於設計、公關、創意與舞台展現。" },
  { index: 6, sanskrit: "Atiganda", nameZh: "越障瑜伽", quality: "淬鍊", essence: "個性倔強、遇強則強，越早建立情緒冷卻與風控機制越能大器晚成。" },
  { index: 7, sanskrit: "Sukarma", nameZh: "善業瑜伽", quality: "大吉", essence: "做事講究正道與品質，容易靠口碑與專業信譽獲得長久回報。" },
  { index: 8, sanskrit: "Dhriti", nameZh: "定力瑜伽", quality: "平穩", essence: "沉穩有耐心，能守得住寂寞並把複雜事務做成長期穩定資產。" },
  { index: 9, sanskrit: "Shula", nameZh: "鋒芒瑜伽", quality: "淬鍊", essence: "思維銳利直指核心，忌言詞過衝，將鋒芒用在專業破局最為出彩。" },
  { index: 10, sanskrit: "Ganda", nameZh: "結點瑜伽", quality: "淬鍊", essence: "人生常遇結構性轉折點，重大決策前多留 48 小時複核可大幅避坑。" },
  { index: 11, sanskrit: "Vriddhi", nameZh: "增長瑜伽", quality: "大吉", essence: "具備滾雪球式的成長慣性，隨年齡與資歷增長，視野與資產同步擴張。" },
  { index: 12, sanskrit: "Dhruva", nameZh: "恆固瑜伽", quality: "大吉", essence: "意志堅定、不易動搖，最適合深耕單一賽道建立難以取代的護城河。" },
  { index: 13, sanskrit: "Vyaghata", nameZh: "撞擊瑜伽", quality: "淬鍊", essence: "敢衝敢撞、改革能量強，留意團隊溝通節奏以免單打獨鬥過勞。" },
  { index: 14, sanskrit: "Harshana", nameZh: "喜悅瑜伽", quality: "大吉", essence: "思維敏捷、幽默樂觀，擅長化解僵局並用正向感染力打開市場。" },
  { index: 15, sanskrit: "Vajra", nameZh: "金剛瑜伽", quality: "平穩", essence: "抗壓骨氣如金剛，面對風浪能保持冷靜決策，適合高壓領導崗位。" },
  { index: 16, sanskrit: "Siddhi", nameZh: "成就瑜伽", quality: "大吉", essence: "實作悟性高、學一通三，容易在專業領域達到標竿級成就。" },
  { index: 17, sanskrit: "Vyatipata", nameZh: "異變瑜伽", quality: "淬鍊", essence: "不按牌理出牌的破框體質，保持財務備援與彈性即可化變局為奇襲。" },
  { index: 18, sanskrit: "Variyan", nameZh: "豐裕瑜伽", quality: "大吉", essence: "懂得享受也懂得創造價值，易在美學、顧問與高端服務業獲得豐收。" },
  { index: 19, sanskrit: "Parigha", nameZh: "門閂瑜伽", quality: "淬鍊", essence: "起步常遇門檻與考驗，一旦掌握規則鑰匙便能反客為主掌控全局。" },
  { index: 20, sanskrit: "Shiva", nameZh: "吉祥瑜伽", quality: "大吉", essence: "心境清朗、具智慧與同理心，容易在關鍵時刻做出正確的長遠選擇。" },
  { index: 21, sanskrit: "Siddha", nameZh: "圓熟瑜伽", quality: "大吉", essence: "天生帶實戰完成度，善於把零散點子收斂成可交付、可變現的成品。" },
  { index: 22, sanskrit: "Sadhya", nameZh: "達道瑜伽", quality: "大吉", essence: "執行有章法、重紀律，懂得借力使力與善用工具放大產出。" },
  { index: 23, sanskrit: "Shubha", nameZh: "吉善瑜伽", quality: "大吉", essence: "氣質溫潤端正，易得公眾好感與合作信任，利於長期品牌積累。" },
  { index: 24, sanskrit: "Shukla", nameZh: "明淨瑜伽", quality: "大吉", essence: "思緒清明、表達力佳，適合教育、媒體、研究與高透明度商業模式。" },
  { index: 25, sanskrit: "Brahma", nameZh: "梵智瑜伽", quality: "大吉", essence: "具哲思與大局觀，擅長跨領域整合並看清產業未來三到五年的趨勢。" },
  { index: 26, sanskrit: "Indra", nameZh: "帝釋瑜伽", quality: "大吉", essence: "天生具領導格局與資源號召力，適合領軍開拓或擔任核心決策者。" },
  { index: 27, sanskrit: "Vaidhriti", nameZh: "獨立瑜伽", quality: "淬鍊", essence: "思維極度獨立、不喜受制於人，建立自主可控的專業技能最能安心致富。" },
];

/** D9 Navamsha (九分盤) 12 Signs — Inner Maturity, Marriage & Dharma */
export const VEDIC_NAVAMSHA_12_DB: VedicNavamshaSignCanon[] = [
  { signIndex: 0, signZh: "恆星牡羊 D9", sanskrit: "Mesha", dharmaTheme: "中年後愈敢開創新局，以行動力與開拓精神建立自主舞台。", relationshipStyle: "重視坦率直球與並肩衝刺的伴侶感，忌冷戰猜忌。" },
  { signIndex: 1, signZh: "恆星金牛 D9", sanskrit: "Vrishabha", dharmaTheme: "後半生重視資產根基、感官美學與可傳承的穩健事業。", relationshipStyle: "追求長久安穩、生活默契與實質承諾，越相處越深情。" },
  { signIndex: 2, signZh: "恆星雙子 D9", sanskrit: "Mithuna", dharmaTheme: "靈魂渴望終身學習、跨界寫作、諮詢與多元資訊交流。", relationshipStyle: "心智同頻與幽默對話是感情保鮮的核心關鍵。" },
  { signIndex: 3, signZh: "恆星巨蟹 D9", sanskrit: "Karka", dharmaTheme: "內在以守護家族、滋養社群與情緒洞察作為核心天命。", relationshipStyle: "重歸屬感與情感安全網，需要溫柔且守信的伴侶。" },
  { signIndex: 4, signZh: "恆星獅子 D9", sanskrit: "Simha", dharmaTheme: "35 歲後逐步走向主導與發光位置，以個人品牌與格局服人。", relationshipStyle: "重視彼此尊重與欣賞，喜歡大方真誠的關係互動。" },
  { signIndex: 5, signZh: "恆星處女 D9", sanskrit: "Kanya", dharmaTheme: "透過精微工藝、系統優化與務實服務達成內在圓滿。", relationshipStyle: "以日常照顧與解決實際問題表達愛意，重視生活秩序。" },
  { signIndex: 6, signZh: "恆星天秤 D9", sanskrit: "Tula", dharmaTheme: "天命在於平衡多方利益、促成高端合作與創造和諧美感。", relationshipStyle: "天生重平等夥伴關係，擅長在協商中經營長久默契。" },
  { signIndex: 7, signZh: "恆星天蠍 D9", sanskrit: "Vrishchika", dharmaTheme: "越歷經深層轉化越顯洞察威力，利研究、投資、心理與玄學。", relationshipStyle: "追求靈魂級忠誠與深度信任，寧缺勿濫。" },
  { signIndex: 8, signZh: "恆星射手 D9", sanskrit: "Dhanu", dharmaTheme: "中年後格局走向遠方、教學傳承、哲學與跨文化視野。", relationshipStyle: "需要價值觀一致且互相給予成長空間的旅伴型關係。" },
  { signIndex: 9, signZh: "恆星摩羯 D9", sanskrit: "Makara", dharmaTheme: "典型大器晚成型，靠時間複利與專業權威築起厚實基業。", relationshipStyle: "慢熱卻極度扛責，行動兌現遠勝甜言蜜語。" },
  { signIndex: 10, signZh: "恆星水瓶 D9", sanskrit: "Kumbha", dharmaTheme: "內心關懷群體演進與前瞻創新，適合科技、社群與制度革新。", relationshipStyle: "重視思想獨立與朋友般的輕鬆默契，忌過度控制。" },
  { signIndex: 11, signZh: "恆星雙魚 D9", sanskrit: "Meena", dharmaTheme: "靈性覺察、藝術直覺與慈悲智慧隨歲月愈發圓融。", relationshipStyle: "渴望無條件的理解與精神共鳴，需留意設好現實邊界。" },
];

/** Sade Sati (土星七年半過境本命恆星月座) 4 Phases */
export const VEDIC_SADE_SATI_PHASES_DB: Record<VedicSadeSatiCanon["phase"], VedicSadeSatiCanon> = {
  rising: {
    phase: "rising",
    labelZh: "Sade Sati 啟程期（第 12 宮・前 2.5 年）",
    severity: "轉折調整",
    summary: "流年恆星土星進入本命月亮前一宮，屬於「結構盤點與暗處蓄力」階段，提醒你清理低效支出與舊習慣。",
    strategy: "保留現金流安全墊、縮減無效社交，把時間投資在可長期累積的核心專業與健康作息。",
  },
  peak: {
    phase: "peak",
    labelZh: "Sade Sati 峰頂淬鍊期（第 1 宮・中 2.5 年）",
    severity: "高壓淬鍊",
    summary: "流年恆星土星正壓本命恆星月座，是七年半中最具鍛造力的「轉大人期」：壓力雖重，卻能淬煉出未來十年最硬的實力與身分定位。",
    strategy: "切忌衝動賭局與情緒化決策；拆解目標、穩紮穩打、主動承擔高價值責任，過關後格局將明顯升階。",
  },
  setting: {
    phase: "setting",
    labelZh: "Sade Sati 收尾沉澱期（第 2 宮・後 2.5 年）",
    severity: "轉折調整",
    summary: "流年恆星土星移入本命月亮後一宮，外在壓力開始緩解，重點轉向財務結構整頓、家庭責任與成果收斂。",
    strategy: "盤點過去五年的收穫與教訓，建立穩健儲蓄與資產配置，為即將到來的順行擴張期做好起跑準備。",
  },
  clear: {
    phase: "clear",
    labelZh: "非 Sade Sati 週期（順行無壓期）",
    severity: "順行無壓",
    summary: "流年恆星土星未壓迫本命恆星月座前後三宮，心理承壓相對輕盈，適合主動布局、拓展合作與放大既有優勢。",
    strategy: "趁土星無直接月座壓力的順風期，積極推進關鍵專案並建立長期護城河。",
  },
};

/**
 * Compute D9 Navamsha sign index (0..11) from Sidereal longitude (0..360°).
 * Classical Parashara rule:
 * - Fire signs (0,4,8) start counting from Aries (0)
 * - Earth signs (1,5,9) start from Capricorn (9)
 * - Air signs (2,6,10) start from Libra (6)
 * - Water signs (3,7,11) start from Cancer (3)
 */
export function computeNavamshaSignIndex(siderealDeg: number): number {
  const norm = ((siderealDeg % 360) + 360) % 360;
  const rashi = Math.floor(norm / 30); // 0..11
  const padaInSign = Math.min(8, Math.floor((norm % 30) / (30 / 9))); // 0..8
  const startByElement = [0, 9, 6, 3][rashi % 4];
  return (startByElement + padaInSign) % 12;
}

/**
 * Deterministic Vedic Panchangam (Tithi + Nitya Yoga), D9 Navamsha Moon & Sade Sati calculator.
 */
export function computeVedicPanchangAndD9(params: {
  tropicalSunDeg: number;
  tropicalMoonDeg: number;
  ayanamsa: number;
  transitTropicalSaturnDeg?: number;
  transitAyanamsa?: number;
}): {
  tithi: VedicTithiCanon;
  yoga: VedicYogaCanon;
  navamshaMoon: VedicNavamshaSignCanon;
  sadeSati: VedicSadeSatiCanon;
  dasamsaSun: VedicDasamsaSignCanon;
  karana: VedicKaranaCanon;
} {
  const norm = (d: number) => ((d % 360) + 360) % 360;
  const siderealSun = norm(params.tropicalSunDeg - params.ayanamsa);
  const siderealMoon = norm(params.tropicalMoonDeg - params.ayanamsa);

  // 1. Tithi = floor(((Moon - Sun) mod 360) / 12) + 1  (1..30)
  const diffMoonSun = norm(params.tropicalMoonDeg - params.tropicalSunDeg);
  const tithiIdx = Math.min(29, Math.floor(diffMoonSun / 12));
  const tithi = VEDIC_TITHI_30_DB[tithiIdx] || VEDIC_TITHI_30_DB[0];

  // 2. Nitya Yoga = floor(((SiderealSun + SiderealMoon) mod 360) / (360/27)) + 1 (1..27)
  const sumSunMoon = norm(siderealSun + siderealMoon);
  const yogaIdx = Math.min(26, Math.floor(sumSunMoon / (360 / 27)));
  const yoga = VEDIC_YOGA_27_DB[yogaIdx] || VEDIC_YOGA_27_DB[0];

  // 3. D9 Navamsha Moon Sign
  const d9SignIdx = computeNavamshaSignIndex(siderealMoon);
  const navamshaMoon = VEDIC_NAVAMSHA_12_DB[d9SignIdx] || VEDIC_NAVAMSHA_12_DB[0];

  // 4. Sade Sati (Live Sidereal Saturn Rashi relative to Natal Sidereal Moon Rashi)
  let phase: VedicSadeSatiCanon["phase"] = "clear";
  if (typeof params.transitTropicalSaturnDeg === "number") {
    const siderealSaturn = norm(params.transitTropicalSaturnDeg - (params.transitAyanamsa ?? params.ayanamsa));
    const moonRashi = Math.floor(siderealMoon / 30);
    const saturnRashi = Math.floor(siderealSaturn / 30);
    const rel = (saturnRashi - moonRashi + 12) % 12;
    if (rel === 11) phase = "rising";
    else if (rel === 0) phase = "peak";
    else if (rel === 1) phase = "setting";
  }

  const d10SunIdx = computeDasamsaSignIndex(siderealSun);
  const dasamsaSun = VEDIC_DASAMSA_12_DB[d10SunIdx] || VEDIC_DASAMSA_12_DB[0];
  const karana = computeVedicKarana(diffMoonSun);

  return {
    tithi,
    yoga,
    navamshaMoon,
    sadeSati: VEDIC_SADE_SATI_PHASES_DB[phase],
    dasamsaSun,
    karana,
  };
}
export interface VedicDasamsaSignCanon {
  d10SignIndex: number;
  signZh: string;
  sanskrit: string;
  careerArchetype: string;
  executiveGuide: string;
  classicalBasis: string;
}

export interface VedicKaranaCanon {
  nameZh: string;
  sanskrit: string;
  category: "可動半月日（Chara）" | "固定半月日（Sthira）";
  deity: string;
  quality: "大吉" | "吉" | "中性" | "慎行";
  plainGuide: string;
}

/**
 * 印度吠陀占星 D10 十分盤（Dasamsa）十二星座事業成就典籍庫
 * 參照開源專案 northtara/jyotishganit 與 VedAstro/VedAstro（★693），依《Brihat Parashara Hora Shastra》第 6 章法則精算。
 */
export const VEDIC_DASAMSA_12_DB: VedicDasamsaSignCanon[] = [
  { d10SignIndex: 0, signZh: "牡羊座", sanskrit: "Mesha", careerArchetype: "開荒拓局・獨立領航", executiveGuide: "適合開創型事業、從零到一的新品線、創業主理或高自主權專案負責人。", classicalBasis: "《BPHS・Dasamsa》火星主宰 D10：事業貴在果斷開局與獨立擔當。" },
  { d10SignIndex: 1, signZh: "金牛座", sanskrit: "Vrishabha", careerArchetype: "實業資產・美學變現", executiveGuide: "擅長打造高質感品牌、財務資產管理、實體供應鏈與長線穩定現金流。", classicalBasis: "《BPHS・Dasamsa》金星主宰 D10：事業以品味累積與實質財富見長。" },
  { d10SignIndex: 2, signZh: "雙子座", sanskrit: "Mithuna", careerArchetype: "資訊樞紐・跨域溝通", executiveGuide: "適合媒體內容、商業談判、顧問教學、科技產品與多邊資源撮合。", classicalBasis: "《BPHS・Dasamsa》水星主宰 D10：事業勝在語言、資訊整合與彈性應變。" },
  { d10SignIndex: 3, signZh: "巨蟹座", sanskrit: "Karka", careerArchetype: "群眾口碑・滋養照護", executiveGuide: "適合社群經營、健康照護、餐飲旅宿、空間美學或高黏著度會員服務。", classicalBasis: "《BPHS・Dasamsa》月亮主宰 D10：事業重心在人心共鳴與群眾信任。" },
  { d10SignIndex: 4, signZh: "獅子座", sanskrit: "Simha", careerArchetype: "公眾領袖・權威舞台", executiveGuide: "具備天然台前領導力，適合高階管理、品牌代言、公眾演說與獨立編輯。", classicalBasis: "《BPHS・Dasamsa》太陽主宰 D10：事業以名望、主導權與舞台影響力顯貴。" },
  { d10SignIndex: 5, signZh: "處女座", sanskrit: "Kanya", careerArchetype: "精密系統・專業工藝", executiveGuide: "適合數據分析、工程研發、法務稽核、醫療精準服務與流程優化專家。", classicalBasis: "《BPHS・Dasamsa》水星土象 D10：事業靠細節精準度與不可替代的硬核技能立身。" },
  { d10SignIndex: 6, signZh: "天秤座", sanskrit: "Tula", careerArchetype: "商務聯盟・平衡外交", executiveGuide: "適合合夥經營、商務拓展、公關協調、設計美學與高階客戶關係維護。", classicalBasis: "《BPHS・Dasamsa》金星風象 D10：事業藉平等合作、談判美學與口碑擴張。" },
  { d10SignIndex: 7, signZh: "天蠍座", sanskrit: "Vrishchika", careerArchetype: "深度轉化・危機破局", executiveGuide: "擅長重整難題、投資研究、心理洞察、資安風控或幕後關鍵策略操盤。", classicalBasis: "《BPHS・Dasamsa》火星水象 D10：事業長於洞察底層真相與逆勢翻盤。" },
  { d10SignIndex: 8, signZh: "射手座", sanskrit: "Dhanu", careerArchetype: "跨境遠見・知識傳道", executiveGuide: "適合國際市場、高等教育、出版顧問、策略規劃與理念型品牌輸出。", classicalBasis: "《BPHS・Dasamsa》木星主宰 D10：事業依託格局視野、師承口碑與長遠願景。" },
  { d10SignIndex: 9, signZh: "摩羯座", sanskrit: "Makara", careerArchetype: "制度建築・長線權威", executiveGuide: "適合大型組織治理、基礎建設、金融風控與需要十年磨一劍的權威專業。", classicalBasis: "《BPHS・Dasamsa》土星土象 D10：事業大器晚成，以紀律與結構累積不可撼動地位。" },
  { d10SignIndex: 10, signZh: "水瓶座", sanskrit: "Kumbha", careerArchetype: "前衛創新・社群網絡", executiveGuide: "適合科技創新、平台生態、開源社群、未來趨勢研究與跨界商業模式設計。", classicalBasis: "《BPHS・Dasamsa》土星風象 D10：事業貴在跳脫舊框架並連結大規模同頻網絡。" },
  { d10SignIndex: 11, signZh: "雙魚座", sanskrit: "Meena", careerArchetype: "靈感創作・身心療癒", executiveGuide: "適合藝術創作、影像敘事、身心靈輔導、品牌故事與高同理心服務業。", classicalBasis: "《BPHS・Dasamsa》木星水象 D10：事業透過靈感、慈悲洞察與無形美感創造價值。" },
];

/**
 * 印度吠陀 Panchanga 第五要素：11 半月日（Karana，每半個 Tithi = 6° 日月距）
 */
export const VEDIC_KARANA_11_DB: Record<string, VedicKaranaCanon> = {
  Bava: { nameZh: "生發半月日（Bava）", sanskrit: "Bava", category: "可動半月日（Chara）", deity: "因陀羅 Indra", quality: "大吉", plainGuide: "利於開展新計畫、簽約啟動與長線布局，執行力穩健。" },
  Balava: { nameZh: "健行半月日（Balava）", sanskrit: "Balava", category: "可動半月日（Chara）", deity: "梵天 Brahma", quality: "大吉", plainGuide: "適合進修學習、拜訪貴人、公益合作與建立正面口碑。" },
  Kaulava: { nameZh: "親睦半月日（Kaulava）", sanskrit: "Kaulava", category: "可動半月日（Chara）", deity: "密特拉 Mitra", quality: "吉", plainGuide: "利於商務結盟、情感升溫、團隊聚會與促成雙方共識。" },
  Taitila: { nameZh: "穩固半月日（Taitila）", sanskrit: "Taitila", category: "可動半月日（Chara）", deity: "阿底提 Aditi", quality: "吉", plainGuide: "適合處理房產、基礎設施、長期儲蓄與制度化建置。" },
  Gara: { nameZh: "耕作半月日（Gara）", sanskrit: "Gara", category: "可動半月日（Chara）", deity: "大地女神 Vasudha", quality: "中性", plainGuide: "重在務實耕耘與日常交付，一步一腳印最能看見成果。" },
  Vanija: { nameZh: "商貿半月日（Vanija）", sanskrit: "Vanija", category: "可動半月日（Chara）", deity: "吉祥天女 Lakshmi", quality: "大吉", plainGuide: "極利商業交易、報價談判、行銷推廣與資金周轉。" },
  Vishti: { nameZh: "謹守半月日（Vishti / Bhadra）", sanskrit: "Vishti", category: "可動半月日（Chara）", deity: "閻摩 Yama", quality: "慎行", plainGuide: "古典曆法視為停看聽時段，宜清理舊務、校對合約，避免倉促大額啟動。" },
  Shakuni: { nameZh: "飛鳥半月日（Shakuni）", sanskrit: "Shakuni", category: "固定半月日（Sthira）", deity: "卡莉 Kali", quality: "中性", plainGuide: "適合深度調研、身心調養與幕後策略檢視。" },
  Chatushpada: { nameZh: "四足半月日（Chatushpada）", sanskrit: "Chatushpada", category: "固定半月日（Sthira）", deity: "濕婆 Rudra", quality: "中性", plainGuide: "宜照顧家庭長輩、整理資產底盤與收斂外務。" },
  Naga: { nameZh: "龍蛇半月日（Naga）", sanskrit: "Naga", category: "固定半月日（Sthira）", deity: "那伽 Naga", quality: "慎行", plainGuide: "直覺敏銳但易起情緒暗湧，宜低調專注、避免捲入無謂口舌。" },
  Kimstughna: { nameZh: "破曉半月日（Kimstughna）", sanskrit: "Kimstughna", category: "固定半月日（Sthira）", deity: "風神 Vayu", quality: "吉", plainGuide: "新月初始之氣，利於靜心立願、重整目標與展開全新週期。" },
};

/**
 * Compute D10 Dasamsa sign index (0..11) from Sidereal longitude (0..360°).
 * Classical Parashara BPHS rule:
 * - Odd signs (0,2,4,6,8,10): count 10 parts (3° each) starting from the same sign
 * - Even signs (1,3,5,7,9,11): count 10 parts (3° each) starting from the 9th sign from it ((rashi + 8) % 12)
 */
export function computeDasamsaSignIndex(siderealDeg: number): number {
  const norm = ((siderealDeg % 360) + 360) % 360;
  const rashi = Math.floor(norm / 30);
  const part = Math.min(9, Math.floor((norm % 30) / 3));
  const start = rashi % 2 === 0 ? rashi : (rashi + 8) % 12;
  return (start + part) % 12;
}

/**
 * Compute exact Vedic Karana (1..60 half-tithi cycle mapped to 11 Karanas).
 */
export function computeVedicKarana(diffMoonSunDeg: number): VedicKaranaCanon {
  const norm = ((diffMoonSunDeg % 360) + 360) % 360;
  const halfTithi = Math.min(59, Math.floor(norm / 6)) + 1; // 1..60
  if (halfTithi === 1) return VEDIC_KARANA_11_DB.Kimstughna;
  if (halfTithi === 58) return VEDIC_KARANA_11_DB.Shakuni;
  if (halfTithi === 59) return VEDIC_KARANA_11_DB.Chatushpada;
  if (halfTithi === 60) return VEDIC_KARANA_11_DB.Naga;
  const movable = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti"];
  const key = movable[(halfTithi - 2) % 7];
  return VEDIC_KARANA_11_DB[key];
}
