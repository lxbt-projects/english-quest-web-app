import type { MissionProgress, MissionState } from './types'

/**
 * Missions open on a child's very first visit to the Hub. Two, deliberately:
 * a child should have a choice rather than one forced path.
 * See designs/references/navigation.md, "mission order, unlocks".
 */
export const INITIALLY_OPEN_MISSION_IDS = ['mission-1', 'mission-2']

export interface MissionRowInput {
  id: string
  /** Position in the fixed mission order. */
  index: number
}

export function isMissionDone(progress: MissionProgress | undefined): boolean {
  return Boolean(progress?.completedAt)
}

export function isMissionStarted(progress: MissionProgress | undefined): boolean {
  return Boolean(progress) && (progress!.completedSegments.length > 0 || progress!.resumeIndex > 0)
}

/**
 * A mission is unlocked when it is one of the initially open ones, or when
 * every mission before it in the fixed order is done.
 */
export function isMissionUnlocked(
  missionId: string,
  orderedMissionIds: string[],
  progressByMission: Record<string, MissionProgress>,
): boolean {
  if (INITIALLY_OPEN_MISSION_IDS.includes(missionId)) return true

  const index = orderedMissionIds.indexOf(missionId)
  if (index <= 0) return false

  return orderedMissionIds
    .slice(0, index)
    .every(earlierId => isMissionDone(progressByMission[earlierId]))
}

export function getMissionState(
  missionId: string,
  orderedMissionIds: string[],
  progressByMission: Record<string, MissionProgress>,
): MissionState {
  if (!isMissionUnlocked(missionId, orderedMissionIds, progressByMission)) return 'locked'

  const progress = progressByMission[missionId]
  if (isMissionDone(progress)) return 'done'
  if (isMissionStarted(progress)) return 'in-progress'
  return 'open'
}

/**
 * Gate for mission entry by any route, including ?mission=<id>.
 * A lock that can be walked around is not a lock
 * (rule/nav-gating-enforced-not-decorated).
 */
export function canEnterMission(
  missionId: string,
  orderedMissionIds: string[],
  progressByMission: Record<string, MissionProgress>,
): boolean {
  return isMissionUnlocked(missionId, orderedMissionIds, progressByMission)
}

/** Which Hub character state applies, given the shipped missions. */
export type GuideState =
  | 'nothing-started'
  | 'in-progress'
  | 'one-of-two-done'
  /** Both opening missions done, nothing past them started. */
  | 'opening-pair-done'
  /** A mission past the opening pair is done and a later one is waiting. */
  | 'mission-done'
  | 'everything-done'

/** The mission the child has started and not finished, if there is one. */
export function currentInProgressMission(
  orderedMissionIds: string[],
  progressByMission: Record<string, MissionProgress>,
): string | undefined {
  return orderedMissionIds.find(
    id => getMissionState(id, orderedMissionIds, progressByMission) === 'in-progress',
  )
}

/**
 * The furthest mission in the fixed order that is finished. This is what the
 * character column speaks about: the guide introduces whatever comes after it.
 */
export function latestDoneMission(
  orderedMissionIds: string[],
  progressByMission: Record<string, MissionProgress>,
): string | undefined {
  return [...orderedMissionIds]
    .reverse()
    .find(id => isMissionDone(progressByMission[id]))
}

/**
 * The column used to look only at Missions 1 and 2
 * (`INITIALLY_OPEN_MISSION_IDS`), so once both were done it kept Vivienne's
 * Mission 3 line forever — including after Missions 3, 4 and 5 were finished.
 * It now walks the whole order, so each finished mission hands over to the
 * guide who introduces the next one.
 */
export function getGuideState(
  orderedMissionIds: string[],
  progressByMission: Record<string, MissionProgress>,
): GuideState {
  const openingPair = orderedMissionIds.filter(id => INITIALLY_OPEN_MISSION_IDS.includes(id))
  const openingDone = openingPair.filter(id => isMissionDone(progressByMission[id])).length
  const openingPairComplete = openingPair.length > 0 && openingDone === openingPair.length

  // A mission in play outranks a finished one: finish what you started.
  if (currentInProgressMission(orderedMissionIds, progressByMission)) return 'in-progress'

  if (orderedMissionIds.every(id => isMissionDone(progressByMission[id]))) {
    return 'everything-done'
  }

  if (!openingPairComplete) {
    return openingDone > 0 ? 'one-of-two-done' : 'nothing-started'
  }

  // Past the opening pair: is anything beyond it finished?
  const latest = latestDoneMission(orderedMissionIds, progressByMission)
  const beyondOpeningPair =
    latest !== undefined && !INITIALLY_OPEN_MISSION_IDS.includes(latest)

  return beyondOpeningPair ? 'mission-done' : 'opening-pair-done'
}
