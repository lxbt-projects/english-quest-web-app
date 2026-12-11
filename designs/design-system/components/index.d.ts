// Props of the English Quest components, copied from english-quest-web/src
// (main@0bb70de). Documentation only: the components themselves are React +
// Tailwind in that repository; this system ships static previews of them.

export interface Bilingual { en: string; de: string }

export interface ExerciseItem {
  id: string
  prompt: string
  promptDe?: string
  acceptedAnswers: string[]
  options?: string[]
  tiles?: string[]
  correctOrder?: string[]
  points: number
  isBonus?: boolean
  feedback: { correct: string; wrong: string }
}

export interface Profile { id: string; name: string }

/** "Meriwood Academy" header; no props. */
export interface AppHeaderProps {}

/** Collected class variants; the app has no shared Button component. */
export interface ButtonProps {
  variant: 'primary' | 'story' | 'grammar' | 'outline' | 'resume' | 'link' | 'link-quiet'
  size?: 'md' | 'sm'
  block?: boolean
  disabled?: boolean
  children: string
}

export interface MissionHeaderProps {
  canGoBack: boolean
  onBack: () => void
  onExit: () => void
}

export interface ProgressBarProps {
  phaseIndex: number
  totalPhases: number
  missionTitle: string
  itemIndexInExercise: number
  totalItemsInExercise: number
  runningTotal: number
  showExerciseProgress: boolean
}

export interface BilingualTooltipProps {
  germanText: string
}

export interface WelcomeProps {
  profiles: Profile[]
  onPickProfile: (profileId: string) => void
  onCreateProfile: (name: string) => void
}

/** Part of Hub.tsx. */
export interface ProfileBarProps {
  profiles: Profile[]
  activeProfile: Profile
  onSelectProfile: (profileId: string) => void
  onAddProfile: () => void
}

/** Part of Hub.tsx; state from getMissionState(). */
export interface MissionRowProps {
  state: 'open' | 'in-progress' | 'done' | 'locked' | 'planned'
  title: Bilingual
  blurb?: Bilingual
  onStart?: () => void
}

/** Part of Hub.tsx; line from guideLines in hubCopy.ts. */
export interface CharacterColumnProps {
  character: string
  line: Bilingual
}

export interface StoryPanelProps {
  text: string
  textDe?: string
  character?: string
  isSpeech?: boolean
  proceedLabel: string
  onProceed: () => void
}

export interface GrammarPanelProps {
  introText: string
  introTextDe: string
  ruleSummary: string
  ruleSummaryDe: string
  examples: { en: string; de: string }[]
  proceedLabel: string
  onProceed: () => void
}

interface ExerciseProps {
  item: ExerciseItem
  onComplete: (correct: boolean, givenAnswer?: string) => void
}
export interface FlashcardProps extends ExerciseProps {}
export interface FillTheGapProps extends ExerciseProps {}
export interface GrammarChoiceProps extends ExerciseProps {}
export interface MultipleChoiceProps extends ExerciseProps {}
export interface SentenceBuilderProps extends ExerciseProps {}
export interface SpeedRoundProps extends ExerciseProps {}

export interface FeedbackBoxProps {
  state: 'correct' | 'wrong'
  message: string
  correctAnswer?: string
  onContinue: () => void
  points: number
}

export interface MissionCompleteProps {
  mission: unknown
  allResults: unknown[]
  totalEarned: number
  onBackToHub: () => void
}

export interface SegmentReviewProps {
  segment: unknown
  phase: { title: string }
  results: unknown[]
  canGoBack: boolean
  onBack: () => void
  onForward: () => void
  onResume: () => void
}
