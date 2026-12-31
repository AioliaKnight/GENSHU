/**
 * Lightweight, zero-DB plain-language dictionary for /ziwei UI.
 * Translates traditional ZiWei abbreviations (限官、流財、廟旺利陷、祿權科忌、身宮/來因/空宮)
 * into natural Taiwan Traditional Chinese explanations.
 */

export const SINGLE_TO_FULL_PALACE: Readonly<Record<string, string>> = {
  命: "命宮",
  兄: "兄弟宮",
  夫: "夫妻宮",
  子: "子女宮",
  財: "財帛宮",
  疾: "疾厄宮",
  遷: "遷移宮",
  僕: "僕役宮",
  官: "官祿宮",
  田: "田宅宮",
  福: "福德宮",
  父: "父母宮",
};

export const PLAIN_PALACE_QUESTION: Readonly<Record<string, string>> = {
  命宮: "看你天生怎麼想事情、做決定的底色，以及一輩子最在乎的人生主軸。",
  兄弟宮: "看你跟手足、同輩好友或貼身合夥人的相處，也看手邊可動用的現金儲備。",
  夫妻宮: "看你在親密關係裡最在意什麼、怎麼跟伴侶磨合，以及感情互動的模式。",
  子女宮: "看你跟晚輩的緣分、帶新人或教養風格，也看創意發想與彈性投資的態度。",
  財帛宮: "看你用什麼方式賺錢、花錢習慣，以及日常現金流進進出出順不順。",
  疾厄宮: "看你的身體底子、疲勞容易累積的位置，以及壓力一來時的情緒反應。",
  遷移宮: "看你出門在外給人的第一印象、換環境的適應力，以及外部的貴人機會。",
  僕役宮: "看你的團隊、同事、客戶與朋友圈，合作起來是互相幫忙還是容易消耗。",
  官祿宮: "看你適合的工作型態、職場上的角色定位，以及推進任務的節奏感。",
  田宅宮: "看你的居家安全感、資產存不存得下來，以及搬家置產與家庭環境。",
  福德宮: "看你平常怎麼放鬆自己、內心能不能真正安穩，以及面對抉擇時的心態。",
  父母宮: "看你跟長輩、主管的互動方式，以及合約文書、制度與法規相關的事務。",
};

const PALACE_SHORT_TOPIC: Readonly<Record<string, string>> = {
  命: "整體方向與主軸",
  兄: "手足合夥與現金儲備",
  夫: "感情與重要合作",
  子: "晚輩、創意與副業",
  財: "收入與花費節奏",
  疾: "身體狀態與壓力",
  遷: "外在環境與機遇",
  僕: "人際團隊與客戶",
  官: "工作與事業表現",
  田: "住處與資產累積",
  福: "心境放鬆與安全感",
  父: "長輩主管與合約",
};

export function explainOverlayRolePlain(
  singleChar: string,
  scope: "decadal" | "yearly",
  year?: number
): string {
  const full = SINGLE_TO_FULL_PALACE[singleChar] || `${singleChar}宮`;
  const topic = PALACE_SHORT_TOPIC[singleChar] || "相關課題";
  if (scope === "decadal") {
    return `這十年這格扮演「大限${full}」— 這十年的${topic}重點會直接落在此處。`;
  }
  return `${year ?? "今年"}流年這格扮演「流年${full}」— 今年${topic}的體感會受這宮牽動。`;
}

export function explainMutagenPlain(mutagen: string): { title: string; plain: string } {
  switch (mutagen) {
    case "祿":
      return {
        title: "化祿・順風資源",
        plain: "代表這顆星帶來較多機會、人緣與好啟動的條件，適合順勢投入與累積。",
      };
    case "權":
      return {
        title: "化權・主導推動",
        plain: "代表你在這件事上會有較強的控制感與執行力，敢爭取也容易扛起主導位置。",
      };
    case "科":
      return {
        title: "化科・貴人緩衝",
        plain: "代表容易有口碑、長輩或專業協助替你緩頰，適合靠整理流程與溝通化解卡點。",
      };
    case "忌":
      return {
        title: "化忌・牽掛卡點",
        plain: "代表這裡最容易放不下、反覆修正或覺得吃力；放慢節奏並先設界線會穩很多。",
      };
    default:
      return {
        title: `化${mutagen}`,
        plain: "此星受到四化牽動，表現力會比平常更鮮明。",
      };
  }
}

export function explainBrightnessFriendly(brightness?: string): {
  label: string;
  plain: string;
  tone: "jade" | "gold" | "indigo" | "cinnabar";
} | null {
  if (!brightness) return null;
  const b = brightness.trim();
  if (b === "廟") {
    return {
      label: "廟・火力全開",
      plain: "這顆星在這裡狀態最飽滿，優點容易直接展現。",
      tone: "jade",
    };
  }
  if (b === "旺") {
    return {
      label: "旺・狀態很穩",
      plain: "能量充足又穩定，平常就能自然發揮。",
      tone: "jade",
    };
  }
  if (b === "得" || b === "得地") {
    return {
      label: "得・穩定好用",
      plain: "位置合適，照著自己的節奏做就能拿到成果。",
      tone: "gold",
    };
  }
  if (b === "利") {
    return {
      label: "利・順手發揮",
      plain: "環境對這顆星友善，稍微用力就能看到回饋。",
      tone: "gold",
    };
  }
  if (b === "平") {
    return {
      label: "平・看搭配發揮",
      plain: "表現中規中矩，結果會依同行星曜與環境條件而定。",
      tone: "indigo",
    };
  }
  if (b === "不" || b === "不得地" || b === "閒") {
    return {
      label: "不・需要暖身",
      plain: "起步稍慢或偶爾拐彎，先熟悉規則再加大力氣更省力。",
      tone: "indigo",
    };
  }
  if (b === "陷" || b === "落陷") {
    return {
      label: "陷・較吃環境",
      plain: "星性比較容易受環境牽制，換個策略、借重團隊或留緩衝空間會順得多。",
      tone: "cinnabar",
    };
  }
  return {
    label: b,
    plain: "會依此宮星群組合呈現不同強弱表現。",
    tone: "indigo",
  };
}

export function explainSpecialPalacePlain(
  type: "body" | "original" | "empty",
  extra?: {
    fromName?: string;
    ratio?: number;
    borrowedNames?: string[];
    oppSha?: string[];
  }
): { title: string; badge: string; body: string } {
  if (type === "body") {
    return {
      title: "這裡同時是你的「身宮」",
      badge: "後天重心",
      body: "命宮看天生底色，身宮看大約 35 歲以後你越來越在乎的生活重心與實際行動方向。",
    };
  }
  if (type === "original") {
    return {
      title: "這裡是你的「來因宮」",
      badge: "能量起點",
      body: "出生年份的天干剛好落在這格，代表這一生的許多選擇、資源或牽掛，往往會從這塊領域開始展開。",
    };
  }
  const fromName = extra?.fromName || "對宮";
  const ratio = extra?.ratio ?? 70;
  const borrowedText = extra?.borrowedNames?.length
    ? extra.borrowedNames.join("、")
    : "星氣";
  const shaNote =
    extra?.oppSha && extra.oppSha.length > 0
      ? `對宮同時見到 ${extra.oppSha.join("、")}，實際發揮力會打對折到約 50%，重大決定建議多留一層緩衝。`
      : "對宮沒有六煞干擾，能量可保留約 70%，只要遇到合適環境就能發揮得很好。";
  return {
    title: `空宮借星說明：借對宮【${fromName}】`,
    badge: `保留約 ${ratio}% 能量`,
    body: `這一宮本身沒有主星坐鎮，改借對面的【${fromName}】主星（${borrowedText}）來參考。代表你在這件事上彈性較大、會跟著環境與對象調整。${shaNote}`,
  };
}

export function explainStanceFriendly(stance: string): string {
  const s = stance.trim();
  if (s.includes("先守後攻")) {
    return "上半年先穩住節奏、把基本盤顧好，等條件明朗再逐步推進。";
  }
  if (s.includes("攻") || s.includes("進取") || s.includes("開拓") || s.includes("順風")) {
    return "適合把想做的事情往前推進，但記得留好底牌。";
  }
  if (s.includes("穩") || s.includes("平衡") || s.includes("中")) {
    return "適合邊做邊調、維持穩健節奏，不急著一次押注。";
  }
  if (s.includes("守") || s.includes("謹慎") || s.includes("收斂") || s.includes("防")) {
    return "適合先守住既有成果、減少衝動決定，替下一步蓄力。";
  }
  if (s.includes("盤整") || s.includes("蓄") || s.includes("轉折")) {
    return "適合整理手上資源、淘汰不再合用的選項，準備換檔。";
  }
  return "依自己的步調穩步調整，重點放在做對關鍵的幾件事。";
}
