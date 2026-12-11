import type { Mission, AnswerResult } from '../types/mission'
import type { MissionProgress, Profile, ProfileProgress, TrackerEvent } from './types'

/**
 * Rebuilds a child's position and score by replaying their tracker sheet.
 *
 * The app does not do this during play — it reads the state file instead. This
 * is the recovery path: if a state file is lost or damaged, the log can
 * produce it again. That is what makes keeping the log worth the second file.
 *
 * The sheet's columns stay narrow because the parts that never change — which
 * exercise an item belongs to, what it is worth — are looked up in the mission
 * data the app already has, keyed by the item id in the sheet.
 *
 * See designs/references/navigation.md, "local mission tracker".
 */

interface ItemFacts {
  exerciseId: string
  exerciseLabel: string
  category: AnswerResult['category']
  maxPoints: number
  isBonus: boolean
  /** Vocabulary items only; feeds the missed-words list on the complete screen. */
  word?: string
}

export type ItemIndex = Map<string, ItemFacts>

function key(missionId: string, itemId: string): string {
  return `${missionId}:${itemId}`
}

/** Static facts about every exercise item, built once from the mission data. */
export function buildItemIndex(missions: Mission[]): ItemIndex {
  const index: ItemIndex = new Map()
  for (const mission of missions) {
    for (const phase of mission.phases) {
      for (const segment of phase.segments) {
        if (segment.kind !== 'exercise') continue
        const { exercise } = segment
        for (const item of exercise.items) {
          index.set(key(mission.id, item.id), {
            exerciseId: exercise.id,
            exerciseLabel: exercise.label,
            category: exercise.category,
            maxPoints: item.points,
            isBonus: item.isBonus ?? false,
            word:
              exercise.type === 'flashcard' || exercise.type === 'speed-round'
                ? item.prompt
                : undefined,
          })
        }
      }
    }
  }
  return index
}

function emptyMission(): MissionProgress {
  return { resumeIndex: 0, completedSegments: [], results: [], earnedPoints: 0, bonusPoints: 0 }
}

function totals(results: AnswerResult[]): { earnedPoints: number; bonusPoints: number } {
  let earnedPoints = 0
  let bonusPoints = 0
  for (const result of results) {
    if (result.isBonus) bonusPoints += result.earnedPoints
    else earnedPoints += result.earnedPoints
  }
  return { earnedPoints, bonusPoints }
}

/** Smallest segment index not yet finished: where the child picks up. */
function firstGap(completed: number[]): number {
  let index = 0
  const done = new Set(completed)
  while (done.has(index)) index += 1
  return index
}

export function deriveProgress(
  profile: Profile,
  events: TrackerEvent[],
  items: ItemIndex,
): ProfileProgress {
  const missions: Record<string, MissionProgress> = {}
  // Answers given but not yet confirmed by a `segment` row. An exercise left
  // half-finished never reaches one, so its answers are dropped on the next
  // start or resume — rule/state-an-exercise-scores-only-when-finished.
  const pending = new Map<string, Map<number, AnswerResult[]>>()

  const forMission = (missionId: string): MissionProgress => {
    missions[missionId] ??= emptyMission()
    return missions[missionId]
  }
  const pendingFor = (missionId: string): Map<number, AnswerResult[]> => {
    if (!pending.has(missionId)) pending.set(missionId, new Map())
    return pending.get(missionId) as Map<number, AnswerResult[]>
  }

  for (const event of events) {
    if (!event.missionId) continue
    const mission = forMission(event.missionId)
    const open = pendingFor(event.missionId)

    switch (event.event) {
      case 'start': {
        open.clear()
        // Opening a mission that already finished is a replay: the run starts
        // over, but the best score and the completion date survive it.
        if (mission.completedAt) {
          mission.completedSegments = []
          mission.results = []
          mission.earnedPoints = 0
          mission.bonusPoints = 0
        }
        break
      }

      case 'resume':
        open.clear()
        break

      case 'answer': {
        const facts = items.get(key(event.missionId, event.item))
        if (!facts) break
        const list = open.get(event.segment) ?? []
        list.push({
          itemId: event.item,
          exerciseId: facts.exerciseId,
          exerciseLabel: facts.exerciseLabel,
          category: facts.category,
          segmentIndex: event.segment,
          correct: event.correct === 'yes',
          maxPoints: facts.maxPoints,
          earnedPoints: typeof event.points === 'number' ? event.points : 0,
          isBonus: facts.isBonus,
          givenAnswer: event.answerGiven || undefined,
          word: facts.word,
        })
        open.set(event.segment, list)
        break
      }

      case 'segment': {
        if (!mission.completedSegments.includes(event.segment)) {
          mission.completedSegments = [...mission.completedSegments, event.segment].sort(
            (a, b) => a - b,
          )
        }
        // A replayed segment replaces its earlier answers rather than adding to them.
        const confirmed = open.get(event.segment) ?? []
        mission.results = [
          ...mission.results.filter(r => r.segmentIndex !== event.segment),
          ...confirmed,
        ]
        open.delete(event.segment)
        Object.assign(mission, totals(mission.results))
        break
      }

      case 'complete': {
        mission.completedAt = event.timestamp || new Date().toISOString()
        mission.bestPoints = Math.max(mission.bestPoints ?? 0, mission.earnedPoints)
        break
      }

      default:
        break
    }

    mission.resumeIndex = firstGap(mission.completedSegments)
  }

  return { version: 2, profile, missions }
}

/**
 * A child read out of their log, for the case where the state file is gone.
 * Only the recovery path uses this: normally the profile is read from the
 * state file, which is where it lives.
 */
export function deriveProfile(events: TrackerEvent[], fallbackId: string): Profile | null {
  if (events.length === 0) return null
  const named = [...events].reverse().find(e => e.profileName)
  return {
    id: events[0].profileId || fallbackId,
    name: named?.profileName ?? fallbackId,
    created: events[0].timestamp || new Date().toISOString(),
  }
}
