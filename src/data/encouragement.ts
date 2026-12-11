/**
 * Encouraging openers shown above an item's own feedback line.
 *
 * The feedback in the mission data teaches ("Use 'anything' in questions.").
 * These lines do the other half of the job: they say how the child is doing.
 * They never replace the teaching line, they sit in front of it.
 *
 * English only, like all feedback (see AGENTS.md, "Bilingual UI").
 *
 * Both tables deliberately mix warm lines with plain ones. Ten "Hooray!"s in a
 * row stop meaning anything; a pack that cheers sometimes and simply confirms
 * the rest of the time keeps the cheer worth something.
 */

const CORRECT = [
  'Hooray!',
  "You're doing fantastic!",
  "That's it!",
  'Brilliant!',
  'Yes!',
  'Nice work!',
  'Spot on!',
  'Keep it up!',
  'Well done!',
  'Perfect!',
  'Great!',
  "You've got this!",
]

const WRONG = [
  'Almost.',
  'Keep trying.',
  'Nearly there.',
  'Not quite.',
  'Good try.',
  'So close.',
  "Don't give up.",
  'Have another look.',
]

/**
 * A stable 32-bit hash (FNV-1a). Stable matters: the opener is picked while
 * the child is reading the box, and `Math.random()` in render would swap the
 * words under them on the next re-render — a keystroke elsewhere, a timer
 * tick, anything. Keying on the item id instead means one item always gets
 * one line, and the ten items of a pack get ten different ones.
 */
function hash(s: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** The opener for one item's result, or undefined when there is no item id. */
export function encouragementFor(
  state: 'correct' | 'wrong',
  itemId: string | undefined,
): string | undefined {
  if (!itemId) return undefined
  const table = state === 'correct' ? CORRECT : WRONG
  // The two tables are offset so a wrong answer and a right one on the same
  // item do not land on the same index and look like a pattern.
  const seed = state === 'correct' ? itemId : `${itemId}:wrong`
  return table[hash(seed) % table.length]
}

/** Exported for the tests only. */
export const ENCOURAGEMENT_TABLES = { CORRECT, WRONG }
