export const restaurantTimeZone = 'Europe/Rome';

const serviceDateFormatter = new Intl.DateTimeFormat('sv-SE', {
  timeZone: restaurantTimeZone, year: 'numeric', month: '2-digit', day: '2-digit',
});

export function serviceDate() {
  return serviceDateFormatter.format(new Date());
}

export function formatServiceDate(date, locale) {
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', dateStyle: 'full' })
    .format(new Date(`${date}T00:00:00Z`));
}
