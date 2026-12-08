// The planner's arithmetic: how good each coming day is for each kind of thing, and where to put them.
// This is electional astrology, done with the same moods as the rest of the page.
import * as S from './astro.js';
import { MOODS, effects } from './lore.js';
import { mood } from './causes.js';
import { addDays, midnight } from './calendar.js';

// avoid: moods that spoil it. like: moods it's a good answer to. moon: signs the Moon helps from, then hinders from.
// wax: +1 wants a growing Moon, -1 a shrinking one. idle: +1 if a void-of-course Moon spoils it, below 0 if that suits it.
// only: weekdays it can go on (0 is Sunday). best: weekdays it would rather have. gap: days to leave between two. big: one of these a day.
// norm: the average and spread of its raw score over 2024-2030. If you change anything else here, run normsFor() and paste in the results.
export const KINDS = {
  meeting: { icon: 'Mercury', avoid: 'C8 D7 A6 X4', moon: [[2, 6, 9, 10], [7, 11]], idle: 1, only: [1, 2, 3, 4, 5], gap: 3, big: true, norm: [-37.6, 14.6] },
  talk: { icon: 'Mars', avoid: 'A10 V8 X5 C5', moon: [[5, 6, 10], [0, 3, 7]], idle: 0.5, gap: 4, big: true, norm: [-36.7, 13.2] },
  start: { icon: 'Sun', avoid: 'D8 E7 F6 M4', moon: [[0, 4, 8], [11]], wax: 1, idle: 1, only: [1, 2, 3, 4, 5], gap: 5, big: true, norm: [-39.7, 15.7] },
  fix: { icon: 'Uranus', avoid: 'M10 U9 C5 D4', moon: [[1, 5, 9], [2, 8]], wax: -1, idle: 0.3, gap: 6, big: true, norm: [-35, 17.6] },
  solo: { icon: 'Saturn', avoid: 'F8 C8', like: 'A6 V7 L3', moon: [[5, 7, 9], [2, 4]], idle: -0.4, gap: 2, norm: [-25.2, 15.2] },
  creative: { icon: 'Neptune', avoid: 'F8 D4 X3', like: 'C5 L6', moon: [[2, 4, 6, 11], [9]], gap: 3, norm: [-26.9, 13.3] },
  chores: { icon: 'Pluto', avoid: 'F8 M4', like: 'S4 X4 D4', moon: [[5, 9], [8, 11]], wax: -1, idle: -0.8, best: [0, 6], gap: 5, norm: [-22.5, 12.2] },
  shop: { icon: 'Taurus', avoid: 'P10 C6 V4', moon: [[1, 6, 9], [4, 8, 11]], idle: 1, best: [6], gap: 7, norm: [-35.1, 13.3] },
  cook: { icon: 'Moon', avoid: 'M6 F6', like: 'S5 L4', moon: [[1, 3, 5], [0, 10]], best: [0], gap: 5, evening: true, norm: [-23.5, 13.5] },
  friends: { icon: 'Aquarius', avoid: 'A7 F7 V5 S4', moon: [[2, 6, 8, 10], [9]], best: [0, 5, 6], gap: 5, evening: true, norm: [-34.1, 12.6] },
  party: { icon: 'Jupiter', avoid: 'A8 F6 V5 M5', moon: [[2, 4, 6, 8], [5, 9]], wax: 1, only: [0, 5, 6], best: [6], gap: 10, big: true, evening: true, norm: [-33.4, 13.2] },
  date: { icon: 'Venus', avoid: 'A7 S6 X5 E5', moon: [[1, 3, 4, 6, 11], [5, 10]], best: [5, 6], gap: 5, evening: true, norm: [-34.4, 13.1] },
};
export const NAMES = Object.keys(KINDS);
// A believable month, for anyone who doesn't want to think about it.
export const TYPICAL = { meeting: 2, talk: 1, date: 1, friends: 2, chores: 3, shop: 1, fix: 1, cook: 2, solo: 2 };
for (const k of Object.values(KINDS)) { k.avoid = effects(k.avoid); k.like = effects(k.like || ''); }

const HOUR = S.HOUR;
export const iso = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const mean = (v, w) => { const n = w.reduce((a, b) => a + b, 0); return n ? v.reduce((a, x, i) => a + x * w[i], 0) / n : 0; };

function raw(k, d) {
  const v = k.evening ? d.evening : d.day, sign = k.evening ? d.eveSign : d.sign;
  return 0.35 * mean(v, k.like) - mean(v, k.avoid) + (k.moon[0].includes(sign) ? 9 : k.moon[1].includes(sign) ? -9 : 0) + (k.wax || 0) * (d.waxing ? 3 : -3) - (k.idle || 0) * 10 * d.idle;
}

// One day. v is its void-of-course spell, if it touches waking hours. fit: how good it is for each kind, where 0 is average and 1 is good.
export function readDay(t0, ctx, me, v = S.voidOfCourse(t0 + 14 * HOUR)) {
  const z = new Date(t0), at = (h) => new Date(z.getFullYear(), z.getMonth(), z.getDate(), h).getTime();
  const m = [10, 15, 20].map((h) => mood(at(h), ctx, me)), mix = (a, b) => a.map((x, i) => (x + b[i]) / 2);
  const from = Math.max(v.start, at(8)), to = Math.min(v.end, at(22));
  const d = {
    t: t0, id: iso(t0), weekday: z.getDay(), day: mix(m[0], m[1]), evening: mix(m[1], m[2]), all: MOODS.map((_, i) => (m[0][i] + m[1][i] + m[2][i]) / 3),
    sign: S.signOf(S.lon('Moon', at(13))), eveSign: S.signOf(S.lon('Moon', at(20))), waxing: S.moonAngle(at(13)) < 180,
    idle: Math.max(0, to - from) / (14 * HOUR), idleFrom: v.start > at(8) ? v.start : null, idleTo: v.end < at(22) ? v.end : null,
  };
  d.fit = Object.fromEntries(NAMES.map((n) => [n, (raw(KINDS[n], d) - KINDS[n].norm[0]) / KINDS[n].norm[1]]));
  return d;
}
// Nobody wants an important meeting on New Year's Eve.
const HOLIDAYS = ['12-24', '12-25', '12-26', '12-31', '01-01'];
export const allowed = (n, d) => !KINDS[n].only || (KINDS[n].only.includes(d.weekday) && (KINDS[n].only.includes(6) || !HOLIDAYS.includes(d.id.slice(5))));
// What a day is best and worst for.
export function suits(d) {
  const r = NAMES.filter((n) => allowed(n, d)).sort((a, b) => d.fit[b] - d.fit[a]);
  return { good: r.slice(0, 2), easy: r.slice(-2).reverse() };
}

// Place one thing without moving anything already placed. items: [{ k, id }], no: { kind: [ids that don't work] }.
// It asks for less and less: room between two of the same, then a day that isn't full.
export function place(k, items, no, days) {
  const K = KINDS[k], on = (d) => items.filter((i) => i.id === d.id), apart = (d) => Math.min(...items.filter((i) => i.k === k).map((i) => Math.abs(days.findIndex((x) => x.id === i.id) - days.indexOf(d))), 99);
  const ok = days.filter((d) => allowed(k, d) && !(no[k] || []).includes(d.id) && apart(d) > 0);
  const free = (d) => on(d).length < 2 && !(K.big && on(d).some((i) => KINDS[i.k].big));
  const worth = (d) => d.fit[k] + (K.best?.includes(d.weekday) ? 0.8 : 0) - 0.25 * on(d).length;
  for (const pool of [ok.filter((d) => free(d) && apart(d) >= K.gap), ok.filter(free), ok]) if (pool.length) return pool.reduce((a, b) => (worth(b) > worth(a) ? b : a)).id;
  return null;
}

// Why that day: moods that usually spoil this and are low, and a helpful Moon.
export function reasons(k, d, days) {
  const K = KINDS[k], at = (x) => (K.evening ? x.evening : x.day), sign = K.evening ? d.eveSign : d.sign;
  const low = MOODS.map((m, i) => ({ key: m.key, gain: K.avoid[i] * (days.reduce((a, x) => a + at(x)[i], 0) / days.length - at(d)[i]) })).filter((x) => x.gain > 2).sort((a, b) => b.gain - a.gain);
  return { moon: K.moon[0].includes(sign) ? sign : null, low: low.slice(0, 2).map((x) => x.key) };
}

export function normsFor(days) {
  return Object.fromEntries(NAMES.map((n) => { const r = days.map((d) => raw(KINDS[n], d)), m = r.reduce((a, b) => a + b, 0) / r.length; return [n, [+m.toFixed(1), +Math.sqrt(r.reduce((a, b) => a + (b - m) ** 2, 0) / r.length).toFixed(1)]]; }));
}
export const stretch = (now, n, ctx, me) => {
  const out = []; let v = null;
  for (let i = 0; i < n; i++) { const t = addDays(midnight(now), i); if (!v || v.end < t + 8 * HOUR) v = S.voidOfCourse(t + 14 * HOUR); out.push(readDay(t, ctx, me, v)); }
  return out;
};
