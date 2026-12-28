import { Lunar, Solar } from "lunar-typescript";
/** 節氣名簡轉繁（曆法庫回傳簡體時對照） */
const JIEQI_TRADITIONAL: Record<string, string> = {
  "惊蛰": "驚蟄", "谷雨": "穀雨", "小满": "小滿", "芒种": "芒種",
  "处暑": "處暑", "白露": "白露", "寒露": "寒露", "霜降": "霜降",
};
function toTraditionalDaoistText(name: string): string {
  return JIEQI_TRADITIONAL[name] ?? name;
}

/**
 * 節氣與節日語錄庫（可維護資料檔）
 * 每個節點：語錄（溫暖、華人生活情境）＋生活小事＋五行屬性（個人化對照用）。
 * 日期判定用既有曆法（lunar-typescript），不動排盤引擎。
 */
export type SeasonalKind = "solarTerm" | "lunarFestival" | "holiday";
export type FiveElement = "木" | "火" | "土" | "金" | "水";

export interface SeasonalGreetingEntry {
  name: string;
  kind: SeasonalKind;
  element: FiveElement;
  quote: string;
  lifeTip: string;
}

type Row = [name: string, element: FiveElement, quote: string, lifeTip: string];

const SOLAR_TERM_ROWS: Row[] = [
  ["立春", "木", "立春了，冬天開始鬆手。新的節奏不用急，先把窗打開，讓風進來。", "整理一個抽屜，替今年留一點空位。"],
  ["雨水", "水", "雨水潤物，事情還在地下醞釀。看不見進展的日子，也是在長根。", "喝杯溫水，早點休息，照顧好脾胃。"],
  ["驚蟄", "木", "春雷一響，沉睡的都醒了。你心裡那件擱著的事，也可以開始動了。", "把拖延最久的小事，今天完成第一步。"],
  ["春分", "木", "晝夜平分，陰陽各半。今天適合把生活調回平衡，不偏不倚。", "檢查作息與工作量，各退一步剛剛好。"],
  ["清明", "木", "清明掃墓，慎終追遠。想念的人不在身邊，但他們的叮嚀還在。", "給家人打通電話，或去看看長輩。"],
  ["穀雨", "土", "穀雨生百穀，雨是及時的。你等的時機，也許正在路上。", "把計畫寫下來，給它一個明確的日期。"],
  ["立夏", "火", "立夏了，熱情開始上場。今年想做的事，現在點火剛好。", "換上輕薄衣物，安排一場戶外走動。"],
  ["小滿", "火", "小滿未滿，剛剛好。人生不必事事圓滿，留一點餘地給明天。", "肯定自己已經完成的部分，不必苛責。"],
  ["芒種", "土", "芒種忙種，播種與收穫同時發生。忙的時候，更要記得吃飯。", "列出本週三件最重要的事，其餘放下。"],
  ["夏至", "火", "夏至日最長，陽氣最盛。把力氣用在最值得的地方，夜裡好好睡。", "傍晚散步二十分鐘，讓身體降溫。"],
  ["小暑", "火", "小暑漸熱，心先涼下來。煩躁的時候，慢一點回覆訊息。", "準備清涼飲品，避開正午的烈日。"],
  ["大暑", "火", "大暑是一年最熱的時候。撐過去，秋天就不遠了。", "減少不必要的行程，保存體力。"],
  ["立秋", "金", "立秋了，暑氣開始退場。收起上半年的散亂，準備收穫。", "盤點今年的進度，調整下半年方向。"],
  ["處暑", "金", "處暑出暑，熱到盡頭。辛苦了這麼久，允許自己喘口氣。", "安排一個真正的休息日，不排任何事。"],
  ["白露", "金", "白露凝珠，清晨微涼。季節在提醒你，溫柔地收斂鋒芒。", "添一件薄外套，早晚注意保暖。"],
  ["秋分", "金", "秋分晝夜平，收穫的季節到了。你種下的，正在結果。", "感謝一位今年幫助過你的人。"],
  ["寒露", "水", "寒露漸冷，露水帶寒。把心收回來，照顧好自己和家人。", "煮一鍋熱湯，分享給在乎的人。"],
  ["霜降", "土", "霜降是秋天最後一個節氣。該放下的，就讓它隨霜落下。", "整理衣櫃，把不再需要的送出去。"],
  ["立冬", "水", "立冬進補，冬天正式開始。儲備能量，是為了走更遠的路。", "吃一頓溫暖的，提早一小時睡覺。"],
  ["小雪", "水", "小雪初寒，世界安靜下來。安靜不是停滯，是蓄力。", "減少社交消耗，留一個晚上給自己。"],
  ["大雪", "水", "大雪封山，萬物收藏。你不需要一直前進，收藏也是功夫。", "回顧今年的收穫，寫下三件感謝的事。"],
  ["冬至", "水", "冬至大如年，一陽初生。最長的夜過後，白天會一天比一天長。吃碗湯圓，團團圓圓。", "和家人吃頓飯，或打通電話回家。"],
  ["小寒", "水", "小寒料峭，冷在骨子裡。越是寒冷，越要守住心裡的那點火。", "泡腳或熱敷，讓身體暖起來再睡。"],
  ["大寒", "土", "大寒是最後一個節氣，冷到極致就是回暖的開始。撐住，春天在門口了。", "為新年做一點準備，列下心願清單。"],
];

/** 農曆節日：[農曆月, 農曆日, 名稱, 五行, 語錄, 生活小事]（除夕另行判定） */
const LUNAR_FESTIVAL_ROWS: Array<[number, number, string, FiveElement, string, string]> = [
  [1, 1, "農曆新年", "木", "新年快樂。舊年的辛苦留在舊年，今天只管團圓、吃好、說吉祥話。", "向長輩拜年，紅包與祝福一起送到。"],
  [1, 15, "元宵節", "火", "元宵燈火，月圓人圓。願你今年的心願，像燈一樣一盞盞亮起來。", "吃碗湯圓，陪家人看燈或散步。"],
  [2, 2, "龍抬頭", "木", "二月二龍抬頭，春耕開始。抬起頭來，今年的好運從精神開始。", "理個髮，或換個新造型迎春。"],
  [3, 3, "上巳節", "水", "三月三，水邊祓禊。把煩惱洗一洗，輕裝走進春天。", "到河邊或公園走走，曬曬太陽。"],
  [5, 5, "端午節", "火", "端午安康。粽葉飄香的季節，記得給家人留一顆粽子，也留一點時間。", "吃粽子、掛艾草，午時曬曬太陽。"],
  [7, 7, "七夕", "火", "七夕鵲橋，有情人相會。無論身邊有沒有人，先好好愛自己。", "對在乎的人說一句平常沒說的話。"],
  [7, 15, "中元節", "水", "中元普渡，敬天敬祖。心存敬意，也心存善意，日子自然安穩。", "準備供品時，也為鄰里留一份心意。"],
  [8, 15, "中秋節", "金", "中秋月圓，人月兩團圓。烤肉的煙火氣裡，藏著華人最樸素的幸福。", "抬頭看月亮，給遠方的人傳訊息。"],
  [9, 9, "重陽節", "土", "重陽登高，敬老孝親。陪長輩走一段路，比什麼禮物都珍貴。", "陪父母散步，或安排一次健康檢查。"],
  [10, 15, "下元節", "水", "下元水官解厄，一年將盡。放下心裡的結，輕鬆迎接歲末。", "整理今年的帳目與心情，做個小結。"],
  [12, 8, "臘八節", "土", "臘八粥香，年味漸濃。過了臘八就是年，日子開始有盼頭。", "煮碗臘八粥，或買份熱食分享。"],
  [12, 23, "小年", "土", "小年祭灶，送神上天。把家裡打掃乾淨，也把心裡打掃乾淨。", "開始大掃除，先從廚房與玄關。"],
];

/** 國定與固定節日：[月, 日, 名稱, 五行, 語錄, 生活小事] */
const HOLIDAY_ROWS: Array<[number, number, string, FiveElement, string, string]> = [
  [1, 1, "元旦", "木", "新年第一天。願望不用太多，一個真正想完成的就夠了。", "寫下今年最重要的一件事，貼在看得見的地方。"],
  [2, 14, "情人節", "火", "情人節快樂。愛情是日常的累積，不是節日的表演。", "陪伴比禮物重要，安排一段專心相處的時間。"],
  [2, 28, "和平紀念日", "土", "記得歷史，珍惜和平。安穩的日常，是許多人努力的結果。", "安靜地過一天，心懷感謝。"],
  [4, 4, "兒童節", "木", "兒童節快樂。願你心裡那個小孩，永遠好奇、永遠敢笑。", "做一件小時候喜歡的事，純粹開心。"],
  [5, 1, "勞動節", "土", "勞動節快樂。每一份認真工作的人，都值得被好好感謝，包括你自己。", "今天不談工作，好好休息。"],
  [8, 8, "父親節", "土", "父親節快樂。爸爸的愛常常不說出口，藏在每一次默默的付出裡。", "陪爸爸吃頓飯，或打通電話。"],
  [9, 28, "教師節", "金", "教師節快樂。謝謝那些曾經點亮你的人，也謝謝願意學習的自己。", "傳訊息感謝一位老師或前輩。"],
  [10, 10, "國慶日", "火", "國慶日快樂。安居樂業，是最樸素也最珍貴的願望。", "和家人朋友相聚，享受假期。"],
  [3, 14, "白色情人節", "金", "白色情人節。回應一份心意，不必貴重，真誠就好。", "把上個月收到的溫暖，今天回送一句謝謝。"],
  [10, 31, "萬聖節", "金", "萬聖節快樂。扮成別人的樣子玩一晚，明天繼續好好做自己。", "準備一點糖果，分享給鄰居與同事。"],
  [12, 24, "平安夜", "火", "平安夜。歲末最冷的時候，心裡留一盞燈，照自己也照身邊的人。", "傳訊息給想念的人，說聲平安。"],
  [12, 25, "聖誕節", "火", "聖誕快樂。歲末的燈火提醒我們，溫暖是可以分享的。", "準備一份小禮物，送給在乎的人。"],
  [12, 31, "跨年夜", "水", "跨年夜，告別舊年。謝謝今年努力的自己，明年繼續好好生活。", "回顧今年三件好事，帶著感謝迎新年。"],
];

const toEntry = (kind: SeasonalKind) => (row: Row): SeasonalGreetingEntry => ({
  name: row[0], kind, element: row[1], quote: row[2], lifeTip: row[3],
});


const SPECIAL_GREETING_LINES: Record<string, readonly [string, string]> = {
  除夕: ["除夕團圓夜，一年到頭最重要的一頓飯。守歲守的不是夜，是家人都在身邊的安心。", "陪家人吃年夜飯，給長輩說聲辛苦了。"],
  母親節: ["母親節快樂。媽媽的愛藏在三餐與叮嚀裡，今天換我們好好表達。", "陪媽媽吃頓飯，或打通電話說聲謝謝。"],
  感恩節: ["感恩節。謝謝今年陪你走過的人，也謝謝沒有放棄的自己。", "寫下三件今年值得感謝的事，傳給其中一位主角。"],
  復活節: ["復活節，春天裡重生的日子。有些事放下之後，會以新的樣子回來。", "到戶外走走，看看新芽，給自己一個新的開始。"],
};

/**
 * 每個節點的第二種說法（2026-12-24 問候字詞庫擴充）。
 * 同一節氣／節日隔年輪替，避免每年同一句；內容仍落在具體生活，
 * 不用恐嚇、宿命或「好運加倍」式保證語。
 */
const GREETING_ALTERNATES: Record<string, readonly [quote: string, lifeTip: string]> = {
  立春: ["立春的風還帶著涼意，新的開始也一樣，不必一口氣跑完，先走穩第一步。", "把窗邊的灰擦一擦，讓晨光有地方落下。"],
  雨水: ["雨水落下來，土才知道春天到了。你慢慢準備的事，也正在被時間滋潤。", "出門帶傘，回家喝碗熱湯，別讓濕氣留在肩上。"],
  驚蟄: ["驚蟄一聲雷，冬眠的都醒了。心裡擱著的那件事，今天可以先探出頭。", "清晨伸展五分鐘，讓身體先醒，腦子再跟上。"],
  春分: ["春分把白天與夜晚分得剛剛好。忙與歇，也替自己各留一半。", "把行程看一遍，刪掉一件不急的事。"],
  清明: ["清明的天色清亮，想念也變得清楚。記得來處的人，腳步會更穩。", "整理一張舊照片，寫下照片裡的人與年份。"],
  穀雨: ["穀雨是春天最後一場及時雨。該播的播下，剩下的交給日子慢慢長。", "替植物換盆或鬆土，也替計畫留一點空隙。"],
  立夏: ["立夏之後，日子熱鬧起來。想做的事排進日曆，熱情才有落點。", "把冬衣收好，留一件薄外套應付冷氣房。"],
  小滿: ["小滿是將滿未滿。知道自己走到哪裡，就不必跟別人的進度較勁。", "記下這半年完成的三件小事，給自己一個交代。"],
  芒種: ["芒種一到，收與種撞在一起。忙不是亂，先分清哪件最要緊。", "晚餐簡單吃，早點洗澡，讓腦子停機。"],
  夏至: ["夏至的白天最長，適合把心裡話說完，也適合傍晚慢慢散步。", "午後小睡二十分鐘，醒來再處理難題。"],
  小暑: ["小暑漸熱，脾氣也容易跟著升溫。回訊息前，先喝口水。", "準備一壺涼茶，放在看得見的地方。"],
  大暑: ["大暑熱到極處，反而提醒人保存力氣。能明天做的，今天不必硬撐。", "把最耗神的事排到清晨或傍晚。"],
  立秋: ["立秋不是立刻涼快，是暑氣開始退。收尾的事，現在整理剛好。", "盤點衣櫃與桌面，各清出一小格空間。"],
  處暑: ["處暑之後，熱意慢慢鬆手。你也可以把緊繃的肩膀放下來。", "安排一晚不看工作訊息，安心吃飯。"],
  白露: ["白露落在草葉上，清晨開始有涼意。季節轉彎，身體先知道。", "睡前把薄被放在床邊，半夜不用找。"],
  秋分: ["秋分晝夜再平分，收穫與放下各佔一半。謝謝努力，也放過遺憾。", "把今年的成果寫下來，不只寫還沒做到的。"],
  寒露: ["寒露一到，露水有了涼意。把話說暖一點，家人會聽見。", "煮薑茶或熱湯，晚餐吃得溫熱。"],
  霜降: ["霜降落在葉上，秋天走到尾聲。該結束的關係與習慣，慢慢收尾。", "把夏天的涼鞋收起，換上包腳的鞋。"],
  立冬: ["立冬是收藏的開始。少一點奔波，多一點睡眠，力氣才存得住。", "替自己準備一條圍巾，出門護住脖子。"],
  小雪: ["小雪未必下雪，天地先安靜。安靜的時候，答案常自己浮出來。", "今晚少滑一點手機，留時間泡腳或閱讀。"],
  大雪: ["大雪封路的時候，慢不是落後，是順著天氣走。你也可以慢。", "檢查家中保暖用品，缺的先補齊。"],
  冬至: ["冬至夜最長，卻也從這天起慢慢變亮。低谷之後，總有回升的一天。", "吃湯圓時，替家人多盛一碗。"],
  小寒: ["小寒冷得實在，熱食與睡眠就是最樸素的照顧。", "出門戴帽或圍巾，別讓頭頸受涼。"],
  大寒: ["大寒是冬天最後一關。撐過最冷的日子，春天就不是想像。", "把新年的第一件小事寫下，不必寫滿整頁。"],
  農曆新年: ["新春開歲，吉祥話說出口，心也跟著亮起來。今年慢慢來，日子會回應。", "拜年時多陪長輩坐一會兒，少滑一點手機。"],
  元宵節: ["元宵燈火亮起來，年才算圓滿。願望不用大，一盞一盞慢慢實現。", "晚飯後散步看燈，順便活動筋骨。"],
  龍抬頭: ["龍抬頭，春耕開始。人抬起頭，精神先回來，事情才好推。", "整理髮型或桌面，給自己一個清爽開場。"],
  上巳節: ["上巳水邊春光好。把煩惱留在風裡，帶一點輕鬆回家。", "去公園坐十分鐘，曬曬太陽。"],
  端午節: ["端午粽香裡有家的味道。忙歸忙，記得留一餐給家人。", "粽子配熱茶慢慢吃，糯米別吃太急。"],
  七夕: ["七夕看的是星，也看人心。被愛很好，能好好愛自己也很好。", "替自己買一朵花，或寫一張小卡給在乎的人。"],
  中元節: ["中元敬祖，也提醒人珍惜眼前。心存善意，日子自然安穩。", "祭拜後把供品分享出去，不浪費也添人情。"],
  中秋節: ["中秋月圓，烤肉香裡都是團圓。遠方的人，也在同一輪月下。", "切柚子分給家人，飯後一起看月亮。"],
  重陽節: ["重陽登高，步伐慢一點，陪長輩把話說完。", "替父母量血壓或約健檢，關心要落實。"],
  下元節: ["下元歲末將近，心裡的結慢慢解開，不必帶進新年。", "整理抽屜與帳目，清掉一件拖著的事。"],
  臘八節: ["臘八粥一煮，年味就進門。日子有盼頭，人就不怕冷。", "買份熱食分享給同事或鄰居。"],
  小年: ["小年掃塵，掃掉的是灰，留下的是準備迎新的心。", "先清玄關與廚房，家裡立刻有精神。"],
  除夕: ["除夕守歲，守的是團圓。舊年的辛苦說聲謝謝，明天重新開始。", "年夜飯後陪長輩聊天，紅包與祝福一起送。"],
  元旦: ["元旦第一頁，不必寫滿。選一件真正想做的事，慢慢完成。", "出門曬曬新年的第一道光。"],
  情人節: ["情人節的花會謝，日常的陪伴不會。專心相處，比排場更動人。", "把手機放下，陪對方吃完一頓飯。"],
  和平紀念日: ["和平不是理所當然。記得過去，也珍惜今天能安穩生活。", "安靜讀一段歷史，或陪家人散步。"],
  兒童節: ["兒童節提醒大人，心裡那個小孩還在。好奇與笑聲，都值得保留。", "吃一份小時候喜歡的點心。"],
  勞動節: ["勞動節謝謝每一雙認真的手，也謝謝沒有放棄的你。", "今天把工作訊息放遠一點，好好休息。"],
  父親節: ["父親的愛常藏在接送、修理與沉默裡。今天換我們說出口。", "陪爸爸吃他喜歡的菜，聽他說說從前。"],
  教師節: ["教師節謝謝點亮過你的人。學到的東西，會在日子裡慢慢發光。", "傳一則訊息，謝謝一位老師或前輩。"],
  國慶日: ["國慶假期，願日子安穩、家人平安。樸素的願望最珍貴。", "和家人朋友相聚，別把假期排太滿。"],
  白色情人節: ["白色情人節是回應的日子。心意不必貴重，記得回應就好。", "回送一句謝謝，或一份小點心。"],
  萬聖節: ["萬聖節扮一晚別人，明天繼續做自己。玩笑有分寸，快樂更長久。", "準備糖果分享，也提醒孩子注意安全。"],
  平安夜: ["平安夜燈火溫柔。歲末再忙，也留一晚給想念的人。", "傳訊息說聲平安，順便約一頓飯。"],
  聖誕節: ["聖誕節的禮物不在大小，在於有人記得你。溫暖可以傳下去。", "寫張卡片，送給平常照顧你的人。"],
  跨年夜: ["跨年夜回望今年，辛苦與收穫都算數。帶著感謝，走向明年。", "寫下今年三件好事，明早再看一次。"],
  母親節: ["母親節的花會謝，媽媽的叮嚀一直都在。今天多陪她一會兒。", "陪媽媽散步或吃飯，聽她慢慢說。"],
  感恩節: ["感恩節把謝謝說出口。被陪伴走過的日子，值得記住。", "傳訊息感謝一位今年幫過你的人。"],
  復活節: ["復活節在春天，提醒人放下之後仍能重新開始。", "整理一個角落，種一盆小植物。"],
};

function withAlternate(entry: SeasonalGreetingEntry, seed: number): SeasonalGreetingEntry {
  const alt = GREETING_ALTERNATES[entry.name];
  if (!alt || Math.abs(seed) % 2 === 0) return entry;
  return { ...entry, quote: alt[0], lifeTip: alt[1] };
}

/** 全部節氣／節日問候句（含第二種說法），供去重與字詞庫稽核。 */
export function allSeasonalGreetingLines(): string[] {
  const base = [
    ...SOLAR_TERM_ROWS.flatMap((r) => [r[2], r[3]]),
    ...LUNAR_FESTIVAL_ROWS.flatMap((r) => [r[4], r[5]]),
    ...HOLIDAY_ROWS.flatMap((r) => [r[4], r[5]]),
  ];
  return [...new Set([...base,
    ...Object.values(SPECIAL_GREETING_LINES).flat(),
    ...Object.values(GREETING_ALTERNATES).flat()])];
}

export const SOLAR_TERM_GREETINGS = SOLAR_TERM_ROWS.map(toEntry("solarTerm"));

export interface SeasonalGreetingResult {
  entry: SeasonalGreetingEntry;
  /** 0 = 當天，>0 = 幾天後到來，<0 = 節氣區間中（距上個節氣天數取負） */
  daysUntil: number;
  /** 今天的日期（台北），永遠是今天；節點在未來時其日期放 eventDateLabel，
   *  不可把節日日期當今天顯示（2026-12-29 Lee 真機：12/29 顯示 12/31）。 */
  dateLabel: string;
  /** 節點本身的日期（daysUntil > 0 時才有值） */
  eventDateLabel?: string;
  /** 下一個節氣（區間顯示倒數用） */
  nextName?: string;
  nextDays?: number;
}

let greetingVariantSeed = 0;
function entryFromRow(kind: SeasonalKind, name: string, el: FiveElement, q: string, tip: string): SeasonalGreetingEntry {
  return withAlternate({ name, kind, element: el, quote: q, lifeTip: tip }, greetingVariantSeed);
}

function daysBetween(a: Date, b: Date): number {
  const ms = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  return Math.round(ms / 86400000);
}

/**
 * 判定今天（或前後三天內）是否有節氣／節日節點。
 * 優先序：當天節日 > 當天節氣 > 即將到來（3 天內最近者）> 昨天剛過的節氣。
 */
/** 以台北時間的日期判定（節氣以台灣生活日為準，不受裝置時區影響）。 */
export function taipeiToday(now: Date = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return new Date(get("year"), get("month") - 1, get("day"), 12);
}

/** 節慶限定立繪窗口：節慶前後各 3 天（含當天）才出現，平日不進隨機池。 */
export const FESTIVAL_HERO_WINDOW_DAYS = 3;

function easterDate(year: number): Date {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const dv = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - dv - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, mm = Math.floor((a + 11 * h + 22 * l) / 451);
  const em = Math.floor((h + l - 7 * mm + 114) / 31), ed = ((h + l - 7 * mm + 114) % 31) + 1;
  return new Date(year, em - 1, ed);
}

/**
 * 今天（台北日期）落在節慶限定立繪窗口內時回傳節慶名，否則 null。
 * 窗口＝節慶前 3 天至後 3 天（含當天）；多節慶重疊取距當天最近者。
 * 平安夜／跨年夜／除夕不另設窗口，分別由聖誕節／元旦／農曆新年窗口涵蓋。
 */
export function activeFestivalHeroName(input: Date = new Date()): string | null {
  const now = taipeiToday(input);
  const y = now.getFullYear();
  let best: { name: string; abs: number } | null = null;
  for (const year of [y - 1, y, y + 1]) {
    const dates: Array<[string, Date]> = [
      ["元旦", new Date(year, 0, 1)],
      ["情人節", new Date(year, 1, 14)],
      ["復活節", easterDate(year)],
      ["萬聖節", new Date(year, 9, 31)],
      ["聖誕節", new Date(year, 11, 25)],
    ];
    try {
      const s = Lunar.fromYmd(year, 1, 1).getSolar();
      dates.push(["農曆新年", new Date(s.getYear(), s.getMonth() - 1, s.getDay())]);
    } catch { /* 曆法邊界略過 */ }
    for (const [name, date] of dates) {
      const abs = Math.abs(daysBetween(now, date));
      if (abs <= FESTIVAL_HERO_WINDOW_DAYS && (!best || abs < best.abs)) best = { name, abs };
    }
  }
  return best?.name ?? null;
}

export function resolveSeasonalGreeting(input: Date = new Date()): SeasonalGreetingResult | null {
  const now = taipeiToday(input);
  greetingVariantSeed = now.getFullYear();
  const y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
  const lunar = Solar.fromYmd(y, m, d).getLunar();
  const lunarMonth = Math.abs(lunar.getMonth());
  const lunarDay = lunar.getDay();
  const label = `${m} 月 ${d} 日`;

  // 除夕：農曆十二月最後一天
  const tomorrowLunar = Solar.fromDate(new Date(y, m - 1, d + 1)).getLunar();
  if (lunarMonth === 12 && Math.abs(tomorrowLunar.getMonth()) === 1 && tomorrowLunar.getDay() === 1) {
    return {
      entry: entryFromRow("lunarFestival", "除夕", "土", ...SPECIAL_GREETING_LINES["除夕"]),
      daysUntil: 0, dateLabel: label,
    };
  }
  // 當天農曆節日
  for (const [lm, ld, name, el, q, tip] of LUNAR_FESTIVAL_ROWS) {
    if (lm === lunarMonth && ld === lunarDay) {
      return { entry: entryFromRow("lunarFestival", name, el, q, tip), daysUntil: 0, dateLabel: label };
    }
  }
  // 當天固定節日（含母親節：五月第二個週日）
  for (const [hm, hd, name, el, q, tip] of HOLIDAY_ROWS) {
    if (hm === m && hd === d) {
      return { entry: entryFromRow("holiday", name, el, q, tip), daysUntil: 0, dateLabel: label };
    }
  }
  if (m === 5 && now.getDay() === 0 && d >= 8 && d <= 14) {
    return {
      entry: entryFromRow("holiday", "母親節", "土", ...SPECIAL_GREETING_LINES["母親節"]),
      daysUntil: 0, dateLabel: label,
    };
  }
  // 感恩節：十一月第四個週四
  if (m === 11 && now.getDay() === 4 && d >= 22 && d <= 28) {
    return { entry: entryFromRow("holiday", "感恩節", "土", ...SPECIAL_GREETING_LINES["感恩節"]), daysUntil: 0, dateLabel: label };
  }
  // 復活節：西方教會 computus（匿名格里曆算法）
  {
    const a=y%19,b=Math.floor(y/100),c=y%100,dv=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-dv-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,mm=Math.floor((a+11*h+22*l)/451),em=Math.floor((h+l-7*mm+114)/31),ed=((h+l-7*mm+114)%31)+1;
    if (m===em && d===ed) return { entry: entryFromRow("holiday","復活節","木", ...SPECIAL_GREETING_LINES["復活節"]), daysUntil:0, dateLabel:label };
  }
  // 當天節氣
  const todayTerm = toTraditionalDaoistText(lunar.getJieQi() || "");
  const termEntry = SOLAR_TERM_GREETINGS.find((e) => e.name === todayTerm);
  if (termEntry) return { entry: withAlternate(termEntry, now.getFullYear()), daysUntil: 0, dateLabel: label };

  // 即將到來（3 天內）：下一個節氣與農曆節日取最近
  const candidates: SeasonalGreetingResult[] = [];
  const nextJie = lunar.getNextJieQi(false);
  const nextJieSolar = nextJie.getSolar();
  const jieDate = new Date(nextJieSolar.getYear(), nextJieSolar.getMonth() - 1, nextJieSolar.getDay());
  const jieDays = daysBetween(now, jieDate);
  const jieEntry = SOLAR_TERM_GREETINGS.find((e) => e.name === toTraditionalDaoistText(nextJie.getName()));
  if (jieEntry && jieDays >= 1 && jieDays <= 3) {
    candidates.push({ entry: withAlternate(jieEntry, jieDate.getFullYear()), daysUntil: jieDays, dateLabel: label, eventDateLabel: `${jieDate.getMonth() + 1} 月 ${jieDate.getDate()} 日` });
  }
  for (const yearOffset of [0, 1]) {
    for (const [lm, ld, name, el, q, tip] of LUNAR_FESTIVAL_ROWS) {
      try {
        const s = Lunar.fromYmd(lunar.getYear() + yearOffset, lm, ld).getSolar();
        const date = new Date(s.getYear(), s.getMonth() - 1, s.getDay());
        const diff = daysBetween(now, date);
        if (diff >= 1 && diff <= 3) {
          candidates.push({ entry: entryFromRow("lunarFestival", name, el, q, tip), daysUntil: diff, dateLabel: label, eventDateLabel: `${date.getMonth() + 1} 月 ${date.getDate()} 日` });
        }
      } catch { /* 閏月等邊界略過 */ }
    }
  }
  // 西方節慶假期同列即將到來（不只東方節氣與農曆節日）
  for (const wy of [y, y + 1]) {
    const mothers = new Date(wy, 4, 1); mothers.setDate(1 + ((7 - mothers.getDay()) % 7) + 7);
    const thanks = new Date(wy, 10, 1); thanks.setDate(1 + ((4 - thanks.getDay() + 7) % 7) + 21);
    const westDates: Array<[string, Date, FiveElement, string, string]> = [
      ...HOLIDAY_ROWS.filter((r) => ["元旦","情人節","白色情人節","萬聖節","平安夜","聖誕節","跨年夜"].includes(r[2]))
        .map((r) => [r[2], new Date(wy, r[0] - 1, r[1]), r[3], r[4], r[5]] as [string, Date, FiveElement, string, string]),
      ["母親節", mothers, "土", ...SPECIAL_GREETING_LINES["母親節"]],
      ["感恩節", thanks, "土", ...SPECIAL_GREETING_LINES["感恩節"]],
      ["復活節", easterDate(wy), "木", ...SPECIAL_GREETING_LINES["復活節"]],
    ];
    for (const [name, date, el, q, tip] of westDates) {
      const diff = daysBetween(now, date);
      if (diff >= 1 && diff <= 3) candidates.push({ entry: entryFromRow("holiday", name, el, q, tip), daysUntil: diff, dateLabel: label, eventDateLabel: `${date.getMonth() + 1} 月 ${date.getDate()} 日` });
    }
  }
  candidates.sort((a, b) => a.daysUntil - b.daysUntil);
  if (candidates[0]) return candidates[0];

  // 節氣區間：上個節氣已過、未到下一個。顯示當前區間＋下個節氣倒數，
  // 不再把昨天／上個節氣當「今天」顯示（2026-12-23 Lee 真機指正）。
  const prevJie = lunar.getPrevJieQi(false);
  const prevSolar = prevJie.getSolar();
  const prevDate = new Date(prevSolar.getYear(), prevSolar.getMonth() - 1, prevSolar.getDay());
  const prevEntry = SOLAR_TERM_GREETINGS.find((e) => e.name === toTraditionalDaoistText(prevJie.getName()));
  if (prevEntry) {
    return {
      entry: withAlternate(prevEntry, prevDate.getFullYear()),
      daysUntil: -daysBetween(prevDate, now),
      dateLabel: label,
      nextName: jieEntry?.name,
      nextDays: jieDays,
    };
  }
  return null;
}

/** 依使用者喜用五行給一句個人化關心（無資料時回傳通用句）。 */
export function seasonalPersonalLine(entry: SeasonalGreetingEntry, xiYong: string[] | null, userName?: string): string {
  const name = userName?.trim();
  const greet = name ? `${name}，` : "";
  if (xiYong && xiYong.includes(entry.element)) {
    return `${greet}${entry.name}的${entry.element}氣正合你的喜用，這幾天順著節奏做事，容易事半功倍。`;
  }
  if (xiYong && xiYong.length > 0) {
    return `${greet}${entry.name}屬${entry.element}，你的喜用是${xiYong.join("、")}，飲食起居往喜用靠一點，身體會謝謝你。`;
  }
  return `${greet}節氣流轉，順著季節過日子，就是最好的養生。`;
}

/** 目前所在節氣（上一個節氣點），供 HERO 節氣變體優先選圖。 */
export function currentSolarTerm(input: Date = new Date()): SeasonalGreetingEntry | null {
  const now = taipeiToday(input);
  const lunar = Solar.fromYmd(now.getFullYear(), now.getMonth() + 1, now.getDate()).getLunar();
  const today = toTraditionalDaoistText(lunar.getJieQi() || "");
  const todayEntry = SOLAR_TERM_GREETINGS.find((e) => e.name === today);
  if (todayEntry) return todayEntry;
  const prev = lunar.getPrevJieQi(false);
  return SOLAR_TERM_GREETINGS.find((e) => e.name === toTraditionalDaoistText(prev.getName())) ?? null;
}

export interface SolarTermInterval {
  current: SeasonalGreetingEntry;
  /** 0 = 節氣當天，>0 = 節氣後第 N 天 */
  daysSince: number;
  next: SeasonalGreetingEntry | null;
  nextDays: number | null;
  /** 白話標籤：當天「冬至」，區間「冬至後第 2 天」——不把區間冒充當天 */
  label: string;
}

/**
 * 節氣區間（與節日問候分開算）：節日當天 resolveSeasonalGreeting 會回節日，
 * 活盤印記若只靠它就失去下個節氣倒數，看起來像文案卡在上個節氣
 * （2026-12-24 平安夜，Lee 指正「還在冬至」）。此函式永遠回區間與倒數。
 */
export function solarTermInterval(input: Date = new Date()): SolarTermInterval | null {
  const now = taipeiToday(input);
  const lunar = Solar.fromYmd(now.getFullYear(), now.getMonth() + 1, now.getDate()).getLunar();
  // getPrevJieQi 在節氣當天回上一節氣，先判當天
  const todayName = toTraditionalDaoistText(lunar.getJieQi() || "");
  const todayEntry = SOLAR_TERM_GREETINGS.find((e) => e.name === todayName);
  const prev = lunar.getPrevJieQi(false);
  const prevSolar = prev.getSolar();
  const prevDate = new Date(prevSolar.getYear(), prevSolar.getMonth() - 1, prevSolar.getDay());
  const current = todayEntry ?? SOLAR_TERM_GREETINGS.find((e) => e.name === toTraditionalDaoistText(prev.getName()));
  if (!current) return null;
  const daysSince = todayEntry ? 0 : daysBetween(prevDate, now);
  const nextBase = todayEntry
    ? Solar.fromYmd(now.getFullYear(), now.getMonth() + 1, now.getDate() + 1).getLunar()
    : lunar;
  const nextJie = nextBase.getNextJieQi(false);
  const nextSolar = nextJie.getSolar();
  const nextDate = new Date(nextSolar.getYear(), nextSolar.getMonth() - 1, nextSolar.getDay());
  const next = SOLAR_TERM_GREETINGS.find((e) => e.name === toTraditionalDaoistText(nextJie.getName())) ?? null;
  return {
    current,
    daysSince,
    next,
    nextDays: next ? daysBetween(now, nextDate) : null,
    label: daysSince === 0 ? current.name : `${current.name}後第 ${daysSince} 天`,
  };
}

/**
 * 整合曆（Lee 2026-12-24：整合一起就好不用分東西方）。
 * 節氣區間一條，節慶／假期／特殊節日全部合併依日期排序，不標來源、不分東西。
 * 涵蓋農曆節慶＋除夕、國定與固定節日、母親節／感恩節／復活節（真算日期）。
 */
export interface FestivalItem { name: string; daysUntil: number; label: string }
export interface FestivalCalendar {
  term: SolarTermInterval | null;
  /** 今天的節慶／假期／特殊節日（可多個） */
  today: FestivalItem[];
  /** 接下來最近的節點（不含今天，已合併排序） */
  upcoming: FestivalItem[];
}

function festivalLabel(name: string, daysUntil: number): string {
  return daysUntil === 0 ? `今天是${name}` : daysUntil === 1 ? `明天是${name}` : `${name}還有 ${daysUntil} 天`;
}
function specialDates(year: number): Array<{ name: string; date: Date }> {
  const mothers = new Date(year, 4, 1); mothers.setDate(1 + ((7 - mothers.getDay()) % 7) + 7);
  const thanks = new Date(year, 10, 1); thanks.setDate(1 + ((4 - thanks.getDay() + 7) % 7) + 21);
  return [{ name: "母親節", date: mothers }, { name: "感恩節", date: thanks }, { name: "復活節", date: easterDate(year) }];
}
function allFestivalDates(year: number): Array<{ name: string; date: Date }> {
  const out: Array<{ name: string; date: Date }> = [];
  for (const y of [year, year + 1]) {
    for (const r of HOLIDAY_ROWS) out.push({ name: r[2], date: new Date(y, r[0] - 1, r[1]) });
    out.push(...specialDates(y));
  }
  for (const ly of [year - 1, year, year + 1]) {
    for (const [lm, ld, name] of LUNAR_FESTIVAL_ROWS) {
      try { const s = Lunar.fromYmd(ly, lm, ld).getSolar(); out.push({ name, date: new Date(s.getYear(), s.getMonth() - 1, s.getDay()) }); } catch {}
    }
    try { const s = Lunar.fromYmd(ly, 1, 1).getSolar(); out.push({ name: "除夕", date: new Date(s.getYear(), s.getMonth() - 1, s.getDay() - 1) }); } catch {}
  }
  return out;
}
export function festivalCalendar(input: Date = new Date()): FestivalCalendar {
  const now = taipeiToday(input); const y = now.getFullYear();
  const seen = new Set<string>();
  const items = allFestivalDates(y)
    .map((i) => ({ name: i.name, daysUntil: daysBetween(now, i.date) }))
    .filter((i) => i.daysUntil >= 0)
    .sort((a, b) => a.daysUntil - b.daysUntil || a.name.localeCompare(b.name, "zh-Hant"))
    .filter((i) => { const k = `${i.name}@${i.daysUntil}`; if (seen.has(k)) return false; seen.add(k); return true; })
    .map((i) => ({ ...i, label: festivalLabel(i.name, i.daysUntil) }));
  return {
    term: solarTermInterval(input),
    today: items.filter((i) => i.daysUntil === 0),
    upcoming: items.filter((i) => i.daysUntil > 0).slice(0, 2),
  };
}
