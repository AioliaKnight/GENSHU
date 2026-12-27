/**
 * 2027 流年年曆・文案詞庫（多樣性與順暢度層）。
 *
 * 原則：
 * - 同一意思備多種說法，依月份／生肖確定性輪換（不用 Math.random，
 *   同一人重查結果一致），避免十二個月讀起來像同一句複製貼上。
 * - 術語只在依據層；這裡全是白話，結論先行、生活情境。
 * - 不給未驗證分數、不保證結果、太歲只是其中一項——底線不因換句型而鬆動。
 * - 新增句型先查去重：與既有句重複或只換同義詞的，不收。
 */

/** 確定性挑選：seed 相同永遠同一句 */
export function pickCopy<T>(variants: readonly T[], seed: number): T {
  return variants[Math.abs(seed) % variants.length];
}

/** 逐月節奏句：推進／慢行／日常各五種說法，月份輪換不重複相鄰 */
export const MONTH_RHYTHM: Record<string, readonly string[]> = {
  旺運: [
    "推進月：大事往前推，談判、告白、上線都順勢。",
    "這個月風向站在你這邊，重要決定可以排進來。",
    "適合出手的一個月：把拖著的事做個了結，或開一個新局。",
    "人與時機比較對得上，談條件、見重要的人都挑這個月。",
    "推進月到了——先做最難的那件，後面會順很多。",
  ],
  宜守: [
    "慢行月：先整理與休息，重要決定緩一緩。",
    "這個月宜收不宜放：對帳、備份、把準備做足。",
    "節奏放慢的一個月，適合回頭檢查，不適合硬衝新約。",
    "先養精蓄銳。把睡眠與現金流顧好，下個月再發力。",
    "慢行月：少開新局，多收尾；話說慢一點，合約看仔細一點。",
  ],
  日常: [
    "日常月：照平常節奏走，小步推進就好。",
    "平穩的一個月，適合把日常排整齊，累積小進展。",
    "沒有大風也沒有大浪，專心做手邊的事最划算。",
    "日常月：維持習慣、照顧關係，穩穩往前。",
    "這個月宜守成：把已經在跑的事跑順，不必另開戰場。",
  ],
};

/** 月份主題接句：把紫微流月主題接進白話，三種接法輪換 */
export const MONTH_THEME_JOIN: readonly ((theme: string) => string)[] = [
  (theme) => `這個月的題目在「${theme}」。`,
  (theme) => `生活裡最有感的，會是「${theme}」這一塊。`,
  (theme) => `「${theme}」是這個月的主場，留意對應的人與事。`,
];

/** 各章白話區塊標題：不再每章都叫「白話翻譯」 */
export const PLAIN_TITLES = {
  bazi: "先講人話・今年的氣場",
  ziwei: "先講人話・你走進哪間房",
  astro: "先講人話・行星管你的哪件大事",
  hd: "先講人話・你怎麼用力才順",
  name: "先講人話・名字這張名片",
  taisui: "先講人話・太歲只是註記",
  together: "三套說法，怎麼一起看",
} as const;

/** 分享文案：三語氣各兩種說法，依生肖確定性輪換，朋友圈不撞句 */
export function shareCopy(
  tone: "playful" | "serious" | "invite",
  seed: number,
  v: { zodiac: string; yearLabel: string; tai: string; push: string; slow: string },
): string {
  const url = "https://www.genshu.app/2027";
  const variants: Record<typeof tone, string[]> = {
    playful: [
      `查完了，我屬${v.zodiac}，${v.tai}。安太歲也看水逆：推進月${v.push}別耍廢，慢行月${v.slow}別硬衝。東邊西邊講的不一樣，放在一起看比較不慌。你是哪一派？${url}`,
      `我的 2027 年曆翻完了：屬${v.zodiac}，${v.tai}。大事排${v.push}，${v.slow}先躺平整理。你們的大事排哪個月？${url}`,
    ],
    serious: [
      `我的 2027：${v.yearLabel}，推進月${v.push}，慢行月${v.slow}。八字、紫微、占星、人類圖並列看，不給假分數。命盤看的是季節，日子要自己過。${url}`,
      `2027 推進在${v.push}，慢行在${v.slow}。多套系統並列、標明來源，先看白話再看依據。看完命盤，關掉頁面，好好生活。${url}`,
    ],
    invite: [
      `2027 你是哪一派？安太歲派、水逆派、兩個都怕，還是不信但想看？我屬${v.zodiac}，推進在${v.push}，慢行在${v.slow}。查完貼你的，我們對一下。${url}`,
      `來對月份：我 2027 大事排${v.push}，${v.slow}慢行。你查完貼你的，我們看看誰先推進。${url}`,
    ],
  };
  return pickCopy(variants[tone], seed);
}

/** 邀請文案兩種說法輪換 */
export const INVITE_COPY: readonly string[] = [
  "來查你的 2027 流年年曆：三靈獸陪你看戀愛、金錢、事業六件大事，哪月推進、哪月慢行一格一格標好，免費不用註冊。查完我們對月份。https://www.genshu.app/2027",
  "你的 2027 哪幾個月適合推進大事？免費查流年年曆，六件大事逐項白話講，查完把月份貼出來對一下。https://www.genshu.app/2027",
];

/** 起盤等待句：四套系統各一句，順序固定對應點亮節奏 */
export const CASTING_LINES: readonly string[] = [
  "八字・排十二流月的節奏",
  "紫微・看每月主題在哪",
  "占星・木星土星今年走進哪一宮",
  "人類圖・行運接通哪些開關",
  "姓名學・把你的名字寫在年曆封面",
];
