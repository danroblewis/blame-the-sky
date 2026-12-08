import * as S from './astro.js';
import { SYMPTOMS, BODY } from './lore.js';
import { makeContext, causesAt, ladder, rank, mood, forecast } from './causes.js';
import { glyph } from './glyphs.js';
import { face } from './faces.js';
import { themeFor, applyTheme, backdrop } from './themes.js';
import { drawRadar, moodText, Timeline } from './weather.js';
import { Sky } from './sky.js';
import { renderChart } from './chart.js';
import * as F from './fmt.js';

const $ = (id) => document.getElementById(id), { DAY } = S;
const state = { t: Date.now(), live: true, symptoms: new Set(), showAll: false, open: new Set(), place: null };
const RUNGS = 6;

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

// The top culprit takes over the poster: colours, background and face.
let worn = '';
function dress(cause, weak) {
  const t = state.t, lit = S.moonLit(t), theme = themeFor(cause, weak, lit), key = theme.key + Math.round(S.moonAngle(t));
  if (key === worn) return;
  worn = key;
  applyTheme(theme);
  $('backdrop').innerHTML = backdrop(theme);
  const who = theme.name === 'Earth' ? 'The Earth, looking sheepish' : theme.name === 'Retro' ? 'A dizzy planet' : theme.name === 'Eclipse' ? 'An eclipse' : cause.body === 'Moon' ? 'The Moon' : `The face of ${cause.body === 'Sun' ? 'the Sun' : cause.body}`;
  $('moon').innerHTML = face(theme, cause, S.moonAngle(t), `${who}. Moon phase: ${S.phaseName(t)}, ${Math.round(lit * 100)}% lit.`);
}

const isWeak = (c) => c.conf < 0.3;
function verdict(c) {
  const x = c.text();
  return isWeak(c) ? ['You may have to own this one.', `The sky has very little on it. The best it can offer is this: ${x.title}.`]
    : [`Blame ${c.culprit}.`, `${x.title}. ${x.excuse}`.replace(/^(.*?)\. It’s a full moon\. /, '$1. ')];
}
function say([headline, excuse]) {
  const h = $('headline');
  h.textContent = headline; $('excuse').textContent = excuse;
  h.style.fontSize = '';
  // Shrink long headlines until they fit on two lines, with no word wider than the column.
  const full = parseFloat(getComputedStyle(h).fontSize);
  for (let k = 1; k > 0.5 && (h.offsetHeight > full * k * 1.02 * 2.3 || h.scrollWidth > h.clientWidth + 1); k -= 0.05) h.style.fontSize = `${full * (k - 0.05)}px`;
}
// Picking symptoms changes the verdict. Work out every verdict today's sky can give and hold
// room for the tallest, so the buttons underneath never move.
let outcomes = [];
function findOutcomes() {
  const seen = new Map();
  for (let bits = 0; bits < 1 << SYMPTOMS.length; bits++) {
    const top = rank(state.causes, SYMPTOMS.filter((_, i) => bits & (1 << i)).map((s) => s.id)).guilty[0];
    const key = top.id + isWeak(top);
    if (!seen.has(key)) seen.set(key, verdict(top));
  }
  outcomes = [...seen.values()];
}
let heldWidth = 0;
function holdRoom() {
  const box = $('said'), now = [$('headline').textContent, $('excuse').textContent];
  box.style.minHeight = '';
  const tallest = Math.max(...outcomes.map((v) => { say(v); return box.getBoundingClientRect().height; }));
  box.style.minHeight = `${Math.ceil(tallest)}px`;
  say(now); heldWidth = box.clientWidth;
}

function renderLadder() {
  const { guilty, earth } = rank(state.causes, [...state.symptoms]);
  const top = guilty[0], weak = isWeak(top), x = top.text();
  say(verdict(top));
  document.title = weak ? 'Blame the Sky' : `Blame ${top.culprit} | Blame the Sky`;
  state.excuse = weak ? `I checked. The sky is clear. This one might be on me.` : `I can’t be held responsible for ${state.live ? 'today' : F.dayLong(state.t)}. ${x.title}. ${x.excuse} ${eases(top)}`.trim();
  dress(top, weak);
  const shown = state.showAll ? guilty : guilty.slice(0, RUNGS), rest = guilty.length - shown.length;
  $('ladder').innerHTML = shown.map(rung).join('')
    + (rest > 0 ? `<li class="climbmore"><button type="button" class="btn" id="more">Show ${rest} more</button></li>` : '')
    + `<li class="rung earth" style="--c:${earth.toFixed(3)}"><button type="button" class="plank" aria-expanded="${state.open.has('earth')}" data-id="earth"><span class="fill"></span><span class="name">Something on Earth</span><span class="pct">${Math.round(earth * 100)}%</span></button><span class="medal">${glyph('Earth')}</span><div class="under"><p class="why">Sleep, lunch, or a thing somebody actually said.</p><div class="more"><p>This is what’s left over if none of the top five suspects did it. Astrology rates it low. Astrology would.</p></div></div></li>`;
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

function aimRays() { // the background pattern starts from the face's centre, wherever the layout puts it
  const p = document.querySelector('.poster'), a = p.getBoundingClientRect(), m = $('moon').getBoundingClientRect();
  const v = document.querySelector('.verdict');
  v.style.setProperty('--stick', `${Math.min(20, innerHeight - v.offsetHeight)}px`); // keep the bottom reachable on short screens
  p.style.setProperty('--mx', `${m.left + m.width / 2 - a.left}px`); p.style.setProperty('--my', `${m.top + m.height / 2 - a.top}px`);
}

const timeline = new Timeline({ el: $('timeline'), readout: $('readout'), watch: $('watch'), onPick: (t) => { go(t); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } });
const sky = new Sky({ canvas: $('skycanvas'), planetsEl: $('planets'), centreEl: $('centre'), slider: $('skytime'), playBtn: $('play'), dateEl: $('skydate'), caption: $('skycaption'), zin: $('zin'), zout: $('zout') });

const iso = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const LO = new Date(S.MIN_YEAR + 1, 0, 1).getTime(), HI = new Date(S.MAX_YEAR - 2, 11, 31, 12).getTime();

let job = 0;
function render() {
  const t = state.t;
  state.ctx = makeContext(t - 5 * DAY, t + 5 * DAY); // enough for the ladder, so it appears first
  $('date').value = iso(t); $('now').style.visibility = state.live ? 'hidden' : ''; // keeps its space, so the header never reflows
  state.causes = causesAt(t, state.ctx, { detail: true });
  findOutcomes(); renderLadder(); holdRoom(); renderSuspects(); aimRays();
  const mine = ++job;
  setTimeout(() => {
    if (mine !== job) return;
    const ctx = state.wide = makeContext(t - 183 * DAY, t + 366 * DAY);
    const year = forecast(t - 182 * DAY, t + 182 * DAY, 2, ctx), typical = year[0].v.map((_, i) => year.reduce((a, d) => a + d.v[i], 0) / year.length);
    const now = mood(t, ctx), lead = ladder(t, ctx).guilty[0];
    drawRadar($('radar'), now, typical, state.live ? 'Today' : F.day(t));
    $('weather-h').textContent = state.live ? 'How people are today' : `How people are on ${F.day(t)}`;
    $('moodtext').innerHTML = moodText(now, typical, `Most of it traces back to ${lead.culprit}.`);
    timeline.set(t, ctx); sky.set(t);
  }, 30);
}

function go(t, live = false) {
  state.t = Math.max(LO, Math.min(HI, t)); state.live = live || iso(t) === iso(Date.now());
  if (state.live) state.t = Date.now();
  state.showAll = false; state.open.clear();
  history.replaceState(null, '', state.live ? location.pathname : `?day=${iso(state.t)}`);
  render();
}
const noon = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12).getTime(); };
const shift = (n) => { const d = new Date(state.t); go(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12).getTime()); };

$('date').min = iso(LO); $('date').max = iso(HI);
$('date').onchange = (e) => { if (e.target.value && e.target.validity.valid) go(noon(e.target.value)); };
$('prev').onclick = () => shift(-1); $('next').onclick = () => shift(1); $('now').onclick = () => go(Date.now(), true);

$('symptoms').innerHTML = SYMPTOMS.map((s) => `<button type="button" class="chip" aria-pressed="false" data-s="${s.id}">${s.label}</button>`).join('');
$('symptoms').onclick = (e) => {
  const b = e.target.closest('.chip'); if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', on); state.symptoms[on ? 'add' : 'delete'](b.dataset.s); renderLadder(); aimRays();
};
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

const dlg = $('chart'), showChart = () => renderChart($('chart-body'), state.t, state.ctx, state.place, (p) => { state.place = p; showChart(); });
document.querySelector('[data-open-chart]').onclick = () => { showChart(); dlg.showModal(); dlg.scrollTop = 0; };
$('chart-close').onclick = () => dlg.close();
dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };

const refit = () => { holdRoom(); aimRays(); };
new ResizeObserver(() => ($('said').clientWidth !== heldWidth ? refit() : aimRays())).observe(document.querySelector('.poster'));
document.fonts?.ready.then(refit);
// Coming back to an open tab later: catch up with the sky.
document.addEventListener('visibilitychange', () => { if (!document.hidden && state.live && Date.now() - state.t > 20 * 60000) go(Date.now(), true); });

const asked = new URLSearchParams(location.search).get('day');
if (asked && /^\d{4}-\d{2}-\d{2}$/.test(asked) && !Number.isNaN(noon(asked))) go(noon(asked)); else go(Date.now(), true);
