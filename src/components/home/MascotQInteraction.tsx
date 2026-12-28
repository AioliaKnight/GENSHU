"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { MascotCharacterSpec } from "@/lib/mascot/genshuTrioProfile";

/**
 * Q 版軌專用元件：去背透明平面貼紙，點擊循環姿勢與反應句。
 * alpha 遮罩：object-contain、完整呈現不切邊。
 * 與立繪場景完全分開：獨立區塊、獨立語境，不共用圖框。
 */
export function MascotQInteraction({ mascot }: { mascot: MascotCharacterSpec }) {
  const [poseIdx, setPoseIdx] = useState(-1);
  return (
    <section
      aria-label={`${mascot.nameZh}互動`}
      className="surface-card flex items-center gap-4 rounded-[24px] border border-[var(--border-subtle)] px-5 py-4"
    >
      <button
        type="button"
        aria-label={`點${mascot.nameZh}互動`}
        onClick={() =>
          setPoseIdx((i) => (i + 1 >= mascot.stickerSrcs.length ? 0 : i + 1))
        }
        className="btn-tactile shrink-0 cursor-pointer"
      >
        <span className="relative block h-[96px] w-[96px]">
          <Image
            src={mascot.stickerSrcs[Math.max(poseIdx, 0)].src}
            alt=""
            width={300}
            height={300}
            unoptimized
            className="mascot-sprite-safe h-full w-full object-contain"
          />
        </span>
      </button>
      <div className="min-w-0">
        <p className="text-[length:var(--type-meta)] tracking-[0.18em] text-[var(--text-muted)]">
          {mascot.nameZh} · 陪你一下
        </p>
        <p
          aria-live="polite"
          className="flex min-h-[48px] items-center pt-1 text-[14px] leading-relaxed text-[var(--text-main)]"
        >
          {poseIdx >= 0 ? mascot.stickerSrcs[poseIdx].line : mascot.signatureMotto}
        </p>
      </div>
    </section>
  );
}
