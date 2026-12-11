/**
 * Character accent colours — the single source for the web app.
 *
 * Lived inside `StoryPanel.tsx` until 5 Dec 2026, when the phase beat
 * (PRD §19 rank 2) gained a named speaker and needed the same colours. Moved
 * here rather than exported from the component so both can import it without
 * a component file exporting non-components.
 *
 * The Hub's character-column badge is deliberately NOT this map: there every
 * guide but Vivienne is purple (see `Hub.tsx`).
 *
 * Character biographies live in `docs/product/characters.md`; this file is
 * presentation only.
 */

export interface CharacterStyle {
  /** Filled pill behind the character's name. */
  badge: string
  /** Left rule on a spoken line. */
  border: string
}

const CHARACTER_COLORS: Record<string, CharacterStyle> = {
  Adrian: { badge: 'bg-blue-700', border: 'border-blue-700' },
  Vale: { badge: 'bg-purple-700', border: 'border-purple-700' },
  Vivienne: { badge: 'bg-rose-700', border: 'border-rose-700' },
  Zara: { badge: 'bg-emerald-700', border: 'border-emerald-700' },
  Wren: { badge: 'bg-orange-600', border: 'border-orange-600' },
  Wesley: { badge: 'bg-teal-600', border: 'border-teal-600' },
}

const FALLBACK: CharacterStyle = { badge: 'bg-cyan-700', border: 'border-cyan-700' }

/**
 * The accent for a speaker label.
 *
 * Matched as a substring, so "Director Magnus Vale" finds Vale and the joint
 * speaker "Wren & Wesley" finds **Wren** first — key order matters, and that
 * badge is meant to stay orange.
 */
export function getCharacterStyle(character: string): CharacterStyle {
  const key = Object.keys(CHARACTER_COLORS).find(k =>
    character.toLowerCase().includes(k.toLowerCase()),
  )
  return key ? CHARACTER_COLORS[key] : FALLBACK
}
