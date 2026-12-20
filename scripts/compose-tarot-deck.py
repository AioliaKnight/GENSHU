#!/usr/bin/env python3
"""
GENSHU · 玄樞 — Plan A Tarot Deck Compositor (Zero-Occlusion Museum Mat Edition)
Decouples borderless 1909 Rider-Waite-Smith artwork (<raw_dir>/<id>.jpg)
from the unified obsidian-black & satin champagne-gold Master Frame
(scripts/tarot-assets/master-frame.png) and genuine Cinzel typography.

Artwork is mounted inside the exact zero-occlusion 2:3 inner window
(564x846 at x=[118..682], y=[167..1013]) framed by a recessed satin
champagne-gold hairline bezel on a deep obsidian mat, ensuring ZERO
pixels of artwork are covered by top/bottom plaques or corner ornaments.

Usage:
  python3 scripts/compose-tarot-deck.py --cards cups-1 swords-1 pentacles-1
  python3 scripts/compose-tarot-deck.py --all --raw-dir /path/to/tarot-raw
"""

import argparse
import os
import re
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
FRAME_PATH = ROOT / "scripts/tarot-assets/master-frame.png"
DEFAULT_RAW_DIR = ROOT / "public/tarot/raw"
OUT_DIR = ROOT / "public/tarot"
DB_PATH = ROOT / "src/lib/data/tarot78DB.ts"

CINZEL_BOLD = "/usr/share/fonts/truetype/remy-style-packs/Cinzel-Bold.ttf"
CINZEL_REG = "/usr/share/fonts/truetype/remy-style-packs/Cinzel-Regular.ttf"

# Exact zero-occlusion 2:3 artwork viewport inside master-frame.png (800x1200)
# 0 opaque pixels from master-frame.png overlap [118..682] x [167..1013]
WIN_X0, WIN_Y0, WIN_X1, WIN_Y1 = 118, 167, 682, 1013
WIN_W = WIN_X1 - WIN_X0  # 564 px
WIN_H = WIN_Y1 - WIN_Y0  # 846 px (exact 2:3 ratio)

# Top & bottom plaque centers (measured from master-frame.png 800x1200)
TOP_PLAQUE_CY = 90
TOP_PLAQUE_MAX_W = 134
BOT_PLAQUE_CY = 1087
BOT_PLAQUE_MAX_W = 336

# Cards with thin original cream paper edges that require a slight inset trim before fitting
EDGE_TRIM_RATIO: dict[str, float] = {
    "major-2": 0.042,
    "major-12": 0.042,
}

MINOR_RANKS = {
    1: ("I", "ACE"),
    2: ("II", "TWO"),
    3: ("III", "THREE"),
    4: ("IV", "FOUR"),
    5: ("V", "FIVE"),
    6: ("VI", "SIX"),
    7: ("VII", "SEVEN"),
    8: ("VIII", "EIGHT"),
    9: ("IX", "NINE"),
    10: ("X", "TEN"),
    11: ("PAGE", "PAGE"),
    12: ("KNIGHT", "KNIGHT"),
    13: ("QUEEN", "QUEEN"),
    14: ("KING", "KING"),
}

SUIT_NUMERAL = {
    1: "I", 2: "II", 3: "III", 4: "IV", 5: "V",
    6: "VI", 7: "VII", 8: "VIII", 9: "IX", 10: "X",
    11: "XI", 12: "XII", 13: "XIII", 14: "XIV",
}


def load_card_metadata() -> dict[str, tuple[str, str]]:
    """Return {card_id: (top_numeral, bottom_title_upper)} for all 78 cards."""
    meta: dict[str, tuple[str, str]] = {}
    text = DB_PATH.read_text(encoding="utf-8")
    for m in re.finditer(
        r'id:\s*"(major-\d+)".*?roman:\s*"([^"]+)".*?nameEn:\s*"([^"]+)"',
        text,
    ):
        cid, roman, name_en = m.group(1), m.group(2), m.group(3)
        meta[cid] = (roman.upper(), name_en.upper())
    for suit in ("wands", "cups", "swords", "pentacles"):
        suit_upper = suit.upper()
        for num in range(1, 15):
            cid = f"{suit}-{num}"
            if num <= 10:
                top_label = SUIT_NUMERAL[num]
            elif num == 11:
                top_label = "P"
            elif num == 12:
                top_label = "KN"
            elif num == 13:
                top_label = "Q"
            else:
                top_label = "K"
            title = f"{MINOR_RANKS[num][1]} OF {suit_upper}"
            meta[cid] = (top_label, title)
    return meta


def render_gold_text(
    canvas: Image.Image,
    text: str,
    cy: int,
    max_width: int,
    base_size: int,
    min_size: int = 17,
    tracking: float = 0.06,
    font_path: str = CINZEL_BOLD,
) -> None:
    """Render Cinzel text with satin champagne-gold vertical metallic gradient + recessed shadow."""
    size = base_size
    while size >= min_size:
        font = ImageFont.truetype(font_path, size)
        widths = [font.getlength(ch) for ch in text]
        pad = size * tracking
        total_w = sum(widths) + pad * max(0, len(text) - 1)
        if total_w <= max_width:
            break
        size -= 1

    font = ImageFont.truetype(font_path, size)
    widths = [font.getlength(ch) for ch in text]
    pad = size * tracking
    total_w = sum(widths) + pad * max(0, len(text) - 1)

    scale = 2
    hi_w, hi_h = canvas.width * scale, canvas.height * scale
    hi_font = ImageFont.truetype(font_path, size * scale)
    mask_hi = Image.new("L", (hi_w, hi_h), 0)
    draw_hi = ImageDraw.Draw(mask_hi)

    ascent, _ = hi_font.getmetrics()
    cap_h = int(ascent * 0.72)
    y_top = int(cy * scale - cap_h / 2 - (ascent - cap_h))

    x = (hi_w - total_w * scale) / 2.0
    for ch in text:
        draw_hi.text((x, y_top), ch, font=hi_font, fill=255)
        x += hi_font.getlength(ch) + pad * scale

    mask = mask_hi.resize(canvas.size, Image.Resampling.LANCZOS)

    shadow = mask.filter(ImageFilter.GaussianBlur(radius=1.2))
    shadow_layer = Image.new("RGBA", canvas.size, (6, 5, 4, 0))
    shadow_alpha = shadow.point(lambda p: int(p * 0.85))
    shadow_layer.putalpha(shadow_alpha)
    canvas.alpha_composite(shadow_layer, dest=(0, 2))

    ys = np.arange(canvas.height, dtype=np.float32)
    t = np.clip((ys - (cy - size * 0.45)) / max(1.0, size * 0.9), 0.0, 1.0)
    r = np.where(t < 0.45, 232 - (232 - 198) * (t / 0.45), 198 - (198 - 148) * ((t - 0.45) / 0.55))
    g = np.where(t < 0.45, 210 - (210 - 172) * (t / 0.45), 172 - (172 - 123) * ((t - 0.45) / 0.55))
    b = np.where(t < 0.45, 166 - (166 - 126) * (t / 0.45), 126 - (126 - 86) * ((t - 0.45) / 0.55))

    grad = np.zeros((canvas.height, canvas.width, 4), dtype=np.uint8)
    grad[:, :, 0] = r[:, None].astype(np.uint8)
    grad[:, :, 1] = g[:, None].astype(np.uint8)
    grad[:, :, 2] = b[:, None].astype(np.uint8)
    grad[:, :, 3] = np.array(mask, dtype=np.uint8)

    gold_layer = Image.fromarray(grad, mode="RGBA")
    canvas.alpha_composite(gold_layer)


def draw_inner_gold_bezel(canvas: Image.Image) -> None:
    """Draw a crisp museum-grade satin champagne-gold hairline bezel around the artwork window."""
    overlay = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    # Outer dark groove
    draw.rectangle([WIN_X0 - 4, WIN_Y0 - 4, WIN_X1 + 3, WIN_Y1 + 3], outline=(10, 9, 8, 240), width=1)
    # Satin champagne-gold hairline frame (2px)
    draw.rectangle([WIN_X0 - 3, WIN_Y0 - 3, WIN_X1 + 2, WIN_Y1 + 2], outline=(188, 162, 118, 255), width=2)
    # Top/left subtle specular highlight
    draw.line([(WIN_X0 - 3, WIN_Y0 - 3), (WIN_X1 + 2, WIN_Y0 - 3)], fill=(224, 200, 154, 220), width=1)
    draw.line([(WIN_X0 - 3, WIN_Y0 - 3), (WIN_X0 - 3, WIN_Y1 + 2)], fill=(214, 188, 142, 200), width=1)
    # Inner recessed shadow keyline (1px outside artwork, zero overlap on artwork)
    draw.rectangle([WIN_X0 - 1, WIN_Y0 - 1, WIN_X1, WIN_Y1], outline=(18, 16, 14, 235), width=1)
    canvas.alpha_composite(overlay)


def trim_edges(img: Image.Image, ratio: float) -> Image.Image:
    if ratio <= 0:
        return img
    w, h = img.size
    dx = int(round(w * ratio))
    dy = int(round(h * ratio))
    return img.crop((dx, dy, w - dx, h - dy))


def fit_cover(img: Image.Image, target_w: int, target_h: int) -> Image.Image:
    """Scale and center-crop borderless artwork to cover target window cleanly."""
    sw, sh = img.size
    scale = max(target_w / sw, target_h / sh)
    nw, nh = int(round(sw * scale)), int(round(sh * scale))
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    x0 = (nw - target_w) // 2
    y0 = (nh - target_h) // 2
    return resized.crop((x0, y0, x0 + target_w, y0 + target_h))


def compose_card(
    card_id: str,
    meta: dict[str, tuple[str, str]],
    frame: Image.Image,
    raw_dir: Path,
    out_path: Path | None = None,
) -> Path:
    raw_path = raw_dir / f"{card_id}.jpg"
    src_path = raw_path if raw_path.exists() else OUT_DIR / f"{card_id}.jpg"
    if not src_path.exists():
        raise FileNotFoundError(f"Missing artwork for {card_id}: {src_path}")

    art = Image.open(src_path).convert("RGB")
    trim = EDGE_TRIM_RATIO.get(card_id, 0.0)
    if trim > 0:
        art = trim_edges(art, trim)
    fitted = fit_cover(art, WIN_W, WIN_H)

    # Deep obsidian mat background matching card-back v12.185
    canvas = Image.new("RGBA", frame.size, (18, 17, 15, 255))
    canvas.paste(fitted, (WIN_X0, WIN_Y0))
    draw_inner_gold_bezel(canvas)
    canvas.alpha_composite(frame)

    top_numeral, bot_title = meta[card_id]
    render_gold_text(canvas, top_numeral, cy=TOP_PLAQUE_CY, max_width=TOP_PLAQUE_MAX_W, base_size=36, min_size=20, tracking=0.06)
    render_gold_text(canvas, bot_title, cy=BOT_PLAQUE_CY, max_width=BOT_PLAQUE_MAX_W, base_size=28, min_size=17, tracking=0.06)

    target = out_path or (OUT_DIR / f"{card_id}.jpg")
    canvas.convert("RGB").save(target, format="JPEG", quality=88, progressive=True, optimize=True)
    return target


def main() -> None:
    parser = argparse.ArgumentParser(description="GENSHU Plan A Tarot Deck Compositor")
    parser.add_argument("--cards", nargs="*", help="Card IDs to compose (e.g. cups-1 swords-1)")
    parser.add_argument("--all", action="store_true", help="Compose all 78 cards")
    parser.add_argument("--raw-dir", type=Path, default=DEFAULT_RAW_DIR, help="Directory of borderless master JPGs")
    parser.add_argument("--out-dir", type=Path, default=None, help="Optional alternate output directory")
    args = parser.parse_args()

    meta = load_card_metadata()
    frame = Image.open(FRAME_PATH).convert("RGBA")

    card_ids = sorted(meta.keys()) if args.all else (args.cards or [])
    if not card_ids:
        parser.error("Specify --cards <id...> or --all")

    for cid in card_ids:
        out_path = (args.out_dir / f"{cid}.jpg") if args.out_dir else None
        if out_path:
            out_path.parent.mkdir(parents=True, exist_ok=True)
        saved = compose_card(cid, meta, frame, raw_dir=args.raw_dir, out_path=out_path)
        print(f"Composed {cid} -> {saved} ({os.path.getsize(saved) // 1024} KB)")


if __name__ == "__main__":
    main()
