import { useReducer, useCallback, useMemo } from 'react'
import type {
  AnswerResult,
  Mission,
  PhaseSegment,
  Exercise,
  ExerciseItem,
} from '../types/mission'
import { isMilestone, nextStreak } from '../utils/streak'
import { buildPhaseBeat } from '../utils/phaseBeat'

export type { AnswerResult }

// ─── Flat segment addressing ──────────────────────────────────────────────────
//
// Phases hold segments, but navigation (forward, back, resume) is simpler over
// one flat list. `flatIndex` is the position in that list and is what gets
// saved as the resume point.

export interface FlatPosition {
  phaseIndex: number
  segmentIndex: number
}

export function flattenSegments(mission: Mission): FlatPosition[] {
  const positions: FlatPosition[] = []
  mission.phases.forEach((phase, phaseIndex) => {
    phase.segments.forEach((_, segmentIndex) => positions.push({ phaseIndex, segmentIndex }))
  })
  return positions
}

export function segmentAt(mission: Mission, flat: number): PhaseSegment | null {
  const positions = flattenSegments(mission)
  const position = positions[flat]
  if (!position) return null
  return mission.phases[position.phaseIndex].segments[position.segmentIndex]
}

/**
 * Whether moving from one flat segment index to another leaves a phase behind,
 * and which phase that was (PRD §19 rank 2).
 *
 * Returns null when both indices sit in the same phase, so an ordinary step
 * from one segment to the next inside a phase raises no beat. Lives here
 * because this module owns flat addressing; the card itself is in
 * `utils/phaseBeat.ts`.
 */
/** Whether this segment has at least one answer, so Back has something to show. */
function hasAnswersFor(results: AnswerResult[], flatIndex: number): boolean {
  return results.some(result => result.segmentIndex === flatIndex)
}

export function phaseLeftBehind(
  mission: Mission,
  fromFlat: number,
  toFlat: number,
): number | null {
  const positions = flattenSegments(mission)
  const from = positions[fromFlat]
  const to = positions[toFlat]
  if (!from || !to) return null
  return to.phaseIndex > from.phaseIndex ? from.phaseIndex : null
}

/**
 * The phase whose card should come up on this step, or null for no card.
 *
 * A phase that scored nothing gets no card (5 Dec 2026). Mission 2's
 * cold open is two story screens, and a card reading "no points here" was a
 * click between the opening and the first exercise that said nothing a child
 * needed. Only a phase with points to report earns the interruption.
 */
export function beatPhaseToShow(
  mission: Mission,
  fromFlat: number,
  toFlat: number,
  results: AnswerResult[],
): number | null {
  const phaseIndex = phaseLeftBehind(mission, fromFlat, toFlat)
  if (phaseIndex === null) return null
  const beat = buildPhaseBeat(mission, phaseIndex, results)
  return beat && beat.possible > 0 ? phaseIndex : null
}

// ─── Saved state handed back in on resume ─────────────────────────────────────

export interface MissionResumeState {
  /** First segment that is not fully completed. */
  resumeIndex: number
  completedSegments: number[]
  /** Results from completed exercises only — partial exercises score nothing. */
  results: AnswerResult[]
}

// ─── State ────────────────────────────────────────────────────────────────────

interface FlowState {
  /** Live position: where the child is actually playing. */
  flatIndex: number
  itemIndex: number
  /**
   * The working item list for the current exercise.
   * Starts as a copy of exercise.items; missed flashcard words are appended
   * once for a retest round.
   */
  activeItems: ExerciseItem[]
  retestAppended: boolean
  results: AnswerResult[]
  /** Flat indices finished in full. An exercise counts only when every item is answered. */
  completedSegments: number[]
  /**
   * Position being re-read in read-only review, or null when playing.
   * Review never changes the score: see rule/state-back-is-read-only.
   */
  reviewIndex: number | null
  isMissionComplete: boolean
  /**
   * Correct answers in a row (PRD FR-9.6.3). Starts at 0 on resume rather than
   * carrying over: the committed results of an earlier session would otherwise
   * fire a milestone on the first answer after a break, for a run the child
   * does not remember making.
   */
  streak: number
  /**
   * Set for one render when an answer crossed a milestone, and cleared when the
   * overlay has shown. Holding the streak length rather than a boolean keeps
   * the message out of the reducer.
   */
  milestone: number | null
  /**
   * The phase that was just left behind, while its beat card is up. Pure UI
   * pause: `flatIndex` has already advanced, so a reload during the beat
   * resumes at the next segment, not back at the phase.
   */
  pendingBeatPhase: number | null
}

type FlowAction =
  | { type: 'APPEND_RETEST'; items: ExerciseItem[] }
  | { type: 'RECORD'; result: AnswerResult; correct: boolean }
  | { type: 'ADVANCE_SEGMENT'; mission: Mission }
  | { type: 'CLEAR_MILESTONE' }
  | { type: 'DISMISS_BEAT' }
  | { type: 'REVIEW_BACK' }
  | { type: 'REVIEW_FORWARD' }
  | { type: 'REVIEW_EXIT' }

function initialActiveItems(segment: PhaseSegment | null): ExerciseItem[] {
  return segment && segment.kind === 'exercise' ? [...segment.exercise.items] : []
}

function withCompleted(completed: number[], flatIndex: number): number[] {
  return completed.includes(flatIndex) ? completed : [...completed, flatIndex]
}

function reducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'APPEND_RETEST':
      return {
        ...state,
        activeItems: [...state.activeItems, ...action.items],
        retestAppended: true,
      }

    case 'RECORD': {
      const streak = nextStreak(state.streak, action.correct)
      return {
        ...state,
        results: [...state.results, action.result],
        itemIndex: state.itemIndex + 1,
        streak,
        // A broken streak says nothing: reset the counter, raise no overlay.
        milestone: isMilestone(streak) ? streak : null,
      }
    }

    case 'ADVANCE_SEGMENT': {
      const total = flattenSegments(action.mission).length
      const completedSegments = withCompleted(state.completedSegments, state.flatIndex)
      const nextFlat = state.flatIndex + 1

      if (nextFlat >= total) {
        // No beat before the completion screen — that screen is the beat.
        return { ...state, completedSegments, isMissionComplete: true, milestone: null }
      }
      return {
        ...state,
        completedSegments,
        flatIndex: nextFlat,
        itemIndex: 0,
        activeItems: initialActiveItems(segmentAt(action.mission, nextFlat)),
        retestAppended: false,
        pendingBeatPhase: beatPhaseToShow(action.mission, state.flatIndex, nextFlat, state.results),
      }
    }

    case 'CLEAR_MILESTONE':
      return state.milestone === null ? state : { ...state, milestone: null }

    case 'DISMISS_BEAT':
      return state.pendingBeatPhase === null ? state : { ...state, pendingBeatPhase: null }

    // ── Read-only review ──────────────────────────────────────────────────────
    case 'REVIEW_BACK': {
      if (state.reviewIndex !== null) {
        return state.reviewIndex === 0 ? state : { ...state, reviewIndex: state.reviewIndex - 1 }
      }
      // The question just answered belongs to what Back shows. Stepping
      // straight to the previous screen hid the answer the child gave seconds
      // ago, and the screen before often looks much like this one, so it read
      // as the current exercise with an answer missing. An exercise with
      // nothing answered yet has nothing to look back at, so Back leaves it.
      if (hasAnswersFor(state.results, state.flatIndex)) {
        return { ...state, reviewIndex: state.flatIndex }
      }
      return state.flatIndex === 0 ? state : { ...state, reviewIndex: state.flatIndex - 1 }
    }

    case 'REVIEW_FORWARD': {
      if (state.reviewIndex === null) return state
      const next = state.reviewIndex + 1
      // Stepping forward onto the live position means play resumes.
      return { ...state, reviewIndex: next >= state.flatIndex ? null : next }
    }

    case 'REVIEW_EXIT':
      return { ...state, reviewIndex: null }

    default:
      return state
  }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useMissionFlow(mission: Mission, resume?: MissionResumeState) {
  const startIndex = resume?.resumeIndex ?? 0

  const [state, dispatch] = useReducer(reducer, {
    flatIndex: startIndex,
    itemIndex: 0,
    activeItems: initialActiveItems(segmentAt(mission, startIndex)),
    retestAppended: false,
    results: resume?.results ?? [],
    completedSegments: resume?.completedSegments ?? [],
    reviewIndex: null,
    isMissionComplete: false,
    streak: 0,
    milestone: null,
    pendingBeatPhase: null,
  })

  const positions = useMemo(() => flattenSegments(mission), [mission])
  const livePosition = positions[state.flatIndex] ?? positions[positions.length - 1]

  const currentPhase = mission.phases[livePosition.phaseIndex]
  const currentSegment = currentPhase.segments[livePosition.segmentIndex]

  const currentExercise: Exercise | null =
    currentSegment.kind === 'exercise' ? currentSegment.exercise : null

  const currentItem: ExerciseItem | null =
    currentExercise && state.itemIndex < state.activeItems.length
      ? state.activeItems[state.itemIndex]
      : null

  // ── Forward navigation ─────────────────────────────────────────────────────

  const advanceSegment = useCallback(() => {
    dispatch({ type: 'ADVANCE_SEGMENT', mission })
  }, [mission])

  const submitAnswer = useCallback(
    (correct: boolean, givenAnswer?: string) => {
      if (!currentItem || !currentExercise) return

      const result: AnswerResult = {
        itemId: currentItem.id,
        exerciseId: currentExercise.id,
        exerciseLabel: currentExercise.label,
        category: currentExercise.category,
        segmentIndex: state.flatIndex,
        correct,
        maxPoints: currentItem.points,
        earnedPoints: correct ? currentItem.points : 0,
        isBonus: currentItem.isBonus ?? false,
        givenAnswer,
        word:
          currentExercise.type === 'flashcard' || currentExercise.type === 'speed-round'
            ? currentItem.prompt
            : undefined,
      }

      dispatch({ type: 'RECORD', result, correct })

      const allItemsDone = state.itemIndex + 1 >= state.activeItems.length
      if (!allItemsDone) return

      if (!state.retestAppended && currentExercise.type === 'flashcard') {
        const missedIds = new Set(
          [...state.results, result]
            .filter(r => r.exerciseId === currentExercise.id && !r.correct)
            .map(r => r.itemId),
        )
        const retestItems = currentExercise.items.filter(item => missedIds.has(item.id))
        if (retestItems.length > 0) {
          dispatch({ type: 'APPEND_RETEST', items: retestItems })
          return
        }
      }
      dispatch({ type: 'ADVANCE_SEGMENT', mission })
    },
    [
      currentItem,
      currentExercise,
      state.itemIndex,
      state.activeItems.length,
      state.retestAppended,
      state.results,
      state.flatIndex,
      mission,
    ],
  )

  // ── Backward navigation: read-only ─────────────────────────────────────────

  const canGoBack =
    state.reviewIndex !== null
      ? state.reviewIndex > 0
      : state.flatIndex > 0 || hasAnswersFor(state.results, state.flatIndex)
  const isReviewing = state.reviewIndex !== null
  const reviewSegment = state.reviewIndex === null ? null : segmentAt(mission, state.reviewIndex)
  const reviewPhase =
    state.reviewIndex === null ? null : mission.phases[positions[state.reviewIndex].phaseIndex]

  // ── Streak and phase beat ──────────────────────────────────────────────────

  const clearMilestone = useCallback(() => dispatch({ type: 'CLEAR_MILESTONE' }), [])
  const dismissBeat = useCallback(() => dispatch({ type: 'DISMISS_BEAT' }), [])

  /**
   * The finished phase's card, or null when no beat is up. Built from the live
   * results, so a retested item is counted once.
   */
  const pendingBeat = useMemo(
    () =>
      state.pendingBeatPhase === null
        ? null
        : buildPhaseBeat(mission, state.pendingBeatPhase, state.results),
    [mission, state.pendingBeatPhase, state.results],
  )

  const goBack = useCallback(() => dispatch({ type: 'REVIEW_BACK' }), [])
  const goForward = useCallback(() => dispatch({ type: 'REVIEW_FORWARD' }), [])
  const exitReview = useCallback(() => dispatch({ type: 'REVIEW_EXIT' }), [])

  /** Answers already given for a segment, used to render it in review. */
  const resultsForSegment = useCallback(
    (flatIndex: number): AnswerResult[] => state.results.filter(r => r.segmentIndex === flatIndex),
    [state.results],
  )

  // ── Queries ────────────────────────────────────────────────────────────────

  const getRunningTotal = useCallback(
    (): number => state.results.reduce((sum, r) => sum + r.earnedPoints, 0),
    [state.results],
  )

  /**
   * What gets saved. Only answers from fully completed segments count, so a
   * half-finished exercise scores nothing and is played again in full.
   * See rule/state-resume-at-start-of-current-segment.
   */
  const getCommittedState = useCallback((): MissionResumeState => {
    const completedSegments = [...state.completedSegments].sort((a, b) => a - b)
    const results = state.results.filter(r => completedSegments.includes(r.segmentIndex))
    const total = positions.length
    let resumeIndex = total
    for (let i = 0; i < total; i += 1) {
      if (!completedSegments.includes(i)) {
        resumeIndex = i
        break
      }
    }
    return { resumeIndex: Math.min(resumeIndex, total - 1), completedSegments, results }
  }, [state.completedSegments, state.results, positions.length])

  const progress = useMemo(() => {
    const totalItems = mission.phases.reduce(
      (sum, phase) =>
        sum +
        phase.segments.reduce(
          (s, seg) => s + (seg.kind === 'exercise' ? seg.exercise.items.length : 0),
          0,
        ),
      0,
    )
    return {
      phaseIndex: livePosition.phaseIndex,
      totalPhases: mission.phases.length,
      answeredItems: state.results.filter(r => !r.isBonus).length,
      totalItems,
      itemIndexInExercise: state.itemIndex,
      totalItemsInExercise: state.activeItems.length,
    }
  }, [mission, livePosition.phaseIndex, state.itemIndex, state.activeItems.length, state.results])

  return {
    // Live position
    currentPhase,
    currentSegment,
    currentExercise,
    currentItem,
    flatIndex: state.flatIndex,

    // Forward
    advanceSegment,
    submitAnswer,

    // Backward (read-only review)
    isReviewing,
    reviewIndex: state.reviewIndex,
    reviewSegment,
    reviewPhase,
    canGoBack,
    goBack,
    goForward,
    exitReview,
    resultsForSegment,

    // Streak and phase beat
    streak: state.streak,
    milestone: state.milestone,
    clearMilestone,
    pendingBeat,
    dismissBeat,

    // Status
    isMissionComplete: state.isMissionComplete,

    // Queries
    getRunningTotal,
    getCommittedState,
    allResults: state.results,
    completedSegments: state.completedSegments,

    progress,
  }
}
