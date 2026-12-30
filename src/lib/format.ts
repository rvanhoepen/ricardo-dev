const longDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const shortDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
});

/** e.g. "2 December 2026" */
export function formatDate(date: Date) {
  return longDate.format(date);
}

/** e.g. "2 Dec" */
export function formatShortDate(date: Date) {
  return shortDate.format(date);
}
