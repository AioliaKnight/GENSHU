import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { buildAlmanacPersonalNote } from "../data/palaceAndTransitNarrativeDB";
import { TWENTY_EIGHT_MANSIONS_DB } from "../data/almanacDailyGodsDB";

/**
 * Deep Classical Almanac Telemetry Engine (彭祖百忌、二十八宿、胎神占方、財喜福神方位與個人生肖沖煞)
 */

export interface DailyAlmanacDeepInfo {
  dateStr: string;
  dayGanZhi: string;
  pengZuGan: string;
  pengZuZhi: string;
  xiu28: string;
  xiuLuck: string;
  mansionCanon?: {
    classicalQuote: string;
    citation: string;
    meaning: string;
    modernTip: string;
  };
  taiShen: string;
  caiShenDir: string;
  xiShenDir: string;
  fuShenDir: string;
  chongDesc: string;
  shaDir: string;
  personalZodiacRelation: {
    userZodiac: string;
    status: "本命相沖宜慎" | "本命相刑留意" | "本命相害留意" | "三合六合相助" | "平穩無沖";
    tone: "cinnabar" | "gold" | "jade" | "indigo";
    note: string;
  };
}

const ZODIAC_TO_BRANCH: Record<string, string> = {
  鼠: "子", 牛: "丑", 虎: "寅", 兔: "卯", 龍: "辰", 蛇: "巳",
  馬: "午", 羊: "未", 猴: "申", 雞: "酉", 狗: "戌", 豬: "亥",
  龙: "辰", 马: "午", 鸡: "酉", 猪: "亥",
};

const CLASH_PAIR: Record<string, string> = {
  子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅",
  卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳",
};

const HARM_PAIR: Record<string, string> = {
  子: "未", 未: "子", 丑: "午", 午: "丑", 寅: "巳", 巳: "寅",
  卯: "辰", 辰: "卯", 申: "亥", 亥: "申", 酉: "戌", 戌: "酉",
};

const SIX_HARMONY_PAIR: Record<string, string> = {
  子: "丑", 丑: "子", 寅: "亥", 亥: "寅", 卯: "戌", 戌: "卯",
  辰: "酉", 酉: "辰", 巳: "申", 申: "巳", 午: "未", 未: "午",
};

const THREE_HARMONY_MAP: Record<string, string[]> = {
  子: ["申", "辰"], 申: ["子", "辰"], 辰: ["子", "申"],
  丑: ["巳", "酉"], 巳: ["丑", "酉"], 酉: ["丑", "巳"],
  寅: ["午", "戌"], 午: ["寅", "戌"], 戌: ["寅", "午"],
  卯: ["亥", "未"], 亥: ["卯", "未"], 未: ["卯", "亥"],
};

const PUNISH_MAP: Record<string, string[]> = {
  子: ["卯"], 卯: ["子"],
  寅: ["巳", "申"], 巳: ["寅", "申"], 申: ["寅", "巳"],
  丑: ["戌", "未"], 戌: ["丑", "未"], 未: ["丑", "戌"],
  辰: ["辰"], 午: ["午"], 酉: ["酉"], 亥: ["亥"],
};

export function computeDailyAlmanacDeep(
  dateStr: string,
  userZodiacRaw = "龍"
): DailyAlmanacDeepInfo {
  const [y, m, d] = dateStr.split("-").map(Number);
  const now = new Date();
  const solar = Solar.fromYmd(y || now.getFullYear(), m || (now.getMonth() + 1), d || now.getDate());
  const lunar = solar.getLunar();

  const dayGanZhi = lunar.getDayInGanZhi();
  const dayBranch = dayGanZhi.slice(1);
  const userZodiac = toTraditionalDaoistText(userZodiacRaw.trim().slice(-1) || "龍");
  const userBranch = ZODIAC_TO_BRANCH[userZodiac] || "辰";

  const xiu28 = toTraditionalDaoistText(`${lunar.getXiu()}${lunar.getZheng()}${lunar.getAnimal()}`);
  const xiuLuck = toTraditionalDaoistText(lunar.getXiuLuck());
  const mansionRow =
    TWENTY_EIGHT_MANSIONS_DB[toTraditionalDaoistText(lunar.getXiu())] || TWENTY_EIGHT_MANSIONS_DB["角"];
  const caiShenDir = toTraditionalDaoistText(lunar.getDayPositionCaiDesc());
  const xiShenDir = toTraditionalDaoistText(lunar.getDayPositionXiDesc());

  let relationKind: "clash" | "punish" | "harm" | "sixHarmony" | "threeHarmony" | "neutral" = "neutral";
  if (CLASH_PAIR[userBranch] === dayBranch) {
    relationKind = "clash";
  } else if (HARM_PAIR[userBranch] === dayBranch) {
    relationKind = "harm";
  } else if (PUNISH_MAP[userBranch]?.includes(dayBranch)) {
    relationKind = "punish";
  } else if (SIX_HARMONY_PAIR[userBranch] === dayBranch) {
    relationKind = "sixHarmony";
  } else if (THREE_HARMONY_MAP[userBranch]?.includes(dayBranch)) {
    relationKind = "threeHarmony";
  }

  const synthesized = buildAlmanacPersonalNote({
    dayBranch,
    userZodiac,
    userBranch,
    relationKind,
    xiu28,
    xiuLuck,
    caiShenDir,
    xiShenDir,
  });

  return {
    dateStr,
    dayGanZhi,
    pengZuGan: toTraditionalDaoistText(lunar.getPengZuGan()),
    pengZuZhi: toTraditionalDaoistText(lunar.getPengZuZhi()),
    xiu28,
    xiuLuck,
    mansionCanon: mansionRow
      ? {
          classicalQuote: mansionRow.classicalQuote,
          citation: mansionRow.citation,
          meaning: mansionRow.meaning,
          modernTip: mansionRow.modernTip,
        }
      : undefined,
    taiShen: toTraditionalDaoistText(lunar.getDayPositionTai()),
    caiShenDir,
    xiShenDir,
    fuShenDir: toTraditionalDaoistText(lunar.getDayPositionFuDesc()),
    chongDesc: toTraditionalDaoistText(lunar.getDayChongDesc()),
    shaDir: toTraditionalDaoistText(lunar.getDaySha()),
    personalZodiacRelation: {
      userZodiac,
      status: synthesized.status,
      tone: synthesized.tone,
      note: synthesized.note,
    },
  };
}
