import { describe, it, expect } from 'vitest'
import type { AnswerResult, Mission } from '../types/mission'
import { buildPhaseBeat, beatLine, FALLBACK_BEAT_LINES } from './phaseBeat'
import { phaseLeftBehind, beatPhaseToShow } from '../hooks/useMissionFlow'
import { getCharacterStyle } from './characterColors'
import mission1 from '../data/mission-1'
import mission2 from '../data/mission-2'
import mission3 from '../data/mission-3'
import mission4 from '../data/mission-4'
import mission5 from '../data/mission-5'
import mission6 from '../data/mission-6'

/** Every registered mission, same order as the `missions` array in App.tsx. */
const ALL_MISSIONS = [mission1, mission2, mission3, mission4, mission5, mission6]

// ─── A small mission, so the arithmetic is readable ──────────────────────────
//
// Phase 0: one story segment (no points at all)
// Phase 1: one exercise, two items worth 5 and 5, plus a bonus item worth 3
// Phase 2: one story segment

function item(id: string, points: number, isBonus = false) {
  return {
    id,
    prompt: id,
    acceptedAnswers: ['x'],
    feedback: { correct: 'yes', wrong: 'no' },
    points,
    ...(isBonus ? { isBonus: true } : {}),
  }
}

const tinyMission = {
  id: 'tiny',
  title: 'Mission 0: Tiny',
  titleDe: 'Mission 0: Klein',
  complete: {
    stamp: 'done',
    stampDe: 'fertig',
    maxPoints: 10,
    bonusPoints: 3,
    learningSummary: [],
    nextMissionTeaser: { en: '', de: '' },
    scoreTableRows: [],
  },
  phases: [
    {
      id: 'phase-0',
      title: 'Cold Open',
      segments: [{ kind: 'story' as const, text: 'once upon a time' }],
    },
    {
      id: 'phase-1',
      title: 'Vocabulary',
      segments: [
        {
          kind: 'exercise' as const,
          exercise: {
            id: 'ex-1',
            label: 'Pack A',
            type: 'flashcard' as const,
            category: 'vocab' as const,
            instruction: 'Type it',
            instructionDe: 'Tippe es',
            items: [item('a', 5), item('b', 5), item('bonus', 3, true)],
            maxPoints: 10,
          },
        },
      ],
    },
    {
      id: 'phase-2',
      title: 'Reading',
      segments: [{ kind: 'story' as const, text: 'the end' }],
    },
  ],
} satisfies Mission

/** Flat indices: 0 = phase 0 story, 1 = phase 1 exercise, 2 = phase 2 story. */
function result(
  itemId: string,
  segmentIndex: number,
  earnedPoints: number,
  maxPoints: number,
  isBonus = false,
): AnswerResult {
  return {
    itemId,
    exerciseId: 'ex-1',
    exerciseLabel: 'Pack A',
    category: 'vocab',
    segmentIndex,
    correct: earnedPoints > 0,
    maxPoints,
    earnedPoints,
    isBonus,
  }
}

describe('phaseLeftBehind', () => {
  it('names the phase when the step crosses a boundary', () => {
    expect(phaseLeftBehind(tinyMission, 0, 1)).toBe(0)
    expect(phaseLeftBehind(tinyMission, 1, 2)).toBe(1)
  })

  it('is null for a step inside one phase', () => {
    // Mission 1 is real and has phases with several segments in them.
    const sameePhaseStep = phaseLeftBehind(mission1, 1, 2)
    const positions = mission1.phases.flatMap((phase, phaseIndex) =>
      phase.segments.map(() => phaseIndex),
    )
    if (positions[1] === positions[2]) expect(sameePhaseStep).toBeNull()
    else expect(sameePhaseStep).toBe(positions[1])
  })

  it('is null when either index is off the end', () => {
    expect(phaseLeftBehind(tinyMission, 2, 3)).toBeNull()
    expect(phaseLeftBehind(tinyMission, -1, 0)).toBeNull()
  })

  it('never fires backwards', () => {
    expect(phaseLeftBehind(tinyMission, 2, 1)).toBeNull()
  })
})

describe('beatPhaseToShow', () => {
  // A phase that scored nothing gets no card (5 Dec 2026): the cold open
  // is story, and a card saying "no points here" was a click with nothing in it.
  it('shows no card for a phase with nothing to score', () => {
    expect(beatPhaseToShow(tinyMission, 0, 1, [])).toBeNull()
  })

  it('shows the card for a phase that was worth points', () => {
    expect(beatPhaseToShow(tinyMission, 1, 2, [result('a', 1, 5, 5)])).toBe(1)
  })

  it('shows it even when every answer in the phase was wrong', () => {
    // Nothing earned is not nothing at stake — that phase still gets its card.
    expect(beatPhaseToShow(tinyMission, 1, 2, [result('a', 1, 0, 5)])).toBe(1)
  })

  it('shows no card for a step inside one phase', () => {
    expect(beatPhaseToShow(tinyMission, 2, 3, [])).toBeNull()
  })

  it("passes over Mission 2's cold open", () => {
    // The screen the author saw: two story segments, then a card worth nothing.
    const coldOpenSegments = mission2.phases[0].segments.length
    expect(beatPhaseToShow(mission2, coldOpenSegments - 1, coldOpenSegments, [])).toBeNull()
  })
})

describe('buildPhaseBeat', () => {
  it('counts what the child earned against what the phase was worth', () => {
    const beat = buildPhaseBeat(tinyMission, 1, [
      result('a', 1, 5, 5),
      result('b', 1, 0, 5),
    ])!
    expect(beat.earned).toBe(5)
    expect(beat.possible).toBe(10)
    expect(beat.phaseTitle).toBe('Vocabulary')
    expect(beat.phaseNumber).toBe(2)
    expect(beat.totalPhases).toBe(3)
  })

  it('keeps bonus points out of the score and shows them apart', () => {
    const beat = buildPhaseBeat(tinyMission, 1, [
      result('a', 1, 5, 5),
      result('b', 1, 5, 5),
      result('bonus', 1, 3, 3, true),
    ])!
    expect(beat.earned).toBe(10)
    expect(beat.possible).toBe(10)
    expect(beat.bonus).toBe(3)
    // A bonus answer must not make the score look better than full marks.
    expect(beat.earned).toBeLessThanOrEqual(beat.possible)
  })

  it('counts a retested item once, not twice', () => {
    // Missed first, then right on the retest: 5 of 10, never 5 of 15.
    const beat = buildPhaseBeat(tinyMission, 1, [
      result('a', 1, 0, 5),
      result('b', 1, 0, 5),
      result('a', 1, 5, 5),
      result('b', 1, 0, 5),
    ])!
    expect(beat.earned).toBe(5)
    expect(beat.possible).toBe(10)
  })

  it('ignores answers from other phases', () => {
    const beat = buildPhaseBeat(tinyMission, 1, [
      result('a', 1, 5, 5),
      result('elsewhere', 2, 99, 99),
    ])!
    expect(beat.earned).toBe(5)
  })

  it('reports no points for a story-only phase', () => {
    const beat = buildPhaseBeat(tinyMission, 0, [])!
    expect(beat.possible).toBe(0)
    expect(beat.earned).toBe(0)
  })

  it('is null for a phase that does not exist', () => {
    expect(buildPhaseBeat(tinyMission, 9, [])).toBeNull()
  })

  it('names no speaker when the mission has no lines of its own', () => {
    // Neutral chrome is the app's voice; attributing it to a character would
    // be a lie about who is talking.
    const beat = buildPhaseBeat(tinyMission, 1, [])!
    expect(beat.speaker).toBeNull()
    expect(beat.line).toBe(FALLBACK_BEAT_LINES.weak)
  })

  it("carries the mission's own speaker and line", () => {
    const beat = buildPhaseBeat(mission4, 0, [])!
    expect(beat.speaker).toBe('Wren & Wesley')
    expect(beat.line).toBe(mission4.beatLines!.nothing)
  })

  it('works on every phase of a real mission', () => {
    mission1.phases.forEach((phase, index) => {
      const beat = buildPhaseBeat(mission1, index, [])!
      expect(beat.phaseTitle).toBe(phase.title)
      expect(beat.earned).toBe(0)
      expect(beat.possible).toBeGreaterThanOrEqual(0)
    })
  })

  it('adds up to the mission total across all phases', () => {
    const summed = mission1.phases.reduce(
      (sum, _phase, index) => sum + buildPhaseBeat(mission1, index, [])!.possible,
      0,
    )
    expect(summed).toBe(mission1.complete.maxPoints)
  })
})

describe('beatLine', () => {
  it('falls back to neutral chrome when a mission has no lines', () => {
    expect(beatLine(10, 10)).toBe(FALLBACK_BEAT_LINES.perfect)
    expect(beatLine(0, 0)).toBe(FALLBACK_BEAT_LINES.nothing)
  })

  it('picks the case from the score', () => {
    const lines = { perfect: 'P', good: 'G', weak: 'W', nothing: 'N' }
    expect(beatLine(10, 10, lines)).toBe('P')
    expect(beatLine(0, 0, lines)).toBe('N')
    expect(beatLine(9, 10, lines)).toBe('G')
    expect(beatLine(7, 10, lines)).toBe('G') // exactly 70% is still `good`
    expect(beatLine(6, 10, lines)).toBe('W')
    expect(beatLine(0, 10, lines)).toBe('W')
  })

  it('uses the tone ladder threshold, so the two cards cannot disagree', () => {
    const lines = { perfect: 'P', good: 'G', weak: 'W', nothing: 'N' }
    // 69.9% is weak, 70% is good. PRD §9.10.
    expect(beatLine(699, 1000, lines)).toBe('W')
    expect(beatLine(700, 1000, lines)).toBe('G')
  })
})

// ─── The approved copy ───────────────────────────────────────────────────────
//
// These assert the *shape* of the lines, not their wording: new wording in a
// mission's `beatLines` has to keep passing them.
// Change one only if the rule behind it changes.

describe("every mission's beat lines", () => {
  it('has all four lines and a speaker, or none at all', () => {
    for (const mission of ALL_MISSIONS) {
      if (!mission.beatLines) continue
      const { speaker, perfect, good, weak, nothing } = mission.beatLines
      for (const [name, value] of Object.entries({ speaker, perfect, good, weak, nothing })) {
        expect(value, `${mission.id} ${name}`).toBeTruthy()
      }
    }
  })

  it('gives every shipped mission its own lines', () => {
    // A mission that silently fell back to neutral chrome would lose its
    // guide's voice without anything failing.
    for (const mission of ALL_MISSIONS) {
      expect(mission.beatLines, mission.id).toBeDefined()
    }
  })

  it('says something different in each case', () => {
    for (const mission of ALL_MISSIONS) {
      const { perfect, good, weak, nothing } = mission.beatLines!
      const unique = new Set([perfect, good, weak, nothing])
      expect(unique.size, mission.id).toBe(4)
    }
  })

  it('never scolds the child on a weak phase', () => {
    // Tone ladder rule 3 (PRD §9.10): the band grades the mission, not the
    // child. Second person about the child's ability is what to avoid.
    const forbidden = [
      'you need',
      'not your best',
      'you should',
      'try harder',
      'practise more',
      'practice more',
      'you failed',
      'too many mistakes',
    ]
    for (const mission of ALL_MISSIONS) {
      const weak = mission.beatLines!.weak.toLowerCase()
      for (const phrase of forbidden) {
        expect(weak, `${mission.id}: "${weak}"`).not.toContain(phrase)
      }
    }
  })

  it('never promises a single phase can be replayed', () => {
    // Only a whole mission can be replayed, through the Hub
    // (rule/state-four-mission-states).
    for (const mission of ALL_MISSIONS) {
      const weak = mission.beatLines!.weak.toLowerCase()
      expect(weak, mission.id).not.toContain('again')
      expect(weak, mission.id).not.toContain('replay')
    }
  })

  it('does not let the weak line read as praise', () => {
    for (const mission of ALL_MISSIONS) {
      const weak = mission.beatLines!.weak.toLowerCase()
      for (const word of ['perfect', 'brilliant', 'excellent', 'all correct']) {
        expect(weak, mission.id).not.toContain(word)
      }
    }
  })

  it('does not let the no-points line read as a zero score', () => {
    // A story-only phase had nothing to score; saying "0" would tell a child
    // they got everything wrong.
    for (const mission of ALL_MISSIONS) {
      expect(mission.beatLines!.nothing, mission.id).not.toContain('0')
    }
  })

  it('keeps each line short enough to read on the way past', () => {
    for (const mission of ALL_MISSIONS) {
      const { perfect, good, weak, nothing } = mission.beatLines!
      for (const line of [perfect, good, weak, nothing]) {
        expect(line.length, `${mission.id}: "${line}"`).toBeLessThanOrEqual(80)
      }
    }
  })

  it('names a speaker the colour map knows', () => {
    // An unknown speaker still renders, but in the fallback cyan rather than
    // the character's own colour — which looks like a bug, not a decision.
    for (const mission of ALL_MISSIONS) {
      expect(getCharacterStyle(mission.beatLines!.speaker).badge, mission.id).not.toBe(
        'bg-cyan-700',
      )
    }
  })

  it("keeps the twins' joint speaker on Wren's colour", () => {
    // "Wren & Wesley" must match Wren first, so the badge stays orange.
    expect(getCharacterStyle('Wren & Wesley').badge).toBe('bg-orange-600')
  })
})
