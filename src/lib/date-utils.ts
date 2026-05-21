/**
 * Date Filtering Utilities
 *
 * Helpers for working with dates in local timezone.
 */

/**
 * Check if a date is today in local timezone
 * @param date - ISO date string or Date object
 * @returns true if the date is today
 */
export function isToday(date: string | Date): boolean {
  const inputDate = typeof date === "string" ? new Date(date) : date;
  const today = new Date();

  return (
    inputDate.getFullYear() === today.getFullYear() &&
    inputDate.getMonth() === today.getMonth() &&
    inputDate.getDate() === today.getDate()
  );
}

/**
 * Get start of today (00:00:00.000) as ISO string
 */
export function getStartOfToday(): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today.toISOString();
}

/**
 * Get end of today (23:59:59.999) as ISO string
 */
export function getEndOfToday(): string {
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return today.toISOString();
}
