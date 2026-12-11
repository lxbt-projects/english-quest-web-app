import { describe, it, expect } from 'vitest'
import {
  trackerEventRow,
  trackerHeaderRow,
  trackerFileName,
  normaliseProfileName,
  parseTrackerCsv,
} from './csv'
import type { TrackerEvent } from './types'

const base: TrackerEvent = {
  timestamp: '2026-10-30T09:00:00.000Z',
  profileId: 'p1',
  profileName: 'Kid A',
  missionId: 'mission-2',
  phase: 'Vocabulary Pack A: Shopping Talk',
  segment: 3,
  item: 'ex-1-1-2',
  event: 'answer',
  answerGiven: 'wert sein',
  correct: 'yes',
  points: 1,
}

describe('tracker csv', () => {
  it('writes the agreed column order', () => {
    expect(trackerHeaderRow()).toBe(
      'Timestamp,Profile,Profile id,Mission,Phase,Segment,Item,Event,Answer given,Correct,Points',
    )
  })

  it('writes one row per event', () => {
    expect(trackerEventRow(base)).toBe(
      '2026-10-30T09:00:00.000Z,Kid A,p1,mission-2,Vocabulary Pack A: Shopping Talk,3,ex-1-1-2,answer,wert sein,yes,1',
    )
  })

  it('quotes cells that would break the row', () => {
    const row = trackerEventRow({ ...base, answerGiven: 'ein paar, vielleicht' })
    expect(row).toContain('"ein paar, vielleicht"')
  })

  it('doubles inner quotes', () => {
    const row = trackerEventRow({ ...base, answerGiven: 'she said "no"' })
    expect(row).toContain('"she said ""no"""')
  })

  it('names the file by stable id first', () => {
    expect(trackerFileName('p1', 'Kid A')).toBe('p1-kid-a.csv')
    expect(trackerFileName('p2', 'Jörg Über')).toBe('p2-jorg-uber.csv')
    expect(trackerFileName('p3', '???')).toBe('p3.csv')
  })

  it('treats case and spacing differences as the same child', () => {
    expect(normaliseProfileName('  Kid A ')).toBe(normaliseProfileName('kid a'))
    expect(normaliseProfileName('Kid A')).not.toBe(normaliseProfileName('Kdi A'))
  })

  it('reads back exactly what it wrote, commas and quotes included', () => {
    const awkward = { ...base, answerGiven: 'she said "no", twice' }
    const text = [trackerHeaderRow(), trackerEventRow(awkward)].join('\n')
    expect(parseTrackerCsv(text)).toEqual([awkward])
  })

  it('skips rows it cannot read rather than failing the whole sheet', () => {
    const text = [
      trackerHeaderRow(),
      'not a row at all',
      trackerEventRow(base),
    ].join('\n')
    expect(parseTrackerCsv(text)).toHaveLength(1)
  })

  it('takes the profile id from the filename for sheets written without that column', () => {
    const text = [
      'Timestamp,Profile,Mission,Phase,Segment,Item,Event,Answer given,Correct,Points',
      '2026-10-30T09:00:00.000Z,Kid A,mission-1,Phase,2,ex-1-1-1,answer,Brief,yes,1',
    ].join('\n')
    expect(parseTrackerCsv(text, 'p4')[0].profileId).toBe('p4')
  })
})
