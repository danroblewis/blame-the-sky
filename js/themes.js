// The poster's look for each culprit: palette, background pattern and accent.
// ground/ray: the two background colours. text: sits on both. fill: bar colour on the ladder. rail: ladder rails.
import { BODY } from './lore.js';

const INK = '#3b0a1e', BUTTER = '#ffe9a8';
const light = { text: INK, ontext: BUTTER }, dark = { text: BUTTER, ontext: INK };
const THEMES = {
  Sun: { ...light, ground: '#ffbf1f', ray: '#ffd456', fill: '#ff9d4d', rail: '#c4144f', brand: '#8f0c38', shadow: '#ff8a3c', pattern: 'sunbeams' },
  Mercury: { ...light, ground: '#ffd83d', ray: '#ffb3c4', fill: '#f27397', rail: '#0a5c5f', brand: '#8f0c38', shadow: '#ff6f98', pattern: 'static' },
  Venus: { ...light, ground: '#f8b3bf', ray: '#b9dfcf', fill: '#7fcdb8', rail: '#0f7a6c', brand: '#8f0c38', shadow: '#fff0e6', pattern: 'petals' },
  Mars: { ...light, ground: '#f5694a', ray: '#ff8f5c', fill: '#ff8f5c', rail: '#8c1010', brand: INK, shadow: '#ffd06b', pattern: 'spikes' },
  Jupiter: { ...light, ground: '#f3a04e', ray: '#f9cd92', fill: '#f2905a', rail: '#8a3b1c', brand: '#6d0c2c', shadow: '#ffe9c9', pattern: 'bands' },
  Saturn: { ...light, ground: '#c99f5a', ray: '#dcba7c', fill: '#d1a15a', rail: '#5a3417', brand: '#5c0c26', shadow: '#f3dca8', pattern: 'rings' },
  Uranus: { ...light, ground: '#62cfe3', ray: '#a2e8e6', fill: '#62cfe3', rail: '#c4144f', brand: '#7a0a30', shadow: '#fff27a', pattern: 'bolts' },
  Neptune: { ...light, ground: '#86b4ec', ray: '#a9cff4', fill: '#86b4ec', rail: '#1c4587', brand: '#5c0c26', shadow: '#d8f1ee', pattern: 'waves' },
  Pluto: { ...dark, ground: '#2a0822', ray: '#42123a', fill: '#c58ad1', rail: '#8d3f8f', brand: '#e9a6d8', shadow: '#a12a72', pattern: 'pits' },
  Chiron: { ...light, ground: '#c3cf63', ray: '#d7e08b', fill: '#b7c653', rail: '#5d4a1c', brand: '#6d0c2c', shadow: '#fff5c4', pattern: 'cracks' },
  Earth: { ...light, ground: '#a5cfa6', ray: '#bfdfb9', fill: '#9cc9a3', rail: '#6b4423', brand: '#5c0c26', shadow: '#f4f2c8', pattern: 'hills' },
  Retro: { ...light, ground: '#f9a3b8', ray: '#ffd06b', fill: '#f27397', rail: '#0a5c5f', brand: '#7a0a30', shadow: '#fff0c2', pattern: 'spiral' },
  Eclipse: { ...dark, ground: '#0e0509', ray: '#29101a', fill: '#f5a03c', rail: '#8c2a1c', brand: '#f5a03c', shadow: '#b03a1c', pattern: 'corona' },
  Moon: { ...dark, fill: '#9fcbd6', rail: '#4f97a3', brand: '#f7a8b8', shadow: '#2f7f92', pattern: 'moonlight' },
};
const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');

// Which theme a cause gets. lit (0..1) makes the Moon's night brighter or darker.
export function themeFor(cause, weak, lit) {
  const name = weak ? 'Earth' : cause.kind === 'eclipse' ? 'Eclipse' : cause.id === 'pileup' ? 'Retro' : cause.body;
  const t = { name, ...THEMES[name] };
  if (name === 'Moon') { t.ground = mix('#05161c', '#17536b', lit); t.ray = mix('#0b252d', '#23677f', lit); }
  t.second = weak ? null : cause.body2 || null;
  if (t.second) t.fill = BODY[t.second].color; // the accomplice supplies the accent
  t.key = [name, t.second, cause.body, t.ground].join();
  return t;
}

// ---- background patterns, drawn around 0,0 (the centre of the face) ----
const R = 4600, TAU = Math.PI * 2;
const P = (r, a) => `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
const range = (n) => Array.from({ length: n }, (_, i) => i);
const wedge = (r0, r1, a, w) => `M${P(r0, a)}L${P(r1, a)}L${P(r1, a + w)}L${P(r0, a + w)}Z`;
const closed = (pts) => `M${pts.join('L')}Z`;
// A repeatable scatter, so the same day always looks the same.
const rand = (i) => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
// Alternating nested shapes, biggest first.
const nest = (radii, shape, t) => [...radii].reverse().map((r, i, all) => `<path d="${shape(r)}" fill="${(all.length - i) % 2 ? t.ray : t.ground}"/>`).join('');

const PATTERNS = {
  sunbeams: (t) => `<path fill="${t.ray}" d="${range(16).map((i) => {
    const a = (i / 16) * TAU, w = TAU / 32;
    if (i % 2) return wedge(0, R, a, w);
    const edge = (off) => range(230).map((k) => P(k * 20, a + off + 0.045 * Math.sin(k * 0.225))); // wavy beam
    return closed([...edge(0), ...edge(w).reverse()]);
  }).join('')}"/>`,
  static: (t) => { // rays cut into rings, each ring knocked out of line
    const cuts = [0, 190, 300, 470, 600, 850, 1010, 1350, 1600, 2100, 2500, 3200, R];
    return `<path fill="${t.ray}" d="${cuts.slice(1).map((r, k) => range(18).map((i) => (k && rand(k * 40 + i) < 0.1 ? '' : wedge(cuts[k], r, (i / 18) * TAU + (k ? (rand(k) - 0.5) * 0.26 : 0), TAU / 36))).join('')).join('')}"/>`;
  },
  petals: (t) => nest([260, 400, 590, 850, 1200, 1680, 2330, 3200, 4400], (r) => {
    const n = 10;
    return 'M' + P(r * 0.78, 0) + range(n).map((i) => `C${P(r * 1.16, (i + 0.1) / n * TAU)} ${P(r * 1.16, (i + 0.9) / n * TAU)} ${P(r * 0.78, (i + 1) / n * TAU)}`).join('') + 'Z';
  }, t),
  spikes: (t) => nest([300, 450, 670, 980, 1420, 2050, 2950, 4200], (r) => closed(range(32).map((i) => P(r * (i % 2 ? 0.66 : 1 + 0.16 * rand(i + r)), (i / 32) * TAU))), t),
  bands: (t) => `<g fill="${t.ray}">${range(40).map((i) => {
    const y = -700 + i * 190 + 50 * rand(i), h = 60 + 70 * rand(i + 50), n = 105;
    const row = (yy, ph) => range(n).map((k) => `${-2600 + k * 50} ${(yy + 16 * Math.sin(k * 0.25 + ph)).toFixed(1)}`);
    return `<path d="${closed([...row(y, i), ...row(y + h, i + 0.9).reverse()])}"/>`;
  }).join('')}</g>`,
  rings: (t) => `<g transform="rotate(-16)" fill="none" stroke="${t.ray}">${[[250, 34], [320, 60], [420, 22], [490, 90], [640, 40], [740, 110], [930, 50], [1080, 150], [1340, 60], [1560, 190], [1900, 80], [2200, 240], [2700, 100], [3200, 300], [3900, 120]].map(([r, w]) => `<ellipse rx="${r * 1.25}" ry="${r * 0.62}" stroke-width="${w}"/>`).join('')}</g>`,
  bolts: (t) => `<path fill="${t.ray}" d="${range(14).map((i) => { // lightning, growing outwards
    const a = (i / 14) * TAU, w = TAU / 28, rs = [0, 210, 340, 520, 800, 1200, 1800, 2700, R];
    const edge = (off) => rs.map((r, k) => P(r, a + off + (k % 2 ? 0.1 : -0.1)));
    return closed([...edge(0), ...edge(w).reverse()]);
  }).join('')}"/>`,
  waves: (t) => nest(range(24).map((i) => 190 + i * 130 + i * i * 2.6), (r) => { const crests = Math.round(r / 26), n = crests * 10; return closed(range(n).map((i) => P(r + 15 * Math.sin((i / 10) * TAU), (i / n) * TAU))); }, t),
  pits: (t) => nest([230, 330, 460, 630, 850, 1130, 1500, 1980, 2600, 3400, 4500], (r) => closed(range(8).map((i) => P(r * (i % 2 ? 0.8 : 1.08), (i / 8) * TAU))), t),
  cracks: (t) => `<path fill="none" stroke="${t.ray}" stroke-width="20" stroke-linejoin="round" d="${range(17).map((i) => {
    let a = (i / 17) * TAU, d = 'M0 0';
    for (let r = 150, k = 0; r < R; r *= 1.28, k++) { a += (rand(i * 20 + k) - 0.5) * 0.26; d += `L${P(r, a)}`; if (k > 1 && rand(i * 31 + k) > 0.55) d += `L${P(r * 1.2, a + 0.2)}M${P(r, a)}`; }
    return d;
  }).join('')}"/>`,
  hills: (t) => `<g>${range(22).map((i) => { const y = 170 + i * 170; return `<path d="M-3000 ${y}${range(12).map((k) => `q250 ${(k + i) % 2 ? 90 : -90} 500 0`).join('')}V${y + 400}H-3000Z" fill="${i % 2 ? t.ground : t.ray}"/>`; }).join('')}</g>`,
  spiral: (t) => `<path fill="${t.ray}" d="${range(8).map((i) => { // arms wind backwards
    const edge = (off) => range(70).map((k) => { const r = 20 * Math.pow(1.083, k); return P(r, (i / 8) * TAU + off - Math.log(r / 20) * 0.95); });
    return closed([...edge(0), ...edge(TAU / 16).reverse()]);
  }).join('')}"/>`,
  corona: (t) => `<path fill="${t.ray}" d="${range(40).map((i) => { const a = (i / 40) * TAU, w = 0.05 + 0.05 * rand(i), r = 420 + 3400 * rand(i + 9) ** 2; return `M${P(60, a - w)}L${P(r, a)}L${P(60, a + w)}Z`; }).join('')}"/>${stars(70, '#f5d9a0', 0.5)}`,
  moonlight: (t) => `<path fill="${t.ray}" d="${range(24).map((i) => wedge(0, R, (i / 24) * TAU, TAU / 48)).join('')}"/><g fill="none" stroke="${t.ray}" stroke-width="10"><circle r="210"/><circle r="250"/><circle r="310"/></g>${stars(110, '#ffe9a8', 0.6)}`,
};
function stars(n, color, opacity) { // kept small and faint, because text sits on top
  return `<path fill="${color}" fill-opacity="${opacity}" d="${range(n).map((i) => { const x = (rand(i) - 0.5) * 2800, y = -250 + rand(i + 500) * 3200, s = 2.5 + 4 * rand(i + 900); return `M${x.toFixed(0)} ${(y - s).toFixed(1)}l${(s * 0.3).toFixed(1)} ${(s * 0.7).toFixed(1)} ${(s * 0.7).toFixed(1)} ${(s * 0.3).toFixed(1)} ${(-s * 0.7).toFixed(1)} ${(s * 0.3).toFixed(1)} ${(-s * 0.3).toFixed(1)} ${(s * 0.7).toFixed(1)} ${(-s * 0.3).toFixed(1)} ${(-s * 0.7).toFixed(1)} ${(-s * 0.7).toFixed(1)} ${(-s * 0.3).toFixed(1)} ${(s * 0.7).toFixed(1)} ${(-s * 0.3).toFixed(1)}z`; }).join('')}"/>`;
}

export const backdrop = (t) => `<svg width="2" height="2" viewBox="0 0 2 2" aria-hidden="true">${PATTERNS[t.pattern](t)}</svg>`;

export function applyTheme(t) {
  const s = document.documentElement.style;
  for (const k of ['ground', 'ray', 'text', 'ontext', 'fill', 'rail', 'brand', 'shadow']) s.setProperty(`--${k}`, t[k]);
  document.querySelector('meta[name=theme-color]').content = t.ground;
}
