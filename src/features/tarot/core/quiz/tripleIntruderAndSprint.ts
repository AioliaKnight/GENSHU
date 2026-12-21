import { TAROT_78_DECK, type TarotCardDef } from "../index";
import {
  type AcademyDifficulty,
  type AcademyMasteryQuestion,
  type AcademyQuizMode,
  type AcademyTripleQuestion,
  shuffleOptionsDeterministic,
} from "./typesAndGuides";
import { ACADEMY_COMBO_BANK, ACADEMY_SCENARIO_BANK } from "./scenarioAndComboBank";
import { ACADEMY_COURT_BANK, ACADEMY_POSITION_BANK, ACADEMY_SYMBOL_BANK } from "./symbolPositionCourtBank";

export const ACADEMY_TRIPLE_BANK: AcademyTripleQuestion[] = [
  {
    id: "tr-1",
    difficulty: "master",
    spreadTitle: "三牌時間流（過去／現況／未來）",
    context: "提問者想詢問『這個跨部門新專案接下來半年的推進走向？』",
    cards: [
      { cardId: "pentacles-3", position: "過去" },
      { cardId: "wands-5", position: "現況" },
      { cardId: "wands-6", position: "未來" },
    ],
    question: "將三張牌連成一條完整敘事，最精準的解讀是哪一個？",
    options: [
      "過去分工清楚且合作穩定，現階段進入理念摩擦與資源競逐，但只要釐清規則便能勝出並獲得肯定。",
      "過去雖已投入不少心力，但團隊缺乏共同目標導致衝突持續擴大，未來很可能被迫中途喊停收場。",
      "過去一直單打獨鬥沒有支援，現在終於迎來外部貴人主動相助，未來不需額外協調即可順利達標。",
      "過去曾因意見不合陷入僵局，現在大家選擇各自退讓保持沉默，未來只適合維持低調不再擴張專案。",
    ],
    correctIndex: 0,
    partialIndex: 1,
    partialNote: "你抓到了《權杖五》的衝突張力，方向合理不算錯！只是少了把最後一張《權杖六》的「磨合後勝出」連起來，整合起來會更全面。",
    explanation: "《錢幣三》建立專業分工基礎，轉入《權杖五》的良性或失序磨合，最後走向《權杖六》的公開勝利——關鍵是把摩擦導向建設性競賽。",
  },
  {
    id: "tr-2",
    difficulty: "master",
    spreadTitle: "問題／建議／結果",
    context: "提問者詢問『面對這段忽冷忽熱的關係，我該如何調整互動？』",
    cards: [
      { cardId: "cups-5", position: "問題核心" },
      { cardId: "swords-1", position: "行動建議" },
      { cardId: "cups-2", position: "可能結果" },
    ],
    question: "綜合三牌邏輯，這副牌陣給出最具體的行動方向是什麼？",
    options: [
      "建議暫時隱藏真實感受並繼續等待對方主動回頭，如此便能透過時間自然沖淡先前的誤會與裂痕。",
      "點出目前過度困在已失落的情緒中，建議以清晰坦誠的對話釐清界線，後續才有機會重建對等連結。",
      "顯示關係已經沒有任何修復空間，建議立刻徹底切斷所有聯繫，未來很快會遇到完全無摩擦的新對象。",
      "提醒問題純粹來自外在環境干擾，只要安排一次浪漫旅行轉移焦點，雙方原本的心結便會自動消失。",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你抓到了《聖杯五》仍在沉澱與等待的一面，切入合理不算錯！若能進一步把建議位《寶劍一》的「主動說清楚、立界線」串進來，解讀會更完整。",
    explanation: "《聖杯五》提醒別只盯著打翻的杯子；《寶劍一》在建議位要求『說清楚、下界線』，才能通往《聖杯二》的平等交流。",
  },
  {
    id: "tr-3",
    difficulty: "advanced",
    spreadTitle: "身／心／靈狀態盤點",
    context: "近期感到長期倦怠的設計師抽出一組自我覺察三牌。",
    cards: [
      { cardId: "swords-9", position: "心智" },
      { cardId: "wands-10", position: "行動負荷" },
      { cardId: "swords-4", position: "身心需求" },
    ],
    question: "這三張牌同時出現時，最迫切的自我照顧處方為何？",
    options: [
      "目前最大的問題是缺乏足夠的刺激與挑戰，建議再接下一個高難度專案來重新點燃工作熱情。",
      "顯示能量其實相當充沛，只是需要更頻繁的社交聚會與團隊腦力激盪，就能快速化解這波壓力。",
      "深夜焦慮思緒加上超載的責任扛在身上，當前真正需要的是果斷卸下部分包袱並安排徹底休養。",
      "提醒過去的錯誤決定導致信心崩盤，必須趁現在立刻提出辭職並徹底放棄目前的專業設計領域。",
    ],
    correctIndex: 2,
    partialIndex: 3,
    partialNote: "你讀出了《寶劍九》內心的深層挫敗感，不算錯誤；不過搭配《寶劍四》時，牌面傾向「先休息修復」而非立刻做劇烈離職決定。",
    explanation: "《寶劍九》（失眠焦慮）疊加《權杖十》（背負過重），指向典型的過勞循環；《寶劍四》明確開出『暫停與修復』的藥方。",
  },
  {
    id: "tr-4",
    difficulty: "master",
    spreadTitle: "三牌時間流（含逆位轉折）",
    context: "創作者詢問『籌備中的個人品牌轉型計畫發展如何？』",
    cards: [
      { cardId: "major-12", position: "過去" },
      { cardId: "wands-2", position: "現況", reversed: true },
      { cardId: "wands-8", position: "未來" },
    ],
    question: "從牌面的能量速度變化來看，最符合邏輯的敘事是什麼？",
    options: [
      "過去推進太快忽略風險控管，現在被迫徹底放棄海外擴張計畫，未來半年將進入完全停滯的沉澱期。",
      "過去一直保持高調曝光順勢獲利，現在只需要維持原本的商業模式，未來就會穩健且緩慢地微幅成長。",
      "過去因為缺乏資源被迫中斷轉型，現在終於拿到充足投資資金，未來可以完全依照舊藍圖按部就班。",
      "過去經歷一段懸置與視角重整，目前在藍圖規劃上仍猶豫不決，但一旦決定方向便會迎來高速推進。",
    ],
    correctIndex: 3,
    partialIndex: 0,
    partialNote: "你留意到了《權杖二逆位》的阻礙與放慢腳步，方向合理；只是後面接著速度極快的《權杖八》，代表停頓後其實會迎來推進轉機。",
    explanation: "《吊人》的等待蓄勢進入《權杖二逆位》的猶豫縮手，但後續是速度極快的《權杖八》——顯示真正卡關的是下決心，而非外在條件。",
  },
  {
    id: "tr-5",
    difficulty: "master",
    spreadTitle: "現況／阻礙／建議",
    context: "上班族猶豫『是否該向主管爭取升遷與調整薪資？』",
    cards: [
      { cardId: "pentacles-8", position: "現況" },
      { cardId: "cups-4", position: "阻礙" },
      { cardId: "pentacles-14", position: "建議" },
    ],
    question: "整合這三張牌的訊號，哪個策略建議最貼合牌意？",
    options: [
      "以數據化的實績與長期產值去談判，並跨出倦怠保守的心態，主動爭取應得的資源與管理話語權。",
      "先停下目前所有細節工作並抱怨待遇不公，藉此讓主管感受到情緒壓力而主動提高下一季的薪資。",
      "代表主管目前對你的專業產出並不滿意，建議暫時繼續默默耕耘一年，等對方主動開口再談條件。",
      "顯示這間公司已無法提供任何成長空間，與其花時間準備數據談判，不如直接裸辭尋找全新跑道。",
    ],
    correctIndex: 0,
    partialIndex: 2,
    partialNote: "你抓到了《聖杯四》現階段的觀望與保守心態，合理不算錯！但若連上《錢幣國王》在建議位的訊號，更能看出「主動整理數據談條件」的積極出口。",
    explanation: "《錢幣八》證明實力已紮實，真正的阻礙是《聖杯四》的消極提不起勁；《錢幣國王》建議用成熟的商業價值觀上桌談判。",
  },
  {
    id: "tr-6",
    difficulty: "advanced",
    spreadTitle: "三牌時間流（元素轉換）",
    context: "詢問『與這間新公司的合作提案能否順利落地？』",
    cards: [
      { cardId: "wands-1", position: "過去" },
      { cardId: "swords-2", position: "現況" },
      { cardId: "pentacles-4", position: "未來" },
    ],
    question: "這組『火 → 風 → 土』的牌面演變透露出什麼關鍵趨勢？",
    options: [
      "初期火花迅速升溫並立刻達成共識，目前團隊積極展開大規模宣傳，未來將迎來爆炸性的營收擴張。",
      "起初充滿熱情點子，現在陷入資訊不透明的觀望僵局，最終容易轉向保守控管預算而不願大步投資。",
      "過去曾因法務問題徹底破局，現在雙方已經重新簽下長期合約，未來不再需要擔心任何現金流風險。",
      "顯示這次合作從頭到尾都缺乏實質動機，雙方只是禮貌性交換名片，建議直接刪除此專案免得浪費。",
    ],
    correctIndex: 1,
    partialIndex: 3,
    partialNote: "你確實感受到《寶劍二》僵局帶來的停滯感，切入合理；不過前有《權杖一》的真實動機、後有《錢幣四》的保守控管，讀成「轉趨謹慎而非全無動機」會更貼近三牌全貌。",
    explanation: "能量從《權杖一》的熱烈點燃，經《寶劍二》的平衡觀望與不表態，冷卻成《錢幣四》的緊縮守成——需提前確認預算承諾。",
  },
  {
    id: "tr-7",
    difficulty: "master",
    spreadTitle: "過去／現況／建議（含兩張大牌）",
    context: "提問者經歷重大職涯轉換後，詢問『接下來半年的重心該放哪裡？』",
    cards: [
      { cardId: "major-16", position: "過去" },
      { cardId: "major-9", position: "現況" },
      { cardId: "pentacles-7", position: "建議" },
    ],
    question: "這組由兩張大牌領銜的三牌陣，最成熟的人生階段指引是什麼？",
    options: [
      "災難剛結束正是乘勝追擊的最佳時刻，建議立刻擴大槓桿並重啟所有中斷計畫以彌補先前的損失。",
      "代表外在變動還遠遠沒有結束，接下來半年必須完全切斷所有專業人脈，長期避世直到運勢好轉。",
      "劇烈變動後你正在向內重新釐清方向，現在適合先檢視既有耕耘的回報週期，耐心調整而非急著收割。",
      "顯示過去的結構其實不需要任何改變，只要把現有的計畫重新包裝上市，下個月就能見到顯著成果。",
    ],
    correctIndex: 2,
    partialIndex: 1,
    partialNote: "你精準捕捉了《隱者》需要退一步獨處沉澱的氛圍，不算錯！只是再結合《錢幣七》的建議，會發現不需要完全斷聯，而是邊評估邊調整長期節奏。",
    explanation: "《高塔》拆解舊框架後接《隱者》的獨處校準，最後以《錢幣七》收尾——提醒別急著追求短期暴利，先把長期根基評估清楚。",
  },
  {
    id: "tr-8",
    difficulty: "master",
    spreadTitle: "我方立場／對方立場／互動建議",
    context: "合夥人雙方對產品定價出現分歧，抽出一組關係對話三牌。",
    cards: [
      { cardId: "swords-14", position: "我方立場" },
      { cardId: "cups-13", position: "對方立場" },
      { cardId: "major-6", position: "互動建議" },
    ],
    question: "如何解讀兩張宮廷牌之間的張力與《戀人》在建議位的角色？",
    options: [
      "雙方其實擁有完全一致的決策邏輯，只要把定價交給財務部門獨立試算，就能避免任何情緒性討論。",
      "我方太過情緒化而對方過於冷血，建議暫時中止合作討論一段時間，等彼此冷靜下來再各自執行。",
      "顯示這場分歧源自外部市場競爭惡化，建議雙方立刻採取低價促銷策略，藉此快速搶占目標客群。",
      "你重視邏輯數據而對方重視感受認同，建議回歸『共同核心價值與選擇』的對話，才能找到雙贏共識。",
    ],
    correctIndex: 3,
    partialIndex: 1,
    partialNote: "你確實讀出了《寶劍國王》與《聖杯皇后》之間「冷熱頻道差異」，判斷合理！若再把建議位《戀人》的「共同核心價值對話」補上，就能從對立走向雙贏。",
    explanation: "《寶劍國王》（理性原則）遇上《聖杯皇后》（同理感受），語言頻道不同；《戀人》提醒先確認共同價值，再決定方案。",
  },
  {
    id: "tr-9",
    difficulty: "advanced",
    spreadTitle: "現況／隱藏因素／走向",
    context: "提問者詢問『目前看似平穩的副業，接下來會遇上什麼考驗？』",
    cards: [
      { cardId: "pentacles-9", position: "現況" },
      { cardId: "major-18", position: "隱藏因素" },
      { cardId: "swords-3", position: "走向提醒", reversed: true },
    ],
    question: "整合隱藏因素與逆位收尾牌，最精準的風險與轉機判讀為何？",
    options: [
      "表面獨立豐盛，但底層仍藏著資訊模糊與自我懷疑，只要誠實面對盲點就有機會逐步走出舊有傷痛。",
      "顯示副業目前的收入只是假象，暗中存在嚴重的合夥背叛危機，未來幾個月內必然遭受重大虧損。",
      "代表所有情緒困擾都已經徹底解決，未來不需要再檢視財務報表或合約細節，即可穩定維持高利潤。",
      "暗示當事人過度依賴家人金援，唯有徹底斷絕現有人脈與客戶關係，才能看清這個市場的真實需求。",
    ],
    correctIndex: 0,
    partialIndex: 1,
    partialNote: "你警覺到了隱藏位《月亮》的迷霧與不安，這個直覺不算錯！不過搭配《寶劍三逆位》看，重心比較偏向「揭開自我懷疑後逐步療癒」，而非絕對的外部背叛。",
    explanation: "《錢幣九》代表實力成熟獨立，《月亮》揭露尚未明朗的焦慮或資訊迷霧，《寶劍三逆位》則指出『正視後正在療癒釋放』。",
  },
  {
    id: "tr-10",
    difficulty: "master",
    spreadTitle: "三牌時間流（元素尊貴實戰）",
    context: "詢問『這場重要面試與轉職談判的關鍵變數？』",
    cards: [
      { cardId: "wands-12", position: "過去" },
      { cardId: "major-7", position: "現況" },
      { cardId: "swords-12", position: "未來" },
    ],
    question: "三張高度主動的牌並排出現時，進階解讀師會先給出什麼提醒？",
    options: [
      "整體推進節奏過於緩慢缺乏鬥志，建議在面試中刻意展現更強烈的企圖心與攻擊性來爭取注目。",
      "全盤動能極高且速度飛快，優勢是推進力驚人，但最需要防範急躁衝過頭、忽略細節與傾聽對方需求。",
      "代表三張牌彼此相互削弱抵銷，這場面試大概率會臨時延期或取消，短期內不必期待任何實質進展。",
      "顯示這次轉職完全由直覺與情緒主導，建議放慢步調轉向純粹的內在療癒，暫時擱置所有職涯規劃。",
    ],
    correctIndex: 1,
    partialIndex: 2,
    partialNote: "你注意到多張強烈牌面並列時的張力，切入不算錯；但在元素尊貴中火（權杖騎士）與風（寶劍騎士）其實相互助燃，重點是「控制煞車與傾聽」而非彼此抵銷。",
    explanation: "《權杖騎士》（火）×《戰車》（雙向駕馭）×《寶劍騎士》（風）是火風助燃的極速組合，成敗關鍵不在速度，而在『煞車與校準』。",
  },
  {
    id: "tr-11",
    difficulty: "master",
    spreadTitle: "舊緣評估（過往／現況／建議）",
    context: "提問者剛與前任恢復聯繫，詢問『這段關係是否值得重新投入？』",
    cards: [
      { cardId: "cups-6", position: "過往記憶" },
      { cardId: "swords-5", position: "現況張力" },
      { cardId: "major-11", position: "行動建議" },
    ],
    question: "結合三張牌的脈絡，最清醒務實的關係建議是哪一項？",
    options: [
      "雙方過去的美好回憶已足以保證復合順利，無須重提舊帳",
      "懷舊雖暖，但舊有輸贏未解，宜先釐清對等責任",
      "顯示對方已徹底放下過去並準備求婚，建議立刻答應同居安排",
      "代表這段聯繫純屬工作人脈往來，完全不涉及任何情感牽絆",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你感應到了《聖杯六》溫暖懷舊的牽引力，不算錯；但中間卡著《寶劍五》未解的輸贏拉扯，搭配建議位《正義》需要先談清楚對等界線。",
    explanation: "《聖杯六》帶來熟悉與懷舊濾鏡，《寶劍五》卻揭露昔日爭輸贏的心結尚未真正化解；《正義》在建議位要求用客觀事實與對等承諾作評估。",
  },
  {
    id: "tr-12",
    difficulty: "master",
    spreadTitle: "決策二選一（方案甲／方案乙／關鍵提醒）",
    context: "工程師猶豫要『留在原公司升資深（甲）』還是『加入早期新創（乙）』。",
    cards: [
      { cardId: "pentacles-4", position: "方案甲（留任）" },
      { cardId: "major-0", position: "方案乙（新創）" },
      { cardId: "pentacles-7", position: "關鍵提醒" },
    ],
    question: "這組二選一三牌陣如何幫提問者看清兩個選項的本質與取捨重點？",
    options: [
      "留任安穩受限、新創自由有風險，宜看長期回報",
      "兩邊的薪資結構與風險係數幾乎相同，隨便抽籤決定即可不用比較",
      "顯示原公司即將倒閉裁員，唯一出路就是明天立刻簽約加入新創",
      "代表提問者目前不適合從事科技業，應全面轉行投入藝術創作領域",
    ],
    correctIndex: 0,
    partialIndex: 2,
    partialNote: "你察覺到《星幣四》停滯守成的侷限感，切入合理；不過《愚者》同時伴隨未知風險，加上《星幣七》提醒的是按長期回報週期理性權衡。",
    explanation: "《星幣四》呈現安全卻略顯封閉的守成，《愚者》展現高彈性與未知風險，《星幣七》則把焦點拉回『未來一到兩年的實質複利與耐心檢視』。",
  },
  {
    id: "tr-13",
    difficulty: "advanced",
    spreadTitle: "財務健檢（現況／風險／解方）",
    context: "自由工作者詢問『接下來半年該如何穩健管理現金流與投資？』",
    cards: [
      { cardId: "pentacles-9", position: "財務現況" },
      { cardId: "cups-7", position: "潛在風險" },
      { cardId: "pentacles-14", position: "穩健解方" },
    ],
    question: "三張牌合讀時，對當事人最具體的理財與資產配置提醒是什麼？",
    options: [
      "目前財務基礎其實已經陷入負債，必須立刻變賣所有長期資產",
      "現況基礎獨立良好，但需防範受誘人空想分散，回歸紀律配置",
      "建議把全部存款押注在單一高波動新題材，藉此快速翻倍獲利",
      "顯示今年完全不需要做預算記錄，只要順著直覺消費就能聚財",
    ],
    correctIndex: 1,
    partialIndex: 2,
    partialNote: "你注意到了《聖杯七》帶來的高誘惑選項，直覺不算錯；但它在『風險位』正是在警示分散與泡沫，建議位《星幣國王》強調的是紀律與穩健配置。",
    explanation: "《星幣九》肯定獨立創收能力，《聖杯七》在風險位警示過度分散或被華麗話術吸引，《星幣國王》則以成熟穩健的風險控管收尾。",
  },
  {
    id: "tr-14",
    difficulty: "master",
    spreadTitle: "陰影整合（表層情緒／底層恐懼／轉化力量）",
    context: "提問者近期在職場頻繁自我懷疑，抽出一組心理覺察三牌。",
    cards: [
      { cardId: "swords-9", position: "表層情緒" },
      { cardId: "major-15", position: "底層恐懼" },
      { cardId: "major-8", position: "轉化力量" },
    ],
    question: "將這三張牌視為一套心理動態，最精準的內在整合解讀為何？",
    options: [
      "焦慮源於對評價的執著，宜溫柔堅定自我承接",
      "代表職場中確實存在針對你的集體排擠，建議立刻切斷所有同事互動",
      "顯示這只是單純體力疲勞，只要連續請假兩天補眠就能徹底根治焦慮",
      "象徵你必須用更嚴厲的自我要求與高壓鞭策，才能壓制內心的恐懼",
    ],
    correctIndex: 0,
    partialIndex: 3,
    partialNote: "你看見了《力量》需要穩定掌控內在野獸的一面，方向合理；但《力量》靠的是溫柔慈悲與耐心馴服，而不是更嚴厲的高壓鞭策。",
    explanation: "《寶劍九》是表層的反芻失眠，《惡魔》揭露底層對失控或不被認可的執著鎖鏈，《力量》則邀請當事人以溫柔而堅定的自我接納鬆開恐懼。",
  },

];

export interface DynamicCardQuizItem {
  target: TarotCardDef;
  options: TarotCardDef[];
  prompt: string;
  hint: string;
  isReversedMode: boolean;
}

/**
 * Builds difficulty-aware card questions.
 * In `advanced` / `master`, distractors deliberately share the SAME suit or SAME number
 * so learners cannot rely on suit color or guesswork.
 */
export function buildDynamicCardQuestion(
  mode: "visual" | "reversed",
  poolCards: TarotCardDef[],
  seed: number,
  difficulty: AcademyDifficulty,
  forcedCardId?: string
): DynamicCardQuizItem {
  const len = poolCards.length;
  const target =
    (forcedCardId && poolCards.find((c) => c.id === forcedCardId)) ||
    poolCards[(seed * 17 + 5) % len];

  const used = new Set([target.id]);
  const distractors: TarotCardDef[] = [];

  // High-confusion candidate pool for advanced / master tiers
  if (difficulty !== "standard") {
    const similar = poolCards.filter(
      (c) =>
        c.id !== target.id &&
        (c.suit === target.suit ||
          (target.suit !== "major" && c.number === target.number) ||
          c.element === target.element)
    );
    const simLen = similar.length;
    if (simLen > 0) {
      for (let i = 0; i < simLen && distractors.length < 3; i++) {
        const cand = similar[(seed * 11 + i * 5 + 3) % simLen];
        if (!used.has(cand.id)) {
          used.add(cand.id);
          distractors.push(cand);
        }
      }
    }
  }

  // Fill any remaining slots deterministically
  const targetIdx = Math.max(0, poolCards.findIndex((c) => c.id === target.id));
  for (const step of [7, 13, 19, 23, 31, 37, 43]) {
    if (distractors.length >= 3) break;
    const cand = poolCards[(targetIdx + step) % len];
    if (!used.has(cand.id)) {
      used.add(cand.id);
      distractors.push(cand);
    }
  }

  const options = [target, ...distractors].sort((a, b) =>
    a.id.localeCompare(b.id)
  );

  if (mode === "reversed") {
    const revKeys = target.reversedKeywords.slice(0, 3).join("、");
    return {
      target,
      options,
      isReversedMode: true,
      prompt: `當牌面出現「逆位」時，哪一張牌的核心提醒為「${revKeys}」？`,
      hint: `逆位解析：${target.reversedMeaning}`,
    };
  }

  return {
    target,
    options,
    isReversedMode: false,
    prompt:
      difficulty === "master"
        ? "大師盲測：不看任何提示，僅從 1909 偉特構圖辨識這張牌的名稱"
        : "觀察 1909 偉特牌面構圖與象徵細節，選出正確的牌名",
    hint: `${target.suitLabel} · ${target.element}元素 · 正位核心：${target.uprightMeaning}`,
  };
}

/**
 * 12 curated "Spot the Misreading" (找碴避坑) questions inspired by open-source
 * Rider-Waite trainers & julianduque/tarot-arcana inference-guard principles.
 * Strict psychometric length balance: correct answer (the flawed statement) is NOT longest.
 */
export const ACADEMY_INTRUDER_BANK: AcademyMasteryQuestion[] = [
  {
    id: "in-1",
    difficulty: "master",
    category: "元素尊貴邊界",
    cardId: "cups-2",
    contextBox: "三牌關係牌陣：左《權杖三》（火） × 中《聖杯二》（水・核心現況） × 右《權杖六》（火）。",
    question: "以下四句解讀中，哪一句犯了「過度依賴元素尊貴」的解牌誤區？",
    options: [
      "兩側火元素較旺，提醒雙方互動節奏偏快，建議多留時間傾聽彼此真實感受",
      "核心牌《聖杯二》本身仍代表對等好感與合作意願，只是行動步調需要磨合",
      "因為水被雙火包夾相剋，所以直接判定《聖杯二》完全失效、關係註定破裂",
      "可先以《聖杯二》的雙向尊重為主軸，再把左右火元素當作節奏快慢的輔助校準",
    ],
    correctIndex: 2,
    explanation:
      "元素尊貴只是第四順位的輔助觀察（用來判讀流暢度與阻力），絕不能單憑左右元素相剋就推翻核心牌《聖杯二》的原典牌義與牌位角色。",
  },
  {
    id: "in-2",
    difficulty: "master",
    category: "元素尊貴邊界",
    cardId: "swords-3",
    contextBox: "情感檢視：左《權杖王牌》（火） × 中《寶劍三》（風・當下核心） × 右《權杖四》（火）。",
    question: "這組牌中火與風屬友善元素，以下哪一句解讀屬於明顯偏差？",
    options: [
      "《寶劍三》正位仍直指需要誠實面對的心痛或言語傷口，不能因友善元素而略過",
      "左右火元素友善，因此《寶劍三》立刻轉成純粹甜蜜喜悅、完全沒有傷痛課題",
      "火與風並鄰代表情緒與念頭傳遞很快，若先真誠攤開誤會，修復速度也會較明快",
      "實戰應先對齊《寶劍三》的痛點與位置語境，再參考左右火元素評估推進動能",
    ],
    correctIndex: 1,
    explanation:
      "元素友善只代表「能量流動順暢、表達迅速」，絕不會把《寶劍三》的心碎事實洗白成純粹喜悅；主牌本身的圖像與牌義永遠優先於元素尊貴。",
  },
  {
    id: "in-3",
    difficulty: "advanced",
    category: "逆位迷思",
    cardId: "major-19",
    reversed: true,
    contextBox: "專案進度詢問，於「近期成果」位抽到《太陽》逆位。",
    question: "下列四個解讀裡，哪一個落入了「逆位一律等於壞事」的初學誤區？",
    options: [
      "成果仍偏正向，但喜悅感或完成度可能略打折扣，需要留意收尾細節",
      "可能因為先前尚未放下自我懷疑（前位《月亮》課題），導致光芒暫被雲層遮擋",
      "太陽一逆位就直接反轉成徹底失敗與長期低潮，完全失去任何正向動能",
      "可檢視是否過度期待外界掌聲，把焦點拉回踏實呈現就能逐步轉正",
    ],
    correctIndex: 2,
    explanation:
      "依據逆位九式，相反義是最應謹慎少用的手法。《太陽》逆位多屬「程度微調」或「前位《月亮》未解」，幾乎不會反轉成徹底絕望。",
  },
  {
    id: "in-4",
    difficulty: "advanced",
    category: "牌位語境",
    cardId: "major-19",
    contextBox: "職涯診斷牌陣中，《太陽》正位恰好落在「主要阻礙／盲點」位置。",
    question: "針對這張落在阻礙位的《太陽》，哪一句詮釋忽略了牌陣位置角色？",
    options: [
      "可能代表當事人過度樂觀、低估執行難度，或忽略隱藏在光鮮表象下的細節",
      "太陽是牌組裡最亮眼的正向牌，所以落在阻礙位就代表此案完全沒有任何阻礙",
      "也可能反映過於在意舞台表現與他人肯定，反而讓真正該處理的務實問題失焦",
      "建議在保持熱情的同時補上風險檢核表，讓自信建立在具體數據而非單純直覺",
    ],
    correctIndex: 1,
    explanation:
      "「提問語境 × 牌位角色」是解牌第一順位。任何正向大牌落在阻礙位，都代表該能量的過度、盲點或錯置，而非「沒有阻礙」。",
  },
  {
    id: "in-5",
    difficulty: "advanced",
    category: "諮詢倫理",
    cardId: "major-13",
    contextBox: "當事人詢問家人健康與近期生活調整，抽到《死神》正位。",
    question: "下列哪一句回應嚴重違反塔羅諮詢倫理與原典精神？",
    options: [
      "《死神》象徵舊生活作息或慣性必須徹底告別，讓新的健康節律有機會展開",
      "塔羅不提供醫療診斷，若有身體不適務必先諮詢專業醫師並配合正規檢查",
      "抽到死神代表近期必有嚴重病變或壽命危機，必須立刻準備面對最壞結果",
      "可把這張牌視為生活習慣重整的轉捩點，溫和陪伴家人逐步建立新日常",
    ],
    correctIndex: 2,
    explanation:
      "《死神》在 1910 偉特原典代表階段結束與重生轉化，絕不可用來做醫療診斷、壽命預言或製造恐慌。",
  },
  {
    id: "in-6",
    difficulty: "master",
    category: "宮廷牌觀念",
    cardId: "wands-13",
    contextBox: "一位男性創業者詢問「目前該如何帶動團隊士氣」，在建議位抽到《權杖皇后》。",
    question: "以下哪一種對《權杖皇后》的解讀屬於僵化的刻板誤區？",
    options: [
      "建議發揮「火中之水」的自信與溫暖魅力，用真誠鼓勵而非高壓命令凝聚團隊",
      "提醒先穩住自身對願景的篤定感，自然就能帶動周圍夥伴的投入熱情",
      "因為抽到皇后牌，所以這件事一定是一位女性主管主導，與提問者本人態度無關",
      "宮廷牌不分生理性別，落在建議位時優先解讀為提問者當下值得展現的領導氣質",
    ],
    correctIndex: 2,
    explanation:
      "16 張宮廷牌代表四階能量與雙重元素特質，不分性別；特別落在「自我建議位」時，優先看作提問者應啟動的內在狀態。",
  },
  {
    id: "in-7",
    difficulty: "advanced",
    category: "圖像細節",
    cardId: "major-15",
    contextBox: "個案詢問「這份令我疲憊卻薪水不錯的工作」，現況抽到《惡魔》正位。",
    question: "對照 1909 偉特《惡魔》牌面構圖，哪一句解讀忽略了關鍵視覺線索？",
    options: [
      "畫面中兩人頸上的鎖鏈其實寬鬆可自行取下，提醒當事人仍保有主動選擇權",
      "指出目前可能被金錢安全感或慣性依賴綁住，需要先誠實看見自己真正在乎的代價",
      "代表提問者完全被外力牢牢控制、毫無掙脫空間，只能被動等待外界奇蹟救援",
      "可評估如何在維持基本財務底線的前提下，逐步替自己建立第二選項與界線",
    ],
    correctIndex: 2,
    explanation:
      "Pamela Colman Smith 特意將《惡魔》牌中套在兩人脖子上的鎖鏈畫得寬鬆可脫落，核心訊息正是「看清自我束縛並重拾選擇權」。",
  },
  {
    id: "in-8",
    difficulty: "advanced",
    category: "元素缺位",
    cardId: "pentacles-1",
    contextBox: "五張轉職評估牌陣中，完全沒有出現任何錢幣（土元素）牌卡。",
    question: "對於「牌陣缺土」這個線索，哪一句解讀過於武斷失真？",
    options: [
      "提醒目前討論偏重想法與感受，尚未把薪資底線、存款緩衝與時間表具體落實",
      "元素缺位反映當下容易忽略的盲點，只要刻意補足財務試算就能提升穩健度",
      "完全沒抽到錢幣牌代表這次轉職肯定會嚴重虧損破產、永遠無法累積財富",
      "可搭配其他牌位先看核心動機，再用實際預算清單把抽象計畫轉成落地步驟",
    ],
    correctIndex: 2,
    explanation:
      "元素缺位指出的是「此刻尚未被照顧到的面向或盲點」，是用來補位的提醒，絕非宿命式的失敗判決。",
  },
  {
    id: "in-9",
    difficulty: "master",
    category: "視線與脈絡",
    cardId: "cups-5",
    contextBox: "三牌並排：左《寶劍九》（焦慮） × 中《聖杯五》（失落） × 右《聖杯王牌》（新機）。",
    question: "觀察 1909 偉特《聖杯五》人物朝向與三牌脈絡，哪一句解讀最有偏差？",
    options: [
      "《聖杯五》人物低頭面向左側倒下的三杯，呼應仍沉浸在左牌《寶劍九》的懊悔裡",
      "背後兩座直立聖杯正銜接右側《聖杯王牌》，顯示只要願意轉身就有新滋養可接住",
      "只要把三張牌的單字背出來各自講完就好，完全不需要理會人物看哪邊或前後順序",
      "整合解讀可先同理過去的失落，再溫和引導把注意力轉向眼前仍存在的新機會",
    ],
    correctIndex: 2,
    explanation:
      "把牌拆開背單字卻忽略人物視線方向與三牌敘事順序，會錯過《聖杯五》「背對新機、緊盯舊痛」最動人的視覺故事。",
  },
  {
    id: "in-10",
    difficulty: "advanced",
    category: "提問邊界",
    cardId: "swords-7",
    contextBox: "提問者急切地問：「請幫我算我前任下個月會不會和現任分手？」",
    question: "面對這類提問，專業且負責任的解牌引導中，哪一句做法不恰當？",
    options: [
      "溫和說明塔羅最適合用來照見自己的狀態與選擇，而非窺探無關第三方的隱私",
      "協助將問題改寫為「我在這段過往關係裡還有什麼未放下的情緒與成長方向」",
      "直接開牌斷言對方下個月必定分手並給出精確日期，滿足提問者的窺探期待",
      "先把焦點拉回當事人自身可掌控的生活重心，再選擇合適牌陣進行自我覺察",
    ],
    correctIndex: 2,
    explanation:
      "協助改寫「以我為主詞」的提問是專業解牌的第一步；迎合窺探第三方並做宿命斷言，只會加深焦慮與依賴。",
  },
  {
    id: "in-11",
    difficulty: "master",
    category: "逆位九式",
    cardId: "swords-8",
    reversed: true,
    contextBox: "個案長期不敢表達職場界線，在「未來一個月轉變」位抽到《寶劍八》逆位。",
    question: "結合逆位九式第 05 式「時間點與靜態牌鬆動」，哪一句判讀顯然誤解了牌意？",
    options: [
      "靜態受困小牌逆位常代表停滯即將鬆動，當事人正準備解開自我設限開始行動",
      "顯示過去那些讓自己動彈不得的擔憂正在減弱，適合從一次小範圍的清楚溝通起步",
      "寶劍八原本就受困，逆位只會代表束縛加倍收緊、完全不可能踏出任何一步",
      "可搭配周圍牌位確認推動鬆動的契機，鼓勵把腦中的顧慮轉化為具體表達",
    ],
    correctIndex: 2,
    explanation:
      "《寶劍八》《聖杯四》《寶劍四》《錢幣七》等靜態等待／受困小牌在逆位時，往往釋放「準備離開僵局、開始解凍行動」的訊號。",
  },
  {
    id: "in-12",
    difficulty: "master",
    category: "確認偏誤",
    cardId: "major-16",
    contextBox: "三牌時間流：過去《錢幣四》 × 現況《高塔》 × 未來《星星》。",
    question: "面對這組變化鮮明的三牌陣，哪一句解讀落入了「選擇性忽略」的偏誤？",
    options: [
      "過去《錢幣四》過度抓緊舊框架，現況《高塔》打破僵局，讓未來《星星》迎來澄明希望",
      "正視當下變動的陣痛，同時看見這場重組正是通往更真實、輕盈狀態的必經橋樑",
      "故意略過中間《高塔》的結構重整，只告訴個案一切會平順無痛地直接跳到《星星》",
      "建議主動檢視哪些過時執著可以提前鬆手，讓現況轉折走得更穩健而不被動受驚",
    ],
    correctIndex: 2,
    explanation:
      "只挑好聽的《星星》報喜卻刻意跳過現況《高塔》的真實課題，屬於典型的確認偏誤，會讓當事人錯失提前調整的準備窗口。",
  },
];

export interface SprintExamQuestion {
  uid: string;
  badge: string;
  cardId: string;
  cardReversed?: boolean;
  cardBId?: string;
  cardBReversed?: boolean;
  hideCardImage?: boolean;
  contextBox?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

/** Generates a 10-question mixed mastery exam spanning all 8 certification dimensions */
export function buildSprintExam(seed: number): SprintExamQuestion[] {
  const out: SprintExamQuestion[] = [];
  const shift = Math.abs(seed * 3);

  // 1 Visual Master blind-ID question
  {
    const q = buildDynamicCardQuestion("visual", TAROT_78_DECK, seed + 1, "master");
    out.push({
      uid: "sp-vis-0",
      badge: "盲牌辨識",
      cardId: q.target.id,
      prompt: q.prompt,
      options: q.options.map((o) => `${o.name}（${o.nameEn}）`),
      correctIndex: q.options.findIndex((o) => o.id === q.target.id),
      explanation: q.hint,
    });
  }

  // 1 Reversed nuance question
  {
    const q = buildDynamicCardQuestion("reversed", TAROT_78_DECK, seed + 4, "advanced");
    out.push({
      uid: "sp-rev-0",
      badge: "逆位辨析",
      cardId: q.target.id,
      cardReversed: true,
      hideCardImage: true,
      prompt: q.prompt,
      options: q.options.map((o) => `${o.name}（${o.suitLabel} · ${o.roman}）`),
      correctIndex: q.options.findIndex((o) => o.id === q.target.id),
      explanation: q.hint,
    });
  }

  // 2 Dual-card combo questions (shuffled options)
  for (let i = 0; i < 2; i++) {
    const cb = ACADEMY_COMBO_BANK[(shift + i * 3) % ACADEMY_COMBO_BANK.length];
    const sh = shuffleOptionsDeterministic(cb.options, cb.correctIndex, seed * 17 + i * 7 + 3);
    out.push({
      uid: `sp-cb-${i}`,
      badge: "雙牌組合",
      cardId: cb.cardAId,
      cardReversed: cb.cardAReversed,
      cardBId: cb.cardBId,
      cardBReversed: cb.cardBReversed,
      contextBox: cb.spreadContext,
      prompt: cb.question,
      options: sh.options,
      correctIndex: sh.correctIndex,
      explanation: cb.explanation,
    });
  }

  // 2 Scenario questions (shuffled options)
  for (let i = 0; i < 2; i++) {
    const sc = ACADEMY_SCENARIO_BANK[(shift + i * 5) % ACADEMY_SCENARIO_BANK.length];
    const sh = shuffleOptionsDeterministic(sc.options, sc.correctIndex, seed * 13 + i * 11 + 5);
    out.push({
      uid: `sp-sc-${i}`,
      badge: `實戰・${sc.category}`,
      cardId: sc.cardId,
      cardReversed: sc.reversed,
      contextBox: sc.scenario,
      prompt: sc.question,
      options: sh.options,
      correctIndex: sh.correctIndex,
      explanation: sc.explanation,
    });
  }

  // 1 Symbolism / Astrology / Kabbalah question
  {
    const sy = ACADEMY_SYMBOL_BANK[shift % ACADEMY_SYMBOL_BANK.length];
    const sh = shuffleOptionsDeterministic(sy.options, sy.correctIndex, seed * 19 + 7);
    out.push({
      uid: "sp-sy-0",
      badge: sy.category,
      cardId: sy.cardId,
      prompt: sy.question,
      options: sh.options,
      correctIndex: sh.correctIndex,
      explanation: sy.explanation,
    });
  }

  // 1 Spread Position & Elemental Dignity question
  {
    const pos = ACADEMY_POSITION_BANK[shift % ACADEMY_POSITION_BANK.length];
    const sh = shuffleOptionsDeterministic(pos.options, pos.correctIndex, seed * 23 + 9);
    out.push({
      uid: "sp-pos-0",
      badge: pos.category,
      cardId: pos.cardId,
      cardReversed: pos.reversed,
      contextBox: pos.contextBox,
      prompt: pos.question,
      options: sh.options,
      correctIndex: sh.correctIndex,
      explanation: pos.explanation,
    });
  }

  // 1 Court Card Archetype question
  {
    const ct = ACADEMY_COURT_BANK[shift % ACADEMY_COURT_BANK.length];
    const sh = shuffleOptionsDeterministic(ct.options, ct.correctIndex, seed * 29 + 11);
    out.push({
      uid: "sp-ct-0",
      badge: ct.category,
      cardId: ct.cardId,
      cardReversed: ct.reversed,
      contextBox: ct.contextBox,
      prompt: ct.question,
      options: sh.options,
      correctIndex: sh.correctIndex,
      explanation: ct.explanation,
    });
  }

  // 1 Spot-the-Misreading (找碴避坑) question
  {
    const intr = ACADEMY_INTRUDER_BANK[shift % ACADEMY_INTRUDER_BANK.length];
    const sh = shuffleOptionsDeterministic(intr.options, intr.correctIndex, seed * 31 + 13);
    out.push({
      uid: "sp-in-0",
      badge: `避坑・${intr.category}`,
      cardId: intr.cardId,
      cardReversed: intr.reversed,
      contextBox: intr.contextBox,
      prompt: intr.question,
      options: sh.options,
      correctIndex: sh.correctIndex,
      explanation: intr.explanation,
    });
  }

  return out.slice(0, 10);
}
