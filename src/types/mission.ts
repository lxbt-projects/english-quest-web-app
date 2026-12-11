// ─── Exercise types ──────────────────────────────────────────────────────────

export type ExerciseType =
  | 'flashcard'        // EN word shown → student types DE answer
  | 'fill-gap'         // sentence with ____ blank → student types missing word
  | 'grammar-choice'   // click "do" or "does" button
  | 'multiple-choice'  // click one of 3-4 option cards
  | 'sentence-builder' // click word tiles to arrange into correct order
  | 'speed-round'      // DE word shown → student types EN answer

export interface ExerciseItem {
  id: string
  /** The English word / question / sentence shown to the student */
  prompt: string
  /** German translation (used in speed-round as the prompt, or shown in tooltips) */
  promptDe?: string
  /** All strings that count as a correct answer (case-insensitive, accent-normalised) */
  acceptedAnswers: string[]
  feedback: {
    correct: string
    wrong: string
  }
  points: number
  isBonus?: boolean
  /**
   * Carrier sentence for a vocabulary flashcard, with the word being tested
   * wrapped in `**…**` — the way `prompt` marks a fill-gap blank with `____`.
   * A word inside a sentence is easier to learn and to remember than a word
   * on its own, and the task does not change: the child still types the
   * German for the marked word only.
   *
   * `prompt` keeps the bare word, deliberately. It is what `buildItemIndex`
   * copies into `AnswerResult.word`, which the missed-word list, the
   * dashboard's retest list and the tracker sheet are all keyed on. Moving
   * the sentence into `prompt` would corrupt all three.
   */
  sentence?: string
  /** Options for multiple-choice and grammar-choice exercises */
  options?: string[]
  /** Word tiles (scrambled) for sentence-builder */
  tiles?: string[]
  /** Correct word order for sentence-builder */
  correctOrder?: string[]
}

export type ExerciseCategory = 'vocab' | 'grammar' | 'reading'

export interface Exercise {
  id: string
  /** Short label shown in the score table, e.g. "Pack A — Flashcards" */
  label: string
  type: ExerciseType
  category: ExerciseCategory
  /**
   * What this exercise is *about*, for the Dashboard's by-theme view —
   * "Prepositions in questions", "Shopping Talk", "Word order". `category`
   * says which of the three skills it trains; the theme says which topic,
   * and the same theme deliberately recurs across missions where the topic
   * does, so a trend is visible.
   *
   * Vocabulary packs take the pack's own name from the story ("Vocabulary
   * Pack B: Clothes and Bargains"). A Final Challenge exercise takes the
   * theme of whatever it drills.
   */
  theme?: string
  instruction: string
  instructionDe: string
  items: ExerciseItem[]
  maxPoints: number
}

// ─── Answer result recorded per item ─────────────────────────────────────────

export interface AnswerResult {
  itemId: string
  exerciseId: string
  exerciseLabel: string
  category: ExerciseCategory
  /** Flat segment index this answer belongs to, used to commit whole exercises. */
  segmentIndex: number
  correct: boolean
  /** Points possible for this item */
  maxPoints: number
  /** Points actually earned */
  earnedPoints: number
  isBonus: boolean
  /** What the child actually typed or picked; written to the tracker sheet. */
  givenAnswer?: string
  /** Only set for flashcard / speed-round items, used for missed-word list */
  word?: string
}

// ─── Phase segments ───────────────────────────────────────────────────────────

export interface StorySegment {
  kind: 'story'
  /** English story prose or bilingual instruction text */
  text: string
  /** German translation of the story text (shown on demand) */
  textDe?: string
  /** Set when a named character is speaking */
  character?: string
  isSpeech?: boolean
  proceedLabel?: string
  proceedLabelDe?: string
}

export interface GrammarExplain {
  ruleSummary: string
  ruleSummaryDe: string
  examples: Array<{ en: string; de: string }>
}

export interface GrammarSegment {
  kind: 'grammar'
  /** Bilingual context intro text shown above the rule box */
  introText: string
  introTextDe: string
  explain: GrammarExplain
  proceedLabel: string
  proceedLabelDe: string
}

export interface ExerciseSegment {
  kind: 'exercise'
  exercise: Exercise
}

export type PhaseSegment = StorySegment | GrammarSegment | ExerciseSegment

export interface Phase {
  id: string
  title: string
  segments: PhaseSegment[]
}

// ─── Mission ──────────────────────────────────────────────────────────────────

export interface MissionCompleteData {
  stamp: string
  stampDe: string
  maxPoints: number
  bonusPoints: number
  learningSummary: Array<{ en: string; de: string }>
  nextMissionTeaser: { en: string; de: string }
  /** All exercise labels + maxPoints, in score-table order */
  scoreTableRows: Array<{ label: string; maxPoints: number; isBonus?: boolean }>
}

/**
 * The four lines on the card between two phases, in this mission's guide's
 * voice.
 *
 * Decided 5 Dec 2026: one set per mission rather than one shared set,
 * so the carrying character is stronger and the missions feel less alike.
 * English only, like all feedback, and the speaker is named on the card.
 *
 * `beatLine()` picks between them from the phase's score. All four or none:
 * a mission with two of them is the mistake worth catching, and
 * `phaseBeat.test.ts` checks for it.
 */
export interface PhaseBeatLines {
  /** Shown above the line, in the character's colour. "Wren & Wesley" for the twins. */
  speaker: string
  /** Every non-bonus point in the phase. */
  perfect: string
  /** 70–89% of the phase's points. */
  good: string
  /**
   * Below 70%. Grades **the phase, not the child** (PRD §9.10, rule 3), and
   * never offers to replay a single phase — only a whole mission can be
   * replayed, through the Hub.
   */
  weak: string
  /**
   * A story-only phase, with nothing to score. **Not shown today**: since
   * 5 Dec 2026 a phase worth no points gets no card at all
   * (`beatPhaseToShow`). Kept because the rule is under review with the card's
   * redesign, and a mission's four lines are written together.
   */
  nothing: string
}

export interface Mission {
  id: string
  title: string
  titleDe: string
  complete: MissionCompleteData
  phases: Phase[]
  /** Without it the card falls back to neutral chrome and names no speaker. */
  beatLines?: PhaseBeatLines
}
