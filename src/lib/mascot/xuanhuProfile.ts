/**
 * GENSHU · 玄樞 — Official Mascot Character Bible: 玄小狐 (Xuan-Hu)
 *
 * Canonical personality, visual traits, pose metadata, and Song-edition witty
 * whispers (strict Zero-Emoji policy) shared across interactive UI animations.
 */

export type XuanHuPose =
  | "hug-tail"
  | "joy-jump"
  | "mochi-melt"
  | "peek-tail"
  | "coin-shake"
  | "sleep-bubble";

export interface XuanHuPoseMeta {
  id: XuanHuPose;
  title: string;
  subtitle: string;
  imageSrc: string;
  alt: string;
  whispers: readonly string[];
}

export const XUANHU_CHARACTER_BIBLE = {
  nameZh: "玄小狐",
  nameEn: "Xuan-Hu",
  epithet: "玄樞書房・九曜青瓷伴讀靈狐",
  species: "宋窯青瓷靈狐（幼狐體態）",
  palette: {
    celadon: "#3A6D66",
    xuanIvory: "#F8F5EE",
    teaGold: "#82602d",
    cinnabar: "#DC6046",
  },
  signatureTraits: [
    "雙耳內側施以溫潤汝窯青瓷釉色，聽覺敏銳、情緒變化時會微動耳尖",
    "頭頂懸浮一枚茶金細星環，開心時蹦出微星、犯睏或水逆時會歪向一側",
    "額間點有一枚淡硃砂印，呼應玄樞 F6 標誌的硃砂樞眼",
    "頸繫青瓷緞帶領結，占卦時會抱出隨身攜帶的古茶金方孔開元通寶",
    "蓬鬆大尾末梢沾染淡硃砂，緊張時會緊緊抱在懷裡，也能整隻攤平成麻糬",
  ],
  personality:
    "外表軟萌愛撒嬌，內裡卻像熟讀東西六十五部典籍的從容伴讀。堅持玄樞「理性客觀、絕不宿命恐嚇」的原則——順風時替你歡呼，低潮時直接攤成軟麻糬陪你喘口氣。",
  /** Locked visual & animation guardrails to prevent drift across static/video assets */
  canonicalLock: {
    proportion: "約 1:1.1 圓潤二頭身幼狐體態，大頭短肢，線條為均勻溫潤深墨勾線",
    tailRule: "嚴格單尾設計：僅有「一條」蓬鬆大尾，自臀後自然向右側微揚、尾尖染淡硃砂（嚴禁雙尾或多尾）",
    headGear: "頭頂僅懸浮「一枚」古茶金細圓星環，額心點「一枚」淡硃砂印",
    neckwear: "頸部固定繫「一只」汝窯青瓷緞帶領結",
    paletteLock: "主毛色為暖宣紙米白（#F8F5EE），耳內與領結為汝窯青瓷（#3A6D66），星環為古茶金（#82602d），額印與尾尖為淡硃砂（#DC6046）",
    animationSafeZone: "1:1 居中構圖、純宣紙米白背景、固定鏡頭、禁止複雜手持道具變形，動作聚焦於眨眼、耳尖微動、單尾輕擺與茶金星環緩浮",
  },
} as const;

export const XUANHU_POSES: Record<XuanHuPose, XuanHuPoseMeta> = {
  "hug-tail": {
    id: "hug-tail",
    title: "抱尾星星眼",
    subtitle: "開卷迎賓・初見陪伴",
    imageSrc: "/mascot/xuanhu-hug-tail.png",
    alt: "玄小狐抱著大蓬尾的迎賓插畫",
    whispers: [
      "把生辰交給我，幫你翻開原廠手冊。",
      "不必懂任何術語，我陪你一步步看懂。",
      "深呼吸，先從今天最在意的事開始。",
    ],
  },
  "joy-jump": {
    id: "joy-jump",
    title: "開運跳躍",
    subtitle: "定心落印・順風賀喜",
    imageSrc: "/mascot/xuanhu-joy-jump.png",
    alt: "玄小狐開運跳躍歡呼的插畫",
    whispers: [
      "今日定心落印完成，節奏穩得很。",
      "順風窗打開了，今天適合推進關鍵一步。",
      "好狀態難得，把力氣花在最值得的事上。",
    ],
  },
  "mochi-melt": {
    id: "mochi-melt",
    title: "水逆融化麻糬",
    subtitle: "低電安撫・空狀態陪伴",
    imageSrc: "/mascot/xuanhu-mochi-melt.png",
    alt: "玄小狐攤平成軟麻糬的插畫",
    whispers: [
      "能量偏低時，先當一顆軟麻糬也無妨。",
      "風向雜亂的日子，少做決定就是好決定。",
      "暫時留白一下，等心靜了再重新出發。",
    ],
  },
  "peek-tail": {
    id: "peek-tail",
    title: "躲尾暗中觀察",
    subtitle: "十脈印證・問事傾聽",
    imageSrc: "/mascot/xuanhu-peek-tail.png",
    alt: "玄小狐躲在尾巴後面暗中觀察的插畫",
    whispers: [
      "東西十脈都在點頭了，你心裡其實早有答案。",
      "噓——我在幫你留意今天的關鍵細節。",
      "心中默念清楚問題，牌面會給你俐落回應。",
    ],
  },
  "coin-shake": {
    id: "coin-shake",
    title: "鼓臉認真搖銅錢",
    subtitle: "京房六爻・開元通寶候卦",
    imageSrc: "/mascot/xuanhu-coin-shake.png",
    alt: "玄小狐鼓臉認真搖開元通寶銅錢的插畫",
    whispers: [
      "一事一占，心中默念清楚，我替你守住這六爻。",
      "開元通寶落地前，先專注想著眼前這件事。",
      "六爻成卦後，看清阻力比猜測成敗更重要。",
    ],
  },
  "sleep-bubble": {
    id: "sleep-bubble",
    title: "翻肚吹泡泡安睡",
    subtitle: "深夜亥子丑時・靜心養神",
    imageSrc: "/mascot/xuanhu-sleep-bubble.png",
    alt: "玄小狐翻肚吹泡泡安睡的插畫",
    whispers: [
      "夜深宜收心養神，明早再一起看星軌。",
      "把白天的煩惱先寄放在玄樞書房門外吧。",
      "好好睡一覺，本身就是最好的轉運方式。",
    ],
  },
};
