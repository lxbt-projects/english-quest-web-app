import type { TrackerEvent, TrackerEventName } from './types'

/**
 * The child's sheet is the single source of truth for everything the app
 * remembers: who the children are, where each one got to, and every answer
 * they gave. It is an append-only log — the app never rewrites a row — which
 * is why it can be the only file. Position and score are derived from it at
 * load time by `deriveProgress.ts`.
 *
 * Changing this column order breaks files written by an earlier version. The
 * reader maps by header name rather than position, so adding a column at the
 * end is safe; renaming or removing one is not.
 */
export const TRACKER_COLUMNS = [
  'Timestamp',
  'Profile',
  'Profile id',
  'Mission',
  'Phase',
  'Segment',
  'Item',
  'Event',
  'Answer given',
  'Correct',
  'Points',
] as const

function escapeCell(value: string | number): string {
  const text = String(value ?? '')
  // Quote when the cell could break the row, and double any inner quote.
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function trackerHeaderRow(): string {
  return TRACKER_COLUMNS.join(',')
}

export function trackerEventRow(event: TrackerEvent): string {
  return [
    event.timestamp ?? new Date().toISOString(),
    event.profileName,
    event.profileId,
    event.missionId,
    event.phase,
    event.segment,
    event.item,
    event.event,
    event.answerGiven,
    event.correct,
    event.points,
  ]
    .map(escapeCell)
    .join(',')
}

/** File-system-safe filename for a profile: stable id first, name as a hint. */
export function trackerFileName(profileId: string, profileName: string): string {
  const slug = profileName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return slug ? `${profileId}-${slug}.csv` : `${profileId}.csv`
}

/**
 * Names match case- and whitespace-insensitively, so "Kid A", "kid a" and
 * " Kid A " are the same child rather than three silent profiles.
 */
export function normaliseProfileName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase()
}

// ── Reading back ─────────────────────────────────────────────────────────────

/** Splits one CSV line, honouring quoted cells and doubled inner quotes. */
function splitRow(line: string): string[] {
  const cells: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < line.length; i += 1) {
    const char = line[i]
    if (quoted) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          cell += '"'
          i += 1
        } else {
          quoted = false
        }
      } else {
        cell += char
      }
    } else if (char === '"') {
      quoted = true
    } else if (char === ',') {
      cells.push(cell)
      cell = ''
    } else {
      cell += char
    }
  }
  cells.push(cell)
  return cells
}

const EVENT_NAMES: TrackerEventName[] = [
  'created',
  'start',
  'resume',
  'answer',
  'segment',
  'back',
  'complete',
]

/**
 * Reads a tracker sheet back into events. Unreadable rows are skipped rather
 * than thrown: the file is meant to be opened and read by a person, and one
 * hand-edited line must never stop a child from playing.
 *
 * `fallbackProfileId` covers sheets written before the "Profile id" column
 * existed, where the id lives only in the filename.
 */
export function parseTrackerCsv(text: string, fallbackProfileId = ''): TrackerEvent[] {
  const lines = text.split(/\r?\n/).filter(line => line.trim() !== '')
  if (lines.length === 0) return []

  const header = splitRow(lines[0]).map(cell => cell.trim())
  const at = (row: string[], column: string): string => {
    const index = header.indexOf(column)
    return index === -1 ? '' : (row[index] ?? '').trim()
  }

  const events: TrackerEvent[] = []
  for (const line of lines.slice(1)) {
    const row = splitRow(line)
    const name = at(row, 'Event') as TrackerEventName
    if (!EVENT_NAMES.includes(name)) continue

    const points = at(row, 'Points')
    const correct = at(row, 'Correct')
    events.push({
      timestamp: at(row, 'Timestamp'),
      profileName: at(row, 'Profile'),
      profileId: at(row, 'Profile id') || fallbackProfileId,
      missionId: at(row, 'Mission'),
      phase: at(row, 'Phase'),
      segment: Number.parseInt(at(row, 'Segment'), 10) || 0,
      item: at(row, 'Item'),
      event: name,
      answerGiven: at(row, 'Answer given'),
      correct: correct === 'yes' || correct === 'no' ? correct : '',
      points: points === '' ? '' : Number(points),
    })
  }
  return events
}
