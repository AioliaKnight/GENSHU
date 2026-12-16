/**
 * GENSHU · 玄樞 — 中華古典面相原典資料庫（《麻衣神相》《神相全編》《柳莊相法》《冰鑑》）
 *
 * 依「一命二運三風水，四積陰德五讀書，六名七相」位階編纂：
 * - 面相十二宮完整原典（含互動人面 SVG 座標與流年年齡段）
 * - 五官（保壽・監察・審辨・出納・採聽）自檢特徵庫
 * - 五色氣色診候（銜接八字喜用五行與日常作息調候）
 * - 《冰鑑》神・骨・氣・色四綱（相隨心轉・非宿命論）
 */

export type WuXingKey = "木" | "火" | "土" | "金" | "水";

export interface FacePalaceCanon {
  id: string;
  name: string;
  anatomicalSite: string;
  zone: "上停" | "中停" | "下停";
  ageRangeLabel: string;
  ageMin: number;
  ageMax: number;
  /** Normalized SVG coordinates on 260x320 archival face blueprint */
  cx: number;
  cy: number;
  classicalCitation: string;
  balancedSign: string;
  tensionSign: string;
  modernGuidance: string;
}

export interface FiveOfficerOption {
  id: string;
  label: string;
  trait: string;
  strength: string;
  careNote: string;
}

export interface FiveOfficerCanon {
  id: "brow" | "eye" | "nose" | "mouth" | "ear";
  classicalTitle: string;
  organName: string;
  coreRole: string;
  classicQuote: string;
  options: FiveOfficerOption[];
}

export interface ComplexionCanon {
  id: "radiant" | "pale" | "flushed" | "sallow" | "dull_dark" | "greenish";
  label: string;
  element: WuXingKey;
  tcmSignal: string;
  modernCause: string;
  recoveryAction: string;
}

export interface BingJianPillar {
  code: string;
  title: string;
  quote: string;
  modernTranslation: string;
  practiceTip: string;
}

export const FACE_TWELVE_PALACES: FacePalaceCanon[] = [
  {
    id: "ming",
    name: "命宮",
    anatomicalSite: "印堂（兩眉之間）",
    zone: "中停",
    ageRangeLabel: "28 歲主軸・貫穿終身氣場",
    ageMin: 26,
    ageMax: 30,
    cx: 130,
    cy: 118,
    classicalCitation: "《麻衣神相》：印堂光明如鏡，主學問有成、心胸舒展；忌鎖眉紋深與晦暗。",
    balancedSign: "印堂開闊約兩指寬、膚色明潤無雜紋，代表思慮清明、抗壓彈性佳。",
    tensionSign: "眉心常緊鎖或顯暗沉，多反映近期過度焦慮、思慮過載或睡眠不足。",
    modernGuidance: "日常可刻意放鬆眉間肌（減少 FACS AU4 皺眉張力），遇重大抉擇前先深呼吸舒展眉心。",
  },
  {
    id: "caibo",
    name: "財帛宮",
    anatomicalSite: "鼻頭（準頭）與左右鼻翼（蘭台・廷尉）",
    zone: "中停",
    ageRangeLabel: "44–50 歲財庫收成期",
    ageMin: 44,
    ageMax: 50,
    cx: 130,
    cy: 176,
    classicalCitation: "《神相全編》：鼻為財星，準頭豐圓、鼻翼有收，主理財有度、聚財安穩。",
    balancedSign: "鼻準圓潤、鼻翼對稱有包覆感、氣色微黃明潤，代表現金流管理穩健。",
    tensionSign: "鼻頭泛紅燥熱或兩翼過薄，常提示情緒化消費、短期周轉壓力或脾胃火旺。",
    modernGuidance: "配合本命八字財星節奏，建立自動分帳與預備金紀律，比單靠直覺進出更能守財。",
  },
  {
    id: "xiongdi",
    name: "兄弟宮",
    anatomicalSite: "左右雙眉（羅計）",
    zone: "上停",
    ageRangeLabel: "31–34 歲同儕與夥伴運",
    ageMin: 31,
    ageMax: 34,
    cx: 96,
    cy: 112,
    classicalCitation: "《麻衣神相》：眉為保壽官，清秀長過目者，主手足和睦、平輩得助。",
    balancedSign: "眉形整齊清順、毛流不散亂，代表與平輩同事溝通順暢、人際界線清楚。",
    tensionSign: "眉尾散亂或壓眼過重，容易在團隊合作中攬責過多或因急躁起摩擦。",
    modernGuidance: "整理雜眉能讓視覺神態更俐落；合作專案前先把權責與分潤寫清，最能護住同儕情誼。",
  },
  {
    id: "tianzhai",
    name: "田宅宮",
    anatomicalSite: "眉眼之間（上眼瞼）",
    zone: "中停",
    ageRangeLabel: "35–40 歲資產與居所期",
    ageMin: 35,
    ageMax: 40,
    cx: 164,
    cy: 124,
    classicalCitation: "《柳莊相法》：田宅開闊明潤，主居安業穩、長線資產累積有成。",
    balancedSign: "眉眼距離適中舒展、眼皮不浮腫，代表居住與生活節奏安定、能守長線。",
    tensionSign: "眼瞼凹陷暗沉或浮腫，多與長期熬夜、過度勞累或居住環境不安定相關。",
    modernGuidance: "把居家與書桌環境整理清爽（呼應「三風水」），穩定作息能迅速改善眼周氣色。",
  },
  {
    id: "nannv",
    name: "男女宮",
    anatomicalSite: "下眼瞼（淚堂・臥蠶）",
    zone: "中停",
    ageRangeLabel: "子息、創造力與親密滋養",
    ageMin: 35,
    ageMax: 45,
    cx: 96,
    cy: 146,
    classicalCitation: "《麻衣神相》：淚堂飽滿明潤如蠶，主氣血充盈、子息與創作緣深。",
    balancedSign: "下眼瞼飽滿微潤無黑青陰影，代表腎氣與精力充沛、情感表達自然溫暖。",
    tensionSign: "淚堂乾癟發黑或浮腫，常是熬夜耗神、用眼過度或情緒長期壓抑的生理警訊。",
    modernGuidance: "此處最誠實反映睡眠與元氣儲備；連續七天提早一小時入睡，氣色變化肉眼可見。",
  },
  {
    id: "nupu",
    name: "奴僕宮",
    anatomicalSite: "下巴兩側（地閣・腮骨旁）",
    zone: "下停",
    ageRangeLabel: "51 歲後晚景與團隊向心力",
    ageMin: 51,
    ageMax: 99,
    cx: 170,
    cy: 238,
    classicalCitation: "《神相全編》：地閣方圓厚實，主晚運安穩、下屬與客戶追隨度高。",
    balancedSign: "下顎線條穩實飽滿、左右對稱，代表具備長期承載力與帶團隊的厚實度。",
    tensionSign: "下頷過尖削或咬肌長期緊繃，提醒別事必躬親，須建立制度與授權習慣。",
    modernGuidance: "練習適度授權與建立長期信任網（呼應「四積陰德」），能為中晚年累積深厚護城河。",
  },
  {
    id: "qiqie",
    name: "妻妾宮",
    anatomicalSite: "眼尾至太陽穴（魚尾・奸門）",
    zone: "中停",
    ageRangeLabel: "親密關係與長期伴侶互動",
    ageMin: 28,
    ageMax: 45,
    cx: 190,
    cy: 136,
    classicalCitation: "《麻衣神相》：奸門平滿光澤，主伴侶和諧；忌凹陷晦暗與乾裂雜紋。",
    balancedSign: "太陽穴飽滿平滑、膚色均勻，代表親密關係互動舒展、情緒承接穩定。",
    tensionSign: "眼尾乾暗凹陷或青筋明顯，常與近期情感內耗、溝通卡關或過度緊繃有關。",
    modernGuidance: "搭配雙人三脈合盤核對彼此需求，減少冷戰與猜忌，關係鬆弛時奸門自然轉潤。",
  },
  {
    id: "jie",
    name: "疾厄宮",
    anatomicalSite: "兩眼之間鼻樑起點（山根・年壽）",
    zone: "中停",
    ageRangeLabel: "41–45 歲身心抗壓關口",
    ageMin: 41,
    ageMax: 45,
    cx: 130,
    cy: 146,
    classicalCitation: "《神相全編》：山根平直不斷、年壽明潤，主體質韌性佳、逢關易渡。",
    balancedSign: "鼻樑起點平順無橫紋折痕、膚色清透，代表自律神經與恢復力維持良好。",
    tensionSign: "山根發青暗沉或橫紋加深，常反映長期過勞、呼吸循環偏弱或壓力臨界。",
    modernGuidance: "將其視為身體儀表板：出現暗青時主動縮減非必要行程，優先修復睡眠與心肺耐力。",
  },
  {
    id: "qianyi",
    name: "遷移宮",
    anatomicalSite: "額頭兩側近髮際（天倉・驛馬）",
    zone: "上停",
    ageRangeLabel: "遠行、跨界、外派與轉職運",
    ageMin: 20,
    ageMax: 35,
    cx: 74,
    cy: 86,
    classicalCitation: "《麻衣神相》：驛馬豐隆明潤，主出門得貴、跨界發展順遂。",
    balancedSign: "額角開闊飽滿、髮際整齊不壓迫，代表適應陌生環境與跨領域移動能力強。",
    tensionSign: "額角凹陷晦暗，提示近期變動前須多做功課，避免衝動裸辭或倉促遠行。",
    modernGuidance: "跨界或外派前先用十脈流年與奇門方位評估窗口，做足試點再放大步幅。",
  },
  {
    id: "guanlu",
    name: "官祿宮",
    anatomicalSite: "額頭正中央（中正・司空）",
    zone: "上停",
    ageRangeLabel: "19–25 歲起步與事業能見度",
    ageMin: 19,
    ageMax: 25,
    cx: 130,
    cy: 76,
    classicalCitation: "《冰鑑》：額欲闊而平、明而潤，主志向清晰、職場格局開展。",
    balancedSign: "前額飽滿平正、光澤清透，代表邏輯條理清楚、容易在組織中獲得信任與舞台。",
    tensionSign: "額中發暗起痘或緊繃，常反映職場方向迷惘、上司溝通壓力或熬夜肝火旺。",
    modernGuidance: "額頭如思考螢幕：保持思緒簡潔、定期覆盤代表作，比盲目加班更能拉高職場能見度。",
  },
  {
    id: "fude",
    name: "福德宮",
    anatomicalSite: "眉尾上方偏外側（天倉上）",
    zone: "上停",
    ageRangeLabel: "內在福報、資源承接與心境餘裕",
    ageMin: 30,
    ageMax: 55,
    cx: 184,
    cy: 92,
    classicalCitation: "《柳莊相法》：天倉飽滿氣色溫潤，主心境從容、衣食豐足而少匱乏感。",
    balancedSign: "眉尾上方微隆柔和、氣色明亮，代表心態寬裕、懂得享受生活並善用資源。",
    tensionSign: "此處乾瘦發暗，多半源於過度緊繃與匱乏焦慮，即便有收入也難感安心。",
    modernGuidance: "練習每週留白與感謝紀錄，把「賺多少」轉向「留得住且用得安穩」的長線心態。",
  },
  {
    id: "fumu",
    name: "父母宮",
    anatomicalSite: "前額左右兩側（日角・月角）",
    zone: "上停",
    ageRangeLabel: "15–18 歲原生家庭與長輩提攜",
    ageMin: 15,
    ageMax: 18,
    cx: 98,
    cy: 68,
    classicalCitation: "《麻衣神相》：日月角圓隆對稱，主長輩緣深、早年根基穩固。",
    balancedSign: "前額左右兩側微隆對稱、光澤柔和，代表容易獲得前輩導師點撥與資源承傳。",
    tensionSign: "左右明顯失衡或氣色晦暗，提醒留意家中長輩健康，或主動建立獨立支援系統。",
    modernGuidance: "不論原生資源厚薄，主動向領域前輩請益並守信回饋，都是後天拓展貴人運的捷徑。",
  },
];

export const FACE_FIVE_OFFICERS: FiveOfficerCanon[] = [
  {
    id: "brow",
    classicalTitle: "保壽官",
    organName: "雙眉",
    coreRole: "情志節奏、執行決斷與同儕互動",
    classicQuote: "《麻衣神相》：眉清見底，性情溫朗；濃淡得宜，進退有據。",
    options: [
      {
        id: "brow_clear",
        label: "清秀平順・長度過目",
        trait: "思慮有條理、重視長期關係",
        strength: "溝通溫和但有原則，適合跨部門協調與專業深耕。",
        careNote: "留意偶爾過度顧全大局而延遲必要決斷。",
      },
      {
        id: "brow_bold",
        label: "濃密有力・眉骨立體",
        trait: "行動果決、抗壓衝勁強",
        strength: "面對開拓型任務敢於拍板扛責，魄力鮮明。",
        careNote: "壓力大時易顯嚴肅，開場先放緩語速更能聚人。",
      },
      {
        id: "brow_soft",
        label: "淡雅柔和・弧度偏彎",
        trait: "共情細膩、審美敏銳",
        strength: "擅長察覺他人情緒與氛圍變化，親和力高。",
        careNote: "重大談判前先寫好底線清單，避免礙於情面退讓。",
      },
    ],
  },
  {
    id: "eye",
    classicalTitle: "監察官",
    organName: "雙眼",
    coreRole: "神采定力、洞察判斷與心神狀態（《冰鑑》首重眼神）",
    classicQuote: "《冰鑑》：一身精神，具乎兩目；黑白分明、定而不浮者為上。",
    options: [
      {
        id: "eye_steady",
        label: "黑白分明・目光沉定",
        trait: "專注力高、判斷冷靜",
        strength: "給人高度可靠與專業信任感，臨場不易自亂陣腳。",
        careNote: "持續保持足夠睡眠，守住眼神清澈度即守住氣場。",
      },
      {
        id: "eye_bright",
        label: "靈動有神・笑眼帶光",
        trait: "反應敏銳、感染力強",
        strength: "簡報、說服與建立初見好感的優勢極為明顯。",
        careNote: "避免思緒跳躍過快，重要承諾務必留白紙黑字。",
      },
      {
        id: "eye_tired",
        label: "近期微倦・眼周易緊",
        trait: "心神負荷偏高、思慮未歇",
        strength: "代表近期投入度高，只要補回恢復節律神采便能回升。",
        careNote: "優先減少睡前藍光與無效多工，養神比硬撐更有效率。",
      },
    ],
  },
  {
    id: "nose",
    classicalTitle: "審辨官",
    organName: "鼻子",
    coreRole: "主見定軸、資源承載與實務推進",
    classicQuote: "《神相全編》：鼻居面中，為土星中岳，直而有肉則主見穩固。",
    options: [
      {
        id: "nose_straight",
        label: "鼻樑挺直・準頭圓實",
        trait: "目標清晰、執行穩健",
        strength: "對品質與財務結構有主見，能扛起獨立專案與資源管理。",
        careNote: "偶爾多聽反方意見，避免因自信過高忽略盲點。",
      },
      {
        id: "nose_round",
        label: "鼻頭豐潤・線條柔和",
        trait: "重人情味、聚客緣佳",
        strength: "擅長在合作與服務場景建立長期回頭客與好口碑。",
        careNote: "人情與帳目分開處理，最能守住實質淨利。",
      },
      {
        id: "nose_fine",
        label: "鼻型清瘦・鼻骨分明",
        trait: "審美挑剔、思維精巧",
        strength: "適合走高精細度專業、研究、設計或顧問定位。",
        careNote: "防範過度完美主義導致內耗，先交付 80 分再迭代。",
      },
    ],
  },
  {
    id: "mouth",
    classicalTitle: "出納官",
    organName: "口唇",
    coreRole: "言語表達、享福度與承諾信譽",
    classicQuote: "《麻衣神相》：口為言語之門、福祿之倉，稜角分明、閉合自然為佳。",
    options: [
      {
        id: "mouth_balanced",
        label: "唇線清晰・嘴角微揚",
        trait: "表達得體、親和有信",
        strength: "言語容易讓人信服，適合談判、教學、品牌與公關。",
        careNote: "維持重諾守信習慣，口碑會隨年資倍增。",
      },
      {
        id: "mouth_full",
        label: "唇厚溫潤・色澤紅活",
        trait: "重感官體驗、重情講義",
        strength: "待人熱誠大方，容易凝聚核心圈與情感連結。",
        careNote: "情緒起伏時留意飲食與衝動發言，留三秒緩衝最穩。",
      },
      {
        id: "mouth_firm",
        label: "唇型薄俐・閉合緊實",
        trait: "言辭精準、條理分明",
        strength: "直擊重點不拖泥帶水，在危機決策與分析場合極具效率。",
        careNote: "對親近夥伴多加一句肯定語氣，能避免被誤讀為冷淡。",
      },
    ],
  },
  {
    id: "ear",
    classicalTitle: "採聽官",
    organName: "雙耳",
    coreRole: "傾聽吸收、童年根基與腎氣恢復力",
    classicQuote: "《神相全編》：耳為採聽官，輪廓分明、貼腦厚實者，主善聽能守。",
    options: [
      {
        id: "ear_full",
        label: "耳垂厚實・貼腦穩正",
        trait: "傾聽度高、耐壓沉著",
        strength: "能接納長線建議並穩定落地，抗震與恢復底盤紮實。",
        careNote: "善用沉穩特質走複利路線，不必羨慕短線躁進。",
      },
      {
        id: "ear_high",
        label: "耳位偏高・輪廓清晰",
        trait: "學習吸收快、反應靈敏",
        strength: "對新知識、趨勢與跨領域資訊捕捉速度特別快。",
        careNote: "資訊過載時記得做減法，挑一條主線深耕到底。",
      },
      {
        id: "ear_open",
        label: "耳型偏招・輪骨突出",
        trait: "獨立探索、不喜墨守成規",
        strength: "具創新突破精神，適合開拓新市場或非傳統路徑。",
        careNote: "重要轉向保留備案與現金緩衝，讓冒險有底氣。",
      },
    ],
  },
];

export const FACE_COMPLEXION_WUXING: ComplexionCanon[] = [
  {
    id: "radiant",
    label: "明潤清透（氣色平和）",
    element: "土",
    tcmSignal: "氣血調和・脾胃運化穩健",
    modernCause: "近期作息規律、情緒穩定與睡眠修復到位。",
    recoveryAction: "維持當前節律，是安排重要提案、談判與公開露面的理想狀態。",
  },
  {
    id: "flushed",
    label: "偏紅微燥（心火偏旺）",
    element: "火",
    tcmSignal: "心火上炎・交感神經偏亢奮",
    modernCause: "近期行程緊湊、情緒激昂、熬夜或咖啡因／辛辣偏多。",
    recoveryAction: "宜補水降燥、重大簽約前強制冷靜 24 小時，避免急躁拍板。",
  },
  {
    id: "sallow",
    label: "偏黃微倦（脾胃勞神）",
    element: "土",
    tcmSignal: "思慮傷脾・消化與恢復偏慢",
    modernCause: "長期用腦過度、三餐不定或久坐缺乏有氧循環。",
    recoveryAction: "減少無效多工，先規律飲食與每日快走 20 分鐘，把元氣拉回基準線。",
  },
  {
    id: "pale",
    label: "偏白少華（肺氣偏弱）",
    element: "金",
    tcmSignal: "氣血偏虛・耐力餘裕較低",
    modernCause: "睡眠不足、久處室內少見日照或近期體力透支。",
    recoveryAction: "早晨接觸自然光 15 分鐘並補充溫熱蛋白質，避免同時開過多新戰場。",
  },
  {
    id: "greenish",
    label: "眉山微青（肝氣鬱結）",
    element: "木",
    tcmSignal: "肝鬱氣滯・壓力緊繃未釋放",
    modernCause: "長期壓抑委屈、咬牙硬撐或對某件事反覆內耗。",
    recoveryAction: "安排伸展運動與書寫抒壓，把卡住的界線講清楚，氣色便會隨之舒展。",
  },
  {
    id: "dull_dark",
    label: "眼下暗沉（腎精耗損）",
    element: "水",
    tcmSignal: "熬夜耗神・深層恢復不足",
    modernCause: "連續晚睡、高壓決策疲勞或長時間盯螢幕。",
    recoveryAction: "立刻啟動 7 日早睡修復計畫，這段期間以守成、檢核與蓄力為上策。",
  },
];

export const BINGJIAN_FOUR_PILLARS: BingJianPillar[] = [
  {
    code: "01 · 神",
    title: "神為首要（眼神定力）",
    quote: "《冰鑑》：邪正看眼鼻，真假看嘴唇；功名看氣概，富貴看精神。",
    modernTranslation: "眼神是否清澈專注、不游移慌亂，比五官長相本身更能決定他人對你的長期信任。",
    practiceTip: "對話時保持溫和穩定的眼神接觸，並守住睡眠品質，眼神自然有光。",
  },
  {
    code: "02 · 骨",
    title: "骨為格局（結構支撐）",
    quote: "《冰鑑》：骨有九貴，貴在清奇而不露、厚實而不濁。",
    modernTranslation: "臉部與姿態的骨架支撐，映照出一個人在壓力下的定力與承載邊際。",
    practiceTip: "挺拔的肩頸與端正坐姿就是最直接的後天「骨相」修煉，立刻改變氣場。",
  },
  {
    code: "03 · 氣",
    title: "氣為節奏（呼吸與語速）",
    quote: "《冰鑑》：氣以清為貴，濁則昏；靜則明，躁則亂。",
    modernTranslation: "不疾不徐的呼吸、穩定語速與從容步調，能在關鍵場合讓對手與夥伴自然信服。",
    practiceTip: "重要發言前刻意放慢語速 15%、句尾落實不飄移，氣場立刻沉穩。",
  },
  {
    code: "04 · 色",
    title: "色為流時（氣色隨作息流轉）",
    quote: "《麻衣神相》：相逐心生，色隨氣轉；氣色明潤，百事漸順。",
    modernTranslation: "氣色是唯一每週都會隨睡眠、飲食、情緒與運動即時改變的活指標。",
    practiceTip: "呼應「七相」與「活盤實驗室」，把氣色當成每日自我覺察的即時儀表板。",
  },
];
