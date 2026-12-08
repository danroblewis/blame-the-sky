import { DAY } from './astro.js';
const f = (o) => { const x = new Intl.DateTimeFormat(undefined, o); return (t) => x.format(new Date(t)); };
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
  if (d === 0) return `today at ${time(t)}`;
  if (Math.abs(d) < 200) return day(t);
  return dayYear(t);
}
export const inDays = (n) => (n === 0 ? 'today' : n === 1 ? 'in one day' : `in ${n} days`);
export const cap = (s) => s[0].toUpperCase() + s.slice(1);
export const list = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1));
