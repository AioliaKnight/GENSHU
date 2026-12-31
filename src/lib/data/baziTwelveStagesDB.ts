/**
 * 《三命通會・卷二・論五行旺相休囚死並寄生十二宮》十二長生原典庫
 * 並收《李虛中命書》《珞琭子三命消息賦注》論四時旺相與十二宮通變。
 * 原典底本：明・萬民英《三命通會》四庫本；舊題鬼谷子撰、唐李虛中注《李虛中命書》四庫本；
 * 宋・徐子平《珞琭子三命消息賦注》四庫本。通行繁體轉寫。
 */

export interface TwelveLifeStageCanon {
  stage: string;
  order: number; // 1..12
  energyTier: "旺相" | "生發" | "平穩" | "內斂";
  classicalVerse: string;
  citation: string;
  everydayMetaphor: string;
  dayBranchInsight: string;
  luckCycleInsight: string;
  actionTip: string;
}

export interface TwelveStageSeasonalPassage {
  ruleId: string;
  title: string;
  citation: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const TWELVE_LIFE_STAGES_DB: TwelveLifeStageCanon[] = [
  {
    stage: "長生",
    order: 1,
    energyTier: "生發",
    classicalVerse: "四曰長生，萬物發生向榮，如人始生而向長也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "就像剛打開紙箱、採光很好的新房子——還沒擺滿傢俱，但格局寬敞、動手就能一點一滴長出生活感。",
    dayBranchInsight: "日坐長生，如草木初萌，修復力與學習動能較足，適合把新計畫養到成形。",
    luckCycleInsight: "行長生運利於開局、進修與建立長期節奏，宜把力氣放在可累積的起點。",
    actionTip: "先把新方向當成一坪小陽台慢慢養綠，挑一件能持續三個月的小事開局就對了。",
  },
  {
    stage: "沐浴",
    order: 2,
    energyTier: "生發",
    classicalVerse: "五曰沐浴，又曰敗，以萬物始生，形體柔脆，易為所損，如人生後三日以沐浴之，幾至困絕也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像剛學會騎單車上路，風吹起來很爽快，但煞車還不熟，轉彎前記得看清楚路況與水窪。",
    dayBranchInsight: "日坐沐浴，感受力強、審美敏銳，同時形氣尚嫩，重大承諾宜多核對。",
    luckCycleInsight: "行沐浴運人際與曝光增加，財務與關係邊界要寫清楚。",
    actionTip: "把靈敏的雷達用在挑作品與美感，合約、借貸或承諾先白紙黑字睡一晚再拍板。",
  },
  {
    stage: "冠帶",
    order: 3,
    energyTier: "旺相",
    classicalVerse: "六曰冠帶，萬物漸榮秀，如人具衣冠也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像第一次穿上合身西裝站上台簡報，氣勢到位、大家都看得見你，正好靠真材實料留住掌聲。",
    dayBranchInsight: "日坐冠帶，重視身分與體面，適合把專業形象做成可被看見的作品。",
    luckCycleInsight: "行冠帶運利於考證、公開發表與建立辨識度。",
    actionTip: "大方拿出能代表你的成品，但遇到善意提醒別急著護面子，多聽一句能少走彎路。",
  },
  {
    stage: "臨官",
    order: 4,
    energyTier: "旺相",
    classicalVerse: "七曰臨官，萬物既秀實，如人之臨官也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像剛拿穩店鑰匙的新店長，手邊工具齊全、班表也能自己排，關鍵在於把SOP交給團隊一起扛。",
    dayBranchInsight: "日坐臨官，執行力與承擔力較完整，適合獨立負責可交付的職務。",
    luckCycleInsight: "行臨官運為實務收成期，利於掌舵、擴張業務與穩健累積。",
    actionTip: "把你腦裡最順手的做法寫成三步清單交給夥伴，讓產能不用天天靠自己熬夜硬撐。",
  },
  {
    stage: "帝旺",
    order: 5,
    energyTier: "旺相",
    classicalVerse: "八曰帝旺，萬物成熟，如人之興旺也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像夏日下午滿格太陽能板，火力與視野都在最高點；順便裝好儲能電池，入夜照樣穩穩有電。",
    dayBranchInsight: "日坐帝旺，氣勢與抗壓都在高點，適合高強度開創，也要預留退路。",
    luckCycleInsight: "行帝旺運聲勢與資源集中，宜鎖定長期資產與核心盟友，避免過度槓桿。",
    actionTip: "趁順風期把現金底倉與合作合約鎖牢，旁邊找一位愛盯細節的搭檔幫你看後照鏡。",
  },
  {
    stage: "衰",
    order: 6,
    energyTier: "平穩",
    classicalVerse: "九曰衰，萬物形衰，如人之氣衰也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像跑完半馬改走配速慢跑，不是沒力氣了，而是懂得看呼吸節奏、留體力漂亮衝線。",
    dayBranchInsight: "日坐衰地，外表不張揚，處事偏穩，適合策劃、風控與深耕。",
    luckCycleInsight: "行衰運不宜盲目擴張，轉以精耕、提高效率與守成蓄力為主。",
    actionTip: "先刪掉兩件回報率最低的雜事，把時間換回效率與睡眠，用穩配速贏過急衝的人。",
  },
  {
    stage: "病",
    order: 7,
    energyTier: "內斂",
    classicalVerse: "十曰病，萬物病，如人之病也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像手機跳出省電模式提醒，一眼就讓你看出哪三個 App 在背景偷吃電，剛好趁機清理重整。",
    dayBranchInsight: "日坐病地，心思細、感受深，適合研究、照護與細節工作，也要防內耗。",
    luckCycleInsight: "行病運先顧作息與修復，適合整理既有資源與幕後籌劃。",
    actionTip: "替晚上設一個不回訊息的關門時間，把敏感雷達拿去體貼需求，別拿來反覆檢討自己。",
  },
  {
    stage: "死",
    order: 8,
    energyTier: "內斂",
    classicalVerse: "十一曰死，萬物死，如人之死也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像冬夜關上店門打磨刀具的師傅，外面安靜無聲，手上的功夫卻越來越利、越來越純粹。",
    dayBranchInsight: "日坐死地，氣機收斂、偏好專一，適合把一件專業做到底。",
    luckCycleInsight: "行死運宜收斂外務、汰弱留強，把精力集中在核心技藝。",
    actionTip: "關掉一半沒必要的社交群組，把一整季的時間集中磨亮一件能拿得出手的代表作。",
  },
  {
    stage: "墓",
    order: 9,
    energyTier: "平穩",
    classicalVerse: "十二曰墓，又曰庫，以萬物成功而藏之庫，如人之終而歸墓也。歸墓則又受氣，胞胎而生。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像發薪日先把錢轉進不隨便動用的存摺——不是沒花頭，而是把籌碼好好收進倉庫等好買點。",
    dayBranchInsight: "日坐墓庫，善於收納與節制，懂得把經驗與資源先存起來。",
    luckCycleInsight: "行墓庫運適合整理資產、鎖定長線儲備；逢沖開之期再談變現。",
    actionTip: "把今年學到的案例、人脈與結餘分類歸檔，等到風向打開時你手上的庫存最夠力。",
  },
  {
    stage: "絕",
    order: 10,
    energyTier: "內斂",
    classicalVerse: "一曰受氣，又曰絕，曰胞，以萬物在地中未有其象，如母腹空，未有物也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像搬家前清空舊衣櫃的那一晚——看起來空蕩蕩，其實正好騰出乾淨空間迎接更合身的新裝備。",
    dayBranchInsight: "日坐絕地，舊象已盡、新象未形，適應力強，適合結束無效循環後重開一路。",
    luckCycleInsight: "行絕運代表舊週期收官，主動放下沉沒成本，反而容易看見下一輪起點。",
    actionTip: "果斷放掉已經補不動的舊包袱，省下來的力氣與現金直接拿去替下一局鋪路。",
  },
  {
    stage: "胎",
    order: 11,
    energyTier: "生發",
    classicalVerse: "二曰受胎，天地氣交，氤氳造物，其物在地中萌芽，始有其氣，如人受父母之氣也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像咖啡廳餐巾紙上剛畫出的草圖，輪廓還朦朧，卻已經藏著讓你心跳加速的第一道靈感火花。",
    dayBranchInsight: "日坐胎地，構想多、好奇心強，適合醞釀方案與小規模試驗。",
    luckCycleInsight: "行胎運宜孵育新計畫、進修充電，不宜急於求成。",
    actionTip: "把腦袋裡的點子縮成一週就能試跑的迷你版，先收到三個真實回饋再決定要不要放大。",
  },
  {
    stage: "養",
    order: 12,
    energyTier: "生發",
    classicalVerse: "三曰成形，萬物在地中成形，如人在母腹成形也。",
    citation: "《三命通會・卷二・寄生十二宮》",
    everydayMetaphor: "像老麵發酵前蓋上濕布靜等膨脹——急著掀蓋反而塌掉，照著溫度時間養足底氣自然蓬鬆。",
    dayBranchInsight: "日坐養地，性情偏寬和，善於吸收整合，能為下一輪長生做準備。",
    luckCycleInsight: "行養運宜累積人脈、口碑與專業底氣，是起飛前的蓄水期。",
    actionTip: "好好吃飯、睡飽、把身邊靠得住的人脈照顧好，底盤養厚了下一波起飛特別輕鬆。",
  },
];

/** 《三命通會》《李虛中命書》《珞琭子》論旺相休囚與十二宮通變 */
export const TWELVE_STAGE_SEASONAL_PASSAGES_DB: readonly TwelveStageSeasonalPassage[] = [
  {
    ruleId: "TWST-01",
    title: "寄生十二宮循環無端",
    citation: "《三命通會・卷二・寄生十二宮》",
    classicalQuote: "五行寄生十二宮：長生、沐浴、冠帶、臨官、帝旺、衰、病、死、墓、絕、胎、養，循環無端，周而復始。造物大體與人相似，循環十二宮亦若人世輪迴也。",
    plainInterpretation: "十二長生是一條循環：從受氣、成形，到長生、帝旺，再轉入衰病墓絕，然後重新受胎。讀盤時把它看成氣的季節，用來安排進退節奏。",
  },
  {
    ruleId: "TWST-02",
    title: "生旺太過宜制，死絕不及宜扶",
    citation: "《三命通會・卷二・寄生十二宮》",
    classicalQuote: "凡推造化，見生旺者未必便作吉論，見休囚死絕未必便作凶言。如生旺太過，宜乎制伏，死絕不及，宜乎生扶，妙在識其通變。",
    plainInterpretation: "長生帝旺太過要有節制，死絕不及則宜生扶。同一宮位要合看月令與全局，避免只憑一個階段名稱下結論。",
  },
  {
    ruleId: "TWST-03",
    title: "旺相休囚死隨四時",
    citation: "《三命通會・卷二・論五行旺相休囚死》",
    classicalQuote: "盛德乘時曰旺。如春木旺，旺則生火，火乃木之子，子乘父業，故火相；木用水生，生我者父母，今子嗣得時，登高明顯赫之地，而生我者當知退矣，故水休。",
    plainInterpretation: "旺是當令，相是令所生，休是生令者退位，囚死則是被令所制。先看月令誰當權，再看十二長生落在哪一宮。",
  },
  {
    ruleId: "TWST-04",
    title: "四時之序節滿即謝",
    citation: "《三命通會・卷二・論五行旺相休囚死》",
    classicalQuote: "蓋四時之序，節滿即謝，五行之性，功成必復。故陽極而降，陰極而升，日中則昃，月盈則虧。此天之常道也。",
    plainInterpretation: "氣到頂點就會轉折。帝旺之後接衰，提醒成果要轉成可維持的制度，避免把高峰當成永遠。",
  },
  {
    ruleId: "TWST-05",
    title: "李虛中以衰旺斟酌",
    citation: "《李虛中命書・提要所引韓愈墓誌》",
    classicalQuote: "最深五行書，以人之始生年月日所值日辰支干，相生勝、衰死王相，斟酌推人壽夭貴賤利不利。",
    plainInterpretation: "早期祿命先看年月日干支的生剋與旺相休囚。十二長生要放回這套衰旺尺度裡讀，單看一柱不夠。",
  },
  {
    ruleId: "TWST-06",
    title: "六十甲子要分輕重",
    citation: "《李虛中命書・卷上》",
    classicalQuote: "此六十位五行支干相乘，要分輕重。若金溺水下、火出水上，木不得金之所制，木無成也。",
    plainInterpretation: "同樣的長生或帝旺，還要看干支相乘後誰輕誰重。氣有根、有制，才談得上成器。",
  },
  {
    ruleId: "TWST-07",
    title: "珞琭子以四氣為年",
    citation: "《珞琭子三命消息賦注・卷上》",
    classicalQuote: "元一氣兮先天，稟清濁兮自然。著三才以成象，播四氣以為年。",
    plainInterpretation: "賦文把一年看成四氣流轉。十二長生的旺衰，最終仍要回到出生月令所屬的季節。",
  },
  {
    ruleId: "TWST-08",
    title: "當權者用之為福",
    citation: "《珞琭子三命消息賦注・卷上》",
    classicalQuote: "五行當權者用之為福，不當權者用之無慶。假令金用火為官印，九夏生則向官，七月生則氣退，即官不遷進也。當用之神，旺相則有慶，死囚休敗則退也。",
    plainInterpretation: "用神要當令才容易發揮。同樣一顆官星或財星，生在旺月與休囚月，可用的力道不同。",
  },
  {
    ruleId: "TWST-09",
    title: "將來者進，功成者退",
    citation: "《珞琭子三命消息賦注・卷上》",
    classicalQuote: "其為氣也，將來者進，功成者退，如蛇在灰，如鱔在塵。",
    plainInterpretation: "氣正在來的時候宜推進，功成之後宜收斂。對應到十二長生，就是長生冠帶宜養，帝旺之後宜留餘地。",
  },
  {
    ruleId: "TWST-10",
    title: "生月帶祿須合旺相",
    citation: "《珞琭子三命消息賦注・卷下》",
    classicalQuote: "生月帶祿入仕居赫奕之尊。生月帶官祿者，如甲乙人秋生，丙丁人冬生，戊己人春生，庚辛人夏生，壬癸人生於四季月是也。",
    plainInterpretation: "月令帶來的官祿，要看日主與季節是否相配。臨官、帝旺若又得月令，事業節奏通常比較順。",
  },
];

const STAGE_MAP = new Map<string, TwelveLifeStageCanon>(
  TWELVE_LIFE_STAGES_DB.map((item) => [item.stage, item]),
);

export function lookupLifeStageCanon(stage: string): TwelveLifeStageCanon | undefined {
  return STAGE_MAP.get(stage);
}
