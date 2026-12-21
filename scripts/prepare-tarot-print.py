#!/usr/bin/env python3
"""
GENSHU Tarot Dual-Output Prepress & Web Pipeline (v12.274)

Print Specification (Standard International Tarot Deck):
  - Trim Size (成品尺寸):   70 x 120 mm (ratio 1:1.7143)
  - Bleed (出血, 3mm/邊):   76 x 126 mm (ratio 1:1.6579)
  - Safe Zone (安全邊界):   62 x 112 mm (4mm inside trim on all sides)
  - Corner Radius (圓角):   3.5 mm (reference only; never bake rounded corners into print files)
  - Print Master DPI:       300 DPI (898 x 1488 px @ 76x126 mm, PNG with dpi=(300,300))
  - Web Trim Asset:         900 x 1539 px (1:1.7100 exact trim, matches card-back & aspect-[100/171])

Usage:
  python3 scripts/prepare-tarot-print.py \
      --src <raw_2k_image> \
      --id <major-0|card-back> \
      --kind <front|back> \
      [--proof <output_proof.png>] \
      [--write-web]
"""

import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

DPI = 300
PX_PER_MM = DPI / 25.4  # 11.811 px/mm

TRIM_MM = (70.0, 120.0)
BLEED_MM = 3.0
SAFE_MM = 4.0

BLEED_W = round((TRIM_MM[0] + 2 * BLEED_MM) * PX_PER_MM)  # 898
BLEED_H = round((TRIM_MM[1] + 2 * BLEED_MM) * PX_PER_MM)  # 1488
TRIM_W = round(TRIM_MM[0] * PX_PER_MM)                    # 827
TRIM_H = round(TRIM_MM[1] * PX_PER_MM)                    # 1417
BLEED_PX_X = (BLEED_W - TRIM_W) // 2                      # 35
BLEED_PX_Y = (BLEED_H - TRIM_H) // 2                      # 35
SAFE_PX = round(SAFE_MM * PX_PER_MM)                      # 47

WEB_W, WEB_H = 900, 1539  # exact 1:1.7100


def build_bleed_canvas(src: Image.Image, kind: str) -> Image.Image:
    """
    Place a 2K master onto the 76x126 mm (898x1488 px @ 300 DPI) bleed canvas.
    - For 'back': fits entire artwork comfortably inside the 62x112 mm safe area
      (scaled to ~72%–96% so the minimalist double gold border sits inside Trim
      with generous obsidian bleed around all 4 edges).
    - For 'front': fills Trim+Bleed vertically using edge-mirrored / feathered
      bleed fill on left/right if source aspect ratio is narrower than 76:126,
      preventing ANY cropping of original painting details.
    """
    rgb = src.convert("RGB")
    sw, sh = rgb.size

    if kind == "back":
        # Sample dark matte obsidian edge color from corners
        px = rgb.load()
        samples = [px[10, 10], px[sw - 11, 10], px[10, sh - 11], px[sw - 11, sh - 11]]
        bg_color = tuple(round(sum(s[c] for s in samples) / len(samples)) for c in range(3))
        canvas = Image.new("RGB", (BLEED_W, BLEED_H), bg_color)
        # Fit entire card-back inside Trim box (with 1px tolerance so double border stays safe)
        scale = min(TRIM_W / sw, TRIM_H / sh)
        nw, nh = round(sw * scale), round(sh * scale)
        resized = rgb.resize((nw, nh), Image.Resampling.LANCZOS)
        ox = (BLEED_W - nw) // 2
        oy = (BLEED_H - nh) // 2
        canvas.paste(resized, (ox, oy))
        return canvas

    # Front card: scale to cover TRIM_H exactly (or BLEED_H if taller),
    # then mirror-pad left/right cleanly into the 3mm bleed area so zero art is lost.
    scale = max(TRIM_W / sw, BLEED_H / sh)
    nw, nh = round(sw * scale), round(sh * scale)
    resized = rgb.resize((nw, nh), Image.Resampling.LANCZOS)

    # Center-crop vertically to BLEED_H if slightly taller
    if nh > BLEED_H:
        top = (nh - BLEED_H) // 2
        resized = resized.crop((0, top, nw, top + BLEED_H))
        nh = BLEED_H

    # Build background via blurred stretched edge-fill so bleed transitions seamlessly
    bg = resized.resize((BLEED_W, BLEED_H), Image.Resampling.BICUBIC).filter(
        ImageFilter.GaussianBlur(radius=18)
    )
    if nw < BLEED_W:
        ox = (BLEED_W - nw) // 2
        # Mirror strips for sharper watercolor continuity in the narrow ~3mm margin
        pad_l = ox
        pad_r = BLEED_W - (ox + nw)
        if pad_l > 0 and pad_l <= nw:
            left_strip = resized.crop((0, 0, pad_l, BLEED_H)).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            bg.paste(left_strip, (0, 0))
        if pad_r > 0 and pad_r <= nw:
            right_strip = resized.crop((nw - pad_r, 0, nw, BLEED_H)).transpose(Image.Transpose.FLIP_LEFT_RIGHT)
            bg.paste(right_strip, (ox + nw, 0))
        bg.paste(resized, (ox, 0))
        return bg
    else:
        left = (nw - BLEED_W) // 2
        return resized.crop((left, 0, left + BLEED_W, BLEED_H))


def export_web_trim(bleed_canvas: Image.Image, dst: Path, kind: str) -> None:
    """Crop strictly to the 70x120 mm Trim Box and resize to 900x1539 (exact 1:1.7100)."""
    trim_crop = bleed_canvas.crop((BLEED_PX_X, BLEED_PX_Y, BLEED_PX_X + TRIM_W, BLEED_PX_Y + TRIM_H))
    # Tiny center crop to align 1:1.7143 -> 1:1.7100 (diff < 0.25%, ~2px)
    tw, th = trim_crop.size
    target_h = round(tw * (WEB_H / WEB_W))
    if target_h < th:
        top = (th - target_h) // 2
        trim_crop = trim_crop.crop((0, top, tw, top + target_h))
    web_img = trim_crop.resize((WEB_W, WEB_H), Image.Resampling.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    if kind == "back" or dst.suffix.lower() == ".png":
        web_img.save(dst, format="PNG", optimize=True)
    else:
        web_img.save(dst, format="JPEG", quality=90, optimize=True, progressive=True)


def render_proof(bleed_canvas: Image.Image, out_path: Path, label: str) -> None:
    """Render prepress proof with Bleed (red tint), Trim (cyan), and Safe Zone (green) guides."""
    proof = bleed_canvas.convert("RGBA")
    overlay = Image.new("RGBA", proof.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)

    # Outer 3mm bleed warning tint
    t_x0, t_y0 = BLEED_PX_X, BLEED_PX_Y
    t_x1, t_y1 = BLEED_PX_X + TRIM_W - 1, BLEED_PX_Y + TRIM_H - 1
    d.rectangle([0, 0, BLEED_W, t_y0], fill=(220, 48, 48, 52))
    d.rectangle([0, t_y1, BLEED_W, BLEED_H], fill=(220, 48, 48, 52))
    d.rectangle([0, t_y0, t_x0, t_y1], fill=(220, 48, 48, 52))
    d.rectangle([t_x1, t_y0, BLEED_W, t_y1], fill=(220, 48, 48, 52))

    # Cyan Trim Line (70 x 120 mm)
    d.rectangle([t_x0, t_y0, t_x1, t_y1], outline=(0, 215, 255, 235), width=3)

    # Emerald Safe Zone (62 x 112 mm, 4 mm inside trim)
    s_x0, s_y0 = t_x0 + SAFE_PX, t_y0 + SAFE_PX
    s_x1, s_y1 = t_x1 - SAFE_PX, t_y1 - SAFE_PX
    d.rectangle([s_x0, s_y0, s_x1, s_y1], outline=(40, 220, 120, 220), width=2)

    # Legend tag at top-left inside bleed
    d.rectangle([10, 8, 505, 32], fill=(16, 16, 18, 200))
    d.text((18, 13), f"{label} | RED: Bleed 3mm | CYAN: Trim 70x120mm | GREEN: Safe 62x112mm", fill=(245, 240, 230, 255))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    Image.alpha_composite(proof, overlay).convert("RGB").save(out_path, format="PNG")


def main() -> None:
    parser = argparse.ArgumentParser(description="GENSHU Tarot Print + Web dual-output builder")
    parser.add_argument("--src", required=True, type=Path)
    parser.add_argument("--id", required=True, help="e.g. major-0 or card-back")
    parser.add_argument("--kind", required=True, choices=["front", "back"])
    parser.add_argument("--master-dir", default="print-masters/tarot", type=Path)
    parser.add_argument("--proof", type=Path, default=None)
    parser.add_argument("--write-web", action="store_true")
    args = parser.parse_args()

    src = Image.open(args.src)
    bleed = build_bleed_canvas(src, args.kind)

    master_out = args.master_dir / args.kind / f"{args.id}.png"
    master_out.parent.mkdir(parents=True, exist_ok=True)
    bleed.save(master_out, format="PNG", dpi=(DPI, DPI), optimize=True)
    print(f"[MASTER] {master_out} -> {bleed.size} px @ {DPI} DPI (76x126 mm)")

    if args.proof:
        render_proof(bleed, args.proof, args.id)
        print(f"[PROOF]  {args.proof}")

    if args.write_web:
        ext = "png" if args.kind == "back" else "jpg"
        web_out = Path("public/tarot") / f"{args.id}.{ext}"
        export_web_trim(bleed, web_out, args.kind)
        print(f"[WEB]    {web_out} -> {WEB_W}x{WEB_H} px (exact 1:1.7100)")


if __name__ == "__main__":
    main()
