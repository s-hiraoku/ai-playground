import { format, parseISO } from 'date-fns'

/**
 * Format a date string to a human-readable format
 * @param dateString - ISO date string
 * @param formatString - date-fns format string (default: 'MMMM dd, yyyy')
 */
export function formatDate(dateString: string, formatString = 'MMMM dd, yyyy'): string {
  try {
    const date = parseISO(dateString)
    return format(date, formatString)
  } catch (error) {
    console.error('Error formatting date:', error)
    return dateString
  }
}

/**
 * Get relative time string (e.g., "2 days ago")
 * @param dateString - ISO date string
 */
export function getRelativeTime(dateString: string): string {
  try {
    const date = parseISO(dateString)
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diffInSeconds < 60) return 'just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 604800)} weeks ago`
    if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)} months ago`

    return `${Math.floor(diffInSeconds / 31536000)} years ago`
  } catch (error) {
    console.error('Error getting relative time:', error)
    return dateString
  }
}
