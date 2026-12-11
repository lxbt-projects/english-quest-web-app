import { describe, it, expect } from 'vitest'
import type { AnswerResult, Mission } from '../types/mission'
import {
  dedupeByItem,
  earnedForRow,
  groupByExerciseLabel,
  matchesScoreRow,
  missedWords,
  buildExerciseIndex,
  tallyByType,
  tallyByTheme,
} from './aggregate'

function answer(over: Partial<AnswerResult> = {}): AnswerResult {
  return {
    itemId: 'ex-1-1-1',
    exerciseId: 'ex-1-1',
    exerciseLabel: 'Pack A — Flashcards',
    category: 'vocab',
    segmentIndex: 0,
    correct: true,
    maxPoints: 1,
    earnedPoints: 1,
    isBonus: false,
    ...over,
  }
}

describe('dedupeByItem', () => {
  it('keeps the first attempt by default', () => {
    const results = [
      answer({ itemId: 'a', earnedPoints: 0, correct: false }),
      answer({ itemId: 'a', earnedPoints: 1, correct: true }),
    ]
    expect(dedupeByItem(results)).toEqual([results[0]])
  })

  it('keeps the newest attempt when asked', () => {
    const results = [
      answer({ itemId: 'a', earnedPoints: 0, correct: false }),
      answer({ itemId: 'a', earnedPoints: 1, correct: true }),
    ]
    expect(dedupeByItem(results, 'last')).toEqual([results[1]])
  })

  it('leaves distinct items alone', () => {
    const results = [answer({ itemId: 'a' }), answer({ itemId: 'b' })]
    expect(dedupeByItem(results)).toHaveLength(2)
  })
})

describe('matchesScoreRow', () => {
  it('matches an exact label', () => {
    expect(matchesScoreRow(answer(), { label: 'Pack A — Flashcards', maxPoints: 10 })).toBe(true)
  })

  it('matches a grouped sub-exercise', () => {
    const result = answer({ exerciseLabel: 'Final Challenge — Grammar mix' })
    expect(matchesScoreRow(result, { label: 'Final Challenge', maxPoints: 20 })).toBe(true)
  })

  it('does not match a different exercise that merely starts the same way', () => {
    const result = answer({ exerciseLabel: 'Pack AB — Flashcards' })
    expect(matchesScoreRow(result, { label: 'Pack A', maxPoints: 10 })).toBe(false)
  })

  it('keeps bonus answers off regular rows and vice versa', () => {
    const bonus = answer({ exerciseLabel: 'Final Challenge — Bonus', isBonus: true })
    expect(matchesScoreRow(bonus, { label: 'Final Challenge', maxPoints: 20 })).toBe(false)
    expect(
      matchesScoreRow(bonus, { label: 'Final Challenge — Bonus question', maxPoints: 3, isBonus: true }),
    ).toBe(true)
    expect(
      matchesScoreRow(answer(), { label: 'Pack A — Bonus question', maxPoints: 3, isBonus: true }),
    ).toBe(false)
  })
})

describe('earnedForRow', () => {
  it('does not let a retest inflate the score', () => {
    const results = [
      answer({ itemId: 'a', correct: false, earnedPoints: 0 }),
      answer({ itemId: 'a', correct: true, earnedPoints: 1 }),
      answer({ itemId: 'b', correct: true, earnedPoints: 1 }),
    ]
    expect(earnedForRow(results, { label: 'Pack A — Flashcards', maxPoints: 10 })).toBe(1)
  })
})

describe('missedWords', () => {
  it('lists a word answered wrong once, even if a retest got it right', () => {
    const results = [
      answer({ itemId: 'a', word: 'window', correct: false, earnedPoints: 0 }),
      answer({ itemId: 'a', word: 'window', correct: true, earnedPoints: 1 }),
    ]
    expect(missedWords(results).map(r => r.word)).toEqual(['window'])
  })

  it('lists a word got right first and wrong on the retest', () => {
    const results = [
      answer({ itemId: 'a', word: 'window', correct: true }),
      answer({ itemId: 'a', word: 'window', correct: false, earnedPoints: 0 }),
    ]
    expect(missedWords(results).map(r => r.word)).toEqual(['window'])
  })

  it('ignores grammar items and words answered right', () => {
    const results = [
      answer({ itemId: 'a', word: 'window', correct: true }),
      answer({ itemId: 'b', category: 'grammar', correct: false, earnedPoints: 0 }),
    ]
    expect(missedWords(results)).toEqual([])
  })
})

describe('groupByExerciseLabel', () => {
  it('groups by label with one row per item', () => {
    const results = [
      answer({ itemId: 'a' }),
      answer({ itemId: 'a' }),
      answer({ itemId: 'b', exerciseLabel: 'Pack B — Flashcards' }),
    ]
    const grouped = groupByExerciseLabel(results)
    expect(grouped.get('Pack A — Flashcards')).toHaveLength(1)
    expect(grouped.get('Pack B — Flashcards')).toHaveLength(1)
  })
})

describe('tallyByType', () => {
  const mission = {
    id: 'mission-1',
    phases: [
      {
        segments: [
          { kind: 'exercise', exercise: { id: 'ex-1-1', type: 'flashcard', theme: 'Night & Mystery' } },
          { kind: 'exercise', exercise: { id: 'ex-1-2', type: 'fill-gap', theme: 'Night & Mystery' } },
          { kind: 'exercise', exercise: { id: 'ex-1-3', type: 'sentence-builder' } },
          { kind: 'story' },
        ],
      },
    ],
  } as unknown as Mission

  it('splits answers by the kind of exercise they came from', () => {
    const types = buildExerciseIndex([mission])
    const results = [
      answer({ itemId: 'a', exerciseId: 'ex-1-1', correct: true }),
      answer({ itemId: 'b', exerciseId: 'ex-1-1', correct: false, earnedPoints: 0 }),
      answer({ itemId: 'c', exerciseId: 'ex-1-2', correct: true, maxPoints: 3, earnedPoints: 3 }),
    ]
    const tallies = tallyByType(results, 'mission-1', types)
    expect(tallies).toEqual([
      { key: 'flashcard', answered: 2, correct: 1, earned: 1, possible: 2 },
      { key: 'fill-gap', answered: 1, correct: 1, earned: 3, possible: 3 },
    ])
  })

  it('counts the newest attempt, because the question is what the child knows now', () => {
    const types = buildExerciseIndex([mission])
    const results = [
      answer({ itemId: 'a', exerciseId: 'ex-1-1', correct: false, earnedPoints: 0 }),
      answer({ itemId: 'a', exerciseId: 'ex-1-1', correct: true, earnedPoints: 1 }),
    ]
    expect(tallyByType(results, 'mission-1', types)).toEqual([
      { key: 'flashcard', answered: 1, correct: 1, earned: 1, possible: 1 },
    ])
  })

  it('ignores a mission the answers do not belong to', () => {
    const types = buildExerciseIndex([mission])
    expect(tallyByType([answer({ exerciseId: 'ex-1-1' })], 'mission-2', types)).toEqual([])
  })
})

describe('tallyByTheme', () => {
  const mission = {
    id: 'mission-1',
    phases: [
      {
        segments: [
          { kind: 'exercise', exercise: { id: 'ex-1-1', type: 'flashcard', theme: 'Night & Mystery' } },
          { kind: 'exercise', exercise: { id: 'ex-1-2', type: 'fill-gap', theme: 'Night & Mystery' } },
          { kind: 'exercise', exercise: { id: 'ex-1-3', type: 'sentence-builder', theme: 'Word order' } },
          { kind: 'exercise', exercise: { id: 'ex-1-4', type: 'flashcard' } },
        ],
      },
    ],
  } as unknown as Mission

  it('merges two exercises that share a theme', () => {
    const exercises = buildExerciseIndex([mission])
    const results = [
      answer({ itemId: 'a', exerciseId: 'ex-1-1', correct: true }),
      answer({ itemId: 'b', exerciseId: 'ex-1-2', correct: false, maxPoints: 3, earnedPoints: 0 }),
      answer({ itemId: 'c', exerciseId: 'ex-1-3', correct: true, maxPoints: 2, earnedPoints: 2 }),
    ]
    expect(tallyByTheme(results, 'mission-1', exercises)).toEqual([
      { key: 'Night & Mystery', answered: 2, correct: 1, earned: 1, possible: 4 },
      { key: 'Word order', answered: 1, correct: 1, earned: 2, possible: 2 },
    ])
  })

  it('leaves out an exercise with no theme rather than inventing an "other" row', () => {
    const exercises = buildExerciseIndex([mission])
    const results = [answer({ itemId: 'd', exerciseId: 'ex-1-4', correct: true })]
    expect(tallyByTheme(results, 'mission-1', exercises)).toEqual([])
  })
})
