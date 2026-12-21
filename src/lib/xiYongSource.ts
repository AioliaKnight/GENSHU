import type { ElementName, UnifiedAnalysisResponse } from "./types";

/**
 * 喜用神單一來源（第二期信任修復）。
 *
 * 全站喜用判定只認一個來源：八字引擎 `bazi.dayMaster.xiYong`
 * （子平扶抑＋調候合參）。總覽、盧恩、塔羅、印卡、人類圖等下游
 * 一律經此分發，不得各自以五行缺補、弱元素或星曜屬性另行推導喜用，
 * 否則同一張盤會在不同專館出現互相矛盾的「喜用」。
 * 下游呈現時須標明依據（XI_YONG_BASIS_LABEL）。
 */
export const XI_YONG_BASIS_LABEL = "喜用依據：八字子平扶抑＋調候（全站單一來源）" as const;

export interface XiYongResolution {
  elements: ElementName[];
  avoid: ElementName[];
  basisLabel: typeof XI_YONG_BASIS_LABEL;
}

export function resolveXiYong(
  analysis: Pick<UnifiedAnalysisResponse, "bazi"> | null | undefined,
): XiYongResolution {
  return {
    elements: analysis?.bazi.dayMaster.xiYong ?? [],
    avoid: analysis?.bazi.dayMaster.jiShen ?? [],
    basisLabel: XI_YONG_BASIS_LABEL,
  };
}
