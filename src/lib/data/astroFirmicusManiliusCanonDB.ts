/**
 * GENSHU · 玄樞 — 西洋古典占星壓卷典籍庫（18 條）
 *
 * 整合三大古典占星原典：
 * 1. 費爾米庫斯（Firmicus Maternus, 4th c.）《數學八書 Mathesis》：晝夜分宗、四軸主星與行運實斷
 * 2. 托勒密（Claudius Ptolemy, 2nd c.）《四書 Tetrabiblos》：四元素氣質、行星尊貴與歲運結構
 * 3. 威廉・莉莉（William Lilly, 1647）《基督教占星 Christian Astrology》：互容接納與阻隔解救
 *
 * 每條均內建 3 組確定性白話變體（plainReadings）與覆寫／解救條件。
 * Pure TypeScript data module (zero DOM / Next.js imports).
 */

import { pickDiversifiedVariant } from "./narrativeDiversificationDB";

export interface FirmicusManiliusCanonEntry {
  ruleId: string;
  sourceBook: "《數學八書 Mathesis》" | "《四書 Tetrabiblos》" | "《基督教占星 Christian Astrology》";
  title: string;
  matchKeys: string[];
  precedenceTier: "L3 主導" | "L2 顯著" | "L1 輔助";
  originalPrinciple: string;
  mitigationCondition: string;
  plainReadings: readonly [string, string, string];
  modernPractice: string;
}

export const ASTRO_FIRMICUS_MANILIUS_18_DB: FirmicusManiliusCanonEntry[] = [
  {
    ruleId: "FM-01",
    sourceBook: "《數學八書 Mathesis》",
    title: "晝夜分宗主星（Sect Light & Benefic Hierarchy）",
    matchKeys: ["晝生", "夜生", "太陽", "月亮", "木星", "金星"],
    precedenceTier: "L3 主導",
    originalPrinciple: "晝生盤以太陽、木星、土星為正宗同黨；夜生盤以月亮、金星、火星為正宗同黨，同黨吉星助力最純。",
    mitigationCondition: "若反宗凶星落入自身廟旺宮且得吉星接納，破壞力大幅收斂轉為磨練動能。",
    plainReadings: [
      "古典占星看盤第一眼先分白天盤還是夜晚盤——白天出生者靠理性架構與長線規劃（木土）最穩，夜晚出生者靠敏銳直覺與人際共鳴（金月）最順手。",
      "同樣是土星或火星的壓力，落進與你出生晝夜同頻的陣營時，往往呈現為「有回報的專業紀律」，而非無謂內耗。",
      "順著自己的晝夜主星氣質設計工作節奏，比硬抄別人的成功模板省力得多。",
    ],
    modernPractice: "白天盤優先強化制度與長線佈局，夜晚盤善用直覺審美與深度關係連結。",
  },
  {
    ruleId: "FM-02",
    sourceBook: "《數學八書 Mathesis》",
    title: "四軸角宮主導權（Angular Houses 1/4/7/10）",
    matchKeys: ["角宮", "上昇", "天頂", "第一宮", "第十宮"],
    precedenceTier: "L3 主導",
    originalPrinciple: "行星落於上昇、天底、下降、天頂四軸角宮者，顯化最直接有力，決定一生最鮮明的現實主場。",
    mitigationCondition: "若角宮星同時受對分或四分刑克，則代表高能見度伴隨高責任檢驗。",
    plainReadings: [
      "落在四軸角宮的行星就像舞台正中央的主角——無論你多低調，人生的重要成就與關鍵課題都會反覆圍繞這些能量展開。",
      "把最核心的時間與資源優先投入角宮對應領域，回報率會遠高於在次要戰場零散耗力。",
      "角宮能量強的人天生帶有行動推進力，越早承認並善用這個主場，越容易建立代表作。",
    ],
    modernPractice: "優先將年度核心目標對齊星盤四軸角宮所在領域，集中火力打造代表作。",
  },
  {
    ruleId: "FM-03",
    sourceBook: "《數學八書 Mathesis》",
    title: "命主星落宮與人生重心（Lord of the Ascendant）",
    matchKeys: ["命主星", "上昇", "守護星"],
    precedenceTier: "L3 主導",
    originalPrinciple: "上昇守護星為全盤舵手，其所落宮位即為命主一生最自然傾注心力的核心舞台。",
    mitigationCondition: "若命主星落果宮（3/6/9/12）或處逆行，則走內化研究、跨界或大器晚成路徑。",
    plainReadings: [
      "上昇星座的守護星就像這艘船的船長——它停泊在哪一宮，你的好奇心、安全感與人生轉折點就會自然流向哪裡。",
      "與其強迫自己去追別人的世俗標準，不如順著命主星所在的宮位深耕，做起來最不費力且最有成就感。",
      "定期檢視流年行運是否觸發命主星，通常就是你人生切換章節的明確訊號。",
    ],
    modernPractice: "以命主星落宮為個人品牌與職涯主軸，順勢配置中長期學習資源。",
  },
  {
    ruleId: "FM-04",
    sourceBook: "《數學八書 Mathesis》",
    title: "希臘福點與靈點雙軸（Lot of Fortune & Spirit）",
    matchKeys: ["福點", "靈點", "阿拉伯點", "財運", "志業"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "福點主外在資源、身體與境遇際遇；靈點主內在意志、志業選擇與主動開創。",
    mitigationCondition: "兩點守護星若彼此成吉相，則「想做的事」與「賺得到錢的事」高度重疊。",
    plainReadings: [
      "古典占星把「現實資源（福點）」與「內在志業（靈點）」分開看——當兩者步調一致時，做熱愛的事自然也能換來豐厚回報。",
      "若覺得賺錢跟理想常有拉扯，先用福點穩住生活安全墊，再以靈點規劃長期代表作，是最務實的雙軌解法。",
      "觀察每年歲運推進（Profections）何時輪到福點或靈點所在宮位，能精準掌握資源與職涯的爆發年。",
    ],
    modernPractice: "以福點守現金流與健康，以靈點規劃志業方向與個人作品。",
  },
  {
    ruleId: "FM-05",
    sourceBook: "《數學八書 Mathesis》",
    title: "果宮轉化法（Cadent Houses 3/6/9/12）",
    matchKeys: ["果宮", "第六宮", "第九宮", "第十二宮"],
    precedenceTier: "L1 輔助",
    originalPrinciple: "星落果宮雖不如角宮顯赫，卻主深厚學養、技藝打磨、遠行進修與幕後策劃之功。",
    mitigationCondition: "若果宮星得廟旺或接納，則能以思想、技術或幕後影響力左右前台局勢。",
    plainReadings: [
      "果宮群星的人不一定喜歡站在鎂光燈正中央，卻常是決定品質與方向的幕後大腦、技術專家或思想領袖。",
      "在知識累積、流程優化、寫作出版與跨文化研究上，你的深度與耐力會替你建立難以抄襲的門檻。",
      "接納自己「先沉澱再發聲」的節奏，長期累積下來的專業份量極具穿透力。",
    ],
    modernPractice: "深耕研究、顧問、系統設計或跨文化內容創作，以深度取代喧鬧曝光。",
  },
  {
    ruleId: "FM-06",
    sourceBook: "《數學八書 Mathesis》",
    title: "流年小限主星統轄（Annual Profection Lord of the Year）",
    matchKeys: ["小限", "歲運推進", "流年主星", "流年"],
    precedenceTier: "L3 主導",
    originalPrinciple: "每年依虛實歲輪值十二宮，當宮守護星即為該年總管，流年行運觸及此星方為真正應期。",
    mitigationCondition: "非當年主星之短暫外行星相位多為背景氣候，不宜過度放大解讀。",
    plainReadings: [
      "與其被每個月滿滿的天象新聞嚇到，古典占星教你先鎖定「今年唯一的值年主星」——只有觸動這顆星的行運，才會真正引爆年度大事。",
      "值年主星落在本命的哪一宮，決定了今年你的精力與資源最應該集中投入在哪個戰場。",
      "學會用值年主星過濾雜訊，能讓年度規劃從焦慮應付變成精準聚焦。",
    ],
    modernPractice: "每年於生日前後盤點當年度小限宮位與主星狀態，據此排定年度前三優先目標。",
  },
  {
    ruleId: "FM-07",
    sourceBook: "《四書 Tetrabiblos》",
    title: "四元素氣質平衡（Temperament: Hot/Cold/Wet/Dry）",
    matchKeys: ["火象", "土象", "風象", "水象", "氣質"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "本命氣質由太陽季節、月相、上昇與星群元素綜合而成，偏旺處見天賦，偏缺處須以後天習慣補衡。",
    mitigationCondition: "後天環境、作息與合作夥伴互補可有效平衡先天元素偏頗。",
    plainReadings: [
      "托勒密把星盤看作一套動態的氣質平衡表：火旺重行動、土旺重落地、風旺重連結、水旺重感受，沒有好壞，只有配比不同。",
      "你最容易感到疲憊的時候，往往是過度使用優勢元素卻忘了替稀缺元素留一點生活空間。",
      "找一個元素結構與你互補的長期合作夥伴，常常能省下大量溝通與試錯成本。",
    ],
    modernPractice: "依自身稀缺元素調整日常習慣（缺土重清單、缺水重休養、缺火重啟動、缺風重交流）。",
  },
  {
    ruleId: "FM-08",
    sourceBook: "《四書 Tetrabiblos》",
    title: "行星入廟旺與落陷之真實涵義（Essential Dignity）",
    matchKeys: ["入廟", "曜升", "落陷", "尊貴度"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "廟旺之星如居自宅，資源順手且行事從容；落陷之星如客異鄉，須借非常規策略與外部接納破局。",
    mitigationCondition: "落陷星若得主星互容接納（Mutual Reception），反主另闢蹊徑而立奇功。",
    plainReadings: [
      "尊貴度高代表在該領域天生順手、容易拿到正統資源；尊貴度低則不是失敗，而是提醒你走差異化、跨界或借力合作路線。",
      "許多打破行業常規的創新者，盤中關鍵星恰恰處於落陷或遊走——因為既定規則不順手，反而逼出全新的解法。",
      "把順手領域交給標準流程放大，把非典型領域變成你的獨特辨識度。",
    ],
    modernPractice: "在廟旺領域追求標準化複製，在落陷領域善用跨界工具與互補盟友。",
  },
  {
    ruleId: "FM-09",
    sourceBook: "《四書 Tetrabiblos》",
    title: "太陽焦傷與核心日心（Combustion vs Cazimi）",
    matchKeys: ["焦傷", "日心", "太陽", "水星", "金星"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "行星近太陽 8.5 度內為焦傷，易受主觀意志遮蔽；唯精準入日心（17 分內）反獲王座加持。",
    mitigationCondition: "若焦傷星位於自身入廟星座（如水星處女／雙子），仍保有相當自主辨識力。",
    plainReadings: [
      "當水星或金星貼近太陽時，你的思考與喜好帶有強烈個人主見——優點是立場鮮明、意志集中，盲點則是容易太快下定論而漏聽旁人視角。",
      "在重大提案或情感對話前，刻意邀請一位風格不同的朋友扮演反方提問，能瞬間照亮被自我光芒遮住的細節。",
      "當你學會把強烈主見與客觀驗證並用，決策品質會立刻躍升一個層次。",
    ],
    modernPractice: "重要決策前引入獨立同儕審核，避免因過度自信忽略關鍵反例。",
  },
  {
    ruleId: "FM-10",
    sourceBook: "《四書 Tetrabiblos》",
    title: "土星回歸與結構驗收（Saturn Return 29.5y）",
    matchKeys: ["土星", "土星回歸", "責任", "結構"],
    precedenceTier: "L3 主導",
    originalPrinciple: "土星約二十九年半繞黃道一周，回歸之際主結構大考：虛浮者剝落，紮實者加冕。",
    mitigationCondition: "若平時已建立專業深度與儲蓄底盤，土星回歸多表現為承接更大舞台與長期承諾。",
    plainReadings: [
      "土星回歸不是懲罰，而是一場誠實的成人禮驗收——過去勉強撐著卻不適合自己的關係、職位或習慣會在此刻自然鬆動。",
      "所有你真心投入時間與紀律打磨過的專業與信用，都會在這段時期化作厚實的獎賞與長期定位。",
      "主動替人生做一次斷捨離與結構升級，土星就會從嚴師變成你最可靠的建築基石。",
    ],
    modernPractice: "於土星關鍵行運期主動盤點職涯、財務與核心關係，果斷收斂低效承諾。",
  },
  {
    ruleId: "FM-11",
    sourceBook: "《四書 Tetrabiblos》",
    title: "木星過境擴張與節制（Jupiter Transit Discipline）",
    matchKeys: ["木星", "擴張", "貴人", "機會"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "木星行運主舞台擴張、貴人與視野提升，然無土星紀律節制者，易因過度樂觀而戰線失控。",
    mitigationCondition: "搭配清晰預算與交付邊界，木星行運方能轉為持久資產而非短暫泡沫。",
    plainReadings: [
      "木星帶來的順風期機會特別多、合作邀約頻繁，最常見的陷阱不是沒機會，而是每個都想接導致品質稀釋。",
      "在好運年份刻意挑出天花板最高的一到兩個主戰場深耕，其餘禮貌婉拒，收穫反而遠勝四處開花。",
      "把木星的貴人與曝光轉化為長期合約與系統資產，好運就能延續到下一個週期。",
    ],
    modernPractice: "木星擴張年採「精選主戰場＋鎖定長期合約」策略，嚴控過度承諾。",
  },
  {
    ruleId: "FM-12",
    sourceBook: "《四書 Tetrabiblos》",
    title: "日月蝕點敏感度（Eclipse Activation on Natal Degrees）",
    matchKeys: ["日蝕", "月蝕", "交點", "轉折"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "日月蝕精準落於本命四軸或發光體 3 度內時，往往在前後半年內觸發階段性環境切換。",
    mitigationCondition: "未觸及本命關鍵度數之日月蝕僅屬集體背景氛圍，無須過度緊張。",
    plainReadings: [
      "日月蝕就像把鏡頭拉近某個人生領域的聚光燈——只有當它精準疊到你星盤的關鍵度數時，才會真正加速舊章節收尾與新章節開場。",
      "面對這類加速切換期，順勢放下已經完成任務的舊角色，比抓著過去不放更能迎來意想不到的新局。",
      "在蝕相前後保留兩週緩衝期再拍板不可逆的大決定，等資訊完全落地後行動最穩妥。",
    ],
    modernPractice: "蝕相精準觸發本命關鍵度數時，預留兩週資訊沉澱期再簽署重大協議。",
  },
  {
    ruleId: "FM-13",
    sourceBook: "《基督教占星 Christian Astrology》",
    title: "互容接納化敵為友（Mutual Reception）",
    matchKeys: ["互容", "接納", "相位", "解救"],
    precedenceTier: "L3 主導",
    originalPrinciple: "兩星互居對方入廟或曜升星座，謂之互容接納；縱成刑沖硬相，亦能彼此讓渡資源、化險為夷。",
    mitigationCondition: "須確認兩星彼此有托勒密相位連線（合／六合／四分／三分／對分），互助效率最高。",
    plainReadings: [
      "互容接納是古典占星最精妙的「隱藏救援機制」——表面看來互相拉扯的兩股力量，私底下卻握有對方的鑰匙，最後總能在關鍵時刻互相搭台。",
      "當你遇到看似兩難的職涯或合作僵局時，這組配置提醒你：跳出零和思維、設計資源交換機制，雙方反而能一起把餅做大。",
      "許多「先難後易、柳暗花明」的轉折，背後都有互容接納在默默運作。",
    ],
    modernPractice: "面對衝突與兩難時優先尋找資源交換與雙贏共創方案，而非單向硬碰硬。",
  },
  {
    ruleId: "FM-14",
    sourceBook: "《基督教占星 Christian Astrology》",
    title: "光線傳遞與彙集（Translation & Collection of Light）",
    matchKeys: ["傳光", "聚光", "橋樑", "協調", "月亮"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "兩星本無相位，得第三顆速行或慢行星居間傳遞或彙集光線，主藉第三方仲介、平台或貴人促成其事。",
    mitigationCondition: "若居間星本身受嚴重刑克，則須謹慎篩選仲介品質與資訊透明度。",
    plainReadings: [
      "當兩個目標或兩方立場看似毫無交集時，往往不是事情做不成，而是少了一位關鍵的中間人、顧問或共用平台。",
      "善用社群引薦、專業顧問或跨部門橋樑角色，往往能讓你一通電話省下三個月的摸索成本。",
      "你自己也很適合扮演把不同領域人才與資源串起來的關鍵節點。",
    ],
    modernPractice: "推進跨領域合作或卡關談判時，主動引入具公信力的第三方橋樑促成對接。",
  },
  {
    ruleId: "FM-15",
    sourceBook: "《基督教占星 Christian Astrology》",
    title: "映點與反映點隱藏共振（Antiscia & Contra-Antiscia）",
    matchKeys: ["映點", "反映點", "Antiscia", "巨蟹摩羯軸"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "以夏至冬至軸（巨蟹 0°—摩羯 0°）對稱映射之兩星成映點，如合相般暗中牽引，常主幕後默契與隱性資源。",
    mitigationCondition: "容許度嚴格收斂於 2 度內方具實盤顯著性，避免過度擴張解讀。",
    plainReadings: [
      "映點就像星盤裡的隱藏暗門——兩顆表面沒有拉線的行星，實際上卻在同一個日照長度上悄悄共振，常帶來意料之外的幕後支持或默契。",
      "這說明你擁有一份不易被外人察覺的隱性優勢或私下人脈，在關鍵時刻往往能發揮臨門一腳的效果。",
      "留意那些低調卻高度同頻的合作夥伴，你們之間的默契可能遠超表面交情。",
    ],
    modernPractice: "珍惜低調務實的幕後盟友與隱性專業積累，關鍵時刻善用精準對接。",
  },
  {
    ruleId: "FM-16",
    sourceBook: "《基督教占星 Christian Astrology》",
    title: "入相位與出相位時序辨微（Applying vs Separating）",
    matchKeys: ["入相位", "出相位", "應期", "時序"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "速行星向慢行星逼近為入相位，主未來即將展開之事件；已過精準度數為出相位，主既有背景與過往經驗。",
    mitigationCondition: "出相位雖力道遞減，仍留下可轉化為經驗法則的心理底色。",
    plainReadings: [
      "看懂入相位與出相位，就能分清哪些課題「正在升溫、即將到位」，哪些已經「翻頁成為過往經驗」——不把力氣浪費在已經結束的舊戰場。",
      "對正在逼近的入相位提早佈局、對已經過去的出相位快速復盤歸檔，能大幅提升你的行動精準度。",
      "時間感決定從容度：提早半拍準備，就能把多數突發狀況變成計畫內的從容應對。",
    ],
    modernPractice: "區分「正在逼近的新課題」與「已過高峰的舊議題」，把主力配置在前瞻準備。",
  },
  {
    ruleId: "FM-17",
    sourceBook: "《基督教占星 Christian Astrology》",
    title: "月亮空亡與決策留白（Void of Course Moon）",
    matchKeys: ["月亮空亡", "決策", "留白", "擇時"],
    precedenceTier: "L1 輔助",
    originalPrinciple: "月亮離開當前星座前不再與主要行星成相位，主外在推進暫緩，宜收尾整理、休養研究，忌倉促簽大約。",
    mitigationCondition: "若月亮落金牛、巨蟹、射手或雙魚等吉星主宰區，仍具溫和緩衝力。",
    plainReadings: [
      "月亮空亡不是壞運，而是宇宙替你安排的「整理與留白時段」——拿來盤點資料、清空待辦、閱讀休養效率奇高，卻不適合硬推新局。",
      "懂得在節奏自然放緩的空檔替自己充電，待新能量切入時再出手，成事率往往事半功倍。",
      "高手不只看何時進攻，更懂得善用短暫空檔把內部準備打磨到位。",
    ],
    modernPractice: "將節奏放緩的空檔用於復盤、整理文件與身心休整，重大簽約改排能量清晰窗口。",
  },
  {
    ruleId: "FM-18",
    sourceBook: "《基督教占星 Christian Astrology》",
    title: "星曜阻隔與解救（Prohibition & Frustration）",
    matchKeys: ["阻隔", "延期", "備案", "風控"],
    precedenceTier: "L2 顯著",
    originalPrinciple: "兩星將成吉相卻先被第三星半路介入，主計畫臨時插曲或延期；先設備案即可轉為二次對接。",
    mitigationCondition: "若介入之第三星與主事星有良好接納，反主帶來更優化的替代方案。",
    plainReadings: [
      "看似快要談成的案子突然出現插曲或延期，往往不是全盤告吹，而是提醒你檢查漏掉的關鍵條件或預備 Plan B。",
      "面對臨時變數時保持冷靜並迅速啟動備案，經常能在二次協商時談出比原本更有利的條件。",
      "替所有關鍵里程碑預設一週緩衝與替代選項，就能把外部插曲的衝擊降到最低。",
    ],
    modernPractice: "關鍵專案與談判一律預留緩衝時程與 Plan B，以彈性消化外部插曲。",
  },
];

export function lookupFirmicusManiliusCanons(
  matchTokens: string[],
  seed: string,
  maxCount = 2
): Array<{
  ruleId: string;
  sourceBook: string;
  title: string;
  originalPrinciple: string;
  precedenceTier: string;
  mitigationCondition: string;
  plainReading: string;
  modernPractice: string;
}> {
  const matched = ASTRO_FIRMICUS_MANILIUS_18_DB.filter((c) =>
    c.matchKeys.some((k) => matchTokens.some((t) => t.includes(k) || k.includes(t)))
  );
  const pool = matched.length > 0 ? matched : ASTRO_FIRMICUS_MANILIUS_18_DB.slice(0, 6);
  const selected: FirmicusManiliusCanonEntry[] = [];
  for (let i = 0; i < Math.min(maxCount, pool.length); i += 1) {
    const pick = pickDiversifiedVariant(seed, pool, i * 5 + 2);
    if (!selected.some((x) => x.ruleId === pick.ruleId)) {
      selected.push(pick);
    }
  }
  return selected.map((c, idx) => ({
    ruleId: c.ruleId,
    sourceBook: c.sourceBook,
    title: c.title,
    originalPrinciple: c.originalPrinciple,
    precedenceTier: c.precedenceTier,
    mitigationCondition: c.mitigationCondition,
    plainReading: pickDiversifiedVariant(`${seed}|${c.ruleId}`, c.plainReadings, idx),
    modernPractice: c.modernPractice,
  }));
}
