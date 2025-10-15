import { format, isToday, isTomorrow, isPast, differenceInDays } from 'date-fns';

/**
 * Formats a date for display
 */
export function formatDate(date: Date): string {
  if (isToday(date)) {
    return 'Today';
  }

  if (isTomorrow(date)) {
    return 'Tomorrow';
  }

  return format(date, 'MMM d, yyyy');
}

/**
 * Formats a date with time
 */
export function formatDateTime(date: Date): string {
  return format(date, 'MMM d, yyyy h:mm a');
}

/**
 * Gets a relative time string (e.g., "2 days ago")
 */
export function getRelativeTime(date: Date): string {
  const now = new Date();
  const days = differenceInDays(now, date);

  if (days === 0) {
    return 'Today';
  } else if (days === 1) {
    return 'Yesterday';
  } else if (days < 7) {
    return `${days} days ago`;
  } else if (days < 30) {
    const weeks = Math.floor(days / 7);
    return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
  } else if (days < 365) {
    const months = Math.floor(days / 30);
    return months === 1 ? '1 month ago' : `${months} months ago`;
  } else {
    const years = Math.floor(days / 365);
    return years === 1 ? '1 year ago' : `${years} years ago`;
  }
}

/**
 * Checks if a date is in the past
 */
export function isOverdue(date: Date): boolean {
  return isPast(date) && !isToday(date);
}

/**
 * Gets the number of days until a date
 */
export function getDaysUntil(date: Date): number {
  return differenceInDays(date, new Date());
}
