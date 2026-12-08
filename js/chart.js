// The full chart: wheel, placements, aspects, with the proper vocabulary.
import * as S from './astro.js';
import { BODY, SIGN, dignity, houseOf } from './lore.js';
import { L } from './i18n.js';
import { GLYPH, glyph } from './glyphs.js';
import { ladder } from './causes.js';
import * as F from './fmt.js';
const { SIGNS, ALL_BODIES } = S, C = L.chart, rad = Math.PI / 180;
const TINT = { fire: '#f27397', earth: '#9cc9a3', air: '#ffd76b', water: '#8cc5c9' };
const deg = (l) => { const d = S.dms(l); return `${d.deg}°${String(d.min).padStart(2, '0')}′ ${L.signs[d.sign]}`; };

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
    o.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${x.asp.hard ? '#c4144f' : '#0a5c5f'}" stroke-width="${(0.8 + 2.6 * x.closeness).toFixed(1)}" ${x.asp.hard ? '' : 'stroke-dasharray="7 5"'}><title>${C.aspect(x.a, x.asp.angle, x.b)}</title></line>`);
  }
  if (houses) {
    const first = S.signOf(houses.asc);
    for (let h = 0; h < 12; h++) { const [x, y] = pt((first + h) * 30 + 15, 164); o.push(`<text x="${x}" y="${+y + 4}" text-anchor="middle" opacity=".7">${h + 1}</text>`); }
    for (const [l, n] of [houses.asc, houses.asc + 180, houses.mc, houses.mc + 180].map((l, i) => [l, C.angles[i]])) { const [a, b] = pt(l, 150), [c, d] = pt(l, 292), [e, f] = pt(l, 306); o.push(`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#3b0a1e" stroke-width="2.5"/><text x="${e}" y="${+f + 4}" text-anchor="middle">${n}</text>`); }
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
  return `<svg class="wheel" viewBox="-322 -314 644 628" role="img" aria-label="${C.wheel}">${o.join('')}</svg>`;
}

export function renderChart(el, t, ctx, place, me, onLocate) {
  const { guilty, relief } = ladder(t, ctx, me), houses = place ? S.ascendant(t, place.lat, place.lon) : null;
  const rows = ALL_BODIES.map((b) => {
    const l = S.lon(b, t), s = S.signOf(l), v = S.speed(b, t), point = b === 'North Node' || b === 'Lilith';
    return { b, l, s, v, rx: v < 0 && !point, dec: S.declination(b, t), dig: dignity(b, s), point, house: houses ? ((s - S.signOf(houses.asc) + 12) % 12) + 1 : null };
  });
  const count = (f) => { const m = {}; rows.slice(0, 10).forEach((r) => { m[f(r)] = (m[f(r)] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const el0 = count((r) => SIGN[r.s].el), mode = count((r) => SIGN[r.s].mode), missing = ['fire', 'earth', 'air', 'water'].filter((e) => !el0.some(([n]) => n === e));
  const rx = rows.filter((r) => r.rx), v = S.voidOfCourse(t), top = guilty.slice(0, 3).map((c) => c.text());
  const sun = rows[0], moon = rows[1];
  const asps = S.aspectsAt(t, [...S.TEN, 'Chiron']).sort((a, b) => b.closeness - a.closeness);
  const asText = (x) => { const c = [...guilty, ...relief].find((g) => g.id === `asp${x.a}${x.b}`); return c ? `${c.text().excuse} ${c.text().people}` : x.b === 'Chiron' ? C.chiron(x.a, x.asp.hard) : x.a === 'Sun' && x.b === 'Moon' ? C.isPhase(S.phase(t)) : C.background; };
  const orb = (x) => `${Math.floor(x.orb)}°${String(Math.floor((x.orb % 1) * 60)).padStart(2, '0')}′`;

  el.innerHTML = `<p>${C.intro(F.cap(F.full(t)))}</p>
  ${wheel(t, place)}
  <p class="legend"><span class="key" style="color:#c4144f"></span><span>${C.hard}</span><span class="key" style="color:#0a5c5f;border-top-style:dashed"></span><span>${C.easy}</span></p>
  ${houses ? `<p>${C.rising(S.signOf(houses.asc), deg(houses.asc), deg(houses.mc))}</p>` : `<p><button type="button" class="btn" id="locate">${C.locate}</button></p><p id="locmsg" role="status">${C.stays}</p>`}

  <section><h3>${C.reading}</h3>
    <p>${C.sunMoon(sun.s, moon.s, S.phase(t), Math.round(S.moonLit(t) * 100))}</p>
    <p>${top.map((c) => `<strong>${c.title}.</strong> ${c.people}`).join('</p><p>')}</p>
    <p>${C.balance(el0[0][0], el0[0][1], missing, mode[0][0])}</p>
    <p>${C.retro(rx.map((r) => r.b))} ${v.active ? C.voidNow(F.rel(v.end, t)) : C.voidNext(F.rel(v.start, t), F.time(v.start), F.day(v.end), F.time(v.end))}</p>
    ${relief.length ? `<p><strong>${C.helping}</strong> ${relief[0].text().title}. ${relief[0].text().excuse}</p>` : ''}
  </section>

  ${me === null ? '' : `<section><h3>${C.yours(me)}</h3><p>${C.yoursIntro(me)}</p>${rows.slice(0, 10).map((r) => `<div class="place"><span class="coin" style="background:${BODY[r.b].color}">${glyph(r.b)}</span><div><strong>${F.cap(L.houses[houseOf(r.s, me) - 1])}</strong><br>${C.inSign(r.b, r.s)}${r.rx ? `, ${C.retrograde}` : ''}</div></div>`).join('')}</section>`}

  <section><h3>${C.placements}</h3>${rows.map((r) => `<div class="place"><span class="coin" style="background:${BODY[r.b].color}">${glyph(r.b)}</span><div><strong>${C.inSign(r.b, r.s)}</strong>${r.rx ? ` <span class="tagrx">${C.retrograde}</span>` : ''}${r.house ? C.house(r.house) : ''}<br>${C.placement(r.b, r.s, r.house, r.dig)}</div></div>`).join('')}</section>

  <section><h3>${C.aspects}</h3>${asps.map((x) => `<div class="place"><span class="coin" style="background:${x.asp.hard ? '#f27397' : '#8cc5c9'}">${glyph(x.b)}</span><div><strong>${C.aspect(x.a, x.asp.angle, x.b)}</strong>${C.orb(orb(x), S.applying(x, t))}<br>${asText(x)}</div></div>`).join('')}</section>

  <section><h3>${C.positions}</h3><div class="scroll"><table><thead><tr>${C.columns.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>
  ${rows.map((r) => `<tr><th scope="row">${BODY[r.b].name}</th><td>${deg(r.l)}${r.rx ? ' <span class="tagrx">R</span>' : ''}</td><td>${F.num(S.position(r.b, t).lat, 2)}°</td><td>${F.num(r.dec, 2)}°</td><td>${F.num(r.v, 3)}°</td></tr>`).join('')}</tbody></table></div><p>${C.mean}</p></section>`;

  const b = el.querySelector('#locate');
  if (b) b.onclick = () => {
    const msg = el.querySelector('#locmsg'); msg.textContent = C.asking;
    if (!navigator.geolocation) { msg.textContent = C.noLocation; return; }
    navigator.geolocation.getCurrentPosition((p) => onLocate({ lat: p.coords.latitude, lon: p.coords.longitude }), () => { msg.textContent = C.refused; });
  };
}
