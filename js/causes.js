// Turns the sky at a given moment into a ranked list of things to blame, and into a mood vector.
import * as S from './astro.js';
import { MOODS, RETRO, PAIRS, MOON_PAIRS, PHASES, SIGN, BODY, TROUBLES, effects } from './lore.js';
const { DAY, HOUR, SIGNS } = S;

const fxCache = new Map();
const fx = (s) => fxCache.get(s) || (fxCache.set(s, effects(s)), fxCache.get(s));
const bell = (dt, width) => Math.exp(-((dt / width) ** 2));
const the = (b) => (b === 'Sun' || b === 'Moon' || b === 'North Node' ? 'the ' + b : b);
export const The = (b) => (the(b)[0].toUpperCase() + the(b).slice(1));
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

// Everything slow to find, gathered once for a stretch of time.
export function makeContext(from, to) {
  const a = from - 35 * DAY, b = to + 35 * DAY;
  const retro = [];
  for (const p of S.RETRO_BODIES) retro.push(...S.retrogrades(p, from - 90 * DAY, to + 90 * DAY)); // wide enough to catch shadows
  for (const r of retro) if (['Mercury', 'Venus', 'Mars'].includes(r.body)) r.shadow = S.shadow(r);
  return { from, to, retro, quarters: S.quarters(a, b), eclipses: S.eclipses(a, b) };
}

// Each cause: id, body (for its medal), culprit (for the headline), conf 0..1, fx (mood vector), text().
export function causesAt(t, ctx, { detail = false } = {}) {
  const out = [];
  const add = (c) => { if (Math.abs(c.conf) > 0.02) out.push({ ...c, fx: fx(c.fx) }); };

  // Eclipses
  for (const e of ctx.eclipses) {
    const dt = (t - e.t) / DAY, big = e.kind === 'total' || e.kind === 'annular' ? 1 : e.kind === 'partial' ? 0.95 : 0.88;
    const conf = 0.97 * big * Math.max(bell(dt, 4), 0.6 * bell(dt, 13));
    if (conf > 0.1) add({
      id: 'eclipse' + e.t, kind: 'eclipse', body: e.type === 'lunar' ? 'Moon' : 'Sun', culprit: 'the eclipse', conf, fx: 'V10 X7 S5 F5 L4 M3 U8 E9',
      start: e.t - 12 * DAY, peak: e.t, end: e.t + 12 * DAY,
      text: () => ({
        title: `${e.kind[0].toUpperCase() + e.kind.slice(1)} ${e.type} eclipse in ${SIGNS[e.sign]}`,
        excuse: dt < -1.5 ? 'An eclipse is coming, and everyone is bracing without knowing why.' : dt > 1.5 ? 'You’re still in the wash of an eclipse. Things are settling where they landed.' : 'It’s an eclipse. All bets are off.',
        people: 'Eclipses are astrology’s plot twists. People leave, arrive, confess and collapse. Events feel fated, sleep is poor, and nobody behaves to pattern for about two weeks either side.',
        advice: 'Watch what gets revealed. Don’t force anything.',
        term: `A ${e.kind} ${e.type} eclipse at ${SIGNS[e.sign]}, close to the lunar nodes.`,
      }),
    });
  }

  // Moon phase. One entry, for the nearest quarter.
  const q = ctx.quarters.reduce((best, x) => (Math.abs(x.t - t) < Math.abs(best.t - t) ? x : best), ctx.quarters[0]);
  if (q) {
    const P = PHASES[q.quarter], dt = (t - q.t) / DAY, width = q.quarter === 2 ? 2.6 : q.quarter === 0 ? 2.2 : 1.6;
    const superMoon = q.quarter % 2 === 0 && q.km < 362000;
    const name = P.title.toLowerCase(), exact = Math.abs(dt) < 0.5;
    const conf = Math.min(0.97, P.w * (0.12 + 0.88 * bell(dt, width)) * (superMoon ? 1.04 : 1));
    const eclipsed = ctx.eclipses.some((e) => Math.abs(e.t - q.t) < DAY);
    add({
      id: 'phase', kind: 'moon', body: 'Moon', culprit: q.quarter === 0 ? 'the new moon' : q.quarter === 2 ? 'the full moon' : 'the Moon', conf: eclipsed ? conf * 0.8 : conf, fx: P.fx,
      start: q.t - width * DAY, peak: q.t, end: q.t + width * DAY,
      text: () => {
        const phase = S.phaseName(t), far = Math.abs(dt) > width;
        return {
          title: exact ? `${superMoon ? 'Super ' + name : P.title} in ${SIGNS[q.sign]}` : far ? `${phase[0].toUpperCase() + phase.slice(1)}` : `${P.title} ${dt < 0 ? 'approaching' : 'just passed'}`,
          excuse: far ? 'The Moon is between its big moments, so it can only take partial credit.' : exact ? P.excuse : dt < 0 ? { 0: 'The Moon has nearly run out, and so has everyone’s battery.', 1: 'The half moon is close, and patience is thinning.', 2: 'The full moon is nearly here. The spilling over has started early.', 3: 'The Moon is winding down, and so is everyone’s tolerance.' }[q.quarter] : { 0: 'The Moon has only just come back on. Give people a day or two.', 1: 'The half moon has just passed, and the friction is still in the air.', 2: 'You’re in the hangover of the full moon.', 3: 'The half moon has just passed, and people are still shedding things.' }[q.quarter],
          people: P.people, advice: P.advice,
          term: `The Moon is ${Math.round(S.moonAngle(t))}° ahead of the Sun and ${Math.round(S.moonLit(t) * 100)}% lit.${superMoon ? ` At ${Math.round(q.km / 100) * 100} km away at the exact phase, it counts as a supermoon.` : ''}`,
        };
      },
    });
  }

  // Retrogrades, stations and shadows
  const active = [];
  for (const r of ctx.retro) {
    const R = RETRO[r.body], inside = t >= r.start && t < r.end, gl = S.dms(r.startLon), gd = S.dms(r.endLon);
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
      id: 'rx' + r.body, kind: 'retro', body: r.body, culprit: r.body, retro: inside, conf, fx: R.fx,
      start: inside || turning ? (turning && !inside ? (atStart ? r.start - R.days * DAY : r.end) : r.start) : t < r.start ? r.shadow?.pre ?? r.start - R.days * DAY : r.end,
      peak: atStart ? r.start : r.end,
      end: inside ? r.end : t < r.start ? r.end : shade ? r.shadow.post : r.end + R.days * DAY,
      text: () => ({
        title: turning ? (atStart ? `${r.body} ${dS < 0 ? 'is about to turn' : 'has just turned'} retrograde` : `${r.body} ${dE < 0 ? 'is about to turn' : 'has just turned'} direct`) : shade ? `${r.body} is in its retrograde shadow` : inside ? `${r.body} is retrograde` : `${r.body} is slowing down`,
        excuse: shade ? (t < r.start ? `${r.body} hasn’t turned yet, but it’s already walking over the ground it will trip on.` : `${r.body} is direct again, but it’s still cleaning up its own mess.`) : R.excuse,
        people: R.people, advice: R.advice,
        term: `${turning ? 'A planet is said to be strongest when it stations, meaning it appears to stand still before changing direction. ' : ''}${r.body} ${t < r.start ? 'stations' : 'stationed'} retrograde at ${gl.deg}° ${gl.sign} and ${t < r.end ? 'stations' : 'stationed'} direct at ${gd.deg}° ${gd.sign}. It rules ${BODY[r.body].rules}.`,
      }),
    });
  }
  const majors = active.filter((r) => r.body !== 'Chiron');
  if (majors.length >= 3) add({
    id: 'pileup', kind: 'retro', body: majors[0].body, culprit: 'all these retrogrades', retro: true, conf: [0, 0, 0, 0.36, 0.5, 0.64, 0.75, 0.82, 0.85][majors.length], fx: 'F6 C5 S3 V3 M3 D9',
    start: Math.max(...majors.map((r) => r.start)), peak: t, end: Math.min(...majors.map((r) => r.end)),
    text: () => ({
      title: `${NUM[majors.length][0].toUpperCase() + NUM[majors.length].slice(1)} planets are retrograde at once`,
      excuse: 'When this much of the sky runs backwards, forward motion is a lot to ask.',
      people: `${majors.map((r) => r.body).join(', ').replace(/, ([^,]*)$/, ' and $1')} are all in reverse. Life feels like admin: everything returns for a second look and progress stalls.`,
      advice: 'Redo, repair and revisit. Launch later.', term: 'Outer planets spend about five months of every year retrograde, so three at once is common. Five or more is rarer.',
    }),
  });

  // Aspects between planets. Easy ones count as relief.
  for (const x of S.aspectsAt(t)) {
    const moon = x.a === 'Moon' || x.b === 'Moon', other = x.a === 'Moon' ? x.b : x.a;
    const P = moon ? MOON_PAIRS[other] : PAIRS[`${x.a} ${x.b}`];
    if (!P || !P[0]) continue;
    const force = { 0: 1, 90: 1, 180: 0.95, 120: 0.5, 60: 0.3 }[x.asp.angle];
    const conf = P[0] * force * Math.pow(x.closeness, 0.8) * (moon ? 1.05 : 1.25);
    const base = { id: `asp${x.a}${x.b}`, kind: 'aspect', body: moon ? 'Moon' : x.a, body2: moon ? other : x.b, aspect: x, conf, fx: P[1], relief: !x.asp.hard, culprit: moon ? `the Moon and ${the(other)}` : `${the(x.a)} and ${the(x.b)}` };
    if (detail) Object.assign(base, S.aspectSpan(x, t));
    const A = moon ? 'Moon' : x.a, B = moon ? other : x.b;
    add({ ...base, text: () => ({
      title: `${A} ${x.asp.verb} ${B}`,
      excuse: x.asp.hard ? P[2] : `${The(A)} and ${the(B)} are getting along, which lends everyone some ${BODY[B].gift}.`,
      people: x.asp.hard ? P[3] : `An easy angle between ${BODY[A].noun} and ${BODY[B].noun}. It takes the edge off.`,
      advice: moon && x.asp.hard ? 'Wait a few hours. It moves on quickly.' : x.asp.hard ? 'Name the tension out loud before it picks its own way out.' : 'Use it while it lasts.',
      term: `${x.asp.name[0].toUpperCase() + x.asp.name.slice(1)} (${x.asp.angle}°), ${x.orb.toFixed(1)}° from exact and ${S.applying(x, t) ? 'applying, so it’s still building' : 'separating, so it’s fading'}.`,
    }) });
  }

  // Moon sign, and a Moon out of bounds
  const ms = S.signOf(S.lon('Moon', t)), hot = [3, 7, 9, 11].includes(ms);
  const moonSpan = detail ? S.signSpan('Moon', t) : {};
  add({ id: 'moonsign', kind: 'moon', body: 'Moon', sign: ms, culprit: 'the Moon', conf: hot ? 0.34 : 0.26, fx: SIGN[ms].fx, ...moonSpan, text: () => ({
    title: `Moon in ${SIGNS[ms]}`, excuse: `The mood of the day is ${SIGN[ms].way}.`, people: SIGN[ms].moon,
    advice: 'The Moon changes sign every two and a half days, so this passes soon.', term: `A ${SIGN[ms].mode} ${SIGN[ms].el} sign ruled by ${the(SIGN[ms].ruler)}.`,
  }) });
  const dec = S.declination('Moon', t), over = Math.abs(dec) - S.obliquity(t);
  if (over > 0) add({ id: 'oob', kind: 'moon', body: 'Moon', culprit: 'the Moon', conf: 0.3 + Math.min(0.14, over * 0.025), fx: 'V8 M2 A2 U6', text: () => ({
    title: 'Moon out of bounds', excuse: 'The Moon has strayed past the Sun’s limits, and moods have followed it.',
    people: 'People do things they’d normally talk themselves out of. Emotional rules feel optional.', advice: 'Enjoy the odd behaviour. Don’t set policy by it.',
    term: `The Moon’s declination is ${Math.abs(dec).toFixed(1)}° ${dec > 0 ? 'north' : 'south'}, beyond the Sun’s maximum of ${S.obliquity(t).toFixed(1)}°.`,
  }) });

  // Planets crossing into a new sign, or hanging on the last degree of one
  for (const b of ['Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']) {
    const d = S.norm(S.lon(b, t)) % 30, v = Math.abs(S.speed(b, t)), s = S.signOf(S.lon(b, t));
    const slow = ['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'].includes(b), w = slow ? 0.42 : b === 'Sun' ? 0.2 : 0.28;
    if (d < 1) add({ id: 'in' + b, kind: 'ingress', body: b, sign: s, culprit: b === 'Sun' ? 'the Sun' : b, conf: w * (1 - d * 0.5), fx: 'V5 C3 X2 U3', text: () => ({
      title: `${b} at the first degree of ${SIGNS[s]}`, excuse: `${The(b)} has changed its clothes, and everyone is getting used to the outfit.`,
      people: `${BODY[b].rules[0].toUpperCase() + BODY[b].rules.slice(1)} now come across as ${SIGN[s].way}.`, advice: 'Give it a few days before you decide you hate it.', term: `An ingress, at ${d.toFixed(1)}° ${SIGNS[s]}, moving ${v.toFixed(2)}° a day.`,
    }) });
    else if (d >= 29) add({ id: 'end' + b, kind: 'ingress', body: b, sign: s, culprit: b === 'Sun' ? 'the Sun' : b, conf: w * 1.05 * (0.6 + 0.4 * (d - 29)), fx: 'X6 V4 F2 E7', text: () => ({
      title: `${b} on the last degree of ${SIGNS[s]}`, excuse: 'This is the anaretic degree, where everything feels like the final hour before a deadline.',
      people: `${BODY[b].rules[0].toUpperCase() + BODY[b].rules.slice(1)} feel urgent and unfinished.`, advice: 'The urgency is borrowed. Finish one thing.', term: `The 29th, or anaretic, degree: ${d.toFixed(1)}° ${SIGNS[s]}.`,
    }) });
  }

  // Four or more planets crowded into one sign
  const crowd = new Array(12).fill(0).map(() => []);
  for (const b of S.TEN) crowd[S.signOf(S.lon(b, t))].push(b);
  crowd.forEach((list, s) => { if (list.length >= 4) add({ id: 'stellium' + s, kind: 'ingress', body: list.find((b) => b !== 'Moon'), sign: s, culprit: SIGNS[s], conf: 0.32 + 0.1 * (list.length - 4), fx: 'V4 ' + SIGN[s].fx.replace(/V\d+ ?/, ''), text: () => ({
    title: `${NUM[list.length][0].toUpperCase() + NUM[list.length].slice(1)} planets crowded into ${SIGNS[s]}`, excuse: `The whole sky is being ${SIGN[s].way}.`,
    people: `${list.join(', ').replace(/, ([^,]*)$/, ' and $1')} are all in ${SIGNS[s]}. Everyone is leaning the same way, and it’s too much.`, advice: 'Do the opposite of the room for an hour.', term: 'This is a stellium: four or more bodies in one sign.',
  }) }); });

  // Void of course is slow to find and lasts hours, so only the ladder looks for it.
  if (detail) {
    const v = S.voidOfCourse(t);
    if (v.active) add({ id: 'void', kind: 'moon', body: 'Moon', culprit: 'the Moon', conf: 0.46, fx: 'C7 F4 M5 D7', start: v.start, peak: t, end: v.end, momentary: true, text: () => ({
      title: 'Moon void of course', excuse: 'The Moon is between appointments, so nothing anyone does right now will stick.',
      people: 'People drift, forget why they came in and start things that go nowhere. Meetings held now get held again.', advice: `Wait until the Moon enters ${SIGNS[v.nextSign]}.`,
      term: `The Moon has made its last major aspect in ${SIGNS[ms]}${v.by ? `, to ${the(v.by)}` : ''}, and hasn’t yet reached ${SIGNS[v.nextSign]}.`,
    }) });
  }
  return out;
}

// How well a cause explains the moods someone picked: 0 (irrelevant) to 1 (perfect fit).
function fit(c, want) {
  let dot = 0, n = 0;
  want.forEach((w, i) => { dot += w * c.fx[i]; n += w; });
  return n ? dot / n : 0;
}

export const ladder = (t, ctx, wrong = []) => rank(causesAt(t, ctx, { detail: true }), wrong);
const MIXES = Object.fromEntries(TROUBLES.flatMap((g) => g.items).filter((i) => i.want).map((i) => [i.id, effects(i.want)]));
// wrong: ids from TROUBLES, for whatever someone says is bothering them.
export function rank(all, wrong) {
  const want = MOODS.map((m, i) => Math.max(0, ...wrong.map((id) => (MIXES[id] ? MIXES[id][i] : id === m.key ? 1 : 0))));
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
export function mood(t, ctx) {
  const raw = new Array(MOODS.length).fill(0);
  for (const c of causesAt(t, ctx)) c.fx.forEach((v, i) => { raw[i] += v * c.conf * (c.relief ? -0.6 : 1); });
  return raw.map((r, i) => 100 * (1 - Math.exp(-Math.max(0, r) * SCALE[MOODS[i].key])));
}

// Mood for each step in a stretch of time.
export function forecast(from, to, stepDays, ctx) {
  const out = [];
  for (let t = from; t <= to; t += stepDays * DAY) {
    const v = mood(t, ctx);
    out.push({ t, v, total: v.reduce((a, b) => a + b, 0) / v.length });
  }
  return out;
}
