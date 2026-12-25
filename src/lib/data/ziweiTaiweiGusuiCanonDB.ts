/**
 * 《太微賦》×《骨髓賦》（《紫微斗數全書・卷一》）20 大格局原典庫
 *
 * 既有 TW-01..TW-20 維持稽核條數；另以 TWX 增收公版原句、卷次與白話指引。
 * 搭配現代白話解析與主動化解／放大策略，嚴格遵守零表情符號規範。
 */

export interface TaiweiGusuiCanon {
  ruleId: string;
  sourceBook: "《太微賦》" | "《骨髓賦》";
  patternName: string;
  triggerStars: readonly string[];
  polarity: "吉格" | "變格" | "警訊格";
  classicalVerse: string;
  vernacularMeaning: string;
  modernStrategy: string;
}

export const TAIWEI_GUSUI_20_CANONS: readonly TaiweiGusuiCanon[] = [
  {
    ruleId: "TW-01",
    sourceBook: "《太微賦》",
    patternName: "紫府同宮格",
    triggerStars: ["紫微", "天府"],
    polarity: "吉格",
    classicalVerse: "紫府同宮，終身福厚。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：紫府同宮，終身福厚。帝星與庫星同垣，根基厚實，宜以穩健統籌立身。",
    modernStrategy: "適合扮演組織核心樞紐或資源統籌者，切忌過於安逸而減慢主動開拓腳步。",
  },
  {
    ruleId: "TW-02",
    sourceBook: "《太微賦》",
    patternName: "機月同梁格",
    triggerStars: ["天機", "太陰", "天同", "天梁"],
    polarity: "吉格",
    classicalVerse: "機月同梁作吏人。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：機月同梁作吏人。思慮細密，利制度、幕僚與專業服務。",
    modernStrategy: "發揮系統設計與協調優勢，打造可長期複利累積的專業壁壘，避免陷入衝動短線賭局。",
  },
  {
    ruleId: "TW-03",
    sourceBook: "《骨髓賦》",
    patternName: "殺破狼變局格",
    triggerStars: ["七殺", "破軍", "貪狼"],
    polarity: "變格",
    classicalVerse: "七殺破軍宜出外。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：七殺破軍宜出外。動能強，宜把變動轉成可累積的開創節奏。",
    modernStrategy: "把變動意識轉化為主動迭代與跨界拓荒，為高爆發期建立財務安全墊以承接波動。",
  },
  {
    ruleId: "TW-04",
    sourceBook: "《太微賦》",
    patternName: "日月並明格",
    triggerStars: ["太陽", "太陰"],
    polarity: "吉格",
    classicalVerse: "日月並明，佐九重於堯殿。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：日月並明，佐九重於堯殿。廟旺日月交輝，利公開聲望與細緻布局並行。",
    modernStrategy: "同時善用公開影響力與幕後細緻布局，讓專業聲望與實質回報同步成長。",
  },
  {
    ruleId: "TW-05",
    sourceBook: "《骨髓賦》",
    patternName: "祿馬交馳格",
    triggerStars: ["祿存", "天馬"],
    polarity: "吉格",
    classicalVerse: "祿馬最喜交馳。",
    vernacularMeaning: "《紫微斗數全書・卷一・太微賦》：祿馬最喜交馳。財祿與奔馳之氣相會，利跨區、外派與流動資源。",
    modernStrategy: "主動拓展跨區域合作與遠距數位市場，切忌自我設限在單一狹小生活圈。",
  },
  {
    ruleId: "TW-06",
    sourceBook: "《骨髓賦》",
    patternName: "火貪／鈴貪格",
    triggerStars: ["貪狼", "火星", "鈴星"],
    polarity: "變格",
    classicalVerse: "貪狼火星居廟旺，名鎮諸邦。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：貪狼火星居廟旺，名鎮諸邦。開創之星得火激發，宜平時備妥作品，窗口出現再放大。",
    modernStrategy: "平時提前打磨產品與人脈，當紅利窗口閃現時果斷放大槓桿，並於高點落袋守盈。",
  },
  {
    ruleId: "TW-07",
    sourceBook: "《太微賦》",
    patternName: "府相朝垣格",
    triggerStars: ["天府", "天相"],
    polarity: "吉格",
    classicalVerse: "天府天相乃為衣祿之神，為仕為官定主亨通之兆。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：天府天相乃為衣祿之神，為仕為官定主亨通之兆。庫星與印星相輔，重信用與資源平衡。",
    modernStrategy: "經營長期信任圈與高口碑服務，將「讓人放心託付」轉化為最高定價權。",
  },
  {
    ruleId: "TW-08",
    sourceBook: "《太微賦》",
    patternName: "君臣慶會格",
    triggerStars: ["紫微", "左輔", "右弼", "天魁", "天鉞"],
    polarity: "吉格",
    classicalVerse: "君臣慶會，材善經邦。",
    vernacularMeaning: "《紫微斗數全書・卷一・太微賦》：君臣慶會，材善經邦。主星得輔弼魁鉞護衛，領導力較易獲得上下呼應。",
    modernStrategy: "勇敢承擔團隊舵手與跨部門整合角色，把功勞分給夥伴能讓助力越滾越大。",
  },
  {
    ruleId: "TW-09",
    sourceBook: "《骨髓賦》",
    patternName: "巨日同宮格",
    triggerStars: ["巨門", "太陽"],
    polarity: "吉格",
    classicalVerse: "巨日同宮，官封三代。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：巨日同宮，官封三代。太陽照巨門，利明辨、論述與公開溝通。",
    modernStrategy: "用清晰透明的論述化解複雜爭議，避免私下猜忌，直接開誠布公反而贏得主導權。",
  },
  {
    ruleId: "TW-10",
    sourceBook: "《太微賦》",
    patternName: "陽梁昌祿格",
    triggerStars: ["太陽", "天梁", "文昌", "祿存"],
    polarity: "吉格",
    classicalVerse: "太陽會文昌於官祿，皇殿朝班，富貴全美。",
    vernacularMeaning: "《紫微斗數全書・卷一・太微賦》：太陽會文昌於官祿，皇殿朝班，富貴全美。光明與文星會於事業，利科名、證照與專業權威。",
    modernStrategy: "系統化建立專業認證與代表作文章，以權威口碑帶動長期穩定收益。",
  },
  {
    ruleId: "TW-11",
    sourceBook: "《骨髓賦》",
    patternName: "明珠出海格",
    triggerStars: ["太陽", "太陰", "天同", "巨門"],
    polarity: "吉格",
    classicalVerse: "三合明珠生旺地，穩步蟾宮。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：三合明珠生旺地，穩步蟾宮。命宮得廟旺日月拱照，宜借平台與外援成事。",
    modernStrategy: "保持開放協作姿態，善用平台與跨界夥伴力量，切忌閉門造車。",
  },
  {
    ruleId: "TW-12",
    sourceBook: "《骨髓賦》",
    patternName: "石中隱玉格",
    triggerStars: ["巨門"],
    polarity: "變格",
    classicalVerse: "子午巨門，石中隱玉。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：子午巨門石中隱玉。早年多琢磨，專業熟成後才顯光彩。",
    modernStrategy: "耐住前期默默深耕的孤獨期，把挑剔眼光轉化為打磨作品的極致工藝。",
  },
  {
    ruleId: "TW-13",
    sourceBook: "《太微賦》",
    patternName: "武貪同行格",
    triggerStars: ["武曲", "貪狼"],
    polarity: "變格",
    classicalVerse: "先貧後富，武貪同身命之宮。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：先貧後富武貪同身命之宮。前段重積累，中後期爆發力較強。",
    modernStrategy: "不與人比短線起跑速度，穩紮穩打累積資產與商譽，三十歲後將迎來複利加速。",
  },
  {
    ruleId: "TW-14",
    sourceBook: "《骨髓賦》",
    patternName: "馬頭帶箭格",
    triggerStars: ["擎羊", "貪狼", "天同", "太陰"],
    polarity: "變格",
    classicalVerse: "馬頭帶劍，鎮衛邊疆。",
    vernacularMeaning: "《紫微斗數全書・卷一・太微賦》：馬頭帶劍，鎮衛邊疆。剛銳行動力宜放在有明確戰果的外部場域。",
    modernStrategy: "主動選擇有明確戰果指標的外部戰場，用專業紀律駕馭鋒芒而非浪費在人際摩擦。",
  },
  {
    ruleId: "TW-15",
    sourceBook: "《太微賦》",
    patternName: "左右同宮格",
    triggerStars: ["左輔", "右弼"],
    polarity: "吉格",
    classicalVerse: "左輔右弼，稟性克寬克厚。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：左輔右弼稟性克寬克厚。輔弼同會，利凝聚人心與團隊共創。",
    modernStrategy: "持續經營真誠互惠的盟友圈，重大專案優先採用團隊共創模式。",
  },
  {
    ruleId: "TW-16",
    sourceBook: "《骨髓賦》",
    patternName: "天乙拱命格",
    triggerStars: ["天魁", "天鉞"],
    polarity: "吉格",
    classicalVerse: "天魁天鉞，蓋世文章。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：天魁天鉞蓋世文章。魁鉞拱照，利前輩提攜與關鍵引路。",
    modernStrategy: "遇到瓶頸時主動向上請益與展現誠意，往往一通電話就能打開全新局面。",
  },
  {
    ruleId: "TW-17",
    sourceBook: "《太微賦》",
    patternName: "羊陀夾忌格",
    triggerStars: ["擎羊", "陀羅"],
    polarity: "警訊格",
    classicalVerse: "夾羊夾陀為乞丐。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：夾羊夾陀為乞丐。羊陀夾制時進退受掣，宜先減法止損再圖反攻。",
    modernStrategy: "遇到兩難僵局時果斷「減法止損」，先切斷非核心消耗、換取時間空間再反攻。",
  },
  {
    ruleId: "TW-18",
    sourceBook: "《骨髓賦》",
    patternName: "空劫夾命格",
    triggerStars: ["地空", "地劫"],
    polarity: "警訊格",
    classicalVerse: "生逢天空，猶如半天折翅；命中遇劫，恰如浪裡行船。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：生逢天空猶如半天折翅，命中遇劫恰如浪裡行船。空劫夾命時物質守成較波動，宜轉向知識與輕資產。",
    modernStrategy: "減少高槓桿投機，改以智慧財產、設計創作、顧問知識等輕資產模式創造長期價值。",
  },
  {
    ruleId: "TW-19",
    sourceBook: "《太微賦》",
    patternName: "鈴昌陀武格",
    triggerStars: ["鈴星", "文昌", "陀羅", "武曲"],
    polarity: "警訊格",
    classicalVerse: "鈴昌陀武，限至投河。",
    vernacularMeaning: "《紫微斗數全書・卷一・斗數骨髓賦》：鈴昌陀武，限至投河。剛性執行遇拖延隱患，簽約與大額資金務必覆核。",
    modernStrategy: "凡涉及簽約、擔保、大額資金調度務必引入第三方覆核，絕不在情緒緊繃時硬押注。",
  },
  {
    ruleId: "TW-20",
    sourceBook: "《骨髓賦》",
    patternName: "刑囚夾印格",
    triggerStars: ["廉貞", "天相", "擎羊"],
    polarity: "警訊格",
    classicalVerse: "刑囚夾印，刑杖惟司。",
    vernacularMeaning: "《紫微斗數全書・卷一・太微賦》：刑囚夾印，刑杖惟司。原則與制度相持時，宜守合規程序並留書面紀錄。",
    modernStrategy: "遇事堅守合規程序並留存書面紀錄，用專業制度保護自己而非靠意氣硬碰。",
  },
];

/** 《太微賦》《骨髓賦》增收原典（不計入 TW-01..20 稽核條數） */
export interface TaiweiGusuiDeepCanon {
  ruleId: string;
  citation: string;
  title: string;
  classicalQuote: string;
  plainInterpretation: string;
}

export const TAIWEI_GUSUI_DEEP_CANONS: readonly TaiweiGusuiDeepCanon[] = [
  {
    ruleId: "TWX-01",
    citation: "《紫微斗數全書・卷一・太微賦》",
    title: "斗數至玄至微",
    classicalQuote: "斗數至玄至微，理旨難明，雖設問於百篇之中，猶有言而未盡。",
    plainInterpretation: "讀盤先承認星曜交互複雜，不可只憑單句口訣下結論。先核對身命、廟陷與生剋，再談人事節奏。",
  },
  {
    ruleId: "TWX-02",
    citation: "《紫微斗數全書・卷一・太微賦》",
    title: "以身命為福德之本",
    classicalQuote: "大抵以身命為福德之本，加以根源為窮通之資。",
    plainInterpretation: "先看命宮與身宮是否站得住，再追年命根源。根基清楚，後續宮位才有著力點。",
  },
  {
    ruleId: "TWX-03",
    citation: "《紫微斗數全書・卷一・太微賦》",
    title: "日月最嫌反背",
    classicalQuote: "日月最嫌反背，祿馬最喜交馳。",
    plainInterpretation: "日月失輝時公開能見度下降；祿馬交會則利走動中求財。先辨光輝與流動，再決定進退。",
  },
  {
    ruleId: "TWX-04",
    citation: "《紫微斗數全書・卷一・太微賦》",
    title: "紫微天府全依輔弼",
    classicalQuote: "紫微天府全依輔弼之功，七殺破軍專依羊鈴之虐。",
    plainInterpretation: "帝庫之星要左右相佐才成格局；殺破之星若再逢羊鈴，衝突會被放大。先看輔佐是否到位。",
  },
  {
    ruleId: "TWX-05",
    citation: "《紫微斗數全書・卷一・太微賦》",
    title: "魁鉞同行",
    classicalQuote: "魁鉞同行，位居臺輔。祿文拱命，貴而且賢。",
    plainInterpretation: "魁鉞與祿文拱命，利考試、文書與貴人引薦。把專業成果寫清楚，提攜才接得住。",
  },
  {
    ruleId: "TWX-06",
    citation: "《紫微斗數全書・卷一・太微賦》",
    title: "太陽居午日麗中天",
    classicalQuote: "太陽居午，謂之日麗中天，有專權之貴，敵國之富。",
    plainInterpretation: "太陽在午光輝最足，利公開職責與資源調度。仍須核對是否得輔，避免獨斷。",
  },
  {
    ruleId: "TWX-07",
    citation: "《紫微斗數全書・卷一・太微賦》",
    title: "太陰居子水澄桂萼",
    classicalQuote: "太陰居子，號曰水澄桂萼，得清要之職，忠諫之材。",
    plainInterpretation: "太陰在子清澄，利幕僚、顧問與需要細察的職務。以清楚建言代替情緒猜測。",
  },
  {
    ruleId: "TWX-08",
    citation: "《紫微斗數全書・卷一・增補太微賦》",
    title: "主強賓弱可保無虞",
    classicalQuote: "主強賓弱可保無虞，主弱賓強凶危立見。主賓得失兩相宜，運限命身當互見。",
    plainInterpretation: "先分清自己與環境誰較有力。主弱賓強時先補根基；命身與運限要一起看。",
  },
  {
    ruleId: "TWX-09",
    citation: "《紫微斗數全書・卷一・斗數骨髓賦》",
    title: "先明格局次看眾星",
    classicalQuote: "先明格局，次看眾星。或有同年同月同日同時而生，則有貧賤富貴壽夭之異。",
    plainInterpretation: "同一時辰出生仍有際遇差異。先定格局，再逐星核對廟陷與會照，避免一口斷盡。",
  },
  {
    ruleId: "TWX-10",
    citation: "《紫微斗數全書・卷一・斗數骨髓賦》",
    title: "立命安身先看福德遷移",
    classicalQuote: "立命可知貴賤，安身便曉根基。第一先看福德，再三細考遷移。",
    plainInterpretation: "命宮看立身，身宮看根基。接著看福德的精神節奏，以及遷移的外部舞台。",
  },
  {
    ruleId: "TWX-11",
    citation: "《紫微斗數全書・卷一・斗數骨髓賦》",
    title: "夾貴夾祿少人知",
    classicalQuote: "夾貴夾祿少人知，夾權夾科世所宜。夾日夾月誰能遇，夾昌夾曲主貴兮。",
    plainInterpretation: "左右夾輔比單星更關鍵。見貴祿科權來夾，宜把握制度與文書窗口。",
  },
  {
    ruleId: "TWX-12",
    citation: "《紫微斗數全書・卷一・斗數骨髓賦》",
    title: "日照雷門月朗天門",
    classicalQuote: "日照雷門，富貴榮華；月朗天門，進爵封侯。",
    plainInterpretation: "太陽在卯、太陰在亥，光輝得地。利公開發展與清貴職務，仍須配合限運。",
  },
];

export function matchTaiweiGusuiCanons(
  mingStars: readonly string[],
  careerStars: readonly string[] = [],
  wealthStars: readonly string[] = []
): readonly TaiweiGusuiCanon[] {
  const allStars = new Set([...mingStars, ...careerStars, ...wealthStars]);
  const scored = TAIWEI_GUSUI_20_CANONS.map((canon) => {
    const overlap = canon.triggerStars.filter((s) => allStars.has(s)).length;
    const mingHits = canon.triggerStars.filter((s) => mingStars.includes(s)).length;
    return { canon, overlap, score: overlap * 2 + mingHits };
  })
    .filter((item) => item.overlap >= Math.min(2, item.canon.triggerStars.length))
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0) {
    return scored.slice(0, 3).map((x) => x.canon);
  }
  // Fallback to single-star anchor match so every chart receives authentic classical citation
  const soft = TAIWEI_GUSUI_20_CANONS.filter((c) => c.triggerStars.some((s) => allStars.has(s)));
  return (soft.length > 0 ? soft : TAIWEI_GUSUI_20_CANONS).slice(0, 2);
}

const DEEP_CANON_STAR_HINTS: Record<string, readonly string[]> = {
  "TWX-03": ["太陽", "太陰", "祿存", "天馬"],
  "TWX-04": ["紫微", "天府", "七殺", "破軍"],
  "TWX-05": ["天魁", "天鉞", "祿存", "文昌"],
  "TWX-06": ["太陽"],
  "TWX-07": ["太陰"],
  "TWX-12": ["太陽", "太陰"],
};

export function matchTaiweiGusuiDeepCanons(
  mingStars: readonly string[],
  careerStars: readonly string[] = [],
  wealthStars: readonly string[] = [],
): readonly TaiweiGusuiDeepCanon[] {
  const allStars = new Set([...mingStars, ...careerStars, ...wealthStars]);
  const scored = TAIWEI_GUSUI_DEEP_CANONS.map((canon) => {
    const hints = DEEP_CANON_STAR_HINTS[canon.ruleId] || [];
    const overlap = hints.filter((s) => allStars.has(s)).length;
    return { canon, overlap };
  })
    .filter((item) => item.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap);
  if (scored.length > 0) return scored.slice(0, 3).map((x) => x.canon);
  return TAIWEI_GUSUI_DEEP_CANONS.slice(0, 2);
}
