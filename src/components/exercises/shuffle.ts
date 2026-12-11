/**
 * Fisher-Yates. Returns a new array; never mutates the caller's.
 *
 * Every exercise where the child picks from a set of choices shuffles them,
 * so the correct answer cannot be learned by position. Deliberately uniform:
 * forcing the right answer away from the first slot would just teach a new
 * pattern ("never the first one"). Always key the memo on `item.id` alone —
 * reshuffling on every render moves the buttons under the child's cursor.
 */
export function shuffled<T>(items: readonly T[]): T[] {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * Tiles for a sentence builder. Same idea, but here an unlucky shuffle gives
 * the whole answer away, so retry while the order matches the solution.
 */
export function shuffledTiles(tiles: readonly string[], correctOrder?: readonly string[]): string[] {
  const target = (correctOrder ?? tiles).join(' ')
  for (let attempt = 0; attempt < 10; attempt++) {
    const candidate = shuffled(tiles)
    if (tiles.length < 2 || candidate.join(' ') !== target) return candidate
  }
  return shuffled(tiles)
}
