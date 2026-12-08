import * as S from './astro.js';
import { BODY, TROUBLES } from './lore.js';
import { makeContext, causesAt, rank, mood, forecast } from './causes.js';
import { glyph } from './glyphs.js';
import { themeFor, applyTheme, backdrop } from './themes.js';
import { lineup, drawLineup, drawRadar, claim } from './glance.js';
import { Timeline } from './weather.js';
import { Sky } from './sky.js';
import { renderChart } from './chart.js';
import * as F from './fmt.js';

const $ = (id) => document.getElementById(id), { DAY } = S;
const state = { t: Date.now(), live: true, wrong: new Set(), usual: null, symbols: false, picked: null, showAll: false, open: new Set(), place: null };
const RUNGS = 3;
try { state.symbols = localStorage.getItem('look') === 'symbols'; } catch { /* storage is blocked: start with faces */ }

const word = (c) => (c >= 0.85 ? 'Caught red-handed' : c >= 0.65 ? 'Prime suspect' : c >= 0.45 ? 'Very suspicious' : c >= 0.25 ? 'Likely accomplice' : 'Seen in the area');

function eases(c) {
  if (!c.end) return '';
  const d = F.daysApart(state.t, c.end);
  return d <= 0 ? `Eases ${F.rel(c.end, state.t)}.` : d === 1 ? 'Eases tomorrow.' : `Eases ${F.rel(c.end, state.t)}.`;
}

function rung(c, i) {
  const x = c.text(), open = state.open.has(c.id), pct = Math.round(c.conf * 100);
  const when = c.start && c.end && !c.momentary ? `<p><strong>When:</strong> ${F.rel(c.start, state.t)} to ${F.rel(c.end, state.t)}.</p>` : '';
  return `<li class="rung${i === 0 ? ' first' : ''}${open ? ' open' : ''}" style="--c:${c.conf.toFixed(3)}">
    <button type="button" class="plank" aria-expanded="${open}" data-id="${c.id}"><span class="fill"></span><span class="name">${x.title}</span><span class="pct">${pct}%</span></button>
    <span class="medal" style="background:${BODY[c.body].color}">${glyph(c.body)}${c.retro ? '<span class="rx">R</span>' : ''}</span>
    <div class="under"><p class="why">${x.excuse}</p><p class="meta">${word(c.conf)}. ${eases(c)}</p>
      <div class="more"><p><strong>How people act:</strong> ${x.people}</p><p><strong>What to do:</strong> ${x.advice}</p>${when}<p><strong>In astrology terms:</strong> ${x.term}</p></div></div></li>`;
}

// Whoever is being blamed takes over the poster: colours and background.
let worn = '';
function dress(cause, weak) {
  const theme = themeFor(cause, weak, S.moonLit(state.t));
  if (theme.key === worn) return;
  worn = theme.key;
  applyTheme(theme); $('backdrop').innerHTML = backdrop(theme);
}

const isWeak = (c) => c.conf < 0.3;
const OWN_IT = ['You may have to own this one.', 'The sky has almost nothing on it today.'];
const verdict = (c) => { const x = c.text(); return [`Blame ${c.culprit}.`, `${x.title}. ${x.excuse}`.replace(/^(.*?)\. It’s a full moon\. /, '$1. ')]; };
function say([headline, excuse]) {
  const h = $('headline');
  h.textContent = headline; $('excuse').textContent = excuse;
  h.style.fontSize = '';
  // Shrink long headlines until they fit on two lines, with no word wider than the column.
  const full = parseFloat(getComputedStyle(h).fontSize);
  for (let k = 1; k > 0.5 && (h.offsetHeight > full * k * 1.02 * 2.3 || h.scrollWidth > h.clientWidth + 1); k -= 0.05) h.style.fontSize = `${full * (k - 0.05)}px`;
}
// Tapping a face, a spike or a trouble changes the verdict. Hold room for the tallest one today's sky can
// give, so nothing underneath ever moves.
let heldWidth = 0;
function holdRoom() {
  const box = $('said'), now = [$('headline').textContent, $('excuse').textContent];
  box.style.minHeight = '';
  const all = [OWN_IT, ...state.causes.filter((c) => !c.relief && c.conf > 0.06).map(verdict)];
  const tallest = Math.max(...all.map((v) => { say(v); return box.getBoundingClientRect().height; }));
  box.style.minHeight = `${Math.ceil(tallest)}px`;
  say(now); heldWidth = box.clientWidth;
}

// The first screen. Everything on it follows from the day, what's going wrong and the face tapped.
function renderGlance() {
  const { guilty, earth } = rank(state.causes, [...state.wrong]), items = lineup(guilty, earth, isWeak(guilty[0]), $('lineup').clientHeight < 115 || innerWidth < 350 ? 3 : $('lineup').clientHeight < 145 ? 4 : innerWidth < 480 ? 5 : 6);
  const it = items.find((i) => i.name === state.picked) || items[0], c = it.cause;
  say(it.weak ? OWN_IT : verdict(c));
  $('sure').textContent = it.weak ? `${Math.round(it.conf * 100)}% likely to be something on Earth.` : `${word(c.conf)}, ${Math.round(c.conf * 100)}%. ${eases(c)}`;
  document.title = it.weak ? 'Blame the Sky' : `Blame ${c.culprit} | Blame the Sky`;
  const x = c.text();
  state.excuse = it.weak ? 'I checked. The sky is clear. This one might be on me.' : `I can’t be held responsible for ${state.live ? 'today' : F.dayLong(state.t)}. ${x.title}. ${x.excuse} ${eases(c)}`.trim();
  dress(c, it.weak);
  drawLineup($('lineup'), items, it.name, S.moonAngle(state.t), state.symbols);
  drawRadar($('radar'), state.mood, state.usual, state.wrong);
  $('claim').textContent = claim(state.mood);
  $('wrong-count').textContent = state.wrong.size; $('wrong-count').hidden = !state.wrong.size;
  for (const b of $('troubles').querySelectorAll('.chip')) b.setAttribute('aria-pressed', state.wrong.has(b.dataset.id));
  $('wrong-clear').disabled = !state.wrong.size;
  aimRays();
}

function renderLadder() {
  const { guilty, earth } = rank(state.causes, [...state.wrong]);
  const shown = state.showAll ? guilty : guilty.slice(0, RUNGS), rest = guilty.length - shown.length;
  $('ladder').innerHTML = shown.map(rung).join('')
    + (rest > 0 ? `<li class="climbmore"><button type="button" class="btn" id="more">Show ${rest} more</button></li>` : '')
    + `<li class="rung earth" style="--c:${earth.toFixed(3)}"><button type="button" class="plank" aria-expanded="${state.open.has('earth')}" data-id="earth"><span class="fill"></span><span class="name">Something on Earth</span><span class="pct">${Math.round(earth * 100)}%</span></button><span class="medal">${glyph('Earth')}</span><div class="under"><p class="why">Sleep, lunch, or a thing somebody actually said.</p><div class="more"><p>This is what’s left over if none of the top three suspects did it. Astrology rates it low. Astrology would.</p></div></div></li>`;
  if (state.open.has('earth')) $('ladder').lastElementChild.classList.add('open');
}

$('ladder').onclick = (e) => {
  const p = e.target.closest('.plank');
  if (p) {
    const on = !state.open.has(p.dataset.id);
    state.open[on ? 'add' : 'delete'](p.dataset.id);
    p.setAttribute('aria-expanded', on); p.closest('.rung').classList.toggle('open', on);
  } else if (e.target.id === 'more') {
    state.showAll = true; renderLadder(); $('ladder').children[RUNGS].querySelector('button').focus({ preventScroll: true });
  }
};

function renderSuspects() {
  const t = state.t, rows = [];
  const full = state.ctx.quarters.filter((q) => q.quarter === 2), next = full.find((q) => q.t > t - 0.5 * DAY), prev = full.filter((q) => q.t <= t).at(-1);
  const dn = F.daysApart(t, next.t), dp = prev ? F.daysApart(prev.t, t) : 99;
  rows.push(['Full moon?', Math.abs(next.t - t) < 0.5 * DAY || dn === 0 ? `Yes. It’s exact ${F.rel(next.t, t)}.` : dn <= 2 ? `Nearly. It’s ${dn === 1 ? 'tomorrow' : 'in two days'}.` : dp <= 2 ? `Just missed it. It was ${dp === 0 ? 'earlier today' : dp === 1 ? 'yesterday' : 'two days ago'}.` : `No, it’s a ${S.phaseName(t)}. The next full moon is ${F.inDays(dn)}, on ${F.day(next.t)}.`]);
  const on = (b) => state.ctx.retro.find((r) => r.body === b && r.start <= t && r.end > t), m = on('Mercury');
  if (m) rows.push(['Mercury retrograde?', `Yes, until ${F.rel(m.end, t)}.`]);
  else { const n = S.nextRetrograde('Mercury', t); rows.push(['Mercury retrograde?', `No, Mercury has an alibi. It next turns on ${F.rel(n.start, t)}.`]); }
  const others = S.PLANETS.slice(1).map(on).filter(Boolean);
  rows.push(['Other retrogrades?', others.length ? `Yes: ${F.list(others.map((r) => `${r.body} (until ${F.rel(r.end, t)})`))}.` : 'None. Everything else is moving forwards.']);
  const e = S.eclipses(t - 14 * DAY, t + 400 * DAY), near = e.find((x) => Math.abs(x.t - t) < 14 * DAY), ahead = e.find((x) => x.t > t);
  rows.push(['Eclipse?', near ? `Yes, it’s eclipse season. ${F.cap(near.kind)} ${near.type} eclipse, ${F.rel(near.t, t)}.` : `Not until ${F.rel(ahead.t, t)}.`]);
  $('suspects').innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
}

// The background pattern spreads from the face being blamed. Read from its style, because the face may still be sliding there.
function aimRays() {
  const p = document.querySelector('.poster'), a = p.getBoundingClientRect(), l = $('lineup').getBoundingClientRect(), m = $('lineup').querySelector('[aria-pressed=true]');
  if (!m) return;
  const r = parseFloat(m.style.width) / 2;
  p.style.setProperty('--mx', `${l.left - a.left + parseFloat(m.style.left) + r}px`); p.style.setProperty('--my', `${l.top - a.top + parseFloat(m.style.top) + r}px`);
}

const timeline = new Timeline({ el: $('timeline'), readout: $('readout'), watch: $('watch'), onPick: (t) => { go(t); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } });
const sky = new Sky({ canvas: $('skycanvas'), planetsEl: $('planets'), centreEl: $('centre'), slider: $('skytime'), playBtn: $('play'), dateEl: $('skydate'), caption: $('skycaption'), zin: $('zin'), zout: $('zout') });

const iso = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const LO = new Date(S.MIN_YEAR + 1, 0, 1).getTime(), HI = new Date(S.MAX_YEAR - 2, 11, 31, 12).getTime();

let job = 0;
function render() {
  const t = state.t;
  state.ctx = makeContext(t - 5 * DAY, t + 5 * DAY); // enough for the first screen, so it appears first
  $('date').value = iso(t); $('datetext').textContent = F.day(t); $('now').style.visibility = state.live ? 'hidden' : ''; // keeps its space, so the header never reflows
  state.causes = causesAt(t, state.ctx, { detail: true });
  state.mood = mood(t, state.ctx);
  holdRoom(); renderGlance(); renderLadder(); renderSuspects();
  const mine = ++job;
  setTimeout(() => {
    if (mine !== job) return;
    const ctx = makeContext(t - 183 * DAY, t + 366 * DAY);
    const year = forecast(t - 182 * DAY, t + 182 * DAY, 4, ctx); // the average day, for the radar
    state.usual = state.mood.map((_, i) => year.reduce((a, d) => a + d.v[i], 0) / year.length);
    drawRadar($('radar'), state.mood, state.usual, state.wrong);
    timeline.set(t, ctx); sky.set(t);
  }, 30);
}

function go(t, live = false) {
  state.t = Math.max(LO, Math.min(HI, t)); state.live = live || iso(t) === iso(Date.now());
  if (state.live) state.t = Date.now();
  state.showAll = false; state.picked = null; state.open.clear();
  history.replaceState(null, '', state.live ? location.pathname : `?day=${iso(state.t)}`);
  render();
}
const noon = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12).getTime(); };
const shift = (n) => { const d = new Date(state.t); go(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12).getTime()); };

$('date').min = iso(LO); $('date').max = iso(HI);
$('date').onchange = (e) => { if (e.target.value && e.target.validity.valid) go(noon(e.target.value)); };
$('date').onclick = (e) => { try { e.target.showPicker(); } catch { /* the browser opens its own */ } };
$('prev').onclick = () => shift(-1); $('next').onclick = () => shift(1); $('now').onclick = () => go(Date.now(), true);

const toggle = (id) => { state.wrong[state.wrong.has(id) ? 'delete' : 'add'](id); reblame(); };
const reblame = () => { state.picked = null; renderGlance(); renderLadder(); };
$('radar').onclick = (e) => { const b = e.target.closest('.spike'); if (b) toggle(b.dataset.k); };

// The side panel. The poster stays visible beside it and changes as you pick.
const panel = $('wrong');
$('troubles').innerHTML = TROUBLES.map((g) => `<h3>${g.title}</h3><div class="chips">${g.items.map((i) => `<button type="button" class="chip" aria-pressed="false" data-id="${i.id}">${i.label}</button>`).join('')}</div>`).join('');
$('troubles').onclick = (e) => { const b = e.target.closest('.chip'); if (b) toggle(b.dataset.id); };
$('wrong-clear').onclick = () => { state.wrong.clear(); reblame(); $('wrong-close').focus(); };
$('wrong-open').onclick = () => { scrollTo(0, 0); panel.showModal(); };
$('wrong-close').onclick = () => panel.close();
panel.onclick = (e) => { if (e.target === panel) panel.close(); };
const showLook = () => { for (const b of $('look').children) b.setAttribute('aria-pressed', (b.dataset.look === 'symbols') === state.symbols); };
$('look').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  state.symbols = b.dataset.look === 'symbols'; showLook(); renderGlance();
  try { localStorage.setItem('look', b.dataset.look); } catch { /* not remembered, still applied */ }
};
showLook();
$('lineup').onclick = (e) => { const b = e.target.closest('.mug'); if (b) { state.picked = b.dataset.name; renderGlance(); } };
$('copy').onclick = async () => {
  const b = $('copy');
  b.style.minWidth = `${b.offsetWidth}px`; // so “Copied” doesn't pull the next button over
  try { await navigator.clipboard.writeText(state.excuse); b.textContent = 'Copied'; } catch { prompt('Copy your excuse:', state.excuse); }
  setTimeout(() => { b.textContent = 'Copy this excuse'; }, 1800);
};
$('range').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  for (const x of $('range').children) x.setAttribute('aria-pressed', x === b);
  timeline.setRange(b.dataset.range);
};

// Remember roughly where we are (to about 10 km, in this browser only) so the splash matches the light outside.
const keepPlace = (p) => { try { localStorage.setItem('place', JSON.stringify({ lat: +p.lat.toFixed(1), lon: +p.lon.toFixed(1) })); } catch { /* the splash will guess */ } };
// Freshen it if location is already allowed. This never asks.
navigator.permissions?.query({ name: 'geolocation' }).then((r) => {
  if (r.state === 'granted') navigator.geolocation.getCurrentPosition((p) => keepPlace({ lat: p.coords.latitude, lon: p.coords.longitude }), () => {});
}).catch(() => {});

const dlg = $('chart'), showChart = () => renderChart($('chart-body'), state.t, state.ctx, state.place, (p) => { state.place = p; keepPlace(p); showChart(); });
document.querySelector('[data-open-chart]').onclick = () => { showChart(); dlg.showModal(); dlg.scrollTop = 0; };
$('chart-close').onclick = () => dlg.close();
dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };

const refit = () => { holdRoom(); renderGlance(); };
new ResizeObserver(() => { if ($('said').clientWidth !== heldWidth) holdRoom(); renderGlance(); }).observe(document.querySelector('.glance'));
document.fonts?.ready.then(refit); // again, for fonts that arrive late
// Coming back to an open tab later: catch up with the sky.
document.addEventListener('visibilitychange', () => { if (!document.hidden && state.live && Date.now() - state.t > 20 * 60000) go(Date.now(), true); });

const asked = new URLSearchParams(location.search).get('day');
if (asked && /^\d{4}-\d{2}-\d{2}$/.test(asked) && !Number.isNaN(noon(asked))) go(noon(asked)); else go(Date.now(), true);

// Lift the splash once the reading is drawn in its real typeface (or after a second without it).
const fonts = document.fonts ? Promise.all(['400 40px Shrikhand', '400 17px Laila', '600 17px Laila', '700 17px Laila'].map((f) => document.fonts.load(f))).catch(() => {}) : null;
Promise.race([fonts, new Promise((r) => setTimeout(r, 1000))]).then(() => {
  refit();
  requestAnimationFrame(() => { document.documentElement.classList.remove('loading'); setTimeout(() => $('splash').remove(), 500); });
});
