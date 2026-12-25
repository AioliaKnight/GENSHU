/**
 * 西洋古典占星三巨著核心原典庫：
 * - Vettius Valens《Anthologies（選集）》：晝夜星盤（Sect）與黃道釋放（Zodiacal Releasing）
 * - Claudius Ptolemy《Tetrabiblos（四書）》：四氣質（Four Temperaments）與本命氣質基調
 * - Guido Bonatti《Liber Astronomiae（天文之書・146 條考量）》：行星實戰狀態（日心核／焦傷／互容／受圍）
 */

export interface ValensBonattiCanon {
  ruleId: string;
  author: "Vettius Valens" | "Claudius Ptolemy" | "Guido Bonatti";
  sourceWork: string;
  category: "晝夜星盤" | "行星狀態" | "四氣質" | "黃道釋放";
  title: string;
  classicalPrinciple: string;
  vernacularMeaning: string;
  modernAction: string;
}

export const VALENS_BONATTI_18_CANONS: readonly ValensBonattiCanon[] = [
  // 1. Vettius Valens — Sect (晝夜星盤)
  {
    ruleId: "VB-01",
    author: "Vettius Valens",
    sourceWork: "《Anthologies》Book II",
    category: "晝夜星盤",
    title: "晝生盤主光（Diurnal Sect）",
    classicalPrinciple: "太陽居地平線之上為晝生盤，木星為最得時大吉星、土星轉為建設性紀律之師，火星則較易過燥。",
    vernacularMeaning: "白天出生者擅長透過清晰目標、長期結構與公開舞台建立成就，耐力與規劃力是最大底氣。",
    modernAction: "多借重木星代表的遠見與土星代表的紀律流程，遇急躁衝動（火星）時先冷靜三分鐘再回應。",
  },
  {
    ruleId: "VB-02",
    author: "Vettius Valens",
    sourceWork: "《Anthologies》Book II",
    category: "晝夜星盤",
    title: "夜生盤主光（Nocturnal Sect）",
    classicalPrinciple: "太陽居地平線之下為夜生盤，金星為最得時大吉星、火星轉為俐落果決行動力，土星壓力較需柔化。",
    vernacularMeaning: "夜晚出生者直覺與共鳴力極強，靠美感關係、靈活切入與直覺魄力往往比死守教條更快成功。",
    modernAction: "信任金星帶來的人際品味與火星的果斷執行，遇到過度自我苛責（土星）時記得適度放鬆。",
  },
  // 2. Guido Bonatti — Planetary Conditions (行星實戰狀態)
  {
    ruleId: "VB-03",
    author: "Guido Bonatti",
    sourceWork: "《Liber Astronomiae》146 Considerations",
    category: "行星狀態",
    title: "日心核（Cazimi · 距日 17 角分內）",
    classicalPrinciple: "行星坐落太陽核心之內猶如御前賜座，不僅免於焦傷，反得皇權加持、能量倍增。",
    vernacularMeaning: "該行星所掌管的天賦高度純粹且自帶聚光燈效應，能直擊問題核心。",
    modernAction: "把這顆行星對應的領域視為你的人生王牌，大方放到主戰場發揮。",
  },
  {
    ruleId: "VB-04",
    author: "Guido Bonatti",
    sourceWork: "《Liber Astronomiae》146 Considerations",
    category: "行星狀態",
    title: "焦傷（Combust · 距日 8.5 度內）",
    classicalPrinciple: "行星迫近太陽強光之下，外顯能見度受抑，能量轉向高度主觀或幕後燃燒。",
    vernacularMeaning: "容易在該領域投入極深卻覺得外界沒看見，或因過度認同自我觀點而忽略盲點。",
    modernAction: "為該領域建立客觀外部反饋機制，避免悶頭苦幹卻未對外溝通成果。",
  },
  {
    ruleId: "VB-05",
    author: "Guido Bonatti",
    sourceWork: "《Liber Astronomiae》146 Considerations",
    category: "行星狀態",
    title: "隱曜光束下（Under the Beams · 距日 15 度內）",
    classicalPrinciple: "行星隱於太陽餘暉之中，事宜靜養醞釀、幕後籌備，待出離光束後方宜公開亮相。",
    vernacularMeaning: "適合先在低調環境打磨實力與策略，尚未到高調宣戰的時機。",
    modernAction: "善用低調期累積籌碼與作品，等時機成熟一次驚豔全場。",
  },
  {
    ruleId: "VB-06",
    author: "Guido Bonatti",
    sourceWork: "《Liber Astronomiae》146 Considerations",
    category: "行星狀態",
    title: "得時得地（Hayz / Halab）",
    classicalPrinciple: "晝星晝生居地平線上且落陽性星座，或夜星夜生居地平線上／下得位，主順遂得力、事半功倍。",
    vernacularMeaning: "性格表現與環境期待高度契合，做自己就能自然獲得資源與認可。",
    modernAction: "順著最不費力的天賦路徑前進，無須刻意模仿他人風格。",
  },
  {
    ruleId: "VB-07",
    author: "Guido Bonatti",
    sourceWork: "《Liber Astronomiae》146 Considerations",
    category: "行星狀態",
    title: "互容接納（Mutual Reception）",
    classicalPrinciple: "兩行星互居對方廟旺星座，猶如互為賓主、彼此援手，能化險為夷、補齊結構短板。",
    vernacularMeaning: "即使單一條件看似受限，也能透過跨領域合作或角色互換找到絕佳解方。",
    modernAction: "卡關時別只盯著單一出口，善用人脈交換與跨界資源互換即可柳暗花明。",
  },
  {
    ruleId: "VB-08",
    author: "Guido Bonatti",
    sourceWork: "《Liber Astronomiae》146 Considerations",
    category: "行星狀態",
    title: "行星逆行回溯（Retrograde Reflection）",
    classicalPrinciple: "行星視運動逆行，主進程折返、覆盤重修與內化深化，利舊案重啟而不利盲目急推。",
    vernacularMeaning: "在該議題上你習慣先反覆消化、二次驗證，看似慢半拍卻往往比別人更紮實。",
    modernAction: "把「回頭檢視與優化舊專案」當作核心競爭力，絕不被外界倉促節奏逼著拍板。",
  },
  {
    ruleId: "VB-09",
    author: "Guido Bonatti",
    sourceWork: "《Liber Astronomiae》146 Considerations",
    category: "行星狀態",
    title: "凶星夾輔（Besiegement / 夾制）",
    classicalPrinciple: "行星前後緊鄰火土兩煞且無吉星解救，象徵資源受掣肘或時間壓力緊繃。",
    vernacularMeaning: "容易在推進計畫時同時面對預算緊縮與期限逼近，需要精準拆解優先級。",
    modernAction: "遇到多方夾擊時果斷砍掉次要功能，集中火力先交付最小可行版本。",
  },
  // 3. Claudius Ptolemy — Four Temperaments (四氣質)
  {
    ruleId: "VB-10",
    author: "Claudius Ptolemy",
    sourceWork: "《Tetrabiblos》Book III",
    category: "四氣質",
    title: "熱燥膽汁質（Choleric · 火象主導）",
    classicalPrinciple: "熱而燥者性疾直果決、志向高遠、啟動迅速，宜以潤澤耐心調衡之。",
    vernacularMeaning: "行動力與開創魄力一流，敢衝敢扛，但偶爾容易因急於見效而忽略收尾細節。",
    modernAction: "把你強大的點火能力用在啟動關鍵突破，收尾與品管則搭配檢查清單或細心搭檔。",
  },
  {
    ruleId: "VB-11",
    author: "Claudius Ptolemy",
    sourceWork: "《Tetrabiblos》Book III",
    category: "四氣質",
    title: "熱濕多血質（Sanguine · 風象主導）",
    classicalPrinciple: "熱而濕者性明快善交、思維流轉、好奇多才，宜以專注定力收束之。",
    vernacularMeaning: "溝通感染力強、人脈與靈感源源不絕，最怕同時開太多戰線而分散成果。",
    modernAction: "善用你的語言與串聯優勢，每週固定收斂出三件必完成的核心產出。",
  },
  {
    ruleId: "VB-12",
    author: "Claudius Ptolemy",
    sourceWork: "《Tetrabiblos》Book III",
    category: "四氣質",
    title: "冷燥憂鬱質（Melancholic · 土象主導）",
    classicalPrinciple: "冷而燥者性深沉審慎、重事實證據與長期架構，宜以彈性樂觀舒緩之。",
    vernacularMeaning: "邏輯嚴密、抗壓穩重、極重視品質與承諾，偶爾容易因過度擔憂而延遲出手。",
    modernAction: "允許自己以 80 分先上線迭代，別讓完美主義拖住原本極具勝算的計畫。",
  },
  {
    ruleId: "VB-13",
    author: "Claudius Ptolemy",
    sourceWork: "《Tetrabiblos》Book III",
    category: "四氣質",
    title: "冷濕黏液質（Phlegmatic · 水象主導）",
    classicalPrinciple: "冷而濕者性溫潤共情、包容力強、善察潛流，宜以明確界線與節奏提振之。",
    vernacularMeaning: "同理心與直覺極其敏銳，能安撫人心並看見潛在情緒動態，需防範過度吸收他人壓力。",
    modernAction: "保護自己的獨處回充時間，在替人著想之前先明確說出自身底線與需求。",
  },
  // 4. Vettius Valens — Zodiacal Releasing (黃道釋放法)
  {
    ruleId: "VB-14",
    author: "Vettius Valens",
    sourceWork: "《Anthologies》Book IV",
    category: "黃道釋放",
    title: "精神點釋放・高峰期（Peak Period）",
    classicalPrinciple: "黃道釋放行至精神點（Lot of Spirit）之四軸角宮（1/4/7/10），主事業能見度與人生主線顯化高峰。",
    vernacularMeaning: "這段時期是人生作品被看見、職涯定位大幅躍升的關鍵黃金窗。",
    modernAction: "主動承擔核心角色與公開代表作，別在能見度最高的年份選擇過度低調。",
  },
  {
    ruleId: "VB-15",
    author: "Vettius Valens",
    sourceWork: "《Anthologies》Book IV",
    category: "黃道釋放",
    title: "解結轉折點（Loosing of the Bond · LB）",
    classicalPrinciple: "長週期行滿十七年轉入對宮，主舊章節正式鬆綁、方向大轉折與全新階段開啟。",
    vernacularMeaning: "象徵長期綁定的舊模式即將告一段落，常伴隨轉職、搬遷、身份轉換或理念重生。",
    modernAction: "把這個轉折視為升級換軌的自然節點，大方告別不再適合自己的舊框架。",
  },
  {
    ruleId: "VB-16",
    author: "Vettius Valens",
    sourceWork: "《Anthologies》Book IV",
    category: "黃道釋放",
    title: "預演期（Pre-Peak Foreshadowing）",
    classicalPrinciple: "進入高峰角宮前之果宮或續宮階段，主前兆浮現、人脈伏筆與能力預演。",
    vernacularMeaning: "雖然大爆發尚未完全到來，但你現在播下的合作種子與練習正是下一階段的跳板。",
    modernAction: "認真對待此刻出現的小型試點與新朋友，它們往往是未來兩年大局的序幕。",
  },
  {
    ruleId: "VB-17",
    author: "Vettius Valens",
    sourceWork: "《Anthologies》Book IV",
    category: "黃道釋放",
    title: "福點釋放・物質資源週期（Lot of Fortune ZR）",
    classicalPrinciple: "以福點起運觀察身體節律、財務流動與環境順逆，與精神點雙軌互參。",
    vernacularMeaning: "精神點看你「主動想做的志業」，福點看環境「順手推給你的資源與機遇」。",
    modernAction: "順風期擴大儲備與健康管理，平緩期專注優化日常作息與現金流結構。",
  },
  {
    ruleId: "VB-18",
    author: "Vettius Valens",
    sourceWork: "《Anthologies》Book IV",
    category: "黃道釋放",
    title: "歲運主星與釋放雙軸印證（Chronocrator Sync）",
    classicalPrinciple: "當小限年主星（Annual Profection Lord）與黃道釋放主星重疊或成吉相，事件觸發最為鮮明。",
    vernacularMeaning: "兩套古典時間計時器指向同一顆行星時，代表該年主題高度聚焦、機會一目了然。",
    modernAction: "鎖定該主星掌管的宮位主題全力深耕，這一年集中火力比分散嘗試有效數倍。",
  },
];

const FIRE_SIGNS = new Set(["牡羊座", "獅子座", "射手座", "Aries", "Leo", "Sagittarius"]);
const EARTH_SIGNS = new Set(["金牛座", "處女座", "摩羯座", "Taurus", "Virgo", "Capricorn"]);
const AIR_SIGNS = new Set(["雙子座", "天秤座", "水瓶座", "Gemini", "Libra", "Aquarius"]);

export function matchValensBonattiCanons(
  isDayChart: boolean,
  sunSign: string,
  hasRetrograde: boolean
): readonly ValensBonattiCanon[] {
  const sectCanon = VALENS_BONATTI_18_CANONS[isDayChart ? 0 : 1];
  const tempId = FIRE_SIGNS.has(sunSign)
    ? "VB-10"
    : AIR_SIGNS.has(sunSign)
      ? "VB-11"
      : EARTH_SIGNS.has(sunSign)
        ? "VB-12"
        : "VB-13";
  const tempCanon = VALENS_BONATTI_18_CANONS.find((c) => c.ruleId === tempId) ?? VALENS_BONATTI_18_CANONS[9];
  const condCanon = VALENS_BONATTI_18_CANONS.find((c) => c.ruleId === (hasRetrograde ? "VB-08" : "VB-06")) ?? VALENS_BONATTI_18_CANONS[5];
  const zrCanon = VALENS_BONATTI_18_CANONS.find((c) => c.ruleId === "VB-18") ?? VALENS_BONATTI_18_CANONS[17];
  return [sectCanon, tempCanon, condCanon, zrCanon];
}

export interface AgrippaPlanetaryCanon {
  ruleId: string;
  planet: string;
  elementHumour: string;
  classicalNote: string;
  plainMeaning: string;
  citation: string;
}

/** 阿格里帕七曜氣質。既有 VALENS_BONATTI_18_CANONS 維持 18 條。 */
export const AGRIPPA_PLANETARY_7_DB: readonly AgrippaPlanetaryCanon[] = [
  { ruleId: "AGR-01", planet: "太陽", elementHumour: "火・生命之光", classicalNote: "Agrippa lists solar things as those which respect light, gold, and the heart of living creatures.", plainMeaning: "太陽氣質提醒你把主線放到可被看見的位置，並保護作息裡的核心時段。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 23（1651）" },
  { ruleId: "AGR-02", planet: "月亮", elementHumour: "水・潮汐節律", classicalNote: "Lunary things follow moisture, tides, and the changing face of the Moon.", plainMeaning: "月亮氣質提醒你先穩睡眠與情緒潮汐，再談遠程計畫。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 24（1651）" },
  { ruleId: "AGR-03", planet: "土星", elementHumour: "土・遲緩界線", classicalNote: "Saturnine things are earthy, weighty, slow, and contemplative.", plainMeaning: "土星氣質適合立界線與長期結構，也要避免把自己困在過重的責任裡。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 25（1651）" },
  { ruleId: "AGR-04", planet: "木星", elementHumour: "風・增長滋養", classicalNote: "Jovial things respect increase, nourishment, and temperate sweetness.", plainMeaning: "木星氣質適合擴張與教學，分享時仍要留下可回收的餘裕。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 26（1651）" },
  { ruleId: "AGR-05", planet: "火星", elementHumour: "火・熱與決斷", classicalNote: "Martial things are hot, sharp, and contentious, belonging to iron and courage.", plainMeaning: "火星氣質適合止損與開工，決斷前先確認對象，避免把力氣用在無謂衝突。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 27（1651）" },
  { ruleId: "AGR-06", planet: "金星", elementHumour: "水・和合美感", classicalNote: "Venereal things are pleasant, sociable, and belong to flowers, copper, and concord.", plainMeaning: "金星氣質適合修復關係與提升生活美感，和合仍要配清楚的承諾。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 28（1651）" },
  { ruleId: "AGR-07", planet: "水星", elementHumour: "風・言語交換", classicalNote: "Mercurial things belong to speech, writing, seeds, and nimble exchange.", plainMeaning: "水星氣質適合把複雜事講清楚、寫清楚，交換資訊時核對來源。", citation: "依據：Agrippa《Three Books of Occult Philosophy》Book I, ch. 29（1651）" },
];
