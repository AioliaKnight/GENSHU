"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { GenshuMascotScene } from "@/components/common/GenshuMascotScene";
import {
  GENSHU_MASCOT_TRIO,
  type MascotId,
  type MascotSceneId,
} from "@/lib/mascot/genshuTrioProfile";

type LabPillarTab = "radar" | "pulse" | "checkup" | "explore";

const PILLAR_SPIRIT_MAP: Record<
  LabPillarTab,
  { scene: MascotSceneId; label: string; whisper: string }
> = {
  radar: {
    scene: "home-morning",
    label: "未來天氣播報",
    whisper: "曲線偶爾往下掉不是世界末日，頂多提醒你出門帶把傘、順便多帶一塊麻糬壓壓驚。",
  },
  pulse: {
    scene: "home-midday",
    label: "今日手感紀錄",
    whisper: "老實招來，今天是順風起飛還是只想當一顆會呼吸的馬鈴薯？記下來我幫你算準一點。",
  },
  checkup: {
    scene: "home-dusk",
    label: "靈魂校準時間",
    whisper: "這題沒有標準答案也不會打分數，挑那個最像平常賴床的自己就對了。",
  },
  explore: {
    scene: "home-night",
    label: "平行宇宙試走",
    whisper: "先在這裡把幾條路都偷走一遍，省得現實裡走錯巷子還要假裝只是路過。",
  },
};

const COLLAPSE_KEY = "genshu_living_spirit_collapsed_v1";

/**
 * Quiet, collapsible Song-kiln Spirit Companion Strip for Living-Chart Lab.
 * Automatically syncs with the user's chosen spirit companion from /home
 * without crowding the primary 3D forecast or psychometric ritual stage.
 */
export function LivingChartSpiritStrip({ activeTab }: { activeTab: LabPillarTab }) {
  const [activeMascot, setActiveMascot] = useState<MascotId>("yaoni");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("genshu_active_mascot_v1");
      if (saved === "xuanhu" || saved === "shuhe" || saved === "yaoni") {
        setActiveMascot(saved);
      }
      if (window.localStorage.getItem(COLLAPSE_KEY) === "1") {
        setCollapsed(true);
      }
    } catch {
      // ignore storage restrictions
    }

    const onSync = (ev: Event) => {
      const detail = (ev as CustomEvent<MascotId>).detail;
      if (detail === "xuanhu" || detail === "shuhe" || detail === "yaoni") {
        setActiveMascot(detail);
      }
    };
    window.addEventListener("genshu:mascot-sync", onSync);
    return () => window.removeEventListener("genshu:mascot-sync", onSync);
  }, []);

  const toggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const cfg = PILLAR_SPIRIT_MAP[activeTab] ?? PILLAR_SPIRIT_MAP.radar;
  const charMeta = GENSHU_MASCOT_TRIO[activeMascot];

  if (collapsed) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)]/70 px-3.5 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <Sparkles className="w-3.5 h-3.5 tone-brand" />
          <span>
            書房靈獸「{charMeta.nameZh}」正在旁靜候
          </span>
        </span>
        <button
          type="button"
          onClick={toggleCollapse}
          className="min-h-[40px] inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-brand)] cursor-pointer transition-colors touch-manipulation"
        >
          <span>喚出陪伴</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)]/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <GenshuMascotScene
          scene={cfg.scene}
          preferredMascot={activeMascot}
          size={52}
          bubbleAlign="left"
          whisper={cfg.whisper}
        />
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2 text-[length:var(--type-meta)]">
            <span className="font-serif-editorial font-bold text-[var(--text-main)]">
              {charMeta.nameZh}
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--text-muted)]">{cfg.label}</span>
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
            {cfg.whisper}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        <Link
          href="/home#spirit-sanctuary"
          className="min-h-[40px] inline-flex items-center px-3 py-1.5 rounded-lg text-[length:var(--type-meta)] font-semibold surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)] transition-colors touch-manipulation"
        >
          回書房互動
        </Link>
        <button
          type="button"
          onClick={toggleCollapse}
          className="min-h-[40px] inline-flex items-center gap-0.5 px-2.5 py-1.5 rounded-lg text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors touch-manipulation"
          title="暫時收合靈獸陪伴條"
        >
          <span>收合</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
