import { DAY } from './astro.js';
import { L, LOCALE } from './i18n.js';
// Spanish and Portuguese abbreviate with full stops ("qui., 10 de dez.", "p. m."), which read as the end of a sentence. Drop them.
const short = (s) => (L.locale === 'en' ? s : s.replace(/([ap])\.\s?m\./g, '$1m').replace(/\./g, '').replace(/ de /g, ' '));
const f = (o) => { const x = new Intl.DateTimeFormat(LOCALE, o), tidy = o.month === 'long' || o.weekday === 'long' ? (s) => s : short; return (t) => tidy(x.format(new Date(t))); };
export const num = (n, digits) => n.toLocaleString(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false });
export const day = f({ weekday: 'short', day: 'numeric', month: 'short' });
export const dayLong = f({ weekday: 'long', day: 'numeric', month: 'long' });
export const dayYear = f({ day: 'numeric', month: 'short', year: 'numeric' });
export const month = f({ month: 'short' });
export const monthLong = f({ month: 'long' });
export const monthYear = f({ month: 'long', year: 'numeric' });
export const monthShortYear = f({ month: 'short', year: 'numeric' });
export const weekday = f({ weekday: 'short' });
export const weekdayLetter = f({ weekday: 'narrow' });
export const dayMonth = f({ day: 'numeric', month: 'short' });
export const time = f({ hour: 'numeric', minute: '2-digit' });
export const full = f({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
const midnight = (t) => new Date(t).setHours(0, 0, 0, 0);
export const daysApart = (a, b) => Math.round((midnight(b) - midnight(a)) / DAY);
// A date as seen from `now`: "today at 4:52 PM", "Thu, Dec 10", "Feb 9, 2028".
export function rel(t, now) {
  const d = daysApart(now, t);
  if (d === 0) return L.todayAt(time(t));
  if (Math.abs(d) < 200) return L.onDay(day(t));
  return L.onDay(dayYear(t));
}
export const { cap, list } = L;
