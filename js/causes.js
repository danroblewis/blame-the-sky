// Turns the sky at a given moment into a ranked list of things to blame, and into a mood vector.
import * as S from './astro.js';
import { MOODS, RETRO, PAIRS, MOON_PAIRS, PHASES, SIGN, HOUSES, TROUBLES, effects, houseOf } from './lore.js';
import { L } from './i18n.js';
import { num } from './fmt.js';
const { DAY } = S, say = L.causes;

const fxCache = new Map();
const fx = (s) => fxCache.get(s) || (fxCache.set(s, effects(s)), fxCache.get(s));
const bell = (dt, width) => Math.exp(-((dt / width) ** 2));

// Everything slow to find, gathered once for a stretch of time.
export function makeContext(from, to) {
  const a = from - 35 * DAY, b = to + 35 * DAY;
  const retro = [];
  for (const p of S.RETRO_BODIES) retro.push(...S.retrogrades(p, from - 90 * DAY, to + 90 * DAY)); // wide enough to catch shadows
  for (const r of retro) if (['Mercury', 'Venus', 'Mars'].includes(r.body)) r.shadow = S.shadow(r);
  return { from, to, retro, quarters: S.quarters(a, b), eclipses: S.eclipses(a, b) };
}

// The same cause as it lands on someone with the Sun in sign `me`.
const ruledBy = (me, c) => c.body === SIGN[me].ruler || c.body2 === SIGN[me].ruler;
function personal(c, me) {
  const h = HOUSES[houseOf(c.at, me) - 1];
  return { ...c, conf: Math.min(0.97, c.conf * h.weight * (ruledBy(me, c) ? 1.12 : 1)), fx: c.fx.map((v, i) => 0.8 * v + 0.35 * h.fx[i]) };
}

// Each cause: id, body (for its medal), culprit (who the headline blames), at (the sign it happens in), conf 0..1, fx (mood vector), text().
// me: the reader's sign, or null for everyone.
export function causesAt(t, ctx, { detail = false, me = null } = {}) {
  const out = [];
  const add = (c) => { if (Math.abs(c.conf) > 0.02) out.push({ at: S.signOf(S.lon(c.body, t)), ...c, fx: fx(c.fx) }); };

  // Eclipses
  for (const e of ctx.eclipses) {
    const dt = (t - e.t) / DAY, big = e.kind === 'total' || e.kind === 'annular' ? 1 : e.kind === 'partial' ? 0.95 : 0.88;
    const conf = 0.97 * big * Math.max(bell(dt, 4), 0.6 * bell(dt, 13));
    if (conf > 0.1) add({
      id: 'eclipse' + e.t, kind: 'eclipse', body: e.type === 'lunar' ? 'Moon' : 'Sun', at: e.sign, culprit: { who: 'eclipse' }, conf, fx: 'V10 X7 S5 F5 L4 M3 U8 E9',
      start: e.t - 12 * DAY, peak: e.t, end: e.t + 12 * DAY,
      text: () => say.eclipse({ e, when: dt < -1.5 ? -1 : dt > 1.5 ? 1 : 0 }),
    });
  }

  // Moon phase. One entry, for the nearest quarter.
  const q = ctx.quarters.reduce((best, x) => (Math.abs(x.t - t) < Math.abs(best.t - t) ? x : best), ctx.quarters[0]);
  if (q) {
    const P = PHASES[q.quarter], dt = (t - q.t) / DAY, width = q.quarter === 2 ? 2.6 : q.quarter === 0 ? 2.2 : 1.6;
    const superMoon = q.quarter % 2 === 0 && q.km < 362000;
    const conf = Math.min(0.97, P.w * (0.12 + 0.88 * bell(dt, width)) * (superMoon ? 1.04 : 1));
    const eclipsed = ctx.eclipses.some((e) => Math.abs(e.t - q.t) < DAY);
    add({
      id: 'phase', kind: 'moon', body: 'Moon', at: q.sign, culprit: { who: q.quarter === 0 ? 'newmoon' : q.quarter === 2 ? 'fullmoon' : 'Moon' }, conf: eclipsed ? conf * 0.8 : conf, fx: P.fx,
      start: q.t - width * DAY, peak: q.t, end: q.t + width * DAY,
      text: () => say.phase({
        quarter: q.quarter, sign: q.sign, when: Math.abs(dt) < 0.5 ? 'exact' : Math.abs(dt) > width ? 'far' : dt < 0 ? 'before' : 'after',
        phase: S.phase(t), isSuper: superMoon, angle: Math.round(S.moonAngle(t)), lit: Math.round(S.moonLit(t) * 100), km: Math.round(q.km / 100) * 100,
      }),
    });
  }

  // Retrogrades, stations and shadows
  const active = [];
  for (const r of ctx.retro) {
    const R = RETRO[r.body], inside = t >= r.start && t < r.end;
    if (inside) active.push(r);
    const dS = (t - r.start) / DAY, dE = (t - r.end) / DAY, atStart = Math.abs(dS) < Math.abs(dE);
    const near = Math.abs(atStart ? dS : dE), station = R.station * bell(near, R.days);
    let conf = Math.max(inside ? R.w : 0, station), shade = false;
    if (!inside && r.shadow && t > r.shadow.pre && t < r.shadow.post) {
      const s = R.w * 0.52 * (t < r.start ? (t - r.shadow.pre) / (r.start - r.shadow.pre) : (r.shadow.post - t) / (r.shadow.post - r.end));
      if (s > conf) { conf = s; shade = true; }
    }
    if (conf < 0.04) continue;
    const turning = near < R.days * 0.9 && !shade;
    add({
      id: 'rx' + r.body, kind: 'retro', body: r.body, culprit: { who: r.body }, retro: inside, conf, fx: R.fx,
      start: inside || turning ? (turning && !inside ? (atStart ? r.start - R.days * DAY : r.end) : r.start) : t < r.start ? r.shadow?.pre ?? r.start - R.days * DAY : r.end,
      peak: atStart ? r.start : r.end,
      end: inside ? r.end : t < r.start ? r.end : shade ? r.shadow.post : r.end + R.days * DAY,
      text: () => say.retro({
        body: r.body, startsLater: t < r.start, endsLater: t < r.end, from: S.dms(r.startLon), to: S.dms(r.endLon),
        state: turning ? (atStart ? (dS < 0 ? 'toRetro' : 'inRetro') : dE < 0 ? 'toDirect' : 'inDirect') : shade ? (t < r.start ? 'shadowBefore' : 'shadowAfter') : inside ? 'retrograde' : 'slowing',
      }),
    });
  }
  const majors = active.filter((r) => r.body !== 'Chiron');
  if (majors.length >= 3) add({
    id: 'pileup', kind: 'retro', body: majors[0].body, culprit: { who: 'retrogrades' }, retro: true, conf: [0, 0, 0, 0.36, 0.5, 0.64, 0.75, 0.82, 0.85][majors.length], fx: 'F6 C5 S3 V3 M3 D9',
    start: Math.max(...majors.map((r) => r.start)), peak: t, end: Math.min(...majors.map((r) => r.end)),
    text: () => say.pileup({ planets: majors.map((r) => r.body) }),
  });

  // Aspects between planets. Easy ones count as relief.
  for (const x of S.aspectsAt(t)) {
    const moon = x.a === 'Moon' || x.b === 'Moon', other = x.a === 'Moon' ? x.b : x.a;
    const P = moon ? MOON_PAIRS[other] : PAIRS[`${x.a} ${x.b}`];
    if (!P || !P[0]) continue;
    const force = { 0: 1, 90: 1, 180: 0.95, 120: 0.5, 60: 0.3 }[x.asp.angle];
    const conf = P[0] * force * Math.pow(x.closeness, 0.8) * (moon ? 1.05 : 1.25);
    const base = { id: `asp${x.a}${x.b}`, kind: 'aspect', body: moon ? 'Moon' : x.a, body2: moon ? other : x.b, aspect: x, conf, fx: P[1], relief: !x.asp.hard, culprit: { who: moon ? 'Moon' : x.a, with: moon ? other : x.b } };
    if (detail) Object.assign(base, S.aspectSpan(x, t));
    add({ ...base, text: () => say.aspect({ a: base.body, b: base.body2, pair: moon ? null : `${x.a} ${x.b}`, angle: x.asp.angle, hard: x.asp.hard, orb: num(x.orb, 1), applying: S.applying(x, t) }) });
  }

  // Moon sign, and a Moon out of bounds
  const ms = S.signOf(S.lon('Moon', t)), hot = [3, 7, 9, 11].includes(ms);
  const moonSpan = detail ? S.signSpan('Moon', t) : {};
  add({ id: 'moonsign', kind: 'moon', body: 'Moon', sign: ms, culprit: { who: 'Moon' }, conf: hot ? 0.34 : 0.26, fx: SIGN[ms].fx, ...moonSpan, text: () => say.moonSign({ sign: ms, mode: SIGN[ms].mode, element: SIGN[ms].el, ruler: SIGN[ms].ruler }) });
  const dec = S.declination('Moon', t), over = Math.abs(dec) - S.obliquity(t);
  if (over > 0) add({ id: 'oob', kind: 'moon', body: 'Moon', culprit: { who: 'Moon' }, conf: 0.3 + Math.min(0.14, over * 0.025), fx: 'V8 M2 A2 U6', text: () => say.outOfBounds({ dec: num(Math.abs(dec), 1), north: dec > 0, max: num(S.obliquity(t), 1) }) });

  // Planets crossing into a new sign, or hanging on the last degree of one
  for (const b of ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']) {
    const d = S.norm(S.lon(b, t)) % 30, v = Math.abs(S.speed(b, t)), s = S.signOf(S.lon(b, t));
    const slow = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'].includes(b), w = slow ? 0.42 : b === 'Sun' ? 0.2 : 0.28;
    if (d < 1) add({ id: 'in' + b, kind: 'ingress', body: b, sign: s, culprit: { who: b }, conf: w * (1 - d * 0.5), fx: 'V5 C3 X2 U3', text: () => say.firstDegree({ body: b, sign: s, deg: num(d, 1), speed: num(v, 2) }) });
    else if (d >= 29) add({ id: 'end' + b, kind: 'ingress', body: b, sign: s, culprit: { who: b }, conf: w * 1.05 * (0.6 + 0.4 * (d - 29)), fx: 'X6 V4 F2 E7', text: () => say.lastDegree({ body: b, sign: s, deg: num(d, 1) }) });
  }

  // Four or more planets crowded into one sign
  const crowd = new Array(12).fill(0).map(() => []);
  for (const b of S.TEN) crowd[S.signOf(S.lon(b, t))].push(b);
  crowd.forEach((list, s) => { if (list.length >= 4) add({ id: 'stellium' + s, kind: 'ingress', body: list.find((b) => b !== 'Moon'), at: s, sign: s, culprit: { who: 'sign', sign: s }, conf: 0.32 + 0.1 * (list.length - 4), fx: 'V4 ' + SIGN[s].fx.replace(/V\d+ ?/, ''), text: () => say.stellium({ planets: list, sign: s }) }); });

  // Void of course is slow to find and lasts hours, so only the ladder looks for it.
  if (detail) {
    const v = S.voidOfCourse(t);
    if (v.active) add({ id: 'void', kind: 'moon', body: 'Moon', culprit: { who: 'Moon' }, conf: 0.46, fx: 'C7 F4 M5 D7', start: v.start, peak: t, end: v.end, momentary: true, text: () => say.voidMoon({ sign: ms, next: v.nextSign, by: v.by }) });
  }
  return me === null ? out : out.map((c) => personal(c, me));
}

// How well a cause explains the moods someone picked: 0 (irrelevant) to 1 (perfect fit).
function fit(c, want) {
  let dot = 0, n = 0;
  want.forEach((w, i) => { dot += w * c.fx[i]; n += w; });
  return n ? dot / n : 0;
}

export const ladder = (t, ctx, me = null) => rank(causesAt(t, ctx, { detail: true, me }), []);
const MIXES = Object.fromEntries(TROUBLES.flatMap((g) => g.items).filter((i) => i.want).map((i) => [i.id, effects(i.want)]));
// wrong: ids from TROUBLES, for whatever someone says is bothering them.
const wanted = (wrong) => MOODS.map((m, i) => Math.max(0, ...wrong.map((id) => (MIXES[id] ? MIXES[id][i] : id === m.key ? 1 : 0))));
export function rank(all, wrong) {
  const want = wanted(wrong);
  const guilty = all.filter((c) => !c.relief).map((c) => {
    const m = wrong.length ? 0.4 + 1.1 * fit(c, want) : 1;
    return { ...c, conf: Math.min(0.97, c.conf * m) };
  }).sort((a, b) => b.conf - a.conf);
  const relief = all.filter((c) => c.relief).sort((a, b) => b.conf - a.conf);
  // The chance that none of the leading suspects did it.
  const earth = Math.max(0.03, guilty.slice(0, 3).reduce((p, c) => p * (1 - c.conf), 1));
  return { guilty, relief, earth };
}

// The mood vector: each dimension 0..100.
const SCALE = { M: 0.95, D: 0.8, P: 0.9, U: 0.9, E: 0.8, L: 0.88, S: 0.76, F: 0.68, C: 0.76, X: 0.72, A: 0.8, V: 0.6 };
export const mood = (t, ctx, me = null) => feel(causesAt(t, ctx, { me }));
function feel(causes) {
  const raw = new Array(MOODS.length).fill(0);
  for (const c of causes) c.fx.forEach((v, i) => { raw[i] += v * c.conf * (c.relief ? -0.6 : 1); });
  return raw.map((r, i) => 100 * (1 - Math.exp(-Math.max(0, r) * SCALE[MOODS[i].key])));
}

// Mood for each step in a stretch of time.
export function forecast(from, to, stepDays, ctx, me = null) {
  const out = [];
  for (let t = from; t <= to; t += stepDays * DAY) {
    const v = mood(t, ctx, me);
    out.push({ t, v, total: v.reduce((a, b) => a + b, 0) / v.length });
  }
  return out;
}

// The horoscope run backwards: which sign should be having the day someone describes?
// Each sign's day is compared with the other eleven's, so what counts is the trouble that singles it out.
// Temperament (what the sign is like on any day) counts too, for less.
const stand = (rows) => rows[0].map((_, i) => {
  const col = rows.map((r) => r[i]), m = col.reduce((a, b) => a + b, 0) / 12, sd = Math.sqrt(col.reduce((a, b) => a + (b - m) ** 2, 0) / 12) || 1;
  return col.map((v) => (v - m) / sd);
});
const NATURE = stand(SIGN.map((s) => effects(s.fx)));
export function guessSign(t, ctx, wrong) {
  const sky = causesAt(t, ctx), today = stand(SIGN.map((_, me) => feel(sky.map((c) => personal(c, me))))), want = wanted(wrong);
  const score = SIGN.map((_, me) => want.reduce((a, w, i) => a + w * (today[i][me] + 0.5 * NATURE[i][me]), 0));
  return score.indexOf(Math.max(...score));
}
