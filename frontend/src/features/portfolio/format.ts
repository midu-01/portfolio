/**
 * Date formatting for the portfolio. Backend `LocalDate` fields arrive as
 * `'YYYY-MM-DD'` strings; we parse the parts directly (rather than
 * `new Date(str)`) to avoid UTC-parsing shifting the month in negative
 * timezones. A null `endDate` renders as "Present".
 */

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

/** '2025-11-01' → 'Nov 2025'. Returns '' for null/malformed input. */
export function formatMonthYear(date: string | null): string {
  if (!date) return ''
  const [year, month] = date.split('-')
  const m = Number(month)
  if (!year || Number.isNaN(m) || m < 1 || m > 12) return year ?? ''
  return `${MONTHS[m - 1]} ${year}`
}

/** '2025-11-01' → '2025'. Returns '' for null/malformed input. */
export function formatYear(date: string | null): string {
  if (!date) return ''
  return date.split('-')[0] ?? ''
}

/**
 * A start–end label for experiences, projects, and education. A null `end`
 * becomes "Present"; a null `start` yields just the end (or '').
 */
export function formatDateRange(
  start: string | null,
  end: string | null
): string {
  const startLabel = formatMonthYear(start)
  const endLabel = end ? formatMonthYear(end) : 'Present'
  if (!startLabel) return end ? endLabel : ''
  return `${startLabel} — ${endLabel}`
}
