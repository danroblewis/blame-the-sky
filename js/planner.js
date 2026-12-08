// The planner: tap what's coming up and each thing goes on the best day left.
import { L } from './i18n.js';
import { BODY, MOODS, SIGN } from './lore.js';
import { glyph } from './glyphs.js';
import { makeContext } from './causes.js';
import { weekdayHeads, weekdayColumn, midnight } from './calendar.js';
import { KINDS, NAMES, TYPICAL, stretch, place, suits, allowed, reasons } from './plan.js';
import * as F from './fmt.js';

const W = L.plan, DAYS = 35, DAY = 86400000, KEY = 'plan';
const COLORS = { Taurus: '#b5d99c', Aquarius: '#9ad7f0' };
const coin = (k) => `<span class="coin" style="background:${COLORS[KINDS[k].icon] || BODY[KINDS[k].icon].color}">${glyph(KINDS[k].icon)}</span>`;
const step = (v) => [20, 35, 50, 65, 101].findIndex((m) => v < m);

export class Planner {
  constructor(el) {
    Object.assign(this, { el, items: [], no: {}, kind: null, sel: null, day: null, note: '' });
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s) { this.items = s.items.filter((i) => KINDS[i.k]); this.no = s.no; } } catch { /* nothing saved, or storage is blocked */ }
    el.innerHTML = `<p class="planstatus" role="status"></p><div class="kinds">${NAMES.map((k) => `<button type="button" data-k="${k}">${coin(k)}<span>${W.kinds[k]}</span><b class="count"></b></button>`).join('')}</div>
      <div class="plancal"></div><p class="planshade"></p>
      <div class="planend"><button type="button" class="btn" data-do="typical">${W.typical}</button><button type="button" class="btn plain" data-do="clear">${W.clear}</button></div>
      <div class="plancard"></div>
      <h3>${W.list}</h3><div class="planlist"></div><h3>${W.week}</h3><div class="planweek"></div><h3>${W.moods}</h3><p>${W.moodsNote}</p><div class="planmoods"></div>`;
    el.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const d = b.dataset;
      if (d.k) this.add(d.k); else if (d.item) { this.pick(this.items[+d.item]); this.$('.plancard').scrollIntoView({ block: 'nearest' }); } else if (d.day) this.tapDay(d.day); else if (d.do) this[d.do]();
    };
  }
  $(c) { return this.el.querySelector(c); }

  // Reads the five weeks from the real today, whatever day the rest of the page is showing.
  ready(me) {
    const today = midnight(Date.now());
    if (this.today !== today || this.me !== me) {
      this.today = today; this.me = me;
      this.days = stretch(today, DAYS, makeContext(today - 5 * DAY, today + (DAYS + 5) * DAY), me);
      this.byId = new Map(this.days.map((d) => [d.id, d]));
      this.items = this.items.filter((i) => this.byId.has(i.id)); // what's past is past
      for (const k in this.no) this.no[k] = this.no[k].filter((id) => this.byId.has(id));
      if (!this.items.includes(this.sel)) this.sel = null;
      if (!this.byId.has(this.day)) this.day = null;
    }
  }
  open(me) { this.ready(me); this.note = ''; this.draw(); }
  save() { try { localStorage.setItem(KEY, JSON.stringify({ items: this.items, no: this.no })); } catch { /* kept until the page closes */ } }

  // Today is half gone, so new things start from tomorrow.
  find(k) { return place(k, this.items, this.no, this.days.slice(1)); }
  put(k) { const id = this.find(k); if (id) { const i = { k, id }; this.items.push(i); return i; } return null; }
  add(k) { const i = this.put(k); this.kind = k; this.note = i ? '' : W.full(W.nouns[k]); this.sel = i; this.day = i?.id || null; this.done(); }
  pick(i) { this.sel = i; this.kind = i.k; this.day = i.id; this.note = ''; this.draw(); }
  tapDay(id) {
    const here = this.items.filter((i) => i.id === id), next = here[(here.indexOf(this.sel) + 1) % here.length];
    if (next) return this.pick(next);
    this.day = id; this.note = ''; this.draw();
  }
  // "Can't that day": remember it for this kind of thing, and move only this one.
  cant() {
    const { sel } = this;
    (this.no[sel.k] ||= []).push(sel.id);
    this.items.splice(this.items.indexOf(sel), 1);
    this.add(sel.k);
  }
  can() { this.no[this.kind] = this.no[this.kind].filter((id) => id !== this.day); this.done(); }
  remove() {
    const { k } = this.sel;
    this.items.splice(this.items.indexOf(this.sel), 1);
    if (!this.items.some((i) => i.k === k)) delete this.no[k];
    this.sel = null; this.done();
  }
  here() { this.sel.id = this.day; this.done(); }
  typical() {
    for (const [k, n] of Object.entries(TYPICAL)) while (this.items.filter((i) => i.k === k).length < n && this.put(k));
    this.sel = this.kind = this.day = null; this.note = ''; this.done();
  }
  clear() { this.items = []; this.no = {}; this.sel = this.kind = this.day = null; this.note = ''; this.done(); }
  done() {
    const held = document.activeElement?.dataset?.do;
    this.save(); this.draw();
    if (held && !this.el.contains(document.activeElement)) (this.$(`[data-do="${held}"]`) || this.$('.plancal .sel') || this.$('.kinds button')).focus({ preventScroll: true });
  }

  draw() {
    const { days, items, kind, sel } = this, name = (d) => F.cap(F.day(d.t));
    for (const b of this.$('.kinds').children) {
      const n = items.filter((i) => i.k === b.dataset.k).length;
      b.setAttribute('aria-pressed', b.dataset.k === kind); b.setAttribute('aria-label', `${W.kinds[b.dataset.k]}. ${W.count(n)}`);
      b.lastChild.textContent = n || '';
    }
    // Shade by rank within the five weeks, so there is always a best day, even in a bad month.
    const worth = (d) => (kind ? d.fit[kind] : -d.all.reduce((a, v) => a + v, 0)), pool = days.filter((d) => !kind || allowed(kind, d)), order = [...pool].sort((a, b) => worth(a) - worth(b));
    const shade = new Map(order.map((d, i) => [d, Math.min(4, Math.floor((i / order.length) * 5))]));
    const no = (kind && this.no[kind]) || [];
    this.$('.plancal').innerHTML = weekdayHeads() + days.map((d, i) => {
      const here = items.filter((x) => x.id === d.id), g = shade.get(d), off = no.includes(d.id);
      return `<button type="button" class="g${g ?? 'x'}${off ? ' off' : ''}${d.id === this.day ? ' sel' : ''}" data-day="${d.id}"${i ? '' : ` style="grid-column:${weekdayColumn(d.t)}"`} aria-pressed="${d.id === this.day}" aria-label="${F.cap(F.dayLong(d.t))}. ${g === undefined ? '' : `${W.fits[g]}. `}${here.map((x) => W.kinds[x.k]).join(', ')}"><span class="n">${i && new Date(d.t).getDate() > 1 ? new Date(d.t).getDate() : F.dayMonth(d.t)}</span><span class="coins">${here.slice(0, 3).map((x) => coin(x.k)).join('')}</span></button>`;
    }).join('');
    this.$('.planshade').textContent = kind ? W.shade(W.nouns[kind]) : W.shadeAll;

    // Said at the top too, because on a phone the calendar can be off the screen.
    this.$('.planstatus').innerHTML = this.note || (sel ? `<strong>${W.kinds[sel.k]}: ${name(this.byId.get(sel.id))}.</strong> ${W.again}` : W.intro);
    const d = this.byId.get(this.day), card = this.$('.plancard'), nouns = (a) => F.list(a.map((k) => W.nouns[k]));
    const line = (label, text) => `<p><strong>${label}</strong> ${text}</p>`, btn = (act, cls = '') => `<button type="button" class="btn ${cls}" data-do="${act}">${W[act]}</button>`;
    if (this.note) card.innerHTML = `<p>${this.note}</p>`;
    else if (!d) card.innerHTML = `<p>${W.hint}</p>`;
    else if (sel && sel.id === d.id) {
      const K = KINDS[sel.k], r = reasons(sel.k, d, days), sign = K.evening ? d.eveSign : d.sign, idle = K.idle > 0 && d.idle > 0.04 ? W.idle(d.idleFrom && F.time(d.idleFrom), d.idleTo && F.time(d.idleTo)) : '';
      card.innerHTML = `<h4>${coin(sel.k)}<span>${W.kinds[sel.k]}<br>${name(d)}</span></h4><div class="acts">${btn('cant')}${btn('remove', 'plain')}</div>
        ${line(W.whyLabel, `${W.why(r.moon, r.low.map((m) => W.low[m]))} ${idle}`)}${line(W.tip, W.tips[sel.k][['fire', 'earth', 'air', 'water'].indexOf(SIGN[sign].el)])}${line(W.expect, W.expects[sign])}`;
    } else {
      const s = suits(d);
      card.innerHTML = `<h4><span>${name(d)}</span></h4>${no.includes(d.id) ? `<div class="acts">${btn('can')}</div>` : sel && d !== days[0] ? `<div class="acts">${btn('here')}</div>` : ''}
        ${line(W.good, `${F.cap(nouns(s.good))}.`)}${line(W.easy, `${F.cap(nouns(s.easy))}.`)}${line(W.expect, W.expects[d.sign])}`;
    }
    const order2 = items.map((x, i) => [x, i]).sort((a, b) => (a[0].id < b[0].id ? -1 : 1));
    this.$('.planlist').innerHTML = order2.map(([x, i]) => `<button type="button" data-item="${i}" aria-pressed="${x === sel}">${coin(x.k)}<strong>${name(this.byId.get(x.id))}</strong><span>${W.kinds[x.k]}</span></button>`).join('') || `<p>${W.empty}</p>`;
    this.$('[data-do=clear]').disabled = !items.length;
    const week = days.slice(0, 7);
    this.$('.planweek').innerHTML = week.map((x, i) => { const s = suits(x); return `<div><h4>${i ? name(x) : W.today}</h4>${line(W.good, nouns(s.good))}${line(W.easy, nouns(s.easy))}</div>`; }).join('');
    this.$('.planmoods').innerHTML = `<table><thead><tr><td></td>${week.map((x) => `<th scope="col">${F.cap(F.weekday(x.t))}</th>`).join('')}</tr></thead><tbody>${MOODS.map((m, i) => `<tr><th scope="row">${m.name}</th>${week.map((x) => { const l = step(x.all[i]); return `<td class="l${l}"><span class="unseen">${W.steps[l]}</span></td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
  }
}
