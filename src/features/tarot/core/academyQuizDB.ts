import { TAROT_78_DECK, type TarotCardDef } from "./index";

export type AcademyQuizMode =
  | "visual"
  | "reversed"
  | "combo"
  | "scenario"
  | "symbol"
  | "position"
  | "court"
  | "triple"
  | "intruder"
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
  /** Optional index of a reasonable single-card / partial link that should NOT be marked wrong */
  partialIndex?: number;
  partialNote?: string;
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
      "提醒跨步前要防輕率忽略風險，或因恐懼未知原地躊躇",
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
      "客氣底下藏著未說開的失望舊傷，迴避只會讓隔閡加深",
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
      "暫停慣性衝刺，換個視角重審前提並接受階段性讓步",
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
      "刻意練習單一核心技藝，靠紮實交付累積口碑",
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
      "腦內風暴正開始鬆動，把擔憂具象化或傾訴即可減壓",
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
      "易誤以為對方已認定你，其實對方仍停留在幻想與觀望",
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
      "《高塔》是突發震盪擊碎虛假結構；《死神》是週期自然收尾蛻變",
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
      "雙腳未綁且寶劍留有缺口，困局多半來自自我設限",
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
      "先接納失落情緒，再轉身看見身後仍直立的兩個聖杯",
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
      "獨處已轉為過度孤立，適合下山交流並聽取外部回饋",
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
      "施受天平傾斜，可能存在附帶條件或隱性權力不對等",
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
      "獨扛過多責任導致視線受阻，已逼近過勞臨界點",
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
      "困在安全感執著，鎖鏈其實鬆動",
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
      "他是唯一靜止審視田野的騎士，象徵耐性與紀律承諾",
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
      "先穩住自身情緒，以溫和而堅定的耐心承接張力",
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
      "保持策略並留存紀錄，保護成果",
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
      "長期麻木倦怠讓你盯著乏味，漏看身旁新契機",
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
      "真相水落石出，需憑覺醒後的真心做出成熟決定",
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
      "低頭專注風雪與匱乏，反忽略身旁可求助的窗口",
      "代表應該立刻向銀行借入最大額度的信用貸款",
      "表示完全不能讓任何人知道自己的難處",
    ],
    correctIndex: 1,
    explanation:
      "《錢幣五》的彩繪玻璃就在兩人頭頂發光，象徵「支援其實就在身邊，只是困頓讓人不敢抬頭求助」。放下過度硬撐的自尊，正是走出寒冬的第一步。",
  },
  {
    id: "sc-21",
    difficulty: "master",
    category: "倫理與界線",
    scenario: "個案焦急詢問『我身體這個腫瘤會不會惡化？要不要取消下週的手術？』，抽出了《節制》正位。",
    cardId: "major-14",
    reversed: false,
    question: "以專業塔羅解讀師的倫理準則，哪種回應方式最負責任？",
    options: [
      "告訴個案《節制》代表身心自動平衡，可先延後手術觀察三個月",
      "明言塔羅不取代醫療，引導檢視醫囑與生活平衡",
      "改抽三張確認牌，直到抽到《死神》或《太陽》再決定",
      "直接拒絕回答並責備個案不該問健康問題",
    ],
    correctIndex: 1,
    explanation: "醫療與法律判決屬於專業倫理紅線。正確做法是不做診斷或干預醫囑，而是將牌義轉譯為心理支持、溝通節奏與照護覺察。",
  },
  {
    id: "sc-22",
    difficulty: "master",
    category: "陰影整合",
    scenario: "長期在團隊中負責善後的企劃，想離職卻抽到《惡魔》正位，她驚恐地說『是不是我被詛咒不能走？』",
    cardId: "major-15",
    reversed: false,
    question: "如何拆解《惡魔》在離職議題上的心理陰影結構？",
    options: [
      "附和她的恐懼，建議她一年內絕對不能遞辭呈",
      "鎖鏈本就鬆弛，困住她的是對穩定與被需要的執著",
      "把《惡魔》硬解讀成馬上會加薪升職的超級好牌",
      "要求個案連續七天抄寫《星星》來抵消負能量",
    ],
    correctIndex: 1,
    explanation: "1909 偉特版《惡魔》中兩個人頸上的鎖鏈其實非常寬鬆，象徵『以為無路可走』多半源於慣性與恐懼交換，覺察即鬆綁的起點。",
  },
  {
    id: "sc-23",
    difficulty: "master",
    category: "確認偏誤",
    scenario: "個案已經對同一題『他還愛我嗎？』連續重抽五次，前四次都是冷淡牌，第五次終於抽到《聖杯二》並要求只解這張。",
    cardId: "cups-2",
    reversed: false,
    question: "解讀師此時最精準的介入角度為何？",
    options: [
      "順應個案期待，宣告雙方感情馬上複合",
      "指出重抽源自焦慮，回到界線",
      "改用逆位解讀《聖杯二》來懲罰個案重抽",
      "立刻中斷諮詢不給任何建議",
    ],
    correctIndex: 1,
    explanation: "高頻重抽同一題是典型的確認偏誤。真正有價值的解讀不是迎合答案，而是把焦點帶回個案當下的內在秩序與自我尊重。",
  },
  {
    id: "sc-24",
    difficulty: "master",
    category: "職場博弈",
    scenario: "創業者在合夥談判前抽到《寶劍七》正位，他本身個性坦率且厭惡耍手段。",
    cardId: "swords-7",
    reversed: false,
    question: "這張牌最具有策略建設性的解讀是什麼？",
    options: [
      "對方百分之百是騙子，當場翻臉退出",
      "資訊不對稱，保留籌碼白紙黑字",
      "鼓勵個案主動抄襲對方的商業機密搶先上市",
      "代表這場合夥完全沒有任何風險",
    ],
    correctIndex: 1,
    explanation: "大師級讀牌不會把《寶劍七》貼上單純『小人』標籤，而是視為『策略性保留與風險控管』的提醒。",
  },
  {
    id: "sc-25",
    difficulty: "master",
    category: "逆位九式・前位法",
    scenario: "案主詢問事業成果，大牌序列中抽到了《太陽》逆位，且前一張課題尚未完全化解。",
    cardId: "major-19",
    reversed: true,
    question: "依『逆位解讀九式・前位法』，這張《太陽》逆位最精準的解讀為何？",
    options: [
      "代表這次努力徹底白費，而且永遠不會再迎來好轉的契機",
      "尚未走完《月亮》識破幻象功課，成功暫被遮蔽",
      "代表當事人應立刻放棄既有計畫，改以完全相反的方式重新開始",
      "顯示牌面與前一張大牌毫無關聯，只需單獨視為能量完全消失",
    ],
    correctIndex: 1,
    explanation: "前位法強調大阿爾克納的前後連貫性：《太陽》逆位常反映上一關《月亮》的恐懼與迷霧仍未清透，並不是單純變壞。",
  },
  {
    id: "sc-26",
    difficulty: "master",
    category: "逆位九式・隱性潛能",
    scenario: "一位看似務實冷靜的案主抽到《聖杯騎士》逆位，本人平時不太主動表露浪漫情感。",
    cardId: "cups-12",
    reversed: true,
    question: "參考 Gail Fairfield《Choice-Centered Tarot》的『內在或隱性潛能』視角，該如何詮釋？",
    options: [
      "代表對方一定是欺騙感情的人，必須立刻提高防備並中止來往",
      "顯示案主徹底失去了同理與愛的能力，短期內不適合談論任何關係",
      "象徵內心藏有未察覺的浪漫理想面，可練習展現",
      "代表這次感情話題不適合占卜，應直接改問工作與財務方面的問題",
    ],
    correctIndex: 2,
    explanation: "「內在或隱性的潛能」指出逆位有時藏著未顯現的性格特質；將逆位轉正覺察，能讓隱性天賦化為顯性優勢。",
  },
  {
    id: "sc-27",
    difficulty: "advanced",
    category: "逆位九式・時間差異",
    scenario: "案主先前陷入漫長停滯，這次在行動位抽到《寶劍八》逆位（同類靜態等待小牌如聖杯四、錢幣七）。",
    cardId: "swords-8",
    reversed: true,
    question: "依『逆位解讀九式・時間點的差異』，這組訊號最常暗示什麼階段？",
    options: [
      "暗示原本的束縛會進一步惡化，且未來半年內都不會有鬆動跡象",
      "表示靜態等待期即將告一段落，開始鬆動準備離開原地並採取行動",
      "代表當事人根本沒有遇到任何困境，之前的猶豫只是過度敏感",
      "顯示事情早已完全結束成定局，現在不需要再投入時間思考下一步",
    ],
    correctIndex: 1,
    explanation: "靜態等待型小牌（如聖杯四、寶劍四、錢幣七、聖杯七、寶劍八）出現逆位時，常表示『準備結束等待、開始行動』。",
  },
  {
    id: "sc-28",
    difficulty: "advanced",
    category: "逆位九式・牌面演繹",
    scenario: "在衝突溝通的牌陣中抽到《寶劍三》逆位，案主擔心自己還會再受傷一次。",
    cardId: "swords-3",
    reversed: true,
    question: "從『牌面演繹』與『減弱／增強』兩種方法來看，下列何者最貼合圖像變化？",
    options: [
      "代表三把利劍比正位更用力刺穿心臟，痛苦程度必然會翻倍增加",
      "顯示這張牌完全不代表任何情緒波動，只是單純的溝通誤會而已",
      "舊傷悲痛可能減輕，或留意劍尖朝外傷及他人",
      "意味著對方已徹底忘記過去的衝突，雙方不需要再進行任何修復對話",
    ],
    correctIndex: 2,
    explanation: "《寶劍三》逆位一則可讀為悲傷程度減輕（減弱），二則倒置後劍尖轉向外部（牌面演繹），提醒同步留意言語是否刺傷對方。",
  },
  {
    id: "sc-29",
    difficulty: "advanced",
    category: "時機與盲點",
    scenario: "案主詢問「這筆跨國合作案能不能在兩週內火速簽約落地？」，抽到《隱者》正位。",
    cardId: "major-9",
    reversed: false,
    question: "結合是非極性與時機節奏，最貼近實務的諮詢回饋是？",
    options: [
      "《隱者》屬於大牌代表大吉，建議案主明天立刻催促對方簽約拍板定案",
      "節奏偏慢且傾向保留，先獨處檢視條款細節再決定",
      "代表合作對象已經徹底放棄這個專案，案主應該立刻終止所有聯繫管道",
      "顯示只要把預算直接提高一倍，雙方就能在三天內順利完成正式簽署",
    ],
    correctIndex: 1,
    explanation: "《隱者》對應處女座與土星式沉澱，在是非題中偏向「保留／先釐清」，時機較慢；盲點在於急著要外界給答案而忽略內部盡職調查。",
  },
  {
    id: "sc-30",
    difficulty: "master",
    category: "風險覺察",
    scenario: "案主拿著一份口頭承諾高報酬的合夥邀約，問「該不該本週匯款入股？」，抽到《月亮》正位。",
    cardId: "major-18",
    reversed: false,
    question: "《月亮》出現在投資決策位時，最關鍵的盲點提醒為何？",
    options: [
      "月亮象徵財富如潮水湧入，應該把握這波直覺靈感趕快投入全部資金",
      "資訊迷霧未散，先核對書面財報與隱藏條款再談",
      "代表對方絕對懷有惡意詐騙動機，必須立刻向司法機關舉報並斷絕往來",
      "表示只要改在滿月當天完成匯款儀式，所有潛在的合約風險都會自動消失",
    ],
    correctIndex: 1,
    explanation: "《月亮》在決策占中偏向「暫緩／視條件」，核心警示是資訊不透明與主觀投射；不等於鐵口直斷詐騙，而是要求先做客觀查核。",
  },
  {
    id: "sc-31",
    difficulty: "master",
    category: "轉折重組",
    scenario: "案主在一段長期冷戰、早已失去信任的合作關係中僵持半年，問「接下來會怎麼演變？」，抽到《高塔》正位。",
    cardId: "major-16",
    reversed: false,
    question: "解牌師如何避免把《高塔》解讀成製造恐慌的宿命論？",
    options: [
      "提醒案主未來三個月必然會遭遇無法挽回的全面破產與人際徹底崩壞",
      "假裝這張牌代表步步高升，刻意避開衝突與拆解的議題以安撫案主情緒",
      "指出脆弱假象即將破局，主動拆解反能止損重組",
      "建議案主什麼都不要做，只要靜靜等待半年後對方自然會主動道歉和好",
    ],
    correctIndex: 2,
    explanation: "《高塔》的閃電擊毀的是原本就搖搖欲墜的虛假結構；在長期僵局中，它往往意味著真相攤牌與被迫清醒，主動重組比被動引爆代價更低。",
  },
  {
    id: "sc-32",
    difficulty: "advanced",
    category: "復原節奏",
    scenario: "案主剛經歷離職低潮，問「接下來三個月的身心與職涯復原狀況？」，抽到《星星》正位。",
    cardId: "major-17",
    reversed: false,
    question: "《星星》正位在復原期最精準的節奏定位是？",
    options: [
      "象徵明天立刻會收到薪資翻倍的夢幻錄取通知，完全無須再花時間準備",
      "溫和清澈的長線修復期，靠日常微光逐步重建信心",
      "表示案主接下來一年都應該徹底遠離職場，不再接觸任何與工作相關的事",
      "暗示過去的創傷完全沒有影響，案主必須在一週內強迫自己恢復全速衝刺",
    ],
    correctIndex: 1,
    explanation: "《星星》接在《高塔》之後，偏向肯定與療癒，但屬於細水長流的「水瓶座長線復原」而非一夜暴衝；盲點在於過度追求一步到位。",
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
      "內心想全速衝刺但現況需先煞車，換角度才省力",
      "必須立刻同時啟動兩個完全相反的專案",
      "代表這副牌訊號混亂，建議隔天重新洗牌占卜",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你抓到了《戰車》向前衝與《倒吊人》停住之間的拉扯感，不算錯！只是它不是單純抵銷，而是提醒「先煞車換角度再出發」。",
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
      "雙方雖有吸引共鳴，但一方正蒙眼防禦逃避表態",
      "代表這段關係純屬商業合作，不涉及任何情感",
      "雙方即將爆發公開爭吵並徹底決裂",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你看到了《戀人》正向的吸引共鳴，方向合理不算錯；若把第二張《寶劍二》的防禦觀望接上，就能看出還沒完全表態。",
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
      "處於失衡與調和的拉鋸，解方是漸進找回可控中道",
      "代表完全沒有任何失衡問題，可以繼續放縱作息",
      "象徵事業將迎來爆發性擴張，應趁勢加碼槓桿",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你警覺到《惡魔》需要設界線克制的一面，切入合理；不過搭配《節制》時，重點是「漸進調和中道」而非極端嚴苛自罰。",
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
      "先抽離戰場徹底休養，避免在過載狀態下誤判",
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
      "真誠熱忱對接分工，能落地",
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
      "舊框架拆毀後清出夜空，反而騰出療癒與新願景空間",
      "代表只要保持樂觀祈禱，原本搖搖欲墜的舊模式就不會崩塌",
      "僅象徵長途海外旅行中的突發行程延誤",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你抓到了《高塔》衝擊帶來的震盪感，不算錯！只要把後面接著的《星星》連進來，就會看到崩塌後其實清出了療癒希望。",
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
      "保有直率真相與效率，並用溫柔同理語氣傳達",
      "用最快語速把所有不滿一次說完，不給對方回應空間",
      "完全保持沉默，期待對方自己猜中你的想法",
    ],
    correctIndex: 1,
    partialIndex: 2,
    partialNote: "你讀出了《寶劍騎士》直接明快的語速特性，合理不算錯；若再融合《聖杯皇后》的同理承接，溝會更有溫度而不傷人。",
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
      "時運週期已轉動，過度抓緊舊安全感反易錯失升級",
      "代表命運完全不可控，不需要做任何財務規劃",
      "表示過去的積蓄會立刻翻倍，可以安心停止努力",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你準確抓到了《星幣四》想守住安全感的本能，方向合理；但搭配《命運之輪》的變動時，過度緊抓反而容易錯失升級窗口。",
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
      "先靜心聆聽內在洞察，再用手邊工具精準落地顯化",
      "代表內心與外在行動完全分裂，無法達成共識",
      "只需模仿別人的成功模板，無需傾聽自己的想法",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你捕捉了《女祭司》先向內沉澱保密的特質，不算錯！若連上《魔術師》的顯化動能，便能看出沉澱完其實要主動落地發表。",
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
      "清醒告別不再滋養的舊局，轉向更寬廣的長遠版圖",
      "代表繞了一大圈之後，最後還是會回到原地不動",
      "象徵必須放棄所有個人興趣以換取基本溫飽",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你感受到了《聖杯八》轉身離開的失落感，切入合理；不過後接《權杖三》代表這不是賭氣迷惘，而是走向更開闊的長遠版圖。",
    explanation:
      "《聖杯八》是「主動割捨不再共鳴的舊成就」，緊接著《權杖三》面向大海等待商船，是一段極為成熟、由內而外升級的跨界旅程。",
  },
  {
    id: "cb-11",
    difficulty: "master",
    spreadContext: "轉型低谷期：現況《高塔》正位 × 建議／出口《星星》正位",
    cardAId: "major-16",
    cardBId: "major-17",
    question: "這組大牌連續號（XVI → XVII）並列時，最核心的轉折訊息是什麼？",
    options: [
      "先有一場破壞，接著一切依然毫無希望",
      "舊框架崩塌後，利於穩步重建",
      "代表立刻可以靠投機翻盤",
      "兩張牌元素完全抵銷，事件無任何進展",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你確實讀出了《高塔》帶來的劇烈崩解與失落感，切入合理不算錯！只是接續《星星》後，破壞往往成為重新校準希望的起點。",
    explanation: "《高塔》拆掉虛假安全感後緊接著《星星》的赤誠與希望，重點不是強撐舊牆，而是順勢清理後穩定復原。",
  },
  {
    id: "cb-12",
    difficulty: "master",
    spreadContext: "家族資產與事業傳承：《死神》正位 × 《錢幣十》正位",
    cardAId: "major-13",
    cardBId: "pentacles-10",
    question: "面對看似衝突的『結束』與『圓滿累積』，最精準的整合讀法為何？",
    options: [
      "所有財富與家族基業必定瞬間歸零",
      "舊模式需重組轉型才能延續",
      "代表近期絕對不要處理任何財務規劃",
      "象徵完全不必改變任何舊規矩",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你抓到了《死神》結束舊結構的衝擊，方向合理；若同時把《錢幣十》的長線根基連起來，會看見「重組後反而能延續傳承」。",
    explanation: "《死神》搭配《錢幣十》常見於企業交棒、組織重整或資產結構重新配置：唯有結束舊機制，長線價值才能傳承。",
  },
  {
    id: "cb-13",
    difficulty: "master",
    spreadContext: "突破瓶頸：《惡魔》逆位 × 《寶劍八》正位",
    cardAId: "major-15",
    cardAReversed: true,
    cardBId: "swords-8",
    question: "這組牌如何揭示個案正處於覺醒前的臨界點？",
    options: [
      "代表外在限制越來越嚴峻，完全無法脫身",
      "覺醒鬆綁已啟動，但自我設限念頭仍蒙住雙眼",
      "代表可以完全忽略所有現實風險",
      "顯示問題出在他人刻意阻撓，與自己心態無關",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你讀出了《寶劍八》依然存在的受困感，合理不算錯！但搭配《惡魔逆位》一起看，其實已經出現「準備鬆綁、踏出第一步」的轉機。",
    explanation: "《惡魔》逆位代表鬆綁意願浮現，《寶劍八》指出殘留的心智盲點；兩牌並讀強調『門已開，只是還在適應光線』。",
  },
  {
    id: "cb-14",
    difficulty: "master",
    spreadContext: "職場創業 · 靈感落地",
    cardAId: "wands-1",
    cardBId: "pentacles-8",
    question: "《權杖王牌》與《星幣八》並見，對於新啟動的副業或專題有何指引？",
    options: [
      "點子雖然熱烈，但缺乏市場需求不適合投入過多時間",
      "將初期熱情轉為日常練習，把點子打磨成實力",
      "只需靠靈感爆發衝刺一週，不必建立固定作業流程",
      "代表這份副業將自動帶來被動收入，無須親自打磨",
    ],
    correctIndex: 1,
    partialIndex: 2,
    partialNote: "你抓到了《權杖王牌》初期點火爆發的特質，方向合理；若再連上《星幣八》的工匠打磨，就會明白熱情還需靠日常紀律累積。",
    explanation: "火元素《權杖王牌》負責點燃原初動能，土元素《星幣八》則將火花收斂成日復一日的精進工序——熱情配上紀律最具長線複利。",
  },
  {
    id: "cb-15",
    difficulty: "master",
    spreadContext: "人際合作 · 檯面下動機",
    cardAId: "cups-9",
    cardBId: "swords-7",
    question: "合作條件開得很誘人，卻抽出《聖杯九》配《寶劍七》，該如何判讀？",
    options: [
      "對方條件誠意十足，可以跳過合約審閱直接簽字合作",
      "表面看似皆大歡喜，實則暗藏未揭露條款與盤算",
      "雙方根本沒有合作基礎，建議當場翻臉並終止往來",
      "僅代表你個人野心太大，應該主動調降所有報價條件",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你看見了《聖杯九》表面條件令人心動的一面，不算錯；但旁邊跟著《寶劍七》，提醒務必核對隱藏條款而非直接跳過審閱。",
    explanation: "《聖杯九》呈現令人滿意的表象與誘因，《寶劍七》卻警示資訊不對稱或留有一手——簽約前務必逐條查核權利義務。",
  },
  {
    id: "cb-16",
    difficulty: "advanced",
    spreadContext: "生活節奏 · 多線並行",
    cardAId: "major-14",
    cardBId: "pentacles-2",
    question: "同時兼顧工作、進修與家庭時抽到《節制》配《星幣二》，核心提醒為何？",
    options: [
      "必須立刻放棄其中兩項目標，只保留單一生活重心",
      "透過彈性配比與動態微調，在變動中維持平衡",
      "代表外在壓力很快自動歸零，不必重新安排時間表",
      "顯示目前規劃完全失敗，應把所有事務全權外包他人",
    ],
    correctIndex: 1,
    partialIndex: 0,
    partialNote: "你留意到了多線並行的負荷感，判斷合理不算錯；不過《節制》加《星幣二》偏重「動態調和配比」，未必需要一刀切放棄。",
    explanation: "《節制》象徵內在節律煉金，《星幣二》展現雙手動態平衡——兩者合讀鼓勵以彈性時間配比取代僵化硬撐。",
  },
  {
    id: "cb-17",
    difficulty: "master",
    spreadContext: "真相釐清 · 破霧時刻",
    cardAId: "major-18",
    cardBId: "swords-1",
    question: "長期疑慮未解時抽到《月亮》配《寶劍王牌》，最貼切的轉折敘事是？",
    options: [
      "迷霧將會無限期加深，短期內不可能查出任何真相",
      "用客觀證據與坦誠提問切開迷霧，看清事實",
      "應該繼續依賴直覺猜測，避免直接開口詢問當事人",
      "代表焦慮全無根據，可以完全忽略先前發現的矛盾點",
    ],
    correctIndex: 1,
    partialIndex: 2,
    partialNote: "你感應到了《月亮》的深層直覺與不確定感，方向合理；但加上《寶劍王牌》後，解方正是主動用理性提問與證據切開迷霧。",
    explanation: "《月亮》代表潛意識投影與資訊模糊，《寶劍王牌》則是劃破黑夜的理性之刃——停止腦補、查證事實就是破局點。",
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
      "「如其在上，如其在下」：將意念顯化為現實",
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
      "陰陽平衡門檻，超越二元對立",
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
      "僅照亮腳前一步，提醒先走好眼前並為後人留光",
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
      "水瓶、天蠍、獅子、金牛固定軸",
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
      "白玫瑰象徵淨化不朽，朝陽代表告別後的新生",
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
      "紮根現實與潛意識之間，在真誠中實現內外滋養",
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
      "摩羯座（對掌控與安全感的執著）",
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
      "Geburah（嚴厲）：透過摩擦與匱乏逼出界線成長",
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
      "文明規範、野性本能與潛意識",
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
      "天秤座",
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
      "水土陰性承載易達豐收，火風陽性發散易過載觸底",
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
      "歷經淬鍊後的整合圓滿，並準備開啟新循環",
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
      "自我建立、心靈淬鍊、靈性整合",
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
      "羊頭象徵牡羊，盔甲代表紀律",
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
      "射手座",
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
      "Kether（王冠）：四元素最純粹的原始種子",
      "Malkuth（王國）——代表完全落地的物質終點",
      "Yesod（基礎）——代表夢境與潛意識反映",
      "Hod（榮耀）——代表理性分析與語言邏輯",
    ],
    correctIndex: 0,
    explanation:
      "四張 Ace 皆對應第一質點 Kether（王冠），象徵火、水、風、土四股力量在源頭湧現的純粹起點；十號牌則對應最底層的 Malkuth（王國）。",
  },
  {
    id: "sy-17",
    difficulty: "master",
    category: "星象對應",
    cardId: "wands-2",
    question: "依黃金黎明（Golden Dawn）黃道旬度（Decan）系統，《權杖二》對應哪個星座旬度與行星守護？",
    options: [
      "牡羊座第一旬（火星）：象徵統治權與先驅意志",
      "雙魚座第三旬（火星守護）——象徵夢境消融",
      "摩羯座第二旬（土星守護）——象徵緩慢保守累積",
      "天秤座第一旬（月亮守護）——象徵純粹情緒妥協",
    ],
    correctIndex: 0,
    explanation: "小牌 2–10 依黃道 36 旬度排列；《權杖二》為牡羊座 0°–10°（火星主宰），故在《托特》又稱 Dominion，展現剛猛而具格局的企圖心。",
  },
  {
    id: "sy-18",
    difficulty: "master",
    category: "卡巴拉與數字",
    cardId: "major-11",
    question: "在卡巴拉生命之樹中，《正義》對應哪一組質點間的連結與希伯來字母意象？",
    options: [
      "從王國（Malkuth）直通王冠（Kether）",
      "連結 Geburah 與 Tiphareth（Lamed）",
      "僅代表純粹的物質財富累積，不涉及生命之樹",
      "對應天蠍座的《死神》路徑",
    ],
    correctIndex: 1,
    explanation: "Lamed（ל）對應天秤座與平衡校正，在生命之樹位於第 22 條路徑，連結嚴峻的 Geburah 與核心和諧的 Tiphareth。",
  },
  {
    id: "sy-19",
    difficulty: "master",
    category: "星象對應",
    cardId: "cups-5",
    question: "依黃金黎明黃道旬度對應，《聖杯五》為何同時帶有深沉失落與強烈內耗感？",
    options: [
      "對應天蠍第一旬（火星），水深情疊加火星執念",
      "因為對應雙子座第一旬（木星守護），代表資訊過多",
      "因為對應獅子座第二旬（太陽守護），代表過度張揚",
      "因為完全不含任何行星守護力量",
    ],
    correctIndex: 0,
    explanation: "《聖杯五》為天蠍座 0°–10°（火星主宰），情緒深刻且帶有懊悔張力；偉特構圖中遠方的橋與兩座立杯提醒仍有修復與延續的可能。",
  },
  {
    id: "sy-20",
    difficulty: "master",
    cardId: "pentacles-8",
    category: "星象對應",
    question: "在黃金黎明《Book T》體系中，《星幣八》對應哪個星座旬度與星體守護？",
    options: [
      "處女座第一旬（太陽守護）：精細打磨與專注",
      "摩羯座第三旬（水星守護）：宏大權力與階級秩序",
      "金牛座第二旬（月亮守護）：感官享受與安逸守成",
      "雙子座第一旬（木星守護）：跨界社交與快速擴張",
    ],
    correctIndex: 0,
    explanation: "《星幣八》在《Book T》稱為『謹慎之主（Lord of Prudence）』，對應處女座 0°–10°（太陽守護），展現專注於單一技藝、反覆打磨品質的職人精神。",
  },
  {
    id: "sy-21",
    difficulty: "master",
    cardId: "major-1",
    category: "卡巴拉與數字",
    question: "《魔術師》在黃金黎明卡巴拉體系中對應希伯來字母 Beth，連結哪兩個源質？",
    options: [
      "Kether（王冠）與 Binah（理解）：靈感化為結構",
      "Tiphareth（美）與 Malkuth（王國）：純粹情感的落地體驗",
      "Chesed（慈悲）與 Netzach（勝利）：藝術靈感的浪漫流動",
      "Hod（榮耀）與 Yesod（基礎）：潛意識夢境的內在投射",
    ],
    correctIndex: 0,
    explanation: "《魔術師》對應第 12 路徑（字母 Beth，意為『房屋／容器』），由水星守護，橫跨 Kether（王冠）與 Binah（理解），象徵將最高意志導入可運作的心智容器。",
  },
  {
    id: "sym-20",
    difficulty: "master",
    category: "星象對應",
    cardId: "wands-2",
    question: "在黃金黎明《Book T》36 旬度系統中，《權杖二》對應牡羊座第一旬（0°–10°），其迦勒底主星與頭銜為何？",
    options: [
      "金星在牡羊座，頭銜為「和諧與和平之主（Lord of Peace）」",
      "火星在牡羊座，頭銜為「主宰之主（Lord of Dominion）」",
      "土星在牡羊座，頭銜為「重擔與壓迫之主（Lord of Oppression）」",
      "月亮在牡羊座，頭銜為「幻象與迷霧之主（Lord of Illusionary Success）」",
    ],
    correctIndex: 1,
    explanation: "《權杖二》是黃道 36 旬度的起點（牡羊座 0°–10°），由火星守護（入廟強化），故在 Book T 中稱為「Lord of Dominion（主宰之主）」，展現強烈的開創意志與掌控欲。",
  },
  {
    id: "sym-21",
    difficulty: "master",
    category: "星象對應",
    cardId: "cups-5",
    question: "《聖杯五》在黃金黎明體系中對應天蠍座第一旬（0°–10°），哪一顆行星落入天蠍座造就了「愉悅失落之主」的張力？",
    options: [
      "火星落入天蠍座，激發強烈執著與失落痛感",
      "木星落入天蠍座，帶來毫無阻礙的物質繁榮與外在掌聲",
      "太陽落入天蠍座，象徵完全無憂無慮的童年快樂與天真",
      "水星落入天蠍座，只涉及純粹冷靜的商業數據分析計算",
    ],
    correctIndex: 0,
    explanation: "《聖杯五》為火星在天蠍座（Book T 稱 Lord of Loss in Pleasure），火星的炙熱撞擊天蠍的深水執念，讓人難以輕易放下打翻的三只杯子。",
  },
  {
    id: "sym-22",
    difficulty: "master",
    category: "星象對應",
    cardId: "pentacles-9",
    question: "《錢幣九》牌面上女性在豐盛莊園中與馴鷹獨處，對應處女座第二旬（10°–20°），其迦勒底主星是？",
    options: [
      "火星，象徵必須透過激烈武力爭奪才能守住眼前的土地財產",
      "金星，帶來自律耕耘後的物質收穫與優雅享受",
      "土星，代表極端貧困匱乏且完全無法享受任何生活品質與美感",
      "天王星，預示整座莊園將在短期內因為劇烈變動而徹底消失",
    ],
    correctIndex: 1,
    explanation: "《錢幣九》對應金星在處女座（Book T 稱 Lord of Material Gain），結合處女座的精工自律與金星的品味豐足，呈現獨立而從容的收成。",
  },
  {
    id: "sym-23",
    difficulty: "master",
    category: "星象對應",
    cardId: "swords-8",
    question: "《寶劍八》對應雙子座第一旬（0°–10°），Book T 稱為「受干預之力量（Lord of Shortened Force）」，其主星為？",
    options: [
      "木星在雙子座，過度發散的念頭彼此牽制反成枷鎖",
      "土星在雙子座，代表外在鐵鍊將當事人永久鎖在實體地牢裡",
      "太陽在雙子座，象徵無比清晰的決斷力與暢通無阻的行動路線",
      "火星在雙子座，意味著立刻拔出八把寶劍主動向外界發起攻擊",
    ],
    correctIndex: 0,
    explanation: "木星在雙子座屬於「落陷（Detriment）」，過多彼此矛盾的觀點與設想讓心智陷入自我干擾，正如牌面上寬鬆的布條與未被綁死的雙腳。",
  },
  {
    id: "sym-24",
    difficulty: "advanced",
    category: "卡巴拉與數字",
    cardId: "wands-6",
    question: "在生命之樹（Tree of Life）中，四張小阿爾克那「6 號牌」共同對應哪一個核心源質？",
    options: [
      "Malkuth（王國），代表所有元素能量抵達最末端的物質結算",
      "Tiphareth（美／和諧），象徵太陽般的平衡與階段勝利",
      "Geburah（嚴厲），專指劇烈的衝突考驗與不得不為的割捨",
      "Kether（王冠），表示尚未分化的純粹靈感種子與最初起點",
    ],
    correctIndex: 1,
    explanation: "四張 6 號牌（權杖六、聖杯六、寶劍六、錢幣六）皆對應第 6 源質 Tiphareth（美），在歷經 5 號牌（Geburah 考驗）後重獲和諧、流動與平衡。",
  },
  {
    id: "sym-25",
    difficulty: "master",
    category: "星象對應",
    cardId: "cups-10",
    question: "黃金黎明 36 旬度依「迦勒底行星順序（Chaldean Order）」循環排布，這七顆古典行星由慢到快的正確序列是？",
    options: [
      "太陽 → 月亮 → 水星 → 金星 → 火星 → 木星 → 土星",
      "土星 → 木星 → 火星 → 太陽 → 金星 → 水星 → 月亮",
      "火星 → 金星 → 水星 → 月亮 → 太陽 → 土星 → 木星",
      "月亮 → 火星 → 水星 → 木星 → 金星 → 土星 → 太陽",
    ],
    correctIndex: 1,
    explanation: "古典占星的迦勒底行星順序依視運行速度由最慢至最快排列：土星、木星、火星、太陽、金星、水星、月亮，自牡羊座第一旬（火星）起循環 36 旬。",
  },
  {
    id: "sym-26",
    difficulty: "advanced",
    category: "圖像象徵",
    cardId: "major-14",
    question: "1909 偉特版《節制》牌面中，天使一腳踩在水中、一腳踏在陸地，這個構圖核心象徵什麼？",
    options: [
      "象徵案主應該徹底放棄理性規劃，完全交給情緒直覺做決定",
      "連結潛意識流動與現實根基，在兩極間找到配比",
      "暗示目前正處於進退兩難的僵局，無論往哪邊走都會陷入困境",
      "代表這是一張純粹與海外長途航海旅遊有關的交通運勢牌",
    ],
    correctIndex: 1,
    explanation: "水代表潛意識與情感，陸地代表現實與物質；《節制》天使同時連結兩者並讓水流在雙杯間往復傾注，象徵高階的煉金調和與中庸節奏。",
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
      "可能過度樂觀、曝光過頭，或急於求掌聲而漏看細節",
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
      "火風助燃極快，須防衝過頭",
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
      "水火包夾風衝突，回共同目標",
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
      "短期不宜強求速成，將進入休養與整理思緒期",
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
      "主動打破慣性並重建結構",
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
      "觸及生命主軸與深層轉折",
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
      "熱情與願景到位，但缺乏現金流與落地執行紀律",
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
      "視為潛藏氛圍與顧慮的輔助",
      "只有在抽到壞牌時才看牌底暗牌",
      "牌底暗牌只用來預測三年後的財運",
    ],
    correctIndex: 1,
    explanation:
      "牌底暗牌提供「隱性底色」，說明案主在問這個問題時心底隱約的不安或渴望（如《月亮》代表迷惘或恐懼），但核心結論仍以桌面主牌位為準。",
  },
  {
    id: "pos-9",
    difficulty: "master",
    category: "元素尊貴",
    cardId: "wands-6",
    contextBox: "三牌並排：左《聖杯七》（水） × 中《權杖六》（火） × 右《聖杯三》（水）。",
    question: "在三牌夾擊的元素尊貴（Elemental Dignity）判讀中，火牌被兩張水牌包夾代表什麼？",
    options: [
      "外在勝利動能大幅增強，可毫無阻礙衝刺",
      "火被水削弱，易因情緒分散無力",
      "代表完全沒有任何情緒干擾",
      "三張牌彼此完全中性，沒有交互影響",
    ],
    correctIndex: 1,
    explanation: "古典元素尊貴中『水克火』。核心火牌被左右水牌夾擊時，會呈現外熱內濕、猶豫感性牽動行動決斷的狀態。",
  },
  {
    id: "pos-10",
    difficulty: "master",
    category: "元素尊貴",
    cardId: "pentacles-8",
    contextBox: "三牌並排：左《寶劍九》（風） × 中《錢幣八》（土） × 右《權杖七》（火）。",
    question: "主軸土元素牌《錢幣八》左右分別為風與火時，最精準的動態讀法為何？",
    options: [
      "代表工作完全停擺不必努力",
      "風火耗土，宜收斂回單一步驟",
      "風火自動相生為純粹的水元素療癒",
      "土元素會把左右兩張牌完全消滅",
    ],
    correctIndex: 1,
    explanation: "當土牌處於風（思辨壓力）與火（急迫競爭）之間，雖有行動與思考，卻極易產生『做得很多但心神極累』的內耗。",
  },
  {
    id: "pos-11",
    difficulty: "master",
    category: "牌位語境",
    cardId: "pentacles-4",
    contextBox: "同一張《錢幣四》正位，出現在『建議（Advice）』牌位。",
    question: "與出現在『阻礙位』不同，當它落在『建議位』時應如何翻轉解讀？",
    options: [
      "無論哪個位置都代表小氣貪婪",
      "先守住現金流與既有成果",
      "代表立刻把所有積蓄全部捐出",
      "代表一定要馬上離職創業",
    ],
    correctIndex: 1,
    explanation: "《錢幣四》在阻礙位可能是固執守成；但在建議位則是很務實的防禦策略——先築穩底盤、控管支出與情緒界線。",
  },
  {
    id: "pos-12",
    difficulty: "master",
    category: "元素尊貴",
    cardId: "major-1",
    contextBox: "五牌陣中出現 3 張風元素牌（寶劍）＋ 1 張《魔術師》＋ 0 張土元素牌（錢幣）。",
    question: "這種『元素嚴重失衡（缺土多風）』的盤面，最先要給個案的提醒是什麼？",
    options: [
      "想法與資源規劃已完美落地，可直接大量融資",
      "思維溝通活躍，但缺土顯示落地與預算控管不足",
      "代表個案完全沒有溝通能力",
      "必須立刻把所有點子全部放棄",
    ],
    correctIndex: 1,
    explanation: "進階全盤掃描必看『元素分佈』。風過盛而無土，常表現為討論熱烈卻停留在紙上談兵，落地清單是最關鍵解法。",
  },
  {
    id: "pos-13",
    difficulty: "master",
    category: "元素尊貴",
    cardId: "wands-8",
    contextBox: "黃金黎明三牌元素尊貴規則：左牌《聖杯四》（水）— 中央主牌《權杖八》（火）— 右牌《聖杯七》（水）。",
    question: "在此三牌配置下，中央主牌《權杖八》的能量呈現哪種尊貴狀態？",
    options: [
      "受到左右兩張水牌強力助燃，行動速度會比平常快上兩倍以上",
      "受兩側對立水元素夾擊而「極度削弱」，急進受情緒牽制",
      "水與火在黃金黎明規則中屬於完全中性，彼此不會產生任何影響",
      "代表這組三牌完全失效，必須立刻把所有牌收回牌疊重新洗牌",
    ],
    correctIndex: 1,
    explanation: "在黃金黎明元素尊貴中，火與水互為「相剋對立（Ill-Dignified）」。當火牌夾在兩張水牌之間時，原本迅捷的《權杖八》會被猶豫與情緒雜訊拖慢。",
  },
  {
    id: "pos-14",
    difficulty: "master",
    category: "元素尊貴",
    cardId: "swords-1",
    contextBox: "三牌組合：左牌《權杖三》（火）— 中央主牌《寶劍王牌》（風）— 右牌《權杖六》（火）。",
    question: "左右兩張火元素牌如何影響中央的風元素《寶劍王牌》？",
    options: [
      "火與風互為相剋元素，會讓《寶劍王牌》的洞見徹底失去效用",
      "火風相生形成「極度尊貴」，清晰決斷迅速轉化為行動",
      "火牌會把風牌轉化為土元素，代表此事必須再拖延三年才能動工",
      "兩張火牌彼此抵消，使中央主牌只能解讀為內在夢境與情緒幻想",
    ],
    correctIndex: 1,
    explanation: "火與風在黃金黎明尊貴體系中「相生助力（Well-Dignified）」。兩側火牌為中央的風牌注入強大執行燃料，讓想法快速拍板並看見成果。",
  },
  {
    id: "pos-15",
    difficulty: "advanced",
    category: "元素尊貴",
    cardId: "pentacles-3",
    contextBox: "三牌組合：左牌《聖杯二》（水）— 中央主牌《錢幣三》（土）— 右牌《寶劍九》（風）。",
    question: "中央土牌左鄰水（友善）、右鄰風（對立），實務上該如何解讀這組「一助一剋」的張力？",
    options: [
      "直接忽略右牌的風元素焦慮，單獨把整組牌當成百分之百順遂來看",
      "合作默契滋養專業落地，但須克服過度擔憂與完美焦慮",
      "代表土元素與水元素完全衝突，應該立刻拆夥並終止目前所有合作",
      "意味著中央的《錢幣三》能量歸零，整件事不會有任何實際進展",
    ],
    correctIndex: 1,
    explanation: "當主牌一側友善（水生土）、一側對立（風剋土）時，屬於「中性拉扯」：正面資源（《聖杯二》的默契）存在，但須刻意管理右側《寶劍九》的焦慮干擾。",
  },
  {
    id: "pos-16",
    difficulty: "advanced",
    category: "牌位語境",
    cardId: "cups-9",
    contextBox: "五牌陣中，《聖杯九》正位落在「潛在盲點／需要注意的阻礙」位置。",
    question: "這張俗稱「許願牌」的吉牌落在阻礙位時，最精準的讀法為何？",
    options: [
      "只要看到《聖杯九》正位，即使在阻礙位也代表完全沒有任何問題",
      "警戒過度自滿、安於現狀或沉溺舒適圈而忽略長遠隱患",
      "代表案主的所有願望都將徹底落空，接下來半年完全沒有好運",
      "意味著必須立刻捐出全部存款才能化解這個牌位帶來的厄運",
    ],
    correctIndex: 1,
    explanation: "牌位語境優先於單牌吉凶印象。《聖杯九》在阻礙位常指向「太快滿足於小成」、忽略他人感受，或因安逸而失去前進警覺。",
  },
  {
    id: "pos-17",
    difficulty: "master",
    category: "元素尊貴",
    cardId: "major-11",
    contextBox: "三牌陣中，左牌《錢幣四》（土）— 中央《正義》（風・天秤）— 右牌《錢幣八》（土）。",
    question: "大牌《正義》（風元素）夾在兩張土元素之間，在尊貴互動上反映出什麼現實處境？",
    options: [
      "風與土同屬相生組，代表合約談判會在完全無阻礙下自動完成",
      "理智原則與既得利益、繁瑣程序拉扯，裁決推進偏慢",
      "代表案主應該徹底放棄所有法律規範，單純憑個人喜好隨意簽約",
      "顯示大牌完全不參與元素互動，左右兩張錢幣牌可以完全不看",
    ],
    correctIndex: 1,
    explanation: "風與土在黃金黎明規則中互為對立：風求敏捷與理想原則，土重保守與既得結構。《正義》夾於兩張土牌間，常對應制度僵化、審批繁瑣或利益難以割捨。",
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
      "侍者是好奇試水溫起步，騎士是全速衝鋒執行",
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
      "凝視密閉聖杯，先內在澄明再溫柔回應",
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
      "穩健掌舵，精通資源調度與風險控管",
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
      "歷經考驗後以澄明智慧劃界線，求真無惡意",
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
      "擅長營造心動氛圍，但情緒起伏大難續航",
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
      "權杖騎士由熱情冒險驅動；寶劍騎士由邏輯求真驅動",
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
      "以踏實初學者心態投入長期變現技能",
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
      "兼具向日葵感染力與黑貓獨立直覺",
      "表示完全不適合擔任團隊領導者",
      "代表過度依賴外界認可才能建立自信",
    ],
    correctIndex: 1,
    explanation:
      "《權杖皇后》是火元素中「向內成熟又向外發光」的典範——她的自信不必靠打壓別人獲得，而是自帶溫度、幽默感與清楚主見。",
  },
  {
    id: "ct-9",
    difficulty: "advanced",
    category: "溝通原型",
    cardId: "swords-11",
    contextBox: "職場情報與團隊溝通議題抽到《寶劍侍者》正位。",
    question: "《寶劍侍者》在實務修煉中的光明面與陰影面（過度展現）分別是？",
    options: [
      "光明面是盲目服從權威；陰影面是完全不敢提出任何疑問或建議",
      "光明面是敏銳求證與好奇；陰影面是愛八卦、急著挑刺",
      "光明面是高度穩重保守；陰影面是過度沉浸在浪漫不實的幻想裡",
      "光明面是擅長實體理財；陰影面是完全缺乏邏輯思辨與表達能力",
    ],
    correctIndex: 1,
    explanation: "《寶劍侍者》站在風勢強勁的高地警覺觀望，代表極佳的資訊雷達與學習速度；但若失去同理與查證耐心，就容易流於口快傷人或傳播流言。",
  },
  {
    id: "ct-10",
    difficulty: "advanced",
    category: "執行原型",
    cardId: "pentacles-12",
    contextBox: "四位騎士中，唯獨《錢幣騎士》的坐騎四蹄穩穩站立在田野上而非奔馳。",
    question: "這個獨特構圖揭示了《錢幣騎士》在長期專案中最核心的優勢與盲點？",
    options: [
      "優勢是極度擅長即興救火；盲點是三分鐘熱度且容易半途而廢",
      "優勢是可靠耐力與穩定交付；盲點是過於固執、缺乏彈性",
      "優勢是情緒感染力極強；盲點是做決定完全憑當下心情起伏",
      "優勢是喜歡不斷推翻重來；盲點是完全不重視細節與品質標準",
    ],
    correctIndex: 1,
    explanation: "《錢幣騎士》是四騎士中最慢卻最能走到終點的一位。他值得託付需要長線耕耘的任務，但在需要快速轉向的環境裡容易顯得墨守成規。",
  },
  {
    id: "ct-11",
    difficulty: "master",
    category: "滋養原型",
    cardId: "pentacles-13",
    contextBox: "在『如何照顧身心與經營日常』位抽到《錢幣皇后》正位。",
    question: "與《聖杯皇后》相比，《錢幣皇后》表達關愛與安全感最典型的語言是什麼？",
    options: [
      "透過長時間徹夜談心與解讀夢境象徵，完全不在意現實生活細節",
      "把溫暖落實在飲食、環境、財務秩序與具體照料上",
      "用尖銳精準的邏輯辯論幫對方快速找出所有思考盲點與錯誤",
      "鼓勵對方立刻辭掉現有工作，展開一場毫無計畫的即興冒險旅行",
    ],
    correctIndex: 1,
    explanation: "《錢幣皇后》雙手捧著星幣、身處繁茂花園，她的愛非常「接地氣」——一頓熱飯、整潔的空間、穩妥的儲蓄與不慌不忙的陪伴。",
  },
  {
    id: "ct-12",
    difficulty: "master",
    category: "決策原型",
    cardId: "swords-14",
    contextBox: "詢問法務、合約審查或高階主管的決策風格，抽到《寶劍國王》正位。",
    question: "《寶劍國王》正面端坐王座、手持微傾長劍，面對這位對象最有效的溝通策略是？",
    options: [
      "主打溫情攻勢與感性訴求，盡量避免提及具體數字與合約條款",
      "用結構化事實、清晰論點與專業原則直球對談",
      "採取模糊含蓄的暗示方式，期待對方主動猜出你未說出口的需求",
      "透過誇張的口號與即興承諾營造氣氛，先答應再慢慢補齊細節",
    ],
    correctIndex: 1,
    explanation: "《寶劍國王》是風元素的最高掌舵者，重視客觀標準、誠實與邏輯自洽；與其周旋於情緒試探，不如帶著紮實論據與透明條件直接對齊。",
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


export interface AcademyTripleCardSlot {
  cardId: string;
  position: string;
  reversed?: boolean;
}

export interface AcademyTripleQuestion {
  id: string;
  difficulty: "advanced" | "master";
  spreadTitle: string;
  context: string;
  cards: [AcademyTripleCardSlot, AcademyTripleCardSlot, AcademyTripleCardSlot];
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  /** Optional index of a reasonable single-card / partial link that should NOT be marked wrong */
  partialIndex?: number;
  partialNote?: string;
  explanation: string;
}

/** Deterministic option shuffle so learners cannot memorize A/B/C/D positions */
export function shuffleOptionsDeterministic<T>(
  options: readonly T[],
  correctIndex: number,
  seed: number,
  partialIndex?: number
): { options: T[]; correctIndex: number; partialIndex?: number } {
  const indexed = options.map((opt, idx) => ({
    opt,
    isCorrect: idx === correctIndex,
    isPartial: partialIndex !== undefined && idx === partialIndex,
    weight: ((idx + 1) * 2654435761 + seed * 1597334677) >>> 0,
  }));
  indexed.sort((a, b) => a.weight - b.weight);
  const nextPartial = indexed.findIndex((item) => item.isPartial);
  return {
    options: indexed.map((item) => item.opt),
    correctIndex: indexed.findIndex((item) => item.isCorrect),
    partialIndex: nextPartial >= 0 ? nextPartial : undefined,
  };
}

/** 10 Length-Balanced 3-Card Spread Synthesis Questions (Past/Present/Future, Situation/Action/Outcome, Mind/Body/Spirit) */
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
