/**
 * GENSHU · 玄樞 — 跨派系衝突仲裁劇本知識庫（第 62 座典藏資料庫）
 *
 * 專收東方內部、派別法門、西方內部與東西跨脈 30 組高頻真實衝突劇本（第三期由 14 組擴充）：
 * 明確交代「兩派為何說法相反」「現實生活中的真實體感」「分層裁決原則」與「雙軌化解策略」。
 * 恪守零對比句模板循環、零圖片表情符號、100% 確定性可重現。
 */

export type SchoolConflictCategory =
  | "東方內部衝突"
  | "流派法門差異"
  | "西方內部衝突"
  | "東西跨脈衝突"
  | "全盤同頻檢核";

export type SchoolConflictId =
  | "EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI"
  | "EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE"
  | "EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE"
  | "EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR"
  | "WEST_ASTRO_FIRE_IMPULSE_VS_HD_WAIT"
  | "WEST_SATURN_TENSION_VS_JUPITER_EXPANSION"
  | "WEST_SUN_DRIVE_VS_MOON_SECURITY"
  | "CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT"
  | "CROSS_EAST_TIGHT_VS_WEST_AWAKENING"
  | "CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION"
  | "CROSS_NAME_GAP_VS_NATAL_STRENGTH"
  | "CROSS_BAZI_SHARPNESS_VS_WEST_WATER_CAUTION"
  | "WEST_HD_SPLIT_DEF_VS_SINGLE_FOCUS"
  | "CROSS_HIGH_CONSENSUS_GUARD"
  | "EAST_BAZI_OFFICER_VS_ZIWEI_CAREER_HUAJI"
  | "EAST_ZIWEI_SPOUSE_VS_BAZI_DAYBRANCH"
  | "EAST_QIMEN_GOOD_DOOR_VS_BAZI_JISHEN_YEAR"
  | "EAST_LIUYAO_GOOD_VS_MEIHUA_TI_YONG"
  | "WEST_MERCURY_RETRO_VS_HD_AUTHORITY"
  | "WEST_VENUS_HARMONY_VS_MARS_DRIVE"
  | "WEST_HD_EMOTIONAL_WAVE_VS_ASTRO_MOON_STABLE"
  | "CROSS_EAST_LUCK_YEAR_VS_WEST_SATURN_RETURN"
  | "CROSS_TAROT_POSITIVE_VS_BAZI_GUARD_YEAR"
  | "CROSS_ICHING_CHANGE_VS_ZIWEI_STABLE_PALACE"
  | "CROSS_RUNES_GUARD_VS_NATAL_EXPANSION"
  | "EAST_NAME_STRONG_VS_BAZI_WEAK"
  | "WEST_NATAL_FIRE_VS_VEDIC_EARTH"
  | "CROSS_FENGSHUI_GOOD_VS_TIMING_BAD_DAY"
  | "EAST_ZIWEI_HUALU_CAREER_VS_BAZI_WEALTH_LEAK"
  | "CROSS_COMPAT_HIGH_VS_TIMING_LOW";

export interface SchoolConflictScript {
  id: SchoolConflictId;
  category: SchoolConflictCategory;
  title: string;
  schoolAName: string;
  schoolBName: string;
  schoolAVoice: string;
  schoolBVoice: string;
  whyTheyDisagree: string;
  realLifeFeeling: string;
  arbitrationRule: string;
  dualTrackAction: string;
  shortTermOwner: string;
  longTermOwner: string;
}

export const SCHOOL_CONFLICT_ARBITRATION_DB: Record<SchoolConflictId, SchoolConflictScript> = {
  EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI: {
    id: "EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI",
    category: "東方內部衝突",
    title: "八字進財順流 × 紫微財宮化忌守口拉扯",
    schoolAName: "子平八字（五行流年）",
    schoolBName: "紫微斗數（財帛／流年四化）",
    schoolAVoice: "八字流年五行順應喜用，代表外部市場對你的專業買單度高，正財與業務進帳動能充沛。",
    schoolBVoice: "紫微四化在財帛或流年盤面亮出化忌警示，提醒資金周轉、合約細節或人情出資存在顯著漏口。",
    whyTheyDisagree:
      "子平八字觀測的是「大環境五行氣場給不給進帳機會」，紫微四化觀測的是「財庫宮位在留存與流向上的執念與耗損」，兩派分別量測水龍頭進水量與蓄水池排水孔。",
    realLifeFeeling:
      "今年明明案件量、獎金或營業額都在成長，年底對帳卻發現現金沒有同步變厚，常被臨時開銷、合夥分潤不清或一時衝動加碼吃掉利潤。",
    arbitrationRule:
      "分層裁決：八字掌管「開源進帳方向」，放心衝刺高毛利業務；紫微握有「守財風控否決權」，凡大額投資、替人作保或口頭合夥一律提高門檻。",
    dualTrackAction:
      "落實「進帳當日自動切帳」——每筆收入先強制撥出 25% 進入不可動用的穩健底倉，剩餘資金再按預算運用，同時所有合作一律白紙黑字寫清停損條款。",
    shortTermOwner: "紫微四化（控管當季現金流漏口）",
    longTermOwner: "子平八字（放大本命專業變現引擎）",
  },
  EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE: {
    id: "EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE",
    category: "流派法門差異",
    title: "子平格局成象 × 窮通調候寒燥失衡",
    schoolAName: "《子平真詮》格局派",
    schoolBName: "《窮通寶鑑》調候派",
    schoolAVoice: "月令格局結構清晰、主軸分明，具備在職場或專業領域建立權威位置與社會成就的骨幹。",
    schoolBVoice: "原局出生季節偏寒或偏燥，關鍵調候用神透出不足，容易在追求成果的過程中承受較高的身心孤勞與情緒緊繃。",
    whyTheyDisagree:
      "子平格局派重「社會位置、成事架構與世俗高度」，窮通調候派重「陰陽寒暖的舒適度與生命體感」，高成就結構與高體感舒適度在原局中本就分屬兩條軸線。",
    realLifeFeeling:
      "外人看你的履歷、能力與責任感都相當亮眼，只有你自己知道背後常有一種「凡事得自己硬扛、停下來就焦慮」的內在寒氣或燥熱感。",
    arbitrationRule:
      "體用分離：事業定位與長期升遷照子平格局去攻；日常作息、環境配色、合作夥伴篩選則優先依窮通調候補入欠缺的寒暖平衡。",
    dualTrackAction:
      "在事業上持續打磨高壁壘代表作，同時刻意挑選五行氣場互補的長期搭檔分擔壓力，並為自己固定排入規律的身心修復與空間調候習慣。",
    shortTermOwner: "窮通調候（優先穩定日常精力與情緒溫度）",
    longTermOwner: "子平格局（長期累積社會位階與專業護城河）",
  },
  EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE: {
    id: "EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE",
    category: "東方內部衝突",
    title: "八字日主底氣足 × 紫微流年高壓承重",
    schoolAName: "子平八字（日主強弱）",
    schoolBName: "紫微斗數（流年壓力指數）",
    schoolAVoice: "本命日主根氣紮實、抗壓承載力強，具備獨立撐起大專案與解決複雜難題的底氣。",
    schoolBVoice: "今年紫微流年宮位壓力偏高，突發瑣事、人際期待與多線任務同時湧入，負荷逼近臨界線。",
    whyTheyDisagree:
      "八字衡量的是你先天引擎的馬力上限，紫微流年壓力衡量的是今年賽道上的坡度與路障密度；馬力再強的車遇到連續陡坡，依然需要換檔與散熱。",
    realLifeFeeling:
      "你明明覺得自己有能力把事情全部做好，但今年各種臨時插單與他人推過來的責任特別多，做到一半容易湧出無名火與疲憊感。",
    arbitrationRule:
      "節律裁決：肯定八字給你的核心戰力、不必懷疑自身實力，同時聽從紫微流年警示主動做「任務減法」，拒絕替別人的失誤無限兜底。",
    dualTrackAction:
      "每週一開始先砍掉或延後 20% 非核心雜務，把強大執行力集中留給最能產出回報的兩項關鍵任務，並在壓力高峰月提前預留休假。",
    shortTermOwner: "紫微流年（控管任務總量與降溫減壓）",
    longTermOwner: "子平八字（憑紮實底氣承接核心大局）",
  },
  EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR: {
    id: "EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR",
    category: "東方內部衝突",
    title: "流年喜用順風 × 地支刑沖觸動變局",
    schoolAName: "八字喜用神（大勢順逆）",
    schoolBName: "地支刑沖合害（原局觸發）",
    schoolAVoice: "今年流年五行補益本命喜用，大方向存在貴人提攜、市場機會與向上突破的空間。",
    schoolBVoice: "流年地支直接沖動原局日支或月令提綱，象徵居住環境、工作平台或親密關係難以維持原狀。",
    whyTheyDisagree:
      "喜用神看的是「這場變動最後對你有利還是有害」，地支刑沖看的是「過程會不會平靜無波」；吉中帶沖往往代表好機會藏在離開舊舒適圈之後。",
    realLifeFeeling:
      "明明感覺今年機會變多、運勢在往上走，生活或職場卻偏偏出現搬遷、組織改組、團隊換血或關係重新談判等動盪插曲。",
    arbitrationRule:
      "主動應象：把地支之沖轉化為主動升級——與其被動等待環境推著變動，不如順著喜用順風，在上半年主動調整跑道、空間或合作架構。",
    dualTrackAction:
      "提前盤點今年最值得主動更新的一個生活或事業環節（如換專案、升級工作環境、重談分工），並預留 30 天過渡期與現金緩衝。",
    shortTermOwner: "地支刑沖（提醒提前備案、降低突發震盪）",
    longTermOwner: "八字喜用（確保變動後的落點優於舊局）",
  },
  WEST_ASTRO_FIRE_IMPULSE_VS_HD_WAIT: {
    id: "WEST_ASTRO_FIRE_IMPULSE_VS_HD_WAIT",
    category: "西方內部衝突",
    title: "星盤主動推進動能 × 人類圖等待校準節律",
    schoolAName: "西洋星盤（太陽／火星驅動力）",
    schoolBName: "人類圖（類型策略與內在權威）",
    schoolAVoice: "星盤顯示你內建鮮明的行動企圖心與自我展現動能，看到好方向就想立刻發起、搶佔先機。",
    schoolBVoice: "人類圖原廠策略強調等待明確回應、受邀識別或走完情緒波週期，過早主動強推容易招來阻力與苦澀挫敗。",
    whyTheyDisagree:
      "西洋星盤描繪的是「心理渴望與內在燃料的強度」，人類圖描繪的是「能量場與外界互動時阻力最小的啟動開關」，燃料滿格與何時點火原屬兩道工序。",
    realLifeFeeling:
      "腦袋裡每天都有十個想立刻動手的計畫，但每當你還沒收到外部訊號就急著主動硬推，往往事倍功半；反而是等對方主動來問或冷靜一天後再出手，結果異常順暢。",
    arbitrationRule:
      "開關裁決：用星盤的火熱動能來「打磨作品與建立能見度」，把最終點頭拍板的「啟動開關」交給人類圖內在權威把關。",
    dualTrackAction:
      "有靈感時先做成可見的專業展示或公開分享，吸引對的機會主動敲門；遇到重大邀約強制依權威節律緩衝，確認身體輕鬆踏實再全力啟動。",
    shortTermOwner: "人類圖權威（把關每次出手的時機與真偽）",
    longTermOwner: "西洋星盤（提供長期熱情與個人鮮明辨識度）",
  },
  WEST_SATURN_TENSION_VS_JUPITER_EXPANSION: {
    id: "WEST_SATURN_TENSION_VS_JUPITER_EXPANSION",
    category: "西方內部衝突",
    title: "星盤張力相位考驗 × 和諧相位擴張契機",
    schoolAName: "星盤和諧相位（三合／六合順流）",
    schoolBName: "星盤張力相位（四分／對分磨礪）",
    schoolAVoice: "本命和諧相位提供天然的天賦順流與貴人助力，在擅長領域能輕鬆展現流暢度與跨界整合力。",
    schoolBVoice: "高張力相位在特定宮位反覆拉扯，要求你在界線、責任或現實門檻上付出額外耐力，無法靠僥倖蒙混過關。",
    whyTheyDisagree:
      "和諧相位是你的順風翅膀，張力相位是你的人生磨刀石；兩者同時存在代表你的成長軌跡兼具「順手擴張」與「高標準淬鍊」。",
    realLifeFeeling:
      "在熟悉的專業項目上常覺得得心應手、創意源源不絕，但一碰到管理細節、長期承諾或特定人際互動，就突然覺得阻力重重、得花雙倍心力。",
    arbitrationRule:
      "雙軌運作：用和諧相位開拓機會與創造亮點，用張力相位的嚴謹態度檢核合約、時程與品質門檻，把阻力鍛造成別人跨不進來的壁壘。",
    dualTrackAction:
      "每個重大計畫同時安排「創意擴張階段」與「冷靜壓力測試階段」，前者盡情發揮長板，後者專門找漏洞與定底線。",
    shortTermOwner: "張力相位（負責專案風控與現實落地檢核）",
    longTermOwner: "和諧相位（持續放大天賦複利與舞台版圖）",
  },
  WEST_SUN_DRIVE_VS_MOON_SECURITY: {
    id: "WEST_SUN_DRIVE_VS_MOON_SECURITY",
    category: "西方內部衝突",
    title: "太陽外顯成就企圖 × 月亮內在安全感防禦",
    schoolAName: "西洋星盤（太陽與天頂目標）",
    schoolBName: "西洋星盤（月亮情緒與依附底盤）",
    schoolAVoice: "太陽與天頂驅動你往更大的舞台、更高的專業認可與外部影響力前進，渴望活出鮮明的社會角色。",
    schoolBVoice: "月亮的需求指向隱私、情緒安定、可控環境或深層歸屬感，當外在變化過快時會自動啟動防禦與退縮。",
    whyTheyDisagree:
      "太陽代表白天的英雄旅程與理想自我，月亮代表夜晚回到家時真正讓神經放鬆的土壤；兩者元素不同時，往前衝與想安穩會輪流佔上風。",
    realLifeFeeling:
      "每當事業剛拿下一個大突破、站上眾人焦點時，心裡反而突然湧起一股想躲起來安靜幾天的疲倦感，旁人很難理解你為何在高峰期突然收斂。",
    arbitrationRule:
      "先安內再攘外：月亮的安穩是太陽續航的油箱；把生活與親密關係的避風港先顧穩，太陽在外部戰場的衝刺才不會後院起火。",
    dualTrackAction:
      "為每週排入固定的「月亮充電時段」（完全不談績效與社交），在情緒底盤踏實的前提下，再放手讓太陽去攻下年度大目標。",
    shortTermOwner: "月亮安全感（維持情緒穩定與每日回血）",
    longTermOwner: "太陽天頂（指引中長期志業高度與成就）",
  },
  CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT: {
    id: "CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT",
    category: "東西跨脈衝突",
    title: "東方外在時勢順風 × 西方內在心理過載",
    schoolAName: "東方五脈（大運流年與現實舞台）",
    schoolBName: "西方五脈（心理能量、情緒與非我警訊）",
    schoolAVoice: "東方八字、紫微與方位顯示今年外部舞台正在打開，資源、案源或升遷窗口確實落在你這一方。",
    schoolBVoice: "西方星盤張力、人類圖非我訊號或年度心智課題顯示，你的內在電池偏低，對目前奔跑方式已出現倦怠與意義感拉扯。",
    whyTheyDisagree:
      "東方五脈精準捕捉「客觀環境與現實結果的窗口」，西方五脈敏銳反映「主觀體感、精力存量與靈魂認同」；外在有機會不等於內在已經準備好全速燃燒。",
    realLifeFeeling:
      "明明今年升遷、邀約或合作機會比往年多，你卻沒有想像中興奮，甚至在深夜閃過「這真的是我要的生活嗎」的念頭，一邊怕錯過機會、一邊覺得身心好累。",
    arbitrationRule:
      "精選接球：絕不要因為疲倦就把整年的順風窗口全盤推掉，也絕不照單全收；只挑最符合價值觀的 1 至 2 個高含金量機會，其餘果斷婉拒。",
    dualTrackAction:
      "先給自己安排 7 至 14 天的減量修復與方向盤點，把精力收回後，集中火力承接今年回報率最高的核心舞台，把「累而忙」改成「少而精」。",
    shortTermOwner: "西方五脈（修復心理電池、過濾消耗型邀約）",
    longTermOwner: "東方五脈（精準承接流年現實紅利與位階升級）",
  },
  CROSS_EAST_TIGHT_VS_WEST_AWAKENING: {
    id: "CROSS_EAST_TIGHT_VS_WEST_AWAKENING",
    category: "東西跨脈衝突",
    title: "東方流年現實收斂 × 西方心智覺醒突破",
    schoolAName: "東方五脈（流年忌神與現實阻力）",
    schoolBName: "西方五脈（行運成長、靈數與心智突破）",
    schoolAVoice: "東方命理提示今年大環境阻力偏高、現金流與外部推進速度放緩，宜守成控險、不適合盲目加槓桿。",
    schoolBVoice: "西方體系顯示今年正值強烈的認知升級、學習爆發與自我重塑期，內在充滿想跳脫舊框架的清晰洞見。",
    whyTheyDisagree:
      "現實世界的豐收與內在世界的破繭常有時間差——許多大運轉折前夕，都是外在節奏放慢、逼出你靜下心完成認知躍遷的黃金醞釀期。",
    realLifeFeeling:
      "外在升遷或營收成長好像卡在瓶頸期、推進比預期慢，但你明顯感覺自己今年看事情變透徹了，學新工具特別快，腦中正醞釀一個比過去高一階的新藍圖。",
    arbitrationRule:
      "外守內攻：現實財務與重大簽約嚴格遵從東方五脈的保守防線，同時把大量時間投入西方五脈指向的學習、創作與低成本原型打磨。",
    dualTrackAction:
      "守住現有穩定收入與現金安全墊，利用今年低調完成作品集、新商業模式測試或專業升級，待明年東方運勢回暖時直接帶著高階武器登場。",
    shortTermOwner: "東方五脈（守住現實底盤與現金安全墊）",
    longTermOwner: "西方五脈（累積認知紅利，主導下一階段轉型）",
  },
  CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION: {
    id: "CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION",
    category: "東西跨脈衝突",
    title: "事業舞台高歌猛進 × 情感人際界線拉扯",
    schoolAName: "事業官祿軸線（成就與外部擴張）",
    schoolBName: "情感人際軸線（伴侶互動與依附界線）",
    schoolAVoice: "事業與外部專業領域能量充沛，正適合承接重責、拉開身價與擴大市場能見度。",
    schoolBVoice: "感情與親密人際分數相對吃緊，容易因為時間分配失衡、溝通太直接或情緒沒被接住而產生摩擦。",
    whyTheyDisagree:
      "事業衝刺講究效率、結果與主導權，親密關係講究傾聽、緩衝與平等共鳴；把職場的加速模式原封不動帶進生活，兩條軸線自然會互相擠壓。",
    realLifeFeeling:
      "在公司或客戶面前無往不利、人人稱讚專業可靠，回到家卻常常因為一句沒耐心的小事冷戰，覺得另一半或身邊人怎麼不懂自己的辛苦。",
    arbitrationRule:
      "場景隔離：事業端維持高效率推進，關係端則主動降速並立下固定專屬陪伴時間，讓兩條軸線各司其職、互不透支。",
    dualTrackAction:
      "每天下班給自己 15 分鐘切換儀式再進入家庭或伴侶對話，重要生活決定前先聽完對方感受再給方案，保護好最珍貴的後盾。",
    shortTermOwner: "情感人際軸線（即時修補溝通溫度與界線）",
    longTermOwner: "事業官祿軸線（穩健放大中長期成就與資源）",
  },
  CROSS_NAME_GAP_VS_NATAL_STRENGTH: {
    id: "CROSS_NAME_GAP_VS_NATAL_STRENGTH",
    category: "東方內部衝突",
    title: "本命格局底盤紮實 × 外顯名局識別度偏弱",
    schoolAName: "本命八字與紫微（先天實力）",
    schoolBName: "康熙姓名五格（外顯磁場與第一印象）",
    schoolAVoice: "先天格局與專業內功紮實，只要給你足夠時間證明，實力絕對經得起市場檢驗。",
    schoolBVoice: "姓名三才或五格對喜用五行的補益力道偏弱，在陌生開發、第一印象或對外品牌識別上容易吃悶虧。",
    whyTheyDisagree:
      "本命決定你的真實實力厚度，姓名與對外稱謂影響的是「陌生人第一次認識你時的信任轉換率」，屬於裡子強、包裝與曝光尚未跟上的結構。",
    realLifeFeeling:
      "合作久了的老客戶或熟同事都非常信任你，但在陌生場合、網路曝光或初次提案時，常常覺得自己明明比別人有料，卻比較慢被看見。",
    arbitrationRule:
      "裡外對齊：無須否定本命優勢，重點在替對外溝通、英文名、工作室或個人品牌補上契合喜用五行的視覺與專業定位。",
    dualTrackAction:
      "把實力轉成一目了然的公開作品集與代表作，並在對外品牌名、社群簡介與色彩識別中穩定導入喜用五行元素，拉高第一眼信任感。",
    shortTermOwner: "對外識別包裝（快速拉升陌生場域能見度）",
    longTermOwner: "本命實力底盤（靠長期交付把流量變留量）",
  },
  CROSS_BAZI_SHARPNESS_VS_WEST_WATER_CAUTION: {
    id: "CROSS_BAZI_SHARPNESS_VS_WEST_WATER_CAUTION",
    category: "東西跨脈衝突",
    title: "八字格局銳氣衝鋒 × 西方水土深層謹慎",
    schoolAName: "子平八字（七殺／傷官／偏財銳度）",
    schoolBName: "西洋星盤（水土安全感與審慎評估）",
    schoolAVoice: "東方格局自帶開拓、破舊立新與扛下硬仗的鋒芒，越是高難度戰場越能激發你的實戰上限。",
    schoolBVoice: "西方星盤月亮或主導元素偏水土沉潛，決策前本能會反覆推演風險與人際後果，不願貿然暴露在失控環境裡。",
    whyTheyDisagree:
      "八字刻畫的是你在現實戰場上的破局武器與企圖心，西洋星盤反映的是你內在對風險承受度與情緒安全的真實門檻；外銳內慎是高階策士常見的雙重結構。",
    realLifeFeeling:
      "外表看起來果斷有魄力、關鍵時刻總能扛事，只有你自己知道每次拍板前其實在腦中演練過無數次最壞劇本，常在「立刻衝出去」與「再觀察一下」之間反覆拉扯。",
    arbitrationRule:
      "先算後攻：把西方水土的審慎用來「事前做盡職調查與寫死停損線」，一旦底線確認完畢，就把舞台交給東方格局的銳氣果斷出手。",
    dualTrackAction:
      "建立「48 小時風險沙盤＋果斷執行」雙段機制：前兩天盡情把所有風險寫成清單並設好上限，時間一到立刻切換進攻模式，絕不在執行中途回頭內耗。",
    shortTermOwner: "西方水土謹慎（事前風險盤點與底線鎖定）",
    longTermOwner: "八字銳氣格局（鎖定底線後全力開疆拓土）",
  },
  WEST_HD_SPLIT_DEF_VS_SINGLE_FOCUS: {
    id: "WEST_HD_SPLIT_DEF_VS_SINGLE_FOCUS",
    category: "西方內部衝突",
    title: "人類圖多區定義橋接 × 星盤天頂單線深耕",
    schoolAName: "人類圖（二分／三分人能量結構）",
    schoolBName: "西洋星盤（天頂志業與土星單點深耕）",
    schoolAVoice: "能量中心分成兩個以上獨立區塊，天生需要透過不同場域、異質夥伴或適度切換視角來完成內在拼圖的橋接。",
    schoolBVoice: "星盤天頂與土星架構強調長期鎖定一條主軸累積公信力，過度分散容易稀釋專業辨識度。",
    whyTheyDisagree:
      "人類圖談的是「你的大腦與能量怎麼運轉最順暢（需要多點激盪與外部橋接）」，星盤天頂談的是「社會如何記住你的專業品牌（需要清晰單一標籤）」。",
    realLifeFeeling:
      "如果整週被關在同一個環境孤軍奮戰，靈感會迅速乾涸；但一旦跨領域嘗試太多方向，又會焦慮自己是不是不夠專精。",
    arbitrationRule:
      "外一內多：對外維持清晰的單一核心定位（滿足星盤天頂公信力），對內則保留跨界交流與多元夥伴協作（滿足人類圖橋接需求）。",
    dualTrackAction:
      "把你的多元靈感與跨界人脈全部收斂服務於「同一個核心專業招牌」，每週固定安排一次與不同領域夥伴的腦力激盪，既不孤單也不失焦。",
    shortTermOwner: "人類圖定義結構（透過外部場域與夥伴保持能量流通）",
    longTermOwner: "星盤天頂主軸（將多元經驗沉澱成單一高溢價品牌）",
  },
  CROSS_HIGH_CONSENSUS_GUARD: {
    id: "CROSS_HIGH_CONSENSUS_GUARD",
    category: "全盤同頻檢核",
    title: "東西十脈高度同頻 × 防範順風單一盲點",
    schoolAName: "東方五脈（大運流年與格局）",
    schoolBName: "西方五脈（星盤、人類圖與週期）",
    schoolAVoice: "東方八字、紫微與方位對你今年的主戰場方向一致看多，資源與推進阻力相對低。",
    schoolBVoice: "西方星盤、人類圖與流年週期同樣指向正向展開，內在動機與外在條件高度對齊。",
    whyTheyDisagree:
      "本盤並無劇烈派系對撞，屬於少見的高共識順流結構；此處特別點出「同頻警醒」，提醒你在各方順風時依然要替自己裝上客觀煞車。",
    realLifeFeeling:
      "今年做決定時內外聲音相當一致，不太會陷入嚴重自我懷疑，最大的考驗反而是因為一路順手而低估風險、同時開了過多戰線。",
    arbitrationRule:
      "聚焦複利：高共識年份最忌貪多分散，將 80% 精力鎖定在最高回報的一至兩條主線，並預先寫好停利與現金流留存規則。",
    dualTrackAction:
      "趁今年阻力最小時全力完成年度代表作，同時每季固定找一位敢說真話的務實夥伴幫你做一次冷靜反證檢核。",
    shortTermOwner: "十脈同頻動能（把握旺月果斷執行）",
    longTermOwner: "事前風控紀律（將順風成果鎖成跨年護城河）",
  },
  EAST_BAZI_OFFICER_VS_ZIWEI_CAREER_HUAJI: {
    id: "EAST_BAZI_OFFICER_VS_ZIWEI_CAREER_HUAJI",
    category: "東方內部衝突",
    title: "八字官星得力 × 紫微官祿化忌",
    schoolAName: "子平八字（正官）",
    schoolBName: "紫微斗數（官祿宮）",
    schoolAVoice: "官星清透，體制與名分運佳。",
    schoolBVoice: "官祿宮化忌，職場人事與責任邊界易卡關。",
    whyTheyDisagree: "八字看名分機會，紫微看職場現場摩擦。",
    realLifeFeeling: "升遷機會來了，團隊人事卻特別耗神。",
    arbitrationRule: "接名分、守邊界：重要承諾書面化。",
    dualTrackAction: "接下能累積名聲的任務，人事糾紛交流程處理。",
    shortTermOwner: "紫微官祿（人事風控）",
    longTermOwner: "八字官星（名分累積）",
  },
  EAST_ZIWEI_SPOUSE_VS_BAZI_DAYBRANCH: {
    id: "EAST_ZIWEI_SPOUSE_VS_BAZI_DAYBRANCH",
    category: "東方內部衝突",
    title: "紫微夫妻宮熱絡 × 八字日支受沖",
    schoolAName: "紫微斗數（夫妻宮）",
    schoolBName: "子平八字（日支）",
    schoolAVoice: "夫妻宮星曜熱絡，感情機會與互動強。",
    schoolBVoice: "日支受沖，親密關係的日常節奏易動盪。",
    whyTheyDisagree: "紫微看緣分場，八字看相處底盤。",
    realLifeFeeling: "桃花與機會多，穩定相處卻需要磨合。",
    arbitrationRule: "先穩日常節奏，再談承諾升級。",
    dualTrackAction: "約定相處規則與獨處時間，重大決定延後複核。",
    shortTermOwner: "八字日支（日常穩定）",
    longTermOwner: "紫微夫妻（緣分經營）",
  },
  EAST_QIMEN_GOOD_DOOR_VS_BAZI_JISHEN_YEAR: {
    id: "EAST_QIMEN_GOOD_DOOR_VS_BAZI_JISHEN_YEAR",
    category: "流派法門差異",
    title: "奇門吉門開 × 八字忌神年",
    schoolAName: "奇門遁甲（八門）",
    schoolBName: "子平八字（流年喜忌）",
    schoolAVoice: "當下時空吉門開啟，適合啟動。",
    schoolBVoice: "流年忌神當令，大勢宜守。",
    whyTheyDisagree: "奇門看時點，八字看年份大勢。",
    realLifeFeeling: "某幾天特別順，整體年份卻偏守。",
    arbitrationRule: "小步啟動、大勢守成，規模分級。",
    dualTrackAction: "用吉門時段談判試水，重押等流年轉換。",
    shortTermOwner: "八字流年（規模控管）",
    longTermOwner: "奇門時點（窗口運用）",
  },
  EAST_LIUYAO_GOOD_VS_MEIHUA_TI_YONG: {
    id: "EAST_LIUYAO_GOOD_VS_MEIHUA_TI_YONG",
    category: "流派法門差異",
    title: "六爻用神旺 × 梅花體用受剋",
    schoolAName: "京房六爻（用神）",
    schoolBName: "梅花易數（體用）",
    schoolAVoice: "用神旺相，所問之事有力。",
    schoolBVoice: "體用相剋，過程消耗偏高。",
    whyTheyDisagree: "六爻看事成與否，梅花看體感成本。",
    realLifeFeeling: "事情能成，但過程比預期累。",
    arbitrationRule: "成事優先，預留恢復與成本上限。",
    dualTrackAction: "設定投入上限，達標即收尾。",
    shortTermOwner: "梅花體用（成本控管）",
    longTermOwner: "六爻用神（目標達成）",
  },
  WEST_MERCURY_RETRO_VS_HD_AUTHORITY: {
    id: "WEST_MERCURY_RETRO_VS_HD_AUTHORITY",
    category: "西方內部衝突",
    title: "水星逆行溝通亂 × 人類圖權威清晰",
    schoolAName: "西洋星盤（行運水逆）",
    schoolBName: "人類圖（內在權威）",
    schoolAVoice: "水逆期溝通與文件易出錯。",
    schoolBVoice: "權威訊號清晰，內在知道答案。",
    whyTheyDisagree: "星盤看外部訊息品質，人類圖看決策來源。",
    realLifeFeeling: "心裡有底，溝通卻頻頻誤會。",
    arbitrationRule: "決策可定，溝通加倍確認。",
    dualTrackAction: "重要訊息書面複述，合約逐條核對。",
    shortTermOwner: "星盤水逆（溝通防呆）",
    longTermOwner: "人類圖權威（決策定錨）",
  },
  WEST_VENUS_HARMONY_VS_MARS_DRIVE: {
    id: "WEST_VENUS_HARMONY_VS_MARS_DRIVE",
    category: "西方內部衝突",
    title: "金星求和 × 火星想衝",
    schoolAName: "西洋星盤（金星）",
    schoolBName: "西洋星盤（火星）",
    schoolAVoice: "金星強調和諧與被喜歡。",
    schoolBVoice: "火星推動競爭與直接爭取。",
    whyTheyDisagree: "同一星盤內，關係需求與行動慾拉扯。",
    realLifeFeeling: "想爭取又怕破壞關係。",
    arbitrationRule: "分場合：談判直接、相處柔和。",
    dualTrackAction: "把訴求寫成方案，用數據代替情緒施壓。",
    shortTermOwner: "金星（關係維護）",
    longTermOwner: "火星（目標推進）",
  },
  WEST_HD_EMOTIONAL_WAVE_VS_ASTRO_MOON_STABLE: {
    id: "WEST_HD_EMOTIONAL_WAVE_VS_ASTRO_MOON_STABLE",
    category: "西方內部衝突",
    title: "人類圖情緒波 × 星盤月亮穩定",
    schoolAName: "人類圖（情緒中心）",
    schoolBName: "西洋星盤（月亮）",
    schoolAVoice: "情緒權威需要時間走完波浪。",
    schoolBVoice: "月亮相位穩定，日常情緒底盤穩。",
    whyTheyDisagree: "人類圖看決策時機，星盤看情緒底色。",
    realLifeFeeling: "平日穩定，重大決定前情緒起伏大。",
    arbitrationRule: "小事即決，大事等波浪走完。",
    dualTrackAction: "重大承諾至少隔一夜再答覆。",
    shortTermOwner: "人類圖情緒（決策時機）",
    longTermOwner: "星盤月亮（日常安頓）",
  },
  CROSS_EAST_LUCK_YEAR_VS_WEST_SATURN_RETURN: {
    id: "CROSS_EAST_LUCK_YEAR_VS_WEST_SATURN_RETURN",
    category: "東西跨脈衝突",
    title: "東方流年順風 × 西方土星回歸",
    schoolAName: "八字紫微（流年）",
    schoolBName: "西洋星盤（土星回歸）",
    schoolAVoice: "流年喜用，外部機會順。",
    schoolBVoice: "土星回歸要求結構重整與責任升級。",
    whyTheyDisagree: "東方看機會，西看人生階段功課。",
    realLifeFeeling: "機會來了，同時被要求長大。",
    arbitrationRule: "接機會、補結構，雙線並行。",
    dualTrackAction: "把新機會做成制度與長期資產。",
    shortTermOwner: "土星回歸（結構重整）",
    longTermOwner: "東方流年（機會把握）",
  },
  CROSS_TAROT_POSITIVE_VS_BAZI_GUARD_YEAR: {
    id: "CROSS_TAROT_POSITIVE_VS_BAZI_GUARD_YEAR",
    category: "東西跨脈衝突",
    title: "塔羅牌面積極 × 八字守成年",
    schoolAName: "偉特塔羅（當下牌陣）",
    schoolBName: "子平八字（流年）",
    schoolAVoice: "牌面指向行動與突破。",
    schoolBVoice: "流年宜守，忌大額重押。",
    whyTheyDisagree: "塔羅看當下心念，八字看年份節奏。",
    realLifeFeeling: "心很想衝，年份卻提醒收斂。",
    arbitrationRule: "小規模試行，驗證後再加碼。",
    dualTrackAction: "先做低成本版本，數據說話再擴大。",
    shortTermOwner: "八字流年（規模）",
    longTermOwner: "塔羅（方向）",
  },
  CROSS_ICHING_CHANGE_VS_ZIWEI_STABLE_PALACE: {
    id: "CROSS_ICHING_CHANGE_VS_ZIWEI_STABLE_PALACE",
    category: "東西跨脈衝突",
    title: "易經變卦動象 × 紫微宮位穩定",
    schoolAName: "周易（變爻）",
    schoolBName: "紫微斗數（本命宮位）",
    schoolAVoice: "變爻顯示局勢正在轉換。",
    schoolBVoice: "本命宮位結構穩定，底盤不變。",
    whyTheyDisagree: "易經看事件變化，紫微看人生結構。",
    realLifeFeeling: "眼前事在變，長期方向其實沒變。",
    arbitrationRule: "應變不換道，守住主軸。",
    dualTrackAction: "調整做法，保留目標與底線。",
    shortTermOwner: "易經變爻（應變）",
    longTermOwner: "紫微宮位（主軸）",
  },
  CROSS_RUNES_GUARD_VS_NATAL_EXPANSION: {
    id: "CROSS_RUNES_GUARD_VS_NATAL_EXPANSION",
    category: "東西跨脈衝突",
    title: "盧恩守勢符 × 星盤擴張相位",
    schoolAName: "北歐盧恩（抽石）",
    schoolBName: "西洋星盤（木星相位）",
    schoolAVoice: "符石提醒守護與等待。",
    schoolBVoice: "木星相位帶來擴張機會。",
    whyTheyDisagree: "盧恩看當下訊號，星盤看長期格局。",
    realLifeFeeling: "機會在眼前，直覺卻說先等。",
    arbitrationRule: "先查證條件，再決定進場規模。",
    dualTrackAction: "核實合約與現金流，條件齊備再進。",
    shortTermOwner: "盧恩（時點警示）",
    longTermOwner: "星盤木星（格局）",
  },
  EAST_NAME_STRONG_VS_BAZI_WEAK: {
    id: "EAST_NAME_STRONG_VS_BAZI_WEAK",
    category: "東方內部衝突",
    title: "姓名五格強 × 八字身弱",
    schoolAName: "康熙姓名（五格）",
    schoolBName: "子平八字（日主）",
    schoolAVoice: "姓名格局強，社會形象有力。",
    schoolBVoice: "日主偏弱，需要借力與休息。",
    whyTheyDisagree: "姓名看外顯標籤，八字看內在電池。",
    realLifeFeeling: "外人覺得你很強，自己卻容易累。",
    arbitrationRule: "形象續用，節奏降載。",
    dualTrackAction: "把強勢形象用在關鍵場合，日常保留恢復。",
    shortTermOwner: "八字身弱（精力）",
    longTermOwner: "姓名五格（形象）",
  },
  WEST_NATAL_FIRE_VS_VEDIC_EARTH: {
    id: "WEST_NATAL_FIRE_VS_VEDIC_EARTH",
    category: "西方內部衝突",
    title: "西洋火象強 × 吠陀土象穩",
    schoolAName: "西洋星盤（元素）",
    schoolBName: "印度吠陀（月宿）",
    schoolAVoice: "火象強，行動與熱情旺。",
    schoolBVoice: "月宿偏土，重視穩定與累積。",
    whyTheyDisagree: "西洋看表達，吠陀看心智底色。",
    realLifeFeeling: "外表熱情，內心其實求穩。",
    arbitrationRule: "熱情開場，制度收尾。",
    dualTrackAction: "新計畫先試行，穩定後制度化。",
    shortTermOwner: "吠陀月宿（底盤）",
    longTermOwner: "西洋火象（啟動）",
  },
  CROSS_FENGSHUI_GOOD_VS_TIMING_BAD_DAY: {
    id: "CROSS_FENGSHUI_GOOD_VS_TIMING_BAD_DAY",
    category: "東西跨脈衝突",
    title: "風水方位佳 × 擇吉日課差",
    schoolAName: "玄空風水（方位）",
    schoolBName: "黃曆擇吉（日課）",
    schoolAVoice: "方位氣場佳，適合佈局。",
    schoolBVoice: "當日日課不利啟動。",
    whyTheyDisagree: "風水看空間，擇吉看時間。",
    realLifeFeeling: "地方對了，日子不對。",
    arbitrationRule: "先佈局、後啟動，分兩步。",
    dualTrackAction: "先整理空間，選好日再正式啟用。",
    shortTermOwner: "擇吉（時點）",
    longTermOwner: "風水（空間）",
  },
  EAST_ZIWEI_HUALU_CAREER_VS_BAZI_WEALTH_LEAK: {
    id: "EAST_ZIWEI_HUALU_CAREER_VS_BAZI_WEALTH_LEAK",
    category: "東方內部衝突",
    title: "紫微官祿化祿 × 八字財星受制",
    schoolAName: "紫微斗數（官祿化祿）",
    schoolBName: "子平八字（財星）",
    schoolAVoice: "事業資源與名聲進帳順。",
    schoolBVoice: "財星受制，留存與變現卡關。",
    whyTheyDisagree: "紫微看事業場，八字看財的流向。",
    realLifeFeeling: "工作機會多，錢卻留不住。",
    arbitrationRule: "事業衝刺，財務分帳。",
    dualTrackAction: "收入自動分帳，投資延後決策。",
    shortTermOwner: "八字財星（留存）",
    longTermOwner: "紫微官祿（事業）",
  },
  CROSS_COMPAT_HIGH_VS_TIMING_LOW: {
    id: "CROSS_COMPAT_HIGH_VS_TIMING_LOW",
    category: "東西跨脈衝突",
    title: "合盤契合高 × 當下時機低",
    schoolAName: "雙人合盤（契合）",
    schoolBName: "擇吉流年（時機）",
    schoolAVoice: "兩人底盤契合，互補性高。",
    schoolBVoice: "當下時機不利重大承諾。",
    whyTheyDisagree: "合盤看關係底盤，時機看事件窗口。",
    realLifeFeeling: "人對了，時間還沒到。",
    arbitrationRule: "經營關係，延後重大承諾。",
    dualTrackAction: "先累積共同經驗，好窗口再拍板。",
    shortTermOwner: "時機（窗口）",
    longTermOwner: "合盤（底盤）",
  },
};

/** 共識模板（第三期補齊 10 組）：多系統同向時的策展句。 */
export const CONSENSUS_TEMPLATES: readonly string[] = ["兩邊同向時，把力氣集中在一條主線，順風更要留緩衝。", "共識出現代表雜訊低，適合把決定寫成制度。", "東西同頻的年份，先完成代表作再開新局。", "多系統一致看多時，仍要設定停損與現金底線。", "共識是窗口，不是保證；進場規模照計畫。", "兩派同聲時，溝通成本最低，適合談長期合作。", "同向訊號連續出現，代表節奏已對齊，可加速。", "共識期最適合累積信用與作品，複利在此發生。", "一致看守時，先修復底盤，不必硬找機會。", "共識與體感一致時，相信節奏，減少反覆占問。"];

/** 互補模板（第三期補齊 10 組）：不同視角分工時的策展句。 */
export const COMPLEMENT_TEMPLATES: readonly string[] = ["一邊看時機、一邊看體感，互補使用最完整。", "東方定方向，西方定步調，分工不打架。", "格局給舞台，調候給溫度，兩者都要顧。", "牌面看心念，命盤看節奏，合起來下決定。", "空間對了再等時間，風水與擇吉互補。", "姓名是標籤，八字是電池，外顯與內在分開經營。", "星盤看天賦， 人類圖看決策方式，互補不重疊。", "六爻看成敗，梅花看成本，兩問合一更準。", "合盤看底盤，流年看窗口，人與時分開判斷。", "盧恩提醒當下，星盤指向長線，短長互補。"];
