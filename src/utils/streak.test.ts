import { describe, it, expect } from 'vitest'
import { isMilestone, nextStreak, milestoneMessage } from './streak'

describe('nextStreak', () => {
  it('counts up on a correct answer', () => {
    expect(nextStreak(0, true)).toBe(1)
    expect(nextStreak(4, true)).toBe(5)
  })

  it('resets to zero on a wrong answer', () => {
    expect(nextStreak(9, false)).toBe(0)
    expect(nextStreak(0, false)).toBe(0)
  })
})

describe('isMilestone', () => {
  it('fires at 3, 5 and 10', () => {
    expect(isMilestone(3)).toBe(true)
    expect(isMilestone(5)).toBe(true)
    expect(isMilestone(10)).toBe(true)
  })

  it('does not fire in between', () => {
    for (const streak of [1, 2, 4, 6, 7, 8, 9, 11, 12, 13, 14]) {
      expect(isMilestone(streak), `streak ${streak}`).toBe(false)
    }
  })

  it('widens to every fifth answer after 10', () => {
    expect(isMilestone(15)).toBe(true)
    expect(isMilestone(20)).toBe(true)
    expect(isMilestone(25)).toBe(true)
  })

  it('never fires on a broken streak', () => {
    expect(isMilestone(0)).toBe(false)
    expect(isMilestone(nextStreak(5, false))).toBe(false)
  })
})

describe('milestoneMessage', () => {
  it('gives a line exactly when the streak earns one', () => {
    expect(milestoneMessage(3)).toBeTruthy()
    expect(milestoneMessage(4)).toBeNull()
    expect(milestoneMessage(0)).toBeNull()
  })

  it('names the streak length', () => {
    expect(milestoneMessage(3)).toContain('3')
    expect(milestoneMessage(10)).toContain('10')
    expect(milestoneMessage(20)).toContain('20')
  })

  it('keeps the wording from outrunning a short streak', () => {
    // Rule 1 of the tone ladder (PRD §9.10) applied to streaks: a superlative
    // needs a result behind it, and three right answers is not one.
    const early = milestoneMessage(3)!.toLowerCase()
    for (const word of ['perfect', 'brilliant', 'amazing', 'incredible']) {
      expect(early).not.toContain(word)
    }
  })
})

describe('a whole run of answers', () => {
  /** Plays a sequence and collects the streaks that raised an overlay. */
  function milestonesFor(answers: boolean[]): number[] {
    let streak = 0
    const fired: number[] = []
    for (const correct of answers) {
      streak = nextStreak(streak, correct)
      if (isMilestone(streak)) fired.push(streak)
    }
    return fired
  }

  it('fires once per threshold on the way up', () => {
    expect(milestonesFor(Array(10).fill(true))).toEqual([3, 5, 10])
  })

  it('has to climb again after a miss', () => {
    // Four right, one wrong, then four right: the second run reaches 4, not 5,
    // so only the first 3 fires again.
    expect(milestonesFor([true, true, true, true, false, true, true, true, true])).toEqual([3, 3])
  })

  it('fires nothing on a run of wrong answers', () => {
    expect(milestonesFor([false, false, false, false, false])).toEqual([])
  })
})
