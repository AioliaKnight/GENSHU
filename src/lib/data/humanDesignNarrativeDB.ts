/**
 * Human Design Narrative Diversification & Chart-Anchored Editorial Database (v12.53)
 *
 * Provides deterministic, FNV-1a chart-fingerprinted narrative synthesizers across
 * all core Human Design outputs (5 Types, 7 Inner Authorities, 12 Profiles, 4-Arrow
 * Variables, Circuitry, Split-Definition Bridging, Incarnation Cross Angle, Live
 * Transits, and Dual-Person Connection / Composite Charts).
 *
 * Every function is 100% deterministic (pure function of chart fingerprint + real
 * gates/channels/centers) and passes strict Zero-Emoji & Zero-Double-Period guards.
 */

import type {
  HDCenterKey,
  HDChannelInfo,
  HDConnectionDynamic,
  HumanDesignResult,
} from "@/lib/types";

/**
 * Deterministic 32-bit FNV-1a hash for chart-anchored variant selection.
 */
export function hdHash(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function pickHdVariant<T>(seed: string, pool: readonly T[]): T {
  return pool[hdHash(seed) % pool.length];
}

/**
 * Normalizes Traditional Chinese punctuation to guarantee zero double periods ('。。')
 * or stray duplicate punctuation marks.
 */
export function sanitizeHdZh(text: string): string {
  return text
    .replace(/。{2,}/g, "。")
    .replace(/，{2,}/g, "，")
    .replace(/；{2,}/g, "；")
    .replace(/([！？])。/g, "$1")
    .replace(/；。/g, "。")
    .replace(/，。/g, "。")
    .trim();
}

const CENTER_ZH_SHORT: Record<HDCenterKey, string> = {
  head: "頭頂",
  ajna: "邏輯",
  throat: "喉嚨",
  g: "G中心",
  heart: "意志力",
  sacral: "薦骨",
  solarPlexus: "情緒",
  spleen: "直覺",
  root: "根部",
};

function stripParens(label: string): string {
  return label.split("（")[0].trim();
}

// ============================================================================
// 1. Five Energy Types — Chart-Anchored Type Plain Guide
// ============================================================================

export interface TypeGuideContext {
  type: HumanDesignResult["type"];
  profile: string;
  profileName: string;
  definition: HumanDesignResult["definition"];
  definedCount: number;
  topChannel?: HDChannelInfo;
  dominantCircuit?: string;
  pSunGate: number;
  pSunIching?: string;
  pSunTheme?: string;
  pSunGift?: string;
  pSunShadow?: string;
}

export function composeTypePlainGuide(ctx: TypeGuideContext): string {
  const seed = `type|${ctx.type}|${ctx.profile}|${ctx.definition}|${ctx.pSunGate}|${ctx.topChannel?.id ?? "none"}|${ctx.definedCount}`;
  const chClause = ctx.topChannel
    ? `配合本命「${ctx.topChannel.id} ${ctx.topChannel.name}」（${ctx.topChannel.theme}）`
    : `搭配${ctx.definedCount}座已定義中心的運作底盤`;
  const sunClause = ctx.pSunIching
    ? pickHdVariant(`${seed}|sun`, [
        `本命個性太陽落第 ${ctx.pSunGate} 閘門（${ctx.pSunIching}）：高頻天賦展現為「${ctx.pSunGift ?? ctx.pSunTheme}」，日常須留意「${ctx.pSunShadow ?? "偏離內在節奏"}」。`,
        `意識太陽定錨在第 ${ctx.pSunGate} 號「${ctx.pSunIching}」，順著策略活出「${ctx.pSunGift ?? ctx.pSunTheme}」時最能放大氣場，若急躁失衡則易落入「${ctx.pSunShadow ?? "非自己制約"}」。`,
        `第 ${ctx.pSunGate} 閘門（${ctx.pSunIching}）構成你約七成的生命主軸：把重心放在「${ctx.pSunGift ?? ctx.pSunTheme}」，同時對「${ctx.pSunShadow ?? "外界雜訊"}」保持覺察。`,
      ])
    : "";

  const basePools: Record<HumanDesignResult["type"], string[]> = {
    "生產者": [
      `你是擁有最深厚續航力的實幹建構者（${ctx.profile} ${ctx.profileName}・${ctx.definition}）。與其憑空硬推計畫，不如讓外部訊號自然靠近、傾聽身體薦骨的真實興奮回應，${chClause}，長期累積會形成難以超越的專業壁壘。`,
      `開放而具包覆感的薦骨磁場，讓你天生能把真正熱愛的事打磨到極致（${ctx.definition}底盤）。關鍵不在多快起跑，而在只對「身體點頭」的事務投入心力；一旦長期陷入挫敗感，就是重新篩選投入標的的訊號。`,
      `屬於穩紮穩打的匠人型引擎：當你順著「等待回應」運作並善用${chClause}時，體力與專注度會越做越充沛；反之若為了義務硬撐，能量只會加速內耗，回到能帶來真實滿足感的主戰場最能翻轉局勢。`,
      `你具備將願景一磚一瓦落地的生命動能（${ctx.profile} 角色配置）。別被頭腦的焦慮逼著主動發起，保持雷達敞開、等待讓你眼睛發亮的選項出現再全速推進，成果與滿足感往往成倍放大。`,
    ],
    "顯示生產者": [
      `你是兼具薦骨續航與喉嚨高速顯化力的多線程推進者（${ctx.profile} ${ctx.profileName}・${ctx.definition}）。${chClause}，最適合以快速試錯與跨界並行的節奏前進；只要先確認身體有真實回應、起跑前順手告知關鍵夥伴，就能大幅降低阻力。`,
      `跳躍式整合與高效剪枝是你的天賦底牌：你不必照傳統單一軌道慢慢爬，看到捷徑就果斷切換、覺得沒感覺就優雅收尾，同時記得在加速前「先告知」，既能守住滿足感也能減少旁人的錯愕與反彈。`,
      `你的薦骨引擎直連喉嚨，行動速度常比周遭快半拍（${ctx.definition}結構）。善用這股高轉換率去測試多項點子，遇到讓內在真正點燃的主題再深耕，並藉${chClause}把跨界經驗轉化成獨門優勢。`,
      `雙引擎配置讓你同時擁有「高續航」與「快啟動」兩張王牌。別強迫自己只做一件事，但也別在還沒得到身體回應前就盲目衝刺——先回應、再告知、後高速迭代，挫敗與憤怒感自然消散。`,
    ],
    "投射者": [
      `你是天生的策略導師、系統診斷者與能量引導者（${ctx.profile} ${ctx.profileName}・${ctx.definition}）。你的優勢不在和他人比拚工時，而在${chClause}所帶來的精準洞見；把專業磨到極致、靜待真正懂得你價值的對象發出邀請，一出手就能四兩撥千斤。`,
      `聚焦而具穿透力的氣場，讓你一眼就能看穿人事與系統的瓶頸所在。少把寶貴精力耗在未受邀的建議上，優先挑選真正賞識你眼光的合作方與舞台，就能從苦澀感轉向高度的成功感。`,
      `屬於「以智取勝、以質代量」的顧問型設計（${ctx.definition}）。日常節奏宜留出充分休整與學習空間，持續深化你感興趣的系統知識；當關鍵人物主動遞出橄欖枝時，你累積的洞察會瞬間化為無可取代的影響力。`,
      `你的設計本就用來引導能量流動而非扛起所有苦活。善用${chClause}建立清晰的方法論與辨識度，把主動推銷的時間改成打磨作品與養精蓄銳，對的邀請上門時便能精準命中紅心。`,
    ],
    "顯示者": [
      `你是稀有的破局開創者與獨立發起人（${ctx.profile} ${ctx.profileName}・${ctx.definition}）。你不需要等待別人核准才啟動新局，${chClause}更放大了你的主導衝擊力；行動前主動「告知」受影響的夥伴，能把外界防備化為順風支持。`,
      `封閉而具推進力的氣場，讓你天生適合點燃第一把火、開拓沒人走過的賽道。你的核心功課在於讓身邊人提前知道你的動向，而非尋求許可——只要多一步溫和告知，就能換來最珍貴的平和感與自主空間。`,
      `屬於自帶啟動開關的領航者結構（${ctx.definition}）。你的能量呈一波波爆發與休整交替，靈感與衝勁到位時果斷開局、衝刺完便放心關機充電；保持透明溝通能大幅減少被干涉帶來的憤怒感。`,
      `你來到世上專為用獨立決斷帶動環境轉變，無須按部就班配合既有框架。結合${chClause}去發起真正值得投入的新計畫，同時把「事先告知」當成降低摩擦的潤滑劑，就能暢行無阻。`,
    ],
    "反映者": [
      `你是極為稀有的環境晴雨表與群體映照者（約佔人口 1%，${ctx.profile} ${ctx.profileName}）。九大中心全數開放讓你對空間品質與團隊氣場極度敏銳；挑對滋養自己的生活圈，並在重大抉擇上拉長觀察週期，生命會不斷回饋給你驚喜感。`,
      `全開放設計賦予你如明鏡般的客觀視角——你能第一時間察覺團隊是否健康、環境是否順流。別逼自己像固定能量型一樣每天保持相同步調，順著月相起伏與舒適場域調整節奏，自然能避開失望感。`,
      `你沒有固定接通的通道，卻擁有最寬廣的感受光譜。與其急著給自己貼上單一定位，不如把重點放在「我在哪裡、跟誰在一起最舒服」；當環境對了，合適的機會與角色會水到渠成。`,
      `屬於與月相共振的深度觀察家：你能在不同人群之間自由採樣並看見盲點。替重大決定預留充足沉澱時間，多和信任的朋友口頭聊聊不同角度的想法，清晰感會在時間裡自然浮現。`,
    ],
  };

  const base = pickHdVariant(seed, basePools[ctx.type]);
  return sanitizeHdZh(sunClause ? `${base} ${sunClause}` : base);
}

// ============================================================================
// 2. Seven Inner Authorities — Chart-Anchored Authority Explain
// ============================================================================

export interface AuthorityContext {
  authority: string;
  type: HumanDesignResult["type"];
  definition: HumanDesignResult["definition"];
  definedCount: number;
  pSunGate: number;
}

export function composeAuthorityExplain(ctx: AuthorityContext): string {
  const seed = `auth|${ctx.authority}|${ctx.type}|${ctx.definition}|${ctx.definedCount}|${ctx.pSunGate}`;
  const isSplit = ctx.definition !== "單一定義" && ctx.definition !== "無定義";
  const splitTail = isSplit
    ? "加上你屬分定義結構，給不同能量區塊一點消化銜接的時間，判斷會更扎實。"
    : "";

  if (ctx.authority.includes("月亮週期")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        "重大決定給自己一個完整 28 天月亮週期，觀察不同日期與環境下的感受變化，切忌當下倉促拍板。",
        "別在單一情緒或他人催促下匆忙點頭；讓重要選擇跟著月相走完一輪、在幾個熟悉安心的空間裡反覆感受，答案會自己浮出水面。",
        "面對影響深遠的決定時，拉長觀察窗口是你的最強護城河——在不同階段和信任的朋友聊聊，看哪個選項經得起整個週期的檢驗。",
      ])
    );
  }
  if (ctx.authority.includes("情緒權威")) {
    const typeHint =
      ctx.type === "投射者"
        ? "面對邀約時不必立刻回覆，"
        : ctx.type === "顯示者"
        ? "在啟動與告知前多留一拍緩衝，"
        : "即便身體當下很興奮，也別急著馬上答應，";
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `${typeHint}切忌在情緒最高昂或最低落的波峰波谷拍板！睡一覺、等情緒波浪走完並浮現約七八成的平靜清明感再答覆，命中率最高。${splitTail}`,
        `你的真相不在當下，而在時間裡：${typeHint}讓情緒從興奮、懷疑到沉澱自然跑完幾個回合，當你對這件事感到踏實且不急躁時，就是最穩的出手點。${splitTail}`,
        `情緒波浪其實是你用來全方位檢視人事的立體雷達，別把它當成干擾。${typeHint}養成「先說我考慮一天再回覆」的習慣，能幫你避開九成以上的衝動後悔。${splitTail}`,
        `對情緒權威而言，「慢一點答應」永遠比「事後收拾」划算。觀察自己在不同心情下是否依然想投入這件事，若高低潮都站得住腳，便值得放心前行。${splitTail}`,
      ])
    );
  }
  if (ctx.authority.includes("薦骨權威")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `聽從身體第一秒的本能「嗯哼（有電想做）」或「嗯嗯（瞬間沒勁）」，薦骨對是非題的當下回應遠比頭腦列優缺點清單更誠實。${splitTail}`,
        `你的決策指南針就在腹部當下的收縮或擴張感：請信任的人改用「要不要、想不想」的是非題問你，身體自然湧出動能的選項就對了。${splitTail}`,
        `別用理性強迫自己喜歡不對頻的選項——薦骨只在「此刻」給出真實答案；感到身體發熱、躍躍欲試時果斷投入，感到沉重卡頓就乾脆婉拒。${splitTail}`,
        `作為${ctx.type}搭配薦骨權威，你的最佳狀態是把選擇具體擺到眼前再感受身體反應，越具體的選項越能喚醒精準的內在羅盤。${splitTail}`,
      ])
    );
  }
  if (ctx.authority.includes("直覺權威")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `你的生存直覺只在當下輕聲低語一次，閃過「這裡怪怪的」或「就是現在」的瞬間務必立刻信任，拖久了反而會被頭腦合理化蓋過。${splitTail}`,
        `直覺權威不靠反覆推演，而靠當下第一秒的清明警覺——身體若瞬間感到放鬆安心就往前走，若有說不上來的不安就果斷抽身。${splitTail}`,
        `屬於極高敏銳度的即時雷達：對合作對象、環境氣場與風險訊號的第一印象往往最準，別為了禮貌忽略那個稍縱即逝的內在提醒。${splitTail}`,
        `結合你${ctx.type}的運作方式，平時保持身心安靜能讓直覺訊號更清晰；關鍵時刻只要那一秒「心裡有底」，就不必再找十個理由說服自己。${splitTail}`,
      ])
    );
  }
  if (ctx.authority.includes("意志力顯示")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `誠實傾聽脫口而出的真實渴望，只承諾自己打從心底想完成、且願意扛起資源與代價的事，絕不為了面子隨口答應。${splitTail}`,
        `你的力量來自「我真心想要」的純粹意志：決定前直接問自己「這件事值不值得我投入心力與名譽？」，答案肯定再果斷啟動並告知夥伴。${splitTail}`,
        `別壓抑自己對掌控感與實質回報的在意——當你忠於內在真實意願發言，說出口的承諾反而最有重量與兌現力。${splitTail}`,
      ])
    );
  }
  if (ctx.authority.includes("意志力投射")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `面對重大邀約時只問自己一個問題：「這件事能讓我真心想投入，並且獲得應有的尊重與回報嗎？」絕不為了迎合他人勉強點頭。${splitTail}`,
        `你的意志力需要用在刀口上：接受邀請前先檢視「我真的想要這段合作嗎？」，誠實把自己的需求擺在前面，反而能贏得長久敬重。${splitTail}`,
        `別害怕顯得「有條件」——健康地評估自身利益與意願正是你的決策核心，只有心甘情願接下的局才能走得長遠。${splitTail}`,
      ])
    );
  }
  if (ctx.authority.includes("自我投射")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `把想法對信任且不急著給建議的對象說出口，仔細聽自己喉嚨流出的語氣——哪個方向讓你越講越有光、越覺得「這就是我」，答案就在那裡。${splitTail}`,
        `與其悶在心裡反覆推演，你更適合靠「說出來聽見自己」確認方向：留意說話時聲音的重量與愉悅感，那是 G 中心指向真實人生軌道的訊號。${splitTail}`,
        `關鍵抉擇別只停留在紙上談兵，找一兩位安全感高的傾聽者把選項唸出來，當你聽見自己的話語自然流暢且帶著熱度，便是對的方向。${splitTail}`,
      ])
    );
  }

  // 環境／無內在權威 (Mental Projector)
  return sanitizeHdZh(
    pickHdVariant(seed, [
      `你的決定不宜靠頭腦獨自反覆打轉，最適合身處舒服對頻的實體空間裡，把想法說給幾位信任的夥伴聽，在對話回音中聽見自己的清晰答案。${splitTail}`,
      `環境對你的清晰度影響極大：重大抉擇前先換到讓你放鬆自在的場域，透過與不同觀點的朋友口頭討論作為「共鳴牆」，別把別人的結論當答案，而是聽自己說出口後的篤定感。${splitTail}`,
      `你天生沒有固定的內在壓力驅動，反而是極佳的客觀思考者；只要先選對物理環境、再找信任的聽眾把思緒攤開來說，哪條路最順流便一目了然。${splitTail}`,
    ])
  );
}

// ============================================================================
// 3. Twelve Profiles — Chart-Anchored Profile Explain
// ============================================================================

export interface ProfileContext {
  profile: string;
  profileName: string;
  angle: "右角度交叉" | "並列交叉" | "左角度交叉";
  type: HumanDesignResult["type"];
  pSunGate: number;
  pSunTheme?: string;
  dSunGate: number;
  dSunTheme?: string;
}

const PROFILE_VARIANTS: Record<string, string[]> = {
  "1/3": [
    "必須把底層原理研究透徹，並透過親自試錯迭代出最扎實的實戰心法；你走過的每段彎路，最後都會變成別人買不到的硬核經驗。",
    "意識面渴求穩固根基（1爻）、身體面天生透過實驗碰撞學習（3爻）：允許自己先測試再修正，越早下場實作越能建立真安全感。",
    "你是既懂理論又敢實戰的雙棲探究者：把研究深度與試錯韌性合而為一，失敗對你向來屬於找出真正可行方案的必要數據，絕非終點。",
  ],
  "1/4": [
    "靠紮實專業建立內在安全感，並透過長期經營的信任人脈圈把影響力與資源自然放大。",
    "1爻的深度鑽研替你撐起專業底氣，4爻的熟人網絡則是你的最佳舞台——把時間投資在真正互信的圈層，好機會多半由此而生。",
    "屬於「內功深厚、外緣溫厚」的穩健配置：不需盲目擴張陌生社交，先把核心領域研究透徹，再透過口碑與老友引薦便能穩步擴展版圖。",
  ],
  "2/4": [
    "需要獨處充電的天賦型玩家，平日自在做喜歡的事，關鍵機會往往透過熟人與信任圈主動敲門。",
    "2爻的隱士特質讓你自帶不費力的自然天賦，4爻的人際連結則替你打開對外窗口——在獨處沉澱與小圈交流間抓好平衡，最容易遇見伯樂。",
    "別勉強自己天天高強度應酬：守住私密充電空間讓天賦自然熟成，真正屬於你的舞台會由熟識你為人的朋友主動把你叫出來。",
  ],
  "2/5": [
    "平日低調自成一格，關鍵時刻卻常被眾人寄予厚望出來解決棘手難題，挑選真正能兌現的戰場最關鍵。",
    "2爻渴望安靜做自己，5爻卻自帶公眾投射光環：外界容易對你抱持高度期待，只接下符合自身天賦且有把握的任務，就能穩住口碑。",
    "屬於低調卻極具份量的「破局隱士」：平時保留充分獨處時間蓄力，受邀出山時先對齊雙方期待，一出手就能贏得高度敬重。",
  ],
  "3/5": [
    "實戰踩坑王加上解決方案專家：把親身試錯提煉成可落地的實務方法論，越接地氣越能替眾人解圍。",
    "3爻的密集實驗賦予你極強抗壓與修正力，5爻的實用光環則讓眾人自然找你救火——別怕承認曾經走過彎路，那正是你最具說服力的資產。",
    "你天生擅長在混亂現場找出真正管用的解方：把每次碰撞都轉化為可複製的經驗談，同時留意替他人解題前先確認界線與期望值。",
  ],
  "3/6": [
    "30 歲前透過大量實戰碰撞累積真實見識，30 至 50 歲拉高視角沉澱整合，50 歲後自然散發從容穩健的典範氣場。",
    "早年的人生像密集田野調查，中年後逐漸退一步看懂全局規律——你不需要假裝完美，真實活出每個階段的轉折就是最有溫度的榜樣。",
    "結合 3 爻的實作韌性與 6 爻的長線視野：年輕時大膽體驗無須苛責自己，累積的血肉經驗會在人生中後段綻放為難以取代的智慧。",
  ],
  "4/6": [
    "重視核心人脈與長期信譽，隨年齡與歷練沉澱，自然成為圈層中最受敬重的顧問與人生典範。",
    "4爻的真誠連結替你累積深厚口碑，6爻的客觀高度則讓你越成熟越具份量——深耕少數值得託付的長期關係，時間會替你放大複利。",
    "你的人生主軸離不開「信任」與「真實示範」：不靠花俏話術，而是憑一致的品格與長線眼光，自然吸引志同道合的夥伴靠攏。",
  ],
  "4/1": [
    "極少見的並列固定軌跡：深耕單一專業底盤，並透過穩固人際網路把這份獨門價值長久傳遞出去。",
    "兼具 4 爻的溫厚連結與 1 爻的嚴謹根基，你走的是專一而不可替代的直線軌道——不必迎合他人頻頻轉彎，把拿手主題做到極致即可。",
    "屬於稀有而穩定的專精路線：先把底層知識打牢，再將理念分享給真正同頻的核心圈，穩步前行便能走出極具辨識度的生涯。",
  ],
  "5/1": [
    "天生帶著解決問題的公眾光環，必須以 1 爻的深厚研究為後盾，才能穩穩承接外界期待並交付亮眼成果。",
    "5爻讓你特別容易在關鍵場合被推上前線，而 1 爻的實證底氣就是你的防彈衣——上台前先把資料與方案準備周全，就能化投射為實權。",
    "你擅長替陌生群眾或組織提出務實可行的革新方案：先透過深入調研站穩腳跟，再清楚界定交付範圍，聲望與影響力會迅速累積。",
  ],
  "5/2": [
    "自帶公眾吸引力與解決者氣場，但內在同樣需要 2 爻的獨處充電，只在真正符合天賦且準備好時才出面出手。",
    "外界總會對你投射高度期待，別因此答應所有請求——保留私密時間養精蓄銳，挑對真正能發揮自然才華的戰場，就能優雅致勝。",
    "你是懂得「精準出場」的實用主義隱士：平日低調打磨直覺與技藝，關鍵時刻出手解決核心痛點，既保住口碑也不致耗竭。",
  ],
  "6/2": [
    "擁有高維客觀視野與獨特自然天賦，需要刻意保留獨處空間，讓真正看懂你高度的人主動召喚你。",
    "6爻的長線格局搭配 2 爻的純粹天賦，使你天生不愛隨波逐流——在靜心獨處中涵養洞察，時間越久你的典範氣場越清晰。",
    "前半生透過觀察與歷練累積高度，中後段更適合活出不費力的真實自我；守住生活節奏與空間邊界，對的合作會自然向你靠攏。",
  ],
  "6/3": [
    "一生都在真實世界裡持續實驗與進化，用最接地氣的親身故事成為旁人眼中的真實燈塔。",
    "6爻的宏觀智慧與 3 爻的動手試錯並存，讓你永遠保有更新迭代的活力——別追求一成不變的安逸，把每次轉折活成精彩範例正是你的魅力。",
    "你既看得見遠方格局，也願意親身踏進泥土裡驗證真理：這份「既高維又接地氣」的反差，讓你成為最具說服力的生命示範者。",
  ],
};

export function composeProfileExplain(ctx: ProfileContext): string {
  const seed = `prof|${ctx.profile}|${ctx.type}|${ctx.pSunGate}|${ctx.dSunGate}`;
  const pool = PROFILE_VARIANTS[ctx.profile] ?? [
    "結合意識面的外顯行為與潛意識面的天賦特質，形成獨特人生角色。",
  ];
  const base = pickHdVariant(seed, pool);
  const gateTail =
    ctx.pSunTheme && ctx.dSunTheme && ctx.pSunGate !== ctx.dSunGate
      ? ` 對應本命個性太陽「${ctx.pSunTheme}」（${ctx.pSunGate}號）與設計太陽「${ctx.dSunTheme}」（${ctx.dSunGate}號），正好形成外顯與內蘊的雙軸呼應。`
      : "";
  return sanitizeHdZh(`${base}${gateTail}`);
}

// ============================================================================
// 4. Four-Arrow Variables Summary — Dynamic 4-Slot Synthesis
// ============================================================================

export interface VariablesSummaryContext {
  code: string;
  leftCount: number;
  digestionName: string;
  environmentName: string;
  perspectiveName: string;
  motivationName: string;
}

export function composeVariablesSummary(ctx: VariablesSummaryContext): string {
  const dig = stripParens(ctx.digestionName);
  const env = stripParens(ctx.environmentName);
  const per = stripParens(ctx.perspectiveName);
  const mot = stripParens(ctx.motivationName);
  const seed = `vars|${ctx.code}|${dig}|${env}|${per}|${mot}`;

  if (ctx.leftCount >= 3) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `四箭頭為 ${ctx.code}（偏左主動策略型）：大腦擅長拆解目標與建立規律流程，搭配「${dig}」飲食節奏與「${env}」場域，以「${per}」視角切入並由「${mot}」驅動，能把計畫穩定推進到位。`,
        `你的變數代碼 ${ctx.code} 傾向左箭頭聚焦架構：身處合適的「${env}」空間並順應「${dig}」吸收習慣時，透過「${per}」精準判讀與「${mot}」內驅力，刻意練習與策略規劃會讓你事半功倍。`,
        `${ctx.code} 屬高結構主動型配置：先替自己顧好「${dig}」的日常節律與「${env}」工作場域，再運用「${per}」鏡頭聚焦關鍵目標，在「${mot}」的純粹動能下執行效率極高。`,
      ])
    );
  }
  if (ctx.leftCount <= 1) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `四箭頭為 ${ctx.code}（偏右全景感受型）：你的大腦像高解析度廣角海綿，處在對頻的「${env}」環境與「${dig}」節奏中時，越放鬆不死背硬規劃，越能在「${per}」視野與「${mot}」共振下湧現神來一筆的洞察。`,
        `變數組合 ${ctx.code} 以右箭頭接收吸收為主：先讓身體在「${dig}」與「${env}」裡保持舒適鬆弛，你自然會透過「${per}」吸收周遭關鍵線索，並在「${mot}」的狀態下被對的問題喚出深層智慧。`,
        `${ctx.code} 屬開放流暢型認知設計：別用僵化行程表綁死自己，把重心放在挑對「${env}」場域與維持「${dig}」步調，讓「${per}」廣角雷達與「${mot}」初心自然替你導航。`,
      ])
    );
  }
  return sanitizeHdZh(
    pickHdVariant(seed, [
      `四箭頭為 ${ctx.code}（左右平衡雙軌型）：兼具策略聚焦與全景感知，善用「${dig}」養好狀態並置身「${env}」場域，可在「${per}」視角與「${mot}」動機間靈活切換攻守節奏。`,
      `你的變數代碼 ${ctx.code} 落在左右均衡區間：一方面能以「${per}」抓住結構重點，另一方面也保有彈性感受力；只要對齊「${dig}」與「${env}」兩大生理底盤，「${mot}」的潛力便能流暢展開。`,
      `${ctx.code} 展現雙軌調適優勢：面對複雜任務時，先藉「${env}」空間與「${dig}」節奏穩住身心，再視情境在深度拆解與直覺接收之間自由切換，把「${per}」與「${mot}」的張力化成創造力。`,
    ])
  );
}

// ============================================================================
// 5. Circuitry Dominance & Split-Bridge Plain Guides
// ============================================================================

export function composeCircuitryPlainGuide(params: {
  dominant: NonNullable<HumanDesignResult["circuitrySummary"]>["dominant"];
  counts: { individual: number; tribal: number; collective: number; integration: number };
  channels: HDChannelInfo[];
}): string {
  const { dominant, counts, channels } = params;
  if (channels.length === 0 || dominant === "無固定通道（反映者）") {
    return "無固定接通通道，能如實映射周遭團隊屬於個體、家族或集體的當下氛圍，在多元環境裡保持客觀清明。";
  }

  const topNames = channels
    .slice(0, 2)
    .map((c) => `${c.id} ${c.name}`)
    .join("、");
  const activeTypes = [
    counts.individual > 0 ? `個體 ${counts.individual}` : "",
    counts.tribal > 0 ? `家族 ${counts.tribal}` : "",
    counts.collective > 0 ? `集體 ${counts.collective}` : "",
    counts.integration > 0 ? `整合 ${counts.integration}` : "",
  ].filter(Boolean);
  const mixTail =
    activeTypes.length >= 2
      ? `（全盤分布：${activeTypes.join("・")}，兼具多迴路切換彈性）`
      : `（共 ${channels.length} 條通道集中於單一主迴路，風格鮮明專一）`;
  const seed = `circ|${dominant}|${topNames}|${channels.length}`;

  const pools: Record<Exclude<typeof dominant, "無固定通道（反映者）">, string[]> = {
    "個體迴路": [
      `以「${topNames}」為核心，展現強烈的原創突破與反共識洞見${mixTail}；越堅持真誠差異化、不盲從主流標準，越能在關鍵時刻啟發他人。`,
      `你的能量以個體突變動能為主軸（代表通道：${topNames}）${mixTail}；靈感常呈階梯式爆發，接納醞釀期的靜默，作品一旦成形便自帶辨識度。`,
      `主軸落在個體迴路（如 ${topNames}）${mixTail}：你的天賦在於用獨特視角帶動轉變，無須複製標準答案，先忠於自己的節奏就能吸引同頻者。`,
    ],
    "家族迴路": [
      `以「${topNames}」定調，重視信任契約、核心圈資源互助與實質落地成果${mixTail}；最適合深耕長期夥伴、穩健團隊與高黏著社群。`,
      `家族迴路佔主導（代表通道：${topNames}）${mixTail}：你的力量來自「互惠承諾與實務支撐」，只要把合作條件談清楚、守住界線，資源與忠誠度會持續滾雪球。`,
      `主軸落在家族支援系統（如 ${topNames}）${mixTail}：對你而言，真實的歸屬感與具體交付比空泛口號重要得多，照顧好核心團隊的同時也別忘了留給自己喘息空間。`,
    ],
    "集體迴路": [
      `以「${topNames}」為主軸，擅長提煉可複製的系統邏輯或敘事經驗並分享給大眾${mixTail}；天然具備策略顧問、內容輸出與公共影響力。`,
      `集體迴路構成你的核心底盤（代表通道：${topNames}）${mixTail}：你天生關注長遠規律與眾人福祉，把觀察化為清晰架構或故事分享出去，最能發揮槓桿效應。`,
      `主軸落在集體分享動能（如 ${topNames}）${mixTail}：透過檢驗模式或復盤歷練替大眾指路是你的強項，記得在受邀或對的舞台上輸出，回響最熱烈。`,
    ],
    "整合迴路": [
      `以「${topNames}」為核心，高度聚焦當下自我存活直覺與高速執行${mixTail}；先把自己活出最佳狀態，就能自然成為旁人的力量參照。`,
      `罕見的整合迴路主導（代表通道：${topNames}）${mixTail}：你自帶極強的即時應變與自我賦權底盤，忠於當下身體與直覺的純粹行動力就是最好的影響力。`,
      `主軸落在整合自我系統（如 ${topNames}）${mixTail}：不必為了迎合群體放慢腳步，當你專注活出真實自我與高效行動，周遭反而會自然跟上你的頻率。`,
    ],
  };

  return sanitizeHdZh(pickHdVariant(seed, pools[dominant]));
}

export function composeSplitBridgeGuide(params: {
  componentCount: number;
  definedCenters: HDCenterKey[];
  bridgeGates: Array<{ missingGate: number; ichingName: string; theme: string }>;
}): string {
  const { componentCount, definedCenters, bridgeGates } = params;
  const seed = `split|${componentCount}|${definedCenters.join(",")}|${bridgeGates.map((b) => b.missingGate).join(",")}`;

  if (componentCount === 0) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        "九大能量中心全數開放，沒有固定能量斷層；你透過環境氣場與 28 天月相週期自然體驗不同人群的節奏。",
        "全開放結構讓你不受單一固定迴路限制，身處舒適對頻的環境與友善圈層，就是你最自然的充電與校準方式。",
      ])
    );
  }
  if (componentCount === 1) {
    const centerNames = definedCenters.slice(0, 3).map((c) => CENTER_ZH_SHORT[c]).join("、");
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `你已定義的 ${definedCenters.length} 座中心（如${centerNames}）彼此串聯為單一完整迴路，內在決策與行動能自給自足，無須仰賴他人橋接即可推進。`,
        `所有已定義中心（共 ${definedCenters.length} 座）無縫相連，能量在內部流暢循環；你習慣獨立消化訊息並快速定調，較少出現內在拉扯感。`,
        `單一定義結構讓你的 ${definedCenters.length} 座已定義中心步調一致：在重要抉擇上不需向外尋求補位，只要回到自身策略與權威就能乾淨俐落推進。`,
      ])
    );
  }
  if (bridgeGates.length > 0) {
    const gateListStr = bridgeGates
      .slice(0, 4)
      .map((b) => `${b.missingGate}號（${b.ichingName}）`)
      .join("、");
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `你的能量中心分為 ${componentCount} 塊獨立島嶼，關鍵直連橋接閘門為 ${gateListStr}。遇到帶有這些閘門的夥伴或流日過境時，容易瞬間產生「豁然貫通、特別合拍」的強烈吸引感；看懂這層結構就能清醒合作而不致過度依賴。`,
        `盤面呈現 ${componentCount} 座分定義能量島，由 ${gateListStr} 擔綱最短接縫。當人際或天象補上這些閘門時，原本分開運作的直覺與行動會立刻連成一線；善用這份互補、同時守住自身權威最能雙贏。`,
        `你共有 ${componentCount} 塊獨立運作的能量區，${gateListStr} 正是串起兩端的鑰匙閘門。留意自己為何對具備這類特質的人特別有感——那是結構橋接的磁吸效應，把它化為團隊互補而非情感執念最自在。`,
      ])
    );
  }

  return sanitizeHdZh(
    pickHdVariant(seed, [
      `你的能量中心分為 ${componentCount} 塊遠距區域，需透過多個閘門或公共場合的流動氣場自然串聯。適度到咖啡館、圖書館或跨領域空間工作，往往能讓思緒與行動悄悄接上線。`,
      `屬於經典的遠距 ${componentCount} 分定義結構：與其執著尋找單一互補對象，不如善用多元人際互動與換環境散步，讓不同區塊的感受在寬鬆節奏中自然整合。`,
    ])
  );
}

// ============================================================================
// 6. Live Transit Daily Theme — Multi-Variant Daily Synthesis
// ============================================================================

export function composeDailyTransitTheme(params: {
  dateText: string;
  sunGate: number;
  sunLine: number;
  sunGateBrief: string;
  shortAuth: string;
  transientAlert: string;
  ephemeralChannels: Array<{ channel: HDChannelInfo; natalGate: number; transitPlanets: string[] }>;
  transitOnlyChannels: HDChannelInfo[];
}): string {
  const {
    dateText,
    sunGate,
    sunLine,
    sunGateBrief,
    shortAuth,
    transientAlert,
    ephemeralChannels,
    transitOnlyChannels,
  } = params;
  const seed = `transit|${dateText}|${sunGate}.${sunLine}|${ephemeralChannels[0]?.channel.id ?? "none"}|${transitOnlyChannels[0]?.id ?? "none"}`;

  if (ephemeralChannels.length > 0) {
    const top = ephemeralChannels[0];
    const planets = top.transitPlanets.join("／");
    const extraNote =
      ephemeralChannels.length > 1
        ? `（今日共觸發 ${ephemeralChannels.length} 條流日限定通道，能量交會格外活躍）`
        : "";
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `今日流日（${planets}）精準接通你的第 ${top.natalGate} 懸掛閘門，限定啟動「${top.channel.id} ${top.channel.name}」（${top.channel.theme}）${extraNote}；搭配太陽${sunGateBrief}借力發揮最順手${transientAlert}。`,
        `天象${planets}今天替你的第 ${top.natalGate} 閘門補上對岸，短暫接通「${top.channel.id} ${top.channel.name}」${extraNote}。配合流日太陽${sunGateBrief}，適合把靈感化為當日小步實踐，但長期承諾仍須回歸【${shortAuth}】${transientAlert}。`,
        `今日限定能量亮點落在「${top.channel.id} ${top.channel.name}」（由流日${planets}與本命 ${top.natalGate} 號接通）${extraNote}，在太陽${sunGateBrief}的氛圍加持下，特別適合推進「${top.channel.theme}」相關事務${transientAlert}。`,
      ])
    );
  }

  if (transitOnlyChannels.length > 0) {
    const top = transitOnlyChannels[0];
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `今日天象自成「${top.id} ${top.name}」（${top.theme}）集體場域，並由太陽${sunGateBrief}定調；外界節奏容易放大，守住你的【${shortAuth}】就不易被氣氛帶偏${transientAlert}。`,
        `大環境今日籠罩在「${top.id} ${top.name}」的流日氣場中，配合太陽${sunGateBrief}，周遭人的步調與情緒可能較為鮮明；把這股外在氛圍當成觀察素材，重大選擇依舊回到【${shortAuth}】${transientAlert}。`,
        `天象今日獨立接通「${top.id} ${top.name}」並伴隨太陽${sunGateBrief}，適合順勢借用集體「${top.theme}」的東風完成日常任務，同時用【${shortAuth}】穩住內在邊界${transientAlert}。`,
      ])
    );
  }

  return sanitizeHdZh(
    pickHdVariant(seed, [
      `今日流日太陽行經${sunGateBrief}，盤面未出現額外限定通道干擾，回到你的【${shortAuth}】照自身步調穩步推進即可${transientAlert}。`,
      `今天屬於相對清淨的日常流日，由太陽${sunGateBrief}定調氛圍；無須急著追趕外界節奏，依循【${shortAuth}】處理手邊重點最省力${transientAlert}。`,
      `流日太陽落在${sunGateBrief}，替今天帶來清晰的主題焦點；順著你的【${shortAuth}】挑選真正值得投入的一兩件事，收穫會比四處奔波更扎實${transientAlert}。`,
    ])
  );
}

// ============================================================================
// 7. Dual-Person Connection & Composite Chart — Non-Repetitive Channel Narratives
// ============================================================================

export function composeConnectionChannelAdvice(params: {
  dynamic: HDConnectionDynamic;
  channel: HDChannelInfo;
  dominantSide?: "A" | "B";
  gateA?: number;
  gateB?: number;
  index: number;
}): string {
  const { dynamic, channel, dominantSide, gateA, gateB, index } = params;
  const seed = `connCh|${dynamic}|${channel.id}|${dominantSide ?? "N"}|${index}`;

  if (dynamic === "陪伴共鳴") {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `兩人在「${channel.id} ${channel.name}」上頻率高度同步，談起「${channel.theme}」幾乎不必多費唇舌就能彼此會心。`,
        `雙方原本都具備「${channel.name}」的完整運作節奏，這條通道是你們最省力、最容易並肩作戰的默契基石。`,
        `共享「${channel.id} ${channel.name}」意味著你們在「${channel.theme}」上擁有相同語言，日常相處天然帶著安心與同頻感。`,
        `在「${channel.name}」領域中，你們誰也不用遷就誰的步調——彼此懂對方的起心動念，是關係裡最穩定的壓艙石。`,
      ])
    );
  }

  if (dynamic === "妥協張力") {
    const lead = dominantSide === "B" ? "乙方" : "甲方";
    const single = dominantSide === "B" ? "甲方" : "乙方";
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `在「${channel.id} ${channel.name}」議題上常由${lead}自然定調，${single}因僅持單邊閘門容易感到被牽著走；提前把期待講白就能化解無形拉鋸。`,
        `面對「${channel.theme}」時，${lead}的完整通道氣場較強，建議刻意留出讓${single}充分表達觀點的空間，避免累積「總是我在配合」的委屈。`,
        `這條「${channel.name}」屬於結構上的節奏差：${lead}習慣照既有步調推進，${single}則期待不同互動方式；把關鍵決策切清邊界即可大幅降溫。`,
        `涉及「${channel.id} ${channel.name}」的事務宜建立輪流主導或事前約定機制，讓${lead}的穩定推進與${single}的獨特視角都能被看見。`,
      ])
    );
  }

  if (dynamic === "主導引領") {
    const lead = dominantSide === "B" ? "乙方" : "甲方";
    const follow = dominantSide === "B" ? "甲方" : "乙方";
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `${lead}在「${channel.id} ${channel.name}」擁有完整能量，能自然為${follow}帶來穩定方向感，分工上交由${lead}掌舵最省力。`,
        `這條通道形成單向的學習與帶領氣場：${follow}容易從${lead}身上體驗到「${channel.theme}」的新視野，尊重專業分工能讓協作效率翻倍。`,
        `在「${channel.name}」相關決策上，${lead}具備天然續航與判讀力，只要保持溫和溝通、避免強加步調，${follow}多半會樂於借力配合。`,
        `${lead}自帶「${channel.theme}」的完整引擎，能替兩人補上穩固支撐；善用這份清晰權責分配，能少走許多重複討論的彎路。`,
      ])
    );
  }

  // 電磁吸引
  const pairTag =
    gateA && gateB ? `（甲方 ${gateA} 號 × 乙方 ${gateB} 號）` : "";
  return sanitizeHdZh(
    pickHdVariant(seed, [
      `強烈火花與互補化學反應！兩人一靠近便共同點亮「${channel.id} ${channel.name}」${pairTag}，瞬間激發出「${channel.theme}」的新動能。`,
      `各持一端閘門${pairTag}讓你們在「${channel.name}」上產生難以言喻的磁吸效應，彼此都能在對方身上看見自己原本缺少的那塊拼圖。`,
      `遇見彼此才接通的「${channel.id} ${channel.name}」是關係裡最迷人的催化劑：合體時「${channel.theme}」的能量大幅放大，但也別忘了保持適度張力與新鮮感。`,
      `這組電磁連線${pairTag}替雙方打開「${channel.name}」的共創開關——無論感情互動或聯手做事，都容易擦出單打獨鬥難以複製的精彩火花。`,
    ])
  );
}

export function composeConnectionSummaryVerdict(params: {
  definitionFormula: string;
  counts: Record<HDConnectionDynamic, number>;
  channels: Array<{ dynamic: HDConnectionDynamic; channel: HDChannelInfo }>;
}): string {
  const { definitionFormula, counts, channels } = params;
  const emTop = channels
    .filter((c) => c.dynamic === "電磁吸引")
    .slice(0, 2)
    .map((c) => `${c.channel.id} ${c.channel.name}`)
    .join("、");
  const compTop = channels
    .filter((c) => c.dynamic === "陪伴共鳴")
    .slice(0, 2)
    .map((c) => `${c.channel.id} ${c.channel.name}`)
    .join("、");
  const comprTop = channels
    .filter((c) => c.dynamic === "妥協張力")
    .slice(0, 2)
    .map((c) => `${c.channel.id} ${c.channel.name}`)
    .join("、");
  const seed = `connSum|${definitionFormula}|${counts["電磁吸引"]}|${counts["陪伴共鳴"]}|${counts["主導引領"]}|${counts["妥協張力"]}|${emTop}`;

  if (counts["電磁吸引"] >= 2) {
    const comprClause =
      counts["妥協張力"] > 0
        ? `；同時留意 ${counts["妥協張力"]} 條妥協通道（如 ${comprTop}）的溝通邊界，就能把張力轉為長久雙贏`
        : "，且妥協拉鋸偏少，相處既有火花又相對流暢";
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `雙人合圖呈現「${definitionFormula}」，共激發 ${counts["電磁吸引"]} 條電磁吸引通道（${emTop}），互動火花與互補動能極強${comprClause}。`,
        `兩人疊盤落在「${definitionFormula}」，以 ${emTop} 等 ${counts["電磁吸引"]} 條電磁通道為最大亮點——一碰面就能點燃彼此原本沒有的推進力${comprClause}。`,
      ])
    );
  }

  if (counts["陪伴共鳴"] >= 2) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `雙人合圖呈現「${definitionFormula}」，共享 ${counts["陪伴共鳴"]} 條陪伴共鳴通道（${compTop}），彼此步調高度一致、相處安心省力。`,
        `疊盤格局為「${definitionFormula}」，由 ${compTop} 等 ${counts["陪伴共鳴"]} 條夥伴通道托住關係底盤，屬於越處越順手、默契極高的穩定組合。`,
      ])
    );
  }

  return sanitizeHdZh(
    pickHdVariant(seed, [
      `雙人合圖呈現「${definitionFormula}」（電磁 ${counts["電磁吸引"]} · 陪伴 ${counts["陪伴共鳴"]} · 主導 ${counts["主導引領"]} · 妥協 ${counts["妥協張力"]}），善用各自優勢中心明確分工最能發揮 1+1>2 效應。`,
      `兩人合盤形成「${definitionFormula}」結構（電磁 ${counts["電磁吸引"]}、陪伴 ${counts["陪伴共鳴"]}、主導 ${counts["主導引領"]}、妥協 ${counts["妥協張力"]}）；把主導通道轉成清楚權責、把開放中心留作彈性空間，關係最能長遠。`,
    ])
  );
}

// ============================================================================
// 8. Structure Analysis — Diversified Definition & Cross Angle Guides
// ============================================================================

export function composeDefinitionPlainGuide(params: {
  definition: HumanDesignResult["definition"];
  islandCount: number;
  islandLabels: string[];
  pSunGate: number;
}): string {
  const { definition, islandCount, islandLabels, pSunGate } = params;
  const labelStr = islandLabels.slice(0, 3).join("、");
  const seed = `def|${definition}|${islandCount}|${labelStr}|${pSunGate}`;

  const pools: Record<HumanDesignResult["definition"], string[]> = {
    "單一定義": [
      "所有已定義中心連成單一完整能量島，內在資訊流通快速且獨立自主，做決定不必仰賴他人補位。",
      "你的已定義中心完全串接為一體，感受、判斷與行動在同一條迴路裡順暢傳遞，習慣靠自己快速消化並定調。",
      "單一定義代表內在運作無斷層：你不太會為了「覺得少了什麼」而焦慮攀附，回到自身策略與權威就能獨立推進。",
    ],
    "二分人": [
      `你的已定義中心分為【${labelStr}】兩座能量島，天然渴望特定橋接閘門把兩端接通；辨識這份結構引力，就能清醒借力而非盲目依賴。`,
      `盤面由【${labelStr}】兩股獨立能量並存，常會覺得心裡有兩種節奏需要銜接；與合拍夥伴互動或稍作沉澱，能讓兩座島自然對齊。`,
      `二分人結構（${labelStr}）賦予你雙重面向的深度：留意那些讓你一見如故的互補特質，把它們視為合作潤滑劑，決定前仍回歸自身內在權威。`,
    ],
    "三分人": [
      `你的已定義中心分為 ${islandCount} 座能量島（${labelStr}），適合置身多元人群或公共場域中讓能量自然匯流，不宜長期悶在單一關係裡。`,
      `三分人（${labelStr}）的整合關鍵在於「流動的環境氣場」：多換空間散步、和不同背景的朋友聊聊，三塊拼圖就會在輕鬆互動裡悄悄接上。`,
      `體內同時運作 ${islandCount} 組獨立迴路（${labelStr}），這讓你天生需要多樣刺激與寬裕消化時間——別逼自己瞬間想通，給思緒一點在人群裡發酵的空間。`,
    ],
    "四分人": [
      `極罕見的四分定義結構（${labelStr}），內在擁有多組獨立運作的能量模組，重大決策務必拉長消化週期、讓四股力量各自沉澱對齊。`,
      `四座能量島（${labelStr}）並立代表你具備極度立體的多維感受力；給自己比常人更充裕的步調與空間，等各區塊都點頭再出手最穩妥。`,
    ],
    "無定義": [
      "九大中心全數開放的反映者結構，沒有固定能量斷層；挑對舒服滋養的生活與工作環境，便是你最高效的開運與校準法。",
      "全開放的明鏡結構讓你不受單一能量模組束縛：定期更換舒服的空間、拉長重大決策的觀察週期，直覺與驚喜會自然浮現。",
    ],
  };

  return sanitizeHdZh(pickHdVariant(seed, pools[definition] ?? pools["單一定義"]));
}

export function composeCrossAngleGuide(params: {
  incarnationCross: string;
  profile: string;
  pSunGate: number;
  pSunTheme: string;
  dSunGate: number;
  dSunTheme: string;
}): string {
  const { incarnationCross, profile, pSunGate, pSunTheme, dSunGate, dSunTheme } = params;
  const seed = `cross|${profile}|${pSunGate}|${dSunGate}`;

  if (incarnationCross.includes("左角度")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `左角度交叉（Left Angle Cross，對應 ${profile}）：依《The Incarnation Crosses by Profile》理則，屬跨人際業力軌跡；你圍繞第 ${pSunGate} 號「${pSunTheme}」展開的人生主線，會在與重要夥伴、群眾或客戶的真實交會中不斷被推進。`,
        `左角度交叉（${profile}）代表你天生屬於帶著明確互動使命的跨界橋樑，絕非獨行俠：當你把意識面「${pSunTheme}」與潛意識「${dSunTheme}」帶進真實關係與公眾舞台時，生命劇本便會迅速展開。`,
        `屬跨人際業力的左角度交叉（${profile}）：你的關鍵轉折往往由「遇見對的人、解決群眾議題」所觸發，順著策略回應外界交會，第 ${pSunGate} 號「${pSunTheme}」的價值會成倍放大。`,
      ])
    );
  }
  if (incarnationCross.includes("並列")) {
    return sanitizeHdZh(
      pickHdVariant(seed, [
        `並列交叉（Juxtaposition Cross，對應 4/1）：依《The Incarnation Crosses by Profile》理則，屬極稀有的固定命運軌跡；把第 ${pSunGate} 號「${pSunTheme}」與「${dSunTheme}」深耕成一條專精賽道，長期複利極為可觀。`,
        `並列交叉（4/1）像一條筆直而清晰的專屬鐵道：你不必為了外界風向頻頻改道，只要忠實打磨第 ${pSunGate} 號「${pSunTheme}」的底盤並透過核心人脈傳遞，便能走出無可取代的定位。`,
      ])
    );
  }
  return sanitizeHdZh(
    pickHdVariant(seed, [
      `右角度交叉（Right Angle Cross，對應 ${profile}）：依《The Incarnation Crosses by Profile》理則，屬個人宿命軌跡；先忠實活出自身策略與第 ${pSunGate} 號「${pSunTheme}」的好奇心，生命主題便會水到渠成。`,
      `右角度交叉（${profile}）以自我探索與深度體驗為核心引擎：你不需要刻意討好或迎合他人期待，只要專注把「${pSunTheme}」（${pSunGate}號）與「${dSunTheme}」（${dSunGate}號）活得透徹，自然會吸引同頻的人事物靠攏。`,
      `屬個人探索主線的右角度交叉（${profile}）：你的人生答案不在別人的評價裡，而在你親身實踐「${pSunTheme}」的日常累積中——把自己的內在節奏活穩，外在舞台便會順勢打開。`,
    ])
  );
}
