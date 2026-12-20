/**
 * GENSHU | TAROT — Sub-brand & Standalone Packaging Configuration
 */

export const TAROT_APP_CONFIG = {
  brandName: "GENSHU | TAROT",
  brandNameZh: "玄樞塔羅",
  tagline: "1909 偉特原典 × 典藏零遮擋牌面 × 自我覺察塔羅誌",
  appId: "app.genshu.tarot",
  standalonePath: "/tarot-app",
  manifestPath: "/tarot-app/manifest.webmanifest",
  themeColor: "#0C0B0A",
  accentGold: "#C9A86A",
  accentRuby: "#9E1B24",
  icons: {
    icon512: "/tarot/brand/app-icon-512.png",
    icon192: "/tarot/brand/app-icon-192.png",
    appleTouch: "/tarot/brand/apple-touch-icon.png",
  },
  storageKeys: {
    settings: "genshu_tarot_app_settings_v1",
    journal: "genshu_tarot_app_journal_v1",
    splashSeenSession: "genshu_tarot_splash_seen_v1",
  },
} as const;
