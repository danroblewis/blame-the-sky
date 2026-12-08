// Where everything is. Apparent geocentric positions on the true ecliptic of date (the tropical
// zodiac astrologers use), plus the events built on them: stations, phases, eclipses, ingresses.
// Times are plain milliseconds (Date.getTime()) throughout.
import { CHIRON, CHIRON_T0, CHIRON_STEP } from './chiron-data.js';

const A = globalThis.Astronomy;
export const DAY = 86400000;
export const HOUR = 3600000;

export const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
export const PLANETS = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
export const RETRO_BODIES = [...PLANETS, 'Chiron'];
export const TEN = ['Sun', 'Moon', ...PLANETS];
export const ALL_BODIES = [...TEN, 'Chiron', 'North Node', 'Lilith'];

export const MIN_YEAR = 1951, MAX_YEAR = 2079; // the span of the Chiron table

export const norm = (d) => ((d % 360) + 360) % 360;
export const wrap = (d) => norm(d + 180) - 180; // signed difference, -180..180
export const signOf = (lon) => Math.floor(norm(lon) / 30);
const rad = Math.PI / 180;

// ---- positions ----
function chironHelio(time) {
  const x = (time.tt + 2451545.0 - CHIRON_T0) / CHIRON_STEP;
  const i = Math.max(0, Math.min(CHIRON.length - 2, Math.floor(x)));
  const s = x - i, a = CHIRON[i], b = CHIRON[i + 1], h = CHIRON_STEP;
  const h00 = (1 + 2 * s) * (1 - s) ** 2, h10 = s * (1 - s) ** 2, h01 = s * s * (3 - 2 * s), h11 = s * s * (s - 1);
  const p = (k) => h00 * a[k] + h10 * h * a[k + 3] + h01 * b[k] + h11 * h * b[k + 3];
  return new A.Vector(p(0), p(1), p(2), time);
}

function chironGeo(time) {
  let t = time, v;
  for (let k = 0; k < 4; k++) { // light travel time; Earth is backdated too, which accounts for aberration
    const c = chironHelio(t), e = A.HelioVector('Earth', t);
    v = new A.Vector(c.x - e.x, c.y - e.y, c.z - e.z, time);
    t = time.AddDays(-v.Length() / A.C_AUDAY);
  }
  return v;
}

// Mean lunar node and mean apogee (Black Moon Lilith): Meeus, Astronomical Algorithms, ch. 47.
function meanPoint(which, time) {
  const T = time.tt / 36525;
  const node = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T;
  if (which === 'North Node') return { lon: norm(node), lat: 0, dist: 0.00257 };
  const peri = 83.3532465 + 4069.0137287 * T - 0.0103200 * T * T;
  const u = (peri + 180 - node) * rad, inc = 5.145 * rad; // project from the Moon's orbit onto the ecliptic
  return { lon: norm(node + Math.atan2(Math.sin(u) * Math.cos(inc), Math.cos(u)) / rad), lat: Math.asin(Math.sin(u) * Math.sin(inc)) / rad, dist: 0.0027 };
}

const posCache = new Map();
export function position(body, t) {
  const key = body + t;
  let p = posCache.get(key);
  if (p) return p;
  const time = A.MakeTime(new Date(t));
  if (body === 'North Node' || body === 'Lilith') p = meanPoint(body, time);
  else {
    const e = A.Ecliptic(body === 'Chiron' ? chironGeo(time) : A.GeoVector(body, time, true));
    p = { lon: norm(e.elon), lat: e.elat, dist: e.vec.Length() };
  }
  if (posCache.size > 60000) posCache.clear();
  posCache.set(key, p);
  return p;
}
export const lon = (body, t) => position(body, t).lon;

export function speed(body, t) { // degrees per day
  const h = body === 'Moon' ? HOUR : 6 * HOUR;
  return wrap(lon(body, t + h) - lon(body, t - h)) / (2 * h / DAY);
}

export function declination(body, t) {
  const p = position(body, t), eps = obliquity(t) * rad;
  return Math.asin(Math.sin(p.lat * rad) * Math.cos(eps) + Math.cos(p.lat * rad) * Math.sin(eps) * Math.sin(p.lon * rad)) / rad;
}
export const obliquity = (t) => A.e_tilt(A.MakeTime(new Date(t))).tobl;

// Sun-centred position on the J2000 ecliptic, for the orrery.
export function helio(body, t) {
  const time = A.MakeTime(new Date(t));
  const v = body === 'Chiron' ? chironHelio(time) : A.HelioVector(body, time);
  const c = Math.cos(23.4392911 * rad), s = Math.sin(23.4392911 * rad);
  return [v.x, v.y * c + v.z * s, -v.y * s + v.z * c];
}

// ---- searching ----
export function bisect(f, a, b, tol = 30000) {
  let fa = f(a);
  while (b - a > tol) {
    const m = (a + b) / 2, fm = f(m);
    if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m;
  }
  return Math.round((a + b) / 2);
}

// ---- retrogrades ----
const STEP = { Mercury: 2, Venus: 4, Mars: 6, Jupiter: 8, Saturn: 8, Uranus: 8, Neptune: 8, Pluto: 8, Chiron: 8 };
const stationCache = new Map();
function stationsInYear(body, year) {
  const key = body + year;
  if (stationCache.has(key)) return stationCache.get(key);
  const t0 = Date.UTC(year, 0, 1), t1 = Date.UTC(year + 1, 0, 1), step = STEP[body] * DAY, out = [];
  let prev = speed(body, t0);
  for (let t = t0; t < t1; t += step) {
    const end = Math.min(t + step, t1), next = speed(body, end);
    if ((prev < 0) !== (next < 0)) {
      const at = bisect((x) => speed(body, x), t, end);
      out.push({ body, t: at, kind: next < 0 ? 'retrograde' : 'direct', lon: lon(body, at) });
    }
    prev = next;
  }
  stationCache.set(key, out);
  return out;
}
const yearOf = (t) => new Date(t).getUTCFullYear();

// Every retrograde overlapping [from, to], each with start, end and the degrees it turns at.
export function retrogrades(body, from, to) {
  const list = [];
  for (let y = yearOf(from) - 1; y <= yearOf(to) + 1; y++) list.push(...stationsInYear(body, y));
  const out = [];
  for (let i = 0; i < list.length - 1; i++) {
    const a = list[i], b = list[i + 1];
    if (a.kind === 'retrograde' && b.t >= from && a.t <= to) out.push({ body, start: a.t, end: b.t, startLon: a.lon, endLon: b.lon });
  }
  return out;
}
export function nextRetrograde(body, t) { // the first one that has not started yet
  for (let y = 0; y < 4; y++) {
    const r = retrogrades(body, t + y * 365 * DAY, t + (y + 1) * 365 * DAY).find((x) => x.start > t);
    if (r) return r;
  }
  return null;
}
// The shadow: the stretch before and after a retrograde over the same degrees.
const shadowCache = new Map();
export function shadow(r) {
  const key = r.body + r.start;
  if (!shadowCache.has(key)) {
    const cross = (from, dir, deg) => {
      const f = (t) => wrap(lon(r.body, t) - deg) * dir;
      let t = from + dir * 2 * DAY;
      while (f(t) < 0) t += dir * 2 * DAY;
      return dir > 0 ? bisect(f, t - 2 * DAY, t) : bisect(f, t, t + 2 * DAY);
    };
    shadowCache.set(key, { pre: cross(r.start, -1, r.endLon), post: cross(r.end, 1, r.startLon) });
  }
  return shadowCache.get(key);
}

// ---- the Moon ----
export const QUARTERS = ['new moon', 'first quarter', 'full moon', 'last quarter'];
const sub = (b) => norm(lon('Moon', b) - lon('Sun', b));
export const moonAngle = sub; // 0 new, 90 first quarter, 180 full
export const moonLit = (t) => A.Illumination('Moon', new Date(t)).phase_fraction;
export function phaseName(t) {
  const a = sub(t), near = (x) => Math.abs(wrap(a - x)) < 6.1; // within half a day of exact
  for (let i = 0; i < 4; i++) if (near(i * 90)) return QUARTERS[i];
  return ['waxing crescent', 'waxing gibbous', 'waning gibbous', 'waning crescent'][Math.floor(a / 90)];
}
export function quarters(from, to) {
  const out = [];
  let q = A.SearchMoonQuarter(new Date(from));
  while (q.time.date.getTime() <= to) {
    const t = q.time.date.getTime();
    out.push({ t, quarter: q.quarter, sign: signOf(lon('Moon', t)), km: position('Moon', t).dist * A.KM_PER_AU });
    q = A.NextMoonQuarter(q);
  }
  return out;
}
export function eclipses(from, to) {
  const out = [];
  for (let e = A.SearchLunarEclipse(new Date(from)); e.peak.date.getTime() <= to; e = A.NextLunarEclipse(e.peak)) out.push({ t: e.peak.date.getTime(), type: 'lunar', kind: e.kind });
  for (let e = A.SearchGlobalSolarEclipse(new Date(from)); e.peak.date.getTime() <= to; e = A.NextGlobalSolarEclipse(e.peak)) out.push({ t: e.peak.date.getTime(), type: 'solar', kind: e.kind });
  for (const e of out) e.sign = signOf(lon(e.type === 'lunar' ? 'Moon' : 'Sun', e.t));
  return out.sort((a, b) => a.t - b.t);
}

// When a body entered its current sign and when it leaves.
export function signSpan(body, t) {
  const s = signOf(lon(body, t)), step = { Moon: 0.25, Sun: 2, Mercury: 1, Venus: 1, Mars: 2 }[body] || 8;
  const edge = (dir) => {
    let a = t;
    for (let i = 0; i < 1200; i++) {
      const b = a + dir * step * DAY;
      if (signOf(lon(body, b)) !== s) {
        let lo = a, hi = b;
        while (Math.abs(hi - lo) > 30000) { const m = (lo + hi) / 2; if (signOf(lon(body, m)) === s) lo = m; else hi = m; }
        return Math.round(hi);
      }
      a = b;
    }
    return a;
  };
  return { sign: s, start: edge(-1), end: edge(1) };
}

// Void of course: from the Moon's last major aspect in a sign until it enters the next.
export function voidOfCourse(t) {
  const span = signSpan('Moon', t);
  let last = span.start, by = null;
  for (const p of TEN) {
    if (p === 'Moon') continue;
    const rel = (x) => norm(lon('Moon', x) - lon(p, x));
    const r0 = rel(span.start), width = norm(rel(span.end) - r0);
    for (const ang of [0, 60, 90, 120, 180, 240, 270, 300]) {
      const need = norm(ang - r0);
      if (need > width) continue;
      const at = bisect((x) => wrap(rel(x) - ang), span.start, span.end, 60000);
      if (at > last) { last = at; by = p; }
    }
  }
  return { start: last, end: span.end, by, nextSign: (span.sign + 1) % 12, active: t >= last && t < span.end };
}

// ---- aspects ----
export const ASPECTS = [
  { name: 'conjunction', verb: 'conjunct', angle: 0, hard: true },
  { name: 'sextile', verb: 'sextile', angle: 60, hard: false },
  { name: 'square', verb: 'square', angle: 90, hard: true },
  { name: 'trine', verb: 'trine', angle: 120, hard: false },
  { name: 'opposition', verb: 'opposite', angle: 180, hard: true },
];
export const maxOrb = (a, b, asp) => {
  const base = a === 'Moon' || b === 'Moon' ? 6 : a === 'Sun' || b === 'Sun' ? 5 : 4;
  return asp.angle === 60 ? base * 0.6 : base;
};
export function aspectBetween(a, b, t) {
  const sep = Math.abs(wrap(lon(a, t) - lon(b, t)));
  for (const asp of ASPECTS) {
    const orb = Math.abs(sep - asp.angle), max = maxOrb(a, b, asp);
    if (orb <= max) return { a, b, asp, orb, max, closeness: 1 - orb / max };
  }
  return null;
}
export function aspectsAt(t, bodies = TEN) {
  const out = [];
  for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
    const x = aspectBetween(bodies[i], bodies[j], t);
    if (x) out.push(x);
  }
  return out;
}
export function applying(x, t) {
  const later = t + (x.a === 'Moon' || x.b === 'Moon' ? HOUR : 6 * HOUR);
  return Math.abs(Math.abs(wrap(lon(x.a, later) - lon(x.b, later))) - x.asp.angle) < x.orb;
}
// The stretch during which an aspect stays in orb, and its closest moment inside that stretch.
export function aspectSpan(x, t) {
  const orb = (u) => Math.abs(Math.abs(wrap(lon(x.a, u) - lon(x.b, u))) - x.asp.angle);
  const step = x.a === 'Moon' || x.b === 'Moon' ? HOUR : DAY, limit = step === HOUR ? 60 : 500;
  let best = t, bestOrb = x.orb;
  const walk = (dir) => {
    let u = t;
    for (let i = 0; i < limit; i++) {
      u += dir * step;
      const o = orb(u);
      if (o > x.max) return u;
      if (o < bestOrb) { bestOrb = o; best = u; }
    }
    return u;
  };
  const start = walk(-1), end = walk(1);
  return { start, end, peak: best };
}

// ---- rising sign ----
export function ascendant(t, latitude, longitude) {
  const ramc = norm(A.SiderealTime(new Date(t)) * 15 + longitude) * rad, e = obliquity(t) * rad, f = latitude * rad;
  const asc = norm(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(e) + Math.tan(f) * Math.sin(e))) / rad);
  const mc = norm(Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(e)) / rad);
  return { asc, mc };
}

export function dms(l) {
  const x = norm(l), s = signOf(x), d = x - s * 30, deg = Math.floor(d);
  return { sign: SIGNS[s], signIndex: s, deg, min: Math.floor((d - deg) * 60) };
}
