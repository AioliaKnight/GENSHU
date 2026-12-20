import { TAROT_78_DECK, type TarotCardDef } from "./index";

export type AcademyQuizMode =
  | "visual"
  | "reversed"
  | "combo"
  | "scenario"
  | "symbol"
  | "position"
  | "court"
  | "lightning"
  | "sprint";

export type AcademyDifficulty = "standard" | "advanced" | "master";

export interface AcademyScenarioQuestion {
  id: string;
  difficulty: "advanced" | "master";
  category: string;
  scenario: string;
  cardId: string;
  reversed: boolean;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyComboQuestion {
  id: string;
  difficulty: "advanced" | "master";
  spreadContext: string;
  cardAId: string;
  cardAReversed?: boolean;
  cardBId: string;
  cardBReversed?: boolean;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademyMasteryQuestion {
  id: string;
  difficulty: "advanced" | "master";
  category: string;
  cardId: string;
  reversed?: boolean;
  contextBox?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AcademySymbolQuestion {
  id: string;
  difficulty: "advanced" | "master";
  category: "圖像象徵" | "星象對應" | "卡巴拉與數字";
  cardId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const MINOR_NUMEROLOGY_GUIDE: Array<{
  num: string;
  title: string;
  essence: string;
}> = [
  { num: "Ace", title: "種子與起點", essence: "純粹元素能量初次湧現，象徵新契機與靈感火花。" },
  { num: "II", title: "平衡與抉擇", essence: "二元互動、對等連結，或站在十字路口的權衡。" },
  { num: "III", title: "擴展與初成", essence: "能量向外生長，合作成形、初見成果或情緒外溢。" },
  { num: "IV", title: "穩固與停駐", essence: "建立秩序與安全邊界，也可能陷入安逸或停滯。" },
  { num: "V", title: "張力與考驗", essence: "打破舒適圈的摩擦、失落或競爭，逼出真正成長。" },
  { num: "VI", title: "調和與流動", essence: "歷經考驗後的修復、互惠、回憶或階段性勝利。" },
  { num: "VII", title: "覺察與策略", essence: "向內檢視動機、測試界線，需要智慧而非蠻力。" },
  { num: "VIII", title: "專注與推進", essence: "力量集中、技藝精進、快速流動或看見自設枷鎖。" },
  { num: "IX", title: "成熟與獨處", essence: "接近圓滿前的最後沉澱，收穫個人豐盛或直面焦慮。" },
  { num: "X", title: "圓滿與轉化", essence: "週期抵達極致——可能是豐收圓滿，也可能是卸下重擔的終點。" },
];

export const COURT_ROLES_GUIDE: Array<{
  rank: string;
  role: string;
  energy: string;
}> = [
  { rank: "侍者 Page", role: "學習者與訊息", energy: "好奇心、新消息、剛起步的探索態度。" },
  { rank: "騎士 Knight", role: "行動者與推進", energy: "全速投入、追求目標、帶著鮮明個性的移動力。" },
  { rank: "皇后 Queen", role: "滋養者與內在掌握", energy: "成熟包容、直覺感知、由內而外自然散發的影響力。" },
  { rank: "國王 King", role: "掌舵者與現實架構", energy: "高度自律、決策承擔、將元素落實為穩定秩序的能力。" },
];

export const ELEMENT_SYNERGY_GUIDE: Array<{
  pair: string;
  dynamic: string;
  readingTip: string;
}> = [
  {
    pair: "火（權杖）× 風（寶劍）",
    dynamic: "相互助燃・加速推進",
    readingTip: "點子與行動力兼具，適合衝刺與決策，但要留意過快忽略細節。",
  },
  {
    pair: "水（聖杯）× 土（錢幣）",
    dynamic: "彼此滋養・穩健落地",
    readingTip: "情感與現實能相互支持，適合經營長期關係、財務與生活節奏。",
  },
  {
    pair: "火（權杖）× 水（聖杯）",
    dynamic: "冷熱拉扯・情緒蒸騰",
    readingTip: "想行動卻被感受牽絆，或過度熱情嚇到對方；先安撫情緒再推進。",
  },
  {
    pair: "風（寶劍）× 土（錢幣）",
    dynamic: "理想與現實的校準",
    readingTip: "想法很多但落地較慢，建議把抽象計畫拆成今天就能做的一小步。",
  },
];

/** 16 curated high-difficulty scenario questions with plausible distractors */
export const ACADEMY_SCENARIO_BANK: AcademyScenarioQuestion[] = [
  {
    id: "sc-1",
    difficulty: "advanced",
    category: "事業抉擇",
    scenario: "一位個案詢問「該不該離職創業」，在『當下心態』抽到《愚者》逆位。",
    cardId: "major-0",
    reversed: true,
    question: "在四個看似合理的解讀中，哪一項最符合《愚者》逆位的核心本質？",
    options: [
      "反映出資源與人脈已完全枯竭，建議至少延後三年再考慮創業",
      "提示在跨出大步前，可能偏向輕率忽略風險底線，或反過來因過度恐懼未知而原地躊躇",
      "表示目前職場的既有架構太過僵化，應立刻果斷切斷所有舊關係",
      "象徵直覺與潛意識高度敏銳，應完全憑靈感行事不必做財務試算",
    ],
    correctIndex: 1,
    explanation:
      "《愚者》逆位常呈現兩個極端：過於衝動缺乏安全網，或因害怕跌倒而不敢起跑。解牌重點不是禁止行動，而是先補齊基本風險評估再出發。",
  },
  {
    id: "sc-2",
    difficulty: "advanced",
    category: "關係盲點",
    scenario: "在關係牌陣的『互動盲點』位置，抽到《寶劍三》正位。",
    cardId: "swords-3",
    reversed: false,
    question: "若個案表示「我們平常很少吵架，相處還算客氣」，這張牌最精準的切入點是？",
    options: [
      "說明雙方其實沒有感情問題，只是外界流言干擾了安全感",
      "指出客氣底下存在未說開的失望或舊傷，刻意迴避刺痛話題反而讓隔閡加深",
      "代表其中一方已經徹底放下過去，準備好進入完全無壓力的關係",
      "顯示兩人思維高度一致，適合共同簽署長期財務或置產計畫",
    ],
    correctIndex: 1,
    explanation:
      "《寶劍三》是風元素的清醒刺痛。表面「不吵架」常伴隨冷處理與壓抑，出現在盲點位正是提醒把真實感受攤開來談，才有機會止痛修復。",
  },
  {
    id: "sc-3",
    difficulty: "advanced",
    category: "職涯卡關",
    scenario: "詢問專案進度停滯不前的原因，在『突破建議』位抽到《吊人》正位。",
    cardId: "major-12",
    reversed: false,
    question: "這張牌給出的策略與《戰車》或《權杖八》截然不同，其核心在於？",
    options: [
      "縮減休息時間並加倍投入執行，直到外在阻力被迫讓步",
      "暫停慣性衝刺，刻意從相反視角重新檢視前提假設，並接受階段性的主動讓步",
      "將專案全權交由外包團隊處理，自己完全抽離決策現場",
      "透過更強硬的談判姿態，要求合作夥伴配合原本的時間表",
    ],
    correctIndex: 1,
    explanation:
      "《吊人》頭頂的光環象徵「在懸置中獲得洞見」。卡關時越硬推越消耗，主動放慢並倒轉視角，才能看見原本被忽略的結構解法。",
  },
  {
    id: "sc-4",
    difficulty: "advanced",
    category: "財務累積",
    scenario: "詢問下半年收入成長的關鍵做法，抽到《錢幣八》正位。",
    cardId: "pentacles-8",
    reversed: false,
    question: "《錢幣八》與《錢幣三》都與工作有關，但《錢幣八》在此特別強調哪一點？",
    options: [
      "強調跨部門團隊協作與向上管理，透過人脈曝光快速晉升",
      "強調單一核心技藝的刻意練習與反覆打磨，靠紮實交付累積複利口碑",
      "強調分散投資高波動標的，趁市場轉折一次拉高資產水位",
      "強調縮減所有日常支出，將資金完全鎖在定存帳戶不動用",
    ],
    correctIndex: 1,
    explanation:
      "《錢幣三》側重團隊分工與專業認證；《錢幣八》則是獨坐長凳雕琢星幣的匠人，強調專注、重複精進與作品本身累積的長期價值。",
  },
  {
    id: "sc-5",
    difficulty: "master",
    category: "逆位轉化",
    scenario: "個案問「這段耗損我很久的執念，接下來有機會放下嗎？」，在『未來趨勢』抽到《寶劍九》逆位。",
    cardId: "swords-9",
    reversed: true,
    question: "在『未來趨勢』位置出現逆位《寶劍九》，最細膩且具建設性的詮釋是？",
    options: [
      "代表焦慮會從顯性轉為更深層的失眠與自我懷疑，短期內難以紓解",
      "顯示最黑暗的腦內風暴正開始鬆動，只要願意把抽象擔憂具象化或尋求傾訴，就能逐步走出內耗",
      "說明這件事本身並無任何客觀風險，全是個人多心所致",
      "表示外在環境會突然替你解決所有難題，無需任何心理調適",
    ],
    correctIndex: 1,
    explanation:
      "在負面張力極強的小牌（如《寶劍九》、《寶劍十》）中，逆位常呈現「最谷底已過、黎明將至」的釋放訊號，但仍需要透過書寫或對話讓陰影見光。",
  },
  {
    id: "sc-6",
    difficulty: "master",
    category: "宮廷人物",
    scenario: "在職場人際牌陣中，代表主管對你的態度的位置出現《寶劍國王》正位。",
    cardId: "swords-14",
    reversed: false,
    question: "面對《寶劍國王》型態的主管，最有效的溝通與提案策略是？",
    options: [
      "以感性故事與個人辛苦歷程打動對方，爭取情感上的同理支持",
      "保持語氣冷靜專業，用清晰邏輯、數據與利弊對照直接切入重點",
      "先透過私下聚餐建立交情，避免在會議上提出具體數字與界線",
      "採取開放式即興發揮，讓主管現場自由決定專案方向",
    ],
    correctIndex: 1,
    explanation:
      "《寶劍國王》是風元素之土／理性掌舵者，看重客觀標準、清晰思辨與誠實透明。情緒化訴求反而會失焦，結構化論證最能贏得其信任。",
  },
  {
    id: "sc-7",
    difficulty: "master",
    category: "關係真相",
    scenario: "詢問曖昧對象的真實心意，抽到《聖杯七》正位。",
    cardId: "cups-7",
    reversed: false,
    question: "《聖杯七》出現在「對方心態」位時，最容易被初學者誤判的是什麼？",
    options: [
      "容易誤以為對方已經認定你是唯一人選，其實對方目前選項過多或停留在浪漫幻想中，尚未落地承諾",
      "容易誤以為對方完全沒有好感，其實對方正秘密籌備求婚計畫",
      "容易誤以為對方重視物質條件，其實對方只在乎精神共鳴",
      "容易誤以為關係會迅速升溫，其實雙方即將因距離分開",
    ],
    correctIndex: 0,
    explanation:
      "《聖杯七》雲霧中的七只聖杯象徵投射、幻想與選擇過載。對方可能對你有好感，但也同時存在許多想像或不切實際的期待，需觀察實際行動而非言語。",
  },
  {
    id: "sc-8",
    difficulty: "master",
    category: "大牌深義",
    scenario: "詢問「這場突如其來的變故背後有什麼意義」，抽到《高塔》正位。",
    cardId: "major-16",
    reversed: false,
    question: "區別《死神》與《高塔》在生命轉折中的差異，以下哪項描述最準確？",
    options: [
      "《死神》是突發性的外部意外，而《高塔》是緩慢自然的四季交替",
      "《高塔》是閃電瞬間擊碎建立在虛假假設上的高牆，帶來被迫清醒的解放；《死神》則是週期自然熟成後的告別與蛻變",
      "兩者皆僅代表無法逆轉的損失，解牌時只需提醒對方靜待時間過去",
      "《高塔》只影響財務與居住變動，《死神》只影響情感與人際關係",
    ],
    correctIndex: 1,
    explanation:
      "《死神》對應天蠍座的有機蛻變（舊的不去新的不來）；《高塔》對應火星閃電，瞬間瓦解早已失衡卻不願承認的結構，痛感強烈但清場極快。",
  },
  {
    id: "sc-9",
    difficulty: "master",
    category: "自我覺察",
    scenario: "個案詢問「為什麼我總覺得自己沒有選擇權？」，在『根源原因』抽到《寶劍八》正位。",
    cardId: "swords-8",
    reversed: false,
    question: "從 1909 偉特牌面細節來看，《寶劍八》最關鍵的破局線索藏在哪裡？",
    options: [
      "她身後的城堡已被徹底摧毀，代表再也沒有退路可言",
      "她的雙腳並未被綁住且周圍寶劍留有缺口，暗示困局多半源自自我設限的信念而非客觀死局",
      "天空烏雲密布，代表必須等到外在貴人前來鬆綁才能移動",
      "她手持利劍準備反擊，象徵必須與周遭人徹底決裂",
    ],
    correctIndex: 1,
    explanation:
      "《寶劍八》中蒙眼女子雙足自由、紅衣象徵尚存的生命力，寶劍並非密不透風。真正困住她的是「怕踩錯」的恐懼與蒙眼不願直視現實的慣性。",
  },
  {
    id: "sc-10",
    difficulty: "advanced",
    category: "情緒修復",
    scenario: "剛經歷一段失落，詢問「我現在該如何照顧自己」，抽到《聖杯五》正位。",
    cardId: "cups-5",
    reversed: false,
    question: "《聖杯五》傳達的療癒智慧，最準確的說法是？",
    options: [
      "立刻強迫自己保持樂觀，假裝倒掉的三個杯子從未發生",
      "先允許自己為失去的事物哀悼，同時提醒自己轉身看見身後仍直立的兩個聖杯與通往遠方的橋",
      "把剩餘的兩個杯子也一併倒掉，才能徹底重新開始",
      "回到過去的關係中反覆確認錯在哪裡，直到對方道歉為止",
    ],
    correctIndex: 1,
    explanation:
      "《聖杯五》不是否定悲傷，而是指出「過度凝視打翻的三杯」會讓我們忽略身後尚存的支持與資源。悲傷過後，轉身就能過橋走向新岸。",
  },
  {
    id: "sc-11",
    difficulty: "master",
    category: "逆位高階",
    scenario: "在職涯『行動建議』位抽到《隱者》逆位。",
    cardId: "major-9",
    reversed: true,
    question: "個案本身已經獨自閉門研究了半年仍毫無進展，這張《隱者》逆位提醒他什麼？",
    options: [
      "還不夠專注，應該繼續切斷社交並延長獨處思考的時間",
      "獨處已轉為過度孤立與鑽牛角尖，現在該走下山峰與同儕交流、接受外部回饋",
      "代表這條專業路線完全錯誤，必須放棄半年累積的一切",
      "表示缺乏領導力，應立刻去報考管理學位",
    ],
    correctIndex: 1,
    explanation:
      "《隱者》正位是健康沉澱；但當個案已過度封閉時，逆位呈現「過度孤立」的失衡，建議主動走出象牙塔，讓真實世界的對話校正盲點。",
  },
  {
    id: "sc-12",
    difficulty: "master",
    category: "財務與界線",
    scenario: "詢問合夥或借貸關係的平衡度，抽到《錢幣六》逆位。",
    cardId: "pentacles-6",
    reversed: true,
    question: "《錢幣六》逆位在金錢或關係付出上，最常揭示哪種隱性風險？",
    options: [
      "雙方資源分配極為公平，彼此都不會計較得失",
      "施予與受贈的天平傾斜——可能存在附帶條件的慷慨、單向掏空，或隱性的權力不對等",
      "近期會有大筆遺產或意外獎金入帳，無需再為帳務煩惱",
      "代表應該立刻將所有資源捐出以累積福報",
    ],
    correctIndex: 1,
    explanation:
      "《錢幣六》手握天平象徵資源流動的對等。逆位時天平失衡，常出現「以付出換控制」、委屈討好或單方面依賴，建議重新談清楚對價與界線。",
  },
  {
    id: "sc-13",
    difficulty: "advanced",
    category: "行動節奏",
    scenario: "詢問一個剛萌芽的新計畫，在『阻礙』位抽到《權杖十》正位。",
    cardId: "wands-10",
    reversed: false,
    question: "《權杖十》出現在阻礙位，最核心的瓶頸來自於？",
    options: [
      "完全缺乏熱情與目標，對這個計畫提不起任何興趣",
      "承擔了過多不該由自己獨扛的責任，因事必躬親導致視線被遮蔽、瀕臨過勞",
      "外界市場完全沒有需求，計畫註定失敗",
      "團隊成員之間發生激烈言語衝突",
    ],
    correctIndex: 1,
    explanation:
      "《權杖十》畫中人物抱著十根沈重權杖低頭前行，連前方的路都看不見。破局不在更努力，而是學會授權、刪減非核心任務，把力氣留給最關鍵的兩三件事。",
  },
  {
    id: "sc-14",
    difficulty: "master",
    category: "大牌辨析",
    scenario: "在自我探索提問中抽到《惡魔》正位，個案並無不良嗜好，生活看似規律。",
    cardId: "major-15",
    reversed: false,
    question: "在心理覺察脈絡下，《惡魔》最深層的提問是什麼？",
    options: [
      "警告近期會遭遇小人陷害，必須減少所有公開露面",
      "指出你正在某種看似安全卻讓你失去自由的執著（如過度討好、完美主義、對金錢或頭銜的依賴）中自願套上鬆動的鎖鏈",
      "代表內在充滿毀滅性衝動，必須徹底壓抑一切慾望",
      "象徵即將迎來巨大的物質橫財，只需順勢而為",
    ],
    correctIndex: 1,
    explanation:
      "偉特《惡魔》牌中男女頸上的鐵鍊其實寬鬆到足以自行摘下。它揭示的是「明知不健康卻因慣性或恐懼而甘願受綁」的心理契約，看見即鬆動。",
  },
  {
    id: "sc-15",
    difficulty: "master",
    category: "宮廷對比",
    scenario: "比較《權杖騎士》與《錢幣騎士》作為行動建議時的本質差異。",
    cardId: "pentacles-12",
    reversed: false,
    question: "若案件需要的是「長期維運、不出錯地完成交付」，為何《錢幣騎士》更貼切？",
    options: [
      "因為《錢幣騎士》速度最快，能在三天內憑衝勁一次做完所有事",
      "因為《錢幣騎士》是四位騎士中唯一靜止審視田野的馬匹，代表耐性、SOP 紀律與對品質的持久承諾",
      "因為《錢幣騎士》最擅長臨場即興與情緒感染力",
      "因為《錢幣騎士》代表可以完全依賴運氣與直覺",
    ],
    correctIndex: 1,
    explanation:
      "四騎士中，《權杖騎士》與《寶劍騎士》奔騰向前，《聖杯騎士》緩步前行，唯有《錢幣騎士》勒馬駐足，象徵穩紮穩打、按部就班與極高可靠度。",
  },
  {
    id: "sc-16",
    difficulty: "advanced",
    category: "內在力量",
    scenario: "在面對棘手人際衝突的建議位抽到《力量》正位。",
    cardId: "major-8",
    reversed: false,
    question: "牌面上白衣女子輕撫獅子的姿態，對應到現實溝通最貼切的做法是？",
    options: [
      "全面退讓迎合對方，絕不表達自己的底線與立場",
      "先穩住自身情緒中心，以溫和而堅定的耐心承接對方張力，不以硬碰硬",
      "用尖銳反問當場壓制對方氣勢，確立主導權",
      "暫時封鎖對方，等待衝突自然淡化",
    ],
    correctIndex: 1,
    explanation:
      "《力量》頭頂的無限符號與溫柔合上獅口的手勢，代表真正的定力不是強硬壓制，也不是卑微退讓，而是溫柔而不可動搖的內在穩態。",
  },
  {
    id: "sc-17",
    difficulty: "master",
    category: "職場博弈",
    scenario: "個案詢問「同事總是搶功勞，我該正面攤牌嗎？」，抽到《寶劍七》正位。",
    cardId: "swords-7",
    reversed: false,
    question: "這張牌在職場應對上，提醒最務實的策略是什麼？",
    options: [
      "在全員大會上直接情緒化揭發對方，不必保留證據",
      "保持清醒的策略意識與紀錄留存，避免把核心方案毫無保留交出，並懂得用聰明迂迴的方式保護成果",
      "主動把自己的功勞全部讓給對方以維持表面和平",
      "立刻遞交辭呈離開公司，不必進行任何交接",
    ],
    correctIndex: 1,
    explanation:
      "《寶劍七》象徵單兵潛行與策略保留。它提醒在資訊不透明的場合，光靠單純坦率容易吃虧，保留書面紀錄並謹慎分享關鍵資訊是必要的自我保護。",
  },
  {
    id: "sc-18",
    difficulty: "advanced",
    category: "生活節奏",
    scenario: "詢問「為什麼我明明條件不錯，卻對新機會提不起勁？」，抽到《聖杯四》正位。",
    cardId: "cups-4",
    reversed: false,
    question: "牌面人物抱胸低頭忽略雲中伸出的第四只聖杯，揭示的核心狀態是？",
    options: [
      "目前身邊完全沒有任何機會出現",
      "因長期麻木、比較或未消化的倦怠而陷入情緒冷感，視線只盯著眼前的乏味而漏看了身邊新伸出的契機",
      "代表已經達成人生最高成就，可以永遠休息",
      "象徵必須立刻搬家才能改善心情",
    ],
    correctIndex: 1,
    explanation:
      "《聖杯四》不是「沒機會」，而是「心門半關」。先誠實覺察是累了還是對舊模式感到麻木，抬起頭才能看見那只新遞來的聖杯。",
  },
  {
    id: "sc-19",
    difficulty: "master",
    category: "關係邊界",
    scenario: "個案問「這段長期關係是不是該繼續下去？」，在『結果』位抽到《審判》正位。",
    cardId: "major-20",
    reversed: false,
    question: "《審判》在此代表哪一種關鍵轉折？",
    options: [
      "一定會遭到外人嚴厲批評而徹底分開",
      "迎來一段「真相水落石出、必須做出成熟召喚與決定」的時刻——無論是翻篇重生還是告別舊劇本，都需憑覺醒後的真心作答",
      "只需繼續維持原狀假裝沒問題，時間會解決一切",
      "純粹代表需要簽署一筆房屋買賣合約",
    ],
    correctIndex: 1,
    explanation:
      "《審判》吹響號角召喚沉睡者起身。它問的是「經過這一切，你真正醒過來了嗎？」代表無法再逃避內心答案，必須誠實迎接下一階段的召喚。",
  },
  {
    id: "sc-20",
    difficulty: "advanced",
    category: "財富心態",
    scenario: "剛失去一筆收入或計畫喊停，詢問「我該去哪裡找支持？」，抽到《錢幣五》正位。",
    cardId: "pentacles-5",
    reversed: false,
    question: "1909 偉特《錢幣五》雪夜教堂彩繪玻璃的細節，提醒個案什麼？",
    options: [
      "教堂大門永遠上鎖，任何求助都是徒勞的",
      "困頓時容易低頭專注在眼前的風雪與匱乏，反而忽略了近在咫尺的溫暖庇護、同盟或可尋求協助的窗口",
      "代表應該立刻向銀行借入最大額度的信用貸款",
      "表示完全不能讓任何人知道自己的難處",
    ],
    correctIndex: 1,
    explanation:
      "《錢幣五》的彩繪玻璃就在兩人頭頂發光，象徵「支援其實就在身邊，只是困頓讓人不敢抬頭求助」。放下過度硬撐的自尊，正是走出寒冬的第一步。",
  },
];

/** 10 High-Difficulty Dual-Card Combination Questions */
export const ACADEMY_COMBO_BANK: AcademyComboQuestion[] = [
  {
    id: "cb-1",
    difficulty: "master",
    spreadContext: "事業推進：左《戰車》正位 × 右《吊人》正位",
    cardAId: "major-7",
    cardBId: "major-12",
    question: "一張極速推進、一張主動懸置，這組強烈反差的雙牌同時出現時，最精準的綜合解讀是？",
    options: [
      "兩張牌能量互相抵銷，代表這件事不會有任何變化",
      "內心渴望全速衝刺達成目標，但外在條件要求先煞車換角度；唯有放下硬衝執念，才能找到真正省力的捷徑",
      "必須立刻同時啟動兩個完全相反的專案",
      "代表這副牌訊號混亂，建議隔天重新洗牌占卜",
    ],
    correctIndex: 1,
    explanation:
      "雙牌解讀的精髓在於「看見張力」。《戰車》的意志力遇上《吊人》的暫停，提醒你不是方向錯了，而是推進方式需要從「蠻力駕馭」轉為「策略等待」。",
  },
  {
    id: "cb-2",
    difficulty: "advanced",
    spreadContext: "關係互動：左《戀人》正位 × 右《寶劍二》正位",
    cardAId: "major-6",
    cardBId: "swords-2",
    question: "這組牌出現在感情現況中，最真實反映的心理狀態是？",
    options: [
      "雙方已毫無保留地確認關係，準備邁向穩定承諾",
      "彼此之間確實存在強烈吸引與價值共鳴，但有一方正蒙眼逃避做決定，把真實感受鎖在防禦後方",
      "代表這段關係純屬商業合作，不涉及任何情感",
      "雙方即將爆發公開爭吵並徹底決裂",
    ],
    correctIndex: 1,
    explanation:
      "《戀人》帶來真心吸引與選擇課題，《寶劍二》則是雙臂交叉防衛、不願表態。合起來呈現「心裡有感，卻因怕受傷而遲遲不願攤牌」的僵持。",
  },
  {
    id: "cb-3",
    difficulty: "master",
    spreadContext: "內在轉化：左《惡魔》正位 × 右《節制》正位",
    cardAId: "major-15",
    cardBId: "major-14",
    question: "在身心狀態或習慣調整的牌陣中，這兩張牌並排傳達的核心訊息是？",
    options: [
      "必須靠極端禁慾與嚴苛自罰，才能擺脫所有誘惑",
      "正處於「過度沉溺／失衡」與「重新調和節律」的拉鋸期，解方不是一刀切壓抑，而是透過漸進配比找回可控的中道",
      "代表完全沒有任何失衡問題，可以繼續放縱作息",
      "象徵事業將迎來爆發性擴張，應趁勢加碼槓桿",
    ],
    correctIndex: 1,
    explanation:
      "《惡魔》是極端依附與失控張力，《節制》則是兩杯反覆調和的煉金術。兩者並列提醒：修復過勞、焦慮或依賴，最怕極端反彈，循序漸進建立節律才長久。",
  },
  {
    id: "cb-4",
    difficulty: "advanced",
    spreadContext: "職場過勞：左《權杖十》正位 × 右《寶劍四》正位",
    cardAId: "wands-10",
    cardBId: "swords-4",
    question: "這組火與風的組合給出的行動順序非常明確，請問第一步應該做什麼？",
    options: [
      "趁體力還撐得住，再多接兩項跨部門專案證明實力",
      "先強制抽離戰場、給自己一段徹底休養與靜心的空檔，否則在過載狀態下做出的決策只會消耗更多能量",
      "立刻向所有同事公開表達不滿並退出團隊",
      "維持現有高壓工時，同時開始準備轉職面試",
    ],
    correctIndex: 1,
    explanation:
      "《權杖十》是責任超載，《寶劍四》是休戰修復。這組牌幾乎是在直接開立「休息處方」：先停下來恢復心智清晰度，再重新梳理哪些權杖該放下。",
  },
  {
    id: "cb-5",
    difficulty: "master",
    spreadContext: "創意與落地：左《聖杯王牌》正位 × 右《錢幣三》正位",
    cardAId: "cups-1",
    cardBId: "pentacles-3",
    question: "水元素與土元素相生，這組牌在專案或關係初期代表什麼優勢？",
    options: [
      "只停留在感性衝動，很難轉化為實際成果",
      "真誠的靈感與情感熱忱，能夠順利對接專業分工與務實架構，是「有溫度又能落地」的理想起點",
      "代表需要獨自閉門完成，不適合與他人合作",
      "顯示財務預算嚴重不足，必須暫緩所有計畫",
    ],
    correctIndex: 1,
    explanation:
      "水土相滋！《聖杯王牌》提供源源不絕的初心與情感滋養，《錢幣三》提供結構、品質與團隊協作，讓好靈感不致淪為空談。",
  },
  {
    id: "cb-6",
    difficulty: "master",
    spreadContext: "破局契機：左《高塔》正位 × 右《星星》正位",
    cardAId: "major-16",
    cardBId: "major-17",
    question: "在大阿爾克那順序中緊密相連的《高塔》與《星星》同時出現，最深層的寓意是？",
    options: [
      "災難才剛開始，未來半年都將陷入無止盡的混亂",
      "舊有虛假結構崩塌後，反而清出了純淨的夜空與療癒希望——拆毀正是為了讓真正屬於你的願景得以顯露",
      "代表只要保持樂觀祈禱，原本搖搖欲墜的舊模式就不會崩塌",
      "僅象徵長途海外旅行中的突發行程延誤",
    ],
    correctIndex: 1,
    explanation:
      "這是愚人之旅最動人的轉折之一：16 號《高塔》震碎執念與高牆，17 號《星星》隨即在廢墟之上溫柔傾倒活水，提醒個案不必害怕失去原本就不牢靠的東西。",
  },
  {
    id: "cb-7",
    difficulty: "advanced",
    spreadContext: "溝通策略：左《寶劍騎士》正位 × 右《聖杯皇后》正位",
    cardAId: "swords-12",
    cardBId: "cups-13",
    question: "這組牌出現在『如何處理這場重要談話』時，應該如何融合兩張牌的長處？",
    options: [
      "為了避免傷感情，只講好聽的話而隱藏所有真實問題",
      "保有清晰直率的真相與效率（寶劍騎士），但用高度同理與溫柔承接的語氣傳達（聖杯皇后），避免言詞過於鋒利傷人",
      "用最快語速把所有不滿一次說完，不給對方回應空間",
      "完全保持沉默，期待對方自己猜中你的想法",
    ],
    correctIndex: 1,
    explanation:
      "《寶劍騎士》常因求快而出口傷人，《聖杯皇后》則以深厚同理調和氣氛。兩者結合就是「對事清晰果斷、對人溫柔留有餘地」。",
  },
  {
    id: "cb-8",
    difficulty: "master",
    spreadContext: "財富觀念：左《錢幣四》正位 × 右《命運之輪》正位",
    cardAId: "pentacles-4",
    cardBId: "major-10",
    question: "當死守現狀遇上週期大轉動，這組牌對個案的核心提醒是？",
    options: [
      "把所有資源抓得更緊，絕不允許生活出現任何變動",
      "外在時運與市場週期已經轉動，過度抓緊舊有安全感反而會錯失順勢升級的窗口，需適度鬆手讓資源流動",
      "代表命運完全不可控，不需要做任何財務規劃",
      "表示過去的積蓄會立刻翻倍，可以安心停止努力",
    ],
    correctIndex: 1,
    explanation:
      "《錢幣四》緊抱四枚金幣動彈不得，《命運之輪》則是不可逆轉的週期流轉。過度防禦會讓自己卡在上一輪規則裡，順勢微調才能接住新紅利。",
  },
  {
    id: "cb-9",
    difficulty: "master",
    spreadContext: "創作與表達：左《女祭司》正位 × 右《魔術師》正位",
    cardAId: "major-2",
    cardBId: "major-1",
    question: "陰性直覺與陽性顯化並肩出現，代表此刻最理想的狀態是？",
    options: [
      "只適合繼續秘密構思，絕不該對外發表任何作品",
      "先靜心聆聽內在深層洞察（女祭司），再將這份清晰直覺透過手邊工具與語言精準顯化到現實世界（魔術師）",
      "代表內心與外在行動完全分裂，無法達成共識",
      "只需模仿別人的成功模板，無需傾聽自己的想法",
    ],
    correctIndex: 1,
    explanation:
      "1 號《魔術師》主顯化創造，2 號《女祭司》主直覺洞察。兩者同現代表「內外兼備」——既有深厚底蘊，又有把想法落地成型的完整工具。",
  },
  {
    id: "cb-10",
    difficulty: "advanced",
    spreadContext: "階段總結：左《聖杯八》正位 × 右《權杖三》正位",
    cardAId: "cups-8",
    cardBId: "wands-3",
    question: "從左到右的時間流出現這兩張牌，描繪了怎樣的人生轉場？",
    options: [
      "因為一時賭氣離開原本環境，結果陷入毫無方向的迷惘",
      "清醒地告別看似完整卻已不再滋養心靈的舊階段（聖杯八），轉而站上高地看見更寬廣的長遠版圖與合作契機（權杖三）",
      "代表繞了一大圈之後，最後還是會回到原地不動",
      "象徵必須放棄所有個人興趣以換取基本溫飽",
    ],
    correctIndex: 1,
    explanation:
      "《聖杯八》是「主動割捨不再共鳴的舊成就」，緊接著《權杖三》面向大海等待商船，是一段極為成熟、由內而外升級的跨界旅程。",
  },
];

/** 12 Deep 1909 Rider-Waite Symbolism, Astrology & Kabbalah Questions */
export const ACADEMY_SYMBOL_BANK: AcademySymbolQuestion[] = [
  {
    id: "sy-1",
    difficulty: "advanced",
    category: "圖像象徵",
    cardId: "major-1",
    question: "1909 偉特《魔術師》一手舉杖指天、一手指向大地，這個經典姿勢呼應哪一句赫密士格言？",
    options: [
      "「認識你自己」（Know Thyself）",
      "「如其在上，如其在下」（As above, so below）——將靈感意念顯化為物質現實",
      "「萬物皆流」（Panta Rhei）",
      "「無為而治」——放下所有工具順其自然",
    ],
    correctIndex: 1,
    explanation:
      "《魔術師》作為天地能量的導管，桌上備齊權杖、聖杯、寶劍、星幣四元素法器，象徵「將高維構想落實為現實行動」的創造力。",
  },
  {
    id: "sy-2",
    difficulty: "master",
    category: "圖像象徵",
    cardId: "major-2",
    question: "《女祭司》端坐於刻有 B 與 J 的黑白雙柱之間，背後掛著石榴與棕櫚布幔，這組象徵的核心含義是？",
    options: [
      "代表財富累積與世俗權力的最高巔峰",
      "象徵陰陽二元的平衡門檻，唯有超越非黑即白的執著，才能窺見布幔後的潛意識智慧",
      "代表法律訴訟中的嚴格裁決與懲罰",
      "象徵季節豐收與戶外遠行",
    ],
    correctIndex: 1,
    explanation:
      "黑柱 Boaz（力量／陰性）與白柱 Jachin（建立／陽性）源自所羅門聖殿；石榴象徵豐饒與冥界覺知，女祭司守在意識與潛意識的交界點。",
  },
  {
    id: "sy-3",
    difficulty: "advanced",
    category: "圖像象徵",
    cardId: "major-9",
    question: "《隱者》在雪山頂端高舉提燈，燈中閃耀著一顆六芒星（所羅門之星），這盞燈的意義在於？",
    options: [
      "能一次照亮整座山脈與未來十年的所有細節",
      "僅照亮腳前一步的路徑——提醒我們只需走好眼前的這一步，同時也為後來的追尋者留下微光",
      "象徵向外界發出求救訊號，等待他人引導",
      "代表對物質財富的強烈渴望",
    ],
    correctIndex: 1,
    explanation:
      "《隱者》的燈火不是聚光燈，而是內在智慧的微光：在迷惘期不必急著看清整條人生長路，只要誠實踏穩當下看清的那一步。",
  },
  {
    id: "sy-4",
    difficulty: "master",
    category: "星象對應",
    cardId: "major-10",
    question: "《命運之輪》四角繪有天使、老鷹、獅子、公牛四位帶翼聖獸，在占星學中它們分別對應什麼？",
    options: [
      "春分、夏至、秋分、冬至四個開創星座",
      "水瓶、天蠍、獅子、金牛四個「固定星座」，象徵變動巨輪中永恆不變的四元素軸心",
      "太陽、月亮、水星、金星四顆個人行星",
      "四張宮廷牌中的四位侍者",
    ],
    correctIndex: 1,
    explanation:
      "四固定星座（風水瓶、水天蠍、火獅子、土金牛）守護於輪外，暗示外在命運雖不斷旋轉，人仍可透過穩固的內在核心安住其中。",
  },
  {
    id: "sy-5",
    difficulty: "advanced",
    category: "圖像象徵",
    cardId: "major-13",
    question: "偉特《死神》騎乘白馬高舉黑底白玫瑰旗，遠方兩座高塔間升起朝陽，這個構圖傳達了什麼？",
    options: [
      "純粹的終結與不可挽回的悲劇",
      "白玫瑰象徵淨化與不朽，塔間朝陽暗示每一次徹底的告別，都必然伴隨新生命週期的黎明",
      "代表必須透過激烈抗爭才能阻止改變發生",
      "象徵單純的職場調動，與內在轉化無關",
    ],
    correctIndex: 1,
    explanation:
      "偉特刻意在《死神》遠景繪上雙塔間的日出（與《月亮》呼應），強調結束不是虛無，而是蛻皮重生的必經門檻。",
  },
  {
    id: "sy-6",
    difficulty: "master",
    category: "圖像象徵",
    cardId: "major-17",
    question: "《星星》牌中赤裸女子一腳跪在岸上、一腳輕觸水面，並將兩壺水分別倒向水池與大地，象徵什麼？",
    options: [
      "資源浪費與精力過度分散",
      "同時紮根於現實大地與潛意識流動之間，在毫無偽裝的真誠狀態下，實現內在滋養與外在奉獻的循環",
      "代表猶豫不決、無法在兩個選項間站穩立場",
      "象徵必須隱瞞真實情感以免受到傷害",
    ],
    correctIndex: 1,
    explanation:
      "一足履地（務實根基）、一足踏水（靈感直覺），倒回水池滋養集體潛意識、倒向大地化成五條支流滋養五感，是最高純度的療癒與希望。",
  },
  {
    id: "sy-7",
    difficulty: "master",
    category: "星象對應",
    cardId: "major-15",
    question: "在黃金黎明體系中，《惡魔》對應哪一個黃道星座，並呼應其哪一種陰影課題？",
    options: [
      "雙魚座——過度逃避現實與界線模糊",
      "摩羯座——對成就、地位、掌控與物質安全感的過度執著",
      "射手座——缺乏耐心與過度樂觀",
      "巨蟹座——過度懷舊與情緒依戀",
    ],
    correctIndex: 1,
    explanation:
      "摩羯座由土星守護，高階展現為自律築夢，陰影面則容易落入對世俗標準、金錢掌控或權力的沉重捆綁，這正是《惡魔》的原型核心。",
  },
  {
    id: "sy-8",
    difficulty: "master",
    category: "卡巴拉與數字",
    cardId: "wands-5",
    question: "在小阿爾克那的卡巴拉生命之樹對應中，所有四張「五號牌（權杖五、聖杯五、寶劍五、錢幣五）」共同對應哪一個質點？",
    options: [
      "Chesed（慈悲）——代表豐盛擴張與無條件給予",
      "Geburah（嚴厲／力量）——透過摩擦、失落、衝突或匱乏打破安逸，逼出界線與成長",
      "Tiphareth（美麗）——代表和諧平衡與勝利",
      "Malkuth（王國）——代表週期圓滿落地",
    ],
    correctIndex: 1,
    explanation:
      "五號質點 Geburah 象徵修剪與考驗：四號牌太過安穩停滯，五號牌必然帶來張力與不適，唯有正面迎擊，才能走進六號牌的和諧升級。",
  },
  {
    id: "sy-9",
    difficulty: "master",
    category: "圖像象徵",
    cardId: "major-18",
    question: "《月亮》牌面同時出現馴養的狗、野生的狼，以及從水池爬出的螯蝦，這三種生物象徵什麼？",
    options: [
      "代表近期會遇到寵物或戶外旅行的突發狀況",
      "分別象徵意識層的文明規範（狗）、未被馴服的原始本能（狼），以及正從深層潛意識浮現的古老恐懼或直覺（螯蝦）",
      "象徵職場中三位不同立場的競爭對手",
      "代表金錢流向的三個管道",
    ],
    correctIndex: 1,
    explanation:
      "《月亮》之路穿過狗與狼之間通往雙塔，提醒我們在迷霧與不安中，不必驅逐內在野性或恐懼，保持覺察走過月光小徑即可。",
  },
  {
    id: "sy-10",
    difficulty: "advanced",
    category: "星象對應",
    cardId: "major-11",
    question: "《正義》牌手持天平與雙刃劍，在占星學中對應哪一個星座？",
    options: [
      "牡羊座",
      "天秤座——重視客觀衡平、因果對等與清楚的責任契約",
      "處女座",
      "獅子座",
    ],
    correctIndex: 1,
    explanation:
      "天秤座由金星守護，對應《正義》的公平權衡與因果法則：不偏袒情緒、如實承擔選擇帶來的後果，才能做出無愧於心的決斷。",
  },
  {
    id: "sy-11",
    difficulty: "master",
    category: "卡巴拉與數字",
    cardId: "cups-10",
    question: "小阿爾克那中，四張「十號牌」同樣位於週期終點，為何《聖杯十》與《錢幣十》顯得圓滿，而《權杖十》與《寶劍十》卻充滿張力？",
    options: [
      "純粹是畫家隨意創作的巧合，沒有結構上的關聯",
      "水（情感）與土（物質）屬陰性承載元素，抵達極致時呈現豐收與歸屬；火（意志）與風（思慮）屬陽性發散元素，抵達極致時容易過載燃盡或思維觸底反彈",
      "因為權杖與寶劍只用於占卜壞事",
      "因為聖杯與錢幣不受逆位影響",
    ],
    correctIndex: 1,
    explanation:
      "這是掌握小牌結構的進階心法：陰性元素（水、土）善於承載累積，十號呈現圓滿；陽性元素（火、風）主動態張力，十號常到達極限而迎來徹底卸載與翻篇。",
  },
  {
    id: "sy-12",
    difficulty: "advanced",
    category: "圖像象徵",
    cardId: "major-21",
    question: "《世界》牌中舞者雙手持兩根短杖，周圍環繞著月桂花環，象徵愚人之旅抵達哪一種境界？",
    options: [
      "停留在原地再也不需要學習新事物",
      "歷經 21 個原型淬鍊後的整合圓滿——既完成一個完整生命週期，也準備好帶著更成熟的心智開啟下一輪新循環",
      "代表必須徹底放棄世俗生活前往隱居",
      "僅代表單純的考試及格，無關內在成長",
    ],
    correctIndex: 1,
    explanation:
      "《世界》雙杖呼應《魔術師》的單杖，代表創造力已達陰陽平衡；花環既是桂冠成就，也是通往更高一層《愚者》新起點的門戶。",
  },
  {
    id: "sy-13",
    difficulty: "master",
    category: "卡巴拉與數字",
    cardId: "major-1",
    question: "《愚者》（0）到《世界》（XXI）之外，若將大阿爾克那 1–21 號分成三列（每列 7 張），第 1 列（1–7）、第 2 列（8–14）、第 3 列（15–21）在心理旅程中分別對應什麼層次？",
    options: [
      "分別對應春、夏、秋三個季節",
      "意識與世俗自我建立（1–7）、內在心靈與命運淬鍊（8–14）、靈性覺醒與宇宙整合（15–21）",
      "分別對應火、水、風三種元素，沒有土元素",
      "僅為印刷排版方便，無任何象徵結構",
    ],
    correctIndex: 1,
    explanation:
      "經典 3×7 矩陣（愚人之旅）將 1–7 視為「個體化與外在成長」，8–14 視為「內省與蛻變」，15–21 視為「破執與超個人覺醒」。",
  },
  {
    id: "sy-14",
    difficulty: "advanced",
    category: "圖像象徵",
    cardId: "major-4",
    question: "《皇帝》寶座四角刻有四顆羊頭，袍下卻隱約露出紅色盔甲，這組對比象徵什麼？",
    options: [
      "代表他毫無防備之心，極易受人擺布",
      "羊頭呼應牡羊座的開創決斷，紅袍盔甲顯示秩序與邊界背後具備隨時捍衛立場的行動力與紀律",
      "象徵他即將退位並放棄所有責任",
      "純粹代表對戶外畜牧業的興趣",
    ],
    correctIndex: 1,
    explanation:
      "《皇帝》對應牡羊座與火星守護，四羊頭強調穩定架構與開創意志；內著盔甲代表真正的界線必須由清晰的執行力來守護。",
  },
  {
    id: "sy-15",
    difficulty: "master",
    category: "星象對應",
    cardId: "major-14",
    question: "《節制》天使雙足一腳立於大地、一腳踏入水中，在黃金黎明占星對應中屬於哪個星座？",
    options: [
      "金牛座",
      "射手座——以遠大的願景與整合視角，將對立的水火元素調和為高階煉金",
      "天蠍座",
      "巨蟹座",
    ],
    correctIndex: 1,
    explanation:
      "《節制》對應射手座（火象變動），天使將兩杯流體斜向反覆傾倒，象徵透過不斷試錯校準，在現實與靈感之間調出最適合自己的中道比例。",
  },
  {
    id: "sy-16",
    difficulty: "master",
    category: "卡巴拉與數字",
    cardId: "pentacles-1",
    question: "四張小阿爾克那「王牌（Ace）」在卡巴拉生命之樹中，共同對應頂端的哪一個質點？",
    options: [
      "Kether（王冠）——代表四大元素尚未分化、最純粹的原始種子與源頭潛能",
      "Malkuth（王國）——代表完全落地的物質終點",
      "Yesod（基礎）——代表夢境與潛意識反映",
      "Hod（榮耀）——代表理性分析與語言邏輯",
    ],
    correctIndex: 0,
    explanation:
      "四張 Ace 皆對應第一質點 Kether（王冠），象徵火、水、風、土四股力量在源頭湧現的純粹起點；十號牌則對應最底層的 Malkuth（王國）。",
  },
];

/** 8 Spread Position & Elemental Dignity Questions (real certification exam syllabus) */
export const ACADEMY_POSITION_BANK: AcademyMasteryQuestion[] = [
  {
    id: "pos-1",
    difficulty: "master",
    category: "牌位語境",
    cardId: "major-19",
    contextBox: "同為《太陽》正位，卻出現在牌陣的『阻礙／挑戰』位置。",
    question: "這張普遍被視為極正向的牌，在阻礙位時最精準的讀法是什麼？",
    options: [
      "因為是好牌，所以阻礙位等於完全沒有阻礙",
      "可能反映出過度樂觀、曝光過頭、忽略陰影細節，或太急著追求外界掌聲而失去耐心",
      "代表這件事註定會徹底失敗並陷入憂鬱",
      "代表抽牌順序出錯，應將《太陽》移到未來結果位",
    ],
    correctIndex: 1,
    explanation:
      "進階解牌的核心是「牌位決定語境」。極陽的《太陽》落入阻礙位，常代表過度自信、曬傷般的精力透支，或只看表面亮眼卻漏看潛在風險。",
  },
  {
    id: "pos-2",
    difficulty: "advanced",
    category: "元素尊貴",
    cardId: "wands-8",
    contextBox: "三牌時間流：左《權杖八》（火） × 中《寶劍騎士》（風） × 右《戰車》（水／火張力）。",
    question: "在「元素尊貴（Elemental Dignity）」規則中，火與風並鄰會產生什麼效應？",
    options: [
      "彼此強烈削弱，事情將徹底停擺",
      "相互強化助燃——整體節奏極快、資訊密集，但需留意衝過頭而缺乏煞車與細節確認",
      "毫無任何交互作用，各自獨立解讀即可",
      "代表純粹的情感內耗，與行動速度無關",
    ],
    correctIndex: 1,
    explanation:
      "火與風同屬陽性主動元素，並排時彼此放大動能，事件往往迅速推進，但也容易因急躁而遺漏重要條款或他人感受。",
  },
  {
    id: "pos-3",
    difficulty: "master",
    category: "元素尊貴",
    cardId: "cups-2",
    contextBox: "牌陣核心：左《聖杯二》（水） × 中《寶劍五》（風） × 右《權杖四》（火）。",
    question: "當水元素（情感）與火元素（行動／熱情）夾住中央的風元素時，牌勢提醒我們什麼？",
    options: [
      "只要情緒夠強烈，衝突自然會消失",
      "溫柔連結（水）與穩定熱情（火）正包夾著尖銳衝突（風），若能放下輸贏之爭並回到共同目標，就能化解摩擦",
      "代表完全無法溝通，必須立即結束合作",
      "顯示這組牌沒有任何情緒議題",
    ],
    correctIndex: 1,
    explanation:
      "元素尊貴觀察的是「張力所在」。水火對立但兩側皆具連結與安定意圖，唯有中間《寶劍五》在執著贏得爭辯，因此化解關鍵在於鬆開對錯執念。",
  },
  {
    id: "pos-4",
    difficulty: "advanced",
    category: "牌位語境",
    cardId: "swords-4",
    contextBox: "在『未來三個月發展結果』位置抽到《寶劍四》正位。",
    question: "個案期待升遷或突破，卻在結果位看見《寶劍四》，最誠實且有幫助的詮釋是？",
    options: [
      "代表三個月內會迎來爆炸性業績成長與連續晉升",
      "表示短期內不會立刻大躍進，反而會進入一段休養、整理思緒與重蓄能量的平穩期，不宜強求速成",
      "表示肯定會被公司解雇",
      "代表必須立刻去醫院接受手術治療",
    ],
    correctIndex: 1,
    explanation:
      "《寶劍四》是休戰與復原。落在未來位並不代表永遠失敗，而是說明下個階段的核心功課是「先恢復清明與體力」，下一波衝刺才會更穩。",
  },
  {
    id: "pos-5",
    difficulty: "master",
    category: "牌位語境",
    cardId: "major-16",
    contextBox: "在『行動建議』位置抽到《高塔》正位。",
    question: "《高塔》通常被視為被動事件，若它落在『主動建議』位，代表個案該怎麼做？",
    options: [
      "靜靜等待災難降臨，什麼都不做",
      "與其等舊框架自己崩塌，不如主動打破已經失靈的慣性、誠實攤牌並重建更真實的結構",
      "故意激怒身邊所有人製造混亂",
      "把所有積蓄投入高風險市場",
    ],
    correctIndex: 1,
    explanation:
      "建議位的《高塔》是「主動拆違建」。自己動手調整不再適合的規則、職責或關係模式，遠比等到被迫崩盤來得從容且有主導權。",
  },
  {
    id: "pos-6",
    difficulty: "advanced",
    category: "大牌佔比",
    cardId: "major-10",
    contextBox: "一次五張牌陣中，共出現 4 張大阿爾克那與僅 1 張小阿爾克那。",
    question: "這種牌組結構比例，在專業解牌中傳達了什麼整體訊號？",
    options: [
      "純粹是洗牌不均勻，建議全部重抽",
      "這件事正觸及生命主軸與不可輕忽的深層轉折，外在事件與內在課題的連動極強，難以單靠日常小技巧草率帶過",
      "代表這只是一件微不足道的日常瑣事",
      "表示完全沒有個人選擇空間",
    ],
    correctIndex: 1,
    explanation:
      "大阿爾克那比例過半時，代表當前處於「高權重生命章節」或重大轉捩點；相反若全為小牌，則代表掌控權多在當事人日常行動與具體細節上。",
  },
  {
    id: "pos-7",
    difficulty: "master",
    category: "元素缺位",
    cardId: "pentacles-4",
    contextBox: "一份六張創業規劃牌陣中，出現 3 張權杖（火）、2 張寶劍（風）、1 張聖杯（水），完全沒有錢幣（土）。",
    question: "在解盤收尾時，「缺乏土元素（錢幣）」揭示了哪一個最關鍵的盲點？",
    options: [
      "團隊缺乏熱情與創意點子",
      "熱情、構想與願景都到位，但極度缺乏現金流試算、落地時程、法務架構與日常執行紀律",
      "團隊溝通效率過低且情緒過度敏感",
      "這個事業不需要任何財務規劃就能自然獲利",
    ],
    correctIndex: 1,
    explanation:
      "「缺失元素」往往是牌陣裡最珍貴的診斷線索。缺土＝缺少落地與資源根基；缺水＝忽略情感溫度；缺風＝欠缺客觀思辨；缺火＝行動力不足。",
  },
  {
    id: "pos-8",
    difficulty: "master",
    category: "牌底暗牌",
    cardId: "major-18",
    contextBox: "翻開牌面後，若檢視整副牌最底下的『牌底暗牌（Shadow Card）』，發現是《月亮》正位。",
    question: "在專業解讀規範中，應如何正確拿捏牌底暗牌的權重？",
    options: [
      "用牌底暗牌直接推翻桌面所有正牌的結論",
      "將其視為潛藏的背景氛圍與未說出口的內心顧慮（低權重輔助），補充表層牌面沒明講的潛意識動機",
      "只有在抽到壞牌時才看牌底暗牌",
      "牌底暗牌只用來預測三年後的財運",
    ],
    correctIndex: 1,
    explanation:
      "牌底暗牌提供「隱性底色」，說明案主在問這個問題時心底隱約的不安或渴望（如《月亮》代表迷惘或恐懼），但核心結論仍以桌面主牌位為準。",
  },
];

/** 8 Court Card Psychology & Interpersonal Archetype Questions */
export const ACADEMY_COURT_BANK: AcademyMasteryQuestion[] = [
  {
    id: "ct-1",
    difficulty: "advanced",
    category: "宮廷階級",
    cardId: "wands-11",
    contextBox: "四張權杖宮廷牌：侍者、騎士、皇后、國王，共同流淌火元素。",
    question: "若案件出現《權杖侍者》正位，他與《權杖騎士》最大的行動差異是什麼？",
    options: [
      "《權杖侍者》是充滿好奇心的新鮮靈感與試水溫起步；《權杖騎士》則是已確立熱忱後全速衝鋒的執行爆發力",
      "《權杖侍者》比《權杖國王》更擅長管理大型企業",
      "兩者完全沒有差別，只差在年齡大小",
      "《權杖侍者》代表完全放棄行動",
    ],
    correctIndex: 0,
    explanation:
      "侍者負責「接收火花與探索」，尚未承擔長期結果；騎士則具備強烈的推進與闖勁，但也更容易因衝太快而忽略續航。",
  },
  {
    id: "ct-2",
    difficulty: "master",
    category: "情感原型",
    cardId: "cups-13",
    contextBox: "比較《聖杯皇后》與《聖杯國王》在親密關係中的成熟展現。",
    question: "《聖杯皇后》能深層同理卻不至於失控，她在牌面上的哪個細節反映出「情緒邊界」？",
    options: [
      "她手持一把鋒利長劍戒備所有來訪者",
      "她凝視著一只密閉精緻的雙耳聖杯，象徵先在內在澄明感受再溫柔回應，而非把所有情緒無邊界地倒給他人",
      "她背對大海拒絕感受任何情緒",
      "她身邊堆滿金幣代表只看重物質條件",
    ],
    correctIndex: 1,
    explanation:
      "四位皇后中唯獨《聖杯皇后》手持「有蓋的聖杯」。這代表高階共情需要「容器與蓋子」——能感受、能滋養，也能保護內在直覺不受混濁情緒淹沒。",
  },
  {
    id: "ct-3",
    difficulty: "master",
    category: "職涯領導",
    cardId: "pentacles-14",
    contextBox: "在創業合夥人選擇中，抽到《錢幣國王》正位。",
    question: "這張宮廷牌最擅長在團隊中扮演哪一種不可替代的角色？",
    options: [
      "負責臨場即興演講與製造短期話題熱度",
      "擔任穩健掌舵者——精通資源調度、風險控管、品質標準與長期資產守護",
      "專注探索抽象哲學與夢境解讀",
      "擅長快速推翻所有既有流程重新開始",
    ],
    correctIndex: 1,
    explanation:
      "《錢幣國王》坐在長滿葡萄藤的石座上，象徵「把理想變成穩定永續的現實帝國」。他雖不愛冒無把握的險，卻是最值得託付長期資源的掌舵者。",
  },
  {
    id: "ct-4",
    difficulty: "advanced",
    category: "思辨風格",
    cardId: "swords-13",
    contextBox: "在『面對複雜談判時應展現的態度』位抽到《寶劍皇后》正位。",
    question: "《寶劍皇后》與冷漠無情的區別在於？",
    options: [
      "她完全不在乎他人感受，只在乎贏得辯論",
      "她歷經人生考驗後學會用澄明智慧與幽默劃清界線——能一眼看穿敷衍，但不帶惡意報復，只求真相與尊嚴",
      "她會用哭泣與情緒勒索爭取條件",
      "她傾向逃避所有需要表態的對話",
    ],
    correctIndex: 1,
    explanation:
      "《寶劍皇后》一手舉劍直指真相、一手向前攤開邀請誠實對話。她的俐落不是刻薄，而是歷經風雨後換來的清醒與自尊。",
  },
  {
    id: "ct-5",
    difficulty: "master",
    category: "逆位宮廷",
    cardId: "cups-12",
    reversed: true,
    contextBox: "詢問曖昧對象的行為模式，抽到《聖杯騎士》逆位。",
    question: "逆位《聖杯騎士》在感情互動中最需要留意的特質是？",
    options: [
      "性格極度務實保守，完全不懂得浪漫表達",
      "擅長營造心動氛圍與甜言蜜語，但情緒起伏大、容易逃避現實承諾，或在關係中缺乏穩定續航力",
      "代表對方正在認真規劃長期婚姻與置產",
      "完全沒有任何感情意願",
    ],
    correctIndex: 1,
    explanation:
      "《聖杯騎士》正位是溫柔浪漫的追求者；逆位時「水元素過載失衡」，容易停留在曖昧劇本與不切實際的想像裡，遇到責任就退縮。",
  },
  {
    id: "ct-6",
    difficulty: "advanced",
    category: "行動比較",
    cardId: "swords-12",
    contextBox: "比較《權杖騎士》與《寶劍騎士》兩位高速騎士。",
    question: "同樣極速前進，驅動這兩位騎士的核心動力有何不同？",
    options: [
      "《權杖騎士》由熱情、榮耀感與冒險本能驅動；《寶劍騎士》由邏輯目標、求真渴望與解決問題的急迫感驅動",
      "《寶劍騎士》比《權杖騎士》更重視身體享受與財富",
      "《權杖騎士》行動極為緩慢謹慎",
      "兩者對應相同的元素",
    ],
    correctIndex: 0,
    explanation:
      "火騎士（權杖）衝的是「想不想贏、好不好玩」，容易半途轉移興趣；風騎士（寶劍）衝的是「對不對、快不快」，容易言詞過利忽略情緒。",
  },
  {
    id: "ct-7",
    difficulty: "master",
    category: "宮廷內在化",
    cardId: "pentacles-11",
    contextBox: "抽到《錢幣侍者》正位，提問與個人轉職學習有關（非詢問特定他人）。",
    question: "當宮廷牌代表「個案自己此刻應展現的態度」時，《錢幣侍者》建議怎麼做？",
    options: [
      "立刻辭職創業並招募十人團隊",
      "放下過早追求大成果的焦躁，以謙遜踏實的初學者心態投入一項能長期變現的新技能或認證學習",
      "完全依賴他人替自己安排進修計畫",
      "只靠口頭承諾，不必做出具體作品",
    ],
    correctIndex: 1,
    explanation:
      "宮廷牌不一定是「某個人」，更是「一種處事角色」。《錢幣侍者》捧著星幣專注凝視，是最適合跨領域起步、紮實打地基的學習原型。",
  },
  {
    id: "ct-8",
    difficulty: "master",
    category: "宮廷能量",
    cardId: "wands-13",
    contextBox: "《權杖皇后》正位出現在『個人魅力與事業定位』位。",
    question: "她身邊端坐著一隻黑貓，手中同時握著權杖與向日葵，象徵什麼特質？",
    options: [
      "代表應該隱藏自己的光芒，低調退居幕後",
      "既擁有如向日葵般大方燦爛的領導感染力，也保有如黑貓般敏銳獨立的直覺判斷，溫暖而絕不軟弱",
      "表示完全不適合擔任團隊領導者",
      "代表過度依賴外界認可才能建立自信",
    ],
    correctIndex: 1,
    explanation:
      "《權杖皇后》是火元素中「向內成熟又向外發光」的典範——她的自信不必靠打壓別人獲得，而是自帶溫度、幽默感與清楚主見。",
  },
];

export function getAcademyMasteryTitle(correct: number): {
  title: string;
  nextGoal: number;
  tierIndex: number;
} {
  if (correct >= 60) return { title: "玄樞塔羅大師", nextGoal: 60, tierIndex: 4 };
  if (correct >= 30) return { title: "偉特解讀師", nextGoal: 60, tierIndex: 3 };
  if (correct >= 12) return { title: "牌面覺察師", nextGoal: 30, tierIndex: 2 };
  return { title: "見習觀星者", nextGoal: 12, tierIndex: 1 };
}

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

/** Generates a 10-question mixed mastery exam spanning all quiz dimensions */
export function buildSprintExam(seed: number): SprintExamQuestion[] {
  const out: SprintExamQuestion[] = [];
  const shift = Math.abs(seed * 3);

  // 2 Visual Master blind-ID questions
  for (let i = 0; i < 2; i++) {
    const q = buildDynamicCardQuestion("visual", TAROT_78_DECK, seed + i * 7 + 1, "master");
    out.push({
      uid: `sp-vis-${i}`,
      badge: "盲牌辨識",
      cardId: q.target.id,
      prompt: q.prompt,
      options: q.options.map((o) => `${o.name}（${o.nameEn}）`),
      correctIndex: q.options.findIndex((o) => o.id === q.target.id),
      explanation: q.hint,
    });
  }

  // 1 Reversed nuance question (exact 10 across 7 certification areas)
  for (let i = 0; i < 1; i++) {
    const q = buildDynamicCardQuestion("reversed", TAROT_78_DECK, seed + i * 11 + 4, "advanced");
    out.push({
      uid: `sp-rev-${i}`,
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

  // 2 Dual-card combo questions
  for (let i = 0; i < 2; i++) {
    const cb = ACADEMY_COMBO_BANK[(shift + i * 3) % ACADEMY_COMBO_BANK.length];
    out.push({
      uid: `sp-cb-${i}`,
      badge: "雙牌組合",
      cardId: cb.cardAId,
      cardReversed: cb.cardAReversed,
      cardBId: cb.cardBId,
      cardBReversed: cb.cardBReversed,
      contextBox: cb.spreadContext,
      prompt: cb.question,
      options: cb.options,
      correctIndex: cb.correctIndex,
      explanation: cb.explanation,
    });
  }

  // 2 Scenario questions
  for (let i = 0; i < 2; i++) {
    const sc = ACADEMY_SCENARIO_BANK[(shift + i * 5) % ACADEMY_SCENARIO_BANK.length];
    out.push({
      uid: `sp-sc-${i}`,
      badge: `實戰・${sc.category}`,
      cardId: sc.cardId,
      cardReversed: sc.reversed,
      contextBox: sc.scenario,
      prompt: sc.question,
      options: sc.options,
      correctIndex: sc.correctIndex,
      explanation: sc.explanation,
    });
  }

  // 1 Symbolism / Astrology / Kabbalah question
  const sy = ACADEMY_SYMBOL_BANK[shift % ACADEMY_SYMBOL_BANK.length];
  out.push({
    uid: "sp-sy-0",
    badge: sy.category,
    cardId: sy.cardId,
    prompt: sy.question,
    options: sy.options,
    correctIndex: sy.correctIndex,
    explanation: sy.explanation,
  });

  // 1 Spread Position & Elemental Dignity question
  const pos = ACADEMY_POSITION_BANK[shift % ACADEMY_POSITION_BANK.length];
  out.push({
    uid: "sp-pos-0",
    badge: pos.category,
    cardId: pos.cardId,
    cardReversed: pos.reversed,
    contextBox: pos.contextBox,
    prompt: pos.question,
    options: pos.options,
    correctIndex: pos.correctIndex,
    explanation: pos.explanation,
  });

  // 1 Court Card Archetype question
  const ct = ACADEMY_COURT_BANK[shift % ACADEMY_COURT_BANK.length];
  out.push({
    uid: "sp-ct-0",
    badge: ct.category,
    cardId: ct.cardId,
    cardReversed: ct.reversed,
    contextBox: ct.contextBox,
    prompt: ct.question,
    options: ct.options,
    correctIndex: ct.correctIndex,
    explanation: ct.explanation,
  });

  return out.slice(0, 10);
}
