// The calendar: a week, month, season or year of days, shaded by how rough they are.
import { L, LOCALE } from './i18n.js';
import { moonShade } from './glyphs.js';
import { themeFor } from './themes.js';
import { symbol } from './glance.js';
import * as F from './fmt.js';

// A day's overall score (0-100) to a word. Cut so that a typical year is mostly the middle three.
const LEVELS = [22, 33, 42, 52, 101].map((max, i) => [max, L.weather.levels[i]]);
export const level = (total) => LEVELS.findIndex(([max]) => total < max);
export const levelWord = (total) => LEVELS[level(total)][1];
export const levelKey = () => LEVELS.map(([, w], i) => `<span><i class="l${i}"></i>${w}</span>`).join('');

const locale = new Intl.Locale(navigator.language || LOCALE);
const FIRST = ((locale.getWeekInfo?.() || locale.weekInfo)?.firstDay ?? 7) % 7; // 0 is Sunday
export const addDays = (t, n) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime(); };
export const addMonths = (t, n) => { const d = new Date(t); return new Date(d.getFullYear(), d.getMonth() + n, 1).getTime(); };
export const midnight = (t) => new Date(t).setHours(0, 0, 0, 0);

const WEEKDAYS = Array.from({ length: 7 }, (_, i) => new Date(2023, 0, 1 + FIRST + i).getTime()); // 1 January 2023 was a Sunday
const heads = (f) => WEEKDAYS.map((t) => `<span class="wd" aria-hidden="true">${F.cap(f(t))}</span>`).join('');

export const weekdayHeads = () => heads(F.weekday);
export const weekdayColumn = (t) => ((new Date(t).getDay() - FIRST + 7) % 7) + 1;

const pic = (d) => `<span class="pic">${symbol(themeFor(d.lead, d.weak, 0).name, d.lead.body)}</span>`;
const suspect = (d) => { const n = themeFor(d.lead, d.weak, 0).name; return L.labels[n] || L.bodies[n].name; };
const phase = (d, halves) => {
  if (!d.quarter || (!halves && d.quarter.quarter % 2)) return '';
  const s = moonShade(d.quarter.quarter * 90, 8);
  return `<svg class="ph" viewBox="-12 -12 24 24" aria-hidden="true">${d.eclipse ? '<circle r="12" fill="#f5a03c"/>' : ''}<circle r="9.5" fill="#fffbe9"/><circle r="8" fill="#fffbe9" stroke="#3b0a1e" stroke-width="1.5"/><path d="${s.d}" transform="${s.flip}" fill="#3b0a1e"/></svg>`;
};
const num = (t) => new Date(t).getDate();

// day(t) gives the day starting at midnight t. now: midnight of the real today.
export function drawCalendar(el, { range, from, to, day, now }) {
  const open = (d, cls, inner) => `<button type="button" class="day ${cls} l${level(d.total)}${d.t === now ? ' today' : ''}" data-t="${d.t}" aria-label="${F.cap(F.dayLong(d.t))}. ${levelWord(d.total)}. ${d.title}.${d.phase ? ` ${d.phase}.` : ''}">${inner}</button>`;
  // Six rows whatever the month, so paging through months never moves what's underneath.
  const monthGrid = (m, cell) => {
    const lead = (new Date(m).getDay() - FIRST + 7) % 7, end = addMonths(m, 1), out = [];
    for (let t = m, i = 0; t < end; t = addDays(t, 1), i++) out.push(cell(day(t), i === 0 ? ` style="grid-column:${lead + 1}"` : ''));
    return out.join('');
  };
  const at = (html, style) => html.replace('<button', `<button${style}`);
  el.className = `calendar ${range}`;
  if (range === 'week') {
    const out = [];
    for (let t = from; t < to; t = addDays(t, 1)) { const d = day(t); out.push(open(d, 'card', `<span class="n">${F.cap(F.weekday(t))} ${num(t)}</span>${phase(d, true)}${pic(d)}<span class="who">${d.title}</span><span class="lv">${levelWord(d.total)}</span>`)); }
    el.innerHTML = out.join('');
  } else if (range === 'month') {
    el.innerHTML = heads(F.weekday) + monthGrid(from, (d, s) => at(open(d, 'cell', `<span class="n">${num(d.t)}</span>${phase(d, true)}${pic(d)}<span class="who">${suspect(d)}</span>`), s));
  } else {
    const out = [];
    for (let m = from; m < to; m = addMonths(m, 1)) {
      if (range === 'season') out.push(`<section class="mini"><h3>${F.cap(F.monthLong(m))}</h3><div class="grid">${heads(F.weekdayLetter)}${monthGrid(m, (d, s) => at(open(d, 'small', `<span class="n">${num(d.t)}</span>${phase(d, false)}`), s))}</div></section>`);
      else out.push(`<button type="button" class="mini" data-month="${m}" aria-label="${L.weather.open(F.monthYear(m))}"><strong>${F.cap(F.monthLong(m))}</strong><span class="grid">${monthGrid(m, (d, s) => `<i class="l${level(d.total)}${d.t === now ? ' today' : ''}"${s}></i>`)}</span></button>`);
    }
    el.innerHTML = out.join('');
  }
}
