// The weather ahead: one stretch of time, shown as a calendar and as a chart.
import { DAY, QUARTERS, SIGNS } from './astro.js';
import { MOODS } from './lore.js';
import { GLYPH, moonShade } from './glyphs.js';
import { mood, causesAt, makeContext } from './causes.js';
import { drawCalendar, level, levelWord, levelKey, addDays, addMonths, midnight } from './calendar.js';
import * as F from './fmt.js';

const INK = '#3b0a1e', RANI = '#c4144f';
// The twelve moods in pairs, because twelve colours in one stack can't be told apart. Top of the stack first.
// The colours were checked for colour-blind separation in this order.
const BANDS = [
  { name: 'Tempers', keys: 'AV', color: '#c4144f', ink: '#fff' },
  { name: 'Nerves', keys: 'XC', color: '#00939c', ink: INK },
  { name: 'Losses', keys: 'PE', color: '#d98a00', ink: INK },
  { name: 'Heartache', keys: 'LS', color: '#5a4fc0', ink: '#fff' },
  { name: 'Drag', keys: 'FD', color: '#4e8f2f', ink: INK },
  { name: 'Chaos', keys: 'MU', color: '#d65fa0', ink: INK },
].map((b) => ({ ...b, idx: [...b.keys].map((k) => MOODS.findIndex((m) => m.key === k)) }));
const bands = (v) => BANDS.map((b) => b.idx.reduce((a, i) => a + v[i], 0) / b.idx.length);
const mean = (rows) => rows[0].map((_, i) => rows.reduce((a, r) => a + r[i], 0) / rows.length);

export class Weather {
  constructor({ $, onPick, limits }) {
    Object.assign(this, { $, onPick, limits, range: 'month', shift: 0, only: null, days: new Map() });
    $('levels').innerHTML = levelKey();
    $('range').onclick = (e) => { const b = e.target.closest('button'); if (b) { this.range = b.dataset.range; this.shift = 0; this.sel = midnight(this.t); this.show(); } };
    $('back').onclick = () => this.page(-1); $('ahead').onclick = () => this.page(1);
    $('calendar').onclick = (e) => {
      const b = e.target.closest('[data-t], [data-month]'); if (!b) return;
      if (b.dataset.t) return this.select(+b.dataset.t);
      const m = new Date(+b.dataset.month), n = new Date(this.t);
      this.range = 'month'; this.shift = (m.getFullYear() - n.getFullYear()) * 12 + m.getMonth() - n.getMonth(); this.show(); $('range').querySelector('[data-range=month]').focus({ preventScroll: true });
    };
    $('bands').onclick = (e) => { const b = e.target.closest('button'); if (b) { const i = +b.dataset.i; this.only = this.only === i ? null : i; this.draw(); } };
    $('watch').onclick = (e) => { const b = e.target.closest('button'); if (b) this.select(+b.dataset.t); };
    const el = $('timeline');
    new ResizeObserver(() => { if (this.ctx && Math.abs(el.clientWidth - this.W) > 1) this.draw(); }).observe(el);
  }
  set(t, ctx) { this.t = t; this.ctx = this.near = ctx; this.shift = 0; this.sel = midnight(t); this.show(); this.warm(); }

  // Where the stretch starts and ends. Weeks run from the day being read; the rest start with its month.
  span(shift) {
    const m = addMonths(this.t, 0), n = { month: 1, season: 3, year: 12 }[this.range];
    return this.range === 'week' ? [addDays(this.t, 7 * shift), addDays(this.t, 7 * shift + 7)] : [addMonths(m, n * shift), addMonths(m, n * (shift + 1))];
  }
  allowed(shift) { const [a, b] = this.span(shift); return b > this.limits[0] && a >= this.limits[0] && b <= this.limits[1]; }
  page(d) { if (this.allowed(this.shift + d)) { this.shift += d; this.show(); } }

  show() {
    [this.from, this.to] = this.span(this.shift);
    if (this.from < this.near.from || this.to > this.near.to) this.ctx = makeContext(this.from - 5 * DAY, this.to + 5 * DAY); else this.ctx = this.near;
    if (this.sel < this.from || this.sel >= this.to) { const t = midnight(this.t); this.sel = t >= this.from && t < this.to ? t : this.from; }
    const { $, range, from, to } = this, last = addDays(to, -1);
    for (const b of $('range').children) b.setAttribute('aria-pressed', b.dataset.range === range);
    $('period').textContent = range === 'week' ? `${F.dayMonth(from)} to ${F.dayMonth(last)}` : range === 'month' ? F.monthYear(from) : `${F.monthShortYear(from)} to ${F.monthShortYear(last)}`;
    $('back').disabled = !this.allowed(this.shift - 1); $('ahead').disabled = !this.allowed(this.shift + 1);
    this.list = []; for (let t = from; t < to; t = addDays(t, 1)) this.list.push(this.day(t));
    this.drawCal(); this.drawWatch(); this.draw();
  }

  // One day, averaged over four moments so a passing Moon aspect doesn't decide it. The suspect is whoever leads at noon.
  day(t) {
    let d = this.days.get(t);
    if (d) return d;
    const z = new Date(t), at = (h) => new Date(z.getFullYear(), z.getMonth(), z.getDate(), h).getTime(), noon = at(12), next = at(24), { ctx } = this;
    const samples = [3, 9, 15, 21].map((h) => ({ t: at(h), b: bands(mood(at(h), ctx)) })), b = mean(samples.map((s) => s.b));
    const lead = causesAt(noon, ctx).filter((c) => !c.relief).sort((x, y) => y.conf - x.conf)[0], weak = lead.conf < 0.3;
    const quarter = ctx.quarters.find((q) => q.t >= t && q.t < next), eclipse = quarter && ctx.eclipses.find((e) => Math.abs(e.t - quarter.t) < DAY);
    d = { t, noon, samples, b, total: b.reduce((x, y) => x + y, 0) / b.length, lead, weak, title: weak ? 'Nothing much to blame' : lead.text().title, quarter, eclipse,
      phase: quarter ? `${F.cap(QUARTERS[quarter.quarter])}${eclipse ? `, with a ${eclipse.kind} ${eclipse.type} eclipse` : ''}` : '' };
    this.days.set(t, d);
    return d;
  }
  // Work out the rest of the year a few days at a time, so Season and Year open at once.
  warm() {
    const { near } = this, start = addMonths(this.t, 0), end = addMonths(this.t, 12);
    let t = start;
    clearTimeout(this.warming);
    const some = () => {
      const stop = performance.now() + 8, held = this.ctx;
      this.ctx = near;
      while (t < end && performance.now() < stop) { this.day(t); t = addDays(t, 1); }
      this.ctx = held;
      if (t < end) this.warming = setTimeout(some, 30);
    };
    this.warming = setTimeout(some, 400);
  }

  drawCal() {
    drawCalendar(this.$('calendar'), { range: this.range, from: this.from, to: this.to, day: (t) => this.day(t), now: midnight(Date.now()) });
    this.mark();
  }
  drawWatch() {
    const w = this.$('watch'); w.hidden = this.range === 'week';
    if (w.hidden) return;
    const ahead = this.list.filter((d) => d.t > this.t), pool = ahead.length > 6 ? ahead : this.list, picks = [], gap = { month: 4, season: 9, year: 25 }[this.range] * DAY;
    for (const d of pool.filter((x) => level(x.total) > 1).sort((x, y) => y.total - x.total)) { if (picks.every((p) => Math.abs(p.t - d.t) > gap)) picks.push(d); if (picks.length === 3) break; }
    picks.sort((x, y) => x.t - y.t);
    const calm = pool.reduce((m, d) => (d.total < m.total ? d : m)), fmt = this.range === 'year' ? F.dayYear : F.day;
    w.innerHTML = picks.map((d) => `<button type="button" data-t="${d.t}"><strong>${levelWord(d.total)}: ${fmt(d.t)}</strong>${d.title}. Mostly ${BANDS[d.b.indexOf(Math.max(...d.b))].name.toLowerCase()}.</button>`).join('')
      + `<button type="button" data-t="${calm.t}"><strong>Calmest: ${fmt(calm.t)}</strong>Schedule the difficult conversation for then.</button>`;
  }

  draw() {
    const el = this.$('timeline'), W = this.W = el.clientWidth, G = 34, { ctx, from, to, range, only } = this, x = this.x = (t) => G + ((t - from) / (to - from)) * (W - G - 2), p = [];
    const ticks = [];
    if (range === 'week') for (const d of this.list) ticks.push([d.t, W < 520 ? F.weekday : F.day, x(d.noon)]);
    else if (range === 'month') { const every = W < 520 ? 7 : 4; for (let i = 0; i < this.list.length - 1; i += every) ticks.push([this.list[i].t, F.dayMonth]); }
    else for (let m = from, i = 0; m < to; m = addMonths(m, 1), i++) if (range === 'season' || W >= 700 || i % 2 === 0) ticks.push([m, range === 'season' ? F.monthLong : F.month]);
    const top = 22, names = []; // names are drawn last, over the line marking the chosen day
    let y = top + 18;
    // Moon row
    const R = range === 'year' ? (W < 700 ? 4 : 6) : range === 'season' ? 7 : 9;
    p.push(`<path class="glyph-path" d="${GLYPH.Moon}" transform="translate(4 ${y - 10}) scale(.85)"/>`);
    for (const q of ctx.quarters) {
      if (q.t < from || q.t >= to || (range === 'year' && (q.quarter % 2 || (W < 700 && q.quarter !== 2)))) continue;
      const s = moonShade(q.quarter * 90, R), e = ctx.eclipses.find((z) => Math.abs(z.t - q.t) < DAY);
      p.push(`<g transform="translate(${Math.max(G + R, Math.min(W - R - 5, x(q.t)))} ${y})"><title>${F.cap(QUARTERS[q.quarter])} in ${SIGNS[q.sign]}, ${F.day(q.t)}${e ? `, with a ${e.kind} ${e.type} eclipse` : ''}</title>${e ? `<circle r="${R + 4}" fill="none" stroke="${RANI}" stroke-width="3"/>` : ''}<circle r="${R}" fill="#fffbe9" stroke="${INK}" stroke-width="1.5"/><path d="${s.d}" transform="${s.flip}" fill="${INK}"/></g>`);
    }
    y += 24;
    // Retrograde bars
    for (const b of ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron']) {
      const rs = ctx.retro.filter((r) => r.body === b && r.end > from && r.start < to);
      if (!rs.length) continue;
      p.push(`<path class="glyph-path" d="${GLYPH[b]}" transform="translate(5 ${y - 1}) scale(.75)"/>`);
      for (const r of rs) {
        const a = Math.max(G, x(r.start)), w = Math.max(3, Math.min(W - 2, x(r.end)) - a), name = `${b} retrograde`;
        p.push(`<g><title>${name}, ${F.day(r.start)} to ${F.day(r.end)}</title><rect x="${a}" y="${y}" width="${w}" height="17" rx="4" fill="#f27397"/></g>`);
        const label = w > name.length * 7.2 + 12 ? name : w > b.length * 7.8 + 12 ? b : '';
        if (label) names.push(`<text class="bar" x="${a + 7}" y="${y + 13}">${label}</text>`);
      }
      y += 22;
    }
    y += 18;
    // The stack. Its full height is the day's overall score; one band alone is shown on its own 0-100 scale.
    let pts = range === 'week' || range === 'month' ? this.list.flatMap((d) => d.samples) : this.list.map((d) => ({ t: d.noon, b: d.b }));
    if (range === 'year') pts = pts.map((q, i) => ({ t: q.t, b: mean(pts.slice(Math.max(0, i - 3), i + 4).map((r) => r.b)) }));
    pts = [{ t: from, b: pts[0].b }, ...pts, { t: to, b: pts.at(-1).b }];
    const H = W < 520 ? 230 : 280, base = y + H, share = (q, i) => (only === null ? q.b[i] / BANDS.length : i === only ? q.b[i] : 0);
    const max = Math.max(50, ...pts.map((q) => BANDS.reduce((a, _, i) => a + share(q, i), 0))) * 1.06, yy = (v) => base - (v / max) * H;
    for (const v of [25, 50, 75]) if (v < max) p.push(`<line x1="${G}" x2="${W - 2}" y1="${yy(v)}" y2="${yy(v)}" stroke="${INK}" stroke-opacity=".2"/><text class="axis" x="${G - 6}" y="${yy(v) + 4}" text-anchor="end">${v}</text>`);
    const floor = pts.map(() => 0);
    for (let i = BANDS.length - 1; i >= 0; i--) {
      if (only !== null && i !== only) continue;
      const b = BANDS[i], lo = [...floor]; pts.forEach((q, j) => { floor[j] += share(q, i); });
      const line = (vals) => vals.map((v, j) => `${x(pts[j].t).toFixed(1)},${yy(v).toFixed(1)}`);
      p.push(`<path d="M${line(floor).join('L')}L${line(lo).reverse().join('L')}Z" fill="${b.color}" stroke="#ffe9a8" stroke-width="1.5" stroke-linejoin="round"/>`);
      // Name the band where a label-sized box fits with the most room to spare.
      const half = b.name.length * 4 + 4; let best = null;
      pts.forEach((q, j) => {
        const cx = x(q.t); if (cx < G + half + 4 || cx > W - half - 6) return;
        let up = Infinity, down = -Infinity;
        pts.forEach((r, k) => { if (Math.abs(x(r.t) - cx) <= half) { up = Math.min(up, floor[k]); down = Math.max(down, lo[k]); } });
        const room = ((up - down) / max) * H; if (!best || room > best.room) best = { room, cx, cy: yy((up + down) / 2) };
      });
      if (best && best.room > 14) names.push(`<text class="band" x="${best.cx}" y="${best.cy + 4.5}" text-anchor="middle" style="fill:${b.ink}">${b.name}</text>`);
    }
    p.push(`<line x1="${G}" x2="${W - 2}" y1="${base}" y2="${base}" stroke="${INK}" stroke-width="1.5"/>`);
    const grid = ticks.filter(([t]) => range === 'week' || x(t) < W - 40).map(([t, f, tx]) => `<line x1="${x(t)}" x2="${x(t)}" y1="${top}" y2="${base}" stroke="${INK}" stroke-opacity=".14"/><text class="axis" x="${tx ?? x(t)}" y="14" text-anchor="${tx ? 'middle' : 'start'}">${f(t)}</text>`).join('');
    const now = Date.now(), today = now >= from && now < to ? `<line x1="${x(now)}" x2="${x(now)}" y1="${top}" y2="${base}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="3 4"/>` : '';
    el.innerHTML = `<svg height="${base + 4}" viewBox="0 0 ${W} ${base + 4}" tabindex="0" role="slider" aria-label="Forecast day" aria-valuemin="1" aria-valuemax="${this.list.length}">${grid}${p.join('')}${today}<line class="cursor" y1="${top}" y2="${base}" stroke="#ffe9a8" stroke-width="5"/><line class="cursor" y1="${top}" y2="${base}" stroke="${INK}" stroke-width="2.5"/>${names.join('')}</svg>`;
    const svg = this.svg = el.firstElementChild, at = (e) => { const r = svg.getBoundingClientRect(); return midnight(Math.max(from, Math.min(to - 1, from + ((e.clientX - r.left - G) / (W - G - 2)) * (to - from)))); };
    svg.onpointermove = svg.onpointerdown = (e) => { const t = at(e); if (t !== this.sel) this.select(t); };
    svg.onkeydown = (e) => {
      const k = { ArrowLeft: -1, ArrowRight: 1, PageUp: -7, PageDown: 7 }[e.key];
      if (k) { e.preventDefault(); this.select(Math.max(from, Math.min(addDays(to, -1), addDays(this.sel, k)))); }
      if (e.key === 'Enter') this.onPick(this.day(this.sel).noon);
    };
    this.$('chartnote').textContent = `${only === null ? 'Taller means rougher. Tap a band to see it alone.' : `Just ${BANDS[only].name.toLowerCase()}, 0 to 100. Tap again for all.`}${range === 'year' ? ' Smoothed over a week.' : ''}`;
    this.mark();
  }

  select(t) { this.sel = t; this.mark(); }
  // Show the chosen day everywhere at once: calendar, chart, band scores and the line above them.
  mark() {
    const { $, sel } = this, d = this.day(sel);
    $('calendar').querySelector('.sel')?.classList.remove('sel');
    $('calendar').querySelector(`[data-t="${sel}"]`)?.classList.add('sel');
    $('readout').innerHTML = `<span class="date">${F.day(sel)}</span><span class="lvl l${level(d.total)}">${levelWord(d.total)}</span><span class="what">${d.title}</span><button type="button" class="btn"${F.daysApart(this.t, sel) === 0 ? ' style="visibility:hidden"' : ''}>Read this day</button>`;
    $('readout').lastElementChild.onclick = () => this.onPick(d.noon);
    if (!this.svg) return;
    for (const c of this.svg.querySelectorAll('.cursor')) { c.setAttribute('x1', this.x(d.noon)); c.setAttribute('x2', this.x(d.noon)); }
    this.svg.setAttribute('aria-valuenow', this.list.indexOf(d) + 1);
    this.svg.setAttribute('aria-valuetext', `${F.dayLong(sel)}: ${levelWord(d.total)}. ${d.title}.`);
    const bandsEl = $('bands');
    if (!bandsEl.children.length) bandsEl.innerHTML = BANDS.map((b, i) => `<button type="button" data-i="${i}"><i style="background:${b.color}"></i><span><strong>${b.name} <b></b></strong>${F.cap(F.list(b.idx.map((k) => MOODS[k].name.toLowerCase())))}</span></button>`).join('');
    [...bandsEl.children].forEach((b, i) => { b.setAttribute('aria-pressed', this.only === i); b.querySelector('b').textContent = Math.round(d.b[i]); });
  }
}
