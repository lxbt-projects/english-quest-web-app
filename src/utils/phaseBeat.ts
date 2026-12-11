/**
 * The beat between phases (PRD §19 rank 2).
 *
 * Seven phases run into each other with no pause. This is the pause: when a
 * phase finishes, the child sees what they just scored before the next phase
 * starts. Five or six extra reward moments per mission, from numbers the
 * mission state already holds.
 *
 * It is dismissed by a click, not by a timer. The card carries a score to read,
 * and a card with something to read that disappears on its own is a race.
 *
 * Pure functions here; the interstitial itself is `PhaseBeat.tsx`, and the
 * pause in the flow is `pendingBeat` in `useMissionFlow`.
 */
import type { AnswerResult, Mission, PhaseBeatLines } from '../types/mission'
import { flattenSegments } from '../hooks/useMissionFlow'

/**
 * `phaseLeftBehind` lives in `useMissionFlow` rather than here: that module
 * owns flat segment addressing, and importing it back into this one would make
 * the two modules circular.
 */
export interface PhaseBeatData {
  /** The phase that just finished. */
  phaseTitle: string
  /** 1-based, for "Phase 3 of 7". */
  phaseNumber: number
  totalPhases: number
  /** Non-bonus points earned in this phase. */
  earned: number
  /** Non-bonus points that were available in this phase. */
  possible: number
  /** Bonus points earned in this phase, shown separately or not at all. */
  bonus: number
  /** The line under the score. */
  line: string
  /**
   * Who says the line, or null when the mission has no lines of its own and
   * the neutral fallback is speaking. Neutral chrome is the app's voice and
   * must not be attributed to a character.
   */
  speaker: string | null
}

/**
 * Neutral chrome, used by a mission that has no lines of its own — a mission
 * still being drafted, or one whose guide is not cast yet. No speaker is named
 * for these: they are the app's own voice.
 */
export const FALLBACK_BEAT_LINES: Omit<PhaseBeatLines, 'speaker'> = {
  perfect: 'Every answer right.',
  good: 'Good run through that one.',
  weak: 'That phase is in the bag — on to the next.',
  nothing: 'Phase done.',
}

/**
 * The line under the score, picked from the phase's result.
 *
 * Follows the same principle as the tone ladder (§9.10): the praise never
 * outruns the result, and the weak case gets a sentence of its own rather than
 * the strong sentence with the praise taken out. Nothing here scolds — a phase
 * is not a verdict.
 *
 * The 70% threshold is the tone ladder's, so the phase card and the
 * mission-end card cannot disagree about what counts as a weak run. There is
 * no 90% band: at phase scale full marks is common enough to earn its own
 * line, so `strong` / `steady` is not needed here.
 *
 * The wording itself is per mission and lives in the mission data
 * (`Mission.beatLines`). This function only chooses.
 */
export function beatLine(
  earned: number,
  possible: number,
  lines: Omit<PhaseBeatLines, 'speaker'> = FALLBACK_BEAT_LINES,
): string {
  if (possible === 0) return lines.nothing
  if (earned === possible) return lines.perfect
  return earned / possible >= 0.7 ? lines.good : lines.weak
}

/**
 * Everything the card shows, for one finished phase.
 *
 * `possible` counts what the phase's exercises are worth, not what the child
 * was asked: a retest round repeats items that are already counted, so adding
 * them would make the denominator grow for the children who needed the retest.
 */
export function buildPhaseBeat(
  mission: Mission,
  phaseIndex: number,
  results: AnswerResult[],
): PhaseBeatData | null {
  const phase = mission.phases[phaseIndex]
  if (!phase) return null

  const positions = flattenSegments(mission)
  const flatInPhase = new Set(
    positions.flatMap((position, flat) => (position.phaseIndex === phaseIndex ? [flat] : [])),
  )

  // Dedupe by item: a retested item must not be counted twice. Last answer wins,
  // which is also what the score table does.
  const byItem = new Map<string, AnswerResult>()
  for (const result of results) {
    if (flatInPhase.has(result.segmentIndex)) byItem.set(result.itemId, result)
  }

  let earned = 0
  let bonus = 0
  for (const result of byItem.values()) {
    if (result.isBonus) bonus += result.earnedPoints
    else earned += result.earnedPoints
  }

  const possible = phase.segments.reduce(
    (sum, segment) =>
      segment.kind === 'exercise'
        ? sum +
          segment.exercise.items.reduce(
            (inner, item) => inner + (item.isBonus ? 0 : item.points),
            0,
          )
        : sum,
    0,
  )

  return {
    phaseTitle: phase.title,
    phaseNumber: phaseIndex + 1,
    totalPhases: mission.phases.length,
    earned,
    possible,
    bonus,
    line: beatLine(earned, possible, mission.beatLines ?? FALLBACK_BEAT_LINES),
    speaker: mission.beatLines?.speaker ?? null,
  }
}
