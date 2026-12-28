"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  Download,
  Wand2,
  ShieldAlert,
  Layers,
  Palette,
  Frame,
  Eye,
  RotateCcw,
  Check,
  X,
  Smartphone,
  Type,
  Gem,
  BookOpen,
} from "lucide-react";
import type { BirthRuneProfile, ElementName } from "@/lib/types";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { MobileDisclosureSection } from "@/components/common/EditorialPrimitives";
import { ELDER_FUTHARK_24 } from "@/lib/engines/runesEngine";
import {
  BINDRUNE_PRESETS,
  BINDRUNE_RUNE_META,
  buildBindruneSvgString,
  buildLockscreenWallpaperSvgString,
  evaluateCustomBindrune,
  recommendBindruneForElements,
  transliterateToElderFuthark,
  WUXING_THEME_COLORS,
  type BindruneAmbientMode,
  type BindruneFrame,
  type BindruneLayout,
  type BindruneMaterialRelief,
  type BindruneSigilScale,
  type BindruneStyle,
  type BindruneTextLayout,
} from "@/lib/engines/bindruneEngine";
import { WUXING_SONG_GLAZE } from "@/lib/palette";

interface BindruneStudioProps {
  userName?: string;
  englishName?: string;
  birthRune?: BirthRuneProfile;
  baziXiYong?: ElementName[];
  baziWeakElements?: ElementName[];
}

type InspectorTab = "craft" | "formula" | "lockscreen" | "presets";
type PreviewBackdrop = "lockscreen" | "canvas" | "skin_forearm" | "skin_wrist" | "skin_collar" | "skin_nape";

const ALL_FIVE_ELEMENTS: ElementName[] = ["木", "火", "土", "金", "水"];

const LAYOUT_OPTIONS: Array<{ id: BindruneLayout; label: string; desc: string }> = [
  { id: "mirrored", label: "左右鏡像對稱", desc: "經典對稱護符刺青" },
  { id: "celestial_diamond", label: "星辰菱鏡結界", desc: "菱形星芒聖域結構" },
  { id: "taiji_axis", label: "太極雙儀對印", desc: "東西陰陽弦月中軸" },
  { id: "stave", label: "古典中軸共柱", desc: "正統北歐 Bandrúnir" },
  { id: "stacked", label: "脊椎前臂長柱", desc: "極簡細長微刺青" },
  { id: "shield", label: "維京羅盤圓盾", desc: "放射對稱星盤護盾" },
];

const STYLE_OPTIONS: Array<{
  id: BindruneStyle;
  label: string;
  note: string;
  swatchBg: string;
  swatchInk: string;
}> = [
  { id: "nordic_gold", label: "曜石燙金", note: "黑曜石×鍛造金箔", swatchBg: "#12101d", swatchInk: "#e7bf6e" },
  { id: "imperial_vermilion", label: "故宮硃砂", note: "剔紅漆底×灑金浮雕", swatchBg: "#3f1010", swatchInk: "#ecc777" },
  { id: "celadon_jade", label: "汝窯天青", note: "宋瓷冰裂×青黛釉墨", swatchBg: "#dce8e3", swatchInk: "#1b3f3a" },
  { id: "midnight_indigo", label: "青花靛藍", note: "深海青瓷×星銀線條", swatchBg: "#0b1830", swatchInk: "#d7e6f7" },
  { id: "tattoo_black", label: "宣紙黑墨", note: "極簡細線刺青線稿", swatchBg: "#f6f0e4", swatchInk: "#18171c" },
  { id: "tattoo_cinnabar", label: "朱砂紅墨", note: "東方印泥細線微刺青", swatchBg: "#f7efe6", swatchInk: "#a8221e" },
  { id: "carved_stone", label: "手刻古石", note: "羊皮石灰岩古碑紋", swatchBg: "#e8dcc7", swatchInk: "#3b2a1e" },
  { id: "astral_glow", label: "五行靈光", note: "星雲光暈×五行漸層", swatchBg: "#0d0e22", swatchInk: "#d8a855" },
];

const RELIEF_OPTIONS: Array<{ id: BindruneMaterialRelief; label: string; desc: string }> = [
  { id: "embossed", label: "立體浮雕燙金", desc: "金屬光澤與微浮雕陰影" },
  { id: "engraved", label: "古石陰刻凹雕", desc: "碑刻凹槽與受光邊緣" },
  { id: "flat", label: "純粹平面向量", desc: "極簡俐落刺青轉印稿" },
];

const FRAME_OPTIONS: Array<{ id: BindruneFrame; label: string }> = [
  { id: "east_west_mandala", label: "東西八卦×黃道" },
  { id: "bagua_taiji", label: "先天八卦地支盤" },
  { id: "zodiac_astrolabe", label: "西洋黃道星盤" },
  { id: "wuxing_seal", label: "東方五行八角印" },
  { id: "futhark_ring", label: "北歐24符文圈" },
  { id: "sacred_circle", label: "神聖幾何雙環" },
  { id: "none", label: "無框純線稿" },
];

const SEAL_PRESETS = ["天官賜福", "諸事皆宜", "心定光生", "財祿豐盈"] as const;
const SINGLE_LINE_PRESETS = [
  "心定光生・順勢而為",
  "青龍破局・豐盛長流",
  "靜水流深・諸事皆宜",
  "STARLIGHT · 護佑平安",
] as const;

function LayoutGlyphIcon({ id }: { id: BindruneLayout }) {
  if (id === "celestial_diamond") {
    return (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
        <polygon points="14,2 25,14 14,26 3,14" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <line x1="14" y1="5" x2="14" y2="23" stroke="currentColor" strokeWidth="1.3" />
        <path d="M14 9 L19 14 L14 19 L9 14 Z" fill="none" stroke="currentColor" strokeWidth="1.1" opacity="0.8" />
      </svg>
    );
  }
  if (id === "taiji_axis") {
    return (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="10.5" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
        <path d="M14 3.5 A5.25 5.25 0 0 1 14 14 A5.25 5.25 0 0 0 14 24.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <line x1="14" y1="3.5" x2="14" y2="24.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="14" cy="4" r="1.8" fill="currentColor" />
      </svg>
    );
  }
  if (id === "stave") {
    return (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
        <line x1="14" y1="3" x2="14" y2="25" stroke="currentColor" strokeWidth="1.5" />
        <line x1="14" y1="8" x2="21" y2="5" stroke="currentColor" strokeWidth="1.3" />
        <line x1="14" y1="13" x2="21" y2="10" stroke="currentColor" strokeWidth="1.3" />
        <line x1="14" y1="16" x2="8" y2="21" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    );
  }
  if (id === "stacked") {
    return (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
        <line x1="14" y1="2.5" x2="14" y2="25.5" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="14" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="14" cy="14" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="14" cy="20" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (id === "shield") {
    return (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <line x1="14" y1="3" x2="14" y2="10.8" stroke="currentColor" strokeWidth="1.3" />
        <line x1="14" y1="17.2" x2="14" y2="25" stroke="currentColor" strokeWidth="1.3" />
        <line x1="3" y1="14" x2="10.8" y2="14" stroke="currentColor" strokeWidth="1.3" />
        <line x1="17.2" y1="14" x2="25" y2="14" stroke="currentColor" strokeWidth="1.3" />
        <line x1="6.5" y1="6.5" x2="11.6" y2="11.6" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
        <line x1="21.5" y1="6.5" x2="16.4" y2="11.6" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
        <line x1="6.5" y1="21.5" x2="11.6" y2="16.4" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
        <line x1="21.5" y1="21.5" x2="16.4" y2="16.4" stroke="currentColor" strokeWidth="1.1" opacity="0.75" />
      </svg>
    );
  }
  // mirrored
  return (
    <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" aria-hidden="true">
      <line x1="14" y1="3" x2="14" y2="25" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 9 L21 5 M14 9 L7 5 M14 15 L21 19 M14 15 L7 19" stroke="currentColor" strokeWidth="1.3" fill="none" />
    </svg>
  );
}

export function BindruneStudio({
  userName,
  englishName,
  birthRune,
  baziXiYong,
  baziWeakElements,
}: BindruneStudioProps) {
  const initialTargets = useMemo<ElementName[]>(() => {
    const merged = Array.from(
      new Set([...(baziXiYong || []), ...(baziWeakElements || [])]),
    ).slice(0, 2);
    return merged.length > 0 ? merged : ["火", "木"];
  }, [baziXiYong, baziWeakElements]);

  const [targetElements, setTargetElements] = useState<ElementName[]>(initialTargets);
  const [includeBirthRune, setIncludeBirthRune] = useState(false);

  const initialRec = useMemo(
    () =>
      recommendBindruneForElements({
        targetElements: initialTargets,
        birthRuneId: birthRune?.rune.id,
        includeBirthRune: false,
        userName,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const [selectedRuneIds, setSelectedRuneIds] = useState<string[]>(initialRec.runeIds);
  const [activeTitle, setActiveTitle] = useState<string>(initialRec.title);
  const [activeRationale, setActiveRationale] = useState<string>(initialRec.eastWestRationale);
  const [activeMantra, setActiveMantra] = useState<string>(initialRec.mantra);
  const [activePlacement, setActivePlacement] = useState<string>(initialRec.tattooPlacement);

  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("craft");
  const [layout, setLayout] = useState<BindruneLayout>("celestial_diamond");
  const [style, setStyle] = useState<BindruneStyle>("nordic_gold");
  const [materialRelief, setMaterialRelief] = useState<BindruneMaterialRelief>("embossed");
  const [frame, setFrame] = useState<BindruneFrame>("east_west_mandala");
  const [strokeWidth, setStrokeWidth] = useState<number>(4.2);
  const [previewBackdrop, setPreviewBackdrop] = useState<PreviewBackdrop>("lockscreen");
  const [skinInkMode, setSkinInkMode] = useState<"tattoo_black" | "tattoo_cinnabar">("tattoo_black");
  const [skinScale, setSkinScale] = useState<"sm" | "md" | "lg">("md");
  const [latinNameInput, setLatinNameInput] = useState<string>(() => (englishName || "").trim());
  const [customSealText, setCustomSealText] = useState<string>("");
  const [textLayout, setTextLayout] = useState<BindruneTextLayout>("single_line");
  const [singleLineText, setSingleLineText] = useState<string>(initialRec.title);
  const [ambientMode, setAmbientMode] = useState<BindruneAmbientMode>("ink_mist");
  const [sigilScale, setSigilScale] = useState<BindruneSigilScale>("md");
  const [showBorderFiligree, setShowBorderFiligree] = useState<boolean>(true);
  const [pickerFilter, setPickerFilter] = useState<ElementName | "全部">("全部");
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  useEffect(() => {
    const clean = (englishName || "").trim();
    if (clean) setLatinNameInput(clean);
  }, [englishName]);

  // Hydrate runes passed from RunesPanel oracle reading ("以本局關鍵符文鑄造綁定符文")
  useEffect(() => {
    if (typeof window === "undefined") return;
    const validIds = new Set(ELDER_FUTHARK_24.map((r) => r.id));
    let incomingIds: string[] = [];
    let incomingTitle = "";

    try {
      const raw = window.sessionStorage.getItem("mingli_bindrune_prefill_v1");
      if (raw) {
        const parsed = JSON.parse(raw) as { runeIds?: string[]; title?: string };
        if (Array.isArray(parsed.runeIds)) {
          incomingIds = parsed.runeIds.filter((id) => validIds.has(id)).slice(0, 4);
        }
        if (typeof parsed.title === "string") {
          incomingTitle = parsed.title.trim();
        }
        window.sessionStorage.removeItem("mingli_bindrune_prefill_v1");
      }
    } catch {
      // Ignore storage errors
    }

    if (incomingIds.length === 0) {
      const params = new URLSearchParams(window.location.search);
      const qRunes = params.get("runes");
      if (qRunes) {
        incomingIds = qRunes
          .split(",")
          .map((x) => x.trim().toLowerCase())
          .filter((id) => validIds.has(id))
          .slice(0, 4);
      }
    }

    if (incomingIds.length > 0) {
      setSelectedRuneIds(incomingIds);
      const nextTitle = incomingTitle || "盧恩神諭關鍵護符印";
      setActiveTitle(nextTitle);
      setSingleLineText(nextTitle);
      setDownloadToast(`已載入占卜核心符文（${incomingIds.length} 枚），可直接微調並匯出護符`);
      window.setTimeout(() => setDownloadToast(null), 4200);
    }
  }, []);

  const customEval = useMemo(() => evaluateCustomBindrune(selectedRuneIds), [selectedRuneIds]);
  const nameTranslit = useMemo(() => transliterateToElderFuthark(latinNameInput), [latinNameInput]);

  const primaryAccentHex = useMemo(() => {
    const el = targetElements[0] || customEval.elements[0] || "火";
    return WUXING_THEME_COLORS[el]?.primary || "#b88a44";
  }, [targetElements, customEval.elements]);

  const isSkinPreview = previewBackdrop.startsWith("skin_");

  const svgMarkup = useMemo(
    () =>
      buildBindruneSvgString({
        runeIds: selectedRuneIds,
        layout,
        style: isSkinPreview ? skinInkMode : style,
        frame,
        strokeWidth,
        accentHex: primaryAccentHex,
        transparentBg: isSkinPreview,
        materialRelief: isSkinPreview ? "flat" : materialRelief,
      }),
    [selectedRuneIds, layout, style, skinInkMode, frame, strokeWidth, primaryAccentHex, isSkinPreview, materialRelief],
  );

  const lockscreenSvgMarkup = useMemo(
    () =>
      buildLockscreenWallpaperSvgString({
        runeIds: selectedRuneIds,
        layout,
        style,
        frame,
        strokeWidth,
        accentHex: primaryAccentHex,
        title: activeTitle,
        mantra: activeMantra,
        targetElements,
        nameRunesText: nameTranslit.runicText || undefined,
        latinName: latinNameInput.trim() || undefined,
        customSealText: customSealText.trim() || undefined,
        textLayout,
        singleLineText: singleLineText.trim() || activeTitle,
        ambientMode,
        sigilScale,
        showBorderFiligree,
        materialRelief,
      }),
    [
      selectedRuneIds,
      layout,
      style,
      frame,
      strokeWidth,
      primaryAccentHex,
      activeTitle,
      activeMantra,
      targetElements,
      nameTranslit.runicText,
      latinNameInput,
      customSealText,
      textLayout,
      singleLineText,
      ambientMode,
      sigilScale,
      showBorderFiligree,
      materialRelief,
    ],
  );

  const applyElementsRecommendation = (
    els: ElementName[],
    useBirth = includeBirthRune,
  ) => {
    const safeEls = els.length > 0 ? els : (["火", "木"] as ElementName[]);
    setTargetElements(safeEls);
    const rec = recommendBindruneForElements({
      targetElements: safeEls,
      birthRuneId: birthRune?.rune.id,
      includeBirthRune: useBirth,
      userName,
    });
    setSelectedRuneIds(rec.runeIds);
    setActiveTitle(rec.title);
    setSingleLineText(rec.title);
    setActiveRationale(rec.eastWestRationale);
    setActiveMantra(rec.mantra);
    setActivePlacement(rec.tattooPlacement);
  };

  const handleToggleTargetElement = (el: ElementName) => {
    const exists = targetElements.includes(el);
    let next: ElementName[];
    if (exists) {
      next = targetElements.length > 1 ? targetElements.filter((e) => e !== el) : targetElements;
    } else {
      next = [...targetElements, el].slice(-3);
    }
    applyElementsRecommendation(next, includeBirthRune);
  };

  const handleToggleRune = (runeId: string) => {
    setSelectedRuneIds((prev) => {
      if (prev.includes(runeId)) {
        return prev.length > 1 ? prev.filter((id) => id !== runeId) : prev;
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), runeId];
      }
      return [...prev, runeId];
    });
    setActiveTitle("自訂盧恩組合祝福印");
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = BINDRUNE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setTargetElements(preset.targetElements);
    setSelectedRuneIds(preset.runeIds);
    setLayout(preset.recommendedLayout);
    setActiveTitle(preset.title);
    setSingleLineText(preset.title);
    setActiveRationale(
      `${preset.subtitle}：結合 ${preset.runeIds.map((id) => BINDRUNE_RUNE_META[id]?.blessingDomain.split("・")[0]).join(" ＋ ")}，專為現代護符與微刺青比例微調。`,
    );
    setActiveMantra(preset.blessingMantra);
    setActivePlacement(`推薦刺青／配戴位置：${preset.tattooSpot}`);
  };

  const triggerFlash = (msg: string) => {
    setDownloadToast(msg);
    setTimeout(() => setDownloadToast(null), 2600);
  };

  const handleDownloadSvg = (transparent: boolean) => {
    const rawSvg = buildBindruneSvgString({
      runeIds: selectedRuneIds,
      layout,
      style: transparent ? "tattoo_black" : style,
      frame,
      strokeWidth,
      accentHex: primaryAccentHex,
      transparentBg: transparent,
      materialRelief: transparent ? "flat" : materialRelief,
    });
    const blob = new Blob([rawSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mingli-bindrune-${selectedRuneIds.join("-")}${transparent ? "-stencil" : ""}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    triggerFlash(transparent ? "已下載刺青師專用透明向量 SVG" : "已下載護符向量 SVG");
  };

  const handleDownloadPng = (transparent: boolean) => {
    const rawSvg = buildBindruneSvgString({
      runeIds: selectedRuneIds,
      layout,
      style: transparent ? "tattoo_black" : style,
      frame,
      strokeWidth,
      accentHex: primaryAccentHex,
      transparentBg: transparent,
      materialRelief: transparent ? "flat" : materialRelief,
    });
    const img = new Image();
    const svgBlob = new Blob([rawSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1200;
      canvas.height = 1200;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, 1200, 1200);
        const pngUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `mingli-bindrune-${selectedRuneIds.join("-")}${transparent ? "-tattoo-1200px" : "-talisman-1200px"}.png`;
        a.click();
        triggerFlash(transparent ? "已匯出 1200×1200 透明底刺青稿 PNG" : "已匯出 1200×1200 高清護符桌布 PNG");
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleDownloadWallpaper = () => {
    const wpSvg = buildLockscreenWallpaperSvgString({
      runeIds: selectedRuneIds,
      layout,
      style,
      frame,
      strokeWidth,
      accentHex: primaryAccentHex,
      title: activeTitle,
      mantra: activeMantra,
      targetElements,
      nameRunesText: nameTranslit.runicText || undefined,
      latinName: latinNameInput.trim() || undefined,
      customSealText: customSealText.trim() || undefined,
      textLayout,
      singleLineText: singleLineText.trim() || activeTitle,
      ambientMode,
      sigilScale,
      showBorderFiligree,
      materialRelief,
    });
    const img = new Image();
    const svgBlob = new Blob([wpSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, 1080, 1920);
        const pngUrl = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = pngUrl;
        a.download = `mingli-lockscreen-9x16-${selectedRuneIds.join("-")}.png`;
        a.click();
        triggerFlash("已匯出 1080×1920 手機開運鎖屏桌布（含朱砂五行印章）");
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleFuseNameWithBazi = () => {
    const rec = recommendBindruneForElements({
      targetElements,
      birthRuneId: birthRune?.rune.id,
      includeBirthRune,
      userName,
    });
    const nameKeyRune = nameTranslit.auspiciousUniqueIds.find((id) => !rec.runeIds.includes(id));
    const fused = nameKeyRune ? [nameKeyRune, ...rec.runeIds.slice(0, 2)] : rec.runeIds;
    setSelectedRuneIds(fused);
    const nextTitle = `${latinNameInput.trim() || "個人"}・${rec.title}`;
    setActiveTitle(nextTitle);
    setSingleLineText(nextTitle);
    setActiveRationale(
      `將英文名／祝福字「${latinNameInput.trim()}」（古符文 ${nameTranslit.runicText}）的首選吉符與八字喜補五行【${targetElements.join("、")}】共鑄為獨一無二的個人專屬刺青印記。`,
    );
    triggerFlash(`已融合「${latinNameInput.trim()}」古符文與八字補${targetElements.join("、")}配方`);
  };

  const filteredPickerRunes = useMemo(() => {
    if (pickerFilter === "全部") return ELDER_FUTHARK_24;
    return ELDER_FUTHARK_24.filter((r) => BINDRUNE_RUNE_META[r.id]?.wuxing === pickerFilter);
  }, [pickerFilter]);

  const activeLayoutMeta = LAYOUT_OPTIONS.find((l) => l.id === layout);
  const activeStyleMeta = STYLE_OPTIONS.find((s) => s.id === style);
  const activeReliefMeta = RELIEF_OPTIONS.find((r) => r.id === materialRelief);
  const activeFrameMeta = FRAME_OPTIONS.find((f) => f.id === frame);

  return (
    <div className="space-y-4">
      {/* Compact Top BaZi × East-West Atelier Strip */}
      <div className="surface-elevated rounded-xl p-4 sm:p-5 border border-[var(--accent-gold)]/40 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
              <Wand2 className="w-4 h-4 tone-gold shrink-0" />
              東西合璧・符印鎖屏 × 刺青圖騰工坊
              <span className="font-display text-[length:var(--type-meta)] tracking-[0.18em] uppercase text-[var(--text-muted)] hidden sm:inline">
                East × West Sigil Atelier
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              融合六大幾何構圖、八款物理材質著色（汝窯冰裂／故宮灑金／鍛造浮雕／古石陰刻）與東西雙環星盤，即時鑄造高解析鎖屏與微刺青圖騰。
            </p>
          </div>
          {baziXiYong && baziXiYong.length > 0 && (
            <button
              type="button"
              onClick={() => applyElementsRecommendation(initialTargets, includeBirthRune)}
              className="px-3 py-1.5 rounded-xl btn-imperial text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              依我八字喜用（{initialTargets.join("、")}）一鍵配符
            </button>
          )}
        </div>

        {/* Five-Element Target Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] mr-0.5">
              補益五行（1–3 項）：
            </span>
            {ALL_FIVE_ELEMENTS.map((el) => {
              const active = targetElements.includes(el);
              const isBaZiNeed =
                (baziXiYong || []).includes(el) || (baziWeakElements || []).includes(el);
              return (
                <button
                  key={el}
                  type="button"
                  onClick={() => handleToggleTargetElement(el)}
                  className={`px-2.5 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-all inline-flex items-center gap-1 border ${
                    active
                      ? "pill-gold border-[var(--accent-gold)]"
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: WUXING_THEME_COLORS[el].primary }}
                  />
                  補{el}
                  {isBaZiNeed && (
                    <span className="text-[length:var(--type-meta)] px-1 rounded bg-[var(--accent-cinnabar)]/15 tone-cinnabar">
                      命盤喜補
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {birthRune && (
            <button
              type="button"
              onClick={() => {
                const nextFlag = !includeBirthRune;
                setIncludeBirthRune(nextFlag);
                applyElementsRecommendation(targetElements, nextFlag);
              }}
              className={`px-2.5 py-1 rounded-xl text-[length:var(--type-meta)] font-semibold cursor-pointer border transition-colors ${
                includeBirthRune
                  ? "pill-indigo border-[var(--accent-indigo)]"
                  : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)]"
              }`}
            >
              {includeBirthRune ? "✓ 已融入" : "+ 融入"}本命符 {birthRune.rune.glyph} {birthRune.rune.nameEn}
            </button>
          )}
        </div>
      </div>

      {/* Museum Split Atelier Workbench: Sticky Left Stage (5 cols) | 4-Tab Right Inspector (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* LEFT: Sticky Live Presentation Stage + Export Dock */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-3">
          <div className="surface-card rounded-xl p-3.5 sm:p-4 border border-[var(--border-subtle)] space-y-3">
            {/* Title + Glyph Summary */}
            <div className="flex items-center justify-between gap-2">
              <div className="font-serif-editorial font-bold text-sm tone-gold truncate">
                ✦ {activeTitle}
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#1c1b18] border border-[#dfc79a]/35 text-[#dfc79a] font-mono text-xs font-semibold tracking-widest shrink-0">
                {selectedRuneIds.map((id) => ELDER_FUTHARK_24.find((r) => r.id === id)?.glyph).join("")}
              </span>
            </div>

            {/* 6-Mode Preview Backdrop Switcher */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 p-1 rounded-xl segmented-track text-[length:var(--type-meta)]">
              {(
                [
                  ["lockscreen", "鎖屏實景"],
                  ["canvas", "畫布"],
                  ["skin_forearm", "前臂"],
                  ["skin_wrist", "手腕"],
                  ["skin_collar", "鎖骨"],
                  ["skin_nape", "後頸"],
                ] as const
              ).map(([mode, lbl]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setPreviewBackdrop(mode)}
                  className={`py-1 px-1.5 rounded-lg font-bold cursor-pointer inline-flex items-center justify-center gap-1 transition-colors ${
                    previewBackdrop === mode
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {mode === "lockscreen" ? (
                    <Smartphone className="w-3 h-3 shrink-0" />
                  ) : mode !== "canvas" ? (
                    <Eye className="w-3 h-3 shrink-0" />
                  ) : null}
                  <span className="truncate">{lbl}</span>
                </button>
              ))}
            </div>

            {/* Museum Presentation Plinth */}
            <div
              className={`relative rounded-2xl overflow-hidden border border-[var(--border-subtle)] flex items-center justify-center min-h-[380px] sm:min-h-[430px] transition-colors ${
                previewBackdrop === "lockscreen"
                  ? "surface-elevated py-5 px-4"
                  : isSkinPreview
                  ? "bg-[#181414]"
                  : style === "nordic_gold"
                  ? "bg-[#08080e]"
                  : style === "imperial_vermilion"
                  ? "bg-[#260808]"
                  : style === "midnight_indigo"
                  ? "bg-[#050b18]"
                  : style === "astral_glow"
                  ? "bg-[#060713]"
                  : style === "celadon_jade"
                  ? "bg-[#d2e0da]"
                  : style === "carved_stone"
                  ? "bg-[#e1d4be]"
                  : "bg-[#f3ece0]"
              }`}
            >
              {previewBackdrop === "lockscreen" ? (
                /* Realistic 9:16 Phone Lockscreen Live Mockup */
                <div className="relative mx-auto w-[224px] sm:w-[244px] aspect-[9/16] rounded-[34px] p-[7px] bg-[#1a1816] border-[2px] border-[#dfc79a]/55">
                  <div className="relative w-full h-full rounded-[27px] overflow-hidden bg-[#0a0a10]">
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-16 h-4 rounded-full bg-black/90" />
                    <div
                      className="w-full h-full [&_svg]:w-full [&_svg]:h-full [&_svg]:block"
                      dangerouslySetInnerHTML={{ __html: lockscreenSvgMarkup }}
                    />
                    <div
                      className={`pointer-events-none absolute top-8 inset-x-0 z-10 text-center select-none ${
                        style === "tattoo_black" ||
                        style === "tattoo_cinnabar" ||
                        style === "carved_stone" ||
                        style === "celadon_jade"
                          ? "text-[#1d1915]"
                          : "text-[#f8f3e8]"
                      }`}
                    >
                      <div className="text-[length:var(--type-meta)] font-medium tracking-widest opacity-80">
                        GENSHU · 專屬開運鎖屏
                      </div>
                      <div className="text-[38px] leading-none font-serif-editorial font-semibold tracking-tight mt-0.5 opacity-92">
                        09:41
                      </div>
                    </div>
                    <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-20 w-20 h-1 rounded-full bg-white/45" />
                  </div>
                </div>
              ) : previewBackdrop === "canvas" ? (
                <div
                  className="w-full max-w-[420px] aspect-square mx-auto [&_svg]:w-full [&_svg]:h-full [&_svg]:block"
                  dangerouslySetInnerHTML={{ __html: svgMarkup }}
                />
              ) : (
                /* Chiaroscuro Anatomical Skin Try-On Stage */
                <div className="relative w-full h-[390px] sm:h-[420px] flex items-center justify-center overflow-hidden bg-[#181414]">
                  <svg
                    viewBox="0 0 600 440"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="studioBgGrad" cx="46%" cy="38%" r="72%">
                        <stop offset="0%" stopColor="#2c2421" />
                        <stop offset="65%" stopColor="#191514" />
                        <stop offset="100%" stopColor="#0f0c0c" />
                      </radialGradient>
                      <linearGradient id="skinLightArm" x1="15%" y1="15%" x2="88%" y2="85%">
                        <stop offset="0%" stopColor="#c59c7e" />
                        <stop offset="32%" stopColor="#e5c4a8" />
                        <stop offset="56%" stopColor="#edd1b8" />
                        <stop offset="82%" stopColor="#cba385" />
                        <stop offset="100%" stopColor="#9c7358" />
                      </linearGradient>
                      <radialGradient id="skinLightTorso" cx="48%" cy="34%" r="64%">
                        <stop offset="0%" stopColor="#f0d5be" />
                        <stop offset="48%" stopColor="#e1bca0" />
                        <stop offset="82%" stopColor="#be9477" />
                        <stop offset="100%" stopColor="#8d654d" />
                      </radialGradient>
                      <linearGradient id="clavicleShadow" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#7a4e36" stopOpacity="0.42" />
                        <stop offset="50%" stopColor="#f8e3cf" stopOpacity="0.34" />
                        <stop offset="100%" stopColor="#8c5f44" stopOpacity="0.22" />
                      </linearGradient>
                      <filter id="skinSoftBlur" x="-15%" y="-15%" width="130%" height="130%">
                        <feGaussianBlur stdDeviation="8" />
                      </filter>
                      <filter id="skinMicroGrain">
                        <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="3" stitchTiles="stitch" />
                        <feColorMatrix type="saturate" values="0" />
                      </filter>
                      <pattern id="skinGrainPat" width="120" height="120" patternUnits="userSpaceOnUse">
                        <rect width="120" height="120" filter="url(#skinMicroGrain)" />
                      </pattern>
                    </defs>

                    <rect width="600" height="440" fill="url(#studioBgGrad)" />

                    {previewBackdrop === "skin_forearm" && (
                      <g>
                        <path
                          d="M -40,295 C 120,250 280,190 480,108 L 630,52 L 660,185 C 460,268 295,338 95,435 L -40,460 Z"
                          fill="#090707"
                          opacity="0.58"
                          filter="url(#skinSoftBlur)"
                        />
                        <path
                          d="M -30,275 C 130,228 290,168 475,92 L 620,38 L 650,165 C 460,248 300,315 110,412 L -30,442 Z"
                          fill="url(#skinLightArm)"
                        />
                        <path
                          d="M 20,318 C 175,260 330,196 540,108"
                          fill="none"
                          stroke="#fff1e2"
                          strokeWidth="36"
                          strokeLinecap="round"
                          opacity="0.22"
                          filter="url(#skinSoftBlur)"
                        />
                        <path
                          d="M 45,382 C 210,320 380,250 590,162"
                          fill="none"
                          stroke="#6e452e"
                          strokeWidth="22"
                          opacity="0.24"
                          filter="url(#skinSoftBlur)"
                        />
                      </g>
                    )}

                    {previewBackdrop === "skin_wrist" && (
                      <g>
                        <path
                          d="M 162,450 C 168,350 182,250 188,165 C 192,110 175,55 190,-10 L 410,-10 C 424,55 408,112 414,168 C 420,250 432,350 438,450 Z"
                          fill="#090707"
                          opacity="0.52"
                          filter="url(#skinSoftBlur)"
                        />
                        <path
                          d="M 172,450 C 178,348 192,248 198,162 C 202,108 186,52 200,-10 L 400,-10 C 414,52 398,108 402,162 C 408,248 422,348 428,450 Z"
                          fill="url(#skinLightTorso)"
                        />
                        <path d="M 218,106 Q 300,118 382,106" fill="none" stroke="#996c52" strokeWidth="1.4" opacity="0.34" />
                        <path d="M 224,119 Q 300,128 376,119" fill="none" stroke="#996c52" strokeWidth="1.0" opacity="0.24" />
                        <path d="M 284,128 L 280,390" fill="none" stroke="#fff2e4" strokeWidth="14" opacity="0.18" filter="url(#skinSoftBlur)" />
                        <path d="M 316,128 L 320,390" fill="none" stroke="#85583f" strokeWidth="10" opacity="0.15" filter="url(#skinSoftBlur)" />
                      </g>
                    )}

                    {previewBackdrop === "skin_collar" && (
                      <g>
                        <path
                          d="M 188,-10 C 194,62 184,112 135,142 C 74,178 15,204 -20,235 L -20,450 L 620,450 L 620,235 C 585,204 526,178 465,142 C 416,112 406,62 412,-10 Z"
                          fill="url(#skinLightTorso)"
                        />
                        <ellipse cx="300" cy="146" rx="34" ry="22" fill="#7c5038" opacity="0.32" filter="url(#skinSoftBlur)" />
                        <path d="M 65,186 Q 178,154 274,158" fill="none" stroke="url(#clavicleShadow)" strokeWidth="20" strokeLinecap="round" filter="url(#skinSoftBlur)" />
                        <path d="M 535,186 Q 422,154 326,158" fill="none" stroke="url(#clavicleShadow)" strokeWidth="20" strokeLinecap="round" filter="url(#skinSoftBlur)" />
                        <path d="M 80,180 Q 182,150 272,155" fill="none" stroke="#fff3e6" strokeWidth="5.5" opacity="0.44" filter="url(#skinSoftBlur)" />
                        <path d="M 520,180 Q 418,150 328,155" fill="none" stroke="#fff3e6" strokeWidth="5.5" opacity="0.44" filter="url(#skinSoftBlur)" />
                        <path d="M -20,360 Q 120,348 210,450 L -20,450 Z" fill="#131012" opacity="0.88" />
                        <path d="M 620,360 Q 480,348 390,450 L 620,450 Z" fill="#131012" opacity="0.88" />
                      </g>
                    )}

                    {previewBackdrop === "skin_nape" && (
                      <g>
                        <path
                          d="M 192,-10 C 196,74 185,126 115,158 C 46,188 10,206 -20,242 L -20,450 L 620,450 L 620,242 C 590,206 554,188 485,158 C 415,126 404,74 408,-10 Z"
                          fill="url(#skinLightTorso)"
                        />
                        <path d="M 160,-15 Q 300,72 440,-15 Z" fill="#181210" opacity="0.72" filter="url(#skinSoftBlur)" />
                        <path d="M 300,82 L 300,425" fill="none" stroke="#7c5038" strokeWidth="20" opacity="0.22" filter="url(#skinSoftBlur)" />
                        <path d="M 248,175 Q 230,275 245,380" fill="none" stroke="#fff0e0" strokeWidth="24" opacity="0.16" filter="url(#skinSoftBlur)" />
                        <path d="M 352,175 Q 370,275 355,380" fill="none" stroke="#fff0e0" strokeWidth="24" opacity="0.16" filter="url(#skinSoftBlur)" />
                      </g>
                    )}

                    <rect width="600" height="440" fill="url(#skinGrainPat)" opacity="0.06" />
                    <rect width="600" height="440" fill="none" stroke="#000000" strokeWidth="48" opacity="0.22" filter="url(#skinSoftBlur)" />
                  </svg>

                  {/* Skin Try-On Quick Controls */}
                  <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 bg-black/55 backdrop-blur-md p-1 rounded-xl text-[length:var(--type-meta)]">
                      {(
                        [
                          ["sm", "微細"],
                          ["md", "標準"],
                          ["lg", "大圖"],
                        ] as const
                      ).map(([sz, lbl]) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSkinScale(sz)}
                          className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                            skinScale === sz
                              ? "bg-[#dfc79a] text-[#141311]"
                              : "text-[#ece7de]/85 hover:bg-white/10"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 bg-black/55 backdrop-blur-md p-1 rounded-xl text-[length:var(--type-meta)]">
                      <button
                        type="button"
                        onClick={() => setSkinInkMode("tattoo_black")}
                        className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                          skinInkMode === "tattoo_black"
                            ? "bg-[#fbf9f4] text-[#141311]"
                            : "text-[#ece7de]/85 hover:bg-white/10"
                        }`}
                      >
                        純黑墨
                      </button>
                      <button
                        type="button"
                        onClick={() => setSkinInkMode("tattoo_cinnabar")}
                        className={`px-2 py-0.5 rounded-md font-semibold cursor-pointer ${
                          skinInkMode === "tattoo_cinnabar"
                            ? "bg-[#9c3d32] text-[#fbf9f4]"
                            : "text-[#cf6f62] hover:bg-white/10"
                        }`}
                      >
                        朱砂紅墨
                      </button>
                    </div>
                  </div>

                  {/* Ink Overlay */}
                  <div
                    className="relative z-[2] transition-all duration-300 [&_svg]:w-full [&_svg]:h-full [&_svg]:block"
                    style={{
                      width:
                        previewBackdrop === "skin_wrist"
                          ? skinScale === "sm"
                            ? 116
                            : skinScale === "lg"
                            ? 168
                            : 142
                          : previewBackdrop === "skin_collar"
                          ? skinScale === "sm"
                            ? 108
                            : skinScale === "lg"
                            ? 162
                            : 134
                          : previewBackdrop === "skin_nape"
                          ? skinScale === "sm"
                            ? 130
                            : skinScale === "lg"
                            ? 200
                            : 168
                          : skinScale === "sm"
                          ? 148
                          : skinScale === "lg"
                          ? 228
                          : 192,
                      height:
                        previewBackdrop === "skin_wrist"
                          ? skinScale === "sm"
                            ? 116
                            : skinScale === "lg"
                            ? 168
                            : 142
                          : previewBackdrop === "skin_collar"
                          ? skinScale === "sm"
                            ? 108
                            : skinScale === "lg"
                            ? 162
                            : 134
                          : previewBackdrop === "skin_nape"
                          ? skinScale === "sm"
                            ? 130
                            : skinScale === "lg"
                            ? 200
                            : 168
                          : skinScale === "sm"
                          ? 148
                          : skinScale === "lg"
                          ? 228
                          : 192,
                      transform:
                        previewBackdrop === "skin_forearm"
                          ? "translate(-6px, 8px) rotate(-22deg)"
                          : previewBackdrop === "skin_collar"
                          ? "translate(68px, 30px) rotate(6deg)"
                          : previewBackdrop === "skin_wrist"
                          ? "translate(0px, 28px)"
                          : "translate(0px, 24px)",
                      mixBlendMode: "multiply",
                      opacity: skinInkMode === "tattoo_cinnabar" ? 0.84 : 0.8,
                      filter: "blur(0.22px) contrast(1.06)",
                    }}
                    dangerouslySetInnerHTML={{ __html: svgMarkup }}
                  />

                  <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-[11.5px] px-3 py-1.5 rounded-lg bg-[#141311]/78 backdrop-blur-md text-[#ece7de] border border-[#dfc79a]/25">
                    <span>
                      {previewBackdrop === "skin_wrist"
                        ? "手腕內側細線微刺青（建議 3.5–4.5 cm）"
                        : previewBackdrop === "skin_collar"
                        ? "鎖骨下緣優雅微刺青（建議 4–6 cm）"
                        : previewBackdrop === "skin_nape"
                        ? "後頸／脊椎中線直柱（建議 6–9 cm）"
                        : "前臂內側中軸刺青（建議 7–10 cm）"}
                    </span>
                    <span className="font-mono font-bold text-[#dfc79a]">
                      {selectedRuneIds.map((id) => ELDER_FUTHARK_24.find((r) => r.id === id)?.glyph).join(" ")}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Live Spec Telemetry Bar */}
            <div className="flex flex-wrap items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg surface-elevated text-[length:var(--type-meta)] text-[var(--text-muted)]">
              <span>
                構圖 <strong className="text-[var(--text-main)]">{activeLayoutMeta?.label}</strong>
              </span>
              <span>·</span>
              <span>
                材質 <strong className="text-[var(--text-main)]">{activeStyleMeta?.label}</strong>
              </span>
              <span>·</span>
              <span>
                工藝 <strong className="tone-gold">{activeReliefMeta?.label}</strong>
              </span>
              <span>·</span>
              <span>
                外框 <strong className="text-[var(--text-main)]">{activeFrameMeta?.label}</strong>
              </span>
            </div>

            {/* 4-Format Export Dock */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadWallpaper}
                className="col-span-2 px-3 py-2.5 rounded-xl btn-imperial text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Smartphone className="w-3.5 h-3.5" />
                匯出 9:16 手機開運鎖屏桌布（1080×1920）
              </button>
              <button
                type="button"
                onClick={() => handleDownloadSvg(true)}
                className="px-2.5 py-2 rounded-xl pill-gold border border-[var(--accent-gold)]/60 text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 hover:opacity-90"
              >
                <Download className="w-3.5 h-3.5" />
                刺青向量 SVG
              </button>
              <button
                type="button"
                onClick={() => handleDownloadPng(true)}
                className="px-2.5 py-2 rounded-xl pill-indigo border border-[var(--accent-indigo)]/55 text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 hover:opacity-90"
              >
                <Download className="w-3.5 h-3.5" />
                透明刺青 PNG
              </button>
              <button
                type="button"
                onClick={() => handleDownloadPng(false)}
                className="col-span-2 px-2.5 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[length:var(--type-meta)] font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                匯出 1200×1200 方形護符 PNG（含材質背景）
              </button>
            </div>

            {downloadToast && (
              <div className="rounded-xl px-3 py-2 pill-jade text-xs font-semibold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                {downloadToast}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: 4-Tab Structured Atelier Inspector */}
        <div className="lg:col-span-7 space-y-3">
          {/* 4-Tab Inspector Navigation */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-xl segmented-track">
            {(
              [
                { id: "craft", label: "構圖與材質", icon: Palette },
                { id: "formula", label: `符文配方 (${selectedRuneIds.length})`, icon: Layers },
                { id: "lockscreen", label: "鎖屏與題字", icon: Smartphone },
                { id: "presets", label: "精選範本", icon: BookOpen },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = inspectorTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setInspectorTab(id)}
                  className={`py-2 px-2.5 rounded-lg text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 transition-all ${
                    active
                      ? "btn-imperial"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: Composition, Material Shaders, Relief Craft & Frames */}
          {inspectorTab === "craft" && (
            <div className="space-y-3">
              {/* 6 Architectural Compositions */}
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-serif-editorial font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                    <Layers className="w-4 h-4 tone-gold" />
                    六大幾何構圖結構（決定圖騰骨架）
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {LAYOUT_OPTIONS.map((opt) => {
                    const active = layout === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setLayout(opt.id)}
                        className={`p-2.5 rounded-xl text-left border cursor-pointer transition-all flex items-center gap-2.5 ${
                          active
                            ? "pill-gold border-[var(--accent-gold)]"
                            : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--accent-gold)]/50"
                        }`}
                      >
                        <div className={active ? "tone-gold" : "opacity-75"}>
                          <LayoutGlyphIcon id={opt.id} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{opt.label}</div>
                          <div className="text-[11.5px] opacity-80 truncate">{opt.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 8 Physical Material Swatches */}
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-serif-editorial font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                    <Palette className="w-4 h-4 tone-gold" />
                    八款物理材質色盤（汝窯／剔紅／曜石／宣紙）
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {STYLE_OPTIONS.map((st) => {
                    const active = !isSkinPreview && style === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          if (isSkinPreview) setPreviewBackdrop("canvas");
                          setStyle(st.id);
                        }}
                        className={`p-2 rounded-xl text-left cursor-pointer border transition-all flex items-center gap-2 ${
                          active
                            ? "pill-indigo border-[var(--accent-indigo)]"
                            : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full shrink-0 border border-[var(--border-strong)]/40 flex items-center justify-center"
                          style={{ backgroundColor: st.swatchBg }}
                        >
                          <span
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: st.swatchInk }}
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11.5px] font-semibold truncate">{st.label}</div>
                          <div className="text-[11.5px] opacity-75 truncate">{st.note}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Material Relief Craft + Stroke Weight */}
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-3">
                <div className="space-y-2">
                  <div className="font-serif-editorial font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                    <Gem className="w-4 h-4 tone-gold" />
                    材質渲染工藝（浮雕受光 × 碑刻陰雕 × 純線稿）
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {RELIEF_OPTIONS.map((rf) => {
                      const active = materialRelief === rf.id;
                      return (
                        <button
                          key={rf.id}
                          type="button"
                          onClick={() => {
                            if (isSkinPreview) setPreviewBackdrop("canvas");
                            setMaterialRelief(rf.id);
                          }}
                          className={`p-2.5 rounded-xl text-left border cursor-pointer transition-all ${
                            active
                              ? "pill-brand border-[var(--accent-brand)]/55"
                              : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                          }`}
                        >
                          <div className="text-xs font-semibold">{rf.label}</div>
                          <div className="text-[length:var(--type-meta)] opacity-80 mt-0.5">{rf.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stroke Weight Slider */}
                <div className="flex items-center gap-3 surface-elevated rounded-xl px-3.5 py-2.5 text-xs border border-[var(--border-subtle)]">
                  <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] shrink-0">
                    線條筆鋒粗細
                  </span>
                  <input
                    type="range"
                    min={2.2}
                    max={8.0}
                    step={0.2}
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(parseFloat(e.target.value))}
                    className="flex-1 accent-[var(--accent-gold)] cursor-pointer"
                  />
                  <span className="font-mono text-xs font-semibold tone-gold w-12 text-right">
                    {strokeWidth.toFixed(1)}px
                  </span>
                </div>
              </div>

              {/* 7 East × West Outer Frames */}
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
                <div className="font-serif-editorial font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                  <Frame className="w-4 h-4 tone-gold" />
                  七款東西方護符外框
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {FRAME_OPTIONS.map((fr) => (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => setFrame(fr.id)}
                      className={`px-2.5 py-2 rounded-xl text-[length:var(--type-meta)] font-semibold cursor-pointer border transition-colors ${
                        frame === fr.id
                          ? "pill-jade border-[var(--accent-jade)]"
                          : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {fr.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Active Rune Formula + 24 Elder Futhark Picker */}
          {inspectorTab === "formula" && (
            <div className="space-y-3">
              <div className="surface-card rounded-xl p-4 border border-[var(--accent-gold)]/40 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                    目前合體符文配方（{selectedRuneIds.length} / 4 符）
                  </div>
                  <button
                    type="button"
                    onClick={() => applyElementsRecommendation(targetElements, includeBirthRune)}
                    className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    重配推薦組合
                  </button>
                </div>

                <div className="space-y-1.5">
                  {customEval.blessingLines.map(({ rune, meta }) => (
                    <div
                      key={rune.id}
                      className="surface-elevated rounded-xl px-3 py-2 border border-[var(--border-subtle)] flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-8 h-8 rounded-md bg-[#1c1b18] text-[#dfc79a] border border-[#dfc79a]/40 flex items-center justify-center text-lg font-bold shrink-0">
                          {rune.glyph}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-semibold text-[var(--text-main)]">
                              {rune.nameEn} · {rune.nameZh.split("（")[0]}
                            </span>
                            <span
                              className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-md font-semibold ${WUXING_SONG_GLAZE[meta.wuxing].pillClass}`}
                            >
                              補{meta.wuxing}
                            </span>
                            <span className="text-[length:var(--type-meta)] tone-gold font-semibold">
                              {meta.blessingDomain}
                            </span>
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] truncate">
                            {meta.blessingPhrase}
                          </p>
                        </div>
                      </div>
                      {selectedRuneIds.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleToggleRune(rune.id)}
                          title="移除此符文"
                          className="p-1 rounded-lg hover:bg-[var(--accent-cinnabar)]/15 text-[var(--text-muted)] hover:tone-cinnabar cursor-pointer shrink-0"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {customEval.poemViews && customEval.poemViews.length > 0 && (
                  <MobileDisclosureSection title="中世紀盧恩詩與合符心法" badge={`${customEval.poemViews.length} 則`}>
                    <div className="space-y-2.5">
                      {customEval.poemViews.map((poem) => (
                        <ClassicalProseBlock
                          key={poem.id}
                          canon={poem.runePoem}
                          citation={poem.runePoemSource}
                          bridge={poem.bindruneCounsel}
                          action={poem.bindruneCounsel}
                        />
                      ))}
                    </div>
                  </MobileDisclosureSection>
                )}

                {customEval.cautions.length > 0 && (
                  <div className="editorial-callout callout-cinnabar space-y-1 text-xs tone-cinnabar">
                    <div className="font-bold flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      刺青祝福安全提醒
                    </div>
                    {customEval.cautions.map((c, i) => (
                      <p key={i} className="leading-relaxed">
                        {c}
                      </p>
                    ))}
                  </div>
                )}

                <div className="reading-well rounded-xl p-3 space-y-1.5 text-[13px] leading-[1.8]">
                  <div>
                    <strong className="tone-gold">中西合璧原理：</strong>
                    <span className="text-[var(--text-main)]/90">{activeRationale}</span>
                  </div>
                  <div className="text-[length:var(--type-meta)] tone-jade font-medium">{activePlacement}</div>
                </div>
              </div>

              {/* 24 Elder Futhark Custom Rune Picker */}
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-serif-editorial font-semibold text-xs sm:text-sm">
                    自由疊加 24 古弗薩克符文（最多 4 符）
                  </div>
                  <div className="flex flex-wrap items-center gap-1 text-[length:var(--type-meta)]">
                    {(["全部", "木", "火", "土", "金", "水"] as const).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setPickerFilter(f)}
                        className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                          pickerFilter === f
                            ? "btn-imperial"
                            : "surface-elevated text-[var(--text-muted)]"
                        }`}
                      >
                        {f === "全部" ? "全部" : `補${f}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                  {filteredPickerRunes.map((r) => {
                    const meta = BINDRUNE_RUNE_META[r.id];
                    const isSelected = selectedRuneIds.includes(r.id);
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => handleToggleRune(r.id)}
                        title={`${r.glyph} ${r.nameEn}（補${meta.wuxing}・${meta.blessingDomain}）`}
                        className={`p-1.5 rounded-xl border text-center cursor-pointer transition-all relative ${
                          isSelected
                            ? "pill-gold border-[var(--accent-gold)]"
                            : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/60"
                        }`}
                      >
                        {!meta.isAuspiciousForTattoo && (
                          <span
                            className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[var(--accent-cinnabar)]"
                            title="高張力符文（刺青慎選）"
                          />
                        )}
                        <div className="font-runic text-xl leading-none">{r.glyph}</div>
                        <div className="text-[11.5px] font-semibold truncate mt-1">{r.nameEn}</div>
                        <div
                          className="text-[length:var(--type-meta)] font-semibold"
                          style={{ color: WUXING_SONG_GLAZE[meta.wuxing].cssVar }}
                        >
                          補{meta.wuxing}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Lockscreen Typography, Atmosphere, Seal & Name-to-Rune Transliterator */}
          {inspectorTab === "lockscreen" && (
            <div className="space-y-3">
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-serif-editorial font-semibold text-[var(--text-main)]">
                    ✦ 鎖屏文字排版、水墨意境與古法朱砂印
                  </span>
                  <div className="inline-flex rounded-lg p-0.5 segmented-track text-[length:var(--type-meta)]">
                    {(
                      [
                        ["single_line", "極簡單行"],
                        ["editorial_two_line", "雙行題字"],
                        ["vertical_seal", "宋版直排"],
                      ] as const
                    ).map(([tl, lbl]) => (
                      <button
                        key={tl}
                        type="button"
                        onClick={() => {
                          setTextLayout(tl);
                          setPreviewBackdrop("lockscreen");
                        }}
                        className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
                          textLayout === tl
                            ? "btn-imperial"
                            : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Ambient Atmosphere + Sigil Scale + Border Filigree */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[length:var(--type-meta)]">
                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--text-muted)]">背景意境</div>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          ["ink_mist", "水墨"],
                          ["starlight", "星塵"],
                          ["minimal", "留白"],
                        ] as const
                      ).map(([am, lbl]) => (
                        <button
                          key={am}
                          type="button"
                          onClick={() => {
                            setAmbientMode(am);
                            setPreviewBackdrop("lockscreen");
                          }}
                          className={`py-1.5 rounded-lg font-bold cursor-pointer border transition-colors ${
                            ambientMode === am
                              ? "pill-brand border-[var(--accent-brand)]/45"
                              : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--text-muted)]">符印比例</div>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          ["sm", "精緻"],
                          ["md", "標準"],
                          ["lg", "大器"],
                        ] as const
                      ).map(([sc, lbl]) => (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => {
                            setSigilScale(sc);
                            setPreviewBackdrop("lockscreen");
                          }}
                          className={`py-1.5 rounded-lg font-bold cursor-pointer border transition-colors ${
                            sigilScale === sc
                              ? "pill-gold border-[var(--accent-gold)]/45"
                              : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--text-muted)]">邊框細節</div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowBorderFiligree((v) => !v);
                        setPreviewBackdrop("lockscreen");
                      }}
                      className={`w-full py-1.5 rounded-lg font-bold cursor-pointer border transition-colors ${
                        showBorderFiligree
                          ? "pill-jade border-[var(--accent-jade)]/45"
                          : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {showBorderFiligree ? "✓ 宋版雙線框" : "無邊滿版留白"}
                    </button>
                  </div>
                </div>

                {/* Text & Seal Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {textLayout === "editorial_two_line" ? (
                    <input
                      type="text"
                      value={activeMantra}
                      onChange={(e) => setActiveMantra(e.target.value)}
                      maxLength={56}
                      placeholder="自訂雙行鎖屏中文祝福語／心咒…"
                      aria-label="自訂雙行鎖屏祈願題字"
                      className="sm:col-span-2 rounded-lg px-3 py-2 text-xs mingli-field"
                    />
                  ) : (
                    <input
                      type="text"
                      value={singleLineText}
                      onChange={(e) => setSingleLineText(e.target.value)}
                      maxLength={28}
                      placeholder={
                        textLayout === "vertical_seal"
                          ? "自訂宋版直排題字（建議 4–10 字）"
                          : "自訂極簡單行鎖屏金句（例：心定光生・順勢而為）"
                      }
                      aria-label="自訂單行或直排鎖屏題字"
                      className="sm:col-span-2 rounded-lg px-3 py-2 text-xs mingli-field"
                    />
                  )}
                  <input
                    type="text"
                    value={customSealText}
                    onChange={(e) => setCustomSealText(e.target.value.slice(0, 4))}
                    maxLength={4}
                    placeholder={
                      targetElements.length >= 2
                        ? `印章：補${targetElements[0]}補${targetElements[1]}`
                        : `印章：補${targetElements[0] || "火"}開運`
                    }
                    aria-label="自訂四字朱砂印章"
                    className="rounded-lg px-3 py-2 text-xs font-serif-editorial font-semibold mingli-field"
                  />
                </div>

                {/* Quick Chips */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {textLayout !== "editorial_two_line" && (
                    <div className="flex flex-wrap items-center gap-1">
                      {SINGLE_LINE_PRESETS.map((mp) => (
                        <button
                          key={mp}
                          type="button"
                          onClick={() => {
                            setSingleLineText(mp);
                            setPreviewBackdrop("lockscreen");
                          }}
                          className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
                            singleLineText === mp
                              ? "pill-gold"
                              : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                          }`}
                        >
                          {mp}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-1">
                    {SEAL_PRESETS.map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => setCustomSealText(sp)}
                        className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
                          customSealText === sp
                            ? "pill-cinnabar"
                            : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {sp}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Name-to-Elder-Futhark Transliterator */}
              <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-serif-editorial font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                    <Type className="w-4 h-4 tone-indigo" />
                    英文名／拼音轉北歐古符文刻石（同步刻入鎖屏）
                  </div>
                  <button
                    type="button"
                    onClick={handleFuseNameWithBazi}
                    disabled={nameTranslit.auspiciousUniqueIds.length === 0}
                    className="px-2.5 py-1 rounded-lg pill-indigo text-[length:var(--type-meta)] font-semibold cursor-pointer hover:opacity-90 disabled:opacity-40"
                  >
                    ✦ 融入組合刺青
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={latinNameInput}
                    onChange={(e) => setLatinNameInput(e.target.value)}
                    placeholder="輸入英文名、漢語拼音或祝福詞（如 Leo, YuXuan, LOVE）"
                    className="flex-1 rounded-xl px-3 py-2 text-xs font-mono mingli-field"
                  />
                  <div className="px-3 py-2 rounded-lg bg-[#1c1b18] border border-[#dfc79a]/35 text-[#dfc79a] font-mono text-base font-bold tracking-[0.22em] text-center min-w-[120px]">
                    {nameTranslit.runicText || "—"}
                  </div>
                </div>
                {nameTranslit.items.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {nameTranslit.items.slice(0, 10).map((it, idx) => (
                      <span
                        key={`${it.rune.id}-${idx}`}
                        className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-lg surface-elevated border border-[var(--border-subtle)]"
                        title={it.meta.blessingPhrase}
                      >
                        <strong className="tone-gold">{it.rune.glyph}</strong> {it.sourceChars.toUpperCase()}→{it.rune.nameEn}（補{it.meta.wuxing}）
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: 10 Curated East × West Presets Gallery */}
          {inspectorTab === "presets" && (
            <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="font-serif-editorial font-semibold text-xs sm:text-sm flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 tone-gold" />
                  十款東西合璧精選符印範本（一鍵套用）
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BINDRUNE_PRESETS.map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => handleApplyPreset(pr.id)}
                    className="text-left p-3 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] cursor-pointer transition-all space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-semibold text-[var(--text-main)]">{pr.title}</span>
                      <span className="font-mono text-xs tone-gold font-semibold tracking-wider">
                        {pr.runeIds.map((id) => ELDER_FUTHARK_24.find((r) => r.id === id)?.glyph).join("")}
                      </span>
                    </div>
                    <div className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                      {pr.subtitle}
                    </div>
                    <div className="flex flex-wrap items-center gap-1 pt-0.5">
                      {pr.targetElements.map((el) => (
                        <span
                          key={el}
                          className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${WUXING_SONG_GLAZE[el].pillClass}`}
                        >
                          補{el}
                        </span>
                      ))}
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] ml-auto">
                        {pr.tattooSpot}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
