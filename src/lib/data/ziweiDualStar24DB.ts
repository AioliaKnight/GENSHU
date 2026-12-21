/**
 * 紫微斗數 24 組雙星同宮原典資料庫（《紫微斗數全書・諸星問答論／安星訣》）
 *
 * 紫微十四主星依安星定則分布十二宮，凡雙主星同垣者，全盤共計嚴格 24 組固定雙星配對：
 * - 紫微系 5 組：紫府（寅申）、紫貪（卯酉）、紫相（辰戌）、紫殺（巳亥）、紫破（丑未）
 * - 天機系 3 組：機陰（寅申）、機巨（卯酉）、機梁（辰戌）
 * - 太陽系 3 組：日月（丑未）、巨日（寅申）、陽梁（卯酉）
 * - 武曲系 5 組：武府（子午）、武貪（丑未）、武相（寅申）、武殺（卯酉）、武破（巳亥）
 * - 天同系 3 組：同陰（子午）、同巨（丑未）、同梁（寅申）
 * - 廉貞系 5 組：廉府（辰戌）、廉貪（巳亥）、廉相（子午）、廉殺（丑未）、廉破（卯酉）
 *
 * 參考開源文獻架構：SylarLong/iztro《諸星問答論》與 Renhuai123/ziwei-doushu 雙星格局結構。
 */

import type { ZiWeiResult } from "../types";

type ZiWeiPalaceLike = ZiWeiResult["palaces"][number];

export type ZiweiDualPolarity =
  | "富貴穩健"
  | "開創剛猛"
  | "智謀清貴"
  | "才藝公關"
  | "歷練翻轉";

export interface ZiweiDualStarCanonEntry {
  ruleId: string;
  pairKey: string;
  stars: [string, string];
  palaceBranches: string;
  patternName: string;
  polarity: ZiweiDualPolarity;
  sourceBook: string;
  classicalQuote: string;
  chemistry: string;
  sihuaTrigger: string;
  modernGuidance: string;
}

export interface ZiweiDualStarHit {
  palaceIdx: number;
  palaceName: string;
  palaceBranch: string;
  palaceStem: string;
  isCorePalace: boolean;
  canon: ZiweiDualStarCanonEntry;
}

export interface ZiweiDualStarAuditResult {
  totalHits: number;
  coreHits: ZiweiDualStarHit[];
  allHits: ZiweiDualStarHit[];
  lifePalaceDual: ZiweiDualStarHit | null;
  careerOrWealthDual: ZiweiDualStarHit | null;
  summary: string;
}

export const ZIWEI_DUAL_STAR_24_DB: ZiweiDualStarCanonEntry[] = [
  // ── 紫微系 5 組 ──────────────────────────────────────────────────
  {
    ruleId: "ZWDS-01",
    pairKey: "紫微-天府",
    stars: ["紫微", "天府"],
    palaceBranches: "寅申",
    patternName: "紫府同宮格",
    polarity: "富貴穩健",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "同宮紫府寅申會，終身福厚至公卿；兩星守正兼蓄藏，最喜輔弼祿存扶。",
    chemistry: "北斗帝王（統御開創）與南斗令星（守成財庫）雙雄並立，進可掌權、退可守富，但若缺輔弼易流於孤高自矜。",
    sihuaTrigger: "最喜見祿存、左輔右弼與化科；忌空劫夾攻或煞星破庫，見武曲化忌於財帛須防現金流緊縮。",
    modernGuidance: "適合擔任總經理、資產配置決策者或成熟企業轉型操盤手；刻意培養能直言進諫的副手，能把孤高化為實權。",
  },
  {
    ruleId: "ZWDS-02",
    pairKey: "紫微-貪狼",
    stars: ["紫微", "貪狼"],
    palaceBranches: "卯酉",
    patternName: "紫貪桃花犯主／才藝公關格",
    polarity: "才藝公關",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "紫微貪狼同宮卯酉，無吉為桃花犯主；見左輔右弼空曜，反成風流儒雅與公關藝文名家。",
    chemistry: "帝星尊貴遇第一桃花欲望星，交際手腕、審美品味與商業企圖心極強；若無紀律收束則易分心貪多。",
    sihuaTrigger: "喜貪狼化祿／化權或見地空、截空收斂物慾轉為玄學藝術；忌貪狼化忌配咸池天姚致情感與財務耗損。",
    modernGuidance: "極適合品牌公關、高端顧問、文創展覽、跨界商務開發；建立明確的財務與時間邊界，魅力就能穩定變現。",
  },
  {
    ruleId: "ZWDS-03",
    pairKey: "紫微-天相",
    stars: ["紫微", "天相"],
    palaceBranches: "辰戌",
    patternName: "紫相君臣慶會／辰戌羅網格",
    polarity: "富貴穩健",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "紫相辰戌遇天羅地網，帝星得印而行令；最重財蔭夾印，最忌刑忌夾印。",
    chemistry: "帝星與掌印宰相同行，講求制度、名正言順與團隊協作；居辰戌羅網位，早年常有施展受限之感，中年後靠制度力破網而出。",
    sihuaTrigger: "喜鄰宮天梁化祿或巨門化祿夾輔（財蔭夾印）；忌廉貞化忌或羊陀夾印造成合約與權責糾紛。",
    modernGuidance: "適合組織治理、營運長（COO）、法務合規與大型專案管理；把流程與書面授權做扎實，就能穩居核心決策圈。",
  },
  {
    ruleId: "ZWDS-04",
    pairKey: "紫微-七殺",
    stars: ["紫微", "七殺"],
    palaceBranches: "巳亥",
    patternName: "紫殺化殺為權格",
    polarity: "開創剛猛",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "紫微七殺同宮巳亥，化殺為權，反作禎祥；武職顯威，商戰亦主開疆闢土。",
    chemistry: "帝王親駕大將軍出征，執行力與危機決斷力極強，能將七殺的肅殺之氣轉化為可駕馭的威權與改革動能。",
    sihuaTrigger: "喜紫微化權與祿存同度，讓威勢有財源支撐；忌擎羊鈴星同聚而少吉化，易剛愎自用與過勞傷身。",
    modernGuidance: "適合危機重組、創業開荒、高壓業績團隊領導或新市場拓展；授權執行細節、聚焦關鍵戰役，成效最驚人。",
  },
  {
    ruleId: "ZWDS-05",
    pairKey: "紫微-破軍",
    stars: ["紫微", "破軍"],
    palaceBranches: "丑未",
    patternName: "紫破動中開疆格",
    polarity: "開創剛猛",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "紫微破軍丑未宮，無吉則為臣不忠、為子不孝；得祿馬左右輔弼，反主破舊立新、白手成局。",
    chemistry: "帝星遇先鋒破耗星，天生不安於現狀，擅長打破僵化舊制、重塑商業模式；成敗關鍵在能否配齊「守成與財務」煞車機制。",
    sihuaTrigger: "最喜破軍化祿、化權並見左右魁鉞，主創新變現；忌見空劫與化忌疊加，防孤注一擲式擴張。",
    modernGuidance: "適合產品革新、商業模式重構、併購轉型與自營事業；每次大刀闊斧改版前，先設好停損線與現金安全墊。",
  },

  // ── 天機系 3 組 ──────────────────────────────────────────────────
  {
    ruleId: "ZWDS-06",
    pairKey: "天機-太陰",
    stars: ["天機", "太陰"],
    palaceBranches: "寅申",
    patternName: "機月同梁核心軸（探花格）",
    polarity: "智謀清貴",
    sourceBook: "《紫微斗數全書・骨髓賦》",
    classicalQuote: "機月同梁作吏人，寅申機陰最靈秀；男多清俊善策劃，女則溫婉內秀而多思。",
    chemistry: "智謀機動星與細膩陰柔財星相融，洞察人心、文筆策劃與理財敏感度極高，但思慮偏多、容易因顧忌而延遲決斷。",
    sihuaTrigger: "喜太陰化祿／化科與天機化權，主體制內高階專業或資產穩健增值；忌天機化忌或太陰化忌致失眠焦慮與計畫反覆。",
    modernGuidance: "適合策略分析、產品企劃、財務顧問、設計研究與公部門高階幕僚；替重要決定設截止日，避免過度推演錯失良機。",
  },
  {
    ruleId: "ZWDS-07",
    pairKey: "天機-巨門",
    stars: ["天機", "巨門"],
    palaceBranches: "卯酉",
    patternName: "機巨同臨格（酉宮為上）",
    polarity: "智謀清貴",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "巨門天機為破蕩，卯酉同臨辨是非；得祿權科化，反主舌辯生財、洞察秋毫、位列清要。",
    chemistry: "高速運算腦（天機）配上深度剖析與口才星（巨門），擅長拆解複雜漏洞、辯證研究與內容輸出，但直率尖銳易招口舌。",
    sihuaTrigger: "喜巨門化祿、化權或天機化科，口才與研究直轉收益；忌巨門化忌配火星擎羊，須防合約文字爭議與情緒內耗。",
    modernGuidance: "適合法律顧問、研究分析、技術架構、教學講評與深度自媒體；把「挑毛病」轉為「給解法」，影響力立倍增。",
  },
  {
    ruleId: "ZWDS-08",
    pairKey: "天機-天梁",
    stars: ["天機", "天梁"],
    palaceBranches: "辰戌",
    patternName: "機梁善談兵格",
    polarity: "智謀清貴",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "機梁加會善談兵，辰戌同宮智且仁；通曉律例醫卜與籌謀，宜為軍師與監察之才。",
    chemistry: "靈活策劃（天機）遇原則蔭庇（天梁），邏輯條理、風險控管與助人情懷兼備，遇危機總能逢凶化吉、抽絲剝繭。",
    sihuaTrigger: "喜天機化科、天梁化權與文昌文曲，主專業權威；忌天機化忌於羅網位致原則過僵或鑽牛角尖。",
    modernGuidance: "適合管理顧問、稽核風控、醫療健康、教育培訓與系統架構師；別只停在紙上談兵，找強執行搭檔最能放大價值。",
  },

  // ── 太陽系 3 組 ──────────────────────────────────────────────────
  {
    ruleId: "ZWDS-09",
    pairKey: "太陽-太陰",
    stars: ["太陽", "太陰"],
    palaceBranches: "丑未",
    patternName: "日月同臨（陰陽轉換軸）",
    polarity: "歷練翻轉",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "日月丑未同宮，忽陰忽陽、主意多遷；得三方昌曲左右化祿，反主剛柔並濟、先名後利。",
    chemistry: "陽剛外放（太陽）與陰柔內斂（太陰）共處一室，既有大局企圖又重細節感受，內心常在「衝刺奉獻」與「安穩休養」間拉鋸。",
    sihuaTrigger: "最喜太陽化祿／化權或太陰化祿／化科定錨主軸；忌雙星其一化忌疊加煞星，造成目標搖擺與作息失衡。",
    modernGuidance: "適合跨領域整合、國際業務、品牌經營與身心教育；明確區分「衝刺季」與「沉澱季」，便能化內耗為雙核驅動。",
  },
  {
    ruleId: "ZWDS-10",
    pairKey: "太陽-巨門",
    stars: ["太陽", "巨門"],
    palaceBranches: "寅申",
    patternName: "巨日同宮格（食祿馳名）",
    polarity: "智謀清貴",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "巨日同宮，官封三代；寅宮旭日驅暗最為上格，申宮日偏西斜宜先馳名而後定財。",
    chemistry: "光明博愛之火（太陽）照散幽暗疑慮之水（巨門），極具公共說服力、跨文化溝通力與媒體號召力，先立名聲而後聚財。",
    sihuaTrigger: "寅宮見太陽化祿／巨門化權為上乘名望格；忌太陽化忌或巨門化忌引爆公關風波與勞心傷神。",
    modernGuidance: "適合國際商務、外交公關、知識型 IP、律師與大型演講教育；先建立公開可信度與代表作，商機自然主動匯流。",
  },
  {
    ruleId: "ZWDS-11",
    pairKey: "太陽-天梁",
    stars: ["太陽", "天梁"],
    palaceBranches: "卯酉",
    patternName: "陽梁昌祿／日出扶桑軸",
    polarity: "智謀清貴",
    sourceBook: "《紫微斗數全書・骨髓賦》",
    classicalQuote: "太陽天梁卯宮為日照雷門，會昌曲祿存則臚傳第一名；酉宮日落西山，宜以專業口碑取勝。",
    chemistry: "光明無私（太陽）結合清正蔭星（天梁），責任感、正義感與學術專業力極強，容易成為團隊或產業的精神標竿。",
    sihuaTrigger: "卯宮會文昌、祿存、化科為經典「陽梁昌祿格」，利考運證照與學術威望；忌天刑擎羊疊忌致過度承擔他人因果。",
    modernGuidance: "適合專業執照（醫、法、會計、建築）、研究評鑑、公益與高階主管；學會拒絕無效人情消耗，名望更能轉化實益。",
  },

  // ── 武曲系 5 組 ──────────────────────────────────────────────────
  {
    ruleId: "ZWDS-12",
    pairKey: "武曲-天府",
    stars: ["武曲", "天府"],
    palaceBranches: "子午",
    patternName: "武府財星入庫格",
    polarity: "富貴穩健",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "武曲天府子午同，正財得庫壽考豐；見祿存化祿為實業巨賈，忌空劫露庫。",
    chemistry: "剛毅行動正財星（武曲）直接存入穩健財庫（天府），開源與節流同步在線，務實、重承諾且極擅長期資產滾雪球。",
    sihuaTrigger: "最喜武曲化祿、化權與祿存同度；忌武曲化忌配地空地劫，須嚴防合夥擔保或重資產槓桿過度。",
    modernGuidance: "適合金融投資、企業財務長、供應鏈實業與長期資產配置；維持穩健複利節奏，中長期財富累積極具優勢。",
  },
  {
    ruleId: "ZWDS-13",
    pairKey: "武曲-貪狼",
    stars: ["武曲", "貪狼"],
    palaceBranches: "丑未",
    patternName: "武貪不發少年格（火貪／鈴貪軸）",
    polarity: "歷練翻轉",
    sourceBook: "《紫微斗數全書・骨髓賦》",
    classicalQuote: "武貪同行，不發少年人；見火星鈴星為火貪、鈴貪暴發格，三十歲後厚積薄發。",
    chemistry: "剛直財星（武曲）遇慾望交際星（貪狼），早年多在理想與現實間打磨技能與人脈，中年後一旦遇對風口即能爆發式躍升。",
    sihuaTrigger: "最喜見火星／鈴星（火貪、鈴貪）並得化祿／祿存引爆；忌武曲化忌或貪狼化忌急功近利而涉高風險投機。",
    modernGuidance: "適合商業開發、餐飲美學、資本運作、跨界創業；三十歲前深耕核心壁壘與人脈信用，中場切入最易彎道超車。",
  },
  {
    ruleId: "ZWDS-14",
    pairKey: "武曲-天相",
    stars: ["武曲", "天相"],
    palaceBranches: "寅申",
    patternName: "武相剛柔實業格",
    polarity: "富貴穩健",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "武曲天相寅申會，剛毅得佐而行義；利專業技藝、經商立業與團隊統籌。",
    chemistry: "武曲的果斷執行被天相的圓融協調所潤滑，既有硬實力又能顧全合作關係，是極受客戶與合夥人信賴的實戰派。",
    sihuaTrigger: "喜武曲化祿、化科與左右輔弼；忌武曲化忌或鄰宮刑忌夾印，須留意合約條款與現金帳期。",
    modernGuidance: "適合專案總監、工程技術管理、B2B 顧問與合夥創業；善用專業信譽建立長期回購客戶，財源最為穩定。",
  },
  {
    ruleId: "ZWDS-15",
    pairKey: "武曲-七殺",
    stars: ["武曲", "七殺"],
    palaceBranches: "卯酉",
    patternName: "武殺剛毅決戰格",
    polarity: "開創剛猛",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "武曲七殺卯酉宮，金鐵交鳴性剛強；吉扶則立功邊疆與商界，煞聚忌「因財持刀」之險。",
    chemistry: "雙金肅殺之氣極重，抗壓、效率與破局魄力罕見，但也容易因急躁直率而傷及人際或忽略身體警訊。",
    sihuaTrigger: "最喜見祿存、天馬、化祿以財潤金；嚴忌武曲化忌配擎羊、火星（防金屬外傷、手術或激烈財務衝突）。",
    modernGuidance: "適合精密製造、外科醫療、量化交易、危機救援與高強度業務；務必為高壓工作配置規律運動與冷靜復盤機制。",
  },
  {
    ruleId: "ZWDS-16",
    pairKey: "武曲-破軍",
    stars: ["武曲", "破軍"],
    palaceBranches: "巳亥",
    patternName: "武破開拓革新格",
    polarity: "開創剛猛",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "武曲破軍巳亥居，先破後成、動中求財；宜精專一門硬技術或跨界革新。",
    chemistry: "正財執行力（武曲）結合大破大立（破軍），不畏從零重建，擅長在混亂市場中搶佔先機，但資金周轉波動較大。",
    sihuaTrigger: "喜武曲化權、破軍化祿與祿馬交馳；忌武曲化忌配空劫致投入過重而回收過慢。",
    modernGuidance: "適合技術創業、轉型專案、跨境貿易與新興產業拓荒；採取「小步快跑、驗證後加碼」的財務紀律最能鎖定戰果。",
  },

  // ── 天同系 3 組 ──────────────────────────────────────────────────
  {
    ruleId: "ZWDS-17",
    pairKey: "天同-太陰",
    stars: ["天同", "太陰"],
    palaceBranches: "子午",
    patternName: "水澄桂萼／月生滄海格",
    polarity: "智謀清貴",
    sourceBook: "《紫微斗數全書・骨髓賦》",
    classicalQuote: "天同太陰居子為水澄桂萼，清要忠諫；居午為馬頭帶劍（會擎羊），反歷邊疆而立奇功。",
    chemistry: "雙水柔情與福德感極強，同理心、審美力與人緣俱佳；子宮入廟清貴安穩，午宮落陷則反需靠適度壓力逼出潛能。",
    sihuaTrigger: "子宮喜太陰化祿、天同化權與昌曲；午宮反喜見擎羊（馬頭帶劍）激發魄力，忌雙水見忌星沉溺猶豫。",
    modernGuidance: "適合心理諮商、品牌美學、人力資源、內容創作與生活風格產業；主動承接有明確里程碑的專案，能讓才華落地。",
  },
  {
    ruleId: "ZWDS-18",
    pairKey: "天同-巨門",
    stars: ["天同", "巨門"],
    palaceBranches: "丑未",
    patternName: "同巨暗曜明心格",
    polarity: "歷練翻轉",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "天同巨門丑未同，明珠出海歷磨礪；不見吉化多隱憂口舌，見祿權科則成深度療癒與專業顧問。",
    chemistry: "感性福星（天同）遇深層探問星（巨門），對人性陰影與情感細節極度敏銳，早年易在關係或表達上受委屈，歷練後反而最具洞察力。",
    sihuaTrigger: "最喜巨門化祿／化權或天同化祿照亮暗宮；忌雙星化忌疊煞，易壓抑情緒或陷入無謂猜忌。",
    modernGuidance: "適合深度訪談、諮商輔導、用戶研究、餐飲品味與文字創作；把內在敏感度轉化為結構化作品，就能走出陰影發光。",
  },
  {
    ruleId: "ZWDS-19",
    pairKey: "天同-天梁",
    stars: ["天同", "天梁"],
    palaceBranches: "寅申",
    patternName: "同梁蔭福清貴格",
    polarity: "富貴穩健",
    sourceBook: "《紫微斗數全書・骨髓賦》",
    classicalQuote: "天同天梁寅申會，最喜逢吉添壽福；縱遇凶危亦能解厄，宜體制專業、醫藥教育與長青顧問。",
    chemistry: "福星（天同）與蔭星（天梁）聯手，處事溫厚有底線、貴人運佳且抗風險力強，唯獨太安逸時容易缺乏危機感。",
    sihuaTrigger: "喜天同化權、天梁化科或祿存同度，安穩之中見權威；忌見過多空劫與天同化忌，易流於清談怠惰。",
    modernGuidance: "適合醫療照護、法規顧問、企業培訓、公共服務與穩健型專業執業；偶爾主動接手挑戰任務，能讓履歷更具含金量。",
  },

  // ── 廉貞系 5 組 ──────────────────────────────────────────────────
  {
    ruleId: "ZWDS-20",
    pairKey: "廉貞-天府",
    stars: ["廉貞", "天府"],
    palaceBranches: "辰戌",
    patternName: "廉府文武全才格",
    polarity: "富貴穩健",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "廉貞天府辰戌同，剛柔相濟、文武兼備；天府制廉貞之躁，廉貞活天府之守。",
    chemistry: "次桃花政治星（廉貞）得穩重財庫（天府）收束，既懂人性政治與商戰談判，又能守住資產與組織秩序，攻守最均衡。",
    sihuaTrigger: "最喜廉貞化祿配祿存、左右輔弼，主高階管理與企業掌舵；忌廉貞化忌配煞星破庫，防合規與情感糾葛。",
    modernGuidance: "適合大型企業高管、投資管理、政府與公共事務、跨部門整合領袖；守住法規與誠信底線，長期回報極為豐厚。",
  },
  {
    ruleId: "ZWDS-21",
    pairKey: "廉貞-貪狼",
    stars: ["廉貞", "貪狼"],
    palaceBranches: "巳亥",
    patternName: "廉貪雙桃花／商戰公關格",
    polarity: "才藝公關",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "廉貞貪狼巳亥陷，雙桃花聚多藝能；見吉化空曜則為外交公關與演藝設計名家，忌酒色爭訟。",
    chemistry: "正次兩大桃花星同垣，魅力、直覺、藝術感與人脈資源整合力滿點，但也最容易因情緒起伏、誘惑或過度社交而失焦。",
    sihuaTrigger: "喜見地空、截空、化科或祿存把桃花轉為商業人氣；嚴忌廉貞化忌或貪狼化忌配羊陀，防官非與感情破財。",
    modernGuidance: "適合行銷公關、時尚設計、媒體娛樂、國際貿易與高淨值客戶經營；用白紙黑字與專業作品立身，人氣即長期護城河。",
  },
  {
    ruleId: "ZWDS-22",
    pairKey: "廉貞-天相",
    stars: ["廉貞", "天相"],
    palaceBranches: "子午",
    patternName: "廉相剛正執法格",
    polarity: "富貴穩健",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "廉貞天相子午宮，水火相濟而守節；有原則、重體面，利法政、管理與精密服務。",
    chemistry: "廉貞的熱情精明受到天相的公正與分寸感調和，處事既講原則又懂人情，擅長在複雜利益關係中維持平衡。",
    sihuaTrigger: "喜廉貞化祿、鄰宮財蔭夾印與左右魁鉞；嚴忌廉貞化忌疊擎羊（刑囚夾印），須嚴守合約法遵與情緒冷靜。",
    modernGuidance: "適合法務合規、金融風控、品牌代理、高階幕僚與營運主管；遠離灰色地帶操作，專業信譽能帶來持久複利。",
  },
  {
    ruleId: "ZWDS-23",
    pairKey: "廉貞-七殺",
    stars: ["廉貞", "七殺"],
    palaceBranches: "丑未",
    patternName: "廉殺積富開創／路上埋屍警軸",
    polarity: "開創剛猛",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "廉貞七殺居未為「雄宿乾元格」主積富建功；居丑若會化忌煞星則忌「路上埋屍」，最重安危與節制。",
    chemistry: "烈火（廉貞）鍛猛金（七殺），意志鋼鐵、爆發力驚人，敢於承擔他人不敢接的硬仗，但成敗幅度大且極需健康與交通安全自覺。",
    sihuaTrigger: "未宮見廉貞化祿、祿存為「雄宿乾元」大發格；嚴忌廉貞化忌配擎羊、白虎（防意外、血光或極端法律衝突）。",
    modernGuidance: "適合高門檻專業技術、外科／急診、危機處置、創業突圍；行車與作業安全絕不僥倖，搭配冷靜的風險控管即成大器。",
  },
  {
    ruleId: "ZWDS-24",
    pairKey: "廉貞-破軍",
    stars: ["廉貞", "破軍"],
    palaceBranches: "卯酉",
    patternName: "廉破火金激盪／破局革新格",
    polarity: "歷練翻轉",
    sourceBook: "《紫微斗數全書・諸星問答論》",
    classicalQuote: "廉貞破軍卯酉同，性直氣盛、不畏權貴；得祿存化祿則破舊成新，會忌煞則防衝動誤事。",
    chemistry: "強烈理想與正義感（廉貞）遇上徹底重構力（破軍），在體制僵化處最能一針見血、帶頭翻盤，但容易因太快攤牌而樹敵。",
    sihuaTrigger: "喜破軍化祿、廉貞化祿與魁鉞輔弼，革新能獲高層背書；忌廉貞化忌配火星擎羊致人際決裂或合約毀約。",
    modernGuidance: "適合組織變革、產品重塑、稽核調查與獨立創業；提出顛覆方案時同時附上過渡緩衝計畫，阻力會大幅降低。",
  },
];

const CORE_PALACE_SET = new Set([
  "命宮",
  "官祿",
  "官祿宮",
  "財帛",
  "財帛宮",
  "夫妻",
  "夫妻宮",
  "遷移",
  "遷移宮",
  "福德",
  "福德宮",
]);

function normalizeMainStarName(raw: string): string {
  return raw.replace(/[\s(（].*$/, "").trim();
}

export function findZiweiDualStarCanon(starA: string, starB: string): ZiweiDualStarCanonEntry | null {
  const a = normalizeMainStarName(starA);
  const b = normalizeMainStarName(starB);
  for (const entry of ZIWEI_DUAL_STAR_24_DB) {
    const [s1, s2] = entry.stars;
    if ((a === s1 && b === s2) || (a === s2 && b === s1)) {
      return entry;
    }
  }
  return null;
}

/**
 * Deterministic full-chart Ziwei Dual-Star Palace Audit.
 * Scans all 12 palaces, matches every dual main-star conjunction against the 24 classical pairs.
 */
export function auditZiweiDualStars(palaces: ZiWeiPalaceLike[]): ZiweiDualStarAuditResult {
  const allHits: ZiweiDualStarHit[] = [];

  for (let i = 0; i < palaces.length; i++) {
    const p = palaces[i];
    const mains = (p.majorStars || []).map((st) => normalizeMainStarName(st.name));
    if (mains.length < 2) continue;

    let matched: ZiweiDualStarCanonEntry | null = null;
    for (let x = 0; x < mains.length && !matched; x++) {
      for (let y = x + 1; y < mains.length && !matched; y++) {
        matched = findZiweiDualStarCanon(mains[x], mains[y]);
      }
    }
    if (!matched) continue;

    const cleanName = p.name.endsWith("宮") ? p.name : `${p.name}宮`;
    allHits.push({
      palaceIdx: i,
      palaceName: cleanName,
      palaceBranch: p.earthlyBranch,
      palaceStem: p.heavenlyStem,
      isCorePalace: CORE_PALACE_SET.has(p.name) || CORE_PALACE_SET.has(cleanName),
      canon: matched,
    });
  }

  const coreHits = allHits.filter((h) => h.isCorePalace);
  const lifePalaceDual = allHits.find((h) => h.palaceName === "命宮") ?? null;
  const careerOrWealthDual =
    allHits.find((h) => h.palaceName === "官祿宮") ??
    allHits.find((h) => h.palaceName === "財帛宮") ??
    coreHits[0] ??
    null;

  const summary =
    allHits.length > 0
      ? `全盤十二宮共檢出 ${allHits.length} 組《全書・諸星問答論》雙星同宮（核心六宮占 ${coreHits.length} 組）${
          lifePalaceDual
            ? `，命宮落「${lifePalaceDual.canon.pairKey}・${lifePalaceDual.canon.patternName}」`
            : careerOrWealthDual
              ? `，${careerOrWealthDual.palaceName}落「${careerOrWealthDual.canon.pairKey}・${careerOrWealthDual.canon.patternName}」`
              : ""
        }。`
      : "全盤以單星獨坐與空宮借星結構為主，主星特質純粹鮮明，宜重對宮借曜與三方四正會照。";

  return {
    totalHits: allHits.length,
    coreHits,
    allHits,
    lifePalaceDual,
    careerOrWealthDual,
    summary,
  };
}
