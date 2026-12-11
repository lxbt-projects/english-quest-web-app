// ─── Profiles & progress ──────────────────────────────────────────────────────
//
// A child is identified by a profile name only — no account, no password.
// The display name is never the key: every profile carries a stable `id` so a
// later rename is a label change, not orphaned history.
// See designs/references/navigation.md, "local mission tracker".

export interface Profile {
  /** Stable key, e.g. "p1". Never changes, even if `name` is corrected. */
  id: string
  /** What the child typed and what the UI shows. */
  name: string
  /** ISO date the profile was created. */
  created: string
}

/** One of the four mission states shown on the Hub. */
export type MissionState = 'open' | 'in-progress' | 'done' | 'locked'

import type { AnswerResult } from '../types/mission'

export interface MissionProgress {
  /**
   * Flat segment index the child resumes at: the first segment that is not
   * fully completed. See rule/state-resume-at-start-of-current-segment.
   */
  resumeIndex: number
  /** Flat indices of segments finished in full. */
  completedSegments: number[]
  /**
   * Answers from completed segments only. Kept so the score table and CSV
   * export are still right when a child finishes a mission across two visits.
   */
  results: AnswerResult[]
  /** Points from fully completed exercises only. Partial exercises score 0. */
  earnedPoints: number
  bonusPoints: number
  /** Set once the mission reached its complete screen. */
  completedAt?: string
  /** Best earned total across runs, kept when a done mission is replayed. */
  bestPoints?: number
}

/**
 * One child's file: `results/profiles/<id>-<name>.json`.
 *
 * This is what drives the app — the Hub's mission states, locks, scores and
 * resume positions are read straight out of it. The CSV sheet beside it is an
 * append-only log that the app writes and never reads; see `storage.ts`.
 *
 * Shaped as the body a server would return once sign-up exists, so moving to a
 * real backend is a change of address rather than a change of model.
 */
export interface ProfileProgress {
  version: 2
  /** Who this child is. Becomes the account record later. */
  profile: Profile
  missions: Record<string, MissionProgress>
}

/**
 * Event appended to the child's sheet. One row per event, and the sheet is the
 * only thing stored — see `csv.ts` and `deriveProgress.ts`.
 *
 *  - `created`  a profile was made; the row that brings the file into being
 *  - `start`    a mission was opened for the first time
 *  - `resume`   a mission in progress was reopened
 *  - `answer`   one item answered
 *  - `segment`  one segment finished in full; what makes its answers count
 *  - `back`     the child stepped back into read-only review
 *  - `complete` the mission reached its complete screen
 */
export type TrackerEventName =
  | 'created'
  | 'start'
  | 'resume'
  | 'answer'
  | 'segment'
  | 'back'
  | 'complete'

export interface TrackerEvent {
  /** ISO timestamp, filled in by the tracker if absent. */
  timestamp?: string
  profileId: string
  profileName: string
  missionId: string
  phase: string
  segment: number
  item: string
  event: TrackerEventName
  answerGiven: string
  correct: '' | 'yes' | 'no'
  points: number | ''
}
