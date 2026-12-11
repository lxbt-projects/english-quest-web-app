import type { AnswerResult } from '../hooks/useMissionFlow'
import { groupByExerciseLabel } from '../progress/aggregate'

// ── Types ─────────────────────────────────────────────────────────────────────

interface ExerciseCSVRow {
  date: string
  mission: string
  exercise: string
  category: string
  maxPoints: number
  earnedPoints: number
  itemsCorrect: number
  itemsWrong: number
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Groups results by exerciseLabel, deduplicating by itemId so retest attempts
 * don't inflate scores (first occurrence of each itemId wins).
 */
function escapeCsvField(value: string | number): string {
  const str = String(value)
  // Wrap in quotes if it contains a comma, quote, or newline
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

function rowToCSV(row: ExerciseCSVRow): string {
  return [
    row.date,
    escapeCsvField(row.mission),
    escapeCsvField(row.exercise),
    row.category,
    row.maxPoints,
    row.earnedPoints,
    row.itemsCorrect,
    row.itemsWrong,
  ].join(',')
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Generates a CSV string from mission results.
 * Columns: Date, Mission, Exercise, Category, MaxPoints, EarnedPoints, ItemsCorrect, ItemsWrong
 */
export function generateCSV(allResults: AnswerResult[], missionTitle: string): string {
  const header = 'Date,Mission,Exercise,Category,MaxPoints,EarnedPoints,ItemsCorrect,ItemsWrong'
  const date = new Date().toISOString().split('T')[0] // YYYY-MM-DD

  const grouped = groupByExerciseLabel(allResults)
  const rows: string[] = [header]

  for (const [exerciseLabel, results] of grouped) {
    const first = results[0]
    const earnedPoints = results.reduce((sum, r) => sum + r.earnedPoints, 0)
    const maxPoints = results.reduce((sum, r) => sum + r.maxPoints, 0)
    const itemsCorrect = results.filter(r => r.correct).length
    const itemsWrong = results.filter(r => !r.correct).length

    rows.push(rowToCSV({
      date,
      mission: missionTitle,
      exercise: exerciseLabel,
      category: first.category,
      maxPoints,
      earnedPoints,
      itemsCorrect,
      itemsWrong,
    }))
  }

  return rows.join('\n')
}

/**
 * Triggers a CSV file download in the browser via the Blob API.
 */
export function downloadCSV(filename: string, csvContent: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
