# App icon

A speech bubble with a keyhole, amber `#f59e0b` on navy `#1a1a2e` — direction A
of five drawn on the icon canvas (5 Dec 2026). The bubble is the
language, the keyhole is the Academy. The two variations carrying the initials
"MA" lost the bubble at list size, so the mark has no letters.

**Every file here is generated** from one source mark, drawn at 2048px and
resized down. Never retouch a file by hand: regenerate the whole set instead.

## Files

| File | What it is for |
| --- | --- |
| `icon.svg` | The tab icon. First in `index.html`, so a browser that takes SVG uses it and stays crisp at any zoom. |
| `icon-512/256/192.webp` | App icon and PWA sizes. Quality 83. |
| `icon-180.webp` | Home-screen size, for anything that accepts WebP. |
| `icon-64/48/32/16.webp` | Tab and favicon sizes. |
| `apple-touch-icon.png` | iOS ignores a WebP `apple-touch-icon`, and the iPad is the device the children use, so this one size is PNG. |

Below 48px the mark is drawn from a second build with a thicker stroke and
less padding: at a hairline the outline greys out and
the bubble stops reading. At 32px and under the keyhole's stem disappears and
the mark reads as a bubble with a dot — that is the intended floor, not a bug.

There is no `favicon.ico`. `index.html` had pointed at `/vite.svg`, which this
repository has never shipped, so the tab showed the browser's blank page icon.
