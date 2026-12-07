#!/usr/bin/env python3
"""
art_filter.py — gaudy gradient-map + film-grain art filter for the landing images.

Takes the three landing-card photos (news / projects / cv) and re-renders them in a
high-contrast posterized "gradient-map duotone" style with film grain — the look of the
orange reference screenshot, but in two palettes:

  * bluebronze : deep blue -> blue-gray -> bronze/brown -> light bronze
                 (drawn from the mountain photo + the site theme: navy #16273a, bronze #c2a06a)
  * gray       : pure grayscale, same contrast + grain, no hue

Originals are NEVER touched. Six new files are written next to the sources:
  news_bluebronze.jpg  news_gray.jpg
  projects_bluebronze.jpg  projects_gray.jpg
  cv_bluebronze.jpg  cv_gray.jpg

How it works (per image): luminance -> contrast/level stretch -> optional posterize ->
add Gaussian grain -> map through a 256-entry color ramp built from the palette stops.
Grain is added to luminance *before* the gradient map so it picks up the palette color
(like the tinted grain in the reference).

REQUIRES Pillow + numpy. The base system Python lacks them; use the conda env that has them:

    cd website_template
    ~/miniconda3/bin/conda run -n everythingenv python tools/art_filter.py

Tweak the look with the knobs just below, then re-run.
"""

import os
import sys

import numpy as np
from PIL import Image

# --------------------------------------------------------------------------- knobs
CONTRAST = 1.55          # >1 boosts contrast (applied around mid-gray before posterize)
BLACK_POINT = 0.04       # fraction of the tonal range clipped to pure shadow
WHITE_POINT = 0.96       # fraction above which everything maps to the brightest ramp color
POSTERIZE_LEVELS = 10    # number of tonal bands for the gaudy poster look (0 = smooth, off)
GRAIN = 26.0             # film-grain amplitude (std-dev in 0-255 units; 0 = no grain)
GRAIN_SEED = 7           # fixed seed -> reproducible grain across runs
JPEG_QUALITY = 86

# Palette = list of (position 0..1, "#rrggbb") stops, low tone -> high tone.
PALETTES = {
    "bluebronze": [
        (0.00, "#0c1b2e"),   # deep night blue (shadows)
        (0.32, "#3f5366"),   # slate blue-gray
        (0.58, "#7d7460"),   # muted gray-brown
        (0.78, "#9a7b4f"),   # bronze (the site accent)
        (1.00, "#ecd8ac"),   # light bronze / cream (highlights)
    ],
    "gray": [
        (0.00, "#080808"),
        (0.50, "#7a7a7a"),
        (1.00, "#f4f4f4"),
    ],
}

# Source photos relative to the project root (parent of this tools/ dir).
SOURCES = ["news.jpg", "projects.jpg", "cv.jpg"]
# --------------------------------------------------------------------------- /knobs

HERE = os.path.dirname(os.path.abspath(__file__))
IMAGES_DIR = os.path.normpath(os.path.join(HERE, "..", "assets", "images"))


def hex_to_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def build_ramp(stops):
    """256x3 uint8 LUT: tone index 0..255 -> RGB, piecewise-linear across the stops."""
    positions = np.array([p for p, _ in stops], dtype=np.float64)
    colors = np.array([hex_to_rgb(c) for _, c in stops], dtype=np.float64)
    x = np.linspace(0.0, 1.0, 256)
    ramp = np.stack([np.interp(x, positions, colors[:, ch]) for ch in range(3)], axis=1)
    return np.clip(ramp, 0, 255).astype(np.uint8)


def luminance(arr):
    """Rec.601 luminance of an HxWx3 uint8 array -> HxW float64 in 0..255."""
    return arr[..., 0] * 0.299 + arr[..., 1] * 0.587 + arr[..., 2] * 0.114


def shape_tones(lum):
    """Contrast + level stretch, returns float 0..255."""
    x = lum / 255.0
    span = max(WHITE_POINT - BLACK_POINT, 1e-6)
    x = (x - BLACK_POINT) / span                 # level stretch
    x = (x - 0.5) * CONTRAST + 0.5               # contrast around mid-gray
    x = np.clip(x, 0.0, 1.0)
    return x * 255.0


def posterize(lum, levels):
    if not levels or levels < 2:
        return lum
    step = 255.0 / (levels - 1)
    return np.round(lum / step) * step


def apply_filter(img, ramp):
    arr = np.asarray(img, dtype=np.float64)
    lum = shape_tones(luminance(arr))
    lum = posterize(lum, POSTERIZE_LEVELS)
    if GRAIN > 0:
        rng = np.random.default_rng(GRAIN_SEED)
        lum = lum + rng.normal(0.0, GRAIN, size=lum.shape)
    idx = np.clip(np.round(lum), 0, 255).astype(np.uint8)
    return Image.fromarray(ramp[idx])


def main():
    ramps = {name: build_ramp(stops) for name, stops in PALETTES.items()}
    made = 0
    for src in SOURCES:
        src_path = os.path.join(IMAGES_DIR, src)
        if not os.path.exists(src_path):
            print(f"  ! skipping {src} (not found at {src_path})")
            continue
        img = Image.open(src_path).convert("RGB")
        stem, _ = os.path.splitext(src)
        for name, ramp in ramps.items():
            out_path = os.path.join(IMAGES_DIR, f"{stem}_{name}.jpg")
            apply_filter(img, ramp).save(out_path, quality=JPEG_QUALITY)
            size_kb = os.path.getsize(out_path) // 1024
            print(f"  + {os.path.basename(out_path)}  ({size_kb} KB)")
            made += 1
    print(f"\nDone — {made} file(s) written to {IMAGES_DIR}")
    print("Open tools/compare.html in a browser to compare all variants.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:  # pragma: no cover - friendly CLI error
        print(f"error: {exc}", file=sys.stderr)
        sys.exit(1)
