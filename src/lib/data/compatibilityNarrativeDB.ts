import type { ElementName } from "../types";
import { fnv1a32 } from "../utils/mathCore";

export interface ElementPairArchetype {
  title: string;
  subtitle: string;
  relationTag: string;
  chemistryStory: string;
  romanceHeadline: string;
  romanceScript: string;
  cohabitationScript: string;
  businessHeadline: string;
  businessScript: string;
  businessEquityScript: string;
  businessRiskScript: string;
  moneyScript: string;
  conflictResetScript: string;
  eastWestTheme: string;
}

export interface DayMasterRelationTrait {
  stem: string;
  element: ElementName;
  title: string;
  romanceRole: string;
  romanceNeed: string;
  businessRole: string;
  businessEdge: string;
  blindSpot: string;
}

export interface DayBranchInteractionDetail {
  type: "六合" | "三合" | "六沖" | "同支" | "平穩";
  tag: string;
  romance: string;
  business: string;
}

export interface SynastryPairEntry {
  domain: "romance" | "business" | "both";
  fusion: string;
  harmony: string;
  tension: string;
}

const ELEMENT_ORDER: ElementName[] = ["木", "火", "土", "金", "水"];

export function canonicalElementPairKey(a: ElementName, b: ElementName): string {
  const ia = ELEMENT_ORDER.indexOf(a);
  const ib = ELEMENT_ORDER.indexOf(b);
  return ia <= ib ? `${a}_${b}` : `${b}_${a}`;
}

/**
 * 10 Heavenly Stems (甲~癸) Individualized Relationship & Partnership Personas
 * Breaks boilerplate when two pairs share the same 5-element combo (e.g., 甲×丙 vs 乙×丁).
 */
export const DAY_MASTER_RELATION_TRAITS_DB: Record<string, DayMasterRelationTrait> = {
  甲: {
    stem: "甲",
    element: "木",
    title: "棟樑領航者",
    romanceRole: "扛責守護型伴侶（用承諾與行動表達在乎）",
    romanceNeed: "需要被尊重方向感與公開肯定，最怕被當眾否定或翻舊帳",
    businessRole: "願景總舵手 / 0→1 開拓總召",
    businessEdge: "敢立大目標、撐得住前期拓荒壓力",
    blindSpot: "決定太快時容易忽略微細節與他人情緒緩衝",
  },
  乙: {
    stem: "乙",
    element: "木",
    title: "柔韌編輯整理家",
    romanceRole: "溫柔體貼型伴侶（擅長營造生活質感與情緒默契）",
    romanceNeed: "需要穩定回應與被細膩理解，最怕冷暴力與粗暴指責",
    businessRole: "品牌編輯 / 跨界商務整合者",
    businessEdge: "善用人脈與彈性身段把硬局聊成雙贏局",
    blindSpot: "太顧全大局時容易委屈自己或延後做關鍵取捨",
  },
  丙: {
    stem: "丙",
    element: "火",
    title: "烈陽破局者",
    romanceRole: "直球熱戀型伴侶（把好心情與儀式感直接端上桌）",
    romanceNeed: "需要熱情互動與被看見，最怕敷衍冷淡與陰陽怪氣",
    businessRole: "品牌門面 / 市場爆發與業務引擎",
    businessEdge: "感染力強、能迅速把產品熱度與團隊士氣拉滿",
    blindSpot: "衝刺期容易過度樂觀、低估現金流與後勤成本",
  },
  丁: {
    stem: "丁",
    element: "火",
    title: "燭火洞察者",
    romanceRole: "深情細膩型伴侶（記住你隨口提過的小習慣與喜好）",
    romanceNeed: "需要專屬感與深度長聊，最怕被當成眾多選項之一",
    businessRole: "產品體驗打磨 / 精準切入點設計者",
    businessEdge: "看穿用戶痛點與情緒細節，擅長做高黏著度精品",
    blindSpot: "內心小劇場多，遇到不確定容易先自我內耗",
  },
  戊: {
    stem: "戊",
    element: "土",
    title: "厚岳守盤者",
    romanceRole: "磐石靠山型伴侶（不愛畫大餅，但出事一定站你前面）",
    romanceNeed: "需要踏實信任與可預期生活節奏，最怕反覆試探與朝令夕改",
    businessRole: "營運大管家 / 資產與交付守門人",
    businessEdge: "信用極高、扛得住重資產與長週期交付專案",
    blindSpot: "面對快速變化時轉彎較慢，容易錯過短線窗口",
  },
  己: {
    stem: "己",
    element: "土",
    title: "沃土整合家",
    romanceRole: "煙火療癒型伴侶（從一頓熱飯到生活細節默默接住你）",
    romanceNeed: "需要付出被看見與日常陪伴，最怕長期單向輸出沒回饋",
    businessRole: "流程內控 / 客戶留存與團隊黏著核心",
    businessEdge: "把零散資源整合成可複製 SOP，讓生意穩穩滾大",
    blindSpot: "事必躬親容易累壞自己，且生氣常悶在心裡不講",
  },
  庚: {
    stem: "庚",
    element: "金",
    title: "利刃定規者",
    romanceRole: "俐落護短型伴侶（對外霸氣罩你，對內講求乾脆真誠）",
    romanceNeed: "需要坦白直接與對等實力，最怕拐彎抹角與情緒勒索",
    businessRole: "談判收網 / 決策拍板與風控總監",
    businessEdge: "危機當下最冷靜果決，敢砍掉不賺錢的包袱",
    blindSpot: "就事論事時語氣太硬，容易讓感性對象誤以為在指責",
  },
  辛: {
    stem: "辛",
    element: "金",
    title: "精雕品控家",
    romanceRole: "質感挑剔型伴侶（一旦認定你就會給出高標準的專寵）",
    romanceNeed: "需要體面尊重、空間邊界與審美共鳴，最怕粗糙敷衍",
    businessRole: "品質標準 / 高單價定位與財務精算師",
    businessEdge: "對毛利、細節與品牌格調極敏銳，能把產品賣出溢價",
    blindSpot: "自尊心強、對小瑕疵容忍度低，容易陷入完美主義拉鋸",
  },
  壬: {
    stem: "壬",
    element: "水",
    title: "江海跨界者",
    romanceRole: "自由探索型伴侶（帶你看更大的世界、聊天永遠有新觀點）",
    romanceNeed: "需要思想同頻與呼吸空間，最怕被瑣事查勤或限制視野",
    businessRole: "商業模式架構 / 跨界流量與渠道總盤",
    businessEdge: "局勢嗅覺極快、資源串聯能力強，擅長借勢放大格局",
    blindSpot: "同時開太多戰線容易分散火力，需要夥伴幫忙收斂落地",
  },
  癸: {
    stem: "癸",
    element: "水",
    title: "靈泉策略師",
    romanceRole: "讀心共情型伴侶（一個眼神就能接住你的疲憊與委屈）",
    romanceNeed: "需要溫柔傾聽與情緒安全網，最怕被硬逼表態或忽略感受",
    businessRole: "幕後軍師 / 數據洞察與風險預警官",
    businessEdge: "能從細微徵兆預判市場轉向，在談判與研究上精準度極高",
    blindSpot: "想法藏太深時容易讓夥伴猜不透真實底線",
  },
};

/**
 * 15 Distinct Five-Element Pairing Archetypes (木火土金水 兩兩組合全覆蓋)
 * Now expanded with completely separate Romance vs Business deep playbooks & East-West themes.
 */
export const ELEMENT_PAIR_ARCHETYPES_DB: Record<string, ElementPairArchetype> = {
  木_木: {
    title: "並肩成林・同頻成長型",
    subtitle: "理念與步調高度相近，最怕兩人都太固執不肯先轉彎",
    relationTag: "理想夥伴",
    chemistryStory:
      "兩人都帶著木氣的向上心與原則感，初次深聊就容易對未來藍圖產生強烈共鳴，相處起來有種「不用解釋太多對方就懂」的清爽感。不過兩棵大樹靠太近也會爭陽光，誰主導方向要提前講明。",
    romanceHeadline: "三觀高度對齊的成長型伴侶，甜在「一起變更好」",
    romanceScript:
      "感情裡最忌諱比誰更有道理。比起反覆辯論對錯，一起規劃旅行、學習新技能或共同養一個生活小目標，會讓彼此的親密感自然回溫。",
    cohabitationScript:
      "同居時兩人都對生活秩序有自己的堅持。把家裡劃分成「各自負責的領地」（例如一人管廚房採買、一人管空間收納），比事事共同表決省心三倍。",
    businessHeadline: "雙開拓引擎合夥：最能開新局，最需補上財務煞車",
    businessScript:
      "兩人企劃力與開拓精神都很強，適合各自負責一條產品線或區域市場，避免擠在同一個專案裡搶方向盤。",
    businessEquityScript:
      "切忌 50/50 僵局股權！建議依產品主導或客戶貢獻拆成 55/45 並設立明確 KPI 里程碑，大額資本支出超過預算 15% 必須兩人雙簽。",
    businessRiskScript:
      "最大合夥盲點是「兩人都過度樂觀、同時重押擴張」，務必引入偏向金土屬性的財務/法務顧問或月度現金流警戒線。",
    moneyScript:
      "雙方都願意為成長、課程與體驗花錢，卻可能同時忽略現金流防守。建議設立共同儲蓄帳戶，大額投資前強制冷靜 48 小時。",
    conflictResetScript:
      "起爭執時兩人都容易越講越硬。先由其中一方喊停：「我們目標其實一樣，先各自散步 20 分鐘再回來講做法」，能立刻把對立轉回同盟。",
    eastWestTheme: "木氣共振放大了自主意識：共鳴點在共同成長藍圖，修煉題在學會在不輸掉自尊的前提下輪流讓步。",
  },
  木_火: {
    title: "薪火相傳・靈感點燃型",
    subtitle: "一方給養分與構想，一方給熱度與執行曝光，越相處越有生命力",
    relationTag: "黃金推進",
    chemistryStory:
      "木生火是天然的放大器組合：木方擅長孵育想法、規劃長線，火方擅長把點子瞬間炒熱並推到台前。在一起時氣氛鮮活，常常聊天聊著就誕生新計畫。",
    romanceHeadline: "自帶熱戀濾鏡的點燃型伴侶，關鍵在「付出要雙向回充」",
    romanceScript:
      "熱戀感與儀式感都很足，但火方情緒來得快去得也快，木方有時會覺得自己一直在默默消耗付出。火方記得常口頭肯定對方，木方也要直接說出自己的底線。",
    cohabitationScript:
      "火方怕無聊、木方重規律。平常日子保留安靜充電時間，週末交給火方安排新鮮行程，能讓同居生活既有秩序又不失火花。",
    businessHeadline: "策劃（木）× 聲量變現（火）的頂配明星拍檔",
    businessScript:
      "極佳的「策劃＋品牌曝光」黃金拍檔：木方抓產品結構、供應鏈與長線節奏，火方衝業務、簡報、直播與社群聲量，分工清晰就能快速打出知名度。",
    businessEquityScript:
      "分潤宜結合「底層產品股權（保障木方長期研發）＋業績階梯獎金（激勵火方衝刺營收）」，雙方都會覺得極度公平。",
    businessRiskScript:
      "木火過旺容易「賣太快、交付跟不上」，開新案前先確認團隊交付上限，避免口碑透支。",
    moneyScript:
      "火方偏愛即時享樂與高回報機會，木方偏好長期佈局。把「日常體驗預算」與「長線複利帳戶」切開管理，雙方都不會覺得被管死。",
    conflictResetScript:
      "火方一急容易脫口而出重話，木方則會瞬間冷掉收起熱情。遇到摩擦時先處理情緒溫度（「我知道你很著急，我們先深呼吸」），等 15 分鐘再談細節。",
    eastWestTheme: "相生結構帶來高能量流動：共鳴點在創意與行動互相放大，修煉題在幫持續輸出的木方建立情緒與體力回充機制。",
  },
  木_土: {
    title: "紮根沃土・互補築基型",
    subtitle: "一個想往前衝、一個想先穩住，磨合好就是最能成家立業的組合",
    relationTag: "長線築基",
    chemistryStory:
      "木氣渴望突破與改變，土氣重視安穩與可預期性，兩個人在人生觀上天生形成拉扯，卻也正好補齊對方的短板——沒有土，木容易飄；沒有木，土容易停在原地。",
    romanceHeadline: "一快一慢的成家組合：安全感與新鮮感正好互補",
    romanceScript:
      "土方的愛藏在日常照顧與承諾裡，木方則期待新鮮感與成長感。土方偶爾主動安排一點小驚喜，木方在重大決定前先讓對方有心理準備，感情就會非常紮實。",
    cohabitationScript:
      "這組非常適合一起置產或經營家庭空間。土方管固定帳單與儲備，木方管空間美感與生活升級，只要別臨時變更週末大計畫就能零摩擦。",
    businessHeadline: "開疆拓土（木）× 後勤守城（土）的長青商社模型",
    businessScript:
      "典型的「開疆拓土＋後勤守成」配置：木方負責開發新客、新產品與對外合作，土方把關合約、流程、倉儲與現金流，商業續航力極高。",
    businessEquityScript:
      "建議設立「年度利潤 60% 留存公積金或穩健配置（土方把關）、40% 投入創新試點（木方主導）」的資金規則，徹底終結保守派與進攻派的爭論。",
    businessRiskScript:
      "木方易嫌土方決策慢、土方易嫌木方太冒進。所有新案採用「小額 MVP 測試兩週再決定加碼」就能讓雙方都心服口服。",
    moneyScript:
      "土方習慣存糧與保守配置，木方願意承擔適度風險換成長。建議採「7 成穩健底倉交給土方守、3 成進取預算交給木方試」的黃金比例。",
    conflictResetScript:
      "木方覺得土方太保守拖後腿，土方覺得木方太冒險不顧後果。溝通時直接拿出具體數字與最壞情況預案，能讓土方安心、也讓木方看清現實。",
    eastWestTheme: "木土相克本質是「成長 vs 穩定」的辯證：磨合期考驗耐心，一旦對齊風險底線就是最穩的長跑拍檔。",
  },
  木_金: {
    title: "精雕細琢・強強砥礪型",
    subtitle: "刀斧修枝的張力組合，講規則就互相成就，硬碰硬就彼此耗損",
    relationTag: "砥礪升級",
    chemistryStory:
      "金克木在相處上意味著高標準與直接反饋：金方一眼就能指出木方計畫裡的漏洞，木方則能打破金方過於僵化的框架。兩人在一起很難敷衍，要嘛一起變超強，要嘛互看不順眼。",
    romanceHeadline: "高標準互相雕刻的強者戀情，溫柔語氣是最高級潤滑劑",
    romanceScript:
      "金方說話容易太直、切重點像在開會，木方自尊心強容易受傷。把「你這裡做錯了」換成「如果這樣微調會更順」，就能保留彼此的銳利又不傷感情。",
    cohabitationScript:
      "兩人都很有主見，生活上切忌互相挑毛病。固定每週一次「無評斷吐槽 15 分鐘」，把小不爽當場講完不留隔夜，相處會乾脆很多。",
    businessHeadline: "創意開發（木）× 精算風控（金）的專業合夥王牌",
    businessScript:
      "極適合「創意開發／市場開拓（木）× 品管法務／財務精算（金）」的專業合夥。木方造夢、金方把關利潤與底線，產出的作品往往具極高商業水準。",
    businessEquityScript:
      "事前必須把權責邊界寫進書面合夥協議：產品創意與對外拓展由木方拍板，預算核銷、合約與定價毛利由金方擁有一票否決權。",
    businessRiskScript:
      "最怕在會議室裡當著團隊面針鋒相對。雙人分歧一律私下先對齊，對外永遠呈現單一決議。",
    moneyScript:
      "金方重紀律與投資報酬率，木方重願景與人情。所有共同開支透明記帳、採固定比例分攤，就能避開 80% 的金錢心結。",
    conflictResetScript:
      "爭執時切忌在情緒高點翻舊帳或下最後通牒。約定「只談這件事怎麼解，不貼人格標籤」，並由金方先放軟語氣、木方給出明確修正時間點。",
    eastWestTheme: "金木相克是標準的「雕琢成器」張力：彼此都能精準看見對方盲點，用尊重取代指責就能實現雙向升級。",
  },
  木_水: {
    title: "潤木成蔭・溫潤滋養型",
    subtitle: "細水長流的深度理解，一個懂傾聽、一個懂帶領，越老越合拍",
    relationTag: "溫潤長情",
    chemistryStory:
      "水生木是最具療癒力的組合之一：水方心思細膩、善於察言觀色與收集情報，木方則把這些靈感轉化成具體目標與行動。相處節奏不吵不鬧，卻能在低潮時成為彼此最穩的避風港。",
    romanceHeadline: "最懂彼此心事的療癒系長情伴侶",
    romanceScript:
      "情感流動細膩自然，唯一要注意的是水方有時想太多不說出口，木方太忙於衝刺而漏接訊號。每週留一次不滑手機的長聊，就能讓默契始終在線。",
    cohabitationScript:
      "居家氛圍溫柔舒適，兩人都喜歡有質感的安靜角落。水方別把不開心藏進沉默裡，木方多主動問一句「你今天累不累」，日常甜度就滿分。",
    businessHeadline: "策略軍師（水）× 專案領航（木）的顧問型黃金合夥",
    businessScript:
      "水方擅長市場洞察、數據分析與彈性談判，木方擅長專案推進與團隊帶頭，兩人合作節奏極順，特別適合顧問、內容、教育與科技產品領域。",
    businessEquityScript:
      "水方的價值常體現在無形策略與關鍵人脈，切忌只按工時算貢獻；建議將策略諮詢與成交轉化雙雙納入分潤權重。",
    businessRiskScript:
      "水木偏重思考與規劃，有時在收款催帳與硬性談判上太客氣，建議建立標準報價單與預付款制度。",
    moneyScript:
      "水方對資金流動敏感，木方重視資產成長。適合由水方追蹤現金流與風險預警，木方負責鎖定具成長潛力的核心標的。",
    conflictResetScript:
      "水方生氣容易冷處理或悶著不講，木方則想當場問個明白。給水方一晚整理思緒，隔天用文字或平靜口吻說出真正介意的點，問題立刻化開。",
    eastWestTheme: "水木相生偏向精神與理念的深層共振：共鳴點在高同理心與默契，修煉題在把溫柔理解轉化成更果斷的現實邊界。",
  },
  火_火: {
    title: "雙焰炙烈・全速共振型",
    subtitle: "熱情、行動力與表達欲都拉滿，好起來甜如蜜、急起來像點炮仗",
    relationTag: "高燃同頻",
    chemistryStory:
      "兩股火氣碰在一起，生活絕不無聊——從決定去哪吃飯到規劃人生大事都節奏飛快，彼此都很吃「直球表達」與「被看見的成就感」。唯一考驗是兩人都需要舞台，不能同時失控。",
    romanceHeadline: "高甜高燃的直球熱戀，秘訣是「輪流當彼此的頭號觀眾」",
    romanceScript:
      "熱度高、分享欲強，最怕變成「誰說話比較大聲」。輪流當彼此的頭號觀眾，在對方高光時刻真心喝采，熱戀期能延長非常久。",
    cohabitationScript:
      "兩人都討厭沉悶與拖延，家事採「15 分鐘計時快閃清理」或直接外包最合拍，千萬別為了洗碗這種小事點燃戰火。",
    businessHeadline: "超高爆發力的流量與業務雙核，急需冷靜煞車機制",
    businessScript:
      "爆發力與銷售號召力極驚人，適合快節奏品牌、活動、媒體或高衝刺專案；兩人都想衝第一線時，務必按通路或客群切分戰場。",
    businessEquityScript:
      "兩人同頻衝刺容易靠兄弟/閨蜜情義口頭約定，開工前務必白紙黑字寫好分潤、預算上限與退場條款。",
    businessRiskScript:
      "雙火最容易同時情緒亢奮而過度加碼，任何超過單月營收 20% 的投入，強制延後 72 小時並請第三方冷靜審核。",
    moneyScript:
      "雙火組合容易出現「慶祝型衝動消費」或追高投資。建議設定自動轉帳鎖住 30% 以上存款，剩下的再拿去享受生活。",
    conflictResetScript:
      "千萬不要在雙方都在氣頭上時硬把話說死！建立「10 分鐘熔斷暗號」，只要有人比出暗號就立刻暫停去喝杯冰水，火氣退了往往 3 分鐘就能和好。",
    eastWestTheme: "雙火共振帶來極強舞台感與熱度：共鳴點在坦率與行動力，修煉題在學會給彼此降溫留白、避免同時搶話語權。",
  },
  火_土: {
    title: "暖陽厚土・踏實升溫型",
    subtitle: "熱情被穩穩接住，是最有煙火氣與安全感的居家合夥黃金檔",
    relationTag: "暖心相守",
    chemistryStory:
      "火生土是極具歸屬感的相處模式：火方的開朗與主動，能把土方內心的踏實與幽默點亮；土方的沉穩與包容，又能接住火方所有的情緒起伏，讓火方覺得「跟你在一起很安心」。",
    romanceHeadline: "最有煙火氣與歸屬感的相守組合，越久越離不開彼此",
    romanceScript:
      "非常適合步入長線承諾與共同生活。火方別把土方的包容當成理所當然，土方也要偶爾直接說出「我需要你陪我」，雙向暖流會越積越厚。",
    cohabitationScript:
      "居家幸福感極高！火方負責製造週末情調與社交圈活力，土方負責把家變成最安心的充電基地，這對組合很適合一起規劃買房或成家。",
    businessHeadline: "品牌溫度（火）× 交付口碑（土）的長紅復購引擎",
    businessScript:
      "火方對外拓客、談合作、做品牌溫度，土方對內顧品質、交付與客戶留存，是口碑與回購率都能穩步墊高的長紅拍檔。",
    businessEquityScript:
      "採「前端營收提成（激勵火方）＋淨利分紅（回報土方控成本與留存）」雙軌制度，最能把兩人的長處綁在同一條船上。",
    businessRiskScript:
      "火方推新點子速度常快於土方建立流程的速度，每季限定只推 1–2 個主軸新品，避免把後勤撐爆。",
    moneyScript:
      "火方帶財源流量，土方擅長把賺來的錢留住變資產（定存、置產、穩健配置），是極佳的「開源＋守財」互補組合。",
    conflictResetScript:
      "火方抱怨土方反應太慢，土方覺得火方太愛催人。遇到分歧時，土方先表態「我有聽到，給我一天時間想方案」，火方就能立刻降溫。",
    eastWestTheme: "火土相生兼具溫度與承載力：共鳴點在高度安全感與長期信任，修煉題在平衡火方的即興節奏與土方的步步為營。",
  },
  火_金: {
    title: "真金烈火・鋒芒互淬型",
    subtitle: "既互相欣賞對方的俐落與魅力，又常在原則與面子上正面交鋒",
    relationTag: "強勢火花",
    chemistryStory:
      "火克金帶有強烈的戲劇張力與菁英氣場：金方冷靜講邏輯、火方熾熱重感受，兩人都很有主見且不輕易妥協。只要彼此尊重專業邊界，這種張力會把兩個人都鍛造得更有份量。",
    romanceHeadline: "宿命感與魅力值拉滿的強者之戀，學會「分領域輪流拍板」",
    romanceScript:
      "吸引力往往來得又快又強，但相處後容易因為「誰說了算」起摩擦。對外一致、對內輪流做決定（例如生活細節歸金方、社交旅行歸火方），關係會順很多。",
    cohabitationScript:
      "金方重整潔效率、火方隨性重氛圍。生活公約只定 3 條真正不能碰的底線，其餘留給對方自由，最能保住兩人的高質感默契。",
    businessHeadline: "破冰攻堅（火）× 談判收網（金）的高單價成交拍檔",
    businessScript:
      "火方擅長開局破冰與點燃客戶渴望，金方擅長談判收網、算清毛利與守住合約底線，是非常能打硬仗的商業組合。",
    businessEquityScript:
      "這組極重視公平與面子，所有權責、抬頭與分潤公式必須透明量化，切忌口頭模糊承諾。",
    businessRiskScript:
      "切記開會前先私下對齊立場，絕對不要在客戶或團隊面前互相吐槽拆台，否則雙方自尊都會瞬間炸裂。",
    moneyScript:
      "金方對預算與性價比極度敏感，火方重感覺與排場。共同支出採「先定上限、上限內不干涉對方怎麼買」，能大幅減少碎念。",
    conflictResetScript:
      "金方一冷戰、火方就更想逼出回應，這是兩人最容易踩的迴圈。改用「我現在有點激動，晚點八點我們心平氣和各講五分鐘」最能破局。",
    eastWestTheme: "火金相克是「感性熱度 vs 理性邊界」的極致碰撞：張力正是吸引力的來源，關鍵在把交鋒轉向共同對外贏得成果。",
  },
  火_水: {
    title: "水火既濟・極致互補型",
    subtitle: "一冷一熱、一感性一深沉，磨合過關後默契無人能敵",
    relationTag: "深層互補",
    chemistryStory:
      "水與火看似對立，其實在易經裡叫「水火既濟」——火方帶來光亮與果決，水方帶來冷靜與深度。你們看事情的角度幾乎完全相反，正好能幫彼此看到盲區，前提是別急著否定對方。",
    romanceHeadline: "一冷一熱的靈魂互補戀：越懂對方節奏越覺得無可取代",
    romanceScript:
      "火方習慣把愛掛在嘴邊，水方習慣用觀察與細節確認安全感。火方多一點耐心傾聽，水方多給一點正面回應，這對組合會從「互看不懂」進化成「靈魂級互補」。",
    cohabitationScript:
      "火方喜歡熱鬧分享、水方需要安靜獨處。家裡留一個誰都不打擾的充電角落，火方不把水方的安靜解讀成冷淡，水方也記得主動抱抱火方。",
    businessHeadline: "前端衝刺（火）× 策略風控（水）的既濟型雙引擎",
    businessScript:
      "非常適合需要「前端衝刺、市場點火（火）× 後端風控、數據推演（水）」的事業。水方幫火方踩煞車避坑，火方幫水方把想法落地變現。",
    businessEquityScript:
      "決策採「火方提進攻案、水方做壓力測試」的雙階段制：通過最壞情況試算就直接放手讓火方衝，效率與安全兼具。",
    businessRiskScript:
      "最忌諱火方嫌水方潑冷水、水方嫌火方太衝動。把「挑漏洞」正名為合夥的標準職責，就不會傷和氣。",
    moneyScript:
      "水方重流動性與避險，火方敢押趨勢。把資產分成「防禦水庫」與「進攻火種」兩包分開運作，最能兼顧安心與爆發力。",
    conflictResetScript:
      "火方忌諱被敷衍、水方忌諱被逼問。起衝突時別急著當場定案，改用文字寫下三個核心需求交換看，冷靜度會瞬間提升兩倍。",
    eastWestTheme: "水火既濟是東西方最經典的對立統一模型：差異度高代表視角零盲區，先尊重彼此節奏就能把矛盾變最強優勢。",
  },
  土_土: {
    title: "厚德載物・穩健長駐型",
    subtitle: "最講信用與承諾的安心搭檔，唯一課題是別讓日子過成例行公事",
    relationTag: "安穩磐石",
    chemistryStory:
      "雙土相見自帶信任感，兩個人都務實、重責任、不愛搞浮誇把戲，相處起來像老朋友一樣自在。長期走下去抗壓性極高，但偶爾要主動幫關係注入一點新鮮變化。",
    romanceHeadline: "最讓人安心的長跑磐石，定期加點儀式感就無可挑剔",
    romanceScript:
      "感情細水長流、很少大吵大鬧，但容易因為太習慣彼此而省掉浪漫。每季刻意安排一次沒去過的城市小旅行或換種約會形式，就能重新點亮心動感。",
    cohabitationScript:
      "雙土同居幾乎零戲劇化衝突，財務、家務與長輩互動都能穩穩接住；唯獨要刻意安排「不談家務帳單的純約會夜」。",
    businessHeadline: "信用與交付天花板的實體長青合夥",
    businessScript:
      "交付品質、合約信用與客戶口碑都極穩，適合做需要長期深耕的實體、地產、供應鏈或專業服務；建議定期找外部行銷/創意顧問刺激破圈。",
    businessEquityScript:
      "雙方都很重視長期資產累積與穩定現金流，適合採長線持股與固定季度分紅制，避免短線投機操作。",
    businessRiskScript:
      "雙土最大的商業風險是「太慢應變市場新趨勢」，每季強制做一次競品與新工具盤點，別讓穩健變成僵化。",
    moneyScript:
      "儲蓄與累積資產能力一流，幾乎不會亂花錢，但有時過於保守而錯過好機會。可提撥固定小額比例做長期指數或成長型配置。",
    conflictResetScript:
      "雙土生氣都是悶在心裡不爆發，久了變成冷淡距離。養成「不舒服 24 小時內溫和講出來」的習慣，就永遠不會積成大結。",
    eastWestTheme: "雙土共振帶來最高信任底盤：共鳴點在言出必行與抗壓度，修煉題在主動引入新刺激與即時表達內心委屈。",
  },
  土_金: {
    title: "土厚埋金・專業精實型",
    subtitle: "一方托底支持、一方精準變現，極具商業與成家實力的務實拍檔",
    relationTag: "實戰王牌",
    chemistryStory:
      "土生金是高度講求結果與品質的組合：土方願意扛起繁雜基礎工作，金方則擅長把資源淬鍊成高單價成果。兩人都不愛空談，重視「說到做到」，信任建立得非常快。",
    romanceHeadline: "務實可靠的高配伴侶：把心裡的感謝說出口，甜度立刻翻倍",
    romanceScript:
      "感情表達偏內斂務實，常常靠幫對方解決問題來示愛。記得把「謝謝你一直撐著」說出口，別讓務實掩蓋了原本很深的在乎。",
    cohabitationScript:
      "生活品質與理財秩序都極高，一起買房、裝潢或規劃家庭未來非常合拍；偶爾放輕鬆允許彼此犯點無傷大雅的小懶散會更舒服。",
    businessHeadline: "營運地基（土）× 高毛利變現（金）的頂配商業搭檔",
    businessScript:
      "堪稱「營運地基（土）× 商業變現／財務決策（金）」的頂配商業搭檔，執行紀律與利潤控管都在水準之上，非常適合長期共創事業。",
    businessEquityScript:
      "這組極適合建立標準化的公司治理與透明財報制度，土方穩住後勤與團隊，金方抓定價、大客戶談判與資本運作。",
    businessRiskScript:
      "兩人都偏重理性與效率，團隊管理上要記得多一點人文激勵與對外品牌溫度，避免顯得太冷硬。",
    moneyScript:
      "兩人都具備極強的理財觀念與風險意識，共同買房、創業或建立被動收入的成功率非常高，只需避免對小錢過於計較而影響生活情趣。",
    conflictResetScript:
      "土方覺得委屈時會沉默扛著，金方容易就事論事講得太冷硬。衝突時先肯定對方的付出，再一起調整流程，比追究責任有效十倍。",
    eastWestTheme: "土金相生是極度落地且重結果的結構：共鳴點在信用與高執行力，修煉題在為理性秩序注入更多感性溫度。",
  },
  土_水: {
    title: "堤岸引流・剛柔調衡型",
    subtitle: "一個築起秩序邊界，一個帶來靈活變通，互信就能化阻為流",
    relationTag: "邊界互補",
    chemistryStory:
      "土克水在關係裡代表「規則與彈性的對話」：土方希望凡事有計畫、有承諾，水方則偏好保留彈性、隨機應變。只要土方別過度控制、水方別讓對方找不到人，兩人能互相把路走寬。",
    romanceHeadline: "安全感與自由度的精妙平衡：給報備、不查勤最長久",
    romanceScript:
      "水方需要被信任的呼吸空間，土方需要被報備的安全感。建立「簡單說一聲去向，但不盤查細節」的默契，雙方都會舒服很多。",
    cohabitationScript:
      "土方把生活底盤顧穩，水方為家裡帶來美感與靈活解方。約定好固定支出與家務底線後，其餘時間尊重彼此的不同作息節奏。",
    businessHeadline: "靈活拓局（水）× 流程沉澱（土）的互補商模",
    businessScript:
      "水方負責市場應變、跨界資源與創意解法，土方負責把流動的機會沉澱成標準流程與穩定客群，合作時切忌朝令夕改。",
    businessEquityScript:
      "建議把水方帶進的專案轉化為可追蹤的里程碑結算，土方則掌管核心現金流與合約審核，讓彈性與紀律互相成全。",
    businessRiskScript:
      "水方點子換太快會讓土方無所適從；新方向必須先寫成一頁共識單並鎖定一個月的執行期不隨意翻盤。",
    moneyScript:
      "水方資金調度靈活但容易分散，土方偏好鎖定實體與長約。重大支出前先由土方評估底線、水方尋找最優惠條件，能省下不少冤枉錢。",
    conflictResetScript:
      "水方覺得被綁住就想逃避，土方覺得對方逃避就更想抓緊。遇到分歧時，水方先承諾「我不會消失，今晚我們好好談」，就能立刻穩住局面。",
    eastWestTheme: "土水相克是「堤岸與活水」的動態平衡：沒有堤岸水會散失，沒有活水土會乾裂，互相尊重邊界就能雙贏。",
  },
  金_金: {
    title: "雙劍合璧・俐落菁英型",
    subtitle: "效率、邊界感與品味都在線，講求對等尊重與高手過招的默契",
    relationTag: "菁英對等",
    chemistryStory:
      "兩股金氣在一起非常乾脆，不拖泥帶水、也不喜歡情緒勒索，雙方都重視個人空間與專業實力。相處起來很有格調，只要避免在誰更有主見上暗中較勁，能成為彼此最硬的靠山。",
    romanceHeadline: "高格調的對等伴侶：偶爾卸下盔甲示弱，關係瞬間升溫",
    romanceScript:
      "彼此都獨立自主，有時獨立過頭反而顯得客氣。偶爾卸下防備示弱一次、讓對方照顧你，會讓這段關係從「高配隊友」昇華為真正的靈魂伴侶。",
    cohabitationScript:
      "兩人對整潔、隱私與品味都有高要求，非常適合維持「高質感、各有一張書桌或獨立空間」的現代伴侶生活。",
    businessHeadline: "高決策效率的菁英戰隊，成敗關鍵在「單一最終拍板權」",
    businessScript:
      "決策快、標準高、談判硬氣，非常適合金融、法律、科技、精品或高門檻顧問業；兩人都能獨當一面，適合按專業領域各自領軍。",
    businessEquityScript:
      "雙金合夥最忌諱權責重疊！開局即明確定義「A 領域誰最終拍板、B 領域誰最終拍板」，並設定清晰的股權退出估值公式。",
    businessRiskScript:
      "兩人都太強硬時容易在談判桌上互不相讓，建立「有爭議就用數據/客戶反饋投票」的客觀仲裁機制最有效。",
    moneyScript:
      "金錢界線清楚、財務紀律極佳，AA 或透明公帳都能運作順暢，記得也要留一點「不計回報的快樂基金」犒賞彼此。",
    conflictResetScript:
      "雙金吵架最容易變成冷冰冰的邏輯攻防戰。誰先幽默自嘲一句或遞上一杯對方喜歡的飲料，就能瞬間把劍拔弩張化為會心一笑。",
    eastWestTheme: "雙金共振象徵高度自律與邊界感：共鳴點在效率與對等尊重，修煉題在練習把柔軟脆弱也當成信任的一部分。",
  },
  金_水: {
    title: "清泉洗劍・智謀共振型",
    subtitle: "理智與直覺完美串聯，溝通深度極高，越聊越佩服彼此",
    relationTag: "智識靈魂",
    chemistryStory:
      "金生水是思維層次極高的組合：金方把複雜混亂的局勢切出清晰骨架，水方則把細節、人性與長遠變化補得滴水不漏。你們的對話常常充滿洞察，相處有種靜謐而高級的默契。",
    romanceHeadline: "思維同頻的高階知音伴侶，多點肢體溫度甜度翻倍",
    romanceScript:
      "心智契合度極高，不容易為無聊小事吵架，但有時兩人都偏理性冷靜，少了點肢體溫度與直白告白。多一點擁抱與感性誇獎，甜度會立刻翻倍。",
    cohabitationScript:
      "居家節奏安靜清爽、彼此尊重隱私，是幾乎不吵架的高質感組合；只要留意別各自滑手機滑到忘記互動就行。",
    businessHeadline: "架構師（金）× 操盤軍師（水）的高毛利智囊合夥",
    businessScript:
      "極具軍師與操盤手氣質的合夥：金方定策略、產品標準與商業模式，水方做研究、人脈串聯與市場風控佈局，低調卻很會賺高毛利的專業財。",
    businessEquityScript:
      "雙方都重專業與長期邏輯，適合採績效與知識產權並重的持股架構，財務透明就能走得非常久。",
    businessRiskScript:
      "金水偏冷靜審慎，有時會因為「研究太透徹、想得太完美」而錯過第一波市場紅利，建議設定決策截止日強制上線。",
    moneyScript:
      "對市場趨勢與風險控管都很敏銳，適合共同研究長線資產配置；留意別因為過度分析而在好機會前猶豫太久。",
    conflictResetScript:
      "這組很少大吼大叫，但容易陷入「各自退回理智殼裡變疏離」。察覺氣氛變冷時，直接說一句「我其實是在乎你的，只是剛才語氣硬了點」，立刻破冰。",
    eastWestTheme: "金水相生代表冷靜智識的流動：共鳴點在極高的溝通深度與策略眼光，修煉題在為理性互動多加一點感性熱度。",
  },
  水_水: {
    title: "雙海交匯・靈性共鳴型",
    subtitle: "感知力與同理心極強，像照鏡子一樣懂彼此，關鍵在拉回現實落地",
    relationTag: "靈感同頻",
    chemistryStory:
      "雙水相遇充滿敏銳直覺與豐富想像，一個眼神就能讀懂對方今天心情好不好。你們在藝術、音樂、心理與深度對話上有說不完的話題，唯一要小心的是別讓焦慮互相傳染。",
    romanceHeadline: "像照鏡子般懂彼此的靈魂伴侶，直白說愛比猜心更輕鬆",
    romanceScript:
      "溫柔體貼、情緒價值給得很滿，但兩個人都容易替對方多想而委屈自己。練習「有話直說、不必猜心」，會讓彼此愛得更輕鬆長久。",
    cohabitationScript:
      "兩人都重氛圍與感官體驗，容易把家佈置得像精品民宿；日常帳單與採買建議設自動化提醒，省去瑣事消耗。",
    businessHeadline: "創意編輯與跨境整合雙核，成敗關鍵在「落地截止日」",
    businessScript:
      "創意、編輯整理、內容、跨境貿易與人際整合力都很突出；合作時建議搭配明確的週進度表與硬性截止日，把源源不絕的靈感真正變現。",
    businessEquityScript:
      "兩人重感覺與默契，合夥初期務必請會計/法務把帳務與分潤寫成固定公式，避免未來因記憶落差產生心結。",
    businessRiskScript:
      "雙水同時陷入猶豫或情緒低潮時容易互相放大焦慮，專案推進一定要拆成可量化的小里程碑逐一打勾。",
    moneyScript:
      "容易隨心情消費或因為心軟幫人買單。把固定儲蓄自動化、並約定「超過一定金額先互問一句」，財務就會穩如泰山。",
    conflictResetScript:
      "兩個人都很會察覺對方情緒，卻可能同時陷入內耗沉默。換個輕鬆場景（例如去咖啡廳或海邊散步）邊走邊聊，最容易把心結溫柔解開。",
    eastWestTheme: "雙水共振擁有極強直覺與共情力：共鳴點在靈性理解與創意爆發，修煉題在建立穩定的現實執行與情緒界線。",
  },
};

/**
 * 12 Earthly Branches (夫妻宮/日支) Specific Interactions
 * Covers all 6 六合, 4 三合局, 6 六沖, plus 同支 & 平穩.
 */
const SIX_COMBO_DB: Record<string, { tag: string; romance: string; business: string }> = {
  子丑: {
    tag: "子丑合土・踏實黏著",
    romance: "私下相處自帶安心濾鏡，一方的敏感剛好被另一方的穩重接住，很適合共同成家過日子。",
    business: "靈活情報（子）與穩健落實（丑）緊密咬合，屬於越合作越有默契的長線信託結構。",
  },
  寅亥: {
    tag: "寅亥合木・相惜共榮",
    romance: "兩人在生活裡彼此欣賞、很願意替對方著想，私下相處輕鬆又充滿共同成長的暖意。",
    business: "企劃開拓與彈性資源天然合拍，合作推進阻力低，很容易一起把小案子做大。",
  },
  卯戌: {
    tag: "卯戌合火・溫情升溫",
    romance: "外在看似不同調，私下關起門來卻特別黏糊投緣，越相處越懂得照顧彼此的柔軟面。",
    business: "品牌美學與務實守信結合，在客戶服務與口碑經營上特別能擦出高回購火花。",
  },
  辰酉: {
    tag: "辰酉合金・精實對頻",
    romance: "生活步調俐落講默契，兩人都重視體面與生活品質，在理財與未來規劃上極易達成共識。",
    business: "庫藏資源（辰）與精準變現（酉）高度合拍，是極具商業紀律與財務爆發力的合夥訊號。",
  },
  巳申: {
    tag: "巳申合水・智巧互補",
    romance: "互動既帶火花又帶點鬥嘴趣味，聰明人遇上聰明人，只要少一點試探就越處越上癮。",
    business: "市場嗅覺與果決執行相扣，但偶爾夾帶合中帶刑的較勁，事前訂清權責就能發揮最大戰力。",
  },
  午未: {
    tag: "午未合土・暖陽相守",
    romance: "私下氛圍溫暖有煙火氣，彼此很願意在生活裡付出與照顧，是最具長相廝守潛力的六合之一。",
    business: "對外熱度與對內穩健無縫銜接，合作信任感極高，適合共同經營品牌或長線事業。",
  },
};

const SIX_CLASH_DB: Record<string, { tag: string; romance: string; business: string }> = {
  子午: {
    tag: "子午沖・水火作息拉鋸",
    romance: "一個偏靜偏晚睡、一個偏急偏直球，情緒一來容易瞬間對撞；保留各自獨處空間反而更甜。",
    business: "策略派與衝刺派容易在節奏上互不相讓，把「研究決策」與「市場執行」切開負責就能化沖為動能。",
  },
  丑未: {
    tag: "丑未沖・原則底線角力",
    romance: "兩人都很固執、對居家習慣與金錢安全感有不同堅持，生氣易冷戰，務必約定當日溝通不留隔夜。",
    business: "屬於資源與資產配置的拉鋸，合夥帳目與支出權限必須透明白紙黑字，避免各自暗中堅持。",
  },
  寅申: {
    tag: "寅申沖・變動與效率碰撞",
    romance: "相處節奏快、彼此都好強，容易因臨時變動計畫或講話太直而擦槍走火，切忌在氣頭上翻舊帳。",
    business: "開拓速度極快但方向易分歧，適合各自掌管不同區域或業務線，定期對齊目標而不互相微管理。",
  },
  卯酉: {
    tag: "卯酉沖・審美與人際邊界",
    romance: "在社交圈、異性邊界或生活美學細節上容易各有標準，把敏感界線坦白講清就能避開猜忌。",
    business: "創意柔軟派與標準嚴苛派正面交鋒，訂出客觀的客戶數據驗收標準，就能把爭執變品質升級。",
  },
  辰戌: {
    tag: "辰戌沖・掌控欲與責任拉扯",
    romance: "雙方都想用自己的方式把家顧好，反而容易變成「誰說了算」的暗自角力，輪流主導最和諧。",
    business: "兩個強大庫藏相沖代表資源爭奪或路線之爭，開局就把最終拍板權與股權邊界定死是唯一解。",
  },
  巳亥: {
    tag: "巳亥沖・思維與行動反差",
    romance: "一個想很多卻不說、一個急著馬上要答案，容易陷入追逃循環；約定冷靜 20 分鐘再對話最有效。",
    business: "多變想法與快速落地容易互踩煞車，所有合作決議寫成書面待辦清單，減少口頭落差。",
  },
};

const THREE_HARMONY_GROUPS: { branches: string[]; tag: string; romance: string; business: string }[] = [
  {
    branches: ["申", "子", "辰"],
    tag: "申子辰三合水局・智識共流",
    romance: "私下溝通深度極佳，兩人都偏重精神交流與默契理解，相處起來靈活不呆板。",
    business: "情報、渠道與資源串聯力極強，合作時很擅長抓市場趨勢與跨界整合。",
  },
  {
    branches: ["寅", "午", "戌"],
    tag: "寅午戌三合火局・熱情同盟",
    romance: "日常互動自帶正向熱度與行動力，一起旅行、辦活動或共同築夢特別有生命力。",
    business: "團隊士氣與品牌推廣力拉滿，適合一起衝刺高曝光、高成長的市場舞台。",
  },
  {
    branches: ["巳", "酉", "丑"],
    tag: "巳酉丑三合金局・紀律成器",
    romance: "感情裡重信用、重品質，一旦確認關係就會非常務實地把未來一步步落實。",
    business: "極具商業變現與財務紀律的三合局，合作容易做出高毛利、高口碑的專業成果。",
  },
  {
    branches: ["亥", "卯", "未"],
    tag: "亥卯未三合木局・溫潤共長",
    romance: "相處氛圍溫柔包容、懂得彼此體諒，是越相處越像家人般自然舒心的長情組合。",
    business: "策劃、內容與人際協作極順暢，適合長期經營品牌社群、設計或教育服務。",
  },
];

export function lookupDayBranchInteraction(zA: string, zB: string): DayBranchInteractionDetail {
  if (!zA || !zB) {
    return {
      type: "平穩",
      tag: "平穩無硬沖",
      romance: "夫妻宮無明顯硬沖，私下相處節奏自然，靠共同生活習慣累積安全感。",
      business: "底層合作節奏平穩無劇烈耗損，照明確分工推進即可。",
    };
  }
  if (zA === zB) {
    return {
      type: "同支",
      tag: `夫妻宮同支【${zA}${zB}】`,
      romance: "生活作息與私下習慣高度相似，很容易懂對方累點，只需留意別同時固執冷處理。",
      business: "做事慣性與直覺判斷相近、溝通成本低，合作時建議刻意找外部視角補足盲區。",
    };
  }
  for (const [k, v] of Object.entries(SIX_COMBO_DB)) {
    if (k.includes(zA) && k.includes(zB)) {
      return { type: "六合", ...v };
    }
  }
  for (const [k, v] of Object.entries(SIX_CLASH_DB)) {
    if (k.includes(zA) && k.includes(zB)) {
      return { type: "六沖", ...v };
    }
  }
  const tri = THREE_HARMONY_GROUPS.find((g) => g.branches.includes(zA) && g.branches.includes(zB));
  if (tri) {
    return { type: "三合", tag: tri.tag, romance: tri.romance, business: tri.business };
  }
  return {
    type: "平穩",
    tag: `日支【${zA}${zB}】平和並行`,
    romance: "私下相處少戲劇化拉扯，屬於細水長流型，主動安排共同體驗能讓感情持續加溫。",
    business: "合作節奏中正平穩、不易情緒內耗，靠書面目標與季度覆盤就能穩步成長。",
  };
}

/**
 * ZiWei Mutual Flying SiHua × 12 Palaces Specific Readings (48 Distinct Entries!)
 */
export const ZIWEI_FLYING_PALACE_DB: Record<
  "化祿" | "化權" | "化科" | "化忌",
  Record<string, string>
> = {
  化祿: {
    命宮: "你天然帶給對方好心情與被肯定的鬆弛感，對方跟你相處時特別容易展現真實可愛的一面。",
    兄弟宮: "雙方朋友圈、手足或日常金流互動順暢，容易透過共同人脈牽出意想不到的好機會。",
    夫妻宮: "極佳的感情甜度與緣分加分！你對對方而言很有戀愛吸引力，相處越久越懂得疼惜彼此。",
    子女宮: "兩人在一起特別有玩心、創意與生活火花，適合一起養寵物、旅行或共同孵化新專案。",
    財帛宮: "你的思維與資源能直接幫對方打開財路或提升商業價值，是非常帶財的實質貴人訊號。",
    疾厄宮: "你的陪伴對對方具有安撫身心的效果，對方在你身邊比較容易卸下緊繃與焦慮。",
    遷移宮: "一起出門、跨界合作或共同面對外在場合時特別體面加分，能幫對方拓寬視野與舞台。",
    交友宮: "對方會把你視為極具價值的核心盟友，彼此在團隊協作與人脈互換上非常愉快。",
    官祿宮: "你能點燃對方的事業企圖心或提供關鍵助力，在工作目標與職涯選擇上特別旺對方。",
    田宅宮: "對共同居家氛圍、置產與家庭安定感極為友善，住在一起或共建工作室會很有歸屬感。",
    福德宮: "精神層面高度投契，對方跟你聊天、分享心事時會覺得內心被深深滋養與理解。",
    父母宮: "對方欣賞你的氣度與見識，你在關鍵時刻給出的建議很容易被對方聽進去並視為提攜。",
  },
  化權: {
    命宮: "你在對方眼裡很有份量與主導力，適度給建議會讓對方佩服，但管太細會讓對方有壓力。",
    兄弟宮: "在日常分工、資源調度上你偏向積極主導，只要先溝通好界線就能把效率拉得很高。",
    夫妻宮: "你在關係中容易扛起決定權與責任感，對方其實依賴你的果斷，但要留給對方發聲空間。",
    子女宮: "對於共同計畫、創意執行或生活標準要求較高，適合當推動進度的專案領航員。",
    財帛宮: "你會強烈影響對方的理財與賺錢節奏，適合由你協助定財務目標，但消費細節宜給彈性。",
    疾厄宮: "你對對方的生活習慣與健康作息容易操心叮嚀，用關心代替催促會讓對方更願意配合。",
    遷移宮: "一起出外洽公或開拓新市場時你很有魄力，能幫對方擋風遮雨並打開新局面。",
    交友宮: "在共同社交圈裡你自然具備領袖氣場，能替對方撐場面，但也別過度介入對方的私交。",
    官祿宮: "你對對方的事業標準要求很高，既是督促對方升級的教練，也是能一起打硬仗的戰友。",
    田宅宮: "對於居家環境、家務規則或置產決策很有主見，事先分工好各自負責的區域最和諧。",
    福德宮: "你的想法會直接撼動對方的價值觀與心態，正向鼓勵能給對方強大底氣，切忌強壓觀點。",
    父母宮: "雙方在長輩互動或權威立場上容易各有堅持，用尊重與協商取代硬碰硬會順暢許多。",
  },
  化科: {
    命宮: "對方非常欣賞你的氣質、品味與談吐，相處過程講道理、有分寸，很少出現失控場面。",
    兄弟宮: "彼此在日常往來與財務上重視體面與信用，遇到狀況能理性拆解、互相給台階下。",
    夫妻宮: "關係裡自帶溫柔濾鏡與書卷默契，就算意見不同也傾向優雅溝通，是細水長流的貴人緣。",
    子女宮: "兩人很適合一起學習、看展、創作或交流美學，互動充滿知性趣味與互相啟發。",
    財帛宮: "你的專業口碑與穩健判斷能幫對方避開財務盲點，屬於靠智慧與品牌慢慢滾大的財緣。",
    疾厄宮: "當對方身心疲憊或卡關時，你總能用冷靜溫和的方式幫對方整理思緒、找回平衡。",
    遷移宮: "兩人在外人眼中極為登對有質感，一起出席公開場合或合作發表特別容易贏得好評。",
    交友宮: "你對對方而言是值得信賴的智囊摯友，彼此互相信任專業，不會為了小利傷和氣。",
    官祿宮: "你在對方的職涯裡扮演軍師與名譽加分者，能幫對方把工作成果包裝得更專業出色。",
    田宅宮: "喜歡把共同空間打理得清爽有品味，居家生活重視秩序、安靜與彼此的隱私尊重。",
    福德宮: "精神交流乾淨舒服，彼此能聊深層想法也能尊重差異，是很難得的知音級陪伴。",
    父母宮: "你在對方眼中很有教養與可靠度，在重要文件、合約或長輩溝通上能提供很穩的協助。",
  },
  化忌: {
    命宮: "對方特別在意你的一舉一動，這種高關注既是深層牽掛，也容易因為太在意而產生小誤會。",
    兄弟宮: "在金錢往來、借貸或共同朋友議題上容易踩到敏感點，帳目與界線講清楚就沒事。",
    夫妻宮: "情感黏著度與在意度極高，容易因為太怕失去而試探對方；把不安直接說出來反而最解套。",
    子女宮: "在生活娛樂步調、合作細節或付出比例上容易覺得不平衡，別把期待藏在心裡等對方猜。",
    財帛宮: "雙方金錢觀與安全感門檻不同，大筆開銷或合夥資金務必白紙黑字、分帳透明。",
    疾厄宮: "情緒張力容易直接影響睡眠與疲勞感，相處時記得保留各自的獨處回血時間。",
    遷移宮: "一起出門或處理對外事務時節奏容易一快一慢，提前講好行程底線就能避開旅途摩擦。",
    交友宮: "別讓旁人的閒言閒語或社交比較影響你們的信任，有疑問直接問本人最可靠。",
    官祿宮: "若一起工作，雙方對進度與細節的焦慮容易放大，切忌把職場壓力原封不動帶回生活裡。",
    田宅宮: "對居家整潔度、作息或家庭責任的標準較不同，住在一起前先把生活公約談好非常關鍵。",
    福德宮: "內心容易替對方腦補太多戲碼，養成「有疑慮 24 小時內溫和求證」就能化解九成內耗。",
    父母宮: "在面子問題、長輩期待或原則底線上容易較真，多留三分餘地給彼此台階就能長久和睦。",
  },
};

export function lookupZiWeiFlyingNote(
  siHua: "化祿" | "化權" | "化科" | "化忌",
  palaceName: string
): string {
  const map = ZIWEI_FLYING_PALACE_DB[siHua];
  const cleanKey = Object.keys(map).find((k) => palaceName.includes(k.replace("宮", "")));
  return cleanKey ? map[cleanKey] : map.命宮;
}

export function lookupZiWeiFlyingLensTips(
  siHua: "化祿" | "化權" | "化科" | "化忌",
  palaceName: string
): { romanceTip: string; businessTip: string } {
  const isLovePalace = ["夫妻", "福德", "子女", "田宅", "疾厄"].some((k) => palaceName.includes(k));
  const isBizPalace = ["官祿", "財帛", "遷移", "交友", "兄弟"].some((k) => palaceName.includes(k));

  if (siHua === "化祿") {
    return {
      romanceTip: isLovePalace
        ? "伴侶加分核心位：直接提升親密甜度與相處鬆弛感，多在這領域創造共同儀式。"
        : "間接助攻伴侶氛圍：把這份資源與好運帶回生活裡，感情底氣更足。",
      businessTip: isBizPalace
        ? "商業帶財核心位：可直接轉化為業績、人脈或實質現金流，適合深度綁定合作。"
        : "團隊潤滑劑：能讓合作氣氛更融洽，減少公事磨合的緊繃感。",
    };
  }
  if (siHua === "化權") {
    return {
      romanceTip: isLovePalace
        ? "感情主導權焦點：熱烈負責但也容易管太細，給對方選擇權比替對方決定更討喜。"
        : "生活推動力：適合由飛星方主動推進重要生活規劃（旅行、置產、進修）。",
      businessTip: isBizPalace
        ? "合夥執行引擎：非常適合扛起專案拍板與績效推進，只需事前劃清管轄邊界。"
        : "管理風格提醒：避免將強勢控制欲帶進非核心事務，授權能放大戰力。",
    };
  }
  if (siHua === "化科") {
    return {
      romanceTip: isLovePalace
        ? "情緒貴人與書卷濾鏡：吵架容易理性收場，是很懂得給彼此台階下的優雅配置。"
        : "品味共鳴位：適合一起看展、學習或打造質感生活圈。",
      businessTip: isBizPalace
        ? "品牌口碑與智囊位：能幫合作項目拉高專業度、公信力與高單價定位。"
        : "合夥信任加分：重信用、講條理，遇到分歧能靠理性協議解套。",
    };
  }
  return {
    romanceTip: isLovePalace
      ? "親密敏感觸發點：代表極度在意而非無緣，直接講出脆弱與底線比冷戰試探有效十倍。"
      : "日常壓力移轉提醒：別把外務焦慮帶回親密對話，留出各自冷卻時間。",
    businessTip: isBizPalace
      ? "合夥風控必設防火牆：此宮位涉及錢、權或對外交付，務必白紙黑字寫清條款與驗收標準。"
      : "情緒切分提醒：公私分明，避免私下情緒起伏干擾商業理性決策。",
  };
}

/**
 * Western Synastry Planet-Pair Specific Meanings (ALL 28 Pairs across 7 Core Planets!)
 * Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn -> C(7,2)+7 = 28 pairs
 * Distinguishes Fusion (合相) vs Harmony (拱/六分) vs Tension (刑/沖) + domain routing!
 */
export const SYNASTRY_PAIR_DB: Record<string, SynastryPairEntry> = {
  "Sun_Sun": {
    domain: "both",
    fusion: "雙太陽合相帶來極強的身份認同與並肩氣場，看世界的主軸一致，但兩人都想當主角時要輪流拿麥克風。",
    harmony: "雙方核心人生目標與價值觀高度對齊，對未來的方向感不謀而合，很適合一起打拼長遠計畫。",
    tension: "兩個人都很有主見與自我意識，容易在「這件事該聽誰的」上暗自較勁，劃分各自的主場最關鍵。",
  },
  "Moon_Sun": {
    domain: "romance",
    fusion: "經典的日月合相靈魂絆繫！一方的陽光直接照進另一方的內心深處，天生有種「認識很久」的歸屬感。",
    harmony: "經典的「太陽照亮月亮」高分配置：一方給方向與肯定，一方給溫柔承接與照顧，極具長久相守潛力。",
    tension: "外在理性目標與內在情緒需求容易錯位，做決定前多問一句「你心裡覺得舒服嗎」，就能瞬間化開隔閡。",
  },
  "Mercury_Sun": {
    domain: "business",
    fusion: "太陽點亮水星思維：一方提願景、另一方立刻能整理出清晰論述與落地文字，開會與共創極度暢快。",
    harmony: "雙方溝通頻率極順，討論正事或聊人生都能迅速抓住重點，互相啟發新視角。",
    tension: "一方覺得對方講話太自我、另一方覺得對方太愛挑語病；討論重要議題改用條列重點能省下大量口舌。",
  },
  "Sun_Venus": {
    domain: "romance",
    fusion: "強烈的好感與賞識濾鏡！對方單純站在那裡就讓你覺得賞心悅目，相處氣氛天生甜美鬆弛。",
    harmony: "天生互有好感與欣賞默契，對方很容易帶出你最有魅力、最自信的一面，合作與戀愛都很討喜。",
    tension: "雖然吸引力很強，但在社交步調或面子期待上容易有落差，避免用討好換認同，做自己最加分。",
  },
  "Mars_Sun": {
    domain: "both",
    fusion: "點火級的行動共振！在一起幹勁與張力同時拉滿，非常適合共同創業或衝刺高難度目標，只需防脾氣互點。",
    harmony: "彼此能激發出強烈的企圖心與行動勇氣，在一起會變得很敢嘗試新舞台，是極佳的事業與成長催化劑。",
    tension: "互動帶著競爭與督促張力，說者無心但聽者容易覺得被挑釁，把這股衝勁一起對準外部目標威力最大。",
  },
  "Jupiter_Sun": {
    domain: "business",
    fusion: "超強貴人放大相！木星方能讓太陽方自信與格局翻倍，雙方在一起特別容易遇到好機會與樂觀紅利。",
    harmony: "極佳的貴人運與格局共振，相處充滿笑聲、寬容與大局觀，對事業擴張與共同成長非常加分。",
    tension: "兩人一起容易把計畫畫得太大、過度樂觀花錢或答應過頭，記得加一道冷靜的預算核對。",
  },
  "Saturn_Sun": {
    domain: "business",
    fusion: "厚重且長線的契約感！關係不會只是玩玩，土星方會幫太陽方落地築基，但小心批評太重傷了熱情。",
    harmony: "極具可靠度與長線承諾的穩固相位！一方帶來穩定結構與經驗，一方帶來活力，很適合長期合夥或婚姻。",
    tension: "土星方容易不自覺給太陽方高標準壓力，太陽方則覺得被限制；用「一起設定標準」取代「單向審核」最解套。",
  },
  "Moon_Moon": {
    domain: "romance",
    fusion: "雙月亮合相讓情緒頻率幾乎同步，對方還沒開口你就猜到他在想什麼，居家生活默契極高。",
    harmony: "情緒頻率與居家生活習慣極為合拍，累的時候待在同一個空間不用講話也能感到完全放鬆。",
    tension: "彼此尋求安全感的方式截然不同——一方想黏著傾訴、一方想安靜獨處，先理解這個差異就能大幅減少誤會。",
  },
  "Mercury_Moon": {
    domain: "both",
    fusion: "理性語言與內在感受完美接軌，一方能精準說出另一方藏在心裡的感受，是非常好聊的知心組合。",
    harmony: "情感與理智溝通流暢，無論談心還是開工作覆盤會，都能既講道理又顧到彼此感受。",
    tension: "一方還在處理情緒，另一方已經急著分析對錯給解法；記住「先共情三分鐘，再談解決方案」。",
  },
  "Moon_Venus": {
    domain: "romance",
    fusion: "極度溫柔療癒的甜寵相位！彼此懂得照顧對方的小情緒，日常相處充滿體貼、美感與高情緒價值。",
    harmony: "相處如沐春風，對居家佈置、美食旅行與親密互動有極高共鳴，是很能互相滋養的暖心配置。",
    tension: "兩人都很在意關係裡的感受，反而容易過度敏感或委屈求全，偶爾直白說出小任性會更健康。",
  },
  "Mars_Moon": {
    domain: "romance",
    fusion: "情緒與激情直接點燃，愛得真誠濃烈且保護欲強，但情緒波動也來得快，需要溫柔降溫技巧。",
    harmony: "情感直接熱烈、行動力互補，一方能帶動另一方走出猶豫，在生活與親密互動上充滿真實生命力。",
    tension: "一方的直白急躁容易不小心刺痛另一方柔軟的情緒點，溝通時放慢語速、先安撫再講事最有效。",
  },
  "Jupiter_Moon": {
    domain: "romance",
    fusion: "極具療癒與慷慨氛圍的情感福星相！待在彼此身邊心情會自然變好，很願意為對方大方付出。",
    harmony: "雙方能給彼此滿滿的情緒寬容與生活樂趣，家庭與共同生活氛圍特別開朗富足。",
    tension: "情緒上容易互相放縱或過度承諾，日常開銷與生活節奏適度留一點節制會更長久。",
  },
  "Moon_Saturn": {
    domain: "both",
    fusion: "深沉的責任羈絆：土星方會默默扛起照顧責任，但表達偏內斂，月亮方需要多一點口頭暖意才不會覺得冷。",
    harmony: "極穩定的長線安全感相位！一方用務實行動守住生活底盤，讓另一方的情緒有處可安放。",
    tension: "容易出現「一方覺得不被理解、一方覺得對方太敏感」的距離感，刻意增加日常溫柔肯定就能破冰。",
  },
  "Mercury_Mercury": {
    domain: "business",
    fusion: "雙水星合相代表腦迴路神同步！開會、腦力激盪、寫企劃或日常聊天完全零代溝，效率極高。",
    harmony: "思考節奏與表達方式高度契合，合作討論能迅速收斂共識，是絕佳的智囊搭檔。",
    tension: "看問題的角度與說話習慣南轅北轍，容易雞同鴨講；重要結論務必寫成簡短文字確認。",
  },
  "Mercury_Venus": {
    domain: "both",
    fusion: "甜度與文采兼具的溝通相位！聊天永遠不冷場，也非常適合共同做品牌文案、美學設計或公關洽談。",
    harmony: "說話客氣悅耳、懂得讚美與傾聽，無論談戀愛還是對外談商務合作都特別能贏得好感。",
    tension: "有時為了顧及氣氛和諧而不敢直接講出真正介意的點，學會溫柔而堅定地表達底線最關鍵。",
  },
  "Mars_Mercury": {
    domain: "business",
    fusion: "高能辯論與執行加速相！想法一出立刻動手幹，特別適合快節奏專案與談判攻防，但別把鬥嘴變吵架。",
    harmony: "思維敏捷加上執行俐落，一方定策略、一方立刻落地推進，工作效率極為亮眼。",
    tension: "講話容易帶刺或急著打斷對方，開會與爭執時約定「讓對方把整句話講完再回應」能立刻降火。",
  },
  "Jupiter_Mercury": {
    domain: "business",
    fusion: "大局觀與細節思維的夢幻連動！一起發想商業模式、課程內容或跨界策略特別容易蹦出大格局點子。",
    harmony: "視野互相拓寬，聊天充滿知識含量與樂觀啟發，非常適合共同學習、創業或做顧問合作。",
    tension: "討論容易越講越發散、細節過於樂觀，每次腦力激盪結束前強制收斂出 3 條本週落地動作。",
  },
  "Mercury_Saturn": {
    domain: "business",
    fusion: "極具專業嚴謹度的合約與策略相位！適合一起做精密規劃、法務審核與長線商業架構，但溝通別太嚴肅。",
    harmony: "一方出靈感、一方幫把關邏輯與可行性，合作產出的計畫書與執行細節往往滴水不漏。",
    tension: "水星方容易覺得土星方愛挑毛病潑冷水，土星方覺得對方想太輕率；把審核放在提案後半段就能雙贏。",
  },
  "Venus_Venus": {
    domain: "romance",
    fusion: "雙金星合相讓審美、品味、愛的方式幾乎複製貼上，一起挑餐廳、旅行或做美學品牌天生合拍。",
    harmony: "審美品味、約會喜好與消費觀高度一致，相處氛圍優雅愉快，很少為生活品味起爭執。",
    tension: "雙方表達愛意與花錢享受的偏好不太一樣，尊重彼此的審美與購物自由，反而能互相開拓眼界。",
  },
  "Mars_Venus": {
    domain: "romance",
    fusion: "公認最強烈的浪漫化學反應與費洛蒙磁場！一眼心動、張力鮮活，互動充滿火花與主動感。",
    harmony: "熱情與溫柔完美配速，既保有長久的心動吸引力，又能把這股熱能轉化為共同創作與生活樂趣。",
    tension: "吸引力與占有欲同時拉滿，愛起來濃烈、鬧彆扭也戲劇化，記得把熱情留給約會而不是冷戰試探。",
  },
  "Jupiter_Venus": {
    domain: "both",
    fusion: "最討喜的「財富與愛意雙放大」福星相！在一起特別容易享福、開拓好人緣與吸引優質商業資源。",
    harmony: "慷慨大方、相處氣氛輕鬆奢華，無論是伴侶生活品質還是合夥賺取品牌溢價都非常加分。",
    tension: "兩人聚在一起太開心容易預算超支或過於享樂，先鎖好儲蓄與成本底線再盡情享受就完美。",
  },
  "Saturn_Venus": {
    domain: "both",
    fusion: "深沉長情的承諾相位！關係重視忠誠、信用與實際保障，時間越久越顯出彼此的可靠份量。",
    harmony: "極佳的長線婚姻與穩健理財配置：愛得務實、合作講信用，能一起把感情與資產越滾越穩。",
    tension: "金星方容易覺得不夠浪漫或被管太緊，土星方則擔心付出沒回報；定期刻意安排溫柔約會能化解冰冷感。",
  },
  "Mars_Mars": {
    domain: "business",
    fusion: "雙火星合相帶來超強衝刺力與拚勁！一起打專案、運動或開拓市場速度驚人，但兩人都急時別互踩油門。",
    harmony: "行動節奏與執行爆發力非常合拍，說走就走、做事俐落，一起推進專案或旅行超帶勁。",
    tension: "兩個人脾氣與做事步調都偏直接，意見不合時火力容易瞬間升高，切忌硬碰硬爭輸贏。",
  },
  "Jupiter_Mars": {
    domain: "business",
    fusion: "商業擴張與業務衝鋒的核能相位！敢拚敢衝且自帶好運氣場，極適合一起打品牌成長戰。",
    harmony: "行動力遇上大格局，做起事來氣勢十足且容易拿到超預期成果，是極佳的開拓型合夥指標。",
    tension: "雙雙冒進時容易忽略風險控管與細節交付，重要投資或擴編前務必設好停損線。",
  },
  "Mars_Saturn": {
    domain: "business",
    fusion: "「油門＋煞車」的紀律鍛造相！能把衝勁變成持久戰力，但初期磨合若沒分清權責會覺得互相卡住。",
    harmony: "極具耐力與專業紀律的實戰配置：一方攻堅、一方穩控節奏，特別適合打長週期的硬仗。",
    tension: "一方想快刀斬亂麻、一方想反覆驗證再動手，把「試點速度」與「正式上線門檻」切分開就能共贏。",
  },
  "Jupiter_Jupiter": {
    domain: "business",
    fusion: "雙木星合相代表人生視野、致富哲學與格局高度共振，一起規劃大藍圖特別容易吸引同頻貴人。",
    harmony: "對未來願景與成長步調契合，彼此鼓勵大方且不計較小利，合作與相處都很開闊。",
    tension: "對規模擴張與風險承受度看法不同，訂下可量化的階段性目標就能把大願景收斂落地。",
  },
  "Jupiter_Saturn": {
    domain: "business",
    fusion: "經典的「擴張（木）× 穩健（土）」商界黃金結構！一個看機會、一個控風險，能把事業做得既大又穩。",
    harmony: "極罕見的長期成事相位：既有成長爆發力又有制度與財務底盤，非常適合合夥創業或共同置產。",
    tension: "進攻與防守的節奏常互相拉扯，採「核心業務穩守、邊緣預算試錯」的雙軌策略最能化阻為力。",
  },
  "Saturn_Saturn": {
    domain: "business",
    fusion: "雙土星合相帶來高度一致的責任感與抗壓底線，兩人都能扛事，記得別讓嚴肅壓力蓋過生活樂趣。",
    harmony: "對規則、信用與長期承諾有天然默契，面對低谷時能並肩咬牙撐過，是極可靠的長線戰友。",
    tension: "兩人各自堅持不同套標準與界線，合作前把制度與底線攤開寫成共識，就不會暗自較勁。",
  },
};

export function lookupSynastryPairDetail(
  keyA: string,
  keyB: string,
  nature: "和諧" | "張力" | "融合"
): { meaning: string; domain: "romance" | "business" | "both" } {
  const sorted = [keyA, keyB].sort().join("_");
  const entry = SYNASTRY_PAIR_DB[sorted];
  if (!entry) {
    return {
      domain: "both",
      meaning:
        nature === "張力"
          ? "雙方在這個星體維度節奏不同，刻意保留溝通緩衝反而能激發互補成長。"
          : "雙方在這個星體維度自然同頻，互動流暢且容易累積長期信任。",
    };
  }
  const meaning =
    nature === "融合" ? entry.fusion : nature === "張力" ? entry.tension : entry.harmony;
  return { meaning, domain: entry.domain };
}

export function lookupSynastryPairMeaning(
  keyA: string,
  keyB: string,
  nature: "和諧" | "張力" | "融合"
): string {
  return lookupSynastryPairDetail(keyA, keyB, nature).meaning;
}


// ============================================================================
// GENSHU · 玄樞 — 雙人合盤古典理法出處與反套版結論庫（v11.31 擴充）
// 將《三命通會》《淵海子平》《滴天髓》《紫微斗數全書》《托勒密四書》
// 的原典脈絡與白話關係洞見並置，兼顧一般人好讀與專業理法可回溯。
// ============================================================================

export interface ClassicalCompatCitation {
  sourceBook: string;
  principle: string;
  plainMeaning: string;
}

export const COMPAT_GAN_CLASSICS_DB: Record<string, ClassicalCompatCitation> = {
  中正之合: {
    sourceBook: "《三命通會・論天干合》",
    principle: "「甲己化土，為中正之合，主安分守禮、重信篤實。」",
    plainMeaning: "兩人相處特別看重承諾與實質落地，少花俏客套、多長久踏實感。",
  },
  仁義之合: {
    sourceBook: "《三命通會・論天干合》",
    principle: "「乙庚化金，為仁義之合，主剛柔並濟、果斷而有情義。」",
    plainMeaning: "一方溫柔圓融、一方果決擔當，對外能並肩扛事、對內能彼此補位。",
  },
  威制之合: {
    sourceBook: "《三命通會・論天干合》",
    principle: "「丙辛化水，為威制之合，主氣場鮮明、剛柔激盪而生智。」",
    plainMeaning: "彼此吸引力極強且自帶火花，一個熱情外放、一個精緻冷靜，互補張力迷人。",
  },
  淫慝之合: {
    sourceBook: "《三命通會・論天干合》",
    principle: "「丁壬化木，為心意相通之合，主情志細膩、感應靈敏。」",
    plainMeaning: "古稱「淫慝」實指情感引力極濃、容易一見投緣，關鍵在於替濃烈情緒立好界線。",
  },
  無情之合: {
    sourceBook: "《三命通會・論天干合》",
    principle: "「戊癸化火，為老少跨界之合，主異質相吸、激發新局。」",
    plainMeaning: "古稱「無情」意指兩人背景或性格反差極大，一旦談妥分工反而最能擦出跨界奇效。",
  },
  日主相生: {
    sourceBook: "《滴天髓・配合》",
    principle: "「五行相生，有情相濟，氣貫則情長。」",
    plainMeaning: "一方的思考與行動模式天然滋養另一方，相處久了容易形成溫暖的互助慣性。",
  },
  日主同氣: {
    sourceBook: "《淵海子平・論比劫同氣》",
    principle: "「同氣相求，志趣相投，亦防爭競。」",
    plainMeaning: "三觀與處事步調天生接近、溝通省力，只要避免同時固執搶方向盤就能走得很穩。",
  },
  日主相克: {
    sourceBook: "《滴天髓・剛柔》",
    principle: "「相剋有情則雕琢成器，無節則兩傷。」",
    plainMeaning: "彼此容易看見對方的盲點並互相督促成長，重點在於說話留三分緩衝、先肯定再建議。",
  },
};

export const COMPAT_BRANCH_CLASSICS_DB: Record<
  DayBranchInteractionDetail["type"],
  ClassicalCompatCitation
> = {
  六合: {
    sourceBook: "《淵海子平・論地支六合》",
    principle: "「日支為配偶宮，六合主情意相投、起居相安。」",
    plainMeaning: "落到日常柴米油鹽裡特別容易磨出默契，待在同一個空間裡自然感到放鬆。",
  },
  三合: {
    sourceBook: "《三命通會・論三合局》",
    principle: "「三合乃會局聚氣之象，主志同道合、共成其事。」",
    plainMeaning: "除了私下相處愉快，兩人一起規劃旅行、理財或合作專案時特別容易發揮一加一大於二的效果。",
  },
  六沖: {
    sourceBook: "《滴天髓・合沖》",
    principle: "「日支逢沖，動靜異趣，宜疏導而不宜硬頂。」",
    plainMeaning: "兩人的作息或情緒反應速度差異較明顯，提前約定冷靜機制與各自獨處空間就能化解八成摩擦。",
  },
  同支: {
    sourceBook: "《淵海子平・論伏吟同支》",
    principle: "「同支並見，性情相仿，喜忌同途。」",
    plainMeaning: "生活習慣與在意的小事高度相似，容易互相理解，也要留意雙方同時陷入同一種固執。",
  },
  平穩: {
    sourceBook: "《三命通會・論婚姻宮位》",
    principle: "「宮位安和，無劇烈刑沖，主平淡見真、細水長流。」",
    plainMeaning: "少了大起大落的戲劇化拉扯，關係走向更取決於兩人的日常用心與長期經營。",
  },
};

export const COMPAT_ZIWEI_AND_WEST_CLASSICS = {
  ziweiLu: {
    sourceBook: "《紫微斗數全書・四化飛星理則》",
    principle: "「化祿飛入對方宮位，主情緣引動、主動付出與善意流動。」",
  },
  ziweiJi: {
    sourceBook: "《紫微斗數全書・四化飛星理則》",
    principle: "「化忌飛入為執著與掛念所在，非必為凶，實為關係最需坦誠溝通的課題宮位。」",
  },
  westernSynastry: {
    sourceBook: "《托勒密四書 Tetrabiblos》× 現代比較盤心理占星",
    principle: "「合相主能量融合、三合六合主自然流暢、四分與對分相位則以張力催生彼此覺察與成長。」",
  },
} as const;

export function buildCompatClassicalRationale(params: {
  dayGanRelation: string;
  branchType: DayBranchInteractionDetail["type"];
  hasLu: boolean;
  luPalace?: string;
  hasJi: boolean;
  jiPalace?: string;
  topSynAspectLabel?: string;
}): string {
  const { dayGanRelation, branchType, hasLu, luPalace, hasJi, jiPalace, topSynAspectLabel } = params;

  const ganKey =
    Object.keys(COMPAT_GAN_CLASSICS_DB).find((k) => dayGanRelation.includes(k)) || "日主相生";
  const ganCite = COMPAT_GAN_CLASSICS_DB[ganKey];
  const branchCite = COMPAT_BRANCH_CLASSICS_DB[branchType] || COMPAT_BRANCH_CLASSICS_DB["平穩"];

  const parts: string[] = [
    `【八字理法・${ganCite.sourceBook}】${ganCite.principle}${ganCite.plainMeaning}`,
    `【夫妻宮位・${branchCite.sourceBook}】${branchCite.principle}${branchCite.plainMeaning}`,
  ];

  if (hasLu && luPalace) {
    parts.push(
      `【紫微飛星・${COMPAT_ZIWEI_AND_WEST_CLASSICS.ziweiLu.sourceBook}】${COMPAT_ZIWEI_AND_WEST_CLASSICS.ziweiLu.principle}此盤化祿落入【${luPalace}】，代表善意與資源會優先在這塊領域自然湧現。`
    );
  } else if (hasJi && jiPalace) {
    parts.push(
      `【紫微飛星・${COMPAT_ZIWEI_AND_WEST_CLASSICS.ziweiJi.sourceBook}】${COMPAT_ZIWEI_AND_WEST_CLASSICS.ziweiJi.principle}此盤化忌落入【${jiPalace}】，把該領域的期待講透明即可轉化為深厚信任。`
    );
  }

  if (topSynAspectLabel) {
    parts.push(
      `【西洋比較盤・${COMPAT_ZIWEI_AND_WEST_CLASSICS.westernSynastry.sourceBook}】${COMPAT_ZIWEI_AND_WEST_CLASSICS.westernSynastry.principle}你們最鮮明的互動相位落在「${topSynAspectLabel}」。`
    );
  }

  return parts.join(" ");
}

function pickCompatVariant<T>(items: T[], seedKey: string, offset = 0): T {
  return items[(fnv1a32(seedKey) + offset) % items.length];
}

export function composeCompatVerdictVariants(params: {
  seedKey: string;
  mode: "overall" | "romance" | "business";
  score: number;
  grade: string;
  title: string;
  leadContext: string;
}): string {
  const { seedKey, mode, score, grade, title, leadContext } = params;

  if (mode === "overall") {
    const high = [
      `${leadContext}三套系統的底層節奏高度契合，只要把各自擅長的事放進清楚分工裡，無論感情長跑或事業共創，都很容易走出 1+1>2 的默契。`,
      `${leadContext}東西方盤面同時亮出高共振訊號，你們相處起來既省力又有互相拉抬的後勁，是很值得長期投入經營的組合。`,
      `${leadContext}兩人的優勢彼此接得住、步調也相近，把重心放在共同目標與定期複盤，時間越久越能體會這段關係的複利。`,
    ];
    const mid = [
      `${leadContext}彼此的長處與盲點剛好交錯互補；相處最聰明的做法是先講清楚金錢、時間與情緒降溫的默契，順著彼此天性合作會非常舒服。`,
      `${leadContext}這是一組很有成長潛力的互補配置：欣賞對方的不同之處、替容易誤會的小地方立好溝通習慣，默契會隨時間明顯升溫。`,
      `${leadContext}兩人各有所長，把規則與期待提前說白、少靠猜心，就能把原本的性格差異轉成最穩的支撐。`,
    ];
    const low = [
      `${leadContext}兩人的原生節奏與面對壓力的方式差異較大，這正好是一場跨界互補的修煉——越早建立清楚的邊界與降溫暗號，越能把磨擦轉成彼此的視野延伸。`,
      `${leadContext}彼此看待事情的切入點截然不同，相處時多留一點翻譯與緩衝空間、不急著說服對方照自己的步調走，反而能看見意想不到的互補價值。`,
      `${leadContext}這組配置需要多一點耐心與清楚協議：先顧好各自獨立的空間，再針對共同目標對齊做法，關係就能穩穩安放。`,
    ];
    return score >= 82
      ? pickCompatVariant(high, seedKey, 0)
      : score >= 68
      ? pickCompatVariant(mid, seedKey, 1)
      : pickCompatVariant(low, seedKey, 2);
  }

  if (mode === "romance") {
    const high = [
      `伴侶視角評分 ${score} 分（${grade}），主軸為「${title}」。${leadContext}屬於很有長跑與成家潛力的溫暖配置，顧好日常的小儀式與傾聽，會越相處越安心。`,
      `伴侶視角評分 ${score} 分（${grade}），呈現「${title}」特質。${leadContext}心動感與踏實感兼具，只要維持真誠分享與偶爾的兩人世界，感情保鮮度會非常亮眼。`,
    ];
    const mid = [
      `伴侶視角評分 ${score} 分（${grade}），主軸為「${title}」。${leadContext}吸引力與生活感都在線，把家務分工與吵架冷靜機制提前談好，就能穩穩把甜度留住。`,
      `伴侶視角評分 ${score} 分（${grade}），屬於「${title}」互動模式。${leadContext}彼此最需要的是在平靜時多交換真實想法，少讓小誤會累積，關係就會越走越順。`,
    ];
    const low = [
      `伴侶視角評分 ${score} 分（${grade}），主軸為「${title}」。${leadContext}雙方表達在乎與消化壓力的語言不同，學會先翻譯彼此的情緒訊號、少靠猜心，相處會輕鬆很多。`,
      `伴侶視角評分 ${score} 分（${grade}），呈現「${title}」磨合特質。${leadContext}給彼此足夠的呼吸空間與明確界線，先學會尊重差異，感情反而能在清醒中慢慢紮根。`,
    ];
    return score >= 80
      ? pickCompatVariant(high, seedKey, 3)
      : score >= 68
      ? pickCompatVariant(mid, seedKey, 4)
      : pickCompatVariant(low, seedKey, 5);
  }

  // business
  const high = [
    `事業合夥評分 ${score} 分（${grade}），核心架構為「${title}」。${leadContext}具備很強的商業互補與落地潛力，只要把權責邊界與分潤公式寫清楚，非常適合深度共創。`,
    `事業合夥評分 ${score} 分（${grade}），屬於「${title}」拍檔結構。${leadContext}彼此在開拓與守成上容易形成良性循環，搭配定期財報檢視就能把優勢放大。`,
  ];
  const mid = [
    `事業合夥評分 ${score} 分（${grade}），核心架構為「${title}」。${leadContext}屬於互補型戰友配置，建議先從明確分工的單一專案試跑，確認交付節奏順手再擴大投入。`,
    `事業合夥評分 ${score} 分（${grade}），呈現「${title}」合作格局。${leadContext}只要把最終拍板權與預算上限訂清楚，就能有效避免意見拉鋸、發揮雙方長處。`,
  ];
  const low = [
    `事業合夥評分 ${score} 分（${grade}），核心架構為「${title}」。${leadContext}雙方商業節奏與風險承受度落差較大，更適合採取專案外包或顧問協作的輕量合作，比直接綁定股權更自在。`,
    `事業合夥評分 ${score} 分（${grade}），呈現「${title}」張力特質。${leadContext}若要合作，務必把驗收標準、資金上限與退場條款白紙黑字先講明，用制度保護情誼。`,
  ];
  return score >= 80
    ? pickCompatVariant(high, seedKey, 6)
    : score >= 68
    ? pickCompatVariant(mid, seedKey, 7)
    : pickCompatVariant(low, seedKey, 8);
}
