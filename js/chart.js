// The full chart: wheel, placements, aspects, with the proper vocabulary.
import * as S from './astro.js';
import { BODY, SIGN, HOUSES, dignity } from './lore.js';
import { GLYPH, glyph } from './glyphs.js';
import { ladder, The } from './causes.js';
import * as F from './fmt.js';
const { SIGNS, ALL_BODIES } = S, rad = Math.PI / 180;
const TINT = { fire: '#f27397', earth: '#9cc9a3', air: '#ffd76b', water: '#8cc5c9' };
const deg = (l) => { const d = S.dms(l); return `${d.deg}°${String(d.min).padStart(2, '0')}′ ${d.sign}`; };

function wheel(t, place) {
  const houses = place ? S.ascendant(t, place.lat, place.lon) : null;
  const left = houses ? houses.asc : 0; // what sits at nine o'clock
  const pt = (l, r) => { const a = (180 + l - left) * rad; return [(r * Math.cos(a)).toFixed(2), (-r * Math.sin(a)).toFixed(2)]; };
  const o = [], G = (name, l, r, s) => { const [x, y] = pt(l, r); o.push(`<path class="g" d="${GLYPH[name]}" transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 24})"/>`); };
  for (let i = 0; i < 12; i++) {
    const a = i * 30, b = a + 30, [x1, y1] = pt(a, 290), [x2, y2] = pt(b, 290), [x3, y3] = pt(b, 246), [x4, y4] = pt(a, 246);
    o.push(`<path d="M${x1} ${y1}A290 290 0 0 0 ${x2} ${y2}L${x3} ${y3}A246 246 0 0 1 ${x4} ${y4}Z" fill="${TINT[SIGN[i].el]}" stroke="#3b0a1e" stroke-width="1.5"/>`);
    G(SIGNS[i], a + 15, 268, 27);
  }
  for (let d = 0; d < 360; d += 5) { const [a, b] = pt(d, 246), [c, e] = pt(d, d % 10 ? 241 : 236); o.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${e}" stroke="#3b0a1e"/>`); }
  o.push('<circle r="150" fill="#fff6d8" stroke="#3b0a1e" stroke-width="1.5"/>');
  for (const x of S.aspectsAt(t)) {
    if (x.asp.angle === 0) continue;
    const [a, b] = pt(S.lon(x.a, t), 150), [c, d] = pt(S.lon(x.b, t), 150);
    o.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${x.asp.hard ? '#c4144f' : '#0a5c5f'}" stroke-width="${(0.8 + 2.6 * x.closeness).toFixed(1)}" ${x.asp.hard ? '' : 'stroke-dasharray="7 5"'}><title>${x.a} ${x.asp.verb} ${x.b}</title></line>`);
  }
  if (houses) {
    const first = S.signOf(houses.asc);
    for (let h = 0; h < 12; h++) { const [x, y] = pt((first + h) * 30 + 15, 164); o.push(`<text x="${x}" y="${+y + 4}" text-anchor="middle" opacity=".7">${h + 1}</text>`); }
    for (const [l, n] of [[houses.asc, 'ASC'], [houses.asc + 180, 'DSC'], [houses.mc, 'MC'], [houses.mc + 180, 'IC']]) { const [a, b] = pt(l, 150), [c, d] = pt(l, 292), [e, f] = pt(l, 306); o.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#3b0a1e" stroke-width="2.5"/><text x="${e}" y="${+f + 4}" text-anchor="middle">${n}</text>`); }
  }
  // planets, nudged apart where they bunch up; the tick marks the true degree
  const ps = ALL_BODIES.map((b) => ({ b, l: S.lon(b, t) })).sort((a, b) => a.l - b.l); ps.forEach((p) => { p.s = p.l; });
  for (let n = 0; n < 300; n++) { let moved = false; ps.forEach((p, i) => { const q = ps[(i + 1) % ps.length], gap = S.wrap(q.s - p.s); if (gap < 8.6) { const m = (8.6 - gap) / 2 + 0.01; p.s -= m; q.s += m; moved = true; } }); if (!moved) break; }
  for (const { b, l, s } of ps) {
    const [a, c] = pt(l, 246), [d, e] = pt(l, 234), [f, h] = pt(s, 226), [tx, ty] = pt(s, 184);
    o.push(`<path d="M${a} ${c}L${d} ${e}L${f} ${h}" fill="none" stroke="#c4144f" stroke-width="2"/>`);
    G(b, s, 210, 25);
    const rx = !['Sun', 'Moon', 'North Node', 'Lilith'].includes(b) && S.speed(b, t) < 0;
    o.push(`<text x="${tx}" y="${+ty + 4}" text-anchor="middle">${S.dms(l).deg}°${rx ? '<tspan class="wrx" fill="#c4144f" font-weight="700">R</tspan>' : ''}</text>`);
  }
  return `<svg class="wheel" viewBox="-322 -314 644 628" role="img" aria-label="Zodiac wheel. Every position is listed below.">${o.join('')}</svg>`;
}

export function renderChart(el, t, ctx, place, onLocate) {
  const { guilty, relief } = ladder(t, ctx), houses = place ? S.ascendant(t, place.lat, place.lon) : null;
  const rows = ALL_BODIES.map((b) => {
    const l = S.lon(b, t), s = S.signOf(l), v = S.speed(b, t), point = b === 'North Node' || b === 'Lilith';
    return { b, l, s, v, rx: v < 0 && !point, dec: S.declination(b, t), dig: dignity(b, s), point, house: houses ? ((s - S.signOf(houses.asc) + 12) % 12) + 1 : null };
  });
  const count = (f) => { const m = {}; rows.slice(0, 10).forEach((r) => { m[f(r)] = (m[f(r)] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const el0 = count((r) => SIGN[r.s].el), mode = count((r) => SIGN[r.s].mode), missing = ['fire', 'earth', 'air', 'water'].filter((e) => !el0.some(([n]) => n === e));
  const EL = { fire: 'impulsive and loud', earth: 'practical and slow to budge', air: 'talkative and hard to pin down', water: 'emotional and easily soaked' };
  const MO = { cardinal: 'starting things', fixed: 'refusing to move', mutable: 'changing their minds' };
  const LACK = { fire: 'motivation', earth: 'common sense', air: 'perspective', water: 'sympathy' };
  const rx = rows.filter((r) => r.rx), v = S.voidOfCourse(t), top = guilty.slice(0, 3).map((c) => c.text());
  const sun = rows[0], moon = rows[1];
  const asps = S.aspectsAt(t, [...S.TEN, 'Chiron']).sort((a, b) => b.closeness - a.closeness);
  const asText = (x) => { const c = [...guilty, ...relief].find((g) => g.id === `asp${x.a}${x.b}`); return c ? `${c.text().excuse} ${c.text().people}` : x.b === 'Chiron' ? (x.asp.hard ? `${F.cap(BODY[x.a].rules)} press on old wounds.` : `${F.cap(BODY[x.a].rules)} help old wounds close.`) : x.a === 'Sun' && x.b === 'Moon' ? `This is the Moon’s phase: ${S.phaseName(t)}.` : 'A background influence.'; };

  el.innerHTML = `<p>${F.full(t)}. Tropical zodiac, seen from the centre of the Earth.</p>
  ${wheel(t, place)}
  <p class="legend"><span class="key" style="color:#c4144f"></span><span>Hard aspects</span><span class="key" style="color:#0a5c5f;border-top-style:dashed"></span><span>Easy aspects</span></p>
  ${houses ? `<p><strong>${S.dms(houses.asc).sign} is rising</strong> at ${deg(houses.asc)}, with the Midheaven at ${deg(houses.mc)}. Houses are whole sign. First impressions right now are ${SIGN[S.signOf(houses.asc)].way}.</p>` : '<p><button type="button" class="btn" id="locate">Use my location for rising sign and houses</button></p><p id="locmsg" role="status">Your location stays in this browser.</p>'}

  <section><h3>The reading</h3>
    <p>The Sun is in ${SIGNS[sun.s]}, so the season as a whole is ${SIGN[sun.s].way}. The Moon is in ${SIGNS[moon.s]}, a ${S.phaseName(t)}, ${Math.round(S.moonLit(t) * 100)}% lit. ${SIGN[moon.s].moon}</p>
    <p>${top.map((c) => `<strong>${c.title}.</strong> ${c.people}`).join('</p><p>')}</p>
    <p>${F.cap(el0[0][0])} leads with ${el0[0][1]} of the ten planets, which makes people ${EL[el0[0][0]]}. ${missing.length ? `There’s no ${F.list(missing)} at all, so ${F.list(missing.map((m) => LACK[m]))} may be in short supply. ` : ''}The dominant mode is ${mode[0][0]}, so people are ${MO[mode[0][0]]}.</p>
    <p>${rx.length ? `${F.list(rx.map((r) => r.b))} ${rx.length > 1 ? 'are' : 'is'} retrograde, which turns ${rx.length > 1 ? 'their' : 'its'} business inward and backward: ${F.list(rx.slice(0, 3).map((r) => BODY[r.b].noun))} ${rx.length > 1 ? 'are' : 'is'} up for review.` : 'Nothing is retrograde. That excuse isn’t available.'} ${v.active ? `The Moon is void of course until ${F.rel(v.end, t)}.` : `The Moon next goes void of course ${F.rel(v.start, t)}, ${F.time(v.start)} to ${F.day(v.end)}, ${F.time(v.end)}.`}</p>
    ${relief.length ? `<p><strong>What’s helping:</strong> ${relief[0].text().title}. ${relief[0].text().excuse}</p>` : ''}
  </section>

  <section><h3>Placements</h3>${rows.map((r) => `<div class="place"><span class="coin" style="background:${BODY[r.b].color}">${glyph(r.b)}</span><div><strong>${r.b} in ${SIGNS[r.s]}</strong>${r.rx ? ' <span class="tagrx">retrograde</span>' : ''}${r.house ? `, house ${r.house}` : ''}<br>${BODY[r.b].feel} ${SIGN[r.s].way}. ${The(r.b)} rules ${BODY[r.b].rules}${r.house ? `, and it’s in the house of ${HOUSES[r.house - 1]}` : ''}.${r.dig ? ` ${The(r.b)} is in ${r.dig[0] === 'exalted' ? 'exaltation' : r.dig[0]} here: ${r.dig[1]}.` : ''}</div></div>`).join('')}</section>

  <section><h3>Aspects</h3>${asps.map((x) => `<div class="place"><span class="coin" style="background:${x.asp.hard ? '#f27397' : '#8cc5c9'}">${glyph(x.b)}</span><div><strong>${x.a} ${x.asp.verb} ${x.b}</strong>, orb ${Math.floor(x.orb)}°${String(Math.floor((x.orb % 1) * 60)).padStart(2, '0')}′, ${S.applying(x, t) ? 'applying' : 'separating'}<br>${asText(x)}</div></div>`).join('')}</section>

  <section><h3>Exact positions</h3><div class="scroll"><table><thead><tr><th scope="col">Body</th><th scope="col">Longitude</th><th scope="col">Latitude</th><th scope="col">Declination</th><th scope="col">Daily motion</th></tr></thead><tbody>
  ${rows.map((r) => `<tr><th scope="row">${r.b}</th><td>${deg(r.l)}${r.rx ? ' <span class="tagrx">R</span>' : ''}</td><td>${S.position(r.b, t).lat.toFixed(2)}°</td><td>${r.dec.toFixed(2)}°</td><td>${r.v.toFixed(3)}°</td></tr>`).join('')}</tbody></table></div><p>North Node and Lilith are the mean points.</p></section>`;

  const b = el.querySelector('#locate');
  if (b) b.onclick = () => {
    const msg = el.querySelector('#locmsg'); msg.textContent = 'Asking your browser for a location…';
    if (!navigator.geolocation) { msg.textContent = 'This browser can’t share a location, so there are no houses.'; return; }
    navigator.geolocation.getCurrentPosition((p) => onLocate({ lat: p.coords.latitude, lon: p.coords.longitude }), () => { msg.textContent = 'No location was shared. Allow location for this site in your browser settings, then try again.'; });
  };
}
