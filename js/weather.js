// The mood radar and the forecast timeline.
import { DAY, QUARTERS, SIGNS } from './astro.js';
import { MOODS } from './lore.js';
import { GLYPH, moonShade } from './glyphs.js';
import { forecast, causesAt } from './causes.js';
import * as F from './fmt.js';

const INK = '#3b0a1e', RANI = '#c4144f', PEACOCK = '#0a5c5f';

export function drawRadar(el, v, typical, dayName) {
  const R = 138, pt = (i, r) => { const a = (i / v.length) * 2 * Math.PI; return [r * Math.sin(a), -r * Math.cos(a)]; };
  const poly = (vals) => vals.map((x, i) => pt(i, (x / 100) * R).map((n) => n.toFixed(1)).join(',')).join(' ');
  const rings = [25, 50, 75, 100].map((x) => `<polygon points="${poly(v.map(() => x))}" fill="none" stroke="${INK}" stroke-opacity="${x === 100 ? 0.6 : 0.2}"/>`).join('');
  const spokes = v.map((_, i) => { const [x, y] = pt(i, R); return `<line x2="${x}" y2="${y}" stroke="${INK}" stroke-opacity=".2"/>`; }).join('');
  const labels = MOODS.map((m, i) => {
    const [x, y] = pt(i, R + 16), anchor = Math.abs(x) < 5 ? 'middle' : x > 0 ? 'start' : 'end';
    const dy = i === 0 ? -20 : i === 4 ? 8 : -6;
    return `<text class="lab" x="${x}" y="${y + dy}" text-anchor="${anchor}">${m.name}</text><text class="val" x="${x}" y="${y + dy + 20}" text-anchor="${anchor}">${Math.round(v[i])}</text>`;
  }).join('');
  const dots = v.map((x, i) => { const [a, b] = pt(i, (x / 100) * R); return `<circle cx="${a}" cy="${b}" r="4.5" fill="${RANI}" stroke="#ffe9a8" stroke-width="2"/>`; }).join('');
  el.innerHTML = `<svg viewBox="-236 -188 472 380" role="img" aria-label="${dayName}, out of 100: ${MOODS.map((m, i) => `${m.name} ${Math.round(v[i])}, usually ${Math.round(typical[i])}`).join('; ')}">
    ${rings}${spokes}<polygon points="${poly(v)}" fill="#f27397" fill-opacity=".6" stroke="${RANI}" stroke-width="2.5" stroke-linejoin="round"/>
    <polygon points="${poly(typical)}" fill="none" stroke="${PEACOCK}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labels}</svg>
    <p class="legend"><span class="key" style="color:${RANI}"></span><span>${dayName}</span><span class="key" style="color:${PEACOCK}"></span><span>A typical day this year</span></p>`;
}

export function moodText(v, typical, lead) {
  const order = v.map((x, i) => ({ i, x, d: x - typical[i] })).sort((a, b) => b.x - a.x);
  const total = v.reduce((a, b) => a + b, 0) / v.length, usual = typical.reduce((a, b) => a + b, 0) / v.length;
  const overall = total > usual + 12 ? 'Rougher than usual out there.' : total > usual + 4 ? 'A bit rougher than usual.' : total < usual - 10 ? 'Calmer than usual.' : 'About as strange as usual.';
  const size = (d) => (d > 20 ? 'far above normal' : d > 8 ? 'above normal' : d < -8 ? 'below normal' : 'about normal');
  const rows = order.slice(0, 3).map((o) => `<p><strong>${MOODS[o.i].name} ${MOODS[o.i].key === 'M' ? 'are' : 'is'} ${size(o.d)}.</strong> Expect a day when ${MOODS[o.i].high}.</p>`).join('');
  const low = order.at(-1);
  return `<p class="lead">${overall} ${lead}</p>${rows}<p><strong>${MOODS[low.i].name} ${MOODS[low.i].key === 'M' ? 'are' : 'is'} the lowest of the eight</strong>, so don’t expect that to explain much.</p>`;
}

const RANGES = { month: [-3, 30, 0.25], season: [-7, 90, 0.5], year: [-14, 365, 1] };

export class Timeline {
  constructor({ el, readout, watch, onPick }) {
    Object.assign(this, { el, readout, watch, onPick, range: 'month' });
    new ResizeObserver(() => { if (this.ctx && Math.abs(el.clientWidth - this.W) > 1) this.draw(); }).observe(el);
  }
  set(t, ctx) { this.t = t; this.ctx = ctx; this.compute(); }
  setRange(r) { this.range = r; if (this.ctx) this.compute(); }
  compute() {
    const [a, b, step] = RANGES[this.range];
    this.from = this.t + a * DAY; this.to = this.t + b * DAY;
    this.data = forecast(this.from, this.to, step, this.ctx);
    this.cursor = this.t;
    this.draw(); this.drawWatch();
  }
  drawWatch() {
    const ahead = this.data.filter((d) => d.t > this.t + 0.75 * DAY), picks = [];
    const gap = { month: 4, season: 9, year: 25 }[this.range] * DAY;
    for (const d of [...ahead].sort((x, y) => y.total - x.total)) {
      if (picks.every((p) => Math.abs(p.t - d.t) > gap)) picks.push(d);
      if (picks.length === 3) break;
    }
    picks.sort((x, y) => x.t - y.t);
    const calm = ahead.reduce((m, d) => (d.total < m.total ? d : m), ahead[0]);
    const lead = (t) => causesAt(t, this.ctx).filter((c) => !c.relief).sort((x, y) => y.conf - x.conf)[0].text().title;
    const fmt = this.range === 'year' ? F.dayYear : F.day;
    this.watch.innerHTML = picks.map((d) => `<button type="button" data-t="${d.t}"><strong>Rough: ${fmt(d.t)}</strong>${lead(d.t)}. Mostly ${MOODS[d.v.indexOf(Math.max(...d.v))].name.toLowerCase()}.</button>`).join('')
      + `<button type="button" data-t="${calm.t}"><strong>Calmest: ${fmt(calm.t)}</strong>Schedule the difficult conversation for then.</button>`;
    for (const b of this.watch.children) b.onclick = () => this.onPick(+b.dataset.t);
  }
  draw() {
    const W = this.W = this.el.clientWidth, G = 34, x = (t) => G + ((t - this.from) / (this.to - this.from)) * (W - G - 2);
    const { ctx, from, to, data } = this, p = [];
    let y = 22;
    // date axis
    const ticks = [], d = new Date(from); d.setHours(0, 0, 0, 0);
    if (this.range === 'month') { const every = W < 520 ? 7 : 4; for (let i = 3; i <= 33; i += every) ticks.push([new Date(d.getFullYear(), d.getMonth(), d.getDate() + i).getTime(), F.dayMonth]); }
    else { const every = this.range === 'year' && W < 700 ? 2 : 1; for (let m = 1; m < 14; m += every) { const t = new Date(d.getFullYear(), d.getMonth() + m, 1).getTime(); if (t < to) ticks.push([t, this.range === 'season' ? F.dayMonth : F.month]); } }
    const axis = ticks.filter(([t]) => t < to);
    const top = y;
    // Moon row
    y += 18;
    const R = this.range === 'month' ? 9 : this.range === 'season' ? 7 : W < 700 ? 4 : 6;
    p.push(`<path class="glyph-path" d="${GLYPH.Moon}" transform="translate(4 ${y - 10}) scale(.85)"/>`);
    for (const q of ctx.quarters) {
      if (q.t < from || q.t > to || (this.range === 'year' && q.quarter % 2) || (this.range === 'year' && W < 700 && q.quarter !== 2)) continue;
      const s = moonShade(q.quarter * 90, R), e = ctx.eclipses.find((z) => Math.abs(z.t - q.t) < DAY);
      p.push(`<g transform="translate(${x(q.t)} ${y})"><title>${F.cap(QUARTERS[q.quarter])} in ${SIGNS[q.sign]}, ${F.day(q.t)}${e ? `, with a ${e.kind} ${e.type} eclipse` : ''}</title>${e ? `<circle r="${R + 4}" fill="none" stroke="${RANI}" stroke-width="3"/>` : ''}<circle r="${R}" fill="#fffbe9" stroke="${INK}" stroke-width="1.5"/><path d="${s.d}" transform="${s.flip}" fill="${INK}"/></g>`);
    }
    y += 24;
    const hasEclipse = ctx.eclipses.some((e) => e.t > from && e.t < to);
    // retrograde bars
    for (const b of ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Chiron']) {
      const rs = ctx.retro.filter((r) => r.body === b && r.end > from && r.start < to);
      if (!rs.length) continue;
      p.push(`<path class="glyph-path" d="${GLYPH[b]}" transform="translate(5 ${y - 1}) scale(.75)"/>`);
      for (const r of rs) {
        const a = Math.max(G, x(r.start)), z = Math.min(W - 2, x(r.end)), w = Math.max(3, z - a), name = `${b} retrograde`;
        p.push(`<g><title>${name}, ${F.day(r.start)} to ${F.day(r.end)}</title><rect x="${a}" y="${y}" width="${w}" height="17" rx="4" fill="#f27397"/>${w > name.length * 7.2 + 12 ? `<text x="${a + 7}" y="${y + 13}">${name}</text>` : w > b.length * 7.8 + 12 ? `<text x="${a + 7}" y="${y + 13}">${b}</text>` : ''}</g>`);
      }
      y += 22;
    }
    y += 14;
    // mood rows, all on the same 0-100 scale
    const H = 52;
    MOODS.forEach((m, i) => {
      const base = y + H + 8, yy = (v) => base - (v / 100) * H;
      const line = data.map((q) => `${x(q.t).toFixed(1)},${yy(q.v[i]).toFixed(1)}`).join('L');
      const mx = data.reduce((a, q) => (q.v[i] > a.v[i] ? q : a), data[0]), px = x(mx.t);
      p.push(`<text x="${G}" y="${y + 10}">${m.name}</text><path d="M${x(data[0].t)},${base}L${line}L${x(data.at(-1).t)},${base}Z" fill="${PEACOCK}" fill-opacity=".28"/><path d="M${line}" fill="none" stroke="${PEACOCK}" stroke-width="2" stroke-linejoin="round"/><line x1="${G}" x2="${W - 2}" y1="${base}" y2="${base}" stroke="${INK}" stroke-opacity=".35"/>`);
      const labelX = Math.min(W - 14, px + 7);
      p.push(`<circle cx="${px}" cy="${yy(mx.v[i])}" r="4" fill="${RANI}" stroke="#ffe9a8" stroke-width="1.5"/>${px > G + 90 || yy(mx.v[i]) - 2 > y + 25 ? `<text x="${labelX}" y="${Math.max(y + 10, yy(mx.v[i]) - 2)}">${Math.round(mx.v[i])}</text>` : ''}`);
      y = base + 12;
    });
    const bottom = y;
    const grid = axis.map(([t, f]) => `<line x1="${x(t)}" x2="${x(t)}" y1="${top}" y2="${bottom}" stroke="${INK}" stroke-opacity=".14"/><text class="axis" x="${Math.max(G + 16, Math.min(W - 24, x(t)))}" y="14" text-anchor="middle">${f(t)}</text>`).join('');
    this.el.innerHTML = `<svg height="${bottom + 4}" viewBox="0 0 ${W} ${bottom + 4}" tabindex="0" role="slider" aria-label="Forecast day" aria-valuemin="0" aria-valuemax="${data.length - 1}">${grid}<line class="today-line" x1="${x(this.t)}" x2="${x(this.t)}" y1="${top}" y2="${bottom}" stroke="${INK}" stroke-width="1.5"/><line class="cursor" y1="${top}" y2="${bottom}" stroke="${RANI}" stroke-width="2"/>${p.join('')}</svg>
      <p class="legend" style="text-align:left;margin-top:8px">Pink bars are retrogrades.${hasEclipse ? ' A ringed Moon is an eclipse.' : ''} Red dots mark each row’s worst moment. All eight rows run from 0 to 100.</p>`;
    const svg = this.svg = this.el.firstElementChild;
    const at = (e) => { const r = svg.getBoundingClientRect(); return from + ((e.clientX - r.left - G) / (W - G - 2)) * (to - from); };
    svg.onpointermove = (e) => this.point(at(e));
    svg.onpointerdown = (e) => this.point(at(e));
    svg.onkeydown = (e) => {
      const k = { ArrowLeft: -1, ArrowRight: 1, PageUp: -7, PageDown: 7 }[e.key];
      if (k) { e.preventDefault(); this.point(this.cursor + k * DAY); }
      if (e.key === 'Enter') this.onPick(this.cursor);
    };
    this.x = x;
    this.point(this.cursor);
  }
  point(t) {
    t = Math.max(this.from, Math.min(this.to, t));
    const i = this.data.reduce((b, d, j) => (Math.abs(d.t - t) < Math.abs(this.data[b].t - t) ? j : b), 0), d = this.data[i];
    this.cursor = d.t;
    const c = this.svg.querySelector('.cursor'); c.setAttribute('x1', this.x(d.t)); c.setAttribute('x2', this.x(d.t));
    const top = d.v.map((v, k) => ({ v, n: MOODS[k].name })).sort((a, b) => b.v - a.v).slice(0, 3);
    const today = F.daysApart(this.t, d.t) === 0, text = top.map((o) => `${o.n} ${Math.round(o.v)}`);
    this.svg.setAttribute('aria-valuenow', i);
    this.svg.setAttribute('aria-valuetext', `${F.dayLong(d.t)}: ${text.join(', ')}`);
    this.readout.innerHTML = `<span class="day">${F.day(d.t)}</span><span class="vals">${text.map((s) => `<span>${s}</span>`).join('')}</span><button type="button" class="btn"${today ? ' style="visibility:hidden"' : ''}>Read this day</button>`;
    this.readout.querySelector('button').onclick = () => this.onPick(d.t);
  }
}
