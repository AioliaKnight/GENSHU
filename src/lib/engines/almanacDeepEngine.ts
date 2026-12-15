import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";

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
  taiShen: string;
  caiShenDir: string;
  xiShenDir: string;
  fuShenDir: string;
  chongDesc: string;
  shaDir: string;
  personalZodiacRelation: {
    userZodiac: string;
    status: "本命相沖宜慎" | "本命相害留意" | "三合六合相助" | "平穩無沖";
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

const HARMONY_MAP: Record<string, string[]> = {
  子: ["丑", "申", "辰"],
  丑: ["子", "巳", "酉"],
  寅: ["亥", "午", "戌"],
  卯: ["戌", "亥", "未"],
  辰: ["酉", "申", "子"],
  巳: ["申", "酉", "丑"],
  午: ["未", "寅", "戌"],
  未: ["午", "亥", "卯"],
  申: ["巳", "子", "辰"],
  酉: ["辰", "巳", "丑"],
  戌: ["卯", "寅", "午"],
  亥: ["寅", "卯", "未"],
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

  let status: DailyAlmanacDeepInfo["personalZodiacRelation"]["status"] = "平穩無沖";
  let tone: DailyAlmanacDeepInfo["personalZodiacRelation"]["tone"] = "indigo";
  let note = `當日地支「${dayBranch}」與你本命生肖「${userZodiac}（${userBranch}）」平和無沖，正常推進即可。`;

  if (CLASH_PAIR[userBranch] === dayBranch) {
    status = "本命相沖宜慎";
    tone = "cinnabar";
    note = `當日「${dayBranch}」正沖你本命生肖「${userZodiac}（${userBranch}）」，屬個人沖日：重要簽約、大額投資與遠行宜延後或加倍留心。`;
  } else if (HARM_PAIR[userBranch] === dayBranch) {
    status = "本命相害留意";
    tone = "gold";
    note = `當日「${dayBranch}」與你本命「${userZodiac}（${userBranch}）」六害，溝通與細節確認宜放慢一步防小誤會。`;
  } else if (HARMONY_MAP[userBranch]?.includes(dayBranch)) {
    status = "三合六合相助";
    tone = "jade";
    note = `當日「${dayBranch}」與你本命「${userZodiac}（${userBranch}）」構成貴人合局，利於會晤關鍵合作夥伴與推進要事。`;
  }

  return {
    dateStr,
    dayGanZhi,
    pengZuGan: toTraditionalDaoistText(lunar.getPengZuGan()),
    pengZuZhi: toTraditionalDaoistText(lunar.getPengZuZhi()),
    xiu28: toTraditionalDaoistText(`${lunar.getXiu()}${lunar.getZheng()}${lunar.getAnimal()}`),
    xiuLuck: toTraditionalDaoistText(lunar.getXiuLuck()),
    taiShen: toTraditionalDaoistText(lunar.getDayPositionTai()),
    caiShenDir: toTraditionalDaoistText(lunar.getDayPositionCaiDesc()),
    xiShenDir: toTraditionalDaoistText(lunar.getDayPositionXiDesc()),
    fuShenDir: toTraditionalDaoistText(lunar.getDayPositionFuDesc()),
    chongDesc: toTraditionalDaoistText(lunar.getDayChongDesc()),
    shaDir: toTraditionalDaoistText(lunar.getDaySha()),
    personalZodiacRelation: {
      userZodiac,
      status,
      tone,
      note,
    },
  };
}
