"""
Cuts the characters out of a multi-panel source sheet and writes them to
`public/characters/<name>.png`. The source artwork is not in this
repository; the portraits it produced are, under `public/characters/`, each on a transparent background with a soft
falloff, so the picture melts into the panel it sits on instead of ending in a
hard edge.

The falloff is a rounded square, not a circle. A circle inscribed in a square
throws away the corners, which is where the shoulders and the upper body are:
the Hub then shows a head floating in an empty box. A superellipse keeps the
soft edge but uses nearly the whole frame.

    python3 scripts/make-portraits.py

Two kinds of source, because the cast was not all drawn at once:

* SHEET_BOXES — characters cut out of the original multi-panel sheet. A box is
  (left, top, right, bottom) in that 1024x1024 sheet.
* SINGLES — characters with artwork of their own, one square image per
  character. The box frames the head and upper body inside that image; None
  uses the whole picture.

Artwork is not code, so `designs/UI_Inputs/` is gitignored and the generated
PNGs in `public/characters/` are what ships. A worktree's copy of a gitignored
folder is backed by nothing, so the source is always read from the **main
checkout**: in a worktree `.git` is a file reading `gitdir: <main>/.git/
worktrees/<name>`, and the main root is that path with the tail removed.

Re-run this after dropping new artwork in: add or change an entry below, keep
the output names, and the Hub picks the new heads up without a code change. A
missing source is reported and skipped, so one new portrait can be cut without
the rest of the artwork to hand.
"""

import re
from pathlib import Path

import numpy as np
from PIL import Image

SCRIPT_ROOT = Path(__file__).resolve().parents[1]


def artwork_root(root: Path) -> Path:
    """The main checkout, so a worktree never reads a copy that is not backed up."""
    dot_git = root / ".git"
    try:
        if dot_git.is_file():
            match = re.search(r"^gitdir:\s*(.+)$", dot_git.read_text(), re.M)
            if match:
                git_dir = (root / match.group(1).strip()).resolve()
                parts = git_dir.parts
                if ".git" in parts and "worktrees" in parts:
                    cut = parts.index(".git")
                    return Path(*parts[:cut])
    except OSError:
        pass
    return root


SOURCES = artwork_root(SCRIPT_ROOT) / "designs/UI_Inputs"
OUT = SCRIPT_ROOT / "public/characters"

SIZE = 512
# Where the alpha starts and ends falling off, as a share of the half-size.
# The frame is used nearly edge to edge; only the last tenth softens.
FADE_START = 0.88
FADE_END = 1.06
# Superellipse exponent: 2 is a circle, higher is a squarer square. 3 keeps the
# corners (shoulders, lantern, book) while rounding the edge off enough to hide
# the sheet's own rounded panel corners.
FADE_SHAPE = 3

# The original multi-panel sheet. Each box is as tall as that character's panel
# is solid, and as wide, centred on the character, so the crop holds head,
# shoulders and upper body rather than a head alone. The bounds come from the
# sheet itself: the panels sit on white, and a box reaching past one pulls that
# white in as a pale halo. Re-measure after a new sheet rather than nudging
# these by eye.
SHEET = "academy-character-sheet.png"
SHEET_BOXES = {
    "adrian": (145, 58, 455, 368),
    "director": (590, 60, 890, 360),
    "wren-wesley": (531, 411, 959, 699),
}

# Artwork drawn for one character. These are full-bleed: there is no white
# panel around them, so the box only frames the picture, and None takes it
# whole. Vivienne and Zara were redrawn on 20 Nov 2026 so the five faces a
# child meets are not one face five times — see
# `designs/portrait-regeneration-prompts.md`.
SINGLES = {
    "vivienne": ("vivienne-portrait.png", None),
    # Shifted right off the dead jacket at the lower left, keeping the moon.
    "zara": ("zara-portrait.png", (60, 0, 1254, 1194)),
}


def falloff_mask(width: int, height: int) -> Image.Image:
    """A rounded-square mask that fades out instead of cutting off."""
    x_axis = (np.arange(width) + 0.5) / width * 2 - 1
    y_axis = (np.arange(height) + 0.5) / height * 2 - 1
    x, y = np.meshgrid(x_axis, y_axis)
    radius = (np.abs(x) ** FADE_SHAPE + np.abs(y) ** FADE_SHAPE) ** (1 / FADE_SHAPE)

    t = (radius - FADE_START) / (FADE_END - FADE_START)
    t = np.clip(t, 0.0, 1.0)
    # smoothstep, so the edge has no visible band
    alpha = 1.0 - (t * t * (3 - 2 * t))
    return Image.fromarray((alpha * 255).astype("uint8"), mode="L")


def output_size(width: int, height: int) -> tuple[int, int]:
    """Longest side becomes SIZE; the shorter one keeps the crop's shape."""
    scale = SIZE / max(width, height)
    return max(1, round(width * scale)), max(1, round(height * scale))


def cut(source: Image.Image, name: str, box: tuple[int, int, int, int] | None) -> None:
    crop = source.crop(box) if box else source
    size = output_size(*crop.size)
    head = crop.resize(size, Image.LANCZOS).convert("RGBA")
    head.putalpha(falloff_mask(*size))
    path = OUT / f"{name}.png"
    head.save(path)
    print(f"wrote {path.relative_to(SCRIPT_ROOT)}")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    missing = []

    sheet_path = SOURCES / SHEET
    if sheet_path.exists():
        sheet = Image.open(sheet_path).convert("RGB")
        for name, box in SHEET_BOXES.items():
            cut(sheet, name, box)
    else:
        missing.append(sheet_path)

    for name, (filename, box) in SINGLES.items():
        path = SOURCES / filename
        if path.exists():
            cut(Image.open(path).convert("RGB"), name, box)
        else:
            missing.append(path)

    for path in missing:
        print(f"skipped, source not found: {path}")


if __name__ == "__main__":
    main()
