/**
 * Welcome and Hub copy, approved 15 Sep 2026.
 * Source of truth: designs/hub-copy-draft.md. Change it there first.
 *
 * Bilingual rules (designs/references/copy.md):
 *  - character speech: English shown, German behind "Auf Deutsch zeigen"
 *  - gating strings (lock conditions, titles): German paired, always visible
 *  - status words (Done, In progress): English only
 */

export interface Bilingual {
  en: string
  de: string
}

export const welcomeCopy = {
  speech: {
    en:
      'Welcome to Meriwood Academy. Tonight, you step through doors most will never see — into a school of secrets, skill, and shadow.\n' +
      'A true master thief is not merely swift of hand, but possesses heart and cleverness. The mystery begins now. If you are ready, pick your mission.\n' +
      'Before you start: what is your name?',
    de:
      'Willkommen zur Meriwood Academy. Heute Nacht tretet ihr durch Türen, die die meisten nie sehen werden — in eine Schule der Geheimnisse, des Könnens und der Schatten.\n' +
      'Ein wahrer Meisterdieb ist nicht bloß flink mit den Händen, sondern besitzt Herz und Klugheit. Euer erstes Rätsel beginnt jetzt. Wählt eure Mission.\n' +
      'Noch etwas: Wie heißt du?',
  },
  nameLabel: { en: 'Your name', de: 'Dein Name' },
  enterButton: { en: 'Enter the Academy', de: 'Die Akademie betreten' },
  /** The one and only line that uses the child's name. */
  handover: (name: string): Bilingual => ({
    en: `Good. Very good, ${name}. Your first missions are waiting.`,
    de: `Gut. Sehr gut, ${name}. Deine ersten Missionen warten.`,
  }),
  returning: {
    en: 'Back again. Which one of you is it?',
    de: 'Schon wieder da. Wer von euch ist es?',
  },
  someoneNew: { en: 'Someone new', de: 'Jemand Neues' },
}

/** One line per shipped mission, shown under its title on the Hub. */
export const missionBlurbs: Record<string, Bilingual> = {
  'mission-1': {
    en: 'A letter on the nightstand. No name on it.',
    de: 'Ein Brief auf dem Nachttisch. Kein Name darauf.',
  },
  'mission-2': {
    en: 'One shopping list. One shop. And Vivienne.',
    de: 'Eine Einkaufsliste. Ein Laden. Und Vivienne.',
  },
  'mission-3': {
    en: 'One day, every talent. Show us what you can do.',
    de: 'Ein Tag, alle Talente. Zeig uns, was du kannst.',
  },
  'mission-4': {
    en: 'A room nobody knows.',
    de: 'Ein Raum, den keiner kennt.',
  },
  'mission-5': {
    en: 'One night a year, nobody walks alone.',
    de: 'Eine Nacht im Jahr geht niemand allein.',
  },
  'mission-6': {
    en: 'One place left in the band, and two days.',
    de: 'Ein freier Platz in der Band, und zwei Tage Zeit.',
  },
}

/**
 * Rows for missions that have no data file yet. They stay visible and locked,
 * and always name what opens them (rule/nav-locked-rows-state-their-condition).
 */
export interface PlannedRow {
  id: string
  label: string
  title: Bilingual
  condition: Bilingual
}

export const plannedRows: PlannedRow[] = [
  {
    id: 'more-missions',
    label: 'More missions',
    title: { en: '', de: 'Weitere Missionen' },
    condition: {
      en: 'Finish Mission 6 to open.',
      de: 'Schließe Mission 6 ab, um sie zu öffnen.',
    },
  },
]

/** Mission 3 exists as a row but has no content yet: the end-of-content state. */
export const missionThreeComingSoon: Bilingual = {
  en: 'Coming soon. Vivienne is still planning it.',
  de: 'Kommt bald. Vivienne plant sie noch.',
}

export interface GuideLine {
  character: string
  line: Bilingual
}

export const guideLines = {
  nothingStarted: {
    character: 'Director Magnus Vale',
    line: {
      en: 'Two missions are ready for you. Pick one. There is no wrong door.',
      de: 'Zwei Missionen warten auf dich. Such dir eine aus. Es gibt keine falsche Tür.',
    },
  } as GuideLine,

  inProgress: {
    'mission-1': {
      character: 'Director Magnus Vale',
      line: {
        en: 'The midnight letter is still waiting. Finish what you started.',
        de: 'Der Mitternachtsbrief wartet noch. Bring zu Ende, was du angefangen hast.',
      },
    },
    'mission-2': {
      character: 'Director Magnus Vale',
      line: {
        en: 'Vivienne is still in the shop. She does not like waiting.',
        de: 'Vivienne ist noch im Laden. Sie wartet nicht gern.',
      },
    },
    'mission-3': {
      character: 'Vivienne',
      line: {
        en: 'You stopped halfway. Keep going.',
        de: 'Du hast mittendrin aufgehört. Mach weiter.',
      },
    },
    'mission-5': {
      character: 'Zara',
      line: {
        en: 'Are you also scared like me?',
        de: 'Hast Du auch solche Angst wie ich?',
      },
    },
  } as Record<string, GuideLine>,

  /** Keyed by the mission that is already done. */
  oneDone: {
    'mission-1': {
      character: 'Director Magnus Vale',
      line: {
        en: 'Good. Very good. You are back. Now go shopping. Vivienne is waiting.',
        de: 'Gut. Sehr gut. Du bist zurück. Jetzt geh einkaufen. Vivienne wartet.',
      },
    },
    'mission-2': {
      character: 'Director Magnus Vale',
      line: {
        en: 'You survived the shop. And Vivienne. Impressive. But there is still something waiting under your bed.',
        de: 'Du hast den Laden überlebt. Und Vivienne. Beeindruckend. Aber unter dem Bett liegt noch etwas für Dich.',
      },
    },
  } as Record<string, GuideLine>,

  /**
   * Keyed by the mission that was just finished: the guide who introduces
   * whatever comes next. Mission 2 hands over to Vivienne, Mission 3 to the
   * twins, Mission 4 to Zara, Mission 5 back to Vivienne. The first four
   * lines are approved in section 3 of designs/hub-copy-draft.md; the
   * Mission 5 handover is proposed there and waits for the author.
   */
  afterDone: {
    'mission-2': {
      character: 'Vivienne',
      line: {
        en: "You're late. Mission 3 is your first competition. Let's see how brave you are.",
        de: 'Du bist spät dran. Mission 3 ist dein erster Wettbewerb. Zeig, wie mutig du bist.',
      },
    },
    'mission-3': {
      character: 'Wren & Wesley',
      line: {
        en: 'Wren: There is a hidden room nobody could find… Wesley: Can you?',
        de: 'Wren: Es gibt einen versteckten Raum, den niemand finden konnte … Wesley: Findest du ihn?',
      },
    },
    'mission-4': {
      character: 'Zara',
      line: {
        en: "I don't like scary pumpkins. Do you?",
        de: 'Ich mag keine gruseligen Kürbisse. Und du?',
      },
    },
    'mission-5': {
      character: 'Vivienne',
      line: {
        en: 'The band is one member short and the party is on Friday.',
        de: 'Der Band fehlt ein Mitglied, und die Party ist am Freitag.',
      },
    },
  } as Record<string, GuideLine>,

  /**
   * Every shipped mission finished. Approved by the author, 14 Nov 2026 (section 3
   * and decision 19 of designs/hub-copy-draft.md). The only line that points
   * at no mission, because there is none left to point at.
   */
  allDone: {
    character: 'Director Magnus Vale',
    line: {
      en: 'Every mission is done. Rest. The Academy will have more for you.',
      de: 'Alle Missionen sind geschafft. Ruh dich aus. Die Akademie hat noch mehr für dich.',
    },
  } as GuideLine,
}

export const hubChrome = {
  addName: { en: '+ Add a name', de: '+ Namen hinzufügen' },
  /** Replaced "Playing as <name>" in the profile strip on 20 Nov 2026. */
  dashboard: 'Dashboard',
  playingAs: (name: string) => `Playing as ${name}`,
  done: 'Done',
  inProgress: 'In progress',
  locked: 'Locked',
  playAgain: 'Play again',
  start: 'Start',
  continueLabel: 'Continue',
  allMissions: 'All missions',
  back: 'Back',
}
