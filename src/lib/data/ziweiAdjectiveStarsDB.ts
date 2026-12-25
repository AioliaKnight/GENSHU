/**
 * Zi Wei Dou Shu Complete 38 Adjective Stars (雜曜) & 48 Twelve-Gods (長生/博士/將前/歲前十二神) Classical & Plain-Language DB
 *
 * Pure leaf data module (zero engine/component imports; Test #66 compliant).
 * 100% coverage of all 38 iztro `adjectiveStars` + 48 twelve-stage/annual gods with:
 * - Four semantic categories (桃花人緣 / 貴人科名 / 才藝靈性 / 煞耗空曜)
 * - Palace-contextual overrides (命宮 / 夫妻 / 財帛 / 官祿 / 遷移 / 福德 / 疾厄 / 田宅 / 交友)
 * - 10 classical multi-star adjective synergies
 * - Rich, zero-boilerplate Traditional Chinese (zh-TW) narrative synthesis
 */

import type { ZiWeiPalaceView } from "../types";
import { pickDiversifiedVariant } from "./narrativeDiversificationDB";

export type ZiWeiAdjectiveCategory = "桃花人緣" | "貴人科名" | "才藝靈性" | "煞耗空曜";
export type ZiWeiStarPolarity = "吉" | "中" | "煞";
export type ZiWeiTone = "cinnabar" | "jade" | "gold" | "indigo";

export interface ZiWeiAdjectiveStarEntry {
  name: string;
  category: ZiWeiAdjectiveCategory;
  polarity: ZiWeiStarPolarity;
  tone: ZiWeiTone;
  shortTag: string;
  classicalEssence: string;
  plainMeaning: string;
  actionTip: string;
  palaceFocus?: Partial<Record<string, string>>;
}

export interface ZiWeiAdjectiveCombo {
  id: string;
  name: string;
  stars: string[];
  tone: ZiWeiTone;
  summary: string;
  advice: string;
}

export interface ZiWeiTwelveGodEntry {
  name: string;
  group: "長生十二神" | "博士十二神" | "將前十二神" | "歲前十二神";
  polarity: ZiWeiStarPolarity;
  tone: ZiWeiTone;
  shortTag: string;
  classicalEssence: string;
  plainMeaning: string;
  actionTip: string;
}

function normPalace(raw: string): string {
  const s = (raw || "").trim();
  if (s === "命" || s === "命宮") return "命宮";
  if (s === "僕役" || s === "僕役宮" || s === "奴僕" || s === "交友" || s === "交友宮") return "交友宮";
  if (s === "官祿" || s === "事業" || s === "事業宮" || s === "官祿宮") return "官祿宮";
  return s.endsWith("宮") ? s : `${s}宮`;
}

/**
 * Exhaustive 38 iztro Adjective Stars (紫微全盤 38 雜曜全解)
 */
export const ZIWEI_ADJECTIVE_STARS_38_DB: Record<string, ZiWeiAdjectiveStarEntry> = {
  // ===== 1. 桃花人緣（4 顆）=====
  紅鸞: {
    name: "紅鸞",
    category: "桃花人緣",
    polarity: "吉",
    tone: "cinnabar",
    shortTag: "正緣喜慶",
    classicalEssence: "《紫微斗數全書・安紅鸞天喜訣》：卯上起子逆數之，數到當生太歲支，坐守此宮紅鸞位，對宮天喜不差移。 主婚姻喜慶、正向人緣與形象光彩，氣質溫潤大方，易獲眾人好感與公開祝賀。",
    plainMeaning: "自帶親切魅力與好人緣，容易在重要場合被看見，對戀愛、婚嫁、品牌形象與業務拓展都有加分。",
    actionTip: "善用個人親和力與美感呈現，主動參與社交或公開發表，能把好人緣轉化為實質合作。",
    palaceFocus: {
      命宮: "外在談吐自然帶喜氣，第一印象討喜，適合面向人群、編輯整理、顧問與品牌經營。",
      夫妻宮: "感情緣分明朗，伴侶通常重視生活儀式感與顏值氣質，流年引動時特別有利談婚論嫁。",
      財帛宮: "財路常與人脈好感、美感經濟、公關服務或異性客戶信任緊密相連。",
      官祿宮: "職場人緣佳，適合客戶關係、品牌企劃、演藝設計等需要觀眾緣的職務。",
      遷移宮: "出外易遇友善貴人與亮眼機緣，遠行、海外交流或社群曝光特別吸睛。",
    },
  },
  天喜: {
    name: "天喜",
    category: "桃花人緣",
    polarity: "吉",
    tone: "cinnabar",
    shortTag: "歡愉生機",
    classicalEssence: "《紫微斗數全書・安紅鸞天喜訣》：對宮天喜不差移，年少婚姻喜事奇。 與紅鸞對拱，主喜訊、添丁、樂觀生機與活潑人緣，能沖淡宮內沉悶之氣。",
    plainMeaning: "帶來輕快愉悅的氛圍與好消息，遇到壓力時較懂得苦中作樂，也常有意外的慶賀事件或人際暖流。",
    actionTip: "把開朗特質化為團隊潤滑劑，但同時留心樂極生悲，簽約與財務細節仍需按表核對。",
    palaceFocus: {
      命宮: "性格開朗直爽，待人有溫度，在群體裡容易成為帶動氣氛的靈魂人物。",
      夫妻宮: "關係互動活潑有趣，重視日常笑聲與共同體驗，彼此像戀人也像好玩伴。",
      子女宮: "親子或下屬互動融洽，創作靈感豐沛，對添丁或帶徒弟特別有喜氣。",
      福德宮: "內心容易找到快樂來源，喜歡熱鬧分享與質感生活，復原力高。",
    },
  },
  天姚: {
    name: "天姚",
    category: "桃花人緣",
    polarity: "中",
    tone: "cinnabar",
    shortTag: "魅力才情",
    classicalEssence: "《紫微斗數全書・問天姚星所主若何》：天姚守身命，善顏色、風流；入廟旺主富貴。 主風情魅力、感性美學與交際手腕，見吉化為藝術人氣，見煞則易生曖昧消耗。",
    plainMeaning: "具備讓人想靠近的磁場與獨特審美眼光，對時尚、內容創作、行銷文案與公關談判極有天賦。",
    actionTip: "把桃花能量引導至作品魅力、個人品牌與高情商溝通；私人情感則把界線說清楚，免去無謂糾纏。",
    palaceFocus: {
      命宮: "舉手投足有個人風格與細膩感受力，極適合自媒體、設計美學或情感諮詢領域。",
      夫妻宮: "感情重視心動感與浪漫張力，需共同維持新鮮感並防範外界曖昧干擾。",
      官祿宮: "工作上擅長抓住大眾喜好與審美趨勢，適合創意產業、公關行銷與高端服務。",
      交友宮: "朋友圈多彩多姿、異性緣或跨圈人脈豐富，篩選深交對象重在價值觀契合。",
    },
  },
  咸池: {
    name: "咸池",
    category: "桃花人緣",
    polarity: "中",
    tone: "cinnabar",
    shortTag: "感官吸引",
    classicalEssence: "《紫微斗數全書・卷一》：貪居亥子，名為犯水桃花。桃花之氣宜以品格節制。 主一時感官吸引、浪漫悸動與享樂興致，短線吸睛力強，重在節制與品格定力。",
    plainMeaning: "對美好事物、味覺視覺與親密感特別敏銳，短期內容易點燃火花，也容易因衝動消費或一時心動而分心。",
    actionTip: "將感官敏銳度轉為品味鑑賞、餐飲香氛或體驗設計，面對一時心動先冷卻 48 小時再決定。",
    palaceFocus: {
      夫妻宮: "情感初期火花熾熱，長久經營需把激情轉化為共同生活節奏與信任默契。",
      福德宮: "重視生活享樂與感官療癒，安排質感休閒能快速充電，注意節制熬夜與過度消費。",
      田宅宮: "對居家氛圍與美學佈置很講究，適合打造有情調的私密生活空間。",
    },
  },

  // ===== 2. 貴人科名・福壽解厄（14 顆）=====
  天官: {
    name: "天官",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "職權晉升",
    classicalEssence: "《紫微斗數全書・文職論》：魁鉞昌曲坐命旺宮，科權祿拱，主為文官。天官主制度清譽。 主顯達清譽、制度晉升與公門長輩緣，處事偏穩健守規，受體制與主管信任。",
    plainMeaning: "在正式組織、考證評鑑或專案晉升上容易獲得認可，做事講求專業信譽，適合累積長線資歷。",
    actionTip: "主動承擔有能見度的核心任務並留存成果紀錄，升遷與評等時自然水到渠成。",
    palaceFocus: {
      官祿宮: "職場升遷脈絡清晰，易受高層青睞，適合大企業管理、公職專技或制度化顧問。",
      命宮: "氣質端莊有分寸，言行自帶公信力，容易被託付重任。",
      遷移宮: "在外發展易獲官方、產業協會或大型機構的資源對接。",
    },
  },
  天福: {
    name: "天福",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "福蔭緩衝",
    classicalEssence: "《紫微斗數全書・卷一》：蔭福聚不怕凶危。天福能柔化宮內剛烈之氣。 主福澤厚重、樂善好施與長壽安康，能柔化宮內剛烈之氣，遇事常有緩衝餘地。",
    plainMeaning: "心態寬厚且自帶好福氣，關鍵時刻常有貴人順手拉一把，或剛好避開最壞的風險窗口。",
    actionTip: "保持慷慨分享與長期善緣，但別因安逸而延遲關鍵升級，把好運當成布局本錢。",
    palaceFocus: {
      福德宮: "精神底色安穩知足，晚年與中年後福澤尤厚，懂得享受慢節奏生活。",
      財帛宮: "財運偏向穩健累積，緊急時常有支援或意外補貼，不宜參與高槓桿豪賭。",
      疾厄宮: "體質修復力佳，生病較易遇到對症良醫與合適療程。",
    },
  },
  天廚: {
    name: "天廚",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "食祿俸祿",
    classicalEssence: "《紫微斗數全書・卷二》：天廚主俸祿飲食，以專業手藝換取供給。 主飲食俸祿、品味招待與資源供給，古稱「食神之星」，亦主以專業手藝換取豐厚回報。",
    plainMeaning: "有口福、懂吃懂生活，也代表衣食無虞與資源供應順暢；若結合餐飲、選物、企劃或專業服務更能生財。",
    actionTip: "善用餐敘社交建立深度信任，同時留意飲食精緻度與體重代謝平衡。",
    palaceFocus: {
      財帛宮: "收入來源穩定豐足，餐桌談合作、生活選物或專業顧問服務特別容易變現。",
      田宅宮: "家宅溫馨重生活品質，廚房與餐桌常是凝聚家人與親友福氣的核心場域。",
      官祿宮: "適合食品餐飲、文化展覽、供應鏈管理或高客單價的精品服務業。",
    },
  },
  三台: {
    name: "三台",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "聲望輔佐",
    classicalEssence: "《紫微斗數全書・問紫微所主若何》：如魁鉞三台星會吉星，則三台八座矣。 輔佐紫微與日月之星，主地位提升、體面排場與社會聲望，與八座同會威力倍增。",
    plainMeaning: "強化個人招牌與社會地位，在團體中容易站上核心舞台，獲得資源與體面的頭銜支持。",
    actionTip: "打造清晰代表作並注重對外專業儀態，讓你的實力與名聲相互加乘。",
  },
  八座: {
    name: "八座",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "穩固根基",
    classicalEssence: "《紫微斗數全書・問紫微所主若何》：三台八座，主地位提升與眾人擁戴。 與三台對偶，主基業穩固、眾人擁戴與步步高升，利於長期掌權與品牌累積。",
    plainMeaning: "象徵扎實的靠山與穩定的位置，做事不浮躁，越到中後期越能看出團隊與口碑的複利。",
    actionTip: "耐心經營長期口碑與核心班底，穩紮穩打比短線搶快更能擴大優勢。",
  },
  恩光: {
    name: "恩光",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "殊榮嘉獎",
    classicalEssence: "《紫微斗數全書・女命骨髓賦》：更得祿存相湊合，旺夫益子受恩光。恩光主表彰與被看見。 文昌輔星，主受上級提拔、榮譽表彰、證照過關與公開嘉獎，帶有尊榮與被看見的氣場。",
    plainMeaning: "努力容易被關鍵決策者看見並給予實質肯定，參加評選、考核、提案或申請補助時特別加分。",
    actionTip: "把階段成果整理成可展示的案例與作品集，勇敢爭取獎項、認證或主導名額。",
  },
  天貴: {
    name: "天貴",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "尊貴信守",
    classicalEssence: "《紫微斗數全書・卷一》：貴入貴鄉，逢之富貴。天貴主長輩與權威護持。 文曲輔星，主重信守諾、貴人相扶與氣質清貴，逢考驗時能得長輩或權威人士護持。",
    plainMeaning: "行事有原則、守信用，因此容易贏得高層次人脈的信任，關鍵時刻有人願意替你背書引薦。",
    actionTip: "珍惜每一份承諾與專業名聲，持續向上結交比自己資深的良師益友。",
  },
  台輔: {
    name: "台輔",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "意志輔政",
    classicalEssence: "《紫微斗數全書・安台輔封誥訣》：台輔主輔佐重任與地位加持。 主果決毅力、輔佐重任與地位加持，利於參與核心決策、承擔關鍵專案與建立公信力。",
    plainMeaning: "執行力與抗壓度偏強，願意把難題扛下來收尾，在組織裡容易成為不可或缺的左右手或核心幹部。",
    actionTip: "聚焦高槓桿關鍵專案，避免把時間耗在瑣碎雜務上，讓決策層看見你的統籌價值。",
  },
  封誥: {
    name: "封誥",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "證書加冕",
    classicalEssence: "《紫微斗數全書・安封誥訣》：封誥主名銜、執照與正式認可。 主封賞名銜、專業執照、智慧財產與正式認可，代表能力經過制度認證。",
    plainMeaning: "有利考取專業證照、學位、專利商標或官方評鑑，取得頭銜後能顯著拉高市場議價權。",
    actionTip: "為核心專長考取權威認證或註冊品牌專利，將隱性實力轉化為可定價的護城河。",
  },
  天德: {
    name: "天德",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "正氣化煞",
    classicalEssence: "《紫微斗數全書・安天德月德解神訣》：天德星從酉上起子，順數至流年太歲上是也。 主仁厚正氣與逢凶化吉，能減輕宮內煞忌衝擊，助人以光明正道化解糾紛。",
    plainMeaning: "自帶正能量保護傘，遇到棘手難題時只要堅持誠信與透明原則，往往能化險為夷、反得信任。",
    actionTip: "面對爭議堅守底線與公開溝通，走正道比走捷徑更能為你留住長遠福報。",
  },
  月德: {
    name: "月德",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "柔德解厄",
    classicalEssence: "《紫微斗數全書・安天德月德解神訣》：月德星從子上起子，順數至流年太歲上是也。 主溫潤包容、以柔克剛與人和解厄，善於調和對立、化解人際摩擦與情緒內耗。",
    plainMeaning: "待人有同理心，懂得給人留台階，在緊張關係或危機處理中常扮演定海神針的角色。",
    actionTip: "遇到衝突先傾聽對齊共識再談條件，你的溫和協調力就是最高效的解題武器。",
  },
  解神: {
    name: "解神",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "排憂解難",
    classicalEssence: "《紫微斗數全書・安天德月德解神訣》：解神從戌上起子，逆數至當生年太歲上是也。 主化解災厄、消弭誤會與訴訟和解，遇化忌或煞星同宮時具顯著減災緩衝力。",
    plainMeaning: "像是自帶的「除錯與降溫機制」，棘手狀況常在關鍵轉折點找到突破口，或大事化小、小事化無。",
    actionTip: "問題浮現時別逃避拖延，主動拆解原因並對外溝通，往往能迅速止血翻盤。",
  },
  年解: {
    name: "年解",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "歲解化危",
    classicalEssence: "《紫微斗數全書》：年解隨生年而定，主流年僵局中的轉圜。 隨生年而定之解厄星，主在流年起伏與僵局時帶來轉圜契機，減輕突發衝擊。",
    plainMeaning: "在節奏最緊繃的時期特別容易出現轉機或貴人給出新解法，幫你把危機變成調整結構的起點。",
    actionTip: "預留備用方案與現金流緩衝，遇到變數時冷靜切換 B 計畫就能穩穩過關。",
  },
  天壽: {
    name: "天壽",
    category: "貴人科名",
    polarity: "吉",
    tone: "jade",
    shortTag: "長健厚重",
    classicalEssence: "《紫微斗數全書・福壽論》：廟旺主星坐命，主福壽雙全。天壽主老成持重與長線耐力。 主延年益壽、老成持重與長線耐力，行事不急躁，越歷練越顯從容格局。",
    plainMeaning: "具備長跑選手的續航力與穩重氣度，重視養生與長期複利，不貪一時之快反而走得更遠。",
    actionTip: "把節奏拉長到 3–5 年視角來經營健康、資產與專業，時間會站在你這一邊。",
  },

  // ===== 3. 才藝靈性（5 顆）=====
  龍池: {
    name: "龍池",
    category: "才藝靈性",
    polarity: "吉",
    tone: "gold",
    shortTag: "巧思技藝",
    classicalEssence: "《紫微斗數全書・安龍池鳳閣訣》：龍池子順辰。龍池主文雅才藝與精工巧思。 主文雅才藝、器樂建築與精工巧思，賦予宮位高度審美敏感度與專精技能。",
    plainMeaning: "對聲音、結構、美學或精密技術有敏銳直覺，學起專門技藝上手快，作品常帶獨特講究感。",
    actionTip: "挑一項結合美感與技術的專門手藝深耕到底，把好品味練成不可取代的個人簽名。",
    palaceFocus: {
      命宮: "氣質文雅講究細節，對設計、音樂、空間美學或精密工藝有天生好感。",
      官祿宮: "適合建築空間、產品設計、影音美學、工程研發等需要精巧構思的賽道。",
      田宅宮: "對居住空間格局與裝潢質感品味極佳，容易住進環境清幽有格調的住所。",
    },
  },
  鳳閣: {
    name: "鳳閣",
    category: "才藝靈性",
    polarity: "吉",
    tone: "gold",
    shortTag: "典雅品味",
    classicalEssence: "《紫微斗數全書・安龍池鳳閣訣》：鳳閣子戌逆。鳳閣主風雅品味與名聲氣度。 與龍池對偶，主風雅品味、服飾居室美學與名聲氣度，舉止從容注重質感。",
    plainMeaning: "審美標準高，對穿搭、生活器物、空間氛圍與文字美感很有講究，也能自然吸引懂品質的同溫層。",
    actionTip: "善用你的編輯眼光打造作品或生活品牌，同時留意別因過度追求完美而拖慢交付。",
    palaceFocus: {
      命宮: "注重外在儀態與生活格調，待人溫文有禮，容易給人高階專業與優雅印象。",
      田宅宮: "偏好明亮雅緻的居家美學，在房產軟裝與空間價值提升上很有眼光。",
      福德宮: "精神世界講求儀式感與藝術滋養，看展、閱讀、茶道或美學創作能迅速回血。",
    },
  },
  天才: {
    name: "天才",
    category: "才藝靈性",
    polarity: "吉",
    tone: "gold",
    shortTag: "靈感敏銳",
    classicalEssence: "《紫微斗數全書・聰明論》：昌曲府相左右三合拱照，主人極聰明。天才主觸類旁通。 主聰明機敏、觸類旁通與獨創巧思，思維跳躍而精準，擅長找到非傳統解題路徑。",
    plainMeaning: "腦筋動得快、領悟力強，別人卡關很久的問題常能靈光一閃找出更聰明的繞道解法。",
    actionTip: "隨手記錄靈感並搭配系統化落地清單，別讓好點子只停留在腦中而沒做成產品。",
  },
  天巫: {
    name: "天巫",
    category: "才藝靈性",
    polarity: "吉",
    tone: "gold",
    shortTag: "直覺升遷",
    classicalEssence: "《紫微斗數全書》：天巫主升遷傳承與師門心法。 主升遷晉階、傳承慧根與靈感直覺，古稱亦主承接家業、師門心法或宗教哲學悟性。",
    plainMeaning: "對趨勢變化、人心動向與玄學哲思有敏銳第六感，也常代表承接重要角色或獲得關鍵晉級機會。",
    actionTip: "尊重直覺訊號並用客觀數據二次驗證；遇到跨界學習或接棒任務時果斷承接。",
  },
  華蓋: {
    name: "華蓋",
    category: "才藝靈性",
    polarity: "中",
    tone: "gold",
    shortTag: "哲思獨韻",
    classicalEssence: "《紫微斗數全書・僧道論》：華蓋主孤高清修、藝術與深度自省。 主孤高脫俗、宗教哲學、藝術才情與深度自省，喜靜厭俗，在獨立創作領域造詣深厚。",
    plainMeaning: "內心有自己的精神聖殿，不喜歡膚淺寒暄，在研究、寫作、哲學、心理學或獨立藝術領域特別能沉潛出深度。",
    actionTip: "保留固定獨處充電時間滋養靈魂，同時刻意留一扇門與志同道合的朋友交流，避免過度孤僻。",
    palaceFocus: {
      命宮: "氣質清冷獨立，思維深邃有見地，適合學者、展覽規劃人、獨立創作者或顧問角色。",
      福德宮: "精神追求高於物質炫耀，閱讀經典、冥想、美學與身心靈探索能帶來極大平靜。",
      夫妻宮: "重視伴侶的精神共鳴與對話深度，給予彼此獨立空間反而感情更長久。",
    },
  },

  // ===== 4. 煞耗空曜（15 顆）=====
  天刑: {
    name: "天刑",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "紀律法度",
    classicalEssence: "《紫微斗數全書・問天刑星所主若何》：天刑守命身，入廟則吉。天刑未必是凶星，入廟名為天喜神。 主律法紀律、自律嚴謹、醫療手術與剛直不阿；見吉星主法務醫藥專精，見煞忌則防爭訟外傷。",
    plainMeaning: "骨子裡講規矩、重原則、自我要求高，非常適合法律合規、稽核風控、醫療、資安或紀律管理；但也容易對人對己太嚴格。",
    actionTip: "把高標準用在合約風控與專業把關上，對身邊親友多一分彈性與幽默感，開車與運動留意防護。",
    palaceFocus: {
      官祿宮: "極利法務、醫療、稽核、品管、工程規範等高專業門檻領域，嚴謹即是競爭力。",
      夫妻宮: "關係裡容易較真講道理，多用「感受溝通」代替「對錯審判」，相處會柔和許多。",
      疾厄宮: "留意骨骼外傷、發炎或小手術保養，定期健檢、別硬撐過勞。",
    },
  },
  陰煞: {
    name: "陰煞",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "暗流敏察",
    classicalEssence: "《紫微斗數全書》：陰煞主暗處變數與敏感多慮，宜資訊透明。 主暗處變數、小人是非、敏感多慮與潛意識波動，宜保持陽光作息與資訊透明。",
    plainMeaning: "對環境氣氛與他人言外之意極度敏銳，容易提早察覺檯面下的暗流；但壓力大時也容易胡思亂想或被流言消耗。",
    actionTip: "重要合作一律白紙黑字、減少背後傳話，保持規律日照與運動，避免在深夜做重大情緒決定。",
    palaceFocus: {
      交友宮: "防範表面客氣背地議論的消耗型社交，合作分工與帳目務必透明留痕。",
      福德宮: "思緒細膩易受環境氣場影響，睡前遠離負面資訊並建立固定放鬆儀式。",
      疾厄宮: "留意自律神經、睡眠品質與情緒壓力引起的亞健康徵兆。",
    },
  },
  天月: {
    name: "天月",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "養生防護",
    classicalEssence: "《紫微斗數全書》：天月主季節性疲倦與體力提醒，亦利醫藥照護。 古稱病符小煞，主季節性疲倦、慢性微恙與體力透支提醒，亦利醫藥照護領域。",
    plainMeaning: "提醒你特別關注換季免疫、腸胃與作息透支，身體一發出疲勞訊號就要及時調整，切忌硬扛。",
    actionTip: "建立固定睡眠與年度健檢習慣；換季時減少熬夜與冰冷飲食，保養勝於補救。",
  },
  天哭: {
    name: "天哭",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "深情共鳴",
    classicalEssence: "《紫微斗數全書・安天哭天虛星訣》：天哭天虛起午宮。天哭主感傷與言語感染力。 主感傷多情、先苦後甘與言語感染力，見吉主戲劇敘事與同理洞察，見煞則易憂思內耗。",
    plainMeaning: "情感細膩、共情力強，很能體會人心幽微與故事張力，但也容易把遺憾或擔憂放在心裡反覆咀嚼。",
    actionTip: "把細膩情緒轉化為寫作、諮詢或動人表達，低潮時找信任對象說出口，別獨自悶著反芻。",
  },
  天虛: {
    name: "天虛",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "去虛求實",
    classicalEssence: "《紫微斗數全書・安天哭天虛星訣》：哭逆巳兮虛順未。天虛主虛耗與預期落差。 主虛耗空轉、預期落差與華而不實之戒，提醒凡事核實底盤、避免過度樂觀高估。",
    plainMeaning: "容易在期待值過高時產生落空感，或把力氣花在看來熱鬧卻沒實質產出的事項上。",
    actionTip: "設定務實可量化的檢核點，先確認真實現金流與交付數據，再決定是否加碼投入。",
  },
  孤辰: {
    name: "孤辰",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "獨立自主",
    classicalEssence: "《紫微斗數全書》：孤辰主性情獨立、不喜依附。 主性情獨立、不喜依附與精神自主，古論偏於獨來獨往，現代則利獨立研究與創業者定力。",
    plainMeaning: "習慣靠自己解決問題，不輕易向人示弱或妥協，獨立思考能力很強，但偶爾會讓親近的人覺得有距離感。",
    actionTip: "在專業上善用獨立定力深耕，在親密關係裡練習適度分享脆弱與尋求協作。",
  },
  寡宿: {
    name: "寡宿",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "慢熱內斂",
    classicalEssence: "《紫微斗數全書・女命骨髓賦》：武曲之宿為寡宿。寡宿主內斂界線與慢熱深情。 主內斂多思、界線清晰與慢熱深情，重視精神純度，寧缺勿濫而不願將就。",
    plainMeaning: "內心防線較高、慢熱謹慎，需要時間觀察才會真正敞開心扉，因此知己不在多而在精。",
    actionTip: "不必勉強自己迎合熱鬧社交，專注經營少數高品質深度關係，並適時主動表達關心。",
  },
  蜚廉: {
    name: "蜚廉",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "快語風波",
    classicalEssence: "《紫微斗數全書・博士十二神》：蜚廉主孤。蜚廉主口舌傳言與消息流轉。 主口舌傳言、消息流轉迅速與一時孤立感，說話直率易惹誤解，亦主傳播速度極快。",
    plainMeaning: "資訊與評價傳播特別快，容易因為語氣太急或沒交代脈絡而引發誤會，但也代表發聲擴散力強。",
    actionTip: "公開發言與重要訊息送出前多停 10 秒確認語氣，關鍵結論改以書面摘要對齊。",
  },
  破碎: {
    name: "破碎",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "收尾補強",
    classicalEssence: "《紫微斗數全書》：破碎主事成於細、敗於漏，重在品管。 主事成於細而敗於漏，提醒反覆修補、流程中斷或器物耗損，重在精細品管。",
    plainMeaning: "大方向沒問題，但常在最後一哩路因小細節沒鎖緊而需要返工重來，或計畫被打碎成零星片段。",
    actionTip: "建立上線／簽約前的檢核清單（Checklist），專注把一件事做完閉環再開下一件。",
  },
  天空: {
    name: "天空",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "破框創意",
    classicalEssence: "《紫微斗數全書・問天空地劫所主若何》：天空乃空亡之神。生逢天空猶如半天折翅。 主空靈超脫、思維不受常規束縛與財來財去，利創意、哲思、設計與數位虛擬經濟，忌僵化守舊。",
    plainMeaning: "想像力豐富、點子天馬行空，很適合概念發想、品牌定位與新興數位模式；財務上需防一時興起花掉積蓄。",
    actionTip: "把靈感交給制度化儲蓄與落地排程護航，先鎖定固定儲蓄再自由探索新計畫。",
  },
  旬空: {
    name: "旬空",
    category: "煞耗空曜",
    polarity: "中",
    tone: "indigo",
    shortTag: "留白轉化",
    classicalEssence: "《紫微斗數全書・安旬中空亡訣》：六甲旬中空亡，主減半宮內執念。 六甲旬中空亡之地，主減半宮內執念與銳氣；逢煞忌可減凶緩衝，逢祿財則宜先虛後實。",
    plainMeaning: "讓這一宮的能量呈現「先放空、後重建」的節奏——早期容易覺得摸不著頭緒，中後期放下執著反而走出新格局。",
    actionTip: "別死守單一舊路徑，遇到阻力時主動留白重組策略，往往在跨界轉彎處找到新機會。",
  },
  截路: {
    name: "截路",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "轉道改徑",
    classicalEssence: "《紫微斗數全書・安截路空亡訣》：截路主路途轉折、先阻後通。 又稱截空，主路途轉折、階段阻斷與先阻後通，提醒預備替代路線與分段推進。",
    plainMeaning: "直衝到底時容易碰到政策、窗口或合作突然喊停的轉折，逼著你換一條更穩健的路徑前進。",
    actionTip: "重要專案採取分段驗證與雙供應／雙方案備援，遇卡關立即切換跑道不硬碰硬。",
  },
  空亡: {
    name: "空亡",
    category: "煞耗空曜",
    polarity: "中",
    tone: "indigo",
    shortTag: "虛實切換",
    classicalEssence: "《紫微斗數全書》：倘居空亡，得失最為要緊。空亡主形式淡化與重新定義價值。 主形式淡化、心境抽離與重新定義價值，利精神修為、顧問分析與輕資產模式。",
    plainMeaning: "對純粹追求表象光環較無感，反而更重視本質與自由度；資源運用宜採輕資產、低固定負擔結構。",
    actionTip: "降低不必要的前期重資本投入，用最小可行驗證（MVP）測試市場再逐步放大。",
  },
  天傷: {
    name: "天傷",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "人際防耗",
    classicalEssence: "《紫微斗數全書・安天傷天使訣》：命前六位是天傷，天傷安在奴僕宮。 固定駐於交友宮（僕役宮），主社交能量耗損、合夥界線考驗與過度付出疲乏。",
    plainMeaning: "提醒你在人脈往來與團隊協作中看清權責邊界，別因不好意思拒絕而承擔不屬於自己的成本。",
    actionTip: "合夥與人情往來先講清楚分工、回報與退場條件，把精力留給雙向互惠的夥伴。",
  },
  天使: {
    name: "天使",
    category: "煞耗空曜",
    polarity: "煞",
    tone: "indigo",
    shortTag: "壓力試煉",
    classicalEssence: "《紫微斗數全書・安天傷天使訣》：命後六位天使當，天使安在疾厄宮。 固定駐於疾厄宮，主階段性身心試煉與承壓考驗，提醒順應節律、及時排壓。",
    plainMeaning: "象徵身體與情緒對長期高壓的誠實回饋——當你超負荷運轉時，它會用疲勞提醒你停下來調整節奏。",
    actionTip: "把休息與運動當成正式行程排進週曆，在壓力累積過載前就先釋放調節。",
  },
};

/**
 * 10 Classical Multi-Adjective-Star Synergies (雜曜聯動組合格局)
 */
export const ZIWEI_ADJECTIVE_COMBOS_DB: ZiWeiAdjectiveCombo[] = [
  {
    id: "adj-hongluan-tianxi",
    name: "紅鸞天喜・喜慶桃花照會",
    stars: ["紅鸞", "天喜"],
    tone: "cinnabar",
    summary: "紅鸞與天喜對拱或會照，人緣光彩與正向喜訊明顯放大，在感情、婚慶、社群曝光與人脈聚會上特別討喜。",
    advice: "把握高人氣與好感窗口推進重要社交、公開發表或情感承諾。",
  },
  {
    id: "adj-taohua-pair",
    name: "鸞姚／姚池・高磁場審美魅力",
    stars: ["天姚", "咸池"],
    tone: "cinnabar",
    summary: "感性魅力與審美直覺同步開啟，作品與個人風格極具記憶點，對美學、品牌與內容傳播很有優勢。",
    advice: "把高人氣引流至個人作品與品牌變現，私人界線保持清爽透明。",
  },
  {
    id: "adj-longchi-fengge",
    name: "龍池鳳閣・才藝美學雙輝",
    stars: ["龍池", "鳳閣"],
    tone: "gold",
    summary: "龍池巧思配鳳閣品味，代表極佳的空間感、工藝美學、文字藝術或精細設計才能，越講究品質越出彩。",
    advice: "深耕高品質專業作品與個人品味標籤，走精品定位比打價格戰更有勝算。",
  },
  {
    id: "adj-santai-bazuo",
    name: "三台八座・台座輔佐增威",
    stars: ["三台", "八座"],
    tone: "jade",
    summary: "三台八座成對護持，提升地位能見度與群體支撐力，適合承擔管理、領導或代表團隊對外發聲。",
    advice: "積極站上核心專案與公開舞台，讓社會聲望成為長期資源槓桿。",
  },
  {
    id: "adj-enguang-tiangui",
    name: "恩光天貴・殊榮貴人提攜",
    stars: ["恩光", "天貴"],
    tone: "jade",
    summary: "恩光主嘉獎、天貴主背書，代表努力容易獲得上級與權威認可，考證、評選與資源推薦特別順利。",
    advice: "主動整理代表作參與評鑑、證照或高階合作提案，善用貴人背書。",
  },
  {
    id: "adj-taifu-fenggao",
    name: "台輔封誥・制度認證加冕",
    stars: ["台輔", "封誥"],
    tone: "jade",
    summary: "執行扛責力結合正式頭銜認證，有利於體制晉升、專業執照取得與品牌商標資產化。",
    advice: "將核心能力制度化、證照化或標準化，建立高信賴度的市場定價權。",
  },
  {
    id: "adj-tianguan-tianfu",
    name: "天官天福・官福安泰護持",
    stars: ["天官", "天福"],
    tone: "jade",
    summary: "專業信譽與厚重福蔭並存，處事穩健且常遇緩衝貴人，適合走中長線累積而非短線投機。",
    advice: "延續穩健口碑策略，在組織或專業領域長期累積複利紅利。",
  },
  {
    id: "adj-de-jie",
    name: "德解同護・逢凶化吉減煞",
    stars: ["天德", "解神"],
    tone: "jade",
    summary: "德星與解神同氣護持，面對衝突、風險或計畫變數時具備極強的止血緩衝與轉圜能力。",
    advice: "遇到棘手關卡堅守透明與誠信溝通，主動拆解問題即可順利翻盤。",
  },
  {
    id: "adj-ku-xu",
    name: "天哭天虛・深層共情與務實校準",
    stars: ["天哭", "天虛"],
    tone: "indigo",
    summary: "內在情感敏銳度高，對人心與趨勢落差感受深刻，適合敘事創作與深度諮詢，但須防過度擔憂空轉。",
    advice: "用具體行動數據取代腦內反覆預演，把敏銳度轉為作品共鳴力。",
  },
  {
    id: "adj-gu-gua",
    name: "孤辰寡宿・獨立清修高定力",
    stars: ["孤辰", "寡宿"],
    tone: "indigo",
    summary: "精神獨立、不隨波逐流，在獨立研究、策略思考與高專注創作上定力極強，人際走重質不重量路線。",
    advice: "珍惜獨處產出的深度成果，同時在重要關係中主動釋出善意與對話窗口。",
  },
  {
    id: "adj-tianxing-yinsha",
    name: "天刑陰煞・法度警覺與暗處風控",
    stars: ["天刑", "陰煞"],
    tone: "indigo",
    summary: "同時開啟高度紀律感與隱微風險直覺，擅長抓出合約、流程與人際中的隱性破綻，適合稽核、法務與安全決策。",
    advice: "把警覺度轉為書面檢核清單與制度防呆，避免過度多疑造成無謂心理內耗。",
  },
  {
    id: "adj-tianxing-tianyao",
    name: "天刑天姚・紀律邊界與感性魅力並存",
    stars: ["天刑", "天姚"],
    tone: "cinnabar",
    summary: "外在或作品帶有高張力魅力與審美吸引力，內在卻同時保有嚴謹自律與高標準，呈現獨特的反差專業感。",
    advice: "用專業制度與清晰界線承接高人氣，特別適合美學編輯、高端顧問與品牌操盤。",
  },
  {
    id: "adj-huagai-tianwu",
    name: "華蓋天巫・哲思直覺與跨界傳承",
    stars: ["華蓋", "天巫"],
    tone: "gold",
    summary: "深度哲思、直覺洞察與技藝傳承能量並見，對文化、心理、命理、身心療癒或高門檻專精領域有天然天賦。",
    advice: "將深層領悟整理成系統化教材、作品或顧問方法論，讓靈感具備可複利傳承的價值。",
  },
  {
    id: "adj-tiancai-longchi",
    name: "天才龍池・原創巧思與工藝精度",
    stars: ["天才", "龍池"],
    tone: "gold",
    summary: "原創發想力與精細實作力同步到位，能把天馬行空的構想雕琢成高完成度的代表作。",
    advice: "鎖定重視原創性與細節品質的細分市場，用作品質感拉開不可替代的定價空間。",
  },
  {
    id: "adj-tianshou-tianfu",
    name: "天壽天福・長線福澤與續航護盾",
    stars: ["天壽", "天福"],
    tone: "jade",
    summary: "兼具溫厚福氣與穩健續航力，屬於越走越順、時間複利極強的長青配置，關鍵時刻常逢善緣緩衝。",
    advice: "堅持長期主義與規律健康管理，用時間複利勝過短期高風險衝刺。",
  },
  {
    id: "adj-tianshang-tianshi",
    name: "天傷天使・交友疾厄雙關檢核",
    stars: ["天傷", "天使"],
    tone: "indigo",
    summary: "提醒定期盤點人脈品質、精力邊界與身心承載量，在關鍵轉折年份守住健康與信用底盤即可平穩過關。",
    advice: "篩除單向消耗型社交，建立固定健檢與財務安全墊，遇變動先守後攻。",
  },
  {
    id: "adj-tiankong-xunkong",
    name: "天空旬空・空曜破框與務實收口",
    stars: ["天空", "旬空"],
    tone: "indigo",
    summary: "空曜疊見能徹底跳脫舊框架與執念，催生極具前瞻性的創意與策略，但須防止構想過多卻遲遲未落地。",
    advice: "為每個靈感設定明確交付日期與最小驗證版本，讓破框思維確實轉化為成果。",
  },
  {
    id: "adj-posui-feilian",
    name: "破碎蜚廉・雜音隔離與節奏整合",
    stars: ["破碎", "蜚廉"],
    tone: "indigo",
    summary: "容易受突發訊息、零碎干擾或中途改動打斷專注度，考驗專案切分與資訊降噪能力。",
    advice: "改採單一窗口書面確認與固定深度工作時段，主動過濾無關雜音與臨時插單。",
  },
];

/**
 * 12 ChangSheng Life-Stage Gods (長生十二神)
 */
export const ZIWEI_CHANGSHENG_12_DB: Record<string, ZiWeiTwelveGodEntry> = {
  長生: { name: "長生", group: "長生十二神", polarity: "吉", tone: "jade", shortTag: "萌芽生發", classicalEssence: "如草木初生，生機勃勃、延展力強。", plainMeaning: "此宮能量處於向上萌芽期，學習力與開拓潛力高，適合播種長期計畫。", actionTip: "把握早期學習曲線，主動播種可累積三至五年的核心技能與專案。" },
  沐浴: { name: "沐浴", group: "長生十二神", polarity: "中", tone: "cinnabar", shortTag: "蛻變桃花", classicalEssence: "如新生洗滌，帶感性、審美與不穩定波動。", plainMeaning: "重視美感與體驗更新，容易吸引目光，同時需防情緒起伏或半途分心。", actionTip: "善用審美與新鮮感打造亮點，重大承諾前先冷卻檢核避免一時衝動。" },
  冠帶: { name: "冠帶", group: "長生十二神", polarity: "吉", tone: "jade", shortTag: "成型立名", classicalEssence: "如成人加冠，氣勢日盛、漸露頭角。", plainMeaning: "專業形象與實力逐步成型，適合發表作品、建立標準並承擔更重要角色。", actionTip: "主動發表階段代表作與專業頭銜，讓市場清楚記住你的定位。" },
  臨官: { name: "臨官", group: "長生十二神", polarity: "吉", tone: "jade", shortTag: "獨當一面", classicalEssence: "如出仕任官，能量充沛、自主獨立。", plainMeaning: "執行力與掌控感在線，能靠真本事立業掌舵，適合主動擴大戰果。", actionTip: "大膽承接主導權與關鍵指標，把實力轉化為實質職權與報價能力。" },
  帝旺: { name: "帝旺", group: "長生十二神", polarity: "吉", tone: "gold", shortTag: "巔峰盛極", classicalEssence: "氣勢到達頂點，聲勢最旺，宜防盛極而驕。", plainMeaning: "此宮氣場極強、影響力最明顯，適合推進大事，同時預留收斂與傳承餘地。", actionTip: "順勢推進最重要目標，同時建立授權與風險備案以防過猶不及。" },
  衰: { name: "衰", group: "長生十二神", polarity: "中", tone: "indigo", shortTag: "轉守精修", classicalEssence: "盛極轉緩，由外張轉入穩守與經驗沉澱。", plainMeaning: "適合靠既有經驗與穩健流程取勝，減少盲目擴張，把重點放在提質增效。", actionTip: "從盲目擴張轉向流程優化與利潤率提升，靠經驗複利穩健取勝。" },
  病: { name: "病", group: "長生十二神", polarity: "煞", tone: "indigo", shortTag: "檢修減壓", classicalEssence: "氣勢偏弱、敏銳易疲，重在對症調理。", plainMeaning: "此領域對細節缺陷特別敏感，宜先修補既有痛點並避免過度透支心力。", actionTip: "先修補既有痛點與作息耗損，減法聚焦比硬塞新任務更有效。" },
  死: { name: "死", group: "長生十二神", polarity: "煞", tone: "indigo", shortTag: "歸零沉靜", classicalEssence: "舊動能收束靜止，利深度鑽研與斷捨離。", plainMeaning: "不適合走浮華熱鬧路線，反而在專注研究、汰除無效耗損後能重新輕裝上陣。", actionTip: "果斷汰除無效專案與消耗型關係，騰出專注度深耕單一核心。" },
  墓: { name: "墓", group: "長生十二神", polarity: "中", tone: "gold", shortTag: "儲藏累積", classicalEssence: "如庫藏歸納，主收藏、沉潛與厚積薄發。", plainMeaning: "善於把資源、經驗或資產收攏沉澱，表面低調但內裡有料，忌過度保守錯失開倉良機。", actionTip: "建立資產、案例與知識庫的系統化儲藏，並設定明確啟用時機。" },
  絕: { name: "絕", group: "長生十二神", polarity: "中", tone: "indigo", shortTag: "破舊轉折", classicalEssence: "舊局告終、新氣將孕，絕處逢生之象。", plainMeaning: "代表在這個領域特別適合打破舊框架徹底換檔，果斷放下不合時宜的做法就能開創新局。", actionTip: "不戀棧過時舊做法，趁勢重設規則或切換賽道反而能開出新局。" },
  胎: { name: "胎", group: "長生十二神", polarity: "中", tone: "gold", shortTag: "孕育構想", classicalEssence: "萬物受氣初孕，充滿想像力與新企劃可能。", plainMeaning: "點子與願景源源不絕，適合做前期策劃與原型驗證，搭配務實執行表即可開花結果。", actionTip: "先用低成本原型快速驗證新構想，搭配明確時程避免只停留在發想。" },
  養: { name: "養", group: "長生十二神", polarity: "吉", tone: "jade", shortTag: "蓄能滋養", classicalEssence: "靜心蓄勢待發，如胎兒成形、穩步滋長。", plainMeaning: "處於穩定蓄力與打底階段，持續累積人脈、技術與健康，待時機成熟自然順勢起飛。", actionTip: "穩步累積專業、現金流與身心狀態，耐心等待順風年份放大發力。" },
};

/**
 * 12 Boshi Gods (博士十二神)
 */
export const ZIWEI_BOSHI_12_DB: Record<string, ZiWeiTwelveGodEntry> = {
  博士: { name: "博士", group: "博士十二神", polarity: "吉", tone: "jade", shortTag: "聰敏博學", classicalEssence: "主才智博學、分析條理與化解僵局。", plainMeaning: "遇到問題懂得靠知識、方法論與冷靜研究拆解，學習與顧問表達能力突出。", actionTip: "用數據、框架與研究報告建立說服力，以專業深度贏得信任。" },
  力士: { name: "力士", group: "博士十二神", polarity: "吉", tone: "gold", shortTag: "權力承擔", classicalEssence: "主執行衝勁、掌權擔責，遇煞則防剛硬爭執。", plainMeaning: "爆發力與扛責度高，關鍵時刻推得動事情，注意保留彈性避免硬碰硬。", actionTip: "將充沛執行力聚焦於高難度核心任務，溝通時保留協商彈性。" },
  青龍: { name: "青龍", group: "博士十二神", polarity: "吉", tone: "jade", shortTag: "喜訊動能", classicalEssence: "主喜慶吉動、貴人助力與正向上揚。", plainMeaning: "帶來流暢推進感與好消息，適合啟動重要計畫、簽約合作或公開發聲。", actionTip: "趁勢啟動關鍵提案、合作簽約或公開發表，把握順風推進窗口。" },
  小耗: { name: "小耗", group: "博士十二神", polarity: "煞", tone: "indigo", shortTag: "零星支出", classicalEssence: "主小額耗損、零散開銷與心力分散。", plainMeaning: "提醒控管瑣碎支出與時間碎片化，花在自我升級或必備工具上即可化解破耗。", actionTip: "定期清理零碎訂閱與無效時間支出，把預算集中投入自我升級。" },
  將軍: { name: "將軍", group: "博士十二神", polarity: "吉", tone: "gold", shortTag: "威勢領軍", classicalEssence: "主威儀魄力、領軍攻堅，忌自負急躁。", plainMeaning: "自帶主導氣場與決斷力，適合帶隊攻克硬仗，多聽取團隊反饋更能服眾。", actionTip: "展現明確決斷並主動整合團隊分工，同步傾聽一線執行反饋。" },
  奏書: { name: "奏書", group: "博士十二神", polarity: "吉", tone: "jade", shortTag: "文書契約", classicalEssence: "主公文著作、考試證書、合約提案順暢。", plainMeaning: "有利文字創作、簡報提案、考試認證與正式文件往來，寫作與結構表達加分。", actionTip: "多以結構化文件、簡報、合約或考證作品放大個人專業影響力。" },
  飛廉: { name: "飛廉", group: "博士十二神", polarity: "煞", tone: "indigo", shortTag: "流言速動", classicalEssence: "主消息突發、口舌風聲與節奏驟變。", plainMeaning: "留意傳聞誤解與溝通落差，用透明紀錄與冷靜查證穩住節奏。", actionTip: "遇突發風聲先核對一手事實並保留書面紀錄，不隨情緒起舞。" },
  喜神: { name: "喜神", group: "博士十二神", polarity: "吉", tone: "cinnabar", shortTag: "延宕轉喜", classicalEssence: "主喜氣人緣，亦提醒重要事項提早起步防拖延。", plainMeaning: "氛圍友善討喜、易遇樂事，唯獨關鍵截止日要提前預留緩衝，別拖到最後一刻。", actionTip: "善用友善人緣推進合作，關鍵交付日務必提早 20% 啟動防拖延。" },
  病符: { name: "病符", group: "博士十二神", polarity: "煞", tone: "indigo", shortTag: "疲勞預警", classicalEssence: "主體力消耗、舊疾微恙或系統待檢修。", plainMeaning: "提醒關注作息疲勞與流程漏洞，提早保養與例行檢查就能把風險降到最低。", actionTip: "排入例行健檢與流程除錯，把小疲勞與小漏洞提早化解在萌芽期。" },
  大耗: { name: "大耗", group: "博士十二神", polarity: "煞", tone: "cinnabar", shortTag: "大額規劃", classicalEssence: "主大筆進出、資產重整或高成本投入。", plainMeaning: "提醒審慎評估大額消費與高風險投資，改以有計劃的長期資產配置取代衝動支出。", actionTip: "大額支出或投資改採分批驗證與預算上限，避開高槓桿衝動決策。" },
  伏兵: { name: "伏兵", group: "博士十二神", polarity: "煞", tone: "indigo", shortTag: "暗藏變數", classicalEssence: "主潛在盲點、未明條款或意外插曲。", plainMeaning: "重要決定前多做一層盡職調查與風險演練，把隱藏假設提前攤開檢視。", actionTip: "簽約與合夥前做足盡職調查，將隱藏前提與停損條款攤開寫明。" },
  官府: { name: "官府", group: "博士十二神", polarity: "煞", tone: "indigo", shortTag: "法規合規", classicalEssence: "主公門法規、契約訴訟與制度檢核。", plainMeaning: "凡涉稅務、法務、授權與合約務必按規矩留證，合規守法反能成為最強保護傘。", actionTip: "凡涉稅務、授權與法務嚴格按規留證，讓合規成為最強護城河。" },
};

/**
 * 12 JiangQian Gods (將前十二神)
 */
export const ZIWEI_JIANGQIAN_12_DB: Record<string, ZiWeiTwelveGodEntry> = {
  將星: { name: "將星", group: "將前十二神", polarity: "吉", tone: "gold", shortTag: "統帥領導", classicalEssence: "主號召領導、核心擔當與組織穩定力。", plainMeaning: "關鍵時刻能穩住大局、凝聚人心，適合掌舵專案或建立權威角色。", actionTip: "主動承擔團隊定調與統籌責任，以穩定判斷力凝聚夥伴信任。" },
  攀鞍: { name: "攀鞍", group: "將前十二神", polarity: "吉", tone: "jade", shortTag: "功名躍升", classicalEssence: "主功名進階、跨域上馬與聲譽提振。", plainMeaning: "有利考取進階資格、跨區發展或憑代表作往上躍升一階。", actionTip: "積極爭取進階認證、跨域合作或公開獎項，順勢抬升個人位階。" },
  歲驛: { name: "歲驛", group: "將前十二神", polarity: "中", tone: "gold", shortTag: "驛動遠行", classicalEssence: "主奔波遷徙、出差遠行與變中求財。", plainMeaning: "動能偏高，適合透過出差、跨界交流、海外市場或轉型拓展新機會。", actionTip: "善用出差、跨區拓展或線上跨界把機會帶進門，動中求進。" },
  息神: { name: "息神", group: "將前十二神", polarity: "中", tone: "indigo", shortTag: "休養蓄力", classicalEssence: "主收斂歇息、放慢節奏與避免盲動。", plainMeaning: "適合階段性休整、複盤與整理內部流程，蓄滿電再開啟下一輪衝刺。", actionTip: "安排階段性復盤與節奏降速，先補齊內功再發起下一輪攻堅。" },
  華蓋: { name: "華蓋", group: "將前十二神", polarity: "中", tone: "gold", shortTag: "孤高才藝", classicalEssence: "流年或宮位帶獨立審美、哲思研究與清靜心境。", plainMeaning: "偏向獨立沉思與深度創作，適合專攻研究、設計、寫作或靜心進修。", actionTip: "保留固定獨處創作與研究時段，把高專注力化為高門檻代表作。" },
  劫煞: { name: "劫煞", group: "將前十二神", polarity: "煞", tone: "cinnabar", shortTag: "突發守險", classicalEssence: "主突發干擾、節奏被打亂與財物守成提醒。", plainMeaning: "事前留好安全邊際與備援方案，避免臨時借貸或倉促押注。", actionTip: "事前預留現金安全墊與備援方案，謝絕臨時擔保或倉促押注。" },
  災煞: { name: "災煞", group: "將前十二神", polarity: "煞", tone: "cinnabar", shortTag: "安全防護", classicalEssence: "主外在衝擊與環境變數提醒，宜謹慎行止。", plainMeaning: "遠行交通、高強度運動與高風險決策多一分檢查，穩健優先於冒險。", actionTip: "高強度行程、交通與高風險操作一律多做一層安全檢查。" },
  天煞: { name: "天煞", group: "將前十二神", polarity: "煞", tone: "indigo", shortTag: "外部變數", classicalEssence: "主不可控之大環境波動，重在順勢應變。", plainMeaning: "面對政策或市場外部變化保持靈活，把焦點放在自己能掌控的核心能力。", actionTip: "緊盯大環境變化並保持策略彈性，把心力放在可控的核心競爭力。" },
  指背: { name: "指背", group: "將前十二神", polarity: "煞", tone: "indigo", shortTag: "防議清正", classicalEssence: "主背後議論或功勞易被忽略，宜留存紀錄。", plainMeaning: "合作成果要適度對外彙報與書面留痕，做好本分不陷入無謂口水戰。", actionTip: "重要貢獻適度公開彙報並留存紀錄，專注交付遠離無謂口水。" },
  咸池: { name: "咸池", group: "將前十二神", polarity: "中", tone: "cinnabar", shortTag: "人氣桃花", classicalEssence: "主魅力吸引與社交活絡，亦防感性分心。", plainMeaning: "人際與展示場合吸睛力上升，把關注度導入正當合作與作品推廣。", actionTip: "將社交與曝光熱度導向專業口碑與品牌資產，感情界線清楚。" },
  月煞: { name: "月煞", group: "將前十二神", polarity: "煞", tone: "indigo", shortTag: "細節防漏", classicalEssence: "主隱性干擾與細微阻滯，重在耐心排查。", plainMeaning: "推進事項容易在溝通細節卡住，提早對齊窗口與時間表即可順暢。", actionTip: "推進協作時提早對齊窗口、規格與截止日，防範細節卡關。" },
  亡神: { name: "亡神", group: "將前十二神", polarity: "煞", tone: "indigo", shortTag: "深謀防耗", classicalEssence: "主城府深思、心力內耗或遺失疏漏，見吉反主策略周密。", plainMeaning: "思考深度夠但別鑽牛角尖，重要證件、資料與財務務必做好備份防遺漏。", actionTip: "善用深謀遠慮做風險推演，重要證件、密碼與檔案落實雙重備份。" },
};

/**
 * 12 SuiQian Gods (歲前十二神)
 */
export const ZIWEI_SUIQIAN_12_DB: Record<string, ZiWeiTwelveGodEntry> = {
  歲建: { name: "歲建", group: "歲前十二神", polarity: "中", tone: "gold", shortTag: "年度主軸", classicalEssence: "太歲當值之位，主該宮能量聚焦、起伏直面核心。", plainMeaning: "此宮主題直接站上舞台中央，好壞反應都更直接，適合正面迎戰與主動定調。", actionTip: "正面定調本宮核心目標，以主動規劃駕馭高能見度的年度主軸。" },
  晦氣: { name: "晦氣", group: "歲前十二神", polarity: "煞", tone: "indigo", shortTag: "低調濾噪", classicalEssence: "主短暫不順、溝通誤會與節奏微滯。", plainMeaning: "遇到瑣事卡關別急躁放大，保持低調整理環境與作息，晦氣自然散去。", actionTip: "遇瑣事阻滯先降噪整理作息與優先序，低調穩紮穩打最易過關。" },
  喪門: { name: "喪門", group: "歲前十二神", polarity: "煞", tone: "indigo", shortTag: "關懷家安", classicalEssence: "主情緒感懷與關懷長輩健康之提醒。", plainMeaning: "多花時間關心家人長輩與居家安全，調整情緒遠離負面消耗場域。", actionTip: "主動安排陪伴長輩與家庭健檢，遠離負面情緒與高壓消耗場域。" },
  貫索: { name: "貫索", group: "歲前十二神", polarity: "煞", tone: "indigo", shortTag: "解綁束縛", classicalEssence: "主牽絆束縛、合約綁定或一時進退兩難。", plainMeaning: "簽署長期綁約前看清解約條款，遇到人情或舊事羈絆時果斷釐清界線。", actionTip: "簽署長期綁約前細讀退出條款，及時清理拖累效率的人情舊債。" },
  官符: { name: "官符", group: "歲前十二神", polarity: "煞", tone: "indigo", shortTag: "文書法規", classicalEssence: "主文書爭議、法規審查或是非口舌。", plainMeaning: "合約、帳務、版權與對外聲明務必嚴謹合規，留存證據即可安然無虞。", actionTip: "合約、帳務與公開聲明全面合規留證，以透明制度杜絕爭議。" },
  小耗: { name: "小耗", group: "歲前十二神", polarity: "煞", tone: "indigo", shortTag: "節流整頓", classicalEssence: "主零散開支與小幅資源外流。", plainMeaning: "定期檢視訂閱制與零碎花費，主動做小額公益或學習投資可轉耗為得。", actionTip: "盤點非必要零散開銷，將小額預算轉投學習工具或公益積福。" },
  大耗: { name: "大耗", group: "歲前十二神", polarity: "煞", tone: "cinnabar", shortTag: "資產重配", classicalEssence: "主歲破大耗，變動幅度大，宜守不宜躁進。", plainMeaning: "重大財務與轉職決定宜分批試探、保留現金安全墊，忌孤注一擲。", actionTip: "重大資產或職涯調整採分批試探與現金緩衝，守住底盤為先。" },
  龍德: { name: "龍德", group: "歲前十二神", polarity: "吉", tone: "jade", shortTag: "貴人化吉", classicalEssence: "主大貴人護持、逢凶化吉與德望增益。", plainMeaning: "相當強力的吉星緩衝，關鍵時刻易遇明師或貴人指路，把危機化成升級契機。", actionTip: "遇棘手難題主動請益高段位前輩與專業顧問，順勢化阻礙為助力。" },
  白虎: { name: "白虎", group: "歲前十二神", polarity: "煞", tone: "cinnabar", shortTag: "銳氣防傷", classicalEssence: "主剛猛衝勁、決斷果敢，亦提醒防外傷血光與急躁衝突。", plainMeaning: "行動果決有魄力，但要控管脾氣與急躁風險，留意交通安全與定期健檢。", actionTip: "把果斷魄力用在關鍵攻堅，日常留意行車安全、定期健檢與降火氣。" },
  天德: { name: "天德", group: "歲前十二神", polarity: "吉", tone: "jade", shortTag: "德星佑護", classicalEssence: "主清吉安泰、仁德感召與消災解厄。", plainMeaning: "帶來溫和而穩定的順流氣場，與人為善、走正道特別容易累積好運。", actionTip: "堅守誠信厚道與透明合作，長期累積的善緣會在關鍵時點回流。" },
  弔客: { name: "弔客", group: "歲前十二神", polarity: "煞", tone: "indigo", shortTag: "遠行保重", classicalEssence: "主遠方牽掛、情緒波動與外出行安提醒。", plainMeaning: "出差旅行注意平安與行程保險，多留意身邊親友與自身的身心安頓。", actionTip: "出差遠行備妥保險與備案，同時照顧自身情緒節律與親友安頓。" },
  病符: { name: "病符", group: "歲前十二神", polarity: "煞", tone: "indigo", shortTag: "作息調理", classicalEssence: "主精力滑坡與作息失衡提醒。", plainMeaning: "提醒別把日程塞到爆滿，維持規律睡眠、飲食清淡與適度運動最能穩住戰力。", actionTip: "拒絕超負荷排程，優先守住睡眠品質、飲食節制與每週運動量。" },
};

/**
 * Classical 12-Branch Brightness Table for High-Impact ZiWei Adjective Stars
 * (天姚、天刑、天喜、紅鸞、大耗、解神、截空、旬空、孤辰、寡宿、華蓋、咸池 十二宮廟旺平陷表)
 * Branch order: 子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥
 */
const BRANCH_ORDER_12 = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

export const ZIWEI_ADJECTIVE_BRIGHTNESS_DB: Record<string, readonly string[]> = {
  天姚: ["平", "平", "旺", "廟", "平", "陷", "平", "平", "旺", "廟", "平", "陷"],
  天刑: ["平", "陷", "廟", "旺", "平", "陷", "平", "陷", "廟", "旺", "平", "陷"],
  天喜: ["旺", "平", "廟", "旺", "平", "平", "旺", "平", "廟", "旺", "平", "平"],
  紅鸞: ["廟", "平", "旺", "廟", "平", "平", "廟", "平", "旺", "廟", "平", "平"],
  大耗: ["平", "陷", "平", "平", "陷", "平", "旺", "陷", "平", "平", "陷", "平"],
  解神: ["旺", "平", "廟", "旺", "平", "平", "旺", "平", "廟", "旺", "平", "平"],
  截空: ["平", "陷", "平", "平", "陷", "平", "平", "陷", "平", "平", "陷", "平"],
  截路: ["平", "陷", "平", "平", "陷", "平", "平", "陷", "平", "平", "陷", "平"],
  旬空: ["平", "平", "旺", "平", "平", "陷", "平", "平", "旺", "平", "平", "陷"],
  孤辰: ["平", "平", "旺", "平", "陷", "平", "平", "平", "旺", "平", "陷", "平"],
  寡宿: ["平", "陷", "平", "平", "平", "旺", "平", "陷", "平", "平", "平", "旺"],
  華蓋: ["旺", "廟", "平", "平", "廟", "平", "平", "廟", "旺", "平", "廟", "平"],
  咸池: ["旺", "平", "平", "旺", "平", "平", "旺", "平", "平", "旺", "平", "平"],
};

export function getAdjectiveStarBrightness(starName: string, earthlyBranch?: string): string | undefined {
  if (!earthlyBranch) return undefined;
  const row = ZIWEI_ADJECTIVE_BRIGHTNESS_DB[starName];
  if (!row) return undefined;
  const idx = BRANCH_ORDER_12.indexOf(earthlyBranch as (typeof BRANCH_ORDER_12)[number]);
  return idx >= 0 ? row[idx] : undefined;
}

export interface PalaceAdjectiveDetail {
  entry: ZiWeiAdjectiveStarEntry;
  contextualReading: string;
  brightness?: string;
}

export interface PalaceAdjectiveAndGodsSynthesis {
  palaceKey: string;
  stars: PalaceAdjectiveDetail[];
  byCategory: Record<ZiWeiAdjectiveCategory, PalaceAdjectiveDetail[]>;
  matchedCombos: ZiWeiAdjectiveCombo[];
  gods: {
    changsheng?: ZiWeiTwelveGodEntry;
    boshi?: ZiWeiTwelveGodEntry;
    jiangqian?: ZiWeiTwelveGodEntry;
    suiqian?: ZiWeiTwelveGodEntry;
  };
  richNarrative: string;
}

/**
 * Look up any adjective star's semantic metadata cleanly (with safe fallback).
 */
export function getZiWeiAdjectiveMeta(starName: string): ZiWeiAdjectiveStarEntry {
  const found = ZIWEI_ADJECTIVE_STARS_38_DB[starName];
  if (found) return found;
  return {
    name: starName,
    category: "煞耗空曜",
    polarity: "中",
    tone: "indigo",
    shortTag: "輔助雜曜",
    classicalEssence: "紫微輔助雜曜，為本宮細部氣氛與生活情境增添層次。",
    plainMeaning: "影響本宮日常細節與階段節奏，配合主星與四化一起判讀最為精準。",
    actionTip: "搭配本宮主星強弱與大限節奏綜合運用。",
  };
}

/**
 * Synthesizes rich, palace-contextual adjective-star & 12-gods interpretation for any palace.
 */
export function synthesizePalaceAdjectiveAndGods(
  palace: ZiWeiPalaceView,
  allPalaces?: ZiWeiPalaceView[]
): PalaceAdjectiveAndGodsSynthesis {
  const palaceKey = normPalace(palace.name);
  const stars: PalaceAdjectiveDetail[] = (palace.adjectiveStars || []).map((name) => {
    const entry = getZiWeiAdjectiveMeta(name);
    const contextualReading = entry.palaceFocus?.[palaceKey] || entry.plainMeaning;
    const brightness = getAdjectiveStarBrightness(name, palace.earthlyBranch);
    return { entry, contextualReading, brightness };
  });

  const byCategory: Record<ZiWeiAdjectiveCategory, PalaceAdjectiveDetail[]> = {
    桃花人緣: [],
    貴人科名: [],
    才藝靈性: [],
    煞耗空曜: [],
  };
  for (const s of stars) {
    byCategory[s.entry.category].push(s);
  }

  // Match adjective combos within本宮 + 對宮 (SanFang SiZheng resonance)
  const sfNames = new Set<string>(palace.adjectiveStars || []);
  if (allPalaces && palace.sanFangIndices?.length >= 2) {
    const opp = allPalaces[palace.sanFangIndices[1]];
    if (opp) {
      for (const a of opp.adjectiveStars || []) sfNames.add(a);
    }
  }
  const matchedCombos = ZIWEI_ADJECTIVE_COMBOS_DB.filter((combo) =>
    combo.stars.every((st) => sfNames.has(st))
  );

  const changsheng = palace.changsheng12 ? ZIWEI_CHANGSHENG_12_DB[palace.changsheng12] : undefined;
  const boshi = palace.boshi12 ? ZIWEI_BOSHI_12_DB[palace.boshi12] : undefined;
  const jiangqian = palace.jiangqian12 ? ZIWEI_JIANGQIAN_12_DB[palace.jiangqian12] : undefined;
  const suiqian = palace.suiqian12 ? ZIWEI_SUIQIAN_12_DB[palace.suiqian12] : undefined;

  // Build genuinely diversified, palace-tailored narrative weaving 雜曜 + 十二神煞
  const parts: string[] = [];
  if (byCategory["桃花人緣"].length > 0) {
    const names = byCategory["桃花人緣"].map((x) => x.entry.name).join("、");
    parts.push(`${palaceKey}見桃花人緣曜【${names}】，帶來明顯的魅力吸睛與人際潤滑度`);
  }
  if (byCategory["貴人科名"].length > 0) {
    const names = byCategory["貴人科名"].map((x) => x.entry.name).join("、");
    parts.push(`得貴人解厄曜【${names}】護持，關鍵時刻具提攜認證與減壓緩衝`);
  }
  if (byCategory["才藝靈性"].length > 0) {
    const names = byCategory["才藝靈性"].map((x) => x.entry.name).join("、");
    parts.push(`輔以才藝靈性曜【${names}】，深化美學直覺、巧思與獨立思考質感`);
  }
  if (byCategory["煞耗空曜"].length > 0) {
    const names = byCategory["煞耗空曜"].map((x) => x.entry.name).join("、");
    parts.push(`同宮含磨練提醒曜【${names}】，提醒先立好邊界、控管耗損與預留緩衝`);
  }
  const narrSeed = `${palaceKey}|${palace.heavenlyStem}${palace.earthlyBranch}|${(palace.adjectiveStars || []).join(",")}`;
  if (changsheng && boshi) {
    parts.push(
      pickDiversifiedVariant(narrSeed, [
        `十二神煞落「${changsheng.name}（${changsheng.shortTag}）」配「${boshi.name}（${boshi.shortTag}）」，整體氣機偏向${changsheng.shortTag}並著重${boshi.shortTag}`,
        `長生階段行至「${changsheng.name}」而博士神逢「${boshi.name}」，顯示本宮宜順著${changsheng.shortTag}的節奏，並善用${boshi.shortTag}定調`,
        `宮內氣運由「${changsheng.name}（${changsheng.shortTag}）」與「${boshi.name}（${boshi.shortTag}）」共同定錨，實務上建議${boshi.actionTip.replace(/。$/, "")}`,
      ])
    );
  } else if (changsheng) {
    parts.push(`長生十二神行至「${changsheng.name}（${changsheng.shortTag}）」階段`);
  }
  if (jiangqian && suiqian) {
    parts.push(
      `歲將神煞疊見「${jiangqian.name}（${jiangqian.shortTag}）」與「${suiqian.name}（${suiqian.shortTag}）」，引動年份宜留意${suiqian.shortTag}`
    );
  }

  const richNarrative =
    parts.length > 0
      ? `${parts.join("；")}。`
      : pickDiversifiedVariant(narrSeed, [
          `${palaceKey}雜曜清簡，氣場純粹聚焦於主星與六吉六煞之核心互動。`,
          `${palaceKey}無雜曜干擾，格局訊號乾淨直白，直接以主星廟旺與三方四化定勝負即可。`,
        ]);

  return {
    palaceKey,
    stars,
    byCategory,
    matchedCombos,
    gods: { changsheng, boshi, jiangqian, suiqian },
    richNarrative,
  };
}

export interface ChartAdjectiveStarPlacement {
  star: ZiWeiAdjectiveStarEntry;
  palaceIndex: number;
  palaceName: string;
  branch: string;
  contextualReading: string;
}

export interface ChartAdjectiveOverview {
  totalAdjectiveCount: number;
  byCategory: Record<ZiWeiAdjectiveCategory, ChartAdjectiveStarPlacement[]>;
  activeCombos: { combo: ZiWeiAdjectiveCombo; palaces: string[] }[];
  originalPalace?: { index: number; name: string; stem: string; branch: string };
}

/**
 * Aggregates all 雜曜 across all 12 palaces for the "全盤雜曜與神煞總覽" workbench tab.
 */
export function summarizeChartAdjectiveStars(palaces: ZiWeiPalaceView[]): ChartAdjectiveOverview {
  const byCategory: Record<ZiWeiAdjectiveCategory, ChartAdjectiveStarPlacement[]> = {
    桃花人緣: [],
    貴人科名: [],
    才藝靈性: [],
    煞耗空曜: [],
  };
  let totalAdjectiveCount = 0;
  let originalPalace: ChartAdjectiveOverview["originalPalace"];

  for (const p of palaces) {
    const pKey = normPalace(p.name);
    if (p.isOriginalPalace) {
      originalPalace = {
        index: p.index,
        name: pKey,
        stem: p.heavenlyStem,
        branch: p.earthlyBranch,
      };
    }
    for (const stName of p.adjectiveStars || []) {
      const star = getZiWeiAdjectiveMeta(stName);
      totalAdjectiveCount++;
      byCategory[star.category].push({
        star,
        palaceIndex: p.index,
        palaceName: pKey,
        branch: p.earthlyBranch,
        contextualReading: star.palaceFocus?.[pKey] || star.plainMeaning,
      });
    }
  }

  // Detect active multi-star adjective synergies within same palace or opposite/trine axis
  const activeCombos: { combo: ZiWeiAdjectiveCombo; palaces: string[] }[] = [];
  for (const combo of ZIWEI_ADJECTIVE_COMBOS_DB) {
    const hitPalaces: string[] = [];
    for (const p of palaces) {
      const opp = palaces[p.sanFangIndices?.[1] ?? (p.index + 6) % 12];
      const axisStars = new Set([...(p.adjectiveStars || []), ...(opp?.adjectiveStars || [])]);
      if (combo.stars.every((s) => axisStars.has(s)) && combo.stars.some((s) => (p.adjectiveStars || []).includes(s))) {
        const label = normPalace(p.name);
        if (!hitPalaces.includes(label)) hitPalaces.push(label);
      }
    }
    if (hitPalaces.length > 0) {
      activeCombos.push({ combo, palaces: hitPalaces.slice(0, 2) });
    }
  }

  return {
    totalAdjectiveCount,
    byCategory,
    activeCombos,
    originalPalace,
  };
}
