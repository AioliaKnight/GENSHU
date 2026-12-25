/**
 * Traditional Chinese Almanac Daily Gods, 28 Lunar Mansions & Pengzu Taboos DB
 * (黃曆擇吉 × 二十八宿 × 彭祖百忌 × 喜神／陽貴神／陰貴神／財神／福神每日方位資料庫)
 *
 * Grounded in 《協紀辨方書》《玉匣記》《皇曆通書》 and lunar-typescript astronomical day calculations.
 */

import { Solar } from "lunar-typescript";
import type { ElementName } from "../types";
import { toTraditionalDaoistText } from "./daoistMetaphysicsDB";

export interface LunarMansionEntry {
  name: string;
  fullName: string;
  animal: string;
  group: "東方青龍" | "北方玄武" | "西方白虎" | "南方朱雀";
  auspice: "吉" | "凶";
  meaning: string;
  modernTip: string;
  citation: string;
  classicalQuote: string;
}

export interface AlmanacJianchuEntry {
  ruleId: string;
  name: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const TWENTY_EIGHT_MANSIONS_DB: Record<string, LunarMansionEntry> = {
  角: { name: "角", fullName: "角木蛟", animal: "蛟", group: "東方青龍", auspice: "吉", meaning: "萬物萌發、嫁娶上任與開工皆吉", modernTip: "適合啟動新專案、簽約與公開亮相", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "南至於角，角者言萬物皆有枝格如角也。" },
  亢: { name: "亢", fullName: "亢金龍", animal: "龍", group: "東方青龍", auspice: "凶", meaning: "氣剛易折、忌躁進爭訟", modernTip: "重要談判留緩衝空間，避免硬碰硬", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "南至於亢，亢者言萬物亢見也。" },
  氐: { name: "氐", fullName: "氐土貉", animal: "貉", group: "東方青龍", auspice: "凶", meaning: "宜守不宜動、忌遠行與大額冒險", modernTip: "適合收尾整理、核帳與內務維護", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "南至於氐，氐者言萬物皆至也。" },
  房: { name: "房", fullName: "房日兔", animal: "兔", group: "東方青龍", auspice: "吉", meaning: "天駟福星、利置產入宅與合作結盟", modernTip: "極利團隊協作、商務拜訪與居家佈置", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "南至於房，房者言萬物門戶也。至於門則出矣。" },
  心: { name: "心", fullName: "心月狐", animal: "狐", group: "東方青龍", auspice: "凶", meaning: "思慮易紛、防口舌誤判", modernTip: "訊息溝通以書面確認為主，忌情緒決策", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "南至於心，言萬物始生有華心也。" },
  尾: { name: "尾", fullName: "尾火虎", animal: "虎", group: "東方青龍", auspice: "吉", meaning: "威儀興盛、利開市拓展與累積資源", modernTip: "適合推進關鍵提案與主動開拓市場", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "南至於尾，言萬物始生如尾也。" },
  箕: { name: "箕", fullName: "箕水豹", animal: "豹", group: "東方青龍", auspice: "吉", meaning: "開門納福、利開倉理財與修造", modernTip: "適合檢視投資配置、整理財務與收納", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "南至於箕，箕者言萬物根棋，故曰箕。" },
  斗: { name: "斗", fullName: "斗木獬", animal: "獬", group: "北方玄武", auspice: "吉", meaning: "魁星照臨、利求學考試與訂立制度", modernTip: "適合深度研究、寫作規劃與制度設計", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "東至於建星，建星者建諸生也。" },
  牛: { name: "牛", fullName: "牛金牛", animal: "牛", group: "北方玄武", auspice: "凶", meaning: "緩步承重、忌倉促轉向", modernTip: "專注常規穩健交付，暫緩高風險異動", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "東至牽牛，牽牛者言陽氣牽引萬物出之也。" },
  女: { name: "女", fullName: "女土蝠", animal: "蝠", group: "北方玄武", auspice: "凶", meaning: "宜靜不宜躁、忌口角爭執", modernTip: "減少無效社交，專注個人節奏與休養", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "東至於須女，言萬物變動其所，陰陽氣未相離。" },
  虛: { name: "虛", fullName: "虛日鼠", animal: "鼠", group: "北方玄武", auspice: "凶", meaning: "虛耗易散、防計畫落空", modernTip: "重大承諾先驗數據，切忌輕信口頭畫餅", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "東至於虛，虛者能實能虛，言陽氣冬則宛藏於虛。" },
  危: { name: "危", fullName: "危月燕", animal: "燕", group: "北方玄武", auspice: "凶", meaning: "高處防險、宜登高望遠慎行", modernTip: "適合風險盤點、備份與檢查合約盲點", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "東至於危，危垝也，言陽氣之危垝，故曰危。" },
  室: { name: "室", fullName: "室火豬", animal: "豬", group: "北方玄武", auspice: "吉", meaning: "營室建基、利置產安宅與成家立業", modernTip: "極利簽署長約、看房與規劃長期藍圖", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "東壁居不周風東，主辟生氣而東之，至於營室。營室者主營胎陽氣而產之。" },
  壁: { name: "壁", fullName: "壁水貐", animal: "貐", group: "北方玄武", auspice: "吉", meaning: "圖書文府、利進修寫作與品牌建立", modernTip: "適合發布作品、教學簡報與知識沉澱", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "東壁居不周風東，主辟生氣而東之。" },
  奎: { name: "奎", fullName: "奎木狼", animal: "狼", group: "西方白虎", auspice: "凶", meaning: "文武交鋒、宜修內功忌盲動", modernTip: "適合單點攻堅與技術除錯，忌多線開戰", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "北至於奎，奎者主毒螫殺萬物也，奎而藏之。" },
  婁: { name: "婁", fullName: "婁金狗", animal: "狗", group: "西方白虎", auspice: "吉", meaning: "聚眾成勢、利社交聯盟與求職面試", modernTip: "適合人脈連結、合作洽談與社群活動", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "北至於婁，婁者呼萬物且內之也。" },
  胃: { name: "胃", fullName: "胃土雉", animal: "雉", group: "西方白虎", auspice: "吉", meaning: "倉廩豐實、利納財開市與儲蓄", modernTip: "利收款結算、報價升級與資產盤點", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "北至於胃，胃者言陽氣就藏，皆胃胃也。" },
  昴: { name: "昴", fullName: "昴日雞", animal: "雞", group: "西方白虎", auspice: "凶", meaning: "多事易擾、宜低調穩守", modernTip: "遠離職場八卦與臨時加塞的雜事", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "北至於留，留者言陽氣之稽留也，故曰留。" },
  畢: { name: "畢", fullName: "畢月烏", animal: "烏", group: "西方白虎", auspice: "吉", meaning: "圓滿收網、利締結良緣與長期合作", modernTip: "適合專案結案驗收與締結長期夥伴", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "北至於濁，濁者觸也，言萬物皆觸死也，故曰濁。" },
  觜: { name: "觜", fullName: "觜火猴", animal: "猴", group: "西方白虎", auspice: "凶", meaning: "言多易失、忌草率簽署", modernTip: "合約條款逐字核對，溝通以簡明為上", citation: "《欽定協紀辨方書・卷一・二十八宿配日》", classicalQuote: "觜屬火，參屬水，皆依古宿次舍而定者也。" },
  參: { name: "參", fullName: "參水猿", animal: "猿", group: "西方白虎", auspice: "吉", meaning: "功名顯達、利赴任升遷與創業開展", modernTip: "適合爭取主導權、簡報提案與跨界突破", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "北至於參，參言萬物可參也，故曰參。" },
  井: { name: "井", fullName: "井木犴", animal: "犴", group: "南方朱雀", auspice: "吉", meaning: "源泉不竭、利求學策劃與開渠拓源", modernTip: "適合建立長期現金流管道與系統架構", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "西至於弧，弧者言萬物之吳落且就死也。" },
  鬼: { name: "鬼", fullName: "鬼金羊", animal: "羊", group: "南方朱雀", auspice: "凶", meaning: "宜靜修祭祀、忌大興土木嫁娶", modernTip: "適合復盤斷捨離與清償舊待辦", citation: "《欽定協紀辨方書・卷一・十二辰二十八宿星象》", classicalQuote: "未宮鬼近中宮，故為羊之本象。" },
  柳: { name: "柳", fullName: "柳土獐", animal: "獐", group: "南方朱雀", auspice: "凶", meaning: "枝節橫生、宜簡化流程", modernTip: "砍掉多餘會議，聚焦 1 件必完成任務", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "西至於注，注者言萬物之始衰，陽氣下注，故曰注。" },
  星: { name: "星", fullName: "星日馬", animal: "馬", group: "南方朱雀", auspice: "凶", meaning: "急躁易散、忌衝動遠行", modernTip: "放慢步調檢查細節，避免匆促拍板", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "西至於七星，七星者陽數成於七，故曰七星。" },
  張: { name: "張", fullName: "張月鹿", animal: "鹿", group: "南方朱雀", auspice: "吉", meaning: "張燈結彩、利宴客慶賀與品牌發表", modernTip: "極利產品發表、活動主持與客戶維繫", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "西至於張，張者言萬物皆張也。" },
  翼: { name: "翼", fullName: "翼火蛇", animal: "蛇", group: "南方朱雀", auspice: "凶", meaning: "羽翼未豐、宜蓄勢待發", modernTip: "先做內部測試與原型打磨，暫緩高調官宣", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "西至於翼，翼者言萬物皆有羽翼也。" },
  軫: { name: "軫", fullName: "軫水蚓", animal: "蚓", group: "南方朱雀", auspice: "吉", meaning: "車馬順行、利出行調動與收成回報", modernTip: "利跨城出差、搬遷升級與專案收割", citation: "《欽定協紀辨方書・卷一・二十八舍》引《史記・律書》", classicalQuote: "軫者言萬物益大而軫軫然。" },
};


/** 《欽定協紀辨方書・卷四・建除十二神》原典與白話。既有擇日引擎仍走 fengShuiXiejiSanyaoDB。 */
export const ALMANAC_JIANCHU_12_DB: AlmanacJianchuEntry[] = [
  { ruleId: "ALJC-01", name: "建", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "曆家以建除滿平定執破危成收開閉凡十二日，周而復始，觀所值以定趨避。其法從月建上起建，與斗杓所指相應。", plainInterpretation: "建是一月之首，對應月建所在。適合定方向、上任、會友；大型動土宜另擇。" },
  { ruleId: "ALJC-02", name: "除", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "建次為除，除舊布新，月之相氣也。", plainInterpretation: "除日偏向清理與更新。適合掃除積弊、解除舊約、調整流程。" },
  { ruleId: "ALJC-03", name: "滿", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "一生二，二生三，三者數之極，故曰滿。滿則必溢矣。", plainInterpretation: "滿是積累到一個段落。適合收成、開市、慶賀，同時避免過滿而溢。" },
  { ruleId: "ALJC-04", name: "平", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "易曰坎不盈祇既平。概滿則平，繼滿故必以平也。", plainInterpretation: "平日適合修整、協調與把事情做平。重大轉向可再觀察。" },
  { ruleId: "ALJC-05", name: "定", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "平則定，建前四位則三合，合亦定也。", plainInterpretation: "定日適合簽約、訂盟、安頓與把方案拍板。" },
  { ruleId: "ALJC-06", name: "執", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "定則可執矣，故繼之以執。執者守其成也。", plainInterpretation: "執日適合執行既定方針、營建與把關，不宜大幅改計畫。" },
  { ruleId: "ALJC-07", name: "破", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "物無成而不毀，故繼之以破。對七為衝，衝則破也。", plainInterpretation: "破日與月建相衝。適合拆除、清理舊結構；開幕簽約宜另擇。" },
  { ruleId: "ALJC-08", name: "危", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "救破以危。既破而心知危。心能危者，事乃成矣。", plainInterpretation: "危日提醒提高警覺。適合風險盤點與守成，登高涉險宜緩。" },
  { ruleId: "ALJC-09", name: "成", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "繼危者成。何以成？建三合備也。", plainInterpretation: "成日三合已備，適合完成、簽約、入學與把里程碑收束。" },
  { ruleId: "ALJC-10", name: "收", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "既成必收，自建至此而十，十極數也。", plainInterpretation: "收日適合收帳、入庫、結束一段工作，不宜再開全新大戰線。" },
  { ruleId: "ALJC-11", name: "開", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "數無終極之理，開之。開之云者，十即一也。故開為生氣也。", plainInterpretation: "開日象徵重新打開。適合開工、出行、啟動新計畫。" },
  { ruleId: "ALJC-12", name: "閉", citation: "《欽定協紀辨方書・卷四・建除十二神》", classicalQuote: "氣始萌芽，不閉則所謂發天地之房而物不能以生，故受之以閉終焉。唯其能閉，故復能建。", plainInterpretation: "閉日適合收藏、修補、結束外務。先關上門，下一輪的建才站得住。" },
];

export const PENGZU_GAN_TABOOS: Record<string, string> = {
  甲: "甲不開倉財物耗散（大額動支宜審慎）",
  乙: "乙不栽植千株不長（新播計畫先小步試點）",
  丙: "丙不修灶必見災殃（避免大幅改動核心基礎設施）",
  丁: "丁不剃頭頭必生瘡（形象與門面改動宜從緩）",
  戊: "戊不受田田主不祥（不動產簽約核對產權細節）",
  己: "己不破券二比並亡（避免草率撕毀既有協議）",
  庚: "庚不經絡織機虛張（流程重構先留舊版備份）",
  辛: "辛不合醬主人不嘗（跨方調和須防比例失衡）",
  壬: "壬不汲水更難提防（慎防資訊外洩與現金滲漏）",
  癸: "癸不詞訟理弱敵強（今日以和為貴、忌正面興訟）",
};

export const PENGZU_ZHI_TABOOS: Record<string, string> = {
  子: "子不問卜自惹禍殃（勿因焦慮反覆占卜內耗）",
  丑: "丑不冠帶主不還鄉（高調排場宜收斂務實）",
  寅: "寅不祭祀神鬼不嘗（儀式從簡、誠意為先）",
  卯: "卯不穿井水泉不香（資源開挖先查底層風險）",
  辰: "辰不哭泣必主重喪（刻意轉念排壓、勿沉溺負面）",
  巳: "巳不遠行財物伏藏（長途出行備妥行程與防遺失）",
  午: "午不苫蓋屋主更張（工程與架構覆蓋宜改日）",
  未: "未不服藥毒氣入腸（保健養生勿亂試偏方）",
  申: "申不安床鬼祟入房（居所大動床位宜擇他日）",
  酉: "酉不會客醉坐顛狂（應酬控量、忌酒後拍板）",
  戌: "戌不吃犬作怪上床（飲食清淡護脾胃）",
  亥: "亥不嫁娶不利新郎（重大婚慶締結宜另擇吉日）",
};

export interface DailyAlmanacGodsReport {
  solarDate: string;
  lunarText: string;
  dayGanZhi: string;
  naYin: string;
  mansion: LunarMansionEntry;
  pengzuGan: string;
  pengzuZhi: string;
  directions: {
    xiShen: string; // 喜神方位
    yangGui: string; // 陽貴神方位
    yinGui: string; // 陰貴神方位
    caiShen: string; // 財神方位
    fuShen: string; // 福神方位
  };
  chongSha: string;
  personalXiYongNote?: string;
}

const GAN_EL_MAP: Record<string, ElementName> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};

export function computeDailyAlmanacGods(
  dateStr?: string,
  userXiYong?: ElementName[]
): DailyAlmanacGodsReport {
  const now = dateStr ? new Date(`${dateStr}T12:00:00`) : new Date();
  const y = Number.isNaN(now.getTime()) ? new Date().getFullYear() : now.getFullYear();
  const m = Number.isNaN(now.getTime()) ? new Date().getMonth() + 1 : now.getMonth() + 1;
  const d = Number.isNaN(now.getTime()) ? new Date().getDate() : now.getDate();

  const solar = Solar.fromYmd(y, m, d);
  const lunar = solar.getLunar();
  const dayGan = lunar.getDayGan();
  const dayZhi = lunar.getDayZhi();
  const dayGanZhi = `${dayGan}${dayZhi}`;
  const xiuKey = toTraditionalDaoistText(lunar.getXiu());
  const mansion = TWENTY_EIGHT_MANSIONS_DB[xiuKey] || TWENTY_EIGHT_MANSIONS_DB["角"];

  const dayEl = GAN_EL_MAP[dayGan];
  const personalXiYongNote =
    userXiYong && userXiYong.length > 0 && dayEl
      ? userXiYong.includes(dayEl)
        ? `今日日干【${dayGan}（${dayEl}）】正中你的八字喜用神，順應「${lunar.getDayPositionXiDesc()}」喜神方與「${lunar.getDayPositionYangGuiDesc()}」陽貴神方行事更易得助。`
        : `今日日干【${dayGan}（${dayEl}）】非本命主喜用，宜藉「${lunar.getDayPositionCaiDesc()}」財神方與穩健步驟推進，避免臨時衝動拍板。`
      : undefined;

  return {
    solarDate: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
    lunarText: `農曆${lunar.getYearInGanZhi()}年 ${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`,
    dayGanZhi,
    naYin: lunar.getDayNaYin(),
    mansion,
    pengzuGan: PENGZU_GAN_TABOOS[dayGan] || lunar.getPengZuGan(),
    pengzuZhi: PENGZU_ZHI_TABOOS[dayZhi] || lunar.getPengZuZhi(),
    directions: {
      xiShen: lunar.getDayPositionXiDesc(),
      yangGui: lunar.getDayPositionYangGuiDesc(),
      yinGui: lunar.getDayPositionYinGuiDesc(),
      caiShen: lunar.getDayPositionCaiDesc(),
      fuShen: lunar.getDayPositionFuDesc(),
    },
    chongSha: `沖${lunar.getDayChongDesc()}・煞${lunar.getDaySha()}`,
    personalXiYongNote,
  };
}
