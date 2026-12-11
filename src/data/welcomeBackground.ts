/**
 * The Welcome screen's background artwork.
 *
 * ── This is the ONLY place the filenames live ──────────────────────────────
 * The art pack is authored in `designs/UI_Inputs/`, which is gitignored (it
 * holds personal photos and copyrighted reference material). The shipped
 * exports are committed to `public/backgrounds/`, because Vite only serves
 * what is under `public/` — the same reason `public/characters/` exists.
 *
 * ── Why <picture> and not a CSS background ─────────────────────────────────
 * The browser picks ONE source and downloads only that one. `media` rules out
 * the wrong orientation; the `w` descriptors let it weigh viewport width
 * against pixel density. A CSS `background-image` can do the first part and
 * not the second. Rotating a tablet fetches the other orientation once, then
 * it is cached.
 *
 * The shapes differ on purpose, and the pack's own README is the reason:
 * portrait ships as ONE separately composed image, not a crop of the
 * landscape, so there is nothing for the browser to choose between. Landscape
 * ships at two sizes, where 2560 is a Lanczos enlargement of the approved
 * 1585 original — more pixels, no new detail — so it is offered as the step
 * for large displays rather than as a better master.
 */

/** One composed image. No width descriptors: there is only one candidate. */
export const welcomePortraitSrc = '/backgrounds/meriwood-portrait.webp'

/** The approved original, and the fallback for anything that ignores srcSet. */
export const welcomeLandscapeSrc = '/backgrounds/meriwood-landscape-1585.webp'

/** Both landscape steps, for the browser to choose between. */
export const welcomeLandscapeSrcSet = [
  '/backgrounds/meriwood-landscape-1585.webp 1585w',
  '/backgrounds/meriwood-landscape-2560.webp 2560w',
].join(', ')

/** The artwork always fills the viewport width. */
export const welcomeSizes = '100vw'
