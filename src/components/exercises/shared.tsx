/**
 * Shared primitives used by all exercise components.
 */
import { useEffect, useRef } from 'react'
import { encouragementFor } from '../../data/encouragement'

// ─── Feedback state ───────────────────────────────────────────────────────────

export type FeedbackState = 'idle' | 'correct' | 'wrong'

// ─── FeedbackBox ─────────────────────────────────────────────────────────────

/**
 * Green (correct) or red (wrong) feedback strip shown after answering.
 * Displays the feedback message and the correct answer on wrong responses.
 */
export function FeedbackBox({
  state,
  message,
  correctAnswer,
  onContinue,
  points,
  itemId,
}: {
  state: 'correct' | 'wrong'
  message: string
  correctAnswer?: string
  onContinue: () => void
  points: number
  /** Seeds the encouraging opener. Without it the opener is left out. */
  itemId?: string
}) {
  const isCorrect = state === 'correct'
  const opener = encouragementFor(state, itemId)

  // Answering disables the input the child was in, which drops focus to
  // <body> and strands anyone on a keyboard: Tab then has to walk the whole
  // page to reach Continue. Moving focus here keeps Enter/Space on the only
  // thing left to do.
  const continueRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    continueRef.current?.focus()
  }, [state, message])

  return (
    <div
      className={`mt-4 rounded-xl border px-6 py-4 ${
        isCorrect
          ? 'border-green-600 bg-green-950 animate-correct-glow animate-pop-in'
          : 'border-red-700 bg-red-950 animate-shake'
      }`}
    >
      <div className="mb-1 flex items-center gap-3">
        <span className={`text-xl ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
          {isCorrect ? '✓' : '✗'}
        </span>
        <span className={`font-semibold ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
          {opener ?? message}
        </span>
        {isCorrect && (
          <span className="ml-auto animate-fade-in-up rounded-full bg-amber-600 px-3 py-0.5 text-sm font-bold text-white">
            +{points} pt{points !== 1 ? 's' : ''}
          </span>
        )}
      </div>
      {opener && <p className="mb-1 text-sm text-slate-300">{message}</p>}
      {!isCorrect && correctAnswer && (
        <p className="mb-3 text-sm text-slate-400">
          Correct answer: <span className="font-semibold text-white">{correctAnswer}</span>
        </p>
      )}
      <button
        ref={continueRef}
        onClick={onContinue}
        className={`mt-2 rounded-lg px-5 py-2 text-sm font-semibold text-white outline-none transition focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
          isCorrect
            ? 'bg-green-700 hover:bg-green-600'
            : 'bg-red-800 hover:bg-red-700'
        }`}
      >
        Continue →
      </button>
    </div>
  )
}

// ─── ExerciseShell ────────────────────────────────────────────────────────────

/**
 * Outer wrapper used by text-input exercises (Flashcard, FillTheGap, SpeedRound).
 * Renders the prompt and wraps children + feedback in a consistent card.
 */
export function ExerciseShell({
  prompt,
  promptStyle = 'default',
  children,
}: {
  prompt: React.ReactNode
  promptStyle?: 'default' | 'speed'
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto max-w-2xl">
      <div
        className={`mb-6 rounded-xl border px-8 py-10 text-center ${
          promptStyle === 'speed'
            ? 'border-amber-600 bg-[#1a1a2e]'
            : 'border-cyan-800 bg-[#16213e]'
        }`}
      >
        {prompt}
      </div>
      {children}
    </div>
  )
}
