/**
 * Normalise a string for comparison:
 *  1. trim + lowercase
 *  2. normalise German special characters in both directions
 *     (student may type "oe" instead of "ö", or vice-versa)
 */
function normalise(str: string): string {
  return str
    .trim()
    .toLowerCase()
    // decompose accented chars (é → e + ́) then drop combining marks
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // German specific
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
}

/**
 * Levenshtein distance between two strings (iterative, O(n*m) space).
 */
function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length

  // Use two rows instead of a full matrix
  let prev = Array.from({ length: n + 1 }, (_, i) => i)
  let curr = new Array<number>(n + 1)

  for (let i = 1; i <= m; i++) {
    curr[0] = i
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      curr[j] = Math.min(
        curr[j - 1] + 1,       // insertion
        prev[j] + 1,           // deletion
        prev[j - 1] + cost,    // substitution
      )
    }
    ;[prev, curr] = [curr, prev]
  }

  return prev[n]
}

/**
 * Returns true if `studentAnswer` matches any of `acceptedAnswers`.
 *
 * Matching rules (applied in order):
 *  1. Exact match after normalisation (case, whitespace, accents)
 *  2. Typo tolerance: Levenshtein distance ≤ 1, but only when the
 *     normalised accepted answer is ≥ 5 characters long.
 *     This prevents "no" matching "not", "do" matching "doe", etc.
 */
export function evaluateAnswer(
  studentAnswer: string,
  acceptedAnswers: string[],
): boolean {
  if (!studentAnswer.trim()) return false

  const student = normalise(studentAnswer)

  for (const accepted of acceptedAnswers) {
    const target = normalise(accepted)

    // Rule 1 — exact match after normalisation
    if (student === target) return true

    // Rule 2 — typo tolerance (5+ char words only)
    if (target.length >= 5 && levenshtein(student, target) <= 1) return true
  }

  return false
}
