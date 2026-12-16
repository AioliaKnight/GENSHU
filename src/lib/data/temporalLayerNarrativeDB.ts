import type { ElementName } from "../types";

/**
 * GENSHU · 玄樞 — 三層時間縱深敘事知識庫（第 64 座典藏資料庫）
 *
 * 將「本命底盤（先天根骨）」×「十年大運（階段舞台）」×「當下流年（今年考題）」
 * 疊加為 8 套具時間縱深的連貫生命故事線，避免將單年波動誤判為本命定局。
 * 恪守零對比句模板循環、零圖片表情符號。
 */

export type TemporalArcId =
  | "DOUBLE_WIND_DRAGON"
  | "TIGER_IN_SHALLOWS"
  | "RIDING_THE_TIDE"
  | "ACTIVE_TRACK_SHIFT"
  | "DEEP_ROOT_BREAKTHROUGH"
  | "DEEP_WATER_FORTRESS"
  | "COILED_SPRING_WAIT"
  | "STEADY_COMPOUND_ANCHOR";

export interface TemporalLayerNarrative {
  arcId: TemporalArcId;
  arcTitle: string;
  arcTag: string;
  horizonSummary: string;
  layers: {
    layer: "本命底色" | "十年大運" | "當下流年";
    label: string;
    statusTone: "jade" | "gold" | "indigo" | "cinnabar";
    narrative: string;
  }[];
  multiYearStrategy: string;
}

interface TemporalArcTemplate {
  arcTitle: string;
  arcTag: string;
  horizonLead: string;
  strategy: string;
}

const TEMPORAL_ARC_DB: Record<TemporalArcId, TemporalArcTemplate> = {
  DOUBLE_WIND_DRAGON: {
    arcTitle: "雙喜乘龍局・天時地利人和齊聚",
    arcTag: "大運喜用 × 流年順風",
    horizonLead: "你的先天格局紮實，此刻又正好步入喜用大運與順風流年的雙重疊加段，屬於人生中相當難得的「高槓桿加速窗」。",
    strategy:
      "這三年切忌過度保守或只做零碎小事，把心力集中押注在最能定錨未來十年高度的代表作與核心資產；同時每半年強制鎖盈一次，把天時紅利真正轉成個人永久底盤。",
  },
  TIGER_IN_SHALLOWS: {
    arcTitle: "猛虎遇淺灘・強底盤逢流年考驗",
    arcTag: "本命強勢 × 流年承壓",
    horizonLead: "你的先天根骨與實力上限相當突出，只是今年流年水淺石多、外部回饋週期拉長，屬於典型的階段性過渡而非能力見頂。",
    strategy:
      "千萬別因為單一年份的推進阻力就懷疑自身定位或情緒化放棄累積多年的跑道；把今年當作擦亮武器、守住現金與修整團隊的蓄力窗，只要流年一轉暖，你的反彈力道會立刻顯現。",
  },
  RIDING_THE_TIDE: {
    arcTitle: "順風借勢局・大運流年雙向抬升",
    arcTag: "大勢抬轎 × 乘風變現",
    horizonLead: "大運舞台與流年氣流正在替你大幅降低前進阻力，許多原本需要加倍努力才推得動的合作與市場機會，今年會出現明顯的借力效果。",
    strategy:
      "趁順風期積極爭取更高層級的平台、客戶與專業頭銜，同時保持清醒：把大勢帶來的流量與收入，有意識地轉化為可複製的方法論、人脈信用與穩健資產，才不會隨運勢輪動而流失。",
  },
  ACTIVE_TRACK_SHIFT: {
    arcTitle: "主動換軌窗・大運交會觸發結構升級",
    arcTag: "轉折重組 × 主動破局",
    horizonLead: "你正處於舊模式逐漸飽和、新舞台尚未完全定型的交界帶；流年帶來的變數與摩擦，實質上是在催促你完成一次關鍵的賽道或角色升級。",
    strategy:
      "與其抓著舊習慣被動承受壓力，不如採取「70% 穩住基本盤 ＋ 30% 主動測試新方向」的雙軌切換法，在旺運月份用小規模真實案例驗證新跑道。",
  },
  DEEP_ROOT_BREAKTHROUGH: {
    arcTitle: "厚積破繭局・歷練大運逢順風亮點",
    arcTag: "歷練蓄勢 × 流年破口",
    horizonLead: "這十年大運本就偏重實力淬鍊與基本功打磨，而今年流年恰好開出一道順風亮點窗，讓你過去幾年默默累積的實力有機會集中變現。",
    strategy:
      "把今年當成這步大運裡最關鍵的「階段收割與卡位年」，果斷推出籌備已久的專案、談薪或轉型計畫，並趁勢把成果鎖進長期合約或穩健底倉。",
  },
  DEEP_WATER_FORTRESS: {
    arcTitle: "深水築牆局・大運流年雙重壓力測試",
    arcTag: "雙重承壓 × 守本為贏",
    horizonLead: "當前大運與流年同時帶有較高的考驗與變數，外在環境容錯率偏低；這段時期真正的勝負點在於「守住底盤、零致命失誤、養好身心」。",
    strategy:
      "全面落實現金流防火牆與任務減法，拒絕高槓桿、口頭合夥與情緒化賭氣決策；把省下來的精力投入一項跨週期硬技能與健康管理，撐過壓力測試即掌握下半場主動權。",
  },
  COILED_SPRING_WAIT: {
    arcTitle: "蓄勢待發窗・喜用大運中的短暫換氣",
    arcTag: "長線看多 × 今年換氣",
    horizonLead: "從十年大運來看你仍走在對的上行軌道上，今年流年屬於多頭趨勢裡的短暫回檔與換氣整理，正好讓過熱的節奏重新校準。",
    strategy:
      "用長線大運的視角看待今年的波動，不必因短期降速而自亂陣腳；利用今年梳理團隊、優化毛利結構與補足現金安全墊，準備迎接下一個加速年度。",
  },
  STEADY_COMPOUND_ANCHOR: {
    arcTitle: "穩健定錨期・三層平和的複利長跑",
    arcTag: "三層平和 × 穩步複利",
    horizonLead: "本命、大運與流年之間沒有劇烈衝撞，整體氣場平和有序；少了戲劇化的外部推力，也少了突如其來的劇烈耗損，主動權幾乎全握在你自己的紀律裡。",
    strategy:
      "平穩年份最能拉開長期差距——建立每週固定的核心產出、儲蓄定投與人脈深耕節律，讓複利效應在安靜無聲中把你推向下一個層級。",
  },
};

export function composeTemporalLayerSynthesis(params: {
  dayMasterLabel: string;
  patternName: string;
  ziweiPattern: string;
  overallScore: number;
  currentDaYunGanZhi: string;
  currentDaYunAgeRange: string;
  daYunFavorability: string;
  targetYear: number;
  annualGZ: string;
  annualGanTenGod: string;
  annualScore: number;
  isJiYear: boolean;
  hasNatalClash: boolean;
  primaryXi: ElementName;
}): TemporalLayerNarrative {
  const strongNatal = params.overallScore >= 72;
  const goodDaYun = params.daYunFavorability === "喜用";
  const goodYear = !params.isJiYear && params.annualScore >= 68;
  const toughYear = params.isJiYear || params.annualScore < 58;

  let arcId: TemporalArcId;
  if (goodDaYun && goodYear && strongNatal) {
    arcId = "DOUBLE_WIND_DRAGON";
  } else if (goodDaYun && goodYear) {
    arcId = "RIDING_THE_TIDE";
  } else if (goodDaYun && toughYear) {
    arcId = "COILED_SPRING_WAIT";
  } else if (!goodDaYun && goodYear) {
    arcId = "DEEP_ROOT_BREAKTHROUGH";
  } else if (params.hasNatalClash && !toughYear) {
    arcId = "ACTIVE_TRACK_SHIFT";
  } else if (strongNatal && toughYear) {
    arcId = "TIGER_IN_SHALLOWS";
  } else if (!goodDaYun && toughYear) {
    arcId = "DEEP_WATER_FORTRESS";
  } else {
    arcId = "STEADY_COMPOUND_ANCHOR";
  }

  const tpl = TEMPORAL_ARC_DB[arcId];

  return {
    arcId,
    arcTitle: tpl.arcTitle,
    arcTag: tpl.arcTag,
    horizonSummary: `${tpl.horizonLead} 以【${params.dayMasterLabel}・${params.patternName}】為根骨，正行【${params.currentDaYunGanZhi}】大運（${params.currentDaYunAgeRange}），交會 ${params.targetYear}【${params.annualGZ}・${params.annualGanTenGod}】流年，主軸宜緊扣喜用【${params.primaryXi}】節奏推進。`,
    layers: [
      {
        layer: "本命底色",
        label: `${params.dayMasterLabel} × ${params.ziweiPattern}`,
        statusTone: strongNatal ? "jade" : "gold",
        narrative: `先天以【${params.patternName}】為核心結構，綜合盤勢底氣 ${params.overallScore} 分——這是你無論走到哪一步運勢都不會消失的長期能力底盤。`,
      },
      {
        layer: "十年大運",
        label: `${params.currentDaYunGanZhi}大運（${params.currentDaYunAgeRange}）`,
        statusTone: goodDaYun ? "jade" : "indigo",
        narrative: goodDaYun
          ? `目前行進在「${params.daYunFavorability}」大運舞台，十年主軸偏向順勢放大與資源聚集，適合拉長視角做關鍵卡位。`
          : `目前行進在「${params.daYunFavorability}」大運階段，十年主軸重在專業深度、風控紀律與結構重整，愈紮實愈具後勁。`,
      },
      {
        layer: "當下流年",
        label: `${params.targetYear} ${params.annualGZ}（${params.annualGanTenGod}・${params.annualScore}分）`,
        statusTone: goodYear ? "jade" : toughYear ? "cinnabar" : "gold",
        narrative: goodYear
          ? `今年流年分數站上 ${params.annualScore} 分，屬於大運週期裡的順風加速節點，利於將籌備已久的計畫正式推向市場。`
          : toughYear
          ? `今年流年分數落在 ${params.annualScore} 分${params.hasNatalClash ? "並引動原局地支變動" : ""}，屬於年度壓力測試窗，先保底盤與現金流即可穩健過關。`
          : `今年流年分數落在 ${params.annualScore} 分${params.hasNatalClash ? "且帶有地支轉折訊號" : ""}，適合邊交付邊校準方向，按季度穩步推進。`,
      },
    ],
    multiYearStrategy: tpl.strategy,
  };
}
