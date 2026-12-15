"use client";

import React from "react";
import type { HexagramClassicEntry } from "@/lib/data/iching64Hexagrams";
import type { HexagramYaoCiEntry } from "@/lib/data/iching384YaoCiDB";
import { computeJingFangPalaceMeta } from "@/lib/engines/ichingStructureEngine";
import { Grid3X3 } from "lucide-react";

export interface IchingHexagramMatrixProps {
  filteredHexagrams: HexagramClassicEntry[];
  matchedYaoByKingWen: Record<number, HexagramYaoCiEntry[]>;
  activeKingWen: number;
  matrixOrder: "kingwen" | "bagong";
  setMatrixOrder: (order: "kingwen" | "bagong") => void;
  onSelectKingWen: (kingWen: number) => void;
  onOpenHexagramModal: (kingWen: number) => void;
  onResetAllFilters: () => void;
}

export function IchingHexagramMatrix({
  filteredHexagrams,
  matchedYaoByKingWen,
  activeKingWen,
  matrixOrder,
  setMatrixOrder,
  onSelectKingWen,
  onOpenHexagramModal,
  onResetAllFilters,
}: IchingHexagramMatrixProps) {
  return (
    <div className="lg:col-span-4 surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/75">
        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
          <Grid3X3 className="w-4 h-4 tone-gold" />
          {matrixOrder === "kingwen" ? "文王六十四卦矩陣" : "京房八宮歸魂矩陣"}
          <span className="text-xs font-sans font-normal text-[var(--text-muted)]">
            （{filteredHexagrams.length} 卦）
          </span>
        </span>
        <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5 text-[10.5px]">
          <button
            type="button"
            onClick={() => setMatrixOrder("kingwen")}
            className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
              matrixOrder === "kingwen" ? "btn-imperial" : "text-[var(--text-muted)]"
            }`}
          >
            文王序
          </button>
          <button
            type="button"
            onClick={() => setMatrixOrder("bagong")}
            className={`px-2 py-0.5 rounded font-semibold cursor-pointer ${
              matrixOrder === "bagong" ? "btn-imperial" : "text-[var(--text-muted)]"
            }`}
          >
            八宮序
          </button>
        </div>
      </div>

      {filteredHexagrams.length === 0 ? (
        <div className="reading-well p-6 text-center space-y-2.5">
          <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
            目前篩選條件下無符合卦象
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            請檢查搜尋關鍵字、上下卦／八宮篩選或六爻陰陽組合是否衝突。
          </p>
          <button
            type="button"
            onClick={onResetAllFilters}
            className="px-3.5 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
          >
            重設全部篩選條件
          </button>
        </div>
      ) : (
        <div
          className={
            Object.keys(matchedYaoByKingWen).length > 0
              ? "space-y-2 max-h-[680px] overflow-y-auto pr-1"
              : "grid grid-cols-3 gap-1.5 max-h-[720px] overflow-y-auto pr-1"
          }
        >
          {filteredHexagrams.map((h) => {
            const isSel = h.kingWen === activeKingWen;
            const yaoHits = matchedYaoByKingWen[h.kingWen] ?? [];
            if (Object.keys(matchedYaoByKingWen).length > 0) {
              return (
                <button
                  key={h.kingWen}
                  type="button"
                  onClick={() => onSelectKingWen(h.kingWen)}
                  onDoubleClick={() => onOpenHexagramModal(h.kingWen)}
                  className={`w-full p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    isSel
                      ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                      : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl tone-gold shrink-0">{h.unicode}</span>
                      <span className="font-serif-editorial font-bold text-[13.5px] text-[var(--text-main)] truncate">
                        #{String(h.kingWen).padStart(2, "0")} {h.name}
                      </span>
                    </div>
                    <span className="text-[10.5px] text-[var(--text-muted)] shrink-0">
                      {h.upperTrigram}上{h.lowerTrigram}下 · {h.palace}宮
                    </span>
                  </div>
                  {yaoHits.length > 0 && (
                    <div className="mt-1.5 space-y-1">
                      {yaoHits.slice(0, 2).map((yh) => (
                        <div
                          key={`${h.kingWen}-hit-${yh.line}`}
                          className="text-[11.5px] font-serif-editorial leading-relaxed bg-[var(--bg-surface)]/70 px-2 py-1 rounded-md space-y-0.5"
                        >
                          <div className="tone-gold">{yh.text}</div>
                          <div className="text-[10.5px] text-[var(--text-muted)]">
                            《小象》：{yh.xiaoXiang}
                          </div>
                        </div>
                      ))}
                      {yaoHits.length > 2 && (
                        <div className="text-[10px] text-[var(--text-muted)] pl-1">
                          另有 {yaoHits.length - 2} 條符合爻辭⋯
                        </div>
                      )}
                    </div>
                  )}
                </button>
              );
            }

            return (
              <button
                key={h.kingWen}
                type="button"
                onClick={() => onSelectKingWen(h.kingWen)}
                onDoubleClick={() => onOpenHexagramModal(h.kingWen)}
                className={`group p-2 rounded-xl border text-center transition-colors cursor-pointer active:scale-[0.98] ${
                  isSel
                    ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                    : "surface-elevated border-transparent hover:border-[var(--accent-gold)]"
                }`}
                title={`點擊選取第 ${h.kingWen} 卦 ${h.name}`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
                  <span>#{String(h.kingWen).padStart(2, "0")}</span>
                  <span>
                    {matrixOrder === "bagong"
                      ? `${h.palace}·${computeJingFangPalaceMeta(h.binary).rankName.replace("卦", "")}`
                      : `${h.palace}宮`}
                  </span>
                </div>
                <div className="text-[24px] leading-tight tone-gold my-0.5">{h.unicode}</div>
                <div className="text-[12.5px] font-serif-editorial font-bold text-[var(--text-main)] truncate">
                  {h.name}
                </div>
                <div className="text-[10px] text-[var(--text-muted)] truncate">
                  {h.upperTrigram}上{h.lowerTrigram}下
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
