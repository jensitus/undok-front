function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

/**
 * Formats the local calendar day of `date` as `dd.MM.yyyy`.
 *
 * `Date#getMonth()` is zero-based (January is 0), so the month has to be incremented.
 */
export function formatDate(date: Date): string {
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
}

/**
 * Formats `date` as `dd.MM.yyyy-HH.mm` using local time.
 */
export function formatDateTime(date: Date): string {
  return `${formatDate(date)}-${pad(date.getHours())}.${pad(date.getMinutes())}`;
}
