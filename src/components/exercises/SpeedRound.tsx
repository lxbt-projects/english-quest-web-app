import { useState, useRef, useEffect, useCallback } from 'react'
import type { ExerciseItem } from '../../types/mission'
import { evaluateAnswer } from '../../utils/evaluateAnswer'
import { FeedbackBox, ExerciseShell, type FeedbackState } from './shared'

const TIMER_SECONDS = 10

type SpeedFeedback = FeedbackState | 'timeout'

// ── Countdown ring ───────────────────────────────────────────────────────────

function CountdownRing({ secondsLeft }: { secondsLeft: number }) {
  const radius = 16
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - secondsLeft / TIMER_SECONDS)
  const urgent = secondsLeft <= 2

  return (
    <div className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center">
      <svg width="40" height="40" className="-rotate-90">
        <circle
          cx="20" cy="20" r={radius}
          fill="none" stroke="currentColor" strokeWidth="3"
          className="text-amber-900/40"
        />
        <circle
          cx="20" cy="20" r={radius}
          fill="none" stroke="currentColor" strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`transition-[stroke-dashoffset] duration-1000 ease-linear ${
            urgent ? 'text-red-500' : 'text-amber-400'
          }`}
        />
      </svg>
      <span className={`absolute text-xs font-bold ${urgent ? 'text-red-400' : 'text-amber-300'}`}>
        {secondsLeft}
      </span>
    </div>
  )
}

// ── SpeedRound ───────────────────────────────────────────────────────────────

interface SpeedRoundProps {
  item: ExerciseItem
  onComplete: (correct: boolean, givenAnswer?: string) => void
}

export default function SpeedRound({ item, onComplete }: SpeedRoundProps) {
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState<SpeedFeedback>('idle')
  const [secondsLeft, setSecondsLeft] = useState(TIMER_SECONDS)
  const inputRef = useRef<HTMLInputElement>(null)

  // Stable ref so the timeout effect doesn't re-fire on every render
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  // The countdown reads what has been typed without listing `input` as a
  // dependency: that would restart the one-second tick on every keystroke,
  // and a fast typist could hold the clock still.
  const inputRef_value = useRef(input)
  inputRef_value.current = input

  // Reset on new item
  useEffect(() => {
    setInput('')
    setFeedback('idle')
    setSecondsLeft(TIMER_SECONDS)
    const t = setTimeout(() => inputRef.current?.focus(), 0)
    return () => clearTimeout(t)
  }, [item.id])

  // Countdown interval — only ticks while idle.
  //
  // Running out of time is not the same as answering nothing. "Go" is a way
  // to move on faster, not the thing that makes an answer count: whatever is
  // in the box when the clock stops is marked exactly as if it had been
  // submitted. Only an empty box is a real timeout.
  useEffect(() => {
    if (feedback !== 'idle') return
    if (secondsLeft <= 0) {
      const typed = inputRef_value.current.trim()
      if (typed.length > 0) {
        setFeedback(evaluateAnswer(typed, item.acceptedAnswers) ? 'correct' : 'wrong')
      } else {
        setFeedback('timeout')
      }
      return
    }
    const id = setInterval(() => setSecondsLeft(s => s - 1), 1000)
    return () => clearInterval(id)
  }, [feedback, secondsLeft, item.acceptedAnswers])

  // Auto-advance after the timeout overlay. Only an empty box gets here, so
  // the empty answer it reports is the truth.
  useEffect(() => {
    if (feedback !== 'timeout') return
    const id = setTimeout(() => onCompleteRef.current(false, ''), 1600)
    return () => clearTimeout(id)
  }, [feedback])

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault()
    if (feedback !== 'idle') return
    const correct = evaluateAnswer(input, item.acceptedAnswers)
    setFeedback(correct ? 'correct' : 'wrong')
  }, [feedback, input, item.acceptedAnswers])

  return (
    <ExerciseShell
      promptStyle="speed"
      prompt={
        <div className="relative">
          <div className="mb-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-500">
            <span>⚡</span>
            <span>Speed Round — type the English</span>
            <span>⚡</span>
          </div>
          <p className="text-5xl font-bold tracking-wide text-amber-300">
            {item.promptDe ?? item.prompt}
          </p>
          {feedback === 'idle' && <CountdownRing secondsLeft={secondsLeft} />}
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          ref={inputRef}
          type="text"
          autoFocus
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={feedback !== 'idle'}
          placeholder="English word…"
          className={`w-full rounded-xl border px-5 py-4 text-lg text-white placeholder-slate-600 outline-none transition focus:ring-2 ${
            feedback === 'correct'
              ? 'border-green-600 bg-green-950 ring-green-600'
              : feedback === 'wrong' || feedback === 'timeout'
                ? 'border-red-700 bg-red-950 ring-red-700'
                : 'border-amber-700 bg-[#16213e] focus:border-amber-400 focus:ring-amber-400'
          }`}
        />
        {feedback === 'idle' && (
          <button
            type="submit"
            disabled={!input.trim()}
            className="rounded-xl bg-amber-600 py-3 font-semibold text-white transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ⚡ Go
          </button>
        )}
      </form>

      {feedback === 'timeout' && (
        <div className="animate-timeout-flash mt-4 rounded-xl border border-amber-700 bg-amber-950 px-6 py-4 text-center">
          <span className="text-lg font-bold text-amber-400">Time's up!</span>
          <p className="mt-1 text-sm text-slate-400">
            The answer was: <span className="font-semibold text-white">{item.acceptedAnswers[0]}</span>
          </p>
        </div>
      )}

      {(feedback === 'correct' || feedback === 'wrong') && (
        <FeedbackBox
          state={feedback}
          message={feedback === 'correct' ? item.feedback.correct : item.feedback.wrong}
          correctAnswer={feedback === 'wrong' ? item.acceptedAnswers[0] : undefined}
          onContinue={() => onComplete(feedback === 'correct', input)}
          points={item.points}
          itemId={item.id}
        />
      )}
    </ExerciseShell>
  )
}
