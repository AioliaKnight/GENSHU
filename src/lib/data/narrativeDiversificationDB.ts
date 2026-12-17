/**
 * Deterministic Narrative Diversification & Classical Structural Variant Bank (#71)
 *
 * Eliminates repetitive template phrasing across distinct natal charts and divinations
 * while preserving 100% determinism (same chart/cast seed always yields the exact same
 * scholarly-yet-warm literary register).
 *
 * Strictly pure data + deterministic hash utility (zero runtime engine imports).
 */

export function hashNarrativeSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function pickDiversifiedVariant<T>(seed: string, variants: readonly T[], salt = 0): T {
  const idx = (hashNarrativeSeed(seed) + salt * 7) % variants.length;
  return variants[idx];
}

export const BAZI_MECHANISM_OPENINGS = [
  "除了五行強弱，這張八字真正的性格與機遇張力，藏在十神彼此牽引的古典生克結構裡：",
  "若把四柱拆開來讀，下面幾組原局自帶的古典十神連動，正是決定你職場與決策節奏的底層開關：",
  "古籍《子平真詮》與《淵海子平》看盤重「氣勢流通」——以下偵測出你原局最鮮明的結構脈絡與現代用法：",
  "同樣的五行分數，落進不同十神生克結構會長出截然不同的人生劇本；這張盤的核心動態如下：",
] as const;

export const BAZI_MECHANISM_CLOSINGS = [
  "讀懂這些結構後，建議把焦點放在「順勢放大優勢機制、提早替張力結構裝上護欄」。",
  "命盤只呈現先天結構傾向；當你清楚自己的生克槓桿，就能在對的流年主動調度資源。",
  "每組古典結構都有亮面與代價——順風年份借它破局，壓力年份則用制度與緩衝穩住底盤。",
] as const;

export interface MechanismVariantPack {
  id: string;
  name: string;
  sourceBook: string;
  classicalQuote: string;
  polarity: "助力結構" | "張力修煉" | "轉化樞紐";
  plainInsights: readonly string[];
  modernActions: readonly string[];
}

export const CLASSICAL_MECHANISM_VARIANT_BANK: Record<string, MechanismVariantPack> = {
  mediation: {
    id: "mediation",
    name: "五行通關（兩行交戰得橋樑）",
    sourceBook: "《淵海子平》",
    classicalQuote: "兩行交戰，得居中相生之氣以化敵為友，謂之通關。",
    polarity: "轉化樞紐",
    plainInsights: [
      "盤內兩股偏旺的五行互相頂撞，中間負責轉化的「通關五行」就是你最省力的潤滑劑——有它銜接時，衝突會直接變成推動力。",
      "當原局出現明顯的五行對峙，硬選邊站容易內耗；透過居中的通關元素建立橋樑，原本互相拉扯的兩種特質反而能形成跨界優勢。",
      "這組結構說明你常同時背負兩種看似對立的需求（如穩健與突破），善用通關五行對應的溝通角色或工作流程，能讓能量順流而下。",
    ],
    modernActions: [
      "在合作與團隊配置上，刻意引入能補足通關五行的夥伴或中階流程，減少正面硬碰硬的摩擦成本。",
      "面對兩難決策時，先找第三條「雙贏緩衝路徑」再拍板，比非黑即白的取捨更符合你的格局。",
    ],
  },
  "owl-seizes-food": {
    id: "owl-seizes-food",
    name: "梟印奪食（偏印制食神）",
    sourceBook: "《三命通會》",
    classicalQuote: "食神最怕偏印來奪，謂之梟神奪食，主思路反覆、計畫易中斷。",
    polarity: "張力修煉",
    plainInsights: [
      "食神代表穩定的創意產出與好胃口，偏印代表高度警覺與過度推演；兩者同盤時，最常出現「點子很好，卻因為想太多而自己喊卡」的卡頓。",
      "你同時擁有靈感輸出力與敏銳的防禦雷達，遇到壓力期容易反覆推翻原本的計畫，或因完美主義拖慢交付節奏。",
      "原局帶梟印奪食的人思考極深，真正的課題在於防止內在懷疑吞噬行動力，把腦中構想切小後盡快落地驗證。",
    ],
    modernActions: [
      "套用古典「財星制梟」心法：替每個計畫設下具體交付日與可量化的外部回饋，先交出 70 分版本再迭代。",
      "當你發現自己連續兩天都在修改細節卻沒有產出時，先離開螢幕散步或運動 20 分鐘，打破過度思慮循環。",
    ],
  },
  "killing-generates-seal": {
    id: "killing-generates-seal",
    name: "殺印相生（壓力轉權威）",
    sourceBook: "《子平真詮》",
    classicalQuote: "七殺本為攻身之物，得印綬化殺生身，轉凶為權，文武兼資。",
    polarity: "助力結構",
    plainInsights: [
      "外部高壓、競爭與棘手難題（七殺）來到你手上，會經過學習沉澱與方法論（正印）轉化，最終沉澱成紮實的專業權威與信任感。",
      "越是結構混亂或大家避之唯恐不及的難案，越容易成為你的成名作；只要有足夠的思考沉澱空間，危機往往能替你抬升身價。",
      "這是一組標準的「高壓煉金」結構：你不怕責任重，怕的是沒有學習成長空間或缺乏自主定調的舞台。",
    ],
    modernActions: [
      "每次打完高難度硬仗，務必把過程整理成可複製的 SOP、案例文章或顧問框架，讓壓力直接轉化為長期資產。",
      "保持規律閱讀與向高段位前輩請益的習慣，印星能量越穩，承接大專案時越從容。",
    ],
  },
  "hurting-meets-officer": {
    id: "hurting-meets-officer",
    name: "傷官見官（破框思維撞體制）",
    sourceBook: "《子平真詮》",
    classicalQuote: "傷官見官易生法度摩擦，然配印化傷或金水相涵者，反成革新大格。",
    polarity: "張力修煉",
    plainInsights: [
      "你的洞察犀利、天生看得出既有流程的漏洞（傷官），一旦放進講求層級服從與僵化規矩的環境（正官），極易因直言不諱引來暗箭或口舌。",
      "這組結構賦予你極強的產品革新與破局能力，但同時提醒你：在公開場合點破問題前，先替對方留好台階與替代方案。",
      "傷官見官在現代職場特別適合顧問、產品改革、獨立專業或跨界創新，只要避開僵化官僚文化，鋒芒就能成為核心競爭力。",
    ],
    modernActions: [
      "提出尖銳改善意見時，改用「書面數據＋兩種可行方案」呈現，把對人的挑戰轉化為對事的專業升級。",
      "簽署合約、處理合規與對外發言時多留一份文字備查，能徹底化解口舌與規則漏洞風險。",
    ],
  },
  "food-controls-killing": {
    id: "food-controls-killing",
    name: "食神制殺（以專業才華馭風險）",
    sourceBook: "《滴天髓》",
    classicalQuote: "食神制殺，英雄獨壓萬人；重在制之有度，技藝精深則難題自解。",
    polarity: "助力結構",
    plainInsights: [
      "面對高風險與高難度目標（七殺），你能靠冷靜的專業技藝、策略設計與穩定輸出（食神）精準拆彈，屬於實戰型解題高手。",
      "你的底氣來自真本事與解決硬問題的能力；只要體力與節奏控制得宜，別人眼中的燙手山芋往往是你的高溢價機會。",
      "食神制殺最怕同時過勞硬撐，維持穩定作息與清晰邊界，能讓你的專業判斷保持高勝率。",
    ],
    modernActions: [
      "主動鎖定門檻較高、需要專業深度才能處理的細分領域，用不可替代的交付品質拉開定價空間。",
      "承接高壓案前先盤點體能與時程餘裕，避免為了證明實力而把排程塞滿。",
    ],
  },
  "wealth-officer-seal-flow": {
    id: "wealth-officer-seal-flow",
    name: "財官印全（價值 → 信用 → 底氣循環）",
    sourceBook: "《淵海子平》",
    classicalQuote: "財生官、官生印、印生身，五行順生有情，根基穩厚可長可久。",
    polarity: "助力結構",
    plainInsights: [
      "原局同時具備商業價值感（財）、責任與公信力（官）以及學習護盾（印），只要維持正向循環，屬於越走越穩的長期複利型格局。",
      "你做事業與經營關係都講求長期信用與實質回報；每一次履約與交付，都會替下一階段累積更高的貴人信任與合作槓桿。",
      "這組結構提醒你珍惜羽毛——穩健現金流與良好口碑是你的雙引擎，比短期投機更能帶你走遠。",
    ],
    modernActions: [
      "優先經營能累積個人信用與長期複利的賽道，避開透支聲譽的短線誘惑。",
      "建立清楚的財務與時間記帳習慣，讓資源、職責與學習沉澱維持良性連動。",
    ],
  },
  "output-generates-wealth": {
    id: "output-generates-wealth",
    name: "食傷生財（以作品與專業直接變現）",
    sourceBook: "《子平真詮》",
    classicalQuote: "食傷為財之源頭，以才華技藝生發財星，源遠流長最為踏實。",
    polarity: "助力結構",
    plainInsights: [
      "你的變現密碼藏在「持續輸出作品、觀點或專業服務」裡——把腦中的想法做成看得見的成品，自然會吸引市場買單。",
      "比起純靠人脈應酬或盲目押注，透過內容、技術、設計或顧問服務建立個人代表作，是這張盤最順暢的生財管道。",
    ],
    modernActions: [
      "每季固定產出 1 至 2 個可公開展示的代表作或產品化服務，讓專業能力替你持續放大複利。",
    ],
  },
};

export const DUAL_ORACLE_VERDICT_OPENINGS = {
  aligned: [
    "六爻心念抽樣與大六壬當下天時盤高度同頻，代表你的內在直覺與外部客觀局勢站在同一側。",
    "雙盤同刻互證呈現清晰一致訊號：個人主觀切入點與當下客觀大環境節奏吻合，決策把握度較高。",
    "本刻六爻與大六壬彼此呼應，顯示此事的內外條件已經對齊，適合依節奏穩步推進或明確止損。",
  ],
  divergent: [
    "六爻（個人心念）與大六壬（客觀天時）出現分歧——代表你的期待或體感與外部局勢節奏存在時間差，先小步驗證最明智。",
    "雙盤同刻互證顯示「內外不同調」：切勿單憑一邊訊號貿然重押，先釐清雙方資訊落差再決定加碼或暫緩。",
    "六爻與大六壬指向不同側重點，這正提醒你把判斷拆成「先核實客觀條件、再調整行動節奏」兩步驟。",
  ],
} as const;
