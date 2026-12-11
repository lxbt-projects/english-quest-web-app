/**
 * Turning a list of answers into numbers, in one place.
 *
 * Three screens add up the same results — the complete screen's score table,
 * the CSV export, and the Dashboard — and each had grown its own version of
 * "one row per item, retries not counted twice". Slightly different grouping
 * keys meant the same child could be shown two different scores for one
 * mission. These are the shared, pure versions; nothing here touches storage
 * or React.
 */
import type { AnswerResult, ExerciseType, Mission } from '../types/mission'

type ScoreTableRow = Mission['complete']['scoreTableRows'][number]

/**
 * One result per item id.
 *
 * `keep: 'first'` is what the score table and the CSV want: a mission's score
 * is the score of the run, and a retest should not change a number the child
 * has already been shown. `keep: 'last'` is what the Dashboard wants: the
 * question there is what the child knows now, so the newest attempt is the
 * honest one.
 */
export function dedupeByItem(
  results: AnswerResult[],
  keep: 'first' | 'last' = 'first',
): AnswerResult[] {
  const byItem = new Map<string, AnswerResult>()
  for (const result of results) {
    if (keep === 'last' || !byItem.has(result.itemId)) byItem.set(result.itemId, result)
  }
  return [...byItem.values()]
}

/**
 * Whether one answer belongs on one row of a mission's score table.
 *
 * Bonus rows are labelled "<group> — Bonus question" and collect every bonus
 * answer from that group. A regular row takes an exact label match, or a
 * grouped sub-exercise whose label starts with the row's label plus " — ".
 */
export function matchesScoreRow(result: AnswerResult, row: ScoreTableRow): boolean {
  if (row.isBonus) {
    const groupPrefix = row.label.replace(/ — Bonus question$/, '')
    return result.isBonus && result.exerciseLabel.startsWith(groupPrefix)
  }

  if (result.isBonus) return false
  return result.exerciseLabel === row.label || result.exerciseLabel.startsWith(`${row.label} —`)
}

/** Points earned on one score-table row, retries not counted twice. */
export function earnedForRow(results: AnswerResult[], row: ScoreTableRow): number {
  return dedupeByItem(results.filter(r => matchesScoreRow(r, row))).reduce(
    (sum, r) => sum + r.earnedPoints,
    0,
  )
}

/**
 * The vocabulary worth repeating: vocab items answered wrong, one row per
 * item. First attempt wins, so a word retested successfully still appears —
 * the child got it wrong once, which is the whole reason to repeat it.
 */
export function missedWords(results: AnswerResult[]): AnswerResult[] {
  // Filter before deduping, not after: an item answered right and then wrong
  // on a retest still belongs on the list, and deduping first would drop the
  // wrong attempt in favour of the right one.
  return dedupeByItem(results.filter(r => r.category === 'vocab' && r.word && !r.correct))
}

/** Results grouped by exercise label, one row per item inside each group. */
export function groupByExerciseLabel(results: AnswerResult[]): Map<string, AnswerResult[]> {
  const grouped = new Map<string, AnswerResult[]>()
  for (const result of dedupeByItem(results)) {
    const bucket = grouped.get(result.exerciseLabel)
    if (bucket) bucket.push(result)
    else grouped.set(result.exerciseLabel, [result])
  }
  return grouped
}

// ── Exercise types ───────────────────────────────────────────────────────────

/**
 * An answer does not record which kind of exercise it came from, nor what it
 * was about — only its label and its category. Both are in the mission data,
 * so they are looked up there, keyed by mission *and* exercise, because every
 * mission has an `ex-3-1`.
 */
export interface ExerciseFacts {
  type: ExerciseType
  theme?: string
}

export function buildExerciseIndex(missions: Mission[]): Map<string, ExerciseFacts> {
  const index = new Map<string, ExerciseFacts>()
  for (const mission of missions) {
    for (const phase of mission.phases) {
      for (const segment of phase.segments) {
        if (segment.kind !== 'exercise') continue
        const { exercise } = segment
        index.set(`${mission.id}:${exercise.id}`, {
          type: exercise.type,
          theme: exercise.theme,
        })
      }
    }
  }
  return index
}

export interface Tally<T> {
  key: T
  answered: number
  correct: number
  earned: number
  possible: number
}

export type TypeTally = Tally<ExerciseType>

/**
 * Add results up under whatever key `keyOf` returns, newest attempt per item
 * — the question a breakdown answers is what the child knows now, not what
 * they knew on the first try. An answer whose key is undefined is left out
 * rather than bundled into an "other" row nobody can act on.
 */
export function tallyBy<T>(
  results: AnswerResult[],
  keyOf: (result: AnswerResult) => T | undefined,
): Tally<T>[] {
  const tallies = new Map<T, Tally<T>>()
  for (const result of dedupeByItem(results, 'last')) {
    const key = keyOf(result)
    if (key === undefined) continue
    let tally = tallies.get(key)
    if (!tally) {
      tally = { key, answered: 0, correct: 0, earned: 0, possible: 0 }
      tallies.set(key, tally)
    }
    tally.answered += 1
    if (result.correct) tally.correct += 1
    tally.earned += result.earnedPoints
    tally.possible += result.maxPoints
  }
  return [...tallies.values()]
}

/** How a child is doing per kind of exercise. */
export function tallyByType(
  results: AnswerResult[],
  missionId: string,
  exercises: Map<string, ExerciseFacts>,
): TypeTally[] {
  return tallyBy(results, r => exercises.get(`${missionId}:${r.exerciseId}`)?.type)
}

/** How a child is doing per topic — prepositions, shopping words, word order. */
export function tallyByTheme(
  results: AnswerResult[],
  missionId: string,
  exercises: Map<string, ExerciseFacts>,
): Tally<string>[] {
  return tallyBy(results, r => exercises.get(`${missionId}:${r.exerciseId}`)?.theme)
}

/** Human names for the six exercise types, for the Dashboard's rows. */
export const TYPE_LABELS: Record<ExerciseType, string> = {
  flashcard: 'Vocabulary cards',
  'fill-gap': 'Fill the gap',
  'multiple-choice': 'Multiple choice',
  'grammar-choice': 'Grammar choice',
  'sentence-builder': 'Sentence building',
  'speed-round': 'Speed round',
}
