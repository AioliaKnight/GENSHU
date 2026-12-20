/**
 * Traditional Chinese Almanac Daily Gods, 28 Lunar Mansions & Pengzu Taboos DB
 * (黃曆擇吉 × 二十八宿 × 彭祖百忌 × 喜神／陽貴神／陰貴神／財神／福神每日方位資料庫)
 *
 * Grounded in 《協紀辨方書》《玉匣記》《皇曆通書》 and lunar-typescript astronomical day calculations.
 */

import { Solar } from "lunar-typescript";
import type { ElementName } from "../types";

export interface LunarMansionEntry {
  name: string;
  fullName: string;
  animal: string;
  group: "東方青龍" | "北方玄武" | "西方白虎" | "南方朱雀";
  auspice: "吉" | "凶";
  meaning: string;
  modernTip: string;
}

export const TWENTY_EIGHT_MANSIONS_DB: Record<string, LunarMansionEntry> = {
  角: { name: "角", fullName: "角木蛟", animal: "蛟", group: "東方青龍", auspice: "吉", meaning: "萬物萌發、嫁娶上任與開工皆吉", modernTip: "適合啟動新專案、簽約與公開亮相" },
  亢: { name: "亢", fullName: "亢金龍", animal: "龍", group: "東方青龍", auspice: "凶", meaning: "氣剛易折、忌躁進爭訟", modernTip: "重要談判留緩衝空間，避免硬碰硬" },
  氐: { name: "氐", fullName: "氐土貉", animal: "貉", group: "東方青龍", auspice: "凶", meaning: "宜守不宜動、忌遠行與大額冒險", modernTip: "適合收尾整理、核帳與內務維護" },
  房: { name: "房", fullName: "房日兔", animal: "兔", group: "東方青龍", auspice: "吉", meaning: "天駟福星、利置產入宅與合作結盟", modernTip: "極利團隊協作、商務拜訪與居家佈置" },
  心: { name: "心", fullName: "心月狐", animal: "狐", group: "東方青龍", auspice: "凶", meaning: "思慮易紛、防口舌誤判", modernTip: "訊息溝通以書面確認為主，忌情緒決策" },
  尾: { name: "尾", fullName: "尾火虎", animal: "虎", group: "東方青龍", auspice: "吉", meaning: "威儀興盛、利開市拓展與累積資源", modernTip: "適合推進關鍵提案與主動開拓市場" },
  箕: { name: "箕", fullName: "箕水豹", animal: "豹", group: "東方青龍", auspice: "吉", meaning: "開門納福、利開倉理財與修造", modernTip: "適合檢視投資配置、整理財務與收納" },
  斗: { name: "斗", fullName: "斗木獬", animal: "獬", group: "北方玄武", auspice: "吉", meaning: "魁星照臨、利求學考試與訂立制度", modernTip: "適合深度研究、寫作規劃與制度設計" },
  牛: { name: "牛", fullName: "牛金牛", animal: "牛", group: "北方玄武", auspice: "凶", meaning: "緩步承重、忌倉促轉向", modernTip: "專注常規穩健交付，暫緩高風險異動" },
  女: { name: "女", fullName: "女土蝠", animal: "蝠", group: "北方玄武", auspice: "凶", meaning: "宜靜不宜躁、忌口角爭執", modernTip: "減少無效社交，專注個人節奏與休養" },
  虛: { name: "虛", fullName: "虛日鼠", animal: "鼠", group: "北方玄武", auspice: "凶", meaning: "虛耗易散、防計畫落空", modernTip: "重大承諾先驗數據，切忌輕信口頭畫餅" },
  危: { name: "危", fullName: "危月燕", animal: "燕", group: "北方玄武", auspice: "凶", meaning: "高處防險、宜登高望遠慎行", modernTip: "適合風險盤點、備份與檢查合約盲點" },
  室: { name: "室", fullName: "室火豬", animal: "豬", group: "北方玄武", auspice: "吉", meaning: "營室建基、利置產安宅與成家立業", modernTip: "極利簽署長約、看房與規劃長期藍圖" },
  壁: { name: "壁", fullName: "壁水貐", animal: "貐", group: "北方玄武", auspice: "吉", meaning: "圖書文府、利進修寫作與品牌建立", modernTip: "適合發布作品、教學簡報與知識沉澱" },
  奎: { name: "奎", fullName: "奎木狼", animal: "狼", group: "西方白虎", auspice: "凶", meaning: "文武交鋒、宜修內功忌盲動", modernTip: "適合單點攻堅與技術除錯，忌多線開戰" },
  婁: { name: "婁", fullName: "婁金狗", animal: "狗", group: "西方白虎", auspice: "吉", meaning: "聚眾成勢、利社交聯盟與求職面試", modernTip: "適合人脈連結、合作洽談與社群活動" },
  胃: { name: "胃", fullName: "胃土雉", animal: "雉", group: "西方白虎", auspice: "吉", meaning: "倉廩豐實、利納財開市與儲蓄", modernTip: "利收款結算、報價升級與資產盤點" },
  昴: { name: "昴", fullName: "昴日雞", animal: "雞", group: "西方白虎", auspice: "凶", meaning: "多事易擾、宜低調穩守", modernTip: "遠離職場八卦與臨時加塞的雜事" },
  畢: { name: "畢", fullName: "畢月烏", animal: "烏", group: "西方白虎", auspice: "吉", meaning: "圓滿收網、利締結良緣與長期合作", modernTip: "適合專案結案驗收與締結長期夥伴" },
  觜: { name: "觜", fullName: "觜火猴", animal: "猴", group: "西方白虎", auspice: "凶", meaning: "言多易失、忌草率簽署", modernTip: "合約條款逐字核對，溝通以簡明為上" },
  參: { name: "參", fullName: "參水猿", animal: "猿", group: "西方白虎", auspice: "吉", meaning: "功名顯達、利赴任升遷與創業開展", modernTip: "適合爭取主導權、簡報提案與跨界突破" },
  井: { name: "井", fullName: "井木犴", animal: "犴", group: "南方朱雀", auspice: "吉", meaning: "源泉不竭、利求學策劃與開渠拓源", modernTip: "適合建立長期現金流管道與系統架構" },
  鬼: { name: "鬼", fullName: "鬼金羊", animal: "羊", group: "南方朱雀", auspice: "凶", meaning: "宜靜修祭祀、忌大興土木嫁娶", modernTip: "適合復盤斷捨離與清償舊待辦" },
  柳: { name: "柳", fullName: "柳土獐", animal: "獐", group: "南方朱雀", auspice: "凶", meaning: "枝節橫生、宜簡化流程", modernTip: "砍掉多餘會議，聚焦 1 件必完成任務" },
  星: { name: "星", fullName: "星日馬", animal: "馬", group: "南方朱雀", auspice: "凶", meaning: "急躁易散、忌衝動遠行", modernTip: "放慢步調檢查細節，避免匆促拍板" },
  張: { name: "張", fullName: "張月鹿", animal: "鹿", group: "南方朱雀", auspice: "吉", meaning: "張燈結彩、利宴客慶賀與品牌發表", modernTip: "極利產品發表、活動主持與客戶維繫" },
  翼: { name: "翼", fullName: "翼火蛇", animal: "蛇", group: "南方朱雀", auspice: "凶", meaning: "羽翼未豐、宜蓄勢待發", modernTip: "先做內部測試與原型打磨，暫緩高調官宣" },
  軫: { name: "軫", fullName: "軫水蚓", animal: "蚓", group: "南方朱雀", auspice: "吉", meaning: "車馬順行、利出行調動與收成回報", modernTip: "利跨城出差、搬遷升級與專案收割" },
};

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
  const xiuKey = lunar.getXiu();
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
