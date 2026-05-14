/**
 * Format an ISO date string to a readable local date
 * e.g. "2026-05-09T20:12:17.929Z" → "May 9, 2026"
 */
export const formatDate = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Format an ISO date string to date + time
 * e.g. "May 9, 2026, 10:12 PM"
 */
export const formatDateTime = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Format large numbers with commas
 * e.g. 1234567 → "1,234,567"
 */
export const formatNumber = (n) => {
  if (n == null) return '0'
  return n.toLocaleString('en-US')
}
