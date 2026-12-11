/**
 * Which portrait files belong to a speaker — the single source for the web app.
 *
 * Lived inside `Hub.tsx` until 5 Dec 2026, when the phase card started showing
 * the guide's portrait in place of a name badge and needed the same mapping.
 *
 * A value is a list because a joint speaker can be drawn as two portraits side
 * by side. The files are cut from the character sheet by
 * `scripts/make-portraits.py` and live in `public/characters/`.
 */

const PORTRAITS: Record<string, string[]> = {
  'Director Magnus Vale': ['director'],
  Vivienne: ['vivienne'],
  'Wren & Wesley': ['wren-wesley'],
  Zara: ['zara'],
  Adrian: ['adrian'],
}

/** Portrait files for a speaker, or an empty list when there is no portrait. */
export function portraitFiles(character: string | null): string[] {
  if (!character) return []
  return PORTRAITS[character] ?? []
}

/** The served path of one portrait file. */
export function portraitSrc(file: string): string {
  return `${import.meta.env.BASE_URL}characters/${file}.png`
}
