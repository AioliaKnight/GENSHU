import type { ElementName, FortuneKLinePoint } from "../types";
import { fnv1a32 } from "../utils/mathCore";

/**
 * GENSHU · 玄樞 — 跨頁深度敘事與階段推演知識庫（第 61 座典藏資料庫）
 *
 * 涵蓋三大高頻核心頁面的深度推導、三階段節奏與生活情境對照：
 * 1. /personal（人生六大專論）：6 專題 × 3 分級 × 5 五行喜用修飾 = 90 種深度組合
 * 2. /overview（原廠總論）：4 年度盤勢 × 5 五行喜用 = 20 套完整年度策論與三階段里程碑
 * 3. /kline（45 年運勢 K 線）：6 種 K 棒形態學 × 10 天干流年氣場 = 60 種逐年深度解析
 */

export type PersonalTopicKey = "personality" | "career" | "wealth" | "love" | "health" | "social";
export type ScoreTier = "high" | "mid" | "low";
export type OverviewPhaseTag = "順風擴張期" | "結構突破期" | "穩健築底期" | "防禦蓄能期";

export interface PersonalTopicDeepDossier {
  derivationSteps: {
    step: string;
    label: string;
    detail: string;
  }[];
  stagedRoadmap: {
    stage: string;
    timeframe: string;
    focus: string;
    concreteAction: string;
  }[];
  realLifeCases: {
    scene: string;
    commonTrap: string;
    betterMove: string;
  }[];
  selfCheckQuestion: string;
}

export interface OverviewPhaseDeepDossier {
  phaseHeadline: string;
  phaseEssay: string[];
  derivationBasis: string;
  stagedAnnualMilestones: {
    stage: string;
    timeframe: string;
    objective: string;
    deliverable: string;
  }[];
  blindspotAlert: string;
  annualSelfCheck: string;
}

export interface KLineYearDeepReading {
  patternName: string;
  patternTone: "jade" | "gold" | "indigo" | "cinnabar";
  derivationNote: string;
  yearNarrative: string;
  threePhaseRhythm: {
    period: string;
    focus: string;
    guidance: string;
  }[];
  doList: string[];
  avoidItem: string;
  bridgeNote: string;
}

/* ============================================================================
 * 1. /personal — 人生六大專論 × 三分級 × 五行修飾
 * ============================================================================ */

interface TopicTierBlueprint {
  tierVerdictTag: string;
  stage1Focus: string;
  stage1Action: string;
  stage2Focus: string;
  stage2Action: string;
  stage3Focus: string;
  stage3Action: string;
  cases: {
    scene: string;
    commonTrap: string;
    betterMove: string;
  }[];
  selfCheck: string;
}

const PERSONAL_TOPIC_TIER_DB: Record<PersonalTopicKey, Record<ScoreTier, TopicTierBlueprint>> = {
  personality: {
    high: {
      tierVerdictTag: "原廠內核清晰・自帶主軸定力",
      stage1Focus: "盤點高能量時段與核心邊界",
      stage1Action: "連續兩週記錄每天最順手與最耗電的兩件事，把主導權集中回高勝率任務。",
      stage2Focus: "建立可複製的個人決策節律",
      stage2Action: "遇到跨部門或合作邀約時，先套用個人篩選清單，只承接與主軸一致的項目。",
      stage3Focus: "將性格優勢轉化為外部信任資產",
      stage3Action: "透過穩定的作品輸出與承諾兌現，讓身邊夥伴清楚你的專業風格與合作底線。",
      cases: [
        {
          scene: "團隊陷入方向分歧、會議久拖不決時",
          commonTrap: "因為自己判斷快，容易直接接手全部工作，最後累垮又讓夥伴缺乏參與感。",
          betterMove: "先釐清兩個核心選項與時間線，讓團隊在清晰框架內認領各自責任。",
        },
        {
          scene: "同時收到兩個看起來都很誘人的新機會",
          commonTrap: "高估自己的並行頻寬，兩個都想兼顧，反而稀釋了原本最具優勢的主線。",
          betterMove: "用「半年後哪一項最能放大長期複利」作為唯一篩選尺，果斷押注主賽道。",
        },
      ],
      selfCheck: "這件事是我真心想長期深耕的戰場，還是我只是為了證明自己辦得到？",
    },
    mid: {
      tierVerdictTag: "雙面張力並存・校準即成利器",
      stage1Focus: "辨識情緒內耗與過度迎合的觸發點",
      stage1Action: "寫下三個最常讓你事後後悔答應的情境，為每個情境預備一句溫和而明確的婉拒話術。",
      stage2Focus: "縮短想法與落地之間的空轉期",
      stage2Action: "把正在觀望的計畫拆成 48 小時內可完成的最小驗證版，用真實回饋取代反覆空想。",
      stage3Focus: "打磨屬於自己的穩定工作節奏",
      stage3Action: "每個月底固定做一次 20 分鐘復盤，保留真正產生回報的習慣，果斷停掉消耗型承諾。",
      cases: [
        {
          scene: "面對前輩或客戶提出超出原定範圍的要求",
          commonTrap: "當下不好意思拒絕而口頭答應，事後熬夜補洞、心裡越做越委屈。",
          betterMove: "先肯定需求價值，再清楚報出新增範圍所需的時間與資源條件，讓界線透明。",
        },
        {
          scene: "靈感很多但遲遲沒有開始動手",
          commonTrap: "在腦中把完美版本推演了十遍，卻因為害怕不夠好而錯過最佳出手時機。",
          betterMove: "先設定 60 分的初稿截止時間，發布或交付後再依真實回饋迭代修正。",
        },
      ],
      selfCheck: "我現在的猶豫是在收集關鍵資訊，還是在逃避承擔一個清楚的選擇？",
    },
    low: {
      tierVerdictTag: "內在拉扯較深・先減壓再立軸",
      stage1Focus: "切斷高頻耗電來源與無效比較",
      stage1Action: "接下來 30 天先停掉兩件最讓你焦慮卻沒實質回報的雜務，把睡眠與專注力拉回基準線。",
      stage2Focus: "用小步成功重建內在掌控感",
      stage2Action: "每週只設一件必完成的核心小目標，完成即打勾歸檔，讓身體記住「說到做到」的踏實感。",
      stage3Focus: "建立外部支持系統與清晰作息",
      stage3Action: "固定與一至兩位務實、不製造焦慮的夥伴交流，讓重要決定多一層客觀冷靜的視角。",
      cases: [
        {
          scene: "連續加班或面對高壓檢討後的週末",
          commonTrap: "一邊滑手機看別人成就一邊責怪自己不夠努力，結果越休息越疲憊。",
          betterMove: "安排半天完全離線的實體活動（散步、整理空間、運動），先讓神經系統降溫。",
        },
        {
          scene: "被旁人一句無心評價打亂原本計畫",
          commonTrap: "立刻全盤推翻自己花了幾週建立的方向，陷入自我懷疑與原地打轉。",
          betterMove: "把對方的話寫下來放 24 小時，區分「具體可改善的建議」與「情緒雜音」。",
        },
      ],
      selfCheck: "如果今天只做一件能讓明天更輕鬆的事，我應該先放下哪個多餘的包袱？",
    },
  },
  career: {
    high: {
      tierVerdictTag: "事業推力充沛・利於放大代表作",
      stage1Focus: "鎖定最能拉開身價的旗艦專案",
      stage1Action: "盤點手上所有任務，把 60% 黃金專注力集中在能被看見、可量化的高影響力成果上。",
      stage2Focus: "主動把成績轉化為職權與談薪籌碼",
      stage2Action: "整理近半年的關鍵數據與解決方案案例，在旺運窗口主動提出升遷、加薪或報價升級。",
      stage3Focus: "從個人戰力升級為方法論與團隊槓桿",
      stage3Action: "將重複有效的作業流程標準化並授權出去，騰出空間承接更高階的策略合作。",
      cases: [
        {
          scene: "年度績效考核或外部獵頭主動接觸時",
          commonTrap: "只談自己有多辛苦、加班多少小時，忽略了決策者最在意的商業產出與風險控管。",
          betterMove: "用「問題背景 → 我主導的解法 → 具體數據成長」三段式呈現，直接錨定高階價碼。",
        },
        {
          scene: "跨界專案或副業合作同時找上門",
          commonTrap: "順風時覺得什麼都能吃下來，結果戰線拉太長，核心專案反而失去鋒芒。",
          betterMove: "優先挑選能與本業互相導流、共用品牌資產的機會，拒絕純粹耗時的零散外包。",
        },
      ],
      selfCheck: "這份投入在一年後會成為我的代表作，還是只會變成一張沒有辨識度的工時表？",
    },
    mid: {
      tierVerdictTag: "穩中求進格局・單點深挖最易突圍",
      stage1Focus: "找準市場願意付費的精準切口",
      stage1Action: "訪問三位核心客戶或主管，確認他們目前最頭痛且沒人解決好的一項瓶頸。",
      stage2Focus: "打造高完成度的垂直案例",
      stage2Action: "用 90 天把這項痛點做到團隊或行業前 20% 的水準，建立清晰的第一聯想度。",
      stage3Focus: "打通跨部門與外部能見度",
      stage3Action: "定期將實戰心得整理成簡報、文章或提案模板，讓好表現自動替你吸引下一個機會。",
      cases: [
        {
          scene: "在現有崗位感到成長停滯、猶豫是否跳槽",
          commonTrap: "還沒盤清自己能帶走的核心籌碼就急著裸辭，換了環境卻遇到相同瓶頸。",
          betterMove: "先利用現有平台完成一個能寫進履歷的關鍵專案，同時低調面談市場行情再做決定。",
        },
        {
          scene: "提案時遇到保守派主管質疑風險",
          commonTrap: "試圖一次說服對方批准完整預算，結果被直接擱置。",
          betterMove: "改提「低成本兩週試點方案」，用小規模真實數據幫主管降低決策門檻。",
        },
      ],
      selfCheck: "別人提到我的名字時，第一時間會聯想到哪一項具體且不可替代的能力？",
    },
    low: {
      tierVerdictTag: "職場調整期・守穩底盤與精進硬功",
      stage1Focus: "清點風險與確保核心交付零失誤",
      stage1Action: "把目前負責的關鍵任務列出檢查表，優先確保基本盤穩定、書面留痕清楚。",
      stage2Focus: "低調補強最缺的一項硬核技能",
      stage2Action: "每天固定撥出 45 分鐘系統學習一項高需求專業工具或證照，把阻力期變成蓄能期。",
      stage3Focus: "審慎評估跑道並建立退路選項",
      stage3Action: "在現金流與作品集都準備到位後，於運勢轉強的月份再啟動轉職或業務轉型。",
      cases: [
        {
          scene: "遇到組織改組、主管更替或工作量暴增",
          commonTrap: "把所有情緒寫在臉上或公開抱怨，反而讓自己成為資源重分配時最先被邊緣化的人。",
          betterMove: "先穩住情緒與交付品質，私下盤點新局勢下的關鍵需求，找準自己的新定位。",
        },
        {
          scene: "看到別人快速變現而心慌想跟風轉行",
          commonTrap: "在缺乏經驗的情況下盲目投入大筆學費或加盟金，導致本業副業兩頭落空。",
          betterMove: "堅持先用極低成本兼職測試 60 天，驗證真實接單能力後再決定是否加碼。",
        },
      ],
      selfCheck: "在目前這個階段，我是應該先守住現金流與專業基本功，還是盲目換一個同樣不熟的戰場？",
    },
  },
  wealth: {
    high: {
      tierVerdictTag: "財氣流通順暢・重在資產沉澱與守盈",
      stage1Focus: "建立進帳自動分流與底倉護城河",
      stage1Action: "將每筆獎金或主要收入設定自動轉帳，先鎖住 25% 進入低波動核心資產池。",
      stage2Focus: "擴大高勝率主業與專業溢價收入",
      stage2Action: "檢視各項收入來源的時薪與毛利，砍掉低回報消耗項，把時間配給高毛利業務。",
      stage3Focus: "建立跨週期配置與風險隔離",
      stage3Action: "將高風險投資控制在總資產固定比例內，確保市場回檔時完全不影響生活品質。",
      cases: [
        {
          scene: "年度獎金入帳或投資獲利大幅超出預期",
          commonTrap: "順手拉高固定生活開銷或立刻加倍開槓桿，一旦景氣反轉現金流瞬間吃緊。",
          betterMove: "先將一半獲利落袋為安轉入穩健資產，剩餘部分再依紀律規劃犒賞或再投入。",
        },
        {
          scene: "親友推薦高報酬私募或熱門合夥項目",
          commonTrap: "覺得手氣正好、礙於交情沒看清財報與退出條款就先匯款。",
          betterMove: "堅持所有超過月收入一半的出資都必須有完整書面合約與明確停損機制。",
        },
      ],
      selfCheck: "這筆錢投下去之後，即使最壞情況歸零，會不會動搖我未來一年的安心感？",
    },
    mid: {
      tierVerdictTag: "先苦後甘財局・紀律複利勝過短線博弈",
      stage1Focus: "止住隱形漏財與建立 6 個月安全墊",
      stage1Action: "盤點過去三個月的訂閱、衝動消費與人情支出，先清出每月 15% 的可控現金流。",
      stage2Focus: "啟動規律定投與主業加薪雙軌",
      stage2Action: "用自動化定額配置取代盯盤猜高低點，同時把精力放回最穩定的本業增收。",
      stage3Focus: "建立個人資產負債季度體檢表",
      stage3Action: "每季固定盤點淨資產變化，讓財富成長建立在可預期、可驗證的數據曲線之上。",
      cases: [
        {
          scene: "市場大漲、社群到處在曬翻倍對帳單時",
          commonTrap: "害怕錯過行情而臨時動用備用金追高，買在情緒最亢奮的短線高點。",
          betterMove: "回到原本寫好的分批配置紀律，只用閒錢按節奏進場，絕不臨時破壞規則。",
        },
        {
          scene: "工作壓力大時特別想靠購物犒賞自己",
          commonTrap: "把高單價消費當成情緒止痛藥，月底看到帳單又產生新一輪焦慮。",
          betterMove: "設定每月專屬「自由享樂預算帳戶」，額度內安心花、超額則強制冷靜 72 小時。",
        },
      ],
      selfCheck: "這個財務決定是為了建立長期現金流，還是為了滿足當下幾小時的刺激感？",
    },
    low: {
      tierVerdictTag: "財庫承壓階段・守現金流即贏得下半場",
      stage1Focus: "立刻啟動防漏機制與債務清理",
      stage1Action: "暫停一切非必要分期與高波動短線操作，優先把高利率負債或固定支出降到最低。",
      stage2Focus: "鞏固最穩定的主動收入防線",
      stage2Action: "專注把現有薪資或穩定接案顧牢，絕不在資金吃緊時借錢投資或替他人作保。",
      stage3Focus: "小額累積緊急預備金重建安全感",
      stage3Action: "先存滿 3 至 6 個月基本生活費作為防火牆，等財務體質回穩後再談進攻配置。",
      cases: [
        {
          scene: "遇到資金缺口或有人鼓吹「快速翻身」方案",
          commonTrap: "越急著翻本越容易被高息承諾吸引，把原本有限的本金暴露在極端風險裡。",
          betterMove: "凡是宣稱低風險高回報、催促當天決定的項目一律直接拒絕，先保本金安全。",
        },
        {
          scene: "人情聚會、婚喪喜慶或親友週轉接連找上門",
          commonTrap: "為了面子硬撐超出能力的開銷，讓自己陷入長期財務透支。",
          betterMove: "量力而為、坦誠表達近期有明確財務規劃，真正重視你的人會尊重你的底線。",
        },
      ],
      selfCheck: "我現在做的每一個金錢選擇，是在替自己加厚防火牆，還是在擴大破口？",
    },
  },
  love: {
    high: {
      tierVerdictTag: "情感磁場和順・利於深化長期承諾",
      stage1Focus: "將好感轉化為日常可持續的相處節奏",
      stage1Action: "固定每週留出一段不滑手機的專屬約會或深度對話時間，穩定滋養情感底盤。",
      stage2Focus: "對齊人生願景與現實生活分工",
      stage2Action: "在關係融洽時自然聊開財務觀、居住規劃與個人空間需求，把共識落在前面。",
      stage3Focus: "建立共同成長的雙人支持系統",
      stage3Action: "彼此成為對方事業與生活上的最佳隊友，在重大決定前互相提供溫和而誠實的視角。",
      cases: [
        {
          scene: "雙方工作都進入忙碌期、相處時間被壓縮",
          commonTrap: "以為感情很穩就省略日常關心，久了讓彼此從伴侶變成只談家務的室友。",
          betterMove: "就算再忙，每天睡前也花 10 分鐘分享當天一件真實感受，維持情感連線。",
        },
        {
          scene: "單身者遇到條件與談吐都頗具吸引力的對象",
          commonTrap: "太快跳進理想化劇本，忽略觀察對方在壓力與意見不同時的真實修養。",
          betterMove: "安排幾次不同情境的相處（共同處理瑣事、小旅行），看清真實契合度再加速。",
        },
      ],
      selfCheck: "在這段關係裡，我們兩個人都能既保有真實的自己，又對彼此感到安心嗎？",
    },
    mid: {
      tierVerdictTag: "磨合可期之局・直說需求勝過猜心",
      stage1Focus: "練習把「委屈暗示」改成「具體請求」",
      stage1Action: "下次感到不被理解時，先深呼吸 3 分鐘，用「我希望你怎麼陪我」取代翻舊帳。",
      stage2Focus: "建立專屬兩人的降溫與修復規則",
      stage2Action: "在平靜時約定好吵架時的停火暗號：情緒升溫就先各自冷靜 30 分鐘再回來收尾。",
      stage3Focus: "拉高篩選標準與長期相處耐力",
      stage3Action: "把注意力從「對方此刻有多熱情」轉向「對方是否尊重承諾、願意一起解決問題」。",
      cases: [
        {
          scene: "對方忘記重要細節或回應冷淡時",
          commonTrap: "立刻在腦中補完最壞劇本並啟動冷戰，讓原本的小誤會演變成信任裂痕。",
          betterMove: "直接說出自己在意的原因與期待的補救方式，給對方一個明確可配合的台階。",
        },
        {
          scene: "在曖昧關係中遲遲等不到明確定位",
          commonTrap: "不斷替對方找藉口拖延，消耗了大半年的情緒與機會成本。",
          betterMove: "給自己設定清楚的觀察期限，時間到就坦然確認方向，合則推進、不合則優雅轉身。",
        },
      ],
      selfCheck: "我現在是在跟真實的對方相處，還是在跟自己想像中「將來會改變的他」談戀愛？",
    },
    low: {
      tierVerdictTag: "情感考驗期・先修邊界再談投入",
      stage1Focus: "收回過度投射，把重心拉回自我生活",
      stage1Action: "接下來 30 天先安排好自己的運動、朋友聚會與個人目標，不再把所有情緒寄託在單一對象身上。",
      stage2Focus: "辨識並遠離反覆內耗的關係模式",
      stage2Action: "誠實檢視過往關係中重複出現的痛點，列出三條絕不退讓的尊重底線。",
      stage3Focus: "用慢節奏篩選真正穩定可靠的連結",
      stage3Action: "寧可慢熱也絕不因孤單將就，觀察對方言行一致超過三個月後再交付核心信任。",
      cases: [
        {
          scene: "關係裡反覆出現忽冷忽熱或情緒勒索",
          commonTrap: "誤把劇烈的情緒起伏當成深刻愛情，為了挽回而一再降低自己的底線。",
          betterMove: "把焦點回到事實：一段長期讓你失眠、自我懷疑的關係，第一步是止損與拉開距離。",
        },
        {
          scene: "剛結束一段消耗型關係、內心仍感空虛",
          commonTrap: "急著找下一段戀情來填補空缺，結果無意間重複吸引到同類型的課題。",
          betterMove: "給自己一段清醒的獨處修復期，把生活節律養回來，氣場穩了對的人才會靠近。",
        },
      ],
      selfCheck: "這段互動讓我變得更從容自信，還是讓我越來越小心翼翼、失去原本的光彩？",
    },
  },
  health: {
    high: {
      tierVerdictTag: "體能續航穩健・維持節律即可長青",
      stage1Focus: "守住黃金睡眠與每週基礎體能配額",
      stage1Action: "固定每週三次 30 分鐘以上的中強度運動與規律就寢時間，把好底子轉成長期優勢。",
      stage2Focus: "依季節與五行偏性微調飲食作息",
      stage2Action: "在工作衝刺期主動補充水分與優質蛋白，避免仗著體力好而連續熬夜透支。",
      stage3Focus: "建立年度預防性健檢與壓力釋放儀式",
      stage3Action: "每年固定安排一次完整健檢，並保留一項能徹底放空大腦的興趣習慣。",
      cases: [
        {
          scene: "連日趕工後覺得「我還撐得住」想繼續熬夜",
          commonTrap: "平時底子好所以忽略早期疲勞訊號，往往一停下來就突然重感冒或發炎。",
          betterMove: "把睡眠當作隔天高產出的前提條件，專案越忙越要守住最低 7 小時修復線。",
        },
        {
          scene: "出差或連續應酬打亂原本飲食節奏",
          commonTrap: "放任連續一週重油重鹽加酒精，回來後發現精神與腸胃狀態大幅下滑。",
          betterMove: "應酬隔天立刻安排清淡原型食物與大量溫水，48 小時內把身體拉回平衡。",
        },
      ],
      selfCheck: "我現在是在享受體力充沛帶來的複利，還是在默默預支明年的健康本金？",
    },
    mid: {
      tierVerdictTag: "亞健康警示區・微調作息收效最顯著",
      stage1Focus: "揪出最傷精力的兩個日常耗損習慣",
      stage1Action: "睡前 45 分鐘把手機移出床頭、減少下午三點後的咖啡因，先拉高深層睡眠比例。",
      stage2Focus: "針對弱項臟腑落實溫和日常調養",
      stage2Action: "把劇烈爆汗改成可長期堅持的快走、伸展或肌力訓練，每週穩定累積 150 分鐘。",
      stage3Focus: "建立工作與修復的明確切換鍵",
      stage3Action: "下班後設定 15 分鐘散步或熱水澡儀式，讓交感神經準時切換回修復模式。",
      cases: [
        {
          scene: "下午三點腦霧嚴重、肩頸僵硬發緊",
          commonTrap: "靠第二杯冰美式與甜食硬撐，結果晚上該睡時大腦依然亢奮失眠。",
          betterMove: "起身離開螢幕 5 分鐘做肩頸伸展、喝一杯溫水，必要時閉眼小憩 15 分鐘。",
        },
        {
          scene: "週末想補眠卻一路睡到中午反而更累",
          commonTrap: "作息時差打亂生理時鐘，導致週日晚上失眠、週一進入惡性循環。",
          betterMove: "週末起床時間與平日差距控制在 1 小時內，下午若累可安排 20 分鐘短午休。",
        },
      ],
      selfCheck: "今天身體發出的緊繃、疲倦或淺眠訊號，我是在認真回應，還是在習慣性忽略？",
    },
    low: {
      tierVerdictTag: "精力過載紅燈・即刻減負與優先修復",
      stage1Focus: "把睡眠、飲食與就醫檢查拉到第一順位",
      stage1Action: "本週內先取消兩項非必要社交或熬夜行程，若有持續不適請務必預約專業醫師評估。",
      stage2Focus: "建立低門檻的每日溫和恢復流程",
      stage2Action: "每天固定曬 15 分鐘早晨陽光、吃兩餐溫熱原型食物，讓身心慢慢回到穩定軌道。",
      stage3Focus: "重新設計可持續的工作與壓力負荷",
      stage3Action: "檢視長期讓你過載的結構來源，主動分工、減量或調整節奏，守住身體這個最大本金。",
      cases: [
        {
          scene: "連續多日失眠、心悸、胃脹或情緒易怒",
          commonTrap: "告訴自己「忙完這陣子就會好」，結果把小警訊拖成需要長時間休養的慢性問題。",
          betterMove: "立刻啟動過載停機線：先減量 30% 非核心任務，並正視醫療與休養需求。",
        },
        {
          scene: "明明很累卻躺在床上停不下來地滑手機",
          commonTrap: "用報復性熬夜找回一天中僅剩的自由感，卻讓隔天陷入更深的疲憊。",
          betterMove: "在白天刻意為自己留出 30 分鐘純屬個人的放鬆空檔，晚上就能更安心入睡。",
        },
      ],
      selfCheck: "如果把健康當成我最重要的資產帳戶，今天我為它存進了多少修復能量？",
    },
  },
  social: {
    high: {
      tierVerdictTag: "貴人磁場活絡・善用連結放大槓桿",
      stage1Focus: "鎖定五位高頻互助的核心戰友",
      stage1Action: "列出對你今年最關鍵的五位前輩、夥伴或客戶，主動約一次有品質的深度交流。",
      stage2Focus: "從「尋求幫忙」升級為「主動促成價值」",
      stage2Action: "在互動中先替對方引薦精準資源或分享實戰洞察，讓你的專業信用自然發酵。",
      stage3Focus: "經營跨領域的長期信任圈層",
      stage3Action: "定期舉辦或參與小型高品質主題聚會，把單點人脈沉澱為穩固的事業護城河。",
      cases: [
        {
          scene: "受邀參加多場行業聚會與社群活動",
          commonTrap: "每場都趕場換名片，卻沒有後續跟進，最後通訊錄很長卻沒幾個真正能合作。",
          betterMove: "每次只鎖定兩三位真正投緣的對象深度聊透，會後 24 小時內附上具體跟進訊息。",
        },
        {
          scene: "貴人主動拋出合作或引薦機會",
          commonTrap: "因為太熟而口頭帶過分工細節，事後對預期落差產生尷尬。",
          betterMove: "越是珍惜的夥伴，越要把目標、交付節點與回報機制寫清楚，保護長遠交情。",
        },
      ],
      selfCheck: "在我的核心人脈圈裡，我最近替哪一位重要夥伴創造了具體且有感的價值？",
    },
    mid: {
      tierVerdictTag: "精準篩選優於廣撒・守住邊界得真助",
      stage1Focus: "區分「滋養型連結」與「消耗型應酬」",
      stage1Action: "回顧近一個月的聚會，把見完面讓你更有能量的人標星，逐步淡出純抱怨的圈子。",
      stage2Focus: "用專業作品吸引同頻貴人",
      stage2Action: "定期在專業場域輸出清晰觀點與成果案例，讓真正需要你的人主動找上門。",
      stage3Focus: "建立合夥與協作前的標準檢核機制",
      stage3Action: "在投入大資源合作前，先透過一個 30 天小專案實測彼此的溝通效率與履約信用。",
      cases: [
        {
          scene: "有人熱情邀約合夥卻始終迴避談成本與退出條件",
          commonTrap: "不好意思談錢傷感情，結果真正出狀況時才發現風險全落在自己身上。",
          betterMove: "溫和而堅定地提出「先談清楚分工與退出規則，我們合作起來才更安心」。",
        },
        {
          scene: "在陌生圈層覺得自己不擅長寒暄破冰",
          commonTrap: "勉強自己模仿外向社交達人，講完話反而覺得渾身不自在。",
          betterMove: "改用「真誠提問＋分享一個專業觀察」的方式交流，深度傾聽本身就極具魅力。",
        },
      ],
      selfCheck: "我花時間經營的這段關係，雙方是否都在彼此尊重、互相成就的狀態裡？",
    },
    low: {
      tierVerdictTag: "人際防雷優先・簡化圈層護住清淨",
      stage1Focus: "減少無效社交與遠離是非漩渦",
      stage1Action: "暫停參與愛打聽隱私、愛比較或常把負面情緒倒給你的局，把清淨留給自己。",
      stage2Focus: "職場溝通堅持白紙黑字與權責透明",
      stage2Action: "所有跨部門交辦、款項約定與時程變更一律留存文字紀錄，杜絕口頭推諉。",
      stage3Focus: "只深耕少數經得起時間驗證的真朋友",
      stage3Action: "把有限的社交能量留給兩三位真心為你著想、遇事能給冷靜建議的長期摯友。",
      cases: [
        {
          scene: "職場或圈子裡傳出不實八卦或背後議論",
          commonTrap: "急著到處解釋或情緒激動地正面衝突，反而把事情越描越黑。",
          betterMove: "保持冷靜與專業交付，只向關鍵決策者用事實與證據簡短釐清即可。",
        },
        {
          scene: "熟人反覆提出越界請求或情緒道德綁架",
          commonTrap: "為了維持表面和氣而一再退讓，讓對方誤以為你的底線可以無限後退。",
          betterMove: "用簡短、平靜且不帶過多解釋的語氣明確說不，溫和堅定最能止住消耗。",
        },
      ],
      selfCheck: "這個場合或這段互動，值得我消耗今天最寶貴的注意力與好心情嗎？",
    },
  },
};

const WUXING_TOPIC_MODIFIER_DB: Record<ElementName, { flavor: string; paceRule: string }> = {
  木: {
    flavor: "你的喜用【木】主生發與長線成長，最怕短視急躁與封閉停滯，越能持續學習、拓展跨界連結越容易破局。",
    paceRule: "以「穩步扎根、向外伸展」為節律，先選對土壤再耐心澆灌。",
  },
  火: {
    flavor: "你的喜用【火】主能見度、熱情與舞台渲染力，最怕悶頭苦幹卻不發聲，越能大方展示成果與理念越能引來貴人。",
    paceRule: "以「點燃亮點、控制續航」為節律，衝刺後記得留出降溫修復期。",
  },
  土: {
    flavor: "你的喜用【土】主信用、承載與複利沉澱，最怕頻繁換軌與根基不穩，越能把一件事做厚做深越具不可替代性。",
    paceRule: "以「厚積薄發、守信築底」為節律，讓時間成為你最強的槓桿。",
  },
  金: {
    flavor: "你的喜用【金】主決斷、標準與精準收斂，最怕拖泥帶水與界線模糊，越能果斷斷捨離、建立清晰制度越能放大身價。",
    paceRule: "以「去蕪存菁、精準出擊」為節律，少做十件雜事換取一件精品。",
  },
  水: {
    flavor: "你的喜用【水】主流動、洞察與靈活變通，最怕僵化硬碰硬，越能順勢借力、保持資訊敏銳與彈性佈局越佔上風。",
    paceRule: "以「審時度勢、靈活穿行」為節律，遇到阻力先繞道借勢再收網。",
  },
};

export function composePersonalTopicDeepDossier(params: {
  topicKey: PersonalTopicKey;
  score: number;
  primaryXi: ElementName;
  dayMasterLabel: string;
  ziweiAnchor: string;
  westAnchor: string;
  hdAnchor: string;
}): PersonalTopicDeepDossier {
  const tier: ScoreTier = params.score >= 78 ? "high" : params.score >= 63 ? "mid" : "low";
  const bp = PERSONAL_TOPIC_TIER_DB[params.topicKey][tier];
  const wx = WUXING_TOPIC_MODIFIER_DB[params.primaryXi] || WUXING_TOPIC_MODIFIER_DB["木"];

  const tierScoreNote =
    tier === "high"
      ? `綜合評分達 ${params.score} 分（高能順勢區），屬於本盤可直接放大槓桿的核心優勢區。`
      : tier === "mid"
      ? `綜合評分落在 ${params.score} 分（可塑進階區），結構底子不差，關鍵在避開特定盲區並單點突破。`
      : `綜合評分目前為 ${params.score} 分（承壓校準區），代表此領域結構張力較強，優先守住底線與減負即可轉危為機。`;

  const domainDerivMap: Record<
    PersonalTopicKey,
    { label1: string; detail1: string; label2: string; detail2: string }
  > = {
    personality: {
      label1: "先天性格底盤（八字 × 紫微命宮）",
      detail1: `從【${params.dayMasterLabel}】的陰陽氣質切入，疊加【${params.ziweiAnchor}】的處事慣性，鎖定你在壓力下最真實的反應模式。`,
      label2: "內外驅動與決策開關（星盤 × 人類圖）",
      detail2: `核對【${params.westAnchor}】的自我認同需求，並以【${params.hdAnchor}】界定最省力的啟動節奏與情緒邊界。`,
    },
    career: {
      label1: "事業格局與舞台承載（八字 × 官祿宮）",
      detail1: `評估【${params.dayMasterLabel}】的職場爆發點，對照【${params.ziweiAnchor}】的權責承接力，判斷你適合單兵深挖還是帶隊統御。`,
      label2: "社會公信與長期定位（天頂 × 人類圖）",
      detail2: `結合【${params.westAnchor}】的職涯志業訊號與【${params.hdAnchor}】的協作方式，算出最容易拉開身價的專業切口。`,
    },
    wealth: {
      label1: "進帳引擎與財庫結構（八字 × 財帛宮）",
      detail1: `先看【${params.dayMasterLabel}】的承財底氣，再查【${params.ziweiAnchor}】的資金流向與祿忌互動，分開檢驗賺錢力與留財力。`,
      label2: "風險耐受與配置節律（木金相位 × 權威）",
      detail2: `透過【${params.westAnchor}】的金錢安全感模式與【${params.hdAnchor}】的拍板檢核，找出最容易衝動漏財的心理觸發點。`,
    },
    love: {
      label1: "伴侶互動與承諾結構（日支 × 夫妻宮）",
      detail1: `以【${params.dayMasterLabel}】的情感表達底色為軸，交叉驗證【${params.ziweiAnchor}】的相處張力與長期維繫條件。`,
      label2: "依附需求與情緒共鳴（金月相位 × 角色）",
      detail2: `拆解【${params.westAnchor}】對親密與安全感的深層期待，搭配【${params.hdAnchor}】確認關係中最不內耗的溝通距離。`,
    },
    health: {
      label1: "體質偏性與臟腑負荷（五行強弱 × 疾厄宮）",
      detail1: `依據【${params.dayMasterLabel}】的五行流通平衡，對照【${params.ziweiAnchor}】的流年承壓指標，標出優先保養的關鍵系統。`,
      label2: "過載訊號與修復節律（火星 × 非我警訊）",
      detail2: `核對【${params.westAnchor}】的壓力釋放路徑與【${params.hdAnchor}】的精力耗損警訊，制定可長期落地的日常回血方案。`,
    },
    social: {
      label1: "外緣磁場與圈層品質（遷移 × 交友宮）",
      detail1: `從【${params.dayMasterLabel}】的待人風格出發，比對【${params.ziweiAnchor}】的貴人引薦力與合作防雷線。`,
      label2: "人脈槓桿與邊界策略（木星 × 人生角色）",
      detail2: `對照【${params.westAnchor}】的資源擴張場域與【${params.hdAnchor}】的互動節奏，定出最能吸引同頻戰友的經營策略。`,
    },
  };
  const dd = domainDerivMap[params.topicKey];

  return {
    derivationSteps: [
      {
        step: "01",
        label: dd.label1,
        detail: dd.detail1,
      },
      {
        step: "02",
        label: dd.label2,
        detail: dd.detail2,
      },
      {
        step: "03",
        label: `綜合定調：${bp.tierVerdictTag}`,
        detail: `${tierScoreNote}${wx.flavor}`,
      },
    ],
    stagedRoadmap: [
      {
        stage: "第一階段・定錨",
        timeframe: "前 30 天",
        focus: bp.stage1Focus,
        concreteAction: bp.stage1Action,
      },
      {
        stage: "第二階段・推進",
        timeframe: "30–90 天",
        focus: bp.stage2Focus,
        concreteAction: `${bp.stage2Action}（${wx.paceRule}）`,
      },
      {
        stage: "第三階段・複利",
        timeframe: "90–180 天",
        focus: bp.stage3Focus,
        concreteAction: bp.stage3Action,
      },
    ],
    realLifeCases: bp.cases,
    selfCheckQuestion: bp.selfCheck,
  };
}

/* ============================================================================
 * 2. /overview — 4 年度盤勢 × 5 五行喜用 = 20 套原廠年度策論
 * ============================================================================ */

interface PhaseWuXingTemplate {
  headline: string;
  essayCore: string;
  essayExecution: string;
  m1Obj: string;
  m1Del: string;
  m2Obj: string;
  m2Del: string;
  m3Obj: string;
  m3Del: string;
  blindspot: string;
  selfCheck: string;
}

const OVERVIEW_PHASE_WUXING_DB: Record<OverviewPhaseTag, Record<ElementName, PhaseWuXingTemplate>> = {
  順風擴張期: {
    木: {
      headline: "春木乘風・順勢拓土建林",
      essayCore: "今年盤勢推力與你的喜用木氣同向共振，適合把過去累積的專業種子真正種進更大的市場土壤裡。外界對你的新提案與跨界構想接受度高，重點在挑選成長天花板最高的賽道深耕。",
      essayExecution: "順風年份最怕枝葉長得太散而分散養分。把主要精力集中在兩條最能互相導流的主線，透過持續內容輸出、新品推出或關鍵合作，讓今年成為往後三年的成長起點。",
      m1Obj: "鎖定年度核心主戰場",
      m1Del: "寫下今年只攻不散的兩大主目標，砍掉三項低價值雜務。",
      m2Obj: "在旺運月放大市場觸及",
      m2Del: "推出具代表性的作品、提案或跨界合作，主動爭取更高層級舞台。",
      m3Obj: "把短期紅利沉澱成長期系統",
      m3Del: "將今年跑通的獲客或交付流程標準化，為明年留出穩定複利底盤。",
      blindspot: "順風時容易同時答應過多邀約，導致枝繁葉茂卻缺乏單一代表作。",
      selfCheck: "今年我主動說「好」的機會裡，哪兩項最能長成未來三年的大樹？",
    },
    火: {
      headline: "明火耀勢・放大舞台與品牌溢價",
      essayCore: "今年流年氣場點亮了你的表現力與外部能見度，喜用火的能量讓你在提案、公開發聲、帶隊與個人品牌經營上自帶感染力。原本低調累積的實力，今年非常適合站到台前變現。",
      essayExecution: "高熱度運勢最講究「控火續航」。在高峰月份全力爭取曝光與定價權，同時在日程裡強制排入冷靜覆盤與體能修復，避免一路猛衝導致年底能量透支。",
      m1Obj: "確立鮮明的對外專業識別",
      m1Del: "更新個人代表作、公開簡介或核心提案，讓市場一眼看懂你的價值。",
      m2Obj: "借旺運窗口衝刺高溢價成果",
      m2Del: "主導關鍵簡報、產品發表或談薪協商，把影響力轉為實質回報。",
      m3Obj: "收斂戰果並鎖住體力與利潤",
      m3Del: "完成年度結案復盤，將獲利撥入穩健資產，同時調整作息避免過熱耗損。",
      blindspot: "熱情高漲時容易說得太快、承諾過滿，忽略後續交付細節與休息節律。",
      selfCheck: "這波熱度退去之後，我能留下哪一項別人帶不走的實質資產或口碑？",
    },
    土: {
      headline: "厚土載物・擴大底盤與資產沉澱",
      essayCore: "今年順風加上喜用土的穩健承載力，是你把個人信用、核心資產與長期客戶池做厚做大的黃金年份。與其追逐短線話題，今年你靠紮實交付與口碑轉介紹就能穩穩拿下高質量成果。",
      essayExecution: "順風中的土氣貴在「落袋為安」。每完成一筆大單或專案升級，立刻做好現金流分帳與合約歸檔，讓你的實力從單次亮眼升級為跨週期的穩固堡壘。",
      m1Obj: "升級核心服務與資產配置架構",
      m1Del: "梳理現有客戶、專案與資產明細，淘汰低品質消耗項。",
      m2Obj: "承接長期高價值合約與大專案",
      m2Del: "把握旺月簽下具延續性的合作或完成重要資產布局。",
      m3Obj: "厚植信用資產與穩健底倉",
      m3Del: "完成年度財務結算與關鍵夥伴維繫，確保安全墊再上一個台階。",
      blindspot: "習慣親力親為扛下所有責任，容易在業務擴大時變成自己的瓶頸。",
      selfCheck: "今年賺到的時間、信任與資源，有多少真正沉澱進了我的長期底倉？",
    },
    金: {
      headline: "銳金破局・精準收割高階定價權",
      essayCore: "順風盤勢搭配喜用金的果斷與精準，讓你今年在談判、決策、制度重整與高單價變現上極具鋒芒。你很清楚什麼值得做、什麼該立刻止損，高效率的篩選力正是你今年最大的贏面。",
      essayExecution: "金氣當旺時最利於「精兵突擊」。別浪費時間在低效拉扯，直接把資源投向最講究專業標準與結果導向的領域，並用白紙黑字的規則保障每一分成果。",
      m1Obj: "立下清晰的業務與合作標準",
      m1Del: "訂定年度報價底線、專案篩選規則與明確的每週 KPI。",
      m2Obj: "在關鍵戰役果斷出手收割",
      m2Del: "推動核心談判、業績衝刺或組織優化，將專業壁壘直接轉為溢價。",
      m3Obj: "檢核投資報酬率並淘汰冗餘",
      m3Del: "做一次徹底的年度斷捨離，只保留回報率最高的核心賽道進入明年。",
      blindspot: "標準高、節奏快，容易在溝通時顯得過於銳利，無意間增加協作摩擦。",
      selfCheck: "在追求效率與高標準的同時，我有沒有留給關鍵夥伴足夠的信任與緩衝空間？",
    },
    水: {
      headline: "活水通衢・靈活借勢與跨界流通",
      essayCore: "今年順風結合喜用水的靈動與洞察，讓你在資訊掌握、跨界資源整合與趨勢判讀上搶得先機。當別人還在猶豫觀望時，你已經能順著市場水流找到阻力最小、轉化最快的切入點。",
      essayExecution: "水勢暢通時最需要「河道引導」。給自己的創意與人脈流動設定清楚的變現出口，把靈感、資訊差與跨界連結收束成具體產品或服務，才能真正接住這波紅利。",
      m1Obj: "建立高敏銳度的趨勢與人脈雷達",
      m1Del: "鎖定三個高潛力資訊來源與五位跨界關鍵人，保持高頻交流。",
      m2Obj: "用輕資產與快速試點搶佔窗口",
      m2Del: "在旺運月推出靈活的新合作模式或數位產品，借勢放大流量與轉換。",
      m3Obj: "將流動收益轉化為穩定護城河",
      m3Del: "把今年驗證成功的靈活模式固定成可重複運作的營收管道。",
      blindspot: "選擇太多、點子轉得太快，容易在臨門一腳前又被下一個新機會分心。",
      selfCheck: "這股順勢而來的資源與靈感，我有沒有為它建好一個能穩定留住成果的池子？",
    },
  },
  結構突破期: {
    木: {
      headline: "破土出芽・以新技能撬動舊格局",
      essayCore: "今年屬於「破舊立新」的結構突破年，阻礙與契機並存。喜用木的能量提示你：突破口在於主動更新知識樹與開闢新成長曲線，靠跨界學習與小步實驗打破原本的天花板。",
      essayExecution: "結構突破期切忌全盤賭上身家，改採「主業穩盤＋新線試點」的雙軌策略。每 90 天做一次真實市場驗證，跑通一個切口再把資源順勢移過去。",
      m1Obj: "診斷瓶頸並選定突破切口",
      m1Del: "盤點現有賽道的成長極限，選出最具延伸性的單一新方向。",
      m2Obj: "完成最小可行性產品或案例驗證",
      m2Del: "在旺月推出小規模試點，取得第一批真實客戶回饋或量化數據。",
      m3Obj: "決定規模化或果斷迭代轉向",
      m3Del: "依數據結果調整配置，把已驗證的成長動能正式納入主線。",
      blindspot: "想突破卻又怕失去原本舒適圈，容易停在大量蒐集資料卻遲遲不試水的狀態。",
      selfCheck: "我這個月有沒有親手推出一個真實的小實驗，而不只是在腦中構思藍圖？",
    },
    火: {
      headline: "淬火成器・用鮮明立場打破僵局",
      essayCore: "今年環境充滿變動與重組，但也正因舊秩序鬆動，才給了喜用火的你脫穎而出的舞台。別再等待萬事俱備，今年突破的關鍵在於敢於亮出鮮明觀點，主動接下別人不敢碰的高能見度挑戰。",
      essayExecution: "突破期的火力要集中打在同一面牆上。把精力放在最能拉高辨識度的核心專案，避開無謂的情緒口水戰，用亮眼的階段成果讓質疑者自動轉為支持者。",
      m1Obj: "明確宣告新階段的專業定位",
      m1Del: "汰換過時標籤，用更精準的語言與案例重新介紹自己的核心價值。",
      m2Obj: "拿下一個具指標意義的突破戰果",
      m2Del: "集中火力攻克年度關鍵專案，在高峰月份完成一次漂亮的公開亮相。",
      m3Obj: "降溫覆盤並穩固新拿下的陣地",
      m3Del: "總結突破過程中的成功公式與代價，修補團隊與身心消耗。",
      blindspot: "急於證明自己而用力過猛，容易在還沒站穩前就引發不必要的對立。",
      selfCheck: "我這次主動出擊是為了打通關鍵瓶頸，還是只是被一時的勝負欲推著走？",
    },
    土: {
      headline: "重整地基・從單打獨鬥升級系統運作",
      essayCore: "今年你的突破點在於「結構升級」：把過去靠個人苦幹支撐的模式，重整為更有條理的制度、資產配置或團隊協作。喜用土的扎實特質，能幫你在動盪裡一步步把混亂理出秩序。",
      essayExecution: "別羨慕別人的短線衝刺，今年每理順一條流程、每修補一個財務或合作漏洞，都是在替自己裝上更高階的引擎。穩紮穩打的結構優化，下半年就會看見明顯回報。",
      m1Obj: "全面體檢現有流程與資源漏口",
      m1Del: "找出最耗時卻低產出的三個環節，制定簡化或外包清單。",
      m2Obj: "導入可持續的新協作與管理架構",
      m2Del: "建立標準作業模板、財務分帳或分工機制，讓產出不再全靠熬夜硬撐。",
      m3Obj: "驗收結構紅利與長期穩定度",
      m3Del: "比較年初與年底的單位時間產出，把最有效的系統固化下來。",
      blindspot: "過度追求一步到位的完美架構，反而拖慢了實際推動改革的速度。",
      selfCheck: "我今天優化的這套做法，三個月後能不能讓我用更少的力氣拿到更好的結果？",
    },
    金: {
      headline: "斷刃重鑄・精準切割低效戰線",
      essayCore: "今年對喜用金的你而言，是一場漂亮的「減法突破」。真正拖慢進度的主因往往在於背負了過多早無邊際回報的舊專案、舊關係與舊習慣。一旦果斷切割，整體運勢立刻輕盈提速。",
      essayExecution: "用冷靜的數據與停損線來做決定。今年每砍掉一個消耗型的承諾，就把釋放出的時間與資金全部集中到勝率最高的單一突破口，年底回頭看會慶幸自己的果決。",
      m1Obj: "執行一次徹底的戰線盤點與止損",
      m1Del: "列出所有進行中的專案與開支，果斷結束或縮編末段 30%。",
      m2Obj: "集中火力重壓最高勝率主軸",
      m2Del: "將釋放出的資源投入核心升級，在旺月完成關鍵轉型或報價重塑。",
      m3Obj: "確立精簡高效的新運作常態",
      m3Del: "建立新專案准入門檻，防止舊有的低效雜務再次回流。",
      blindspot: "切割過程過於追求速度，忽略妥善收尾與情緒溝通，留下不必要的心結。",
      selfCheck: "如果現在重新選擇一次，我還會把時間投入在目前最消耗我的這件事上嗎？",
    },
    水: {
      headline: "破冰引流・以彈性策略繞過硬牆",
      essayCore: "今年正面硬撞容易遇到高阻力，喜用水的你最適合發揮「以柔克剛、換道超車」的智慧。透過轉換商業模式、開拓新通路或借力外部生態圈，原本看似卡死的局面反而會出現意想不到的活路。",
      essayExecution: "保持高度的市場觸覺與現金彈性。今年不需要死守單一僵化劇本，先用低成本多角度測試，哪條路水流最順、回饋最快，就順勢把主力調過去放大。",
      m1Obj: "跳出慣性框架尋找替代路徑",
      m1Del: "針對目前最大瓶頸，設計三種截然不同的解法並向外部專家請益。",
      m2Obj: "啟動輕量跨界合作打通新通路",
      m2Del: "借力異業夥伴或數位工具完成一次低成本破圈驗證。",
      m3Obj: "收束驗證結果並建立穩健節奏",
      m3Del: "把跑通的新路徑與既有優勢整合，形成更抗波動的雙引擎結構。",
      blindspot: "想法轉換太快，容易讓身邊協作的夥伴跟不上節奏而產生不安全感。",
      selfCheck: "面對這道阻力，我是在硬碰硬消耗力氣，還是已經找到更聰明的繞道切口？",
    },
  },
  穩健築底期: {
    木: {
      headline: "深根養苗・把今年變成內功累積年",
      essayCore: "今年大環境與流年節奏偏穩，屬於最適合喜用木的「扎根蓄能期」。表面上看不到爆發式的喧囂，但你今年讀的每一本書、打磨的每一個案例與深交的每一位夥伴，都在替下一波大運鋪設厚實根系。",
      essayExecution: "把焦點從短期漲跌轉向「長期能力複利」。維持穩定的學習與輸出節律，每個月固定產出一件可累積的作品，時間一到，你的成長曲線自然會甩開原地踏步的同儕。",
      m1Obj: "制定可持續一整年的深度學習計畫",
      m1Del: "鎖定一項未來三年最具價值的專業能力，排定每週固定精進時段。",
      m2Obj: "透過穩定交付累積高信任口碑",
      m2Del: "把手上每件專案做到超出預期，讓核心客戶與主管成為你的長期推薦人。",
      m3Obj: "盤點年度作品集與成長資產",
      m3Del: "將全年累積的案例、筆記與數據整理成冊，為明年進攻做好彈藥準備。",
      blindspot: "看到旁人高調衝刺時容易心浮氣躁，懷疑自己走得太慢而半途打亂節奏。",
      selfCheck: "撇開外界的短期雜音，我這個月的能力根基有沒有比上個月更紮實？",
    },
    火: {
      headline: "文火慢燉・養精蓄銳以待高光",
      essayCore: "對喜用火的你而言，築底年講究「文火慢燉」而非大火猛燒。今年最適合把對外盲目消耗的熱情收回來，用來精修代表作、打磨表達深度與維護核心圈層，讓內在火種越燒越穩。",
      essayExecution: "在平穩年份裡，保持每週固定的創作或專業分享就足以維持熱度，同時把省下來的精力投資在健康、家庭與深度思考，等大勢一來就能一次引爆。",
      m1Obj: "校準精力分配，戒除無效燃燒",
      m1Del: "盤點消耗熱情的瑣事，每週為自己留出兩個完整不受打擾的創作時段。",
      m2Obj: "精心打磨一件高質感的核心作品",
      m2Del: "不求數量多，集中把一個案子、產品或專業主題做到令自己驕傲的水準。",
      m3Obj: "維繫高品質核心人脈與身心狀態",
      m3Del: "深度拜訪五位重要貴人，同時把體能與睡眠維持在最佳起跑狀態。",
      blindspot: "平穩期容易因為缺乏刺激感而隨意開啟沒把握的新攤子，反倒分散能量。",
      selfCheck: "我現在是在替下一場大舞台養精蓄銳，還是在為了排解無聊而亂點火？",
    },
    土: {
      headline: "築牆積糧・最契合本性的複利長跑",
      essayCore: "穩健築底期與喜用土的頻率高度合拍。今年你不需要冒險搏殺，只要把每一筆現金流管好、每一個承諾兌現、每一項基礎建設補齊，你的安全邊際與實質淨值就會在不知不覺中穩步走高。",
      essayExecution: "貫徹「穩定現金流＋紀律儲蓄＋深耕主業」三大基本功。越是平淡的月份，越能看出你比別人更沉得住氣的長跑優勢。",
      m1Obj: "建立滴水不漏的財務與生活底盤",
      m1Del: "落實三帳戶分流與固定資產盤點，把緊急預備金補齊到安心水位。",
      m2Obj: "深化現有客戶與職位不可替代性",
      m2Del: "主動優化核心流程與服務細節，讓既有收入來源更穩固、毛利更高。",
      m3Obj: "完成年度資產複利與下年卡位",
      m3Del: "檢視全年淨資產與專業信用成長，在 Q4 低調布局明年的關鍵機會。",
      blindspot: "過於安於現狀，容易在不知不覺中忽略市場工具與外部趨勢的更新。",
      selfCheck: "這一年我穩穩守住基本盤的同時，有沒有為明年預留至少一個成長接口？",
    },
    金: {
      headline: "磨劍藏鋒・精修工藝與規則底盤",
      essayCore: "築底年是喜用金者最好的「磨劍期」。外界機會未必天天敲門，正好讓你靜下心來把專業精度、合約風控、財務紀律與個人方法論打磨到無懈可擊，等下一個風口到來即可一擊必中。",
      essayExecution: "把每一件日常工作都當成作品來要求細節。同時利用平穩期清理多餘負債、精簡生活與社交雜音，讓自己維持在最俐落、隨時可出擊的輕裝狀態。",
      m1Obj: "建立個人專業標準與風控檢查表",
      m1Del: "將過往踩過的坑整理成決策清單，杜絕同類失誤再次發生。",
      m2Obj: "精進一項高壁壘核心技藝",
      m2Del: "把最能體現專業度的關鍵技能磨細磨精，拉開與一般競爭者的品質落差。",
      m3Obj: "輕裝簡行迎接下階段擴張",
      m3Del: "結清零散雜事與低效承諾，保留充沛資金與專注力等待明年旺窗。",
      blindspot: "容易因為對自己與環境要求太嚴苛，在平緩年份反而給自己製造過度緊繃。",
      selfCheck: "我今年磨出來的這把專業利刃，是不是已經比去年更精準、更有定價底氣？",
    },
    水: {
      headline: "靜水深流・蓄水觀勢與情報布局",
      essayCore: "今年屬於喜用水的「靜水深流」階段。表面波瀾不驚，底層卻正適合大量吸收新知、觀察行業輪動並默默建立高價值連結。不急著搶頭香，反而能讓你避開市場早期的試錯成本。",
      essayExecution: "保持好奇心與現金流動性。利用今年把跨領域知識串起來，多看多聽少衝動，等到關鍵月份訊號明確時再輕快切入，勝率遠高於盲目硬衝。",
      m1Obj: "建立系統化的行業觀察與筆記庫",
      m1Del: "每週固定整理一篇深度觀察或工具心得，將零散資訊沉澱為洞察力。",
      m2Obj: "維持高度現金與時間彈性",
      m2Del: "避免把資金鎖死在低流動性項目，保持隨時能回應好機會的餘裕。",
      m3Obj: "鎖定明年趨勢提前建立關鍵連結",
      m3Del: "與兩三位走在趨勢前端的夥伴保持互動，在年底完成下年方向的清晰定調。",
      blindspot: "觀察太久、分析太多，容易陷入只看不做的旁觀者慣性。",
      selfCheck: "我今年累積的洞察與人脈，有沒有整理成明年可以直接派上用場的行動方案？",
    },
  },
  防禦蓄能期: {
    木: {
      headline: "冬木藏青・收斂枝葉以護主幹",
      essayCore: "今年流年壓力與考驗較重，對喜用木而言，最高明的策略是像冬季大樹一樣主動落葉減耗——把養分全部收回到主幹與根部。先保住核心專業、現金流與身心健康，就是今年最大的勝利。",
      essayExecution: "主動縮減非核心支線，婉拒看不到明確回報的跨界誘惑。把省下來的時間拿來讀好書、養好身體、補好專業短板，熬過寒冬後你的反彈力會比誰都強。",
      m1Obj: "即刻減負並保護核心主幹",
      m1Del: "停掉兩項高消耗低回報的支線，把全部心力收斂回最穩定的本業。",
      m2Obj: "在高壓月份落實低調修煉",
      m2Del: "避開正面衝突與高風險押注，專注累積硬技能與維持基本盤零失誤。",
      m3Obj: "養足元氣準備迎春復甦",
      m3Del: "完成身心體檢與財務盤點，為明年運勢回升預備清晰的啟動清單。",
      blindspot: "壓力大時仍忍不住想靠開新戰線翻身，結果讓原本吃緊的能量雪上加霜。",
      selfCheck: "我現在做的這個決定，是在保護主幹安全，還是在寒冬裡勉強開新花？",
    },
    火: {
      headline: "收光蓄焰・先控溫降耗再圖後舉",
      essayCore: "今年盤勢承壓，喜用火的你最需要避免「硬撐硬燒」。當外界阻力高、回報週期拉長時，繼續高強度透支只會消耗情緒與健康；把火力調小成保溫模式，反而能讓你在低谷裡依然保有清醒判斷。",
      essayExecution: "所有重大承諾強制拉長冷靜期，拒絕被焦慮或面子推著做決定。維持每天穩定的運動與睡眠，把好心情與好身體顧住，運勢一轉你馬上就能重新發光。",
      m1Obj: "建立情緒與精力的停機保護線",
      m1Del: "設定明確的下班斷線時間與睡眠底線，杜絕報復性熬夜與情緒性消費。",
      m2Obj: "低調守成並避開高壓正面交鋒",
      m2Del: "在守成月份不主動挑起大變動，專注做好手邊可控的日常交付。",
      m3Obj: "盤點真正支持你的核心圈與資源",
      m3Del: "留下少數真誠可靠的夥伴，把能量留給來年真正值得發光的舞台。",
      blindspot: "受挫時容易情緒上頭衝動離職、拆夥或大額消費，把暫時低谷變成長期硬傷。",
      selfCheck: "這個衝動的念頭，如果先放 72 小時等心情平復，我還會覺得非做不可嗎？",
    },
    土: {
      headline: "固本培元・現金為王與嚴守底線",
      essayCore: "防禦期正是考驗底盤厚度的時候，喜用土的穩健特質今年就是你最強的護身符。不貪快、不開槓桿、不替人扛責，把現金流安全墊與核心交付顧得滴水不漏，就能安穩穿過風浪。",
      essayExecution: "今年勝負看「少犯錯」而非「搶第一」。凡涉及金錢出借、合約簽署、合夥投資一律提高審核門檻，守住本金與信用，自然能把波動變成對手的淘汰賽。",
      m1Obj: "全面強化財務防火牆",
      m1Del: "壓低固定開銷、結清高息負擔，確保手握至少 6 個月以上現金安全墊。",
      m2Obj: "把本業交付與合規做到零破口",
      m2Del: "所有工作與合作堅持白紙黑字、按時交付，絕不留給風險可乘之機。",
      m3Obj: "靜待盤勢轉暖並擇優卡位",
      m3Del: "在年底檢視完好無損的底盤與現金池，從容規劃明年的低點布局。",
      blindspot: "因過度重情義或不好意思拒絕，在自己承壓時還替別人承擔財務或人情包袱。",
      selfCheck: "守住這條底線或許暫時不討喜，但它是不是能保護我安穩度過今年？",
    },
    金: {
      headline: "止損鎖倉・紀律風控護住長期勝率",
      essayCore: "今年處於高壓防禦窗，喜用金的冷靜與紀律是你最寶貴的武器。承認今年適合防守而不是全面進攻，果斷執行停損與減法，把所有不確定性鎖在可控範圍內，就是最專業的戰略眼光。",
      essayExecution: "把每一項風險量化成明確紅線：虧損到哪裡就停、工時超過哪裡就減量、關係越界到哪裡就拉開距離。靠鐵律而不是情緒過關，你會比多數人更完整地走出低谷。",
      m1Obj: "畫出不可逾越的三大風險紅線",
      m1Del: "明確寫下財務停損線、投資上限與今年絕對不碰的高危事項。",
      m2Obj: "執行精準減法與合約風控",
      m2Del: "逐條檢視現有合作與開支，果斷結束持續失血的項目。",
      m3Obj: "整理經驗教訓轉化為長期系統",
      m3Del: "把今年驗證過的風控紀律固化成個人手冊，成為未來擴張的安全護欄。",
      blindspot: "因為局勢不順而過度自責或對他人嚴苛，讓內部壓力比外部考驗更傷人。",
      selfCheck: "我已經把最壞情況的風險鎖死了嗎？鎖死之後，我就能安心把力氣留給今天。",
    },
    水: {
      headline: "潛淵避鋒・低調蓄能與以退為進",
      essayCore: "今年外在風浪較大，喜用水的「潛龍在淵、順勢避鋒」智慧最能幫你全身而退。不必強求立刻逆風翻盤，先拉開距離看清局勢、保持資金與身分的高度彈性，等浪潮退去時你反而保有最多籌碼。",
      essayExecution: "今年適合多聽少說、暗中蓄力。把時間用來研究新趨勢、修養身心與保持低調觀察，避免在能見度低的霧區高速行駛，安全抵達明年就是高分過關。",
      m1Obj: "降低暴露風險並保留最高流動性",
      m1Del: "暫緩大額不可逆投入，讓資金、時間與心理空間維持在充裕狀態。",
      m2Obj: "在低谷期低調做功課與換思維",
      m2Del: "避開無謂爭端，靜心研究下一個週期的新機會與專業升級路徑。",
      m3Obj: "觀察轉折訊號並輕步試水",
      m3Del: "留意年底運勢回暖跡象，選定風險最小的一個小點開始重新啟動。",
      blindspot: "遇到壓力時容易過度迴避現實問題，把該處理的帳務或溝通一路往後拖。",
      selfCheck: "我現在的退一步是清醒的戰略蓄能，還是單純不想面對眼前必須處理的小事？",
    },
  },
};

const PHASE_ESSAY_CORE_OPENINGS: readonly string[] = [
  "",
  "先把今年的主調說清楚。",
  "落到日常，這一年比較像這樣：",
  "若只抓一個節奏，請先記住：",
  "換個比較生活的說法：",
  "今年不必一次做完全部功課。",
];

const PHASE_ESSAY_EXEC_OPENINGS: readonly string[] = [
  "",
  "執行面上，",
  "真正要動手的地方在這裡：",
  "把策略收成每週做得到的事：",
  "接下來比較實際的安排是：",
  "若要把盤勢落成日程，",
];

function pickStudioVariant(seed: string, pool: readonly string[]): string {
  return pool[fnv1a32(seed) % pool.length] ?? pool[0] ?? "";
}

function withEssayOpening(opening: string, body: string): string {
  if (!opening) return body;
  const trimmed = body.replace(/^[，、]/, "");
  if (opening.endsWith("：") || opening.endsWith("，")) return `${opening}${trimmed}`;
  return `${opening}${trimmed}`;
}

export function composeOverviewPhaseDeepDossier(params: {
  phaseTag: OverviewPhaseTag;
  primaryXi: ElementName;
  targetYear: number;
  annualGZ: string;
  annualGanTenGod: string;
  annualScore: number;
  pressureScore: number;
  overallResonanceScore: number;
  peakMonthText: string;
  cautionMonthText: string;
  chartSeed?: string;
}): OverviewPhaseDeepDossier {
  const tpl =
    OVERVIEW_PHASE_WUXING_DB[params.phaseTag]?.[params.primaryXi] ||
    OVERVIEW_PHASE_WUXING_DB["穩健築底期"]["土"];
  const seed = params.chartSeed || `${params.phaseTag}|${params.primaryXi}|${params.targetYear}|${params.annualGZ}`;
  const coreOpening = pickStudioVariant(`${seed}|essay-core`, PHASE_ESSAY_CORE_OPENINGS);
  const execOpening = pickStudioVariant(`${seed}|essay-exec`, PHASE_ESSAY_EXEC_OPENINGS);

  const derivationBasis =
    `${params.targetYear}（${params.annualGZ}・流年天干【${params.annualGanTenGod}】）綜合流年評分為 ${params.annualScore} 分、` +
    `紫微流年壓力指數為 ${params.pressureScore}/100，搭配東西十脈合參分數 ${params.overallResonanceScore}% 與原局喜用【${params.primaryXi}】交會判定，` +
    `故將今年整體節奏定調為「${params.phaseTag}」——旺運主攻窗口落在【${params.peakMonthText}】，高波動守成節點落在【${params.cautionMonthText}】。`;

  return {
    phaseHeadline: tpl.headline,
    phaseEssay: [withEssayOpening(coreOpening, tpl.essayCore), withEssayOpening(execOpening, tpl.essayExecution)],
    derivationBasis,
    stagedAnnualMilestones: [
      {
        stage: "第一階段・開局定調",
        timeframe: "前 60 天",
        objective: tpl.m1Obj,
        deliverable: tpl.m1Del,
      },
      {
        stage: "第二階段・中盤推進",
        timeframe: `聚焦 ${params.peakMonthText}`,
        objective: tpl.m2Obj,
        deliverable: tpl.m2Del,
      },
      {
        stage: "第三階段・年底收官",
        timeframe: "Q4 複利沉澱",
        objective: tpl.m3Obj,
        deliverable: tpl.m3Del,
      },
    ],
    blindspotAlert: tpl.blindspot,
    annualSelfCheck: tpl.selfCheck,
  };
}

/* ============================================================================
 * 3. /kline — 45 年運勢 K 線：6 種 K 棒形態學 × 10 天干氣場 = 60 種深度解讀
 * ============================================================================ */

const STEM_ANNUAL_FLAVOR: Record<string, { label: string; note: string }> = {
  甲: { label: "甲木啟新", note: "流年甲木主開創與立旗，利於開啟新主線、立定長期方向。" },
  乙: { label: "乙木柔進", note: "流年乙木主協調與滲透，適合靠人脈串聯與細緻耕耘拓展版圖。" },
  丙: { label: "丙火揚名", note: "流年丙火主能見度與舞台，利於公開發聲、擴大品牌與市場曝光。" },
  丁: { label: "丁火精煉", note: "流年丁火主專注與洞察，適合深耕專業內容、精緻化產品與核心客群。" },
  戊: { label: "戊土承載", note: "流年戊土主厚重與信用，利於資產沉澱、專案落地與擴大長期承載力。" },
  己: { label: "己土精耕", note: "流年己土主細節與梳理，適合整合現有資源、優化流程與內控管理。" },
  庚: { label: "庚金破立", note: "流年庚金主果斷與改革，利於大刀闊斧清理低效戰線、重塑規則。" },
  辛: { label: "辛金精雕", note: "流年辛金主品味與高值化，適合打磨高毛利專業服務與精準定位。" },
  壬: { label: "壬水奔流", note: "流年壬水主大局流動與跨界，利於開拓外部市場、遠行與趨勢布局。" },
  癸: { label: "癸水潤澤", note: "流年癸水主靜思與策劃，適合低調蓄能、研究新賽道與溫和修復。" },
};

export function composeKLineYearDeepReading(
  point: FortuneKLinePoint,
  prevPoint?: FortuneKLinePoint | null,
  nextPoint?: FortuneKLinePoint | null
): KLineYearDeepReading {
  const body = point.close - point.open;
  const absBody = Math.abs(body);
  const amplitude = Math.max(0, point.high - point.low);
  const stem = point.ganZhi?.[0] || "甲";
  const stemInfo = STEM_ANNUAL_FLAVOR[stem] || STEM_ANNUAL_FLAVOR["甲"];
  const isTurnaround = Boolean(prevPoint && prevPoint.close < 58 && point.close >= 66 && body > 0);

  let patternName: string;
  let patternTone: KLineYearDeepReading["patternTone"];
  let patternEssence: string;
  let threePhaseRhythm: KLineYearDeepReading["threePhaseRhythm"];
  let doList: string[];
  let avoidItem: string;

  if (isTurnaround) {
    patternName = "反轉起漲棒";
    patternTone = "jade";
    patternEssence = "此年呈現由低檔放量拉升的轉折結構，前期壓抑的籌碼開始鬆動，屬於承先啟後的關鍵翻身窗。";
    threePhaseRhythm = [
      { period: "上半年・開局校準", focus: "確認新勢頭", guidance: "先用小規模行動驗證市場與貴人回饋，迅速汰換過去承壓期的舊包袱。" },
      { period: "年中・關鍵轉折", focus: "果斷放大節奏", guidance: "趨勢確立後主動爭取核心專案、升遷或業務擴張，把握久違的順風動能。" },
      { period: "下半年・收斂落袋", focus: "鎖定轉折紅利", guidance: "把今年拉升的聲望與收益轉成長期合約或穩健底倉，避免過早鬆懈。" },
    ];
    doList = [
      "把沉澱已久的提案、轉型或代表作在今年順勢推出，善用由暗轉明的勢能。",
      "主動聯繫過去賞識你的關鍵人脈，開啟新一輪高價值合作。",
    ];
    avoidItem = "切忌仍停留在前兩年的悲觀慣性裡遲疑觀望，白白錯過珍貴的起漲窗口。";
  } else if (point.trend === "bull" && point.close >= 72 && absBody >= 5) {
    patternName = "長陽推進棒";
    patternTone = "jade";
    patternEssence = "實體陽線飽滿且收盤站上高檔，代表大運與流年對你的推進阻力小、資源響應快，屬於難得的強勢進攻年。";
    threePhaseRhythm = [
      { period: "上半年・開局校準", focus: "搶先卡位主線", guidance: "開年即把 70% 精力壓在年度最具槓桿的單一目標上，不把好運耗在零散瑣事。" },
      { period: "年中・關鍵轉折", focus: "衝刺里程碑", guidance: "適合發起重要談判、發表新品、擴大客群或拉高報價定位，放大年度戰果。" },
      { period: "下半年・收斂落袋", focus: "獲利分流守盈", guidance: "趁高檔把部分現金流鎖入低波動底倉，並為下一年預留備案與緩衝。" },
    ];
    doList = [
      "主動承接高能見度任務或拉高專業報價，把順風年份的複利拉到最大。",
      "將今年跑通的獲利模式文件化、系統化，讓好表現延續到後續年份。",
    ];
    avoidItem = "嚴忌在順風高點過度樂觀而同時開太多副線，或忽略合約細節與現金流留存。";
  } else if (amplitude >= 22) {
    patternName = "長影震盪轉折棒";
    patternTone = "gold";
    patternEssence = "上下影線顯著拉長，代表這一年機遇與突發變數同場交織，容易出現跑道轉換、合作重組或市場劇烈起伏。";
    threePhaseRhythm = [
      { period: "上半年・開局校準", focus: "預留彈性底盤", guidance: "先備妥現金安全墊與備用方案，所有重大決定採分階段簽署而非一次壓滿。" },
      { period: "年中・關鍵轉折", focus: "逢高兌現、逢低佈局", guidance: "波動高峰時切忌情緒追漲殺跌，用事先寫好的紀律判斷該收割還是該接手。" },
      { period: "下半年・收斂落袋", focus: "定錨新秩序", guidance: "把上半年震盪後留下的核心資源整合到位，穩住新跑道與生活節律。" },
    ];
    doList = [
      "重大簽約、轉職或大額投入採取「分批驗證」策略，降低單點波動衝擊。",
      "主動規劃必要的環境或業務調整，把被動變動轉化為主動升級。",
    ];
    avoidItem = "忌在盤中情緒最劇烈的時刻臨時加槓桿、賭氣拆夥或裸辭做不可逆決定。";
  } else if (point.close >= 65 && absBody < 5) {
    patternName = "高檔十字蓄勢棒";
    patternTone = "gold";
    patternEssence = "收盤維持在中高水位但開收差距收斂，象徵已站穩階段高地、進入換氣整理期，重在消化既有成果與優化體質。";
    threePhaseRhythm = [
      { period: "上半年・開局校準", focus: "穩固既有優勢", guidance: "先確保既有客戶、團隊與資產回報穩定運轉，不急著盲目追高擴張。" },
      { period: "年中・關鍵轉折", focus: "微調結構與提質", guidance: "把焦點放在提升毛利、精簡低效流程與補強關鍵技能，讓底盤更扎實。" },
      { period: "下半年・收斂落袋", focus: "觀察下波突破點", guidance: "依年底趨勢訊號決定明年繼續深耕或啟動新曲線，保有進退皆宜的主動權。" },
    ];
    doList = [
      "盤點並優化現有收入與專案結構，把「做得多」升級為「做得精、利潤高」。",
      "深化核心貴人與老客戶關係，穩定長線基本盤。",
    ];
    avoidItem = "忌因高檔盤整略感平淡就胡亂換賽道，輕易放棄好不容易站穩的陣地。";
  } else if (point.close >= 54) {
    patternName = "縮量築底修整棒";
    patternTone = "indigo";
    patternEssence = "波幅溫和、收盤落在中庸修整區，代表這一年大風大浪不多，但推進節奏偏慢，最適合低調練內功、修補結構與厚植底盤。";
    threePhaseRhythm = [
      { period: "上半年・開局校準", focus: "整理清單與定調", guidance: "清理前一年遺留的瑣事與消耗項，把日常工作與生活節奏拉回穩定軌道。" },
      { period: "年中・關鍵轉折", focus: "深耕一項硬實力", guidance: "利用相對安靜的年份系統學習、考證或打磨核心案例，默默拉開長期差距。" },
      { period: "下半年・收斂落袋", focus: "蓄勢準備卡位", guidance: "檢視作品集與現金儲備，對照後續年份 K 線提早鋪排下一波攻勢。" },
    ];
    doList = [
      "維持穩定的現金流儲蓄與專業輸出，把平穩年份轉成扎實的能力複利。",
      "把心力放回健康、家庭與深度學習，替未來高壓或擴張年份儲備體能。",
    ];
    avoidItem = "忌因短期看不到爆發成長就心急跟風投機，把安穩的築底年變成耗損年。";
  } else {
    patternName = "深水防禦承壓棒";
    patternTone = "cinnabar";
    patternEssence = "收盤落於相對低檔，代表流年與大運考驗較重、外在阻力或突發壓力偏高，勝負關鍵在於嚴守底線、保住現金流與身心本金。";
    threePhaseRhythm = [
      { period: "上半年・開局校準", focus: "提前降槓桿築牆", guidance: "開年即壓低固定支出、結清風險敞口，確保手握充裕現金與備案。" },
      { period: "年中・關鍵轉折", focus: "守基本盤不硬碰", guidance: "面對職場摩擦或市場回檔保持低調冷靜，做好核心交付、不主動挑起硬戰。" },
      { period: "下半年・收斂落袋", focus: "復盤修復待回暖", guidance: "將今年的考驗整理成風控規則，把身體與心氣養回來，迎接後續回升波段。" },
    ];
    doList = [
      "嚴格落實現金流保護與書面合約留痕，優先守住現有穩定收入來源。",
      "把睡眠、體檢與情緒減壓拉到最高優先級，撐過壓力期就贏得主動權。",
    ];
    avoidItem = "嚴忌借貸加槓桿、替人作保、盲目合夥或為了快速翻本而押注高風險標的。";
  }

  const bodyDir = body > 0 ? `上漲 +${body}` : body < 0 ? `回落 ${body}` : "平盤收斂";
  const derivationNote =
    `開盤 ${point.open} → 收盤 ${point.close}（實體${bodyDir}點），區間最高 ${point.high}、最低 ${point.low}（年內振幅 ${amplitude} 點），` +
    `疊加所屬大運【${point.daYun}】與流年天干【${stemInfo.label}】綜合判讀為「${patternName}」。`;

  const yearNarrative = `${patternEssence}${stemInfo.note}${point.highlight ? ` 盤面重點：${point.highlight}` : ""}`;

  const prevDelta = prevPoint ? point.close - prevPoint.close : null;
  const nextDelta = nextPoint ? nextPoint.close - point.close : null;
  const prevText =
    prevPoint && prevDelta !== null
      ? prevDelta >= 6
        ? `較前一年 ${prevPoint.year}（${prevPoint.close}分）明顯回升 +${prevDelta} 分，`
        : prevDelta <= -6
        ? `較前一年 ${prevPoint.year}（${prevPoint.close}分）回檔 ${prevDelta} 分，`
        : `延續前一年 ${prevPoint.year}（${prevPoint.close}分）的平穩節奏，`
      : "";
  const nextText =
    nextPoint && nextDelta !== null
      ? nextDelta >= 6
        ? `往後銜接 ${nextPoint.year} 年（${nextPoint.ganZhi}・${nextPoint.close}分）走勢上揚，今年下半年即適合提早播種卡位。`
        : nextDelta <= -6
        ? `往後銜接 ${nextPoint.year} 年（${nextPoint.ganZhi}・${nextPoint.close}分）轉趨承壓，今年底務必先將收益落袋、加厚安全墊。`
        : `往後銜接 ${nextPoint.year} 年（${nextPoint.ganZhi}・${nextPoint.close}分）維持穩健延續，照既有步調推進即可。`
      : "屬於當前觀測窗口的收尾節點，建議同步拉寬至 45 年全景檢視後續大運走向。";

  return {
    patternName,
    patternTone,
    derivationNote,
    yearNarrative,
    threePhaseRhythm,
    doList,
    avoidItem,
    bridgeNote: `${prevText}${nextText}`,
  };
}
