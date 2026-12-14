/**
 * MingLi Studio · 完整《周易》六十四卦 × 先後天八卦原典典籍資料庫（v4.5 全 64 卦零缺漏）
 *
 * 典籍與開源交叉校準：
 * - 先秦《周易》經文（卦辭）× 十翼（《彖傳》《大象傳》《說卦傳》《雜卦傳》）
 * - 漢・京房《京氏易傳》八宮歸屬 × 宋・邵雍《梅花易數》先天八卦數
 * - Cross-referenced with GitHub open-source I Ching corpora:
 *   `muyen/decoding-iching`, `bnchiang96/iChing-JS`, `YuYigeng/meihua-yijing-tool`, `Hypocrite65/yaoguayi`
 */

import { getYaoCiAt, getYongJiuYongLiu, type YaoTendencyTag } from "./iching384YaoCiDB";

export type BaguaKey = "乾" | "兌" | "離" | "震" | "巽" | "坎" | "艮" | "坤";
export type BaguaElement = "金" | "木" | "水" | "火" | "土";
export type HexagramTendency = "大吉" | "中吉" | "平穩" | "慎行" | "轉折";

export interface BaguaTrigramEntry {
  key: BaguaKey;
  unicode: string;
  binary: string; // Bottom-to-top canonical (line1..line3, 1=陽, 0=陰)
  nature: string;
  element: BaguaElement;
  xiantianNum: number; // 先天八卦數（乾1兌2離3震4巽5坎6艮7坤8）
  houtianLuoshu: number; // 後天洛書數（坎1坤2震3巽4乾6兌7艮8離9）
  xiantianDir: string;
  houtianDir: string;
  season: string;
  familyRole: string;
  virtue: string;
  bodyPart: string;
  animal: string;
  imageryList: string[];
  shuoGuaQuote: string;
  plainGuide: string;
}

export const EIGHT_TRIGRAMS_DB: BaguaTrigramEntry[] = [
  { key: "乾", unicode: "☰", binary: "111", nature: "天", element: "金", xiantianNum: 1, houtianLuoshu: 6, xiantianDir: "正南", houtianDir: "西北", season: "秋冬之交", familyRole: "父（老陽）", virtue: "健（剛健不息）", bodyPart: "首・骨骼", animal: "馬", imageryList: ["領導統御", "高層決策", "制度框架", "科技金屬", "主動發起"], shuoGuaQuote: "乾，健也。乾為天、為圜、為君、為父、為玉、為金。", plainGuide: "代表純陽開創力、主導意志與宏觀格局，凡事講求主動擔當與持續精進。" },
  { key: "兌", unicode: "☱", binary: "110", nature: "澤", element: "金", xiantianNum: 2, houtianLuoshu: 7, xiantianDir: "東南", houtianDir: "正西", season: "仲秋", familyRole: "少女", virtue: "說（喜悅溝通）", bodyPart: "口・肺", animal: "羊", imageryList: ["口才談判", "社群交流", "藝術美學", "合作喜悅", "金融現金"], shuoGuaQuote: "兌，說也。兌為澤、為少女、為巫、為口舌、為附決。", plainGuide: "代表喜悅感召、表達溝通與人際連結，善於用親和力促成合作共贏。" },
  { key: "離", unicode: "☲", binary: "101", nature: "火", element: "火", xiantianNum: 3, houtianLuoshu: 9, xiantianDir: "正東", houtianDir: "正南", season: "仲夏", familyRole: "中女", virtue: "麗（光明依附）", bodyPart: "目・心", animal: "雉", imageryList: ["品牌曝光", "洞察清晰", "文化內容", "AI光電", "美學展現"], shuoGuaQuote: "離，麗也。離為火、為日、為電、為中女、為甲冑、為戈兵。", plainGuide: "代表光明智慧、視覺傳播與清晰洞察，外剛內柔、須依附正道平台方能持久。" },
  { key: "震", unicode: "☳", binary: "100", nature: "雷", element: "木", xiantianNum: 4, houtianLuoshu: 3, xiantianDir: "東北", houtianDir: "正東", season: "仲春", familyRole: "長男", virtue: "動（奮發啟動）", bodyPart: "足・肝", animal: "龍", imageryList: ["突發契機", "破局啟動", "聲勢震動", "快速行動", "創新實驗"], shuoGuaQuote: "震，動也。震為雷、為龍、為玄黃、為旉、為大塗、為長子。", plainGuide: "代表一陽初動的爆發力與覺醒契機，擅長打破沉悶僵局、率先開跑。" },
  { key: "巽", unicode: "☴", binary: "011", nature: "風", element: "木", xiantianNum: 5, houtianLuoshu: 4, xiantianDir: "西南", houtianDir: "東南", season: "春夏之交", familyRole: "長女", virtue: "入（柔和滲透）", bodyPart: "股・呼吸", animal: "雞", imageryList: ["商貿流通", "溫和說服", "細緻策略", "資訊傳播", "順勢切入"], shuoGuaQuote: "巽，入也。巽為木、為風、為長女、為繩直、為工、為近利市三倍。", plainGuide: "代表如風滲透的柔性智慧與長線經營，善於反覆溝通、順勢借力與商業流通。" },
  { key: "坎", unicode: "☵", binary: "010", nature: "水", element: "水", xiantianNum: 6, houtianLuoshu: 1, xiantianDir: "正西", houtianDir: "正北", season: "仲冬", familyRole: "中男", virtue: "陷（深邃考驗）", bodyPart: "耳・腎", animal: "豕", imageryList: ["深層智慧", "危機應變", "流動資源", "潛意識洞察", "專業深耕"], shuoGuaQuote: "坎，陷也。坎為水、為溝瀆、為隱伏、為矯輮、為弓輪。", plainGuide: "代表深邃思考、風險考驗與如水穿石的韌性，外柔內剛、遇險越見真定力。" },
  { key: "艮", unicode: "☶", binary: "001", nature: "山", element: "土", xiantianNum: 7, houtianLuoshu: 8, xiantianDir: "西北", houtianDir: "東北", season: "冬春之交", familyRole: "少男", virtue: "止（止靜沉澱）", bodyPart: "手・背", animal: "狗", imageryList: ["適時止步", "邊界守護", "穩重根基", "不動產", "獨立靜修"], shuoGuaQuote: "艮，止也。艮為山、為徑路、為小石、為門闕、為果蓏、為少男。", plainGuide: "代表時止則止的沉澱智慧與穩固邊界，不盲動、不越位，把底盤守厚。" },
  { key: "坤", unicode: "☷", binary: "000", nature: "地", element: "土", xiantianNum: 8, houtianLuoshu: 2, xiantianDir: "正北", houtianDir: "西南", season: "夏秋之交", familyRole: "母（老陰）", virtue: "順（厚德載物）", bodyPart: "腹・脾", animal: "牛", imageryList: ["團隊承載", "資源整合", "務實落地", "長期陪伴", "穩定供應"], shuoGuaQuote: "坤，順也。坤為地、為母、為布、為釜、為吝嗇、為均、為大輿。", plainGuide: "代表包容承載與務實落地的大地能量，擅長整合資源、協作共贏與長期累積。" },
];

export const TRIGRAM_BY_KEY: Record<BaguaKey, BaguaTrigramEntry> = Object.fromEntries(
  EIGHT_TRIGRAMS_DB.map((t) => [t.key, t])
) as Record<BaguaKey, BaguaTrigramEntry>;

export const TRIGRAM_BY_BINARY: Record<string, BaguaTrigramEntry> = Object.fromEntries(
  EIGHT_TRIGRAMS_DB.map((t) => [t.binary, t])
) as Record<string, BaguaTrigramEntry>;

export const TRIGRAM_BY_XIANTIAN_NUM: Record<number, BaguaTrigramEntry> = Object.fromEntries(
  EIGHT_TRIGRAMS_DB.map((t) => [t.xiantianNum, t])
) as Record<number, BaguaTrigramEntry>;

export interface HexagramClassicEntry {
  kingWen: number;
  unicode: string;
  shortName: string;
  name: string;
  pinyin: string;
  binary: string; // Canonical bottom-to-top (line1..line6)
  upperTrigram: BaguaKey;
  lowerTrigram: BaguaKey;
  palace: BaguaKey;
  palaceElement: BaguaElement;
  section: "上經" | "下經";
  guaCi: string;
  tuanZhuan: string;
  xiangZhuan: string;
  zaGua: string;
  plainMeaning: string;
  decisionAdvice: string;
  careerGuidance: string;
  relationshipGuidance: string;
  fortuneTendency: HexagramTendency;
  keywords: string[];
}

/**
 * 完整《周易》六十四卦原典卦辭、彖傳、大象傳、雜卦傳與四維實戰決策資料庫（全 64 卦零缺漏）
 */
export const ICHING_64_DB: Record<string, HexagramClassicEntry> = {
  乾為天: { kingWen: 1, unicode: "䷀", shortName: "乾", name: "乾為天", pinyin: "Qián", binary: "111111", upperTrigram: "乾", lowerTrigram: "乾", palace: "乾", palaceElement: "金", section: "上經", guaCi: "元，亨，利，貞。", tuanZhuan: "大哉乾元，萬物資始，乃統天。雲行雨施，品物流形。", xiangZhuan: "天行健，君子以自強不息。", zaGua: "乾剛坤柔。", plainMeaning: "純陽健行、主導權在握，大局開闊向上。", decisionAdvice: "正值開創黃金期，宜果斷主導並持之以恆，但戒亢龍有悔、防過度自滿。", careerGuidance: "適合擔任發起人、主導核心專案或推進關鍵升級，保持長期節奏與紀律。", relationshipGuidance: "展現真誠擔當與自信魅力，同時避免過於強勢而忽略對方的感受與節奏。", fortuneTendency: "大吉", keywords: ["開創領袖", "剛健自強", "主導大局"] },
  坤為地: { kingWen: 2, unicode: "䷁", shortName: "坤", name: "坤為地", pinyin: "Kūn", binary: "000000", upperTrigram: "坤", lowerTrigram: "坤", palace: "坤", palaceElement: "土", section: "上經", guaCi: "元亨，利牝馬之貞。先迷後得主，利。", tuanZhuan: "至哉坤元，萬物資生，乃順承天。坤厚載物，德合無疆。", xiangZhuan: "地勢坤，君子以厚德載物。", zaGua: "乾剛坤柔。", plainMeaning: "厚載承順、借力使力，以配合與累積勝過硬搶先手。", decisionAdvice: "宜順勢協作、扎實打底，跟隨成熟主線或貴人推進，切忌盲目冒進爭鋒。", careerGuidance: "適合幕後整合、深耕團隊默契與長期複利累積，借成熟平台放大成果。", relationshipGuidance: "以傾聽、包容與穩定陪伴滋養關係，讓彼此在安全感中自然靠近。", fortuneTendency: "大吉", keywords: ["厚德承載", "順勢協作", "務實扎根"] },
  水雷屯: { kingWen: 3, unicode: "䷂", shortName: "屯", name: "水雷屯", pinyin: "Zhūn", binary: "100010", upperTrigram: "坎", lowerTrigram: "震", palace: "坎", palaceElement: "水", section: "上經", guaCi: "元亨利貞，勿用有攸往，利建侯。", tuanZhuan: "屯，剛柔始交而難生，動乎險中，大亨貞。", xiangZhuan: "雲雷，屯；君子以經綸。", zaGua: "屯見而不失其居。", plainMeaning: "萬事起頭難、蓄勢破土期，阻力在所難免但生機已萌。", decisionAdvice: "切忌急於求成，先理順架構、找對核心夥伴與資源，穩步突破初期瓶頸。", careerGuidance: "新計畫起步必遇陣痛，先搭好骨架、找對核心夥伴，切忌急於求成。", relationshipGuidance: "關係初萌或進入新階段時偶有磨合，給予耐心與空間讓信任紮根。", fortuneTendency: "轉折", keywords: ["破土萌芽", "初創磨合", "先立秩序"] },
  山水蒙: { kingWen: 4, unicode: "䷃", shortName: "蒙", name: "山水蒙", pinyin: "Méng", binary: "010001", upperTrigram: "艮", lowerTrigram: "坎", palace: "離", palaceElement: "火", section: "上經", guaCi: "亨。匪我求童蒙，童蒙求我。", tuanZhuan: "蒙，山下有險，險而止，蒙。蒙亨，以亨行時中也。", xiangZhuan: "山下出泉，蒙；君子以果行育德。", zaGua: "蒙雜而著。", plainMeaning: "資訊尚不明朗或處於學習摸索期，需防盲從與誤判。", decisionAdvice: "先求證、請教真正專家或小額試錯，把規則弄懂後再投入大資源。", careerGuidance: "資訊尚不明朗時先做功課、向實戰前輩請益，以低成本試錯驗證假設。", relationshipGuidance: "放下預設立場、真誠了解對方真實想法，避免因猜測產生誤會。", fortuneTendency: "慎行", keywords: ["啟蒙求知", "小步驗證", "請益導師"] },
  水天需: { kingWen: 5, unicode: "䷄", shortName: "需", name: "水天需", pinyin: "Xū", binary: "111010", upperTrigram: "坎", lowerTrigram: "乾", palace: "坤", palaceElement: "土", section: "上經", guaCi: "有孚，光亨，貞吉。利涉大川。", tuanZhuan: "需，須也；險在前也。剛健而不陷，其義不困窮矣。", xiangZhuan: "雲上於天，需；君子以飲食宴樂。", zaGua: "需，不進也。", plainMeaning: "時機正在醞釀、前方雖有險阻但終可渡過，關鍵在「等待」。", decisionAdvice: "保持信心與充沛現金／體力，耐心等到明確觸發訊號再出手。", careerGuidance: "方向正確但觸發點未到，先養足現金流、作品與體力，等待最佳窗口。", relationshipGuidance: "好緣分與深層信任需要時間發酵，放輕鬆相處、莫急於逼問承諾。", fortuneTendency: "平穩", keywords: ["蓄力待時", "穩健準備", "時機未熟"] },
  天水訟: { kingWen: 6, unicode: "䷅", shortName: "訟", name: "天水訟", pinyin: "Sòng", binary: "010111", upperTrigram: "乾", lowerTrigram: "坎", palace: "離", palaceElement: "火", section: "上經", guaCi: "有孚，窒惕，中吉，終凶。", tuanZhuan: "訟，上剛下險，險而健，訟。有孚窒，惕中吉。", xiangZhuan: "天與水違行，訟；君子以作事謀始。", zaGua: "訟，不親也。", plainMeaning: "立場相背、易生口舌合約爭議或意見分歧。", decisionAdvice: "見好就收、以和為貴，凡事事前白紙黑字立清條款，切忌意氣用事打持久戰。", careerGuidance: "合作前務必把分工、權責與退出機制白紙黑字釐清，避免意氣之爭。", relationshipGuidance: "意見相左時先降溫、對事不對人，別把贏得辯論排在珍惜彼此之前。", fortuneTendency: "慎行", keywords: ["防範爭議", "明訂契約", "見好就收"] },
  地水師: { kingWen: 7, unicode: "䷆", shortName: "師", name: "地水師", pinyin: "Shī", binary: "010000", upperTrigram: "坤", lowerTrigram: "坎", palace: "坎", palaceElement: "水", section: "上經", guaCi: "貞，丈人吉，無咎。", tuanZhuan: "師，眾也；貞，正也。能以眾正，可以王矣。", xiangZhuan: "地中有水，師；君子以容民畜眾。", zaGua: "比樂師憂。", plainMeaning: "團隊動員、紀律作戰之象，需有資深統帥與嚴密計畫。", decisionAdvice: "明確分工與風控紀律，依靠有實戰經驗的核心負責人帶隊推進。", careerGuidance: "大型任務需明確指揮鏈與分工紀律，由經驗豐富的負責人帶隊攻堅。", relationshipGuidance: "處理共同目標或家庭事務時講求默契與界線，齊心協力方能過關。", fortuneTendency: "中吉", keywords: ["團隊統御", "紀律作戰", "目標對齊"] },
  水地比: { kingWen: 8, unicode: "䷇", shortName: "比", name: "水地比", pinyin: "Bǐ", binary: "000010", upperTrigram: "坎", lowerTrigram: "坤", palace: "坤", palaceElement: "土", section: "上經", guaCi: "吉。原筮元永貞，無咎。", tuanZhuan: "比，吉也；比，輔也，下順從也。", xiangZhuan: "地上有水，比；先王以建萬國，親諸侯。", zaGua: "比樂師憂。", plainMeaning: "親和結盟、合作共贏之象，人和是最大資產。", decisionAdvice: "主動連結志同道合的夥伴與客戶，早加入核心圈者得先機，切忌猶豫落後。", careerGuidance: "主動串聯志同道合的夥伴與客戶，早加入核心圈層更能共享紅利。", relationshipGuidance: "彼此磁場契合、互信度高，適合深化承諾或擴展共同生活圈。", fortuneTendency: "大吉", keywords: ["親和結盟", "貴人同頻", "共贏協作"] },
  風天小畜: { kingWen: 9, unicode: "䷈", shortName: "小畜", name: "風天小畜", pinyin: "Xiǎo Xù", binary: "111011", upperTrigram: "巽", lowerTrigram: "乾", palace: "巽", palaceElement: "木", section: "上經", guaCi: "亨。密雲不雨，自我西郊。", tuanZhuan: "柔得位而上下應之，曰小畜。健而巽，剛中而志行，乃亨。", xiangZhuan: "風行天上，小畜；君子以懿文德。", zaGua: "小畜，寡也。", plainMeaning: "能量正在積蓄但尚未到全面爆發點，小有斬獲。", decisionAdvice: "以小步累積、優化細節與作品口碑為主，莫強求一步登天。", careerGuidance: "大勢仍在醞釀期，先把眼前作品與流程做到極致，小步快跑最穩妥。", relationshipGuidance: "多用日常細微的體貼累積好感，不急著一次跨越太大距離。", fortuneTendency: "平穩", keywords: ["細節累積", "微調蓄勢", "精雕口碑"] },
  天澤履: { kingWen: 10, unicode: "䷉", shortName: "履", name: "天澤履", pinyin: "Lǚ", binary: "110111", upperTrigram: "乾", lowerTrigram: "兌", palace: "艮", palaceElement: "土", section: "上經", guaCi: "履虎尾，不咥人，亨。", tuanZhuan: "履，柔履剛也。說而應乎乾，是以履虎尾，不咥人，亨。", xiangZhuan: "上天下澤，履；君子以辨上下，定民志。", zaGua: "履，不處也。", plainMeaning: "如履薄冰、身處高風險卻可憑禮法與紀律化險為夷。", decisionAdvice: "嚴格遵守合規、合約與風險邊界，謙遜穩行反能成就大事。", careerGuidance: "面對高難度或高規格場合，嚴守專業禮數與風控邊界反能贏得重用。", relationshipGuidance: "尊重彼此界線與生活節奏，以溫和而有分寸的態度化解敏感議題。", fortuneTendency: "中吉", keywords: ["守禮合規", "審慎前行", "化險為夷"] },
  地天泰: { kingWen: 11, unicode: "䷊", shortName: "泰", name: "地天泰", pinyin: "Tài", binary: "111000", upperTrigram: "坤", lowerTrigram: "乾", palace: "坤", palaceElement: "土", section: "上經", guaCi: "小往大來，吉亨。", tuanZhuan: "泰，小往大來，吉亨。則是天地交，而萬物通也。", xiangZhuan: "天地交，泰；后以財成天地之道。", zaGua: "否泰，反其類也。", plainMeaning: "陰陽交通、上下順暢，付出小而回報大的上佳順風局。", decisionAdvice: "把握黃金窗口大膽推進核心計畫，同時居安思危、留存盈餘。", careerGuidance: "資源、人脈與執行力高度流通，適合推進關鍵里程碑並同時居安思危。", relationshipGuidance: "情感交流順暢溫暖、心意相通，是共創回憶與談妥未來的佳期。", fortuneTendency: "大吉", keywords: ["順風通達", "上下同心", "黃金窗口"] },
  天地否: { kingWen: 12, unicode: "䷋", shortName: "否", name: "天地否", pinyin: "Pǐ", binary: "000111", upperTrigram: "乾", lowerTrigram: "坤", palace: "乾", palaceElement: "金", section: "上經", guaCi: "否之匪人，不利君子貞，大往小來。", tuanZhuan: "天地不交，而萬物不通也；上下不交，而天下無邦也。", xiangZhuan: "天地不交，否；君子以儉德辟難。", zaGua: "否泰，反其類也。", plainMeaning: "溝通阻隔、資源不流通，處於事倍功半的低谷閉塞期。", decisionAdvice: "收斂鋒芒、縮減無效開支與槓桿，專注修煉內功靜待否極泰來。", careerGuidance: "外部阻力偏高時別硬砸資源，先精簡無效支出、低調練好核心實力。", relationshipGuidance: "溝通暫時卡關時先給彼此喘息空間，待情緒平復再重建對話橋樑。", fortuneTendency: "慎行", keywords: ["收斂內修", "減少內耗", "靜待轉機"] },
  天火同人: { kingWen: 13, unicode: "䷌", shortName: "同人", name: "天火同人", pinyin: "Tóng Rén", binary: "101111", upperTrigram: "乾", lowerTrigram: "離", palace: "離", palaceElement: "火", section: "上經", guaCi: "同人於野，亨。利涉大川，利君子貞。", tuanZhuan: "文明以健，中正而應，君子正也。唯君子為能通天下之志。", xiangZhuan: "天與火，同人；君子以類族辨物。", zaGua: "同人，親也。", plainMeaning: "志同道合、公開結盟，破除門戶之見即可成大事。", decisionAdvice: "把合作範圍放大到跨界與公開社群，以透明共贏凝聚最大助力。", careerGuidance: "打破小圈子思維，以透明公開的共贏方案吸引跨界人才與夥伴。", relationshipGuidance: "在共同興趣、理念或社群活動中極易遇到靈魂同頻的知音與良緣。", fortuneTendency: "大吉", keywords: ["公開結盟", "跨界共創", "志同道合"] },
  火天大有: { kingWen: 14, unicode: "䷍", shortName: "大有", name: "火天大有", pinyin: "Dà Yǒu", binary: "111101", upperTrigram: "離", lowerTrigram: "乾", palace: "乾", palaceElement: "金", section: "上經", guaCi: "元亨。", tuanZhuan: "柔得尊位，大中而上下應之，曰大有。其德剛健而文明，應乎天而時行。", xiangZhuan: "火在天上，大有；君子以遏惡揚善，順天休命。", zaGua: "大有，眾也。", plainMeaning: "日中天際、資源豐盛、名利雙收的極佳旺局。", decisionAdvice: "大格局布局同時懂得分享紅利與嚴格把關品質，切忌盛極而驕。", careerGuidance: "資源與舞台齊備的高光期，保持大氣格局與品質把關、與團隊共享成果。", relationshipGuidance: "散發自信溫暖的光芒，慷慨表達欣賞與愛意會讓關係更加耀眼。", fortuneTendency: "大吉", keywords: ["豐收大成", "聲望提升", "懂得分享"] },
  地山謙: { kingWen: 15, unicode: "䷎", shortName: "謙", name: "地山謙", pinyin: "Qiān", binary: "001000", upperTrigram: "坤", lowerTrigram: "艮", palace: "兌", palaceElement: "金", section: "上經", guaCi: "亨，君子有終。", tuanZhuan: "天道虧盈而益謙，地道變盈而流謙，人道惡盈而好謙。", xiangZhuan: "地中有山，謙；君子以裒多益寡，稱物平施。", zaGua: "謙，輕也。", plainMeaning: "內含實力卻外顯謙遜，六爻皆吉的長勝格局。", decisionAdvice: "低調務實、把功勞讓給團隊、把利潤留給客戶，反能獲得最長久回報。", careerGuidance: "實力越強越保持謙和與務實，把榮耀歸於團隊能換來最穩固的支持。", relationshipGuidance: "收起驕傲與比較心，以平等溫柔的姿態相待，關係自然細水長流。", fortuneTendency: "大吉", keywords: ["謙遜長勝", "低調實力", "平衡多方"] },
  雷地豫: { kingWen: 16, unicode: "䷏", shortName: "豫", name: "雷地豫", pinyin: "Yù", binary: "000100", upperTrigram: "震", lowerTrigram: "坤", palace: "震", palaceElement: "木", section: "上經", guaCi: "利建侯行師。", tuanZhuan: "剛應而志行，順以動，豫。順以動，故天地如之。", xiangZhuan: "雷出地奮，豫；先王以作樂崇德。", zaGua: "豫，怠也。", plainMeaning: "順勢而動、士氣高昂、人心喜悅，利於啟動大型行動。", decisionAdvice: "趁勢造勢並提前做好預案，但須防過度樂觀而鬆懈風控。", careerGuidance: "趁市場與團隊士氣高昂時推進新計畫，同時做好備案防範過度樂觀。", relationshipGuidance: "氛圍輕鬆愉悅，適合安排約會、旅行或共同慶祝，增進彼此默契。", fortuneTendency: "中吉", keywords: ["順勢啟動", "激勵士氣", "凡事豫則立"] },
  澤雷隨: { kingWen: 17, unicode: "䷐", shortName: "隨", name: "澤雷隨", pinyin: "Suí", binary: "100110", upperTrigram: "兌", lowerTrigram: "震", palace: "震", palaceElement: "木", section: "上經", guaCi: "元亨利貞，無咎。", tuanZhuan: "剛來而下柔，動而說，隨。大亨貞，無咎，而天下隨時。", xiangZhuan: "澤中有雷，隨；君子以嚮晦入宴息。", zaGua: "隨，無故也。", plainMeaning: "順應時勢與市場變化，與時俱進則處處逢源。", decisionAdvice: "切忌死守舊觀念，順應大趨勢與客戶真實需求靈活調整策略。", careerGuidance: "放下過時執念，緊貼市場真實需求與趨勢節奏調整打法即處處逢源。", relationshipGuidance: "隨順自然而不強求控制，懂得在該投入時用心、該放鬆時留白。", fortuneTendency: "中吉", keywords: ["順應時勢", "靈活調整", "與時俱進"] },
  山風蠱: { kingWen: 18, unicode: "䷑", shortName: "蠱", name: "山風蠱", pinyin: "Gǔ", binary: "011001", upperTrigram: "艮", lowerTrigram: "巽", palace: "巽", palaceElement: "木", section: "上經", guaCi: "元亨，利涉大川。先甲三日，後甲三日。", tuanZhuan: "剛上而柔下，巽而止，蠱。蠱，元亨，而天下治也。", xiangZhuan: "山下有風，蠱；君子以振民育德。", zaGua: "蠱則飭也。", plainMeaning: "舊制度積弊已現，必須大刀闊斧整頓革新才能重生。", decisionAdvice: "正視系統漏洞與歷史遺留問題，事前周密規劃、事後持續追蹤改革。", careerGuidance: "正視歷史遺留的流程或技術債，先周密規劃再果斷重構即可煥然一新。", relationshipGuidance: "把長期壓抑的舊心結攤開溫和修復，勇敢面對才能讓關係重新呼吸。", fortuneTendency: "轉折", keywords: ["整頓革新", "清除積弊", "破舊立新"] },
  地澤臨: { kingWen: 19, unicode: "䷒", shortName: "臨", name: "地澤臨", pinyin: "Lín", binary: "110000", upperTrigram: "坤", lowerTrigram: "兌", palace: "坤", palaceElement: "土", section: "上經", guaCi: "元亨利貞。至于八月有凶。", tuanZhuan: "剛浸而長。說而順，剛中而應，大亨以正，天之道也。", xiangZhuan: "澤上有地，臨；君子以教思無窮，容保民無疆。", zaGua: "臨觀之義，或與或求。", plainMeaning: "陽氣漸盛、機會主動臨門，但盛勢有週期上限。", decisionAdvice: "趁上升週期快速擴大成果，同時提前設定中期獲利了結與防禦線。", careerGuidance: "機會主動臨門，適合走進第一線擴大成果，同時提前規劃中長期防線。", relationshipGuidance: "主動展現熱情與關心能迅速拉近距離，但別忘了給對方舒適的步調。", fortuneTendency: "大吉", keywords: ["主動進場", "勢能攀升", "居高思遠"] },
  風地觀: { kingWen: 20, unicode: "䷓", shortName: "觀", name: "風地觀", pinyin: "Guān", binary: "000011", upperTrigram: "巽", lowerTrigram: "坤", palace: "乾", palaceElement: "金", section: "上經", guaCi: "盥而不薦，有孚顒若。", tuanZhuan: "大觀在上，順而巽，中正以觀天下。", xiangZhuan: "風行地上，觀；先王以省方觀民設教。", zaGua: "臨觀之義，或與或求。", plainMeaning: "冷靜觀察、拉高視角審視全局之象，宜看透本質再行動。", decisionAdvice: "先做深度調研與數據覆盤，切忌被短線情緒牽著鼻子走。", careerGuidance: "暫緩衝動決策，拉高視角做數據覆盤與市場觀察，看清全貌再出手。", relationshipGuidance: "靜心觀察對方言行一致的細節，以成熟清醒的眼光經營長遠關係。", fortuneTendency: "平穩", keywords: ["高維觀察", "看透本質", "深度調研"] },
  火雷噬嗑: { kingWen: 21, unicode: "䷔", shortName: "噬嗑", name: "火雷噬嗑", pinyin: "Shì Kè", binary: "100101", upperTrigram: "離", lowerTrigram: "震", palace: "巽", palaceElement: "木", section: "上經", guaCi: "亨，利用獄。", tuanZhuan: "頤中有物，曰噬嗑。噬嗑而亨，剛柔分，動而明。", xiangZhuan: "雷電，噬嗑；先王以明罰敕法。", zaGua: "噬嗑，食也。", plainMeaning: "中間有梗阻必須果斷咬碎清除，局勢方能暢通。", decisionAdvice: "立明規則、果斷處理拖後腿的流程或爭議，不要姑息養奸。", careerGuidance: "卡在中間的流程瓶頸或模糊爭議必須一次處理乾淨，大局才會順暢。", relationshipGuidance: "有話直說、把誤會一次講清楚，別讓小疙瘩演變成難以跨越的心牆。", fortuneTendency: "轉折", keywords: ["清除梗阻", "明定規則", "果斷破局"] },
  山火賁: { kingWen: 22, unicode: "䷕", shortName: "賁", name: "山火賁", pinyin: "Bì", binary: "101001", upperTrigram: "艮", lowerTrigram: "離", palace: "艮", palaceElement: "土", section: "上經", guaCi: "亨。小利有攸往。", tuanZhuan: "柔來而文剛，故亨；分剛上而文柔，故小利有攸往。", xiangZhuan: "山下有火，賁；君子以明庶政，無敢折獄。", zaGua: "賁，無色也。", plainMeaning: "重視品牌包裝、美感呈現與形象加分，宜小事修飾。", decisionAdvice: "提升視覺與表達質感有助破冰，但核心實力仍須紮實、切忌華而不實。", careerGuidance: "優化簡報、視覺與品牌敘事能帶來亮眼破冰，但核心交付仍須扎實。", relationshipGuidance: "用心營造儀式感與外在質感很加分，同時記得回歸最真誠的內在交流。", fortuneTendency: "中吉", keywords: ["美學加分", "品牌質感", "內外兼修"] },
  山地剝: { kingWen: 23, unicode: "䷖", shortName: "剝", name: "山地剝", pinyin: "Bō", binary: "000001", upperTrigram: "艮", lowerTrigram: "坤", palace: "乾", palaceElement: "金", section: "上經", guaCi: "不利有攸往。", tuanZhuan: "剝，剝也，柔變剛也。不利有攸往，小人長也。順而止之，觀象也。", xiangZhuan: "山附於地，剝；上以厚下安宅。", zaGua: "剝，爛也。", plainMeaning: "基礎遭侵蝕、籌碼流失之象，處於必須果斷止血的防禦期。", decisionAdvice: "切忌逆勢重倉或擴張，立刻停損、保全核心根基與現金流，靜待轉機。", careerGuidance: "舊賽道或低效專案正在流失動能，立即停損收斂、守厚現金流與核心技能。", relationshipGuidance: "若關係或社交圈持續單向消耗，學會溫柔止損、先照顧好自己的能量。", fortuneTendency: "慎行", keywords: ["守住底盤", "果斷止損", "保全元氣"] },
  地雷復: { kingWen: 24, unicode: "䷗", shortName: "復", name: "地雷復", pinyin: "Fù", binary: "100000", upperTrigram: "坤", lowerTrigram: "震", palace: "坤", palaceElement: "土", section: "上經", guaCi: "亨。出入無疾，朋來無咎。反復其道，七日來復。", tuanZhuan: "復亨，剛反，動而以順行，是以出入無疾，朋來無咎。", xiangZhuan: "雷在地中，復；先王以至日閉關。", zaGua: "復，反也。", plainMeaning: "一陽來復、谷底反轉之象，生機初萌尚需細心呵護。", decisionAdvice: "開始小步回補與啟動新局，但初期動能尚嫩，切忌操之過急。", careerGuidance: "低谷已過、新機初現！適合小步重啟與回補，細心呵護剛萌芽的勢頭。", relationshipGuidance: "舊緣回溫或心態重新打開，以輕鬆不急躁的節奏慢慢重建信任感。", fortuneTendency: "轉折", keywords: ["一陽來復", "谷底回溫", "呵護新芽"] },
  天雷無妄: { kingWen: 25, unicode: "䷘", shortName: "無妄", name: "天雷無妄", pinyin: "Wú Wàng", binary: "100111", upperTrigram: "乾", lowerTrigram: "震", palace: "巽", palaceElement: "木", section: "上經", guaCi: "元亨利貞。其匪正有眚，不利有攸往。", tuanZhuan: "剛自外來，而為主於內。動而健，剛中而應，大亨以正，天之命也。", xiangZhuan: "天下雷行，物與無妄；先王以茂對時育萬物。", zaGua: "無妄，災也。", plainMeaning: "順應天道本心、不投機取巧則亨通；一有私心妄念必生災咎。", decisionAdvice: "回歸第一性原理與誠信本分，遠離高風險投機與擦邊球。", careerGuidance: "堅持第一性原理與正道交付，遠離走捷徑與高風險投機即可安穩致遠。", relationshipGuidance: "以純粹真心相待、不玩猜心遊戲，真誠本身就是最穩固的吸引力。", fortuneTendency: "平穩", keywords: ["回歸本心", "杜絕投機", "誠信立身"] },
  山天大畜: { kingWen: 26, unicode: "䷙", shortName: "大畜", name: "山天大畜", pinyin: "Dà Chù", binary: "111001", upperTrigram: "艮", lowerTrigram: "乾", palace: "艮", palaceElement: "土", section: "上經", guaCi: "利貞，不家食吉，利涉大川。", tuanZhuan: "剛健篤實輝光，日新其德。剛上而尚賢，能止健，大正也。", xiangZhuan: "天在山中，大畜；君子以多識前言往行，以畜其德。", zaGua: "大畜，時也。", plainMeaning: "厚積薄發、資源與實力已累積到可跨出大舞台的水準。", decisionAdvice: "走出舒適圈承接更大專案，把過去累積的專業知識全面變現。", careerGuidance: "過往累積的專業與資源已達臨界點，適合走出舒適圈承接更大舞台。", relationshipGuidance: "彼此累積了深厚理解與共識，適合規劃更長遠的共同生活或未來藍圖。", fortuneTendency: "大吉", keywords: ["厚積薄發", "跨出大舞台", "知識變現"] },
  山雷頤: { kingWen: 27, unicode: "䷚", shortName: "頤", name: "山雷頤", pinyin: "Yí", binary: "100001", upperTrigram: "艮", lowerTrigram: "震", palace: "巽", palaceElement: "木", section: "上經", guaCi: "貞吉。觀頤，自求口實。", tuanZhuan: "頤，貞吉，養正則吉也。觀頤，觀其所養也。", xiangZhuan: "山下有雷，頤；君子以慎言語，節飲食。", zaGua: "頤，養正也。", plainMeaning: "養生蓄力、慎言節慾，靠自身正當實力自給自足。", decisionAdvice: "管住嘴（慎言防是非）與現金支出，先穩固基本盤與身心狀態。", careerGuidance: "先穩固基本盤與身心作息，審慎篩選輸入的資訊與輸出的承諾。", relationshipGuidance: "留意溝通語氣與情緒保養，互相滋養而非彼此挑剔的關係才能長久。", fortuneTendency: "平穩", keywords: ["慎言節慾", "養生蓄力", "自給自足"] },
  澤風大過: { kingWen: 28, unicode: "䷛", shortName: "大過", name: "澤風大過", pinyin: "Dà Guò", binary: "011110", upperTrigram: "兌", lowerTrigram: "巽", palace: "震", palaceElement: "木", section: "上經", guaCi: "棟橈，利有攸往，亨。", tuanZhuan: "大過，大者過也。棟橈，本末弱也。剛過而中，巽而說行，利有攸往。", xiangZhuan: "澤滅木，大過；君子以獨立不懼，遯世無悶。", zaGua: "大過，顛也。", plainMeaning: "負荷過重、結構承壓已達臨界點，必須非常之舉方能破局。", decisionAdvice: "果斷減壓減負或採取反共識的結構性變革，切忌繼續硬扛超載。", careerGuidance: "承壓已達臨界點，果斷做減法卸載或採非常規創新結構才能化險為夷。", relationshipGuidance: "別一個人硬扛所有情緒與責任，坦誠溝通分工才能讓關係恢復輕盈。", fortuneTendency: "轉折", keywords: ["卸下超載", "獨立破局", "結構重組"] },
  坎為水: { kingWen: 29, unicode: "䷜", shortName: "坎", name: "坎為水", pinyin: "Kǎn", binary: "010010", upperTrigram: "坎", lowerTrigram: "坎", palace: "坎", palaceElement: "水", section: "上經", guaCi: "習坎，有孚，維心亨，行有尚。", tuanZhuan: "習坎，重險也。水流而不盈，行險而不失其信。", xiangZhuan: "水洊至，習坎；君子以常德行，習教事。", zaGua: "離上而坎下也。", plainMeaning: "重重險阻考驗期，唯有內心定力與反覆磨練專業方能突圍。", decisionAdvice: "穩住心態、不逃避問題，用紮實風控與持續執行一步步跨過難關。", careerGuidance: "遇到連續難題時穩住節奏、逐一拆解風控，靠真本事一步步跨越險關。", relationshipGuidance: "感情遇見現實考驗時不逃避、不慌亂，真誠相守反而能淬鍊出深情。", fortuneTendency: "慎行", keywords: ["定力突圍", "磨練硬功", "如水穿石"] },
  離為火: { kingWen: 30, unicode: "䷝", shortName: "離", name: "離為火", pinyin: "Lí", binary: "101101", upperTrigram: "離", lowerTrigram: "離", palace: "離", palaceElement: "火", section: "上經", guaCi: "利貞，亨。畜牝牛，吉。", tuanZhuan: "離，麗也；日月麗乎天，百穀草木麗乎土。重明以麗乎正，乃化成天下。", xiangZhuan: "明兩作，離；大人以繼明照于四方。", zaGua: "離上而坎下也。", plainMeaning: "光明附麗、洞察清晰，找到正確依託平台即可大放異彩。", decisionAdvice: "善用傳播、內容與清晰願景建立影響力，同時保持柔順不剛愎。", careerGuidance: "極利品牌傳播、內容表達與策略明朗化，選對長期平台即可大放異彩。", relationshipGuidance: "熱情明亮又富感染力，但也要保持內在柔順與獨立，避免過度依附。", fortuneTendency: "大吉", keywords: ["光明清晰", "依託正道", "影響力擴散"] },
  澤山咸: { kingWen: 31, unicode: "䷞", shortName: "咸", name: "澤山咸", pinyin: "Xián", binary: "001110", upperTrigram: "兌", lowerTrigram: "艮", palace: "兌", palaceElement: "金", section: "下經", guaCi: "亨，利貞，取女吉。", tuanZhuan: "咸，感也。柔上而剛下，二氣感應以相與，止而說，男下女，是以亨利貞。", xiangZhuan: "山上有澤，咸；君子以虛受人。", zaGua: "咸，速也。", plainMeaning: "心意相通、情感與合作高度共振，以誠感人無往不利。", decisionAdvice: "保持開放空杯心態傾聽對方需求，極利情感升溫與高信任度合作。", careerGuidance: "對客戶與合作夥伴的需求極具敏銳度，以誠相感能迅速促成高信任合作。", relationshipGuidance: "極佳的情感感應卦！敞開心扉真誠交流，容易迎來心有靈犀的默契升溫。", fortuneTendency: "大吉", keywords: ["心意共振", "空杯傾聽", "良緣同頻"] },
  雷風恆: { kingWen: 32, unicode: "䷟", shortName: "恆", name: "雷風恆", pinyin: "Héng", binary: "011100", upperTrigram: "震", lowerTrigram: "巽", palace: "震", palaceElement: "木", section: "下經", guaCi: "亨，無咎，利貞，利有攸往。", tuanZhuan: "恆，久也。剛上而柔下，雷風相與，巽而動，剛柔皆應，恆。", xiangZhuan: "雷風，恆；君子以立不易方。", zaGua: "恆，久也。", plainMeaning: "長久穩定、持續複利之象，貴在方向正確且貫徹到底。", decisionAdvice: "守住已經驗證有效的核心主線，拒絕三心二意與頻繁換賽道。", careerGuidance: "認準已驗證有效的核心主線並持續深耕，拒絕頻繁換賽道分散心力。", relationshipGuidance: "細水長流與穩定兌現承諾是最深情的浪漫，適合經營長期穩固關係。", fortuneTendency: "大吉", keywords: ["長期複利", "守正不移", "穩定長跑"] },
  天山遁: { kingWen: 33, unicode: "䷠", shortName: "遁", name: "天山遁", pinyin: "Dùn", binary: "001111", upperTrigram: "乾", lowerTrigram: "艮", palace: "乾", palaceElement: "金", section: "下經", guaCi: "亨，小利貞。", tuanZhuan: "遁亨，遁而亨也。剛當位而應，與時行也。", xiangZhuan: "天下有山，遁；君子以遠小人，不惡而嚴。", zaGua: "遁，則退也。", plainMeaning: "退一步海闊天空，主動戰略性撤退以保全實力與主導權。", decisionAdvice: "見勢不對及早抽身獲利了結，遠離消耗你的人事與低效戰場。", careerGuidance: "察覺賽道過熱或局勢不利時及早體面抽身，保留實力等待下一波主場。", relationshipGuidance: "遇到長期內耗的社交或關係，果斷拉開健康距離反而是對彼此的尊重。", fortuneTendency: "慎行", keywords: ["戰略撤退", "遠離消耗", "保全實力"] },
  雷天大壯: { kingWen: 34, unicode: "䷡", shortName: "大壯", name: "雷天大壯", pinyin: "Dà Zhuàng", binary: "111100", upperTrigram: "震", lowerTrigram: "乾", palace: "坤", palaceElement: "土", section: "下經", guaCi: "利貞。", tuanZhuan: "大壯，大者壯也。剛以動，故壯。大壯利貞，大者正也。", xiangZhuan: "雷在天上，大壯；君子以非禮弗履。", zaGua: "大壯則止。", plainMeaning: "氣勢如虹、動能極強，最忌恃強蠻幹而觸礁。", decisionAdvice: "力量大更要守規則與邊界，把猛勁用在正道與關鍵突破口。", careerGuidance: "動能與資源極強，把爆發力對準關鍵目標並嚴守合規紅線，忌恃強硬撞。", relationshipGuidance: "熱情直接、行動力滿點，多一份溫柔傾聽能避免好意變成壓力。", fortuneTendency: "中吉", keywords: ["氣勢如虹", "守禮防衝", "正向發力"] },
  火地晉: { kingWen: 35, unicode: "䷢", shortName: "晉", name: "火地晉", pinyin: "Jìn", binary: "000101", upperTrigram: "離", lowerTrigram: "坤", palace: "乾", palaceElement: "金", section: "下經", guaCi: "康侯用錫馬蕃庶，晝日三接。", tuanZhuan: "晉，進也。明出地上，順而麗乎大明，柔進而上行。", xiangZhuan: "明出地上，晉；君子以自昭明德。", zaGua: "晉，晝也。", plainMeaning: "旭日東升、步步高升之吉象，易獲賞識、資源與曝光。", decisionAdvice: "主動展現成果與專業價值，積極爭取上位資源與高層合作。", careerGuidance: "如旭日東升的晉升窗口，主動展示代表作與實績，極易獲得高位資源。", relationshipGuidance: "關係正向明朗推進，坦率表達欣賞與期待會讓彼此越走越近。", fortuneTendency: "大吉", keywords: ["步步高升", "貴人賞識", "公開亮牌"] },
  地火明夷: { kingWen: 36, unicode: "䷣", shortName: "明夷", name: "地火明夷", pinyin: "Míng Yí", binary: "101000", upperTrigram: "坤", lowerTrigram: "離", palace: "坎", palaceElement: "水", section: "下經", guaCi: "利艱貞。", tuanZhuan: "明入地中，明夷。內文明而外柔順，以蒙大難。", xiangZhuan: "明入地中，明夷；君子以蒞眾，用晦而明。", zaGua: "明夷，誅也。", plainMeaning: "光明受掩、環境暫時不利於高調張揚，宜韜光養晦。", decisionAdvice: "外愚內智、低調潛行，保護核心底牌與資金安全，待黎明再現。", careerGuidance: "外部環境暫不利於張揚時先低調潛行，守住核心底牌與關鍵成果。", relationshipGuidance: "敏感時期不必急著爭辯對錯，把注意力收回自我滋養、靜待雲開見日。", fortuneTendency: "慎行", keywords: ["韜光養晦", "內明外晦", "保護火種"] },
  風火家人: { kingWen: 37, unicode: "䷤", shortName: "家人", name: "風火家人", pinyin: "Jiā Rén", binary: "101011", upperTrigram: "巽", lowerTrigram: "離", palace: "巽", palaceElement: "木", section: "下經", guaCi: "利女貞。", tuanZhuan: "家人，女正位乎內，男正位乎外，男女正，天地之大義也。", xiangZhuan: "風自火出，家人；君子以言有物而行有恆。", zaGua: "家人，內也。", plainMeaning: "先安內後攘外，內部團隊與家庭秩序穩固則外局自順。", decisionAdvice: "先把內部流程、帳目與核心團隊權責理順，言行一致建立凝聚力。", careerGuidance: "先把內部流程、權責與核心團隊理順，內部穩固自然能在外部打勝仗。", relationshipGuidance: "家庭與親密關係和睦溫馨，重視日常分工與言出必行能建立長久安全感。", fortuneTendency: "大吉", keywords: ["先安內部", "言行有恆", "團隊凝聚"] },
  火澤睽: { kingWen: 38, unicode: "䷥", shortName: "睽", name: "火澤睽", pinyin: "Kuí", binary: "110101", upperTrigram: "離", lowerTrigram: "兌", palace: "艮", palaceElement: "土", section: "下經", guaCi: "小事吉。", tuanZhuan: "火動而上，澤動而下；二女同居，其志不同行。說而麗乎明，是以小事吉。", xiangZhuan: "上火下澤，睽；君子以同而異。", zaGua: "睽，外也。", plainMeaning: "志趣相左、觀點分歧，強求一致反生摩擦。", decisionAdvice: "求同存異，適合處理局部小事與各自獨立分工，暫緩重大合併。", careerGuidance: "立場與視角不同時不必強求完全一致，拆分清楚各自負責的小模組反而順。", relationshipGuidance: "接受彼此性格與習慣的差異，欣賞互補之處勝過試圖把對方改成自己。", fortuneTendency: "慎行", keywords: ["求同存異", "小事可成", "分進合擊"] },
  水山蹇: { kingWen: 39, unicode: "䷦", shortName: "蹇", name: "水山蹇", pinyin: "Jiǎn", binary: "001010", upperTrigram: "坎", lowerTrigram: "艮", palace: "兌", palaceElement: "金", section: "下經", guaCi: "利西南，不利東北；利見大人，貞吉。", tuanZhuan: "蹇，難也，險在前也。見險而能止，知矣哉！", xiangZhuan: "山上有水，蹇；君子以反身修德。", zaGua: "蹇，難也。", plainMeaning: "前路坎坷、寸步難行，硬闖徒耗心力。", decisionAdvice: "暫停硬衝、回頭檢視自身短板，並主動向高人貴人請益借道。", careerGuidance: "前路受阻時立刻停止盲目硬衝，回頭補強自身短板並向資深貴人請教。", relationshipGuidance: "關係遇到現實阻礙時別急著怪罪彼此，先回看自身盲點、尋求外部支持。", fortuneTendency: "慎行", keywords: ["反身修德", "繞道借力", "請益貴人"] },
  雷水解: { kingWen: 40, unicode: "䷧", shortName: "解", name: "雷水解", pinyin: "Jiě", binary: "010100", upperTrigram: "震", lowerTrigram: "坎", palace: "震", palaceElement: "木", section: "下經", guaCi: "利西南，無所往，其來復吉；有攸往，夙吉。", tuanZhuan: "解，險以動，動而免乎險，解。天地解而雷雨作，雷雨作而百果草木皆甲坼。", xiangZhuan: "雷雨作，解；君子以赦過宥罪。", zaGua: "解，緩也。", plainMeaning: "春雷甘霖、僵局緩解、問題迎刃而解的鬆綁轉折。", decisionAdvice: "看準解除危機的窗口立刻迅速落實，莫拖延，事成後宜寬容收尾。", careerGuidance: "難題迎刃而解的關鍵窗口！看準解法立刻行動，問題過去就大方翻頁。", relationshipGuidance: "誤會冰釋、壓力解除，放下舊帳輕裝上陣，讓關係重新回到輕鬆狀態。", fortuneTendency: "轉折", keywords: ["僵局鬆綁", "迅速落實", "寬容翻頁"] },
  山澤損: { kingWen: 41, unicode: "䷨", shortName: "損", name: "山澤損", pinyin: "Sǔn", binary: "110001", upperTrigram: "艮", lowerTrigram: "兌", palace: "艮", palaceElement: "土", section: "下經", guaCi: "有孚，元吉，無咎，可貞，利有攸往。", tuanZhuan: "損下益上，其道上行。損而有孚，元吉，無咎，可貞，利有攸往。", xiangZhuan: "山下有澤，損；君子以懲忿窒欲。", zaGua: "損益，盛衰之始也。", plainMeaning: "先捨後得、做減法去蕪存菁，克制慾望反得長遠增益。", decisionAdvice: "主動砍掉低效專案與情緒衝動，把資源集中在最核心的一件事。", careerGuidance: "主動砍掉低回報專案與不必要開銷，把資源濃縮到最有價值的主戰場。", relationshipGuidance: "收斂情緒與控制欲，少一點計較、多一點體諒，反而收穫更深的信任。", fortuneTendency: "轉折", keywords: ["先捨後得", "精準減法", "聚焦核心"] },
  風雷益: { kingWen: 42, unicode: "䷩", shortName: "益", name: "風雷益", pinyin: "Yì", binary: "100011", upperTrigram: "巽", lowerTrigram: "震", palace: "巽", palaceElement: "木", section: "下經", guaCi: "利有攸往，利涉大川。", tuanZhuan: "益，損上益下，民說無疆。自上下下，其道大光。", xiangZhuan: "風雷，益；君子以見善則遷，有過則改。", zaGua: "損益，盛衰之始也。", plainMeaning: "損上益下、順風加碼之大吉象，投入能獲得倍數回饋。", decisionAdvice: "果斷推進擴張與升級計畫，看到好方法立刻迭代吸收。", careerGuidance: "紅利增長期！果斷投資升級與擴張，看到好方法立刻迭代吸收。", relationshipGuidance: "彼此互相成就、越處越旺，多給予正向回饋與實際支持能讓愛加倍。", fortuneTendency: "大吉", keywords: ["順風加碼", "見善則遷", "倍數成長"] },
  澤天夬: { kingWen: 43, unicode: "䷪", shortName: "夬", name: "澤天夬", pinyin: "Guài", binary: "111110", upperTrigram: "兌", lowerTrigram: "乾", palace: "坤", palaceElement: "土", section: "下經", guaCi: "揚于王庭，孚號有厲，告自邑，不利即戎。", tuanZhuan: "夬，決也，剛決柔也。健而說，決而和。", xiangZhuan: "澤上於天，夬；君子以施祿及下，居德則忌。", zaGua: "夬，決也，剛決柔也。", plainMeaning: "決斷時刻已到，必須公開明快地切斷隱患或做出抉擇。", decisionAdvice: "態度堅定但方式講求策略與公開透明，切忌憑蠻力引發反撲。", careerGuidance: "猶豫不決的舊問題到了該果斷拍板的時刻，以透明規則處理、忌情緒化對抗。", relationshipGuidance: "該劃清界線或給出明確答案就坦誠表態，清楚的態度勝過模糊拖延。", fortuneTendency: "轉折", keywords: ["明快決斷", "公開透明", "智取不蠻"] },
  天風姤: { kingWen: 44, unicode: "䷫", shortName: "姤", name: "天風姤", pinyin: "Gòu", binary: "011111", upperTrigram: "乾", lowerTrigram: "巽", palace: "乾", palaceElement: "金", section: "下經", guaCi: "女壯，勿用取女。", tuanZhuan: "姤，遇也，柔遇剛也。天地相遇，品物咸章也。", xiangZhuan: "天下有風，姤；后以施命誥四方。", zaGua: "姤，遇也，柔遇剛也。", plainMeaning: "意外邂逅或突發變數介入，初期看似迷人實則暗藏失控風險。", decisionAdvice: "對突如其來的誘人機會或合作務必嚴格背調，防微杜漸。", careerGuidance: "面對突如其來的誘人合作或短線機會，務必先做盡職調查、設好停損線。", relationshipGuidance: "可能出現充滿新鮮感的意外緣分或變數，保持清醒節奏別被一時衝動牽走。", fortuneTendency: "慎行", keywords: ["意外邂逅", "嚴格背調", "防微杜漸"] },
  澤地萃: { kingWen: 45, unicode: "䷬", shortName: "萃", name: "澤地萃", pinyin: "Cuì", binary: "000110", upperTrigram: "兌", lowerTrigram: "坤", palace: "兌", palaceElement: "金", section: "下經", guaCi: "亨。王假有廟，利見大人，亨，利貞。", tuanZhuan: "萃，聚也；順以說，剛中而應，故聚也。", xiangZhuan: "澤上於地，萃；君子以除戎器，戒不虞。", zaGua: "萃聚而升不來也。", plainMeaning: "人潮、資金與資源高度聚集，利於社群、品牌與資本運作。", decisionAdvice: "趁勢聚合資源並對接關鍵大人物，同時備好突發風控預案。", careerGuidance: "社群、流量與資本匯聚的旺局，適合辦活動、連結大人物並備好突發風控。", relationshipGuidance: "社交場合魅力四射、易遇良緣，群體互動中更能看見彼此的契合度。", fortuneTendency: "大吉", keywords: ["人氣匯聚", "資源整合", "備妥預案"] },
  地風升: { kingWen: 46, unicode: "䷭", shortName: "升", name: "地風升", pinyin: "Shēng", binary: "011000", upperTrigram: "坤", lowerTrigram: "巽", palace: "震", palaceElement: "木", section: "下經", guaCi: "元亨，用見大人，勿恤，南征吉。", tuanZhuan: "柔以時升，巽而順，剛中而應，是以大亨。", xiangZhuan: "地中生木，升；君子以順德，積小以高大。", zaGua: "萃聚而升不來也。", plainMeaning: "積小成大、穩步攀升的長期成長曲線，方向正確必有所成。", decisionAdvice: "堅持每日複利累積並積極連結正向平台，切忌貪快跳步。", careerGuidance: "走出一條紮實向上的成長曲線，每天穩定推進一小步、主動對接正向平台。", relationshipGuidance: "情感在日復一日的真誠相處中穩步升溫，踏實可靠最能打動人心。", fortuneTendency: "大吉", keywords: ["穩步攀升", "積小成大", "長線成長"] },
  澤水困: { kingWen: 47, unicode: "䷮", shortName: "困", name: "澤水困", pinyin: "Kùn", binary: "010110", upperTrigram: "兌", lowerTrigram: "坎", palace: "兌", palaceElement: "金", section: "下經", guaCi: "亨，貞，大人吉，無咎，有言不信。", tuanZhuan: "困，剛揜也。險以說，困而不失其所亨，其唯君子乎！", xiangZhuan: "澤無水，困；君子以致命遂志。", zaGua: "困，相遇也。", plainMeaning: "資金或資源暫時枯竭，說再多別人也難信，唯有用行動證明。", decisionAdvice: "少說多做、死守底線與核心信念，熬過流動性緊縮期即見轉機。", careerGuidance: "資源暫時吃緊時多解釋無益，用實際成果說話、守住核心現金與信念即過關。", relationshipGuidance: "溝通感覺不被理解時先穩住內心，用持續一致的溫柔行動慢慢化解隔閡。", fortuneTendency: "慎行", keywords: ["少說多做", "守住底線", "熬過低潮"] },
  水風井: { kingWen: 48, unicode: "䷯", shortName: "井", name: "水風井", pinyin: "Jǐng", binary: "011010", upperTrigram: "坎", lowerTrigram: "巽", palace: "震", palaceElement: "木", section: "下經", guaCi: "改邑不改井，無喪無得。往來井井。", tuanZhuan: "巽乎水而上水，井；井養而不窮也。改邑不改井，乃以剛中也。", xiangZhuan: "木上有水，井；君子以勞民勸相。", zaGua: "井通而困相遇也。", plainMeaning: "深耕底層價值、細水長流，只要井水清冽不竭，人自會慕名而來。", decisionAdvice: "持續打磨核心產品與專業護城河，切忌「功虧一簣、贏其瓶」。", careerGuidance: "無論外部環境怎麼變，持續打磨真正解決痛點的專業與產品，價值自然源源不絕。", relationshipGuidance: "像古井清泉般穩定可靠的陪伴最珍貴，切忌在最後關頭功虧一簣。", fortuneTendency: "中吉", keywords: ["深耕底盤", "細水長流", "護城河"] },
  澤火革: { kingWen: 49, unicode: "䷰", shortName: "革", name: "澤火革", pinyin: "Gé", binary: "101110", upperTrigram: "兌", lowerTrigram: "離", palace: "坎", palaceElement: "水", section: "下經", guaCi: "巳日乃孚，元亨利貞，悔亡。", tuanZhuan: "水火相息，二女同居，其志不相得，曰革。巳日乃孚，革而信之。", xiangZhuan: "澤中有火，革；君子以治曆明時。", zaGua: "革，去故也。", plainMeaning: "時機成熟的徹底變革與轉型，破舊立新方能開創新局。", decisionAdvice: "改就改徹底，選對時間點推出全新版本或商業模式，贏得長久信任。", careerGuidance: "舊模式已到盡頭，選對成熟時機推出徹底升級的新版本，必能贏得長期信任。", relationshipGuidance: "勇敢告別不合適的舊互動模式，開啟嶄新階段會讓彼此重獲生命力。", fortuneTendency: "轉折", keywords: ["徹底轉型", "順時革新", "破舊立新"] },
  火風鼎: { kingWen: 50, unicode: "䷱", shortName: "鼎", name: "火風鼎", pinyin: "Dǐng", binary: "011101", upperTrigram: "離", lowerTrigram: "巽", palace: "離", palaceElement: "火", section: "下經", guaCi: "元吉，亨。", tuanZhuan: "鼎，象也。以木巽火，亨飪也。聖人亨以享上帝，而大亨以養聖賢。", xiangZhuan: "木上有火，鼎；君子以正位凝命。", zaGua: "鼎，取新也。", plainMeaning: "穩重立鼎、制度成形、人才與資源兼備的上吉大格局。", decisionAdvice: "建立長久可傳承的品牌與制度，穩守核心定位即可持續收割。", careerGuidance: "品牌、制度與核心團隊走向成熟定型，穩守定位即可持續收割長期複利。", relationshipGuidance: "關係進入穩重成熟的收成期，適合共同經營家庭、事業或長遠承諾。", fortuneTendency: "大吉", keywords: ["穩重立鼎", "制度成形", "人才齊備"] },
  震為雷: { kingWen: 51, unicode: "䷲", shortName: "震", name: "震為雷", pinyin: "Zhèn", binary: "100100", upperTrigram: "震", lowerTrigram: "震", palace: "震", palaceElement: "木", section: "下經", guaCi: "亨。震來虩虩，笑言啞啞。", tuanZhuan: "震亨。震來虩虩，恐致福也；笑言啞啞，後有則也。", xiangZhuan: "洊雷，震；君子以恐懼修省。", zaGua: "震，起也。", plainMeaning: "突發震盪或震撼消息來襲，先驚後安、反成覺醒契機。", decisionAdvice: "遇到黑天鵝或突變切勿恐慌亂砍，冷靜自省穩住節奏反可轉危為安。", careerGuidance: "市場或專案突發震盪反而是打破僵局的警鐘，冷靜自省穩住節奏必轉危為安。", relationshipGuidance: "突如其來的消息或情緒起伏不必驚慌，借此看清真心、重整相處模式。", fortuneTendency: "轉折", keywords: ["突發覺醒", "先驚後安", "臨危不亂"] },
  艮為山: { kingWen: 52, unicode: "䷳", shortName: "艮", name: "艮為山", pinyin: "Gèn", binary: "001001", upperTrigram: "艮", lowerTrigram: "艮", palace: "艮", palaceElement: "土", section: "下經", guaCi: "艮其背，不獲其身，行其庭，不見其人，無咎。", tuanZhuan: "艮，止也。時止則止，時行則行，動靜不失其時，其道光明。", xiangZhuan: "兼山，艮；君子以思不出其位。", zaGua: "艮，止也。", plainMeaning: "時止則止、時行則行，現在正是冷靜停手與專注本分之時。", decisionAdvice: "按兵不動、不越位干預他人之事，靜心沉澱勝過盲目折騰。", careerGuidance: "現在不是盲目擴張的時候，按兵不動、守好份內專業與界線就是最高策略。", relationshipGuidance: "給彼此留出獨立呼吸與沉澱的空間，不越界干預反而能讓心更靠近。", fortuneTendency: "平穩", keywords: ["適時止步", "專注本分", "靜心沉澱"] },
  風山漸: { kingWen: 53, unicode: "䷴", shortName: "漸", name: "風山漸", pinyin: "Jiàn", binary: "001011", upperTrigram: "巽", lowerTrigram: "艮", palace: "艮", palaceElement: "土", section: "下經", guaCi: "女歸吉，利貞。", tuanZhuan: "漸之進也，女歸吉也。進得位，往有功也；進以正，可以正邦也。", xiangZhuan: "山上有木，漸；君子以居賢德善俗。", zaGua: "漸，女歸待男行也。", plainMeaning: "循序漸進、步步為營，按部就班推展必得圓滿正果。", decisionAdvice: "分階段設立里程碑穩步前進，婚姻合作與長線投資皆大吉。", careerGuidance: "按部就班拆分階段里程碑推進，長線專案與專業累積都會迎來圓滿成果。", relationshipGuidance: "感情如鴻雁漸進、節奏自然舒服，極利長遠交往、訂婚與共同成家。", fortuneTendency: "大吉", keywords: ["循序漸進", "步步為營", "水到渠成"] },
  雷澤歸妹: { kingWen: 54, unicode: "䷵", shortName: "歸妹", name: "雷澤歸妹", pinyin: "Guī Mèi", binary: "110100", upperTrigram: "震", lowerTrigram: "兌", palace: "兌", palaceElement: "金", section: "下經", guaCi: "征凶，無攸利。", tuanZhuan: "歸妹，天地之大義也。說以動，所歸妹也。征凶，位不當也。", xiangZhuan: "澤上有雷，歸妹；君子以永終知敝。", zaGua: "歸妹，女之終也。", plainMeaning: "倉促躁進或名不正言不順的結合，易留下長遠後患。", decisionAdvice: "切忌衝動拍板或接受不對等條件，凡事看清終局風險再做承諾。", careerGuidance: "切忌被短期誘因沖昏頭而簽下不對等條件，凡事看清長期結構再承諾。", relationshipGuidance: "重視關係中的尊重與對等位置，避免因一時情緒倉促做出委屈自己的決定。", fortuneTendency: "慎行", keywords: ["戒除躁進", "看清終局", "守住對等"] },
  雷火豐: { kingWen: 55, unicode: "䷶", shortName: "豐", name: "雷火豐", pinyin: "Fēng", binary: "101100", upperTrigram: "震", lowerTrigram: "離", palace: "坎", palaceElement: "水", section: "下經", guaCi: "亨，王假之，勿憂，宜日中。", tuanZhuan: "豐，大也。明以動，故豐。王假之，尚大也。勿憂宜日中，宜照天下也。", xiangZhuan: "雷電皆至，豐；君子以折獄致刑。", zaGua: "豐，多故也。", plainMeaning: "如日中天、盛大豐盈，但高點過後須防由盛轉衰。", decisionAdvice: "趁業績與聲勢高峰果斷落袋為安並優化結構，切忌在山頂加槓桿。", careerGuidance: "業績與曝光達到高峰，趁勢落袋為安並升級內部結構，忌在山頂過度加槓桿。", relationshipGuidance: "熱烈精彩的高光互動期，享受當下同時也要把熱情轉化為日常穩定的默契。", fortuneTendency: "中吉", keywords: ["日中高峰", "見好鎖利", "防盛轉衰"] },
  火山旅: { kingWen: 56, unicode: "䷷", shortName: "旅", name: "火山旅", pinyin: "Lǚ", binary: "001101", upperTrigram: "離", lowerTrigram: "艮", palace: "離", palaceElement: "火", section: "下經", guaCi: "小亨，旅貞吉。", tuanZhuan: "旅，小亨，柔得中乎外，而順乎剛，止而麗乎明，是以小亨，旅貞吉也。", xiangZhuan: "山上有火，旅；君子以明慎用刑，而不留獄。", zaGua: "親寡旅也。", plainMeaning: "客居流動、環境變動不居，利短線出差跨界，不利重資產綁定。", decisionAdvice: "保持輕資產與高靈活性，低調守正、小利可圖，速戰速決。", careerGuidance: "適合出差、跨界合作與輕資產試水溫，不利重資本綁定，低調守正得小利。", relationshipGuidance: "處於流動探索或遠距階段，以溫和體貼保持聯繫、避免過度計較得失。", fortuneTendency: "平穩", keywords: ["輕裝靈活", "跨界探索", "速戰速決"] },
  巽為風: { kingWen: 57, unicode: "䷸", shortName: "巽", name: "巽為風", pinyin: "Xùn", binary: "011011", upperTrigram: "巽", lowerTrigram: "巽", palace: "巽", palaceElement: "木", section: "下經", guaCi: "小亨，利有攸往，利見大人。", tuanZhuan: "重巽以申命，剛巽乎中正而志行。柔皆順乎剛，是以小亨。", xiangZhuan: "隨風，巽；君子以申命行事。", zaGua: "兌見而巽伏也。", plainMeaning: "如風滲透、柔性說服與反覆溝通，以細緻策略攻克目標。", decisionAdvice: "不硬碰硬，善用內容傳播、反覆溝通與關鍵貴人牽線達成目的。", careerGuidance: "不硬碰硬，善用內容傳播、細緻提案與關鍵貴人引薦，如春風化雨達成目標。", relationshipGuidance: "以溫柔細膩的溝通慢慢打開對方心防，潤物細無聲勝過直接施壓。", fortuneTendency: "中吉", keywords: ["柔性滲透", "反覆溝通", "順風借力"] },
  兌為澤: { kingWen: 58, unicode: "䷹", shortName: "兌", name: "兌為澤", pinyin: "Duì", binary: "110110", upperTrigram: "兌", lowerTrigram: "兌", palace: "兌", palaceElement: "金", section: "下經", guaCi: "亨，利貞。", tuanZhuan: "兌，說也。剛中而柔外，說以利貞，是以順乎天而應乎人。", xiangZhuan: "麗澤，兌；君子以朋友講習。", zaGua: "兌見而巽伏也。", plainMeaning: "喜悅和諧、交流暢旺，口才、社群與人脈帶來好運。", decisionAdvice: "多與同頻夥伴交流切磋、以正向溝通談判，但須防空談無實質落地。", careerGuidance: "極利演講、談判、社群經營與夥伴共創，唯須確保愉快討論後有明確落地。", relationshipGuidance: "相處充滿笑聲與正向能量，多分享生活喜悅能讓彼此好感度直線上升。", fortuneTendency: "大吉", keywords: ["喜悅交流", "口才人脈", "社群暢旺"] },
  風水渙: { kingWen: 59, unicode: "䷺", shortName: "渙", name: "風水渙", pinyin: "Huàn", binary: "010011", upperTrigram: "巽", lowerTrigram: "坎", palace: "離", palaceElement: "火", section: "下經", guaCi: "亨。王假有廟，利涉大川，利貞。", tuanZhuan: "渙亨，剛來而不窮，柔得位乎外而上同。利涉大川，乘木有功也。", xiangZhuan: "風行水上，渙；先王以享于帝立廟。", zaGua: "渙，離也。", plainMeaning: "冰釋前嫌、打破僵局，但也須防團隊或資源渙散流失。", decisionAdvice: "藉機化解舊心結與僵化框架，同時以明確共同願景重新凝聚人心。", careerGuidance: "打破過時框架與舊心結的好時機，同時迅速建立清晰願景以防資源分散。", relationshipGuidance: "化解累積已久的尷尬與冷戰，坦誠交心後能把散掉的默契重新凝聚回來。", fortuneTendency: "轉折", keywords: ["冰釋僵局", "重聚共識", "防範渙散"] },
  水澤節: { kingWen: 60, unicode: "䷻", shortName: "節", name: "水澤節", pinyin: "Jié", binary: "110010", upperTrigram: "坎", lowerTrigram: "兌", palace: "坎", palaceElement: "水", section: "下經", guaCi: "亨。苦節不可貞。", tuanZhuan: "節，亨，剛柔分，而剛得中。苦節不可貞，其道窮也。", xiangZhuan: "澤上有水，節；君子以制數度，議德行。", zaGua: "節，止也。", plainMeaning: "建立紀律、預算與風險節制則亨通，但過苛過緊反而難以為繼。", decisionAdvice: "訂立合理可持續的倉位、預算與作息制度，張弛有度方能長久。", careerGuidance: "訂立清晰可持續的預算、工時與風控紅線即亨通，切忌過度苛刻難以持久。", relationshipGuidance: "保有健康生活界線與適度個人空間，張弛有度的節奏讓關係更長久。", fortuneTendency: "中吉", keywords: ["合理紀律", "張弛有度", "預算風控"] },
  風澤中孚: { kingWen: 61, unicode: "䷼", shortName: "中孚", name: "風澤中孚", pinyin: "Zhōng Fú", binary: "110011", upperTrigram: "巽", lowerTrigram: "兌", palace: "艮", palaceElement: "土", section: "下經", guaCi: "豚魚吉，利涉大川，利貞。", tuanZhuan: "中孚，柔在內而剛得中。說而巽，孚，乃化邦也。", xiangZhuan: "澤上有風，中孚；君子以議獄緩死。", zaGua: "中孚，信也。", plainMeaning: "誠信感召力極強，由衷的信任能化解萬難、跨越險阻。", decisionAdvice: "以最大誠意與透明度經營客戶與夥伴，長期信用就是你最強的槓桿。", careerGuidance: "信用與真誠就是你最強的護城河，透明經營客戶與團隊能化解一切難關。", relationshipGuidance: "由衷的信任與坦誠讓彼此心無芥蒂，極利深度交心與長遠攜手。", fortuneTendency: "大吉", keywords: ["至誠感召", "高度互信", "跨越險阻"] },
  雷山小過: { kingWen: 62, unicode: "䷽", shortName: "小過", name: "雷山小過", pinyin: "Xiǎo Guò", binary: "001100", upperTrigram: "震", lowerTrigram: "艮", palace: "兌", palaceElement: "金", section: "下經", guaCi: "亨，利貞。可小事，不可大事。", tuanZhuan: "小過，小者過而亨也。過以利貞，與時行也。柔得中，是以小事吉也。", xiangZhuan: "山上有雷，小過；君子以行過乎恭，喪過乎哀，用過乎儉。", zaGua: "小過，過也。", plainMeaning: "宜小不宜大、宜下不宜上，謙卑謹慎微調可得小勝。", decisionAdvice: "暫緩豪賭與大項目擴張，專注小額迭代、降本增效與低調修繕。", careerGuidance: "暫緩豪賭與大規模擴張，專注小額迭代、細節打磨與保守穩健的現金管理。", relationshipGuidance: "多做貼心的小舉動、少計較大場面，謙卑體貼最能守住幸福溫度。", fortuneTendency: "平穩", keywords: ["宜小不宜大", "低調微調", "降本增效"] },
  水火既濟: { kingWen: 63, unicode: "䷾", shortName: "既濟", name: "水火既濟", pinyin: "Jì Jì", binary: "101010", upperTrigram: "坎", lowerTrigram: "離", palace: "坎", palaceElement: "水", section: "下經", guaCi: "亨小，利貞。初吉終亂。", tuanZhuan: "既濟，亨，小者亨也。利貞，剛柔正而位當也。初吉，柔得中也。", xiangZhuan: "水在火上，既濟；君子以思患而預防之。", zaGua: "既濟，定也。", plainMeaning: "事已功成、局勢完美平衡，但完美往往意味著潛在鬆懈風險。", decisionAdvice: "成果到手後立刻做風險盤點與二次加固，防「初吉終亂」。", careerGuidance: "階段任務圓滿達標！此刻最忌鬆懈，立刻做風險盤點與二次加固防「初吉終亂」。", relationshipGuidance: "感情進入穩定和諧的熟齡階段，保持一點新鮮感與用心經營才不會流於平淡。", fortuneTendency: "中吉", keywords: ["功成平衡", "防微杜漸", "居安思危"] },
  火水未濟: { kingWen: 64, unicode: "䷿", shortName: "未濟", name: "火水未濟", pinyin: "Wèi Jì", binary: "010101", upperTrigram: "離", lowerTrigram: "坎", palace: "離", palaceElement: "火", section: "下經", guaCi: "亨，小狐汔濟，濡其尾，無攸利。", tuanZhuan: "未濟，亨，柔得中也。小狐汔濟，未出中也。雖不當位，剛柔應也。", xiangZhuan: "火在水上，未濟；君子以慎辨物居方。", zaGua: "未濟，男之窮也。", plainMeaning: "尚未收官、充滿無限可能的新起點，最怕最後一哩路大意翻車。", decisionAdvice: "距離成功越近越要冷靜審慎，把每個環節擺正定位、補齊最後一塊拼圖。", careerGuidance: "距離成功只差臨門一腳，越近終點越要冷靜審慎，把每個定位理順再收尾。", relationshipGuidance: "一切仍在演化與成長中，帶著好奇與耐性一步步把彼此的拼圖補齊。", fortuneTendency: "轉折", keywords: ["尚未收官", "最後一哩", "無限可能"] },
};

export const ICHING_64_LIST: HexagramClassicEntry[] = Object.values(ICHING_64_DB).sort(
  (a, b) => a.kingWen - b.kingWen
);

const HEX_BY_KING_WEN = new Map<number, HexagramClassicEntry>(
  ICHING_64_LIST.map((h) => [h.kingWen, h])
);

const HEX_BY_BINARY = new Map<string, HexagramClassicEntry>(
  ICHING_64_LIST.map((h) => [h.binary, h])
);

export function getHexagramByKingWen(kingWen: number): HexagramClassicEntry {
  return HEX_BY_KING_WEN.get(kingWen) ?? ICHING_64_LIST[0];
}

export function getHexagramByBinary(binary: string): HexagramClassicEntry {
  return HEX_BY_BINARY.get(binary) ?? ICHING_64_LIST[0];
}

export function getHexagramByTrigrams(
  upper: BaguaKey,
  lower: BaguaKey
): HexagramClassicEntry {
  const bin = `${TRIGRAM_BY_KEY[lower].binary}${TRIGRAM_BY_KEY[upper].binary}`;
  return getHexagramByBinary(bin);
}

export type SixLineSlot = "1" | "0" | "*";

export interface ParsedSixLineResult {
  slots: SixLineSlot[];
  movingMask: boolean[]; // Canonical bottom-to-top ([初爻..上爻]), true = 變爻 (老陽9/○ or 老陰6/×)
  hasMovingFromInput: boolean;
}

/**
 * Parse a 6-line hexagram query string into canonical bottom-to-top 6 slots + moving-line mask.
 * Supports:
 * - Binary / Yang-Yin: "111000", "陽陽陽陰陰陰", "⚊⚊⚊⚋⚋⚋"
 * - Da Yan 4-numbers: "797686" (7=少陽, 8=少陰, 9=老陽變○, 6=老陰變×)
 * - Moving symbols: "○"/"O" (老陽變), "×"/"X" (老陰變)
 * - Wildcards: "*", "?", "."
 */
export function parseSixLineDetailed(
  raw: string,
  order: "bottom-to-top" | "top-to-bottom" = "bottom-to-top"
): ParsedSixLineResult | null {
  const cleaned = raw.replace(/[\s,，、/|]+/g, "");
  if (!cleaned) return null;
  const chars = Array.from(cleaned);
  if (chars.length !== 6) return null;

  const slots: SixLineSlot[] = [];
  const movingMask: boolean[] = [];
  let hasMovingFromInput = false;

  for (const ch of chars) {
    if ("9○O".includes(ch)) {
      slots.push("1");
      movingMask.push(true);
      hasMovingFromInput = true;
    } else if ("6×X".includes(ch)) {
      slots.push("0");
      movingMask.push(true);
      hasMovingFromInput = true;
    } else if ("17陽阳—⚊+".includes(ch)) {
      slots.push("1");
      movingMask.push(false);
    } else if ("08陰阴-⚋_".includes(ch)) {
      slots.push("0");
      movingMask.push(false);
    } else if ("*?.".includes(ch)) {
      slots.push("*");
      movingMask.push(false);
    } else {
      return null;
    }
  }

  if (order === "top-to-bottom") {
    slots.reverse();
    movingMask.reverse();
  }
  return { slots, movingMask, hasMovingFromInput };
}

/**
 * Backwards-compatible wrapper returning only the 6 canonical bottom-to-top slots.
 */
export function parseSixLineQuery(
  raw: string,
  order: "bottom-to-top" | "top-to-bottom" = "bottom-to-top"
): SixLineSlot[] | null {
  const parsed = parseSixLineDetailed(raw, order);
  return parsed ? parsed.slots : null;
}

export function matchHexagramBySixLinePattern(
  binary: string,
  pattern: SixLineSlot[]
): boolean {
  if (pattern.length !== 6 || binary.length !== 6) return false;
  for (let i = 0; i < 6; i++) {
    if (pattern[i] !== "*" && binary[i] !== pattern[i]) return false;
  }
  return true;
}

const LINE_POS_NAMES = ["初", "二", "三", "四", "五", "上"] as const;

/** Traditional Zhouyi line title, e.g. 初九, 六二, 九五, 上六 */
export function formatZhouyiLineTitle(idx: number, bit: "1" | "0"): string {
  const numChar = bit === "1" ? "九" : "六";
  if (idx === 0) return `初${numChar}`;
  if (idx === 5) return `上${numChar}`;
  return `${numChar}${LINE_POS_NAMES[idx]}`;
}

export interface ZhuXiFocusedClause {
  /** 來源卦（本卦或變卦） */
  source: "本卦" | "變卦";
  /** 權重角色 */
  role: "主看" | "次看" | "輔看";
  /** 條文類型 */
  kind: "卦辭" | "爻辭" | "用九" | "用六";
  /** 所屬卦名與文王序 */
  hexName: string;
  hexKingWen: number;
  /** 若為爻辭，對應 1..6 爻位 */
  lineNumber?: number;
  /** 顯示標題（例如：本卦・九二變爻、變卦・六三靜爻、本卦・卦辭） */
  label: string;
  /** 原典經文 */
  originalText: string;
  /** 判詞吉凶傾向（爻辭專用） */
  tendencyTag?: YaoTendencyTag;
  /** 白話要點（卦辭或用九用六提供） */
  plainHint?: string;
}

export interface ZhuXiReadingFocus {
  /** 本局主角（本卦 / 本卦＋變卦 / 變卦） */
  protagonist: "本卦" | "本卦＋變卦" | "變卦";
  /** 一句話速查規則 */
  quickRule: string;
  /** 主看與次看條文（依主次順序排列） */
  primaryRefs: ZhuXiFocusedClause[];
  /** 輔助參考（通常為變卦卦辭；0 變爻與非乾坤 6 變爻為 null） */
  auxiliaryRef: ZhuXiFocusedClause | null;
}

export interface MovingLineTransformation {
  baseHex: HexagramClassicEntry;
  transformedHex: HexagramClassicEntry;
  movingLines: number[]; // 1-indexed [1..6]
  staticLines: number[]; // 1-indexed [1..6]
  movingDetails: Array<{
    line: number;
    idx: number;
    title: string;
    nature: "老陽（陽變陰）" | "老陰（陰變陽）";
    symbol: "○" | "×";
  }>;
  zhuxiRuleTitle: string;
  zhuxiRuleGuidance: string;
  zhuxiFocus: ZhuXiReadingFocus;
}

/**
 * Compute 本卦 → 變卦（之卦） transformation from any 6-bit canonical binary and 6-boolean movingMask,
 * together with Zhu Xi (宋・朱熹《易學啟蒙》) 0..6 moving-line interpretation rules and exact 384 YaoCi extraction.
 */
export function computeMovingLineTransformation(
  binary: string,
  movingMask: boolean[]
): MovingLineTransformation {
  const baseHex = getHexagramByBinary(binary);
  const chars = binary.split("");
  const movingLines: number[] = [];
  const staticLines: number[] = [];
  const movingDetails: MovingLineTransformation["movingDetails"] = [];

  for (let i = 0; i < 6; i++) {
    const bit = (chars[i] === "1" ? "1" : "0") as "1" | "0";
    if (movingMask[i]) {
      movingLines.push(i + 1);
      chars[i] = bit === "1" ? "0" : "1";
      movingDetails.push({
        line: i + 1,
        idx: i,
        title: formatZhouyiLineTitle(i, bit),
        nature: bit === "1" ? "老陽（陽變陰）" : "老陰（陰變陽）",
        symbol: bit === "1" ? "○" : "×",
      });
    } else {
      staticLines.push(i + 1);
    }
  }

  const transformedHex = getHexagramByBinary(chars.join(""));
  const count = movingLines.length;
  let zhuxiRuleTitle = "";
  let zhuxiRuleGuidance = "";

  const makeAuxTransformedGuaCi = (): ZhuXiFocusedClause => ({
    source: "變卦",
    role: "輔看",
    kind: "卦辭",
    hexName: transformedHex.name,
    hexKingWen: transformedHex.kingWen,
    label: `變卦【${transformedHex.name}】卦辭`,
    originalText: transformedHex.guaCi,
    plainHint: transformedHex.plainMeaning,
  });

  let zhuxiFocus: ZhuXiReadingFocus;

  if (count === 0) {
    zhuxiRuleTitle = "0 變爻・六爻皆靜";
    zhuxiRuleGuidance = `主角為本卦【${baseHex.name}】：直接看本卦卦辭與大象傳（無變卦）。`;
    zhuxiFocus = {
      protagonist: "本卦",
      quickRule: "0 個變爻：重心留在本卦，直接看本卦卦辭（無變卦）。",
      primaryRefs: [
        {
          source: "本卦",
          role: "主看",
          kind: "卦辭",
          hexName: baseHex.name,
          hexKingWen: baseHex.kingWen,
          label: `本卦【${baseHex.name}】卦辭`,
          originalText: baseHex.guaCi,
          plainHint: baseHex.plainMeaning,
        },
      ],
      auxiliaryRef: null,
    };
  } else if (count === 1) {
    const d = movingDetails[0];
    const yao = getYaoCiAt(baseHex.kingWen, d.line);
    zhuxiRuleTitle = `1 變爻（${d.title}${d.symbol}）`;
    zhuxiRuleGuidance = `主角為本卦【${baseHex.name}】：專看本卦【${d.title}】變爻爻辭，輔看變卦【${transformedHex.name}】卦辭。`;
    zhuxiFocus = {
      protagonist: "本卦",
      quickRule: `1 個變爻：主看本卦【${d.title}】變爻爻辭，輔看變卦卦辭。`,
      primaryRefs: [
        {
          source: "本卦",
          role: "主看",
          kind: "爻辭",
          hexName: baseHex.name,
          hexKingWen: baseHex.kingWen,
          lineNumber: d.line,
          label: `本卦【${baseHex.name}】第 ${d.line} 爻・${d.title}（變爻）`,
          originalText: yao.text,
          tendencyTag: yao.tendency,
        },
      ],
      auxiliaryRef: makeAuxTransformedGuaCi(),
    };
  } else if (count === 2) {
    const lower = movingDetails[0];
    const upper = movingDetails[1];
    const upperYao = getYaoCiAt(baseHex.kingWen, upper.line);
    const lowerYao = getYaoCiAt(baseHex.kingWen, lower.line);
    zhuxiRuleTitle = `2 變爻（${lower.title}${lower.symbol}、${upper.title}${upper.symbol}）`;
    zhuxiRuleGuidance = `主角為本卦【${baseHex.name}】：合參兩條變爻爻辭，以上位變爻【${upper.title}】為主、下位【${lower.title}】為次，輔看變卦【${transformedHex.name}】卦辭。`;
    zhuxiFocus = {
      protagonist: "本卦",
      quickRule: `2 個變爻：看本卦兩條變爻爻辭，以上位【${upper.title}】為主、下位【${lower.title}】為次。`,
      primaryRefs: [
        {
          source: "本卦",
          role: "主看",
          kind: "爻辭",
          hexName: baseHex.name,
          hexKingWen: baseHex.kingWen,
          lineNumber: upper.line,
          label: `本卦【${baseHex.name}】第 ${upper.line} 爻・${upper.title}（上位變爻・主）`,
          originalText: upperYao.text,
          tendencyTag: upperYao.tendency,
        },
        {
          source: "本卦",
          role: "次看",
          kind: "爻辭",
          hexName: baseHex.name,
          hexKingWen: baseHex.kingWen,
          lineNumber: lower.line,
          label: `本卦【${baseHex.name}】第 ${lower.line} 爻・${lower.title}（下位變爻・次）`,
          originalText: lowerYao.text,
          tendencyTag: lowerYao.tendency,
        },
      ],
      auxiliaryRef: makeAuxTransformedGuaCi(),
    };
  } else if (count === 3) {
    zhuxiRuleTitle = `3 變爻（第 ${movingLines.join("、")} 爻動）`;
    zhuxiRuleGuidance = `主角為本卦＋變卦（貞悔並參）：不看爻辭，主看本卦【${baseHex.name}】卦辭（貞），輔看變卦【${transformedHex.name}】卦辭（悔）。`;
    zhuxiFocus = {
      protagonist: "本卦＋變卦",
      quickRule: "3 個變爻：動靜各半，不看爻辭，直接對照本卦卦辭（主）＋變卦卦辭（輔）。",
      primaryRefs: [
        {
          source: "本卦",
          role: "主看",
          kind: "卦辭",
          hexName: baseHex.name,
          hexKingWen: baseHex.kingWen,
          label: `本卦【${baseHex.name}】卦辭（貞・主）`,
          originalText: baseHex.guaCi,
          plainHint: baseHex.plainMeaning,
        },
      ],
      auxiliaryRef: {
        ...makeAuxTransformedGuaCi(),
        label: `變卦【${transformedHex.name}】卦辭（悔・輔）`,
      },
    };
  } else if (count === 4) {
    const lowerStaticLine = staticLines[0];
    const upperStaticLine = staticLines[1];
    const lowerStaticTitle = formatZhouyiLineTitle(
      lowerStaticLine - 1,
      (transformedHex.binary[lowerStaticLine - 1] === "1" ? "1" : "0") as "1" | "0"
    );
    const upperStaticTitle = formatZhouyiLineTitle(
      upperStaticLine - 1,
      (transformedHex.binary[upperStaticLine - 1] === "1" ? "1" : "0") as "1" | "0"
    );
    const lowerYao = getYaoCiAt(transformedHex.kingWen, lowerStaticLine);
    const upperYao = getYaoCiAt(transformedHex.kingWen, upperStaticLine);
    zhuxiRuleTitle = `4 變爻（剩第 ${staticLines.join("、")} 爻不變）`;
    zhuxiRuleGuidance = `主角切到變卦【${transformedHex.name}】：反過來看變卦兩條沒變的靜爻，以下位靜爻【${lowerStaticTitle}】為主、上位【${upperStaticTitle}】為次，輔看變卦卦辭。`;
    zhuxiFocus = {
      protagonist: "變卦",
      quickRule: `4 個變爻：重心切到變卦，看變卦兩條不變靜爻爻辭，以下位【${lowerStaticTitle}】為主。`,
      primaryRefs: [
        {
          source: "變卦",
          role: "主看",
          kind: "爻辭",
          hexName: transformedHex.name,
          hexKingWen: transformedHex.kingWen,
          lineNumber: lowerStaticLine,
          label: `變卦【${transformedHex.name}】第 ${lowerStaticLine} 爻・${lowerStaticTitle}（下位靜爻・主）`,
          originalText: lowerYao.text,
          tendencyTag: lowerYao.tendency,
        },
        {
          source: "變卦",
          role: "次看",
          kind: "爻辭",
          hexName: transformedHex.name,
          hexKingWen: transformedHex.kingWen,
          lineNumber: upperStaticLine,
          label: `變卦【${transformedHex.name}】第 ${upperStaticLine} 爻・${upperStaticTitle}（上位靜爻・次）`,
          originalText: upperYao.text,
          tendencyTag: upperYao.tendency,
        },
      ],
      auxiliaryRef: makeAuxTransformedGuaCi(),
    };
  } else if (count === 5) {
    const staticLine = staticLines[0];
    const staticTitle = formatZhouyiLineTitle(
      staticLine - 1,
      (transformedHex.binary[staticLine - 1] === "1" ? "1" : "0") as "1" | "0"
    );
    const staticYao = getYaoCiAt(transformedHex.kingWen, staticLine);
    zhuxiRuleTitle = `5 變爻（僅第 ${staticLine} 爻不變）`;
    zhuxiRuleGuidance = `主角切到變卦【${transformedHex.name}】：局勢近乎全面轉化，專看變卦唯一不變靜爻【${staticTitle}】爻辭，輔看變卦卦辭。`;
    zhuxiFocus = {
      protagonist: "變卦",
      quickRule: `5 個變爻：重心切到變卦，專看變卦唯一不變靜爻【${staticTitle}】爻辭。`,
      primaryRefs: [
        {
          source: "變卦",
          role: "主看",
          kind: "爻辭",
          hexName: transformedHex.name,
          hexKingWen: transformedHex.kingWen,
          lineNumber: staticLine,
          label: `變卦【${transformedHex.name}】第 ${staticLine} 爻・${staticTitle}（唯一靜爻・主）`,
          originalText: staticYao.text,
          tendencyTag: staticYao.tendency,
        },
      ],
      auxiliaryRef: makeAuxTransformedGuaCi(),
    };
  } else {
    const yong = getYongJiuYongLiu(baseHex.kingWen);
    if (yong) {
      zhuxiRuleTitle = `6 爻全變（${baseHex.name}・${yong.title}）`;
      zhuxiRuleGuidance = `六爻全變特例：${baseHex.name}卦直接看「${yong.text}」（${yong.plainGuide}），變卦為【${transformedHex.name}】。`;
      zhuxiFocus = {
        protagonist: "變卦",
        quickRule: `6 個變爻（特例）：${baseHex.name}卦全變不看常規爻辭，直接看「${yong.title}」。`,
        primaryRefs: [
          {
            source: "本卦",
            role: "主看",
            kind: yong.title === "用九" ? "用九" : "用六",
            hexName: baseHex.name,
            hexKingWen: baseHex.kingWen,
            label: `本卦【${baseHex.name}】${yong.title}（全變特例）`,
            originalText: yong.text,
            tendencyTag: "吉",
            plainHint: `${yong.xiaoXiang} ${yong.plainGuide}`,
          },
        ],
        auxiliaryRef: makeAuxTransformedGuaCi(),
      };
    } else {
      zhuxiRuleTitle = "6 爻全變（主看變卦卦辭）";
      zhuxiRuleGuidance = `主角切到變卦【${transformedHex.name}】：六爻全變即成錯卦，直接以變卦【${transformedHex.name}】卦辭為主要斷辭。`;
      zhuxiFocus = {
        protagonist: "變卦",
        quickRule: "6 個變爻：重心全面切到變卦，直接看變卦卦辭（乾用九、坤用六除外）。",
        primaryRefs: [
          {
            source: "變卦",
            role: "主看",
            kind: "卦辭",
            hexName: transformedHex.name,
            hexKingWen: transformedHex.kingWen,
            label: `變卦【${transformedHex.name}】卦辭（全變主斷）`,
            originalText: transformedHex.guaCi,
            plainHint: transformedHex.plainMeaning,
          },
        ],
        auxiliaryRef: null,
      };
    }
  }

  return {
    baseHex,
    transformedHex,
    movingLines,
    staticLines,
    movingDetails,
    zhuxiRuleTitle,
    zhuxiRuleGuidance,
    zhuxiFocus,
  };
}
