import { useEffect, useRef } from 'react'
import type { PhaseBeatData } from '../utils/phaseBeat'
import { getCharacterStyle } from '../utils/characterColors'
import { portraitFiles, portraitSrc } from '../utils/characterPortraits'

/**
 * The card between two phases (PRD §19 rank 2).
 *
 * A mission is seven phases long and, until now, had exactly one reward moment
 * — the completion screen. This is the pause at each phase boundary: what you
 * just scored, who is saying something about it, and one line.
 *
 * **Layout B, chosen by the author on 5 Dec 2026** from three wireframes. The score
 * is the hero and the guide speaks under it. What came off the first version
 * and why:
 *
 * - **No "Phase 4 of 7 done" heading.** The header's dots already say where
 *   the child is, and the two disagreed — the card named the phase it was
 *   reporting on while the dots had moved to the next one.
 * - **A portrait instead of a name badge.** A coloured pill with a name on it
 *   is chrome; the face is the character.
 * - **No streak line.** It is one more number on a card whose point is the
 *   score. The streak overlay still fires during play.
 *
 * **Only a phase that scored something gets a card at all** — see
 * `beatPhaseToShow`. So `beat.possible` is always above zero here, and the
 * score row has no empty state to handle.
 *
 * **Dismissed by a click, not a timer.** The card has a score to read, and a
 * card with something to read that vanishes on its own makes the child race
 * it. The continue button takes focus on mount, so Enter or Space carries on
 * without a hunt — the same reasoning as `FeedbackBox`.
 */
export default function PhaseBeat({
  beat,
  onContinue,
}: {
  beat: PhaseBeatData
  onContinue: () => void
}) {
  const continueRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    continueRef.current?.focus()
  }, [])

  const allCorrect = beat.earned === beat.possible
  const portraits = portraitFiles(beat.speaker)
  // No portrait is the fallback path: an unnamed speaker, or a mission with no
  // lines of its own. The coloured badge then says who is talking, rather than
  // the line arriving from nobody.
  const speakerStyle = beat.speaker ? getCharacterStyle(beat.speaker) : null

  return (
    <div className="mx-auto max-w-2xl animate-pop-in">
      <div className="rounded-2xl border border-cyan-800 bg-[#16213e] px-8 py-8 text-center">
        <p className="text-sm font-semibold text-slate-400">{beat.phaseTitle}</p>

        <div className="mt-3 flex items-baseline justify-center gap-2">
          <span
            className={`text-5xl font-bold ${allCorrect ? 'text-green-400' : 'text-amber-300'}`}
          >
            {beat.earned}
          </span>
          <span className="text-2xl text-slate-500">/ {beat.possible}</span>
          <span className="ml-1 text-sm font-semibold text-slate-400">points</span>
        </div>

        {beat.bonus > 0 && (
          <p className="mt-2 text-sm font-semibold text-amber-400">+{beat.bonus} bonus</p>
        )}

        <div className="mt-6 flex items-center justify-center gap-4 text-left">
          {portraits.length > 0 ? (
            <div className="flex shrink-0 items-end">
              {portraits.map((file, index) => (
                <img
                  key={file}
                  src={portraitSrc(file)}
                  alt=""
                  aria-hidden="true"
                  className={`h-20 w-20 rounded-xl object-contain ${index > 0 ? '-ml-4' : ''}`}
                />
              ))}
            </div>
          ) : (
            speakerStyle && (
              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold text-white ${speakerStyle.badge}`}
              >
                {beat.speaker}
              </span>
            )
          )}
          <div>
            {beat.speaker && portraits.length > 0 && (
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {beat.speaker}
              </p>
            )}
            <p className="mt-0.5 text-base text-slate-200">{beat.line}</p>
          </div>
        </div>

        <button
          ref={continueRef}
          type="button"
          onClick={onContinue}
          className="mt-8 rounded-xl bg-amber-600 px-8 py-3 font-semibold text-white outline-none transition hover:bg-amber-500 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:scale-95"
        >
          Keep going →
        </button>
      </div>
    </div>
  )
}
