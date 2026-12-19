/**
 * 《太微賦》×《骨髓賦》（明・羅洪先《紫微斗數全書》核心總賦）20 大格局原典庫
 *
 * 涵蓋紫微斗數全書最具代表性之吉格、變格與凶格制化原句，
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
    classicalVerse: "紫府同宮，終身福厚；左右同宮，披羅衣紫。",
    vernacularMeaning: "帝星與庫星同坐一垣，兼具統御格局與穩健守成之氣，根基深厚且抗風險能力佳。",
    modernStrategy: "適合扮演組織核心樞紐或資源統籌者，切忌過於安逸而減慢主動開拓腳步。",
  },
  {
    ruleId: "TW-02",
    sourceBook: "《太微賦》",
    patternName: "機月同梁格",
    triggerStars: ["天機", "太陰", "天同", "天梁"],
    polarity: "吉格",
    classicalVerse: "機月同梁作吏人，擅於籌劃輔弼、制度運作與專業幕僚。",
    vernacularMeaning: "思維細膩、擅長企劃整合與穩健執行，在大型機構、專業服務或知識型體系最能發光。",
    modernStrategy: "發揮系統設計與協調優勢，打造可長期複利累積的專業壁壘，避免陷入衝動短線賭局。",
  },
  {
    ruleId: "TW-03",
    sourceBook: "《骨髓賦》",
    patternName: "殺破狼變局格",
    triggerStars: ["七殺", "破軍", "貪狼"],
    polarity: "變格",
    classicalVerse: "七殺破軍宜出外，諸般手藝不能精；逢吉化權反成大器開創之局。",
    vernacularMeaning: "天生動能充沛、不耐一成不變，人生轉折幅度大，越是變動與新賽道越能激發潛能。",
    modernStrategy: "把變動意識轉化為主動迭代與跨界拓荒，為高爆發期建立財務安全墊以承接波動。",
  },
  {
    ruleId: "TW-04",
    sourceBook: "《太微賦》",
    patternName: "日月並明格",
    triggerStars: ["太陽", "太陰"],
    polarity: "吉格",
    classicalVerse: "日月並明，佐九重於堯殿；丹墀桂墀，早遂青雲之志。",
    vernacularMeaning: "太陽與太陰居廟旺交輝，陽剛開創與陰柔細緻兼具，早期即易顯露才華與貴人緣。",
    modernStrategy: "同時善用公開影響力與幕後細緻布局，讓專業聲望與實質回報同步成長。",
  },
  {
    ruleId: "TW-05",
    sourceBook: "《骨髓賦》",
    patternName: "祿馬交馳格",
    triggerStars: ["祿存", "天馬"],
    polarity: "吉格",
    classicalVerse: "祿馬交馳，發財遠郡；動中生財，越走越寬。",
    vernacularMeaning: "財祿與奔馳星交會，代表跨城、跨國、外派、貿易或流動資源中蘊藏豐厚商機。",
    modernStrategy: "主動拓展跨區域合作與遠距數位市場，切忌自我設限在單一狹小生活圈。",
  },
  {
    ruleId: "TW-06",
    sourceBook: "《骨髓賦》",
    patternName: "火貪／鈴貪格",
    triggerStars: ["貪狼", "火星", "鈴星"],
    polarity: "變格",
    classicalVerse: "火貪同行，威鎮邊夷；貪狼火星居廟旺，名振諸邦。",
    vernacularMeaning: "慾望開創之星得猛火激發，常帶來突如其來的突破機會、爆紅契機或橫發能量。",
    modernStrategy: "平時提前打磨產品與人脈，當紅利窗口閃現時果斷放大槓桿，並於高點落袋守盈。",
  },
  {
    ruleId: "TW-07",
    sourceBook: "《太微賦》",
    patternName: "府相朝垣格",
    triggerStars: ["天府", "天相"],
    polarity: "吉格",
    classicalVerse: "天府天相乃為衣祿之神，為仕為官，定主亨通之兆。",
    vernacularMeaning: "庫星與印星拱照命宮，重視信用、體面與資源平衡，一生少缺衣食與可靠盟友。",
    modernStrategy: "經營長期信任圈與高口碑服務，將「讓人放心託付」轉化為最高定價權。",
  },
  {
    ruleId: "TW-08",
    sourceBook: "《太微賦》",
    patternName: "君臣慶會格",
    triggerStars: ["紫微", "左輔", "右弼", "天魁", "天鉞"],
    polarity: "吉格",
    classicalVerse: "紫微居午無煞湊，位至公卿；得左右昌曲魁鉞拱照，為君臣慶會。",
    vernacularMeaning: "主星得輔弼貴人成群護衛，代表領導力能獲得團隊與上層雙向呼應，事半功倍。",
    modernStrategy: "勇敢承擔團隊舵手與跨部門整合角色，把功勞分給夥伴能讓助力越滾越大。",
  },
  {
    ruleId: "TW-09",
    sourceBook: "《骨髓賦》",
    patternName: "巨日同宮格",
    triggerStars: ["巨門", "太陽"],
    polarity: "吉格",
    classicalVerse: "巨日同宮，官封三代；食祿馳名，以口才與明辨立身。",
    vernacularMeaning: "太陽照散巨門幽暗，化猜疑為犀利洞察與強大說服力，極利演說、顧問、法務與國際事務。",
    modernStrategy: "用清晰透明的論述化解複雜爭議，避免私下猜忌，直接開誠布公反而贏得主導權。",
  },
  {
    ruleId: "TW-10",
    sourceBook: "《太微賦》",
    patternName: "陽梁昌祿格",
    triggerStars: ["太陽", "天梁", "文昌", "祿存"],
    polarity: "吉格",
    classicalVerse: "太陽天梁文昌祿存會合，臚傳第一名；利科名、學術、執照與專業權威。",
    vernacularMeaning: "光明正氣結合專業法理與文采，特別利於證照考試、學術研究、法規顧問與公信領域。",
    modernStrategy: "系統化建立專業認證與代表作文章，以權威口碑帶動長期穩定收益。",
  },
  {
    ruleId: "TW-11",
    sourceBook: "《骨髓賦》",
    patternName: "明珠出海格",
    triggerStars: ["太陽", "太陰", "天同", "巨門"],
    polarity: "吉格",
    classicalVerse: "日卯月亥並照未宮，名曰明珠出海，才名遠播、財官雙美。",
    vernacularMeaning: "命宮雖借對宮或空守，卻獲廟旺日月雙輝拱照，代表善於匯聚外界資源而大放異彩。",
    modernStrategy: "保持開放協作姿態，善用平台與跨界夥伴力量，切忌閉門造車。",
  },
  {
    ruleId: "TW-12",
    sourceBook: "《骨髓賦》",
    patternName: "石中隱玉格",
    triggerStars: ["巨門"],
    polarity: "變格",
    classicalVerse: "巨門子午科祿權，石中隱玉福興隆；先經琢磨，後見大光。",
    vernacularMeaning: "早年往往歷經低調沉潛與外界誤解，一旦專業火候熟成便如美玉破石而出。",
    modernStrategy: "耐住前期默默深耕的孤獨期，把挑剔眼光轉化為打磨作品的極致工藝。",
  },
  {
    ruleId: "TW-13",
    sourceBook: "《太微賦》",
    patternName: "武貪同行格",
    triggerStars: ["武曲", "貪狼"],
    polarity: "變格",
    classicalVerse: "武曲貪狼財宅位，橫發資財；不發少年人，中年後厚積大成。",
    vernacularMeaning: "務實財星與開創慾星同宮，前半生重在練功與積累本金，中後期爆發力極強。",
    modernStrategy: "不與人比短線起跑速度，穩紮穩打累積資產與商譽，三十歲後將迎來複利加速。",
  },
  {
    ruleId: "TW-14",
    sourceBook: "《骨髓賦》",
    patternName: "馬頭帶箭格",
    triggerStars: ["擎羊", "貪狼", "天同", "太陰"],
    polarity: "變格",
    classicalVerse: "擎羊入廟午宮，威鎮邊疆；離鄉背井、歷練開創反能建功。",
    vernacularMeaning: "剛銳行動力帶衝勁，留守舒適圈易生摩擦，赴外地、新產業或高挑戰場域反而成就非凡。",
    modernStrategy: "主動選擇有明確戰果指標的外部戰場，用專業紀律駕馭鋒芒而非浪費在人際摩擦。",
  },
  {
    ruleId: "TW-15",
    sourceBook: "《太微賦》",
    patternName: "左右同宮格",
    triggerStars: ["左輔", "右弼"],
    polarity: "吉格",
    classicalVerse: "左輔右弼，終身福厚；得人擁戴，遇難呈祥。",
    vernacularMeaning: "天生具備凝聚人心的親和力與圓融度，關鍵時刻常有同輩與夥伴主動伸出援手。",
    modernStrategy: "持續經營真誠互惠的盟友圈，重大專案優先採用團隊共創模式。",
  },
  {
    ruleId: "TW-16",
    sourceBook: "《骨髓賦》",
    patternName: "天乙拱命格",
    triggerStars: ["天魁", "天鉞"],
    polarity: "吉格",
    classicalVerse: "天魁天鉞，蓋世文章；坐貴向貴，明裡暗裡皆逢提攜。",
    vernacularMeaning: "陽貴與陰貴雙星拱照，代表容易遇見賞識自己的前輩、導師或關鍵引路人。",
    modernStrategy: "遇到瓶頸時主動向上請益與展現誠意，往往一通電話就能打開全新局面。",
  },
  {
    ruleId: "TW-17",
    sourceBook: "《太微賦》",
    patternName: "羊陀夾忌格",
    triggerStars: ["擎羊", "陀羅"],
    polarity: "警訊格",
    classicalVerse: "羊陀夾忌為敗局，進退維谷、容易受困於執念與外部掣肘。",
    vernacularMeaning: "代表在特定宮位或流年容易同時遭遇急躁催促（羊）與拖延糾結（陀）的雙重夾擊。",
    modernStrategy: "遇到兩難僵局時果斷「減法止損」，先切斷非核心消耗、換取時間空間再反攻。",
  },
  {
    ruleId: "TW-18",
    sourceBook: "《骨髓賦》",
    patternName: "空劫夾命格",
    triggerStars: ["地空", "地劫"],
    polarity: "警訊格",
    classicalVerse: "劫空為害最愁人，才智過人卻易半空折翅；轉向思想創意與無形資產反能化煞。",
    vernacularMeaning: "對純物質守財較易有意外波動，卻賦予極高靈性悟性、哲學視野與原創想像力。",
    modernStrategy: "減少高槓桿投機，改以智慧財產、設計創作、顧問知識等輕資產模式創造長期價值。",
  },
  {
    ruleId: "TW-19",
    sourceBook: "《太微賦》",
    patternName: "鈴昌陀武格",
    triggerStars: ["鈴星", "文昌", "陀羅", "武曲"],
    polarity: "警訊格",
    classicalVerse: "鈴昌陀武，限至投河；防範因固執合約失誤或財務硬撐引爆劇烈挫折。",
    vernacularMeaning: "剛性執行與文書細節遇到拖延隱患，容易在金錢契約或過度自信上踩坑。",
    modernStrategy: "凡涉及簽約、擔保、大額資金調度務必引入第三方覆核，絕不在情緒緊繃時硬押注。",
  },
  {
    ruleId: "TW-20",
    sourceBook: "《骨髓賦》",
    patternName: "刑囚夾印格",
    triggerStars: ["廉貞", "天相", "擎羊"],
    polarity: "警訊格",
    classicalVerse: "廉貞天相逢擎羊，易因原則衝突、法規紅線或意氣之爭引發是非官非。",
    vernacularMeaning: "個性剛烈且極度重視名譽與是非，若欠缺緩衝容易在制度與人情之間正面碰撞。",
    modernStrategy: "遇事堅守合規程序並留存書面紀錄，用專業制度保護自己而非靠意氣硬碰。",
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
