// The moving map. Distances and angles are to scale (only the Moon is pushed outwards so you can see it).
import { position, helio, speed, retrogrades, nextRetrograde, signOf, SIGNS, TEN, PLANETS, DAY, lon } from './astro.js';
import { BODY } from './lore.js';
import { GLYPH, glyph } from './glyphs.js';
import * as F from './fmt.js';

const rad = Math.PI / 180;
// Days of path to draw either side of now, and the greatest distance from Earth and from the Sun (AU).
const REACH = { Mercury: [180, 1.5, 1.12], Venus: [300, 1.8, 1.12], Mars: [420, 2.75, 1.75], Jupiter: [2160, 6.6, 5.7], Saturn: [2400, 11.2, 10.3], Uranus: [2400, 21.5, 20.5], Neptune: [2400, 31.5, 30.6], Pluto: [2400, 50, 49] };
const PERIOD = { Mercury: 88, Venus: 224.7, Earth: 365.26, Mars: 687, Jupiter: 4332.6, Saturn: 10759, Uranus: 30687, Neptune: 60190, Pluto: 90560 };
const paths = Object.fromEntries(Object.entries(GLYPH).map(([k, d]) => [k, new Path2D(d)]));

export class Sky {
  constructor(ui) {
    Object.assign(this, ui, { mode: 'earth', focus: 'Mercury', yaw: 0, pitch: 1.1, zoom: 1, offset: 0, playing: false, base: Date.now() });
    this.g = this.canvas.getContext('2d');
    new ResizeObserver(() => this.draw()).observe(this.canvas);
    this.planetsEl.onclick = (e) => { const b = e.target.closest('button'); if (b) { this.focus = b.dataset.p; this.zoom = 1; this.refresh(); } };
    this.centreEl.onclick = (e) => { const b = e.target.closest('button'); if (b) { this.mode = b.dataset.centre; this.zoom = 1; this.refresh(); } };
    this.slider.oninput = () => { this.stop(); this.offset = +this.slider.value; this.refresh(); };
    this.playBtn.onclick = () => (this.playing ? this.stop() : this.play());
    this.zin.onclick = () => this.zoomBy(1.4); this.zout.onclick = () => this.zoomBy(1 / 1.4);
    this.canvas.addEventListener('wheel', (e) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); this.zoomBy(Math.exp(-e.deltaY / 200)); } }, { passive: false });
    this.drag();
  }
  zoomBy(k) { this.zoom = Math.max(0.03, Math.min(12, this.zoom * k)); this.draw(); }
  drag() {
    const pts = new Map(), c = this.canvas;
    c.onpointerdown = (e) => { pts.set(e.pointerId, [e.clientX, e.clientY]); c.setPointerCapture(e.pointerId); };
    c.onpointermove = (e) => {
      const p = pts.get(e.pointerId); if (!p) return;
      if (pts.size === 2) {
        const gap = () => { const [a, b] = [...pts.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
        const before = gap(); pts.set(e.pointerId, [e.clientX, e.clientY]); this.zoomBy(gap() / (before || 1)); return;
      }
      this.yaw += (e.clientX - p[0]) * 0.008;
      if (e.pointerType === 'mouse') this.pitch = Math.max(0.25, Math.min(Math.PI / 2, this.pitch + (e.clientY - p[1]) * 0.006));
      pts.set(e.pointerId, [e.clientX, e.clientY]); this.draw();
    };
    c.onpointerup = c.onpointercancel = (e) => pts.delete(e.pointerId);
  }
  play() {
    this.playing = true; this.playBtn.textContent = 'Pause';
    if (this.offset >= 399) this.offset = -120;
    let last = performance.now();
    const tick = (now) => {
      if (!this.playing) return;
      const rate = { Mercury: 14, Venus: 22, Mars: 34 }[this.focus] || 45; // days per second
      this.offset += Math.min(0.1, (now - last) / 1000) * rate; last = now;
      if (this.offset >= 400) { this.offset = 400; this.stop(); }
      this.refresh(true);
      if (this.playing) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  stop() { this.playing = false; this.playBtn.textContent = 'Play'; }
  set(t) {
    this.stop(); this.base = t; this.offset = 0; this.trail = null;
    const rx = PLANETS.filter((p) => speed(p, t) < 0);
    this.focus = rx[0] || 'Mercury'; // the fastest planet that is retrograde now
    this.refresh();
  }
  get time() { return this.base + Math.round(this.offset * 24) * DAY / 24; }
  refresh() {
    const t = this.time;
    this.slider.value = this.offset; this.dateEl.textContent = F.dayYear(t);
    const key = PLANETS.map((p) => `${p}${speed(p, t) < 0}`).join() + this.focus;
    if (key !== this.chipKey) {
      this.chipKey = key;
      const had = this.planetsEl.contains(document.activeElement);
      this.planetsEl.innerHTML = PLANETS.map((p) => `<button type="button" data-p="${p}" aria-pressed="${p === this.focus}">${glyph(p)}${p}${speed(p, t) < 0 ? '<span class="r" aria-label="retrograde">R</span>' : ''}</button>`).join('');
      if (had) this.planetsEl.querySelector('[aria-pressed=true]').focus();
    }
    for (const b of this.centreEl.children) b.setAttribute('aria-pressed', b.dataset.centre === this.mode);
    this.describe(t); this.draw();
  }
  describe(t) {
    const p = this.focus, r = retrogrades(p, t, t).find((x) => x.start <= t && x.end > t), inner = p === 'Mercury' || p === 'Venus';
    const sign = SIGNS[signOf(lon(p, t))], next = r ? null : nextRetrograde(p, t);
    let s = r ? `${p} is retrograde in ${sign} from ${F.dayYear(r.start)} to ${F.dayYear(r.end)}. ` : `${p} is moving forwards through ${sign}. It next turns retrograde on ${next ? F.dayYear(next.start) : 'a later date'}. `;
    s += this.mode === 'earth'
      ? 'This is the view astrology uses, with Earth standing still. The pink part of each loop is where the planet slides backwards against the signs.'
      : `From the Sun, nothing ever reverses. ${inner ? `${p} laps Earth on the inside track` : `Earth laps ${p} on the inside track`}, and the line of sight between them swings backwards as it passes.`;
    if (s !== this.captionText) { this.captionText = s; this.caption.textContent = s; }
  }
  path() { // cached path of the focused planet (Earth view) or the orbits (Sun view)
    const key = this.focus + this.base;
    if (this.trail?.key === key) return this.trail;
    const [reach] = REACH[this.focus], pts = [], step = reach > 1000 ? 6 : this.focus === 'Mercury' ? 1 : 2.5;
    for (let d = -reach; d <= reach; d += step) { const q = position(this.focus, this.base + d * DAY); pts.push({ p: this.xyz(q), lon: q.lon }); }
    for (let i = 1; i < pts.length; i++) pts[i].back = Math.sin((pts[i].lon - pts[i - 1].lon) * rad) < 0;
    this.orbits ||= Object.fromEntries(Object.entries(PERIOD).map(([b, T]) => [b, Array.from({ length: 181 }, (_, i) => helio(b, Date.UTC(2020, 0, 1) + (i / 180) * T * DAY))]));
    return (this.trail = { key, pts });
  }
  xyz(q) { const c = Math.cos(q.lat * rad) * q.dist; return [c * Math.cos(q.lon * rad), c * Math.sin(q.lon * rad), Math.sin(q.lat * rad) * q.dist]; }
  draw() {
    const { canvas, g } = this, size = canvas.clientWidth; if (!size) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    if (canvas.width !== Math.round(size * dpr)) canvas.width = canvas.height = Math.round(size * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, size, size);
    const C = size / 2, ring = size * 0.488, inner = ring * 0.87, t = this.time, sp = Math.sin(this.pitch), cp = Math.cos(this.pitch);
    const flat = ([x, y, z], k) => { // Aries starts at the left and signs run anticlockwise, as on a chart
      const a = this.yaw, X = -(x * Math.cos(a) + y * Math.sin(a)), Y = -(-x * Math.sin(a) + y * Math.cos(a));
      return [C + X * k, C - Y * k * sp - z * k * cp];
    };
    const { pts } = this.path(), reach = REACH[this.focus][this.mode === 'earth' ? 1 : 2];
    const k = ((inner * 0.86) / reach) * this.zoom;
    const line = (arr, close) => { g.beginPath(); arr.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); if (close) g.closePath(); };
    const mark = (name, [x, y], s, col) => { g.save(); g.translate(x - s / 2, y - s / 2); g.scale(s / 24, s / 24); g.lineWidth = 2.2; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = col; g.stroke(paths[name]); g.restore(); };
    const circle = (r) => Array.from({ length: 121 }, (_, i) => flat([r * Math.cos(i * 3 * rad), r * Math.sin(i * 3 * rad), 0], 1));
    const at = (deg, r) => flat([r * Math.cos(deg * rad), r * Math.sin(deg * rad), 0], 1);

    if (this.mode === 'earth') { // zodiac ring, with every body marked at its true longitude
      const sign = signOf(lon(this.focus, t));
      g.beginPath(); for (let d = 0; d <= 30; d += 2) g[d ? 'lineTo' : 'moveTo'](...at(sign * 30 + d, ring)); for (let d = 30; d >= 0; d -= 2) g.lineTo(...at(sign * 30 + d, inner)); g.closePath(); g.fillStyle = '#0a5c5f'; g.fill();
      g.strokeStyle = 'rgba(255,233,168,.6)'; g.lineWidth = 1.5; line(circle(ring)); g.stroke(); line(circle(inner)); g.stroke();
      for (let i = 0; i < 12; i++) { line([at(i * 30, inner), at(i * 30, ring)]); g.stroke(); mark(SIGNS[i], at(i * 30 + 15, (ring + inner) / 2), size * 0.036, '#ffe9a8'); }
      for (const b of TEN) { g.beginPath(); g.arc(...at(lon(b, t), inner), b === this.focus ? 7 : 4.5, 0, 7); g.fillStyle = BODY[b].color; g.fill(); }
    }
    g.save();
    if (this.mode === 'earth') { line(circle(inner)); g.clip(); }
    const here = {};
    if (this.mode === 'earth') {
      g.lineCap = g.lineJoin = 'round';
      const scr = pts.map((q) => flat(q.p, k));
      for (const back of [false, true]) {
        g.beginPath(); g.strokeStyle = back ? '#ff5f95' : 'rgba(255,233,168,.75)'; g.lineWidth = back ? 5 : 1.8;
        for (let i = 1; i < pts.length; i++) if (pts[i].back === back) { g.moveTo(...scr[i - 1]); g.lineTo(...scr[i]); }
        g.stroke();
      }
      for (const b of TEN) here[b] = flat(this.xyz(position(b, t)), k);
      const m = position('Moon', t), far = Math.max(m.dist, (size * 0.052) / k); here.Moon = flat(this.xyz({ ...m, dist: far }), k);
      here.Earth = [C, C];
      const f = lon(this.focus, t); g.setLineDash([3, 6]); g.strokeStyle = '#ffe9a8'; g.lineWidth = 1.5; line([[C, C], at(f, inner)]); g.stroke(); g.setLineDash([]);
    } else {
      for (const [b, o] of Object.entries(this.orbits)) { g.strokeStyle = b === this.focus || b === 'Earth' ? 'rgba(255,233,168,.85)' : 'rgba(255,233,168,.28)'; g.lineWidth = b === this.focus || b === 'Earth' ? 2 : 1; line(o.map((p) => flat(p, k))); g.stroke(); }
      here.Sun = [C, C];
      const e = helio('Earth', t), q = helio(this.focus, t);
      for (const b of PLANETS) here[b] = flat(helio(b, t), k);
      here.Earth = flat(e, k);
      const dx = q.map((v, i) => v - e[i]), L = Math.hypot(...dx), far = e.map((v, i) => v + (dx[i] / L) * reach * 6);
      const back = speed(this.focus, t) < 0; g.strokeStyle = back ? '#ff5f95' : '#ffe9a8'; g.lineWidth = back ? 4 : 2; line([here.Earth, flat(far, k)]); g.stroke();
    }
    const near = (p) => Math.hypot(p[0] - C, p[1] - C) < size * 0.48;
    for (const b of Object.keys(here)) {
      const p = here[b]; if (!near(p)) continue;
      const big = b === this.focus || b === 'Sun' || b === 'Earth', close = !big && b !== 'Moon' && Math.hypot(p[0] - C, p[1] - C) < size * 0.07;
      if (close) continue; // inner planets bunch up when zoomed out
      const r = b === this.focus && this.mode === 'earth' ? Math.max(9, size * 0.016) : big ? Math.max(13, size * 0.027) : Math.max(8, size * 0.017);
      g.beginPath(); g.arc(p[0], p[1], r, 0, 7); g.fillStyle = b === 'Earth' ? '#9cc9a3' : BODY[b].color; g.fill(); g.lineWidth = 2; g.strokeStyle = '#06353b'; g.stroke();
      mark(b, p, r * 1.35, '#3b0a1e');
    }
    g.restore();
  }
}
