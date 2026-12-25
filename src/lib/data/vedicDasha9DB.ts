/**
 * MingLi Studio Classical Canon DB — 印度吠陀占星《Brihat Parashara Hora Shastra》
 * 120 年九大行星大運（Vimshottari Mahadasha）原典庫與實盤時間軸引擎
 * 大運與大運套小運（Mahadasha × Antardasha）文案為公版梵典《BPHS》要義的自行繁體轉寫。
 */

export interface VedicDashaPlanetCanon {
  index: number; // 0..8 canonical Vimshottari sequence
  id: string;
  nameZh: string;
  sanskrit: string;
  years: number;
  coreTheme: string;
  careerWealth: string;
  cautionNote: string;
  classicalCitation: string;
  plainGuidance: string;
  antarGuidance: string;
}

/** Canonical 9-Planet Vimshottari Sequence (Total = 120 Years) */
export const VIMSHOTTARI_9_DASHAS_DB: VedicDashaPlanetCanon[] = [
  { index: 0, id: "ketu", nameZh: "計都（南交點）", sanskrit: "Ketu", years: 7, coreTheme: "斷捨離・內在覺醒・舊業清算與靈性精煉", careerWealth: "適合研究、技術深潛、玄學心理與果斷切割低效專案，忌盲目擴張。", cautionNote: "容易對外在名利產生抽離感，保持基本財務紀律與規律生活即可平穩轉化。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・計都》", plainGuidance: "七年宜收斂戰線，把力氣留給真正要完成的內在功課與專業深潛。", antarGuidance: "此段小運宜收斂戰線，把力氣留給內在功課與專業深潛。" },
  { index: 1, id: "venus", nameZh: "金星（太白）", sanskrit: "Shukra", years: 20, coreTheme: "豐盛美學・人脈桃花・資產與品牌大繁榮", careerWealth: "最長 20 年豐盛週期，極利精品、設計、藝術、金融、品牌變現與良緣。", cautionNote: "資源與享樂機會倍增，留意消費節制與親密關係邊界。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・金星》", plainGuidance: "二十年宜把審美與人緣做成可累積的作品與制度，避免只停在享受。", antarGuidance: "此段小運宜把審美與人緣做成可累積的作品與制度，避免只停在享受。" },
  { index: 2, id: "sun", nameZh: "太陽（日曜）", sanskrit: "Surya", years: 6, coreTheme: "權威立威・公眾舞台・核心身分升級", careerWealth: "短而有力的 6 年登台期，利於晉升、創業掛帥、建立個人領導威望。", cautionNote: "防過度強勢與與上司／父輩正面衝突，以格局服人勝過硬壓。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・太陽》", plainGuidance: "六年宜站上該站的位置，同時練習把功勞分給團隊。", antarGuidance: "此段小運宜站上該站的位置，同時練習把功勞分給團隊。" },
  { index: 3, id: "moon", nameZh: "月亮（太陰）", sanskrit: "Chandra", years: 10, coreTheme: "群眾共鳴・家族資產・直覺與情感豐收", careerWealth: "極利社群影響力、消費品牌、不動產安家與高情緒價值服務業。", cautionNote: "情緒起伏容易牽動判斷，重大投資宜在心情平穩時做決策。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・月亮》", plainGuidance: "十年宜安頓居所與情緒節律，群眾緣分會跟著穩定而來。", antarGuidance: "此段小運宜安頓居所與情緒節律，群眾緣分會跟著穩定而來。" },
  { index: 4, id: "mars", nameZh: "火星（熒惑）", sanskrit: "Mangala", years: 7, coreTheme: "雷霆攻堅・開疆闢土・執行力爆發", careerWealth: "7 年高動能突破期，利於搶攻新市場、工程技術、房產與果斷轉型。", cautionNote: "嚴防急躁口角、過勞與高風險槓桿，善用運動釋放過剩火氣。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・火星》", plainGuidance: "七年宜把衝勁用在可完成的戰役，並為身體留下恢復日。", antarGuidance: "此段小運宜把衝勁用在可完成的戰役，並為身體留下恢復日。" },
  { index: 5, id: "rahu", nameZh: "羅睺（北交點）", sanskrit: "Rahu", years: 18, coreTheme: "跨界顛覆・異地科技・時代風口大躍升", careerWealth: "18 年時代紅利加速期，極利科技、海外跨國、新媒體與破框創新。", cautionNote: "欲望與機會同樣巨大，切忌投機踩紅線，守住誠信底線可成就傳奇。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・羅睺》", plainGuidance: "十八年宜學習新工具與異地規則，同時守住不可交易的底線。", antarGuidance: "此段小運宜學習新工具與異地規則，同時守住不可交易的底線。" },
  { index: 6, id: "jupiter", nameZh: "木星（歲星）", sanskrit: "Guru", years: 16, coreTheme: "智慧擴張・大貴人運・名望與福報豐收", careerWealth: "十六年福慧開展期，利於教育、顧問、資本倍增、跨界升格與成家立業。", cautionNote: "順風期容易過度樂觀低估風險，維持審慎複核即可穩享長紅。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・木星》", plainGuidance: "十六年宜把學習與貴人緣分成可傳授的方法，並定期複核風險。", antarGuidance: "此段小運宜把學習與貴人緣分成可傳授的方法，並定期複核風險。" },
  { index: 7, id: "saturn", nameZh: "土星（鎮星）", sanskrit: "Shani", years: 19, coreTheme: "鑄鐵成鋼・長線基業・責任與複利大考驗", careerWealth: "19 年結構鍛造期，獎勵扎實專業與長期主義者，越肯深耕越能站穩。", cautionNote: "投機取巧與拖延最容易在此運現形，保持健康作息與穩健現金流。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・土星》", plainGuidance: "十九年宜按部就班完成責任，時間會把紀律換成可依靠的結構。", antarGuidance: "此段小運宜按部就班完成責任，時間會把紀律換成可依靠的結構。" },
  { index: 8, id: "mercury", nameZh: "水星（辰星）", sanskrit: "Budha", years: 17, coreTheme: "商貿智慧・資訊變現・跨界溝通與系統化", careerWealth: "17 年智識變現期，極利軟體、貿易、寫作、金融分析與多角化經營。", cautionNote: "點子太多容易分心，聚焦 1–2 個可規模化產品即可放大財富。", classicalCitation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運・水星》", plainGuidance: "十七年宜把資訊整理成系統，並只押少數可重複交付的產品。", antarGuidance: "此段小運宜把資訊整理成系統，並只押少數可重複交付的產品。" },
];

export interface DashaAntardashaGuidance {
  mahaId: string;
  antarId: string;
  title: string;
  guidance: string;
  citation: string;
}

const DASHA_FRIEND: Record<string, string[]> = {
  ketu: ["mars", "venus", "saturn"],
  venus: ["mercury", "saturn", "ketu"],
  sun: ["moon", "mars", "jupiter"],
  moon: ["sun", "mercury"],
  mars: ["sun", "moon", "jupiter", "ketu"],
  rahu: ["venus", "saturn", "mercury"],
  jupiter: ["sun", "moon", "mars"],
  saturn: ["mercury", "venus", "rahu"],
  mercury: ["sun", "venus", "rahu"],
};

function dashaRelation(mahaId: string, antarId: string): "同氣" | "相友" | "平常" {
  if (mahaId === antarId) return "同氣";
  if ((DASHA_FRIEND[mahaId] || []).includes(antarId)) return "相友";
  return "平常";
}

export function getMahadashaAntardashaGuidance(
  mahaId: string,
  antarId: string,
): DashaAntardashaGuidance | undefined {
  const maha = VIMSHOTTARI_9_DASHAS_DB.find((d) => d.id === mahaId);
  const antar = VIMSHOTTARI_9_DASHAS_DB.find((d) => d.id === antarId);
  if (!maha || !antar) return undefined;
  const relation = dashaRelation(mahaId, antarId);
  const tone =
    relation === "同氣"
      ? "大運與小運同氣，主題加倍，宜把該星功課做深，也要防止單一傾向過度。"
      : relation === "相友"
        ? "小運與大運相友，資源較能互相支援，適合推進需要合作的計畫。"
        : "小運與大運平常或略有張力，宜放慢節奏，先對齊優先序再擴張。";
  return {
    mahaId,
    antarId,
    title: `${maha.nameZh}大運 × ${antar.nameZh}小運（${relation}）`,
    guidance: `${tone}大運主軸：${maha.plainGuidance}小運焦點：${antar.antarGuidance}`,
    citation: "依據：《Brihat Parashara Hora Shastra・Vimshottari 大運套小運》",
  };
}

export const VIMSHOTTARI_ANTARDASHA_GUIDE_DB: DashaAntardashaGuidance[] =
  VIMSHOTTARI_9_DASHAS_DB.flatMap((maha) =>
    VIMSHOTTARI_9_DASHAS_DB.map((antar) => getMahadashaAntardashaGuidance(maha.id, antar.id)!),
  );

export interface VimshottariPeriod {
  planet: VedicDashaPlanetCanon;
  startYear: number;
  endYear: number;
  startAge: number;
  endAge: number;
  isCurrent: boolean;
}

export interface VimshottariTimelineResult {
  birthNakshatraIndex: number; // 1..27
  birthRuler: VedicDashaPlanetCanon;
  currentMahadasha: VimshottariPeriod;
  currentAntardashaPlanet: VedicDashaPlanetCanon;
  periods: VimshottariPeriod[];
  antarGuidance?: DashaAntardashaGuidance;
}

/**
 * Deterministically compute the real 120-year Vimshottari Mahadasha & active Antardasha
 * directly from Lahiri Sidereal Moon Longitude (0..360°), birthYear, and targetYear!
 */
export function calculateVimshottariTimeline(params: {
  siderealMoonDeg: number;
  birthYear: number;
  targetYear: number;
}): VimshottariTimelineResult {
  const normLon = ((params.siderealMoonDeg % 360) + 360) % 360;
  const nakSpan = 360 / 27; // 13.333333° per Nakshatra
  const nakZeroIdx = Math.min(26, Math.floor(normLon / nakSpan));
  const elapsedFrac = (normLon - nakZeroIdx * nakSpan) / nakSpan;
  const remainingFrac = Math.max(0.01, Math.min(1, 1 - elapsedFrac));

  const startPlanetIdx = nakZeroIdx % 9;
  const birthRuler = VIMSHOTTARI_9_DASHAS_DB[startPlanetIdx];

  const periods: VimshottariPeriod[] = [];
  let cursorYear = params.birthYear;
  for (let step = 0; step < 9; step++) {
    const p = VIMSHOTTARI_9_DASHAS_DB[(startPlanetIdx + step) % 9];
    const spanYears = step === 0 ? p.years * remainingFrac : p.years;
    const startYear = Number(cursorYear.toFixed(1));
    const endYear = Number((cursorYear + spanYears).toFixed(1));
    periods.push({
      planet: p,
      startYear,
      endYear,
      startAge: Math.max(0, Math.round(startYear - params.birthYear)),
      endAge: Math.max(1, Math.round(endYear - params.birthYear)),
      isCurrent: params.targetYear >= startYear && params.targetYear < endYear,
    });
    cursorYear += spanYears;
  }

  let currentMahadasha = periods.find((p) => p.isCurrent) || periods[0];
  if (!periods.some((p) => p.isCurrent)) {
    currentMahadasha = periods[periods.length - 1];
    currentMahadasha.isCurrent = true;
  }

  // Compute active Antardasha (sub-period) proportionally inside the active Mahadasha
  const progressInMaha = Math.max(
    0,
    Math.min(
      0.999,
      (params.targetYear - currentMahadasha.startYear) /
        Math.max(0.5, currentMahadasha.endYear - currentMahadasha.startYear),
    ),
  );
  let acc = 0;
  let currentAntardashaPlanet = currentMahadasha.planet;
  for (let sub = 0; sub < 9; sub++) {
    const subP = VIMSHOTTARI_9_DASHAS_DB[(currentMahadasha.planet.index + sub) % 9];
    acc += subP.years / 120;
    if (progressInMaha <= acc) {
      currentAntardashaPlanet = subP;
      break;
    }
  }

  return {
    birthNakshatraIndex: nakZeroIdx + 1,
    birthRuler,
    currentMahadasha,
    currentAntardashaPlanet,
    periods,
    antarGuidance: getMahadashaAntardashaGuidance(
      currentMahadasha.planet.id,
      currentAntardashaPlanet.id,
    ),
  };
}
