#!/usr/bin/env python3
"""design/ の元画像（PNG）から、サイトが読む public/images/*.webp を作る。

  python3 scripts/build-images.py

- design/photos-original/*.png → public/images/<同名>.webp
- design/photos-original/hero-<id>.png の右側を正方形に切り出し → portrait-<id>.webp（カード用）
- design/lettering/*.png（黒地に白の筆文字）→ 背景を透明にして余白を落とし lettering-<id>.webp
  あわせて2行を分ける斜め線の位置を求め、src/lib/lettering.json に書き出す
"""
import json
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PHOTOS = ROOT / "design" / "photos-original"
LETTERS = ROOT / "design" / "lettering"
OUT = ROOT / "public" / "images"
JSON = ROOT / "src" / "lib" / "lettering.json"
NOT_PEOPLE = {"hero-top"}  # 人物カードを作らないヒーロー写真


def cwebp(src: Path, dst: Path, *extra: str) -> None:
    subprocess.run(["cwebp", "-quiet", "-q", "90", "-m", "6", "-sharp_yuv", *extra, str(src), "-o", str(dst)], check=True)


def photos() -> None:
    for png in sorted(PHOTOS.glob("*.png")):
        cwebp(png, OUT / f"{png.stem}.webp")
        if png.stem.startswith("hero-") and png.stem not in NOT_PEOPLE:
            im = Image.open(png).convert("RGB")
            w, h = im.size
            with tempfile.NamedTemporaryFile(suffix=".png") as tmp:
                im.crop((w - h, 0, w, h)).resize((1024, 1024), Image.LANCZOS).save(tmp.name)
                cwebp(Path(tmp.name), OUT / f"portrait-{png.stem[5:]}.webp")


def split_line(alpha: np.ndarray) -> tuple[float, float]:
    """上の行と下の行のあいだを通る斜め線（左端・右端の高さ %）を探す。"""
    small = np.asarray(Image.fromarray((alpha * 255).astype(np.uint8)).resize((400, 200), Image.BILINEAR), dtype=np.float32) / 255
    h, w = small.shape
    cum = np.vstack([np.zeros((1, w), np.float32), np.cumsum(small, axis=0)])  # cum[y] = y より上の量
    total = cum[-1].sum()
    xs = np.arange(w)
    t = xs / (w - 1)
    band = 3
    steps = np.arange(8, 92.01, 0.5)
    best = (1e18, 50.0, 50.0)
    for l in steps:
        for r in steps:
            y = np.clip(np.rint((l + (r - l) * t) / 100 * h).astype(int), band, h - band)
            above = cum[y, xs].sum()
            if not (0.2 * total < above < 0.8 * total):
                continue
            cost = (cum[y + band, xs] - cum[y - band, xs]).sum()
            if cost < best[0]:
                best = (cost, float(l), float(r))
    return round(best[1], 2), round(best[2], 2)


def lettering() -> None:
    meta = {}
    for png in sorted(LETTERS.glob("*.png")):
        key = png.stem.removeprefix("hero-")
        lum = np.asarray(Image.open(png).convert("L"), dtype=np.float32)
        alpha = np.clip((lum - 24) / 200, 0, 1)
        ys, xs = np.where(alpha > 0.1)
        pad = int(lum.shape[1] * 0.012)
        top, bottom = max(ys.min() - pad, 0), min(ys.max() + pad, lum.shape[0])
        left, right = max(xs.min() - pad, 0), min(xs.max() + pad, lum.shape[1])
        alpha = alpha[top:bottom, left:right]
        rgba = np.dstack([np.full(alpha.shape, 255, np.uint8)] * 3 + [(alpha * 255).astype(np.uint8)])
        with tempfile.NamedTemporaryFile(suffix=".png") as tmp:
            Image.fromarray(rgba, "RGBA").save(tmp.name)
            cwebp(Path(tmp.name), OUT / f"lettering-{key}.webp", "-alpha_q", "100", "-exact")
        l, r = split_line(alpha)
        meta[key] = {"width": int(alpha.shape[1]), "height": int(alpha.shape[0]), "split": [l, r]}
        print(f"lettering-{key}: {alpha.shape[1]}x{alpha.shape[0]} split={l},{r}")
    JSON.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n")


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    photos()
    lettering()
