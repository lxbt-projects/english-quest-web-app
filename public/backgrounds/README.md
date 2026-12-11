# Welcome screen backgrounds

Shipped artwork for the Welcome screen, from the pack the author delivered on
24 Nov 2026. The pack is authored in `designs/UI_Inputs/`, which is
**gitignored** — it holds personal photos and copyrighted reference material.
Vite only serves what is under `public/`, so the web-ready exports are
committed here, the same way `public/characters/` holds the cut portraits.

`src/data/welcomeBackground.ts` is the only place these names appear in code.

## Files

| File | Pixels | What it is |
| --- | --- | --- |
| `meriwood-landscape-1585.webp` | 1585 × 992 | The approved landscape, at its original resolution. |
| `meriwood-landscape-2560.webp` | 2560 × 1602 | The same artwork enlarged with Lanczos. More pixels, no new original detail — it exists so a large display does not stretch the 1585, not as a better master. |
| `meriwood-portrait.webp` | 1086 × 1448 | A separately composed portrait companion. **Not** a crop of the landscape. |

## How the browser picks one

`<picture>` with a portrait `<source>` and a landscape `<img srcSet>`. The
browser downloads **one** file: `media` rules out the wrong orientation, then
the `w` descriptors let it weigh viewport width against pixel density.

Portrait has no width steps because there is only one composed image, so there
is nothing to choose between. Rotating a tablet fetches the other orientation
once, then it is cached. Nothing is preloaded.

## Composition

Both images frame a dark, near-flat centre — bookshelf and lantern left, arch
above, door right, books and a map along the bottom — and that centre is where
the title, greeting and buttons sit. The scrim in `Welcome.tsx` is therefore a
soft centre pool rather than a full wash: a full wash would dull the lantern
and the books for no legibility gain.

`object-fit: cover` fills the viewport and crops the edges, which is the right
trade here — the frame is decorative and the centre is what must survive. On a
very wide or very short viewport the crop pulls the frame inwards; the scrim is
what keeps the copy readable when it does.

## If a file is missing

`Welcome.tsx` drops the `<picture>` on the image's `error` event, so a renamed
or absent export falls back to the flat `#101026` base rather than showing a
broken image over the copy.
