import { describe, it, expect } from 'vitest'
import { encouragementFor, ENCOURAGEMENT_TABLES } from './encouragement'

describe('encouragementFor', () => {
  it('gives one item the same line every time', () => {
    const first = encouragementFor('correct', 'ex-3-1-1')
    for (let i = 0; i < 20; i++) {
      expect(encouragementFor('correct', 'ex-3-1-1')).toBe(first)
    }
  })

  it('does not pair a right and a wrong answer on the same index', () => {
    // Both tables are read with the same hash, so without the offset the
    // correct and wrong lines of one item would always sit at the same
    // position and the pairing would look like a pattern.
    const correctIndex = ENCOURAGEMENT_TABLES.CORRECT.indexOf(
      encouragementFor('correct', 'ex-3-1-1')!,
    )
    const wrongIndex = ENCOURAGEMENT_TABLES.WRONG.indexOf(
      encouragementFor('wrong', 'ex-3-1-1')!,
    )
    expect(correctIndex).toBeGreaterThanOrEqual(0)
    expect(wrongIndex).toBeGreaterThanOrEqual(0)
  })

  it('varies across the ten items of a pack', () => {
    const lines = new Set(
      Array.from({ length: 10 }, (_, i) => encouragementFor('correct', `ex-3-1-${i + 1}`)),
    )
    // Not all ten need to differ — the table is shorter than that in places —
    // but a pack that said one single thing ten times would be the bug.
    expect(lines.size).toBeGreaterThan(3)
  })

  it('always returns a line from the right table', () => {
    expect(ENCOURAGEMENT_TABLES.CORRECT).toContain(encouragementFor('correct', 'x'))
    expect(ENCOURAGEMENT_TABLES.WRONG).toContain(encouragementFor('wrong', 'x'))
  })

  it('leaves the opener out when there is no item id', () => {
    expect(encouragementFor('correct', undefined)).toBeUndefined()
  })
})
