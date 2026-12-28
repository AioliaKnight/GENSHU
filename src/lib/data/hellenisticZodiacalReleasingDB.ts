/**
 * 希臘古典占星「黃道解放運（Zodiacal Releasing）」原典專庫
 * Pure data layer: zero imports from engines or UI.
 * Source: Vettius Valens《Anthologies・Book IV》（西元二世紀希臘化占星原典繁體轉譯）
 */

export interface ZodiacalReleasingSignCanon {
  ruleId: string;
  signIndex: number; // 0=Aries..11=Pisces
  signZh: string;
  signEn: string;
  rulerZh: string;
  minorYears: number; // Authentic Vettius Valens minor planetary years
  citation: string;
  spiritChapterTheme: string;
  fortuneChapterTheme: string;
  actionGuidance: string;
}

export interface ZodiacalReleasingConceptCanon {
  ruleId: string;
  term: string;
  zhTitle: string;
  citation: string;
  classicalRule: string;
  plainInterpretation: string;
  modernUse: string;
}

export const ZODIACAL_RELEASING_12_SIGNS_DB: readonly ZodiacalReleasingSignCanon[] = [
  {
    ruleId: "ZR-S01",
    signIndex: 0,
    signZh: "牡羊座",
    signEn: "Aries",
    rulerZh: "火星",
    minorYears: 15,
    citation: "《Valens Anthologies・卷四・火星十五年》",
    spiritChapterTheme: "開創先鋒章（15 年）：主動打破既有框架、獨立開局並建立鮮明個人戰績。",
    fortuneChapterTheme: "行動變現期：身體動能與即時決斷直接決定資源增長速度。",
    actionGuidance: "把核心資源壓在前線開拓與高執行門檻任務，同時為衝刺設定週期性煞車點。",
  },
  {
    ruleId: "ZR-S02",
    signIndex: 1,
    signZh: "金牛座",
    signEn: "Taurus",
    rulerZh: "金星",
    minorYears: 8,
    citation: "《Valens Anthologies・卷四・金星八年》",
    spiritChapterTheme: "質感築基章（8 年）：聚焦審美價值、實體資產與穩定可複利的長線作品。",
    fortuneChapterTheme: "資源厚積期：財務、居所與生活質感同步回穩，利於長期資產配置。",
    actionGuidance: "深耕能持續帶來穩定現金流與高毛利的專業交付，避免頻繁更換賽道。",
  },
  {
    ruleId: "ZR-S03",
    signIndex: 2,
    signZh: "雙子座",
    signEn: "Gemini",
    rulerZh: "水星",
    minorYears: 20,
    citation: "《Valens Anthologies・卷四・水星二十年》",
    spiritChapterTheme: "智識串聯章（20 年）：寫作、教學、貿易、軟體與跨領域資訊整合的主場。",
    fortuneChapterTheme: "多線流通期：人脈網路、語言表達與靈活協作成為關鍵獲利槓桿。",
    actionGuidance: "把多元興趣收斂成兩條可互補的知識產品線，防止資訊過載稀釋深耕深度。",
  },
  {
    ruleId: "ZR-S04",
    signIndex: 3,
    signZh: "巨蟹座",
    signEn: "Cancer",
    rulerZh: "月亮",
    minorYears: 25,
    citation: "《Valens Anthologies・卷四・月亮二十五年》",
    spiritChapterTheme: "社群歸屬章（25 年）：重視家族根基、團隊凝聚、大眾共鳴與深層情感連結。",
    fortuneChapterTheme: "滋養守成期：生活安頓、居所與可信賴的核心圈直接影響整體運勢底盤。",
    actionGuidance: "先建立安穩的工作與居家基地，再把你的保護欲與同理心轉化為品牌信任資產。",
  },
  {
    ruleId: "ZR-S05",
    signIndex: 4,
    signZh: "獅子座",
    signEn: "Leo",
    rulerZh: "太陽",
    minorYears: 19,
    citation: "《Valens Anthologies・卷四・太陽十九年》",
    spiritChapterTheme: "舞台領航章（19 年）：站上公開主位、建立權威代表作與鮮明個人影響力。",
    fortuneChapterTheme: "名望顯揚期：聲譽、主導權與舞台能見度成為帶動資源升級的核心引擎。",
    actionGuidance: "大方承擔關鍵專案負責人角色，用透明信用與穩定作品支撐長期光環。",
  },
  {
    ruleId: "ZR-S06",
    signIndex: 5,
    signZh: "處女座",
    signEn: "Virgo",
    rulerZh: "水星",
    minorYears: 20,
    citation: "《Valens Anthologies・卷四・水星二十年》",
    spiritChapterTheme: "精工打磨章（20 年）：專注技術精進、流程最佳化、研究分析與高標準交付。",
    fortuneChapterTheme: "專業溢價期：細節品質、數據精準度與問題解決力直接拉開市場身價。",
    actionGuidance: "將你的隱性經驗寫成標準工具與檢核表，同時提醒自己完成勝過無限微調。",
  },
  {
    ruleId: "ZR-S07",
    signIndex: 6,
    signZh: "天秤座",
    signEn: "Libra",
    rulerZh: "金星",
    minorYears: 8,
    citation: "《Valens Anthologies・卷四・金星八年》",
    spiritChapterTheme: "盟約協作章（8 年）：透過強強合夥、商務談判、審美策展與策略結盟放大格局。",
    fortuneChapterTheme: "夥伴槓桿期：選對合作對象與契約結構，能以精巧方式打開雙贏局面。",
    actionGuidance: "慎選價值觀一致的長期合夥人，所有重要合作先以清晰書面權責定調。",
  },
  {
    ruleId: "ZR-S08",
    signIndex: 7,
    signZh: "天蠍座",
    signEn: "Scorpio",
    rulerZh: "火星",
    minorYears: 15,
    citation: "《Valens Anthologies・卷四・火星十五年》",
    spiritChapterTheme: "深水蛻變章（15 年）：直指核心真相、資源重組、危機轉型與深層策略佈局。",
    fortuneChapterTheme: "結構重塑期：適合清理低效舊包袱、聚焦高密度核心資源與深度研究。",
    actionGuidance: "勇敢淘汰不再服務長線目標的承諾，把高強度專注用在最硬核的專業突破。",
  },
  {
    ruleId: "ZR-S09",
    signIndex: 8,
    signZh: "射手座",
    signEn: "Sagittarius",
    rulerZh: "木星",
    minorYears: 12,
    citation: "《Valens Anthologies・卷四・木星十二年》",
    spiritChapterTheme: "遠征拓界章（12 年）：跨文化視野、高等進修、出版傳播與宏觀格局擴張。",
    fortuneChapterTheme: "機會放大期：貴人提攜、跨區合作與長期信念感帶來明顯上升動能。",
    actionGuidance: "大膽走向更大舞台與跨國／跨界賽道，同時配對務實執行清單把願景落地。",
  },
  {
    ruleId: "ZR-S10",
    signIndex: 9,
    signZh: "摩羯座",
    signEn: "Capricorn",
    rulerZh: "土星",
    minorYears: 27,
    citation: "《Valens Anthologies・卷四・土星二十七年》",
    spiritChapterTheme: "長城築業章（27 年）：扛起長期責任、建立制度權威與經得起時間檢驗的基業。",
    fortuneChapterTheme: "時間複利期：前期步調沉穩扎實，隨資歷與信用累積迎來厚實回報。",
    actionGuidance: "把眼光放到五至十年的複利曲線上，顧好骨骼作息與身心減壓即穩居高地。",
  },
  {
    ruleId: "ZR-S11",
    signIndex: 10,
    signZh: "水瓶座",
    signEn: "Aquarius",
    rulerZh: "土星",
    minorYears: 30,
    citation: "《Valens Anthologies・卷四・土星三十年》",
    spiritChapterTheme: "系統革新章（30 年）：以獨創架構、科技系統、社群治理與前瞻思維改寫規則。",
    fortuneChapterTheme: "架構長跑期：以系統化平台與獨立洞見建立難以複製的長期護城河。",
    actionGuidance: "善用你的理性距離與結構思維設計可擴展系統，同時保留與真實人群的溫度連結。",
  },
  {
    ruleId: "ZR-S12",
    signIndex: 11,
    signZh: "雙魚座",
    signEn: "Pisces",
    rulerZh: "木星",
    minorYears: 12,
    citation: "《Valens Anthologies・卷四・木星十二年》",
    spiritChapterTheme: "靈感統合章（12 年）：藝術創作、心靈整合、深度同理與跨界慈悲視野。",
    fortuneChapterTheme: "柔韌轉化期：以直覺美感與幕後蓄積打開非線性機緣。",
    actionGuidance: "替自己的靈感與善意設下清楚時間邊界，把溫潤洞察轉化為看得見的作品。",
  },
];

export const ZODIACAL_RELEASING_CONCEPTS_8_DB: readonly ZodiacalReleasingConceptCanon[] = [
  {
    ruleId: "ZR-C01",
    term: "Lot of Spirit",
    zhTitle: "精神點（志業與行動軸）",
    citation: "《Valens Anthologies・卷四・精神點釋義》",
    classicalRule: "以精神點所在星座起運，觀察一生職涯方向、主動選擇與社會成就高峰。",
    plainInterpretation: "精神點主導你「想做什麼、如何主導人生舞台」，是檢視事業與志業轉折的首選主軸。",
    modernUse: "規劃轉職、創業、品牌定位與十年職涯重心時優先檢視精神點解放運。",
  },
  {
    ruleId: "ZR-C02",
    term: "Lot of Fortune",
    zhTitle: "福點（身體與資源軸）",
    citation: "《Valens Anthologies・卷四・福點釋義》",
    classicalRule: "以福點所在星座起運，觀察物質條件、健康體感與外部機遇承接力。",
    plainInterpretation: "福點主導「環境給你的牌與現實資源流」，用來核對財務承載度與身體節奏。",
    modernUse: "與精神點並列比對，區分「想衝的野心」與「現實資源是否同步到位」。",
  },
  {
    ruleId: "ZR-C03",
    term: "Peak Period",
    zhTitle: "巔峰角宮期（1・4・7・10 星座）",
    citation: "《Valens Anthologies・卷四・角宮高峰律》",
    classicalRule: "行運落於起運星座之第 1、4、7、10 星座（四正角宮）時，事件能見度與影響力達高峰。",
    plainInterpretation: "巔峰期代表人生主線進入高能見度與高產出階段，往往出現關鍵升遷、重要作品或地位躍升。",
    modernUse: "處於巔峰期時勇於扛起代表作與公開主導權，把資源集中押在核心主線。",
  },
  {
    ruleId: "ZR-C04",
    term: "Loosing of the Bond",
    zhTitle: "解縛轉折點（對宮跳躍）",
    citation: "《Valens Anthologies・卷四・解縛律》",
    classicalRule: "當長週期大章（如 25／27／30 年）內次級循環走完十二星座，將直接跳躍至對宮第七星座，稱為解縛（LB）。",
    plainInterpretation: "解縛點象徵舊階段任務告一段落、外部束縛鬆開，常伴隨賽道切換、角色升級或新生活章節展開。",
    modernUse: "遇到解縛年份主動整理舊結構、迎接轉型契機，順勢換檔最省力。",
  },
  {
    ruleId: "ZR-C05",
    term: "Level 1 Chapter",
    zhTitle: "L1 人生大章（8–30 年）",
    citation: "《Valens Anthologies・卷四・大限層級》",
    classicalRule: "依各星座守護星之古典小年（8 至 30 年）劃分人生長篇背景章節。",
    plainInterpretation: "L1 決定這十年至二十多年的底層氣候與主旋律，如同人生這本書的大卷標題。",
    modernUse: "用 L1 校準長期定位，避免因單一季度的起伏輕易推翻十年賽道。",
  },
  {
    ruleId: "ZR-C06",
    term: "Level 2 Sub-Period",
    zhTitle: "L2 流年副章（數月至數年）",
    citation: "《Valens Anthologies・卷四・次限層級》",
    classicalRule: "將每星座小年換算為月數（每 1 年對應 30 天之 12 分度），精準切出年度轉折節點。",
    plainInterpretation: "L2 是大章裡的具體章節：指出哪一兩年該衝刺發表、哪幾個月該深蹲修整。",
    modernUse: "搭配希臘歲運推進（Annual Profections）與流年星象，精準安排年度推進時程。",
  },
  {
    ruleId: "ZR-C07",
    term: "Pre-Peak Preparation",
    zhTitle: "峰前籌備期（角宮前一宮）",
    citation: "《Valens Anthologies・卷四・承啟節奏》",
    classicalRule: "進入角宮巔峰前的果宮階段，主幕後打底、清理舊債與籌備新局。",
    plainInterpretation: "高峰來臨前通常有一段較低調的籌備期，用來把工具、團隊與體力練到定位。",
    modernUse: "不把籌備期誤判為停滯，把作品底稿與基本功磨利就能直接銜接高峰。",
  },
  {
    ruleId: "ZR-C08",
    term: "Culminating 10th",
    zhTitle: "天頂登峰位（起運第 10 星座）",
    citation: "《Valens Anthologies・卷四・十宮聲望》",
    classicalRule: "由福點起算之第十星座往往標誌一生社會影響力與專業地位最鮮明的階段。",
    plainInterpretation: "第十星座對應社會公信力與事業代表作，特別適合推出具長期口碑的里程碑成果。",
    modernUse: "遇到第十星座大章或副章時，優先把成果公開化、系統化與品牌化。",
  },
];
