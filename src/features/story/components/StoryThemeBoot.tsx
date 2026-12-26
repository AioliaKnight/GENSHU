"use client";

import { useEffect } from "react";

export function StoryThemeBoot() {
  useEffect(() => {
    try {
      const stored =
        window.localStorage.getItem("mingli_theme_v1") ||
        window.localStorage.getItem("genshu_theme_mode") ||
        "";
      const value = stored.replace(/^"+|"+$/g, "").trim().toLowerCase();
      if (!value) {
        document.documentElement.classList.add("theme-ink");
      }
    } catch {
      document.documentElement.classList.add("theme-ink");
    }
  }, []);
  return null;
}
