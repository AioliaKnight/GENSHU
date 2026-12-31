/**
 * 《紫微斗數全書・卷一・形性賦》26 星形貌氣質 × 心性決策典籍庫
 *
 * 完整涵蓋 14 主星 + 6 吉輔（左輔、右弼、文昌、文曲、天魁、天鉞）+ 6 煞（擎羊、陀羅、火星、鈴星、地空、地劫）。
 * 現代專業轉譯去除封建貶抑與身材歧視，聚焦於外在氣場、思維慣性、廟旺落陷落差與現代職場／人際優勢。
 * Leaf data module (strictly zero engine / component / app imports).
 */

import type { ZiWeiPalaceView } from "../types";

export interface ZiWeiXingXingFuEntry {
  starName: string;
  tier: "主星" | "吉輔" | "六煞";
  sourceBook: "《紫微斗數全書・形性賦》";
  originalVerse: string;
  presenceAura: string;
  innerMindset: string;
  templeVsDimShift: string;
  modernSocialEdge: string;
}

export const ZIWEI_XINGXINGFU_26_DB: Readonly<Record<string, ZiWeiXingXingFuEntry>> = {
  // === 十四主星 ===
  紫微: {
    starName: "紫微",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "原夫紫微帝座，生為厚重之容。",
    presenceAura: "言行沉穩、不急不躁，站進會議室自帶主位氣場與收束全場的份量感。",
    innerMindset: "習慣從全局秩序與價值高度評估事物，重視尊嚴、體面與決策主導權。",
    templeVsDimShift: "廟旺時器局寬大、能容異己；氣勢偏弱時容易把標準鎖在自己身上，對外界認可度更敏感。",
    modernSocialEdge: "適合定調策略、主持關鍵簡報或擔任品牌門面，讓人一聽就覺得局勢有人扛著。",
  },
  天機: {
    starName: "天機",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "天機為不長不短之姿，情懷好善。",
    presenceAura: "反應輕快、眼神靈動，對話時能迅速接住重點並延伸出兩三種替代方案。",
    innerMindset: "心智轉速快、重邏輯推演與變通，樂於助人解題但也常在多選項間反覆權衡。",
    templeVsDimShift: "廟旺時洞察精準、行動俐落；偏弱時思緒容易分岔過度，把簡單決定想得太複雜。",
    modernSocialEdge: "在腦力激盪、跨部門解題與產品策略對話裡最具靈感爆發力。",
  },
  太陽: {
    starName: "太陽",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "金烏圓滿，光明磊落。",
    presenceAura: "神態開朗直接、說話有溫度與穿透力，自帶照亮現場氣氛的號召感。",
    innerMindset: "重信義、樂意公開分享與扛起責任，喜歡把事情攤在陽光下講清楚。",
    templeVsDimShift: "廟旺時自信大方、感染力強；偏弱時習慣默默替人承擔付出，容易忽略保留個人精力。",
    modernSocialEdge: "天生適合公開演說、教學帶隊、品牌對外溝通與跨國合作破冰。",
  },
  武曲: {
    starName: "武曲",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "武曲乃至堅至毅之操，心性果決。",
    presenceAura: "線條俐落、語速明快、講重點不繞彎，給人極強的執行力與可信賴感。",
    innerMindset: "高度結果導向，重視數據、承諾兌現與效率紀律，遇到卡點先動手解決。",
    templeVsDimShift: "廟旺時剛柔有度、成事力驚人；偏弱時容易顯得硬派直接，人情緩衝較少。",
    modernSocialEdge: "在財務審查、專案攻堅與資源談判桌上，實事求是的氣場最容易贏得尊重。",
  },
  天同: {
    starName: "天同",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "天同溫和，目秀清奇。",
    presenceAura: "親切無壓迫感、眼神柔和，讓人願意放下防備主動敞開心扉聊近況。",
    innerMindset: "重內心安適、生活質感與關係和諧，擅長把緊繃氣氛順滑地化開。",
    templeVsDimShift: "廟旺時從容愉悅、人緣自來；偏弱時容易為顧全氣氛而延後表態，需要明確時限推一把。",
    modernSocialEdge: "在客戶關係經營、團隊情緒潤滑與體驗型服務場合最容易累積長尾好感。",
  },
  廉貞: {
    starName: "廉貞",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "廉貞性烈，稜角分明而重規矩。",
    presenceAura: "輪廓與氣場辨識度高，進退自帶分寸感，既能講究品味也能俐落畫下界線。",
    innerMindset: "對規則、細節與誠信極為敏銳，好勝心強且重情義，最忌敷衍與踩底線。",
    templeVsDimShift: "廟旺時能把銳氣轉化為優雅公關力；偏弱時對細節的執念會放大，須防語氣過硬。",
    modernSocialEdge: "在高門檻商務公關、合規協調與複雜利害談判中，既懂秩序也懂手腕。",
  },
  天府: {
    starName: "天府",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "天府尊星，也作純和之體。",
    presenceAura: "神態篤定包容、節奏穩健從容，讓人本能地覺得資金與託付交給你很安心。",
    innerMindset: "先盤點風險與籌碼再決定步伐，重視信用累積、資源儲備與長遠穩固。",
    templeVsDimShift: "廟旺時穩重而不失遠見；偏弱時過度保守防禦，有時需要外力推動才願意跨出轉型步。",
    modernSocialEdge: "適合維繫大客戶信任、主持跨團隊資源調度，扮演關鍵時刻的定心丸。",
  },
  太陰: {
    starName: "太陰",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "玉兔清奇，神氣靜雅。",
    presenceAura: "氣質溫潤潔淨、觀察細膩，不愛喧嘩搶鏡卻總能讓人記住獨有的質感。",
    innerMindset: "共情力與審美直覺極強，擅長安靜洞察大局脈絡，重視安全感與細節完整度。",
    templeVsDimShift: "廟旺時清朗篤定、細水長流；偏弱時思慮偏深，遇壓力容易把話往心裡藏。",
    modernSocialEdge: "在美學設計、深度對談、編輯企劃與長線資產諮詢領域，細膩度最具說服力。",
  },
  貪狼: {
    starName: "貪狼",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "貪狼多藝，入廟氣象宏開。",
    presenceAura: "活力充沛、反應風趣、魅力值高，走進陌生場合三兩句就能熱絡起來。",
    innerMindset: "好奇心與企圖心旺盛，學什麼都快，對新趨勢、品味生活與商機嗅覺靈敏。",
    templeVsDimShift: "廟旺時收放自如、長袖善舞；偏弱時容易同時追太多目標，需要聚焦主軸鎖定成果。",
    modernSocialEdge: "在商業開發、內容流量、品牌異業結盟與創意提案場合最容易創造驚喜。",
  },
  巨門: {
    starName: "巨門",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "巨門在廟，敦厚溫良而善思辨。",
    presenceAura: "眼神銳利專注、論述有條理，開口往往能直指他人沒注意到的盲點或關鍵。",
    innerMindset: "不盲從表面說辭，習慣追根究柢查清邏輯與真相，重視言行一致與專業證據。",
    templeVsDimShift: "廟旺時語氣沉穩有權威感；偏弱時質疑語氣容易偏尖，先肯定再提問最加分。",
    modernSocialEdge: "在評論、顧問、法律、研究與深度簡報場合，犀利而精準的觀點是最強辨識度。",
  },
  天相: {
    starName: "天相",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "天相精神，相貌持重。",
    presenceAura: "儀態端正清爽、舉止講究禮節，給人公平正直、值得信任的第一印象。",
    innerMindset: "重視平衡感、制度對等與團隊默契，擅長在多方立場間找出雙贏方案。",
    templeVsDimShift: "廟旺時主見清晰、協調有力；偏弱時容易過度顧及旁人眼光，需要練習堅定拒絕。",
    modernSocialEdge: "極適合擔任核心幕僚、跨界整合窗口與企業對外形象代表。",
  },
  天梁: {
    starName: "天梁",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "天梁穩重，心事玉潔冰清。",
    presenceAura: "自帶成熟穩重的前輩氣場，遇急事語速反而放慢，讓人覺得有依靠、可託付。",
    innerMindset: "原則鮮明、樂於照顧與提攜他人，對是非邊界與長遠公信力看得很重。",
    templeVsDimShift: "廟旺時豁達包容、化險為夷；偏弱時有時會不自覺說教過度，多傾聽更能拉近距離。",
    modernSocialEdge: "在危機處理、專業督導、教育培訓與資深顧問場合最具長久威信。",
  },
  七殺: {
    starName: "七殺",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "七殺剛勇果斷，臨事不怯。",
    presenceAura: "目光堅定、步伐俐落，直球對決不拖泥帶水，在混亂局勢裡反而越冷靜。",
    innerMindset: "崇尚獨立擔當與實力說話，不愛虛套客套，一旦認準目標便全力開拓。",
    templeVsDimShift: "廟旺時魄力與格局兼備；偏弱時衝勁偏急，在轉折期宜刻意預留緩衝與夥伴討論。",
    modernSocialEdge: "非常適合打逆風局、推動從零到一的開創任務，以及需要果決拍板的現場。",
  },
  破軍: {
    starName: "破軍",
    tier: "主星",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "破軍果敢先鋒，喜開新局。",
    presenceAura: "風格鮮明、不照劇本走，帶有一股敢打破常規與嘗試新解法的先鋒氣息。",
    innerMindset: "厭惡陳舊僵化的流程，內建強大革新衝動，總想把系統拆解重塑得更痛快。",
    templeVsDimShift: "廟旺時破後立穩、躍遷明顯；偏弱時容易為變而變，大改前先備妥退路更穩。",
    modernSocialEdge: "在組織轉型、新產品破局、前衛設計與跨界顛覆場合最能展現領導魅力。",
  },

  // === 六吉輔星 ===
  左輔: {
    starName: "左輔",
    tier: "吉輔",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "左輔溫厚，行藏端莊。",
    presenceAura: "給人踏實厚道、隨時願意補位的可靠感，團隊裡有你就會穩定許多。",
    innerMindset: "重長久協力與團隊成敗，習慣用務實支援替整體加分而非搶鋒頭。",
    templeVsDimShift: "與主星相呼應時助益加倍；單獨坐守時亦能憑好口碑吸引平輩協力。",
    modernSocialEdge: "在專案管理、跨部門協作與合夥運作中，天然是高信任度的關鍵支點。",
  },
  右弼: {
    starName: "右弼",
    tier: "吉輔",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "右弼清和，善解人意。",
    presenceAura: "反應敏銳體貼、懂得察言觀色，能在細節處無聲化解溝通死角。",
    innerMindset: "靈活包容、懂得以柔克剛，擅長找出他人忽略的關鍵脈絡與情感需求。",
    templeVsDimShift: "會照旺星時能把剛硬格局調和得更周全；若遇桃花星多則須留意界線分寸。",
    modernSocialEdge: "在公關協調、客戶洞察與多元背景團隊整合中表現極為細膩。",
  },
  文昌: {
    starName: "文昌",
    tier: "吉輔",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "文昌眉清，氣度斯文。",
    presenceAura: "言談邏輯清晰、書寫表達優雅，散發知性專業與條理分明的氣質。",
    innerMindset: "重正統規範、制度證據與知識累積，習慣把想法整理成完整結構。",
    templeVsDimShift: "廟旺時文采與判斷力相得益彰；逢化忌時文書合約與數據細節需雙重校對。",
    modernSocialEdge: "在法務文件、提案簡報、學術發表與品牌文字形象上最具專業加分。",
  },
  文曲: {
    starName: "文曲",
    tier: "吉輔",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "文曲俊雅，口辯靈通。",
    presenceAura: "語調生動富感染力、審美感強，擅長用比喻與故事把抽象概念講活。",
    innerMindset: "直覺豐富、感性靈動，對音樂、設計、語感與微妙情緒變化高度敏感。",
    templeVsDimShift: "廟旺時創意與表達雙旺；遇化忌或煞星時情緒與口頭承諾宜多留確認紀錄。",
    modernSocialEdge: "在口頭提案、內容創作、視覺敘事與顧問對話場合最容易打動人心。",
  },
  天魁: {
    starName: "天魁",
    tier: "吉輔",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "天魁磊落，風度端凝。",
    presenceAura: "舉止大器、帶有一股正向自律感，容易在正式場合獲得長輩與高層青睞。",
    innerMindset: "重公平原則與長期名望，相信做好本分自然會被對的人看見。",
    templeVsDimShift: "逢旺星時貴人提攜來得直接公開；遇壓力星時亦常見資深人士出手解圍。",
    modernSocialEdge: "在面試晉升、公開遴選與正式合作場合，氣場特別討長官與決策者信任。",
  },
  天鉞: {
    starName: "天鉞",
    tier: "吉輔",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "天鉞端雅，溫潤得體。",
    presenceAura: "互動優雅柔和、分寸感拿捏極好，容易在不張揚的場合遇到關鍵伯樂。",
    innerMindset: "重默契信任與長遠人情積累，往往懂得在適當時機默默成全他人。",
    templeVsDimShift: "常主私下引薦、暗中協助或關鍵轉介紹；配合主星正氣則助力最長久。",
    modernSocialEdge: "擅長透過高信任度私域人脈與口碑介紹，低成本打開高品質機會。",
  },

  // === 六煞曜 ===
  擎羊: {
    starName: "擎羊",
    tier: "六煞",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "擎羊剛毅，臨陣果敢。",
    presenceAura: "氣場直接銳利、不愛拖拉，處理急事時那股「立刻拍板」的果決感很強烈。",
    innerMindset: "行動衝勁高、不耐繁文縟節，遇到障礙習慣正面破局。",
    templeVsDimShift: "居辰戌丑未廟旺位能化銳氣為紀律與技術權威；偏弱時須防語速急、言辭硬。",
    modernSocialEdge: "在緊急救火、競標衝刺與需要突破僵局的攻堅任務裡格外俐落。",
  },
  陀羅: {
    starName: "陀羅",
    tier: "六煞",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "陀羅堅韌，沉穩耐磨。",
    presenceAura: "節奏慢半拍卻異常執著，對細節有一股不磨到位絕不輕易放手的勁道。",
    innerMindset: "思考反覆、記憶深刻，一旦決定投入某門功夫就能坐得住冷板凳。",
    templeVsDimShift: "居四墓廟旺位轉成超強續航力；偏弱時易在原地打轉，宜用明確截止日破局。",
    modernSocialEdge: "在精密技術、長期研究與高門檻工藝磨練上，耐受度遠超常人。",
  },
  火星: {
    starName: "火星",
    tier: "六煞",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "火星迅疾，剛烈有氣。",
    presenceAura: "執行反應極快、充滿點火動能，進場就能把拖延已久的會議拉進實戰。",
    innerMindset: "急性子、講求當下見效，熱度上來時專注與爆發力極高。",
    templeVsDimShift: "廟旺會貪狼等星可成爆發突破；偏弱時情緒升溫快，重要決策隔夜再答最穩。",
    modernSocialEdge: "在快節奏啟動專案、危機動員與短衝突破場合能瞬間帶起團隊士氣。",
  },
  鈴星: {
    starName: "鈴星",
    tier: "六煞",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "鈴星沉毅，外靜內剛。",
    presenceAura: "外表克制安靜，眼神卻很有主意，屬於不太喊苦但心裡早有底牌的類型。",
    innerMindset: "記性強、算盤細、抗壓持久，懂得等待最有利的時機再精準出手。",
    templeVsDimShift: "廟旺時沉著謀略、韌性十足；偏弱時容易把壓力悶在心裡，固定舒壓出口很必要。",
    modernSocialEdge: "在長期博弈、風控談判與高壓力專案收尾階段，冷靜定力是一大王牌。",
  },
  地空: {
    starName: "地空",
    tier: "六煞",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "地空超逸，不拘常軌。",
    presenceAura: "氣質抽離清爽、思考不落俗套，總能在別人習以為常的地方提出奇想。",
    innerMindset: "重精神自由與本質意義，對世俗硬框架興致不高，直覺與哲思豐富。",
    templeVsDimShift: "遇藝文科技星時創意破表；落財庫宮位則提醒財務宜設固定安全底倉。",
    modernSocialEdge: "在原創概念、前瞻研究、品牌調性與非線性思維領域最易出類拔萃。",
  },
  地劫: {
    starName: "地劫",
    tier: "六煞",
    sourceBook: "《紫微斗數全書・形性賦》",
    originalVerse: "地劫果銳，破格行新。",
    presenceAura: "帶有強烈個人稜角與顛覆感，遇到突發變化反而激發臨場反應與膽識。",
    innerMindset: "喜歡大開大闔、不愛溫吞照本宣科，人生常在波動中快速升級認知。",
    templeVsDimShift: "以輕資產與高靈活策略運用最順手；涉大額押注時務必控制單筆風險上限。",
    modernSocialEdge: "在新興賽道試水、危機轉型與需要打破既有利益格局時最具開創力。",
  },
};

export function getXingXingFuProfile(starName: string): ZiWeiXingXingFuEntry | null {
  return ZIWEI_XINGXINGFU_26_DB[starName] ?? null;
}

export interface PalaceXingXingFuBrief {
  sourceBook: "《紫微斗數全書・形性賦》";
  starNames: string[];
  isBorrowed: boolean;
  verseLine: string;
  auraSummary: string;
  mindsetSummary: string;
  shiftNote: string;
  socialEdge: string;
}

/**
 * 依本宮主星（或空宮借星）與亮度合成連貫的《形性賦》氣質與心性解析。
 */
export function buildPalaceXingXingFuBrief(
  palace: Pick<ZiWeiPalaceView, "majorStars" | "minorStars" | "isEmptyPalace" | "borrowedFrom">
): PalaceXingXingFuBrief | null {
  const nativeMajors = palace.majorStars.filter((s) => !s.borrowed);
  const pickedMajors = nativeMajors.length > 0 ? nativeMajors : palace.majorStars;
  const entries = pickedMajors
    .map((s) => ({
      star: s,
      entry: getXingXingFuProfile(s.name),
    }))
    .filter((x): x is { star: (typeof pickedMajors)[number]; entry: ZiWeiXingXingFuEntry } =>
      Boolean(x.entry)
    );

  // 若連借星都無，退回本宮第一顆六吉或六煞星
  if (entries.length === 0) {
    const fallbackMinor = palace.minorStars
      .map((s) => ({ star: s, entry: getXingXingFuProfile(s.name) }))
      .find((x) => Boolean(x.entry));
    if (!fallbackMinor?.entry) return null;
    const e = fallbackMinor.entry;
    return {
      sourceBook: e.sourceBook,
      starNames: [e.starName],
      isBorrowed: false,
      verseLine: e.originalVerse,
      auraSummary: e.presenceAura,
      mindsetSummary: e.innerMindset,
      shiftNote: e.templeVsDimShift,
      socialEdge: e.modernSocialEdge,
    };
  }

  const isBorrowed = Boolean(palace.isEmptyPalace && nativeMajors.length === 0);
  const first = entries[0].entry;
  const second = entries[1]?.entry;
  const borrowPrefix = isBorrowed
    ? `借對宮【${palace.borrowedFrom || "對宮"}】星氣：`
    : "";

  const verseLine = second
    ? `${first.originalVerse} ${second.originalVerse}`
    : first.originalVerse;
  const auraSummary = second
    ? `${borrowPrefix}${first.presenceAura} 同時融合${second.starName}特質：${second.presenceAura}`
    : `${borrowPrefix}${first.presenceAura}`;
  const mindsetSummary = second
    ? `${first.innerMindset} 遇事並參照${second.starName}底色：${second.innerMindset}`
    : first.innerMindset;
  const shiftNote = entries[0].star.brightness
    ? `本盤${first.starName}居「${entries[0].star.brightness}」位；${first.templeVsDimShift}`
    : first.templeVsDimShift;
  const socialEdge = second
    ? `${first.modernSocialEdge} 搭配${second.starName}：${second.modernSocialEdge}`
    : first.modernSocialEdge;

  return {
    sourceBook: "《紫微斗數全書・形性賦》",
    starNames: entries.map((x) => x.entry.starName),
    isBorrowed,
    verseLine,
    auraSummary,
    mindsetSummary,
    shiftNote,
    socialEdge,
  };
}
