/**
 * GENSHU | TAROT — Sub-brand & Standalone Packaging Configuration (CIS v7.5)
 * CIS v7.5 Palette: Guan-Kiln Deep Indigo (#284664) × Xuan Ivory (#f7f2e8) × Antique Tea-Gold (#c9a66b) × Jun-Kiln Cinnabar (#b04038)
 */

export const TAROT_APP_CONFIG = {
  brandName: "GENSHU | TAROT",
  brandNameZh: "玄樞塔羅",
  tagline: "1909 偉特原典 × 78 張完整牌面 × 自我覺察塔羅誌",
  appId: "app.genshu.tarot",
  standalonePath: "/tarot-app",
  standaloneFromParentPath: "/tarot-app?from=genshu",
  manifestPath: "/tarot-app/manifest.webmanifest",
  themeColor: "#284664",
  surfaceDark: "#284664",
  accentGold: "#C9A66B",
  accentIvory: "#F7F3EB",
  icons: {
    icon512: "/tarot/brand/app-icon-512.png",
    icon192: "/tarot/brand/app-icon-192.png",
    appleTouch: "/tarot/brand/apple-touch-icon.png",
    svgIndigo: "/tarot/brand/logo-tarot-indigo.svg",
    svgObsidian: "/tarot/brand/logo-tarot-obsidian.svg",
  },
  storageKeys: {
    settings: "genshu_tarot_app_settings_v1",
    journal: "genshu_tarot_app_journal_v1",
    favorites: "genshu_tarot_app_favorites_v1",
    quizStats: "genshu_tarot_app_quiz_v1",
    splashSeenSession: "genshu_tarot_splash_seen_v1",
    parentHostSession: "genshu_tarot_parent_host_v1",
  },
} as const;
