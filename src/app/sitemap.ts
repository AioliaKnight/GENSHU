import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mingli-studio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const tabs = [
    "",
    "?tab=cross",
    "?tab=personal",
    "?tab=bazi",
    "?tab=ziwei",
    "?tab=iching",
    "?tab=natal",
    "?tab=humandesign",
    "?tab=kabbalah",
    "?tab=tarot",
    "?tab=runes",
    "?tab=liuyao",
    "?tab=kline",
    "?tab=timing",
    "?tab=compat",
    "?tab=tools",
    "?tab=crystal",
    "?tab=bindrune",
    "?tab=naming",
  ];
  return tabs.map((suffix, idx) => ({
    url: `${SITE_URL}/${suffix}`,
    lastModified: now,
    changeFrequency: idx === 0 ? "daily" : "weekly",
    priority: idx === 0 ? 1.0 : 0.85,
  }));
}
