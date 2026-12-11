import { useEffect, useRef } from 'react'
import type { Mission } from '../types/mission'
import type { TrackerEvent } from '../progress/types'
import { useMissionFlow, type MissionResumeState } from '../hooks/useMissionFlow'

// ─── Panel components ─────────────────────────────────────────────────────────
import StoryPanel from './StoryPanel'
import GrammarPanel from './GrammarPanel'
import ProgressBar from './ProgressBar'
import BilingualTooltip from './BilingualTooltip'
import MissionComplete from './MissionComplete'
import MissionHeader from './MissionHeader'
import SegmentReview from './SegmentReview'
import MilestoneOverlay from './MilestoneOverlay'
import PhaseBeat from './PhaseBeat'

// ─── Exercise components ──────────────────────────────────────────────────────
import Flashcard from './exercises/Flashcard'
import FillTheGap from './exercises/FillTheGap'
import GrammarChoice from './exercises/GrammarChoice'
import MultipleChoice from './exercises/MultipleChoice'
import SentenceBuilder from './exercises/SentenceBuilder'
import SpeedRound from './exercises/SpeedRound'

type TrackFn = (event: Omit<TrackerEvent, 'profileId' | 'profileName'>) => void

interface MissionFlowProps {
  mission: Mission
  /** Saved position and committed answers, when the child is resuming. */
  resume?: MissionResumeState
  onExit: () => void
  /**
   * A segment finished in full: the `segment` row and the state it produces,
   * handed over together so they reach the child's files in one request.
   */
  onSegmentComplete: (state: MissionResumeState, event: SegmentEvent) => void
  onComplete: (
    state: MissionResumeState,
    earned: number,
    bonus: number,
    event: SegmentEvent,
  ) => void
  track: TrackFn
}

/** The parts of a `segment` row only the mission knows. */
export interface SegmentEvent {
  segment: number
  phase: string
  points: number
}

export default function MissionFlow({
  mission,
  resume,
  onExit,
  onSegmentComplete,
  onComplete,
  track,
}: MissionFlowProps) {
  const flow = useMissionFlow(mission, resume)
  const {
    currentPhase,
    currentSegment,
    currentExercise,
    currentItem,
    advanceSegment,
    submitAnswer,
    isReviewing,
    reviewIndex,
    reviewSegment,
    reviewPhase,
    canGoBack,
    goBack,
    goForward,
    exitReview,
    resultsForSegment,
    isMissionComplete,
    getRunningTotal,
    getCommittedState,
    allResults,
    completedSegments,
    progress,
    milestone,
    clearMilestone,
    pendingBeat,
    dismissBeat,
  } = flow

  // ── Persist whenever a whole segment is finished ──────────────────────────
  // Only completed segments are saved, so a half-played exercise scores
  // nothing and is played again in full on the next visit.
  const completedCount = completedSegments.length
  const loggedSegments = useRef<Set<number>>(new Set(resume?.completedSegments ?? []))
  useEffect(() => {
    if (completedCount === 0) return

    // One `segment` row per segment finished, never twice for the same one.
    // The row says the answers above it count; the state beside it is what the
    // Hub reads. They travel together so neither can arrive alone.
    for (const index of completedSegments) {
      if (loggedSegments.current.has(index)) continue
      loggedSegments.current.add(index)
      onSegmentComplete(getCommittedState(), {
        segment: index,
        phase: currentPhase.title,
        points: allResults
          .filter(r => r.segmentIndex === index)
          .reduce((sum, r) => sum + r.earnedPoints, 0),
      })
    }
    // getCommittedState is stable per results/segments change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completedCount, isMissionComplete])

  // ── Announce completion once ──────────────────────────────────────────────
  const announced = useRef(false)
  useEffect(() => {
    if (!isMissionComplete || announced.current) return
    announced.current = true
    const bonus = allResults.filter(r => r.isBonus).reduce((sum, r) => sum + r.earnedPoints, 0)
    const earned = getRunningTotal() - bonus
    onComplete(getCommittedState(), earned, bonus, {
      segment: flow.flatIndex,
      phase: currentPhase.title,
      points: earned,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMissionComplete])

  function handleAnswer(correct: boolean, givenAnswer?: string) {
    if (currentItem && currentExercise) {
      track({
        missionId: mission.id,
        phase: currentPhase.title,
        segment: flow.flatIndex,
        item: currentItem.id,
        event: 'answer',
        answerGiven: givenAnswer ?? '',
        correct: correct ? 'yes' : 'no',
        points: correct ? currentItem.points : 0,
      })
    }
    submitAnswer(correct, givenAnswer)
  }

  function handleBack() {
    track({
      missionId: mission.id,
      phase: currentPhase.title,
      segment: reviewIndex ?? flow.flatIndex,
      item: '',
      event: 'back',
      answerGiven: '',
      correct: '',
      points: '',
    })
    goBack()
  }

  /**
   * `phaseIndexOverride` is for the phase card. By the time that card is up
   * the live position has already moved into the next phase, so the dots lit
   * one phase ahead of the card's own "Phase 4 of 7 done" and the two
   * contradicted each other. The card shows the phase it is reporting on.
   */
  const progressBar = (showExerciseProgress = false, phaseIndexOverride?: number) => (
    <ProgressBar
      phaseIndex={phaseIndexOverride ?? progress.phaseIndex}
      totalPhases={progress.totalPhases}
      missionTitle={mission.title}
      itemIndexInExercise={progress.itemIndexInExercise}
      totalItemsInExercise={progress.totalItemsInExercise}
      runningTotal={getRunningTotal()}
      showExerciseProgress={showExerciseProgress}
    />
  )

  /**
   * The streak overlay (PRD FR-9.6.3). Rendered on every playing surface, not
   * once around the whole component, because each branch below returns its own
   * tree. It is `position: fixed` and ignores pointer events, so where it sits
   * in the markup does not matter.
   *
   * Left out while reviewing: looking back never rescores
   * (rule/state-back-is-read-only), so it must not celebrate either.
   */
  const milestoneOverlay =
    milestone === null ? null : (
      // Keyed on the streak: without it React reuses the element for the next
      // milestone, and a CSS animation that has already run does not run
      // again — the second badge would appear already faded out.
      <MilestoneOverlay key={milestone} streak={milestone} onDone={clearMilestone} />
    )

  // ── Mission complete ────────────────────────────────────────────────────────
  if (isMissionComplete) {
    return (
      <MissionComplete
        mission={mission}
        allResults={allResults}
        totalEarned={getRunningTotal()}
        onBackToHub={onExit}
      />
    )
  }

  // ── Looking back: read-only, never rescored ─────────────────────────────────
  if (isReviewing && reviewSegment && reviewPhase && reviewIndex !== null) {
    return (
      <>
        <MissionHeader canGoBack={canGoBack} onBack={handleBack} onExit={onExit} />
        {progressBar()}
        <SegmentReview
          segment={reviewSegment}
          phase={reviewPhase}
          results={resultsForSegment(reviewIndex)}
          canGoBack={canGoBack}
          onBack={handleBack}
          onForward={goForward}
          onResume={exitReview}
        />
      </>
    )
  }

  // ── Between two phases ──────────────────────────────────────────────────────
  // A pure UI pause: `flatIndex` has already moved on, so a reload here resumes
  // at the next phase rather than replaying the one just finished.
  if (pendingBeat) {
    return (
      <>
        <MissionHeader canGoBack={canGoBack} onBack={handleBack} onExit={onExit} />
        {progressBar(false, pendingBeat.phaseNumber - 1)}
        <PhaseBeat beat={pendingBeat} onContinue={dismissBeat} />
      </>
    )
  }

  // ── Story segment ───────────────────────────────────────────────────────────
  if (currentSegment.kind === 'story') {
    return (
      <>
        <MissionHeader canGoBack={canGoBack} onBack={handleBack} onExit={onExit} />
        {progressBar()}
        <StoryPanel
          text={currentSegment.text}
          textDe={currentSegment.textDe}
          character={currentSegment.character}
          isSpeech={currentSegment.isSpeech}
          proceedLabel={currentSegment.proceedLabel ?? 'Continue'}
          onProceed={advanceSegment}
        />
        {milestoneOverlay}
      </>
    )
  }

  // ── Grammar explanation segment ─────────────────────────────────────────────
  if (currentSegment.kind === 'grammar') {
    return (
      <>
        <MissionHeader canGoBack={canGoBack} onBack={handleBack} onExit={onExit} />
        {progressBar()}
        <GrammarPanel
          introText={currentSegment.introText}
          introTextDe={currentSegment.introTextDe}
          ruleSummary={currentSegment.explain.ruleSummary}
          ruleSummaryDe={currentSegment.explain.ruleSummaryDe}
          examples={currentSegment.explain.examples}
          proceedLabel={currentSegment.proceedLabel}
          onProceed={advanceSegment}
        />
        {milestoneOverlay}
      </>
    )
  }

  // ── Exercise segment ────────────────────────────────────────────────────────
  if (currentSegment.kind === 'exercise' && currentExercise && currentItem) {
    return (
      <div>
        <MissionHeader canGoBack={canGoBack} onBack={handleBack} onExit={onExit} />
        {progressBar(true)}

        {/* Exercise instruction */}
        <div className="mx-auto mb-4 max-w-2xl">
          <div className="flex items-center justify-center gap-2">
            <p className="text-center text-xl font-semibold text-white">
              {currentExercise.instruction}
            </p>
            <BilingualTooltip germanText={currentExercise.instructionDe} />
          </div>
        </div>

        {/* Exercise component routed by type */}
        {currentExercise.type === 'flashcard' && (
          <Flashcard item={currentItem} onComplete={handleAnswer} />
        )}
        {currentExercise.type === 'fill-gap' && (
          <FillTheGap item={currentItem} onComplete={handleAnswer} />
        )}
        {currentExercise.type === 'grammar-choice' && (
          <GrammarChoice item={currentItem} onComplete={handleAnswer} />
        )}
        {currentExercise.type === 'multiple-choice' && (
          <MultipleChoice item={currentItem} onComplete={handleAnswer} />
        )}
        {currentExercise.type === 'sentence-builder' && (
          <SentenceBuilder item={currentItem} onComplete={handleAnswer} />
        )}
        {currentExercise.type === 'speed-round' && (
          <SpeedRound item={currentItem} onComplete={handleAnswer} />
        )}

        {milestoneOverlay}
      </div>
    )
  }

  return <div className="text-center text-slate-500">Loading…</div>
}
