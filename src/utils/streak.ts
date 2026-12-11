/**
 * The in-mission streak and its milestones (PRD FR-9.6.3, §19 rank 1).
 *
 * Why this exists: the two testers describe a mission as "pretty long". Seven
 * phases is a lot of ground between the start and the only reward the app
 * currently gives, which is the completion screen. A streak puts small
 * rewards *inside* the run.
 *
 * The rules this file encodes, and the reasons they are rules:
 *
 * 1. **A wrong answer breaks the streak silently.** It resets the counter and
 *    says nothing. There is no "streak lost!" message, because that turns a
 *    reward into a punishment, and the tone ladder (§9.10) already forbids the
 *    app getting colder as a child makes mistakes.
 * 2. **A milestone fires once per threshold crossing**, on the way up only.
 *    Nothing fires again until the streak is broken and climbed back.
 * 3. **Bonus items count.** A correct answer is a correct answer; making the
 *    bonus question a special case would be a surprise with no upside.
 *
 * Pure functions, so the behaviour is testable without rendering a mission.
 */

/**
 * The streak lengths that earn an overlay: 3, 5, 10, and every 5 after that.
 *
 * 3 comes early enough that a child meets one in the first exercise; 5 is the
 * threshold the PRD has named since P0; after 10 the interval widens so a very
 * good run does not turn into a slideshow of overlays.
 */
export function isMilestone(streak: number): boolean {
  if (streak === 3 || streak === 5) return true
  return streak >= 10 && streak % 5 === 0
}

/** The counter after an answer. Correct adds one; wrong resets to zero. */
export function nextStreak(current: number, correct: boolean): number {
  return correct ? current + 1 : 0
}

/**
 * The line shown on the overlay, or null when this streak earns none.
 *
 * English only, like all feedback (AGENTS.md, "Bilingual UI"). The wording
 * climbs with the streak but never outruns it — these are not superlatives at
 * 3 correct answers.
 */
export function milestoneMessage(streak: number): string | null {
  if (!isMilestone(streak)) return null
  if (streak === 3) return '3 in a row'
  if (streak === 5) return '5 in a row — nice run'
  if (streak === 10) return '10 in a row'
  return `${streak} in a row`
}
