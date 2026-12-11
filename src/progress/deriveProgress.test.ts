import { describe, it, expect } from 'vitest'
import { buildItemIndex, deriveProgress, deriveProfile } from './deriveProgress'
import type { Mission } from '../types/mission'
import type { Profile, TrackerEvent, TrackerEventName } from './types'

const kidA: Profile = { id: 'p1', name: 'Kid A', created: '2026-10-30T08:00:00.000Z' }

const mission = {
  id: 'mission-1',
  title: 'Mission 1',
  titleDe: 'Mission 1',
  complete: {
    stamp: '',
    stampDe: '',
    maxPoints: 3,
    bonusPoints: 2,
    learningSummary: [],
    nextMissionTeaser: { en: '', de: '' },
    scoreTableRows: [],
  },
  phases: [
    {
      id: 'phase-1',
      title: 'Pack A',
      segments: [
        { kind: 'story', text: 'A letter.' },
        {
          kind: 'exercise',
          exercise: {
            id: 'ex-1',
            label: 'Pack A — Flashcards',
            type: 'flashcard',
            category: 'vocab',
            instruction: '',
            instructionDe: '',
            maxPoints: 3,
            items: [
              { id: 'i1', prompt: 'letter', acceptedAnswers: ['Brief'], feedback: { correct: '', wrong: '' }, points: 1 },
              { id: 'i2', prompt: 'room', acceptedAnswers: ['Raum'], feedback: { correct: '', wrong: '' }, points: 1 },
              { id: 'i3', prompt: 'clue', acceptedAnswers: ['Hinweis'], feedback: { correct: '', wrong: '' }, points: 1, isBonus: true },
            ],
          },
        },
      ],
    },
  ],
} as unknown as Mission

const items = buildItemIndex([mission])

function event(partial: Partial<TrackerEvent> & { event: TrackerEventName }): TrackerEvent {
  return {
    timestamp: '2026-10-30T09:00:00.000Z',
    profileId: 'p1',
    profileName: 'Kid A',
    missionId: 'mission-1',
    phase: 'Pack A',
    segment: 0,
    item: '',
    answerGiven: '',
    correct: '',
    points: '',
    ...partial,
  }
}

const answer = (item: string, points: number) =>
  event({ event: 'answer', segment: 1, item, correct: points ? 'yes' : 'no', points })

describe('deriveProgress', () => {
  it('counts an exercise only once its segment is confirmed finished', () => {
    const partial = deriveProgress(kidA, [
      event({ event: 'start' }),
      event({ event: 'segment', segment: 0, points: 0 }),
      answer('i1', 1),
      answer('i2', 1),
    ], items).missions['mission-1']

    expect(partial.earnedPoints).toBe(0)
    expect(partial.results).toHaveLength(0)
    expect(partial.completedSegments).toEqual([0])
    expect(partial.resumeIndex).toBe(1)

    const finished = deriveProgress(kidA, [
      event({ event: 'start' }),
      event({ event: 'segment', segment: 0, points: 0 }),
      answer('i1', 1),
      answer('i2', 1),
      answer('i3', 1),
      event({ event: 'segment', segment: 1, points: 3 }),
    ], items).missions['mission-1']

    expect(finished.earnedPoints).toBe(2)
    expect(finished.bonusPoints).toBe(1)
    expect(finished.results).toHaveLength(3)
    expect(finished.resumeIndex).toBe(2)
  })

  it('throws away a half-played exercise when the child comes back', () => {
    const derived = deriveProgress(kidA, [
      event({ event: 'start' }),
      event({ event: 'segment', segment: 0, points: 0 }),
      answer('i1', 1),
      event({ event: 'resume', segment: 1 }),
      answer('i1', 0),
      answer('i2', 1),
      answer('i3', 1),
      event({ event: 'segment', segment: 1, points: 2 }),
    ], items).missions['mission-1']

    expect(derived.results.filter(r => r.itemId === 'i1')).toHaveLength(1)
    expect(derived.earnedPoints).toBe(1)
  })

  it('rebuilds what the score table needs from the item id alone', () => {
    const derived = deriveProgress(kidA, [
      answer('i1', 1),
      event({ event: 'segment', segment: 1, points: 1 }),
    ], items).missions['mission-1']

    expect(derived.results[0]).toMatchObject({
      exerciseId: 'ex-1',
      exerciseLabel: 'Pack A — Flashcards',
      category: 'vocab',
      maxPoints: 1,
      isBonus: false,
      givenAnswer: undefined,
      word: 'letter',
    })
  })

  it('keeps the best score when a finished mission is replayed', () => {
    const log = [
      event({ event: 'start' }),
      event({ event: 'segment', segment: 0, points: 0 }),
      answer('i1', 1),
      answer('i2', 1),
      answer('i3', 0),
      event({ event: 'segment', segment: 1, points: 2 }),
      event({ event: 'complete', timestamp: '2026-10-30T10:00:00.000Z', points: 2 }),
      event({ event: 'start', timestamp: '2026-10-31T09:00:00.000Z' }),
    ]
    const derived = deriveProgress(kidA, log, items).missions['mission-1']

    expect(derived.bestPoints).toBe(2)
    expect(derived.completedAt).toBe('2026-10-30T10:00:00.000Z')
    expect(derived.completedSegments).toEqual([])
    expect(derived.resumeIndex).toBe(0)
  })

  it('ignores answers to items that are no longer in the mission', () => {
    const derived = deriveProgress(kidA, [
      answer('removed-item', 1),
      event({ event: 'segment', segment: 1, points: 1 }),
    ], items).missions['mission-1']

    expect(derived.results).toHaveLength(0)
  })

  it('carries the child into the rebuilt file, so recovery restores identity too', () => {
    const rebuilt = deriveProgress(kidA, [event({ event: 'created', missionId: '' })], items)
    expect(rebuilt).toMatchObject({ version: 2, profile: kidA })
  })
})

describe('deriveProfile', () => {
  it('reads a child out of their log when the state file is gone', () => {
    expect(
      deriveProfile([event({ event: 'created', missionId: '', timestamp: kidA.created })], 'p1'),
    ).toEqual(kidA)
  })

  it('is nothing when the sheet is empty', () => {
    expect(deriveProfile([], 'p1')).toBeNull()
  })
})
