/**
 * Kabbalah Beginner Plain-Language Guide & 10-Sephiroth Life Decoder (v4.2)
 *
 * Bridges classical Jewish Kabbalah (Sefer Yetzirah, Bahir, Zohar, Rabbi Isaac Luria)
 * and Hermetic Golden Dawn correspondences (Liber 777, Tarot, Astrology) into clear,
 * practical Traditional Chinese explanations without fatalism or jargon walls.
 */

import type { SephirahId } from "./kabbalahTreeDB";

export interface KabbalahBeginnerChapter {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  metaphor: string;
  body: string[];
  takeaway: string;
}

export interface SephirahPlainDecoder {
  plainRole: string;
  lifeDomain: string;
  balancedSign: string;
  imbalancedSign: string;
  oneLineQuestion: string;
}

export const KABBALAH_BEGINNER_CHAPTERS: KabbalahBeginnerChapter[] = [
  {
    id: "what_is_tree",
    order: "01",
    title: "什麼是卡巴拉「生命之樹」？",
    subtitle: "把抽象的人生能量，畫成一張「10 座變電站 × 22 條轉換公路」的藍圖",
    metaphor: "就像城市的電力網路：發電廠（靈感）不能直接插進家用插座（現實），必須經過十層變壓器逐步降壓，想法才能安全變成生活成果。",
    body: [
      "「卡巴拉（Kabbalah，希伯來文 קבלה）」原意為「接收」——它不是預言吉凶的算命術，而是一套研究「靈感如何一步步落實為現實、意識如何從混亂回到清明」的古典心理與哲學地圖。",
      "整棵生命之樹（Etz Chaim）由 10 個圓形節點（稱為「質點 Sephiroth」，加上隱藏的深淵節點 Da'ath）與 22 條連線（稱為「路徑 Paths」）組成。越上方代表越抽象的願景與靈感，越下方代表越具體的行動、身體與物質成果。",
    ],
    takeaway: "看懂生命之樹的核心，不是背希伯來文，而是辨識你現在卡在哪一層——是「想太多沒落地」，還是「忙到忘了為什麼出發」。",
  },
  {
    id: "two_traditions",
    order: "02",
    title: "猶太原典 vs 赫密士黃金黎明：兩大流派怎麼分？",
    subtitle: "清楚標註傳統來源，古典心法與塔羅占星互補不混淆",
    metaphor: "猶太原典像是生命之樹的「作業系統核心」，而文藝復興後的赫密士體系則幫它裝上了「占星與塔羅的視覺化介面」。",
    body: [
      "猶太原典卡巴拉（Jewish Kabbalah）：源自《創造之書 Sefer Yetzirah》、《光輝之書 Zohar》與 16 世紀拉比伊薩克·盧里亞（Isaac Luria），核心在於「收縮留白（Tzimtzum）」、「器皿碎裂（Shevirah）」與「器皿修復（Tikkun）」，強調透過修心與善行修復內外失衡。",
      "赫密士卡巴拉（Hermetic Qabalah / 黃金黎明）：19 世紀末由黃金黎明協會與《Liber 777》系統化，將 10 質點對應 10 顆太陽系行星與塔羅小牌 1–10、將 22 條希伯來字母路徑對應 22 張塔羅大阿爾克那與 12 星座／7 行星／3 元素。本平台同時保留兩者並清楚區隔。",
    ],
    takeaway: "本命分析用「赫密士星盤對應」定位你的天賦配置，再用「盧里亞器皿修復」給出實際的日常平衡解方。",
  },
  {
    id: "pillars_and_worlds",
    order: "03",
    title: "三柱與四世界：30 秒看懂你的決策慣性",
    subtitle: "右柱踩油門、左柱踩煞車、中柱握方向盤；四世界決定點子怎麼長成作品",
    metaphor: "開車上路不能只有油門（慈悲擴張），也不能只有煞車（嚴厲結構）；真正決定你到不到得了目的地的，是中間的方向盤（溫和平衡）。",
    body: [
      "三柱（Three Pillars）：右邊「慈悲之柱（智慧・慈悲・勝利）」主導直覺、熱情、擴張與給予；左邊「嚴厲之柱（理解・嚴厲・榮耀）」主導邏輯、紀律、邊界與刪減；中央「溫和之柱（王冠・美麗・基礎・王國）」負責整合兩端、把內在覺察穩穩落地。",
      "四世界（Four Worlds）：任何計畫都要走過四個層次——「原型界（火・純粹靈感）」→「創造界（水・藍圖願景）」→「形成界（風・情緒與流程）」→「物質界（土・現實交付）」。看看你的四界比例，就能立刻知道自己最擅長哪一段、最容易在哪一段斷鏈。",
    ],
    takeaway: "若右柱偏高，練習多設邊界與截止日；若左柱偏高，允許自己先跨出不完美的第一步。",
  },
  {
    id: "lightning_vs_serpent",
    order: "04",
    title: "閃電降世 vs 智慧之蛇：生命之樹的兩種走法",
    subtitle: "由上而下是「把夢做實」，由下而上是「從經驗覺醒」",
    metaphor: "「閃電」是設計師把腦海靈感一步步變成實體產品的路線；「智慧之蛇」則是旅人從現實磨練裡逐步看懂人生全貌的登山路徑。",
    body: [
      "閃電降世（Lightning Flash，1→10）：能量從 1 號王冠沿著鋸齒軌跡一路降落到 10 號王國。適合用來檢視「創業、寫作、專案落地」——當你卡在靈感無法變現時，沿著閃電往下檢查哪一關斷電了。",
      "智慧之蛇（Serpent of Wisdom，10→1）：從 10 號王國出發，沿著 22 條路徑盤旋回升至 1 號王冠。適合用來做「自我覺察、療癒與職涯轉型」——先把眼前的身體、作息與財務顧穩（王國），才有底氣往上看清真正的人生使命（美麗與王冠）。",
    ],
    takeaway: "在首頁星圖上方可以直接切換「本命路徑／閃電降世／智慧歸返」三種動畫軌跡，體會兩種能量流向的差異。",
  },
  {
    id: "tarot_kabbalah_link",
    order: "05",
    title: "抽塔羅牌時，為什麼要搭配卡巴拉一起看？",
    subtitle: "單看牌面知道「發生什麼事」，對照生命之樹看見「能量卡在哪一層」",
    metaphor: "塔羅牌像是一張張特寫照片，卡巴拉生命之樹則是把這些照片釘回大地圖上的座標網。",
    body: [
      "小阿爾克那 1–10 號牌直接對應 10 個質點（例如四張「6 號牌」都落在 6 號美麗心輪，代表和諧與回饋；四張「5 號牌」都落在 5 號嚴厲火星，代表衝突與斷捨離）。",
      "22 張大阿爾克那則是連接質點的「22 條轉換通道」：當牌陣出現大牌，代表你正站在兩個階段之間的關鍵轉折橋樑上。在「偉特塔羅」抽完牌後，主解讀會自動生成卡巴拉能量解碼，也能一鍵同步到本頁 3D／2D 星圖做深度對照。",
    ],
    takeaway: "下次抽到「高塔」或「寶劍五」別緊張——在卡巴拉裡，那代表舊器皿裝不下你升級後的新能量，正在啟動器皿修復（Tikkun）。",
  },
];

export const SEPHIROTH_PLAIN_DECODER: Record<SephirahId, SephirahPlainDecoder> = {
  kether: {
    plainRole: "人生北極星（終極願景）",
    lifeDomain: "使命感、宏觀直覺、抽離全局的靜心視野",
    balancedSign: "在混亂中依然知道自己為何而戰，不輕易被短期雜音帶偏。",
    imbalancedSign: "過度抽離現實、空有宏大理念卻遲遲不願親手執行。",
    oneLineQuestion: "如果拿掉外界掌聲與焦慮，我內心最純粹想完成的是什麼？",
  },
  chokhmah: {
    plainRole: "閃電靈感庫（創發破局）",
    lifeDomain: "原創點子、前瞻洞察、跨界聯想與開局勇氣",
    balancedSign: "腦海常冒出別人沒想過的新解法，敢於成為第一個吃螃蟹的人。",
    imbalancedSign: "點子滿天飛、開了十個坑卻一個都沒收尾，容易三分鐘熱度。",
    oneLineQuestion: "現在腦中這十個靈感裡，哪一個最值得我先投入 30 天驗證？",
  },
  binah: {
    plainRole: "系統架構師（邊界與規則）",
    lifeDomain: "深度理解、長線規劃、制度設計與時間耐力",
    balancedSign: "能把模糊想法拆解成清清楚楚的 SOP、時程與風險防線。",
    imbalancedSign: "過度擔憂出錯而陷入分析癱瘓，對自己與他人標準過於嚴苛。",
    oneLineQuestion: "我現在設下的規則，是在保護品質，還是只是害怕失敗的藉口？",
  },
  daath: {
    plainRole: "深淵轉換門（頓悟與跨階）",
    lifeDomain: "重大人生轉折、舊我蛻變、知識內化為智慧的臨界點",
    balancedSign: "願意承認「我還不知道」，把過去摔過的跤轉化為真正底氣。",
    imbalancedSign: "拿似懂非懂的理論武裝自己，抗拒面對真正的內在盲點。",
    oneLineQuestion: "哪個我一直以為「理所當然」的舊觀念，其實該更新了？",
  },
  chesed: {
    plainRole: "資源放大器（善意與擴張）",
    lifeDomain: "貴人合作、品牌信任、教學分享與長期複利",
    balancedSign: "大方分享、樂於成全團隊，自然吸引好資源與長久夥伴。",
    imbalancedSign: "不懂拒絕、過度承諾或盲目樂觀，把時間精力分散到耗能人事上。",
    oneLineQuestion: "我最近的付出與擴張，是出於豐盛分享，還是出於害怕錯過？",
  },
  geburah: {
    plainRole: "斷捨離剪刀（果斷與止損）",
    lifeDomain: "決斷力、界線守護、刪繁就簡與危機處理",
    balancedSign: "該說不就說不、該砍掉無效專案絕不拖泥帶水，行動俐落。",
    imbalancedSign: "火氣急躁、非黑即白，或在還沒溝通清楚前就先開火防禦。",
    oneLineQuestion: "眼前有哪些消耗我最多心力的事情，今天就可以果斷喊停？",
  },
  tiphareth: {
    plainRole: "心輪總控台（核心自我）",
    lifeDomain: "真實自我、美感品味、整合矛盾與穩定中心",
    balancedSign: "不卑不亢、內外一致，能把理性策略與感性溫度融為一體。",
    imbalancedSign: "過度在意他人評價或陷入自我膨脹，失去傾聽內心的平靜。",
    oneLineQuestion: "這個決定讓我感覺「像真實的自己」，還是只是在演給別人看？",
  },
  netzach: {
    plainRole: "熱情發電機（感性與美學）",
    lifeDomain: "情感連結、藝術審美、人際魅力與持續熱愛",
    balancedSign: "懂得享受生活美感，用真誠的熱情感染並凝聚身邊的人。",
    imbalancedSign: "情緒起伏主導決策、過度依賴外界認可或沉溺短期快感。",
    oneLineQuestion: "最近一次讓我眼睛發亮、忘記時間的事情是什麼？",
  },
  hod: {
    plainRole: "邏輯編譯器（語言與分析）",
    lifeDomain: "溝通表達、寫作簡報、數據拆解與專業技術",
    balancedSign: "條理清晰、能把複雜概念講得連外行都秒懂，善用工具提效。",
    imbalancedSign: "過度鑽牛角尖、陷入過度思考與語言辯論，忽略感受與直覺。",
    oneLineQuestion: "我是在用邏輯解決問題，還是在用思考逃避行動？",
  },
  yesod: {
    plainRole: "潛意識記憶庫（習慣與夢境）",
    lifeDomain: "日常作息、情緒安全感、直覺預感與親密依附",
    balancedSign: "作息與心理底盤穩固，能敏銳察覺環境氛圍而不被捲入。",
    imbalancedSign: "受過往慣性與腦補畫面牽制，容易在深夜陷入無謂焦慮。",
    oneLineQuestion: "我每天重複的小習慣，正在悄悄把我推向哪一種未來？",
  },
  malkuth: {
    plainRole: "現實交付現場（落地變現）",
    lifeDomain: "身體健康、財務實績、作品交付與真實生活品質",
    balancedSign: "說到做到、把想法做成摸得到的成果，把日子過得踏實有感。",
    imbalancedSign: "只看眼前瑣事與物質焦慮而失去想像力，或拖延逃避現實帳單。",
    oneLineQuestion: "今天結束前，我能親手完成哪一件「看得見結果」的小交付？",
  },
};

export const KABBALAH_METHODOLOGY_NOTES = [
  {
    title: "十質點希伯來數秘與三角數校驗",
    detail: "十質點與 Da'ath 之希伯來原文（כתר=620 至 מלכות=496）與 Liber 777 三角神秘數 T(n)=n(n+1)/2 皆經程式數學逐項驗證。",
  },
  {
    title: "Kircher 二十二路徑拓撲與 1,495 總和",
    detail: "完整遵循 Athanasius Kircher (1652) 與黃金黎明《Book T》標準：3 母字母（元素）＋7 雙字母（古典七星）＋12 單字母（黃道十二宮），22 字母標準值總和精確等於 1,495。",
  },
  {
    title: "NASA 星曆本命質點演算法",
    detail: "依本命盤十大行星（含上升點對應王國）的黃道廟旺尊貴度、宮位軸線（出生時辰未明時自動降級不虛增宮位分）、本命相位活躍度與靈魂／流年路徑加成， deterministically 計算每個質點的 0–100 顯化分數。",
  },
];
