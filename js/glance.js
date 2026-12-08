// The first screen: the suspects' faces, sized by how much to blame them, and the tappable radar.
import { MOODS, BODY } from './lore.js';
import { GLYPH, moonShade } from './glyphs.js';
import { face } from './faces.js';
import { themeFor } from './themes.js';

// One face per suspect, most guilty first. A pair such as Mars and Uranus is filed under whichever is still free.
export function lineup(guilty, earth, weak, max = 6) {
  const used = new Set(), out = [];
  const nameOf = (c) => themeFor(c, false, 0).name;
  if (weak) out.push({ name: 'Earth', label: 'You', conf: earth, cause: guilty[0], weak: true });
  for (const c of guilty) {
    if (out.length >= max || c.conf < 0.1) break;
    let cause = c, name = nameOf(c);
    if (used.has(name) && c.body2 && !used.has(c.body2)) {
      name = c.body2;
      cause = { ...c, body: c.body2, body2: c.body, culprit: c.culprit.split(' and ').reverse().join(' and ') };
    }
    if (used.has(name)) continue;
    used.add(name);
    out.push({ name, label: { Retro: 'Retrogrades' }[name] || name, conf: c.conf, cause, weak: false });
  }
  return out;
}

// Pack circles into a w by h box: each goes wherever keeps the cluster closest to the box's shape.
// Try many orders and keep the one with the biggest faces and the fewest colliding name tags.
function pack(radii, tags, w, h) {
  const box = (cs) => { let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity; for (const c of cs) { l = Math.min(l, c.x - c.r); r = Math.max(r, c.x + c.r); t = Math.min(t, c.y - c.r); b = Math.max(b, c.y + c.r); } return { l, r, t, b }; };
  const build = (order) => {
    const placed = [{ i: order[0], x: 0, y: 0, r: radii[order[0]] }];
    for (const i of order.slice(1)) {
      const r = radii[i]; let best = null, score = Infinity;
      for (const p of placed) for (let d = 0; d < 360; d += 10) {
        const a = (d * Math.PI) / 180, c = { i, x: p.x + (p.r + r) * Math.cos(a), y: p.y + (p.r + r) * Math.sin(a), r };
        if (placed.some((q) => q !== p && Math.hypot(q.x - c.x, q.y - c.y) < q.r + r - 1e-6)) continue;
        const b = box([...placed, c]), s = Math.max((b.r - b.l) / w, (b.b - b.t) / h) + 0.02 * Math.hypot(c.x / w, c.y / h);
        if (s < score) { score = s; best = c; }
      }
      placed.push(best);
    }
    const b = box(placed), k = Math.min(w / (b.r - b.l), h / (b.b - b.t)), out = [];
    for (const c of placed) out[c.i] = { x: w / 2 + (c.x - (b.l + b.r) / 2) * k, y: h / 2 + (c.y - (b.t + b.b) / 2) * k, r: c.r * k };
    // If the box is wider than the cluster, spread the faces sideways so the tags have room.
    const reach = Math.max(...out.map((c) => Math.abs(c.x - w / 2))), edge = Math.min(...out.map((c) => (w / 2 - Math.max(c.r, 40)) / (Math.abs(c.x - w / 2) || 1)));
    if (reach > 1 && edge > 1) for (const c of out) c.x = w / 2 + (c.x - w / 2) * Math.min(edge, w < 480 ? 3 : 1.25);
    // Hang each tag below its face, or above if that's where it fits, nudged to stay in the box.
    let clashes = 0;
    const rects = [], PAD = 3, H = 24;
    out.forEach((c, i) => {
      const half = tags[i] / 2, x = Math.max(half - 6, Math.min(w + 6 - half, c.x));
      const cost = (y) => {
        let n = 0;
        for (const q of rects) if (Math.abs(q.y - y) < H && Math.abs(q.x - x) < half + q.half + PAD) n += 1;
        for (const o of out) if (o !== c && Math.hypot(o.x - Math.max(x - half, Math.min(x + half, o.x)), o.y - y) < o.r * 0.6) n += 0.4; // covering someone's face
        return n;
      };
      const below = c.y + c.r - 5, above = c.y - c.r + 5, up = cost(above) < cost(below), y = up ? above : below;
      clashes += cost(y); rects.push({ x, y, half });
      c.tagX = x - (c.x - c.r); c.tagY = y - (c.y - c.r);
    });
    return { out, score: k * Math.pow(0.7, clashes) };
  };
  let best = null, order = radii.map((_, i) => i), seed = 7;
  for (let n = 0; n < 60; n++) {
    const r = build(order);
    if (!best || r.score > best.score) best = r;
    order = [...order]; // a repeatable shuffle, so the same day always looks the same
    for (let i = order.length - 1; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  }
  return best.out;
}

// The plain alternative to a face: the traditional symbol on a coin.
export function symbol(name, body) {
  const dark = name === 'Eclipse', fill = dark ? '#12060b' : { Retro: '#f27397', Earth: '#9cc9a3' }[name] || BODY[name].color, ink = dark ? '#ffe9a8' : '#3b0a1e';
  return `<svg viewBox="-118 -118 236 236" aria-hidden="true"><circle r="108" fill="${fill}" stroke="${dark ? '#f5a03c' : ink}" stroke-width="${dark ? 9 : 4}"/><circle r="94" fill="none" stroke="${ink}" stroke-width="1.5" stroke-opacity=".5"/>
    <path d="${GLYPH[dark ? body : name]}" transform="translate(-62 -62) scale(5.17)" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

// The real thing: a NASA photo, with the symbol glowing over it. The Moon wears its actual phase.
function photo(name, body, angle) {
  const file = name === 'Eclipse' ? `eclipse-${body.toLowerCase()}` : name.toLowerCase(), r = name === 'Saturn' ? 160 : 118, d = GLYPH[name === 'Eclipse' ? body : name], s = moonShade(angle, 99.5);
  return `<svg class="photo" viewBox="-118 -118 236 236" aria-hidden="true"><image href="img/${file}.webp" x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}"/>${name === 'Moon' ? `<path d="${s.d}" transform="${s.flip}" fill="#02090d" fill-opacity=".78"/>` : ''}
    <g class="sigil" transform="translate(-54 -54) scale(4.5)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d}" stroke="#1a0620" stroke-opacity=".22" stroke-width="5"/><path d="${d}" stroke="#1a0620" stroke-opacity=".5" stroke-width="3"/><path d="${d}" stroke="#fff1c4" stroke-width="1.4"/></g></svg>`;
}

// A suspect's picture in whichever look is chosen: faces, symbols or photos.
export function portrait(look, cause, weak, angle) {
  const theme = themeFor({ ...cause, body2: null }, weak, 0);
  return look === 'symbols' ? symbol(theme.name, cause.body) : look === 'photos' ? photo(theme.name, cause.body, angle) : face(theme, cause, angle);
}

// Size falls off faster than the percentage, so the prime suspect is obvious at a glance.
const bulk = (conf, top) => Math.max(0.36, (conf / top) ** 1.6);

// Faces are kept between updates, so they grow, shrink and slide instead of blinking.
export function drawLineup(el, items, picked, moonAngle, style) {
  const w = el.clientWidth, perLetter = w < 360 ? 6.2 : w < 480 ? 6.8 : 7.8;
  const spots = pack(items.map((i) => bulk(i.conf, items[0].conf)), items.map((i) => i.label.length * perLetter + 16), w, el.clientHeight - 16);
  const old = new Map([...el.children].map((n) => [n.dataset.name, n]));
  items.forEach((it, i) => {
    let b = old.get(it.name); old.delete(it.name);
    const look = `${style}${it.name}${it.cause.body}${Math.round(moonAngle)}`;
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'mug'; b.dataset.name = it.name; b.innerHTML = '<span class="pic"></span><span class="tag"></span>'; }
    if (b.dataset.look !== look) { b.dataset.look = look; b.firstChild.innerHTML = portrait(style, it.cause, it.weak, moonAngle); }
    b.lastChild.innerHTML = it.label;
    b.setAttribute('aria-pressed', it.name === picked);
    const s = spots[i];
    b.style.cssText = `left:${(s.x - s.r).toFixed(1)}px;top:${(s.y - s.r + 8).toFixed(1)}px;width:${(2 * s.r).toFixed(1)}px;height:${(2 * s.r).toFixed(1)}px`;
    b.lastChild.style.cssText = `left:${s.tagX.toFixed(1)}px;top:${s.tagY.toFixed(1)}px`;
    if (!b.isConnected) el.append(b);
  });
  for (const n of old.values()) n.remove();
}

// One sentence for the whole radar.
export function claim(v) {
  const top = (group) => MOODS.map((m, i) => ({ ...m, v: v[i] })).filter((m) => m.group === group).sort((a, b) => b.v - a.v)[0];
  const p = top('people'), f = top('fate');
  return `People are ${p.v < 30 ? 'mostly fine' : p.claim}, and ${f.v < 30 ? 'fate is minding its own business' : f.claim}.`;
}

export function drawRadar(el, v, usual, chosen) {
  const w = el.clientWidth, h = el.clientHeight, n = v.length, small = w < 480, cx = w / 2, cy = h / 2;
  const high = v.map((x, i) => [x, i]).sort((a, b) => b[0] - a[0]).slice(0, 3).map((x) => x[1]);
  if (!el.firstElementChild) el.innerHTML = `<div class="plot"></div>${MOODS.map((m) => `<button type="button" class="spike" data-k="${m.key}"></button>`).join('')}`;
  const plot = el.firstElementChild, labels = [...el.querySelectorAll('.spike')];
  MOODS.forEach((m, i) => {
    const b = labels[i];
    b.textContent = m.name;
    b.classList.toggle('high', high.includes(i));
    b.setAttribute('aria-pressed', chosen.has(m.key));
    b.setAttribute('aria-label', `${m.name}, ${Math.round(v[i])} out of 100${usual ? `, usually ${Math.round(usual[i])}` : ''}`);
  });
  // As big as the box allows once every label has its room.
  const angle = (i) => ((i + 0.5) / n) * 2 * Math.PI, gap = small ? 2 : 8;
  const R = Math.max(30, Math.min(h / 2 - (small ? 20 : 30), ...labels.map((b, i) => (w / 2 - b.offsetWidth) / Math.abs(Math.sin(angle(i))) - gap)));
  const at = (i, r) => [cx + r * Math.sin(angle(i)), cy - r * Math.cos(angle(i))];
  const poly = (f) => v.map((x, i) => at(i, f(x)).map((q) => q.toFixed(1)).join(',')).join(' ');
  plot.innerHTML = `<svg width="${w}" height="${h}" aria-hidden="true"><polygon class="plate" points="${poly(() => R)}"/>
    ${[0.33, 0.66].map((k) => `<polygon class="ring" points="${poly(() => R * k)}"/>`).join('')}${v.map((_, i) => { const [x, y] = at(i, R); return `<line class="ring" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; }).join('')}
    <polygon class="shape" points="${poly((x) => (x / 100) * R)}"/>${usual ? `<polygon class="usual" points="${usual.map((x, i) => at(i, (x / 100) * R).map((q) => q.toFixed(1)).join(',')).join(' ')}"/>` : ''}${high.map((i) => { const [x, y] = at(i, (v[i] / 100) * R); return `<circle class="dot" cx="${x}" cy="${y}" r="${small ? 5 : 7}"/>`; }).join('')}</svg>`;
  labels.forEach((b, i) => {
    const [x, y] = at(i, R + gap), lift = (y - cy) * (small ? 0.12 : 0.07);
    b.style.cssText = `${x > cx ? `left:${x.toFixed(1)}px` : `right:${(w - x).toFixed(1)}px`};top:${(y + lift).toFixed(1)}px`;
  });
}
