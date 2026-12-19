/**
 * GENSHU · 玄樞 — Human Design Comprehensive Encyclopedia DB
 *
 * Canonical Traditional Chinese reference for:
 * - 5 Energy Types (生產者 / 顯示生產者 / 投射者 / 顯示者 / 反映者)
 * - 7 Inner Authorities (情緒 / 薦骨 / 直覺 / 意志力 / 自我投射 / 環境心智 / 月亮週期)
 * - 5 Definitions (單一定義 / 二分人 / 三分人 / 四分人 / 無定義)
 * - 6 Profile Lines (1爻～6爻)
 *
 * Strictly Zero-Emoji editorial policy.
 */

import type { HumanDesignResult } from "@/lib/types";

export type HDTypeKey = HumanDesignResult["type"];

export interface HDTypeGuideItem {
  type: HDTypeKey;
  typeEn: string;
  populationShare: string;
  archetypeTitle: string;
  auraType: string;
  auraMechanics: string;
  strategy: string;
  strategyAction: string;
  signature: string;
  notSelf: string;
  energyPattern: string;
  careerStrengths: string;
  relationshipTip: string;
  howToWorkWithThem: string;
  sleepAndRestGuide: string;
}

export const HD_TYPE_GUIDES: readonly HDTypeGuideItem[] = [
  {
    type: "生產者",
    typeEn: "Generator",
    populationShare: "約 37%",
    archetypeTitle: "世界建造者・穩定續航引擎",
    auraType: "開放且包覆型氣場（Open & Enveloping）",
    auraMechanics:
      "你的氣場像溫暖而有磁性的懷抱，天然會把適合的人、事、機會吸引到面前，完全不需要硬去追逐或強行開路。",
    strategy: "等待回應（Wait to Respond）",
    strategyAction:
      "先讓外界丟出具體選項、問題或畫面，再聽腹部薦骨的瞬間反應（嗯哼＝想做／唔唔＝不想）。別在腦袋空想時硬逼自己發起計畫。",
    signature: "滿足（Satisfaction）",
    notSelf: "挫敗（Frustration）",
    energyPattern:
      "擁有已定義的薦骨中心，是天生的長跑型永動機。只要投入真正點燃熱情的事，就能一層一層把專業磨到極致；但若硬做不喜歡的事，電力會瞬間被掏空並陷入悶煩。",
    careerStrengths:
      "極度適合深耕專業、打造系統、長期專案推進與匠人級累積。比起跳躍式多工，按部就班把一件事做到登峰造極最能帶來成就感與高回報。",
    relationshipTip:
      "在感情中你重視真實的身體與情感共鳴。伴侶問你「是非題／二選一」比開放式問句（例如「你想吃什麼？」）更能讓你快速給出真心答案。",
    howToWorkWithThem:
      "與生產者合作時，請提供具體選項並用是非題確認意願；只要他們薦骨說「好」，就放手讓他們按節奏深耕，別頻繁打斷或強塞他們無感的雜務。",
    sleepAndRestGuide:
      "每天必須把當天的薦骨電量「用到舒服的微累」再上床，躺下才能秒睡。如果白天沒做有熱情的事，晚上反而容易身體亢奮睡不著。",
  },
  {
    type: "顯示生產者",
    typeEn: "Manifesting Generator",
    populationShare: "約 33%",
    archetypeTitle: "高速斜槓變革者・效率捷徑王",
    auraType: "開放包覆且高速動能氣場（Open, Enveloping & Fast-Moving）",
    auraMechanics:
      "同時兼具生產者的磁力吸引與動力直連喉嚨的高速顯化力，氣場活躍有感染力，天生擅長把多個點子快速串成成品。",
    strategy: "等待回應，行動前先告知（Respond, then Inform）",
    strategyAction:
      "第一拍先聽薦骨真實回應，確認有火花後就大膽起跑；因為你推進速度極快，起跑與轉向前記得順口告知受影響的人，能省去八成人際摩擦。",
    signature: "滿足與平靜（Satisfaction & Peace）",
    notSelf: "挫敗與憤怒（Frustration & Anger）",
    energyPattern:
      "你是多線並行的非線性引擎，跳步驟、同時開兩三個專案、做到一半發現更好捷徑直接轉彎，對你來說完全正常，不是三分鐘熱度。",
    careerStrengths:
      "最適合跨界整合、斜槓創業、快速試錯與流程優化。能以別人一半的時間跑出 80 分原型，再交給團隊或自己微調補齊漏掉的小步驟。",
    relationshipTip:
      "你節奏快、興趣廣，需要能欣賞你多元面貌且不把你鎖在單一框架裡的伴侶；換軌道前先說一聲，能讓對方感到被尊重與安心。",
    howToWorkWithThem:
      "別要求顯示生產者只能專注做單一重複工作，也別為他們設太多繁瑣審批流程。給他們目標與彈性空間，他們會自己找到最快路徑交卷。",
    sleepAndRestGuide:
      "和純生產者一樣需要適度釋放體力與腦力電量再入睡，但睡前一小時記得先收起未完的新靈感，寫在紙上再躺平以免大腦持續高速運轉。",
  },
  {
    type: "投射者",
    typeEn: "Projector",
    populationShare: "約 20%",
    archetypeTitle: "高維領航導師・系統洞察顧問",
    auraType: "專注且具穿透力的氣場（Focused & Absorbing）",
    auraMechanics:
      "你的氣場像高解析度探照燈，能直接看透他人的核心盲點與系統瓶頸。但也因為穿透力強，沒被邀請就給建議時，對方容易本能防衛。",
    strategy: "等待邀請（Wait for the Invitation）",
    strategyAction:
      "只針對人生大事（職涯合作、伴侶關係、搬遷、重要指導）等待真正「看見你價值」的邀請；日常小事則照自己喜好自在生活、持續精進專業即可。",
    signature: "成功（Success）",
    notSelf: "苦澀（Bitterness）",
    energyPattern:
      "薦骨中心空白，你天生不是來拼工時與體力消耗戰的，而是靠「精準度、洞察力與系統槓桿」取勝。每天高專注輸出 3–5 小時往往就能抵別人一整天。",
    careerStrengths:
      "天生是頂級顧問、策略師、管理者、教練、架構師與分析師。最擅長看懂人與系統如何運作，並用一句點破核心的提問替團隊省下大量彎路。",
    relationshipTip:
      "你最渴望的是「被真正看見與認可」。不要為了討好而勉強配合他人的高強度節奏，選一個欣賞你獨特視野、願意聽你說話的伴侶最幸福。",
    howToWorkWithThem:
      "與投射者共事時，請主動邀請他們發表見解並具體肯定他們的洞察；給他們彈性工時與成果導向的舞台，別用打卡時數衡量他們的貢獻。",
    sleepAndRestGuide:
      "務必在「真正累垮之前」就先躺下放鬆！建議睡前 30–60 分鐘獨處滑手機或看書，把白天吸收到的他人薦骨能量完全排出後再自然入睡。",
  },
  {
    type: "顯示者",
    typeEn: "Manifestor",
    populationShare: "約 9%",
    archetypeTitle: "天選開創先鋒・點火啟動者",
    auraType: "封閉且具衝擊力的氣場（Closed & Repelling）",
    auraMechanics:
      "你的氣場自帶防護罩與王者距離感，並非冷漠，而是保護你不受外界雜訊干擾、能獨立從零點火。這也讓周圍的人常猜不透你下一步要做什麼。",
    strategy: "行動前告知（Inform Before Acting）",
    strategyAction:
      "「告知」不是請求批准，而是禮貌通知受影響的人你要起飛了。只要提前說一聲，原本擋路的阻力與控制慾就會神奇地讓開。",
    signature: "平靜（Peace）",
    notSelf: "憤怒（Anger）",
    energyPattern:
      "屬於「脈衝爆發 × 深度休眠」的波浪型電力，而非穩定長跑。靈感衝動來襲時可短時間掀起巨浪，衝完後必須理直氣壯地徹底放空充電。",
    careerStrengths:
      "最適合從 0 到 1 的開創、品牌發起、獨立決策、高階領導或自由接案。你負責點燃火種與定方向，後續繁瑣維運最適合交給生產者或團隊承接。",
    relationshipTip:
      "最怕被管束、盤問行蹤或微管理。主動報備你的動向反而能換來最大自由；選一個給予彼此高度獨立空間的伴侶最長久。",
    howToWorkWithThem:
      "千萬別微管理顯示者或下達死板指令！對他們清楚說出願景與邊界後就放手信任，並建立「你決定了順口知會我一聲」的對等默契。",
    sleepAndRestGuide:
      "同樣沒有穩定薦骨續航，需要獨立且不受干擾的睡眠空間，趁還沒徹底耗盡前就上床靜躺，讓緊繃的開創衝動慢慢沉降。",
  },
  {
    type: "反映者",
    typeEn: "Reflector",
    populationShare: "約 1%",
    archetypeTitle: "月相時代明鏡・群體氣場鑑識官",
    auraType: "取樣且具保護彈性的氣場（Resistant & Sampling）",
    auraMechanics:
      "九大能量中心全數空白，你的氣場會像水銀般輕觸並取樣環境，如實映照出一個空間、團隊或城市是否健康——你是天生的群體品質晴雨表。",
    strategy: "等待一個月亮週期（Wait a Lunar Cycle · 約 28.5 天）",
    strategyAction:
      "遇到重大人生決策（工作、搬家、重大合作）時，給自己約四週時間，在月亮走完 64 閘門的過程中跟信任的朋友多聊幾次，答案會自然沉澱清晰。",
    signature: "驚喜（Surprise）",
    notSelf: "失望（Disappointment）",
    energyPattern:
      "你的狀態高度取決於「身處哪裡、跟誰在一起」。待在對的空間會覺得妙趣橫生、靈感不斷；待在不對的環境則會迅速疲憊且感到空虛。",
    careerStrengths:
      "極具客觀鑑識力與趨勢感知，適合擔任組織顧問、文化觀察者、評審、體驗設計或獨立策展人。一眼就能察覺團隊哪裡不對勁。",
    relationshipTip:
      "不要把別人的情緒或低潮當成自己的問題。你的伴侶與居住環境對你的影響極大，選一個情緒穩定、空間清爽自在的生活圈是頭等大事。",
    howToWorkWithThem:
      "切忌催促反映者當場拍板重大決定！多給他們時間與開放討論的空間，並重視他們對團隊氣氛與產品細節的直白回饋——那往往是最客觀的預警。",
    sleepAndRestGuide:
      "強烈建議擁有專屬獨睡空間或睡前獨處儀式，清空白天從環境吸收的各種氣場殘留，才能恢復晶瑩剔透的身心節奏。",
  },
];

export interface HDAuthorityGuideItem {
  id: string;
  name: string;
  en: string;
  matchKeywords: readonly string[];
  centerLabel: string;
  decisionTempo: string;
  howItFeels: string;
  practicalRule: string;
  commonTrap: string;
}

export const HD_AUTHORITY_GUIDES: readonly HDAuthorityGuideItem[] = [
  {
    id: "emotional",
    name: "情緒權威",
    en: "Emotional / Solar Plexus",
    matchKeywords: ["情緒權威"],
    centerLabel: "情緒中心（約 50% 人口）",
    decisionTempo: "慢半拍・跨越情緒波峰與波谷",
    howItFeels: "當下極度興奮或低落時看到的都只是片面；等睡一覺、甚至隔兩三天心情平復後，內心會浮現一種安靜篤定的清明感。",
    practicalRule: "口訣「當下沒有真相」：重大決定永遠給自己至少 24–72 小時冷靜期，經歷高低起伏後仍想做的，才是真答案。",
    commonTrap: "在情緒最高點衝動答應過度承諾，或在低潮時一時氣憤把原本不錯的機會全盤推翻。",
  },
  {
    id: "sacral",
    name: "薦骨權威",
    en: "Sacral Authority",
    matchKeywords: ["薦骨權威"],
    centerLabel: "薦骨中心（純生產者／顯生專屬）",
    decisionTempo: "當下即時・身體第一秒本能回應",
    howItFeels: "肚臍下方會瞬間湧起一股往前傾、亮起來的「嗯哼！」動能，或是身體微微後縮、提不起勁的「唔唔」阻力。",
    practicalRule: "請身邊的人或自己用「具體是非題」發問，相信身體發出的第一聲回應，不要讓頭腦在三秒後出來找藉口推翻。",
    commonTrap: "用「應該、划算、別人說好」的理智說服自己硬接下薦骨明明說不要的任務。",
  },
  {
    id: "splenic",
    name: "直覺權威",
    en: "Splenic Authority",
    matchKeywords: ["直覺權威"],
    centerLabel: "直覺中心（當下生存雷達）",
    decisionTempo: "極速一閃而過・只響一次",
    howItFeels: "像一道非常安靜卻精準的瞬間閃念，或突然冒出的「這個人／這件事不對勁／就是它了」的身體警覺或安心感。",
    practicalRule: "直覺聲音很輕且不會重複放送，請練習在安靜、專注當下的狀態捕捉第一念，不必等情緒醞釀。",
    commonTrap: "因為直覺說不出邏輯理由就忽略它，事後才懊悔「我第一眼其實就覺得怪怪的」。",
  },
  {
    id: "ego",
    name: "意志力權威",
    en: "Ego / Heart Authority",
    matchKeywords: ["意志力"],
    centerLabel: "意志力中心（極少數・核心渴望）",
    decisionTempo: "直接爽快・誠實面對「我到底想不想要」",
    howItFeels: "胸口對這件事有明確的「我想要、我願意投入、這對我有實質價值」的篤定感與承諾力。",
    practicalRule: "大膽把「我要不要、對我有沒有益處」放在第一位，不為迎合他人勉強答應，只對真心想要的目標全力以赴。",
    commonTrap: "被道德綁架或為了看起來大方無私，答應了心裡根本不想承擔的承諾，最後反而耗竭失衡。",
  },
  {
    id: "self-projected",
    name: "自我投射權威",
    en: "Self-Projected Authority",
    matchKeywords: ["自我投射"],
    centerLabel: "G 中心直連喉嚨（投射者專屬）",
    decisionTempo: "說出口聽見自己的聲音",
    howItFeels: "在心裡默想容易鬼打牆，但只要對著信任的朋友自在地「講出來」，你會從自己語氣的真實度與共鳴感瞬間聽出答案。",
    practicalRule: "找 1–2 位不會急著給你建議、只負責當聆聽鏡子的朋友，把選項大聲說出來，聽聽哪句話最像真正的你。",
    commonTrap: "自己悶在房間用頭腦分析利弊清單，或者聽從別人的意見蓋過了自己說出口的真心。",
  },
  {
    id: "mental",
    name: "環境／心智權威",
    en: "Mental / Environmental Authority",
    matchKeywords: ["環境", "無內在權威"],
    centerLabel: "頭腦／邏輯／喉嚨（心智投射者專屬）",
    decisionTempo: "透過對的空間與對話校準",
    howItFeels: "你的清晰感高度依賴身處的實體空間是否讓你放鬆自在，以及把想法攤開和不同信任對象聊過之後的總體明朗度。",
    practicalRule: "做大決定前先換個讓你身心舒展的咖啡館或安靜空間，找幾位可信的朋友當共鳴板聊聊，但不必照單全收他們的意見。",
    commonTrap: "在壓抑吵雜的環境中逼自己立刻做決定，或陷入純腦內焦慮循環無法自拔。",
  },
  {
    id: "lunar",
    name: "月亮週期權威",
    en: "Lunar Authority",
    matchKeywords: ["月亮週期"],
    centerLabel: "九中心全開放（反映者專屬）",
    decisionTempo: "約 28.5 天完整月亮週期",
    howItFeels: "隨著月亮每天經過不同閘門，你會從各種不同視角體驗這件事；走完一圈後，原本搖擺的感受會自然聚焦為清晰的去留。",
    practicalRule: "重大選擇給自己四週緩衝，每週在不同環境與朋友聊一次，記錄感受變化，時間到了自然就知道答案。",
    commonTrap: "被外界的限時優惠、他人催促或當下借來的別人的興奮感推著倉促簽約。",
  },
];

export interface HDDefinitionGuideItem {
  id: HumanDesignResult["definition"];
  name: string;
  en: string;
  share: string;
  processingStyle: string;
  relationshipPattern: string;
  practicalTip: string;
}

export const HD_DEFINITION_GUIDES: readonly HDDefinitionGuideItem[] = [
  {
    id: "單一定義",
    name: "單一定義",
    en: "Single Definition",
    share: "約 41%",
    processingStyle: "所有已定義能量中心連成單一無斷層迴路，資訊消化與決策自給自足，推進節奏一致且獨立。",
    relationshipPattern: "在關係中相對獨立，不需要靠別人補齊內在能量拼圖，合拍時彼此輕鬆自在。",
    practicalTip: "記得多留意身邊二分／三分夥伴需要較長的消化緩衝，別誤以為他們反應慢就是沒意願。",
  },
  {
    id: "二分人",
    name: "二分人",
    en: "Split Definition",
    share: "約 46%",
    processingStyle: "體內有兩座獨立能量島嶼，常覺得內在有兩種聲音或需要靠外界／他人觸發「橋接閘門」把兩邊串起來。",
    relationshipPattern: "天然容易被能接通自己「橋接閘門」的人吸引，在合作與親密關係中格外重視互補與連結感。",
    practicalTip: "卡關時別只關在家裡硬想，去咖啡館走走或找人聊五分鐘，流動的環境氣場常會瞬間幫你打通盲點。",
  },
  {
    id: "三分人",
    name: "三分人",
    en: "Triple Split Definition",
    share: "約 11%",
    processingStyle: "體內有三座各自運作的能量島，處理複雜資訊時需要比常人更多元的刺激與觀察角度，絕不能被單一觀點綁死。",
    relationshipPattern: "適合擁有多元朋友圈與不同生活圈子，不需要把所有期待都壓在同一個人身上。",
    practicalTip: "遇到大決定時多去幾個不同公共空間晃晃（書店、市集、公園），讓多元氣場自然幫你串接靈感。",
  },
  {
    id: "四分人",
    name: "四分人",
    en: "Quadruple Split Definition",
    share: "約 0.6%",
    processingStyle: "極罕見的四座獨立能量島，思考與吸收資訊極有份量且自成體系，需要充裕時間讓四組能量各自消化到位。",
    relationshipPattern: "非常需要固定且信任的深度小圈子，不適合走馬看花的表淺社交。",
    practicalTip: "絕對不要逼自己趕鴨子上架做即時決定，給自己多一點時間沉澱，你的結論往往比多數人更全面深邃。",
  },
  {
    id: "無定義",
    name: "無定義",
    en: "No Definition",
    share: "約 1.4%",
    processingStyle: "反映者專屬格局，九大中心全數開放，能量隨每日行星過境與所處空間即時流動變化。",
    relationshipPattern: "就像一面清澈的鏡子，身旁的人開心健康，你就會綻放光彩；環境有毒，你會第一個有感。",
    practicalTip: "把「挑選對的空間與對的同行者」視為人生最高優先級，環境對了，一切都會順理成章。",
  },
];

export interface HDLineGuideItem {
  line: number;
  title: string;
  en: string;
  coreDrive: string;
  consciousRole: string;
  unconsciousRole: string;
  growthKey: string;
}

export const HD_LINE_GUIDES: readonly HDLineGuideItem[] = [
  {
    line: 1,
    title: "1 爻・探究者",
    en: "Investigator",
    coreDrive: "安全感來自「把底層原理徹底搞懂」，是天生的研究型基石與權威專家。",
    consciousRole: "作為前爻（意識）：你清楚知道自己愛查資料、愛挖根源，沒做好功課前絕不輕易出手。",
    unconsciousRole: "作為後爻（潛意識）：身體本能會默默把你推向深耕專業與建立穩固基礎，旁人眼裡你特別可靠踏實。",
    growthKey: "接受「永遠查不完所有資料」，當底盤已夠穩固時，勇敢把研究成果帶進真實世界。",
  },
  {
    line: 2,
    title: "2 爻・隱士",
    en: "Hermit",
    coreDrive: "天生自帶渾然天成的才華，卻需要大量不被打擾的獨處時間，才能讓天賦自然發酵。",
    consciousRole: "作為前爻（意識）：你很需要私人小天地與留白時光，最討厭被無意義社交打斷節奏。",
    unconsciousRole: "作為後爻（潛意識）：你自己常覺得沒什麼大不了的小技能，在別人眼裡卻閃閃發光，常會被熟人點名召喚。",
    growthKey: "學會辨識「真正懂你的召喚」與「消耗你的打擾」，保留獨處充電池同時回應對的舞台。",
  },
  {
    line: 3,
    title: "3 爻・烈士／實驗家",
    en: "Martyr / Experimenter",
    coreDrive: "透過親身試錯、碰撞與迭代來驗證真理——你發現「什麼行不通」的經驗正是世上最值錢的避坑指南。",
    consciousRole: "作為前爻（意識）：敢衝敢試、不怕推倒重來，擅長在混亂實戰中快速調整出最務實的解法。",
    unconsciousRole: "作為後爻（潛意識）：人生常會安排意料之外的轉折與實戰測試，讓你不知不覺練就一身超強抗壓與適應力。",
    growthKey: "把每一次失敗重新定義為「收集到一筆有效實驗數據」，別因追求完美而責怪自己。",
  },
  {
    line: 4,
    title: "4 爻・機會主義者／連結者",
    en: "Opportunist",
    coreDrive: "人生最好的資源、合作與緣分，幾乎全都來自「長期經營的信任人脈圈」而非陌生開發。",
    consciousRole: "作為前爻（意識）：重視友誼、口碑與圈層歸屬，擅長把好東西、好人脈彼此串聯起來。",
    unconsciousRole: "作為後爻（潛意識）：自帶溫和親切的熟人磁場，關鍵時刻總有老朋友或舊同事主動遞來橄欖枝。",
    growthKey: "採取「騎驢找馬」原則：在找到下一個安心落腳處前，先穩住既有基礎與核心友誼。",
  },
  {
    line: 5,
    title: "5 爻・異端者／解題專家",
    en: "Heretic",
    coreDrive: "天生自帶「救火隊長與實務解決方案專家」光環，容易獲得陌生大眾的信任與高期待。",
    consciousRole: "作為前爻（意識）：擅長提出打破常規、可規模化的實戰解法，一言九鼎具公眾影響力。",
    unconsciousRole: "作為後爻（潛意識）：常在還沒開口前就被眾人投射「你一定能幫我們搞定這件事」的期待。",
    growthKey: "只承接「你真的能解決、且條件清楚」的委託；事先講清邊界就能避免不切實際的投射反噬。",
  },
  {
    line: 6,
    title: "6 爻・人生典範",
    en: "Role Model",
    coreDrive: "擁有獨特的人生三階段演化（30 歲前試錯探索 → 30–50 歲上屋頂客觀沉澱 → 50 歲後下屋頂成為典範）。",
    consciousRole: "作為前爻（意識）：內心對真理、品質與理想高度有極高標準，常能跳脫局部看見長遠大局。",
    unconsciousRole: "作為後爻（潛意識）：隨著閱歷沉澱，你不需要說教，光是活出真實穩健的自己就能自然成為他人的燈塔。",
    growthKey: "尊重自己不同年齡段的節奏——年輕時放心體驗碰撞，中年安心沉澱視野，不必急著一步到位。",
  },
];

export function matchAuthorityGuideId(authorityStr: string): string {
  for (const item of HD_AUTHORITY_GUIDES) {
    if (item.matchKeywords.some((kw) => authorityStr.includes(kw))) {
      return item.id;
    }
  }
  return "emotional";
}
