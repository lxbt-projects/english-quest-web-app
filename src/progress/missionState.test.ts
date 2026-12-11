import { describe, it, expect } from 'vitest'
import {
  getMissionState,
  getGuideState,
  latestDoneMission,
  canEnterMission,
  isMissionUnlocked,
} from './missionState'
import type { MissionProgress } from './types'

const ORDER = ['mission-1', 'mission-2', 'mission-3', 'mission-4', 'mission-5', 'mission-6']

const done = (): MissionProgress => ({
  resumeIndex: 0,
  completedSegments: [0, 1, 2],
  results: [],
  earnedPoints: 120,
  bonusPoints: 3,
  completedAt: '2026-10-30T10:00:00.000Z',
})

const started = (): MissionProgress => ({
  resumeIndex: 3,
  completedSegments: [0, 1, 2],
  results: [],
  earnedPoints: 20,
  bonusPoints: 0,
})

describe('unlocking', () => {
  it('opens missions 1 and 2 on a fresh profile', () => {
    expect(getMissionState('mission-1', ORDER, {})).toBe('open')
    expect(getMissionState('mission-2', ORDER, {})).toBe('open')
  })

  it('locks mission 3 until both 1 and 2 are done', () => {
    expect(getMissionState('mission-3', ORDER, {})).toBe('locked')
    expect(getMissionState('mission-3', ORDER, { 'mission-1': done() })).toBe('locked')
    expect(
      getMissionState('mission-3', ORDER, { 'mission-1': done(), 'mission-2': done() }),
    ).toBe('open')
  })

  it('opens mission 4 only after mission 3 is done', () => {
    const afterTwo = { 'mission-1': done(), 'mission-2': done() }
    expect(getMissionState('mission-4', ORDER, afterTwo)).toBe('locked')
    expect(
      getMissionState('mission-4', ORDER, { ...afterTwo, 'mission-3': done() }),
    ).toBe('open')
  })

  it('opens missions 5 and 6 only when every earlier mission is done', () => {
    const afterThree = { 'mission-1': done(), 'mission-2': done(), 'mission-3': done() }
    expect(getMissionState('mission-5', ORDER, afterThree)).toBe('locked')
    expect(getMissionState('mission-6', ORDER, afterThree)).toBe('locked')

    const afterFour = { ...afterThree, 'mission-4': done() }
    expect(getMissionState('mission-5', ORDER, afterFour)).toBe('open')
    expect(getMissionState('mission-6', ORDER, afterFour)).toBe('locked')

    expect(getMissionState('mission-6', ORDER, { ...afterFour, 'mission-5': done() })).toBe('open')
  })

  it('does not count an in-progress mission as done', () => {
    const progress = { 'mission-1': done(), 'mission-2': started() }
    expect(isMissionUnlocked('mission-3', ORDER, progress)).toBe(false)
    expect(getMissionState('mission-2', ORDER, progress)).toBe('in-progress')
  })

  it('blocks entry to a locked mission by any route', () => {
    expect(canEnterMission('mission-4', ORDER, {})).toBe(false)
    expect(canEnterMission('mission-1', ORDER, {})).toBe(true)
  })

  it('keeps a done mission replayable', () => {
    expect(getMissionState('mission-1', ORDER, { 'mission-1': done() })).toBe('done')
  })
})

describe('hub character state', () => {
  it('starts with nothing started', () => {
    expect(getGuideState(ORDER, {})).toBe('nothing-started')
  })

  it('reports an in-progress mission before a finished one', () => {
    expect(getGuideState(ORDER, { 'mission-1': done(), 'mission-2': started() })).toBe('in-progress')
  })

  it('reports one of two done', () => {
    expect(getGuideState(ORDER, { 'mission-1': done() })).toBe('one-of-two-done')
  })

  it('hands over once both open missions are done', () => {
    expect(getGuideState(ORDER, { 'mission-1': done(), 'mission-2': done() })).toBe(
      'opening-pair-done',
    )
  })

  // The column used to stop at the opening pair, so a child who finished
  // Mission 3 still saw Vivienne announcing Mission 3.
  it('follows the ladder past the opening pair', () => {
    const afterTwo = { 'mission-1': done(), 'mission-2': done() }

    expect(getGuideState(ORDER, { ...afterTwo, 'mission-3': done() })).toBe('mission-done')
    expect(latestDoneMission(ORDER, { ...afterTwo, 'mission-3': done() })).toBe('mission-3')

    const afterFour = { ...afterTwo, 'mission-3': done(), 'mission-4': done() }
    expect(getGuideState(ORDER, afterFour)).toBe('mission-done')
    expect(latestDoneMission(ORDER, afterFour)).toBe('mission-4')

    const afterFive = { ...afterFour, 'mission-5': done() }
    expect(getGuideState(ORDER, afterFive)).toBe('mission-done')
    expect(latestDoneMission(ORDER, afterFive)).toBe('mission-5')
  })

  it('reports everything done only when every mission is finished', () => {
    const allButLast = {
      'mission-1': done(),
      'mission-2': done(),
      'mission-3': done(),
      'mission-4': done(),
      'mission-5': done(),
    }
    expect(getGuideState(ORDER, allButLast)).toBe('mission-done')
    expect(getGuideState(ORDER, { ...allButLast, 'mission-6': done() })).toBe('everything-done')
  })

  it('puts a mission in play ahead of a finished one', () => {
    const progress = {
      'mission-1': done(),
      'mission-2': done(),
      'mission-3': done(),
      'mission-4': started(),
    }
    expect(getGuideState(ORDER, progress)).toBe('in-progress')
  })
})
