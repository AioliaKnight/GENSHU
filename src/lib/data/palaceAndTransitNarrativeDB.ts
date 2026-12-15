/**
 * Palace, Transit & Almanac Practical Narrative Database (宮位、過境與黃曆實戰語境庫)
 *
 * Pure data-layer module providing chart-specific, non-templated Traditional Chinese
 * interpretations across:
 * 1. ZiWei DouShu 12-Palace Monthly Horoscope scenarios & Yearly Flow-Star interactions
 * 2. Human Design 64-Gate Daily Sun Transit cues & 9-Center Transient Conditioning alerts
 * 3. Almanac 28-Mansion × Personal Zodiac (六合／三合／相刑／相害／相沖) × Direction playbooks
 * 4. BaZi Element × Phase dynamic action mantras for the Master Synthesis Playbook
 */

import type { ElementName, HDCenterKey } from "../types";

// ---------------------------------------------------------------------------
// 1. ZiWei DouShu 12-Palace Monthly Playbook (紫微十二宮流月實戰語境庫)
// ---------------------------------------------------------------------------
export interface ZiWeiMonthlyPalacePlaybook {
  arena: string;
  luPlay: string;
  jiGuard: string;
  dualPlay: string;
  steadyPlay: string;
}

export const ZIWEI_MONTHLY_PALACE_PLAYBOOK: Record<string, ZiWeiMonthlyPalacePlaybook> = {
  命宮: {
    arena: "個人主導權與年度定位",
    luPlay: "主場氣勢強，適合公開發表、爭取主導權或重塑個人專業定價",
    jiGuard: "自我要求過緊易引發決策焦慮，重大承諾先留 48 小時緩衝再拍板",
    dualPlay: "曝光度與壓力同步放大，先收斂核心目標，其餘人情事務果斷簡化",
    steadyPlay: "適合重新校準年度目標與個人作息，把主力時間收回到高產出任務",
  },
  兄弟宮: {
    arena: "核心團隊、現金流庫位與平輩協作",
    luPlay: "適合與信任夥伴聯合接案、分潤合作，或強化日常活期現金流週轉",
    jiGuard: "留意平輩分工不清、口頭承諾跳票或親友借貸，帳目務必白紙黑字",
    dualPlay: "合作案源增加但磨合成本高，簽約前先定好權責邊界與拆帳比例",
    steadyPlay: "適合盤點既有現金水位與團隊分工，將重複溝通流程標準化",
  },
  夫妻宮: {
    arena: "親密伴侶、對外合作與事業對宮牽動",
    luPlay: "感情升溫且利於一對一深度合作，適合安排共同規劃或簽訂長期盟約",
    jiGuard: "溝通語氣易擦槍走火或因工作忙碌忽略彼此，遇歧見先降溫再談條件",
    dualPlay: "互動熱度高但期待落差明顯，主動把雙方底線與行程攤開對齊最穩妥",
    steadyPlay: "適合維持穩定陪伴節奏，同步檢視重要合作夥伴的履約與默契",
  },
  子女宮: {
    arena: "創意產出、合夥投資與副業孵化",
    luPlay: "靈感與實作轉化率高，適合推出新產品原型、內容創作或評估小額合夥",
    jiGuard: "忌衝動投入高波動標的或倉促合夥出資，對外娛樂與情緒消費先設上限",
    dualPlay: "新點子與外部邀約頻傳，建議先做低成本最小驗證，切忌一次押重注",
    steadyPlay: "適合打磨作品細節、累積內容庫存，或安排親子與興趣深耕時光",
  },
  財帛宮: {
    arena: "現金流進帳、定價談判與資金配置",
    luPlay: "正財與業績變現窗口打開，適合談薪、報價升級、催收應收帳款與擴大成交",
    jiGuard: "慎防臨時大額開銷、合約尾款延遲或情緒化追高，現金留存優先於擴張",
    dualPlay: "進帳節奏快但流出也快，每筆入帳先提撥三成鎖進底倉再做其他調度",
    steadyPlay: "適合逐項核對帳務結構、清理閒置訂閱，並維持紀律化分批配置",
  },
  疾厄宮: {
    arena: "體能續航、睡眠品質與高壓情緒代謝",
    luPlay: "身心修復力佳，適合調整運動菜單、安排健康檢查或重整高效率工作環境",
    jiGuard: "過勞與睡眠債容易在此月集中反撲，務必排空非核心應酬並提早就寢",
    dualPlay: "工作推進緊湊同時體力吃緊，改採短衝刺搭配強制休整日最能保住狀態",
    steadyPlay: "適合建立固定作息與飲食節律，把長期累積的疲勞與肩頸壓力釋放出來",
  },
  遷移宮: {
    arena: "外部機會、跨界移動與公眾能見度",
    luPlay: "出差、跨區拓客、演講曝光或外部貴人引薦勝率高，主動走出去最易見效",
    jiGuard: "交通行程、異地合約與陌生合作須多留備案，陌生場合少說多聽防誤會",
    dualPlay: "外務奔波與機會並行，挑高價值場域出席即可，避免無效社交透支精力",
    steadyPlay: "適合更新對外履歷、作品集與社群定位，為下一階段跨界曝光預熱",
  },
  交友宮: {
    arena: "人脈圈層、客戶社群與跨部門協作",
    luPlay: "人脈紅利顯現，適合舉辦交流聚會、啟動轉介紹機制或向圈內前輩請益",
    jiGuard: "小心消耗型社交與立場不明的群體紛爭，關鍵資訊先查證再表態",
    dualPlay: "新舊圈層交會熱絡，把精力集中在能雙向互助的核心夥伴，婉拒無謂應酬",
    steadyPlay: "適合回訪長期客戶與老戰友，用真誠分享實戰經驗鞏固信任存摺",
  },
  官祿宮: {
    arena: "事業主線、職權晉升與代表作交付",
    luPlay: "職場能見度與執行推進力強，適合主動提案、爭取關鍵專案或推動制度升級",
    jiGuard: "專案時程易受外部變數干擾，交付節點與主管期待務必提前書面確認",
    dualPlay: "升遷機會與高難度任務同時上門，鎖定一條核心代表作集中火力交付",
    steadyPlay: "適合深耕專業壁壘、整理可量化績效數據，把工作流打磨得更俐落",
  },
  田宅宮: {
    arena: "居住環境、資產底盤與家庭後援",
    luPlay: "利於整理居家動線、添購實用設備、評估長期資產配置或凝聚家庭共識",
    jiGuard: "留意居家修繕突發支出或家族瑣事分心，大額置產與搬遷決策宜再三比較",
    dualPlay: "家務與資產規劃議題增多，先穩住日常居住秩序再逐步調整硬體配置",
    steadyPlay: "適合斷捨離空間雜物、備份重要文件與盤點家庭長期保障結構",
  },
  福德宮: {
    arena: "內在心智、決策品質與長期品味投資",
    luPlay: "思緒清明且直覺敏銳，適合深度學習、策略復盤、閱讀寫作或規劃長線藍圖",
    jiGuard: "容易陷入反覆內耗或過度比較，感覺思緒打結時立刻離開螢幕散步換氣",
    dualPlay: "對生活品質與精神自由的渴望提高，把預算花在真正能長久充電的體驗上",
    steadyPlay: "適合留白靜思、檢視過去一季的決策紀錄，將情緒雜訊與核心願景分流",
  },
  父母宮: {
    arena: "長輩主管、法規文書與權威資源對接",
    luPlay: "容易獲得主管、師長或官方資源青睞，適合呈報重要計畫、申請補助或考證",
    jiGuard: "合約條款、報稅法遵與向上溝通務必反覆核對，避免因語氣直率引發誤解",
    dualPlay: "權威審核標準變嚴但過關後回報高，備齊數據佐證與書面紀錄最能服眾",
    steadyPlay: "適合主動向關鍵長輩或主管同步進度，同步檢視保單、合約與文件效力",
  },
};

export function normalizeZiWeiPalaceKey(palaceName: string): string {
  if (!palaceName) return "命宮";
  const cleaned = palaceName.replace(/宮$/, "");
  if (cleaned === "僕役" || cleaned === "奴僕") return "交友宮";
  if (cleaned === "事業") return "官祿宮";
  const key = `${cleaned}宮`;
  return ZIWEI_MONTHLY_PALACE_PLAYBOOK[key] ? key : "命宮";
}

export const ZIWEI_FLOW_STAR_MONTH_HINT: Record<string, string> = {
  流祿: "疊加「流祿」同宮，當月實質資源與正財挹注更有感",
  流羊: "逢「流羊」入宮，開拓衝勁強但須防急躁硬碰硬",
  流陀: "遇「流陀」牽制，進度易反覆卡關，分段驗收比硬衝更有效",
  流馬: "見「流馬」催動，出差、跨界洽談或節奏加速機會明顯增加",
};

// ---------------------------------------------------------------------------
// 2. Human Design 64-Gate Daily Sun Transit Cues & 9-Center Transient Alerts
// ---------------------------------------------------------------------------
export const HD_GATE_TRANSIT_ACTION_DB: Record<number, { name: string; cue: string }> = {
  1: { name: "創意表達", cue: "把原創想法做成具體草稿或作品，別等完美才動手" },
  2: { name: "方向接收", cue: "放慢腳步對齊大方向，資源會往最清晰的路線集中" },
  3: { name: "秩序創新", cue: "面對混亂別急著全盤推翻，先整理出第一個可運作的規則" },
  4: { name: "公式解惑", cue: "把疑問拆成可驗證的小假設，避免用腦過度空轉" },
  5: { name: "固定節律", cue: "順著自己的作息與習慣推進，穩定節奏比臨時熬夜更有效" },
  6: { name: "情緒摩擦", cue: "互動中先確認情緒界線，等氣氛緩和再談關鍵條件" },
  7: { name: "引領藍圖", cue: "用清楚的架構與數據服人，自然會凝聚眾人跟隨" },
  8: { name: "獨到貢獻", cue: "大膽亮出你與眾不同的觀點，真實風格最能吸引對頻夥伴" },
  9: { name: "專注細節", cue: "挑一件最關鍵的細部工作深挖到底，減少多工分心" },
  10: { name: "自我之愛", cue: "先確認行動符合自身原則，不必為了討好他人委屈立場" },
  11: { name: "靈感點子", cue: "把閃過的好點子先記下來分享，挑時機成熟者再落地" },
  12: { name: "謹慎表達", cue: "說話前先感受當下氛圍，對的時機開口勝過長篇大論" },
  13: { name: "傾聽見證", cue: "多聽少打斷，別人的經驗裡藏著你正在找的關鍵線索" },
  14: { name: "豐盛動能", cue: "把力氣與預算集中在真心熱愛且具長期價值的項目上" },
  15: { name: "多元節奏", cue: "尊重每個人的快慢差異，彈性調整行程更能融入團隊" },
  16: { name: "技藝精進", cue: "把時間花在反覆打磨核心技能，專業熟練度會替你說話" },
  17: { name: "系統觀點", cue: "整理出有邏輯的方案架構，等人詢問時再精準提出" },
  18: { name: "修正優化", cue: "敏銳揪出流程漏洞很加分，提建議時附上解方更易被採納" },
  19: { name: "需求敏銳", cue: "覺察彼此的真實需要，給予支持前先守好自己的能量界線" },
  20: { name: "當下覺察", cue: "把注意力拉回眼前正在做的事，別讓對未來的擔憂分散火力" },
  21: { name: "資源掌控", cue: "清楚劃分預算與主導權，該親自把關的環節別輕易放手" },
  22: { name: "優雅傾聽", cue: "心情穩定時再展開重要對話，溫和坦誠最具感染力" },
  23: { name: "精準轉譯", cue: "把複雜觀念濃縮成三句白話，讓人一聽就懂你的價值" },
  24: { name: "沉澱轉化", cue: "給自己一段安靜獨處時間，反覆卡關的問題往往在留白時豁然開朗" },
  25: { name: "純粹初心", cue: "回到做事最單純的初衷，少一點算計反而走得更遠" },
  26: { name: "說服定價", cue: "盤點成果亮點並清楚呈現價值，同時記得保留足夠休息時間" },
  27: { name: "滋養照顧", cue: "先照顧好自己的體能與資源，有餘裕再去支援他人" },
  28: { name: "迎難突破", cue: "把阻力當成篩選真目標的試金石，值得的事就沉住氣啃下來" },
  29: { name: "全心承諾", cue: "答應任何邀約前先聽內在回應，別因人情壓力勉強說好" },
  30: { name: "熱情體驗", cue: "享受投入過程帶來的火花，對結果保持開放不鑽牛角尖" },
  31: { name: "民主引領", cue: "用具體願景與實際行動贏得信任，自然能帶動團隊跟進" },
  32: { name: "長遠篩選", cue: "評估合作與投資時看長期續航力，淘汰經不起考驗的短線雜訊" },
  33: { name: "抽離復盤", cue: "暫停一下回顧近期得失，把經驗整理成下一次的實戰指南" },
  34: { name: "純粹力量", cue: "把充沛動能對準真正有回應的事，避免盲目忙碌消耗體力" },
  35: { name: "多元嘗試", cue: "允許自己體驗新路線，但別在還沒看清規則前一次壓滿籌碼" },
  36: { name: "情緒轉折", cue: "遇到突發波動先深呼吸穩住局面，情緒退潮後真相自然浮現" },
  37: { name: "社群盟約", cue: "與家人或核心團隊對齊彼此期待，互惠透明最能凝聚向心力" },
  38: { name: "獨立抗壓", cue: "挑真正值得捍衛的原則站穩立場，無謂的口舌爭辯直接略過" },
  39: { name: "激盪破冰", cue: "善用提問點出盲點，留意語氣拿捏，激發創意而非製造對立" },
  40: { name: "勞逸平衡", cue: "高強度付出後安排明確的獨處充電時段，別硬撐透支" },
  41: { name: "願景起點", cue: "記錄下最讓你心動的新想像，挑最可行的一小步開始測試" },
  42: { name: "圓滿收尾", cue: "把拖延已久的待辦事項正式結案，清空舊帳才能迎來新局" },
  43: { name: "洞見突破", cue: "獨特靈感乍現時先寫下來，挑聽得懂的對象分享最省力" },
  44: { name: "識人辨勢", cue: "相信你對合作對象與市場風向的直覺，歷史模式不會說謊" },
  45: { name: "資源匯聚", cue: "用公開透明的規則整合資源，讓團隊每個人都看見共享利益" },
  46: { name: "身體定心", cue: "照護好飲食、伸展與環境舒適度，狀態對了幸運自然上門" },
  47: { name: "釐清思緒", cue: "別急著逼自己馬上想通所有事，先處理手邊明確的下一步" },
  48: { name: "深度專精", cue: "相信你累積的實戰底蘊已足夠上場，別讓完美主義拖慢交付" },
  49: { name: "原則篩選", cue: "檢視哪些合作符合核心價值，該調整條件或劃界時果斷溝通" },
  50: { name: "守護價值", cue: "承擔責任前先評估自身負荷，守住團隊品質與底線" },
  51: { name: "破框勇氣", cue: "遇到意外變化反而能激出潛力，順勢跨出舒適圈試一試" },
  52: { name: "定靜蓄力", cue: "在安靜專注的空間裡把核心任務推進一格，急躁反而易出錯" },
  53: { name: "啟動新局", cue: "開新專案前先規劃收尾與資源配置，有始有終才算真推進" },
  54: { name: "務實攀升", cue: "把野心轉化為具體里程碑，主動向關鍵前輩展現你的執行力" },
  55: { name: "豐沛感受", cue: "接納情緒起伏如潮汐，創作與思考趁靈感高點進行，決策留待平靜時" },
  56: { name: "故事連結", cue: "用真實案例與生活故事傳遞想法，比生硬說理更能打動人心" },
  57: { name: "當下直覺", cue: "身體第一秒閃過的預感極準，察覺不對勁就果斷調整方向" },
  58: { name: "喜悅優化", cue: "帶著改善現況的熱情動手微調流程，保持正向活力更易帶動他人" },
  59: { name: "破冰親密", cue: "用真誠開放的態度拉近關鍵關係，同時確認彼此步調一致" },
  60: { name: "制限突破", cue: "在現有框架內把基本功做到極致，突破口往往就在耐心之後" },
  61: { name: "內在啟發", cue: "把奇思妙想記錄成靈感庫，別因一時找不到標準答案而焦慮" },
  62: { name: "落地細節", cue: "把抽象構想整理成清單、時程與明確數字，溝通效率立刻倍增" },
  63: { name: "批判檢核", cue: "用懷疑精神幫方案抓漏很加分，記得別拿同一套標準過度苛責自己" },
  64: { name: "整合拼圖", cue: "資訊龐雜時先分類歸檔，讓靈感自然沉澱出清晰結論" },
};

export const HD_TRANSIENT_CENTER_ALERTS: Record<HDCenterKey, string> = {
  solarPlexus: "你本命空白的情緒中心今日被流日暫時接通，特別容易吸收周遭情緒或一時衝動，重大決定請先緩一晚",
  sacral: "你本命空白的薦骨中心今日獲流日短暫供電，幹勁雖足但切忌過度承諾工時，感覺累就準時收工",
  heart: "你本命空白的意志力中心今日被暫時啟動，留意別為了證明自己而硬接超出負荷的條件或花大錢",
  root: "你本命空白的根部中心今日感受到流日催促壓力，把待辦拆小按序完成即可，不必被急迫感追著跑",
  spleen: "你本命空白的直覺中心今日被暫時接通，對風險與安全感特別敏感，順勢做好備案即可，勿過度緊繃",
  throat: "你本命空白的喉嚨中心今日獲流日表達助力，適合把準備好的想法說出口，但避免搶話打斷他人",
  g: "你本命空白的 G 中心今日暫時獲得方向感加持，適合梳理近期定位，重大長期轉向仍待日常狀態複核",
  ajna: "你本命空白的邏輯中心今日思考趨於固定，適合收斂既定方案，但討論時記得保留聽取異見的彈性",
  head: "你本命空白的頭頂中心今日靈感與雜念同步增多，寫下重點後只挑選真正與你有關的問題處理",
};

// ---------------------------------------------------------------------------
// 3. Almanac 28-Mansion × Personal Zodiac × Direction Action Synthesizer
// ---------------------------------------------------------------------------
export function buildAlmanacPersonalNote(params: {
  dayBranch: string;
  userZodiac: string;
  userBranch: string;
  relationKind: "clash" | "punish" | "harm" | "sixHarmony" | "threeHarmony" | "neutral";
  xiu28: string;
  xiuLuck: string;
  caiShenDir: string;
  xiShenDir: string;
}): {
  status: "本命相沖宜慎" | "本命相刑留意" | "本命相害留意" | "三合六合相助" | "平穩無沖";
  tone: "cinnabar" | "gold" | "jade" | "indigo";
  note: string;
} {
  const { dayBranch, userZodiac, userBranch, relationKind, xiu28, xiuLuck, caiShenDir, xiShenDir } = params;
  const xiuIsGood = xiuLuck.includes("吉");
  const xiuCue = xiuIsGood
    ? `當日值宿【${xiu28}（${xiuLuck}）】氣場偏順`
    : `當日值宿【${xiu28}（${xiuLuck}）】節奏宜收斂`;
  const dirCue = `洽談或辦公可優先借勢財神位【${caiShenDir}】與喜神位【${xiShenDir}】`;

  if (relationKind === "clash") {
    return {
      status: "本命相沖宜慎",
      tone: "cinnabar",
      note: `當日「${dayBranch}」正沖你本命生肖「${userZodiac}（${userBranch}）」，屬個人沖日，且${xiuCue}；重要簽約、大額投入與遠行宜順延，今日改處理內部盤點、合約複核與例行事務最能避險。`,
    };
  }
  if (relationKind === "punish") {
    return {
      status: "本命相刑留意",
      tone: "gold",
      note: `當日「${dayBranch}」與你本命「${userZodiac}（${userBranch}）」成相刑之勢，${xiuCue}；文書條款、情緒溝通與法規細節容易生出小磨擦，凡涉及權責與金錢確認務必多留書面紀錄。`,
    };
  }
  if (relationKind === "harm") {
    return {
      status: "本命相害留意",
      tone: "gold",
      note: `當日「${dayBranch}」與你本命「${userZodiac}（${userBranch}）」六害，${xiuCue}；合作對接與人情往來宜放慢確認步驟防誤解，關鍵溝通可借勢喜神位【${xiShenDir}】化解僵局。`,
    };
  }
  if (relationKind === "sixHarmony") {
    return {
      status: "三合六合相助",
      tone: "jade",
      note: `當日「${dayBranch}」與你本命「${userZodiac}（${userBranch}）」構成「六合」貼身貴人局，${xiuCue}；極適合一對一關鍵洽談、簽約合作與推進核心目標，${dirCue}。`,
    };
  }
  if (relationKind === "threeHarmony") {
    return {
      status: "三合六合相助",
      tone: "jade",
      note: `當日「${dayBranch}」與你本命「${userZodiac}（${userBranch}）」構成「三合」團隊順風局，${xiuCue}；適合跨部門協作、提案發表與凝聚盟友資源，${dirCue}。`,
    };
  }
  return {
    status: "平穩無沖",
    tone: "indigo",
    note: `當日「${dayBranch}」與你本命「${userZodiac}（${userBranch}）」平和無沖，${xiuCue}；${
      xiuIsGood
        ? `適合按原定節奏穩步交付重點工作，${dirCue}。`
        : `例行事務照常推進即可，高風險新決策留待本命合日再拍板，${dirCue}。`
    }`,
  };
}

// ---------------------------------------------------------------------------
// 4. Dynamic Element × Phase Domain Mantras (取代固定套版行動心法)
// ---------------------------------------------------------------------------
export const ELEMENT_WEALTH_MANTRA: Record<ElementName, { offense: string; defense: string }> = {
  木: { offense: "深耕主幹，複利成林。", defense: "剪枝保根，現金為盾。" },
  火: { offense: "乘勢引爆，落袋鎖溫。", defense: "收焰蓄熱，嚴控倉位。" },
  土: { offense: "厚築底倉，穩中吞象。", defense: "固守城池，不履薄冰。" },
  金: { offense: "精準切割，高值收割。", defense: "收鋒入鞘，先核條款。" },
  水: { offense: "活水引流，跨界取利。", defense: "築堤防漏，細水長存。" },
};

export const ELEMENT_RELATION_MANTRA: Record<ElementName, string> = {
  木: "並肩成長，直言不諱。",
  火: "真誠相照，先緩三分。",
  土: "重諾守信，立明邊界。",
  金: "對等清晰，以義相交。",
  水: "深聽共情，留白生韻。",
};

export const ELEMENT_WELLNESS_MANTRA: Record<ElementName, string> = {
  木: "舒肝解鬱，晨光定序。",
  火: "養心降躁，靜夜歸息。",
  土: "健脾定時，步履生根。",
  金: "調息潤肺，極簡減壓。",
  水: "護腎早眠，溫潤續航。",
};
