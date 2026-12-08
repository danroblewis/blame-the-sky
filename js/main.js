import * as S from './astro.js';
import { L, translatePage } from './i18n.js';
import { BODY, TROUBLES, STARTS, houseOf } from './lore.js';
import { makeContext, causesAt, rank, mood, forecast, guessSign } from './causes.js';
import { glyph } from './glyphs.js';
import { themeFor, applyTheme, backdrop } from './themes.js';
import { lineup, drawLineup, drawRadar, claim } from './glance.js';
import { Weather } from './weather.js';
import { Sky } from './sky.js';
import { renderChart } from './chart.js';
import { readDay, suits } from './plan.js';
import { Planner } from './planner.js';
import { midnight } from './calendar.js';
import * as F from './fmt.js';

translatePage();
const P = L.page, $ = (id) => document.getElementById(id), { DAY } = S;
const state = { t: Date.now(), live: true, wrong: new Set(), usual: null, look: 'photos', me: null, guessed: null, picked: null, showAll: false, open: new Set(), place: null };
const RUNGS = 3;
try { const l = localStorage.getItem('look'); if (['faces', 'symbols'].includes(l)) state.look = l; } catch { /* storage is blocked: start with the planets */ }

try { const s = localStorage.getItem('sign'); if (/^\d+$/.test(s) && +s < 12) state.me = +s; } catch { /* storage is blocked: read the sky for everyone */ }

const word = (c) => P.guilt[c >= 0.85 ? 4 : c >= 0.65 ? 3 : c >= 0.45 ? 2 : c >= 0.25 ? 1 : 0];

function eases(c) {
  if (!c.end) return '';
  return F.daysApart(state.t, c.end) === 1 ? P.easesTomorrow : P.eases(F.rel(c.end, state.t));
}

function rung(c, i) {
  const x = c.text(), open = state.open.has(c.id);
  const when = c.start && c.end && !c.momentary ? `<p><strong>${P.when}</strong> ${P.fromTo(F.rel(c.start, state.t), F.rel(c.end, state.t))}</p>` : '';
  return `<li class="rung${i === 0 ? ' first' : ''}${open ? ' open' : ''}" style="--c:${c.conf.toFixed(3)}">
    <button type="button" class="plank" aria-expanded="${open}" data-id="${c.id}"><span class="fill"></span><span class="name">${x.title}</span></button>
    <span class="medal" style="background:${BODY[c.body].color}">${glyph(c.body)}${c.retro ? '<span class="rx">R</span>' : ''}</span>
    <div class="under"><p class="why">${x.excuse}</p><p class="meta">${word(c.conf)}. ${eases(c)}</p>
      <div class="more"><p><strong>${P.act}</strong> ${x.people}</p><p><strong>${P.advice}</strong> ${x.advice}</p>${when}<p><strong>${P.terms}</strong> ${x.term}</p></div></div></li>`;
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
const verdict = (c) => { const x = c.text(); return [`${P.blame(c.culprit)}.`, `${x.title}. ${x.excuse}`.replace(P.trim, '$1. ')]; };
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
// The line under the verdict: what the day is good for or, once they've told us their sign, what to do and what's going well.
// It never leaves anyone with only the bad news. It opens the planner.
const bright = (down) => {
  const good = state.causes.filter((c) => c.relief && c.conf > 0.06).sort((a, b) => b.conf - a.conf).map((c) => c.at), kind = ['Venus', 'Jupiter', 'Sun'].map((b) => S.signOf(S.lon(b, state.t)));
  return [...good, ...kind].map((s) => houseOf(s, state.me)).find((h) => h !== down);
};
const mine = (down) => `${state.me === null ? P.goodDay(state.good.map((k) => L.plan.nouns[k])) : `${glyph(S.SIGNS[state.me])}<span class="unseen">${L.signs[state.me]}: </span>${P.yours[down]} ${P.ups[bright(down)]}`} <u>${P.planAhead}</u>`;
function holdRoom() {
  const box = $('said'), now = [$('headline').textContent, $('excuse').textContent];
  box.style.minHeight = '';
  const all = [P.ownIt, ...state.causes.filter((c) => !c.relief && c.conf > 0.06).map(verdict)];
  const tallest = Math.max(...all.map((v) => { say(v); return box.getBoundingClientRect().height; }));
  box.style.minHeight = `${Math.ceil(tallest)}px`;
  say(now); heldWidth = box.clientWidth;
  const sure = $('sure'), was = sure.textContent;
  sure.style.minHeight = '';
  const lines = [P.onEarth, ...state.causes.filter((c) => !c.relief && c.conf > 0.06).map((c) => `${word(c.conf)}. ${eases(c)}`)];
  const deepest = Math.max(...lines.map((l) => { sure.textContent = l; return sure.getBoundingClientRect().height; }));
  sure.style.minHeight = `${Math.ceil(deepest)}px`; sure.textContent = was;
  {
    const y = $('yours'), had = y.innerHTML;
    y.style.minHeight = '';
    const depth = Math.max(...P.yours.map((_, h) => { y.innerHTML = mine(h); return y.getBoundingClientRect().height; }));
    y.style.minHeight = `${Math.ceil(depth)}px`; y.innerHTML = had;
  }
  // On a phone the planets give up whatever height the words need, so it all still fits on one screen.
  const line = $('lineup');
  const feel = document.querySelector('.feel');
  line.style.height = feel.style.height = '';
  if (innerWidth <= 480) {
    const past = () => document.querySelector('.feelfoot').getBoundingClientRect().bottom + scrollY - innerHeight, over = past();
    if (over > 0) line.style.height = `${Math.max(Math.min(108, line.clientHeight), line.clientHeight - Math.ceil(over))}px`;
    if (over > 0 && past() > 0) feel.style.height = `${Math.max(206, feel.clientHeight - Math.ceil(past()))}px`; // then the radar does, while its labels still fit
  }
}

// The first screen. Everything on it follows from the day, what's going wrong and the face tapped.
function renderGlance() {
  const { guilty, earth } = rank(state.causes, [...state.wrong]), items = lineup(guilty, earth, isWeak(guilty[0]), $('lineup').clientHeight < 115 || innerWidth < 350 ? 3 : $('lineup').clientHeight < 145 ? 4 : innerWidth < 480 ? 5 : 6);
  const it = items.find((i) => i.name === state.picked) || items[0], c = it.cause;
  say(it.weak ? P.ownIt : verdict(c));
  $('sure').textContent = it.weak ? P.onEarth : `${word(c.conf)}. ${eases(c)}`;
  $('yours').innerHTML = mine(it.weak || state.me === null ? 0 : houseOf(c.at, state.me));
  document.title = it.weak ? P.brand : `${P.blame(c.culprit)} | ${P.brand}`;
  const x = c.text();
  state.excuse = it.weak ? P.clear : P.excuse(state.live ? null : F.dayLong(state.t), x.title, x.excuse, eases(c)) + (state.me === null ? '' : ` ${P.iAm(state.me)}`);
  dress(c, it.weak);
  drawLineup($('lineup'), items, it.name, S.moonAngle(state.t), state.look);
  drawRadar($('radar'), state.mood, state.usual, state.wrong);
  const latest = [...state.wrong].at(-1);
  $('claim').textContent = latest ? L.remedies[latest] : claim(state.mood);
  $('wrong-count').textContent = state.wrong.size; $('wrong-count').hidden = !state.wrong.size;
  for (const b of $('troubles').querySelectorAll('.chip')) b.setAttribute('aria-pressed', state.wrong.has(b.dataset.id));
  $('wrong-clear').disabled = !state.wrong.size;
  renderGuess();
  aimRays();
}

function renderLadder() {
  const { guilty, earth } = rank(state.causes, [...state.wrong]);
  const shown = state.showAll ? guilty : guilty.slice(0, RUNGS), rest = guilty.length - shown.length;
  $('ladder').innerHTML = shown.map(rung).join('')
    + (rest > 0 ? `<li class="climbmore"><button type="button" class="btn" id="more">${P.showMore(rest)}</button></li>` : '')
    + `<li class="rung earth" style="--c:${earth.toFixed(3)}"><button type="button" class="plank" aria-expanded="${state.open.has('earth')}" data-id="earth"><span class="fill"></span><span class="name">${P.earth[0]}</span></button><span class="medal">${glyph('Earth')}</span><div class="under"><p class="why">${P.earth[1]}</p><div class="more"><p>${P.earth[2]}</p></div></div></li>`;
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
  const now = Math.abs(next.t - t) < 0.5 * DAY || dn === 0;
  rows.push([P.fullMoon, now ? P.fullNow(F.rel(next.t, t)) : dn <= 2 ? P.fullSoon(dn) : dp <= 2 ? P.fullPast(dp) : P.fullNo(S.phase(t), dn, F.day(next.t))]);
  const on = (b) => state.ctx.retro.find((r) => r.body === b && r.start <= t && r.end > t), m = on('Mercury');
  rows.push([P.mercury, m ? P.mercuryYes(F.rel(m.end, t)) : P.mercuryNo(F.rel(S.nextRetrograde('Mercury', t).start, t))]);
  const others = S.PLANETS.slice(1).map(on).filter(Boolean);
  rows.push([P.others, others.length ? P.othersYes(others.map((r) => ({ body: r.body, until: F.rel(r.end, t) }))) : P.othersNo]);
  const e = S.eclipses(t - 14 * DAY, t + 400 * DAY), near = e.find((x) => Math.abs(x.t - t) < 14 * DAY), ahead = e.find((x) => x.t > t);
  rows.push([P.eclipse, near ? P.eclipseYes(near, F.rel(near.t, t)) : P.eclipseNo(F.rel(ahead.t, t))]);
  $('suspects').innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
}

// The background pattern spreads from the face being blamed. Read from its style, because the face may still be sliding there.
function aimRays() {
  const p = document.querySelector('.poster'), a = p.getBoundingClientRect(), l = $('lineup').getBoundingClientRect(), m = $('lineup').querySelector('[aria-pressed=true]');
  if (!m) return;
  const r = parseFloat(m.style.width) / 2;
  p.style.setProperty('--mx', `${l.left - a.left + parseFloat(m.style.left) + r}px`); p.style.setProperty('--my', `${l.top - a.top + parseFloat(m.style.top) + r}px`);
}

const sky = new Sky({ canvas: $('skycanvas'), planetsEl: $('planets'), centreEl: $('centre'), slider: $('skytime'), playBtn: $('play'), dateEl: $('skydate'), caption: $('skycaption'), zin: $('zin'), zout: $('zout') });

const iso = (t) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const LO = new Date(S.MIN_YEAR + 1, 0, 1).getTime(), HI = new Date(S.MAX_YEAR - 2, 11, 31, 12).getTime();
const weather = new Weather({ $, limits: [LO, HI], onPick: (t) => { go(t); scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } });

let job = 0;
function render() {
  const t = state.t;
  state.ctx = makeContext(t - 5 * DAY, t + 5 * DAY); // enough for the first screen, so it appears first
  $('date').value = iso(t); $('datetext').textContent = F.cap(F.day(t)); $('now').style.visibility = state.live ? 'hidden' : ''; // keeps its space, so the header never reflows
  state.causes = causesAt(t, state.ctx, { detail: true, me: state.me });
  state.mood = mood(t, state.ctx, state.me);
  state.good = suits(readDay(midnight(t), state.ctx, state.me)).good;
  holdRoom(); renderGlance(); renderLadder(); renderSuspects();
  const mine = ++job;
  setTimeout(() => {
    if (mine !== job) return;
    const ctx = makeContext(t - 183 * DAY, t + 366 * DAY);
    const year = forecast(t - 182 * DAY, t + 182 * DAY, 4, ctx, state.me); // the average day, for the radar
    state.usual = state.mood.map((_, i) => year.reduce((a, d) => a + d.v[i], 0) / year.length);
    drawRadar($('radar'), state.mood, state.usual, state.wrong);
    weather.set(t, ctx, state.me); sky.set(t);
  }, 30);
}

const forced = new URLSearchParams(location.search).get('lang'); // keep a shared ?lang= in the address
const address = (lang = forced) => { const q = new URLSearchParams({ ...(state.live ? {} : { day: iso(state.t) }), ...(lang ? { lang } : {}) }).toString(); return location.pathname + (q && `?${q}`); };
function go(t, live = false) {
  state.t = Math.max(LO, Math.min(HI, t)); state.live = live || iso(t) === iso(Date.now());
  if (state.live) state.t = Date.now();
  state.showAll = false; state.picked = null; state.open.clear();
  history.replaceState(null, '', address());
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
$('wrong-open').onclick = () => { scrollTo(0, 0); state.reply = null; renderGuess(); panel.showModal(); };
$('wrong-close').onclick = () => panel.close();
panel.onclick = (e) => { if (e.target === panel) panel.close(); };
const plan = $('plan'), planner = new Planner($('plan-body'));
$('yours').onclick = () => { planner.open(state.me); plan.showModal(); plan.scrollTop = 0; };
$('plan-close').onclick = () => plan.close();
plan.onclick = (e) => { if (e.target === plan) plan.close(); };

// Their sign: picked from the twelve, or guessed from what's going wrong.
const signs = $('signs');
$('zodiac').innerHTML = STARTS.map(([m, d], i) => {
  const [m2, d2] = STARTS[(i + 1) % 12];
  return `<button type="button" data-sign="${i}">${glyph(S.SIGNS[i])}<strong>${L.signs[i]}</strong><span>${L.weather.span(F.dayMonth(new Date(2026, m - 1, d, 12)), F.dayMonth(new Date(2026, m2 - 1, d2 - 1, 12)))}</span></button>`;
}).join('');
function showSign() {
  const { me } = state;
  $('sign-icon').innerHTML = me === null ? '' : glyph(S.SIGNS[me]); $('sign-name').textContent = me === null ? P.yourSign : L.signs[me];
  $('sign-open').classList.toggle('known', me !== null);
  for (const b of $('zodiac').children) b.setAttribute('aria-pressed', +b.dataset.sign === me);
  $('signs-none').disabled = me === null;
}
function setSign(me) {
  // How the last guess turned out, for the strip in the panel.
  state.reply = me === null || state.guessed === null ? null : me === state.guessed ? 'right' : 'wrong';
  state.me = me; state.picked = state.guessed = null;
  try { if (me === null) localStorage.removeItem('sign'); else localStorage.setItem('sign', me); } catch { /* not remembered, still applied */ }
  showSign(); render();
}
// The strip keeps its height whatever it says, so the panel never jumps.
function renderGuess() {
  const ready = state.me === null && state.wrong.size > 1;
  state.guessed = ready ? guessSign(state.t, state.ctx, [...state.wrong]) : state.me === null ? null : state.guessed;
  const s = state.me ?? state.guessed;
  $('guess-icon').innerHTML = s === null ? '?' : glyph(S.SIGNS[s]);
  $('guess-text').textContent = ready ? P.guess(s) : state.me === null ? P.guessHint : state.reply === 'right' ? P.guessRight(s) : state.reply === 'wrong' ? P.guessWrong(s) : P.guessKnown(s);
  $('guess-buttons').style.visibility = ready ? '' : 'hidden';
}
const askSign = () => { signs.showModal(); signs.scrollTop = 0; };
$('sign-open').onclick = askSign; $('guess-no').onclick = askSign;
$('guess-yes').onclick = () => { setSign(state.guessed); $('wrong-close').focus(); };
$('zodiac').onclick = (e) => { const b = e.target.closest('button'); if (b) { setSign(+b.dataset.sign); signs.close(); if (panel.open) $('wrong-close').focus(); } };
$('signs-none').onclick = () => { setSign(null); signs.close(); };
$('signs-close').onclick = () => signs.close();
signs.onclick = (e) => { if (e.target === signs) signs.close(); };
showSign();

const showLook = () => { for (const b of $('look').children) b.setAttribute('aria-pressed', b.dataset.look === state.look); };
$('look').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return;
  state.look = b.dataset.look; showLook(); renderGlance();
  try { localStorage.setItem('look', b.dataset.look); } catch { /* not remembered, still applied */ }
};
showLook();
$('lineup').onclick = (e) => { const b = e.target.closest('.mug'); if (b) { state.picked = b.dataset.name; renderGlance(); } };
$('copy').onclick = async () => {
  const b = $('copy');
  b.style.minWidth = `${b.offsetWidth}px`; // so “Copied” doesn't pull the next button over
  try { await navigator.clipboard.writeText(state.excuse); b.textContent = P.copied; } catch { prompt(P.copyPrompt, state.excuse); }
  setTimeout(() => { b.textContent = P.copy; }, 1800);
};
// A choice of language is remembered, and beats the browser's.
for (const b of $('langs').children) {
  b.setAttribute('aria-pressed', document.documentElement.lang === b.lang);
  b.onclick = () => {
    let kept = false;
    try { localStorage.setItem('lang', b.dataset.lang); kept = true; } catch { /* put it in the address instead */ }
    location.replace(address(kept ? null : b.dataset.lang));
  };
}

// Remember roughly where we are (to about 10 km, in this browser only) so the splash matches the light outside.
const keepPlace = (p) => { try { localStorage.setItem('place', JSON.stringify({ lat: +p.lat.toFixed(1), lon: +p.lon.toFixed(1) })); } catch { /* the splash will guess */ } };
// Freshen it if location is already allowed. This never asks.
navigator.permissions?.query({ name: 'geolocation' }).then((r) => {
  if (r.state === 'granted') navigator.geolocation.getCurrentPosition((p) => keepPlace({ lat: p.coords.latitude, lon: p.coords.longitude }), () => {});
}).catch(() => {});

const dlg = $('chart'), showChart = () => renderChart($('chart-body'), state.t, state.ctx, state.place, state.me, (p) => { state.place = p; keepPlace(p); showChart(); });
document.querySelector('[data-open-chart]').onclick = () => { showChart(); dlg.showModal(); dlg.scrollTop = 0; };
$('chart-close').onclick = () => dlg.close();
dlg.onclick = (e) => { if (e.target === dlg) dlg.close(); };

const refit = () => { holdRoom(); renderGlance(); };
new ResizeObserver(() => requestAnimationFrame(() => { if ($('said').clientWidth !== heldWidth) holdRoom(); renderGlance(); })).observe(document.querySelector('.glance'));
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

// Keeps a copy on the device, so the home-screen app opens without a signal.
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* works online only */ }));
