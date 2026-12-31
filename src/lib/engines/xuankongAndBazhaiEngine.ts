/**
 * Classical XuanKong Flying Stars Natal House Chart (玄空飛星・運盤×山星×向星)
 * & BaZhai Eight Mansions Wandering Stars (八宅遊年九星) Engine.
 */

export type XuanKongPeriod = 7 | 8 | 9;
export type TrigramHouse = "坎" | "離" | "震" | "巽" | "乾" | "坤" | "艮" | "兌";

export interface XuanKongPalaceCell {
  palaceNum: number; // 1..9 Lo Shu
  direction: string;
  baseStar: number; // 運盤星
  mountainStar: number; // 山星（丁／人脈健康）
  waterStar: number; // 向星（財／事業現金流）
  isSitting: boolean;
  isFacing: boolean;
  verdict: string;
  tone: "jade" | "gold" | "cinnabar" | "indigo";
}

export interface XuanKongHouseResult {
  period: XuanKongPeriod;
  sittingMountain: string;
  facingMountain: string;
  sittingPalaceNum: number;
  facingPalaceNum: number;
  formation: "旺山旺向" | "雙星會向" | "雙星會坐" | "上山下水";
  formationTone: "jade" | "gold" | "cinnabar" | "indigo";
  formationSummary: string;
  palaces: XuanKongPalaceCell[]; // South-top 3x3 order: 4,9,2 / 3,5,7 / 8,1,6
}

export interface BaZhaiSectorItem {
  direction: string;
  trigram: TrigramHouse;
  starName: "生氣" | "天醫" | "延年" | "伏位" | "絕命" | "五鬼" | "六煞" | "禍害";
  isAuspicious: boolean;
  domain: string;
  roomAdvice: string;
}

export interface BaZhaiResult {
  sittingTrigram: TrigramHouse;
  houseGroup: "東四宅" | "西四宅";
  sectors: BaZhaiSectorItem[];
  summary: string;
}

interface MountainMeta {
  name: string;
  palace: number;
  yuanDragon: "地" | "天" | "人";
  opposite: string;
}

export const MOUNTAINS_24: MountainMeta[] = [
  { name: "壬", palace: 1, yuanDragon: "地", opposite: "丙" },
  { name: "子", palace: 1, yuanDragon: "天", opposite: "午" },
  { name: "癸", palace: 1, yuanDragon: "人", opposite: "丁" },
  { name: "丑", palace: 8, yuanDragon: "地", opposite: "未" },
  { name: "艮", palace: 8, yuanDragon: "天", opposite: "坤" },
  { name: "寅", palace: 8, yuanDragon: "人", opposite: "申" },
  { name: "甲", palace: 3, yuanDragon: "地", opposite: "庚" },
  { name: "卯", palace: 3, yuanDragon: "天", opposite: "酉" },
  { name: "乙", palace: 3, yuanDragon: "人", opposite: "辛" },
  { name: "辰", palace: 4, yuanDragon: "地", opposite: "戌" },
  { name: "巽", palace: 4, yuanDragon: "天", opposite: "乾" },
  { name: "巳", palace: 4, yuanDragon: "人", opposite: "亥" },
  { name: "丙", palace: 9, yuanDragon: "地", opposite: "壬" },
  { name: "午", palace: 9, yuanDragon: "天", opposite: "子" },
  { name: "丁", palace: 9, yuanDragon: "人", opposite: "癸" },
  { name: "未", palace: 2, yuanDragon: "地", opposite: "丑" },
  { name: "坤", palace: 2, yuanDragon: "天", opposite: "艮" },
  { name: "申", palace: 2, yuanDragon: "人", opposite: "寅" },
  { name: "庚", palace: 7, yuanDragon: "地", opposite: "甲" },
  { name: "酉", palace: 7, yuanDragon: "天", opposite: "卯" },
  { name: "辛", palace: 7, yuanDragon: "人", opposite: "乙" },
  { name: "戌", palace: 6, yuanDragon: "地", opposite: "辰" },
  { name: "乾", palace: 6, yuanDragon: "天", opposite: "巽" },
  { name: "亥", palace: 6, yuanDragon: "人", opposite: "巳" },
];

// Classical XuanKong Yang-flight check per star (1..9) & Yuan Dragon (地/天/人)
const STAR_YANG_BY_DRAGON: Record<number, Record<"地" | "天" | "人", boolean>> = {
  1: { 地: true, 天: false, 人: false }, // 壬陽 子癸陰
  2: { 地: false, 天: true, 人: true },  // 未陰 坤申陽
  3: { 地: true, 天: false, 人: false }, // 甲陽 卯乙陰
  4: { 地: false, 天: true, 人: true },  // 辰陰 巽巳陽
  5: { 地: true, 天: true, 人: false },  // 五寄原宮順逆簡化
  6: { 地: false, 天: true, 人: true },  // 戌陰 乾亥陽
  7: { 地: true, 天: false, 人: false }, // 庚陽 酉辛陰
  8: { 地: false, 天: true, 人: true },  // 丑陰 艮寅陽
  9: { 地: true, 天: false, 人: false }, // 丙陽 午丁陰
};

const PALACE_DIR: Record<number, string> = {
  1: "正北・坎一", 2: "西南・坤二", 3: "正東・震三", 4: "東南・巽四",
  5: "中五宮", 6: "西北・乾六", 7: "正西・兌七", 8: "東北・艮八", 9: "正南・離九",
};

const LOSHU_GRID_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6] as const;

/**
 * Classical 《沈氏玄空學》: Star 5 (五黃) has no fixed polarity and inherits
 * the Period Star's Yin/Yang at the sitting/facing mountain's Yuan Dragon.
 */
function isStarYangFlight(
  star: number,
  yuanDragon: "地" | "天" | "人",
  period: XuanKongPeriod
): boolean {
  const effectiveStar = star === 5 ? period : star;
  return STAR_YANG_BY_DRAGON[effectiveStar]?.[yuanDragon] ?? true;
}

function flyStar(center: number, palaceNum: number, forward: boolean): number {
  const offset = palaceNum - 5;
  const raw = forward ? center + offset : center - offset;
  return (((raw - 1) % 9) + 9) % 9 + 1;
}

/**
 * Computes XuanKong Flying Stars Natal House Chart (運盤 × 山星 × 向星).
 */
export function calculateXuanKongHouseChart(
  period: XuanKongPeriod,
  facingMountainName: string
): XuanKongHouseResult {
  const facingMeta =
    MOUNTAINS_24.find((m) => m.name === facingMountainName) || MOUNTAINS_24[13]; // default 午向
  const sittingMeta =
    MOUNTAINS_24.find((m) => m.name === facingMeta.opposite) || MOUNTAINS_24[1];

  const baseAt = (p: number) => flyStar(period, p, true);
  const mountainCenter = baseAt(sittingMeta.palace);
  const waterCenter = baseAt(facingMeta.palace);

  const mForward = isStarYangFlight(mountainCenter, sittingMeta.yuanDragon, period);
  const wForward = isStarYangFlight(waterCenter, facingMeta.yuanDragon, period);

  const palaces: XuanKongPalaceCell[] = LOSHU_GRID_ORDER.map((pNum) => {
    const baseStar = baseAt(pNum);
    const mountainStar = flyStar(mountainCenter, pNum, mForward);
    const waterStar = flyStar(waterCenter, pNum, wForward);
    const isSitting = pNum === sittingMeta.palace;
    const isFacing = pNum === facingMeta.palace;

    let verdict = "平穩常宮，保持整潔通風即可。";
    let tone: XuanKongPalaceCell["tone"] = "indigo";

    if (waterStar === period && mountainStar === period) {
      verdict = "當令雙旺星同臨！最宜作大門、客廳或核心財位放大氣場。";
      tone = "jade";
    } else if (waterStar === period) {
      verdict = `當令向星 ${period} 飛臨，主財源活絡、商業機會與人氣匯聚。`;
      tone = "gold";
    } else if (mountainStar === period) {
      verdict = `當令山星 ${period} 飛臨，主貴人靠山、健康穩定與團隊凝聚。`;
      tone = "jade";
    } else if (waterStar === 5 || mountainStar === 5 || waterStar === 2 || mountainStar === 2) {
      verdict = "見五黃或二黑煞星，宜靜不宜動土，保持明亮乾燥並以金器化解。";
      tone = "cinnabar";
    }

    return {
      palaceNum: pNum,
      direction: PALACE_DIR[pNum],
      baseStar,
      mountainStar,
      waterStar,
      isSitting,
      isFacing,
      verdict,
      tone,
    };
  });

  const sitCell = palaces.find((p) => p.isSitting)!;
  const faceCell = palaces.find((p) => p.isFacing)!;

  let formation: XuanKongHouseResult["formation"] = "旺山旺向";
  let formationTone: XuanKongHouseResult["formationTone"] = "jade";
  let formationSummary = "";

  if (sitCell.mountainStar === period && faceCell.waterStar === period) {
    formation = "旺山旺向";
    formationTone = "jade";
    formationSummary = `坐${sittingMeta.name}向${facingMeta.name}（${period}運）為丁財兩旺上格：坐山得令穩人丁健康，朝向得令旺財運事業。`;
  } else if (faceCell.mountainStar === period && faceCell.waterStar === period) {
    formation = "雙星會向";
    formationTone = "gold";
    formationSummary = `當令山向雙星皆匯聚於向首（${faceCell.direction}），極利求財與業務開拓，宜在向首見開闊明堂或水景，坐後方需補穩靠山。`;
  } else if (sitCell.mountainStar === period && sitCell.waterStar === period) {
    formation = "雙星會坐";
    formationTone = "indigo";
    formationSummary = `當令山向雙星皆匯聚於坐山（${sitCell.direction}），主家庭和睦、研發深耕與資產守成，宜在後方留溫潤空間並活化前方動線。`;
  } else {
    formation = "上山下水";
    formationTone = "cinnabar";
    formationSummary = `坐${sittingMeta.name}向${facingMeta.name}（${period}運）屬山向顛倒局，宜透過「開旺向側門／把主臥移至當令山星宮／客廳納當令向星氣」達成實務化煞為權。`;
  }

  return {
    period,
    sittingMountain: sittingMeta.name,
    facingMountain: facingMeta.name,
    sittingPalaceNum: sittingMeta.palace,
    facingPalaceNum: facingMeta.palace,
    formation,
    formationTone,
    formationSummary,
    palaces,
  };
}

// Authentic BaZhai Eight Mansions Wandering Stars Table (坐宅卦 -> 八方吉凶星)
const BAZHAI_TABLE: Record<
  TrigramHouse,
  Record<TrigramHouse, BaZhaiSectorItem["starName"]>
> = {
  坎: { 坎: "伏位", 巽: "生氣", 震: "天醫", 離: "延年", 坤: "絕命", 艮: "五鬼", 乾: "六煞", 兌: "禍害" },
  離: { 離: "伏位", 震: "生氣", 巽: "天醫", 坎: "延年", 乾: "絕命", 兌: "五鬼", 艮: "六煞", 坤: "禍害" },
  震: { 震: "伏位", 離: "生氣", 坎: "天醫", 巽: "延年", 兌: "絕命", 乾: "五鬼", 坤: "六煞", 艮: "禍害" },
  巽: { 巽: "伏位", 坎: "生氣", 離: "天醫", 震: "延年", 艮: "絕命", 坤: "五鬼", 兌: "六煞", 乾: "禍害" },
  乾: { 乾: "伏位", 兌: "生氣", 艮: "天醫", 坤: "延年", 離: "絕命", 震: "五鬼", 坎: "六煞", 巽: "禍害" },
  坤: { 坤: "伏位", 艮: "生氣", 兌: "天醫", 乾: "延年", 坎: "絕命", 巽: "五鬼", 震: "六煞", 離: "禍害" },
  艮: { 艮: "伏位", 坤: "生氣", 乾: "天醫", 兌: "延年", 巽: "絕命", 坎: "五鬼", 離: "六煞", 震: "禍害" },
  兌: { 兌: "伏位", 乾: "生氣", 坤: "天醫", 艮: "延年", 震: "絕命", 離: "五鬼", 巽: "六煞", 坎: "禍害" },
};

const TRIGRAM_DIR: Record<TrigramHouse, string> = {
  坎: "正北", 艮: "東北", 震: "正東", 巽: "東南",
  離: "正南", 坤: "西南", 兌: "正西", 乾: "西北",
};

const STAR_META: Record<
  BaZhaiSectorItem["starName"],
  { isAuspicious: boolean; domain: string; roomAdvice: string }
> = {
  生氣: { isAuspicious: true, domain: "第一大吉・事業爆發與旺財", roomAdvice: "最宜作大門、客廳財位或核心書房工作桌。" },
  天醫: { isAuspicious: true, domain: "第二大吉・健康康復與貴人", roomAdvice: "最宜作主臥室、長輩房或療癒靜修空間。" },
  延年: { isAuspicious: true, domain: "第三大吉・感情和美與長壽", roomAdvice: "最宜作夫妻主臥、餐廳或會客交流區。" },
  伏位: { isAuspicious: true, domain: "平穩小吉・專注蓄積與思考", roomAdvice: "適合書房、閱讀角或個人沉澱室。" },
  絕命: { isAuspicious: false, domain: "重煞方位・易耗損與意外波動", roomAdvice: "宜作儲藏室、衛浴或以重物靜壓，忌作臥室大門。" },
  五鬼: { isAuspicious: false, domain: "口舌是非・情緒焦躁與突變", roomAdvice: "宜作廚房爐灶（壓凶向吉）或陽台雜物間。" },
  六煞: { isAuspicious: false, domain: "桃花雜念・睡眠不穩與漏財", roomAdvice: "宜作洗手間、洗衣區，保持通風乾燥。" },
  禍害: { isAuspicious: false, domain: "瑣碎阻滯・疲勞與小破耗", roomAdvice: "宜作走廊、玄關鞋櫃或收納櫃區。" },
};

export function calculateBaZhaiMansions(sittingTrigram: TrigramHouse): BaZhaiResult {
  const eastSet = new Set<TrigramHouse>(["坎", "離", "震", "巽"]);
  const houseGroup = eastSet.has(sittingTrigram) ? "東四宅" : "西四宅";
  const mapping = BAZHAI_TABLE[sittingTrigram];
  const order: TrigramHouse[] = ["坎", "艮", "震", "巽", "離", "坤", "兌", "乾"];

  const sectors: BaZhaiSectorItem[] = order.map((tri) => {
    const starName = mapping[tri];
    const meta = STAR_META[starName];
    return {
      direction: TRIGRAM_DIR[tri],
      trigram: tri,
      starName,
      isAuspicious: meta.isAuspicious,
      domain: meta.domain,
      roomAdvice: meta.roomAdvice,
    };
  });

  const shengQi = sectors.find((s) => s.starName === "生氣")!;
  const tianYi = sectors.find((s) => s.starName === "天醫")!;
  const summary = `本宅坐${TRIGRAM_DIR[sittingTrigram]}（${sittingTrigram}宅・屬${houseGroup}），首選生氣旺財位在「${shengQi.direction}」，天醫健康貴人位在「${tianYi.direction}」。`;

  return {
    sittingTrigram,
    houseGroup,
    sectors,
    summary,
  };
}

/**
 * Personal Ming Gua (命卦) for the 家居方位 tool.
 * Digit-root method (cross-checked 2026-12-26 against two independent
 * references and worked examples: 1984 male=兌, 1990 male=坎,
 * 2000 male=離 / female=乾): d = digit root of birth year;
 * male k = 11 - d, female k = d + 4 (wrap >9 by -9); k=5 lodges
 * male→坤(2), female→艮(8). Year boundary is 立春: callers pass the
 * 立春-adjusted year. Personal favorable directions reuse the same
 * wandering-star table as the house chart (BAZHAI_TABLE).
 */
export type MingGuaGender = "male" | "female";

export interface PersonalDirection {
  direction: string;
  starName: BaZhaiSectorItem["starName"];
  plainLabel: string;
  plainAdvice: string;
}

export interface MingGuaResult {
  gua: TrigramHouse;
  group: "東四命" | "西四命";
  favorable: PersonalDirection[];
  quiet: PersonalDirection[];
}

const LUOSHU_GUA: Record<number, TrigramHouse> = {
  1: "坎", 2: "坤", 3: "震", 4: "巽", 6: "乾", 7: "兌", 8: "艮", 9: "離",
};

const PLAIN_STAR: Record<BaZhaiSectorItem["starName"], { label: string; advice: string }> = {
  生氣: { label: "最有精神的方向", advice: "書桌、常坐的位置朝這邊，工作讀書都順手。" },
  天醫: { label: "休息回血的方向", advice: "床頭靠這面牆，或把常躺的沙發放這側。" },
  延年: { label: "好好相處的方向", advice: "餐桌、客廳座位朝這邊，聊天吃飯氣氛穩。" },
  伏位: { label: "安靜專注的方向", advice: "閱讀角、冥想或放空的位置放這裡。" },
  絕命: { label: "先避開久待", advice: "不用緊張，把儲物、鞋櫃放這側就好，少在這裡久坐久睡。" },
  五鬼: { label: "先避開久待", advice: "適合放雜物、洗衣籃，保持通風，少當主要座位。" },
  六煞: { label: "先避開久待", advice: "適合浴廁、收納；床和書桌盡量不要正對這邊。" },
  禍害: { label: "先避開久待", advice: "走道、玄關放這側很自然，不必特別處理。" },
};

export function calculateMingGua(birthYear: number, gender: MingGuaGender): MingGuaResult {
  let d = String(Math.abs(birthYear)).split("").reduce((a, c) => a + Number(c), 0);
  while (d > 9) d = String(d).split("").reduce((a, c) => a + Number(c), 0);
  let k = gender === "male" ? 11 - d : d + 4;
  if (k > 9) k -= 9;
  if (k === 5) k = gender === "male" ? 2 : 8;
  const gua = LUOSHU_GUA[k];
  const east = new Set<TrigramHouse>(["坎", "離", "震", "巽"]);
  const chart = calculateBaZhaiMansions(gua);
  const toPlain = (s: BaZhaiSectorItem): PersonalDirection => ({
    direction: s.direction,
    starName: s.starName,
    plainLabel: PLAIN_STAR[s.starName].label,
    plainAdvice: PLAIN_STAR[s.starName].advice,
  });
  const favOrder: BaZhaiSectorItem["starName"][] = ["生氣", "天醫", "延年", "伏位"];
  return {
    gua,
    group: east.has(gua) ? "東四命" : "西四命",
    favorable: favOrder.map((n) => toPlain(chart.sectors.find((s) => s.starName === n)!)),
    quiet: chart.sectors.filter((s) => !s.isAuspicious).map(toPlain),
  };
}

/** House sitting direction → does it match the person's group? */
export function houseMatchesPerson(
  sittingTrigram: TrigramHouse,
  personGroup: "東四命" | "西四命"
): boolean {
  const east = new Set<TrigramHouse>(["坎", "離", "震", "巽"]);
  return east.has(sittingTrigram) === (personGroup === "東四命");
}
