// Datumshilfen. Tage werden überall als Text "JJJJ-MM-TT" in lokaler Zeit gespeichert,
// damit Vergleiche per String funktionieren ("2026-12-03" < "2026-12-10").

const DAY_MS = 24 * 60 * 60 * 1000;

/** Datum → "JJJJ-MM-TT" (lokale Zeit). */
export function dayKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Heutiger Tag als "JJJJ-MM-TT". */
export function today() {
  return dayKey(new Date());
}

export function addDays(date, days) {
  return new Date(date.getTime() + days * DAY_MS);
}

/** Montag der Woche, in der `date` liegt (12 Uhr mittags, damit Zeitumstellungen nicht stören). */
export function mondayOf(date) {
  const monday = new Date(date);
  monday.setHours(12, 0, 0, 0);
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);
  return monday;
}

/** Wochentag mit Montag = 0 … Sonntag = 6. */
export function weekdayIndex(date) {
  return (date.getDay() + 6) % 7;
}

/** "2026-12-03" → "3.12." */
export function formatShortDate(key) {
  const [, month, day] = key.split("-");
  return `${Number(day)}.${Number(month)}.`;
}
