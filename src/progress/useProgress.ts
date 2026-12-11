import { useCallback, useEffect, useState } from 'react'
import type { MissionProgress, Profile, ProfileProgress, TrackerEvent } from './types'
import { normaliseProfileName } from './csv'
import type { ItemIndex } from './deriveProgress'
import {
  loadActiveProfileId,
  loadProfiles,
  loadProgress,
  record,
  saveActiveProfileId,
  saveProfiles,
} from './storage'

function nextProfileId(profiles: Profile[]): string {
  const used = profiles
    .map(p => Number.parseInt(p.id.replace(/^p/, ''), 10))
    .filter(n => Number.isFinite(n))
  return `p${(used.length ? Math.max(...used) : 0) + 1}`
}

export const EMPTY_MISSION_PROGRESS: MissionProgress = {
  resumeIndex: 0,
  completedSegments: [],
  results: [],
  earnedPoints: 0,
  bonusPoints: 0,
}

/** An event, plus the mission state it leaves behind. Written in one request. */
export type TrackInput = Omit<TrackerEvent, 'profileId' | 'profileName'>

/**
 * Profiles and their progress. A profile is a name, nothing more: no account,
 * no password, no server beyond the local tracker. See PRD §9.9.
 *
 * `items` carries the static facts about each exercise item. It is only needed
 * for the recovery path, where a lost state file is rebuilt from the log.
 */
export function useProgress(items: ItemIndex) {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [activeId, setActiveId] = useState<string | null>(null)
  const [progress, setProgress] = useState<ProfileProgress | null>(null)
  const [ready, setReady] = useState(false)

  // Load the child list once, then the active child's state file.
  useEffect(() => {
    let cancelled = false
    void (async () => {
      const loaded = await loadProfiles()
      if (cancelled) return
      setProfiles(loaded)

      const stored = loadActiveProfileId()
      const active = loaded.find(p => p.id === stored) ?? null
      setActiveId(active?.id ?? null)

      if (active) {
        const loadedProgress = await loadProgress(active, items)
        if (!cancelled) setProgress(loadedProgress)
      }
      if (!cancelled) setReady(true)
    })()
    return () => {
      cancelled = true
    }
    // `items` is built once from the static mission data.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const activeProfile = profiles.find(p => p.id === activeId) ?? null

  const selectProfile = useCallback(
    async (profileId: string) => {
      const profile = profiles.find(p => p.id === profileId)
      if (!profile) return
      setActiveId(profileId)
      saveActiveProfileId(profileId)
      setProgress(await loadProgress(profile, items))
    },
    [profiles, items],
  )

  /**
   * Returns the existing profile when the name matches one already saved, so a
   * retyped "kid a" never becomes a second child.
   */
  const addProfile = useCallback(
    async (rawName: string): Promise<Profile> => {
      const name = rawName.trim().replace(/\s+/g, ' ')
      const existing = profiles.find(
        p => normaliseProfileName(p.name) === normaliseProfileName(name),
      )
      if (existing) {
        await selectProfile(existing.id)
        return existing
      }

      const profile: Profile = {
        id: nextProfileId(profiles),
        name,
        created: new Date().toISOString(),
      }
      const state: ProfileProgress = { version: 2, profile, missions: {} }
      const next = [...profiles, profile]
      // Set every piece of state together: a render with the new profile in
      // the list but no active id would flash the returning-child picker.
      setActiveId(profile.id)
      saveActiveProfileId(profile.id)
      setProgress(state)
      setProfiles(next)
      // Awaited, so both of the child's files exist before the first mission
      // event can try to write to them.
      await record({
        profile,
        state,
        event: {
          timestamp: profile.created,
          profileId: profile.id,
          profileName: profile.name,
          missionId: '',
          phase: '',
          segment: 0,
          item: '',
          event: 'created',
          answerGiven: '',
          correct: '',
          points: '',
        },
      })
      await saveProfiles(next)
      return profile
    },
    [profiles, selectProfile],
  )

  const missionProgress = useCallback(
    (missionId: string): MissionProgress =>
      progress?.missions[missionId] ?? EMPTY_MISSION_PROGRESS,
    [progress],
  )

  /**
   * The only write path. An event, a mission's new state, or both — both go in
   * one request so a logged row cannot outlive the state it produced.
   */
  const save = useCallback(
    (event?: TrackInput, mission?: { id: string; progress: MissionProgress }) => {
      if (!activeProfile) return

      if (mission) {
        setProgress(current => ({
          version: 2,
          profile: activeProfile,
          missions: { ...(current?.missions ?? {}), [mission.id]: mission.progress },
        }))
      }

      void record({
        profile: activeProfile,
        mission,
        event: event
          ? { ...event, profileId: activeProfile.id, profileName: activeProfile.name }
          : undefined,
      })
    },
    [activeProfile],
  )

  /** Fire-and-forget row in the child's sheet. Never blocks the UI. */
  const track = useCallback((event: TrackInput) => save(event), [save])

  return {
    ready,
    profiles,
    activeProfile,
    progressByMission: progress?.missions ?? {},
    selectProfile,
    addProfile,
    missionProgress,
    save,
    track,
  }
}
