import { beforeAll, describe, expect, it } from 'vitest'
import type { MissionProgress, Profile } from './types'

/**
 * These two tests stand for a bug that shipped past the type check, the unit
 * tests and a production build, and was only caught by playing the exported
 * app: with no dev-server tracker, a child could finish a mission and find
 * their progress gone on reload.
 *
 * Both halves are exercised here because either one alone loses the data.
 */

/** A localStorage that behaves like the browser's, backed by a Map. */
class MemoryStorage {
  private store = new Map<string, string>()
  getItem(key: string): string | null {
    return this.store.get(key) ?? null
  }
  setItem(key: string, value: string): void {
    this.store.set(key, String(value))
  }
  removeItem(key: string): void {
    this.store.delete(key)
  }
}

const storage = new MemoryStorage()

let record: typeof import('./storage').record
let getBackend: typeof import('./storage').getBackend

beforeAll(async () => {
  // A Vite dev server with no tracker plugin answers an unknown GET with the
  // SPA fallback: index.html, status 200. That is the exact response that used
  // to be mistaken for a live tracker.
  Object.assign(globalThis, {
    window: { localStorage: storage },
    fetch: async () =>
      new Response('<!doctype html><html></html>', {
        status: 200,
        headers: { 'Content-Type': 'text/html' },
      }),
  })
  const mod = await import('./storage')
  record = mod.record
  getBackend = mod.getBackend
})

const profile: Profile = { id: 'p1', name: 'Kid A', created: '2026-01-01T00:00:00.000Z' }

const missionProgress = (earnedPoints: number, segments: number[]): MissionProgress =>
  ({
    earnedPoints,
    bonusPoints: 0,
    completedSegments: segments,
    resumeIndex: segments.length,
    results: [],
  }) as MissionProgress

describe('storage backend probe', () => {
  it('does not mistake the SPA fallback for a tracker', async () => {
    // A 200 is not enough: only the tracker's own JSON body counts.
    expect(await getBackend()).toBe('local')
  })
})

describe('record() against localStorage', () => {
  it('merges a mission block instead of dropping it', async () => {
    await record({ profile, mission: { id: 'mission-1', progress: missionProgress(9, [0, 1, 2]) } })

    const saved = JSON.parse(storage.getItem('eq.progress.p1') ?? 'null')
    expect(saved?.missions?.['mission-1']?.earnedPoints).toBe(9)
    expect(saved?.missions?.['mission-1']?.completedSegments).toEqual([0, 1, 2])
  })

  it('keeps other missions when one of them is written', async () => {
    await record({ profile, mission: { id: 'mission-2', progress: missionProgress(4, [0]) } })

    const saved = JSON.parse(storage.getItem('eq.progress.p1') ?? 'null')
    expect(Object.keys(saved.missions).sort()).toEqual(['mission-1', 'mission-2'])
    expect(saved.missions['mission-1'].earnedPoints).toBe(9)
    expect(saved.missions['mission-2'].earnedPoints).toBe(4)
  })
})
