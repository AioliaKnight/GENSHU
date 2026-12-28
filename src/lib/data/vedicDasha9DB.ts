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

export interface VedicAdvancedSystemCanon {
  ruleId: string;
  category: "六力 Shadbala" | "八分點數 Ashtakavarga" | "宮位分類" | "分盤 Vargas";
  title: string;
  citation: string;
  plainMeaning: string;
  modernTip: string;
}

/**
 * 印度吠陀占星進階實證體系 12 條（CNWU16/vedic-astro-skills × VedAstro × 《Brihat Parashara Hora Shastra》）
 * 涵蓋 Shadbala 六力、Ashtakavarga 八分點數、四角三方成長宮與 D9/D10 核心分盤判讀原則。
 */
export const VEDIC_SHADBALA_ASHTAKAVARGA_12_DB: readonly VedicAdvancedSystemCanon[] = [
  { ruleId: "VDADV-01", category: "六力 Shadbala", title: "位力（Sthana Bala）", citation: "《BPHS・Shadbala 六力篇》", plainMeaning: "衡量行星落座的尊貴度與分盤支撐，代表這顆星天生有多少籌碼與底氣。", modernTip: "底氣強的領域適合正面亮牌，底氣弱的領域改用團隊分工補強。" },
  { ruleId: "VDADV-02", category: "六力 Shadbala", title: "向力（Dig Bala・方向力量）", citation: "《BPHS・Shadbala 六力篇》", plainMeaning: "木水強於東（一宮）、日月強於北（四宮）或南（十宮）、土強於西（七宮）、火強於南（十宮），位置對了事半功倍。", modernTip: "把優勢能力擺在對的角色位置（例如分析型坐軍師位、衝鋒型坐前線位），省力很多。" },
  { ruleId: "VDADV-03", category: "六力 Shadbala", title: "時力（Kala Bala）", citation: "《BPHS・Shadbala 六力篇》", plainMeaning: "依晝夜出生、月相盈虧與年週期計算的時間加成，說明同一顆星在不同時段表現強弱各異。", modernTip: "留意自己一天與一月之中最清醒的黃金時段，把高難度決策排在順流窗。" },
  { ruleId: "VDADV-04", category: "六力 Shadbala", title: "動力（Chesta Bala・逆行張力）", citation: "《BPHS・Shadbala 六力篇》", plainMeaning: "行星逆行或減速時在吠陀觀點中反而帶來強烈內在驅動與反覆精修之力。", modernTip: "遇到進度放慢或反覆修改時，把握機會把核心細節打磨到無可挑剔。" },
  { ruleId: "VDADV-05", category: "六力 Shadbala", title: "自然力與視角力（Naisargika & Drik Bala）", citation: "《BPHS・Shadbala 六力篇》", plainMeaning: "結合行星固有亮度與其他行星投射視角的加減分，避免單看單一宮位以偏概全。", modernTip: "評估一項機會時，同時看自身實力與外部盟友支援度，雙重核對最穩妥。" },
  { ruleId: "VDADV-06", category: "八分點數 Ashtakavarga", title: "總盤點數 28 分順流門檻（Sarvashtakavarga）", citation: "《BPHS・Ashtakavarga 篇》", plainMeaning: "全盤十二宮合計 337 點，單宮達 28 點以上通常代表該領域行運經過時資源與回報較順暢。", modernTip: "流年行運進入高點數領域時適合放大投入；進入低點數領域時改重守成與控管成本。" },
  { ruleId: "VDADV-07", category: "八分點數 Ashtakavarga", title: "單星八分點數（Bhinna Ashtakavarga）", citation: "《BPHS・Ashtakavarga 篇》", plainMeaning: "每顆行星在各星座擁有 0 至 8 點支撐值，4 點以上代表該星行經此宮時阻力較低。", modernTip: "面對土星或木星換座時，優先確認該宮承接力再決定衝刺或盤整節奏。" },
  { ruleId: "VDADV-08", category: "宮位分類", title: "四角宮（Kendra：1・4・7・10 宮）", citation: "《BPHS・宮位總論》", plainMeaning: "四角宮如屋宇四根主柱，決定人生可見的行動舞台、居家底盤、合作關係與事業高度。", modernTip: "人生感到飄浮時，先穩住這四根支柱之一（健康、居所、核心關係或主業交付）。" },
  { ruleId: "VDADV-09", category: "宮位分類", title: "三方福宮（Trikona：1・5・9 宮）", citation: "《BPHS・宮位總論》", plainMeaning: "三方宮代表天賦志業、創造力與長遠視野，當四角宮主與三方宮主產生交會，常成就亮眼格局。", modernTip: "把日常執行（四角）與真正認同的願景（三方）接軌，動力最能持久不竭。" },
  { ruleId: "VDADV-10", category: "宮位分類", title: "成長宮（Upachaya：3・6・10・11 宮）", citation: "《BPHS・宮位總論》", plainMeaning: "成長宮隨年齡與累積越走越強，早期的磨練與競爭最終都會轉化成扎實戰力與豐厚人脈。", modernTip: "別急著看短期勝負，把紀律與技能放進時間複利裡，後發先至最穩健。" },
  { ruleId: "VDADV-11", category: "分盤 Vargas", title: "九分盤（Navamsha D9・後半生與伴侶底盤）", citation: "《BPHS・十六分盤篇》", plainMeaning: "D9 是吠陀最重要的核心分盤，用來檢驗本命行星的真實續航力、婚姻默契與中年後格局。", modernTip: "選長期伴侶與事業夥伴時，看重彼此在壓力下的穩定度與價值觀共鳴，勝過一時熱度。" },
  { ruleId: "VDADV-12", category: "分盤 Vargas", title: "十分盤（Dasamsha D10・事業與社會貢獻）", citation: "《BPHS・十六分盤篇》", plainMeaning: "D10 專論職場定位、專業聲望與長期代表作，揭示你最適合靠哪種方式在社會站穩腳步。", modernTip: "鎖定一項能隨年資越做越精的專業招牌，定期產出可被驗證的成果案例。" },
];
