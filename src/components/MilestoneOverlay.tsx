import { useEffect } from 'react'
import { milestoneMessage } from '../utils/streak'

/**
 * The streak overlay (PRD FR-9.6.3, §19 rank 1).
 *
 * Shown for about two seconds when an answer carries the streak past 3, 5, 10,
 * and every 5 after that, then it takes itself away.
 *
 * Three things it deliberately does NOT do:
 *
 * - **It does not take the click.** `pointer-events-none` on the wrapper, so
 *   the child can go straight on to the next item with the overlay still
 *   fading. The PRD calls this a reward, and a reward that blocks the next
 *   answer is a toll.
 * - **It does not take focus.** No autofocus, no dialog role: the input the
 *   child is typing into keeps the caret. `aria-live="polite"` announces it to
 *   a screen reader without stealing the turn.
 * - **It does not appear on a broken streak.** There is no counterpart for
 *   losing one; see the reasoning in `utils/streak.ts`.
 *
 * It sits at the bottom. The middle is the exercise, and the top is the app
 * title, the mission header and the progress bar — tried there first, and a
 * badge wide enough to read sat straight across "Meriwood Academy". The bottom
 * of the content column is the only band that is reliably empty.
 *
 * Known gap, tablet (§20.2): an on-screen keyboard covers the bottom of the
 * viewport, so a child typing on a tablet may not see the badge. It is
 * decorative and carries nothing the child needs, so it is not worth moving
 * back on top of the header — but it is worth fixing properly when §20 is
 * taken up.
 */
export default function MilestoneOverlay({
  streak,
  onDone,
}: {
  streak: number
  onDone: () => void
}) {
  const message = milestoneMessage(streak)

  useEffect(() => {
    if (!message) {
      onDone()
      return
    }
    const timer = setTimeout(onDone, 2000)
    return () => clearTimeout(timer)
    // Keyed on the streak so a second milestone restarts the clock rather than
    // inheriting the first one's remaining time.
  }, [streak, message, onDone])

  if (!message) return null

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-8 z-50 flex justify-center px-4"
      aria-live="polite"
    >
      <div className="animate-milestone flex items-center gap-3 rounded-full border border-amber-400/60 bg-amber-500/15 px-6 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-sm">
        <span aria-hidden="true" className="text-2xl">
          🔥
        </span>
        <span className="text-lg font-bold tracking-wide text-amber-200">{message}</span>
      </div>
    </div>
  )
}
