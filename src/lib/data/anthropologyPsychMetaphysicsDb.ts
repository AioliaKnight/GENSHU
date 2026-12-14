/**
 * Experimental Anthropology × Modern Psychology × Computational Metaphysics Database (v6.0)
 *
 * Strictly isolated inside the Experimental Lab (`/living-chart`).
 * Clean-room MIT TypeScript structured knowledge base synthesizing:
 * - Cultural Anthropology & Cross-Cultural Norms (Hofstede 6D & Inglehart-Welzel WVS concepts)
 * - Life-Course Anthropology (Van Gennep Rites of Passage, Campbell Hero's Journey, Erikson Psychosocial Stages)
 * - Moral Foundations Theory (Haidt 6 Foundations × Classical East-West Virtues)
 * - Classical WuYun LiuQi (五運六氣) Annual Environmental Rhythm (non-medical lifestyle guidance)
 */

import type { AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
import type { ElementName } from "@/lib/types";

export interface CulturalHubProfile {
  id: string;
  cityName: string;
  region: string;
  tagline: string;
  /** Normalized 0..100 cultural ecosystem dimensions (Hofstede + WVS inspired) */
  cultureVector: {
    autonomy: number; // Individualism / Self-Expression
    structure: number; // Uncertainty Avoidance / Institutional Order
    egalitarian: number; // Low Power Distance (high = flat hierarchy)
    longTerm: number; // Long-Term Orientation
    exploration: number; // Openness / Indulgence
    harmony: number; // Relational Care / Social Cohesion
  };
  idealFitSummary: string;
  watchOut: string;
}

export const CULTURAL_HUB_DB: CulturalHubProfile[] = [
  {
    id: "taipei",
    cityName: "台北・台灣",
    region: "東亞人文科技圈",
    tagline: "高人情溫度 × 靈活創業韌性",
    cultureVector: { autonomy: 64, structure: 66, egalitarian: 68, longTerm: 85, exploration: 68, harmony: 84 },
    idealFitSummary: "重視人際溫度、長期累積與高彈性跨界協作的人，能在此建立深厚信任網。",
    watchOut: "留意過度體貼他人的情緒界線，容易在人情壓力中稀釋自我主見。",
  },
  {
    id: "tokyo",
    cityName: "東京・日本",
    region: "東亞職人工藝圈",
    tagline: "極致秩序工藝 × 長期主義深耕",
    cultureVector: { autonomy: 52, structure: 92, egalitarian: 48, longTerm: 94, exploration: 50, harmony: 78 },
    idealFitSummary: "高秩序感、追求細節美學與十年磨一劍的專業者，能發揮極高複利價值。",
    watchOut: "高隱性規則與低容錯環境，對高自由度或急性子創作者容易產生壓抑感。",
  },
  {
    id: "singapore",
    cityName: "新加坡",
    region: "東南亞金融樞紐",
    tagline: "高效制度效率 × 跨國商業槓桿",
    cultureVector: { autonomy: 62, structure: 74, egalitarian: 52, longTerm: 82, exploration: 64, harmony: 66 },
    idealFitSummary: "目標導向、善於運用國際規則與資本效率的策略型人才，成長速度極快。",
    watchOut: "高度績效競爭節奏，需主動保留心靈留白以防結構性倦怠。",
  },
  {
    id: "amsterdam",
    cityName: "阿姆斯特丹・荷蘭",
    region: "北歐／西歐平權創新圈",
    tagline: "極致扁平溝通 × 高度工作生活平衡",
    cultureVector: { autonomy: 88, structure: 54, egalitarian: 92, longTerm: 74, exploration: 86, harmony: 76 },
    idealFitSummary: "重視直接坦誠、扁平組織、自主探索與生活品質的創意與科技人。",
    watchOut: "極度直白的溝通風格，對習慣委婉顧及面子的人初期需要適應。",
  },
  {
    id: "san_francisco",
    cityName: "舊金山灣區・美國",
    region: "北美前沿新創圈",
    tagline: "高風險容忍 × 顛覆式創新主場",
    cultureVector: { autonomy: 94, structure: 36, egalitarian: 82, longTerm: 58, exploration: 94, harmony: 48 },
    idealFitSummary: "高冒險傾向、熱愛從 0 到 1 打造新物種與擁抱高度不確定性的開拓者。",
    watchOut: "高汰換率與結果導向文化，缺乏穩定歸屬感時容易陷入孤獨與焦慮。",
  },
  {
    id: "zurich",
    cityName: "蘇黎世・瑞士",
    region: "阿爾卑斯精密治理圈",
    tagline: "高信任契約 × 穩健財富與自然節律",
    cultureVector: { autonomy: 76, structure: 84, egalitarian: 82, longTerm: 84, exploration: 66, harmony: 72 },
    idealFitSummary: "高誠實謙遜（H）、重視長期信用、專業邊界與高品質靜謐生活的人。",
    watchOut: "社交圈慢熱且重視隱私距離，需要時間經營深度友誼。",
  },
  {
    id: "london",
    cityName: "倫敦・英國",
    region: "跨文化人文金融圈",
    tagline: "多元文化碰撞 × 制度與創意並存",
    cultureVector: { autonomy: 86, structure: 56, egalitarian: 76, longTerm: 68, exploration: 84, harmony: 62 },
    idealFitSummary: "兼具人文底蘊、跨界溝通力與全球視野的敘事者與策展型人才。",
    watchOut: "生活節奏快且隱性階層文化細膩，需學會解讀高語境溝通。",
  },
  {
    id: "berlin",
    cityName: "柏林・德國",
    region: "中歐獨立實驗圈",
    tagline: "反權威自由實驗 × 次文化原創力",
    cultureVector: { autonomy: 84, structure: 58, egalitarian: 86, longTerm: 78, exploration: 90, harmony: 60 },
    idealFitSummary: "不愛傳統框架、重視獨立思考與非主流美學的藝術、設計與開源創造者。",
    watchOut: "行政流程相對緩慢，需要對不完美的日常系統保持幽默感。",
  },
  {
    id: "melbourne",
    cityName: "墨爾本・澳洲",
    region: "南半球慢活美學圈",
    tagline: "鬆弛生活感 × 友善社群連結",
    cultureVector: { autonomy: 82, structure: 52, egalitarian: 88, longTerm: 60, exploration: 82, harmony: 80 },
    idealFitSummary: "重視身心平衡、自然步調、高同理連結與咖啡館慢活文化的創作者。",
    watchOut: "商業擴張速度較亞洲樞紐溫和，極度追求高速衝刺者可能覺得步調偏慢。",
  },
  {
    id: "seoul",
    cityName: "首爾・韓國",
    region: "東亞極速潮流圈",
    tagline: "極速迭代執行 × 高度視覺美學",
    cultureVector: { autonomy: 56, structure: 82, egalitarian: 46, longTerm: 90, exploration: 74, harmony: 68 },
    idealFitSummary: "高執行爆發力、對市場趨勢與流行審美極度敏銳的產品與品牌操盤手。",
    watchOut: "社會比較與速度壓力偏高，須建立穩定的內在自我價值錨點。",
  },
  {
    id: "vancouver",
    cityName: "溫哥華・加拿大",
    region: "環太平洋山海平衡圈",
    tagline: "多元包容共融 × 東西方橋樑",
    cultureVector: { autonomy: 78, structure: 58, egalitarian: 84, longTerm: 66, exploration: 76, harmony: 84 },
    idealFitSummary: "喜歡跨文化和平共處、親近山海自然、追求穩健家庭與職涯雙贏的人。",
    watchOut: "職場節奏偏向穩健漸進，突破天花板需要主動建立跨區人脈。",
  },
  {
    id: "chiang_mai",
    cityName: "清邁・泰國",
    region: "東南亞數位游牧圈",
    tagline: "低壓力成本 × 高自主遠距實驗場",
    cultureVector: { autonomy: 74, structure: 42, egalitarian: 66, longTerm: 54, exploration: 86, harmony: 82 },
    idealFitSummary: "正處於轉職重啟、獨立開發或需要低壓恢復空間的遠距工作者。",
    watchOut: "高度自由環境考驗自律系統，適合搭配明確的個人週期計畫。",
  },
];

export interface AnthropologicalLifeStage {
  minAge: number;
  maxAge: number;
  stageTitle: string;
  heroJourneyPhase: "啟程探索（Departure）" | "閾限蛻變（Liminality）" | "試煉精進（Initiation）" | "智慧回歸（Return）";
  easternStage: string; // 十二長生對應
  eriksonTask: string;
  plainSummary: string;
  keyRiteAction: string;
}

export const ANTHROPOLOGICAL_LIFE_STAGES: AnthropologicalLifeStage[] = [
  {
    minAge: 0,
    maxAge: 23,
    stageTitle: "啟程・身份探索與試飛期",
    heroJourneyPhase: "啟程探索（Departure）",
    easternStage: "長生・沐浴",
    eriksonTask: "自我認同建構（Identity Formation）",
    plainSummary: "人類學視角中，這是離開原生框架、透過大量試錯辨識「我是誰」的啟程階段。",
    keyRiteAction: "把每次換跑道或失敗都當作收集樣本，不要過早用單一標籤定型自己。",
  },
  {
    minAge: 24,
    maxAge: 28,
    stageTitle: "初入江湖・能力驗證與築基期",
    heroJourneyPhase: "試煉精進（Initiation）",
    easternStage: "冠帶・臨官前哨",
    eriksonTask: "親密連結與獨立立足（Intimacy vs. Isolation）",
    plainSummary: "你正從「被期待成為誰」轉向「靠自己本事立足」，建立真實的社會信用與第一批核心盟友。",
    keyRiteAction: "挑選 1 項可累積複利的硬實力深耕，同時練習在親密與合作中設立清楚邊界。",
  },
  {
    minAge: 29,
    maxAge: 32,
    stageTitle: "三十而立・閾限蛻變關口（土星回歸窗口）",
    heroJourneyPhase: "閾限蛻變（Liminality）",
    easternStage: "臨官・轉骨關卡",
    eriksonTask: "結構重整與責任定錨",
    plainSummary: "跨文化人類學中的關鍵「閾限期（Liminality）」：舊規則開始失效、新身份正在長出，內在會有強烈的斷捨離衝動。",
    keyRiteAction: "主動淘汰 1 個早已不適合你的外在期待，為下一個十年重寫你自己的成功定義。",
  },
  {
    minAge: 33,
    maxAge: 39,
    stageTitle: "建功立業・主場放大與槓桿期",
    heroJourneyPhase: "試煉精進（Initiation）",
    easternStage: "帝旺・盛年實戰",
    eriksonTask: "生產力與影響力擴張（Generativity）",
    plainSummary: "你已掌握遊戲規則，現在的核心課題是如何把個人努力升級為系統、團隊或資產槓桿。",
    keyRiteAction: "從「親力親為做到滿分」轉向「建立可複製的方法論」，同時守住身心恢復節律。",
  },
  {
    minAge: 40,
    maxAge: 46,
    stageTitle: "四十不惑・意義重估與第二曲線閾限",
    heroJourneyPhase: "閾限蛻變（Liminality）",
    easternStage: "衰轉藏鋒・二次覺醒",
    eriksonTask: "外在成就轉向內在意義對齊",
    plainSummary: "許多人在事業有成後突然感到空虛——人類學稱此為「第二成年禮」，靈魂開始追問「除了贏，我真正想留下什麼」。",
    keyRiteAction: "重新校對 Schwartz 核心價值，啟動一條更貼近內在熱愛的第二曲線或長期志業。",
  },
  {
    minAge: 47,
    maxAge: 55,
    stageTitle: "五十知天命・凱龍整合與導師覺醒期",
    heroJourneyPhase: "智慧回歸（Return）",
    easternStage: "養氣藏智・去蕪存菁",
    eriksonTask: "創傷整合與世代傳承（Mentorship）",
    plainSummary: "過往的傷疤與彎路開始轉化為無可取代的洞察力，你成為能照亮他人的引路人與架構師。",
    keyRiteAction: "把多年經驗沉澱為作品、社群或傳承，減少無謂消耗，把時間留給真正值得的人事物。",
  },
  {
    minAge: 56,
    maxAge: 120,
    stageTitle: "從心所欲・圓滿回歸與新甲子循環",
    heroJourneyPhase: "智慧回歸（Return）",
    easternStage: "胎養重生・大圓滿",
    eriksonTask: "生命統整與自在創造（Ego Integrity）",
    plainSummary: "超越外在評分體系，帶著歷練後的通透與幽默感，開啟最自由的人生新章節。",
    keyRiteAction: "以「好玩、有意義、身心舒展」作為最高決策準則，享受與世界溫柔共振的日常。",
  },
];

export interface MoralFoundationArchetype {
  id: "care" | "fairness" | "loyalty" | "authority" | "sanctity" | "liberty";
  name: string;
  classicalVirtue: string;
  axisKey: keyof AxisVector;
  plainDescription: string;
}

export const MORAL_FOUNDATIONS_DB: MoralFoundationArchetype[] = [
  {
    id: "care",
    name: "關懷同理（Care）",
    classicalVirtue: "東方「仁」× 水木滋養",
    axisKey: "A",
    plainDescription: "對他人的處境與感受高度敏銳，重視保護弱者與創造安心的關係場域。",
  },
  {
    id: "fairness",
    name: "公平正義（Fairness）",
    classicalVirtue: "東方「義」× 金星衡平",
    axisKey: "C",
    plainDescription: "在意規則透明、對等交換與信守承諾，極度厭惡雙重標準與占便宜行為。",
  },
  {
    id: "liberty",
    name: "自主自由（Liberty）",
    classicalVirtue: "道家「逍遙」× 天王星突破",
    axisKey: "O",
    plainDescription: "強烈反感過度控制與僵化教條，唯有擁有選擇空間時創造力才會全開。",
  },
  {
    id: "authority",
    name: "秩序傳承（Authority）",
    classicalVirtue: "東方「禮」× 土星結構",
    axisKey: "S",
    plainDescription: "尊重專業分工、穩定制度與經驗積累，擅長在混亂中建立可靠秩序。",
  },
  {
    id: "loyalty",
    name: "同盟忠誠（Loyalty）",
    classicalVirtue: "東方「忠信」× 群體凝聚",
    axisKey: "E",
    plainDescription: "把團隊與重要夥伴放在心上，關鍵時刻願意挺身而出扛起共同目標。",
  },
  {
    id: "sanctity",
    name: "純粹探索（Sanctity / Pioneer）",
    classicalVirtue: "東方「智」× 破界直覺",
    axisKey: "R",
    plainDescription: "對精神純粹度、真理探索與突破未知有強烈渴望，不願隨波逐流。",
  },
];

/** Classical WuYun LiuQi (五運六氣) non-medical lifestyle & rhythm lookup */
export const WUYUN_BY_STEM: Record<string, { yun: string; element: ElementName; tone: string }> = {
  甲: { yun: "土運太過", element: "土", tone: "大環境偏向求穩與重視基礎建設，宜保持飲食清淡、避免思慮過度沉重。" },
  己: { yun: "土運不及", element: "土", tone: "節奏容易起伏不定，更需要固定作息與建立個人的小習慣錨點。" },
  乙: { yun: "金運不及", element: "金", tone: "外部規則變動較快，決策宜保留彈性緩衝，多做深呼吸與舒展放鬆。" },
  庚: { yun: "金運太過", element: "金", tone: "大環境偏向收斂、精簡與效率考核，適合果斷斷捨離並聚焦核心產出。" },
  丙: { yun: "水運太過", element: "水", tone: "潛流暗湧、資訊繁雜，適合沉潛研究與儲備現金流，保持身心溫暖。" },
  辛: { yun: "水運不及", element: "水", tone: "節奏偏乾躁快轉，務必留意補水、早睡與刻意安排無螢幕的靜心時間。" },
  丁: { yun: "木運不及", element: "木", tone: "創意啟動較慢但重在紮根，別急於求成，先穩住既有優勢再漸進拓展。" },
  壬: { yun: "木運太過", element: "木", tone: "新機會與變動風起雲湧，行動力強但易急躁，記得放慢呼吸避免衝動承諾。" },
  戊: { yun: "火運太過", element: "火", tone: "市場與情緒熱度高漲、容易亢奮過熱，關鍵決策宜多冷卻 24 小時。" },
  癸: { yun: "火運不及", element: "火", tone: "外在動能偏向內斂蓄勢，多接觸陽光、運動與正向社群來維持內在熱情。" },
};

export const LIUQI_BY_BRANCH: Record<string, { siTian: string; zaiQuan: string; rhythmTip: string }> = {
  子: { siTian: "少陰君火司天", zaiQuan: "陽明燥金在泉", rhythmTip: "上半年適合主動曝光與連結，下半年轉向收斂精煉與制度化。" },
  午: { siTian: "少陰君火司天", zaiQuan: "陽明燥金在泉", rhythmTip: "上半年熱度高適合啟動專案，下半年宜盤點成果並控管過度消耗。" },
  丑: { siTian: "太陰濕土司天", zaiQuan: "太陽寒水在泉", rhythmTip: "上半年步調厚重求穩，下半年宜防範疲勞累積、多留保暖與靜養時間。" },
  未: { siTian: "太陰濕土司天", zaiQuan: "太陽寒水在泉", rhythmTip: "上半年重視打底與資源整合，下半年保持規律運動驅散倦怠感。" },
  寅: { siTian: "少陽相火司天", zaiQuan: "厥陰風木在泉", rhythmTip: "全年創意與變化節奏偏快，善用靈感高峰但避免同時開太多戰場。" },
  申: { siTian: "少陽相火司天", zaiQuan: "厥陰風木在泉", rhythmTip: "靈感與轉機頻繁，適合快速驗證 MVP 並保持情緒冷靜。" },
  卯: { siTian: "陽明燥金司天", zaiQuan: "少陰君火在泉", rhythmTip: "上半年宜釐清邊界與削減雜事，下半年重新點燃熱情與關係連結。" },
  酉: { siTian: "陽明燥金司天", zaiQuan: "少陰君火在泉", rhythmTip: "上半年適合重整流程與財務紀律，下半年迎來行動與表現視窗。" },
  辰: { siTian: "太陽寒水司天", zaiQuan: "太陰濕土在泉", rhythmTip: "上半年冷靜觀察與深度學習，下半年踏實落地、穩步累積實質成果。" },
  戌: { siTian: "太陽寒水司天", zaiQuan: "太陰濕土在泉", rhythmTip: "先蓄力再收割的年份節奏，不急於一時表態，把功夫下在底層結構。" },
  巳: { siTian: "厥陰風木司天", zaiQuan: "少陽相火在泉", rhythmTip: "上半年適合嘗試跨界新方向，下半年放大聲量並注意別讓行程過載。" },
  亥: { siTian: "厥陰風木司天", zaiQuan: "少陽相火在泉", rhythmTip: "適合打破舊慣性的一年，前半段探索、後半段聚焦高回報主題。" },
};
