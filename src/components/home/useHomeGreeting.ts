"use client";

import { useEffect, useState } from "react";
import { computeLiveShichenMeta } from "@/lib/homeGreeting";
import { resolveSeasonalGreeting, type SeasonalGreetingResult } from "@/lib/seasonalGreetings";

export interface HomeGreetingState {
  ready: boolean;
  seasonal: SeasonalGreetingResult | null;
  shichen: ReturnType<typeof computeLiveShichenMeta>;
}

const INITIAL: HomeGreetingState = {
  ready: false,
  seasonal: null,
  shichen: { shichen: "書房", greeting: "玄樞書房", cue: "靜心觀盤，看清今日步調", dateLabel: "" },
};

/** 首頁問候單一來源：掛載算一次，每分鐘檢查跨時辰/跨日自動更新。 */
export function useHomeGreeting(): HomeGreetingState {
  const [state, setState] = useState<HomeGreetingState>(INITIAL);
  useEffect(() => {
    const update = () => {
      const now = new Date();
      setState({ ready: true, seasonal: resolveSeasonalGreeting(now), shichen: computeLiveShichenMeta(now) });
    };
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return state;
}
