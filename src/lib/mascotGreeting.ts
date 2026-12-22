import { Solar } from "lunar-typescript";
import type { MascotId } from "./mascot/genshuTrioProfile";
import { taipeiToday, type FiveElement, type SeasonalGreetingResult } from "./seasonalGreetings";
import {
  dayMasterQuote,
  pickFlowRelationQuote,
  pickScenarioQuote,
  pickSeasonQuote,
  pickXiYongQuote,
  type FlowRelationId,
  type MascotLifeScenarioId,
} from "./mascot/mascotScenarioQuoteBank";
import {
  pickJiShenQuote,
  pickJourneyQuote,
  pickLifeMomentQuote,
  pickSlotSceneQuote,
  pickVisitQuote,
  pickWeatherQuote,
  type MascotJourneyStage,
  type MascotLifeMoment,
  type MascotVisitContext,
  type MascotWeatherMood,
} from "./mascot/mascotImmersiveQuoteBank";
import { pickHomeCompanionQuote } from "./mascot/homeCompanionQuoteBank";

/**
 * 靈獸問候敘事庫：依日主、喜用、流日、節氣、時段與靈獸性格組句。
 * 原則：具體到這個人、這一天、這一餐、這一通電話。
 * 禁客服腔模板（「今天的節奏我先替你看好了」類一律不用），
 * 三隻靈獸各有聲音：窯小猊溫暖絮叨、玄小狐冷靜一句、樞小鶴清雅報時。
 * 純函數、日期種子輪替，同日同人同獸看到同一句；不動排盤引擎。
 */

export type DaySlot = "dawn" | "morning" | "noon" | "afternoon" | "evening" | "night";

export interface MascotGreetingInput {
  mascotId: MascotId;
  userName?: string;
  dayMasterGan?: string | null;
  dayMasterElement?: string | null;
  xiYong?: string[] | null;
  seasonal?: SeasonalGreetingResult | null;
  scenario?: MascotLifeScenarioId | null;
  jiShen?: string[] | null;
  weather?: MascotWeatherMood | null;
  lifeMoment?: MascotLifeMoment | null;
  visitContext?: MascotVisitContext | null;
  journeyStage?: MascotJourneyStage | null;
  now?: Date;
}

export interface MascotGreeting {
  headline: string;
  paragraphs: string[];
  lifeTip?: string;
}

const GAN_ELEMENT: Record<string, FiveElement> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};

/** 日主一句生活化側寫：說的是這個人，不是教科書。 */
const GAN_LIFE_LINE: Record<string, string> = {
  甲: "你是甲木，像一棵往上長的樹，方向對了就不怕慢，怕的是被人綁住手腳。",
  乙: "你是乙木，像藤蔓一樣柔軟有韌性，繞得過去的路，你從來不硬撞。",
  丙: "你是丙火，像太陽一樣，怕悶不怕累，心裡有光的時候，整個人都亮。",
  丁: "你是丁火，像一盞燈，火不大，卻照得近處的人安心。",
  戊: "你是戊土，像一座山，穩是你的本事，偶爾也讓別人靠一下沒關係。",
  己: "你是己土，像田裡的土，默默養著身邊的人，自己的累常常最後才說。",
  庚: "你是庚金，像一把刀，講義氣也講效率，軟話你不太會說，心意都在行動裡。",
  辛: "你是辛金，像珠玉一樣細緻，在乎質感也在乎分寸，粗糙的日子你過不慣。",
  壬: "你是壬水，像大江大河，想法多、路子廣，怕的是被困在一個小池子裡。",
  癸: "你是癸水，像清晨的露水，安靜細膩，滋潤別人之前，先別把自己耗乾。",
};

/** 今日五行對應的生活照顧：穿衣、飲食、行程，具體可做。 */
const ELEMENT_CARE: Record<FiveElement, string[]> = {
  木: ["出門走走，曬曬晨光，讓筋骨伸展開。", "今天適合把擱著的計畫往前推一格，木氣主生發。", "吃點青綠色的，眼睛也休息一下，別一直盯著螢幕。"],
  火: ["少喝冰的，胃暖了，心就不慌。", "今天話可以多說一句，火氣幫你把心意送出去。", "傍晚散散步，把白天的熱氣散掉再回家。"],
  土: ["吃一頓熱的、穩的，脾胃安了，人就安了。", "今天適合整理桌面和帳目，土氣主收納。", "事情一件一件來，急不得，穩穩的反而快。"],
  金: ["把話說清楚、說簡短，今天金氣幫你斷捨離。", "深呼吸幾次，肺氣順了，腦子也清楚。", "該放下的小事今天放下，留力氣給重要的人。"],
  水: ["多喝溫水，早點休息，水氣養的是你的底氣。", "今天適合靜下來想事情，答案常在安靜裡浮出來。", "出門多穿一件，護好腰和腳踝，別讓寒氣鑽空子。"],
};

const GENERATES: Record<FiveElement, FiveElement> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const CONTROLS: Record<FiveElement, FiveElement> = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };

function slotOf(hour: number): DaySlot {
  if (hour < 5) return "night";
  if (hour < 8) return "dawn";
  if (hour < 11) return "morning";
  if (hour < 14) return "noon";
  if (hour < 18) return "afternoon";
  if (hour < 23) return "evening";
  return "night";
}

const SLOT_GREETING: Record<DaySlot, string> = {
  dawn: "天還沒亮透，你就醒了",
  morning: "早安",
  noon: "午安",
  afternoon: "下午好",
  evening: "晚上好",
  night: "夜深了",
};

/** 三隻靈獸的聲音：同一個時段，說法完全不同。 */
const VOICE_OPENERS: Record<MascotId, Record<DaySlot, string[]>> = {
  yaoni: {
    dawn: ["我剛把書房的燈點上，你就來了。", "天還灰灰的，先喝口熱水再說話。", "這麼早醒，昨晚睡得還好嗎？"],
    morning: ["我把今天的湯都燉上了，你慢慢來。", "早餐吃了沒？沒吃的話先去吃，我等你。", "今天也要好好吃飯，我盯著你喔。"],
    noon: ["忙到現在，肩膀放下來，喝口水。", "午餐別隨便扒兩口，胃會記仇的。", "坐下來歇十分鐘，天不會塌。"],
    afternoon: ["下午容易犯睏，我陪你撐過去。", "累了就靠一下，我的肚子借你。", "再忙也記得起來走動，腰會謝謝你。"],
    evening: ["今天辛苦了，回家路上慢一點。", "晚餐吃點熱的，把一天的疲勞泡軟。", "到家先洗手換衣服，把外面的事留在門外。"],
    night: ["還沒睡呀，我陪你坐一下，不催你。", "腦子停不下來的時候，數數我的雲紋。", "明天再想也不遲，先讓眼睛休息。"],
  },
  xuanhu: {
    dawn: ["醒這麼早，心裡有事。", "天未亮，人先醒，說吧。", "清晨的腦子最清楚，別浪費在焦慮上。"],
    morning: ["今天只抓一件最重要的事，其餘放行。", "出門前照照鏡子，精神先到位。", "話少一點，事做準一點。"],
    noon: ["上午的帳，中午結清，下午輕裝。", "吃飯時別想工作，胃不是會議室。", "卡住的事，換個角度就通了。"],
    afternoon: ["下午的疲勞是假的，站起來就醒了。", "回訊息前停三秒，省很多麻煩。", "今天的力氣，留兩成給家人。"],
    evening: ["今天做得夠了，剩下的交給明天。", "回家路上想想，今天哪一刻最值得。", "夜裡不做重大決定，記住。"],
    night: ["睡不著就別硬躺，起來喝杯溫水。", "心事寫下來，腦子就肯放人了。", "明天自有明天的解法。"],
  },
  shuhe: {
    dawn: ["晨光初露，宜開卷，宜立志。", "我已銜來今日的星訊，慢慢看。", "露水未乾的日子，心也清亮。"],
    morning: ["晨鐘已響，今日宜從容啟程。", "風從東邊來，是個好兆頭。", "先定心，再定行程。"],
    noon: ["日正當中，宜小憩，宜養神。", "午間的茶，喝慢一點。", "陽氣最盛時，記得留一點陰涼給自己。"],
    afternoon: ["日影西斜，事情也該收尾了。", "下午的風適合整理思緒。", "未完之事，寫下來，明日再續。"],
    evening: ["暮色四合，歸鳥入林，你也該回家了。", "晚霞好看，別只顧著低頭走路。", "一天將盡，感謝今日的自己。"],
    night: ["月上中天，宜安眠，宜放下。", "星子都睡了，你也睡吧。", "夜裡的安靜，是給明天的禮物。"],
  },
};

/** 無節氣節點時的日常場景句：華人生活日常，不說空話。 */
const DAILY_SCENES: Record<MascotId, string[]> = {
  yaoni: [
    "冰箱裡有什麼？今晚煮點熱的，配一碗白飯，就是好日子。",
    "給家人傳個訊息吧，不用大事，一句吃飽沒就夠暖。",
    "陽台的花該澆水了，你也該曬曬太陽了。",
    "把手機放遠一點，陪身邊的人好好吃頓飯。",
    "今天路過便利商店，買個熱飲給自己，算我請的。",
    "衣櫃裡那件外套拿出來穿，別總穿同一件撐場面。",
    "泡個腳再睡，十分鐘，勝過滑手機一小時。",
    "想念誰就打給誰，電話費不貴，惦記很貴。",
  ],
  xuanhu: [
    "今天的難題，拆小了就不難。先做最小的那一步。",
    "別人怎麼看你，不重要；你怎麼過日子，才重要。",
    "錢的事慢慢算，急著翻本的，通常先翻車。",
    "把承諾說小一點，把事情做完一點。",
    "累的時候別做決定，餓的時候別吵架。",
    "你的好，不需要所有人懂，懂的人會留下。",
    "慢不是輸，亂才是。穩住節奏。",
    "今天不跟任何人比，只跟昨天的自己比。",
  ],
  shuhe: [
    "窗外有風，適合把心事晾一晾。",
    "泡一壺茶，看茶葉沉下去，心也沉下去。",
    "日子如水，流過去的就讓它流過去。",
    "讀兩頁書，勝過刷兩百條訊息。",
    "抬頭看看天，雲走得慢，人也可以慢。",
    "把感謝說出口，今天就多一個好人緣。",
    "整理書桌，就是整理心緒。",
    "早睡一小時，明天的你會感謝今晚的你。",
  ],
};

function pick<T>(arr: readonly T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function daySeed(date: Date): number {
  return Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
}

/** 流日干支與五行（既有曆法庫，顯示用，不動引擎）。 */
export function todayFlowDay(now: Date = new Date()): { ganZhi: string; element: FiveElement } {
  const t = taipeiToday(now);
  const lunar = Solar.fromYmd(t.getFullYear(), t.getMonth() + 1, t.getDate()).getLunar();
  const ganZhi = lunar.getDayInGanZhi();
  const element = GAN_ELEMENT[ganZhi.charAt(0)] ?? "土";
  return { ganZhi, element };
}

function personalLine(input: MascotGreetingInput, seed: number): string | null {
  const { dayMasterGan, xiYong, mascotId } = input;
  const flow = todayFlowDay(input.now ?? new Date());
  const parts: string[] = [];
  const ganLine = dayMasterQuote(dayMasterGan, mascotId) ?? (dayMasterGan ? GAN_LIFE_LINE[dayMasterGan] : null);
  if (ganLine) parts.push(ganLine);
  const xi = (xiYong ?? []).filter(Boolean);
  const dmElement = dayMasterGan ? GAN_ELEMENT[dayMasterGan] : undefined;
  let relation: FlowRelationId | null = null;
  if (xi.includes(flow.element)) relation = "xi_yong_day";
  else if (dmElement && GENERATES[flow.element] === dmElement) relation = "generates_me";
  else if (dmElement && CONTROLS[flow.element] === dmElement) relation = "controls_me";
  else if (dmElement && GENERATES[dmElement] === flow.element) relation = "i_generate";
  else if (dmElement && CONTROLS[dmElement] === flow.element) relation = "i_control";
  else if (dmElement && dmElement === flow.element) relation = "same_element";
  if (relation) {
    parts.push(`今天是${flow.ganZhi}日。${pickFlowRelationQuote(relation, mascotId, seed)}`);
  } else if (dayMasterGan) {
    parts.push(`今天是${flow.ganZhi}日，屬${flow.element}。`);
  }
  const ji = (input.jiShen ?? []).filter(Boolean);
  if (ji.includes(flow.element) && relation !== "xi_yong_day") {
    const jiLine = pickJiShenQuote([flow.element], mascotId, seed + 23);
    if (jiLine) parts.push(jiLine);
  }
  const xiLine = pickXiYongQuote(xi, mascotId, seed + 17);
  if (xiLine && relation !== "xi_yong_day") parts.push(xiLine);
  parts.push(pick(ELEMENT_CARE[flow.element], seed + flow.element.charCodeAt(0)));
  return parts.length > 0 ? parts.join("") : null;
}

const WEEKDAY_SCENARIO: MascotLifeScenarioId[] = [
  "alone_time", "work_pressure", "learning", "health_body",
  "decision_crossroad", "family_call", "celebration",
];

export function composeMascotGreeting(input: MascotGreetingInput): MascotGreeting {
  const now = input.now ?? new Date();
  const taipeiHour = Number(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Taipei", hour: "2-digit", hour12: false }).format(now),
  );
  const slot = slotOf(Number.isFinite(taipeiHour) ? taipeiHour % 24 : now.getHours());
  const seed = daySeed(taipeiToday(now)) + [...input.mascotId].reduce((a, c) => a + c.charCodeAt(0), 0) * 7 + slot.length * 13;
  const name = input.userName?.trim();
  const opener = pick(VOICE_OPENERS[input.mascotId][slot], seed);
  const seasonal = input.seasonal ?? null;

  const headline = seasonal && seasonal.daysUntil === 0
    ? `${name ? `${name}，` : ""}${SLOT_GREETING[slot]}。今天是${seasonal.entry.name}。`
    : `${name ? `${name}，` : ""}${SLOT_GREETING[slot]}。${opener}`;

  const paragraphs: string[] = [];
  const personal = personalLine(input, seed);
  if (seasonal && seasonal.daysUntil >= 0) {
    if (seasonal.daysUntil !== 0) {
      paragraphs.push(
        seasonal.daysUntil > 0
          ? `再過 ${seasonal.daysUntil} 天就是${seasonal.entry.name}了，先把日子過穩，節日自然有味道。`
          : `${seasonal.entry.name}已過，現在走在往${seasonal.nextName ?? "下一個節氣"}的路上${seasonal.nextDays ? `，還有 ${seasonal.nextDays} 天` : ""}。順著節氣慢慢過，不用急。`,
      );
    }
    paragraphs.push(opener);
    paragraphs.push(`「${seasonal.entry.quote}」`);
    if (personal) paragraphs.push(personal);
    return { headline, paragraphs, lifeTip: seasonal.entry.lifeTip };
  }

  if (personal) paragraphs.push(personal);
  if (seasonal && seasonal.daysUntil < 0) {
    paragraphs.push(
      `${seasonal.entry.name}已過，往${seasonal.nextName ?? "下一個節氣"}還有 ${seasonal.nextDays ?? ""} 天。順著節氣慢慢過。`,
    );
  }
  const taipeiDate = taipeiToday(now);
  const scenario = input.scenario ?? WEEKDAY_SCENARIO[taipeiDate.getDay()];
  // 首頁卡片只留一段生活情境：指定情境優先，否則情境／季節／日常三池輪替，維持減法。
  if (input.journeyStage) {
    paragraphs.push(pickJourneyQuote(input.journeyStage, input.mascotId, seed + 71));
  } else if (input.lifeMoment) {
    paragraphs.push(pickLifeMomentQuote(input.lifeMoment, input.mascotId, seed + 73));
  } else if (input.weather) {
    paragraphs.push(pickWeatherQuote(input.weather, input.mascotId, seed + 79));
  } else if (input.visitContext) {
    paragraphs.push(pickVisitQuote(input.visitContext, input.mascotId, seed + 83));
  } else if (input.scenario) {
    paragraphs.push(pickScenarioQuote(scenario, input.mascotId, seed + 31));
  } else if (seed % 6 === 0) {
    paragraphs.push(pickSeasonQuote(taipeiDate.getMonth() + 1, input.mascotId, seed + 47));
  } else if (seed % 6 === 1) {
    paragraphs.push(pickScenarioQuote(scenario, input.mascotId, seed + 31));
  } else if (seed % 6 === 2) {
    paragraphs.push(pickSlotSceneQuote(slot, input.mascotId, seed + 61));
  } else if (seed % 6 === 3) {
    paragraphs.push(pick(DAILY_SCENES[input.mascotId], seed + 59));
  } else {
    // 首頁陪伴專庫：時段／關係／生活／節氣／身體／收尾六類確定性輪替。
    paragraphs.push(pickHomeCompanionQuote({ mascotId: input.mascotId, slot, seed: seed + 97 }));
  }
  return { headline, paragraphs };
}
