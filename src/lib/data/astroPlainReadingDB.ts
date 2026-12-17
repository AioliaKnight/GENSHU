/**
 * Plain-Language Western Astrology Reading Bank (Zero-Emoji, CIS v6.2 Editorial Voice)
 *
 * Provides rich, diverse, everyday-language Traditional Chinese explanations for:
 * - 10 Planets + True North Node (what it governs, daily-life scenes, practical tips)
 * - 12 Houses (everyday arena + self-reflection question)
 * - 5 Major Aspects (plain-language geometry intuition)
 * - Deterministic per-chart/per-planet varied reading synthesizer (avoids repetitive copy)
 */

import type { NatalAspect, NatalPlanetPosition } from "@/lib/types";
import type { PlanetDignityReport } from "@/lib/engines/astroDeepAnalysisEngine";

export interface PlanetPlainVoice {
  /** Everyday-language role in 1 short sentence */
  roleZh: string;
  /** Where this planet shows up concretely in daily life */
  dailyScenes: readonly [string, string];
  /** Practical micro-adjustment tips */
  growthTips: readonly [string, string];
  /** Extra plain-language note when planet is retrograde (℞) */
  retroNote: string;
}

export const PLANET_PLAIN_VOICE: Record<string, PlanetPlainVoice> = {
  Sun: {
    roleZh: "你這輩子最想活出的樣子，也是每天幫你充電的核心引擎。",
    dailyScenes: [
      "當你決定一件大事、挑選工作方向，或渴望被真心看見與尊重時，主導的就是太陽。",
      "每當你需要說出「這就是我」的立場，或在團隊裡扛起核心位置時，太陽的能量就會亮起來。",
    ],
    growthTips: [
      "定期留一點時間做純粹讓自己有成就感的事，別把所有熱量都耗在迎合別人的期待上。",
      "把力氣放在真正能代表你價值的少數戰場，少做分散注意力的表面功夫。",
    ],
    retroNote: "太陽永不逆行，始終代表你最直白、最難掩飾的生命光芒。",
  },
  Moon: {
    roleZh: "你關上門、卸下武裝後的真實情緒，以及讓你感到安心的最低條件。",
    dailyScenes: [
      "累到不想講話、突然委屈、或是挑伴侶與居住環境時，第一直覺其實都是月亮在說話。",
      "面對突發狀況或親近關係的摩擦，你下意識退一步還是迎上去，都寫在月亮裡。",
    ],
    growthTips: [
      "情緒上來時先辨認「我是真的生氣，還是只是累了或沒安全感」，再決定怎麼回應。",
      "幫自己建立固定的充電儀式（好好吃一頓、獨處半小時、整理房間），比硬撐有效得多。",
    ],
    retroNote: "月亮永不逆行，反映你最直接、最貼近本能的情緒波動。",
  },
  Mercury: {
    roleZh: "你大腦處理資訊的速度、講話的節奏，以及把想法寫出來或說服別人的方式。",
    dailyScenes: [
      "開會報告、回訊息、寫企劃、學新工具，甚至你跟朋友吐槽時的邏輯轉彎，全由水星負責。",
      "決定怎麼查資料、如何比較選項，以及吵架時會講道理還是直接冷處理，都是水星的風格。",
    ],
    growthTips: [
      "重要溝通寫完先放十分鐘再寄出，能過濾掉一大半語氣過急或漏看細節的誤會。",
      "想不清楚時別只在腦裡繞圈，拿一張紙列成三點，思緒立刻會安靜下來。",
    ],
    retroNote: "本命水星逆行代表你習慣先在腦內多轉一圈再開口，初看可能慢半拍，但往往想得比別人深、覆盤能力極強。",
  },
  Venus: {
    roleZh: "你覺得什麼好看、什麼關係舒服，以及什麼東西讓你心甘情願花時間與金錢。",
    dailyScenes: [
      "選衣服配色、挑咖啡廳、經營曖昧與親密關係，還有你怎麼跟合作夥伴維持好感，都是金星。",
      "你會被哪一類人吸引、如何表達喜歡，以及賺錢之後喜歡怎麼犒賞自己，全看這裡。",
    ],
    growthTips: [
      "談感情或合作時，先確認彼此的舒適邊界，別為了維持表面和氣而委屈吞下不合理條件。",
      "定期整理身邊的視覺環境與人際圈，把力氣留給讓你覺得「相處起來很輕鬆」的人事物。",
    ],
    retroNote: "本命金星逆行表示你的審美與感情標準很獨特，不愛隨波逐流；確定要愛誰或買什麼前通常會評估很久。",
  },
  Mars: {
    roleZh: "你被點燃後的行動力、爭取想要的魄力，以及生氣或遇阻力時的反擊方式。",
    dailyScenes: [
      "決定立刻動手做一件事、面對Deadline衝刺、談條件不退讓，或運動競技時的爆發力，都是火星。",
      "被人踩到底線那一秒，你會直接攤牌、默默記帳，還是轉成效率把對方比下去，也看火星。",
    ],
    growthTips: [
      "火氣還沒退時先動身體（快走、重訓、深呼吸）再做決定，能把衝動能量轉成推進力。",
      "把火星當成開局的點火器，啟動後記得交棒給計劃與紀律，才不會三分鐘熱度。",
    ],
    retroNote: "本命火星逆行的人通常不愛正面硬碰硬，怒氣與野心比較往內收；一旦想通了要行動，爆發後的持久度反而驚人。",
  },
  Jupiter: {
    roleZh: "你天生容易遇到好機會的方向，以及讓你越做越有自信、願意放大格局的領域。",
    dailyScenes: [
      "出國學習、跨界合作、遇到拉你一把的貴人，或某個你一學就通的領域，通常都連著木星。",
      "面對未知未來時，你是偏樂觀敢押注，還是喜歡先留安全邊際，也反映木星的節奏。",
    ],
    growthTips: [
      "好運最怕過度擴張，答應新機會之前先盤點手上時間與資源，留出兩成緩衝更長久。",
      "把你天生覺得「這有什麼難」的經驗整理出來分享，往往就是最容易吸引貴人的亮點。",
    ],
    retroNote: "本命木星逆行代表你的貴人運與幸運感多半「先內化、後爆發」，靠自己反覆消化建立的信念比盲目追風口更穩。",
  },
  Saturn: {
    roleZh: "你人生必須親手練紮實的基本功，也是前期感覺壓力大、後期變成最強靠山的地方。",
    dailyScenes: [
      "凡是讓你覺得「怎麼這件事特別難、總要花雙倍力氣」的領域，幾乎都住著土星。",
      "它考驗你願不願意守住承諾、扛下責任、熬過沒掌聲的累積期，換取別人拿不走的專業底盤。",
    ],
    growthTips: [
      "面對土星課題別追求一次滿分，拆成每天能完成的一小步，時間複利會替你證明實力。",
      "分清楚「對自己負責」和「過度自責」的差別，適當給自己一點喘息空間才能走得遠。",
    ],
    retroNote: "本命土星逆行的人通常內心有一套極嚴格的自我標準，外界還沒要求你，你早就先給自己壓力了；學會放寬完美主義會輕鬆很多。",
  },
  Uranus: {
    roleZh: "你不肯乖乖照劇本走的那一面，也是突發靈感、突破框架與快速變革的觸發點。",
    dailyScenes: [
      "突然受夠一成不變的工作或關係、對新科技或冷門領域特別敏感，就是天王星在通電。",
      "每當環境僵化太久，你的星盤總會在此處提醒你：換條路走，反而更有生命力。",
    ],
    growthTips: [
      "想打破現狀前，先把最核心的生活底盤顧好，這樣創新是升級而不是掀桌重來。",
      "別怕自己的點子太前衛，先用低成本的小實驗驗證給別人看，大家自然會跟上。",
    ],
    retroNote: "本命天王星逆行代表你的叛逆與創意多半藏在思考裡，外表可能溫和守禮，腦袋其實早就跳出框架好幾步。",
  },
  Neptune: {
    roleZh: "你的想像力、藝術直覺與同理心，同時也是容易看錯濾鏡或界線變模糊的地方。",
    dailyScenes: [
      "聽音樂秒進狀態、直覺感應別人沒說出口的情緒，或對理想關係與夢想抱持浪漫濾鏡，都是海王星。",
      "在創作、療癒、品牌氛圍與共鳴力上它是天賦，但在簽約或金錢往來上則要特別防霧裡看花。",
    ],
    growthTips: [
      "做重大決定或答應金錢承諾前，找一位理性務實的朋友幫你核對白紙黑字的細節。",
      "把豐沛的感受力導入寫作、設計、音樂或助人工作，它會是最迷人的個人氣質。",
    ],
    retroNote: "本命海王星逆行讓你對真實與虛假的嗅覺更敏銳，早年可能常覺得別人看不懂你，成熟後反而能分辨哪些理想值得落實。",
  },
  Pluto: {
    roleZh: "你願意砍掉重練的狠勁、看透人性的深邃直覺，以及每次低谷後徹底翻身的韌性。",
    dailyScenes: [
      "遇到重大轉折、關係洗牌或職場權力角力時，讓你不甘心停在表面、硬是要挖到底的都是冥王星。",
      "一旦你下定決心放手某個不合適的階段，往往能長出比過去強大許多的全新版本。",
    ],
    growthTips: [
      "察覺自己開始想「緊抓控制」時，試著先鬆開一成力氣，真正屬於你的東西不會因此消失。",
      "把這股深層專注力用在需要長期研究或高門檻的專業上，少耗在猜測別人動機。",
    ],
    retroNote: "本命冥王星逆行把這股蛻變力量轉向內在，你很擅長在安靜裡完成自我重塑，旁人往往直到你變強了才發現。",
  },
  NorthNode: {
    roleZh: "你這輩子越陌生越值得勇敢練看看的新課題，代表向外成長與人生進化的方向。",
    dailyScenes: [
      "剛開始踏入北交點領域時通常會有點笨拙或心虛，但只要願意跨出去，長期回報特別明顯。",
      "當你覺得舊習慣已經讓你原地打轉時，北交點就是提醒你升級人生劇本的指北針。",
    ],
    growthTips: [
      "保留你原本就擅長的舊能力當後盾，但每次重要選擇刻意多往前跨一小步去試北交點的新方向。",
      "不用一次就做得完美，在這個位置保持好奇心與學習態度，本身就是最好的成長。",
    ],
    retroNote: "北交點多半處於逆行狀態，象徵這份人生課題需要透過回顧經驗與不斷校準方向才能走踏實。",
  },
};

export interface HousePlainArena {
  shortScene: string;
  keyQuestion: string;
}

export const HOUSE_PLAIN_ARENA: Record<number, HousePlainArena> = {
  1: { shortScene: "第一印象與個人風格", keyQuestion: "別人第一次遇見你，最直接感受到什麼氣場？" },
  2: { shortScene: "收入能力與安全感", keyQuestion: "你靠什麼賺錢、又覺得什麼最值得花錢？" },
  3: { shortScene: "溝通表達與日常學習", keyQuestion: "你怎麼把複雜想法說清楚、怎麼吸收新知？" },
  4: { shortScene: "原生家庭與心靈避風港", keyQuestion: "什麼樣的空間與歸屬感，能讓你真正放鬆？" },
  5: { shortScene: "戀愛火花與創作玩心", keyQuestion: "做什麼事情會讓你忘了時間、真心覺得好玩？" },
  6: { shortScene: "日常節奏與工作習慣", keyQuestion: "哪些流程與作息，能讓你穩定產出又不內耗？" },
  7: { shortScene: "伴侶關係與一對一合作", keyQuestion: "你如何跟另一半或合夥人分工、彼此互補？" },
  8: { shortScene: "深層信任與資源共享", keyQuestion: "面對利益重分配與親密脆弱，你如何守住界線？" },
  9: { shortScene: "遠見視野與跨界進修", keyQuestion: "什麼樣的信念或世界觀，能把你帶往更大的舞台？" },
  10: { shortScene: "社會定位與事業代表作", keyQuestion: "你希望別人長期記住你的哪項專業成就？" },
  11: { shortScene: "社群人脈與長線願景", keyQuestion: "你適合跟哪一群志同道合的人一起把事做大？" },
  12: { shortScene: "獨處沈澱與潛意識修復", keyQuestion: "當你徹底放空休息時，內心最常浮現什麼訊號？" },
};

export const ASPECT_PLAIN_GUIDE: Record<NatalAspect["type"], { shortFeel: string; tip: string }> = {
  合相: {
    shortFeel: "兩股力量綁在一起放大",
    tip: "優點疊加最明顯，但缺點也會同步被放大，學會先分開處理才不打架。",
  },
  六分相: {
    shortFeel: "順手的合作通道",
    tip: "需要你主動點一下開關就會啟動，適合拿來做資源整合與小步突破。",
  },
  三分拱: {
    shortFeel: "天生流暢的順風天賦",
    tip: "做起來很省力，唯一風險是太順而忘記刻意鍛鍊與留紀錄。",
  },
  四分刑: {
    shortFeel: "兩邊互拉產生的推進力",
    tip: "前期常覺得卡卡或內耗，一旦找到平衡點，往往是你最硬核的突破口。",
  },
  二分沖: {
    shortFeel: "天平兩端的拉鋸對話",
    tip: "常透過別人或外在環境照見自己的另一面，關鍵是兼顧而不是二選一。",
  },
};

const DIGNITY_PLAIN_BRIDGE: Record<PlanetDignityReport["statusTag"], string> = {
  入廟: "像回到自己最熟的主場，不太需要別人催就能發揮得很自然。",
  旺相: "像站上打光剛剛好的高台，這個特質特別容易被看見與放大。",
  三分: "像身處友善的盟友陣營，遇到關鍵時刻常能順勢借到助力。",
  遊走: "沒有特別主場優勢也沒有綁手綁腳，全看你怎麼搭配生活習慣去引導。",
  落陷: "像在規則陌生的環境裡練功，早期比較吃力，但練成後同理心與韌性都很強。",
  失勢: "像拿不趁手的工具解題，用傳統方法容易累，改走創意或合作路線反而更亮眼。",
};

const SIGN_ELEMENT_VIBE: Record<"火" | "土" | "風" | "水", string> = {
  火: "直接有熱度、先動再說",
  土: "務實講手感、重視結果與穩定",
  風: "重邏輯交流、擅長拉開視角看全局",
  水: "感受力細膩、重視氣氛與情感真偽",
};

export interface DynamicPlanetPlainReading {
  oneLineVerdict: string;
  dailyScene: string;
  growthTip: string;
  houseQuestion: string;
  houseScene: string;
  retroNote?: string;
}

/**
 * Deterministic synthesizer combining planet, sign, house, dignity, and retrograde state
 * so every planet inspection card reads vividly and varies naturally across charts.
 */
export function buildDynamicPlanetReading(
  planet: NatalPlanetPosition,
  dignity?: PlanetDignityReport,
  isRetro = false
): DynamicPlanetPlainReading {
  const voice = PLANET_PLAIN_VOICE[planet.key] ?? PLANET_PLAIN_VOICE.Sun;
  const houseArena = HOUSE_PLAIN_ARENA[planet.house] ?? HOUSE_PLAIN_ARENA[1];
  const elVibe = SIGN_ELEMENT_VIBE[planet.signElement] ?? "各有節奏";

  // Deterministic pick so different placements surface varied copy
  const seed = (planet.house + Math.floor(planet.degreeInSign) + planet.sign.charCodeAt(0)) % 2;
  const cleanName = planet.name.replace("℞", "");
  const cleanSign = planet.sign.replace("座", "");

  const dignityTail = dignity ? DIGNITY_PLAIN_BRIDGE[dignity.statusTag] : "";
  const oneLineVerdict = `用「${elVibe}」的${cleanSign}方式，在「${houseArena.shortScene}」（第 ${planet.house} 宮）表現${cleanName}。${dignityTail}`;

  return {
    oneLineVerdict,
    dailyScene: voice.dailyScenes[seed] ?? voice.dailyScenes[0],
    growthTip: voice.growthTips[(seed + 1) % 2] ?? voice.growthTips[0],
    houseQuestion: houseArena.keyQuestion,
    houseScene: houseArena.shortScene,
    retroNote: isRetro ? voice.retroNote : undefined,
  };
}

/**
 * Variety pools for opening phrases inside `astroDeepAnalysisEngine.ts` master commentary
 */
export const COMMENTARY_OPENERS = {
  harmony: [
    "這組相位像條已經鋪好的順風通道，平時不費力就能彼此助攻。",
    "這是你星盤裡最省力的協作線，關鍵時刻只要順著直覺走通常很流暢。",
    "這股和諧共振讓兩股能量互相加分，也是別人眼裡你很自然就做好的地方。",
  ],
  tension: [
    "這組拉鋸是全盤最真實的成長引擎，雖然前期常讓你反覆卡關。",
    "這裡藏著你最常遇到的慣性功課，看懂觸發點就能少走很多冤枉路。",
    "這道張力會逼你長出硬實力，別急著躲開，它往往也是成就感最強的來源。",
  ],
  retroSome: [
    "思考與決策前多半會先在內心校驗一輪，起步也許不急，但結論通常更經得起時間考驗。",
    "不容易被外界風向牽著走，很多關鍵領悟是在獨處回顧時才真正冒出來。",
    "天生自帶「再檢查一次」的內建雷達，前期慢半拍，後期返工率反而比別人低。",
  ],
  retroNone: [
    "想到就願意直接行動，反應俐落不拖泥帶水；只需要在重大承諾前刻意多留一步檢查。",
    "外顯推進感很強，幾乎沒有太多自我拉扯；記得在跑太快時偶爾停下來核對方向。",
    "執行節奏直接乾脆，適合開局與推進；搭配一位擅長覆盤的夥伴會更如虎添翼。",
  ],
} as const;

/**
 * Varied plain-language dignity comments (3 per status tag) to eliminate repetitive
 * phrasing when multiple classical planets share the same dignity tier.
 */
export const DIGNITY_COMMENT_VARIANTS: Record<
  PlanetDignityReport["statusTag"],
  readonly [string, string, string]
> = {
  入廟: [
    "這顆星就像回到自己最熟悉的主場，不需要太多外力推動，就能自然展現穩定實力與掌控感。",
    "在自家地盤上運作起來格外順手，面對相關課題時通常心裡很有底，不太容易被外界帶偏。",
    "資源與主導權都在自己手上，屬於只要願意持續投入，就很難做差的核心優勢。",
  ],
  旺相: [
    "像站上光線剛剛好的舞台，這項特質容易被看見與放大，關鍵時刻常有亮眼表現。",
    "自帶一股讓人眼睛一亮的加成效果，在對應領域推進時特別容易累積口碑與代表作。",
    "表現欲與能見度都在高檔，記得適時收斂節奏，就能把短期爆發轉成長期實力。",
  ],
  三分: [
    "處在相對友善的支援環境裡，平時不太需要硬拚，關鍵時刻往往能順勢接到助力。",
    "像帶著順風的同盟關係，和團隊協作或長期累積時，通常會比自己想像中順暢許多。",
    "能量銜接起來很舒服，屬於細水長流型的好底子，穩定經營就能看見複利效果。",
  ],
  遊走: [
    "既沒有天生主場紅利，也沒有明顯束縛，最後會發揮成什麼樣子，全看你後天怎麼培養與引導。",
    "狀態比較中性靈活，像一張可塑性很高的白紙，跟著習慣與合作對象的節奏會有截然不同的表現。",
    "這裡沒有既定劇本限制你，只要找到合適的環境與節奏，反而能走出很具個人特色的路線。",
  ],
  落陷: [
    "剛接觸相關課題時容易覺得比別人吃力或委屈，但一旦跨過摸索期，往往會練出極深的洞察與韌性。",
    "這顆星在陌生環境裡需要花比較多力氣適應，別拿別人的速成標準壓自己，走穩自己的節奏最重要。",
    "前期容易有「明明很努力卻沒立刻看到回報」的挫折感，其實它正在替你磨出別人學不來的基本功。",
  ],
  失勢: [
    "照著傳統方法做容易卡關，反而非常適合換條非典型路線，用創意或團隊互補來反客為主。",
    "這裡比較像拿不趁手的工具解題，單靠硬撐會很累；學會借助其他優勢與夥伴，效果會好上很多。",
    "天生不愛走制式套路，雖然早期摸索成本較高，但只要找到適合自己的解法，反而特別容易做出差異化。",
  ],
};

export function pickDignityComment(
  statusTag: PlanetDignityReport["statusTag"],
  dispositorZh: string,
  seed: number,
  inJoy: boolean
): string {
  const variants = DIGNITY_COMMENT_VARIANTS[statusTag];
  const base = variants[Math.abs(seed) % variants.length];
  const joyTail = inJoy ? "再加上它剛好落在自己的「喜樂宮」，運作起來會更有如魚得水的輕鬆感。" : "";
  const dispTail =
    statusTag === "落陷" || statusTag === "失勢" || statusTag === "遊走"
      ? `日常裡也可以多善用${dispositorZh}的長處來從旁支援。`
      : "";
  return `${base}${dispTail}${joyTail}`;
}

export const CAREER_BRIDGE_VARIANTS: readonly [string, string, string] = [
  "換成白話來說，精神點告訴你「哪裡值得主動拼搏」，福點則指出「順勢接到好機會與回報的出口」。",
  "實戰上可以把精神點當成你最該深耕的主戰場，而福點則是讓成果自然變現的舞台。",
  "簡單記一個原則：先在精神點所在的領域把專業做紮實，福點自然會替你把資源與好運接進來。",
];
