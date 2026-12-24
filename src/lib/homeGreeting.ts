/**
 * 首頁問候共用層：時辰問候庫與計算只此一份。
 * AppHomeClient（時辰卡）、MascotHeroCard（靈獸問候）、GenshuHero（節氣字）
 * 共用 useHomeGreeting 一次計算，不再各自 resolveSeasonalGreeting。
 * 時辰與日期一律 Asia/Taipei，海外裝置不錯時。
 */

interface ShichenGreetingSlot {
  shichen: string;
  hours: readonly number[];
  variants: readonly { greeting: string; cue: string }[];
}

export const SHICHEN_GREETINGS: readonly ShichenGreetingSlot[] = [
  {
    shichen: "子時",
    hours: [23, 0],
    variants: [
      { greeting: "夜深了", cue: "把白天的事放到明天，先讓神經系統靜下來" },
      { greeting: "子夜靜好", cue: "別在這個點重寫整個人生計畫，先讓自己好好睡一覺" },
      { greeting: "夜色已深", cue: "今天撐到這裡已經足夠，剩下的交給明早的清醒" },
      { greeting: "還沒睡嗎", cue: "把手機亮度調低一點，思緒會跟著慢慢沉澱下來" },
      { greeting: "安靜的深夜", cue: "此刻不需要回答任何人的期待，只管照顧好自己的休息" },
    ],
  },
  {
    shichen: "丑時",
    hours: [1, 2],
    variants: [
      { greeting: "凌晨時分", cue: "城市最安靜的兩小時，還醒著就先喝口溫水" },
      { greeting: "深宵未眠", cue: "夜裡想不通的事，往往天亮後十分鐘就會有答案" },
      { greeting: "萬籟俱靜", cue: "如果腦袋還在轉，先把念頭記在紙上再安心躺平" },
      { greeting: "凌晨好", cue: "別急著跟失眠對抗，把呼吸放慢就是很好的休息" },
      { greeting: "夜半片刻", cue: "把肩膀鬆開、下巴放鬆，明天還有大把時間慢慢來" },
    ],
  },
  {
    shichen: "寅時",
    hours: [3, 4],
    variants: [
      { greeting: "天快亮了", cue: "破曉前的空氣最清澈，醒得早就不必急著趕進度" },
      { greeting: "黎明前夕", cue: "趁世界還沒吵起來，安靜替自己泡杯熱茶或再補個眠" },
      { greeting: "早起的人", cue: "清晨前的專注力很純粹，適合只做一件對你最重要的事" },
      { greeting: "微光將至", cue: "這段安靜完全屬於你，不必急著打開任何工作訊息" },
      { greeting: "破曉時分", cue: "深吸一口清晨的氣息，照自己的步調開啟這一天" },
    ],
  },
  {
    shichen: "卯時",
    hours: [5, 6],
    variants: [
      { greeting: "早安", cue: "晨光剛亮，先看一眼今日節奏，替重要決定留好餘裕" },
      { greeting: "清晨好", cue: "醒來後先給自己十分鐘安靜，比立刻滑訊息更能穩住一整天" },
      { greeting: "日出時分", cue: "今天不必把清單全部填滿，先挑出最關鍵的一件事" },
      { greeting: "早安，新的一天", cue: "先喝一杯溫水、伸展一下肩膀，讓身體慢慢開機" },
      { greeting: "朝氣初起", cue: "晨間的頭腦最沒有雜訊，適合想清楚今天想守住的界線" },
    ],
  },
  {
    shichen: "辰時",
    hours: [7, 8],
    variants: [
      { greeting: "早安", cue: "吃頓好好坐下來的早餐，體力到位判斷力才會在線上" },
      { greeting: "上午好", cue: "通勤或開工前看一眼今日重點，能省下不少臨時分心" },
      { greeting: "早安，準備出發", cue: "別被別人的急件搶走開場，先把你自己的主軸定下來" },
      { greeting: "晨間節奏", cue: "今天適合從最小可行的第一步開始，動起來就會順了" },
      { greeting: "早安", cue: "把最需要專注力的任務排在上午，效率會比午後高出一截" },
    ],
  },
  {
    shichen: "巳時",
    hours: [9, 10],
    variants: [
      { greeting: "上午好", cue: "現在是思緒最俐落的黃金時段，把力氣留給核心推進" },
      { greeting: "進入狀態了嗎", cue: "關掉非必要通知，一次只處理一個畫面會輕鬆許多" },
      { greeting: "上午順心", cue: "別再替還沒送出的版本反覆潤飾，先推進下一個節點" },
      { greeting: "專注時段", cue: "把最難啃的那件事先解決掉，整天心裡都會輕盈很多" },
      { greeting: "早安", cue: "遇到臨時插隊的請求，你有權力先確認優先順序再回覆" },
    ],
  },
  {
    shichen: "午時",
    hours: [11, 12],
    variants: [
      { greeting: "午安", cue: "暫時離開螢幕吃頓熱飯，休息本來就是效率的一部分" },
      { greeting: "中午好", cue: "上半場辛苦了，讓眼睛和腦袋放空十五分鐘再繼續" },
      { greeting: "日正當中", cue: "別一邊配著工作訊息一邊吃飯，給自己一段真正的午休" },
      { greeting: "午間換氣", cue: "稍微起身走動一下，下午的專注力會比硬撐穩得多" },
      { greeting: "午安", cue: "上午沒做完的事不會跑掉，先填飽肚子下午更好解決" },
    ],
  },
  {
    shichen: "未時",
    hours: [13, 14],
    variants: [
      { greeting: "午後好", cue: "下午開局適合整理與對話，把零散訊息一次收口" },
      { greeting: "午後時光", cue: "如果眼皮有點沉，先喝口溫茶或散步五分鐘再切回工作" },
      { greeting: "下午好", cue: "別同時開五個分頁消耗注意力，選一件收尾最有成就感" },
      { greeting: "微調步調", cue: "上午的計畫若略有變動無妨，順勢調整往往更省力" },
      { greeting: "午後從容", cue: "替自己保留一段不被打擾的時間，慢慢把細節磨到位" },
    ],
  },
  {
    shichen: "申時",
    hours: [15, 16],
    variants: [
      { greeting: "下午好", cue: "午後最容易被雜訊拉走，把重心收回到今天必完成的三件事" },
      { greeting: "三四點了", cue: "站起來伸個懶腰、補點水分，別在疲累時做重大承諾" },
      { greeting: "午後收斂", cue: "把拖了幾天的那封回覆送出去，下班前心裡會清爽很多" },
      { greeting: "日斜西窗", cue: "離收工不遠了，整理好收尾清單就不必把焦慮帶回家" },
      { greeting: "下午順心", cue: "需要點靈感的話，不妨換個角度看一眼今日的十脈提醒" },
    ],
  },
  {
    shichen: "酉時",
    hours: [17, 18],
    variants: [
      { greeting: "傍晚好", cue: "把今天完成的事劃上句號，允許自己準時切換回生活模式" },
      { greeting: "日落時分", cue: "辛苦了一整天，今晚替自己挑一頓舒心的晚餐吧" },
      { greeting: "傍晚時光", cue: "還沒收尾的瑣事就留給明天，下班後的時間應該屬於你" },
      { greeting: "暮色微起", cue: "回顧今天做對的一件小事，比檢討沒做完的清單更有力量" },
      { greeting: "下班了嗎", cue: "深呼吸三次，把白天的忙碌留在門外再走進夜晚" },
    ],
  },
  {
    shichen: "戌時",
    hours: [19, 20],
    variants: [
      { greeting: "晚安", cue: "夜晚適合留給自己或在乎的人，少滑一點讓人焦慮的動態" },
      { greeting: "晚上好", cue: "把步調放慢半拍，讀幾頁書、散個步，讓身心慢慢回溫" },
      { greeting: "夜色漸濃", cue: "今天的情緒與體感值得花十五秒記錄下來，留給未來的自己" },
      { greeting: "晚間靜好", cue: "不需要把每個晚上都過得很上進，單純放空也是很好的充電" },
      { greeting: "晚上好", cue: "如果想釐清心裡某個念頭，安靜抽張牌或看看流日提醒吧" },
    ],
  },
  {
    shichen: "亥時",
    hours: [21, 22],
    variants: [
      { greeting: "晚安前", cue: "鬆開肩膀與眉心，不必在今晚把所有答案都想透" },
      { greeting: "夜靜了", cue: "睡前二十分鐘把手機放遠一點，明早醒來思路會格外清明" },
      { greeting: "準備休息了嗎", cue: "別在腦中反覆彩排明天的對話，今天你已經盡力了" },
      { greeting: "靜夜安神", cue: "洗個熱水澡、泡杯無咖啡因熱茶，讓身體知道今天安全結束了" },
      { greeting: "晚安", cue: "把沒解開的題折好放進明天，今晚只管好好睡上一覺" },
    ],
  },
];

export function computeLiveShichenMeta(now: Date = new Date()): {
  shichen: string;
  greeting: string;
  cue: string;
  dateLabel: string;
} {
  const taipei = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Taipei" }));
  const h = taipei.getHours();
  const slotIdx = SHICHEN_GREETINGS.findIndex((g) => g.hours.includes(h));
  const slot = SHICHEN_GREETINGS[slotIdx >= 0 ? slotIdx : 4];
  const dayOfYear = Math.floor(
    (taipei.getTime() - new Date(taipei.getFullYear(), 0, 0).getTime()) / 86_400_000
  );
  const variant = slot.variants[(dayOfYear + Math.max(0, slotIdx)) % slot.variants.length];
  const dateLabel = taipei.toLocaleDateString("zh-TW", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
  });
  return {
    shichen: slot.shichen,
    greeting: variant.greeting,
    cue: variant.cue,
    dateLabel,
  };
}

