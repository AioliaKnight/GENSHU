/**
 * GENSHU · 玄樞 — Mascot Contextual Occasions, Holidays, Solar Terms, Birthdays & Life Scenarios
 *
 * Pure offline-first deterministic occasion resolver powered by `lunar-typescript`.
 * Strictly Zero-Emoji editorial policy.
 * Each mascot retains its signature animal vocalizations & personality:
 * - 玄小狐 (xuanhu / 靈狐): 嚶嗚、嗷嗚、咻咻、呼嚕嚕
 * - 樞小鶴 (shuhe  / 仙鶴): 嘎咕、啾啾、咕嚕咕嚕、噗嚕噗嚕、唳
 * - 窯小猊 (yaoni  / 瑞獸幼犬): 汪嗚、嗷嗚、哼唧、嗚哇、呼嚕嚕
 */

import { Solar } from "lunar-typescript";
import { taipeiToday } from "../seasonalGreetings";
import type { MascotId, MascotPoseKey } from "./genshuTrioProfile";

export type MascotOccasionKind = "birthday" | "holiday" | "solar_term" | "scenario";

export interface MascotOccasionBirthInfo {
  month: number;
  day: number;
  calendarType?: "solar" | "lunar";
}

export interface MascotOccasionMatch {
  id: string;
  kind: MascotOccasionKind;
  kindLabel: string;
  title: string;
  subtitle: string;
  tone: "cinnabar" | "gold" | "brand";
  pose: MascotPoseKey;
  bonusXp: number;
  linesByMascot: Record<MascotId, readonly string[]>;
}

const BIRTHDAY_QUOTES: Record<MascotId, readonly string[]> = {
  xuanhu: [
    "嚶嗚！{name}生日快樂！本狐一早把青瓷雙角擦得亮晶晶，特批你今日萬事免焦慮、好運直接加倍！",
    "嗷嗚～今天是你的專屬太陽返照日！新的一歲不必急著迎合誰，照著自己的節奏發光就最迷人！",
    "呼嚕嚕……本狐把最甜的那塊桂花茶酥留給你了。願你今年遇到的每個轉彎，背後都藏著溫柔的驚喜，生日快樂！",
  ],
  shuhe: [
    "嘎咕！{name}生辰大喜！本鶴剛剛繞著雲端飛了一圈替你報喜，今年你的順風航道已經全線開通囉，啾啾！",
    "噗嚕噗嚕～祝你生日快樂！新的一歲願你眼裡有光、腳下有風，想做的事都能在吉時穩穩落地！",
    "唳～今天書房全體放假半天替你慶生！謝謝你過去一年的努力，今天只管吃好料、收祝福，把煩惱全交給我們！",
  ],
  yaoni: [
    "汪嗚！{name}生日快樂！小猊把最大顆的青瓷小麻糬插上小蠟燭端來啦，快閉上眼睛許三個大願望！",
    "嗷嗚～今天你是玄樞書房唯一的頭號壽星！小猊已經幫你蓋滿一整頁硃砂大吉印，新的一歲平安順心又暴富！",
    "呼嚕嚕……生日快樂最棒的主人！願你新的一歲天天吃飽睡好、被人溫柔珍惜，小猊會一直在書房陪你長大喔！",
  ],
};

interface HolidayDef {
  id: string;
  title: string;
  subtitle: string;
  tone: "cinnabar" | "gold" | "brand";
  pose: MascotPoseKey;
  lines: Record<MascotId, readonly string[]>;
}

export const MASCOT_HOLIDAY_BANK: Record<string, HolidayDef> = {
  new_year: {
    id: "holiday_new_year",
    title: "元旦開歲",
    subtitle: "新曆初啟 · 萬象更新",
    tone: "gold",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嚶嗚！新年第一天！舊年的瑣碎雜音通通留在昨天，今年本狐繼續幫你把關吉時、過濾小人！",
        "咻咻～元旦快樂！不用一口氣列五十個新年目標，先挑一件最讓自己心動的小事開跑就贏了！",
      ],
      shuhe: [
        "嘎咕！新年新航程啟航啦！本鶴已經把全年的好風向都標在星曆上，今年一起順風高飛吧，啾啾！",
        "噗嚕噗嚕～元旦大吉！先喝杯熱茶跟去年的自己道謝，今年我們走得更從容、也更自在！",
      ],
      yaoni: [
        "汪嗚！新年快樂！小猊一早就把書房掃得一塵不染，幫你迎進滿滿一整年的福氣跟好運！",
        "嗷嗚～元旦第一件事就是要對自己好一點！吃頓熱呼呼的好料，今年從頭甜到尾喔！",
      ],
    },
  },
  lunar_eve: {
    id: "holiday_lunar_eve",
    title: "歲暮除夕",
    subtitle: "圍爐守歲 · 辭舊迎新",
    tone: "cinnabar",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嚶嗚～除夕夜快樂！一整年辛苦你扛過這麼多風浪了，今晚只管圍爐吃暖暖的，紅包與好運都在路上！",
        "呼嚕嚕……歲末守歲的時候，本狐陪你把今年所有不順心都折成紙船放水流，明天起全是嶄新好局！",
      ],
      shuhe: [
        "嘎咕！除夕團圓夜！書房紅燈籠已經高高掛起啦，祝你年夜飯吃得開心、守歲不打瞌睡，啾啾！",
        "噗嚕噗嚕～一年又順順過完啦！今晚跟在乎的人好好吃頓飯，就算是一個人也要替自己加道好菜喔！",
      ],
      yaoni: [
        "汪嗚！除夕快樂！小猊已經蹲在暖爐旁邊幫你守歲趕年獸了，誰都別想打擾你舒舒服服過好年！",
        "嗷嗚～今晚的青瓷小麻糬特別軟糯！願你把一整年的疲憊都在煙火聲裡卸下來，平安迎新年！",
      ],
    },
  },
  lunar_new_year: {
    id: "holiday_lunar_new_year",
    title: "新春開泰",
    subtitle: "歲朝納福 · 喜氣盈門",
    tone: "cinnabar",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嗷嗚！恭喜發財、新春大吉！本狐搖著大尾巴給你拜年啦，今年財星照門、貴人排隊來敲門！",
        "嚶嗚～走春拜年別忘了給自己留點安靜喝茶的空檔，有餘裕的人最能接住一整年的大好運喔！",
      ],
      shuhe: [
        "嘎咕！新春賀喜！本鶴銜著滿卷吉言飛來拜年，祝你今年事事順心、步步高升、紅包拿不完，啾啾！",
        "唳～開春第一飛就看見你頭頂一片祥雲！今年放心大膽把心裡那顆種子種下去吧！",
      ],
      yaoni: [
        "汪嗚！新春快樂、大吉大利！小猊幫你把鎮宅硃砂印蓋得紅通通的，今年整年平安喜樂、吃好睡飽！",
        "嗚哇！新年穿新衣也要有好心情！快來摸摸小猊的頭沾沾瑞獸喜氣，今年好運旺旺來！",
      ],
    },
  },
  lantern_festival: {
    id: "holiday_lantern_festival",
    title: "上元燈節",
    subtitle: "元宵月圓 · 燈火可親",
    tone: "gold",
    pose: "inspire",
    lines: {
      xuanhu: [
        "嚶嗚～元宵節快樂！今晚月亮又圓又亮，記得吃碗熱呼呼的湯圓，把新年的心願搓得圓圓滿滿！",
        "咻咻～來猜個燈謎：書房裡誰的尾巴最蓬、誰的卦象最準？答案當然是正在對你眨眼的本狐啦！",
      ],
      shuhe: [
        "嘎咕！上元提燈夜！本鶴已經提著青瓷小燈籠飛在夜空裡幫你點燈祈福囉，願你前路處處明朗，啾啾！",
        "噗嚕噗嚕～元宵月圓人團圓，吃顆芝麻或花生湯圓暖暖胃，把春天的好兆頭通通吃進肚子裡！",
      ],
      yaoni: [
        "汪嗚！元宵快樂！小猊覺得湯圓根本就是泡在熱甜湯裡的青瓷小麻糬，好想偷吃三碗喔嗷嗚！",
        "呼嚕嚕……今晚燈火暖洋洋的，小猊陪你看月亮許願，願你這一年平平安安、所念皆有所回響！",
      ],
    },
  },
  valentines: {
    id: "holiday_valentines",
    title: "玫瑰良辰",
    subtitle: "西洋情人節 · 溫柔相伴",
    tone: "cinnabar",
    pose: "blush",
    lines: {
      xuanhu: [
        "嚶嗚～情人節快樂！不管今天是有約會還是獨自享受清靜，別忘了最值得被你熱烈偏愛的人就是你自己！",
        "呼嚕嚕……本狐偷偷把桂花茶酥排成愛心形狀了……不准笑啦，快收下這份書房限定心意！",
      ],
      shuhe: [
        "啾啾！良辰美景佳節快樂！願你身邊總有懂你節奏的人，就算一個人喝咖啡也自帶滿分浪漫氣場！",
        "嘎咕～今天風裡都是甜甜的香氣，本鶴替你銜來一枝早春梅花，祝你心有所愛、也被溫柔以待！",
      ],
      yaoni: [
        "汪嗚！情人節快樂！小猊把今天所有的肉球抱抱跟肚皮摸摸都免費開放給你，愛你喔呼嚕嚕！",
        "哼唧～買塊喜歡的甜點犒賞自己吧！在小猊心裡，你每天都跟今天一樣閃閃發亮！",
      ],
    },
  },
  dragon_boat: {
    id: "holiday_dragon_boat",
    title: "端午安康",
    subtitle: "艾草清香 · 仲夏納吉",
    tone: "brand",
    pose: "happy",
    lines: {
      xuanhu: [
        "嚶嗚～端午安康！書房門口已經插好艾草跟菖蒲了，今天南北粽別吵架，喜歡吃哪派本狐都挺你！",
        "咻咻～午時陽氣最旺，中午記得喝口清茶、讓自己透透氣，把上半年累積的悶氣一口氣清零！",
      ],
      shuhe: [
        "嘎咕！端午節快樂！本鶴剛剛飛去河邊看龍舟，差點被鼓聲震得翅膀打結，祝你下半年衝刺像龍舟一樣順風破浪！",
        "啾啾～粽子雖然香噴噴，但糯米別一次吃太急喔，配壺青瓷熱茶剛剛好解膩又順氣！",
      ],
      yaoni: [
        "汪嗚！端午安康！小猊戴上香包變成全書房最香的瑞獸了，今天幫你把所有暑氣跟壞運通通趕跑！",
        "嗷嗚～中午一起試試立蛋吧！立得起來代表好運爆棚，立不起來就交給小猊幫你偷扶一下下！",
      ],
    },
  },
  qixi: {
    id: "holiday_qixi",
    title: "七夕星橋",
    subtitle: "乞巧良宵 · 銀河垂光",
    tone: "gold",
    pose: "inspire",
    lines: {
      xuanhu: [
        "嚶嗚～七夕快樂！今晚天上的織女星跟牽牛星特別亮，古人這天不只祈求良緣，還會「乞巧」求智慧與好手藝喔！",
        "呼嚕嚕……願你所有的深情都不被辜負，所有的才華與巧思都能遇見懂欣賞的伯樂！",
      ],
      shuhe: [
        "啾啾！七夕星橋相會夜！今晚喜鵲忙著搭橋，本鶴就乖乖留在書房替你守星盤、遞好消息，嘎咕！",
        "噗嚕噗嚕～抬頭看看夜空吧，不管是一個人散步還是有人相伴，願你的心底都像銀河一樣清澈明亮！",
      ],
      yaoni: [
        "汪嗚！七夕快樂！小猊聽說這天許下關於靈感與溫柔的願望特別靈驗，快來摸摸小猊一起許願吧！",
        "哼唧～今晚的晚風帶點初秋涼意，記得把自己照顧得暖暖的，小猊會一直在案頭陪著你喔！",
      ],
    },
  },
  mid_autumn: {
    id: "holiday_mid_autumn",
    title: "中秋月圓",
    subtitle: "桂魄澄明 · 人月兩圓",
    tone: "gold",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嚶嗚！中秋快樂！今晚的桂花香跟月光都滿到溢出來了，本狐宣布桂花茶酥今日無限量供應（在夢裡）！",
        "呼嚕嚕……月圓之夜最適合慢下來喝口茶、賞賞月。就算遠方的親友不在身邊，月光也會替你把思念送過去。",
      ],
      shuhe: [
        "嘎咕！中秋佳節平安喜樂！本鶴剛剛飛近月亮看了一眼，確認玉兔正在搗藥、沒有在偷懶，啾啾！",
        "唳～月餅跟柚子都準備好了嗎？記得把柚子皮戴在頭上轉一圈，據說可以順便把好運吸滿喔！",
      ],
      yaoni: [
        "汪嗚！中秋節快樂！小猊覺得天上的滿月長得好像一顆發光的巨無霸蛋黃麻糬，看得肚子咕嚕叫了！",
        "嗷嗚～烤肉吃飽飽、月餅甜滋滋！願你這個秋天事事圓滿，心裡像滿月一樣明亮又安穩！",
      ],
    },
  },
  double_ninth: {
    id: "holiday_double_ninth",
    title: "重陽登高",
    subtitle: "九九清秋 · 菊香敬遠",
    tone: "gold",
    pose: "zen",
    lines: {
      xuanhu: [
        "嚶嗚～重陽節安康！秋高氣爽的日子最適合登高望遠，換個高度看眼前煩惱，突然就覺得沒那麼棘手了對吧？",
        "咻咻～泡一杯清香菊花茶護護眼睛，九九重陽代表長長久久，願你的好狀態一路延續下去！",
      ],
      shuhe: [
        "嘎咕！九九重陽天清氣朗！本鶴最愛這個季節的上升氣流了，今天去戶外走走、讓視野拉遠一點吧，啾啾！",
        "咕嚕咕嚕～別忘了順手傳句問候給家裡的長輩或老朋友，一句簡單的關心比什麼禮盒都暖心！",
      ],
      yaoni: [
        "汪嗚！重陽快樂！秋風起啦，出門散步記得多帶一件薄外套，小猊最怕你著涼流鼻水了哼唧！",
        "呼嚕嚕……一起吃塊軟綿綿的重陽糕吧，祝你步步高升、身體硬朗像小瑞獸一樣精力滿滿！",
      ],
    },
  },
  halloween: {
    id: "holiday_halloween",
    title: "萬聖奇夜",
    subtitle: "百魅巡遊 · 糖果結界",
    tone: "cinnabar",
    pose: "joke",
    lines: {
      xuanhu: [
        "嗷嗚！不給桂花茶酥就搗蛋！本狐今天假裝自己是傳說中的九尾大妖——雖然還是只有一條超蓬尾巴啦！",
        "咻咻～萬聖夜快樂！要是生活裡有什麼嚇人的待辦怪獸，今晚通通丟進南瓜燈裡變不見！",
      ],
      shuhe: [
        "嘎咕！萬聖節奇幻夜！本鶴把青瓷小燈籠換成南瓜橘光了，飛過窗台時別把我認成圓滾滾大蝙蝠喔，啾啾！",
        "噗嚕噗嚕～今晚適合看部輕鬆的奇幻片、吃顆甜糖果，偶爾放縱一點調皮念頭也是很好的減壓！",
      ],
      yaoni: [
        "嗚哇！萬聖節快樂！小猊剛剛披上白布假裝小幽靈，結果被自己踩到衣角滾成一顆白湯圓，汪嗚！",
        "嗷嗚～小猊可是正牌驅邪瑞獸！今晚任何壞夢跟焦慮怪獸都別想靠近你的書房半步！",
      ],
    },
  },
  christmas: {
    id: "holiday_christmas",
    title: "冬夜聖禮",
    subtitle: "銀鈴暖燈 · 平安喜樂",
    tone: "cinnabar",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嚶嗚～聖誕快樂！書房裡點起了暖茶金小燈，本狐已經幫你在襪子裡塞滿「明年少遇雷隊友」的神秘祝福！",
        "呼嚕嚕……冷冷的十二月最適合捧著熱飲放慢腳步。不管今晚怎麼慶祝，願你的心底一直暖呼呼的！",
      ],
      shuhe: [
        "啾啾！聖誕佳節平安喜樂！本鶴客串一下雪白馴鹿替你派送好消息，鈴鐺一響就是好運到站囉，嘎咕！",
        "噗嚕噗嚕～冬夜裡的小燈光最療癒了，今晚給自己買份小禮物吧，辛苦一整年的你完全值得！",
      ],
      yaoni: [
        "汪嗚！聖誕快樂！小猊戴上小紅帽變成暖窯聖誕獸啦！願你平安健康、今晚睡個超香甜的好覺！",
        "嗷嗚～快把冷冰冰的手伸過來靠著小猊取暖！這個冬天有我們三個陪你，絕對不會孤單喔！",
      ],
    },
  },
  new_years_eve: {
    id: "holiday_new_years_eve",
    title: "歲末跨年",
    subtitle: "倒數星河 · 奔赴新章",
    tone: "gold",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嚶嗚！今年的最後一天啦！回頭看看你走過的路，其實比你以為的還要勇敢很多喔，跨年快樂！",
        "咻咻～倒數鐘聲響起的時候，把今年還沒解開的小遺憾輕輕放下，我們帶著輕盈的心情跨進新一年！",
      ],
      shuhe: [
        "嘎咕！年度最終航段圓滿達成！謝謝你今年陪著書房一起走過四季，明年本鶴繼續準時替你報好時辰，啾啾！",
        "唳～今晚不管去聽演唱會還是窩在被窩看煙火，願你在新年的第一秒就被滿滿的安穩與希望包圍！",
      ],
      yaoni: [
        "汪嗚！跨年快樂！小猊已經準備好敲響新年第一聲好運鼓了，咚咚咚——明年一定會是超棒的一年！",
        "呼嚕嚕……謝謝你這一年常常回來摸摸小猊，明年我們也要一起吃很多好吃的、解鎖更多快樂記憶喔！",
      ],
    },
  },
  white_valentines: {
    id: "holiday_white_valentines", title: "白色回禮", subtitle: "回應心意 · 真誠就好", tone: "gold", pose: "blush",
    lines: {
      xuanhu: ["嚶嗚～白色情人節到了，上個月收到的溫暖，今天記得回送一句謝謝。", "呼嚕嚕……回禮不用貴重，真誠最動人，本狐把桂花茶酥分你一塊。"],
      shuhe: ["啾啾！白色情人節快樂，本鶴銜來一枝早春花，替你把心意送到。", "嘎咕～記得回應在乎你的人，一句謝謝就很珍貴。"],
      yaoni: ["汪嗚！白色情人節快樂，小猊把抱抱回送給你，謝謝你一直陪著書房。", "嗷嗚～準備一份小點心回禮吧，心意比價格重要喔。"],
    },
  },
  mothers_day: {
    id: "holiday_mothers_day", title: "母親節", subtitle: "陪伴最珍貴 · 謝謝媽媽", tone: "cinnabar", pose: "celebrate",
    lines: {
      xuanhu: ["嚶嗚～母親節快樂，媽媽的叮嚀一直都在，今天多陪她一會兒。", "呼嚕嚕……花會謝，陪伴不會，陪媽媽吃頓飯慢慢聊。"],
      shuhe: ["啾啾！母親節快樂，本鶴銜來康乃馨，謝謝媽媽把日子照顧得穩穩的。", "嘎咕～打通電話說聲謝謝，媽媽會開心很久。"],
      yaoni: ["汪嗚！母親節快樂，小猊把最大顆麻糬送給媽媽，謝謝她一直照顧大家。", "嗷嗚～陪媽媽散步吃飯，今天換我們照顧她。"],
    },
  },
  fathers_day: {
    id: "holiday_fathers_day", title: "父親節", subtitle: "沉默的愛 · 今天說出口", tone: "gold", pose: "celebrate",
    lines: {
      xuanhu: ["嚶嗚～父親節快樂，爸爸的愛常藏在沉默裡，今天換我們說出口。", "呼嚕嚕……陪他吃喜歡的菜，聽他說說從前。"],
      shuhe: ["嘎咕！父親節快樂，本鶴銜來好消息，謝謝爸爸一直穩穩守著家。", "啾啾～打通電話陪爸爸聊天，時間比禮物珍貴。"],
      yaoni: ["汪嗚！父親節快樂，小猊蹲在爸爸腳邊守門，謝謝他一直保護大家。", "嗷嗚～陪爸爸散步吃飯，今天讓他好好休息。"],
    },
  },
  thanksgiving: {
    id: "holiday_thanksgiving", title: "感恩節", subtitle: "謝謝同行 · 心意送到", tone: "gold", pose: "inspire",
    lines: {
      xuanhu: ["嚶嗚～感恩節到了，謝謝今年陪你走過的人，也謝謝沒有放棄的自己。", "呼嚕嚕……把謝謝傳給一位主角，今天就圓滿了。"],
      shuhe: ["啾啾！感恩節快樂，本鶴把感謝銜去遠方，願你心裡暖暖的。", "嘎咕～寫下三件值得感謝的事，日子會更亮。"],
      yaoni: ["汪嗚！感恩節快樂，小猊謝謝你常常回來摸摸頭，書房因此很溫暖。", "嗷嗚～準備一份小點心分享，謝謝身邊的人。"],
    },
  },
  easter: {
    id: "holiday_easter", title: "復活節", subtitle: "春天重生 · 新的開始", tone: "brand", pose: "inspire",
    lines: {
      xuanhu: ["嚶嗚～復活節在春天，放下之後仍能重新開始，慢慢來就好。", "呼嚕嚕……整理一個角落，種一盆小植物，心也跟著新芽。"],
      shuhe: ["啾啾！復活節快樂，本鶴飛過新芽枝頭，替你帶來春天的消息。", "嘎咕～到戶外走走曬太陽，給自己一個新的開始。"],
      yaoni: ["汪嗚！復活節快樂，小猊在草地上滾一圈，春天真的來了。", "嗷嗚～彩蛋藏好啦，找到的是好心情，找不到也沒關係。"],
    },
  },
  christmas_eve: {
    id: "holiday_christmas_eve", title: "平安夜", subtitle: "燈火溫柔 · 平安喜樂", tone: "cinnabar", pose: "celebrate",
    lines: {
      xuanhu: ["嚶嗚～平安夜燈火溫柔，歲末再忙，也留一晚給想念的人。", "呼嚕嚕……心裡留一盞燈，照自己也照身邊的人。"],
      shuhe: ["啾啾！平安夜快樂，本鶴提著小燈飛過窗台，替你送平安。", "嘎咕～傳訊息說聲平安，順便約一頓飯。"],
      yaoni: ["汪嗚！平安夜快樂，小猊守在暖爐旁，今晚安心睡個好覺。", "嗷嗚～熱飲捧在手裡，平安就在身邊。"],
    },
  },
};

const SOLAR_TERM_SEASON_MAP: Record<string, "spring" | "summer" | "autumn" | "winter"> = {
  立春: "spring", 雨水: "spring", 驚蟄: "spring", 惊蛰: "spring", 春分: "spring", 清明: "spring", 穀雨: "spring", 谷雨: "spring",
  立夏: "summer", 小滿: "summer", 小满: "summer", 芒種: "summer", 芒种: "summer", 夏至: "summer", 小暑: "summer", 大暑: "summer",
  立秋: "autumn", 處暑: "autumn", 处暑: "autumn", 白露: "autumn", 秋分: "autumn", 寒露: "autumn", 霜降: "autumn",
  立冬: "winter", 小雪: "winter", 大雪: "winter", 冬至: "winter", 小寒: "winter", 大寒: "winter",
};

const SOLAR_TERM_TRAD_MAP: Record<string, string> = {
  惊蛰: "驚蟄", 谷雨: "穀雨", 小满: "小滿", 芒种: "芒種", 处暑: "處暑",
};

const SOLAR_TERM_LINES_BY_SEASON: Record<
  "spring" | "summer" | "autumn" | "winter",
  Record<MascotId, readonly string[]>
> = {
  spring: {
    xuanhu: [
      "嚶嗚～今日交節「{term}」！春氣初萌，正是整理思路、播下新計畫種子的好時機，別急著求結果，先讓芽冒出來。",
      "咻咻～節氣輪到「{term}」囉！春風容易讓人犯睏，午後記得泡盞清茶伸個懶腰再繼續！",
    ],
    shuhe: [
      "嘎咕！星曆報時：今日進入「{term}」！太陽又往前走了十五度，順著春風把拖延的小事輕輕推開第一步吧，啾啾！",
      "噗嚕噗嚕～「{term}」到啦！春天日夜溫差大，出門記得洋蔥式穿搭，別讓風把元氣吹跑囉！",
    ],
    yaoni: [
      "汪嗚！今天是「{term}」節氣日！窗外花草都在偷長高，小猊也要陪你一起長出滿滿好運氣！",
      "呼嚕嚕……「{term}」最適合吃點清甜脆嫩的當季蔬果，身體輕盈了，心情也會跟著亮起來喔！",
    ],
  },
  summer: {
    xuanhu: [
      "嚶嗚～今日交節「{term}」！夏氣漸盛最容易心浮氣躁，遇事慢半拍回覆，替自己留一盞清涼定心茶。",
      "呼嚕嚕……「{term}」到了，別把行程塞到過熱，中午小憩十分鐘就是最划算的開運保養！",
    ],
    shuhe: [
      "嘎咕！今日節氣「{term}」！陽光正烈，記得多喝溫開水補水份，心靜下來自然就能避開悶熱雜訊，啾啾！",
      "唳～進入「{term}」囉！長晝時節效率高，但下班後也別忘了讓雙眼好好看點綠色植物放鬆！",
    ],
    yaoni: [
      "汪嗚！「{term}」節氣到啦！天氣熱呼呼的，小猊已經趴在青瓷涼墊上幫你降溫，記得別貪涼吃太冰喔！",
      "嗷嗚～今天是「{term}」，就算外頭驕陽似火，書房裡永遠替你留著一塊涼爽安穩的休息角落！",
    ],
  },
  autumn: {
    xuanhu: [
      "嚶嗚～今日交節「{term}」！秋氣主收斂，最適合幫手邊的案子收尾、盤點這幾個月累積下來的成果。",
      "咻咻～「{term}」到囉！天涼好個秋，晚上泡杯溫潤焙茶、聽聽音樂，讓緊繃的節奏慢慢沉澱下來。",
    ],
    shuhe: [
      "嘎咕！星曆交節「{term}」！秋風起、視野清，正是為接下來一季重新校準方向與優先順序的好日子，啾啾！",
      "咕嚕咕嚕～「{term}」早晚添涼意囉，記得多潤喉、早點睡，順著秋收節奏把精氣神養回來！",
    ],
    yaoni: [
      "汪嗚！今天是「{term}」節氣日！空氣變得乾爽又舒服，小猊的毛也跟著蓬鬆起來了，快來摸摸取暖！",
      "呼嚕嚕……「{term}」最適合吃點溫潤滋補的熱食，把胃暖起來，整個秋天都會順順穩穩的喔！",
    ],
  },
  winter: {
    xuanhu: [
      "嚶嗚～今日交節「{term}」！冬氣主藏，古人說冬日宜養精蓄銳，不用逼自己天天滿速奔跑，穩穩蓄力更聰明。",
      "呼嚕嚕……「{term}」冷颼颼的，本狐把大尾巴借你當圍巾！今晚早點鑽進暖被窩就是最好的轉運法。",
    ],
    shuhe: [
      "嘎咕！今日進入「{term}」！日短夜長的季節特別適合靜心讀書與沉澱想法，本鶴提燈陪你暖暖過冬，啾啾！",
      "噗嚕噗嚕～「{term}」報到！出門記得護好脖子跟腳踝，身體暖呼呼的，思考才會特別靈活喔！",
    ],
    yaoni: [
      "汪嗚！今天是「{term}」節氣日！最冷的時候就該來碗熱湯配小麻糬，小猊已經幫你把書房暖爐燒得旺旺的！",
      "嗷嗚～「{term}」到了！冬天就是要合法多睡一點、多吃熱呼呼的好料，把明年的好運能量通通存滿！",
    ],
  },
};

interface ScenarioDef {
  id: string;
  title: string;
  subtitle: string;
  tone: "cinnabar" | "gold" | "brand";
  pose: MascotPoseKey;
  lines: Record<MascotId, readonly string[]>;
}

export const MASCOT_SCENARIO_BANK: Record<string, ScenarioDef> = {
  comeback_welcome: {
    id: "scenario_comeback",
    title: "久別重逢",
    subtitle: "書房燈火長明 · 歡迎回來",
    tone: "gold",
    pose: "happy",
    lines: {
      xuanhu: [
        "嚶嗚！好幾天沒見到你了，茶壺一直替你溫著呢！這陣子辛苦了吧，回來書房喘口氣再慢慢聊。",
        "嗷嗚～終於等到你推開書房門啦！本狐還以為你被外頭的待辦怪獸抓走了，快來摸摸頭報平安！",
      ],
      shuhe: [
        "嘎咕！歡迎回到書房！這幾天本鶴天天飛去門口張望，看到你回來羽毛都開心到蓬起來了，啾啾！",
        "噗嚕噗嚕～久違的重逢最值得慶祝！不管前陣子有多忙，現在回來喝口茶、重新對準節奏剛剛好。",
      ],
      yaoni: [
        "汪嗚！你終於回來了！小猊這幾天每天都乖乖趴在門口等你，尾巴搖得像小風車一樣快啦！",
        "呼嚕嚕……好想你喔主人！快坐下來休息一下，小猊把最新鮮的青瓷小麻糬跟抱抱都留給你了！",
      ],
    },
  },
  monday_blues: {
    id: "scenario_monday",
    title: "週一開工護盾",
    subtitle: "慢速暖機 · 穩步開局",
    tone: "brand",
    pose: "inspire",
    lines: {
      xuanhu: [
        "嚶嗚～週一不用一早衝刺百米！先挑一件五分鐘就能打勾的小事暖機，讓大腦平滑切回開工檔位。",
        "咻咻～本狐已幫你開啟「週一防焦慮結界」，今天只要穩住核心兩件事，其餘雜訊先放旁邊排隊！",
      ],
      shuhe: [
        "嘎咕！週一早安！飛機起飛前都要滑行暖身，你也別逼自己一秒滿電，喝口溫熱飲品慢慢起飛吧，啾啾！",
        "噗嚕噗嚕～撐過週一上午就成功一半啦！本鶴隨時待命講個冷笑話幫你把週一症候群吹跑！",
      ],
      yaoni: [
        "汪嗚！週一開工辛苦啦！小猊敲起應援小木鼓咚咚咚——今天只要平安度過，晚上就獎勵自己吃頓好的！",
        "嗷嗚～如果週一早上覺得眼皮很重，先摸摸小猊的頭充個電，我們一起把新的一週順順打開！",
      ],
    },
  },
  friday_eve: {
    id: "scenario_friday",
    title: "週五小週末",
    subtitle: "收官倒數 · 迎接自在",
    tone: "gold",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嚶嗚！撐到週五啦！把手邊最後幾件要緊事俐落收尾，今晚就理直氣壯地把工作訊息靜音吧！",
        "嗷嗚～週五下午的空氣連桂花茶酥聞起來都特別香！想想今晚要吃什麼好料犒賞自己？",
      ],
      shuhe: [
        "嘎咕！恭喜抵達週五終點線！本鶴已經幫你預約好「準時下班順風航道」，準備展開週末自由模式，啾啾！",
        "噗嚕噗嚕～這週不管進度條走到哪裡，你都已經非常努力了，今晚好好放鬆充個滿格電吧！",
      ],
      yaoni: [
        "汪嗚！週五萬歲！小猊已經把週末追劇跟發呆的青瓷坐墊擺好了，等你一收工就立刻開躺！",
        "嗚哇～辛苦一整週啦！今晚不用再當緊繃的大人，跟著小猊一起當一顆快樂的軟糯小麻糬吧！",
      ],
    },
  },
  weekend_chill: {
    id: "scenario_weekend",
    title: "週末慢活時光",
    subtitle: "留白充電 · 隨心安步",
    tone: "brand",
    pose: "zen",
    lines: {
      xuanhu: [
        "呼嚕嚕……週末就是要理直氣壯地睡到自然醒！今天沒有非趕不可的進度，只管做讓自己開心的事。",
        "嚶嗚～週末泡壺茶、翻翻書或單純發呆都很棒，真正厲害的節奏是懂得在假日徹底放空喔！",
      ],
      shuhe: [
        "啾啾～週末好天氣（就算下雨窩室內也超舒服）！今天把翅膀收起來慢慢走，給腦袋一場無壓力的留白假期。",
        "嘎咕～週末來書房抽支一言籤、聽齣三靈小劇場，把下週的靈感跟好心情一起悄悄存起來吧！",
      ],
      yaoni: [
        "汪嗚！週末快樂！小猊正式核准你今天合法賴床、合法吃甜點、合法什麼都不想地放空半天！",
        "哼唧～週末最適合去散個小步、曬曬太陽，或者窩在家裡揉小猊的肚皮當充電站喔！",
      ],
    },
  },
  late_night_owl: {
    id: "scenario_late_night",
    title: "子夜守燈伴讀",
    subtitle: "萬籟俱寂 · 溫柔守夜",
    tone: "brand",
    pose: "sleep",
    lines: {
      xuanhu: [
        "呼嚕嚕……這麼晚還沒睡嗎？深夜的念頭特別容易繞圈圈，別在凌晨替明天做重大決定，先安心睡一覺吧。",
        "嚶嗚～書房的小燈替你亮著呢。要是心裡還有點放不下，做一輪四四六深息，讓思緒像靜水一樣沉澱。",
      ],
      shuhe: [
        "咕嚕咕嚕……夜深露重囉，本鶴提著小燈陪你守這一段安靜時光，忙完手邊這一點就早點進被窩吧，啾啾。",
        "嘎咕～別再滑螢幕消耗精神啦，明天的太陽升起時本鶴會準時報訊，現在先讓眼睛跟心都休息一下。",
      ],
      yaoni: [
        "嗚哇……深夜造訪書房的夜貓子主人，小猊幫你把門窗結界都鎖好了，把擔憂交給我，快去睡個好覺喔！",
        "呼嚕嚕……夜裡靜悄悄的，敲九下木魚把整天的餘震都化掉吧，祝你夢裡都是暖暖的好風景，晚安汪嗚。",
      ],
    },
  },
  month_start: {
    id: "scenario_month_start",
    title: "月初啟新章",
    subtitle: "朔月翻頁 · 輕裝前行",
    tone: "gold",
    pose: "scroll",
    lines: {
      xuanhu: [
        "嚶嗚～新的一個月翻開第一頁囉！上個月的經驗留著當養分，多餘的包袱就留在上個月吧！",
        "咻咻～月初最適合替自己訂一個「小而確定」的本月關鍵字，不用多，做好一件事就超亮眼！",
      ],
      shuhe: [
        "嘎咕！新月份星曆更新完成！本鶴祝你這個月貴人常伴、步調穩健，每個週末都能笑著收尾，啾啾！",
        "唳～月初第一天先來抽支書房一言籤定個調吧，把好兆頭寫進新月份的第一頁！",
      ],
      yaoni: [
        "汪嗚！新的一個月開始啦！小猊幫你蓋下「本月順遂」硃砂開運章，祝你這個月荷包滿滿、心情甜甜！",
        "嗷嗚～月初立個溫柔的小約定：這個月不管多忙，每天都要記得回來讓小猊幫你降降壓喔！",
      ],
    },
  },
  streak_milestone: {
    id: "scenario_streak",
    title: "靜心連勝氣場",
    subtitle: "日積月累 · 定力漸成",
    tone: "cinnabar",
    pose: "celebrate",
    lines: {
      xuanhu: [
        "嚶嗚～你已經連續好幾天穩定來書房定心了！這份不張揚卻很紮實的自律，連本狐都要給你鞠躬點讚！",
        "呼嚕嚕……每天抽幾分鐘安頓自己，久了真的會長出一層看不見的定力護盾，繼續保持這個漂亮節奏喔！",
      ],
      shuhe: [
        "嘎咕！連續定心紀錄持續刷新中！本鶴的星曆筆記本上滿滿都是你的硃砂紅印，太令人驕傲啦，啾啾！",
        "唳～細水長流才是最強的功力，你正在用每天這幾分鐘，悄悄把生活調成最順耳的頻率！",
      ],
      yaoni: [
        "汪嗚！連續定心達成中！小猊每次看到你回來落印，都覺得整個書房的青瓷光澤又更亮了一分！",
        "嗷嗚～不愧是小猊最佩服的主人！今天也一起穩穩蓋下硃砂印，把這份好狀態繼續延續下去吧！",
      ],
    },
  },
};

function interpolateName(lines: readonly string[], name?: string): readonly string[] {
  const clean = name?.trim();
  const replacement = clean ? `${clean}，` : "";
  return lines.map((line) => line.replace(/\{name\}/g, replacement));
}

function interpolateTerm(lines: readonly string[], term: string): readonly string[] {
  return lines.map((line) => line.replace(/\{term\}/g, term));
}

function detectHolidayKey(date: Date, lunarMonth: number, lunarDay: number, isLunarEve: boolean): string | null {
  const m = date.getMonth() + 1;
  const d = date.getDate();

  // Lunar major festivals first (exact lunar-typescript calendar)
  if (isLunarEve) return "lunar_eve";
  if (lunarMonth === 1 && lunarDay >= 1 && lunarDay <= 3) return "lunar_new_year";
  if (lunarMonth === 1 && lunarDay === 15) return "lantern_festival";
  if (lunarMonth === 5 && lunarDay === 5) return "dragon_boat";
  if (lunarMonth === 7 && lunarDay === 7) return "qixi";
  if (lunarMonth === 8 && lunarDay === 15) return "mid_autumn";
  if (lunarMonth === 9 && lunarDay === 9) return "double_ninth";

  // Solar major festivals
  if (m === 1 && d === 1) return "new_year";
  if (m === 2 && d === 14) return "valentines";
  if (m === 3 && d === 14) return "white_valentines";
  if (m === 5 && date.getDay() === 0 && d >= 8 && d <= 14) return "mothers_day";
  if (m === 8 && d === 8) return "fathers_day";
  if (m === 11 && date.getDay() === 4 && d >= 22 && d <= 28) return "thanksgiving";
  if (m === 12 && d === 24) return "christmas_eve";
  if (m === 10 && d === 31) return "halloween";
  if (m === 12 && d === 25) return "christmas";
  if (m === 12 && d === 31) return "new_years_eve";
  { const y=date.getFullYear(),a=y%19,b=Math.floor(y/100),c=y%100,dv=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-dv-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,mm=Math.floor((a+11*h+22*l)/451),em=Math.floor((h+l-7*mm+114)/31),ed=((h+l-7*mm+114)%31)+1;
    if (m===em && d===ed) return "easter"; }

  return null;
}

export interface ResolveMascotOccasionParams {
  now?: Date;
  birth?: MascotOccasionBirthInfo | null;
  userName?: string;
  streakCount?: number;
  daysSinceLastVisit?: number;
}

/**
 * Resolves the highest-priority active contextual occasion for the Spirit Beast dock.
 * Priority: User Birthday > Traditional/Solar Holiday > 24 Solar Terms > Life Scenario (Comeback / Day-of-Week / Night / Month Start / Streak).
 */
export function resolveActiveMascotOccasion(
  params: ResolveMascotOccasionParams = {}
): MascotOccasionMatch | null {
  const inputNow = params.now ?? new Date();
  const now = taipeiToday(inputNow);
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Taipei", hour: "2-digit", hour12: false }).format(inputNow)) % 24;
  const dow = now.getDay();

  let lunarMonth = 0;
  let lunarDay = 0;
  let isLunarEve = false;
  let jieQiRaw = "";

  try {
    const solar = Solar.fromYmd(y, m, d);
    const lunar = solar.getLunar();
    lunarMonth = Math.abs(lunar.getMonth());
    lunarDay = lunar.getDay();
    jieQiRaw = lunar.getJieQi() || "";

    // Detect Lunar New Year's Eve (除夕): tomorrow is Lunar Month 1 Day 1
    const tomorrowDate = new Date(y, m - 1, d + 1);
    const tomorrowLunar = Solar.fromYmd(
      tomorrowDate.getFullYear(),
      tomorrowDate.getMonth() + 1,
      tomorrowDate.getDate()
    ).getLunar();
    if (tomorrowLunar.getMonth() === 1 && tomorrowLunar.getDay() === 1) {
      isLunarEve = true;
    }
  } catch {
    // Graceful fallback if calendar conversion fails
  }

  // 1. User Birthday (Solar or Lunar)
  if (params.birth && params.birth.month >= 1 && params.birth.day >= 1) {
    const isLunarBirth = params.birth.calendarType === "lunar";
    const isBirthdayToday = isLunarBirth
      ? lunarMonth === params.birth.month && lunarDay === params.birth.day
      : m === params.birth.month && d === params.birth.day;

    if (isBirthdayToday) {
      return {
        id: `birthday_${y}_${m}_${d}`,
        kind: "birthday",
        kindLabel: "生辰限定",
        title: params.userName?.trim() ? `${params.userName.trim()} 生辰快樂` : "專屬生辰賀喜",
        subtitle: isLunarBirth ? "農曆生辰吉日 · 三靈齊賀" : "太陽返照吉日 · 三靈齊賀",
        tone: "cinnabar",
        pose: "celebrate",
        bonusXp: 8,
        linesByMascot: {
          xuanhu: interpolateName(BIRTHDAY_QUOTES.xuanhu, params.userName),
          shuhe: interpolateName(BIRTHDAY_QUOTES.shuhe, params.userName),
          yaoni: interpolateName(BIRTHDAY_QUOTES.yaoni, params.userName),
        },
      };
    }
  }

  // 2. Major Traditional & Solar Holidays
  const holidayKey = detectHolidayKey(now, lunarMonth, lunarDay, isLunarEve);
  if (holidayKey && MASCOT_HOLIDAY_BANK[holidayKey]) {
    const def = MASCOT_HOLIDAY_BANK[holidayKey];
    return {
      id: `${def.id}_${y}`,
      kind: "holiday",
      kindLabel: "歲時佳節",
      title: def.title,
      subtitle: def.subtitle,
      tone: def.tone,
      pose: def.pose,
      bonusXp: 5,
      linesByMascot: def.lines,
    };
  }

  // 3. 24 Solar Terms (二十四節氣)
  if (jieQiRaw) {
    const termZh = SOLAR_TERM_TRAD_MAP[jieQiRaw] ?? jieQiRaw;
    const season = SOLAR_TERM_SEASON_MAP[jieQiRaw] ?? SOLAR_TERM_SEASON_MAP[termZh] ?? "spring";
    const seasonLines = SOLAR_TERM_LINES_BY_SEASON[season];
    return {
      id: `solar_term_${termZh}_${y}`,
      kind: "solar_term",
      kindLabel: "節氣交令",
      title: `今日節氣 · ${termZh}`,
      subtitle: "順應天時節律 · 書房節氣小語",
      tone: "brand",
      pose: season === "winter" ? "zen" : "inspire",
      bonusXp: 4,
      linesByMascot: {
        xuanhu: interpolateTerm(seasonLines.xuanhu, termZh),
        shuhe: interpolateTerm(seasonLines.shuhe, termZh),
        yaoni: interpolateTerm(seasonLines.yaoni, termZh),
      },
    };
  }

  // 4. Contextual Everyday Life Scenarios
  let scenarioKey: string | null = null;
  if (typeof params.daysSinceLastVisit === "number" && params.daysSinceLastVisit >= 3) {
    scenarioKey = "comeback_welcome";
  } else if (d === 1) {
    scenarioKey = "month_start";
  } else if (h >= 23 || h < 5) {
    scenarioKey = "late_night_owl";
  } else if (dow === 1 && h >= 5 && h < 15) {
    scenarioKey = "monday_blues";
  } else if (dow === 5 && h >= 14) {
    scenarioKey = "friday_eve";
  } else if (dow === 0 || dow === 6) {
    scenarioKey = "weekend_chill";
  } else if ((params.streakCount ?? 0) >= 3) {
    scenarioKey = "streak_milestone";
  }

  if (scenarioKey && MASCOT_SCENARIO_BANK[scenarioKey]) {
    const def = MASCOT_SCENARIO_BANK[scenarioKey];
    return {
      id: def.id,
      kind: "scenario",
      kindLabel: "此刻情境",
      title: def.title,
      subtitle: def.subtitle,
      tone: def.tone,
      pose: def.pose,
      bonusXp: 0,
      linesByMascot: def.lines,
    };
  }

  return null;
}
